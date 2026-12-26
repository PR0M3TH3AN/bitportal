import { beforeEach, describe, expect, it, vi } from "vitest";
import { BITRELAY, finalizeEvent, getConversationKey, getPublicKey, isRelayAuthFor, nip44Decrypt, nip44Encrypt, type NostrEvent } from "@nswp/core";
import { addAgentHost, forgetAgentHost, loadAgentHosts, loadForgotten, storeAgentHosts } from "../src/shared/agent-hosts.js";
import { COMPUTERS_D, keepComputers, readRecord, recordShelf } from "../src/shared/computers-record.js";
import { syncOnce, type Shelf, type Vault } from "../src/shared/sync.js";

const net = vi.hoisted(() => ({ held: [] as unknown[], says: {} as Record<string, string>, takes: {} as Record<string, string>, asked: [] as string[][], sent: [] as string[][], auths: [] as unknown[] }));
vi.mock("@nswp/core", async (real) => ({
  ...(await real<typeof import("@nswp/core")>()),
  queryRelays: async (relays: string[], filter: { kinds: number[] }, _ms: number, o: { auth(relay: string, challenge: string): Promise<unknown> }) => {
    net.asked.push(relays);
    net.auths.push(await o.auth(relays[0]!, "challenge"));
    return { events: (net.held as NostrEvent[]).filter((e) => filter.kinds.includes(e.kind)), relays: Object.fromEntries(relays.map((r) => [r, net.says[r] ?? "eose"])) };
  },
  publishEvent: async (relays: string[]) => (net.sent.push(relays), { relays: Object.fromEntries(relays.map((r) => [r, net.takes[r] ?? "ok"])) }),
}));

// Throwaway keys, and relays that are a list in this test: nothing leaves it.
const browser = () => {
  const kept = new Map<string, string>();
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
};
type Browser = ReturnType<typeof browser>;
const profile = (seed: number): Vault => {
  const secret = new Uint8Array(32).fill(seed), pubkey = getPublicKey(secret), key = getConversationKey(secret, pubkey);
  return { pubkey, sign: async (t) => finalizeEvent(t, secret), seal: async (text) => nip44Encrypt(text, key), open: async (note) => nip44Decrypt(note.content, key) };
};
const shelves = () => {
  const notes = new Map<string, NostrEvent>();
  const shelf = (d: string) => ({
    fetch: vi.fn(async () => notes.get(d) ?? null),
    put: vi.fn(async (event: NostrEvent) => {
      const at = event.tags.find((t) => t[0] === "d")![1]!;
      if ((notes.get(at)?.created_at ?? 0) < event.created_at) notes.set(at, event);
      return true;
    }),
  }) satisfies Shelf;
  return { notes, settings: shelf("bitportal/settings"), record: shelf(COMPUTERS_D) };
};
const me = profile(1), LAPTOP = profile(3).pubkey, DESKTOP = profile(4).pubkey, R = "wss://relay.example", DAY = 86_400;
const add = (b: Browser, pubkey: string, name: string, now: number, relays = [R], owner = me.pubkey) => {
  const made = addAgentHost(loadAgentHosts(b), { pubkey, owner, name, relays }, now, loadForgotten(b));
  if ("why" in made) throw new Error(made.why);
  storeAgentHosts(made.list, b);
};
const keep = (b: Browser, record: Shelf, s: number, more = {}) => keepComputers({ store: b, vault: me, shelf: record, relays: () => [R], now: s * 1000, ...more });
const said = async (notes: Map<string, NostrEvent>) => readRecord(await me.open(notes.get(COMPUTERS_D)!), me.pubkey);
const names = async (notes: Map<string, NostrEvent>) => (await said(notes)).hosts.map((h) => h.name).sort();

