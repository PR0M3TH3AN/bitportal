import { describe, expect, it } from "vitest";
import { BLANK_WORDS, blankFrames, blankPose, FAR, NEAR, nearness } from "../src/walk/blank-frames.js";

describe("the blank frames on the room's wall", () => {
  it("not signed in: the first says where their other doors are, the next how one is saved", () => {
    expect(blankFrames(5, true)).toEqual(["sign-in", "save", "save", "save", "save"]);
    expect(blankFrames(2, true)).toEqual(["sign-in", "save"]);
  });
  it("one frame left is the saving one, and a full wall has none", () => {
    expect(blankFrames(1, true)).toEqual(["save"]);
    expect(blankFrames(0, true)).toEqual([]);
    expect(blankFrames(-1, true)).toEqual([]);
  });
  it("signed in, or not known yet: all of them are for saving", () => {
    expect(blankFrames(3, false)).toEqual(["save", "save", "save"]);
  });
  it("says it in the agreed words", () => {
    const whole = (b: "sign-in" | "save") => [...BLANK_WORDS[b].far, ...BLANK_WORDS[b].near].join(" ");
    expect(whole("sign-in")).toBe("Doors on another device? Sign in to see them here.");
    expect(whole("save")).toBe("Save a door and it goes here");
  });
  it("only the large words from where people arrive, the whole sentence at the frame, and no jump between", () => {
    expect(nearness(10)).toBe(0);
    expect(nearness(FAR)).toBe(0);
    expect(nearness(NEAR)).toBe(1);
    expect(nearness(1)).toBe(1);
    let was = 0;
    for (let m = 10; m >= 1; m -= 0.1) {
      const k = nearness(m);
      expect(k).toBeGreaterThanOrEqual(was);
      expect(k - was).toBeLessThan(0.06);
      was = k;
    }
  });
  it("with reduced motion it is the one or the other", () => {
    for (let m = 10; m >= 1; m -= 0.1) expect([0, 1]).toContain(nearness(m, false));
    expect(nearness(9, false)).toBe(0);
    expect(nearness(3, false)).toBe(1);
  });
  it("the two parts never lie over one another, nor over the button under them", () => {
    // As drawn in main.ts: three lines of 0.26 m, or two of 0.32 m, and up to two of 0.12 m; the button's top is at 0.77 m.
    for (const [says, em, lines, under] of [["sign-in", 0.26, 3, 2], ["save", 0.32, 2, 1]] as const) for (let k = 0; k <= 1; k += 0.05) {
      const farHalf = (em * 1.08 * lines) / 2, nearHalf = (0.12 * 1.08 * under) / 2;
      const p = blankPose(k, says);
      expect(p.far.y - farHalf * p.far.size).toBeGreaterThan(0.77);
      expect(p.near.y - nearHalf * p.near.size).toBeGreaterThan(0.77);
      if (k > 0.95) expect(p.far.y - farHalf * p.far.size).toBeGreaterThan(p.near.y + nearHalf * p.near.size);
    }
  });
});
