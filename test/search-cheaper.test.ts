import { describe, expect, it } from "vitest";
import { finalizeEvent, verifyCounts, verifyEvent } from "@nswp/core";
import { accessOf, ACCESS_KEPT_MS } from "../src/shared/access-lists.js";

// A search in Cyberspace, cheaper each frame (the performance session's profile, 2026-12-16): an event object already
// found good isn't hashed again, and the room's lists are worked out once while they stay the same.
const SK = new Uint8Array(32).fill(11);
const event = (content = "hello") => finalizeEvent({ kind: 1, created_at: 1_800_000_000, content, tags: [] }, SK);

describe("an event already found good (the kit's verifyEvent, 0.165.0)", () => {
  it("the same object, unchanged, is known: not hashed again; a copy is hashed; a changed copy is refused", () => {
    const e = event();
    expect(verifyEvent(e)).toBe(true);
    const counted = { ...verifyCounts };
    expect(verifyEvent(e)).toBe(true);
    expect(verifyCounts.known).toBe(counted.known + 1);
    expect(verifyCounts.checked).toBe(counted.checked);
    expect(verifyCounts.remembered).toBe(counted.remembered);
    expect(verifyEvent({ ...e })).toBe(true);
    expect(verifyCounts.remembered).toBe(counted.remembered + 1); // hashed, its signature remembered
    expect(verifyEvent({ ...e, content: "changed" })).toBe(false);
    expect(verifyEvent(null)).toBe(false);
    expect(verifyEvent({ id: "x" })).toBe(false);
  });

  it("nothing is frozen, and an event changed in place after it was found good is refused", () => {
    const e = event("signed");
    expect(verifyEvent(e)).toBe(true);
    expect(Object.isFrozen(e) || Object.isFrozen(e.tags)).toBe(false);
    (e as { content: string }).content = "changed";
    expect(verifyEvent(e)).toBe(false);
    const t = finalizeEvent({ kind: 1, created_at: 1_800_000_000, content: "", tags: [["t", "a"]] }, SK);
    expect(verifyEvent(t)).toBe(true);
    t.tags[0]![1] = "b";
    expect(verifyEvent(t)).toBe(false);
  });

  it("a bad event is never known as good", () => {
    const bad = { ...event("x"), content: "y" };
    expect(verifyEvent(bad)).toBe(false);
    expect(verifyEvent(bad)).toBe(false);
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
