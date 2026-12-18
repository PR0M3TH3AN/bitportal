import type { Pose } from "@nswp/core";
import * as THREE from "three";
import type { DoorSurface } from "./portal-threshold.js";
/** One per room. Heartbeats carry the last safe head, never hands or positions from a different room. */
export declare function transitPose(): {
    reset(): void;
    next(held: boolean, current: () => Pose): Pose | undefined;
};
/** Only visible room time counts toward the first appearance. Returning to a previously seen peer stays immediate. */
export declare function arrivalOpacity(peer: {
    placedAt?: number;
}, clock: number, hidden: boolean, motion: boolean): number;
/**
 * Conservative fallback for a remote avatar whose shaders and depth passes are not ours to cut.
 * Hide the whole figure, including mounted objects, when a part straddles an aperture. No material
 * mutations. Checked after interpolation, once per display frame regardless of eye and shadow count.
 */
export declare function doorPrivacy(): (root: THREE.Object3D, head: THREE.Vector3, gates: readonly DoorSurface[]) => boolean;
