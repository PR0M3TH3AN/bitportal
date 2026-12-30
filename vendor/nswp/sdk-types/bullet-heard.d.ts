/**
 * How a bullet's sounds reach this visitor's ears (protocol/17-items.md, "A bullet"): how loud, how dull and how late
 * each is from where it happened. The sounds themselves are the item's own, for its shot, and the kit's (bullet-sounds.ts).
 * play.ts says what happened and where; nothing here decides anything of a flight.
 */
import type { MadeOf } from "./bullets.js";
import type { ForeignSound, Sounds } from "./sound.js";
/** Metres a second. */
export declare const SOUND_SPEED = 343;
/** How near a bullet must pass to be heard passing, in metres, and how far off its shooter must be for it. */
export declare const PASSING: {
    readonly near: 5;
    readonly from: 8;
};
/** A shot is heard so far, in metres; what it strikes and the case, so far. */
export declare const SHOT_CARRIES: {
    readonly shot: 700;
    readonly strikes: 70;
    readonly case: 9;
};
/** Close by a shot is all crack and weight; from some 60 m on what is left is its thump, duller and quieter as it goes. */
export declare function shotFrom(metres: number): {
    near: number;
    far: number;
    cutoff: number;
    after: number;
};
/** Where something happened, from this visitor's ears: how far, and to which side, -1 to 1. */
export interface Heard {
    distance: number;
    pan: number;
}
export interface BulletHeard {
    /** Get the kit's own sounds ready, a little at a time: somebody holds something that sends bullets. Until then they aren't heard. */
    ready(): void;
    /**
     * A shot: the item's own sound of it, from there, or this visitor's own with null. `place`: whether the sky is over
     * whoever shot; null where the world's own echo answers.
     */
    shot(sound: ForeignSound, from: Heard | null, place: "open" | "closed" | null): void;
    /** Its case, on what lies under them. */
    falls(on: MadeOf, from: Heard | null): void;
    strikes(on: MadeOf, from: Heard): void;
    /** A bullet faster than sound went past, this near. */
    passes(from: Heard): void;
    /** The switch of the lamp or the laser in this visitor's own hand. */
    clicks(what: "switch" | "laser"): void;
    /** What was played last, for a test. */
    readonly said: string[];
}
export declare function createBulletHeard(sounds: Pick<Sounds, "playForeign" | "context">, random?: () => number): BulletHeard;
