/**
 * Where each of the visitor's own hands grips (WebXR's grip space): what the room is told of a hand, and what a reach
 * is read from (docs/plans/docent-figure.md, slice 3). The middle of the curled fingers, +Y back along the arm, -Z
 * toward the thumb, the back of a right hand toward +X and of a left toward -X: whether the hand holds a controller
 * or is tracked itself, as protocol/06 says.
 *
 * - **Holding a controller,** three.js keeps the grip (`renderer.xr.getControllerGrip(i)`), and that is used.
 * - **A tracked hand** has a grip space too, but three.js reads it only where no hand is drawn for that input: once
 *   `getHand(i)` has been asked for (the kit asks, to draw a tracked hand's joints), it reads the joints instead and
 *   leaves the grip hidden. So the grip space of a tracked hand is read here, each frame, from the frame being drawn,
 *   and kept beside three's grip, in the same space.
 * - **Which hand is which** comes from each input's own handedness, not its slot; until one says, the first slot is
 *   taken as the left.
 */
import type { HandClosed } from "@nswp/core";
import * as THREE from "three";
/** What the grips are read from: a Three.js renderer, or anything that answers the same questions. */
export interface OwnGripsOptions {
    renderer: {
        xr: {
            getControllerGrip?(i: number): THREE.Object3D;
            getFrame?(): XRFrame | null;
            getReferenceSpace?(): XRReferenceSpace | null;
            getSession?(): XRSession | null;
        };
    };
    /** The controllers' target rays (`renderer.xr.getController(i)`): one slot each. */
    controllers: readonly THREE.Object3D[];
    /** Where a grip with no parent is put: the visitor's rig. */
    rig: THREE.Object3D;
    /** The grips, where a world has its own. Left out, the renderer's own. */
    grips?: readonly THREE.Object3D[];
}
export interface OwnGrips {
    /**
     * What a controller's slot (three's, and the page's `controllers`) carries now. Never read by its place in the session's
     * own list: a controller put down and taken up again comes back at the end of that list, and in the slot it had.
     * A slot that hasn't been told what it carries takes what no other slot has, in the list's order.
     */
    source(slot: number): XRInputSource | undefined;
    /** The slot of the hand on this side, or -1. */
    slot(side: "left" | "right"): number;
    /** A hand's grip, where it is tracked: in the world, as an object to read its place and turn from. Null where not. */
    of(side: "left" | "right"): THREE.Object3D | null;
    /** Each frame in a headset, from inside the frame's own drawing: a tracked hand's grip read afresh. */
    tend(): void;
    /**
     * How closed a hand is (docs/plans/docent-figure.md, phase 2, slice 3), as of the last `tend`: from a controller,
     * its trigger and squeeze; from a tracked hand, its pinch and the curl of its other three fingers. Null where it
     * isn't tracked.
     */
    closed(side: "left" | "right"): HandClosed | null;
    /**
     * Where a tracked hand pinches, in the world, as of the last `tend`: the point between its thumb's and index's tips.
     * Null for a controller, or a hand whose tips can't be read. What its pinch takes is measured from here.
     */
    pinchAt(side: "left" | "right"): THREE.Vector3 | null;
}
/**
 * How a tracked hand's closing is read from its joints, in metres and shares. The pinch: the thumb's and the index's
 * tips this far apart is fully closed, and `pinchOpen` open. A finger's curl: its tip's distance from its knuckle at
 * the palm (the metacarpal) against the finger's own length, `curlOpen` straight and `curlClosed` in a fist.
 */
export declare const HAND_READING: {
    readonly pinchClosed: 0.015;
    readonly pinchOpen: 0.06;
    readonly curlOpen: 0.95;
    readonly curlClosed: 0.5;
};
export declare function createOwnGrips(o: OwnGripsOptions): OwnGrips;
