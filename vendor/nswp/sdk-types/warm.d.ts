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
 * While that quiet room is up the programs are made a few at a time, with a frame of it between (`pauseForStars`): on a
 * headset whose browser can't compile on its own threads, all of them at once held the stars still for as long.
 *
 * It never throws, and it never holds anything up for long: a driver that never says it has finished is waited for
 * `WARM.withinMs` at most, and what it hadn't finished is left to the first frame, as before.
 */
import type * as THREE from "three";
export declare const WARM: {
    /** The longest the warm waits for the browser to finish compiling, in ms: past it, the rest is left to the first frame. */
    readonly withinMs: 3000;
    /**
     * The longest `holdUntilWarm` keeps the held hands and controllers undrawn, in ms. A visitor entering a headset who
     * sees no hands reads it as broken, so past this they are shown and the rest of their programs is made in a frame.
     */
    readonly handsWithinMs: 150;
    /**
     * The longest `holdUntilWarm` keeps a hall's doorways, each kind of the doors' shared draws (veils, lights, frames)
     * and a door's offer tiles undrawn, in ms: a visitor looks at the hall first, and bare doors for half a second (81 to
     * 473 ms at a Quest's speed, uncapped) read as broken. Past it they are shown, and what three hadn't finished is made
     * in a frame: a shorter hitch than before, the browser having compiled for this long already.
     */
    readonly doorsWithinMs: 200;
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
/** For tests and trials: how many pieces were given to three behind the stars, and what they took together, in ms. */
export declare const warmedInPieces: () => {
    pieces: number;
    ms: number;
};
/**
 * What a scene gains after `warmPrograms` (a hall's doorways as they arrive, the doors' shared draws, a door's offer
 * tiles, the held hands and controllers on entering a headset) was made inside a frame: on BitPortal's Cyberspace, 13
 * programs and 58 to 133 ms of waiting in the first seconds, made-up Quest 3 at a quarter speed (the performance
 * session, 2026-12-16). `holdUntilWarm` keeps such a thing undrawn until its programs are made: at the next frame of
 * its scene, before three chooses what to draw, it is shown at once if every material in it already has its program;
 * otherwise three makes them between frames (`compileAsync`, the scene's own lights and fog, on the browser's own
 * threads), and it is shown when they are done. Where the browser can't compile on its own threads it is shown at once,
 * as before: the wait would be the page's either way. Never held longer than `withinMs` (`WARM.withinMs` unless given:
 * the kit's held hands and controllers take `WARM.handsWithinMs`).
 *
 * Held, its `visible` reads false; what its owner sets meanwhile is kept and given back when it is shown. For the kit's
 * own objects, and a world's that it adds once its world is standing.
 */
export declare function holdUntilWarm(object: THREE.Object3D, o?: {
    withinMs?: number;
}): void;
/** For tests and trials: how many things are held now. */
export declare function heldUntilWarm(): number;
