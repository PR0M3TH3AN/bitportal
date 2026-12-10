import { describe, expect, it } from "vitest";
import { finalizeEvent, getPublicKey } from "@nswp/core";
import { askViewer, mutedWorld, viewerOf } from "../src/shared/viewer.js";
import { rankFeed } from "../src/shared/feed.js";
import { resolveAccess } from "bitfeed/access";
import { verifyEvent, type NostrEvent } from "@nswp/core";

// BitViewer v1 (BitFeed 0.8.0; the orchestrator's brief of 2026-12-10): built from what the room knows, handed to BitFeed.
const SK = new Uint8Array(32).fill(31);
const ME = getPublicKey(SK);
const THEM = getPublicKey(new Uint8Array(32).fill(32));
const OTHER = getPublicKey(new Uint8Array(32).fill(33));
const T = 1_800_000_000;
const mute = finalizeEvent({ kind: 10000, created_at: T, content: "", tags: [["p", THEM], ["t", "Politics"], ["e", "a".repeat(64)], ["word", "Spoiler"]] }, SK);
const interests = finalizeEvent({ kind: 10015, created_at: T, content: "", tags: [["t", "Gardens"], ["t", "#music"], ["t", "gardens"]] }, SK);

describe("the viewer BitFeed is handed (BitViewer v1)", () => {
  it("leaves out what isn't known: a guest has only relays", () => {
    const { viewer, mutes } = viewerOf({ pubkey: null, relays: ["wss://r.example"], follows: null, lists: null, now: T });
    expect(viewer).toEqual({ relays: ["wss://r.example"] });
    expect(mutes).toBeNull();
  });
  it("leaves the lists out, unknown, where no relay answered", () => {
    const { viewer } = viewerOf({ pubkey: ME, relays: [], follows: [OTHER], lists: null, now: T });
    expect(viewer).toEqual({ pubkey: ME, relays: [], follows: [OTHER] });
  });
  it("says known empty, [], where relays answered and they keep no list", () => {
    const { viewer } = viewerOf({ pubkey: ME, relays: [], follows: [], lists: [], now: T });
    expect(viewer.mutes).toEqual({ pubkeys: [], hashtags: [], events: [], words: [] });
    expect(viewer.interests).toEqual([]);
    expect(viewer.follows).toEqual([]);
  });
  it("reads the mute list one to one (p, t, e, word), hashtags lowercased; interests lowercased once each", () => {
    const { viewer } = viewerOf({ pubkey: ME, relays: [], follows: null, lists: [mute, interests], now: T });
    expect(viewer.mutes).toEqual({ pubkeys: [THEM], hashtags: ["politics"], events: ["a".repeat(64)], words: ["spoiler"] });
    expect(viewer.interests).toEqual(["gardens", "music"]);
  });
  it("counts only lists they signed", () => {
    const forged = finalizeEvent({ kind: 10000, created_at: T, content: "", tags: [["p", OTHER]] }, new Uint8Array(32).fill(34));
    const { viewer } = viewerOf({ pubkey: ME, relays: [], follows: null, lists: [forged], now: T });
    expect(viewer.mutes?.pubkeys).toEqual([]);
  });
  it("asks their relays only when signed in, and only for their own mute and interests lists", async () => {
    const asked: unknown[] = [];
    const query = async (_r: string[], f: never) => (asked.push(f), { events: [mute], relays: { "wss://r.example": "eose" } });
    expect((await askViewer(query as never, { pubkey: null, relays: ["wss://r.example"], follows: null })).viewer.pubkey).toBeUndefined();
    expect(asked).toEqual([]);
    const v = await askViewer(query as never, { pubkey: ME, relays: ["wss://r.example"], follows: null, now: T });
    expect(asked).toEqual([{ kinds: [10000, 10015], authors: [ME], limit: 4 }]);
    expect(v.viewer.mutes?.pubkeys).toEqual([THEM]);
    const silent = await askViewer((async () => ({ events: [], relays: { "wss://r.example": "timeout" } })) as never, { pubkey: ME, relays: ["wss://r.example"], follows: null, now: T });
    expect(silent.viewer.mutes).toBeUndefined();
  });
  it("keeps muted makers, hashtags and words out of the Feed, in every sort", async () => {
    const { mutes, viewer } = viewerOf({ pubkey: ME, relays: [], follows: null, lists: [mute], now: T });
    const v = { viewer, mutes };
    const w = (d: string, by: string, topics: string[], title = d) => ({ id: `37300:${by}:${d}`, createdAt: T, topics, url: `https://${d}.example/`, pubkey: by, title });
    const cands = [w("fine", OTHER, ["calm"]), w("theirs", THEM, []), w("loud", OTHER, ["POLITICS"]), w("told", OTHER, [], "Big spoiler inside")];
    const access = resolveAccess({ events: [], operators: [OTHER], namespace: "bitportal", verify: (e) => verifyEvent(e as NostrEvent), now: T, relaysAnswered: 2 });
    const none = { like: [], dislike: [], savedTopics: [], follows: [], lists: [], ratings: [], counted: [] };
    for (const sort of ["tags", "friends", "rating"] as const) {
      expect((await rankFeed(cands, sort, none, T, access, v)).map((r) => r.id)).toEqual([cands[0]!.id]);
      expect((await rankFeed(cands, sort, none, T, access)).length).toBe(4);
    }
    expect(mutedWorld(mutes, { pubkey: THEM, topics: [] })).toBe(true);
    expect(mutedWorld(mutes, { pubkey: OTHER, topics: ["Politics"] })).toBe(true);
    expect(mutedWorld(null, { pubkey: THEM, topics: [] })).toBe(false);
  });
});
