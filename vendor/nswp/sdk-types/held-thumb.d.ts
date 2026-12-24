/**
 * Where the thumb of a held hand is (held-hands.ts): on which control, how far it presses it, and, on the stick, how far
 * the stick is tilted under it. The owner, 2026-12-22: "we should have a touching position and a pressing position. And
 * if the joystick is moving around it should snap the thumb to the moving position + the angle of the joystick".
 *
 * It works out the thumb's bones themselves, from the poses in the hand's file, and how far each button is drawn in, so
 * that the two go together. A pose is `THUMB_BONES` bones of seven numbers: where it is, and how it is turned. Nothing of
 * three.js here, and nothing made per frame. Not part of the package's entries.
 */
import type { PadLike } from "./actions.js";
/** From touching a control to pressing it, back again, and from one control to another. */
export declare const THUMB_MS: {
    readonly pressed: 40;
    readonly released: 60;
    readonly moved: 90;
};
/** Tilted this far, a stick has the thumb on it, whatever its touch sensor says; and until it is back within the second. */
export declare const THUMB_TILT: {
    readonly on: 0.15;
    readonly off: 0.1;
};
/** The controls a thumb is on, by the clip of it touching each: `thumb-up` and so on. */
export declare const THUMB_ON: readonly ["up", "rest", "lower", "upper", "stick"];
/** The thumb's bones, each on its own in the hand, and the numbers of one pose of them all. */
export declare const THUMB_BONES = 4;
export declare const THUMB_POSE = 28;
/** The stick's poses are a square of so many a side, from left to right and from forward to back, evenly apart. */
export declare const THUMB_RIDE_SIDE = 5;
/** The thumb's poses, as a hand's file has them. */
export interface ThumbPoses {
    /** Touching each control, in the order of `THUMB_ON`. */
    touching: readonly ArrayLike<number>[];
    /** On the stick at each of its 25 tilts, one after another; null has it stay as it is on the stick upright. */
    ride: ArrayLike<number> | null;
    /** The stick, the lower button and the upper pressed in; null has the thumb only touch it. */
    pressed: readonly (ArrayLike<number> | null)[];
}
export interface HeldThumb {
    /** Read the controls: which one the thumb is on, and how far each button is wanted in. Call before `step`. */
    read(buttons: PadLike["buttons"], x: number, y: number): void;
    /** Go on by `ms`; with `settle`, be there at once. */
    step(ms: number, settle: boolean): void;
    /** The control it is on, of `THUMB_ON`, as last read. */
    readonly at: number;
    /** How far along it is to that control, 0 to 1. */
    readonly there: number;
    /** How far each of the stick, the lower and the upper button is wanted in, as last read. */
    readonly want: Float64Array;
    /** How far it presses each of them now, wherever the thumb is. */
    readonly pressed: Float64Array;
    /** Whether it is still on its way: to be stepped again though nothing on the controller changed. */
    readonly moving: boolean;
    /** The thumb's bones now. */
    readonly pose: Float32Array;
    /** How far in the stick, the lower and the upper button are to be drawn. */
    readonly depth: Float64Array;
}
/**
 * The thumb on the stick at a tilt, into `out`: the four poses round it, each by how near it is. Where a bone is goes in a
 * straight line between them, and how it is turned by the short way.
 */
export declare function rideThumb(ride: Float64Array, x: number, y: number, out: Float64Array): void;
export declare function createHeldThumb(poses: ThumbPoses): HeldThumb;
