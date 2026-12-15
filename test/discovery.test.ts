/** Finding worlds beyond BitPortal's own list (NSWP-08). */
import { beforeAll, describe, expect, it } from "vitest";
import { buildListEvent, buildWorldEvent, encodeNaddr, finalizeEvent, getPublicKey, type NostrEvent } from "@nswp/core";
import bundle from "../src/starter/starter-set.json";
import { buildCatalog as buildWithPolicy, publisherLimit, UNLISTED_LIMITS, type CatalogOptions, type StarterBundle } from "../src/shared/catalog.js";
import { OPEN_POLICY } from "../src/shared/instance.js";

// These are about finding worlds where a copy of BitPortal lets everything be found. What this site's own policy
// shows and withholds is in policy.test.ts.
const buildCatalog = (b: StarterBundle, events: unknown[] = [], opts: CatalogOptions = {}) => buildWithPolicy(b, events, { policy: OPEN_POLICY, ...opts });
import { commonTopics, matches, matchesQuery } from "../src/shared/find.js";
import { follow, FOLLOW_LIMIT, followedAuthors, KEPT_WORLDS, parseFollowed, readList, readListAddress, refreshFollowed, unfollow } from "../src/shared/lists.js";

const starter = bundle as unknown as StarterBundle;
const key = (n: number) => new Uint8Array(32).fill(n);
const ALICE = key(1);
const BOB = key(2);
const alice = getPublicKey(ALICE);
const bob = getPublicKey(BOB);
const T = 1_800_000_000;

const world = (d: string, sk: Uint8Array, extra: Partial<Parameters<typeof buildWorldEvent>[0]> = {}, at = T): NostrEvent =>
  finalizeEvent(buildWorldEvent({ d, title: `World ${d}`, url: `https://${d}.example/`, createdAt: at, ...extra }), sk);
const list = (d: string, sk: Uint8Array, worlds: string[], at = T, title = `List ${d}`): NostrEvent => finalizeEvent(buildListEvent({ d, title, description: "Chosen by hand.", worlds, createdAt: at }), sk);
const id = (e: NostrEvent) => `37300:${e.pubkey}:${e.tags.find((t) => t[0] === "d")![1]}`;

const pond = world("pond", BOB);
const hill = world("hill", BOB);
const cave = world("cave", ALICE); // Alice's own description of a place: her key wrote it
const quiet = list("quiet", ALICE, [id(pond), id(cave), `37300:${bob}:nowhere`]);

