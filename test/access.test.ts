import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, getPublicKey, getTagValue, type NostrEvent } from "@nswp/core";
import { resolveAccess } from "bitfeed/access";
import { verifyEvent } from "@nswp/core";
import bundleJson from "../src/starter/starter-set.json";
import { buildCatalog, type StarterBundle } from "../src/shared/catalog.js";
import { accessFor, accessRoot, denyRead, listTroubles, loadKnownEmpty, relaysAnsweredOf, resetAccessReading, STARTER_SET, throughAccess } from "../src/shared/access.js";
import { rankShelves } from "../src/shared/rank.js";
import { rankFeed } from "../src/shared/feed.js";
import { INSTANCE } from "../src/shared/instance.js";

// BitFeed 0.2.0's access lists, applied (src/shared/access.ts; the orchestrator's brief of 2026-12-02).
const bundle = bundleJson as unknown as StarterBundle;
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the operators' lists, as BitFeed resolves them", () => {
  it("are said by the operators and the starter set's signer, read from INSTANCE", () => {
    expect(accessRoot()).toEqual([...new Set([...INSTANCE.operators, bundle.curator])]);
    expect(STARTER_SET).toBe(`30004:${bundle.curator}:${getTagValue(bundle.set, "d")}`);
  });

  it("allow exactly what the catalogue allows today, for the shipped bundle (parity)", () => {
    const catalog = buildCatalog(bundle, [], {});
    const allowed = [...catalog.allowed].sort();
    expect(allowed.length).toBeGreaterThan(0);
    expect(accessFor([]).addresses.allow).toEqual(allowed);
  });

  it("tell the operator what didn't read, and nobody else is shown it", () => {
    const troubles = listTroubles(accessFor([]));
    // No block list has been published yet: each root key's four governance lists, and its four item lists
    // (bitportal.items, since BitFeed 0.5.0), are not found.
    expect(troubles.filter((l) => l.status === "not_found" && /^(user|address)-(allow|deny)$/.test(l.list)).length).toBe(accessRoot().length * 8);
    // The shipped starter set reads.
    expect(accessFor([]).lists.find((l) => l.list === "curation-set" && l.d === getTagValue(bundle.set, "d"))?.status).toBe("ok");
  });
});

describe("a world an operator blocks is never shown", () => {
  // A throwaway operator, and worlds by someone else; one of them on the operator's block list. (Since BitFeed 0.3.0
  // an address block never drops an operator's own world, so the blocked world is another maker's.) Two relays
  // answered (BitFeed 0.7.0's `relaysAnswered`), so the lists the operator never published are known empty and read:
  // otherwise strangers wait until they are, which is the next test's.
  const OP_SK = new Uint8Array(32).fill(7);
  const OP = getPublicKey(OP_SK);
  const MAKER = getPublicKey(new Uint8Array(32).fill(8));
  const T = 1_800_000_000;
  const at = (d: string) => `37300:${MAKER}:${d}`;
  const blockList = finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", at("bad")]] }, OP_SK);
  const access = resolveAccess({ events: [blockList], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60, relaysAnswered: 2 });

  it("resolves the block list", () => {
    expect(access.addresses.deny).toEqual([at("bad")]);
    expect(access.lists.find((l) => l.list === "address-deny")?.status).toBe("ok");
  });

  it("never drops an operator's own world, even when their block list names it (BitFeed 0.3.0)", async () => {
    const own = `37300:${OP}:mine`;
    const blocksOwn = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", own]] }, OP_SK)], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60, relaysAnswered: 2 });
    const kept = await throughAccess([{ id: own }, { id: at("good") }], blocksOwn);
    expect(kept.map((x) => x.id)).toEqual([own, at("good")]);
  });

  it("on the lobby's shelves", async () => {
    const cands = ["good", "bad", "fine"].map((d, i) => ({ id: at(d), createdAt: T - i, rank: i, total: 3, fits: true, intensity: "low" }));
    const shelves = await rankShelves(cands, T, "2026-12-02", { like: [] }, access);
    for (const shelf of shelves) expect(shelf.items.map((x) => x.id)).not.toContain(at("bad"));
    expect(shelves[0]!.items.map((x) => x.id).sort()).toEqual([at("fine"), at("good")].sort());
  });

  it("in Cyberspace's Feed, in every sort", async () => {
    const cands = ["good", "bad", "fine"].map((d) => ({ id: at(d), createdAt: T, topics: [], url: `https://${d}.example/`, pubkey: OP }));
    const none = { like: [], dislike: [], savedTopics: [], follows: [], lists: [], ratings: [], counted: [] };
    for (const sort of ["tags", "friends", "rating"] as const) {
      const rows = await rankFeed(cands, sort, none, T, access);
      expect(rows.map((r) => r.id).sort()).toEqual([at("fine"), at("good")].sort());
    }
  });

  it("in Cyberspace's search results and the plain list, which keep their own order", async () => {
    const rows = ["fine", "bad", "good"].map((d) => ({ id: at(d) }));
    expect((await throughAccess(rows, access)).map((r) => r.id)).toEqual([at("fine"), at("good")]);
  });

  it("among strangers' worlds too, where only blocks apply", async () => {
    const stranger = getPublicKey(new Uint8Array(32).fill(9));
    const theirs = ["x", "y"].map((d) => ({ id: `37300:${stranger}:${d}` }));
    const withBlock = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", theirs[1]!.id]] }, OP_SK)], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60, relaysAnswered: 2 });
    // Not on any list, so the copy's own allow-only rule would leave them out; for strangers only the blocks apply.
    expect((await throughAccess(theirs, withBlock, { blocksOnly: true })).map((r) => r.id)).toEqual([theirs[0]!.id]);
  });
});

