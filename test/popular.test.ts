import { describe, expect, it } from "vitest";
import { finalizeEvent, getPublicKey, verifyEvent, type NostrEvent } from "@nswp/core";
import { resolveAccess, type AccessSnapshot } from "bitfeed/access";
import { countSignals, fade, HALF_LIFE, LIBRARY_SORTS, rankLibrary, RING_WEIGHT, whyLine, type LibraryCandidate, type Rings, type SignalEvent, type SignalWorld } from "../src/shared/popular.js";

const key = (n: number) => new Uint8Array(32).fill(n);
const pk = (n: number) => getPublicKey(key(n));
const maker = pk(9);
const T = 1_800_000_000;
const ACCESS: AccessSnapshot = { v: 1, namespace: "bitportal", operators: [maker], people: { allow: [], deny: [] }, addresses: { allow: [], deny: [] }, topics: { allow: [], deny: [] }, words: { deny: [] }, items: { allow: [], deny: [], makersAllow: [], makersDeny: [] }, lists: [], unread: {}, hash: "test" };

const world = (d: string, at = T - 400 * 86400): SignalWorld & LibraryCandidate => ({ id: `37300:${maker}:${d}`, eventId: d.padEnd(64, "0"), by: maker, createdAt: at, title: d[0]!.toUpperCase() + d.slice(1), pubkey: maker, topics: [] });
const GROVE = world("grove");
const ARCADE = world("arcade");
const BAZAAR = world("bazaar");
const ALL = [GROVE, ARCADE, BAZAAR];

const sign = (n: number, kind: number, tags: string[][], content = "", at = T): SignalEvent => finalizeEvent({ kind, tags, content, created_at: at }, key(n)) as SignalEvent;
const list = (n: number, worlds: string[], at = T) => sign(n, 30004, [["d", "mine"], ...worlds.map((w) => ["a", w])], "", at);
const react = (n: number, w: SignalWorld, content = "+", at = T) => sign(n, 7, [["a", w.id], ["e", w.eventId]], content, at);
const zap = (sender: number, w: SignalWorld, at = T): SignalEvent => {
  const request = finalizeEvent({ kind: 9734, tags: [["a", w.id], ["amount", "21000"]], content: "", created_at: at }, key(sender));
  return sign(50, 9735, [["a", w.id], ["description", JSON.stringify(request)], ["bolt11", "lnbc210n1"]], "", at);
};

/** The root (1) follows 2 and 3; 2 follows 4. Everyone from 10 up is a stranger. */
const rings: Rings = { follows: new Set([pk(1), pk(2), pk(3)]), near: new Set([pk(4)]), root: "you" };
const site: Rings = { ...rings, root: "site" };
const none = { lists: [], reactions: [], zaps: [], ratings: [] };
const verify = (e: SignalEvent) => verifyEvent(e as NostrEvent);
const count = (over: Partial<Parameters<typeof countSignals>[0]>) => countSignals({ worlds: ALL, ...none, rings, now: T, verify, ...over });