describe("the computers of Agents as a record of their own", () => {
  it("is sealed, and says each computer's key, name and relays, and nobody else's computers", async () => {
    const b = browser(), r = shelves();
    add(b, LAPTOP, "laptop", 100);
    add(b, DESKTOP, "theirs", 100, [R], profile(2).pubkey);
    expect(await keep(b, r.record, 200)).toBe("sent");
    const note = r.notes.get(COMPUTERS_D)!;
    expect(note).toMatchObject({ kind: 30078, tags: [["d", "bitportal/agents-computers"], ["expiration", String(200 + 90 * DAY)]] });
    expect(note.content).not.toContain("laptop");
    expect(JSON.parse(await me.open(note))).toEqual({ v: 1, computers: [{ pubkey: LAPTOP, name: "laptop", relays: [R], addedAt: 100 }], forgotten: [] });
  });

  it("writes out where an old pairing without relays listens", async () => {
    const b = browser(), r = shelves();
    storeAgentHosts([{ pubkey: LAPTOP, owner: me.pubkey, name: "laptop", relays: [], addedAt: 1 }], b);
    await keep(b, r.record, 200);
    expect((await said(r.notes)).hosts[0]!.relays).toEqual([R]);
  });

  it("asks no relay while nothing changed, and looks again after a day", async () => {
    const b = browser(), r = shelves();
    expect(await keep(b, r.record, 50)).toBe("none");
    add(b, LAPTOP, "laptop", 100);
    await keep(b, r.record, 200);
    expect(await keep(b, r.record, 300)).toBe("same");
    expect(r.record.fetch).toHaveBeenCalledTimes(1);
    // The relays lost it meanwhile.
    r.notes.clear();
    expect(await keep(b, r.record, 200 + 86_400)).toBe("sent");
    expect(await names(r.notes)).toEqual(["laptop"]);
  });

  it("takes nothing away from a browser that is behind, and takes a forgotten one out", async () => {
    const a = browser(), b = browser(), r = shelves();
    add(a, LAPTOP, "laptop", 100);
    add(a, DESKTOP, "desktop", 100);
    await keep(a, r.record, 200);
    add(b, LAPTOP, "laptop, renamed", 250);
    await keep(b, r.record, 300);
    expect(await names(r.notes)).toEqual(["desktop", "laptop, renamed"]);
    forgetAgentHost(me.pubkey, DESKTOP, 400, b);
    await keep(b, r.record, 500);
    expect(await names(r.notes)).toEqual(["laptop, renamed"]);
    // The first browser hasn't heard of it, and its copy is older: the computer stays forgotten.
    add(a, LAPTOP, "laptop again", 600);
    await keep(a, r.record, 700);
    expect(await names(r.notes)).toEqual(["laptop again"]);
    expect((await said(r.notes)).forgotten).toEqual([{ pubkey: DESKTOP, owner: me.pubkey, at: 400 }]);
  });

  it("puts the same note back every day, unsigned anew, and isn't done before it lies where it is looked for", async () => {
    const b = browser(), r = shelves();
    add(b, LAPTOP, "laptop", 100);
    await keep(b, r.record, 200);
    const note = r.notes.get(COMPUTERS_D);
    r.record.put.mockResolvedValueOnce(false);
    expect(await keep(b, r.record, 200 + 86_400)).toBe("unsent");
    expect(await keep(b, r.record, 210 + 86_400)).toBe("same");
    expect(r.record.put.mock.calls.slice(1).map(([e]) => e)).toEqual([note, note]);
  });

  it("never writes over one it couldn't fetch, open or read, and tries again", async () => {
    const b = browser(), r = shelves();
    add(b, LAPTOP, "laptop", 100);
    const lost: Shelf = { fetch: async () => { throw new Error("not every relay answered"); }, put: r.record.put };
    expect(await keep(b, lost, 200)).toBe("unsent");
    r.notes.set(COMPUTERS_D, await me.sign({ kind: 30078, created_at: 150, tags: [["d", COMPUTERS_D]], content: await me.seal('{"v":2}') }));
    expect(await keep(b, r.record, 210)).toBe("unsent");
    expect(await keep(b, r.record, 220, { vault: { ...me, open: async () => { throw new Error("locked"); } } })).toBe("unsent");
    expect(r.record.put).not.toHaveBeenCalled();
    r.notes.clear();
    expect(await keep(b, r.record, 230, { current: () => false })).toBe("unsent");
    expect(r.record.put).not.toHaveBeenCalled();
    expect(await keep(b, r.record, 240)).toBe("sent");
  });

  it("ends after 90 days, and is signed anew once less than 60 are left", async () => {
    const b = browser(), r = shelves(), ends = () => Number(r.notes.get(COMPUTERS_D)!.tags.find((t) => t[0] === "expiration")![1]);
    add(b, LAPTOP, "laptop", 100);
    await keep(b, r.record, 200);
    expect(ends()).toBe(200 + 90 * DAY);
    expect(await keep(b, r.record, 200 + 29 * DAY)).toBe("same");
    expect(ends()).toBe(200 + 90 * DAY);
    expect(await keep(b, r.record, 200 + 31 * DAY)).toBe("sent");
    expect(ends()).toBe(200 + 121 * DAY);
  });

  it("settles between two browsers that read an old pairing's relays differently", async () => {
    const a = browser(), b = browser(), r = shelves();
    for (const x of [a, b]) storeAgentHosts([{ pubkey: LAPTOP, owner: me.pubkey, name: "laptop", relays: [], addedAt: 1 }], x);
    expect(await keep(a, r.record, 200)).toBe("sent");
    const first = r.notes.get(COMPUTERS_D);
    for (const day of [0, 1, 2]) {
      expect(await keep(b, r.record, 300 + day * DAY, { relays: () => ["wss://other.example"] })).toBe("same");
      expect(await keep(a, r.record, 400 + (day + 1) * DAY)).toBe("same");
    }
    expect(r.notes.get(COMPUTERS_D)).toBe(first);
  });

  it("writes nothing for an account that changed at any wait, and dates it after the one it replaces", async () => {
    // Asked once after the fetch, once after the sealing and once before sending.
    for (const turn of [1, 2, 3]) {
      const b = browser(), r = shelves();
      add(b, LAPTOP, "laptop", 100);
      let asked = 0;
      expect(await keep(b, r.record, 200, { current: () => ++asked < turn })).toBe("unsent");
      expect(asked).toBe(turn);
      expect(r.record.put).not.toHaveBeenCalled();
    }
    const b = browser(), r = shelves();
    add(b, LAPTOP, "laptop", 100);
    await keep(b, r.record, 5000);
    add(b, LAPTOP, "renamed", 6000);
    // This device's clock is behind.
    await keep(b, r.record, 300);
    expect(r.notes.get(COMPUTERS_D)!.created_at).toBe(5001);
    expect(await names(r.notes)).toEqual(["renamed"]);
  });

  it("follows a device that has only the settings' round, as the version before", async () => {
    const old = browser(), now = browser(), r = shelves();
    const round = (b: Browser, s: number) => syncOnce({ store: b, vault: me, shelf: r.settings, now: s * 1000 });
    const both = async (b: Browser, s: number) => (await round(b, s), keep(b, r.record, s));
    add(now, LAPTOP, "laptop", 100);
    await both(now, 200);
    // The old one adds a computer: it reaches the record with the next round of the new one.
    await round(old, 300);
    add(old, DESKTOP, "desktop", 310);
    await round(old, 320);
    expect(await names(r.notes)).toEqual(["laptop"]);
    await both(now, 400);
    expect(await names(r.notes)).toEqual(["desktop", "laptop"]);
    // It forgets one: the same.
    forgetAgentHost(me.pubkey, LAPTOP, 500, old);
    await round(old, 510);
    await both(now, 600);
    expect(await names(r.notes)).toEqual(["desktop"]);
    // And the record has changed nothing in the settings: the old one has the same list.
    await round(old, 700);
    expect(loadAgentHosts(old).map((h) => h.name)).toEqual(["desktop"]);
    expect(loadAgentHosts(now).map((h) => h.name)).toEqual(["desktop"]);
  });
});

