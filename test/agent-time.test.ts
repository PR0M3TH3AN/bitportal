import { expect, it } from "vitest";
import { messageClock, messageTime, rowTime, since, spokenTime, fromTime } from "../src/shared/agent-time.js";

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

it("says how long ago a row last wrote, and when a working one has gone quiet", () => {
  const now = 2_000_000_000, min = 60;
  expect([0, 59, 60, 59 * min, 60 * min, 23.9 * 60 * min, 49 * 60 * min].map(s => since(now - s, now)))
    .toEqual(["now", "now", "1 min", "59 min", "1 h", "23 h", "2 d"]);
  expect(since(now + 500, now)).toBe("now"); // a computer whose clock is ahead
  expect(rowTime(now - 14 * min, true, now)).toBe("14 min");
  expect(rowTime(now - 15 * min, true, now)).toBe("quiet 15 min");
  expect(rowTime(now - 95 * min, false, now)).toBe("1 h");
  expect([rowTime(now, true, now), rowTime(0, true, now), since(NaN, now)]).toEqual(["now", "", ""]);
  expect(["", "now", "1 min", "2 min", "1 h", "3 d", "quiet 15 min"].map(spokenTime))
    .toEqual(["", "just now", "1 minute ago", "2 minutes ago", "1 hour ago", "3 days ago", "quiet for 15 minutes"]);
});

it("when it can go on: the hour today, and with its day where that isn't today", () => {
  const noon = new Date(2026, 11, 25, 12).getTime() / 1000, at = (d: number, h: number) => new Date(2026, 11, d, h, 30).getTime() / 1000;
  expect(fromTime(at(25, 18), noon)).toMatch(/^at \D?\d?\d.30/);
  expect(fromTime(at(27, 18), noon)).toMatch(/^from \p{L}+, .*30/u);
  expect(fromTime(0, noon)).toBe("");
});