describe("the Library's popularity signals", () => {
  it("count each person once per signal, however many times they act", () => {
    const s = count({ reactions: [react(2, GROVE), react(2, GROVE, "🔥", T - 10), react(3, GROVE)], lists: [list(2, [GROVE.id]), list(2, [GROVE.id], T - 5)] }).get(GROVE.id)!;
    expect(s.reactedBy).toBe(2);
    expect(s.savedBy).toBe(1);
    expect(s.reactions).toBeCloseTo(2 * RING_WEIGHT.follow);
  });

  it("weigh a key by how near it is in the follow graph, so a burst of fresh keys can't buy the top", () => {
    const strangers = Array.from({ length: 9 }, (_, i) => list(10 + i, [ARCADE.id]));
    const signals = count({ lists: [...strangers, list(2, [GROVE.id])] });
    expect(signals.get(ARCADE.id)!.savedBy).toBe(9);
    expect(signals.get(ARCADE.id)!.saves).toBeCloseTo(9 * RING_WEIGHT.stranger);
    expect(signals.get(GROVE.id)!.saves).toBeCloseTo(RING_WEIGHT.follow);
    expect(signals.get(GROVE.id)!.saves).toBeGreaterThan(signals.get(ARCADE.id)!.saves);
    expect(count({ lists: [list(4, [GROVE.id])] }).get(GROVE.id)!.saves).toBeCloseTo(RING_WEIGHT.near);
  });

  it("leave out the lists it is told to, such as this copy's own starter list", () => {
    const starter = list(2, [GROVE.id]);
    expect(count({ lists: [starter], ignoreLists: new Set([`30004:${pk(2)}:mine`]) }).get(GROVE.id)!.savedBy).toBe(0);
    expect(count({ lists: [starter] }).get(GROVE.id)!.savedBy).toBe(1);
  });

  it("count nothing a maker says of their own world, and nothing for a thumbs-down", () => {
    const own = finalizeEvent({ kind: 30004, tags: [["d", "x"], ["a", GROVE.id]], content: "", created_at: T }, key(9)) as SignalEvent;
    const s = count({ lists: [own], reactions: [react(2, GROVE, "-")], ratings: [{ by: maker, world: GROVE.id, stars: 5, at: T }] }).get(GROVE.id)!;
    expect([s.savedBy, s.reactedBy, s.ratedBy]).toEqual([0, 0, 0]);
  });

  it("take a trusted key's event only when its signature checks out", () => {
    const forged = { ...react(2, GROVE), sig: "00".repeat(64) };
    const strangerForged = { ...react(11, GROVE), sig: "00".repeat(64) };
    const s = count({ reactions: [forged, strangerForged] }).get(GROVE.id)!;
    expect(s.reactedBy).toBe(1);
    expect(s.reactions).toBeCloseTo(RING_WEIGHT.stranger);
  });

  it("count a zap once per sender, checking a trusted sender's request", () => {
    const s = count({ zaps: [zap(2, BAZAAR), zap(2, BAZAAR, T - 9), zap(12, BAZAAR)] }).get(BAZAAR.id)!;
    expect(s.zappedBy).toBe(2);
    expect(s.zaps).toBeCloseTo(RING_WEIGHT.follow + RING_WEIGHT.stranger);
  });

  it("read which world a zap is for, and when, from the sender's request", () => {
    const wrap = (inner: SignalEvent, w: SignalWorld): SignalEvent => sign(50, 9735, [["a", w.id], ["e", w.eventId], ["description", JSON.stringify(inner)], ["bolt11", "lnbc210n1"]]);
    const elsewhere = sign(2, 9734, [["e", "f".repeat(64)], ["amount", "21000"]]);
    const note = sign(2, 1, [["a", BAZAAR.id]], "hello");
    const signals = count({ zaps: [wrap(elsewhere, BAZAAR), wrap(note, BAZAAR), wrap(sign(3, 9734, [["e", GROVE.eventId]]), ARCADE)] });
    expect([signals.get(BAZAAR.id)!.zappedBy, signals.get(BAZAAR.id)!.friends]).toEqual([0, []]);
    expect(signals.get(ARCADE.id)!.zappedBy).toBe(0);
    expect(signals.get(GROVE.id)!.friends).toEqual([pk(3)]);
    // Its age is the request's too.
    const old = sign(2, 9734, [["a", BAZAAR.id]], "", T - HALF_LIFE);
    expect(count({ zaps: [wrap(old, BAZAAR)] }).get(BAZAAR.id)!.zaps).toBeCloseTo(0.5);
  });

  it("let old signals fade, so a good new world can rise", () => {
    expect(fade(T - HALF_LIFE, T)).toBeCloseTo(0.5);
    const s = count({ lists: [list(2, [GROVE.id], T - 2 * HALF_LIFE)] }).get(GROVE.id)!;
    expect(s.saves).toBeCloseTo(0.25);
  });

  it("take each rater's newest rating, weighed by nearness, and steady it towards the middle", () => {
    const s = count({ ratings: [{ by: pk(2), world: GROVE.id, stars: 2, at: T - 100 }, { by: pk(2), world: GROVE.id, stars: 5, at: T }, { by: pk(3), world: GROVE.id, stars: 4, at: T }] }).get(GROVE.id)!;
    expect(s.ratedBy).toBe(2);
    expect(s.rating).toBeCloseTo(4.5);
    expect(s.steadyRating).toBeCloseTo((9 + 6) / 4);
  });

  it("name the people the visitor follows who played it, only when they are signed in", () => {
    const over = { ratings: [{ by: pk(3), world: GROVE.id, stars: 4, at: T }], reactions: [react(2, GROVE), react(4, GROVE)] };
    expect(count(over).get(GROVE.id)!.friends).toEqual([pk(2), pk(3)].sort());
    expect(countSignals({ worlds: ALL, ...none, ...over, rings: site, now: T, verify }).get(GROVE.id)!.friends).toEqual([]);
  });
});

