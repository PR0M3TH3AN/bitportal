/**
 * A STAND-IN VOICE for each singer (the owner: "stems now, live later"): until a work's stems are rendered by
 * the archive's own Chimera, each singer is heard through a small formant voice in the page's Web Audio, singing its
 * own notes on its own vowels, from where it stands. It is cheap (an oscillator, three filters, a gain and a panner a
 * singer) and plainly a stand-in: a stem, when there is one, takes its place with nothing else changing.
 *
 * The schedule (which pitch and vowel, when) is pure and tested; `StandInVoice` only plays it.
 */
import type { Performer } from "./music-performance.js";
import { type Acoustics } from "./music-acoustics.js";
/** A vowel's first three formants (Hz), for an adult male voice; a higher voice scales them (`FORMANT_SCALE`). */
export declare const FORMANTS: Record<string, readonly [number, number, number]>;
/** By part: sopranos and altos' formants sit higher than tenors' and basses'. */
export declare const FORMANT_SCALE: Record<string, number>;
/** A vowel's formants: its first letter that has some; ə where none does. */
export declare function formantsOf(ipa: string, scale?: number): [number, number, number];
export declare const midiHz: (m: number) => number;
export interface SungNote {
    start: number;
    end: number;
    hz: number;
    formants: [number, number, number];
}
/** What a singer sings, from `from` seconds on: each note with its pitch and the formants of the vowel it is on. */
export declare function sungNotes(f: Performer, scale?: number, from?: number): SungNote[];
/**
 * One singer's stand-in, in the page's audio: plays `notes` from `startAt` (the audio clock's time the performance's
 * second 0 falls at), at the position given, heard from the listener's place (a headset's in VR).
 */
export declare class StandInVoice {
    private readonly ctx;
    readonly panner: PannerNode;
    private readonly osc;
    private readonly gain;
    private readonly bands;
    constructor(ctx: BaseAudioContext, out: AudioNode, o?: {
        hrtf?: boolean;
        room?: Acoustics;
    });
    at(x: number, y: number, z: number): void;
    /** Schedules each note: its pitch, its vowel's formants, its gain in and out. Notes already past are left out. */
    play(notes: readonly SungNote[], startAt: number): void;
    /** Silent at once, and every scheduled note dropped. */
    stop(): void;
    dispose(): void;
}
