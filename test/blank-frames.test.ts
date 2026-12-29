import { describe, expect, it } from "vitest";
import { blankFrames, DOORS_ELSEWHERE, SAVE_ONE } from "../src/walk/blank-frames.js";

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
    expect(DOORS_ELSEWHERE.replace("\n", " ")).toBe("Saved doors on another device? Sign in to see them here.");
    expect(SAVE_ONE.replace("\n", " ")).toBe("Save a door and it goes here");
  });
});
