/**
 * How a thing is held, worked out from what an item already says (docs/backlog/how-things-are-held.md, "The kit's
 * turn", piece A): its box, from its colliders or else its size, and its `aim`. No item says where it is held from
 * yet (NSWP-17's `grip`, `carry` and `muzzle` are piece B), so every grip here is a guess, and says so.
 *
 * - **A thing with an `aim`** is held as most things that send something are (the playground's D153): the main
 *   hand round a handle under its back, the index along the frame, the other hand cupped under the first; carried
 *   `aimed`.
 * - **A thing wider than one hand takes** (`HELD_ONE_HAND`) is held in two flat hands under it, carried `front`.
 * - **Anything else** hangs at the side from one hand, as by a handle on its top (most things carried in one hand
 *   are: the playground's lantern, paint tin, oil can, watering can), the fist just above it.
 *
 * The space is the item's own as it is drawn: metres from the middle of its base, its front toward -z, +y up. A
 * grip's point is where the middle of the palm goes; `palm` is the way the palm faces (out of it, toward the thing)
 * and `fingers` the way the fingers run, as the artist's palm nodes are set up (-Y out of the palm, -Z along the
 * fingers).
 */
import type { Item } from "@nswp/core";
type V3 = [number, number, number];
/** How a hand closes on a grip: the artist's clips (bitportal-art `assets/hands/HOLDING.md`). */
export type HeldClose = "wrap" | "pinch" | "flat";
/** How a thing is carried when nothing is being done with it. */
export type HeldCarry = "side" | "level" | "front" | "aimed" | "shoulder";
export interface HeldGrip {
    /** Where the middle of the palm goes, in the thing's own space. */
    at: V3;
    /** The way the palm faces, toward the thing. */
    palm: V3;
    /** The way the fingers run. */
    fingers: V3;
    close: HeldClose;
    /** How far the hand closes, 0 open to 1 closed: where the fingers meet the thing. */
    closed: number;
    /** Where the index lies along the frame, on a grip with a trigger: the hand takes the artist's `trigger` clip. */
    trigger?: V3;
}
export interface HowHeld {
    /** The main hand's grip first (the right hand's); a second for the other hand. */
    grips: HeldGrip[];
    carry: HeldCarry;
    /** Worked out, not said by the thing. */
    guessed: boolean;
}
/** Wider than this, in metres, a thing takes two hands. */
export declare const HELD_ONE_HAND = 0.35;
/**
 * How far each clip closes where nothing measured says (the playground's D152, from the artist's measurements on
 * the kit's blaster): a fist round a handle part way, the blaster's grip where the fingers meet it, a hand cupped
 * under another half way, a flat hand under a box all the way.
 */
export declare const HELD_CLOSED: {
    readonly wrap: 0.6;
    readonly trigger: 0.48;
    readonly cupped: 0.5;
    readonly flat: 1;
};
/** The thing's box in its own space: from its colliders, else its size about the middle of its base. */
export declare function heldBox(item: Pick<Item, "size" | "colliders">): {
    min: V3;
    max: V3;
};
/** How a thing is held, worked out from its box and its `aim`. */
export declare function howHeld(item: Pick<Item, "size" | "colliders" | "aim">): HowHeld;
export {};
