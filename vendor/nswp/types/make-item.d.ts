import { type GlbCount, type GlbRead, type ModelBudget } from "./glb.js";
import { type Item, type ItemFile, type ItemInput } from "./item.js";
/** What an item made from a model is for: held in a hand, placed in a room, or worn on the head. */
export declare const MADE_KINDS: readonly ["held", "placed", "worn"];
export type MadeKind = (typeof MADE_KINDS)[number];
/** The most an item's own small picture (`thumb`) may weigh, in bytes: a world fetches no more of one. */
export declare const ITEM_THUMB_MOST = 200000;
/** The pictures an item's `thumb` may be. */
export declare const THUMB_TYPES: readonly ["image/png", "image/jpeg", "image/webp"];
export type ThumbType = (typeof THUMB_TYPES)[number];
/** A file of a made item: its bytes, their hash, and what it is. */
export interface MadeFile {
    bytes: Uint8Array;
    sha256: string;
    type: string;
}
/** A made item's files: its model, and a picture and a script where it has them. */
export interface MadeFiles {
    model: MadeFile;
    thumb?: MadeFile;
    script?: MadeFile;
}
/** An item's description by its parts, its files apart: what a signer that saves them and writes the tags takes. */
export type MadeDescription = Omit<ItemInput, "model" | "thumb" | "script">;
export interface MakeItemOptions {
    title: string;
    /** Its name among its maker's items. Left out, made from its title; from its model's hash where the title has no letters for one. */
    d?: string;
    summary?: string;
    /** Left out, held. */
    kind?: MadeKind;
    /** Its own small picture, shown until its model is drawn. */
    thumb?: {
        bytes: Uint8Array;
        type: string;
    };
    /** Which animation in the model goes with which moment. */
    clips?: ItemInput["clips"];
    /**
     * What it does of its own (protocol/17-items.md, "An item's own logic"): a script, its text, run only on the device
     * of whoever carries it, shut away from all but its own item, and only once they have said yes to it. At most
     * `SCRIPT_LIMITS.bytes`, as every world fetches one. Only a held thing's: a kit runs a script only while its item
     * is in a hand, so on a placed or worn thing it would never run, and is refused rather than published to sit idle.
     */
    script?: Uint8Array | string;
}
/** Why a model doesn't make an item: `readGlb`'s word, or one of these. */
export type MakeItemRefusal = Extract<GlbRead, {
    ok: false;
}>["why"] | "no-shape" | "too-large" | "over-hat" | "thumb" | "script" | "item";
export type MadeItem = {
    ok: true;
    item: MadeDescription;
    files: MadeFiles;
    /** What its model measured, and what it counts. */
    size: [number, number, number];
    count: GlbCount;
    /** What its maker is told of it, none of it a refusal: how it is held where that is a guess. */
    notes: string[];
} | {
    ok: false;
    why: MakeItemRefusal;
    words: string;
};
/** Why a file can't be an item's model, as `readGlb` says it, in words for its maker. */
export declare function modelWhy(why: Extract<GlbRead, {
    ok: false;
}>["why"], budget?: ModelBudget): string;
/** Why a hat's file is over the hat's limits, in a few plain words: "1,200 triangles of 800 at most". */
export declare function overHatLimits(bytes: number, count: GlbCount): string;
/**
 * What of how a thing that can be held is held is a guess (protocol/17-items.md, "Where it is held from"), for its
 * maker, or null where it says all of it. A warning, never a refusal: most things are held well enough by the guess.
 */
export declare function heldGuessed(item: Item): string | null;
/** A name from a title: lower-case letters, digits and hyphens, at most 64. Empty where the title has none. */
export declare function nameFromTitle(title: string): string;
/** What a picture's first bytes say it is, of the three a thumb may be; null for anything else. */
export declare function pictureType(b: Uint8Array): ThumbType | null;
/**
 * The description with its files at the addresses they are kept at: a maker's own host (`nswp make-item --host`), or
 * where a signer saved them. The hashes are the made files' own; an address is only a hint.
 */
export declare function itemWithFiles(made: MadeDescription, files: {
    model: ItemFile;
    thumb?: ItemFile;
    script?: ItemFile;
}): ItemInput;
/** Where each made file would be under a host that keeps files by their hashes: `<host><sha256>.<ext>`. */
export declare function filesAt(host: string, files: MadeFiles): {
    model: ItemFile;
    thumb?: ItemFile;
    script?: ItemFile;
};
/**
 * An item from a model's bytes (a binary glTF), checked as every world will check it, or why it can't be one, in
 * words for its maker. Held: holdable, placed or in either hand, one box round it. Placed: in a room only, one box.
 * Worn: on the head, within a hat's far smaller limits (`HAT_BUDGET`), and nothing to bump into. A material named
 * `tint:<slot>` is a colour left to whoever has it, starting as the colour the material has.
 */
export declare function makeItem(glb: Uint8Array, o: MakeItemOptions): MadeItem;
