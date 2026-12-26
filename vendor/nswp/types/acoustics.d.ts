/**
 * What a world sounds like as a room: its echo (docs/backlog/game-worlds-kit-gaps.md, "A world's acoustics"). A
 * world says it in its world.json as `acoustics.reverb`, and the kit hears everything of the place through it: its
 * cues, its music and the voices of the people in it. The visitor's own music and the menu's own sounds stay dry, and
 * the visitor may turn the echo off ("Room echo", under Sound).
 *
 *   "acoustics": { "reverb": { "decay": 4.5, "wet": 0.35, "predelay": 0.03, "tone": 5000 } }
 *
 * Nothing is fetched for it: the room's answer to a clap (its impulse) is made in the page from these few numbers
 * (`roomImpulse`), the same for every visitor.
 */
/** How a room answers: how long its echo takes to die away, how much of it is heard, and how bright it is. */
export interface Reverb {
    /** Seconds for the echo to fall by 60 dB (RT60): a living room 0.4, a hall 2, a stone cathedral 4 to 6. */
    decay: number;
    /** How much of the echo is heard beside the sound itself, from 0 (none) to 1 (as loud as the sound). */
    wet: number;
    /** Seconds before the echo begins: a large room's walls are far off. */
    predelay: number;
    /** Above this many hertz the echo is dulled, as stone and cloth take the highs. */
    tone: number;
    /**
     * How it is made. "room" (the default) plays the sound through a made answer to a clap: the truest. "network" is a
     * few delays feeding each other: cheaper on a headset's processor, and a little less smooth.
     */
    way: "room" | "network";
}
export interface Acoustics {
    reverb: Reverb | null;
}
/** The bounds of each number, and what is taken where one is left out. */
export declare const REVERB_LIMITS: {
    readonly decay: {
        readonly least: 0.1;
        readonly most: 8;
    };
    readonly wet: {
        readonly least: 0;
        readonly most: 1;
        readonly usual: 0.3;
    };
    readonly predelay: {
        readonly least: 0;
        readonly most: 0.2;
        readonly usual: 0.02;
    };
    readonly tone: {
        readonly least: 500;
        readonly most: 16000;
        readonly usual: 6000;
    };
};
/**
 * A world's `acoustics`, as the kit takes it: a reverb only where `decay` is a number, each number held to its
 * bounds (`REVERB_LIMITS`), and anything else left out. No reverb is a dry room, as every world has been.
 */
export declare function cleanAcoustics(input: unknown): Acoustics;
/**
 * What `acoustics` in a world.json gets wrong, in plain words: empty where it is right or left out. For a builder's
 * check, so a number out of bounds is said rather than quietly held to them.
 */
export declare function acousticsProblems(input: unknown): string[];
/** The longest answer to a clap that is made, in seconds: past this it is far below hearing for any decay allowed. */
export declare const IMPULSE_MOST_SECONDS = 8;
/**
 * The room's answer to a clap, for each ear: noise that dies away by 60 dB over `decay` seconds, dulled above `tone`
 * more the later it comes (as a room's air and walls take the highs), after `predelay` of silence. The two ears'
 * noise differs, so the echo is wide. Made the same from the same numbers, so every visitor hears the same room.
 * Its energy is kept to that of a single sample at full scale, so the echo is no louder than the sound that made it
 * before `wet` is applied.
 */
export declare function roomImpulse(sampleRate: number, reverb: Pick<Reverb, "decay" | "predelay" | "tone">): [Float32Array, Float32Array];
/** One ear's half of `roomImpulse` (0 left, 1 right), for a page that makes the two with a pause between. */
export declare function roomImpulseFor(ear: 0 | 1, sampleRate: number, reverb: Pick<Reverb, "decay" | "predelay" | "tone">): Float32Array;
/**
 * How long a made answer takes to fall by 60 dB, measured from its own energy (Schroeder's backward integration,
 * fitted between -5 and -35 dB and carried on to -60): to check that `roomImpulse`, or a room the page has built,
 * dies away as its `decay` says. In seconds, or null where it never falls 35 dB.
 */
export declare function measuredDecay(samples: Float32Array, sampleRate: number): number | null;
