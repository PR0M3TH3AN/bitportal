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
 *
 * Each sort is BitFeed's own (BitFeed 0.4.0; the BitFeed session's migration note, 2026-12-03): `tasteRecipe`, and
 * `@bitfeed/nostr`'s `friendsSortRecipe` and `ratedSortRecipe`, with BitPortal's words for the reasons. What is
 * BitPortal's is what goes in: the tastes as a preference profile, and what follows and counted people said, read here
 * from signed events checked with `verifyEvent` (`resolveEndorsements`). Both travel in the context, never a recipe.
 */
import { createBitFeed, createRegistry, explanationRows, presets, providers, type FeedRecipe as Recipe } from "bitfeed";
import { accessEnforce, registerAccessProviders, withAccess, withMutes, type AccessSnapshot } from "bitfeed/access";
import { friendsSortRecipe, ratedSortRecipe, registerEndorsementProviders, resolveEndorsements, withEndorsements, type ParsedRating } from "bitfeed/nostr";
import { INSTANCE } from "./instance.js";
import { preferenceProfile } from "./tastes.js";
import { whySentence } from "./shelves.js";
import type { Viewer } from "./viewer.js";
import { parseRating, verifyEvent, type NostrEvent } from "@nswp/core";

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
  /** Its name and what it says of itself: where the visitor's muted words are looked for. */
  title?: string;
  summary?: string;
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
  /** Whose ratings count in "User rating", besides the follows: the visitor, and the curators of the lists on show. */
  counted: readonly string[];
}

export type FeedSort = "tags" | "friends" | "rating";
export interface FeedSortDef {
  id: FeedSort;
  /** As the sign says it. The owner wrote "User raiting"; the sign spells it "rating". */
  title: string;
  recipe: Recipe;
}

/** How a world tagged with what the visitor likes is said, and one tagged like places they saved (where they like none). */
const LIKED = "it is tagged #{key}, which you like";
const LIKE_SAVED = "it is tagged #{key}, like places you saved";

/** The three sorts, in the order the sign reads them. */
export const FEED_SORTS: readonly FeedSortDef[] = [
  { id: "tags", title: "Hash tags", recipe: { ...presets.tasteRecipe({ reasons: { "bitfeed.preference": LIKED } }), name: "Hash tags" } },
  { id: "friends", title: "Friends saves", recipe: { ...friendsSortRecipe(), name: "Friends saves" } },
  { id: "rating", title: "User rating", recipe: { ...ratedSortRecipe(), name: "User rating" } },
];

// The operators' lists are a stage of BitFeed's own (`access.lists`, src/shared/access.ts), enforced in every sort.
const registry = registerEndorsementProviders(registerAccessProviders(providers.registerStandardProviders(createRegistry())));
// And the visitor's own mute list (BitViewer's `mutes`, read into `context.mutes`), where it is known.
const engine = createBitFeed({ registry, enforce: accessEnforce({ allowOnly: INSTANCE.allowListOnly, mutes: true }) });

/** Ratings as BitFeed reads them: only those whose signature checks out, parsed by NSWP's own reader. */
function parsedRatings(events: readonly NostrEvent[]): ParsedRating[] {
  const out: ParsedRating[] = [];
  for (const e of events) {
    const r = parseRating(e);
    if (r && verifyEvent(e)) out.push({ by: r.by, subject: r.world, stars: r.stars, at: r.at, askedAt: r.askedAt });
  }
  return out;
}

/** The Feed in one sort: every world, best first, each with why it is there ("Here because …", or ""). */
export async function rankFeed(candidates: readonly FeedCandidate[], sort: FeedSort, signals: FeedSignals, now: number, access: AccessSnapshot, viewer: Viewer | null = null): Promise<{ id: string; why: string }[]> {
  const def = FEED_SORTS.find((d) => d.id === sort) ?? FEED_SORTS[0]!;
  // Where they like nothing, the hashtags of places they saved stand in, said as such.
  const recipe: Recipe = sort === "tags" && signals.like.length === 0 && signals.savedTopics.length > 0 ? { ...presets.tasteRecipe({ reasons: { "bitfeed.preference": LIKE_SAVED } }), name: def.recipe.name } : def.recipe;
  const input = candidates.map((c) => ({ id: c.id, value: c.id, metadata: { ...c } as unknown as Record<string, unknown> }));
  const endorsements = resolveEndorsements({ follows: signals.follows, lists: signals.lists, ratings: parsedRatings(signals.ratings), counted: signals.counted, verify: (e) => verifyEvent(e as NostrEvent) });
  const base = withEndorsements(withAccess({ now, ...(viewer ? { viewer: viewer.viewer } : {}), metadata: { [providers.PREFERENCE_CONTEXT_KEY]: preferenceProfile(signals, signals.savedTopics) } }, access), endorsements);
  const context = viewer?.mutes ? withMutes(base, viewer.mutes) : base;
  const result = await engine.compose({ recipe, candidates: input, context });
  // Each door's reason is its sort's own words, where it has any; how new a world is only breaks ties and says nothing.
  return result.items.map((item) => ({ id: item.candidate.id, why: whySentence(explanationRows(item)) }));
}
