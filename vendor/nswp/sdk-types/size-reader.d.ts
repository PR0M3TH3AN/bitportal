/**
 * Reading a visitor's size in a headset, without asking them to pose (docs/plans/docent-figure.md, phase 2, "Reading a
 * player's size"). It reads only what a headset already gives the page: where the head is and which way it turns,
 * and where the hands are. Nothing here draws anything, and nothing is sent: what to do with a reading is the
 * caller's (presence.ts says it to the room and keeps it, where "Drawn at my own size" is on).
 *
 * - **The eye height:** the head's height above the floor, counted only while it is upright (pitched within 25°,
 *   rolled within 15°) and steady (rising or falling under 0.1 m a second), as people stand at ease. The 90th
 *   percentile of the last minute of those, in 1 cm steps: a crouch or a look at the floor doesn't shrink anyone, and
 *   a moment on tiptoe doesn't grow them.
 * - **The reach:** from where a shoulder would be (placed from the head as the Docent's are from its eye) to where
 *   the hand is held, which is where the Docent's wrist goes. The 95th percentile over the visit: it never shrinks, as people reach out often
 *   and rarely all the way. Until a longer one is seen, a person's proportion of their eye height.
 * - **Seated:** a reach long for how low the head is (over 0.42 of the eye height; a standing person's is about
 *   0.35) is someone seated. Their standing eye is then taken from their reach.
 *
 * The first reading comes after 5 seconds of samples. After it, a change is said only past 3 cm, and no oftener than
 * once in 5 seconds: their Docent never jumps each time the estimate moves.
 */
import type { PlayerSize } from "@nswp/core";
/** How a reader reads, as the plan has it: here so that tests can say them in one place. */
export declare const SIZE_READING: {
    /** Upright and steady enough to count. */
    readonly pitch: 25;
    readonly roll: 15;
    readonly steady: 0.1;
    /** How long the eye's samples are kept, and how many a second are kept. */
    readonly windowSeconds: 60;
    readonly perSecond: 10;
    /** The first reading, after so many seconds of samples. */
    readonly firstSeconds: 5;
    /** The percentiles read. */
    readonly eyeAt: 0.9;
    readonly reachAt: 0.95;
    /** A person's reach is about this share of their eye height (0.33 of their height, their eye 0.936 of it). */
    readonly proportion: 0.353;
    /** A reach over this share of the eye height is someone seated. */
    readonly seated: 0.42;
    /**
     * Where a shoulder is, from the eye: down and to the side, as shares of the eye height. As the Docent's own sit at
     * the eye height worlds stand people at (0.36 m down and 0.28 m out of 1.6), so that the reach read is the arm its
     * Docent needs: measured from the shoulders of a person it would be wider, and a Docent's hand held all the way
     * out fell short of the visitor's (the trial, 2026-11-30: 7 to 13 cm).
     */
    readonly shoulderDown: 0.23;
    readonly shoulderOut: 0.17;
    /** From where the hand is held back to the wrist, in metres: none, as the Docent puts its wrist where the hand is held. */
    readonly wrist: 0;
    /** A change smaller than this is not said, and none oftener than this. */
    readonly changeMetres: 0.03;
    readonly changeSeconds: 5;
};
export interface SizeReader {
    /**
     * One frame in a headset, `dt` seconds after the last. `eye` is the head's height above the floor its visitor stands
     * on; `head` where it is and `turn` which way it faces, as a quaternion [x, y, z, w]; `hands` where each hand's grip
     * is ([left, right], null where it isn't tracked), all in the same space as `head`.
     */
    sample(eye: number, head: readonly [number, number, number], turn: readonly [number, number, number, number], hands: readonly ([number, number, number] | null)[], dt: number): void;
    /** The size read so far, or what it began from; null until there is either. */
    readonly size: PlayerSize | null;
    /** Called with each change worth saying. Returns how to stop. */
    onChange(fn: (size: PlayerSize) => void): () => void;
}
/** Start reading. `from`: a size kept or carried, said from the first moment and replaced once a reading differs. */
export declare function createSizeReader(from?: PlayerSize | null): SizeReader;
