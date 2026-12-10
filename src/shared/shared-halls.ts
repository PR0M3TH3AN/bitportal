/**
 * Cyberspace's shared search halls (docs/plans/cyberspace-shared-searches.md; the owner, 2026-12-09: "so we can follow
 * each other into new doors. For the search hall"). What a visitor's search says to the others in their Cyberspace
 * room, and how what they hear is read: as a stranger's words, checked, at most a page.
 */
import { valueFits } from "./room-words.js";

/** The name it is said under: the kit's `<world>:<word>`. */
export const HALL_WORD = "cyberspace:hall";
/** The most doors a hall says: as many of a page as fit the kit's 4 KB. */
export const HALL_DOORS_MOST = 50;
/** The most characters of what was searched for. */
export const WORDS_MOST = 80;
/** "Search on my own": kept on this device only. Off, which is the shared hall the owner asked for. */
export const ALONE_KEY = "bitportal:search-alone";

/** What a search says: its words (or hashtag), and the doors it found, in order (world ids), and when. */
export interface HallSaid {
  words: string;
  topic: string;
  doors: string[];
  at: number;
}

const ID = /^\d{1,5}:[0-9a-f]{64}:[^\s:]{1,64}$/;
const tidy = (text: unknown): string =>
  typeof text === "string"
    ? text
        .replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁦-⁩]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, WORDS_MOST)
    : "";

/** What to say for a search: the doors trimmed, from the end, until it fits the kit's limit. Null if nothing to say. */
export function hallToSay(words: string, topic: string, doors: string[], at: number): HallSaid | null {
  const w = tidy(words);
  const t = tidy(topic).replace(/^#/, "").toLowerCase();
  if (!w && !t) return null;
  let ids = doors.filter((d) => ID.test(d)).slice(0, HALL_DOORS_MOST);
  let said: HallSaid = { words: w, topic: t, doors: ids, at };
  while (!valueFits(said) && ids.length) {
    ids = ids.slice(0, -1);
    said = { ...said, doors: ids };
  }
  return said;
}

/** What was heard, read as a stranger's words: tidied, ids checked as ids, at most a page. Null if nothing usable. */
export function hallHeard(value: unknown): HallSaid | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const v = value as Record<string, unknown>;
  const words = tidy(v.words);
  const topic = tidy(v.topic).replace(/^#/, "").toLowerCase();
  if (!words && !topic) return null;
  const doors = Array.isArray(v.doors) ? [...new Set(v.doors.filter((d): d is string => typeof d === "string" && ID.test(d)))].slice(0, HALL_DOORS_MOST) : [];
  const at = typeof v.at === "number" && Number.isFinite(v.at) ? v.at : 0;
  return { words, topic, doors, at };
}

/** How a hall is called over its arch: what was searched, and who searched it. */
export function hallTitle(said: Pick<HallSaid, "words" | "topic">, who: string): string {
  return `${said.words ? `“${said.words}”` : `#${said.topic}`} · ${who}`;
}

export function searchesAlone(store: Pick<Storage, "getItem"> | null): boolean {
  try {
    return store?.getItem(ALONE_KEY) === "1";
  } catch {
    return false;
  }
}
export function setSearchesAlone(on: boolean, store: Pick<Storage, "setItem" | "removeItem"> | null): void {
  try {
    if (on) store?.setItem(ALONE_KEY, "1");
    else store?.removeItem(ALONE_KEY);
  } catch {
    /* kept for this page only, then */
  }
}

/** The name each member says which search they are in under: `{ by, at }` (their own is their own key), or null. */
export const IN_WORD = "cyberspace:in";
/** How many heard halls the panel keeps: the last three, newest first. */
export const HEARD_MOST = 3;

/** A search someone made here, as it was heard: by whom (their key in the room), and what it said. */
export interface HeardHall extends HallSaid {
  by: string;
}
/** Which search: someone's, by when they made it. */
export interface HallRef {
  by: string;
  at: number;
}

export function inHeard(value: unknown): HallRef | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  return typeof v.by === "string" && /^[0-9a-f]{64}$/.test(v.by) && typeof v.at === "number" && Number.isFinite(v.at) ? { by: v.by, at: v.at } : null;
}

