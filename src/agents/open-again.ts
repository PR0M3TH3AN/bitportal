// The Agents page loads a newer version by itself or by a press (src/shared/newer.ts). What was open is opened again
// after it, and what was written and not sent is still there.
import { NEWER } from "../shared/newer.js";

const AGAIN = "bitportal:agents-again";
/** The menu's own, over a world: the Agents page may be opened in the same tab, and neither takes the other's. */
export const MENU_AGAIN = "bitportal:agents-menu-again";
/** What stood at the top of a conversation read somewhere before its end: the message (`line`, by what it says, and when
 *  it was), the block of it there, and how far above the edge that block began, in parts of its height. */
export interface Mark { line: string; at: number; path: number[]; by: number }
/** The thread that was open. Without a `mark` it was read to its end. `list`: a phone showed the threads in its place. */
export interface Open { host: string; id: string; wide: boolean; mark?: Mark; list?: true }
/** What was kept, checked: it comes from the device's storage. */
export function readOpen(v: unknown): Open | undefined {
  const o = v as Partial<Open> | null | undefined, m = o?.mark as Partial<Mark> | undefined;
  if (typeof o?.host !== "string" || typeof o.id !== "string") return undefined;
  const marked = typeof m?.line === "string" && Number.isFinite(m.at) && Number.isFinite(m.by) && Array.isArray(m.path) && m.path.length <= 6 && m.path.every(n => Number.isInteger(n) && n >= 0);
  return { host: o.host, id: o.id, wide: o.wide === true, ...(marked ? { mark: { line: m.line!, at: m.at!, path: m.path!, by: m.by! } } : {}), ...(o.list === true ? { list: true as const } : {}) };
}
/** A message by what it says, for finding it again: its key changes with every page of the record. */
export function lineName(line: { who: string; at: number; text: string; undated?: boolean }): string {
  let h = 0x811c9dc5;
  for (const c of JSON.stringify([line.who === "agent" || line.who === "note" ? line.who : "user", line.undated ? 0 : line.at, line.text])) h = Math.imul(h ^ c.codePointAt(0)!, 0x01000193);
  return (h >>> 0).toString(36);
}
/**
 * Which of the messages here is the one they were reading: itself, or where it changed since, the first from its time on.
 * -1: it isn't among them; `older` says that it lies before the oldest here.
 */
export function findMark(mark: Mark, lines: { who: string; at: number; text: string; undated?: boolean }[]): { index: number; older: boolean; same?: true } {
  const same = lines.flatMap((l, i) => lineName(l) === mark.line ? [i] : []);
  if (same.length) return { index: same[same.length - 1]!, older: false, same: true };
  const first = lines.find(l => !l.undated);
  if (!mark.at || !first) return { index: -1, older: false };
  if (first.at > mark.at) return { index: -1, older: true };
  return { index: lines.findIndex(l => !l.undated && l.at >= mark.at), older: false };
}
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
    const v = JSON.parse(sessionStorage.getItem(name) ?? "null") as { at?: unknown; again?: { owner?: unknown; open?: unknown; drafts?: unknown; models?: unknown } } | null;
    if (!v) return { last: 0 };
    sessionStorage.setItem(name, JSON.stringify({ at: v.at }));
    if (typeof v.at !== "number" || v.at > now) return { last: 0 };
    const a = v.again, open = readOpen(a?.open);
    if (now - v.at >= 60_000 || typeof a?.owner !== "string") return { last: v.at };
    const drafts = pairs(a.drafts), models = pairs(a.models);
    return { last: v.at, again: { owner: a.owner, drafts, ...(models.length ? { models } : {}),
      ...(open ? { open } : {}) } };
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
