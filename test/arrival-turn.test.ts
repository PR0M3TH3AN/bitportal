import { describe, expect, it } from "vitest";
import { arrivalTurn, DOOR_CLEAR, DOOR_HALF, doorEdges, TURN_MOST } from "../src/walk/arrival-turn.js";
import { wallPlace } from "../src/shared/wall.js";

/** The Cyberspace door where the room stands it: the first of the frames, a step left of straight ahead. */
const place = wallPlace(0);
const DOOR = doorEdges(place, -place.theta);
const HALF = 26;
const leftEdge = (eye: readonly [number, number], turn: number) => Math.min(...DOOR.map(([x, z]) => (Math.atan2(x - eye[0], eye[1] - z) * 180) / Math.PI)) - turn;

describe("the turn an upright phone arrives with", () => {
  it("goes by the door as it stands, square to the middle of the room", () => {
    expect(Math.hypot(DOOR[0]![0] - DOOR[1]![0], DOOR[0]![1] - DOOR[1]![1])).toBeCloseTo(DOOR_HALF * 2);
    expect(Math.hypot(...DOOR[0]!)).toBeCloseTo(Math.hypot(...DOOR[1]!));
  });

  it("is about ten degrees from the middle of the room, and the owner's fifteen from in front of the door", () => {
    expect(arrivalTurn([0, 0], DOOR, HALF)).toBeGreaterThan(10);
    expect(arrivalTurn([0, 0], DOOR, HALF)).toBeLessThan(12);
    expect(arrivalTurn([place.x, 0], DOOR, HALF)).toBe(TURN_MOST);
  });

  it("keeps the whole door in the picture from every step off the middle", () => {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const eye = [Math.cos(a) * 1.3, Math.sin(a) * 1.3] as const;
      const turn = arrivalTurn(eye, DOOR, HALF);
      expect(turn).toBeGreaterThan(0);
      expect(turn).toBeLessThanOrEqual(TURN_MOST);
      expect(leftEdge(eye, turn)).toBeGreaterThanOrEqual(-HALF + DOOR_CLEAR - 1e-9);
    }
  });

  it("is none where the door is already at the picture's edge, or where it stands isn't known", () => {
    expect(arrivalTurn([6, 0], DOOR, HALF)).toBe(0);
    expect(arrivalTurn([0, 0], [[Number.NaN, 0]], HALF)).toBe(0);
  });
});
