/**
 * Speech into words, with nothing said twice (docs/backlog/the-keyboard-in-vr.md, "Speak").
 *
 * The kit holds the microphone and keeps the recording; a listener only turns sound into words. So where one fails, the
 * next gets the same sound, from the end of the last words that were settled. The recording is in this page's memory
 * only, and gone once the words are there, or when the visitor calls it off.
 *
 * Sound is 16-bit, one channel, 16,000 a second everywhere here.
 */
/** How many samples there are in a second of the sound a listener is given. */
export declare const HEARD_RATE = 16000;
/** The words of one stretch of speech. The same `n` replaces its text until it is settled, and then it never changes. */
export interface HeardWords {
    n: number;
    text: string;
    settled: boolean;
    /** How many samples of the sound have been dealt with, silence too. */
    upTo: number;
}
export type HeardFailure = "busy" | "lost" | "language" | "refused" | "broken";
export type HeardEnd = {
    is: "done";
} | {
    is: "failed";
    why: HeardFailure;
};
/** A listener at work on one recording. */
export interface Listening {
    give(sound: Int16Array): void;
    /** No more sound: settle the rest, then say it is done. */
    finish(): void;
    /** Forget it all: nothing more is said of it. */
    cancel(): void;
}
/** Something that turns sound into words. It never opens a microphone. */
export interface Listener {
    /** As the visitor reads it: "this headset", "your computer". */
    name: string;
    /** Where the sound goes: nowhere, to a computer of the visitor's own, or to somebody's service. */
    stays: "here" | "yours" | "away";
    /**
     * Whether it can listen now. It opens, asks and fetches nothing to answer. Asked as the keyboard opens too, so that one
     * that has to find its computer first can begin to: "no" then, and "yes" by the time Speak is pressed.
     */
    ready(lang: string): Promise<{
        is: "yes";
    } | {
        is: "no";
        why: string;
    }>;
    start(o: {
        lang: string;
        names?: readonly string[];
        onWords(w: HeardWords): void;
        onEnd(e: HeardEnd): void;
    }): Listening;
}
/** The order they are tried in. Where the sound goes, first; a comparison on a Quest may change it. */
export declare const LISTEN_ORDER: readonly Listener["stays"][];
/** How long is waited, in ms: for `ready`, for any word of life while there is sound to work on, and after `finish`. */
export declare const LISTEN_WAITS: {
    readonly ready: 300;
    readonly silent: 4000;
    readonly settle: 10000;
};
/** The longest recording, in seconds: a little under the two minutes a listener takes. */
export declare const LISTEN_MOST_S = 118;
/** Words as they may be typed: one line, nothing hidden. */
export declare function cleanSpoken(text: string): string;
/** Sound of any rate made into 16,000 samples a second as it comes, nothing lost between two pieces. */
export declare function soundTo16k(fromRate: number): (samples: Float32Array) => Int16Array;
export interface Hearsay {
    /** More sound from the microphone. */
    give(sound: Int16Array): void;
    /** The visitor has finished speaking. */
    finish(): void;
    /** Never mind: the recording is dropped, and nothing more is said. */
    cancel(): void;
    /** After every listener failed: the same recording again, from where the settled words end. */
    again(): void;
    /** Seconds of sound kept. */
    readonly kept: number;
}
/**
 * One recording and the listeners it is given to, one after the other until its words are there. `listeners` is asked
 * each time one is needed, so that one that has come since is taken too.
 */
export declare function hearWith(o: {
    listeners(): readonly Listener[];
    lang: string;
    names?: readonly string[];
    /** Which one is at work now. */
    onListener?(l: Listener): void;
    /** Settled words, once each and in order. */
    onText(text: string): void;
    /** The words that may still change, after the settled ones. */
    onUnsettled?(text: string): void;
    /** All of it is in words; `heard` false where there were none. */
    onDone(heard: boolean): void;
    /** No listener is left. The recording is kept for `again`. */
    onFailed(why: string | null): void;
}): Hearsay;
/**
 * How a listener that takes whole clips is fed, in seconds: a clip ends at a pause of `pause` once it is `least` long,
 * and at `to` where there is none, cut where it is quietest after `from`. `most` is how long one may be worked on.
 */
export declare const CLIP_S: {
    readonly least: 1.5;
    readonly pause: 0.6;
    readonly from: 5;
    readonly to: 9;
    readonly look: 0.1;
    readonly most: 30;
    readonly alive: 1.5;
};
/** Where to cut `sound` for a clip: the middle of the quietest tenth of a second between 5 and 9 seconds. */
export declare function clipEnd(sound: Int16Array): number;
/**
 * A listener made of one that turns a whole clip into words: a Bridge, or the visitor's own computer. `transcribe` gives
 * "" for a clip with no words in it; it is never asked about two at once. Where it can't, it throws, with `why` one of
 * `HeardFailure` where it knows ("broken" where it doesn't say). `most`: seconds one clip may take, 30 where left out.
 */
export declare function clipListener(o: {
    readonly name: string;
    stays: Listener["stays"];
    ready?: Listener["ready"];
    most?: number;
    transcribe(sound: Int16Array, lang: string, names?: readonly string[]): Promise<string>;
}): Listener;
