import { finalizeEvent, getConversationKey, getPublicKey, isRelayAuthFor, nip44Decrypt, nip44Encrypt, type NostrEvent } from "@nswp/core";
import { beforeEach, expect, it, vi } from "vitest";

// The permission, or the sign-in, comes after the first round. BitRelay takes neither the settings nor the record of their
// computers before it knows who they are (somebody with a plan there, over the free allowance); it asks nobody at a read.
const net = vi.hoisted(() => ({ asks: [] as string[], who: null as string | null, held: [] as NostrEvent[], signed: [] as number[], refused: 0 }));
const secret = new Uint8Array(32).fill(7), me = getPublicKey(secret), key = getConversationKey(secret, me);
const vault = {
  pubkey: me,
  sign: async (t: Parameters<typeof finalizeEvent>[0]) => (net.signed.push(t.kind), finalizeEvent(t, secret)),
  seal: async (text: string) => nip44Encrypt(text, key),
  open: async (note: NostrEvent) => nip44Decrypt(note.content, key),
};
const named = (e: NostrEvent) => e.tags.find((t) => t[0] === "d")?.[1];
type Auth = { auth?(relay: string, challenge: string): Promise<NostrEvent | null> };
const put = async (to: string[], event: NostrEvent, o: Auth): Promise<{ relays: Record<string, string> }> => {
  const who = await o.auth?.(to[0]!, "word");
  if (!who || !isRelayAuthFor(who, to[0]!, "word")) return net.refused++, { relays: { [to[0]!]: "auth-required: sign in as the author" } };
  net.held = [...net.held.filter((e) => named(e) !== named(event)), event];
  return { relays: { [to[0]!]: "ok" } };
};
const read = async (to: string[], f: { "#d"?: string[] }) => ({ events: net.held.filter((e) => f["#d"]?.includes(named(e)!)), relays: Object.fromEntries(to.map((r) => [r, "eose"])) });
vi.mock("@nswp/core", async (real) => ({
  ...(await real<object>()),
  publishEvent: (to: string[], e: NostrEvent, _: number, o: Auth) => put(to, e, o),
  queryRelays: (to: string[], f: { "#d"?: string[] }) => read(to, f),
}));
vi.mock("nswp-sdk/ui", () => ({
  queryBacked: (to: string[], f: { "#d"?: string[] }) => read(to, f),
  publishBacked: (to: string[], e: NostrEvent, o: { publish(to: string[], e: NostrEvent): Promise<unknown> }) => o.publish(to, e),
}));
vi.mock("../src/shared/settings.js", async () => {
  const { BITRELAY } = await import("@nswp/core");
  return { loadSettings: () => ({ relays: [BITRELAY] }) };
});
vi.mock("../src/shared/session.js", () => ({
  asks: () => net.asks, knownSignedIn: () => (net.who ? { pubkey: net.who } : null), readSignedIn: async () => (net.who ? { pubkey: net.who } : null), quietVault: async () => vault,
}));

const HOST = { pubkey: "a".repeat(64), owner: me, name: "laptop", relays: ["wss://one.example"], addedAt: 1_800_000_000 };
const browser = (hosts: unknown[] = []) => {
  const m = new Map<string, string>(hosts.length ? [["bitportal:agent-hosts", JSON.stringify(hosts)]] : []);
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const on = (store: ReturnType<typeof browser>) => vi.stubGlobal("window", { localStorage: store, dispatchEvent: () => true });
const round = async () => (await import("../src/shared/sync-run.js")).runSync();
const names = () => net.held.map(named).sort();
beforeEach(() => {
  Object.assign(net, { asks: ["messages"], who: me, held: [], signed: [], refused: 0 });
  vi.stubGlobal("location", { search: "" });
});

it("what a relay refused before they allowed messages goes with the next round, the settings and the record both", async () => {
  on(browser([HOST]));
  net.asks = [];
  expect((await round()).sent).toBe(false);
  // The record isn't tried before the settings themselves are through.
  expect(net.refused).toBe(1);
  expect([names(), net.signed.includes(22242)]).toEqual([[], false]);
  net.asks = ["messages"];
  expect((await round()).sent).toBe(true);
  await vi.waitFor(() => expect(names()).toEqual(["bitportal/agents-computers", "bitportal/settings"]));
});

it("a device that starts empty and is signed in late has their computer, though nothing is allowed on it yet", async () => {
  on(browser([HOST]));
  await round();
  await vi.waitFor(() => expect(net.held).toHaveLength(2));
  const phone = browser();
  on(phone);
  Object.assign(net, { who: null, asks: [] });
  expect((await round()).why).toBe("locked");
  expect(phone.getItem("bitportal:agent-hosts")).toBeNull();
  net.who = me;
  await round();
  expect((JSON.parse(phone.getItem("bitportal:agent-hosts") ?? "[]") as { pubkey: string }[]).map((h) => h.pubkey)).toEqual([HOST.pubkey]);
});
