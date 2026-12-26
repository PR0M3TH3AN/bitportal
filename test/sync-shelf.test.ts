import { BITRELAY, finalizeEvent, getConversationKey, getPublicKey, isRelayAuthFor, nip44Decrypt, nip44Encrypt, type NostrEvent } from "@nswp/core";
import { beforeEach, describe, expect, it, vi } from "vitest";

/** What each relay says when asked, and what they hold. Anything asked beyond the person's own is a backup's. */
let answers: Record<string, string> = {};
let held: NostrEvent[] = [];
const sent: NostrEvent[] = [];
vi.mock("nswp-sdk/ui", () => ({
  queryBacked: async () => ({ events: held, relays: answers }),
  publishBacked: async (to: string[], event: NostrEvent, o: { publish(to: string[], e: NostrEvent): Promise<unknown> }) => (sent.push(event), await o.publish(to, event), { relays: { [OWN[0]!]: "ok" } }),
}));
/** What was signed for each relay that asks who they are, as the kit asks for it. */
let asking: string[] = [];
let told: Record<string, NostrEvent | null> = {};
vi.mock("@nswp/core", async (real) => ({
  ...(await real<object>()),
  publishEvent: async (_: string[], __: NostrEvent, ___: number, o: { auth(relay: string, challenge: string): Promise<NostrEvent | null> }) => {
    for (const relay of asking) told[relay] = await o.auth(relay, `for ${relay}`);
    return { relays: {} };
  },
}));
vi.mock("../src/shared/session.js", () => ({ knownSignedIn: () => null, quietVault: async () => null, readSignedIn: async () => null }));
const OWN = ["wss://one.example", "wss://two.example", "wss://three.example"];
let relays = OWN;
vi.mock("../src/shared/settings.js", () => ({ loadSettings: () => ({ relays }) }));

import { relayShelf } from "../src/shared/sync-run.js";
import { syncOnce, type Vault } from "../src/shared/sync.js";

const browser = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const secret = new Uint8Array(32).fill(7);
const me = getPublicKey(secret);
const key = getConversationKey(secret, me);
const vault: Vault = { pubkey: me, sign: async (t) => finalizeEvent(t, secret), seal: async (t) => nip44Encrypt(t, key), open: async (n) => nip44Decrypt(n.content, key) };
const HOUR = 3600_000;
const all = (said: string) => Object.fromEntries(OWN.map((r) => [r, said]));
const door = (n: number) => ({ id: `37300:${String(n).repeat(64)}:door-${n}`, slot: n, savedAt: n, event: { id: String(n) } });
const doorsIn = (store: ReturnType<typeof browser>) => (JSON.parse(store.getItem("bitportal:saved") ?? "[]") as { id: string }[]).map((d) => d.id);

