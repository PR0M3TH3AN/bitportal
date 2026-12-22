import { describe, expect, it } from "vitest";
import { arrivalTurn, DOOR_CLEAR, TURN_MOST } from "../src/walk/arrival-turn.js";

/** The Cyberspace door as the room has it: straight ahead on a circle of ten metres, about 2.6 m across. */
const DOOR = [[-1.3, -10], [1.3, -10], [-1.3, -9.6], [1.3, -9.6]] as const;
const HALF = 26;
const leftEdge = (eye: readonly [number, number], turn: number) => Math.min(...DOOR.map(([x, z]) => (Math.atan2(x - eye[0], eye[1] - z) * 180) / Math.PI)) - turn;

describe("the turn an upright phone arrives with", () => {
  it("is the owner's picture from the middle of the room", () => {
    expect(arrivalTurn([0, 0], DOOR, HALF)).toBe(TURN_MOST);
  });

  it("keeps the whole door in the picture from every step off the middle", () => {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const eye = [Math.cos(a) * 1.3, Math.sin(a) * 1.3] as const;
      const turn = arrivalTurn(eye, DOOR, HALF);
      expect(turn).toBeGreaterThan(8);
      expect(turn).toBeLessThanOrEqual(TURN_MOST);
      expect(leftEdge(eye, turn)).toBeGreaterThanOrEqual(-HALF + DOOR_CLEAR - 1e-9);
    }
  });

  it("is none where the door is already at the picture's edge, or there is no door to go by", () => {
    expect(arrivalTurn([6, 0], DOOR, HALF)).toBe(0);
    expect(arrivalTurn([0, 0], [], HALF)).toBe(TURN_MOST);
    expect(arrivalTurn([0, 0], [[Number.NaN, 0]], HALF)).toBe(0);
  });
});