describe("the operators' block lists, read or not (BitFeed 0.7.0)", () => {
  const OP_SK = new Uint8Array(32).fill(7);
  const OP = getPublicKey(OP_SK);
  const T = 1_800_000_000;
  const stranger = `37300:${getPublicKey(new Uint8Array(32).fill(9))}:x`;
  const only = (relaysAnswered?: number, knownEmpty?: string[]) => resolveAccess({ events: [], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T, ...(relaysAnswered !== undefined ? { relaysAnswered } : {}), ...(knownEmpty ? { knownEmpty } : {}) });
  it("holds strangers while a block list no relay had might yet exist: one relay, or none, isn't enough", async () => {
    for (const n of [undefined, 0, 1]) {
      expect(denyRead(only(n), [OP])).toBe(false);
      expect(await throughAccess([{ id: stranger }], only(n), { blocksOnly: true })).toEqual([]);
    }
  });
  it("reads a list two relays answered without as known empty, names it to keep, and shows strangers", async () => {
    const snap = only(2);
    expect(denyRead(snap, [OP])).toBe(true);
    expect(snap.knownEmpty).toEqual(expect.arrayContaining([`${OP}:bitportal:governance:address-deny:v1`, `${OP}:bitportal:governance:user-deny:v1`]));
    expect((await throughAccess([{ id: stranger }], snap, { blocksOnly: true })).map((r) => r.id)).toEqual([stranger]);
    // Kept, it reads next time before any relay answers.
    expect(denyRead(only(undefined, snap.knownEmpty), [OP])).toBe(true);
  });
  it("counts a relay as answering only if it answered every filter of the request", () => {
    expect(relaysAnsweredOf([{ relays: { a: "eose", b: "eose", c: "timeout" } }, { relays: { a: "eose", b: "timeout" } }])).toBe(1);
    expect(relaysAnsweredOf([{ relays: { a: "eose", b: "eose" } }, { relays: { a: "eose", b: "eose" } }])).toBe(2);
    expect(relaysAnsweredOf([])).toBe(0);
  });
  it("keeps what it finds known empty on this device, and says BitFeed's line once", async () => {
    const m = new Map<string, string>();
    const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
    const g = globalThis as { localStorage?: unknown };
    const was = g.localStorage;
    g.localStorage = store;
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    try {
      resetAccessReading();
      accessFor([], T, 3);
      const kept = loadKnownEmpty(store);
      expect(kept.length).toBeGreaterThan(0);
      expect(kept.every((k) => accessRoot().includes(k.slice(0, 64)))).toBe(true);
      const lines = info.mock.calls.length;
      expect(lines).toBeGreaterThan(0);
      accessFor([], T, 3);
      expect(info.mock.calls.length).toBe(lines);
      // Read from what was kept, with no relay asked.
      resetAccessReading();
      expect(denyRead(accessFor([], T))).toBe(true);
    } finally {
      info.mockRestore();
      g.localStorage = was;
    }
  });
});

