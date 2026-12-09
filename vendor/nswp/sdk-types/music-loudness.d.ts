/**
 * How loud a made part is (ITU-R BS.1770: K-weighted, gated, in LUFS) and its sample peak (dBFS), measured on the
 * visitor's device from the part itself: what `Choir` reads to bring a player's part up beside its singers (NSWP-18,
 * "Parts a world serves made"). Mono, at the part's own rate. Measured as it is fed, so a part that grows (its opening,
 * then more of it) is read once through, a slice at a time.
 */
export interface PartLoudness {
    /** Integrated loudness in LUFS; -Infinity for a part with nothing above the gate (silence). */
    lufs: number;
    /** The highest sample, in dBFS; -Infinity for silence. */
    peak: number;
}
/** A part's loudness, measured as its samples are fed (each time from where the last feed ended). */
export declare class LoudnessMeter {
    /** How many of the part's samples are measured so far. */
    fed: number;
    private readonly step;
    private readonly k;
    private readonly f;
    /** Each whole 100 ms step's sum of K-weighted squares, and the step being filled. */
    private readonly steps;
    private sum;
    private inStep;
    private top;
    readonly rate: number;
    constructor(rate: number);
    /** Measures `samples` from `fed` up to `upTo` (left out, its end). The same part each time: only longer. */
    feed(samples: Float32Array, upTo?: number): void;
    /** Measures the part's next samples, those after the ones fed so far (a window of it at a time, as it is decoded). */
    next(samples: Float32Array): void;
    private run;
    /** What is measured so far: 400 ms blocks overlapping by 75%, gated at -70 LUFS and then 10 LU under their mean. */
    get now(): PartLoudness;
}
/** A whole part's loudness and peak, at once. */
export declare function partLoudness(samples: Float32Array, rate: number): PartLoudness;
/**
 * How loud the kit plays a choir's singers, in dB on their parts as made, for a choir of twelve: made parts are near
 * full scale (-12.4 to -24.2 LUFS each), and twelve summed came into the kit's one limiter at -10.3 LUFS from mid-nave,
 * 12 LU over the place's own music and cues, pulled down 5.7 dB at the median. At -6 dB the pull is 1.4 dB and the
 * choir still comes out 5 LU over them (trials/cathedral-band-level.mjs).
 */
export declare const SINGER_LEVEL = -6;
/**
 * The kit's level for each singer of a choir of `n`, in dB: `SINGER_LEVEL` at twelve, 3 dB less for each doubling past
 * it (voices not in step sum as their powers do), never above 0: a small choir is never brought over its parts as made.
 */
export declare function singerLevel(n: number): number;
/**
 * How loud the kit plays a player's part, in LUFS: about 7 LU under a choir of twelve at `SINGER_LEVEL`. The Cathedral's
 * 48 made singers' parts measure -12.4 to -24.2 LUFS; the instruments' parts come out of their engines 20 to 30 dB under
 * that (the carols' organ -40.4), so each is brought to this from its own measure. A world sets a part's own level on
 * top (`StageLayout.levels`, `Choir.setPartLevel`).
 */
export declare const PLAYER_LOUDNESS = -17;
/** The most the kit brings a player's part up, in dB, whatever it measures: a part near silence stays near it. */
export declare const PLAYER_LEVEL_MOST = 40;
/** The kit's level for a player's part, in dB, from its loudness: to `PLAYER_LOUDNESS`; 0 for silence. */
export declare function playerLevel(l: PartLoudness): number;