describe("following a list", () => {
  it("follows a signed list and keeps its worlds in the curator's order", () => {
    const f = follow([], quiet, [hill, cave, pond], 5);
    expect(f.length).toBe(1);
    expect(f[0]!.id).toBe(`30004:${alice}:quiet`);
    expect(f[0]!.worlds.map((w) => w.id)).toEqual([pond.id, cave.id]); // hill isn't on it
    expect(follow(f, quiet, [], 6).length).toBe(1); // following twice is following once
    expect(unfollow(f, f[0]!.id)).toEqual([]);
  });

  it("refuses anything that isn't a validly signed list", () => {
    expect(follow([], { ...quiet, content: "changed" }, [], 1)).toEqual([]);
    expect(follow([], pond, [], 1)).toEqual([]);
    expect(readList({ ...quiet, sig: "0".repeat(128) })).toBeNull();
  });

  it("stops at the limit", () => {
    let f = follow([], quiet, [], 1);
    for (let i = 0; i < FOLLOW_LIMIT + 2; i++) f = follow(f, list(`l${i}`, BOB, []), [], 2);
    expect(f.length).toBe(FOLLOW_LIMIT);
  });

  it("takes a newer copy only from the same key", () => {
    const f = follow([], quiet, [pond, cave], 1);
    const newer = list("quiet", ALICE, [id(cave), id(hill)], T + 10);
    const forged = list("quiet", BOB, [id(hill)], T + 99); // another key, same name: a different list
    const older = list("quiet", ALICE, [], T - 10);
    // The reader's clock is the lists' own (T): which copies count is NSWP-08's, and a copy far ahead of now doesn't.
    expect(refreshFollowed(f, [forged, older], T)).toBe(f);
    const next = refreshFollowed(f, [forged, newer, hill], T);
    expect(next[0]!.event.id).toBe(newer.id);
    expect(next[0]!.worlds.map((w) => w.id)).toEqual([cave.id, hill.id]);
  });

  it("chooses a copy as NSWP-08 does, with the kit's own rule: never one dated far ahead, or one with two names", () => {
    const f = follow([], quiet, [pond, cave], 1);
    // Dated more than ten minutes ahead of the reader's clock: left out, and the one they have stands.
    const ahead = list("quiet", ALICE, [id(hill)], T + 3600);
    expect(refreshFollowed(f, [ahead, hill], T)).toBe(f);
    // Ten minutes ahead exactly still counts.
    const justAhead = list("quiet", ALICE, [id(hill)], T + 600);
    expect(refreshFollowed(f, [justAhead, hill], T)[0]!.event.id).toBe(justAhead.id);
    // A copy with two names is no copy of this list, however new.
    const twoNames = finalizeEvent({ kind: 30004, created_at: T + 5, content: "", tags: [["d", "quiet"], ["d", "loud"], ["title", "List quiet"], ["a", id(hill)]] }, ALICE);
    expect(refreshFollowed(f, [twoNames, hill], T)).toBe(f);
  });

  it("takes a world's newer announcement, and only a validly signed one", () => {
    const f = follow([], quiet, [pond, cave], 1);
    const pond2 = world("pond", BOB, { title: "The Pond, rebuilt" }, T + 5);
    const fake = { ...world("pond", BOB, {}, T + 50), content: "tampered" };
    const next = refreshFollowed(f, [fake, pond2]);
    expect(next[0]!.worlds[0]!.id).toBe(pond2.id);
    expect(refreshFollowed(next, [pond2])).toBe(next);
  });

  it("keeps only what checks out when read back from storage", () => {
    const f = follow([], quiet, [pond, cave], 1);
    const stored = JSON.parse(JSON.stringify(f));
    expect(parseFollowed(stored)).toEqual(f);
    stored[0].event.tags.push(["a", id(hill)]); // edited on disk: the signature no longer holds
    expect(parseFollowed(stored)).toEqual([]);
    expect(parseFollowed([{ id: "30004:x:y", event: pond }, null, 4])).toEqual([]);
  });

  // Signing sixty-odd announcements is slow on a busy machine: done once, before the test, so the test times only
  // what it is about. The test still checks every one of them, and is given room for that under load.
  let many: NostrEvent[] = [];
  let big: NostrEvent;
  beforeAll(() => {
    many = Array.from({ length: KEPT_WORLDS + 5 }, (_, i) => world(`w${i}`, BOB));
    big = list("big", ALICE, many.map(id));
  }, 120_000);
  it("keeps a bounded number of a list's announcements", { timeout: 60_000 }, () => {
    expect(follow([], big, many, 1)[0]!.worlds.length).toBe(KEPT_WORLDS);
  });

  it("knows whom to ask relays about", () => {
    expect(followedAuthors(follow([], quiet, [], 1)).sort()).toEqual([alice, bob].sort());
  });

  it("reads a list's address however it is written, and says what is wrong with anything else", () => {
    const naddr = encodeNaddr({ kind: 30004, pubkey: alice, identifier: "quiet", relays: ["wss://relay.example", "https://not-a-relay.example"] });
    const want = { address: { pubkey: alice, d: "quiet", relays: ["wss://relay.example"] } };
    expect(readListAddress(naddr)).toEqual(want);
    expect(readListAddress(`  nostr:${naddr} `)).toEqual(want);
    expect(readListAddress(`https://portal.example/?list=${naddr}`)).toEqual(want);
    expect(readListAddress(`30004:${alice}:quiet`)).toEqual({ address: { pubkey: alice, d: "quiet", relays: [] } });
    expect(readListAddress(encodeNaddr({ kind: 37300, pubkey: bob, identifier: "pond" }))).toEqual({ error: "That is the address of a world, not of a list." });
    expect("error" in readListAddress("naddr1notreal")).toBe(true);
    expect("error" in readListAddress("")).toBe(true);
    expect("error" in readListAddress("hello")).toBe(true);
  });
});

