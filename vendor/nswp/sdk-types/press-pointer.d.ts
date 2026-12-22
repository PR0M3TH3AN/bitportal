/**
 * What shows that a hand in a headset points at something it can press: a short line from the hand, fading to nothing,
 * and a small dot on the thing itself. There while a press would do something now, gone otherwise (the owner,
 * 2026-12-21: "they should be there when the user needs them and gone when they are not needed or might get in the
 * way"). Never a line that runs to the thing, a ring, or anything on the floor.
 *
 * `pointsTo` is the rule, in plain facts, so every page asks the same thing. `createPressPointer` draws it: two small
 * shapes, no light, nothing drawn while there is nothing to press.
 *
 *   const pointer = createPressPointer(scene);
 *   // each frame, in XR, after aiming with the lead hand:
 *   pointer.update(dt, camera, hit && pointsTo(facts) ? { from: raycaster.ray.origin, hit, down } : null);
 */
import * as THREE from "three";
import type { PressDoes } from "@nswp/core";
/** How it looks and how long it takes. First guesses at the Quest's own: here together, to be changed after a headset has shown them. */
export declare const PRESS_POINTER: {
    /** The line, in metres: it begins this far in front of where the hand's ray does, its tip, and has faded out by `ends`. */
    readonly begins: 0;
    readonly ends: 0.28;
    /** Its width at the hand and where it fades out, in metres. */
    readonly width: readonly [0.005, 0.0015];
    readonly lineAlpha: 0.85;
    /** The dot, in degrees across as the eye sees it, and its size while the trigger is down. */
    readonly dot: 0.8;
    readonly pressed: 0.65;
    /** Nearer than this, in metres, a finger is at the thing: the dot alone. */
    readonly touching: 0.12;
    /** Seconds to come and go, and to wait after leaving, so an edge doesn't flicker. */
    readonly fade: 0.1;
    readonly hold: 0.1;
    /** Metres a second: faster than this over the ground, nothing in the world shows. */
    readonly moving: 0.6;
};
/** Where a ray met something, and the way that surface faces, in the scene's own space. */
export interface RayHit {
    point: THREE.Vector3;
    facing: THREE.Vector3;
}
/** Kept by whatever picks with a ray, as it finds its thing: where it was met. `lastHit` gives the last one back: read it straight after the pick. */
export declare function noteHit(raycaster: THREE.Raycaster, hit: THREE.Intersection): void;
export declare const lastHit: (raycaster: THREE.Raycaster) => RayHit | null;
/** What a page knows of the hand that leads, as it aims. */
export interface PointingFacts {
    /** What a press of its trigger would do now (`pressOf`). */
    press: PressDoes;
    /** The menu, the keyboard or a card is up: only those are pointed at. */
    menuOpen: boolean;
    /** How fast they are moving over the ground, in metres a second. */
    speed: number;
    /** The world says no for now: a fight, hands on the controls. Its menus still show. */
    quiet?: boolean;
}
/** Whether the line and dot show: on what a press would act on now, and never where they would be in the way. */
export declare function pointsTo(f: PointingFacts): boolean;
export interface PressPointer {
    readonly group: THREE.Group;
    /** Each frame: where the hand is and what its ray met, or null for nothing to press. */
    update(dt: number, camera: THREE.Camera, on: {
        from: THREE.Vector3;
        hit: RayHit;
        down: boolean;
    } | null): void;
    /** At once, with no fade: the headset is off, or a crossing has begun. */
    hide(): void;
    dispose(): void;
}
export declare function createPressPointer(parent: THREE.Object3D): PressPointer;
