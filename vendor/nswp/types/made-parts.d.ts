/**
 * A work's singers' parts made once by the world's builder (`nswp music make`, protocol/18-performances.md, "Parts a
 * world serves made"), so a visitor hears the choir's own voices within seconds instead of waiting while their device
 * makes each one. Kept in `music/<work>/parts/`, one file a singer, and listed with each file's SHA-256 in
 * `music/<work>/parts.json`, beside the work's own `fetched.json`.
 *
 * Each file is WebM holding Opus, mono, 48 kHz: what every browser we serve decodes with Web Audio's own
 * `decodeAudioData` (Chrome, Edge, Firefox, and Safari from 17.4 on a Mac, an iPhone and an iPad). A device that can't
 * decode one, or gets a file that doesn't match its pin, makes that part itself, as a world without made parts does.
 */
import { type Result } from "./result.js";
export declare const MADE_PARTS_FORMAT = "nswp-made-parts/0.1";
/** The one way a part is served: WebM, Opus, mono, at the engine's own 48 kHz. */
export declare const MADE_PARTS_CODEC: {
    readonly container: "webm";
    readonly codec: "opus";
    readonly channels: 1;
    readonly rate: 48000;
};
/** The bit rate `nswp music make` uses unless told otherwise, and the range it takes. A voice at 48 kbit/s is about 0.6 MB a minute. */
export declare const MADE_PARTS_BITRATE: {
    readonly usual: 48000;
    readonly least: 24000;
    readonly most: 128000;
};
/** One singer's made part, or one instrument's. */
export interface MadePart {
    /**
     * The singer, by the work's own id for them (render.json's), as the choir knows them; for an instrument, its part's
     * id (render.json's orchestra part), which is also its one player's.
     */
    singer: string;
    /** Their section (render.json's part: S, A, T, B…), so one voice of each can be fetched first; an instrument's own id. */
    section: string;
    /** An instrument's part (the organ, a violin): left out for a singer's. A kit from before reads it as a singer's. */
    kind?: "instrument";
    /** Its file, under the work's folder: `parts/<singer>.webm`. */
    file: string;
    bytes: number;
    sha256: string;
    /** Its length in seconds, from the work's second 0. */
    seconds: number;
    /**
     * The file in pieces, each pinned, in order, their sizes adding up to `bytes` (`madePartPieceEnds`: the header and the
     * first 10 s, then each doubling the music so far): a device plays the file so far as each piece comes and is checked,
     * never a byte before. Left out, the file is fetched and checked whole before it plays. A kit from before reads only
     * the whole file's pin.
     */
    pieces?: MadePartPiece[];
}
/** One piece of a made part's file: its size and SHA-256. */
export interface MadePartPiece {
    bytes: number;
    sha256: string;
}
export interface MadeParts {
    format: typeof MADE_PARTS_FORMAT;
    /** The work's id, as its folder is named. */
    work: string;
    container: "webm";
    codec: "opus";
    channels: 1;
    rate: 48000;
    /** Bits a second each part was made at. */
    bitrate: number;
    /**
     * What they were made from: the SHA-256 of the work's render.json and data.json (as its fetched.json pins them), and
     * in `engine` the SHA-256 of the pins of the files that make its parts and no others (its Chimera engine and the
     * library's files that run it; with an orchestra, FluidSynth's and the soundfonts it names: `madeEngineOf` in the
     * CLI). `nswp music check` says when any has changed since: the parts are then stale, and are made again with
     * `nswp music make`.
     */
    from: {
        render: string;
        data: string;
        engine: string;
    };
    /** The kit that made them. */
    kit: string;
    /** In the order they are best fetched: the instruments (quick, and heard at once), then one of each section. */
    parts: MadePart[];
}
/** Reads a parts.json. Errors where a part can't be fetched and checked as it says; the player then makes every part itself. */
export declare function parseMadeParts(input: unknown): Result<MadeParts>;
/**
 * The order to fetch parts in: from the section with the fewest begun so far (so one voice of each comes first, and a
 * whole chord soonest), the nearest of it to the visitor where `distance` says, else the work's own order. Ties between
 * sections go to the work's own order of them. Asked again before each fetch, so a visitor who walks changes what comes next.
 */
export declare function nextPart<P extends {
    singer: string;
    section: string;
}>(left: readonly P[], begun: readonly P[], distance?: (singer: string) => number): P | null;
