// While whoever answers has surely run out, the first press on Send holds the words back; nothing uncertain ever does.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { surelyOut, type Usage } from "../src/shared/agent-usage.js";
import { holdBack } from "../src/shared/agents-hold.js";
import { deliveryWords, readResult } from "../src/shared/agents-format.js";

const T = Date.parse("2026-12-26T10:00:00Z") / 1000, HOUR = 3600;
const refused = (at = T, reset: number | undefined = T + 2 * HOUR): Usage => ({ at, windows: [], exhausted: true, ...(reset ? { reset } : {}) });
const full = (at = T, used = 100): Usage => ({ at, windows: [{ minutes: 300, used, reset: T + 2 * HOUR }] });
const claude = { kind: "claude", state: "stopped" } as const;
beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(T * 1000); });
afterEach(() => { vi.useRealTimers(); });

it("is certain only by a refusal, or a full window, with a time that hasn't passed", () => {
  expect(surelyOut(refused(), T)).toBe(T + 2 * HOUR);
  expect(surelyOut(refused(T - 30 * HOUR), T)).toBe(T + 2 * HOUR);
  expect(surelyOut(full(), T)).toBe(T + 2 * HOUR);
  expect(surelyOut({ ...full(), exhausted: true }, T)).toBe(T + 2 * HOUR);
  // Only high, old, without a time, or over.
  for (const u of [undefined, full(T, 99), full(T - HOUR - 1), refused(T, 0), refused(T - 3 * HOUR, T - 1), refused(T + 400)]) expect(surelyOut(u, T)).toBe(0);
});

it("lets go by itself when the time has passed, with the page open", () => {
  const changed = vi.fn(), h = holdBack(changed);
  expect(h.press("a", claude, refused())).toBe(true);
  expect(h.words("a", claude, refused())).toMatch(/^Claude can’t answer until .*\d.*\. Your message is still in the box\.$/);
  vi.advanceTimersByTime(2 * HOUR * 1000 - 1);
  expect(changed).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1000);
  expect(changed).toHaveBeenCalledTimes(1);
  expect(h.words("a", claude, refused())).toBe("");
  expect(h.press("a", claude, refused())).toBe(false);
});

it("says nothing before a press, and Send again is held again", () => {
  const h = holdBack(() => {});
  expect(h.words("a", claude, refused())).toBe("");
  expect([h.press("a", claude, refused()), h.press("a", claude, refused())]).toEqual([true, true]);
  expect(h.words("b", claude, refused())).toBe("");
  expect(h.press("a", { ...claude, state: "working" }, refused())).toBe(false);
});

it("Send anyway counts for that chat until the next real refusal", () => {
  const h = holdBack(() => {});
  h.press("a", claude, refused());
  h.pass("a", refused());
  expect(h.words("a", claude, refused())).toBe("");
  expect([h.press("a", claude, refused()), h.press("a", claude, full(T + 60))]).toEqual([false, false]);
  expect(h.press("b", claude, refused())).toBe(true);
  expect(h.press("a", claude, refused(T + 60))).toBe(true);
});

it("a refused turn says so, and that the message is in the chat only where its computer found it there", () => {
  const no = (spent: unknown) => readResult({ ok: false, how: "resume", delivery: "failed", why: "the turn ended with 1", spent });
  expect(deliveryWords(no({ until: T + HOUR, kept: true }), "stopped", "claude")).toBe("Claude has no allowance left. Your message is in the chat, but nobody has answered it yet.");
  expect(deliveryWords(no({ until: T + HOUR }), "stopped", "claude")).toBe("Claude has no allowance left.");
  expect(deliveryWords(no({ credits: true, kept: true }), "idle", "codex")).toBe("Codex has no allowance left. Your message is in the chat, but nobody has answered it yet.");
  expect(deliveryWords(no(undefined), "stopped", "claude")).toBe("Its turn ended early. It may not have answered.");
});
