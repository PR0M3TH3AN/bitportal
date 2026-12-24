/**
 * What a comment's pen meets in the world (comment-tool.ts): the nearest solid thing on a ray. Only asked while
 * somebody points with the pen, and never more than a small share of the time: a big world has hundreds of meshes, and
 * one with half a million triangles is tried run by run (floor-clear.ts), not corner by corner.
 */
import * as THREE from "three";
import type { RayHit } from "./press-pointer.js";
/** How far the pen reaches, in metres, and the most of the time looking may take: after a look that took 2 ms, none for 16. */
export declare const COMMENT_REACH: {
    readonly far: 400;
    readonly restFor: 8;
    readonly large: 3000;
    readonly lookAgainMs: 1500;
};
export interface CommentReach {
    /** The nearest thing on this ray now. */
    cast(raycaster: THREE.Raycaster): RayHit | null;
    /** The same, at most a small share of the time: `undefined` where it isn't the moment to look. */
    look(raycaster: THREE.Raycaster, now?: () => number): RayHit | null | undefined;
}
/** `skip`: what is never drawn on, with all it holds (the visitor's own hands, the tool's own things). */
export declare function createCommentReach(scene: THREE.Object3D, skip: (o: THREE.Object3D) => boolean): CommentReach;
