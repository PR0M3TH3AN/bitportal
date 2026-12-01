/**
 * The Bag's pictures, kept on the device (docs/backlog/item-pictures-fast.md, B): a still drawn once is shown on the
 * next visit before anything is fetched or drawn.
 *
 * It wraps whatever draws the pictures (`ItemPreviews`: the kit's own in a world, or a client's, such as one drawn in
 * a frame), and loads no renderer itself, so a client's page that loads none can use it (`nswp-sdk/bag`).
 *
 * - **Kept by the model's hash and the tints** (item-keep.ts, `stills`). The hash is the one the item's current note
 *   names, so a kept still is shown only for that model: when a newer note names another, the old still is not
 *   shown again, and the tile shows the item's `thumb` or its first letters until the new one is drawn.
 * - **Read before anything is asked to draw,** where any still is kept on this device (`ItemKeep.mayHaveStills`, said
 *   at once): a kept one is shown, and whatever draws is never asked for it. In a world no model is fetched and
 *   nothing is set up to draw; in a client that draws in a frame, no frame is made. On a device that has kept none
 *   (a first visit), nothing waits for the keep.
 * - **Where none is kept,** whatever draws is asked, and what it draws is kept for next time. Meanwhile the item's
 *   own small picture (`thumb`, NSWP-17) is shown where its maker gave one: fetched and checked by its hash, never
 *   kept, and replaced by the drawn still as soon as there is one.
 * - **Nothing is read or kept while items are off** (the keep's own rule), and turning them off clears it.
 */
import type { Item } from "@nswp/core";
import type { ItemKeep } from "./item-keep.js";
import type { ItemPreviews } from "./item-preview.js";
export interface KeptStillsOptions {
    /** What the device keeps. Left out, the page's own; null keeps nothing. */
    keep?: ItemKeep | null;
    /** An item's own small picture, fetched and checked by its hash (`ItemStore.thumb`). Left out, none is shown. */
    thumb?: (item: Item) => Promise<Uint8Array | null>;
    /** Whether an item's model was refused for where it is kept (`ItemStore.elsewhere`): then its thumb isn't shown. */
    refused?: (item: Item) => boolean;
    /** At most how long a thumb stands in for a model that hasn't been drawn, in ms. Left out, `KEPT_THUMB_MS`. */
    thumbMs?: number;
    /** Pixels along each side of a picture. Left out, 256. */
    size?: number;
    /** A kept or fetched picture made into one to show. For tests; left out, the browser decodes it. */
    decode?: (picture: Blob) => Promise<HTMLCanvasElement | null>;
    /** A drawn still made into what is kept. For tests; left out, the browser encodes it. */
    encode?: (still: HTMLCanvasElement) => Promise<Blob | null>;
    /** How long the keep may take to answer before whatever draws is asked anyway, in ms. Left out, `KEPT_STILL_GRACE_MS`. */
    graceMs?: number;
    /** Run something once the page is idle. For tests; left out, the browser's idle time. */
    idle?: (fn: () => void) => void;
}
/**
 * At most how long a picture waits for the keep's answer, where stills are kept here, before it is drawn anyway. On a
 * world's busy page a read can take over a second (bag-timing), and a kept still is still far sooner than drawing.
 */
export declare const KEPT_STILL_GRACE_MS = 1500;
/**
 * At most how long an item's `thumb` is shown while its model isn't drawn, in ms: it stands in for the model, so it
 * goes when drawing it has given up, the model was refused, or this long has passed. A model that never draws can't
 * keep a picture of its maker's choosing on show; the tile shows the item's letters.
 */
export declare const KEPT_THUMB_MS = 20000;
/** The pictures `inner` draws, kept on the device and shown from there first. */
export declare function keptStills(inner: ItemPreviews, o?: KeptStillsOptions): ItemPreviews;
