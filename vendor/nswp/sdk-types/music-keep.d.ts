/**
 * A singer's part, kept small in the visitor's browser (a review: 188 MB of float for a choir "is too
 * much to put in someone's phone unasked"). Each part is kept once, compressed, by the archive's own key for it (the
 * hash of the singer's inputs and the engine), and nothing is kept in float form:
 *
 * - **Opus**, mono, 48 kbit/s, through the browser's WebCodecs `AudioEncoder`, where it has one: about 0.65 MB for the
 *   Doxology's 108 s, about 8 MB the choir of twelve.
 * - **16-bit, mono, 24 kHz**, where it has none: about 5.2 MB a singer, about 62 MB the choir. Plainly larger; said so.
 *
 * Where the browser refuses the space (its quota, a private window, storage turned off), the part is used for this
 * visit from memory and made again next time: `keep` says false, and a world may say so. Never an error to the visitor.
 */
export declare const KEEP_DB = "nswp-music";
/** The fallback's rate: half the engine's, a voice's range is well inside it. */
export declare const PCM_RATE = 24000;
/** A part as kept. */
export type Kept = {
    codec: "opus";
    rate: number;
    frames: number;
    description: ArrayBuffer | null;
    chunks: {
        t: number;
        d: number;
        data: ArrayBuffer;
    }[];
} | {
    codec: "pcm16";
    rate: number;
    frames: number;
    data: ArrayBuffer;
}
/** A part its world served made (`music-served.ts`), kept as it came: WebM holding Opus, read back by Web Audio. */
 | {
    codec: "webm";
    rate: number;
    frames: number;
    data: ArrayBuffer;
};
/** Its size in bytes, as kept. */
export declare const keptBytes: (k: Kept) => number;
/** 48 kHz float to 24 kHz 16-bit: each pair of samples averaged (a plain low-pass before halving), clipped. */
export declare function toPcm16(samples: Float32Array, rate: number): {
    rate: number;
    data: Int16Array;
};
/** 16-bit back to float, at its own rate (Web Audio plays a buffer at any rate). */
export declare function fromPcm16(data: Int16Array): Float32Array;
/** Whether this browser can keep a part as Opus. */
export declare function canOpus(rate: number): Promise<boolean>;
/** A part made smaller to keep: Opus where the browser can, else 16-bit at 24 kHz. */
export declare function compress(samples: Float32Array, rate: number): Promise<Kept>;
/** A kept part back to samples, at the rate it was kept at. */
export declare function expand(k: Kept): Promise<{
    samples: Float32Array;
    rate: number;
}>;
/** The part kept under `key`, or null (none kept, or no storage here). */
export declare function recall(key: string): Promise<Kept | null>;
/** Keeps a part; false where the browser refused the space (then it is used from memory this visit only). */
export declare function keep(key: string, k: Kept): Promise<boolean>;
/** Forgets every kept part (a line by the stage: "Forget this music"). */
export declare function forgetAll(): Promise<void>;
