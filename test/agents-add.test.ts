// Adding a computer from the link its host opens (nswp-agents A1), and the first screen's one fix for each state.
import { describe, expect, it } from "vitest";
import { encodeNpub, getPublicKey } from "@nswp/core";
import { readAddLink } from "../src/shared/agent-hosts.js";
import { threadAccess } from "../src/agents/setup.js";
import { computerWords } from "../src/shared/agents-controls.js";
import type { HostView } from "../src/shared/agents.js";
import { SECTIONS } from "../src/shared/sync.js";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

const HOST = getPublicKey(new Uint8Array(32).fill(7));
const ME = getPublicKey(new Uint8Array(32).fill(8));
const OTHER = getPublicKey(new Uint8Array(32).fill(9));

describe("the add link", () => {
  it("reads key, code, wss relays and name from the fragment", () => {
    const q = new URLSearchParams({ host: encodeNpub(HOST), code: "abcdefgh2345", relays: "wss://relay.bitblocks.network,ws://127.0.0.1:4374,wss://auth.nostr1.com", name: "desk pc" });
    expect(readAddLink(`#${q}`)).toEqual({ pubkey: HOST, code: "abcdefgh2345", name: "desk pc", relays: ["wss://relay.bitblocks.network", "wss://auth.nostr1.com"] });
  });
  it("is nothing without a code or a real key", () => {
    expect(readAddLink(`#host=${encodeNpub(HOST)}`)).toBeNull();
    expect(readAddLink("#host=npub1nope&code=abcdefgh2345")).toBeNull();
    expect(readAddLink(`#host=${encodeNpub(HOST)}&code=${"<script>"}`)).toBeNull();
    expect(readAddLink("")).toBeNull();
  });
  it("reads the link as A1 writes it: URLSearchParams, a space as +, the relays' comma as %2C", () => {
    const q = new URLSearchParams({ host: encodeNpub(HOST), code: "abcdefgh2345", relays: "wss://relay.bitblocks.network,wss://auth.nostr1.com", name: "my laptop" });
    expect(String(q)).toContain("%2C");
    expect(readAddLink(`#${q}`)?.name).toBe("my laptop");
    expect(readAddLink(`#${q}`)?.relays.length).toBe(2);
  });
  it("the Agents page drops the address at once, and /agents/add/ is built", async () => {
    const main = await read("src/agents/main.ts");
    expect(main).toMatch(/history\.replaceState\(null, "", "\/agents\/"\)/);
    expect(await read("scripts/build.mjs")).toMatch(/agents\/add\/index\.html/);
  });
});

describe("the first screen's fixes", () => {
  const view = (v: Partial<HostView>): HostView => ({ host: { pubkey: HOST, owner: ME, name: "attic", relays: [], addedAt: 0 }, state: null, heardAt: 0, trouble: "", silent: false, seenAt: 0, outdated: false, version: "", ...v });
  const now = 1_800_000_000_000;
  it("keeps the silent computer in view before the first list and lets its owner open requests", () => {
    const attic = view({ silent: true, seenAt: now / 1000 - 7200 });
    expect(threadAccess([attic], ME, false)).toBe("requests");
    expect(computerWords(attic, now)).toBe("attic: no answer. Is it on, with BitAgents running? It last answered 2 h ago.");
    expect(threadAccess([attic], ME, true)).toBe("threads");
    expect(threadAccess([attic], OTHER, false)).toBe("setup");
    expect(threadAccess([attic], "", false)).toBe("setup");
    const state = { host: "desk", at: 0, sessions: [], browse: true, started: false, missing: {}, cut: false };
    expect(threadAccess([attic, view({state})], ME, false)).toBe("threads");
    expect(threadAccess([{...attic,state:{...state,browse:false}}], ME, false)).toBe("threads");
  });
  it("off: no answer, with when it last did", () => {
    expect(computerWords(view({ silent: true, seenAt: now / 1000 - 7200 }), now)).toBe("attic: no answer. Is it on, with BitAgents running? It last answered 2 h ago.");
    expect(computerWords(view({ silent: true }), now)).toMatch(/It hasn't answered here yet\.$/);
    expect(computerWords(view({}), now)).toBe("attic: asking…");
  });
  it("outdated: still listed, and says to update its host", () => {
    const state = { host: "attic", at: 0, sessions: [], started: false, missing: {}, cut: false };
    expect(computerWords(view({ state, heardAt: now, outdated: true }), now)).toBe("attic: online, 0 sessions. BitAgents on it is out of date: update it, for adding and unlinking from here");
  });
  it("off, with rows a relay still held: says so, not online", () => {
    const state = { host: "attic", at: 0, sessions: [], started: false, missing: {}, cut: false };
    expect(computerWords(view({ state, heardAt: now, silent: true, seenAt: now / 1000 - 7200 }), now)).toBe("attic: no answer. It last answered 2 h ago. 0 sessions, as it last said.");
  });
  it("relay trouble says the relay's words", () => {
    expect(computerWords(view({ trouble: "Its relays can't be reached just now. They are tried again.", silent: true }), now)).toMatch(/^attic: Its relays can't be reached/);
  });
});

describe("the computers follow the account", () => {
  const section = SECTIONS.find((s) => s.name === "agent-hosts")!;
  const h = (pubkey: string, owner: string) => ({ pubkey, owner, name: "pc", relays: ["wss://relay.bitblocks.network"], addedAt: 1 });
  it("sends only the signed-in key's own, and keeps others' when theirs arrive", () => {
    const kept = JSON.stringify([h(HOST, ME), h(HOST, OTHER)]);
    expect(JSON.parse(section.pack!(kept, null, ME)!)).toEqual([h(HOST, ME)]);
    const back = JSON.parse(section.unpack!(JSON.stringify([h(OTHER, ME)]), kept, ME)!);
    expect(back).toEqual([h(HOST, OTHER), h(OTHER, ME)]);
  });
});
