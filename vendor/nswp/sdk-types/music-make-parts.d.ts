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
    codec: Kept["codec"] | null;
    /** False once the browser refused to keep a part: those are used this visit only. */
    keptHere: boolean;
}
/** Singers made at once by default: two, so the page keeps its cores for drawing (one review's rule: six at once slowed a page's frames five times over). */
export declare const WORKERS_DEFAULT = 2;
/** The most made at once whatever a world asks (more helped little past three or four, measured on one laptop). */
export declare const WORKERS_MOST = 4;
/**
 * Fetches (or makes, or reads back) every singer's part of the work, handing each to `onPart` as it is ready. Resolves
 * when all are ready. Where the world serves every part made, the music engine isn't loaded at all. Throws if a part
 * has to be made here and the library cannot be had, or a singer fails to be made.
 */
export declare function makeSingerParts(from: MakeFrom, onPart: (singer: string, samples: Float32Array, rate: number) => void, onProgress?: (p: MakeProgress) => void): Promise<void>;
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
 */
export declare function inOrder<J>(jobs: readonly J[], budget: () => number, make: (job: J) => Promise<void>): Promise<void>;
