import { expect, it } from "vitest";
import { matched, standsFor } from "../src/agents/place.js";

const m = (a: string, b: string) => matched([...a], [...b]);
it("keeps every row both have, in order", () => {
  expect(m("abc", "abcd")).toEqual([0, 1, 2, -1]);
  expect(m("abc", "xabc")).toEqual([-1, 0, 1, 2]);
  expect(m("abcd", "bcde")).toEqual([1, 2, 3, -1]);
  expect(m("abc", "aXc")).toEqual([0, -1, 2]);
  expect(m("", "ab")).toEqual([-1, -1]);
  expect(m("ab", "")).toEqual([]);
});
it("tells the same words said twice apart by where they stand", () => {
  expect(m("aba", "abaa")).toEqual([0, 1, 2, -1]);
  expect(m("aba", "xaba")).toEqual([-1, 0, 1, 2]);
  expect(m("abab", "baba")).toEqual([1, 2, 3, -1]);
});
it("never puts a kept row before one it stood after", () => {
  for (const [a, b] of [["abcabc", "cbacba"], ["aabbcc", "abcabc"], ["xyzab", "abxyz"]] as const) {
    const kept = m(a, b).filter((i) => i >= 0);
    expect(kept).toEqual([...kept].sort((x, y) => x - y));
    expect(new Set(kept).size).toBe(kept.length);
  }
});
it("finds what a changed row became", () => {
  expect(standsFor(1, m("abc", "aXc"))).toBe(1);
  expect(standsFor(1, m("abc", "zaXcd"))).toBe(2);
  expect(standsFor(1, m("abc", "ac"))).toBe(-1);
  expect(standsFor(2, m("abc", "abC"))).toBe(2);
  expect(standsFor(1, m("abc", "xyz"))).toBe(1);
});
