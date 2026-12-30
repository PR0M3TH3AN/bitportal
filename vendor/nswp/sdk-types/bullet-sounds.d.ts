/**
 * What is heard of a bullet besides its item's own sounds (protocol/17-items.md, "A bullet"): what it strikes, the crack
 * as it goes past, the case that falls, the shot from far off, and the place's answer to it. One set, the kit's, for every
 * item that sends bullets: made in the page from tones and noise (made-sound.ts), so nothing is fetched, and only once
 * somebody holds such an item. A long one is 20 ms of work, so they
 * are made ahead, a piece at a time (`BULLET_MAKING`), and one that isn't ready when it is wanted isn't heard.
 */
import type { MadeOf } from "./bullets.js";
import type { ForeignSound } from "./sound.js";
export type BulletSound = MadeOf | "past" | "case" | "case-soft" | "far" | "open" | "closed" | "switch" | "laser";
export declare const BULLET_SOUNDS: BulletSound[];
/** One of them, as plain numbers: `take` 0 or 1. */
export declare const makeBulletSound: (name: BulletSound, take: number, rate?: number) => Float32Array;
/** How long a page works at them at a time, in milliseconds, and how long it leaves between. */
export declare const BULLET_MAKING: {
    readonly ms: 1.5;
    readonly rest: 8;
};
/** The set, for one page's sound context. */
export declare function createBulletSounds(context: BaseAudioContext): {
    /** One of its two takes, not the same as the last time where both are there; null while neither is. */
    get(name: BulletSound): ForeignSound | null;
    /** Begin making them, all of them, a little at a time. */
    ready(): void;
};