describe("BitFeed, taken by its release", () => {
  it("by version and commit, each file checked against the release's own record", async () => {
    const vendor = await read("scripts/vendor.mjs");
    expect(vendor).toContain("const version = process.env.BITFEED_VERSION;");
    expect(vendor).toContain('if (!version) throw new Error("set BITFEED_VERSION to the release to take (e.g. 0.2.0)");');
    expect(vendor).toContain("if (upstream.commit !== src.commit) throw new Error(");
    expect(vendor).toContain('if (sum !== upstream.files?.[name]?.sha256) throw new Error(');
    const recorded = JSON.parse(await read("vendor/integrity.json")).packages.bitfeed;
    expect(recorded.version).toBe("0.11.0");
    expect(recorded.engineVersion).toBe("0.4.1");
    expect(recorded.source.commit).toBe("287a6c0db38cba59927c1c772be9c833c9769f42");
    expect(recorded.files["bitfeed.js"]).toBe("ece73c4808b3114fca5d64c21995872ff7449fe7c634eb087a99096ccc8dcbf9");
    expect(recorded.files["bitfeed-access.js"]).toBe("d33ded2dfcf2ca980e1712935cbc17294a42c86ab1eed55b82953950abc321ef");
    // Its Nostr providers too (since 0.4.0), and every bundle's type declarations.
    expect(recorded.files["bitfeed-nostr.js"]).toBe("a3dd9e2e157b50151c5b5026c3748a746c53b356bda06a2cfc9ba2bfd255479c");
    expect(Object.keys(recorded.files)).toEqual(expect.arrayContaining(["bitfeed.d.ts", "bitfeed-access.d.ts", "bitfeed-nostr.d.ts"]));
  });

  it("with one engine: the access lists import the very bitfeed.js the alias names", async () => {
    expect(await read("vendor/bitfeed/bitfeed-access.js")).toContain('from "./bitfeed.js"');
    expect(await read("vendor/bitfeed/bitfeed-nostr.js")).toContain('from "./bitfeed.js"');
    const build = await read("scripts/build.mjs");
    expect(build).toContain('"bitfeed/access": join(root, "vendor/bitfeed/bitfeed-access.js"),');
    expect(build).toContain('"bitfeed/nostr": join(root, "vendor/bitfeed/bitfeed-nostr.js"),');
    expect(build).toContain('bitfeed: join(root, "vendor/bitfeed/bitfeed.js"),');
  });
});

