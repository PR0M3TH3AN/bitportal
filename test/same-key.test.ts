import { describe, expect, it } from "vitest";
import { barMeaning } from "../src/shared/bar-meaning";
import { keyPress, type PressedOn } from "../src/shell/same-key";

const on = (key: string, means = key): PressedOn => ({ key, means });

describe("a press on the bar goes down and comes up on the same key, meaning the same", () => {
  it("does nothing where another key has come under it", () => {
    const p = keyPress();
    p.began(on("main"));
    p.ended(5000);
    expect(p.meant(on("home"), 5005)).toBe(false);
  });
  it("does nothing where the key has come to mean something else", () => {
    const p = keyPress();
    p.began(on("room-join", "Leave the room"));
    p.ended(5000);
    expect(p.meant(on("room-join", "Join the room"), 5005)).toBe(false);
  });
  it("counts on the key it began on, and the next press is a new one", () => {
    const p = keyPress();
    p.began(on("chat"));
    p.ended(5000);
    expect(p.meant(on("chat"), 5005)).toBe(true);
    p.began(on("home"));
    p.ended(6000);
    expect(p.meant(on("home"), 6005)).toBe(true);
  });
  it("doesn't pass from the bar to what is beside it, nor the other way", () => {
    const p = keyPress();
    p.began(on("main"));
    expect(p.meant(null, 10)).toBe(false);
    p.began(null);
    expect(p.meant(on("home"), 20)).toBe(false);
    p.began(null);
    expect(p.meant(null, 30)).toBe(true);
  });
  it("lets a click through that no press came before", () => {
    const p = keyPress();
    expect(p.meant(on("home"), 10)).toBe(true);
    // Slid off a key and lifted: no click came of it, and a later one isn't its.
    p.began(on("main"));
    p.ended(1000);
    expect(p.meant(on("home"), 9000)).toBe(true);
    p.began(on("main"));
    p.dropped();
    expect(p.meant(on("home"), 9100)).toBe(true);
  });
  it("takes a count for no change of meaning", () => {
    expect(barMeaning("Chat: 2 new")).toBe(barMeaning("Chat"));
    expect(barMeaning("Fire 12")).toBe(barMeaning("Fire 11"));
    expect(barMeaning("Leave the room")).not.toBe(barMeaning("Join the room"));
    expect(barMeaning("Turn microphone on")).not.toBe(barMeaning("Turn microphone off"));
    expect(barMeaning("3D")).toBe("3D");
  });
});
