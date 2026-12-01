/**
 * How a thing is held: core's (`howHeld`, protocol/17-items.md, "Where it is held from"), as the item says and worked
 * out where it doesn't, the same in every reader. Kept here under the names the kit gave it first, with what puts a
 * thing in a palm by its grip: a Docent's (docent.ts) and a visitor's own hand in a headset (presence.ts).
 *
 * A palm here is a node as the artist set them up (the Docent's `leftPalm`/`rightPalm`, the visitor's hands' `palm`):
 * its -Y out of the palm, its -Z the way the fingers run.
 */
import * as THREE from "three";
import type { HeldGrip } from "@nswp/core";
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
 * A palm for a hand drawn with none of its own (a controller that isn't a Quest's, a tracked hand), on its grip
 * (WebXR's grip space): at the grip's middle, the fingers along its -Y, the palm facing its -X on a right hand and +X on
 * a left, as the Docent's palm is put on a grip (slice 3).
 */
export declare function palmOnGrip(side: "left" | "right"): THREE.Group;