describe("the operators' lists, kept on the device (bitportal:access)", () => {
  const ROOT_SK = new Uint8Array(32).fill(11);
  const ROOT = getPublicKey(ROOT_SK);
  const OTHER_SK = new Uint8Array(32).fill(12);
  const T = 1_800_000_000;
  const deny = (at: number, worlds: string[], sk = ROOT_SK, d = "bitportal:governance:address-deny:v1"): NostrEvent => finalizeEvent({ kind: 30078, created_at: at, content: "", tags: [["d", d], ...worlds.map((w) => ["a", w])] }, sk);
  const store = () => {
    const kept = new Map<string, string>();
    return { kept, storage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) } };
  };
  const W = (n: string) => `37300:${ROOT}:${n}`;

  it("keeps only the root's lists, by their own names, and only the signed events", async () => {
    const { keepAccess, ACCESS_KEY } = await import("../src/shared/access.js");
    const { kept, storage } = store();
    const mine = deny(T, [W("a")]);
    keepAccess([mine, deny(T, [W("b")], OTHER_SK), deny(T, [W("c")], ROOT_SK, "bitportal/settings"), { kind: 1, pubkey: ROOT }], storage, [ROOT], T + 60);
    const stored = JSON.parse(kept.get(ACCESS_KEY)!);
    // The events alone: not a snapshot of what was made of them.
    expect(Array.isArray(stored)).toBe(true);
    expect(stored.map((e: NostrEvent) => e.id)).toEqual([mine.id]);
  });

  it("a newer copy replaces a kept one", async () => {
    const { keepAccess, loadKeptAccess } = await import("../src/shared/access.js");
    const { storage } = store();
    keepAccess([deny(T, [W("a")])], storage, [ROOT], T + 60);
    const newer = deny(T + 10, [W("a"), W("b")]);
    keepAccess([newer], storage, [ROOT], T + 60);
    keepAccess([deny(T + 5, [W("x")])], storage, [ROOT], T + 60);
    expect(loadKeptAccess(storage, [ROOT]).map((e) => e.id)).toEqual([newer.id]);
  });

  it("is checked again when it is read: a kept copy that was changed is dropped, and so is one not from the current root", async () => {
    const { keepAccess, loadKeptAccess, ACCESS_KEY } = await import("../src/shared/access.js");
    const { kept, storage } = store();
    keepAccess([deny(T, [W("a")])], storage, [ROOT], T + 60);
    const tampered = JSON.parse(kept.get(ACCESS_KEY)!);
    tampered[0].tags.push(["a", W("z")]);
    kept.set(ACCESS_KEY, JSON.stringify(tampered));
    expect(loadKeptAccess(storage, [ROOT])).toEqual([]);
    keepAccess([deny(T, [W("a")])], storage, [ROOT], T + 60);
    // The root changed: what an earlier root said is not read.
    expect(loadKeptAccess(storage, [getPublicKey(OTHER_SK)])).toEqual([]);
  });

  it("doesn't keep a copy dated more than ten minutes ahead, so it can't push out the good current one", async () => {
    const { keepAccess, loadKeptAccess, KEPT_AHEAD_MOST } = await import("../src/shared/access.js");
    expect(KEPT_AHEAD_MOST).toBe(600);
    const { storage } = store();
    const good = deny(T, [W("a")]);
    keepAccess([good], storage, [ROOT], T);
    keepAccess([deny(T + KEPT_AHEAD_MOST + 1, [])], storage, [ROOT], T);
    expect(loadKeptAccess(storage, [ROOT]).map((e) => e.id)).toEqual([good.id]);
    // Up to ten minutes ahead is a clock's ordinary drift: that one is kept, as the newest.
    const near = deny(T + KEPT_AHEAD_MOST, [W("a"), W("b")]);
    keepAccess([near], storage, [ROOT], T);
    expect(loadKeptAccess(storage, [ROOT]).map((e) => e.id)).toEqual([near.id]);
  });
});

