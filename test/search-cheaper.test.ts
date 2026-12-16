import { describe, expect, it } from "vitest";
import { finalizeEvent, verifyCounts } from "@nswp/core";
import { verifiedEvent } from "../src/shared/verified.js";
import { accessOf, ACCESS_KEPT_MS } from "../src/shared/access-lists.js";

// A search in Cyberspace, cheaper each frame (the performance session's profile, 2026-12-16): an event object already
// found good isn't hashed again, and the room's lists are worked out once while they stay the same.
const SK = new Uint8Array(32).fill(11);
const event = (content = "hello") => finalizeEvent({ kind: 1, created_at: 1_800_000_000, content, tags: [] }, SK);

describe("an event already found good", () => {
  it("the same object is good again with no work; a copy is checked in full; a changed copy is refused", () => {
    const e = event();
    expect(verifiedEvent(e)).toBe(true);
    const counted = { ...verifyCounts };
    expect(verifiedEvent(e)).toBe(true);
    expect(verifyCounts).toEqual(counted); // not hashed, not looked up
    const copy = { ...e };
    expect(verifiedEvent(copy)).toBe(true);
    expect(verifyCounts.remembered).toBe(counted.remembered + 1); // hashed, its signature remembered by the kit
    expect(verifiedEvent({ ...e, content: "changed" })).toBe(false);
    expect(verifiedEvent(null)).toBe(false);
    expect(verifiedEvent({ id: "x" })).toBe(false);
  });

  it("an event found good can't be changed after: its fields and tags are frozen, and it is still the event signed", () => {
    const e = event("signed") as { content: string; tags: string[][]; id: string };
    e.tags = [["t", "x"]]; // before it is checked: an event as it came, which now doesn't match its id
    expect(verifiedEvent(e)).toBe(false);
    const good = event("signed");
    expect(verifiedEvent(good)).toBe(true);
    expect(Object.isFrozen(good) && Object.isFrozen(good.tags)).toBe(true);
    expect(() => {
      (good as { content: string }).content = "changed";
    }).toThrow(TypeError);
    expect(() => good.tags.push(["t", "added"])).toThrow(TypeError);
    expect(good.content).toBe("signed");
    expect(good.tags).toEqual([]);
    expect(verifiedEvent(good)).toBe(true);
    // A different body under the same id and signature, a new object: hashed by the kit, and refused.
    expect(verifiedEvent({ ...good, content: "changed" })).toBe(false);
  });

  it("an event found good with tags: each tag frozen too", () => {
    const e = finalizeEvent({ kind: 1, created_at: 1_800_000_000, content: "", tags: [["t", "a"]] }, SK);
    expect(verifiedEvent(e)).toBe(true);
    expect(() => {
      e.tags[0]![1] = "b";
    }).toThrow(TypeError);
    expect(e.tags[0]).toEqual(["t", "a"]);
  });

  it("a bad event is never remembered as good", () => {
    const bad = { ...event("x"), content: "y" };
    expect(verifiedEvent(bad)).toBe(false);
    expect(verifiedEvent(bad)).toBe(false);
  });
});

describe("the room's lists, worked out once while they stay the same", () => {
  it("the same arrays give the same reading; a replaced one, or a reading too old, is worked out again", () => {
    const a: unknown[] = [];
    const b: unknown[] = [event("list")];
    const t = 1_800_000_000_000;
    const first = accessOf([a, b], t);
    expect(accessOf([a, b], t + 1000)).toBe(first);
    // An array replaced, even with the same events in it: worked out again.
    const again = accessOf([a, [...b]], t + 2000);
    expect(again).not.toBe(first);
    // Too old: worked out again.
    const later = accessOf([a, b], t + 2000 + ACCESS_KEPT_MS);
    expect(later).not.toBe(again);
    // A clock gone back: worked out again, never kept.
    expect(accessOf([a, b], t)).not.toBe(later);
  });
});
