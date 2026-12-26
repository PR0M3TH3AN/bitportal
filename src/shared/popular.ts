/**
 * The Library's sorts (the owner, 2026-12-16: "can we sort and use bitfeed to surface popular ones?"). Popular is the
 * default; New, A to Z and Top rated beside it.
 *
 * What counts, each once per key, and only what is public:
 * - **Saves** (NSWP-08): the people whose public lists (kind 30004) name the world. A save kept on the device or with the
 *   visitor's account (NSWP-12) is sealed to its owner and can't be counted, so it isn't.
 * - **Ratings** (NSWP-13): each person's newest rating.
 * - **Reactions** (kind 7) and **zaps** (kind 9735) on the announcement: one per person, whatever they sent. A "-"
 *   reaction counts for nothing.
 * - **Arrivals:** nothing public records them (NSWP-03's entry assertion is handed to the world, never published), so
 *   none are counted.
 *
 * Every key is weighed by how near it is in the follow graph: someone the root follows 1, someone they follow 0.5,
 * anyone else 0.1. The root is the visitor when signed in, and otherwise the people who run this copy of BitPortal (its
 * curator and operators). So a burst of fresh keys counts a tenth each and can't buy the top. A trusted key's events are
 * checked against their signatures; a stranger's are not, since a stranger's key costs nothing to make anyway.
 *
 * Every signal fades with a half-life of 60 days, and a world's own age adds a little, so a good new world can rise.
 * The ranking itself is BitFeed's (`bitfeed.signal`, log-scaled so no one signal can run away, and `bitfeed.recency`),
 * with the operators' lists and the visitor's mutes enforced as on every shelf (src/shared/rank.ts). Each cover's
 * "why" line is said from the explanation's rows, in the order they counted.
 *
 * Pure: no DOM, no network. The page fetches the events (src/library/main.ts) and hands them here.
 */
import { createBitFeed, createRegistry, explanationRows, providers, type FeedRecipe as Recipe } from "bitfeed";
import { accessEnforce, registerAccessProviders, withAccess, withMutes, type AccessSnapshot } from "bitfeed/access";
import { zapSender } from "bitfeed/nostr";
import { INSTANCE } from "./instance.js";
import type { Viewer } from "./viewer.js";

/** A signed event, as relays give it. */
export interface SignalEvent {
  id: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: string[][];
  content: string;
  sig?: string;
}

export const REACTION_KIND = 7;
export const ZAP_KIND = 9735;
const ZAP_REQUEST_KIND = 9734;
export const LIST_KIND = 30004;

/** How near a key is to the root, and what it weighs. */
export const RING_WEIGHT = { follow: 1, near: 0.5, stranger: 0.1 } as const;
export const HALF_LIFE = 60 * 86400;

export interface Rings {
  /** Whom the root follows (and the root itself). */
  follows: ReadonlySet<string>;
  /** Whom they follow, who the root doesn't. */
  near: ReadonlySet<string>;
  /** Whose follows these are: the visitor, or this copy's own people. */
  root: "you" | "site";
}

export function weightOf(key: string, rings: Rings): number {
  if (rings.follows.has(key)) return RING_WEIGHT.follow;
  if (rings.near.has(key)) return RING_WEIGHT.near;
  return RING_WEIGHT.stranger;
}

export const fade = (at: number, now: number): number => Math.pow(0.5, Math.max(0, now - at) / HALF_LIFE);

/** A world, as the counting needs it. */
export interface SignalWorld {
  /** Its coordinate, `37300:<pubkey>:<d>`. */
  id: string;
  /** The announcement's event id, which reactions and zaps may name instead of the coordinate. */
  eventId: string;
  /** Who announced it: what they say of their own world counts for nothing. */
  by: string;
  createdAt: number;
}

export interface WorldSignals {
  /** Distinct people whose public lists name it. */
  savedBy: number;
  /** Distinct people who rated it, and their average (each weighed by nearness). */
  ratedBy: number;
  rating: number;
  reactedBy: number;
  zappedBy: number;
  /** Weighed and faded: what the ranking reads. */
  saves: number;
  rated: number;
  reactions: number;
  zaps: number;
  /** The rating, pulled towards the middle until enough near people have rated: Top rated reads this. */
  steadyRating: number;
  /** People the visitor follows who rated, listed, reacted to or zapped it (only when signed in). */
  friends: string[];
}

