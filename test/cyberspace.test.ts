import { describe, expect, it } from "vitest";
import { buildWorldEvent, coordinate, finalizeEvent, parseWorldEvent, WORLD_KIND, type NostrEvent } from "@nswp/core";
import { buildCatalog, type StarterBundle, type Entry } from "../src/shared/catalog.js";
import bundle from "../src/starter/starter-set.json";
import forge from "../src/starter/announcements/forge.event.json";
import { hallPicture } from "../src/shared/preview.js";
import { currentDoors, savedDoors, FURTHER_PAGES, furtherFilter, furtherPage, pagesOf, POOL_FILTER, POOL_FRESH_MS, POOL_MOST, poolFull, poolStale, search, tidyPool } from "../src/shared/cyberspace.js";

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

describe("current signed doors", () => {
  const catalog = (...events: NostrEvent[]) => buildCatalog(bundle as unknown as StarterBundle, events);
  const old = world("hill", ALICE);
  const newer = world("hill", ALICE, { title: "New hill" }, T + 1);
  const first = { ...entry(old), rank: 7, listedBy: "A list" };
  const other = entry(world("lake", ALICE));

  it("keeps the saved slot and attribution while updating the whole event in either arrival order", () => {
    const fromPool = currentDoors([first, other, entry(newer)], catalog(old), catalog(newer));
    const fromRoom = currentDoors([first, other], catalog(newer), catalog(old));
    expect(fromPool).toEqual(fromRoom);
    expect(fromPool.map((e) => e.event.id)).toEqual([newer.id, other.event.id]);
    expect(fromPool[0]).toMatchObject({ rank: 7, listedBy: "A list", world: { title: "New hill" } });
    expect(currentDoors([entry(newer)], catalog(old), catalog(old))[0]?.event.id).toBe(newer.id);
  });

  it("ignores forged updates and never revives a retired or excluded revision via an older copy", () => {
    const room = catalog(old);
    expect(currentDoors([first], room, catalog({ ...newer, sig: "00".repeat(64) }))).toEqual([first]);
    for (const e of [world("hill", ALICE, { status: "retired" }, T + 1), world("hill", ALICE, { audience: "adult" }, T + 1)]) {
      expect(currentDoors([first], room, catalog(e))).toEqual([]);
      expect(currentDoors([first], catalog(e), room)).toEqual([]);
    }
  });

  it("a saved door that is no longer listed stays among the saved ones, in its place, and in nothing else", () => {
    const retired = world("hill", ALICE, { status: "retired" }, T + 1), room = catalog(old);
    for (const [here, pool] of [[room, catalog(retired)], [catalog(retired), room]] as const) {
      const known = currentDoors([first, other], here, pool);
      expect(known).toEqual([other]);
      expect(savedDoors([first, other], known, here, pool).map((e) => [e.id, e.world.status])).toEqual([[first.id, "retired"], [other.id, "live"]]);
    }
    // Known here only from their own saved copy, which has the newer announcement already.
    expect(savedDoors([entry(retired)], [], room, room).map((e) => e.event.id)).toEqual([retired.id]);
    // One that turned out to be for adults isn't brought back.
    const adult = catalog(world("hill", ALICE, { audience: "adult", status: "retired" }, T + 1));
    expect(savedDoors([first], [], room, adult)).toEqual([]);
  });

  it("the offline Forge door uses the publisher's current full and soft mirrors", () => {
    const listed = catalog().entries.find((e) => e.event.pubkey === forge.pubkey && e.world.d === "forge")!;
    expect(listed.event).toEqual(forge);
    const origin = "https://portal.bitblocks.network";
    const art = hallPicture(listed.world, origin);
    expect(art.pictureNow).toBe(true);
    for (const [type, image] of [["pano", art.picture], ["pano-soft", art.soft]] as const) {
      const hash = forge.tags.find((t) => t[0] === "preview" && t[2] === type)?.[3];
      expect(hash).toBeTruthy();
      expect(image).toEqual({ sha256: hash, url: origin + "/previews/" + hash + ".webp" });
    }
  });
});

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

  // What "quick" means here is the work a search does, not the clock: one pass over the pool, each world's text folded
  // once, never more as the pool grows. Counted, so a busy machine can't fail it (it timed out at load 22 on
  // 2026-12-04, when its 500 signed worlds took the whole 5 s to sign). The pool is unsigned: search never reads a
  // signature, and Cyberspace's own trial (trials/cyberspace.mjs) times it over 500 with the CPU slowed four times.
  it("does one pass over a full pool: the text folded grows with the pool and no faster", () => {
    const unsigned = (i: number) => {
      const t = buildWorldEvent({ d: `w${i}`, title: `World number ${i}`, url: `https://w${i}.example/`, summary: "Somewhere to walk about in, with doors.", topics: ["walk", `t${i % 30}`], createdAt: T });
      return entry({ ...t, pubkey: (i % 200).toString(16).padStart(64, "0"), id: i.toString(16).padStart(64, "0"), sig: "0".repeat(128) } as NostrEvent);
    };
    const pool = Array.from({ length: POOL_MOST }, (_, i) => unsigned(i));
    const folds = (n: number): { folds: number; found: number } => {
      const real = String.prototype.normalize;
      let count = 0;
      String.prototype.normalize = function (this: string, form?: string) {
        count++;
        return real.call(this, form);
      };
      try {
        // A word every world has (its summary), so each pool's matches are all of it and the counts compare fairly.
        const found = search({ query: "doors", known: pool.slice(0, Math.min(100, n)), strangers: pool.slice(100, n), includeStrangers: true }).length;
        return { folds: count, found };
      } finally {
        String.prototype.normalize = real;
      }
    };
    const full = folds(POOL_MOST);
    const fifth = folds(POOL_MOST / 5);
    // The query and each world's text, and each match's title: three per world here, every one matching.
    expect(full.folds).toBeLessThanOrEqual(3 * POOL_MOST + 2);
    // Linear: five times the pool is at most five times the work (with the query's own folds to spare).
    expect(full.folds).toBeLessThanOrEqual(5 * fifth.folds + 2);
    expect([full.found, fifth.found]).toEqual([POOL_MOST, POOL_MOST / 5]);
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


describe("Further back: older pages, only when the pool came back full", () => {
  const BOB = key(2);
  it("is full only at POOL_MOST worlds", () => {
    const some = [world("a", ALICE), world("b", ALICE)];
    expect(poolFull(some)).toBe(false);
    expect(poolFull(Array.from({ length: POOL_MOST }, () => some[0]!))).toBe(true);
  });

  it("asks the pool's own question, older than the oldest held: no word, no tag, no person", () => {
    const held = [world("a", ALICE, {}, T + 50), world("b", ALICE, {}, T + 10), world("c", BOB, {}, T + 30)];
    const f = furtherFilter(held)!;
    expect(f).toEqual({ kinds: [WORLD_KIND], limit: POOL_MOST, until: T + 10 });
    expect(Object.keys(f).sort()).toEqual(["kinds", "limit", "until"]);
    expect(furtherFilter([])).toBeNull();
    expect(FURTHER_PAGES).toBe(3);
  });

  it("keeps from a page only worlds not already held, newest of each, and drops what doesn't check out", () => {
    const held = [world("a", ALICE, {}, T + 50), world("b", ALICE, {}, T + 10)];
    const again = world("b", ALICE, {}, T + 10);
    const older = world("old", BOB, {}, T - 100);
    const olderStill = world("older", BOB, {}, T - 500);
    const forged = { ...world("fake", BOB, {}, T - 50), sig: "00".repeat(64) };
    expect(furtherPage([olderStill, again, older, forged], held).map((e) => e.id)).toEqual([older.id, olderStill.id]);
  });

  it("isn't capped at the pool's size: a page holds what it was given", () => {
    const many = Array.from({ length: POOL_MOST + 20 }, (_, i) => world(`w${i}`, ALICE, {}, T - i));
    expect(furtherPage(many, []).length).toBe(POOL_MOST + 20);
    expect(tidyPool(many).length).toBe(POOL_MOST);
    // Over a thousand signatures made and checked.
  }, 60_000);
});