describe("strangers' worlds, through their own engine", () => {
  const OP_SK = new Uint8Array(32).fill(21);
  const OP = getPublicKey(OP_SK);
  const T = 1_800_000_000;
  const stranger = getPublicKey(new Uint8Array(32).fill(22));
  const at = (d: string) => `37300:${stranger}:${d}`;
  const noWorlds = finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"]] }, OP_SK);
  const noPeople = finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:user-deny:v1"]] }, OP_SK);

  it("leaves out a world for adults and one the operators block, keeps the rest in their order, and needs no allow list", async () => {
    const { strangersThrough } = await import("../src/shared/access.js");
    const blocks = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", at("blocked")]] }, OP_SK), noPeople], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60, relaysAnswered: 2 });
    const rows = [
      { id: at("one"), adult: false },
      { id: at("grown-ups"), adult: true },
      { id: at("blocked"), adult: false },
      { id: at("two"), adult: false },
    ];
    expect((await strangersThrough(rows, blocks, T + 60, [OP])).map((r) => r.id)).toEqual([at("one"), at("two")]);
  });

  it("leaves out a stranger the operators block by person, for every world of theirs", async () => {
    const { strangersThrough } = await import("../src/shared/access.js");
    const byPerson = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:user-deny:v1"], ["p", stranger]] }, OP_SK), noWorlds], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60, relaysAnswered: 2 });
    expect(await strangersThrough([{ id: at("one"), adult: false }, { id: at("two"), adult: false }], byPerson, T + 60, [OP])).toEqual([]);
  });

  // Not knowing is not allowed (the orchestrator's rule of 2026-12-03, BitFeed 0.6.0's holdWhileUnread): a stranger's
  // world is held until each operator's worlds block and people block are read, `ok` or `empty`.
  it("holds every stranger's world while either block list is unread: none, only one, or one that doesn't read", async () => {
    const { strangersThrough, denyUnread } = await import("../src/shared/access.js");
    const rows = [{ id: at("one"), adult: false }];
    const snap = (events: NostrEvent[]) => resolveAccess({ events, operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60 });
    // Nothing yet: BitFeed alone would let everything through here (block-only, `not_found`).
    expect(await strangersThrough(rows, snap([]), T + 60, [OP])).toEqual([]);
    expect(denyUnread(snap([]), [OP]).map((l) => [l.d.split(":")[2], l.status])).toEqual([["address-deny", "not_found"], ["user-deny", "not_found"]]);
    // One of the two: still held (relay.snort.social held only the people list on 2026-12-03).
    expect(await strangersThrough(rows, snap([noPeople]), T + 60, [OP])).toEqual([]);
    expect(await strangersThrough(rows, snap([noWorlds]), T + 60, [OP])).toEqual([]);
    // A copy dated far ahead reads as not found: held.
    const ahead = finalizeEvent({ kind: 30078, created_at: T + 86_400, content: "", tags: [["d", "bitportal:governance:address-deny:v1"]] }, OP_SK);
    expect(await strangersThrough(rows, snap([ahead, noPeople]), T + 60, [OP])).toEqual([]);
    // And beside a good older copy that reads `ok`: still held while a copy dated ahead exists (BitFeed's isRead).
    const blocksOne = finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", at("blocked")]] }, OP_SK);
    const beside = snap([blocksOne, ahead, noPeople]);
    expect(beside.lists.find((l) => l.signer === OP && l.list === "address-deny")?.status).toBe("ok");
    expect(beside.lists.find((l) => l.signer === OP && l.list === "address-deny")?.futureDated.length).toBe(1);
    expect(denyUnread(beside, [OP]).map((l) => [l.d.split(":")[2], l.status])).toEqual([["address-deny", "future_dated"]]);
    expect(await strangersThrough(rows, beside, T + 60, [OP])).toEqual([]);
    // Both read, one of them empty: shown.
    expect((await strangersThrough(rows, snap([noWorlds, noPeople]), T + 60, [OP])).map((r) => r.id)).toEqual([at("one")]);
  });

  it("asks this copy's own operators, INSTANCE.operators, and no other root key", async () => {
    const { denyUnread } = await import("../src/shared/access.js");
    // Read for the throwaway operator, and still unread for this copy's: held.
    const snap = resolveAccess({ events: [noWorlds, noPeople], operators: [OP, ...INSTANCE.operators], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60 });
    expect(denyUnread(snap).map((l) => l.signer)).toEqual([...INSTANCE.operators, ...INSTANCE.operators]);
  });
});


