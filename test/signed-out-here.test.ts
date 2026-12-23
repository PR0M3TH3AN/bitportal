import { beforeEach, expect, it, vi } from "vitest";

const kept = new Map<string, string>();
beforeEach(() => {
  kept.clear();
  vi.stubGlobal("localStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
});

it('only BitPortal\'s own "Sign out" says that they signed out', async () => {
  const { signedOutHere, signOut } = await import("../src/shared/session.js");
  expect(signedOutHere()).toBe(false);
  // A sign-in that ran out leaves its note, or no note at all, and says nothing of a sign-out.
  kept.set("bitportal:signed-in", JSON.stringify({ pubkey: "a".repeat(64), until: 1 }));
  expect(signedOutHere()).toBe(false);
  await signOut();
  expect(signedOutHere()).toBe(true);
  expect(kept.has("bitportal:signed-in")).toBe(false);
});
