import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { passingLine } from "../src/shell/passing-line.js";

/** The line as the page has it, with only what is asked of it. */
const lineOf = () => ({ hidden: true, textContent: "", style: { top: "" }, getBoundingClientRect: () => ({ left: 400, right: 880 }) }) as unknown as HTMLElement;

describe("the line said once in somebody else's world", () => {
  let tab: { visibilityState: string };
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "performance"] });
    vi.stubGlobal("document", (tab = { visibilityState: "visible" }));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  const start = () => {
    const at = { here: true, clear: true, vr: false, taken: 0 }, line = lineOf(), seen = vi.fn(), gone = vi.fn(), topTaken = vi.fn(() => at.taken);
    passingLine({ line, words: "Said once.", ms: 8000, here: () => at.here, clear: () => at.clear, unread: () => at.vr, topTaken, seen, gone });
    return { at, line, seen, gone, topTaken };
  };

  it("is in sight for its time, then goes, and says once that it was seen", () => {
    const { line, seen, gone } = start();
    expect([line.hidden, line.textContent]).toEqual([false, "Said once."]);
    vi.advanceTimersByTime(7750);
    expect(line.hidden).toBe(false);
    vi.advanceTimersByTime(250);
    expect(line.hidden).toBe(true);
    expect(seen).toHaveBeenCalledTimes(1);
    expect(gone).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("stands below what the menu has at the top, also where that comes or grows later", () => {
    const { at, line, topTaken } = start();
    expect(line.style.top).toBe("");
    expect(topTaken).toHaveBeenLastCalledWith(400, 880);
    at.taken = 65.2;
    vi.advanceTimersByTime(250);
    expect(line.style.top).toBe("78px");
    at.taken = 140;
    vi.advanceTimersByTime(250);
    expect(line.style.top).toBe("152px");
  });

  it("steps aside while something stands over the place, and comes back for the time it has left", () => {
    const { at, line } = start();
    vi.advanceTimersByTime(3000);
    at.clear = false;
    vi.advanceTimersByTime(60_000);
    expect(line.hidden).toBe(true);
    at.clear = true;
    vi.advanceTimersByTime(250);
    expect(line.hidden).toBe(false);
    vi.advanceTimersByTime(4500);
    expect(line.hidden).toBe(false);
    vi.advanceTimersByTime(500);
    expect(line.hidden).toBe(true);
  });

  it("stays up while the world says a headset is presenting, its time standing still, and isn't counted as seen", () => {
    const { at, line, seen } = start();
    vi.advanceTimersByTime(2000);
    at.vr = true;
    vi.advanceTimersByTime(60_000);
    expect(line.hidden).toBe(false);
    at.vr = false;
    vi.advanceTimersByTime(5500);
    expect(line.hidden).toBe(false);
    vi.advanceTimersByTime(1000);
    expect(line.hidden).toBe(true);
    expect(seen).toHaveBeenCalledTimes(1);
  });

  it("isn't counted as seen in a tab that isn't, and goes for good with the place", () => {
    tab.visibilityState = "hidden";
    const { at, line, seen } = start();
    vi.advanceTimersByTime(20_000);
    expect([line.hidden, seen.mock.calls.length]).toEqual([true, 0]);
    tab.visibilityState = "visible";
    vi.advanceTimersByTime(250);
    expect([line.hidden, seen.mock.calls.length]).toEqual([false, 1]);
    at.here = false;
    vi.advanceTimersByTime(250);
    at.here = true;
    vi.advanceTimersByTime(20_000);
    expect(line.hidden).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });
});