describe("the operators' item lists (bitportal.items, BitFeed 0.5.0; the orchestrator's brief of 2026-12-03)", () => {
  const OP_SK = new Uint8Array(32).fill(21);
  const OP = getPublicKey(OP_SK);
  const MAKER = getPublicKey(new Uint8Array(32).fill(22));
  const OTHER = getPublicKey(new Uint8Array(32).fill(23));
  const PERSON = getPublicKey(new Uint8Array(32).fill(24));
  const T = 1_800_000_000;
  const item = (by: string, d: string) => `37303:${by}:${d}`;
  const list = (d: string, tags: string[][]) => finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", d], ...tags] }, OP_SK);
  const events = [
    list("bitportal.items:governance:address-deny:v1", [["a", item(MAKER, "sword")], ["a", item(OP, "own-torch")]]),
    list("bitportal.items:governance:user-deny:v1", [["p", OTHER], ["p", OP]]),
    list("bitportal:governance:user-deny:v1", [["p", PERSON]]),
  ];
  const snap = resolveAccess({ events, operators: [OP], namespace: "bitportal", itemNamespace: "bitportal.items", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60, relaysAnswered: 2 });

  it("refuse an item on items-blocked, every item of a blocked maker or person, and never an operator's own", async () => {
    const { itemsRefused } = await import("../src/shared/access.js");
    expect(itemsRefused(snap)).toEqual([item(MAKER, "sword"), OTHER, PERSON].sort());
  });

  it("refuse, through the kit's own reading of a world's lists, exactly what BitFeed's access.lists leaves out", async () => {
    const { itemsRefused, throughAccess } = await import("../src/shared/access.js");
    const { itemAllowed } = await import("@nswp/core");
    const refused = { items_refused: itemsRefused(snap) };
    const items = [item(MAKER, "sword"), item(MAKER, "shield"), item(OTHER, "hat"), item(PERSON, "lamp"), item(OP, "own-torch"), item(OP, "drum"), item(getPublicKey(new Uint8Array(32).fill(25)), "kite")];
    const kept = (await throughAccess(items.map((id) => ({ id })), snap, { blocksOnly: true })).map((x) => x.id);
    for (const it of items) expect([it, itemAllowed(refused, it)]).toEqual([it, kept.includes(it)]);
  });

  it("are asked for and kept on the device, beside the world lists", async () => {
    const { accessQueries, keepAccess, loadKeptAccess, ITEM_NAMESPACE } = await import("../src/shared/access.js");
    expect(ITEM_NAMESPACE).toBe("bitportal.items");
    expect(JSON.stringify(accessQueries())).toContain("bitportal.items:governance:address-deny:v1");
    const kept = new Map<string, string>();
    const storage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
    keepAccess(events, storage, [OP], T + 60);
    expect(loadKeptAccess(storage, [OP]).map((e) => e.id).sort()).toEqual(events.map((e) => e.id).sort());
  });

  it("read from what is kept, for the shell and the Airlock, and worked out again only when that changes", async () => {
    const { keptItemsRefused } = await import("../src/shared/access-lists.js");
    let reads = 0;
    const storage = { getItem: () => (reads++, null) };
    expect(keptItemsRefused(storage)).toEqual([]);
    expect(keptItemsRefused(storage)).toBe(keptItemsRefused(storage));
    // The first reads what is kept and then the lists in it; after that, only whether it changed.
    expect(reads).toBe(4);
  });
});

describe("where the item lists apply: the Bag's offers, the room and Cyberspace, the shell, the Airlock's door", () => {
  const read = async (path: string) => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  };
  it("are given to the room's presence (which draws Cyberspace too) and its bag, as a world's own lists are", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('itemsRule: () => "allowed", itemLists: operatorItemLists,');
    expect(room).toContain("offered: () => STARTER_ITEMS.filter((item) => itemAllowed(operatorItemLists(), item)),");
    expect(room).toContain("items: STARTER_ITEMS.filter((item) => itemAllowed(operatorItemLists(), item))");
    expect(room).toContain("refusedItems = itemsRefused(roomAccess());");
  });
  it("dim it in the shell's bag and never hand it through to the world below, in hand or worn through a door", async () => {
    const shell = await read("src/shell/bag.ts");
    expect(shell).toContain("itemLists: operatorItemLists,");
    expect(shell).toContain("if (!itemAllowed(operatorItemLists(), item)) return { ok: false, said: ITEM_REFUSED_WORDS };");
    // What goes through the Airlock's door is the Airlock's decision, kept apart from its page (airlock-core.ts).
    const airlock = await read("src/shared/airlock-core.ts");
    expect(airlock).toContain('if (settings.holding && !itemAllowed(refused, settings.holding.item)) settings.holding = "";');
    expect(airlock).toContain('if (settings.wearing && !itemAllowed(refused, settings.wearing.item)) settings.wearing = "";');
  });
});