/**
 * The searches heard in a Cyberspace room, which one this visitor's search arm shows, and whose they keep up with
 * (docs/plans/cyberspace-shared-searches.md). Nothing here draws or sends: it is told what is heard and chosen, and
 * says what the arm shows.
 *
 * - The last `HEARD_MOST` searches heard, newest first, each with who made it. One who leaves takes theirs with them.
 * - The arm shows the visitor's own search, or one heard (`view`). A heard one that is gone goes back to their own.
 * - Keeping up (`track`): while the visitor follows the one whose search they see, that person's next search, or the
 *   search they move to, is shown in its place. Stopping following leaves the arm where it is.
 */
export function createHeardHalls() {
  let heard: HeardHall[] = [];
  /** Every search heard from each member while they are here, for one in theirs to be found by its `at`. */
  const all = new Map<string, HeardHall[]>();
  const inOf = new Map<string, HallRef>();
  let viewing: HallRef | null = null;
  let tracking: string | null = null;
  const find = (ref: HallRef | null): HeardHall | null => (ref ? (all.get(ref.by)?.find((h) => h.at === ref.at) ?? null) : null);
  /** Which search a member is in: the one they say, or else their own latest. */
  const searchOf = (by: string): HeardHall | null => find(inOf.get(by) ?? null) ?? all.get(by)?.[0] ?? null;
  const keepUp = () => {
    if (!tracking) return;
    const now = searchOf(tracking);
    if (now) viewing = { by: now.by, at: now.at };
  };
  return {
    /** Heard under `HALL_WORD`: a new search of theirs, or null as they leave (or stop saying). */
    hall(by: string, value: unknown): void {
      const said = value === null ? null : hallHeard(value);
      if (!said) {
        if (value !== null) return;
        all.delete(by);
        inOf.delete(by);
        heard = heard.filter((h) => h.by !== by);
        if (viewing?.by === by) viewing = null;
        if (tracking === by) tracking = null;
        return;
      }
      const h: HeardHall = { ...said, by };
      const theirs = (all.get(by) ?? []).filter((x) => x.at !== h.at);
      all.set(by, [h, ...theirs].slice(0, HEARD_MOST));
      heard = [h, ...heard.filter((x) => !(x.by === by && x.at === h.at))].slice(0, HEARD_MOST);
      if (tracking === by) keepUp();
    },
    /** Heard under `IN_WORD`: which search they are in. */
    in(by: string, value: unknown): void {
      const ref = inHeard(value);
      if (ref) inOf.set(by, ref);
      else inOf.delete(by);
      if (tracking === by) keepUp();
    },
    /** The panel's list: the last searches heard, newest first. */
    heard: (): readonly HeardHall[] => heard,
    /** Which search someone is in, to say over them. */
    searchOf,
    /** What the arm shows: a heard search, or null for their own. */
    viewing: (): HeardHall | null => find(viewing),
    /** Show a heard search (null: their own). Keeping up with someone else stops. */
    view(ref: HallRef | null): void {
      viewing = ref && find(ref) ? ref : null;
      if (tracking && viewing?.by !== tracking) tracking = null;
    },
    /** Show the search someone is in, and keep up with them while `keep` (they are followed). */
    join(by: string, keep: boolean): boolean {
      const now = searchOf(by);
      if (!now) return false;
      viewing = { by: now.by, at: now.at };
      tracking = keep ? by : null;
      return true;
    },
    /** Stop keeping up: the arm stays where it is. */
    untrack(by?: string): void {
      if (!by || tracking === by) tracking = null;
    },
    tracking: (): string | null => tracking,
  };
}
export type HeardHalls = ReturnType<typeof createHeardHalls>;
