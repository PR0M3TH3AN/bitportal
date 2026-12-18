/** Spatial World Announcements (spec §5). */
import { type Audience, type Category, type Discovery, type ItemsRule } from "./constants.js";
import type { PreviewType } from "./constants.js";
import { type EventTemplate } from "./event.js";
import { type Result } from "./result.js";
import { type WorldLogo, type WorldMedia } from "./world-media.js";
export interface WorldComfort {
    locomotion?: string;
    intensity?: string;
    seated?: string;
}
/** The view through a portal: a still image of the world, fetched by hash (spec §5.8). */
export interface Preview {
    url: string;
    type: PreviewType;
    /** SHA-256 of the file, lowercase hex. Clients check the bytes against it. */
    sha256: string;
    width?: number;
    height?: number;
}
export interface WorldInput {
    d: string;
    title: string;
    url: string;
    summary?: string;
    description?: string;
    image?: {
        url: string;
        dimensions?: string;
    };
    previews?: Preview[];
    /** Its 2D logo, over its doors and in its details (world-media.ts): png or webp, at most 1024 × 512 and 256 KB. */
    logo?: WorldLogo;
    /** Its 3D logo: a glb, read and counted as an item's model is, at most 1 MB. */
    logoModel?: WorldLogo;
    /** Its pictures and clips, in the order they are shown, at most 12 (world-media.ts). */
    media?: WorldMedia[];
    modes?: string[];
    capabilities?: string[];
    comfort?: WorldComfort;
    inputs?: string[];
    perf?: string;
    topics?: string[];
    /** ISO-639-1 codes. */
    languages?: string[];
    /** `true` for a warning with no reason. */
    contentWarning?: string | true;
    /** Who it is for: `kids`, `general` or `adult`. An adult world is given a content warning if it has none. */
    audience?: Audience;
    /** What kind of place it is: one of `CATEGORIES`. */
    category?: Category;
    /** What it does with the things visitors carry: one of `ITEM_RULES`. Left out, they work there (`allowed`); `none` turns them off. */
    items?: ItemsRule;
    /** Only these items work here: each an item's coordinate or a maker's key (item-lists.ts). At most `ITEMS_LISTED_MOST`. */
    items_only?: string[];
    /** Every item works here but these: each an item's coordinate or a maker's key. At most `ITEMS_LISTED_MOST`. */
    items_refused?: string[];
    /**
     * The paid things it sells as a shop (stock.ts): each a thing's coordinate or a maker's key. At most
     * `ITEMS_LISTED_MOST`. Its own list, apart from `items_only`.
     */
    stock?: string[];
    status?: string;
    /** Only when the manifest is not at the well-known path (it then can't verify). */
    manifest?: string;
    coCreators?: string[];
    /**
     * What this world is entered by, where it is paid: the coordinates of its listings (`30078:<pubkey>:<d>`), each
     * signed by the key that signs this announcement. Left out, the world is free.
     */
    access?: string | string[];
    /** It is by invitation: only people its owner invited may go in (its manifest says whose lists count). Written as `["by-invitation"]`. */
    byInvitation?: boolean;
    /**
     * Where it may be found (discovery.ts): `doors`, only through doors, lists by its own key, a visitor's own Saved
     * Doors and history, and its exact address. Left out or `open`, everywhere. Written as `["discovery", "doors"]`.
     */
    discovery?: Discovery;
    createdAt?: number;
}
export interface World {
    /** `37300:<pubkey>:<d>` when the event has a pubkey. */
    coordinate?: string;
    pubkey?: string;
    d: string;
    title: string;
    url: string;
    summary?: string;
    description: string;
    image?: {
        url: string;
        dimensions?: string;
    };
    /** At most one per type; anything invalid or over the ceilings is left out. */
    previews: Preview[];
    /** Its 2D logo, where it gives one that holds up (world-media.ts). */
    logo?: WorldLogo;
    /** Its 3D logo, where it gives one. Its file is still to be read and counted (`checkWorldFileBytes`). */
    logoModel?: WorldLogo;
    /** Its pictures and clips, in its order, at most 12: left out where it gives none that hold up. */
    media?: WorldMedia[];
    modes: string[];
    capabilities: string[];
    comfort: WorldComfort;
    inputs: string[];
    perf?: string;
    topics: string[];
    languages: string[];
    contentWarning?: string;
    /** Who its maker says it is for. Left out when they didn't say, or said something else. */
    audience?: Audience;
    /** What kind of place its maker says it is. Left out when they didn't say, or said something else. */
    category?: Category;
    /** What its maker says it does with the things visitors carry. Left out when they didn't say: then it is `allowed`. A word nobody knows is `none`. */
    items?: ItemsRule;
    /**
     * Only these items work there (`["items-only", …]`), each an item's coordinate or a maker's key: left out where it
     * named none. Present and empty where every entry was malformed, and then no item works there.
     */
    items_only?: string[];
    /** Every item works there but these (`["items-refused", …]`). Left out where it named none. */
    items_refused?: string[];
    /** The paid things it sells as a shop (`["stock", …]`, stock.ts). Left out where it named none. */
    stock?: string[];
    status: string;
    manifest?: string;
    coCreators: string[];
    /**
     * The listings this world is entered by, where it is paid (protocol/01-worlds.md, "A paid world"): each one a
     * listing's coordinate whose seller is the key that signed this announcement. Left out, the world is free.
     */
    access?: string[];
    /** Its announcement says it is by invitation (`["by-invitation"]`). Left out where it doesn't. */
    byInvitation?: true;
    /**
     * Its maker says it is found only through doors (`["discovery", "doors"]`, discovery.ts). Left out where it is found
     * everywhere (`open`, or nothing said). A word nobody knows is `doors`: a world is never shown in more places than
     * its maker asked.
     */
    discovery?: "doors";
    createdAt: number;
}
/**
 * How a reader that wants to be careful takes a world's word about itself.
 * `adult` when it says so, and also when it carries a content warning and
 * doesn't say who it is for: a warning with no audience is not a promise that
 * it is fit for everyone. `unrated` when it says nothing at all.
 *
 * This is the maker's own word. It keeps honest makers' worlds where they
 * belong; it does nothing about a maker who lies. That is what lists are for
 * (protocol/08-lists.md).
 */