describe("where the record lies", () => {
  const WRITE = "wss://write.example", READ = "wss://read.example";
  beforeEach(() => Object.assign(net, { held: [], says: {}, takes: {}, asked: [], sent: [], auths: [] }));
  const note = (at = 5) => me.sign({ kind: 30078, created_at: at, tags: [["d", COMPUTERS_D]], content: "x" });
  const list = () => me.sign({ kind: 10002, created_at: 1, tags: [["r", WRITE, "write"], ["r", READ, "read"], ["r", R]], content: "" });

  it("is on BitRelay always, on their relays here, and where their own list says they write", async () => {
    net.held = [await list(), await note(5), await note(9), await profile(2).sign({ kind: 30078, created_at: 99, tags: [["d", COMPUTERS_D]], content: "x" })];
    const shelf = recordShelf([R]);
    expect((await shelf.fetch(me.pubkey))!.created_at).toBe(9);
    expect(net.asked).toEqual([[BITRELAY, R], [BITRELAY], [R, WRITE]]);
    expect(await shelf.put(await note())).toBe(true);
    // BitRelay by itself: beside others the kit gives it half a second more, and "unsent" would sign it anew each round.
    expect(net.sent).toEqual([[BITRELAY], [R, WRITE]]);
  });

  it("isn't done while BitRelay hasn't it, and knows of none only by BitRelay's word", async () => {
    const shelf = recordShelf([R]);
    net.takes = { [BITRELAY]: "timeout" };
    expect(await shelf.put(await note())).toBe(false);
    net.says = { [R]: "timeout" };
    expect(await shelf.fetch(me.pubkey)).toBeNull();
    // BitRelay's own word is needed for "none", and only for that.
    net.says = { [BITRELAY]: "timeout" };
    await expect(shelf.fetch(me.pubkey)).rejects.toThrow();
    net.held = [await note(9)];
    expect((await shelf.fetch(me.pubkey))!.created_at).toBe(9);
  });

  it("signs in as them where a relay asks, and goes on without where that fails", async () => {
    const sign = async () => { throw new Error("no"); };
    await recordShelf([R], { sign, relayAuth: async (relay, challenge) => ({ relay, challenge }) as never }).put(await note());
    expect(net.auths).toEqual([{ relay: BITRELAY, challenge: "challenge" }]);
    net.auths = [];
    await recordShelf([R], { sign, relayAuth: sign }).put(await note());
    await recordShelf([R], { sign }).put(await note());
    await recordShelf([R]).put(await note());
    expect(net.auths).toEqual([null, null, null]);
  });

  it("signs the sign-in itself where the sign-in address's client has no way of its own, as BitLogin's has none for BitPortal", async () => {
    const asked: number[] = [];
    await recordShelf([R], { sign: async (t) => (asked.push(t.kind), me.sign(t)) }).put(await note());
    expect(asked).toEqual([22242]);
    expect(isRelayAuthFor(net.auths[0], BITRELAY, "challenge")).toBe(true);
    expect(net.auths[0]).toMatchObject({ pubkey: me.pubkey });
  });
});
