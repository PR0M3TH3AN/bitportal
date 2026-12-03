/**
 * The lobby's shelves. Each BitFeed shelf is a recipe: a plain description of
 * how to rank the same set of worlds (NSWP spec §14). The plain mode needs no
 * BitFeed at all (spec §1.3).
 *
 * Built from BitFeed's own presets and general providers (BitFeed 0.4.0; the BitFeed session's migration note,
 * 2026-12-03): what is BitPortal's is the shelves' titles and words, and the data a world carries (its place on the
 * lists, whether it runs on this device, how intense it is, its hashtags). The visitor's tastes travel in the context
 * (src/shared/tastes.ts, `preferenceProfile`), never in a recipe.
 */
import { presets, type FeedRecipe as Recipe } from "bitfeed";

export interface Candidate {
  id: string;
  createdAt: number;
  /** Position among the worlds on the visitor's lists, 0 first (`bitfeed.listOrder`). */
  rank: number;
  total: number;
  fits: boolean;
  intensity: string | null;
  /** Its hashtags, as its maker gave them (`bitfeed.preference`, `bitfeed.hasKey`). */
  topics?: string[];
}

export interface ShelfItem {
  id: string;
  /** "Here because …", or "" when there is nothing to explain. */
  why: string;
}

export interface Shelf {
  id: string;
  title: string;
  blurb: string;
  items: ShelfItem[];
}

export interface ShelfDef {
  id: string;
  title: string;
  blurb: string;
  limit?: number;
  recipe: Recipe;
}

const DAY = 86400;
/** BitPortal's words for a hashtag the visitor asked for more of. */
const LIKED = "it has #{key}, which you asked for more of";

/** A shelf for one hashtag the visitor likes: every world that carries it, newest first. */
function tagShelf(tag: string): ShelfDef {
  return { id: `tag-${tag}`, title: `#${tag}`, blurb: "A hashtag you asked for more of.", recipe: { ...presets.keyShelfRecipe(tag), name: `#${tag}` } };
}

/** The shelves, in order. `liked` adds one for each of the first few hashtags the visitor likes. */
export function shelfDefs(daySeed: string, liked: readonly string[] = []): ShelfDef[] {
  // The lists' order 0.35, the visitor's tastes 0.4 and a little variety 0.1 (BitFeed's list shelf), and whether a
  // world runs on this device 0.15: with no tastes every world scores the same on them, and the order is the lists'
  // and the device's, as it was.
  const start = presets.listShelfRecipe({ seed: daySeed, reasons: { "bitfeed.preference": LIKED } });
  start.scorers = [...(start.scorers ?? []), { provider: "bitfeed.fieldScore", weight: 0.15, params: { field: "fits", table: { true: 1, false: 0 }, reason: "it runs on this device" } }];
  return [
    { id: "start", title: "Good places to start", blurb: "Your lists' order, nudged towards what suits this device and the hashtags you like.", recipe: { ...start, name: "Good places to start" } },
    {
      id: "gentle",
      title: "Easy on the stomach",
      blurb: "Worlds that suit this device and don't move you around.",
      recipe: {
        spec: "bitfeed/1",
        name: "Easy on the stomach",
        sources: [{ provider: "bitfeed.input", lane: "all" }],
        filters: [
          { provider: "bitfeed.fieldMatch", params: { field: "fits", equals: true } },
          { provider: "bitfeed.fieldMatch", params: { field: "intensity", in: ["high"], not: true } },
        ],
        scorers: [
          { provider: "bitfeed.fieldScore", weight: 0.7, params: { field: "intensity", table: { low: 1, medium: 0.5 }, default: 0.3, reason: "it is gentle on comfort" } },
          { provider: "bitfeed.recency", weight: 0.3, params: { field: "createdAt", halfLife: 30 * DAY, reason: "it is new" } },
        ],
      },
    },
    {
      id: "new",
      title: "Newest",
      blurb: "Most recently announced or updated.",
      limit: 4,
      recipe: { spec: "bitfeed/1", name: "Newest", sources: [{ provider: "bitfeed.input", lane: "all" }], scorers: [{ provider: "bitfeed.recency", weight: 1, params: { field: "createdAt", halfLife: 30 * DAY, reason: "it is new" } }] },
    },
    ...liked.slice(0, 3).map(tagShelf),
  ];
}

/** The no-BitBlocks lobby: one list, newest first, no ranking and no explanations. */
export function plainShelf(candidates: Candidate[]): Shelf {
  return {
    id: "plain",
    title: "All worlds, newest first",
    blurb: "Ranking is off. These are the worlds on your lists, in date order.",
    items: [...candidates].sort((a, b) => b.createdAt - a.createdAt || a.id.localeCompare(b.id)).map((c) => ({ id: c.id, why: "" })),
  };
}

/** Turn the strongest reasons behind a ranking into one sentence. Each reason is its recipe's own words; a scorer with nothing to say gives "". */
export function whySentence(rows: { label: string; contribution: number }[]): string {
  const top = rows
    .filter((r) => r.contribution > 0.02 && r.label)
    .sort((a, b) => b.contribution - a.contribution)
    .map((r) => r.label)
    .slice(0, 2);
  if (top.length === 0) return "";
  return `Here because ${top.join(" and ")}.`;
}
