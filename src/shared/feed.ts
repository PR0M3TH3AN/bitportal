/**
 * Cyberspace's Feed arm (docs/plans/cyberspace.md, section 2; answered by the orchestrator, 2026-12-02): its three
 * sorts, each a BitFeed recipe, run on the device like the lobby's shelves (src/shared/rank.ts). Every door says why
 * it is there.
 *
 * - **Hash tags:** the hashtags the visitor likes and doesn't (src/shared/tastes.ts) against the world's own. Where they
 *   have liked none, the hashtags of the places they saved stand in. Nothing is published.
 * - **Friends saves:** public signals only, until a public save exists (the plan, section 2): a person they follow
 *   listed it, rated it four or more, or announced it. A saved door is kept on the device and sealed to its owner, so
 *   nobody's saves can be counted, and none are.
 * - **User rating:** the tallies the room counts (the visitor, the people they follow, the curators of the lists on
 *   show), never everyone's.
 *
 * What is asked of relays for this is asked by world, never by person (src/shared/ratings.ts says why).
 */
import { createBitFeed, createRegistry, providers, type BitFeedCandidate, type FeedRecipe as Recipe } from "bitfeed";
import { accessEnforce, registerAccessProviders, withAccess, type AccessSnapshot } from "bitfeed/access";
import { INSTANCE } from "./instance.js";
import { parseRating, verifyEvent, type NostrEvent, type Tally } from "@nswp/core";

/** A world in the Feed, with what the sorts weigh. */
export interface FeedCandidate {
  id: string;
  createdAt: number;
  /** Its own hashtags. */
  topics: string[];
  /** The world's address, for telling whether a rating was asked for by the world itself. */
  url: string;
  /** Who announced it. */
  pubkey: string;
}

/** What the visitor has that the sorts weigh. All of it is on this device already, or public. */
export interface FeedSignals {
  /** Hashtags they like and don't. */
  like: readonly string[];
  dislike: readonly string[];
  /** The hashtags of the places they saved: what stands in where they have liked none. */
  savedTopics: readonly string[];
  /** The people they follow, as this device keeps it. Empty for a guest. */
  follows: readonly string[];
  /** Lists (kind 30004) that name these worlds, as relays gave them when asked by world. Only the follows' count. */
  lists: readonly NostrEvent[];
  /** Ratings of these worlds, as relays gave them when asked by world. */
  ratings: readonly NostrEvent[];
  /** The room's tallies: the visitor, the people they follow, the curators on show. */
  tallies: ReadonlyMap<string, Pick<Tally, "count" | "average">>;
}

export type FeedSort = "tags" | "friends" | "rating";
export interface FeedSortDef {
  id: FeedSort;
  /** As the sign says it. The owner wrote "User raiting"; the sign spells it "rating". */
  title: string;
  recipe: Recipe;
}

const DAY = 86400;
const recency = { provider: "bitfeed.recency", weight: 0.15, params: { field: "createdAt", halfLife: 60 * DAY } };

/** The three sorts, in the order the sign reads them. */
export const FEED_SORTS: readonly FeedSortDef[] = [
  {
    id: "tags",
    title: "Hash tags",
    recipe: { spec: "bitfeed/1", name: "Hash tags", sources: [{ provider: "bitfeed.input", lane: "all" }], scorers: [{ provider: "cyberspace.hashtags", weight: 0.85 }, recency] },
  },
  {
    id: "friends",
    title: "Friends saves",
    recipe: { spec: "bitfeed/1", name: "Friends saves", sources: [{ provider: "bitfeed.input", lane: "all" }], scorers: [{ provider: "cyberspace.friends", weight: 0.85 }, recency] },
  },
  {
    id: "rating",
    title: "User rating",
    recipe: { spec: "bitfeed/1", name: "User rating", sources: [{ provider: "bitfeed.input", lane: "all" }], scorers: [{ provider: "cyberspace.rating", weight: 0.85 }, recency] },
  },
];

interface Weighed extends FeedCandidate {
  tags: { score: number; why: string };
  friends: { score: number; why: string };
  rating: { score: number; why: string };
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many.replace("#", String(n)));