describe("the Library's sorts", () => {
  it("are Popular, Newest, A to Z and Top rated, Popular first", () => {
    expect(LIBRARY_SORTS.map((s) => s.label)).toEqual(["Popular", "Newest", "A–Z", "Top rated"]);
  });

  it("Popular: the most saved and rated first, each cover saying why from the explanation", async () => {
    const signals = count({ lists: [list(2, [BAZAAR.id]), list(3, [BAZAAR.id])], ratings: [{ by: pk(2), world: BAZAAR.id, stars: 5, at: T }], reactions: [react(2, ARCADE)] });
    const rows = await rankLibrary(ALL, "popular", signals, T, ACCESS);
    expect(rows.map((r) => r.id)).toEqual([BAZAAR.id, ARCADE.id, GROVE.id]);
    expect(rows[0]!.why).toBe("Saved by 2, rated 5.0 by 1");
    expect(rows[1]!.why).toBe("Liked by 1");
    expect(rows[2]!.why).toBe("");
  });

  it("Top rated: one perfect rating doesn't beat several good ones", async () => {
    const r = (n: number, w: SignalWorld, stars: number) => ({ by: pk(n), world: w.id, stars, at: T });
    const signals = count({ ratings: [r(2, GROVE, 5), r(1, ARCADE, 5), r(2, ARCADE, 4), r(3, ARCADE, 5)] });
    const rows = await rankLibrary(ALL, "rated", signals, T, ACCESS);
    expect(rows.map((x) => x.id)).toEqual([ARCADE.id, GROVE.id, BAZAAR.id]);
  });

  it("Newest and A to Z are plain orders, with nothing to explain", async () => {
    const fresh = { ...BAZAAR, createdAt: T };
    const az = await rankLibrary([fresh, GROVE, ARCADE], "az", new Map(), T, ACCESS);
    expect(az.map((r) => r.id)).toEqual([ARCADE.id, BAZAAR.id, GROVE.id]);
    const newest = await rankLibrary([GROVE, fresh, ARCADE], "new", new Map(), T, ACCESS);
    expect(newest[0]!.id).toBe(BAZAAR.id);
    expect(newest.every((r) => r.why === "")).toBe(true);
  });

  it("apply the operators' block lists in every sort", async () => {
    const block = finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", GROVE.id]] }, key(8));
    // An operator's own world is never dropped (BitFeed 0.3.0), so the block is another operator's.
    const blocked = resolveAccess({ events: [block], operators: [pk(8)], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60, relaysAnswered: 2 });
    for (const sort of ["popular", "new", "az", "rated"] as const) {
      const rows = await rankLibrary(ALL, sort, new Map(), T, blocked);
      expect(rows.map((r) => r.id)).not.toContain(GROVE.id);
      expect(rows).toHaveLength(2);
    }
  });

  it("say a cover's line only from signals that counted", () => {
    const s = count({ zaps: [zap(2, GROVE)] }).get(GROVE.id)!;
    expect(whyLine([{ label: "zaps", contribution: 0.1 }, { label: "saves", contribution: 0 }], s)).toBe("Zapped by 1");
    expect(whyLine([{ label: "new", contribution: 0.2 }], s)).toBe("");
    // One stranger's save adds too little to be said.
    expect(whyLine([{ label: "zaps", contribution: 0.009 }], s)).toBe("");
  });
});
