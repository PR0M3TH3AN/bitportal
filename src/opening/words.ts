/**
 * What is said while a place opens, from the page's first moment (src/opening/opening.ts), by the three pages an arrival
 * goes through: the place's own, the one that keeps the screen, and the place inside it.
 */

import { isCyberspace } from "../shared/main-place.js";

/** A place on its way: its name in a sentence, its address where it is someone else's world, and whether it is ours. */
export interface Opening {
  name: string;
  /** Someone else's world's address: always said, and whole. */
  address: string;
  own: boolean;
}

const LONGEST = 60;
/** A name in one short line of plain words: an address is somebody else's text. Only ever set as text. */
const oneLine = (words: string): string => words.replace(/[\p{C}\p{Zl}\p{Zp}]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, LONGEST);

/** Whether a link names a room to join: then the place may be somebody else's to them. The room's name isn't said: anybody can write one. */
const roomInLink = (hash: string): boolean => new URLSearchParams(hash.replace(/^#/, "")).has("room");

/** What is opening at an address, as this site would show it. `title`: a name from the door gone through, already cleaned. */
export function openingOf(at: string, base: string, title = ""): Opening {
  let to: URL;
  try {
    to = new URL(at, base);
  } catch {
    return { name: "", address: "", own: false };
  }
  if (to.origin !== new URL(base).origin) {
    const name = oneLine(title);
    // Its address is never the name: a long one would be cut there, and its end is the part that says whose it is.
    return { name: name && name !== oneLine(to.host) ? name : "a world", address: to.host, own: false };
  }
  if (isCyberspace(to)) return { name: "Cyberspace", address: "", own: true };
  if (/^\/walk\/?$/.test(to.pathname)) return { name: roomInLink(to.hash) ? "the room" : "your room", address: "", own: true };
  return { name: "", address: "", own: false };
}

export const openingWords = (o: Pick<Opening, "name">): string => (o.name ? `Opening ${o.name}…` : "Opening…");
const itsName = (o: Pick<Opening, "name">): string => (o.name ? o.name[0]!.toUpperCase() + o.name.slice(1) : "This");
/** What went wrong: a file of it really didn't arrive, or its code met a fault of its own while it was being built. */
export type Failed = "load" | "fault";
export const failedWords = (o: Pick<Opening, "name">, how: Failed = "load"): string => `${itsName(o)} ${how === "load" ? "didn't load. Check your connection." : "didn't open. Try again."}`;

// ---------------------------------------------------------------- the seconds, from page to page

/** Since when somebody has been waiting (`Date.now()`), and whether a screen reader was told what is opening. */
export interface Since {
  at: number;
  said: boolean;
  /** After the first place the shell alone announces transitions, even when a child page arrives first. */
  shellOnly?: boolean;
}
/** On the page that keeps the screen, for the place in its frame. */
export type OpeningWindow = Window & { __bitportalOpening?: Since | null; __bitportalEntering?: boolean };

const KEPT = "bitportal:opening";
/** Older than this it is another visit's. */
const SAME_VISIT_MS = 60_000;

/** Handed to the page that keeps the screen, as this one goes there: kept in this tab, and gone once it is read. */
export function keepSince(since: Since, store: () => Storage = () => sessionStorage): void {
  try {
    store().setItem(KEPT, JSON.stringify([Math.round(since.at), since.said]));
  } catch {
    /* the seconds start afresh */
  }
}
/** What was handed on, or null: nothing was, or it can't be this visit's. Read once. */
export function takeSince(now = Date.now(), store: () => Storage = () => sessionStorage): Since | null {
  try {
    const kept = JSON.parse(store().getItem(KEPT) ?? "null") as unknown;
    store().removeItem(KEPT);
    if (!Array.isArray(kept)) return null;
    const [at, said] = kept as unknown[];
    return typeof at === "number" && at <= now && now - at <= SAME_VISIT_MS ? { at, said: said === true } : null;
  } catch {
    return null;
  }
}
/** When this page was asked for, by the browser's own clock. */
export const pageBegan = (): number => Date.now() - performance.now();
