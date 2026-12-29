/**
 * Where an upright phone lands in the room, and how far it is turned to the right, so that the ringed planet comes into
 * the picture beside the Cyberspace door (the owner, 2026-12-21: "turned a little", of three pictures). A wide screen
 * shows both as it is, from the middle.
 *
 * It lands in front of the door, a step left of the middle, where the picture they chose was taken. If someone stands
 * there already, the kit steps them to the first free place round it: first those where neither hides the door from the
 * other, and of those the ones with the nearest view.
 * The door is what they came for, so it stays whole: from a place to its right they are turned less.
 */
/** The turn in the picture the owner chose, in degrees. */
export const TURN_MOST = 15;
/** Kept between the door's edge and the picture's, in degrees. */
export const DOOR_CLEAR = 1;
/** Half the width of the Cyberspace door as it is seen, its outer feet and all, in metres. (A box round everything in it is wider: its light reaches further than its frame.) */
export const DOOR_HALF = 1.25;

/** The door's two edges on the floor, from where it stands and how far it is turned about its middle (radians). */
export function doorEdges(at: { x: number; z: number }, turned: number): [number, number][] {
  return [-DOOR_HALF, DOOR_HALF].map((side): [number, number] => [at.x + Math.cos(turned) * side, at.z - Math.sin(turned) * side]);
}

/**
 * Degrees to the right, from 0 to `TURN_MOST`. `eye` and `door` (its edges) are x and z in the room, where they face
 * down −z; `half` is half of what the picture takes in from side to side, in degrees.
 */
export function arrivalTurn(eye: readonly [number, number], door: readonly (readonly [number, number])[], half: number): number {
  const leftmost = Math.min(...door.map(([x, z]) => (Math.atan2(x - eye[0], eye[1] - z) * 180) / Math.PI));
  const turn = Math.min(TURN_MOST, leftmost + half - DOOR_CLEAR);
  return Number.isFinite(turn) ? Math.max(0, turn) : 0;
}

/** Where an upright phone lands: straight in front of the door, as far from the wall as the middle of the room is. */
export const phoneLanding = (door: { x: number }): { x: number; z: number } => ({ x: door.x, z: 0 });

/** Half the width of a visitor as others see them, arms and all, in metres. */
export const BODY_HALF = 0.45;

/** Whether somebody at `other` stands before any of the door, as seen from `eye`. */
export function hidesDoor(other: readonly [number, number], eye: readonly [number, number], door: readonly (readonly [number, number])[]): boolean {
  const off = (x: number, z: number): number => Math.atan2(x - eye[0], eye[1] - z);
  const far = Math.hypot(other[0] - eye[0], other[1] - eye[1]);
  if (far >= Math.min(...door.map(([x, z]) => Math.hypot(x - eye[0], z - eye[1])))) return false;
  const half = Math.asin(Math.min(1, BODY_HALF / Math.max(far, 1e-6)));
  const at = off(other[0], other[1]);
  const edges = door.map(([x, z]) => off(x, z));
  return at + half > Math.min(...edges) && at - half < Math.max(...edges);
}

/**
 * The places round a landing in the order they are offered: the landing itself, then each time the place where the
 * fewest of those before it hide the door from one another, and of those the one with the view nearest the chosen one.
 */
export function nearestViewFirst<P extends { position: readonly number[] }>(places: readonly P[], door: readonly (readonly [number, number])[], half: number): P[] {
  const at = (p: P): [number, number] => [p.position[0]!, p.position[2]!];
  const order = places.slice(0, 1);
  const left = places.slice(1);
  while (left.length) {
    const cost = left.map((p) => order.reduce((n, q) => n + Number(hidesDoor(at(p), at(q), door)) + Number(hidesDoor(at(q), at(p), door)), 0));
    const turn = left.map((p) => arrivalTurn(at(p), door, half));
    let best = 0;
    for (let i = 1; i < left.length; i++) if (cost[i]! < cost[best]! || (cost[i] === cost[best] && turn[i]! > turn[best]! + 1e-9)) best = i;
    order.push(...left.splice(best, 1));
  }
  return order;
}

/**
 * Cyberspace: degrees to the right on arriving there, so that everything between straight ahead and `edges` (the first
 * doors of the Feed, src/walk/cyberspace.ts) is whole in the picture, and not a degree more. Nothing where the picture
 * takes them in already, as a wide screen's does. An upright phone saw no door at all before (the audit of 2026-12-24).
 */
export function turnToShow(eye: readonly [number, number], edges: readonly (readonly [number, number])[], half: number): number {
  const right = Math.max(...edges.map(([x, z]) => (Math.atan2(x - eye[0], eye[1] - z) * 180) / Math.PI));
  const turn = right + DOOR_CLEAR - half;
  return Number.isFinite(turn) ? Math.max(0, turn) : 0;
}

/**
 * One frame of turning to face a spot, as the kit's walk turns them along it: never faster than `rate` (radians a
 * second), and eased as it nears. `done` where they face it. `smooth` off (reduced motion): there at once, with no swing.
 */
export function turnTowards(yaw: number, from: readonly [number, number], spot: readonly [number, number], dt: number, rate: number, smooth: boolean): { yaw: number; done: boolean } {
  const want = Math.atan2(from[0] - spot[0], from[1] - spot[1]);
  const left = ((((want - yaw + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
  if (!smooth || Math.abs(left) < 0.01) return { yaw: yaw + left, done: true };
  const most = rate * Math.min(Math.max(dt, 0), 0.1);
  return { yaw: yaw + Math.max(-most, Math.min(most, left * Math.min(1, Math.max(dt, 0) * 7))), done: false };
}

/**
 * How far before a door in Cyberspace a tap on it from afar walks to, on a flat screen: where the door and the whole of
 * its name fit an upright phone's picture (its sign hangs 2.8 m up and is 2.2 m wide). At the 1.6 m it was, the name was
 * cut off on both sides. Less than the kit's DOOR_REACH by more than a step, so the next tap opens it, and a tap from
 * just out of reach still leads somewhere. A headset's step lands nearer, as before.
 */
export const BEFORE_TAPPED = 2.7;

/**
 * Which way round a headset says its wearer's head is, in radians to the left, from its own pose. Null straight up or
 * down, and near it: that has no way round, and a moment later they look elsewhere.
 */
export function ownTurn(q: { readonly x: number; readonly y: number; readonly z: number; readonly w: number }): number | null {
  const ahead = [-2 * (q.x * q.z + q.w * q.y), 2 * (q.x * q.x + q.y * q.y) - 1] as const;
  return Math.hypot(...ahead) < 0.3 ? null : Math.atan2(-ahead[0], -ahead[1]);
}