export declare function audienceOf(w: Pick<World, "audience" | "contentWarning">): Audience | "unrated";
/** Build an unsigned world announcement, tag-first (spec §5.2). */
export declare function buildWorldEvent(w: WorldInput): EventTemplate;
export interface ParseWorldOptions {
    /** Require `id`, `pubkey` and `sig` fields (signature itself is checked by `verifyEvent`). */
    requireSigned?: boolean;
}
/** Validate a world announcement and return its structured form. */
export declare function parseWorldEvent(input: unknown, opts?: ParseWorldOptions): Result<World>;
export type PreviewCheck = {
    ok: true;
} | {
    ok: false;
    code: "preview_too_large" | "preview_hash_mismatch";
    message: string;
};
/**
 * Check a fetched preview file before showing it: it must be within the size
 * ceiling and must hash to what the signed announcement promised (spec §5.8).
 */
export declare function checkPreviewBytes(preview: Preview, bytes: Uint8Array): PreviewCheck;
/**
 * The picture a door to this world shows, which a world must have (protocol/04-previews.md): which kind it still
 * owes, or null when it has it. A place that can be stood in owes a `pano`, the 360° still a doorway is drawn
 * from. A place that is only an ordinary web page (every mode `2d`) has nowhere to stand, and may give a `flat`.
 *
 * This is for whoever makes or signs a world, and it is their tools that hold them to it. A reader never refuses
 * a world for having no picture: it draws a placeholder, as it always has, for the worlds made before this and
 * the sites that never announced themselves.
 */
export declare function doorPictureOwed(world: {
    modes?: readonly string[];
    previews?: readonly {
        type: string;
    }[];
}): PreviewType | null;
/**
 * Whether a world with a 360° picture should also give its small, soft copy (`pano-soft`, protocol/04-previews.md):
 * true where it has a `pano` and no `pano-soft`. Not owed as the picture is: a world without one is signed, and its
 * doors show water over their colour, and its full picture near, where a client would show the soft one. Its maker's
 * tools say so, so the next capture makes one.
 */
export declare function softPictureMissing(world: {
    previews?: readonly {
        type: string;
    }[];
}): boolean;
/**
 * True when a preview is served from the world's own site. Such a preview must
 * not be fetched while the world is merely listed (spec §5.7, §5.8).
 */
export declare function previewOnWorldOrigin(world: {
    url: string;
}, preview: Preview): boolean;
