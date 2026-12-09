/**
 * A made part in pieces (protocol/18-performances.md, "Parts a world serves made"): where `nswp music make` cuts a
 * part's WebM so a visitor's device can play its opening before the rest has come, and the file so far as a browser
 * decodes it.
 *
 * A piece ends only where a cluster ends (`webm-opus.ts` writes one every five seconds), so the file up to any piece's
 * end is the header and whole clusters. Its first piece holds the header and the first `MADE_PART_FIRST_PIECE_S`
 * seconds; each piece after it doubles the music so far, to the end. Each is pinned with its own SHA-256 in parts.json,
 * so nothing is played before it is checked.
 */
/** The first piece's music, in seconds: enough to begin on while the next comes. */
export declare const MADE_PART_FIRST_PIECE_S = 10;
/** The most pieces a part is cut into (doubling from 10 s, 4 hours is 12). */
export declare const MADE_PART_MOST_PIECES = 24;
/**
 * Where to cut a part's file: the end of each piece, in bytes, the last the file's own end. The first piece ends with
 * the first cluster that reaches `firstSeconds`; each after it ends with the first cluster that reaches twice the music
 * before it. One piece (the whole file) where the file isn't the WebM `nswp music make` writes, or is too short to cut.
 */
export declare function madePartPieceEnds(file: Uint8Array, firstSeconds?: number): number[];
/**
 * The file so far (its first bytes, ending where a piece ends) as a browser decodes it whole: the Segment's size said
 * unknown, so it ends where the bytes do, and the work's whole length left out, so a decoder gives only what is here.
 * Null where the bytes aren't the WebM `nswp music make` writes.
 */
export declare function madePartSoFar(head: Uint8Array): Uint8Array | null;
/** A made part's clusters so far, for decoding it a window at a time (`madePartWindow`). */
export interface MadePartIndex {
    /** The header a decoder needs before any cluster: the Segment's size unknown, the work's length left out. */
    header: Uint8Array;
    /** Each whole cluster so far: where its bytes are, and its start in milliseconds from the work's second 0. */
    clusters: {
        at: number;
        end: number;
        ms: number;
    }[];
}
/**
 * The header and whole clusters of a made part's first bytes (all of it, or its file so far, ending where a piece ends):
 * null where they aren't the WebM `nswp music make` writes (a cluster with no time of its own first, or a timescale
 * other than a millisecond's).
 */
export declare function madePartIndex(soFar: Uint8Array): MadePartIndex | null;
/**
 * Cluster `i` of a made part as a file a browser decodes on its own, sample for sample as the whole file decodes there:
 * the header, the last `preMs` of the cluster before it (Opus's decoder takes some music to settle, and the codec's
 * delay is trimmed from the file's first sample, so the decode begins `skip` seconds before cluster `i`), the cluster,
 * and the first `postMs` of the one after (the codec's delay ends a decode a few milliseconds short of its last
 * packet's end). The first window, at the file's own start, has no pre-roll: Chrome trims the codec delay there as 7 ms
 * where it is 6.5 (NSWP-18), so it decodes 24 samples earlier than the others; a player lines it up with the next
 * (`WebmPart` in the SDK). With `ownMs`, only that much of cluster `i` and nothing after: a short decode, to line the
 * first window up by. Null where the part isn't as `nswp music make` writes it.
 */
export declare function madePartWindow(file: Uint8Array, index: MadePartIndex, i: number, o: {
    preMs: number;
    postMs: number;
    ownMs?: number;
}): {
    bytes: Uint8Array;
    skip: number;
} | null;
