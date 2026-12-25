import { describe, expect, it } from "vitest";
import { BEFORE_DOOR, besideDoor, forgetBack, keepBack, parseBack, takeBack, type Back } from "../src/shared/cyber-back.js";

const store = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), size: () => m.size };
};
const back: Back = { by: "door", arm: "feed", along: 25.5, id: "37300:a:b", x: 26, z: 600, yaw: -1.5, query: "forge", topic: "" };
const NOW = 1_800_000_000_000;

describe("where they left Cyberspace", () => {
  it("is given back once, and then the next arrival is like any other", () => {
    const s = store();
    keepBack(back, s, NOW);
    expect(takeBack(s, NOW + 60_000)).toEqual(back);
    expect(takeBack(s, NOW + 60_000)).toBeNull();
    expect(s.size()).toBe(0);
  });

  it("goes with everything searched for when it is forgotten", () => {
    const s = store();
    keepBack(back, s, NOW);
    forgetBack(s);
    expect(s.size()).toBe(0);
  });

  it("is nothing where it is old, from ahead of time, or not a place", () => {
    const at = (o: object) => parseBack(JSON.stringify({ ...back, at: NOW, ...o }), NOW);
    expect(at({})).toEqual(back);
    expect(at({ at: NOW - 13 * 3600_000 })).toBeNull();
    expect(at({ at: NOW + 3600_000 })).toBeNull();
    expect(at({ at: undefined })).toBeNull();
    expect(at({ arm: "elsewhere" })).toBeNull();
    expect(at({ x: "0" })).toBeNull();
    expect(at({ along: null })).toBeNull();
    expect(at({ by: "wish" })).toBeNull();
    expect(at({ query: "x".repeat(500) })?.query).toHaveLength(80);
    expect(at({ query: 5 })?.query).toBe("");
    expect(parseBack("{", NOW)).toBeNull();
    expect(parseBack(null, NOW)).toBeNull();
  });

  it("costs nothing where the browser keeps nothing", () => {
    const shut = { getItem: () => { throw new Error("no"); }, setItem: () => { throw new Error("no"); }, removeItem: () => { throw new Error("no"); } };
    expect(() => keepBack(back, shut, NOW)).not.toThrow();
    expect(takeBack(shut, NOW)).toBeNull();
    expect(() => forgetBack(shut)).not.toThrow();
  });
});

describe("standing by the door they left through", () => {
  const PHONE = 24.8;
  /** Degrees to the right of where they look, of a spot in the hall. */
  const seen = (p: ReturnType<typeof besideDoor>, x: number, along: number) => (Math.atan2(x - p.x, along - p.along) * 180) / Math.PI - p.turn;

  it("has the whole door at the side of the picture and the next on that side in it too, on a phone", () => {
    for (const side of [-1, 1]) {
      const p = besideDoor(side * 2.2, 25.5, PHONE);
      for (const edge of [-0.95, 0.95]) {
        expect(Math.abs(seen(p, side * 2.2, 25.5 + edge))).toBeLessThan(PHONE);
        expect(Math.abs(seen(p, side * 2.2, 28 + edge))).toBeLessThan(PHONE);
      }
      expect(Math.sign(seen(p, side * 2.2, 25.5))).toBe(side);
    }
  });

  it("looks down the hall where the picture is wide enough, and stands inside it at the first door", () => {
    expect(besideDoor(2.2, 25.5, 70).turn).toBe(0);
    const first = besideDoor(-2.2, 3, PHONE);
    expect(first.along).toBeCloseTo(3 - BEFORE_DOOR);
    expect(first.along).toBeGreaterThan(0);
    expect(Math.abs(first.x)).toBeLessThan(2.05);
  });

  it("stands too far off for the door to take them again", () => {
    const p = besideDoor(2.2, 25.5, PHONE);
    expect(Math.hypot(2.2 - p.x, 25.5 - p.along)).toBeGreaterThan(3.05);
  });
});