const empty = (): WorldSignals => ({ savedBy: 0, ratedBy: 0, rating: 0, reactedBy: 0, zappedBy: 0, saves: 0, rated: 0, reactions: 0, zaps: 0, steadyRating: 0, friends: [] });

/** What each event names: a coordinate (`a`) or an event id (`e`). */
function named(e: SignalEvent, tag: "a" | "e"): string[] {
  return e.tags.filter((t) => t[0] === tag && typeof t[1] === "string").map((t) => t[1]!);
}

export interface CountInput {
  worlds: readonly SignalWorld[];
  lists: readonly SignalEvent[];
  reactions: readonly SignalEvent[];
  zaps: readonly SignalEvent[];
  /** Ratings, already read and checked by NSWP's reader: who, which world, how many stars, when. */
  ratings: readonly { by: string; world: string; stars: number; at: number }[];
  rings: Rings;
  now: number;
  /** Lists not to count as saves, by coordinate (`30004:<pubkey>:<d>`): this copy's own starter list names every world it ships with. */
  ignoreLists?: ReadonlySet<string>;
  /** A signature check, used on trusted keys' events. */
  verify(e: SignalEvent): boolean;
}

/** Each world's signals. Every person counts once per signal, with their newest event. */
export function countSignals(input: CountInput): Map<string, WorldSignals> {
  const { rings, now } = input;
  const byCoord = new Map(input.worlds.map((w) => [w.id, w]));
  const byEvent = new Map(input.worlds.map((w) => [w.eventId, w]));
  const trusted = (key: string) => rings.follows.has(key) || rings.near.has(key);
  const checked = (e: SignalEvent) => !trusted(e.pubkey) || input.verify(e);
  /** Per world, per signal, per person: their newest time (and stars for ratings). */
  const seen = { lists: new Map<string, Map<string, number>>(), reactions: new Map<string, Map<string, number>>(), zaps: new Map<string, Map<string, number>>(), ratings: new Map<string, Map<string, { at: number; stars: number }>>() };
  const note = (m: Map<string, Map<string, number>>, world: SignalWorld, key: string, at: number) => {
    if (key === world.by) return;
    const per = m.get(world.id) ?? new Map<string, number>();
    if ((per.get(key) ?? -1) < at) per.set(key, at);
    m.set(world.id, per);
  };
  const worldsOf = (e: SignalEvent, withEvents: boolean): SignalWorld[] => {
    const out = new Set<SignalWorld>();
    for (const a of named(e, "a")) {
      const w = byCoord.get(a);
      if (w) out.add(w);
    }
    if (withEvents)
      for (const id of named(e, "e")) {
        const w = byEvent.get(id);
        if (w) out.add(w);
      }
    return [...out];
  };

  const ignored = (e: SignalEvent) => input.ignoreLists?.has(`${LIST_KIND}:${e.pubkey}:${e.tags.find((t) => t[0] === "d")?.[1] ?? ""}`) === true;
  for (const e of input.lists) if (e.kind === LIST_KIND && !ignored(e) && checked(e)) for (const w of worldsOf(e, false)) note(seen.lists, w, e.pubkey, e.created_at);
  for (const e of input.reactions) if (e.kind === REACTION_KIND && e.content.trim() !== "-" && checked(e)) for (const w of worldsOf(e, true)) note(seen.reactions, w, e.pubkey, e.created_at);
  for (const e of input.zaps) {
    if (e.kind !== ZAP_KIND) continue;
    // The zap's sender is the key that signed the request inside the receipt; a trusted one is checked.
    const sender = zapSender(e);
    if (!sender) continue;
    // Which world it is for, and when, are read from that request.
    let from: SignalEvent = e;
    if (trusted(sender)) {
      const request = zapRequest(e);
      if (!request || request.kind !== ZAP_REQUEST_KIND || request.pubkey !== sender || !input.verify(request)) continue;
      from = request;
    }
    for (const w of worldsOf(from, true)) note(seen.zaps, w, sender, from.created_at);
  }
  for (const r of input.ratings) {
    const w = byCoord.get(r.world);
    if (!w || r.by === w.by || !Number.isInteger(r.stars) || r.stars < 1 || r.stars > 5) continue;
    const per = seen.ratings.get(w.id) ?? new Map<string, { at: number; stars: number }>();
    if ((per.get(r.by)?.at ?? -1) < r.at) per.set(r.by, { at: r.at, stars: r.stars });
    seen.ratings.set(w.id, per);
  }

  const out = new Map<string, WorldSignals>();
  const weigh = (per: Map<string, number> | undefined) => {
    let sum = 0;
    for (const [key, at] of per ?? []) sum += weightOf(key, rings) * fade(at, now);
    return sum;
  };
  for (const w of input.worlds) {
    const s = empty();
    const lists = seen.lists.get(w.id);
    const reactions = seen.reactions.get(w.id);
    const zaps = seen.zaps.get(w.id);
    const ratings = seen.ratings.get(w.id);
    s.savedBy = lists?.size ?? 0;
    s.reactedBy = reactions?.size ?? 0;
    s.zappedBy = zaps?.size ?? 0;
    s.saves = weigh(lists);
    s.reactions = weigh(reactions);
    s.zaps = weigh(zaps);
    let weight = 0;
    let stars = 0;
    for (const [key, r] of ratings ?? []) {
      const k = weightOf(key, rings) * fade(r.at, now);
      weight += k;
      stars += k * r.stars;
    }
    s.ratedBy = ratings?.size ?? 0;
    s.rating = weight > 0 ? stars / weight : 0;
    s.rated = weight;
    // Two near ratings' worth of a middling 3 holds a world with one rating back from the top.
    s.steadyRating = weight > 0 ? (stars + 2 * 3) / (weight + 2) : 0;
    if (rings.root === "you") {
      const friends = new Set<string>();
      for (const per of [lists, reactions, zaps]) for (const key of per?.keys() ?? []) if (rings.follows.has(key)) friends.add(key);
      for (const key of ratings?.keys() ?? []) if (rings.follows.has(key)) friends.add(key);
      s.friends = [...friends].sort();
    }
    out.set(w.id, s);
  }
  return out;
}

