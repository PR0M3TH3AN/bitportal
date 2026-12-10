import { describe, expect, it } from "vitest";
import { buildListEvent, buildRating, finalizeEvent, getPublicKey, type NostrEvent } from "@nswp/core";
import type { AccessSnapshot } from "bitfeed/access";
import { FEED_SORTS, rankFeed, type FeedCandidate, type FeedSignals } from "../src/shared/feed.js";

const key = (n: number) => new Uint8Array(32).fill(n);
const ANA = key(1);
const BO = key(2);
const STRANGER = key(3);
const ana = getPublicKey(ANA);
const bo = getPublicKey(BO);
const maker = getPublicKey(key(9));
const T = 1_800_000_000;
// The Feed runs the operators' lists in every sort (src/shared/access.ts): these worlds' makers are counted as theirs.

const world = (d: string, topics: string[], by = maker, at = T): FeedCandidate => ({ id: `37300:${by}:${d}`, createdAt: at, topics, url: `https://${d}.example/`, pubkey: by });
const GARDEN = world("garden", ["garden", "calm"]);
const ARCADE = world("arcade", ["games"]);
const LIBRARY = world("library", ["books"], ana);
const ALL = [GARDEN, ARCADE, LIBRARY];
const ACCESS: AccessSnapshot = { v: 1, namespace: "bitportal", operators: [maker, ana], people: { allow: [], deny: [] }, addresses: { allow: [], deny: [] }, topics: { allow: [], deny: [] }, words: { deny: [] }, items: { allow: [], deny: [], makersAllow: [], makersDeny: [] }, lists: [], unread: {}, hash: "test" };
const none: FeedSignals = { like: [], dislike: [], savedTopics: [], follows: [], lists: [], ratings: [], counted: [] };
const listBy = (sk: Uint8Array, ids: string[]): NostrEvent => finalizeEvent(buildListEvent({ d: "mine", title: "Mine", description: "", worlds: ids, createdAt: T }), sk);
const rate = (sk: Uint8Array, w: string, stars: number, at = T): NostrEvent => finalizeEvent(buildRating({ world: w, stars, now: at })!, sk);
const order = (rows: { id: string }[]) => rows.map((r) => ALL.find((w) => w.id === r.id)!.id.split(":")[2]);

describe("the Feed's three sorts", () => {
  it("are BitFeed recipes, named as the sign reads them, with the owner's misspelling put right", () => {
    expect(FEED_SORTS.map((s) => s.title)).toEqual(["Hash tags", "Friends saves", "User rating"]);
    for (const s of FEED_SORTS) expect(s.recipe.spec).toBe("bitfeed/1");
  });

  it("Hash tags: a liked tag first, a disliked one last, each door saying why", async () => {
    const rows = await rankFeed(ALL, "tags", { ...none, like: ["games"], dislike: ["garden"] }, T, ACCESS);
    expect(order(rows)).toEqual(["arcade", "library", "garden"]);
    expect(rows[0]!.why).toBe("Here because it is tagged #games, which you like.");
    // A world with nothing to say for it in this sort gives no reason, never the scorer's own name.
    expect(rows[1]!.why).toBe("");
    expect(rows[2]!.why).toBe("");
  });

  it("Hash tags: a world tagged both liked and disliked is neither, between them (BitFeed 0.4.0; before, the dislike won)", async () => {
    const BOTH = world("fair", ["games", "garden"]);
    const rows = await rankFeed([...ALL, BOTH], "tags", { ...none, like: ["games"], dislike: ["garden"] }, T, ACCESS);
    const ids = rows.map((r) => r.id);
    expect(ids.indexOf(BOTH.id)).toBeGreaterThan(ids.indexOf(ARCADE.id));
    expect(ids.indexOf(BOTH.id)).toBeLessThan(ids.indexOf(GARDEN.id));
  });

  it("Hash tags: with none liked, the tags of saved places stand in", async () => {
    const rows = await rankFeed(ALL, "tags", { ...none, savedTopics: ["books"] }, T, ACCESS);
    expect(order(rows)[0]).toBe("library");
    expect(rows[0]!.why).toBe("Here because it is tagged #books, like places you saved.");
  });

  it("Friends saves: public signals of the people they follow only, a stranger's counting for nothing", async () => {
    const signals: FeedSignals = {
      ...none,
      follows: [ana, bo],
      // Bo lists the garden; a stranger lists the arcade, and rates it five.
      lists: [listBy(BO, [GARDEN.id]), listBy(STRANGER, [ARCADE.id])],
      ratings: [rate(STRANGER, ARCADE.id, 5), rate(BO, GARDEN.id, 5)],
    };
    const rows = await rankFeed(ALL, "friends", signals, T, ACCESS);
    expect(order(rows)).toEqual(["garden", "library", "arcade"]);
    expect(rows[0]!.why).toBe("Here because someone you follow lists it and someone you follow rated it well.");
    // Ana made the library: that is public too.
    expect(rows[1]!.why).toBe("Here because someone you follow made it.");
    expect(rows[2]!.why).not.toContain("follow");
  });

  it("Friends saves: a rating under four doesn't count, and only someone's newest counts", async () => {
    const low = await rankFeed([GARDEN, ARCADE], "friends", { ...none, follows: [bo], ratings: [rate(BO, GARDEN.id, 3)] }, T, ACCESS);
    expect(low.every((r) => !r.why.includes("rated"))).toBe(true);
    const changed = await rankFeed([GARDEN, ARCADE], "friends", { ...none, follows: [bo], ratings: [rate(BO, GARDEN.id, 5, T), rate(BO, GARDEN.id, 2, T + 10)] }, T, ACCESS);
    expect(changed.every((r) => !r.why.includes("rated"))).toBe(true);
  });

  it("Friends saves: for a guest, who follows nobody, nothing is anyone's reason", async () => {
    const rows = await rankFeed(ALL, "friends", { ...none, lists: [listBy(BO, [GARDEN.id])] }, T, ACCESS);
    expect(rows.every((r) => !r.why.includes("follow"))).toBe(true);
    expect(rows).toHaveLength(3);
  });

  it("User rating: the ratings of the people it counts, highest first, saying how many", async () => {
    // Three counted people rate the arcade 5, 5 and 4 (4.7); one rates the garden 3. A stranger's rating counts for nothing.
    const CAL = key(4);
    const ratings = [rate(ANA, ARCADE.id, 5), rate(BO, ARCADE.id, 5), rate(CAL, ARCADE.id, 4), rate(ANA, GARDEN.id, 3), rate(STRANGER, LIBRARY.id, 5)];
    const rows = await rankFeed(ALL, "rating", { ...none, ratings, counted: [ana, bo, getPublicKey(CAL)] }, T, ACCESS);
    expect(order(rows)).toEqual(["arcade", "garden", "library"]);
    expect(rows[0]!.why).toBe("Here because it is rated 4.7 of 5 by 3 people you count.");
    expect(rows[1]!.why).toBe("Here because it is rated 3.0 of 5 by one person you count.");
  });
});
