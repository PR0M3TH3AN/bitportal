import { describe, expect, it } from "vitest";
import { clearLine, createCornerWalk, noFurther, wayRound, type Spot } from "../src/walk/round-corners.js";

// Cyberspace's floor, by its own measures (src/walk/cyberspace.ts): the crossing, the way in, and three halls.
const may = (x: number, z: number): boolean =>
  (Math.abs(x) <= 3.6 && Math.abs(z) <= 3.6) || (Math.abs(x) <= 2.6 && z >= -2.6 && z <= 11.5) || (Math.abs(z) < 2.05 && Math.abs(x) <= 40) || (Math.abs(x) < 2.05 && z <= 0 && z >= -40);
const corners: Spot[] = [[-1.8, -1.8], [-1.8, 1.8], [1.8, -1.8], [1.8, 1.8]];
const ARRIVAL: Spot = [0, 9];

function walker(at: Spot, blocked = () => {}) {
  const here: [number, number] = [at[0], at[1]];
  let clock = 0;
  const walk = createCornerWalk({ where: () => here, canStand: may, move: (dx, dz) => { here[0] += dx; here[1] += dz; }, corners: () => corners, now: () => clock, onBlocked: blocked });
  return { here, walk, later: (ms: number) => (clock += ms), run: (most = 60) => { let s = 0; for (; walk.going && s < most; s += 1 / 30) walk.update(1 / 30); return s; } };
}

describe("a tapped walk goes round a corner", () => {
  it("is the fault as it was found: straight from the arrival to the first door isn't floor", () => {
    expect(clearLine(ARRIVAL, [7, -0.6], may)).toBe(false);
    expect(wayRound(ARRIVAL, [0, 4], corners, may)).toEqual([[0, 4]]);
  });

  it("reaches every place in every hall, from the arrival, from each corner of the floor and from the halls' ends", () => {
    const starts: Spot[] = [ARRIVAL, [-2.55, 11.4], [2.55, 11.4], [2.55, 9], [3.54, 2.3], [3.55, 3.55], [-3.55, 3.55], [3.55, -3.55], [-3.55, -3.55], [30, 2], [-30, -2], [2, -30]];
    const ends: Spot[] = [6, 12, 20, 38].flatMap((along) => [-0.6, 0.6].flatMap((side): Spot[] => [[along, side], [-along, side], [side, -along]]));
    for (const from of starts) for (const to of ends) {
      let blocked = 0;
      const w = walker(from, () => blocked++);
      w.walk.press(to, true);
      w.run();
      expect(Math.hypot(w.here[0] - to[0], w.here[1] - to[1]), `${from} to ${to}`).toBeLessThan(0.05);
      expect(blocked, `${from} to ${to}`).toBe(0);
    }
  });

  it("takes the nearer corner, and not the middle", () => {
    expect(wayRound(ARRIVAL, [10, 0], corners, may)).toEqual([[1.8, 1.8], [10, 0]]);
  });

  it("goes no further than a press on the floor reaches, along the way", () => {
    const w = walker(ARRIVAL);
    w.walk.press([10, 0]);
    w.run();
    const [x, z] = w.here;
    expect(Math.hypot(x, z - 9)).toBeCloseTo(6, 1);
    expect(noFurther([0, 0], [[3, 0], [3, 9]], 5)).toEqual([[3, 0], [3, 2]]);
  });

  it("walks the turn at a walk: a new stretch is no double tap; two quick taps are a run all the way", () => {
    const slow = walker(ARRIVAL);
    slow.walk.press([10, 0], true);
    const walked = slow.run();
    const fast = walker(ARRIVAL);
    fast.walk.press([10, 0], true);
    fast.later(200);
    fast.walk.press([10, 0], true);
    expect(walked / fast.run()).toBeCloseTo(1.75, 1);
  });

  it("adds a later tap to the way being walked, and forgets all of it when stopped", () => {
    const w = walker(ARRIVAL);
    w.walk.press([10, 0], true);
    w.later(1000);
    w.walk.press([12, 1]);
    expect(w.walk.path).toEqual([[1.8, 1.8], [10, 0], [12, 1]]);
    w.walk.stop();
    expect([w.walk.going, w.walk.path]).toEqual([false, []]);
    w.walk.update(1);
    expect(w.here).toEqual([0, 9]);
  });

  it("without a way round, goes straight there as far as it can, and can be sent on from where it stopped", () => {
    let blocked = 0;
    const w = walker(ARRIVAL, () => blocked++);
    w.walk.press([20, 20], true);
    w.run();
    expect([blocked, w.walk.going]).toEqual([1, false]);
    w.later(1000);
    w.walk.press([10, 0], true);
    w.run();
    expect(w.here[0]).toBeCloseTo(10, 1);
  });
});
