/**
 * A world's details: everything its store page shows, on BitPortal's site and in the panel a door opens in a world
 * alike, from one signed announcement (kind 37300) and the listings it is entered by (docs/plans/
 * door-title-and-world-details.md, step 3; docs/backlog/world-library-and-store-page.md). One model, so the two never
 * say different things. Pure: it fetches nothing. Whoever shows it has already read the announcement
 * (`parseWorldEvent`), checked whether it is Verified (`verifyOrigin`), and read its listings (`readListing`).
 */
import type { Audience, Category } from "./constants.js";
import type { Listing } from "./listing.js";
import { type Preview, type World, type WorldComfort } from "./world.js";
import { type WorldLogo, type WorldMedia } from "./world-media.js";
/** One thing a world's gallery shows, in order: its 360° picture (or its flat one) first, then its pictures and clips. */
export type DetailsShown = {
    kind: "pano" | "flat";
    preview: Preview;
    alt: string;
} | {
    kind: "picture" | "clip";
    media: WorldMedia;
    alt: string;
};
/** One way into a paid world: a listing it names, as its seller signed it. */
export interface DetailsPrice {
    /** The listing's coordinate, which Buy hands to the visitor's sign-in address. */
    coordinate: string;
    /** Its name, in the seller's words. */
    name: string;
    sats: number;
    /** How long it lasts, in seconds; null for good. */
    term: number | null;
}
/** What a world costs: free, or the listings it is entered by (cheapest first). `known: false` while none could be read. */
export type DetailsCost = {
    free: true;
} | {
    free: false;
    known: boolean;
    prices: DetailsPrice[];
};
/** Where a world can be played, for a library's filters: from its modes and the weakest device it targets. */
export interface DetailsPlays {
    desktop: boolean;
    mobile: boolean;
    vr: boolean;
}
/** The three places a world can run, as a library's switches name them, in that order. */
export type RunsOn = keyof DetailsPlays;
export declare const RUNS_ON: readonly RunsOn[];
export declare const RUNS_ON_WORDS: Readonly<Record<RunsOn, string>>;
export interface WorldDetails {
    /** `37300:<pubkey>:<d>`, where the announcement had a key. */
    coordinate?: string;
    pubkey?: string;
    /** Where Play (or Enter) goes: the announcement's own `r`. */
    url: string;
    /** That address as a page prints it: no `https://`, its path where it has one (`hostOf`). */
    host: string;
    title: string;
    summary?: string;
    /** Its description, Markdown as its maker wrote it. Shown as text a reader formats, never as markup it runs. */
    description: string;
    /** Whose words these are: its own only where Verified (docs/backlog/the-door-card.md). */
    verified: boolean;
    /** The line that says whose words they are, to be shown with them. */
    whose: string;
    logo?: WorldLogo;
    logoModel?: WorldLogo;
    /** Its gallery, in order: the door's picture first, then its pictures and clips. */
    gallery: DetailsShown[];
    /** A content-warned world's gallery is shown only once the visitor presses for it, as its door's picture is. */
    heldBehindPress: boolean;
    contentWarning?: string;
    /** Who it is for, as a careful reader takes it (`audienceOf`). */
    audience: Audience | "unrated";
    category?: Category;
    modes: string[];
    plays: DetailsPlays;
    /** The same, as a list in `RUNS_ON`'s order, for a cover's marks. */
    runsOn: RunsOn[];
    inputs: string[];
    /** Its inputs in words: "keyboard and mouse", "controllers" (`inputWords`). */
    inputWords: string[];
    comfort: WorldComfort;
    /** Its comfort in words: "teleport movement", "low intensity", "seated works" (`comfortWords`). */
    comfortWords: string[];
    /** `low`, `medium` or `high`, where it says. */
    intensity?: string;
    /** It says it can be played seated. */
    seated: boolean;
    /** The weakest device it targets: `mobile`, `standalone` or `desktop`. */
    perf?: string;
    topics: string[];
    /** It has rooms where visitors meet (its `rooms`, `multiplayer` or `voice`). */
    together: boolean;
    /** `live`, `beta`, `maintenance` or `retired`. */
    status: string;
    cost: DetailsCost;
    /** When its announcement was signed, in seconds: for "new" sorting. */
    createdAt: number;
}
/** An address as a page prints it: its host, and its path where it has one. */
export declare function hostOf(url: string): string;
/**
 * Where a world can be played. `perf` is the weakest device it targets (NSWP-01): `mobile`, then `standalone`, then
 * `desktop`. A world shown in the page (a 2D or in-page mode, or none said) plays at a desk whatever it targets, and on
 * a phone unless it targets more than a phone has. VR from its immersive modes.
 */
export declare function playsOf(w: Pick<World, "modes" | "perf">): DetailsPlays;
/** A world's inputs in words, each once. One a reader doesn't know is said as it is written, its dashes as spaces. */
export declare function inputWords(w: Pick<World, "inputs">): string[];
/** A world's comfort in words: how it moves, its intensity, and whether it can be played seated. */
export declare function comfortWords(w: Pick<World, "comfort">): string[];
/**
 * What a world costs, from the listings it names (NSWP-01, "A paid world"): only those really read (`readListing`) and
 * for this world (or saying for nothing), cheapest first. One that names listings none of which could be read is
 * paid with its price not known: never shown as free.
 */
export declare function costOf(w: Pick<World, "access" | "coordinate">, listings?: ReadonlyMap<string, Listing> | readonly Listing[]): DetailsCost;
/**
 * A world's details from its announcement, as read (`parseWorldEvent`), whether it is Verified, and its listings as
 * read. Its own words are said to be its own only where Verified; otherwise they are said to be its announcement's,
 * for the host it names, unverified.
 */
export declare function worldDetails(world: World, o?: {
    verified?: boolean;
    listings?: ReadonlyMap<string, Listing> | readonly Listing[];
}): WorldDetails;
