import { expect, it } from "vitest";
import { messageClock, messageTime } from "../src/shared/agent-time.js";

it("uses the local calendar day and retains the exact instant", () => {
  const now = new Date(2026, 11, 20, 0, 5);
  const at = now.getTime()/1000;
  const stamp = messageTime(at, now)!;
  expect(stamp.iso).toBe(now.toISOString());
  expect(stamp.label).toBe(messageClock(at));
  expect(stamp.label).toBe(new Intl.DateTimeFormat(undefined, {hour:"numeric",minute:"2-digit"}).format(now));
  const earlier = messageTime(at-600, now)!;
  expect(earlier.label).toContain(earlier.time);
  expect(earlier.label).not.toBe(earlier.time);
  expect(messageTime(at, new Date(2027,0,1))!.label).toContain(now.toLocaleDateString());
});

it("omits missing and invalid clocks without breaking the conversation", () => {
  for (const at of [0, -1, NaN, Infinity, Number.MAX_SAFE_INTEGER]) {
    expect(messageTime(at)).toBeNull();
    expect(messageClock(at)).toBe("");
  }
});
