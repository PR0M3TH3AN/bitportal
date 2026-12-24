import { finalizeEvent, getConversationKey, getPublicKey, isRelayAuthFor, nip44Decrypt, nip44Encrypt, type NostrEvent } from "@nswp/core";
import { beforeEach, expect, it, vi } from "vitest";

// A whole round of the settings, with a relay that asks who they are before it takes a note.
const net = vi.hoisted(() => ({ asks: [] as string[], said: [] as unknown[], signed: [] as number[] }));
const RELAY = "wss://one.example";
const secret = new Uint8Array(32).fill(7), me = getPublicKey(secret), key = getConversationKey(secret, me);
const vault = {
  pubkey: me,
  sign: async (t: Parameters<typeof finalizeEvent>[0]) => (net.signed.push(t.kind), finalizeEvent(t, secret)),
  seal: async (text: string) => nip44Encrypt(text, key),
  open: async (note: NostrEvent) => nip44Decrypt(note.content, key),
};
type Auth = { auth(relay: string, challenge: string): Promise<NostrEvent | null> };
vi.mock("@nswp/core", async (real) => ({
  ...(await real<object>()),
  publishEvent: async (_: string[], __: NostrEvent, ___: number, o: Auth) => (net.said.push(await o.auth("wss://one.example", "word")), { relays: { "wss://one.example": "ok" } }),
}));
vi.mock("nswp-sdk/ui", () => ({
  queryBacked: async () => ({ events: [], relays: { "wss://one.example": "eose" } }),
  publishBacked: async (to: string[], event: NostrEvent, o: { publish(to: string[], e: NostrEvent): Promise<unknown> }) => o.publish(to, event),
}));
vi.mock("../src/shared/computers-record.js", () => ({ COMPUTERS_D: "x", recordShelf: () => ({}), keepComputers: async () => "same" }));
vi.mock("../src/shared/settings.js", () => ({ loadSettings: () => ({ relays: ["wss://one.example"] }) }));
vi.mock("../src/shared/session.js", () => ({ asks: () => net.asks, knownSignedIn: () => ({ pubkey: me }), readSignedIn: async () => ({ pubkey: me }), quietVault: async () => vault }));

const storage = () => {
  const m = new Map<string, string>([["nswp:comfort", "theirs"]]);
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
beforeEach(() => {
  [net.said, net.signed] = [[], []];
  vi.stubGlobal("location", { search: "" });
  vi.stubGlobal("window", { localStorage: storage(), dispatchEvent: () => true });
});
const round = async () => (await import("../src/shared/sync-run.js")).runSync();

it("the settings sign in to a relay that asks, where they allowed messages here", async () => {
  net.asks = ["messages"];
  expect((await round()).sent).toBe(true);
  expect(net.said).toHaveLength(1);
  expect(isRelayAuthFor(net.said[0], RELAY, "word")).toBe(true);
});

it("without that nothing is asked of the sign-in address but the note: it would tell them BitPortal asked for more", async () => {
  net.asks = ["people"];
  expect((await round()).sent).toBe(true);
  expect(net.said).toEqual([null]);
  expect(net.signed).toEqual([30078]);
});
