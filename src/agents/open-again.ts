// The Agents page loads a newer version by itself or by a press (src/shared/newer.ts). What was open is opened again
// after it, and what was written and not sent is still there.
import { NEWER } from "../shared/newer.js";

const AGAIN = "bitportal:agents-again";
/** The menu's own, over a world: the Agents page may be opened in the same tab, and neither takes the other's. */
export const MENU_AGAIN = "bitportal:agents-menu-again";
/** The thread that was open. */
export interface Open { host: string; id: string; wide: boolean }
/** For one account: the thread, and by "computer/session" the words written in any thread and the model chosen for its next message. */
export interface Again { owner: string; open?: Open; drafts: [string, string][]; models?: [string, string][];
  /** Words that were on their way as the page went. */ sending?: string[] }
/** Whether there is anything they wrote or chose, and not only the thread that stood open. */
export const theirs = (again: Again | undefined): boolean => !!again && (again.drafts.length > 0 || !!again.models?.length);
const pairs = (list: unknown): [string, string][] => (Array.isArray(list) ? list : []).filter((d): d is [string, string] => Array.isArray(d) && d.length === 2 && d.every(x => typeof x === "string"));

/** Kept for this tab alone, just before the page loads itself: when, and what to bring back. */
export function keepAgain(again: Again | undefined, at = Date.now(), name = AGAIN): boolean {
  try { sessionStorage.setItem(name, JSON.stringify({ at, again })); return true; } catch { return false; }
}
/** Read once: only when it was stays kept. */
export function keptAgain(now = Date.now(), name = AGAIN): { last: number; again?: Again } {
  try {
    const v = JSON.parse(sessionStorage.getItem(name) ?? "null") as { at?: unknown; again?: { owner?: unknown; open?: Partial<Open>; drafts?: unknown; models?: unknown } } | null;
    if (!v) return { last: 0 };
    sessionStorage.setItem(name, JSON.stringify({ at: v.at }));
    if (typeof v.at !== "number" || v.at > now) return { last: 0 };
    const a = v.again, o = a?.open;
    if (now - v.at >= 60_000 || typeof a?.owner !== "string") return { last: v.at };
    const drafts = pairs(a.drafts), models = pairs(a.models);
    return { last: v.at, again: { owner: a.owner, drafts, ...(models.length ? { models } : {}),
      ...(typeof o?.host === "string" && typeof o.id === "string" ? { open: { host: o.host, id: o.id, wide: o.wide === true } } : {}) } };
  } catch { return { last: 0 }; }
}

/** What hasn't come back yet is kept once more, under what they have written since. */
export const stillAgain = (was: Again | undefined, here: Again | undefined): Again | undefined => {
  if (!was || here && here.owner !== was.owner) return here;
  // Written since: no longer what was on its way then.
  const sending = [...new Set([...(was.sending ?? []).filter(key => !here?.drafts.some(([k]) => k === key)), ...here?.sending ?? []])];
  return { ...was, ...here, drafts: [...new Map([...was.drafts, ...here?.drafts ?? []])], ...(sending.length ? { sending } : {}),
    ...(was.models ? { models: [...new Map([...was.models, ...here?.models ?? []])] } : {}) };
};

export interface Press {
  /** Something is being sent, made ready or spoken. */
  busy(): boolean;
  /** What can't be brought back, as words after "You have"; "" for nothing. */
  losing(): string;
  /** Keeps what can be; false where words that were written couldn't be. */
  keep(): boolean;
  reload(): void;
  say(words: string): void;
}
const WORDS = "an unsent message";
/** Their press on the line. It waits for what is on its way, and asks once more before anything would be lost. */
export function pressToLoad({ busy, losing, keep, reload, say }: Press): () => void {
  let sure = "", timer: ReturnType<typeof setTimeout> | undefined;
  const tell = (words: string, ms: number) => {
    say(words);
    clearTimeout(timer);
    timer = setTimeout(function back() {
      if (busy()) timer = setTimeout(back, 1000);
      else { sure = ""; say(NEWER); }
    }, ms);
  };
  return () => {
    if (busy()) return tell("Something is still on its way. Reload when it’s done.", 1000);
    const ask = (what: string) => {
      sure = what;
      tell(`You have ${what}. Press again to reload without it.`, 10_000);
    };
    const lost = losing();
    if (lost && !sure) return ask(lost);
    // Only now, right before the page goes: the words are nowhere else than in the page until then.
    if (!keep() && sure !== WORDS) return ask(WORDS);
    reload();
  };
}