describe("the note kept with a profile, as the relays answer for it", () => {
  let store: ReturnType<typeof browser>;
  beforeEach(() => {
    store = browser();
    vi.stubGlobal("window", { localStorage: store });
    [answers, held, relays, asking, told] = [all("eose"), [], OWN, [], {}];
    sent.length = 0;
  });
  const fetch = (now = 0) => {
    vi.spyOn(Date, "now").mockReturnValue(1_800_000_000_000 + now);
    return relayShelf().fetch(me);
  };

  it("a browser new to an account keeps the account's doors, though the relay that holds them is slow", async () => {
    const [first, second] = [browser(), browser()];
    first.setItem("bitportal:saved", JSON.stringify([door(1), door(2), door(3)]));
    expect((await syncOnce({ store: first, vault, shelf: relayShelf(), now: 1000 })).sent).toBe(true);
    // The second browser saved one door as a guest, then signed in while the relay with the note was slow.
    second.setItem("bitportal:saved", JSON.stringify([door(4)]));
    answers = { ...all("eose"), [OWN[0]!]: "timeout" };
    await syncOnce({ store: second, vault, shelf: relayShelf(), now: 2000 });
    [answers, held] = [all("eose"), [sent.at(-1)!]];
    await syncOnce({ store: first, vault, shelf: relayShelf(), now: 3000 });
    expect(doorsIn(first)).toEqual([door(1).id, door(2).id, door(3).id]);
    // And once it answers, the two lists are joined.
    await syncOnce({ store: second, vault, shelf: relayShelf(), now: 4000, find: (id) => [1, 2, 3].map(door).find((d) => d.id === id)?.event as never });
    expect(doorsIn(second)).toHaveLength(4);
  });
  it("loses no door and no setting even where every relay is wrong that there is no note", async () => {
    const [first, second] = [browser(), browser()];
    const find = (id: string) => [1, 2, 3, 4].map(door).find((d) => d.id === id)?.event as never;
    first.setItem("bitportal:saved", JSON.stringify([door(1), door(2), door(3)]));
    first.setItem("nswp:comfort", "theirs");
    await syncOnce({ store: first, vault, shelf: relayShelf(), now: 1000 });
    second.setItem("bitportal:saved", JSON.stringify([door(4)]));
    second.setItem("nswp:comfort", "a new browser's");
    await syncOnce({ store: second, vault, shelf: relayShelf(), now: 2000, find });
    for (const [store, now] of [[first, 3000], [second, 4000]] as const) {
      held = [sent.at(-1)!];
      await syncOnce({ store, vault, shelf: relayShelf(), now, find });
    }
    for (const store of [first, second]) {
      expect(doorsIn(store)).toEqual([1, 2, 3, 4].map((n) => door(n).id));
      expect(store.getItem("nswp:comfort")).toBe("theirs");
    }
  });
  it("says there is none where every one of their relays says so", async () => {
    expect(await fetch()).toBeNull();
  });
  it("takes no backup's word that there is none", async () => {
    answers = { ...all("timeout"), "wss://backup-1.example": "eose", "wss://backup-2.example": "eose" };
    await expect(fetch()).rejects.toThrow();
  });
  it("takes a note wherever it was found", async () => {
    const note = await vault.sign({ kind: 30078, created_at: 1, tags: [["d", "bitportal/settings"]], content: "x" });
    [answers, held] = [{ ...all("timeout"), "wss://backup-1.example": "eose" }, [note]];
    expect((await fetch())?.id).toBe(note.id);
  });
  it("doesn't wait for a relay that lets nobody read", async () => {
    answers = { ...all("eose"), [OWN[2]!]: "closed: auth-required: sign in first" };
    expect(await fetch()).toBeNull();
  });
  it("waits for BitRelay only where it is their one relay", async () => {
    relays = [BITRELAY, ...OWN];
    expect(await fetch()).toBeNull();
    answers = { ...all("timeout"), [BITRELAY]: "eose" };
    await expect(fetch()).rejects.toThrow();
    relays = [BITRELAY];
    [answers] = [{ [BITRELAY]: "timeout" }];
    await expect(fetch()).rejects.toThrow();
    answers = { [BITRELAY]: "eose" };
    expect(await fetch()).toBeNull();
  });
  it("stops waiting for a relay silent three times over a day, while others answered", async () => {
    answers = { ...all("eose"), [OWN[2]!]: "timeout" };
    await expect(fetch()).rejects.toThrow();
    await expect(fetch(60_000)).rejects.toThrow();
    await expect(fetch(5 * HOUR)).rejects.toThrow();
    expect(await fetch(25 * HOUR)).toBeNull();
    // It answers once, and is waited for again.
    answers = all("eose");
    await fetch(26 * HOUR);
    answers = { ...all("eose"), [OWN[2]!]: "timeout" };
    await expect(fetch(27 * HOUR)).rejects.toThrow();
  });
  it("holds nothing against a relay while this browser is offline", async () => {
    answers = all("timeout");
    for (const h of [0, 10, 30]) await expect(fetch(h * HOUR)).rejects.toThrow();
    answers = { ...all("timeout"), [OWN[0]!]: "eose" };
    await expect(fetch(31 * HOUR)).rejects.toThrow();
  });
  it("signs in to a relay of theirs that asks before it takes the note, and to no backup", async () => {
    const note = await vault.sign({ kind: 30078, created_at: 1, tags: [["d", "bitportal/settings"]], content: "x" });
    asking = [`${OWN[1]!}/`, "wss://backup-1.example"];
    expect(await relayShelf(vault).put(note)).toBe(true);
    expect(isRelayAuthFor(told[asking[0]!], asking[0]!, `for ${asking[0]!}`)).toBe(true);
    expect(told[asking[1]!]).toBeNull();
    // Nobody to sign, or one who won't: the note goes on as ever, to whoever takes it.
    expect(await relayShelf().put(note)).toBe(true);
    expect(told[asking[0]!]).toBeNull();
    expect(await relayShelf({ sign: async () => { throw new Error("no"); } }).put(note)).toBe(true);
    expect(told[asking[0]!]).toBeNull();
  });
});
