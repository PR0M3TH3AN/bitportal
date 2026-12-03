import { describe, expect, it } from "vitest";
import { finalizeEvent, getPublicKey, getTagValue, type NostrEvent } from "@nswp/core";
import { resolveAccess } from "bitfeed/access";
import { verifyEvent } from "@nswp/core";
import bundleJson from "../src/starter/starter-set.json";
import { buildCatalog, type StarterBundle } from "../src/shared/catalog.js";
import { accessFor, accessRoot, listTroubles, STARTER_SET, throughAccess } from "../src/shared/access.js";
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
    // No block list has been published yet: each root key's four governance lists are not found.
    expect(troubles.filter((l) => l.status === "not_found" && /^(user|address)-(allow|deny)$/.test(l.list)).length).toBe(accessRoot().length * 4);
    // The shipped starter set reads.
    expect(accessFor([]).lists.find((l) => l.list === "curation-set" && l.d === getTagValue(bundle.set, "d"))?.status).toBe("ok");
  });
});

describe("a world an operator blocks is never shown", () => {
  // A throwaway operator, and worlds by someone else; one of them on the operator's block list. (Since BitFeed 0.3.0
  // an address block never drops an operator's own world, so the blocked world is another maker's.)
  const OP_SK = new Uint8Array(32).fill(7);
  const OP = getPublicKey(OP_SK);
  const MAKER = getPublicKey(new Uint8Array(32).fill(8));
  const T = 1_800_000_000;
  const at = (d: string) => `37300:${MAKER}:${d}`;
  const blockList = finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", at("bad")]] }, OP_SK);
  const access = resolveAccess({ events: [blockList], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60 });

  it("resolves the block list", () => {
    expect(access.addresses.deny).toEqual([at("bad")]);
    expect(access.lists.find((l) => l.list === "address-deny")?.status).toBe("ok");
  });

  it("never drops an operator's own world, even when their block list names it (BitFeed 0.3.0)", async () => {
    const own = `37300:${OP}:mine`;
    const blocksOwn = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", own]] }, OP_SK)], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60 });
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
    const withBlock = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", theirs[1]!.id]] }, OP_SK)], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60 });
    // Not on any list, so the copy's own allow-only rule would leave them out; for strangers only the blocks apply.
    expect((await throughAccess(theirs, withBlock, { blocksOnly: true })).map((r) => r.id)).toEqual([theirs[0]!.id]);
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
    expect(recorded.version).toBe("0.4.0");
    expect(recorded.engineVersion).toBe("0.4.0");
    expect(recorded.source.commit).toBe("44c0451a61a1b66fa97e601d8973a98e9cddb622");
    expect(recorded.files["bitfeed.js"]).toBe("69c785fd6aff854c706aba2fc7d6baf955d491508c2ac9eef29188a424f7bd52");
    expect(recorded.files["bitfeed-access.js"]).toBe("db7facd77e52b9999e28b115d321e1da111916f39e703b6eb2acea584d10f178");
    // Since 0.4.0 its Nostr providers too (the Feed's friends and ratings sorts), and every bundle's type declarations.
    expect(recorded.files["bitfeed-nostr.js"]).toBe("547f14755db583ab458c868283a5b4f1ccef366a0235b709f1e82561ccce7fa4");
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

  it("leaves out a world for adults and one the operators block, keeps the rest in their order, and needs no allow list", async () => {
    const { strangersThrough } = await import("../src/shared/access.js");
    const blocks = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:address-deny:v1"], ["a", at("blocked")]] }, OP_SK)], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60 });
    const rows = [
      { id: at("one"), adult: false },
      { id: at("grown-ups"), adult: true },
      { id: at("blocked"), adult: false },
      { id: at("two"), adult: false },
    ];
    expect((await strangersThrough(rows, blocks, T + 60)).map((r) => r.id)).toEqual([at("one"), at("two")]);
  });

  it("leaves out a stranger the operators block by person, for every world of theirs", async () => {
    const { strangersThrough } = await import("../src/shared/access.js");
    const byPerson = resolveAccess({ events: [finalizeEvent({ kind: 30078, created_at: T, content: "", tags: [["d", "bitportal:governance:user-deny:v1"], ["p", stranger]] }, OP_SK)], operators: [OP], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T + 60 });
    expect(await strangersThrough([{ id: at("one"), adult: false }, { id: at("two"), adult: false }], byPerson, T + 60)).toEqual([]);
  });
});

