/**
 * Every portal window in a scene drawn together, glass or water (`surface`, carried per window): one draw where each window was a draw of its own (a hall of
 * thirteen doors, thirteen draws an eye, BitPortal's Cyberspace, 2026-12-16).
 *
 * A window (`createPortalWindow`, three.ts) is listed here the first time it draws itself, with the scene it is drawn
 * in. From then on, each time that scene is drawn (`onSceneFrame`, before three chooses what to draw), every listed
 * window three would draw that shows only its field, or its small soft picture over it (`pano-soft`, at most
 * `HALL_SOFT_SIZE`), goes into the scene's shared draw, an instanced quad a window, and its own material is put out
 * of the drawing for that drawing only (put back by `onSceneFrameEnd`). A window showing its full picture (or fading
 * one in or out), one a ripple is spreading on, one of another shape than a plane, or one its owner has hidden (its
 * material's `visible`) draws itself, as before. Nothing changes for a world.
 *
 * Its soft pictures are layers of one texture array, each copied on the graphics card from the picture three already
 * holds (`copyInFrame`), once, the first time a shared draw shows it.
 */
import * as THREE from "three";
/** The size of a layer of the soft pictures' array: a hall's soft picture (`HALL_SOFT_SIZE`). */
export declare const WINDOW_SOFT_LAYER: {
    readonly width: 256;
    readonly height: 128;
};
/**
 * Whether this window is drawn in the drawing now beginning, all of it solid: by its scene's shared draw, or by itself.
 * Asked once the shared draw has chosen (`onSceneFrameLast`). Whether anything over it is hidden is the asker's to know.
 */
export declare function windowDrawnNow(window: THREE.Object3D, scene: THREE.Scene): boolean;
/**
 * Turn the windows' shared draw on: done by the kit's doorways (home.ts) as each makes its window, with the arch it is
 * cut out with, whose shared material is made now (`materialFor`).
 */
export declare function batchPortalWindows(mask?: THREE.Texture | null): void;
/** This scene's shared draws of windows, for tests and the draw-budget trial. */
export declare function windowBatchesOf(scene: THREE.Scene): THREE.InstancedMesh[];
