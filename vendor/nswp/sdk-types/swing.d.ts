/**
 * What is held, swung, in a headset (docs/plans/intent-in-every-mode.md, step 4): a strike is the held thing meeting
 * a shape of the world fast enough to be one, and how hard is its speed where it met; a block is holding it across
 * the front of the body. By the body, with no help: nothing is aimed or sped up for the visitor.
 *
 * Plain arithmetic, tested without a headset: where the head is and which way it faces, where the held thing's middle
 * is and which way its length runs.
 */
/** Slower than this where it meets, metres a second, it is a touch, not a strike. */
export declare const STRIKE_LEAST = 1;
/** One strike on one thing at most this often, in seconds: a swing through it is one strike, not a run of them. */
export declare const STRIKE_AGAIN = 0.3;
/** How far from straight across a held thing's length may run and still block, in radians (30 degrees). */
export declare const BLOCK_ACROSS: number;
/** Where a block is held: this near in front of the eyes, and between these depths below them, in metres. */
export declare const BLOCK_AHEAD: {
    least: number;
    most: number;
};
export declare const BLOCK_BELOW: {
    least: number;
    most: number;
};
type V3 = readonly [number, number, number];
/**
 * Whether a held thing is held across the front of the body: its middle in front of the eyes, below them and not far
 * off, and its length running across, near level: at right angles to the way the head faces, within `BLOCK_ACROSS`.
 * `facing` is the way the head faces, any length; only its level part counts.
 */
export declare function isBlocking(eyes: V3, facing: V3, middle: V3, length: V3): boolean;
/** A strike: what was met, where, and how hard (the held thing's speed there, metres a second, and its way). */
export interface Strike {
    at: [number, number, number];
    speed: number;
    velocity: [number, number, number];
}
/**
 * A strike from where a held thing's middle was and is, over `dt` seconds (by the clock), meeting something at `hit`:
 * a strike if it was going at least `STRIKE_LEAST`, else nothing.
 */
export declare function strikeOf(from: V3, to: V3, dt: number, hit: V3): Strike | null;
export {};
