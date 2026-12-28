import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { holdWhilePressed } from "../src/agents/press-hold.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });
function made() {
  const area = new EventTarget(), page = new EventTarget(), free = vi.fn();
  return { area, page, free, held: holdWhilePressed(area, free, page) };
}
const say = (to: EventTarget, what: string) => to.dispatchEvent(new Event(what));

it("holds the list from the press until its click has been heard, however late a touch screen says it", () => {
  const { area, page, free, held } = made();
  expect(held()).toBe(false);
  say(area, "pointerdown");
  vi.advanceTimersByTime(500);
  say(page, "pointerup");
  vi.advanceTimersByTime(50);
  expect(held()).toBe(true);
  say(page, "click");
  expect(held()).toBe(true); // the row's own handler comes first
  vi.advanceTimersByTime(0);
  expect(held()).toBe(false);
  vi.advanceTimersByTime(5000);
  expect(free).toHaveBeenCalledTimes(1);
});

it("lets go where no click comes: a scroll, a finger moved away, one that stays down", () => {
  for (const [ends, ms] of [["pointercancel", 0], ["pointerup", 80], ["", 2000]] as const) {
    const { area, page, free, held } = made();
    say(area, "pointerdown");
    if (ends) say(page, ends);
    vi.advanceTimersByTime(ms);
    expect([ends, held(), free.mock.calls.length]).toEqual([ends, false, 1]);
  }
});

it("an action can redraw the restored row before focus moves and the queued release leaves it alone", () => {
  const { area, page, free, held } = made();
  say(area, "pointerdown");
  say(page, "pointerup");
  say(page, "click");
  held.acted();
  expect(held()).toBe(false);
  expect(free).toHaveBeenCalledOnce();
  vi.advanceTimersByTime(2000);
  expect(free).toHaveBeenCalledOnce();
});

it("does nothing for a press anywhere else", () => {
  const { page, free, held } = made();
  for (const what of ["pointerdown", "pointerup", "click"]) say(page, what);
  vi.advanceTimersByTime(5000);
  expect([held(), free.mock.calls.length]).toEqual([false, 0]);
});
