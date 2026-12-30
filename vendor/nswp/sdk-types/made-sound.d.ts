/**
 * Sounds reckoned from sine waves and noise, with no recording in them: what bullet-sounds.ts makes the kit's own from,
 * and scripts/rifle-sounds.mjs the rifle's. Plain numbers in and out, so the same runs in a page and in Node. The same
 * seed gives the same sound.
 */
/** Noise that is the same each time: a small counting generator. From -1 to 1. */
export declare const madeNoise: (seed: number) => (() => number);
/** Something reckoned a piece at a time: each step is short, and what it comes to is there with the last. */
export type Making<T> = Generator<void, T, void>;
/** All of it now. */
export declare function madeAtOnce<T>(making: Making<T>): T;
export interface MadeSound {
    /** A pressure wave: up at once, down through nothing after `long` seconds and a little below, as an explosion's is. */
    blast(at: number, o: {
        long: number;
        gain: number;
    }): MadeSound;
    /** Noise between two pitches that comes in `rise` seconds and dies away: `fade` is the time to fall to a third. */
    noise(at: number, o: {
        from: number;
        to: number;
        fade: number;
        gain: number;
        rise?: number;
    }): MadeSound;
    /** A tone that slides from one pitch to another as it dies. */
    drop(at: number, o: {
        from: number;
        to: number;
        slide: number;
        fade: number;
        gain: number;
        rise?: number;
    }): MadeSound;
    /** Something that rings: each of its pitches with how loud and how long. */
    ring(at: number, tones: readonly (readonly [hz: number, gain: number, fade: number])[], gain?: number): MadeSound;
    /** A small hard thing struck: a few pitches that don't belong together, the higher ones gone sooner, and a click. */
    clack(at: number, o: {
        pitch: number;
        gain: number;
        fade?: number;
        dull?: number;
    }): MadeSound;
    /** One thing slid along another: noise that comes and goes, with a grain to it. */
    slide(at: number, long: number, o: {
        from: number;
        to: number;
        gain: number;
        grain?: number;
    }): MadeSound;
    /** `n` small bits falling between two times, fewer and quieter as they go. */
    crumbs(from: number, to: number, n: number, o: {
        low: number;
        high: number;
        gain: number;
        fade?: number;
        ring?: boolean;
    }): MadeSound;
    /** All of it so far heard again off something: `[seconds later, how loud, the highest pitch that comes back]` each. */
    back(echoes: readonly (readonly [number, number, number])[]): MadeSound;
    /** Everything so far pressed together, as a thing too loud for the air and the ear is: louder within, never past 1. */
    press(drive: number): MadeSound;
    /** Only what lies between two pitches stays. */
    only(from: number, to: number): MadeSound;
    /** Its loudest moment set (0 to 1), and its last hundredth of a second let down to nothing. */
    done(peak: number): Float32Array;
    /** The same, a piece at a time: for a page, which has pictures to draw meanwhile. */
    steps(peak: number): Making<Float32Array>;
}
export declare function madeSound(seconds: number, seed: number, rate?: number): MadeSound;
