/**
 * A performance (protocol/18-performances.md, NSWP-18): what agents perform from. Each performer's own line, a
 * singer's words with the vowel each syllable is sung on, where the beats fall, how loud each part is. Times are
 * seconds from the performance's start. This reads one and says, in stable codes, what is wrong with it; a world's
 * performers (nswp-sdk/music) perform only one that reads.
 */
import { type Result } from "./result.js";
/** This format's name and version, as a performance file says it. */
export declare const PERFORMANCE_FORMAT = "nswp-performance/0.1";
/** The name the agents' playground first wrote: read as this one, with a warning to rename it. */
export declare const PERFORMANCE_FORMAT_FIRST = "nswp-agents/performance/0.1";
/** The longest a performance may be, in seconds. */
export declare const PERFORMANCE_SECONDS_MOST: number;
/** A note: when it starts, how long it lasts (seconds), and its pitch (MIDI, 0 to 127; 60 is middle C). */
export type PerformanceNote = readonly [start: number, length: number, midi: number];
export interface PerformanceSyllable {
    text: string;
    /** The vowel it is sung on, in IPA. */
    vowel: string;
    start: number;
    end: number;
    wordEnd: boolean;
    phraseEnd: boolean;
    /** 0 none, 1 primary, 2 secondary. */
    stress?: number;
}
export interface PerformancePerformer {
    id: string;
    notes: readonly PerformanceNote[];
    syllables: readonly PerformanceSyllable[];
    seed?: number;
    stem?: {
        file: string;
        sha256: string;
    };
    /**
     * The performer rests the whole work, and says so: no notes, and nothing missing. Without it, a performer with no notes
     * (or a singer with notes and no words) is taken for a fault (`unheardPerformers`, `nswp music check`).
     */
    rests?: true;
}
export interface PerformancePart {
    id: string;
    label: string;
    kind: "singer" | "instrument";
    sound: string;
    performers: readonly PerformancePerformer[];
    /** `[second, level]`, the level 0 to 1, 0.8 its usual loudness. */
    dynamics?: readonly (readonly [second: number, level: number])[];
}
export interface PerformanceTimeline {
    /** The beats in every bar, for a metered work; null for one with no fixed bar length, whose `barBeats` say. */
    beatsPerBar: number | null;
    /** Where each bar starts, in seconds from the work's start. */
    barStarts: readonly number[];
    /**
     * The beats in each bar, one to each of `barStarts`: an unmetered work's (plainchant's, a free recitative's), or a
     * metered work's whose bars aren't all as long. Left out, every bar has `beatsPerBar`.
     */
    barBeats?: readonly number[];
    tempo: readonly (readonly [beat: number, second: number, secondsPerBeat: number])[];
}
export interface Performance {
    format: string;
    work: {
        id: string;
        title: string;
        composer: string;
        credits: readonly {
            role: string;
            title: string;
            license: string;
        }[];
    };
    seconds: number;
    timeline: PerformanceTimeline;
    parts: readonly PerformancePart[];
}
/**
 * Reads a performance. Errors (it is not performed): not an object; a format it isn't; no length, or one past four
 * hours; no timeline to beat by (no tempo, or neither beats to a bar nor each bar's beats); no parts; a part that is neither a singer's nor an instrument's, or has no id; a
 * performer's id twice; a note out of order, with no length, or no pitch; a syllable with no words or out of time;
 * an instrument with syllables; a performer that says it rests and has notes. Warnings (it is performed as read): the first format name; a field this version
 * doesn't know; dynamics outside 0 to 1 or out of order (that point dropped); a stress that isn't 0, 1 or 2 (none).
 */
export declare function parsePerformance(input: unknown): Result<Performance>;
/**
 * The performers of a performance nobody would hear or see perform, where nothing says they rest
 * (docs/backlog/music-check-refuses-silent-singers.md: three of the Cathedral's carols went live with every singer at no
 * notes and no syllables; they sang from their served parts, and no face ever moved): a performer with no notes, and a
 * singer with notes and no words. A performer that rests the whole work says `"rests": true`, and isn't one.
 */
export declare function unheardPerformers(perf: Performance): {
    part: string;
    performer: string;
    why: "no_notes" | "no_syllables";
}[];
