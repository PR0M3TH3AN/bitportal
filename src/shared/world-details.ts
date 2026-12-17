/**
 * A world's details, as a store page and a details panel show them: one signed announcement (NSWP-01, kind 37300) in,
 * one plain record out. The Library's store page (src/library/main.ts) is the first reader. The in-world details
 * panel is meant to be the next.
 *
 * Pure: no DOM, no three, no network, no storage. What it can't know from the announcement (whether the world's own
 * site vouches for it, what people thought of it) is handed in. That keeps it fit to move into the kit as the one
 * shared model of "what a world says about itself" (the orchestrator, 2026-12-16: "pure, no DOM. Say in the PR that
 * it's meant for the kit").
 *
 * v1 reads today's tags. `logo`, `media` and `price` are here, empty or plain, for the tags the kit is adding: a reader
 * written against this shape keeps working when they land.
 */
import type { Preview, World } from "@nswp/core";

/** The three places a world can run, as the Library's switches name them. */
export type RunsOn = "desktop" | "mobile" | "vr";
export const RUNS_ON: readonly RunsOn[] = ["desktop", "mobile", "vr"];
export const RUNS_ON_WORDS: Readonly<Record<RunsOn, string>> = { desktop: "Desktop", mobile: "Mobile", vr: "VR" };
/** The short marks on a cover. */
export const RUNS_ON_MARKS: Readonly<Record<RunsOn, string>> = { desktop: "DESK", mobile: "PHONE", vr: "VR" };

/** One picture or clip of the world, beyond its 360. Empty until the kit's `media` tag lands. */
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
  /** Pictures and clips beyond the previews. Always empty in v1. */
  media: WorldMedia[];
  /** A logo to set over the cover's foot. Always null in v1. */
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
  /** It has shared rooms: people can meet there. */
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

/** Where a world runs, from its `mode`, `input` and `perf` tags. */
export function runsOnOf(world: Pick<World, "modes" | "inputs" | "perf">): RunsOn[] {
  const modes = world.modes;
  const flat = modes.length === 0 || modes.some((m) => m === "inline-3d" || m === "2d");
  const out: RunsOn[] = [];
  // `perf` is the weakest device a world targets (NSWP-01): one made for a standalone headset runs at a desk too.
  if (flat && world.perf !== "mobile-only") out.push("desktop");
  // On a phone: a world shown in the page, unless it says it needs more than a phone has.
  if (flat && world.perf !== "desktop" && world.perf !== "standalone") out.push("mobile");
  if (modes.includes("immersive-vr")) out.push("vr");
  return out;
}

const INPUT_WORDS: Readonly<Record<string, string>> = { "keyboard-mouse": "keyboard and mouse", controllers: "controllers", hands: "hands", gaze: "gaze", touch: "touch", gamepad: "gamepad", voice: "voice" };
const LOCOMOTION_WORDS: Readonly<Record<string, string>> = { teleport: "teleport movement", smooth: "smooth movement", stationary: "you stay put", vehicle: "you ride in something", flying: "flying" };

export function inputWords(world: Pick<World, "inputs">): string[] {
  return [...new Set(world.inputs.map((i) => INPUT_WORDS[i] ?? i.replace(/-/g, " ")))];
}

export function comfortWords(world: Pick<World, "comfort">): string[] {
  const c = world.comfort;
  const out: string[] = [];
  if (c.locomotion) out.push(LOCOMOTION_WORDS[c.locomotion] ?? c.locomotion.replace(/-/g, " "));
  if (c.intensity) out.push(`${c.intensity} intensity`);
  if (c.seated === "supported" || c.seated === "yes" || c.seated === "required") out.push(c.seated === "required" ? "played seated" : "seated works");
  return out;
}

export function hostOf(url: string): string {
  try {
    const u = new URL(url);
    return `${u.host}${u.pathname === "/" ? "" : u.pathname}`;
  } catch {
    return url;
  }
}

/** The previews in the order a store page shows them: the 360 first. */
function orderedPreviews(previews: readonly Preview[]): Preview[] {
  const rank = (p: Preview) => (p.type === "pano" ? 0 : p.type === "flat" ? 1 : 2);
  return [...previews].filter((p) => p.type !== "pano-soft").sort((a, b) => rank(a) - rank(b));
}

/** The details of one world. `id` is its coordinate; `by` the key that signed it. */
export function worldDetails(entry: { id: string; world: World; by: string }, opts: { verified?: boolean } = {}): WorldDetails {
  const w = entry.world;
  const seated = w.comfort.seated === "supported" || w.comfort.seated === "yes" || w.comfort.seated === "required";
  return {
    id: entry.id,
    title: w.title,
    url: w.url,
    host: hostOf(w.url),
    summary: w.summary ?? "",
    description: w.description ?? "",
    previews: orderedPreviews(w.previews),
    media: [],
    logo: null,
    runsOn: runsOnOf(w),
    input: inputWords(w),
    comfort: comfortWords(w),
    intensity: w.comfort.intensity ?? null,
    seated,
    rooms: w.capabilities.includes("rooms"),
    status: w.status ?? "",
    keywords: [...new Set(w.topics)],
    price: w.access && w.access.length ? { free: false, listings: [...w.access] } : { free: true },
    by: entry.by,
    verified: opts.verified === true,
    createdAt: w.createdAt,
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
