/**
 * A world's shader programs, made before its first frame is shown rather than inside it.
 *
 * three.js makes a material's program the first time a frame draws it, and waits there for the driver to finish
 * (three's first-use check, `getProgramInfoLog` and `getShaderInfoLog`). A world's first frame draws nearly everything
 * at once, so it waits for every program together: on BitPortal's Cyberspace arrival, in a made-up headset with the
 * processor slowed four times, that first frame spent 260 to 420 ms inside three's render, all of it compiling
 * (2026-12-15). COMBATRIG, which met the same thing, makes its programs behind its loading screen; this is that, for
 * the kit.
 *
 * `warmPrograms` makes them now. Where the browser compiles on its own threads (`KHR_parallel_shader_compile`, which
 * three's `compileAsync` uses), the page keeps running meanwhile and the wait is spent off the page's thread. Where it
 * doesn't, the wait comes here, at once, instead of in a frame. Either way the first frame finds its programs made.
 *
 *   await warmPrograms(renderer, scene, camera);
 *   renderer.setAnimationLoop(frame);
 *
 * The kit does it itself behind its own veil: a headset session held since arriving (`arriveImmersive`) keeps its
 * quiet room, "Arriving at …", until the world's programs are made, and only then is handed to the world's view
 * (`addViewControls`). A world that hides its own view while it loads calls it before its first frame.
 *
 * It never throws, and it never holds anything up for long: a driver that never says it has finished is waited for
 * `WARM.withinMs` at most, and what it hadn't finished is left to the first frame, as before.
 */
import type * as THREE from "three";
export declare const WARM: {
    /** The longest the warm waits for the browser to finish compiling, in ms: past it, the rest is left to the first frame. */
    readonly withinMs: 3000;
};
export interface Warmed {
    /** How many new programs three made. */
    programs: number;
    /** How long it took, in ms. */
    ms: number;
    /** Whether everything was finished in time (false: some were left to the first frame, or three couldn't make them). */
    whole: boolean;
}
/**
 * Make every program `scene` needs, for `camera` (in a headset, the world's own camera: three's headset view takes its
 * layers), before a frame draws it. Resolves when they are made, or after `within` ms at most.
 */
export declare function warmPrograms(renderer: THREE.WebGLRenderer, scene: THREE.Object3D, camera: THREE.Camera, within?: number): Promise<Warmed>;
