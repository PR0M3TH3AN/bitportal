import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { SIGN_IN_PRESS_MS, signInPressedAt, takeSignInPress } from "../src/shared/sign-in-press.js";

const KEY = "bitportal:sign-in-pressed";
const had = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
let kept: Map<string, string>;
beforeEach(() => {
  kept = new Map();
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) } });
});
afterEach(() => {
  if (had) Object.defineProperty(globalThis, "sessionStorage", had);
  else delete (globalThis as { sessionStorage?: unknown }).sessionStorage;
});

describe("a press on Sign in, carried to the room", () => {
  it("is good once", () => {
    kept.set(KEY, "1000");
    expect(signInPressedAt(2000)).toBe(1000);
    expect(takeSignInPress(2000)).toBe(true);
    expect(takeSignInPress(2000)).toBe(false);
  });
  it("is not good after a minute, from the future, or when it isn't a time", () => {
    kept.set(KEY, "1000");
    expect(takeSignInPress(1000 + SIGN_IN_PRESS_MS)).toBe(false);
    kept.set(KEY, "5000");
    expect(takeSignInPress(4000)).toBe(false);
    kept.set(KEY, "yes");
    expect(takeSignInPress(4000)).toBe(false);
    expect(takeSignInPress(4000)).toBe(false);
  });
});
