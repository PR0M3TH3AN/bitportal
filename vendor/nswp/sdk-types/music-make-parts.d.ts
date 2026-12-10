/**
 * Each singer's own part: fetched where the world serves it made (`music-served.ts`, `nswp music make`), else made on
 * the visitor's device from the score (the owner of the archive: "generate the parts then
 * play them from cache"), by the Thesaurus Musicae Sacrae's own render library and Chimera notes engine, served from
 * the world's own site (the kit's `music/kit/`, packages/sdk/assets/music/, with their provenance).
 *
 * Only the singers are made, one by one in the library's own workers, with the library's own input for each; not its
 * mix (the choir places each singer itself) and not its own keeping (it would keep 15.7 MB of float a singer). Each
 * part is handed to the choir as soon as it is made, then kept small in our own store (`keep.ts`: Opus, or 16-bit at
 * 24 kHz), by the archive's own key for it (the hash of the singer's inputs and the engine). A second hearing reads
 * every kept part at once. Where the browser refuses the space, the part is used this visit and made again next time.
 *
 * The library is the owner's own code, read before it runs (provenance.json lists every line that reaches outside a
 * file). It is loaded by address at run time from the world, not bundled. Its internals used here (`_ctx`, `_input`,
 * `_chimeraModule`, `choirParts`) are its own names at the hash in provenance.json.
 */
import { type Kept } from "./music-keep.js";
import type { MadeParts } from "@nswp/core";
import { type OnPartSamples } from "./music-served.js";
import { type PartTaker } from "./music-windows.js";
/** Where the library and its engine are served in the world, and where a work's files are. */
export interface MakeFrom {
    /** The library's renderer, e.g. "/music/kit/render/renderer.js"; its other files beside it. */
    library: string;
    /** The engines' folder, e.g. "/music/kit/engine/". */
    engineBase: string;
    /** The work's folder, holding its render.json and data.json, e.g. "/music/<work>/". */
    workBase: string;
    /**
     * How many singers may be made at once, asked again and again as it goes (making all twelve
     * with six workers slowed a page's frames five times over, a visitor who could not walk). A number, or a function a
     * world answers from where the visitor is: more while they only watch by the stage, none while they fight. Left
     * out: `WORKERS_DEFAULT`. At 0 nothing new is begun until it rises again; a singer begun finishes.
     */
    workers?: number | (() => number);
    /**
     * How far each singer is from the visitor now, by its id (`Choir.distanceTo`): of the parts the world serves made,
     * the nearest of each section are fetched first. Asked before each fetch.
     */
    distance?: (singer: string) => number;
    /** Whether to fetch the parts the world serves made (`music/<work>/parts.json`) before making any here. Left out: yes. */
    served?: boolean;
    /**
     * The work's parts list, asked for already (`askServedList`, beside the work's performance): no list is asked for
     * again, and the first parts are asked for at once. Left out: asked for when called.
     */
    servedList?: Promise<MadeParts | null>;
}
export interface MakeProgress {
    /** Singers ready so far (read from what is kept, or made now), and in all. */
    made: number;
    total: number;
    /** How many were read from what this browser kept of those it made. */
    fromKept: number;
    /** How many came made from the world (fetched now, or kept here from an earlier visit's fetch). */
    fromWorld: number;
    /** The bytes kept for this work in this browser, and how (as the world served it, Opus, or 16-bit where there is no Opus encoder). */
    keptBytes: number;
    /**
     * The bytes of whole parts fetched from the world by this call (none read back from what was kept): over the time
     * since it was called, how fast the visitor's link brings a work's parts (`leadFor`).
     */
    fetchedBytes: number;
    codec: Kept["codec"] | null;
    /** False once the browser refused to keep a part: those are used this visit only. */
    keptHere: boolean;
}
/** Singers made at once by default: two, so the page keeps its cores for drawing (one review's rule: six at once slowed a page's frames five times over). */
export declare const WORKERS_DEFAULT = 2;
/** The most made at once whatever a world asks (more helped little past three or four, measured on one laptop). */
export declare const WORKERS_MOST = 4;
/**
 * Fetches (or makes, or reads back) every singer's part of the work, handing each to `onPart` as it is ready: a player
 * (pass the `Choir` itself: its `usePart`), which holds each small and decodes it a window at a time; or a function, given
 * samples (a part the world pins in pieces first as its opening so far, `early`, then whole). Resolves
 * when all are ready. Where the world serves every part made, the music engine isn't loaded at all. Throws if a part
 * has to be made here and the library cannot be had, or a singer fails to be made. `o.onOpenings`: called once, when
 * the first round of served parts has each handed on its opening (or failed), or at once where none are fetched
 * (`fetchServedParts`). `o.beforeMaking`: awaited before any singer is made on this device. `o.signal`: once
 * aborted (a choir let go, a visitor gone), nothing more is fetched (a fetch on its way is aborted with it), read back,
 * begun or decoded, no part is handed on, the singers being made are stopped, and it rejects with the signal's reason.
 */
