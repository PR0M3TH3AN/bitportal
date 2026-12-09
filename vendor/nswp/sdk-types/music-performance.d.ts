/**
 * A performance, as NSWP-18 describes it (protocol/18-performances.md): what agents perform from. Its shape and its
 * reader are @nswp/core's (`parsePerformance`); here, reading a performer at a moment.
 * Times are seconds from the performance's start.
 */
import type { Performance, PerformanceNote, PerformancePart, PerformancePerformer, PerformanceSyllable, PerformanceTimeline } from "@nswp/core";
export type { Performance };
export type Note = PerformanceNote;
export type Syllable = PerformanceSyllable;
export type Performer = PerformancePerformer;
export type Part = PerformancePart;
export type Timeline = PerformanceTimeline;
/** The index of the last item whose start is at or before `t` (items in order of start), or -1. */
export declare function lastAtOrBefore<T>(items: readonly T[], start: (x: T) => number, t: number): number;
/**
 * Where the music is at `t`: the bar (from 1), the beat in it (from 1), and how far through that beat (0 to 1). A bar
 * has its own beats where the timeline gives each bar's (`barBeats`: an unmetered work's), else `beatsPerBar`.
 */
export declare function beatAt(tl: Timeline, t: number): {
    bar: number;
    beat: number;
    phase: number;
};
/** What a performer is doing at `t`: the note sounding (or none), its syllable and vowel, and its breath. */
export interface Doing {
    /** The note sounding, or null in a rest. */
    note: Note | null;
    /** How far through it (0 to 1). */
    through: number;
    syllable: Syllable | null;
    /**
     * The breath before the next phrase, 0 to 1: rising through the last BREATH_S seconds of a rest that comes before a
     * note (a singer's chest and shoulders lift; a wind player's too), 0 while it sounds.
     */
    breath: number;
    /** Seconds to the next note's start, or Infinity after the last. */
    next: number;
}
/** How long before a note a breath is taken, at most (seconds). */
export declare const BREATH_S = 0.6;
export declare function doingAt(f: Performer, t: number): Doing;
/** Every note sounding at `t` (an instrument may hold several: a chord), looking back at most `within` seconds. */
export declare function soundingAt(f: Performer, t: number, within?: number): Note[];