/** The zap request a receipt carries in its `description` tag (NIP-57), or null. */
function zapRequest(receipt: SignalEvent): SignalEvent | null {
  const text = receipt.tags.find((t) => t[0] === "description")?.[1];
  if (!text) return null;
  try {
    const e = JSON.parse(text) as SignalEvent;
    return e && typeof e.pubkey === "string" && Array.isArray(e.tags) ? e : null;
  } catch {
    return null;
  }
}

// ------------------------------------------------------------------ the sorts

export type LibrarySort = "popular" | "new" | "az" | "rated";
export const LIBRARY_SORTS: readonly { id: LibrarySort; label: string }[] = [
  { id: "popular", label: "Popular" },
  { id: "new", label: "Newest" },
  { id: "az", label: "A–Z" },
  { id: "rated", label: "Top rated" },
];

const SIGNAL = (name: keyof WorldSignals) => `bitportal.${name}`;
const DAY = 86400;

/** Popular: saves, ratings, zaps and reactions, each log-scaled and capped, and a little for being new. */
export const POPULAR_RECIPE: Recipe = {
  spec: "bitfeed/1",
  name: "Popular",
  sources: [{ provider: "bitfeed.input", lane: "all" }],
  scorers: [
    { provider: "bitfeed.signal", weight: 0.3, params: { signal: SIGNAL("saves"), log: true, cap: 20, reason: "saves" } },
    { provider: "bitfeed.signal", weight: 0.25, params: { signal: SIGNAL("rated"), log: true, cap: 20, reason: "ratings" } },
    { provider: "bitfeed.signal", weight: 0.15, params: { signal: SIGNAL("zaps"), log: true, cap: 15, reason: "zaps" } },
    { provider: "bitfeed.signal", weight: 0.15, params: { signal: SIGNAL("reactions"), log: true, cap: 30, reason: "reactions" } },
    { provider: "bitfeed.recency", weight: 0.15, params: { field: "createdAt", halfLife: 30 * DAY, reason: "new" } },
  ],
};

/** Top rated: the steadied rating, with how many near people rated it to break ties. */
export const RATED_RECIPE: Recipe = {
  spec: "bitfeed/1",
  name: "Top rated",
  sources: [{ provider: "bitfeed.input", lane: "all" }],
  scorers: [
    { provider: "bitfeed.signal", weight: 0.85, params: { signal: SIGNAL("steadyRating"), cap: 5, reason: "ratings" } },
    { provider: "bitfeed.signal", weight: 0.15, params: { signal: SIGNAL("rated"), log: true, cap: 20, reason: "ratings" } },
  ],
};

