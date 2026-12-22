/**
 * Where an upright phone lands in the room, and how far it is turned to the right, so that the ringed planet comes into
 * the picture beside the Cyberspace door (the owner, 2026-12-21: "turned a little", of three pictures). A wide screen
 * shows both as it is, from the middle.
 *
 * It lands in front of the door, a step left of the middle, where the picture they chose was taken. If someone stands
 * there already, the kit steps them to the first free place round it, and the places with the nearest view come first.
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

/** The places round a landing, the landing itself first, then those with the view nearest the chosen one. */
export function nearestViewFirst<P extends { position: readonly number[] }>(places: readonly P[], door: readonly (readonly [number, number])[], half: number): P[] {
  const turn = (p: P): number => arrivalTurn([p.position[0]!, p.position[2]!], door, half);
  return [...places.slice(0, 1), ...places.slice(1).sort((a, b) => turn(b) - turn(a))];
}