/** How each world weighs, for each sort. Pure: the same signals give the same answers. */
export function weigh(c: FeedCandidate, s: FeedSignals): Weighed {
  // Hash tags.
  const liked = c.topics.filter((t) => s.like.includes(t));
  const disliked = c.topics.filter((t) => s.dislike.includes(t));
  const likeSaved = s.like.length === 0 ? c.topics.filter((t) => s.savedTopics.includes(t)) : [];
  const tags = liked.length
    ? { score: 1, why: `it is tagged #${liked[0]}, which you like` }
    : disliked.length
      ? { score: 0, why: "" }
      : likeSaved.length
        ? { score: 0.75, why: `it is tagged #${likeSaved[0]}, like places you saved` }
        : { score: 0.5, why: "" };
  // Friends: public signals only.
  const follows = new Set(s.follows);
  const listers = new Set<string>();
  for (const e of s.lists) if (follows.has(e.pubkey) && e.tags.some((t) => t[0] === "a" && t[1] === c.id) && verifyEvent(e)) listers.add(e.pubkey);
  let origin = "";
  try {
    origin = new URL(c.url).origin;
  } catch {
    /* no address: no world asked */
  }
  const raters = new Set<string>();
  const newestBy = new Map<string, { at: number; stars: number }>();
  for (const e of s.ratings) {
    if (!follows.has(e.pubkey)) continue;
    const r = parseRating(e);
    // A rating the world itself asked for isn't counted, as the room's tallies don't count it.
    if (!r || r.world !== c.id || (origin && r.askedAt.includes(origin)) || !verifyEvent(e)) continue;
    const had = newestBy.get(r.by);
    if (!had || r.at > had.at) newestBy.set(r.by, { at: r.at, stars: r.stars });
  }
  for (const [by, r] of newestBy) if (r.stars >= 4) raters.add(by);
  const made = follows.has(c.pubkey);
  const people = new Set([...listers, ...raters, ...(made ? [c.pubkey] : [])]);
  const reasons = [
    ...(made ? ["someone you follow made it"] : []),
    ...(listers.size ? [plural(listers.size, "someone you follow lists it", "# people you follow list it")] : []),
    ...(raters.size ? [plural(raters.size, "someone you follow rated it well", "# people you follow rated it well")] : []),
  ];
  const friends = { score: Math.min(1, people.size / 3 + (listers.size + raters.size + (made ? 1 : 0)) / 12), why: reasons.slice(0, 2).join(" and ") };
  // User rating.
  const tally = s.tallies.get(c.id);
  const rating = tally && tally.count ? { score: (tally.average / 5) * Math.min(1, 0.6 + tally.count / 10), why: `it is rated ${tally.average.toFixed(1)} of 5 ${plural(tally.count, "by one person you count", "by # people you count")}` } : { score: 0, why: "" };
  return { ...c, tags, friends, rating };
}

const meta = (c: BitFeedCandidate) => (c.metadata ?? {}) as unknown as Weighed;
// The operators' lists are a stage of BitFeed's own (`access.lists`, src/shared/access.ts), enforced in every sort.
const registry = registerAccessProviders(providers.registerStandardProviders(createRegistry()))
  .registerScorer("cyberspace.hashtags", { id: "cyberspace.hashtags", async score(c) { const m = meta(c).tags; return { score: m.score, reason: m.why }; } })
  .registerScorer("cyberspace.friends", { id: "cyberspace.friends", async score(c) { const m = meta(c).friends; return { score: m.score, reason: m.why }; } })
  .registerScorer("cyberspace.rating", { id: "cyberspace.rating", async score(c) { const m = meta(c).rating; return { score: m.score, reason: m.why }; } });
const engine = createBitFeed({ registry, enforce: accessEnforce({ allowOnly: INSTANCE.allowListOnly }) });

/** The Feed in one sort: every world, best first, each with why it is there ("Here because …", or ""). */
export async function rankFeed(candidates: readonly FeedCandidate[], sort: FeedSort, signals: FeedSignals, now: number, access: AccessSnapshot): Promise<{ id: string; why: string }[]> {
  const def = FEED_SORTS.find((d) => d.id === sort) ?? FEED_SORTS[0]!;
  const input = candidates.map((c) => ({ id: c.id, value: c.id, metadata: weigh(c, signals) as unknown as Record<string, unknown> }));
  const result = await engine.compose({ recipe: def.recipe, candidates: input, context: withAccess({ now }, access) });
  // Each door's reason is its sort's own words for it, where it has any; how new a world is only breaks ties, and a
  // sort with nothing to say about a world gives no reason at all (the engine would name the scorer instead).
  return result.items.map((item) => {
    const why = (item.candidate.metadata as unknown as Weighed)[sort].why;
    return { id: item.candidate.id, why: why ? `Here because ${why}.` : "" };
  });
}
