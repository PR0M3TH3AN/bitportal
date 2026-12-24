// What this site's own pages in the frame know and the page above counts (shell/main.ts, usage.ts): how a crossing
// ended, that the place was drawn, and how a message to one of their agents ended. Listed words and a time, to this site's own page above and nobody else: never
// which world, who, or an address. Whether anything is counted is that page's to say, by the visitor's own choices.
import { inBitBrowser, inShell } from "./shell.js";
import type { Ending, Kind } from "../agents/endings.js";

const WORDS = {
  crossing: [["browser", "headset", "page"], ["went", "stayed", "failed", "unreachable", "not-here", "not-found"]],
  arrive: [["room", "cyberspace"], ["drawn", "no-graphics"]],
  message: [["sent", "confirmed", "read", "answered", "failed", "silent"], ["claude", "codex"]],
} as const;
export type Way = (typeof WORDS.crossing)[0][number];
export type CrossingEnd = (typeof WORDS.crossing)[1][number];
export type Outcome = { name: "crossing"; a: Way; b: CrossingEnd } | { name: "arrive"; a: (typeof WORDS.arrive)[0][number]; b: (typeof WORDS.arrive)[1][number]; ms?: number }
  | { name: "used-today"; a: "menu" | "vr" } | { name: "message"; a: Ending; b: Kind } | { name: "answer-time"; b: Kind; ms: number } | { name: "door-time"; ms: number };

const tell = (outcome: Outcome): void => {
  if (inShell()) window.parent.postMessage({ nswp: "outcome", ...outcome }, location.origin);
};
export const tellCrossing = (way: Way, end: CrossingEnd): void => tell({ name: "crossing", a: way, b: end });
/** The place is there to be seen, or the browser wouldn't draw it. The time is since its page began. */
export const tellArrival = (place: "room" | "cyberspace", drawn: boolean): void =>
  tell({ name: "arrive", a: place, b: drawn ? "drawn" : "no-graphics", ...(drawn ? { ms: Math.round(performance.now()) } : {}) });
/** They did something in BitAgents, in the room's menu or in a headset: the page above adds the device. */
export const tellUsed = (where: "menu" | "vr"): void => tell({ name: "used-today", a: where });
export const tellMessage = (how: Ending, kind: Kind): void => tell({ name: "message", a: how, b: kind });
export const tellAnswerTime = (ms: number, kind: Kind): void => tell({ name: "answer-time", b: kind, ms: Math.round(ms) });

/**
 * How long they waited at a door, from the press until they set off for the world. Only for a door that was gone straight
 * through: at any other, most of it is the time somebody takes to read a card. Not in BitBrowser, which has a way of its
 * own through some doors: its figures would be of something else.
 */
export const tellDoorTime = (ms: number): void => {
  if (!inBitBrowser()) tell({ name: "door-time", ms: Math.round(ms) });
};

/** How a door that can't be opened ended, by the Airlock's own reason for it. */
export const refusedEnd = (reason: string): CrossingEnd =>
  reason === "destination_unresolved" ? "not-found" : reason === "block_list_unread" ? "unreachable" : reason === "adult_not_allowed" || reason.startsWith("operator") ? "not-here" : "failed";

/**
 * What a page of this site says of an outcome while it goes, to a door or as it is loaded again: by the time that is
 * heard the browser names no window for it (`source` is null). Taken by its origin, for an outcome and nothing else.
 */
export const lastWord = (e: Pick<MessageEvent, "source" | "origin" | "data">): boolean =>
  e.source === null && e.origin === location.origin && (e.data as { nswp?: unknown } | null)?.nswp === "outcome";

/** A word from the frame, read: an outcome of the lists above, or null. */
export function readOutcome(said: unknown): Outcome | null {
  if (!said || typeof said !== "object") return null;
  const { name, a, b, ms } = said as Record<string, unknown>;
  const time = typeof ms === "number" && Number.isFinite(ms) && ms >= 0;
  if (name === "answer-time") return time && (WORDS.message[1] as readonly unknown[]).includes(b) ? { name, b: b as Kind, ms } : null;
  if (name === "door-time") return time ? { name, ms } : null;
  if (name === "used-today") return a === "menu" || a === "vr" ? { name, a } : null;
  if (name !== "crossing" && name !== "arrive" && name !== "message") return null;
  const [first, second] = WORDS[name] as readonly (readonly string[])[];
  if (!first!.includes(a as string) || !second!.includes(b as string)) return null;
  return { name, a, b, ...(name === "arrive" && time ? { ms } : {}) } as Outcome;
}
