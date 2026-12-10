import { type Kept } from "./music-keep.js";
/** A window's pre-roll: the end of the cluster before it, decoded and not played, so the decoder has settled. */
export declare const WINDOW_PRE_MS = 1000;
/** The start of the cluster after it, decoded and not played: the codec's own delay ends a decode short of its last packet. */
export declare const WINDOW_POST_MS = 100;
/** A part handed in as samples is played this long a window. */
export declare const SAMPLES_WINDOW_S = 5;
/** One window of a part: from its first sample to its last, in seconds from the work's second 0 (null: to its end). */
export interface PartWindow {
    start: number;
    end: number | null;
}
/** A window decoded: its samples, and where the window begins in them, in seconds. */
export interface DecodedWindow {
    buffer: AudioBuffer;
    skip: number;
    /** How much later than its place it is played, in seconds: the first window, where it decodes early (Chrome). */
    late?: number;
}
/** A part as a player holds it. */
export interface HeldPart {
    /** How it is held: as served (WebM), as 16-bit samples, or as float samples handed in. */
    readonly form: "webm" | "pcm16" | "float";
    /** Whether all of it is here. */
    readonly whole: boolean;
    /** The bytes it holds. */
    readonly bytes: number;
    /** Its windows that can be played now, in order: each one whose end is known, and the last once it is whole. */
    readonly windows: readonly PartWindow[];
    /** Window `i`'s samples at `rate` (`WINDOW_RATE` for a player; a part held as samples gives its own), and where in them it begins. */
    decode(i: number, rate: number): Promise<DecodedWindow>;
    /** Told each time more of it has come; returns how to stop being told. */
    listen(told: () => void): () => void;
    /** Its first window decoded now and kept while it is held, so it starts at once when its work begins. */
    prime?(): void;
}
/** Hands a performer its part (`Choir.usePart`): `makeParts` and `fetchServedParts` give each one this way. */
export interface PartTaker {
    usePart(performer: string, part: HeldPart): boolean;
}
/** Bytes to samples by the browser's own decoder, at `rate`. */
export declare function decodeAt(bytes: ArrayBuffer, rate: number): Promise<AudioBuffer>;
declare abstract class Held implements HeldPart {
    abstract readonly form: HeldPart["form"];
    abstract readonly whole: boolean;
    abstract readonly bytes: number;
    abstract readonly windows: readonly PartWindow[];
    abstract decode(i: number, rate: number): Promise<DecodedWindow>;
    private readonly told;
    listen(told: () => void): () => void;
    protected grew(): void;
}
/** A made part's WebM, as served (or kept as served, or made here as Opus): its file so far, a cluster a window. */
export declare class WebmPart extends Held {
    readonly form: "webm";
    private index;
    private upTo;
    private all;
    private playable;
    /** Its first window, decoded at `WINDOW_RATE` and lined up, kept while the part is held (`prime`). */
    private primed;
    private readonly file;
    /** `file` holds the whole part's bytes (those past `upTo` not yet come); throws where it isn't a made part. */
    constructor(file: Uint8Array, upTo?: number, whole?: boolean);
    get whole(): boolean;
    get bytes(): number;
    get windows(): readonly PartWindow[];
    /** Its bytes so far as a file a browser decodes whole (the start of it, or all). */
    get soFar(): Uint8Array;
    /** More of it has come: its bytes now checked to `upTo` (where a piece ends), and whether that is all. */
    grow(upTo: number, whole?: boolean): void;
    private place;
    /**
     * Its first window decoded now and kept while the part is held (about 1 MB), so a work begins as soon as it is asked
     * to, every part's first window ready, as when parts were held decoded whole. Once its first two clusters are here.
     */
    prime(): void;
    decode(i: number, rate: number): Promise<DecodedWindow>;
    /** Window `i` decoded as it is, the first not lined up with the second: to see that a browser decodes windows at all. */
    decodeAsIs(i: number, rate: number): Promise<DecodedWindow>;
}
/** A part as samples, a window at a time: 16-bit (made here with no Opus encoder) or float as handed in. */
export declare class SamplesPart extends Held {
    readonly whole = true;
    readonly windows: readonly PartWindow[];
    readonly form: "pcm16" | "float";
    readonly rate: number;
    private readonly samples;
    constructor(samples: Float32Array | Int16Array, rate: number);
    get bytes(): number;
    /** At its own rate whatever `rate` is asked (a buffer plays at any rate), from a little before the window to a little after. */
    decode(i: number): Promise<DecodedWindow>;
}
/** A kept part, held: Opus written as WebM, WebM as it is, 16-bit as it is. */
export declare function heldFromKept(k: Kept): HeldPart;
/**
 * A part made on this device, held small: as Opus in WebM where this browser can encode it (`kept` is what to keep of
 * it), else as 16-bit at its own rate (and kept as `compress` keeps it).
 */
