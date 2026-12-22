import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt, type NostrEvent } from "@nswp/core";
import { beforeEach, describe, expect, it, vi } from "vitest";

const secret = new Uint8Array(32).fill(7);
const me = getPublicKey(secret);
const key = getConversationKey(secret, me);
const vault = { pubkey: me, sign: async (t: never) => finalizeEvent(t, secret), seal: async (t: string) => nip44Encrypt(t, key), open: async (n: NostrEvent) => nip44Decrypt(n.content, key) };
/** Everything that reaches out of the browser, by name. */
const asked: string[] = [];
vi.mock("nswp-sdk/ui", () => ({
  queryBacked: async (relays: string[]) => (asked.push("query"), { events: [], relays: Object.fromEntries(relays.map((r) => [r, "eose"])) }),
  publishBacked: async (relays: string[]) => (asked.push("publish"), { relays: Object.fromEntries(relays.map((r) => [r, "ok"])) }),
}));
vi.mock("../src/shared/session.js", () => ({ knownSignedIn: () => ({ pubkey: me }), quietVault: async () => (asked.push("vault"), vault), readSignedIn: async () => (asked.push("who"), { pubkey: me }) }));
vi.mock("../src/shared/settings.js", () => ({ loadSettings: () => ({ relays: ["wss://one.example"] }) }));

import { loadBlockedEverywhere, storeBlockedEverywhere, unblockEverywhere, withBlockedEverywhere } from "../src/shared/blocked.js";
import { takeOff } from "../src/shared/saved.js";
import { runSync } from "../src/shared/sync-run.js";
import { syncOnce, type Shelf } from "../src/shared/sync.js";

const browser = () => {
  const m = new Map<string, string>();
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
type B = ReturnType<typeof browser>;
const T = 1_790_000_000;
const door = (n: number, savedAt = T) => ({ id: `37300:${String(n).repeat(64)}:door-${n}`, slot: n, savedAt, event: { id: String(n) } as never });
const doors = (b: B) => JSON.parse(b.getItem("bitportal:saved") ?? "[]") as ReturnType<typeof door>[];
const keep = (b: B, list: unknown) => b.setItem("bitportal:saved", JSON.stringify(list));
const numbers = (b: B) => doors(b).map((d) => d.slot).sort();
const P = (c: string) => c.repeat(64);
const people = (b: B) => loadBlockedEverywhere(b).map((x) => x.key[0]).sort().join("");

describe("the lists of an account, while keeping them with it is paused", () => {
  let store: B;
  beforeEach(() => {
    store = browser();
    asked.length = 0;
    vi.stubGlobal("window", { localStorage: store, dispatchEvent: () => true });
    vi.stubGlobal("location", { search: "" });
  });

  it("asks nobody for anything, sends nothing, and changes nothing in the browser", async () => {
    keep(store, [door(1)]);
    storeBlockedEverywhere([{ key: P("a"), at: T, where: "x.example" }], store);
    store.setItem("bitportal:settings", '{"airlock":"ask"}');
    const before = JSON.stringify([...store.m]);
    for (const afterPending of [false, true]) expect(await runSync(afterPending)).toEqual({ took: [], sent: false, wanted: null, why: "paused" });
    expect(asked).toEqual([]);
    expect(JSON.stringify([...store.m])).toBe(before);
  });

  it("joins what each browser did meanwhile, once it is on again", async () => {
    let note: NostrEvent | null = null;
    const shelf: Shelf = { fetch: async () => note, put: async (e) => ((note = e), true) };
    const round = (b: B, s: number) => (vi.stubGlobal("window", { localStorage: b, dispatchEvent: () => true }), syncOnce({ store: b, vault: vault as never, shelf, now: (T + s) * 1000, find: (id) => [1, 2, 3, 4].map((n) => door(n)).find((d) => d.id === id)!.event }));
    const [a, b] = [browser(), browser()];
    keep(a, [door(1), door(2)]);
    storeBlockedEverywhere([P("a"), P("b")].map((key) => ({ key, at: T, where: "x.example" })), a);
    for (const [who, at] of [[a, 1], [b, 2], [a, 3]] as const) await round(who, at);
    expect([numbers(b), people(b)]).toEqual([[1, 2], "ab"]);
    const sent = note;

    // Paused: one browser saves a door, takes one off and unblocks somebody; the other saves a door and blocks somebody.
    const during = async (who: B, act: () => void) => {
      vi.stubGlobal("window", { localStorage: who, dispatchEvent: () => true });
      act();
      expect((await runSync()).why).toBe("paused");
    };
    await during(a, () => {
      keep(a, takeOff([...doors(a), door(3, T + 100)], door(2).id, T + 101));
      unblockEverywhere(P("b"), a, T + 102);
    });
    await during(b, () => {
      keep(b, [...doors(b), door(4, T + 110)]);
      storeBlockedEverywhere(withBlockedEverywhere(loadBlockedEverywhere(b), [P("c")], "y.example", T + 111, []), b);
    });
    expect(note).toBe(sent);
    expect([numbers(a), people(a), numbers(b), people(b)]).toEqual([[1, 3], "a", [1, 2, 4], "abc"]);

    // On again, in either order of opening.
    for (const [who, at] of [[b, 200], [a, 201], [b, 202]] as const) await round(who, at);
    for (const who of [a, b]) expect([numbers(who), people(who)]).toEqual([[1, 3, 4], "ac"]);
  });
});
