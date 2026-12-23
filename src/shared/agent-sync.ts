import type { SyncOutcome } from "./sync.js";

// A BitLogin session can arrive after startup, even without a navigation. Keep retries
// short and bounded. Never leave a polling loop running on an unpaired device.
export function computerSync(o: {
  me(): string | null;
  available(): boolean;
  hasComputers(): boolean;
  sync(afterPending: boolean): Promise<SyncOutcome>;
  changed(): void;
}) {
  const delays = [2500, 8000, 25000];
  let owner: string | null = null;
  let generation = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let busy = false;
  let failed = false;
  let wrong = "";
  let last = -Infinity;

  async function check(afterPending: boolean, attempt = 0) {
    clearTimeout(timer);
    const account = owner;
    const token = ++generation;
    if (!account || account !== o.me()) return null;
    busy = true;
    last = Date.now();
    o.changed();
    const result = await o.sync(afterPending).catch(() => null);
    if (token !== generation || account !== o.me()) return null;
    busy = false;
    failed = !result || !!result.why;
    const delay = delays[attempt];
    // BitLogin is often still starting at the first try: said once a second one fails, or where none follows.
    if (!failed) wrong = "";
    else if (attempt || !delay || result?.why === "capacity") wrong = result?.why ?? "unreadable";
    o.changed();
    if (delay && result?.why !== "capacity" && (failed || !o.hasComputers())) {
      timer = setTimeout(() => {
        if (token === generation && o.available() && account === o.me()) void check(false, attempt + 1);
      }, delay);
    }
    return result;
  }

  function accountChanged() {
    const next = o.me();
    if (next === owner) return;
    const changed = generation > 0;
    owner = next;
    generation++;
    clearTimeout(timer);
    busy = failed = false;
    wrong = "";
    last = -Infinity;
    if (next && o.available()) void check(changed);
  }

  return {
    accountChanged,
    checking: () => busy && owner === o.me(),
    /** Why the list and the account differ, as the last round said (`SyncOutcome.why`): "" while all is well. */
    trouble: () => (owner === o.me() ? wrong : ""),
    resume() {
      accountChanged();
      if (owner && !busy && o.available() && (failed || !o.hasComputers() || Date.now() - last >= 30000))
        void check(false);
    },
    // A pair/forget can race the startup snapshot. Always let that round finish first.
    async edit() {
      accountChanged();
      return check(true);
    },
  };
}
