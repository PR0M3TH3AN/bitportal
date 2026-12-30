/**
 * A held thing drawn over the world at a desk and on a phone (docs/backlog/held-thing-never-clips.md; nswp-agents
 * D273): standing square against a wall pushed the held blaster into it. The usual first-person way, in the same pass:
 * its depth is squeezed into the nearest share of the depth buffer (`HELD_OVER.share`), so nothing of the world can be
 * nearer than it and cut into it, while its own parts still hide each other as before (the squeeze keeps their order).
 * Its light is the world's own, and its shadow is drawn from its own place, as before: only where it is drawn changes.
 *
 * On its own copies of the materials: a model held is a clone of the item's (`items.model`), which shares materials
 * with every other copy, and none of those may be drawn over. In a headset it is put back to true depth: held in a
 * real hand, it meets a wall as the hand does. `drawnOver` is called each frame by the kit, and does nothing where it is
 * already as asked.
 */
import * as THREE from "three";
export declare const HELD_OVER: {
    /** The share of the depth range nearest the eye that a held thing is drawn in. */
    readonly share: 0.01;
};
/** The squeeze, after the vertex is placed: z from [-w, w] to [-w, -w + 2·share·w], in order. */
export declare const HELD_OVER_LINE: string;
/** Whether this material is a copy drawn over the world. */
export declare const isDrawnOver: (m: THREE.Material) => boolean;
/**
 * Draw a held thing over the world (`drawOver`), or at true depth again. Only its meshes' own materials change, each for a
 * copy of its own; points, lines and sprites are left as they are.
 */
export declare function drawnOver(root: THREE.Object3D, drawOver: boolean): void;
/**
 * Draw a held thing at this share of itself, 0 to 1, so that what is behind it can be read; 1 is as it was. Over the world
 * or at true depth, as it is. Asked each frame it is less than 1, after `drawnOver`. Its copies are kept for the next time:
 * `null` lets them go.
 */
export declare function drawnFaint(root: THREE.Object3D, share: number | null): void;
