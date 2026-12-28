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

  it("goes to the door tapped last, from where they are and at the pace they had, and not by the first", () => {
    for (const [first, better] of [[[12, 0.6], [-6, -0.6]], [[20, 0.6], [6, -0.6]], [[0.6, -12], [12, 0.6]]] as [Spot, Spot][]) for (const quick of [150, 500, 3000]) {
      const w = walker(ARRIVAL);
      w.walk.press(first, true, [180, 400]);
      for (let s = 0; s < quick / 1000; s += 1 / 30) w.walk.update(1 / 30);
      w.later(quick);
      const from: Spot = [w.here[0], w.here[1]];
      w.walk.press(better, true, [90, 420]);
      expect(w.walk.path).toEqual(wayRound(from, better, corners, may));
      let nearest = Infinity;
      let s = 0;
      for (; w.walk.going && s < 60; s += 1 / 30) { w.walk.update(1 / 30); nearest = Math.min(nearest, Math.hypot(w.here[0] - first[0], w.here[1] - first[1])); }
      expect(Math.hypot(w.here[0] - better[0], w.here[1] - better[1])).toBeLessThan(0.05);
      expect(nearest).toBeGreaterThan(5);
      // A walk still, however soon the second door was tapped: the same time as walking there from there.
      const plain = walker(from);
      plain.walk.press(better, true);
      expect(Math.abs(plain.run() - s)).toBeLessThan(0.2);
    }
  });

  it("keeps running to the better door, and changes nothing for the door they are walking to already", () => {
    const run = walker(ARRIVAL);
    run.walk.press([12, 0], true); run.later(100); run.walk.press([12, 0], true); run.later(800); run.walk.press([-12, 0], true);
    const ran = run.run();
    const walk = walker(ARRIVAL);
    walk.walk.press([-12, 0], true);
    for (let i = 0; i < 30; i++) walk.walk.update(1 / 30);
    walk.later(1000);
    const way = walk.walk.path;
    walk.walk.press([-12, 0], true, [40, 40]);
    expect(walk.walk.path).toEqual(way);
    expect((walk.run() + 1) / ran).toBeCloseTo(1.75, 1);
  });

  it("tapped again and again at the same spot of the screen, on the way to a door, still goes to that door", () => {
    const w = walker(ARRIVAL);
    const spot: Spot = [180, 400];
    w.walk.press([10, 0], true, spot);
    const taps = [250, 700, 900, 990].map((ms, i) => {
      w.later(ms);
      for (let s = 0; s < 0.3; s += 1 / 30) w.walk.update(1 / 30);
      return w.walk.sameWish([spot[0] + i * 3, spot[1]]);
    });
    expect(taps).toEqual([true, true, true, true]);
    expect(w.walk.path.at(-1)).toEqual([10, 0]);
    w.run();
    expect(w.here[0]).toBeCloseTo(10, 1);
    // There: the next tap is a wish of its own, and goes through the door.
    expect(w.walk.sameWish(spot)).toBe(false);
  });

  it("takes a tap elsewhere on the screen, after a pause, or on the way to a spot on the floor, for a wish of its own", () => {
    const tapped = (whole: boolean, ms: number, at: Spot) => { const w = walker(ARRIVAL); w.walk.press([10, 0], whole, [180, 400]); w.later(ms); return w.walk.sameWish(at); };
    expect([tapped(true, 500, [180, 400]), tapped(true, 500, [230, 400]), tapped(true, 1200, [180, 400]), tapped(false, 500, [180, 400])]).toEqual([true, false, false, false]);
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
