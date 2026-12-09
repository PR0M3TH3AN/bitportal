/**
 * How a thing is held: core's (`howHeld`, protocol/17-items.md, "Where it is held from"), as the item says and worked
 * out where it doesn't, the same in every reader. Kept here under the names the kit gave it first, with what puts a
 * thing in a palm by its grip: a Docent's (docent.ts) and a visitor's own hand in a headset (presence.ts).
 *
 * A palm here is a node as the artist set them up (the Docent's `leftPalm`/`rightPalm`, the visitor's hands' `palm`):
 * its -Y out of the palm, its -Z the way the fingers run.
 */
import * as THREE from "three";
import type { HeldGrip, HowHeld } from "@nswp/core";
export { howHeld, HELD_CLOSED, HELD_ONE_HAND, type HowHeld, type HeldCarry, type HeldClose, type HeldGrip } from "@nswp/core";
/**
 * How a held thing is turned in the palm node's space: its grip's palm (out of the palm, toward the thing) along the
 * node's -Y, and its fingers along the node's -Z.
 */
export declare function heldTurn(grip: HeldGrip): THREE.Quaternion;
/**
 * A grip for the left hand where it was said for the right (protocol/17-items.md: one grip is the main hand's): turned
 * over across the thing's middle, its points' and ways' x the other way.
 */
export declare function mirroredGrip(grip: HeldGrip): HeldGrip;
/**
 * Put `thing`, a child of `palm`, in it by its grip: the grip's point on the palm, the thing its own size whatever the
 * palm's scale. Turned as the grip says; or, with `along`, turned on (the least way) so its front runs that way in the
 * world (a thing aimed along a ray); or, with `facing`, upright and facing that way, flat (a thing hanging from a
 * hand, or carried level).
 */
export declare function heldInPalm(thing: THREE.Object3D, palm: THREE.Object3D, grip: HeldGrip, o?: {
    along?: THREE.Vector3;
    facing?: THREE.Vector3;
}): void;
/**
 * Put a thing in a hand by its grip, the way the kit holds a visitor's item in a headset (presence.ts): for a world's
 * own held things too, a blaster of the world's rather than the Bag's. `how` is the thing's `howHeld` (an item's, or a
 * world's own `HowHeld`). Its first grip is the main hand's, the right: in the left it is turned over
 * (`mirroredGrip`). `thing` is put in `palm` (the kit's held hand's `palm`, or `palmOnGrip(side)` on a controller's
 * grip) if it isn't in it. With `points`, the way the holding hand points in the world, a thing carried `aimed` is
 * turned along it, so it points where its shots go, and anything else hangs upright facing that way; without, it is
 * turned as its grip says. Call it each frame the hand moves. Gives the grip used, for the hand to close round.
 */
export declare function holdInHand(thing: THREE.Object3D, palm: THREE.Object3D, how: Pick<HowHeld, "grips" | "carry">, side: "left" | "right", points?: THREE.Vector3 | null): HeldGrip;
/**
 * A palm for a hand drawn with none of its own (a controller that isn't a Quest's, a tracked hand), on its grip
 * (WebXR's grip space): at the grip's middle, the fingers along its -Y, the palm facing its -X on a right hand and +X on
 * a left, as the Docent's palm is put on a grip (slice 3).
 */
export declare function palmOnGrip(side: "left" | "right"): THREE.Group;
