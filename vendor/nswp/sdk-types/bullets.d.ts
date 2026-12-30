/**
 * How a bullet is seen (protocol/17-items.md, "A bullet"): too fast for its shape to be drawn, so what one sees is a
 * streak of light where it glows, and what it does where it strikes: a small mark, and dust, sparks or a splash. The
 * flight itself is play.ts's, as for anything sent. Nothing here is heard, and nothing decides who was reached.
 */
import { type Shot } from "@nswp/core";
import * as THREE from "three";
/** Which bullets glow as they fly: every one, every fourth and the last three of a magazine, or none. A world's choice. */
export type Tracers = "every" | "fourth" | "none";
/**
 * Seconds of its flight a streak is long (some 18 m near the muzzle: what an eye keeps of it), how wide it is, and the
 * least it may be, in dots of the screen: never so thin that it flickers.
 */
export declare const BULLET_STREAK: {
    readonly seconds: number;
    readonly width: 0.015;
    readonly dots: 1.5;
};
/** What a thing may say it is made of: `object.userData.nswpMadeOf`, one of these or a function of the hit. */
export declare const MADE_OF: readonly ["concrete", "metal", "wood", "ground", "water", "glass"];
export type MadeOf = (typeof MADE_OF)[number];
/** The share of the light that comes through a scene's fog from so far off. */
export declare const throughFog: (fog: THREE.Scene["fog"], far: number) => number;
/** How wide one dot of the screen is, a metre off. */
export declare const dotAt: (camera: THREE.PerspectiveCamera, presenting: boolean) => number;
export interface BulletStreak {
    readonly mesh: THREE.Mesh;
    /** Draw it from `head` back to `tail`, in seconds of the flight. `aside` moves each point of it to where it is seen. */
    draw(shot: Shot, head: number, tail: number, camera: THREE.PerspectiveCamera, presenting: boolean, fog: THREE.Scene["fog"], aside?: (at: THREE.Vector3) => void): void;
    /** Its middle, each point with how bright it is there: for a world drawn by another engine. */
    points(): [number, number, number, number][];
    width: number;
    dispose(): void;
}
/** `color`: its edge, where whoever sent it chose one for it. */
export declare function createBulletStreak(chosen?: string): BulletStreak;
/**
 * What was struck: as the thing says (`userData.nswpMadeOf`, on it or on what it stands in), else by what its material
 * looks like and what it is called, else concrete.
 */
export declare function madeOf(hit: Pick<THREE.Intersection, "object" | "face"> & Partial<THREE.Intersection>): MadeOf;
/** At most this many marks, the oldest going first, and so many bits of dust and sparks in the air at once. */
export declare const STRIKES: {
    readonly marks: 32;
    readonly bits: 128;
};
export interface Strikes {
    /** Something struck this, going this way. Says what it was made of. */
    hit(hit: THREE.Intersection, way: THREE.Vector3): MadeOf;
    update(dt: number): void;
    readonly info: {
        marks: number;
        bits: number;
        last: MadeOf | null;
    };
    dispose(): void;
}
export declare function createStrikes(scene: THREE.Scene): Strikes;
