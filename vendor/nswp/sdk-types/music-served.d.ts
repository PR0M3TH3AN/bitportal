/**
 * A work's singers' parts as its world serves them, made once by its builder (`nswp music make`; protocol/18-performances.md,
 * "Parts a world serves made"): `music/<work>/parts.json` lists each part's file with its SHA-256, and each file is WebM
 * holding Opus, which every browser we serve decodes with Web Audio's own `decodeAudioData`. A visitor hears the choir's
 * own voices as soon as each file comes, in place of waiting while their device makes it.
 *
 * Fetched a few at once, one voice of each section first (so a whole chord comes soonest), the nearest to the visitor
 * first where a world says how near each singer is, asked again before each fetch. Where parts.json pins a part in
 * pieces, it is read as it comes: each piece is checked against its own pin, and the file so far is decoded and handed
 * on, so the choir sings from a part's opening while the rest comes (never a byte before it is checked). Otherwise
 * each file is checked whole before it is used. Each is kept on the device as it came (by its hash) once the whole file
 * is checked, so a second visit fetches nothing. A part that can't be had, or isn't as pinned, or won't decode here is
 * left to be made on this device, as in a world without made parts.
 *
 * Handed to a player (`PartTaker`, a `Choir`), each part is held as it came, checked, and grows as its pieces come
 * (`WebmPart`): it is decoded a window at a time as it is played, never whole. Handed to a function, as before, each is
 * decoded: its opening so far, then whole.
 */
import { type MadeParts } from "@nswp/core";
import { type PartTaker } from "./music-windows.js";
/** A part handed on as samples: its singer, the music so far from the work's second 0, its rate, and whether it is only its opening. */
export type OnPartSamples = (singer: string, samples: Float32Array, rate: number, early?: boolean) => void;
/**
 * Files fetched at once, at least: enough to fill a phone's connection. The first round is one of every section at once
 * (up to `SERVED_AT_ONCE_MOST`), so a whole chord never waits on another part's whole file.
 */
export declare const SERVED_AT_ONCE = 3;
/** The most fetched at once, however many sections a work has. */
export declare const SERVED_AT_ONCE_MOST = 6;
export interface ServedResult {
    /** Whether the world serves made parts for this work (a parts.json that reads). */
    listed: boolean;
    /** How many parts it lists. */
    total: number;
    /** The singers whose parts came, from the world or from what this browser kept of it. */
    got: Set<string>;
    /** Of those, how many were read from what this browser kept. */
    fromKept: number;
    /** Bytes fetched now, and kept here. */
    fetchedBytes: number;
    keptBytes: number;
    /** False once the browser refused to keep a part: it is fetched again next visit. */
    keptHere: boolean;
    /** Each part that couldn't be used, and why (it is made on the device instead). */
    failed: {
        singer: string;
        why: string;
    }[];
    /** The singers whose opening was handed on before their whole file came (their parts pinned in pieces). */
    begunEarly: Set<string>;
}
/**
 * A work's list of the parts its world serves made (`music/<work>/parts.json`), asked for now: for a world to ask for
 * it beside the work's performance, and hand on as `list` (`fetchServedParts`) or `servedList` (`makeSingerParts`,
 * `makeParts`), which then ask for no list of their own. Asked for only when they are called, the list waits for the
 * performance to come first, and the first parts wait for the list: on a phone's link the Messiah's first parts were
 * asked for 1.2–1.4 s after a tap, a carol's 0.07 s (the worlds session, 2026-12-09). Resolves with the list, or null
 * where the world serves none, it doesn't read, or `signal` is aborted; never rejects.
 */
export declare function askServedList(workBase: string, o?: {
    fetch?: typeof fetch;
    signal?: AbortSignal;
}): Promise<MadeParts | null>;
/**
 * How long before something is wanted to ask for it, in seconds: for a programme, how long before the work playing ends
 * to ask for the next work's parts. At least `least`; more where the link is slow: one and a half times what `bytes`
 * take at `bytesPerSecond` (measured from a work's own fetch: `MakeProgress.fetchedBytes` over the time it took). With
 * nothing measured, or nothing to fetch, `least`.
 */
export declare function leadFor(bytes: number, bytesPerSecond: number | null | undefined, least?: number): number;
/** The bytes of a parts list's parts, of one kind where asked (a singer's, or an instrument's), as the world serves them. */
export declare function servedBytes(list: MadeParts | null | undefined, kind?: "singer" | "instrument"): number;
/**
 * Hands each served part of the work at `workBase` (its folder, ending "/") to `onPart` as it comes: a player (`Choir`:
 * its `usePart`), which holds each as it came and decodes it a window at a time; or a function, given samples. A part
 * pinned in pieces is handed on first as its opening (to a player, held as it came and growing as the rest is checked;
 * to a function, `early` true: the music so far, checked, from the work's second 0, longer each time), then whole; a part that fails after its opening was handed on is in `failed`, and is made on the device
 * like any other. Resolves once every listed part came or failed; never rejects. `distance` says how far each singer is from the visitor now, by its id.
 * `kind`: only the singers' parts, or only the instruments'; left out, every part listed. `onOpenings` is called once,
 * when each part of the first round has handed something on (its opening, or its whole file) or failed, so other
 * fetches can wait behind a first chord: at once where there is nothing to fetch, and at the latest as this resolves.
 * `signal`: once aborted, nothing more is fetched (a fetch on its way is aborted with it) and nothing more is handed
 * on, and it resolves with what came before. `list`: the work's parts list asked for already (`askServedList`), so
 * none is asked for here.
 */
export declare function fetchServedParts(workBase: string, onPart: PartTaker | OnPartSamples, o?: {
    distance?: (singer: string) => number;
    atOnce?: number;
    onEach?: (r: ServedResult) => void;
    onOpenings?: () => void;
    fetch?: typeof fetch;
    kind?: "singer" | "instrument";
    signal?: AbortSignal;
    list?: Promise<MadeParts | null>;
}): Promise<ServedResult>;
