/**
 * Feeling in what a character says, one way for every voice (D88; moved from nswp-agents' `src/mood.ts`, its
 * instructions for minds and its list of ElevenLabs models left there).
 *
 * A model writes a cue in square brackets before the words it colours:
 * "[laughs] You found me." The cues are a short list taken from ElevenLabs'
 * own audio tags (Eleven v3 and v4), so a voice that reads them is handed
 * them as they are. Every other voice is handed the words alone, and may
 * take what the cue means as a few dials (faster, higher, softer). A body
 * that speaks in sounds (a dog) takes its sounds from them.
 *
 * Only the cues on the list pass. A bracket a model makes up is dropped, so
 * nothing it writes can ask a voice for a sound effect no one chose
 * ("[explosion]"). The list is fixed here, whatever a model or a world
 * asks: a world's own set of sounds answers these cues and never adds one.
 */
/** Every emoji in a text, each as a person sees one. */
export declare function emojiIn(text: string): string[];
export type CueKind = "feeling" | "delivery" | "sound";
/** The cues, each with what it does to a voice that cannot read it. */
export declare const CUES: Readonly<Record<string, {
    kind: CueKind;
    /** Times the pace. */
    rate: number;
    /** Times the pitch. */
    pitch: number;
    /** Times the loudness. */
    volume: number;
}>>;
/** The cue a bracket names, if it is on the list. */
export declare function cueOf(word: string): string | null;
/** A line as a model wrote it, in the order its cues and words come. */
export interface Colored {
    /** The words alone, cues taken out. */
    words: string;
    /** The cues on the list, in order. */
    cues: string[];
    /** The text with only listed cues kept, each as "[name]": for a voice that reads them. */
    tagged: string;
    /** The emoji it wrote, in order, at most one a sentence: shown on a face screen, never said (D129). */
    faces: string[];
}
/** Reads a line's cues: those on the list kept, the rest dropped. */
export declare function colorOf(text: string): Colored;
/**
 * The face a line shows (D129): the first emoji it wrote, else its last
 * feeling or sound cue (the face ids are the cue names), else none. A
 * pause shows no face of its own.
 */
export declare function faceOf(c: Pick<Colored, "faces" | "cues">): string | null;
/** The dials a line's cues set for a voice that cannot read them: each a product, kept modest. */
export declare function moodDials(cues: readonly string[]): {
    rate: number;
    pitch: number;
    volume: number;
};
