/**
 * How far an upright phone is turned to the right as someone arrives in the room, so that the ringed planet comes into
 * the picture beside the Cyberspace door (the owner, 2026-12-21: "turned a little", of three pictures). A wide screen
 * shows both as it is.
 *
 * The door is what they came for, so it stays whole: where a visitor stands varies by a step or so, and from a spot to
 * its right the same turn would cut it off. They are turned less there.
 */
/** The turn in the picture the owner chose, in degrees. */
export const TURN_MOST = 15;
/** Kept between the door's edge and the picture's, in degrees. */
export const DOOR_CLEAR = 1.5;

/**
 * Degrees to the right, from 0 to `TURN_MOST`. `eye` and `door` (its corners) are x and z in the room, where they face
 * down −z; `half` is half of what the picture takes in from side to side, in degrees.
 */
export function arrivalTurn(eye: readonly [number, number], door: readonly (readonly [number, number])[], half: number): number {
  const leftmost = Math.min(...door.map(([x, z]) => (Math.atan2(x - eye[0], eye[1] - z) * 180) / Math.PI));
  const turn = Math.min(TURN_MOST, leftmost + half - DOOR_CLEAR);
  return Number.isFinite(turn) ? Math.max(0, turn) : 0;
}