const registry = registerAccessProviders(providers.registerStandardProviders(createRegistry()));
const engine = createBitFeed({ registry, enforce: accessEnforce({ allowOnly: INSTANCE.allowListOnly, mutes: true }) });

export interface LibraryCandidate {
  id: string;
  title: string;
  createdAt: number;
  /** Who announced it, for the operators' lists and the visitor's mutes. */
  pubkey: string;
  topics: string[];
}

export interface Ranked {
  id: string;
  /** "Saved by 12, rated 4.6 by 9", or "". */
  why: string;
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

/** One signal, said for a cover. */
function said(reason: string, s: WorldSignals): string {
  switch (reason) {
    case "saves":
      return s.savedBy ? `Saved by ${s.savedBy}` : "";
    case "ratings":
      return s.ratedBy ? `rated ${s.rating.toFixed(1)} by ${s.ratedBy}` : "";
    case "zaps":
      return s.zappedBy ? `zapped by ${s.zappedBy}` : "";
    case "reactions":
      return s.reactedBy ? `liked by ${s.reactedBy}` : "";
    case "new":
      return "";
  }
  return "";
}

/** How much a signal must add to a world's score to be said on its cover. */
export const WHY_FLOOR = 0.02;

/** A cover's line: the signals that counted most, strongest first, at most two. Never a made-up reason. */
export function whyLine(rows: readonly { label: string; contribution: number }[], s: WorldSignals | undefined): string {
  if (!s) return "";
  const parts: string[] = [];
  for (const r of [...rows].sort((a, b) => b.contribution - a.contribution)) {
    // Said only where it adds something: about one person near the visitor, or a few strangers. One stranger's save
    // counts a tenth, and "Saved by 1" on every cover would say nothing.
    if (r.contribution < WHY_FLOOR) continue;
    const words = said(r.label, s);
    if (words && !parts.includes(words)) parts.push(words);
    if (parts.length === 2) break;
  }
  if (!parts.length) return "";
  const line = parts.join(", ");
  return line[0]!.toUpperCase() + line.slice(1);
}

/** The line said for a world by the people the visitor follows: "Rated by 2 people you follow". */
export function friendsLine(s: WorldSignals | undefined): string {
  const n = s?.friends.length ?? 0;
  return n ? `${n} ${plural(n, "person", "people")} you follow` : "";
}

/**
 * Every world in one sort, best first, each with its line. The operators' lists and the visitor's mutes are applied in
 * every sort, ranked or not.
 */
export async function rankLibrary(candidates: readonly LibraryCandidate[], sort: LibrarySort, signals: ReadonlyMap<string, WorldSignals>, now: number, access: AccessSnapshot, viewer: Viewer | null = null): Promise<Ranked[]> {
  const input = candidates.map((c) => {
    const s = signals.get(c.id) ?? empty();
    const values: Record<string, number> = {};
    for (const k of ["saves", "rated", "zaps", "reactions", "steadyRating"] as const) values[SIGNAL(k)] = s[k];
    return { id: c.id, value: c.id, metadata: { ...c, author: c.pubkey, signals: values } as Record<string, unknown> };
  });
  const base = withAccess({ now, ...(viewer ? { viewer: viewer.viewer } : {}) }, access);
  const context = viewer?.mutes ? withMutes(base, viewer.mutes) : base;
  // New and A to Z are plain orders; they still go through the same engine, so the same lists apply.
  const recipe: Recipe = sort === "rated" ? RATED_RECIPE : sort === "popular" ? POPULAR_RECIPE : { spec: "bitfeed/1", name: sort, sources: [{ provider: "bitfeed.input", lane: "all" }] };
  const result = await engine.compose({ recipe, candidates: input, context, limit: Math.max(1, input.length) });
  const ranked = result.items.map((item) => ({ id: item.candidate.id, why: whyLine(explanationRows(item), signals.get(item.candidate.id)) }));
  if (sort === "popular" || sort === "rated") return ranked;
  const byId = new Map(candidates.map((c) => [c.id, c]));
  const order = sort === "new" ? (a: LibraryCandidate, b: LibraryCandidate) => b.createdAt - a.createdAt || a.title.localeCompare(b.title) : (a: LibraryCandidate, b: LibraryCandidate) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }) || a.id.localeCompare(b.id);
  return ranked
    .filter((r) => byId.has(r.id))
    .sort((a, b) => order(byId.get(a.id)!, byId.get(b.id)!))
    .map((r) => ({ id: r.id, why: "" }));
}
