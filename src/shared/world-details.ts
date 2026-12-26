/**
 * A world's details, as the Library's store page shows them (src/library/main.ts): the kit's `worldDetails` (NSWP PR
 * 1900, where this file's first version moved), read into the shape the Library's covers, filters and page use.
 *
 * Pure: no DOM, no three, no network, no storage. Whether the world's own site vouches for it is handed in.
 */
import { comfortWords, hostOf, inputWords, RUNS_ON, RUNS_ON_WORDS, worldDetails as coreDetails, type Preview, type RunsOn, type World } from "@nswp/core";

// The world's details themselves are the kit's (`worldDetails`, NSWP PR 1900): one model for this Library and the
// panel a door opens in a world, so the two never say different things. What is here is the Library's own reading of
// them: its covers' marks, its feature chips and its keywords.
export { comfortWords, hostOf, inputWords, RUNS_ON, RUNS_ON_WORDS, type RunsOn };

/** The short marks on a cover. */
export const RUNS_ON_MARKS: Readonly<Record<RunsOn, string>> = { desktop: "DESK", mobile: "PHONE", vr: "VR" };

/** One picture or clip of the world, beyond its 360. */
export interface WorldMedia {
  type: "image" | "video";
  url: string;
  sha256?: string;
}

export interface WorldDetails {
  /** `37300:<pubkey>:<d>`. */
  id: string;
  title: string;
  url: string;
  /** The address without `https://`, as the page prints it. */
  host: string;
  summary: string;
  description: string;
  /** The 360 first, then a flat picture, as the world announced them. */
  previews: Preview[];
  /** Pictures and clips beyond the previews, in the kit's gallery order. */
  media: WorldMedia[];
  /** A logo to set over the cover's foot, or null. */
  logo: string | null;
  runsOn: RunsOn[];
  /** Its input, in words: "controllers", "keyboard and mouse". */
  input: string[];
  /** Its comfort, in words: "teleport movement", "low intensity", "seated works". */
  comfort: string[];
  /** "low", "medium", "high", or null where it doesn't say. */
  intensity: string | null;
  /** It says it can be played seated. */
  seated: boolean;
  /** People can meet there: its rooms, multiplayer or voice (the kit's `together`). */
  rooms: boolean;
  /** `alpha`, `beta`, `live` … as the world says it, or "". */
  status: string;
  keywords: string[];
  /** Free, or paid: the listings it is entered by (NSWP-01, "A paid world"). The price itself is the listing's. */
  price: { free: true } | { free: false; listings: string[] };
  /** Who signed the announcement. */
  by: string;
  /** Its own site vouches for this announcement (the manifest matches). Handed in: checking it is a fetch. */
  verified: boolean;
  createdAt: number;
}

/** The details of one world, from the kit's: `id` is its coordinate; `by` the key that signed it. */
export function worldDetails(entry: { id: string; world: World; by: string }, opts: { verified?: boolean } = {}): WorldDetails {
  const w = entry.world;
  const d = coreDetails(w, { verified: opts.verified === true });
  const previews = d.gallery.flatMap((g) => (g.kind === "pano" || g.kind === "flat" ? [g.preview] : []));
  const media = d.gallery.flatMap((g): WorldMedia[] => (g.kind === "picture" || g.kind === "clip" ? [{ type: g.kind === "clip" ? "video" : "image", url: g.media.url, ...(g.media.sha256 ? { sha256: g.media.sha256 } : {}) }] : []));
  return {
    id: entry.id,
    title: d.title,
    url: d.url,
    host: d.host,
    summary: d.summary ?? "",
    description: d.description,
    previews,
    media,
    logo: d.logo?.url ?? null,
    runsOn: d.runsOn,
    input: d.inputWords,
    comfort: d.comfortWords,
    intensity: d.intensity ?? null,
    seated: d.seated,
    rooms: d.together,
    status: d.status,
    keywords: [...new Set(d.topics)],
    price: w.access && w.access.length ? { free: false, listings: [...w.access] } : { free: true },
    by: entry.by,
    verified: d.verified,
    createdAt: d.createdAt,
  };
}

/** How the description is headed: in the world's own voice only when its site vouches for the announcement. */
export function descriptionHeading(d: Pick<WorldDetails, "title" | "verified">): string {
  return d.verified ? `As ${d.title} describes itself` : "What the announcement says";
}

/** The Library's feature chips, and whether a world has each. */
export type Feature = "gentle" | "seated" | "rooms" | "free" | "paid";
export const FEATURES: readonly { id: Feature; label: string }[] = [
  { id: "gentle", label: "Gentle" },
  { id: "seated", label: "Seated" },
  { id: "rooms", label: "Rooms" },
  { id: "free", label: "Free" },
  { id: "paid", label: "Paid" },
];
export function hasFeature(d: Pick<WorldDetails, "intensity" | "seated" | "rooms" | "price">, f: Feature): boolean {
  switch (f) {
    case "gentle":
      return d.intensity === "low";
    case "seated":
      return d.seated;
    case "rooms":
      return d.rooms;
    case "free":
      return d.price.free;
    case "paid":
      return !d.price.free;
  }
}

/** The keywords most worlds carry, most used first, ties by name. */
export function topKeywords(details: readonly Pick<WorldDetails, "keywords">[]): string[] {
  const n = new Map<string, number>();
  for (const d of details) for (const k of d.keywords) n.set(k, (n.get(k) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([k]) => k);
}
