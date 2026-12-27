/**
 * How long an arrival takes: three figures, once each a page.
 *
 *   drawn     from the page's start to the first picture of the world
 *   headset   from the page's start to the first picture of it in the headset, for someone who arrives in VR: carried
 *             here in it, or without a press on this page
 *   busy      the page's long tasks (50 ms and over) in the ten seconds after the later of the two, added up
 *
 * `addViewControls` watches for them, so every Three.js world has them: in its fault log, as marks on the browser's own
 * timeline, and for a page that counts them (`onArrivalTimed`). Nothing here sends anything, and it knows no world's name and no address.
 *
 * A figure that can't be had is not given, never guessed: `drawn` where the page was out of sight before that picture (a
 * tab opened behind another draws nothing until it is looked at), `busy` where the browser doesn't tell long tasks, or
 * the page went out of sight meanwhile. A page loaded ahead of time (prerendered) starts when it is shown. The time is
 * when three has given the picture's drawing to the graphics chip: the chip's own work on it comes after.
 *
 * Someone carried here in a headset sees the stars while the world is built (`pauseForStars`). The stars are no picture
 * of the world, nor is what is made ready behind them: all of that, the stars' own frames too, is in `drawn` and
 * `headset`, and none of it in `busy`, which begins after. How still the stars stood meanwhile is not told here.
 */
import type * as THREE from "three";
export declare const ARRIVAL_TIMED: {
    /** Long tasks are added up this long after the first picture, in ms, and are never said to be more. */
    readonly busyForMs: 10000;
    /** A browser tells of a long task a little after it: waited for, in ms. */
    readonly toldWithinMs: 600;
};
export type ArrivalFigure = "drawn" | "headset" | "busy";
type ArrivalListener = (figure: ArrivalFigure, ms: number) => void;
/**
 * For a world that draws before it is there (a sky while its ground is still being made): called early, before
 * `addViewControls`, no picture counts until the function it returns is called. Never called, because the load failed,
 * `drawn` and `headset` are not given: no figure rather than a wrong one. A world that doesn't ask has its first picture
 * counted.
 *
 *   const here = arrivalWaits();
 *   await theGround();
 *   here();
 */
export declare function arrivalWaits(): () => void;
/**
 * Hear each figure once, in whole ms, as it is known, those known already at once. For a page's own daily totals, which
 * count in coarse steps and never the time itself. Returns how to stop.
 */
export declare function onArrivalTimed(run: ArrivalListener): () => void;
/**
 * This session was carried here (`addViewControls` says so as it takes it over). A press before its first picture is then
 * a trigger pulled among the stars, not the way in, and browsers count that as a press on the page.
 */
export declare function arrivedInSession(session: XRSession): void;
/** Watch for this page's figures: its first pictures of `scene` through the visitor's own view. Once a page. */
export declare function timeArrival(renderer: THREE.WebGLRenderer, scene: THREE.Object3D, camera: THREE.Camera): void;
export {};
