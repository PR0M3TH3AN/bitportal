import type { ItemFile } from "./item.js";
/** The most an item's own small picture (`thumb`) may weigh, in bytes: a world fetches no more of one. */
export declare const ITEM_THUMB_MOST = 200000;
/** The pictures an item's `thumb` may be. */
export declare const THUMB_TYPES: readonly ["image/png", "image/jpeg", "image/webp"];
export type ThumbType = (typeof THUMB_TYPES)[number];
/** The most an item's picture may measure along either side, in pixels: a small file can unpack to a huge picture. */
export declare const ITEM_PICTURE_SIDE = 1024;
/** What a picture's own header says of it. */
export interface ItemPictureSize {
    type: ThumbType;
    width: number;
    height: number;
}
/** What a picture's first bytes say it is, of the three a thumb may be; null for anything else. */
export declare function pictureType(b: Uint8Array): ThumbType | null;
/** A PNG's, JPEG's or WebP's type and size, from its header alone: nothing is unpacked. Null where it can't be read. */
export declare function itemPictureSize(bytes: Uint8Array): ItemPictureSize | null;
/** Why a file isn't shown as an item's picture: too many bytes, not the file its note named, not a picture, too many pixels. */
export type ItemPictureFault = "bytes" | "hash" | "type" | "side";
/**
 * Whether the bytes that came for an item's picture may be shown, before anything unpacks them. `ok` with its type and
 * size, or why not. Give the fetch `ITEM_THUMB_MOST` too, so that no more than that is ever read.
 */
export declare function checkItemPicture(bytes: Uint8Array, hash: string): ({
    ok: true;
} & ItemPictureSize) | {
    ok: false;
    why: ItemPictureFault;
};
/**
 * Where to ask for an item's picture, in order: the file hosts by its hash, then the address its note gives, where that
 * may be asked at all (`hintProblem`). The hosts first, unlike a model's: a shop shows many makers' things in one list,
 * and asking ours first tells the fewest hosts who is looking. A host under two names is asked under one of them.
 */
export declare function itemPictureAddresses(thumb: ItemFile, hosts?: readonly string[]): string[];