describe("a catalogue of several lists", () => {
  const followed = follow([], quiet, [pond, cave], 1);

  it("gives a followed list its own place after BitPortal's, and ranks every listed world once", () => {
    const c = buildCatalog(starter, [], { followed });
    expect(c.lists.map((l) => [l.title, l.starter])).toEqual([[c.curator.title, true], ["List quiet", false]]);
    expect(c.lists[1]!.ids).toEqual([id(pond), id(cave)]);
    expect(c.lists[1]!.missing).toBe(1); // "nowhere" was never announced
    expect(c.entries.length).toBe(18);
    expect(c.entries.map((e) => e.rank)).toEqual(c.entries.map((_, i) => i));
    expect(c.unlisted).toEqual([]);
  });

  it("says who wrote a description when a curator wrote it themselves", () => {
    const c = buildCatalog(starter, [], { followed });
    const byId = Object.fromEntries(c.entries.map((e) => [e.id, e]));
    expect(byId[id(cave)]).toMatchObject({ curatorListing: true, listedBy: "List quiet" });
    expect(byId[id(pond)]).toMatchObject({ curatorListing: false, listedBy: null });
    expect(c.entries.filter((e) => e.listedBy === c.curator.title).length).toBe(4);
  });

  it("where one key signs the starter set, its own worlds and its listings, only the bundle's listings are listings", () => {
    // As BitPortal's official key does: it announces the reference worlds and lists sites that haven't announced
    // themselves, in one set signed with `nswp sign-list` (which adds an `alt` tag).
    const own = world("own", ALICE);
    const site = world("site", ALICE, { description: "Listed by the starter set; this site has not announced itself." });
    const set = list("starter", ALICE, [id(own), id(site)]);
    expect(set.tags.some((t) => t[0] === "alt")).toBe(true);
    const one: StarterBundle = { curator: alice, set, worlds: [own, site], listings: [id(site)] };
    const c = buildCatalog(one);
    expect(c.lists[0]!.ids).toEqual([id(own), id(site)]);
    const byId = Object.fromEntries(c.entries.map((e) => [e.id, e]));
    expect(byId[id(own)]).toMatchObject({ curatorListing: false, listedBy: null });
    expect(byId[id(site)]).toMatchObject({ curatorListing: true, listedBy: "List starter" });
    // An older bundle, without `listings`: every world the set's key signed counts as its listing, as before.
    const { listings: _, ...older } = one;
    expect(buildCatalog(older).entries.every((e) => e.curatorListing)).toBe(true);
  });

  it("lets the visitor put BitPortal's own list away", () => {
    const c = buildCatalog(starter, [], { followed, showStarter: false });
    expect(c.lists.map((l) => l.title)).toEqual(["List quiet"]);
    expect(c.entries.map((e) => e.id)).toEqual([id(pond), id(cave)]);
    // Its worlds are still announcements, so they turn up among the unlisted ones, a few per key.
    expect(c.unlisted.length).toBeGreaterThan(0);
    expect(c.unlisted.every((e) => e.rank === null)).toBe(true);
    const none = buildCatalog(starter, [], { showStarter: false });
    expect(none.lists).toEqual([]);
    expect(none.entries).toEqual([]);
  });

  it("counts a world on two lists once, and never shows a retired one", () => {
    const first = starter.worlds[0]!;
    const both = follow([], list("both", ALICE, [id(first), id(pond)]), [pond], 1);
    const c = buildCatalog(starter, [], { followed: both });
    expect(c.entries.length).toBe(17);
    expect(c.lists[1]!.ids).toEqual([id(first), id(pond)]);
    const closed = world("pond", BOB, { status: "retired" }, T + 1);
    const after = buildCatalog(starter, [closed], { followed: both });
    expect(after.lists[1]!.ids).toEqual([id(first)]);
    expect(after.unlisted).toEqual([]);
  });

  it("ignores a followed list that is BitPortal's own, or that doesn't check out", () => {
    const own = [{ id: `30004:${starter.curator}:x`, event: starter.set, worlds: [], followedAt: 0 }];
    expect(buildCatalog(starter, [], { followed: own }).lists.length).toBe(1);
    const bad = [{ ...followed[0]!, event: { ...quiet, content: "x" } }];
    expect(buildCatalog(starter, [], { followed: bad }).lists.length).toBe(1);
  });
});

