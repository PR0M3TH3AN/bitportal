import { describe, expect, it } from "vitest";
import { buildWorldEvent, coordinate, finalizeEvent, parseWorldEvent, WORLD_KIND, type NostrEvent } from "@nswp/core";
import type { Entry } from "../src/shared/catalog.js";
import { pagesOf, POOL_FILTER, POOL_FRESH_MS, POOL_MOST, poolStale, search, setStrangers, strangersOn, STRANGERS_KEY, tidyPool } from "../src/shared/cyberspace.js";

const key = (n: number) => new Uint8Array(32).fill(n);
const ALICE = key(1);
const T = 1_800_000_000;
const world = (d: string, sk: Uint8Array, extra: Partial<Parameters<typeof buildWorldEvent>[0]> = {}, at = T): NostrEvent =>
  finalizeEvent(buildWorldEvent({ d, title: `World ${d}`, url: `https://${d}.example/`, createdAt: at, ...extra }), sk);
const entry = (e: NostrEvent): Entry => {
  const parsed = parseWorldEvent(e);
  if (!parsed.ok) throw new Error("bad world");
  return { id: coordinate({ kind: WORLD_KIND, pubkey: e.pubkey, identifier: parsed.value.d }), world: parsed.value, event: e, rank: null, curatorListing: false, listedBy: null };
};
const titles = (found: { entry: Entry }[]) => found.map((f) => f.entry.world.title);

describe("Cyberspace's pool: one broad question, kept on the device", () => {
  it("asks the same whatever is searched for: no word, no tag, no person", () => {
    expect(POOL_FILTER).toEqual({ kinds: [WORLD_KIND], limit: POOL_MOST });
    expect(Object.keys(POOL_FILTER).sort()).toEqual(["kinds", "limit"]);
    expect(POOL_MOST).toBe(500);
  });

  it("keeps the newest good announcement of each world, newest first, and drops anything that doesn't check out", () => {
    const old = world("hill", ALICE, {}, T);
    const newer = world("hill", ALICE, { title: "Hill, again" }, T + 10);
    const other = world("lake", ALICE, {}, T + 5);
    const forged = { ...world("fake", ALICE), sig: "00".repeat(64) };
    expect(tidyPool([old, other, newer, forged, { kind: 1 }, null]).map((e) => e.id)).toEqual([newer.id, other.id]);
  });

  it("is asked for again after an hour, and when nothing was kept", () => {
    const now = 10 * POOL_FRESH_MS;
    expect(poolStale({ at: 0 }, now)).toBe(true);
    expect(poolStale({ at: now - 1000 }, now)).toBe(false);
    expect(poolStale({ at: now - POOL_FRESH_MS - 1 }, now)).toBe(true);
    // A clock that went back: asked again rather than trusted.
    expect(poolStale({ at: now + 60_000 }, now)).toBe(true);
  });
});

describe("Cyberspace's search, run on the device", () => {
  const known = [entry(world("garden", ALICE, { title: "Moss Garden", summary: "A quiet place.", topics: ["garden", "calm"] })), entry(world("arcade", ALICE, { title: "Neon Arcade", topics: ["games"] }))];
  const strangers = [entry(world("maze", key(9), { title: "Garden Maze", topics: ["garden"] })), entry(world("deep", key(9), { title: "Deep Sea", summary: "Under the garden of the sea." }))];

  it("leaves strangers out unless the switch is on, and says so on each that it lets in", () => {
    expect(titles(search({ query: "garden", known, strangers, includeStrangers: false }))).toEqual(["Moss Garden"]);
    const all = search({ query: "garden", known, strangers, includeStrangers: true });
    // A title that matches comes first; within that, the visitor's own before a stranger's.
    expect(titles(all)).toEqual(["Moss Garden", "Garden Maze", "Deep Sea"]);
    expect(all.map((s) => s.stranger)).toEqual([false, true, true]);
    expect(all[1]!.why).toBe("From someone you don't follow");
  });

  it("finds by summary, address and hashtag, every word somewhere, accents folded", () => {
    expect(titles(search({ query: "quiet", known, strangers, includeStrangers: false }))).toEqual(["Moss Garden"]);
    expect(titles(search({ query: "arcade.example", known, strangers, includeStrangers: false }))).toEqual(["Neon Arcade"]);
    expect(titles(search({ query: "GÁRDEN calm", known, strangers, includeStrangers: false }))).toEqual(["Moss Garden"]);
    expect(titles(search({ query: "", topic: "#games", known, strangers, includeStrangers: true }))).toEqual(["Neon Arcade"]);
  });

  it("with nothing typed, shows every world there is to show, the visitor's own first", () => {
    expect(titles(search({ query: "  ", known, strangers, includeStrangers: true }))).toEqual(["Moss Garden", "Neon Arcade", "Garden Maze", "Deep Sea"]);
  });

  it("is quick over a full pool", () => {
    const many = Array.from({ length: POOL_MOST }, (_, i) => entry(world(`w${i}`, key((i % 200) + 10), { title: `World number ${i}`, summary: "Somewhere to walk about in, with doors.", topics: ["walk", `t${i % 30}`] })));
    const t0 = performance.now();
    for (let i = 0; i < 20; i++) search({ query: "number 4", known: many.slice(0, 100), strangers: many.slice(100), includeStrangers: true });
    expect((performance.now() - t0) / 20).toBeLessThan(50);
  });
});

describe("the strangers switch", () => {
  it("is off unless turned on, and kept on this device", () => {
    const kept = new Map<string, string>();
    const storage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
    expect(strangersOn(storage)).toBe(false);
    setStrangers(true, storage);
    expect(kept.get(STRANGERS_KEY)).toBe("1");
    expect(strangersOn(storage)).toBe(true);
    setStrangers(false, storage);
    expect(strangersOn(storage)).toBe(false);
  });
});

describe("a page at a time, as a hall of doors takes them", () => {
  it("hands pages with `next` as the cursor, and null at the end", async () => {
    const feeder = pagesOf([1, 2, 3, 4, 5], 2);
    const first = await feeder.next(null);
    expect(first).toEqual({ doors: [1, 2], next: "2" });
    const second = await feeder.next(first.next);
    expect(second).toEqual({ doors: [3, 4], next: "4" });
    expect(await feeder.next(second.next)).toEqual({ doors: [5], next: null });
    expect(await feeder.next("nonsense")).toEqual({ doors: [], next: null });
  });
});

