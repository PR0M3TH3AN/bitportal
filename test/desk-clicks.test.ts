import { describe, expect, it } from "vitest";
import { doorClicks, mouseHold, REFUSED_WITHIN } from "../src/walk/desk-clicks.js";

describe("a click on a door, where a door is walked into", () => {
  const door = { door: true, item: false, does: "nothing" };
  it("is answered twice in a visit, and then no more", () => {
    const says = doorClicks();
    expect([says(door), says(door), says(door)]).toEqual([true, true, false]);
  });
  it("says nothing for a click that did something, met no door, or is what they hold's, and doesn't count it", () => {
    const says = doorClicks();
    expect(says({ ...door, does: "panel" })).toBe(false);
    expect(says({ ...door, door: false })).toBe(false);
    expect(says({ ...door, item: true })).toBe(false);
    expect([says(door), says(door)]).toEqual([true, true]);
  });
});

describe("a browser that won't let the page hold the mouse", () => {
  it("is known from the refusal of their own press, once", () => {
    const hold = mouseHold();
    hold.pressed(1000);
    expect(hold.failed(1010)).toBe(true);
    expect(hold.refused).toBe(true);
    expect(hold.failed(1020)).toBe(false);
  });
  it("is not taken from a request no press of theirs made", () => {
    const hold = mouseHold();
    expect(hold.failed(10)).toBe(false);
    hold.pressed(1000);
    expect(hold.failed(1001 + REFUSED_WITHIN)).toBe(false);
    expect(hold.refused).toBe(false);
  });
  it("is not taken from the moment after Escape, on a page that has held it", () => {
    const hold = mouseHold();
    hold.held();
    hold.pressed(1000);
    expect(hold.failed(1010)).toBe(false);
  });
});
