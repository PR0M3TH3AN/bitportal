import { describe, expect, it } from "vitest";
import { keyPress } from "../src/shell/same-key";

describe("a press on the bar is for the key it began on", () => {
  it("does nothing where another key has come under the finger", () => {
    const p = keyPress<string>();
    p.began("main");
    p.ended(5000);
    expect(p.meant("home", 5005)).toBe(false);
  });
  it("stands on the key it began on, and the next press is a new one", () => {
    const p = keyPress<string>();
    p.began("chat");
    p.ended(5000);
    expect(p.meant("chat", 5005)).toBe(true);
    p.began("home");
    p.ended(6000);
    expect(p.meant("home", 6005)).toBe(true);
  });
  it("lets a click through that no press came before", () => {
    const p = keyPress<string>();
    expect(p.meant("home", 10)).toBe(true);
    // Slid off a key and lifted: no click came of it, and a later one isn't its.
    p.began("main");
    p.ended(1000);
    expect(p.meant("home", 9000)).toBe(true);
    p.began("main");
    p.dropped();
    expect(p.meant("home", 9100)).toBe(true);
  });
  it("leaves everything off the bar alone", () => {
    const p = keyPress<string>();
    p.began("main");
    expect(p.meant(null, 10)).toBe(true);
    p.began(null);
    expect(p.meant("home", 20)).toBe(true);
  });
});
