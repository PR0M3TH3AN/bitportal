/**
 * Where someone is in Cyberspace, said so that it means something in anyone else's (docs/plans/cyberspace-company.md,
 * step 2; the orchestrator, 2026-12-04). Nothing here sends, joins or draws: it is the word, made and read.
 *
 * Each visitor's halls are their own: the search arm holds what they searched for, the Feed is sorted by their tastes,
 * Saved Doors is their own wall. So a place is said by where it is, not by what is there:
 *
 * - `{ where: "crossing" }`: the crossing, where everyone stands in the same place;
 * - `{ where: "arm", arm, along }`: which arm, and how far down it from where its hall begins, in metres (to half a
 *   metre: enough to draw someone by, no finer);
 * - `door`, beside those, only where the door is the same for both: never in the search arm (it would say what they
 *   searched for), never a stranger's world (it would say which stranger's world they are looking at), and only a
 *   world on a list on show. The one who reads it believes it only where their own hall has that same door there.
 *
 * Halls differ in length (one has more doors than another). From the visitor's side: a friend further down their hall
 * than yours goes is drawn at the far end of yours, marked as further on (`beyond`), never out past it where nobody can
 * walk. So they are always somewhere you can walk to; walking on, your hall grows a page at a time, and they come into
 * place once it is long enough.
 */

/** The three arms of the crossing. */
export type Arm = "search" | "feed" | "saved";
export const ARMS_LIST: readonly Arm[] = ["search", "feed", "saved"];

/** Where each arm's hall begins, from the middle of the crossing: just past its lit ring. */
export const HALL_FROM = 3.6;
/** Each arm's way, from the middle of the crossing (x, z): the search arm on beyond the panel, the Feed to its right, Saved Doors to its left. */
export const ARM_WAYS: Readonly<Record<Arm, readonly [number, number]>> = { search: [0, -1], feed: [1, 0], saved: [-1, 0] };

/** What a place may say, and no more: a hall far longer than anyone walks, a door's name as a coordinate. */
export const PLACE_LIMITS = { along: 5000, door: 200, step: 0.5 } as const;

export type Place = { where: "crossing" } | { where: "arm"; arm: Arm; along: number; door?: string };

/** A door as the one standing at it knows it: its world's coordinate, and whether it is the same for anyone. */
export interface DoorHere {
  /** The world's coordinate (`37300:<pubkey>:<d>`). */
  id: string;
  /** On a list on show (the curator's, the operators', one they follow): the same door for anyone who has that list. */
  listed: boolean;
  /** A stranger's world: from nobody on their lists or their follows. */
  stranger: boolean;
}

const COORDINATE = /^37300:[0-9a-f]{64}:[^\s]{1,100}$/;
const round = (n: number) => Math.round(n / PLACE_LIMITS.step) * PLACE_LIMITS.step;

/** Which arm a point is in (x, z from the middle of the crossing), or null for the crossing. */
export function armAt(x: number, z: number): Arm | null {
  return z < -HALL_FROM ? "search" : x > HALL_FROM ? "feed" : x < -HALL_FROM ? "saved" : null;
}

/** The place to say for someone standing at (x, z) from the middle of the crossing, and the door they are at, if any. */
export function placeOf(x: number, z: number, door: DoorHere | null = null): Place {
  const arm = armAt(x, z);
  if (!arm) return { where: "crossing" };
  const [wx, wz] = ARM_WAYS[arm];
  const along = Math.min(PLACE_LIMITS.along, Math.max(0, round(x * wx + z * wz - HALL_FROM)));
  const sameForAnyone = !!door && arm !== "search" && door.listed && !door.stranger && COORDINATE.test(door.id);
  return { where: "arm", arm, along, ...(sameForAnyone ? { door: door!.id } : {}) };
}

/** A place someone else said, read as untrusted: null for anything that isn't one. */
export function readPlace(raw: unknown): Place | null {
  if (!raw || typeof raw !== "object") return null;
  const p = raw as { where?: unknown; arm?: unknown; along?: unknown; door?: unknown };
  if (p.where === "crossing") return { where: "crossing" };
  if (p.where !== "arm" || typeof p.arm !== "string" || !(ARMS_LIST as readonly string[]).includes(p.arm)) return null;
  if (typeof p.along !== "number" || !Number.isFinite(p.along) || p.along < 0 || p.along > PLACE_LIMITS.along) return null;
  const arm = p.arm as Arm;
  // A door said in the search arm is dropped, whoever said it: nobody is told what someone searched for.
  const door = arm !== "search" && typeof p.door === "string" && p.door.length <= PLACE_LIMITS.door && COORDINATE.test(p.door) ? p.door : undefined;
  return { where: "arm", arm, along: round(p.along), ...(door ? { door } : {}) };
}

/** Where to draw someone in a viewer's own Cyberspace. */
export interface Drawn {
  /** From the middle of the crossing; the crossing's own middle for someone in the crossing. */
  x: number;
  z: number;
  /** Further down their hall than the viewer's goes: drawn at its far end, and shown as further on. */
  beyond: boolean;
}

/**
 * Where to draw a place in a viewer's own halls, given how far each of the viewer's halls can be walked (metres from
 * where it begins). Never past where the viewer can walk.
 */
export function drawnAt(place: Place, walkable: Readonly<Record<Arm, number>>): Drawn {
  if (place.where === "crossing") return { x: 0, z: 0, beyond: false };
  const end = Math.max(0, walkable[place.arm] ?? 0);
  const along = Math.min(place.along, end);
  const [wx, wz] = ARM_WAYS[place.arm];
  const d = HALL_FROM + along;
  return { x: wx * d, z: wz * d, beyond: place.along > end };
}

/**
 * Whether to say which door they are at: only where the viewer's own hall has that same door within a step or two of
 * where they are drawn (`doorNear` answers from the viewer's hall). Otherwise they are just "at a door", or not.
 */
export function doorToSay(place: Place, doorNear: (arm: Arm, along: number) => string | null): string | null {
  if (place.where !== "arm" || !place.door || place.arm === "search") return null;
  return doorNear(place.arm, place.along) === place.door ? place.door : null;
}
