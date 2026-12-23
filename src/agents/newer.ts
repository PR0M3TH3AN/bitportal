// An open page doesn't hear of a new version, and may stay open for days (the owner, 2026-12-22: a page opened eight
// minutes before pictures came to the chat still showed buttons in the evening). Coming back to it, it looks; where
// nothing would be lost it loads the new version by itself, else it only says so.

/** At most this often, however often they come back. */
const LOOK_MS = 60_000;
/** While it stays in view. */
const STAY_MS = 5 * 60_000;
/** Never twice by itself within this: two servers may tell of two versions while one is going out. */
export const ONCE_MS = 10 * 60_000;

export interface Newer {
  /** Which version is served now; "" when that can't be told. */
  served(): Promise<string>;
  /** Whether loading the page again now would lose nothing of theirs. */
  safe(): boolean;
  /** When the page last loaded itself again, 0 for never. */
  last: number;
  reload(): void;
  /** There is a new version, which they can load. */
  offer(): void;
  now?(): number;
}

export function newer({ served, safe, last, reload, offer, now = Date.now }: Newer) {
  let mine = "", looked = now(), returned = -Infinity, touched = now(), found = false, asking = false, gone = false;
  const first = served().then(v => { mine = v; }, () => {});
  async function look(every: number): Promise<void> {
    if (asking || gone) return;
    asking = true;
    try {
      await first;
      if (!found && now() - looked >= every) {
        looked = now();
        const v = await served().catch(() => "");
        if (!mine) mine = v;
        else if (v && v !== mine) found = true;
      }
      if (!found) return;
      // Never under their hands: they have just come back and touched nothing yet, or left it alone for a while.
      const still = touched < returned || now() - touched >= STAY_MS;
      if (still && now() - last >= ONCE_MS && safe()) { gone = true; reload(); }
      else offer();
    } finally { asking = false; }
  }
  return {
    touch() { touched = now(); },
    /** The page is shown again. */
    back() { returned = now(); return look(LOOK_MS); },
    /** Now and then, while it is in view. */
    stay: () => look(STAY_MS),
  };
}

const AGAIN = "bitportal:agents-again";
/** The thread that was open, for the same account. */
export interface Open { owner: string; host: string; id: string; wide: boolean }

/** Kept for this tab alone, as the page loads itself again: when, and what to open. */
export function keepOpen(open: Open | undefined, at = Date.now()) {
  try { sessionStorage.setItem(AGAIN, JSON.stringify({ at, open })); return true; } catch { return false; }
}
export function keptOpen(now = Date.now()): { last: number; open?: Open } {
  try {
    const v = JSON.parse(sessionStorage.getItem(AGAIN) ?? "null") as { at?: unknown; open?: Partial<Open> } | null;
    if (typeof v?.at !== "number" || v.at > now) return { last: 0 };
    const o = v.open, whole = now - v.at < 60_000 && typeof o?.owner === "string" && typeof o.host === "string" && typeof o.id === "string";
    return { last: v.at, ...(whole ? { open: { owner: o.owner!, host: o.host!, id: o.id!, wide: o.wide === true } } : {}) };
  } catch { return { last: 0 }; }
}

/** The page's own script and styles by their servers' marks. */
export async function servedVersion(request = fetch): Promise<string> {
  const marks = await Promise.all(["/agents/main.js", "/agents.css"].map(async path => {
    const r = await request(path, { method: "HEAD", cache: "no-store" });
    return r.ok ? r.headers.get("etag")?.replace(/^W\//, "") ?? "" : "";
  }));
  return marks.every(Boolean) ? marks.join(" ") : "";
}