describe("worlds nobody has listed", () => {
  it("budgets the extra places only for Forge on its own HTTPS origin", () => {
    const key = "1ebcbe55ca4870feb5a864fa57d041b4e2980c927771c70d9e8cffbaa91f1396";
    const url = "https://forge.bitblocks.network/woodland";
    expect(publisherLimit(key, url)).toBe(32);
    expect(publisherLimit(alice, url)).toBe(3);
    for (const host of ["http://forge.bitblocks.network", "https://forge.bitblocks.network:123", "https://forge.bitblocks.network.example", "https://forge.bitblocks.network@other.example"])
      expect(publisherLimit(key, host)).toBe(3);
    const tagged = { title: "Forest", url, topics: ["forge"], languages: [] };
    expect(matchesQuery(tagged, "#forge forest")).toBe(true);
    expect(matchesQuery(tagged, "#for")).toBe(false);
  });

  it("shows them apart, newest first, a few per key", () => {
    const flood = Array.from({ length: 7 }, (_, i) => world(`spam${i}`, BOB, {}, T + i));
    const c = buildCatalog(starter, [...flood, world("cave", ALICE, {}, T - 100)]);
    expect(c.entries.length).toBe(16);
    expect(c.unlisted.map((e) => e.world.d)).toEqual(["spam6", "spam5", "spam4", "cave"]);
    expect(c.unlistedHeld).toBe(7 - UNLISTED_LIMITS.perKey);
  });

  it("drops a second claim on an address the visitor already has a door to", () => {
    const real = buildCatalog(starter).entries[0]!;
    const copycat = world("lookalike", BOB, { url: real.world.url, title: real.world.title });
    expect(buildCatalog(starter, [copycat]).unlisted).toEqual([]);
    // The same goes for an address the visitor saved for themselves.
    expect(buildCatalog(starter, [pond], { taken: ["https://pond.example/"] }).unlisted).toEqual([]);
    expect(buildCatalog(starter, [pond]).unlisted.length).toBe(1);
  });

  // As above: the crowd is signed once beforehand, and the test, which checks every signature, has room under load.
  let crowd: NostrEvent[] = [];
  beforeAll(() => {
    // One key each, from two bytes of the index: past 255 a byte-filled key repeats, or isn't a key at all.
    const crowdKey = (i: number) => Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 1 + (i % 250) : j === 1 ? 1 + Math.floor(i / 250) : 9));
    crowd = Array.from({ length: UNLISTED_LIMITS.total + 9 }, (_, i) => world("only", crowdKey(i), { url: `https://w${i}.example/` }, T + i));
  }, 120_000);
  it("stops at the total", { timeout: 60_000 }, () => {
    const c = buildCatalog(starter, crowd);
    expect(c.unlisted.length).toBe(UNLISTED_LIMITS.total);
    expect(c.unlistedHeld).toBe(9);
  });
});

