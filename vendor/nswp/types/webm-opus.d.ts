/**
 * Opus packets, as a browser's WebCodecs `AudioEncoder` hands them out, into one WebM file (Matroska's subset for the
 * web): what `nswp music make` writes for each singer, and what every browser we serve decodes with Web Audio's own
 * `decodeAudioData`. Only what that needs: the header, the one audio track (with its Opus head, codec delay and
 * pre-roll, so a decoder trims the encoder's own delay and a part starts at the work's second 0), its length, and the
 * packets in clusters of at most five seconds. A visitor's device writes a part it made itself the same way, to hold
 * it small while it plays (SDK `music-windows.ts`). No cues: a player reads its clusters itself (`madePartIndex`) and decodes
 * them a few at a time (`madePartWindow`).
 */
/** One Opus packet: its start in microseconds from the work's second 0, and its bytes. */
export interface OpusPacket {
    timestamp: number;
    data: Uint8Array;
}
export interface OpusTrack {
    /** The Opus head (RFC 7845, "OpusHead"), as the encoder gave it; else one is written for mono at 48 kHz. */
    head?: Uint8Array | null;
    channels: number;
    rate: number;
    /** The part's length in samples at `rate`, for the file's stated duration. */
    frames: number;
    packets: OpusPacket[];
    /** Who wrote it, in the file's own header. */
    writer?: string;
}
/** Samples a libopus encoder delays its output by at 48 kHz (6.5 ms), where the encoder gave no head of its own. */
export declare const OPUS_PRE_SKIP = 312;
/** An element's size, in EBML's own variable-length form, as short as it can be. */
export declare function vint(n: number): Uint8Array;
/** The Opus head for `channels` at `rate`: version 1, the usual pre-skip, no gain, one stream (mapping family 0). */
export declare function opusHead(channels: number, rate: number, preSkip?: number): Uint8Array;
/** The pre-skip an Opus head says, in samples at 48 kHz. */
export declare const preSkipOf: (head: Uint8Array) => number;
/** The track as a WebM file. */
export declare function webmOpus(track: OpusTrack): Uint8Array;
