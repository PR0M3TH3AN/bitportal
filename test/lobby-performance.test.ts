import { describe, it, expect } from "vitest";
import { SEND_QUESTION, summarize } from "../src/lobby/performance.js";
describe("local lobby benchmark", () => {
  it("says who can read it before anything is sent, in the sentence every app has", () => {
    expect(SEND_QUESTION).toContain("BitPulse's operator and the operator's own AI assistants can read it.");
    expect(SEND_QUESTION).toMatch(/^Send only these numbers and a random receipt to BitPulse\?/);
  });
  it("uses median browser cadence and only gaps exceeding 50 ms", () => {
    const gaps = new Float64Array(500).fill(20);
    gaps.set([50, 80, 51]);
    expect(summarize(gaps)).toEqual({fps: 50, peakMs: 80, slowFrames: 2});
  });
  it("rejects short, invalid and interrupted runs", () => {
    for (const gap of [0, NaN, Infinity, -1, 1001]) {
      const gaps = new Float64Array(600).fill(20);
      gaps[0] = gap;
      expect(summarize(gaps)).toBeUndefined();
    }
    expect(summarize(new Float64Array(499).fill(20))).toBeUndefined();
  });
});
