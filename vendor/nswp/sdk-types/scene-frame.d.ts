/**
 * Work done each time a scene is drawn, after three has worked out where everything is and before it chooses what to
 * draw: three's `scene.onBeforeRender`, shared. The label atlas and the doors' shared draws (`door-batch.ts`) each
 * gather what is to be drawn there; with one hook a scene, neither takes the other's place, and a world's own
 * `scene.onBeforeRender`, set before or after, is kept and called first.
 */
import type * as THREE from "three";
/** What three hands `onBeforeRender`: the renderer, the scene and the camera drawing it. */
export type SceneFrame = (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) => void;
/** Calls `run` each time `scene` is drawn (once a scene for the same `run`). */
export declare function onSceneFrame(scene: THREE.Scene, run: SceneFrame): void;
