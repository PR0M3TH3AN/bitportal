import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOST_MS, watchGraphics } from "../src/walk/no-graphics.js";

const set = () => {
  const canvas = new EventTarget();
  const page = Object.assign(new EventTarget(), { visibilityState: "visible" as DocumentVisibilityState });
  const up: string[] = [];
  watchGraphics(canvas, () => "your room", page as unknown as Document, (place) => (up.push(place), { remove: () => void up.pop() }));
  const look = (how: DocumentVisibilityState): void => {
    page.visibilityState = how;
    page.dispatchEvent(new Event("visibilitychange"));
  };
  return { up, look, lose: () => canvas.dispatchEvent(new Event("webglcontextlost")), restore: () => canvas.dispatchEvent(new Event("webglcontextrestored")) };
};
beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

describe("the picture taken away once it was there", () => {
  it("is said only where it hasn't come back in a few seconds, and the card goes if it does", () => {
    const g = set();
    g.lose();
    vi.advanceTimersByTime(LOST_MS - 1);
    expect(g.up).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(g.up).toEqual(["your room"]);
    g.restore();
    expect(g.up).toEqual([]);
  });
  it("says nothing where it came back in time", () => {
    const g = set();
    g.lose();
    vi.advanceTimersByTime(500);
    g.restore();
    vi.advanceTimersByTime(60_000);
    expect(g.up).toEqual([]);
  });
  it("counts only time in view, and says it once", () => {
    const g = set();
    g.look("hidden");
    g.lose();
    vi.advanceTimersByTime(60_000);
    expect(g.up).toEqual([]);
    g.look("visible");
    vi.advanceTimersByTime(LOST_MS);
    g.look("hidden");
    g.look("visible");
    vi.advanceTimersByTime(60_000);
    expect(g.up).toEqual(["your room"]);
  });
});
