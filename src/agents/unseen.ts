import type { HostView } from "../shared/agents.js";

/**
 * How many chats have an answer or a question that came since they last looked at this page: the number in its title, for
 * the dot BitBrowser shows beside the name of its window (BitBrowser's ask, 2026-12-30). Never a name or a word.
 *
 * What they have seen is kept for each computer, by its own clock: the newest thing its list held as they looked away. It
 * stays on this device, so that a page frozen or loaded again meanwhile counts right as well.
 */
export const LOOKED_KEY = "bitportal:agents-looked";
/** Back in sight the number stays this long after it last changed, or nobody would see it. */
export const STAYS_MS = 3_000;
/** As long the first list may take that a page back in sight is given. */
const LISTS_MS = 10_000;
export const MOST = 9999;

type Views = readonly Pick<HostView, "host" | "state">[];
type Marks = Record<string, number>;

export function unseen(o: {
  me(): string | null;
  views(): Views;
  hidden(): boolean;
  /** Whether anything of this account may stay on this device. */
  mayKeep(owner: string): boolean;
  /** Told only when the number changes. */
  show(count: number): void;
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">;
}) {
  let owner: string | null = null, marks: Marks = {}, count = 0, away = o.hidden(), looking = true, timer: ReturnType<typeof setTimeout> | undefined;
  const at = (s: { lastReply?: number; state: string; updated: number }) => Math.max(s.lastReply ?? 0, s.state === "asks" ? s.updated * 1000 : 0);
  const mine = () => o.views().filter(v => v.host.owner === owner && v.state);
  const say = (n: number) => { if (n !== count) o.show(count = n); };
  const read = (): Marks => {
    try {
      const kept = JSON.parse(o.storage.getItem(LOOKED_KEY) ?? "null");
      if (kept?.owner === owner) return Object.fromEntries(Object.entries(kept.marks as object).filter(([, t]) => typeof t === "number"));
    } catch { /* nothing kept, or not to be read */ }
    return {};
  };
  const keep = () => { if (owner && o.mayKeep(owner)) try { o.storage.setItem(LOOKED_KEY, JSON.stringify({ owner, marks })); } catch { /* counts for as long as this page lasts */ } };
  /** Everything here now counts as seen. */
  function seen() {
    for (const v of mine()) marks[v.host.pubkey] = Math.max(marks[v.host.pubkey] ?? 0, ...v.state!.sessions.map(at));
  }
  const wait = (ms: number) => {
    clearTimeout(timer);
    timer = setTimeout(() => { looking = false; seen(); keep(); say(0); }, ms);
  };
  /** At every change of the lists, of who is signed in and of whether the page is in sight. */
  function look() {
    const who = o.me(), hidden = o.hidden();
    if (who !== owner) {
      if (!who) try { o.storage.removeItem(LOOKED_KEY); } catch { /* as above */ }
      owner = who;
      marks = who ? read() : {};
      looking = true;
      if (!hidden) wait(LISTS_MS);
    }
    if (hidden !== away) {
      away = hidden;
      clearTimeout(timer);
      if (hidden) {
        if (!looking) seen();
        keep();
      } else looking = true, wait(count ? STAYS_MS : LISTS_MS);
    }
    if (!owner) return clearTimeout(timer), say(0);
    if (!hidden && !looking) return seen();
    let n = 0, first = false;
    for (const v of mine()) {
      const mark = marks[v.host.pubkey];
      // A computer not seen here before: nothing of it is news.
      if (mark === undefined) marks[v.host.pubkey] = Math.max(0, ...v.state!.sessions.map(at)), first = true;
      else n += v.state!.sessions.filter(s => s.state !== "working" && at(s) > mark).length;
    }
    if (first) keep();
    n = Math.min(n, MOST);
    if (!hidden && n !== count) wait(STAYS_MS);
    say(n);
  }
  return { look };
}
