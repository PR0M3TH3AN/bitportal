/**
 * The ring that shows where a hand can take a thing, in a headset: faint round the place to hold as the hand comes near,
 * smaller, bright and filled when a squeeze would take it, and gone once it is held. The owner chose it from three
 * pictures (2026-12-22: "I like the first one. Ring near hand"), and it follows their rule for everything of this kind:
 * "they should be there when the user needs them and gone when they are not needed or might get in the way". It belongs to
 * taking things alone: what a press acts on has the pointer's plain dot (press-pointer.ts), and one hand never shows both.
 *
 * `createXrInput` keeps it for everything given to `input.grabbable`: a world does nothing. One ring for each hand, on
 * the thing that hand would take, so a shelf of twenty shows one. This file is how it looks and where it sits; which
 * thing, and when, is input.ts's, by the same choice the squeeze makes: closed always means a squeeze takes it.
 */
import * as THREE from "three";
/** How it looks and how near it comes: first guesses, but for the ring's own sizes, which are the picture's. */
export declare const GRAB_MARK: {
    /** A hand this near the place to hold, in metres, has the ring; once there, it stays until this much further. */
    readonly near: 0.35;
    readonly leave: 0.04;
    /** The ring's middle line and half its width, in metres, how solid it is, and how solid the disc inside it. */
    readonly open: {
        readonly r: 0.046;
        readonly w: 0.009;
        readonly solid: 0.55;
        readonly fill: 0;
    };
    readonly closed: {
        readonly r: 0.03;
        readonly w: 0.007;
        readonly solid: 0.95;
        readonly fill: 0.45;
    };
    /** Seconds to come and go, and to close. */
    readonly fade: 0.1;
    /** Closed, a squeeze still takes it this much further off, in metres, and another thing must be this much nearer: no flicker. */
    readonly keep: 0.02;
    /** The one light buzz as it closes: how strong, and for how many milliseconds; and the seconds before another. */
    readonly buzz: readonly [0.15, 12];
    readonly buzzAgain: 0.5;
    /** Metres a second: moving faster than this over the ground, nothing shows. */
    readonly moving: 0.6;
    /** Things looked at closely for each hand each frame: the nearest few. */
    readonly closely: 4;
};
/** The box round everything in `object`, in its own space: empty while it has no shape yet (a model on its way). */
export declare function ownBox(object: THREE.Object3D, into?: THREE.Box3): THREE.Box3;
/**
 * Where the ring sits, in the scene (`into`), and how far the hand is from the thing there, in metres. On the nearest of
 * the thing's own places to hold. Without any, round the middle of a small thing or a thin one, as round a handle; on the
 * side of a large one toward the hand, clear of its edges. It glides from one to the other: no corner makes it jump.
 */
export declare function placeToHold(object: THREE.Object3D, box: THREE.Box3, grips: readonly THREE.Vector3Like[] | undefined, hand: THREE.Vector3, into: THREE.Vector3): number;
export interface GrabMark {
    readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
    /** Each frame: where the ring is and whether a squeeze takes the thing, or null for none. `motion` false: it doesn't move as it closes. */
    update(dt: number, eye: THREE.Vector3, on: {
        at: THREE.Vector3;
        closed: boolean;
    } | null, motion?: boolean): void;
    /** At once, with no fade: the headset is off, or the thing is in the hand. */
    hide(): void;
    dispose(): void;
}
/** One hand's ring: one draw while it shows, none otherwise, in the pointer's own kind of material, so there is no shader to wait for. */
export declare function createGrabMark(parent: THREE.Object3D, accent: THREE.ColorRepresentation): GrabMark;
