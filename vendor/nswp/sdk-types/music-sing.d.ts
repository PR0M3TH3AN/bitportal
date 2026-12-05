/**
 * SINGING, as a body shows it: from what a singer is doing at a moment (its note, the vowel it holds, its
 * breath; `doingAt`) and where the music is (`beatAt`), how its body moves. Pure: a pose, not a rig. Any body may take
 * it; the Docent's is in `singer-body.ts`.
 *
 * - Its FACE shows the vowel it holds. The Docent has no mouth, only its eye's screen, and the artist's faces have
 *   none for vowels yet, so the nearest of its faces stands in, by the vowel's shape: open (a), rounded (o, u),
 *   spread (i, e), or neutral (the rest). Between phrases it shows `music`. A world with vowel faces of its own names
 *   them in `VOWEL_FACES`, and nothing else changes.
 * - Its BREATH lifts its chest and shoulders before each phrase (0 to 1, from `doingAt`).
 * - It SWAYS on the beat, a little, more on the bar's first beat, and is still in a long rest.
 */
import { type Doing, type Performer } from "./music-performance.js";
export type VowelShape = "open" | "rounded" | "spread" | "neutral";
/** The shape of a vowel, from its IPA (its first letter that is a vowel; a diphthong by where it starts). */
export declare function vowelShape(ipa: string): VowelShape;
/** The Docent's faces (its artist's, `docent-faces.json`) standing in for each vowel shape, until vowel faces are drawn. */
export declare const VOWEL_FACES: Record<VowelShape | "rest", string>;
export interface SingerPose {
    /** The face to show now. */
    face: string;
    /** How far its chest and shoulders are lifted by breath, 0 to 1. */
    breath: number;
    /** Its sway, in radians, side to side (+ to its right). */
    sway: number;
    /** How far its head nods with the beat, in radians (+ down). */
    nod: number;
}
/** How far a singer sways at most (radians), and nods. */
export declare const SWAY_MOST = 0.06;
export declare const NOD_MOST = 0.05;
/**
 * A singer's pose at a moment. `beat` from `beatAt`; `loud` its part's loudness from 0 to 1 (1 when not known).
 * `side` (+1 or −1) alternates neighbours' sway, so a row does not move as one.
 */
export declare function singerPose(d: Doing, beat: {
    beat: number;
    phase: number;
}, loud?: number, side?: number): SingerPose;
/**
 * HOW MUCH THE MUSIC ASKS of a singer at a moment (the owner: "if they are singing a higher or louder note the
 * move in a way that a human would. Also we need some arm movement ... driven by the performance. Not scripted").
 * Read from the score, as a singer feels it:
 * - **height**: where the note sits in this singer's own range (0 its lowest, 1 its highest), not in absolute pitch;
 * - **loud**: the part's dynamics at that moment (0.8 its usual level), where the archive gives a curve;
 * - **stress**: a stressed syllable is leant on;
 * - **climax**: the highest note of its phrase;
 * - **long**: a held note (over half a second) swells and settles through its length.
 * `intensity` (0 to 1) is these together; `swell` (0 to 1) rises and falls through a held note.
 */
export interface Expression {
    height: number;
    loud: number;
    stress: number;
    climax: number;
    long: number;
    intensity: number;
    swell: number;
}
/** The part's level at `t` from its dynamics curve (straight between its points); 0.8 where it has none. */
export declare function loudAt(dynamics: readonly (readonly [number, number])[] | undefined, t: number): number;
export declare function expressionAt(f: Performer, d: Doing, t: number, dynamics?: readonly (readonly [number, number])[]): Expression;
/** A singer's own way (from its seed): how much it moves (0.6 to 1.4) and when in the beat (a phase), never the same as its neighbour's. */
export declare function temperament(seed?: number): {
    scale: number;
    phase: number;
};
/** The body's part of the expression: chin, lean, and where the hands are (in the body's own metres, +z its front). */
export interface Gesture {
    /** Chin up (radians; negative down): higher notes lift it. */
    lift: number;
    /** Leaning in (radians forward): more as the music asks more. */
    lean: number;
    /** The hands: clasped before the waist at rest; on a climax they rise and open a little. 0 to 1 each. */
    raise: number;
    open: number;
}
export declare const LIFT_MOST = 0.14;
export declare const LEAN_MOST = 0.06;
export declare function gesture(e: Expression, temper: {
    scale: number;
}): Gesture;
