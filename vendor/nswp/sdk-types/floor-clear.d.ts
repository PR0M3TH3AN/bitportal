import * as THREE from "three";
/** What `floorIsClear` is told besides the ray and the floor point. */
export interface FloorClearOptions {
    /** Something never in the way, with all it holds: the place's sky and ground, the reticle. */
    skip?: (o: THREE.Object3D) => boolean;
    /** How far short of the floor point something must be to stand in the way, in metres: 0.05 if not said. */
    short?: number;
    /**
     * A mesh this large (its box's longest side, in metres) or larger is tried triangle by triangle, as is one whose box
     * holds the eye (a hall's own walls round the visitor): its box says too little. Anything smaller stands in the way
     * if its box does. 6 if not said.
     */
    large?: number;
    /** How far a figure's box reaches past its bones, in metres, for the flesh round them: 0.15 if not said. */
    flesh?: number;
}
/** Triangles in a run, for a large still mesh: runs of them in order, each with its box, are tried before them. */
export declare const RUN = 128;
interface Runs {
    /** Each run's box, in the geometry's own space, six numbers a run (min xyz, max xyz). */
    boxes: Float32Array;
    triangles: number;
}
/** A large still mesh's triangles cut into runs, worked out once for its geometry. */
export declare const runsFor: (g: THREE.BufferGeometry) => Runs;
/**
 * Whether a ray reaches a point on the floor with nothing shown standing in the way: for a ring on the floor where a
 * press would take the visitor, looked for while a pointer hovers. Every shown, opaque mesh under `roots` (nothing in a
 * hidden group) is tried by its box in the world first, and most are done with there:
 * - a figure (a skinned mesh) by the box round its bones, worked out once for each skeleton: none of its corners is
 *   moved by its bones to be tried;
 * - anything smaller than `large` stands in the way where its box does;
 * - only a large mesh, or one whose box holds the eye, is tried triangle by triangle, and only as far as the floor:
 *   its triangles in runs of 128 in order, each run's box worked out once for its geometry and tried first.
 * Trying every triangle of every mesh took a third of a desk's time with a mouse over the Cathedral; this, under 4%
 * (2026-12-09).
 * A box is a little larger than what it holds: just round something, the ring may not show where a triangle would
 * have let it.
 * Anything marked `userData.nswpFar` is passed over whole: scenery far off that is never between the eye and the
 * floor, such as the environment's skyline (one shape round the whole place, whose box always holds the eye).
 */
export declare function floorIsClear(raycaster: THREE.Raycaster, floorPoint: THREE.Vector3, roots: readonly THREE.Object3D[], o?: FloorClearOptions): boolean;
export {};