export declare function makeSingerParts(from: MakeFrom, onPart: PartTaker | OnPartSamples, onProgress?: (p: MakeProgress) => void, o?: {
    onOpenings?: () => void;
    beforeMaking?: () => Promise<void>;
    signal?: AbortSignal;
}): Promise<void>;
/** Where a work's parts come from, for `makeParts`. */
export interface MakePartsFrom extends MakeFrom {
    /**
     * The work's instrument parts, by id (`Choir.players`). Told, a world that serves them all made loads no engine for
     * them, and one with none asks for none; left out, the library is opened to find them where not all are served.
     */
    instruments?: readonly string[];
}
/** `makeParts`' progress: the singers', as `makeSingerParts` says it, and the players'. */
export interface MakePartsProgress extends MakeProgress {
    players: {
        made: number;
        total: number;
    };
}
/**
 * Every part of the work, its singers' (`makeSingerParts`) and its instruments', each handed to `onPart` by its
 * performer's id as it is ready (pass the `Choir` itself, which holds each small; or a function, given samples): fetched where the world serves it made, else read back from what
 * this browser kept, else made here. The instruments' served parts are fetched once the singers' first round has its
 * openings (one voice of every section), so the first chord never waits on a player's file; an instrument made here
 * is made before any singer is (quick, and heard at once: the organ under a carol). An instrument part that can't be
 * had is said (rejected) only once the singers are done: they are never held up by it. `o.signal`: once aborted (a
 * work let go), the singers' parts are stopped as `makeSingerParts` stops them, no player's part is fetched further or
 * made, nothing more is handed on, and it rejects with the signal's reason.
 */
export declare function makeParts(from: MakePartsFrom, onPart: PartTaker | OnPartSamples, onProgress?: (p: MakePartsProgress) => void, o?: {
    signal?: AbortSignal;
}): Promise<void>;
/**
 * The singers in the order they are made: the first of each section, then the second of each, and so on, the sections
 * in the work's own order (S1 A1 T1 B1 S2 A2 …). A section with fewer singers is left out of the rounds it has none for.
 */
export declare function sectionsFirst<P extends {
    singerList: readonly unknown[];
}>(parts: readonly P[]): {
    part: P;
    singer: P["singerList"][number];
}[];
/**
 * Runs `make` on each job, beginning them strictly in the list's order, never more at once than `budget()` says (asked
 * again as each ends, and every half second while one waits, so a budget that rises lets more begin, and one at 0
 * holds every job not yet begun). Resolves when all have ended; rejects with the first failure, beginning no more.
 * `signal`: once aborted, it begins no more and rejects with its reason at once, even while every job waits on a budget
 * of 0; a job begun is left to its own end (`make` says what aborting does to it).
 */
export declare function inOrder<J>(jobs: readonly J[], budget: () => number, make: (job: J) => Promise<void>, signal?: AbortSignal): Promise<void>;
