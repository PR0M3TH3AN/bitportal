/**
 * How a thing is held (protocol/17-items.md, "Where it is held from"): as the item says (`grip`, `carry`, `muzzle`,
 * read by `parseItem`), and worked out where it doesn't, the same in every reader that draws a held thing, so a
 * thing that says nothing looks the same in every world.
 *
 * Worked out from its box (its colliders, else its size: `itemBox`) and its `aim`:
 * - **with an `aim`:** the main hand round a handle under its back (a third of the way from the back on one over
 *   0.45 m), the index along the frame toward its front, the other hand cupped under the first (on a long one, flat
 *   under its front); carried `aimed` (the playground's D153);
 * - **wider than one hand takes** (`HELD_ONE_HAND`): two flat hands under it, toward its back; carried `front`;
 * - **anything else:** hanging from one hand as by a handle on its top, the fist just above it; carried `side`.
 * - **Grips said, no carry:** `aimed` with an `aim`, `front` with two grips, else `side`.
 * - **No muzzle, it sends something:** from the middle of its front, at 0.7 of its height.
 *
 * The space is the item's own as it is drawn: metres from the middle of its base, its front toward -z, +y up.
 */
import { type Item, type ItemCarry, type ItemClose, type ItemGrip } from "./item.js";
type V3 = [number, number, number];
/** How a hand closes on a grip: the item's own closed list. */
export type HeldClose = ItemClose;
/** How a thing is carried. A body that can't draw `shoulder` yet draws it as `side`. */
export type HeldCarry = ItemCarry;
/** A grip as a body takes it: as said, or worked out, with how far the hand closes always given. */
export interface HeldGrip extends ItemGrip {
    closed: number;
}
export interface HowHeld {
    /** The main hand's grip first (the right hand's, as others are drawn); a second for the other hand. */
    grips: HeldGrip[];
    carry: HeldCarry;
    /** Where what it sends leaves it, as said or worked out; null where it sends nothing. */
    muzzle: V3 | null;
    /** False only where the item said all of it: its grips, its carry, and its muzzle if it sends something. */
    guessed: boolean;
}
/** Wider than this, in metres, a thing takes two hands. */
export declare const HELD_ONE_HAND = 0.35;
/**
 * How far each clip closes where a grip doesn't say (the playground's D152, from the artist's measurements on the
 * kit's blaster): a fist round a handle part way, a gun's grip where the fingers meet it, a hand cupped under another
 * half way, a pinch and a flat hand all the way.
 */
export declare const HELD_CLOSED: {
    readonly wrap: 0.6;
    readonly trigger: 0.48;
    readonly cupped: 0.5;
    readonly pinch: 1;
    readonly flat: 1;
};
/** How a thing is held: as it says, and worked out from its box and its `aim` where it doesn't. */
export declare function howHeld(item: Pick<Item, "size" | "colliders" | "aim"> & Partial<Pick<Item, "grips" | "carry" | "muzzle" | "sends">>): HowHeld;
export {};
