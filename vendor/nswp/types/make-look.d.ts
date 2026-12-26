import type { NostrEvent } from "./event.js";
import { type LookFormat } from "./look-model.js";
import { type ThumbType } from "./item-picture.js";
/** A look's parts as a world passes them to a signer, in the order the signer writes them: NSWP-05's, the mark never one. */
export declare const LOOK_ASK_PARTS: readonly ["color", "accent", "light", ...("accessory" | "body" | "build" | "face" | "finish" | "head" | "pattern" | "shoulders")[], "eye", "chest"];
export type LookAskPart = (typeof LOOK_ASK_PARTS)[number];
/** The parts a world asks for, each on its list (a colour as `#rrggbb`, the eye and chest one of theirs or one emoji). */
export type LookAskParts = Partial<Record<LookAskPart, string>>;
/** A look's model as a world names it in a `look` ask: where it was saved, by its hash, and its picture. */
export interface LookAskModel {
    url: string;
    format: LookFormat;
    sha256: string;
    /** Metres, to two decimals, within `LOOK_HEIGHT`. Left out, the standard height. */
    height?: number;
    thumb?: {
        url: string;
        sha256: string;
    };
}
/** What a signer may say when it refuses a look, where the world can be told something true (NSWP-10). */
export declare const LOOK_REFUSALS: readonly ["guest", "parts", "model", "slow", "files", "host"];
export type LookRefusal = (typeof LOOK_REFUSALS)[number];
/** One part's value as a signer takes it, or "" for one off its list. Colours are written in lower case. */
export declare function lookAskValue(part: LookAskPart, value: unknown): string;
/**
 * The parts a look note holds that a signer would take again, by name: what a page passes to keep someone's
 * colours and shape when only their model changes. Anything off a list is left out, never guessed.
 */
export declare function lookAskPartsOf(note: Pick<NostrEvent, "kind" | "tags"> | null | undefined): LookAskParts;
/**
 * The look note a signer builds from a `look` ask (NSWP-05, "Changing a look"): `d` `default`, the parts in
 * `LOOK_ASK_PARTS` order, then `model`, `height` and `thumb`, then `alt`; the content empty; no site mark.
 */
export declare function buildLookNote(parts: LookAskParts, model: LookAskModel | undefined, createdAt: number): {
    kind: number;
    created_at: number;
    tags: string[][];
    content: "";
};
/**
 * Whether a signed note is exactly the look that was asked for: the asker's key, kind 37301, empty content, and the
 * very tags `buildLookNote` writes from those parts and that model. Its signature is checked by whoever took it.
 */
export declare function isLookAsked(signed: Pick<NostrEvent, "kind" | "pubkey" | "tags" | "content">, asked: {
    pubkey: string;
    parts: LookAskParts;
    model?: LookAskModel;
}): boolean;
/** Why a model can't be made into a look. */
export type MakeLookRefusal = "model" | "format" | "height" | "thumb";
/** A look's files, made: each with its hash and type, to be saved where the visitor keeps their files. */
export interface MadeLook {
    model: {
        bytes: Uint8Array;
        sha256: string;
        format: LookFormat;
        type: "model/gltf-binary";
    };
    /** Metres, to two decimals, within `LOOK_HEIGHT`; left out for the standard height. */
    height?: number;
    thumb?: {
        bytes: Uint8Array;
        sha256: string;
        type: ThumbType;
    };
}
export interface MakeLookOptions {
    /** `vrm` or `glb`. Left out, it is read from the file: a VRM 1.0 says so (`VRMC_vrm`); anything else is a GLB. */
    format?: LookFormat;
    /** How tall to draw it, in metres: rounded to two decimals, within `LOOK_HEIGHT`. */
    height?: number;
    /** A picture of it, for panels and cards: PNG, JPEG or WebP, at most `ITEM_THUMB_MOST` bytes. */
    thumb?: {
        bytes: Uint8Array;
    };
}
/**
 * A model of one's own, checked as every world will check it before drawing it (`readGlb` against `LOOK_BUDGET`),
 * and hashed with its picture: ready to save and to name in a look. Or why not, in words for whoever made it.
 */
export declare function makeLook(bytes: Uint8Array, o?: MakeLookOptions): ({
    ok: true;
} & MadeLook) | {
    ok: false;
    why: MakeLookRefusal;
    words: string;
};
/** Whether a look's model as named is one a signer could take: an https address, a real hash, a format, a height in range. */
export declare function isLookAskModel(m: LookAskModel): boolean;
