import { describe, expect, it } from "vitest";
import { SETTLED_MS, SPOKEN_MS, TOLD_MS, countingClock, pointing, quietAfter } from "../src/shell/counting.js";

/** The clock asked every half second for `ms`, and what it said last. */
const run = (clock: ReturnType<typeof countingClock>, from: number, ms: number, s: { clear: boolean; held: boolean }) => {
  let said = "";
  for (let t = from; t <= from + ms; t += 500) said = clock(t, s);
  return said;
};
const free = { clear: true, held: false };

describe("the line that tells what is counted, over the place", () => {
  it("leaves them alone at first, and has told them after twelve seconds in sight", () => {
    const clock = countingClock();
    expect(run(clock, 0, SETTLED_MS - 500, free)).toBe("away");
    expect(clock(SETTLED_MS, free)).toBe("up");
    expect(run(clock, SETTLED_MS + 500, TOLD_MS - 1000, free)).toBe("up");
    expect(clock(SETTLED_MS + TOLD_MS, free)).toBe("told");
  });

  it("counts no time while something stands over the place, and goes on where it was", () => {
    const clock = countingClock();
    run(clock, 0, SETTLED_MS + 6000, free);
    expect(run(clock, 9500, 60_000, { clear: false, held: false })).toBe("away");
    expect(run(clock, 70_000, SETTLED_MS - 1000, free)).toBe("away");
    expect(run(clock, 72_500, 5500, free)).toBe("up");
    expect(run(clock, 78_500, 0, free)).toBe("told");
  });

  it("stays while they point at it or are in it, however long, and that isn't time to read it by", () => {
    const clock = countingClock();
    run(clock, 0, SETTLED_MS, free);
    expect(run(clock, SETTLED_MS + 500, 120_000, { clear: true, held: true })).toBe("up");
  });

  it("takes no mouse that only lies where the line comes for pointing, and a moved one only for some seconds", () => {
    const mouse = pointing();
    expect(mouse.now(0)).toBe(false);
    mouse.moved(600, 100, 0); // "entered", as the line came up under it
    mouse.moved(600, 100, 200); // said again, in the same place
    expect(mouse.now(300)).toBe(false);
    mouse.moved(604, 101, 1000);
    expect(mouse.now(4500)).toBe(true);
    expect(mouse.now(5500)).toBe(false);
    mouse.moved(610, 101, 6000);
    mouse.left();
    expect(mouse.now(6100)).toBe(false);
  });

  it("is read out once the menu's last new message is some seconds old, not at every look while one stands", () => {
    const quiet = quietAfter(), first = {}, second = {};
    expect(quiet(0, [])).toBe(true);
    expect(quiet(500, [first])).toBe(false);
    expect(quiet(2000, [first, second])).toBe(false);
    expect(quiet(500 + SPOKEN_MS, [first, second])).toBe(false);
    expect(quiet(2000 + SPOKEN_MS, [first, second])).toBe(true);
  });

  it("takes a tab that slept for one that showed nothing", () => {
    const clock = countingClock();
    run(clock, 0, SETTLED_MS, free);
    expect(clock(10 * 60_000, free)).toBe("up");
  });
});