describe("finding a world on the page", () => {
  const garden = { title: "The Café Garden", url: "https://garden.example.org/", summary: "Tea among the roses.", topics: ["garden", "quiet"], languages: ["en", "fr"] };

  it("matches every word, wherever it is, whatever the case or accents", () => {
    expect(matchesQuery(garden, "")).toBe(true);
    expect(matchesQuery(garden, "cafe")).toBe(true);
    expect(matchesQuery(garden, "ROSES garden")).toBe(true);
    expect(matchesQuery(garden, "example.org")).toBe(true);
    expect(matchesQuery(garden, "quiet fr")).toBe(true);
    expect(matchesQuery(garden, "garden racing")).toBe(false);
  });

  it("narrows by topic as well", () => {
    expect(matches(garden, { query: "tea", topic: "quiet" })).toBe(true);
    expect(matches(garden, { query: "tea", topic: "game" })).toBe(false);
    expect(matches(garden, { query: "", topic: "" })).toBe(true);
  });

  it("offers the topics that more than one world shares, commonest first", () => {
    const worlds = [{ topics: ["art", "quiet"] }, { topics: ["quiet", "game"] }, { topics: ["quiet", "art", "art"] }, { topics: ["solo"] }];
    expect(commonTopics(worlds)).toEqual(["quiet", "art"]);
    expect(commonTopics(worlds, 1)).toEqual(["quiet"]);
  });
});

// ------------------------------------------------------------------ identity
import { verifyRoomPass, PASS_LIMITS } from "@nswp/core";
import { issuePass } from "../src/shared/pass.js";
import { checkedSigner } from "../src/shared/session.js";

describe("issuing a pass (NSWP-10)", () => {
  const signer = checkedSigner(alice, { signEvent: async (t) => finalizeEvent(t, ALICE) });
  const SITE = "https://grove.example";

  it("makes a throwaway key and a pass a world will believe, and gives away nothing else", async () => {
    const { pass, sessionKey } = await issuePass(signer, { origin: `${SITE}/somewhere`, name: "  Alice \n" }, { now: T });
    expect(pass.pubkey).toBe(alice);
    expect(sessionKey).toMatch(/^[0-9a-f]{64}$/);
    const session = getPublicKey(Uint8Array.from(sessionKey.match(/../g)!.map((b) => parseInt(b, 16))));
    const read = verifyRoomPass(pass, { origin: SITE, session, now: T + 30 });
    expect(read.ok && read.value).toMatchObject({ pubkey: alice, name: "Alice", expiresAt: T + PASS_LIMITS.defaultTtlSec });
    // Good at that site and nowhere else, and not for anyone else's session key.
    expect(verifyRoomPass(pass, { origin: "https://other.example", session, now: T + 30 }).ok).toBe(false);
    expect(verifyRoomPass(pass, { origin: SITE, session: bob, now: T + 30 }).ok).toBe(false);
    expect(JSON.stringify(pass)).not.toContain(sessionKey);
  });

  it("uses a new key every trip", async () => {
    const a = await issuePass(signer, { origin: SITE }, { now: T });
    const b = await issuePass(signer, { origin: SITE }, { now: T });
    expect(a.sessionKey).not.toBe(b.sessionKey);
    expect(a.pass.tags.some((t) => t[0] === "name")).toBe(false);
  });

  it("refuses to hand over a pass the signer tampered with or signed as someone else", async () => {
    const asBob = checkedSigner(alice, { signEvent: async (t) => finalizeEvent(t, BOB) });
    await expect(issuePass(asBob, { origin: SITE }, { now: T })).rejects.toMatchObject({ code: "wrong_identity" });
    const meddling = checkedSigner(alice, { signEvent: async (t) => finalizeEvent({ ...t, tags: t.tags.map((x) => (x[0] === "nswp:origin" ? ["nswp:origin", "https://evil.example"] : x)) }, ALICE) });
    await expect(issuePass(meddling, { origin: SITE }, { now: T })).rejects.toMatchObject({ code: "event_altered" });
  });

  it("never lets the session key be the identity key", async () => {
    await expect(issuePass(signer, { origin: SITE }, { now: T, random: (b) => b.set(ALICE) })).rejects.toMatchObject({ code: "no_session_key" });
  });
});

import { nameFromProfile } from "../src/shared/session.js";