export declare function holdMade(samples: Float32Array, rate: number): Promise<{
    held: HeldPart;
    kept: Kept;
}>;
/** How far ahead of the music a part's windows are decoded and placed on the clock, in seconds. */
export declare const PLAY_AHEAD_S = 4;
/** How far ahead a part handed over to another switches, in seconds: past this render's audio, so both are scheduled. */
export declare const SWITCH_AHEAD_S = 0.1;
/** How long the one fades into the other there (a part made here in a served one's place is another rendering of it). */
export declare const SWITCH_FADE_S = 0.02;
/** The rate windows are decoded at: the made parts' own, whatever the context's. */
export declare const WINDOW_RATE = 48000;
/**
 * In a context at another rate, how early each window's source starts, muted until the window's first sample, and how
 * long it runs on, muted, past its last: a source's resampler takes some music to settle, and so meets the window
 * before at one sample (measured in Chrome, Firefox and WebKit at 44.1 kHz: started at its first sample, 0.11 apart
 * there; a moment early, no more than anywhere else in the part).
 */
export declare const EARLY_S = 0.05;
/** How long a part moved on the clock (`moveTo`) dips, either side of the moment it jumps, in seconds: no click there. */
export declare const MOVE_DIP_S = 0.004;
/**
 * One performer's part played into `out` from `startAt` (the audio clock's time at the work's second 0, on a sample of
 * it), a window at a time: each decoded up to `PLAY_AHEAD_S` before it is due (`look`, asked again and again), placed
 * on the clock from its first sample to the next window's, so windows meet at one sample, and let go once played.
 */
export declare class PartPlayer {
    private readonly ctx;
    private readonly out;
    private origin;
    private now;
    constructor(ctx: BaseAudioContext, out: AudioNode, startAt: number);
    /** The audio clock's time at the work's second 0. */
    get startAt(): number;
    /**
     * Plays on from a new `startAt` (a part kept to a timeline it has slipped from: `InStep`): from a moment
     * `SWITCH_AHEAD_S` ahead, past this render's audio, every window placed is placed again on the new clock from what it
     * decoded (nothing waits on a decode), dipping for `MOVE_DIP_S` either side so the jump makes no click. Moved later, a
     * little of the music is heard again (from each window's pre-roll); moved earlier, a little is left out. Returns that
     * moment on the clock, or null when nothing sounds.
     */
    moveTo(startAt: number): number | null;
    /** The part it plays now. */
    get part(): HeldPart | null;
    /** Windows decoded and held now (placed on the clock, not yet played). */
    get held(): number;
    /**
     * Plays `part`. Given the part it plays, it looks ahead again (more of it may have come); another takes over at one
     * moment a little ahead, at the same sample, each fading over `SWITCH_FADE_S`.
     */
    play(part: HeldPart): Promise<void>;
    /** Stops at once, letting every window go. */
    stop(): void;
    /** Its next windows, from where the music is to `PLAY_AHEAD_S` ahead, each decoded and placed on the clock. */
    look(): Promise<void>;
    /**
     * A window decoded, placed on the clock: from its first sample to the next window's (the last: to the end of what
     * decoded). Where it comes late (decoded after its time), the rest of it from now on, still on the music's clock.
     */
    private place;
    /** A part's windows stopped at `at` on the clock (at once, if left out), its fade let go after. */
    private end;
}
export {};
