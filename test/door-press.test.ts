import { describe, expect, it } from "vitest";
import { keepPress, takePress } from "../src/shared/door-press.js";

const memory = (): Storage => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } as unknown as Storage;
};

describe("when a door was pressed, for the page that checks it", () => {
  it("is read once", () => {
    const s = memory();
    keepPress(1000.4, s);
    expect(takePress(1600, () => s)).toBe(1000);
    expect(takePress(1600, () => s)).toBeNull();
  });
  it("is nobody's press from long ago, from later, or that isn't a time, and is gone all the same", () => {
    for (const kept of ["1000", "900000", "soon", ""]) {
      const s = memory();
      s.setItem("bitportal:door-pressed", kept);
      expect(takePress(500_000, () => s)).toBeNull();
      expect(s.getItem("bitportal:door-pressed")).toBeNull();
    }
  });
  it("is nothing in a browser that keeps nothing", () => {
    expect(takePress(1000, () => { throw new Error("no storage"); })).toBeNull();
    expect(() => keepPress(1000, { setItem() { throw new Error("full"); } } as unknown as Storage)).not.toThrow();
  });
});