describe("the name in a profile", () => {
  it("prefers the display name, and tidies it like any name", () => {
    expect(nameFromProfile(JSON.stringify({ name: "ada", display_name: "  Ada\nLovelace " }))).toBe("Ada Lovelace");
    expect(nameFromProfile(JSON.stringify({ name: "ada", display_name: "  " }))).toBe("ada");
    expect(nameFromProfile(JSON.stringify({ displayName: "Ada" }))).toBe("Ada");
    expect(nameFromProfile(JSON.stringify({ name: 7, about: "hello" }))).toBe("");
    expect(nameFromProfile("not json")).toBe("");
    expect([...nameFromProfile(JSON.stringify({ name: "x".repeat(200) }))].length).toBe(48);
  });
});

describe("what a pass says about its holder (NSWP-10, \"Who someone is\")", () => {
  it("carries the few words from their profile, signed with the rest and cut to what a pass may hold", async () => {
    const signer = checkedSigner(alice, { signEvent: async (t) => finalizeEvent(t, ALICE) });
    const { pass, sessionKey } = await issuePass(signer, { origin: "https://grove.example", name: "Alice", about: `Keeper of the grove.\n${"z".repeat(600)}` }, { now: T });
    const session = getPublicKey(Uint8Array.from(sessionKey.match(/../g)!.map((b) => parseInt(b, 16))));
    const read = verifyRoomPass(pass, { origin: "https://grove.example", session, now: T + 30 });
    expect(read.ok && read.value.about.startsWith("Keeper of the grove. zzz")).toBe(true);
    expect(read.ok && [...read.value.about]).toHaveLength(PASS_LIMITS.aboutChars);
    // Nothing to say is left off the pass altogether.
    const bare = await issuePass(signer, { origin: "https://grove.example", name: "Alice" }, { now: T });
    expect(bare.pass.tags.some((t) => t[0] === "about")).toBe(false);
  });
});

describe("which copy of a list the catalogue takes (NSWP-08, the kit's `resolveList`)", () => {
  const operatorPolicy = { operators: [alice], allowList: "bitportal", allowListOnly: true, allowAdult: false };
  const twoNames = (sk: Uint8Array, names: string[], at: number) =>
    finalizeEvent({ kind: 30004, created_at: at, content: "", tags: [...names.map((n) => ["d", n]), ["title", "Two names"], ["a", id(hill)]] }, sk);

  it("an operator's list: never a copy dated far ahead, or one with two names; the newest of the rest", () => {
    const honest = list("bitportal", ALICE, [id(pond)], T - 60);
    const ahead = list("bitportal", ALICE, [id(hill)], T + 3600);
    const both = twoNames(ALICE, ["bitportal", "other"], T);
    const c = buildWithPolicy(starter, [honest, ahead, both, pond, hill], { policy: operatorPolicy, now: T });
    expect(c.operatorLists.map((e) => e.id)).toEqual([honest.id]);
    expect(c.allowed.has(id(pond))).toBe(true);
    expect(c.allowed.has(id(hill))).toBe(false);
    // Ten minutes ahead exactly still counts, and is the newest.
    const justAhead = list("bitportal", ALICE, [id(hill)], T + 600);
    expect(buildWithPolicy(starter, [honest, justAhead], { policy: operatorPolicy, now: T }).operatorLists.map((e) => e.id)).toEqual([justAhead.id]);
  });

  it("the starter set: the copy it ships with stands unless a newer one counts", () => {
    const own = list("starter", BOB, [id(pond)], T);
    const mine = { curator: bob, set: own, worlds: [] } as unknown as StarterBundle;
    const ahead = list("starter", BOB, [id(hill)], T + 3600);
    const both = twoNames(BOB, ["starter", "other"], T + 5);
    expect(buildCatalog(mine, [ahead, both], { now: T }).curator.updatedAt).toBe(T);
    const newer = list("starter", BOB, [id(hill)], T + 10);
    expect(buildCatalog(mine, [ahead, both, newer], { now: T }).curator.updatedAt).toBe(T + 10);
  });
});
