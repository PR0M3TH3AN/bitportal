/**
 * Coming back to Cyberspace: by the door they left through, or, loaded again, where they stood (docs/plans/cyberspace.md,
 * "Coming back"). Kept for this tab only, and gone with it: which hall, how far along, which door, and what they had
 * searched for. Used up on arriving. Never sent anywhere, and forgotten when they sign out or press Enter on the front page.
 */
import type { Arm } from "./cyberspace-place.js";

const KEY = "bitportal:cyber-back";
const ARMS: readonly string[] = ["search", "feed", "saved"];
/** As long as a refresh is remembered (the kit's stay.ts). */
const LASTS_MS = 12 * 3600_000;

export interface Back {
  /** Left through a door, or only standing here, for when the page is loaded again. */
  by: "door" | "here";
  /** The hall, or null in the crossing. */
  arm: Arm | null;
  /** Metres down that hall: the door's, or their own. */
  along: number;
  /** The world whose door it was. */
  id?: string;
  /** Where they stood, and which way they faced (radians about y). */
  x: number;
  z: number;
  yaw: number;
  query: string;
  topic: string;
}

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const here = (): Store | null => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};
const number = (n: unknown, most: number): n is number => typeof n === "number" && Number.isFinite(n) && Math.abs(n) <= most;

export function parseBack(raw: string | null, now = Date.now()): Back | null {
  try {
    const v = JSON.parse(raw ?? "null") as (Partial<Back> & { at?: number }) | null;
    if (!v || (v.by !== "door" && v.by !== "here")) return null;
    if (!number(v.at, Infinity) || v.at > now + 60_000 || now - v.at > LASTS_MS) return null;
    if (!number(v.along, 10_000) || !number(v.x, 10_000) || !number(v.z, 10_000) || !number(v.yaw, 1000)) return null;
    if (v.arm !== null && !ARMS.includes(v.arm as string)) return null;
    const words = (w: unknown): string => (typeof w === "string" ? w.slice(0, 80) : "");
    return { by: v.by, arm: v.arm as Arm | null, along: Math.max(0, v.along), ...(typeof v.id === "string" ? { id: v.id } : {}), x: v.x, z: v.z, yaw: v.yaw, query: words(v.query), topic: words(v.topic) };
  } catch {
    return null;
  }
}

export function keepBack(back: Back, store: Store | null = here(), now = Date.now()): void {
  try {
    store?.setItem(KEY, JSON.stringify({ ...back, at: now }));
  } catch {
    /* not kept: they arrive at the start */
  }
}

/** Read once: the next arrival is an arrival like any other. */
export function takeBack(store: Store | null = here(), now = Date.now()): Back | null {
  try {
    const back = parseBack(store?.getItem(KEY) ?? null, now);
    store?.removeItem(KEY);
    return back;
  } catch {
    return null;
  }
}

export function forgetBack(store: Store | null = here()): void {
  try {
    store?.removeItem(KEY);
  } catch {
    /* nothing kept */
  }
}

/** How far short of the door they stand, and how far to the other side of the hall's middle. */
export const BEFORE_DOOR = 2.2;
const ACROSS = 0.6;
/** Half a door with its frame, as cyberspace.ts `FIRST_DOORS`. */
const HALF_DOOR = 0.95;

/**
 * Where to stand by a door `x` metres to the side of a hall's middle (right is positive) and `along` metres down it, and how
 * many degrees to turn towards it from looking down the hall: just far enough that the door is whole in a picture that
 * sees `half` degrees to each side. The next doors stay in it, further down.
 */
export function besideDoor(x: number, along: number, half: number): { x: number; along: number; turn: number } {
  const side = Math.sign(x) || 1;
  const at = Math.max(0.3, along - BEFORE_DOOR);
  const edge = (Math.atan2(Math.abs(x) + ACROSS, along - HALF_DOOR - at) * 180) / Math.PI;
  return { x: -side * ACROSS, along: at, turn: side * Math.max(0, edge + 1 - half) };
}
