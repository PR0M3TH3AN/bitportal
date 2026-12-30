/**
 * Work done each time a scene is drawn, after three has worked out where everything is and before it chooses what to
 * draw: three's `scene.onBeforeRender`, shared. The label atlas and the doors' shared draws (`door-batch.ts`) each
 * gather what is to be drawn there; with one hook a scene, neither takes the other's place, and a world's own
 * `scene.onBeforeRender`, set before or after, chained onto the hook or not, is kept and called first.
 */
import type * as THREE from "three";
/** What three hands `onBeforeRender`: the renderer, the scene and the camera drawing it. */
export type SceneFrame = (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) => void;
/**
 * Calls `run` each time `scene` is drawn (once a scene for the same `run`).
 *
 * The scene's `onBeforeRender` becomes one function, `fire`, for good: what a world sets there is kept, not put in its
 * place. A world that chains the usual way (`const previous = scene.onBeforeRender; scene.onBeforeRender =
 * function (...a) { …; previous.apply(this, a); }`) takes `fire` as its previous: so every function it is handed is
 * kept, newest last, and `fire` calls the newest, then, each time it is called again within that, the next older one,
 * down to three's own. The kit's own work runs once, after them. A plain overwrite still keeps the kit's work, and
 * what it overwrote is never called. Handed `fire` itself (a world putting its previous back), the newest goes.
 * (0.166.0 called the newest again and again, each calling `fire`: the stack ran out inside an XR frame, and three's
 * XR loop asked for no other frame. COMBATRIG's, the worlds session, 2026-12-16.)
 */
export declare function onSceneFrame(scene: THREE.Scene, run: SceneFrame): void;
/** The same, after everything `onSceneFrame` runs: for what goes by what the others chose to draw. */
export declare function onSceneFrameLast(scene: THREE.Scene, run: SceneFrame): void;
/**
 * What the kit runs before and after `scene` is drawn, now: for making it all ready before its first frame (warm.ts).
 * Without what only wants to know of a drawing (`onSceneDrawn`): there is none then.
 */
export declare const sceneFrames: (scene: THREE.Scene) => {
    before: readonly SceneFrame[];
    after: readonly SceneFrame[];
};
/**
 * Calls `run` each time `scene` has been drawn (three's `scene.onAfterRender`, shared the same way, chained or not): to
 * put back what was changed for that drawing only. A world's own `onAfterRender` is kept and called first.
 */
export declare function onSceneFrameEnd(scene: THREE.Scene, run: SceneFrame): void;
/** The same for what only watches for a picture (how long an arrival takes): never run where nothing was drawn. */
export declare function onSceneDrawn(scene: THREE.Scene, run: SceneFrame): void;
