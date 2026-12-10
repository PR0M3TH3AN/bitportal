/**
 * Wavlake in the visitor's own music (docs/backlog/wavlake-radio.md): search its catalog for an artist, an album or a
 * song, and play what is found through the same player as their own songs, heard only by them.
 *
 * The catalog is read from Wavlake's own relay, signed (`wavlake-store.ts` says what its events hold), once, at the
 * first search, then searched in the page: the relay itself has no search. Songs are played from Wavlake's stream
 * host, the one address a world's content rules let for it (`media-src https://stream.wavlake.com`). A song Wavlake
 * asks a cent a play for plays its preview here, and says so: nothing here pays.
 *
 *   const sounds = createSounds({ … });
 *   addSoundControls(controls, sounds);
 *   addWavlakeControls(controls, sounds);   // a world that leaves Wavlake out doesn't call this
 *
 * Its rows are a tab of their own, "Wavlake", beside Sound: what a search finds is a long list, and the visitor's own
 * songs are listed in Sound. The player's rows in Sound (the place in the song, next, back, shuffle, repeat, the bar's
 * key) play these as they play the visitor's own.
 */
import { type Filter, type NostrEvent } from "@nswp/core";
import type { Sounds } from "./sound.js";
import type { Controls } from "./ui/model.js";
import { type WavlakeFound, type WavlakeRelease, type WavlakeTrack } from "./wavlake-store.js";
export * from "./wavlake-store.js";
export interface WavlakeOptions {
    /** Its relay. Left out, `WAVLAKE.relay`. */
    relay?: string;
    /** How a page of the catalog is asked for. Left out, core's `queryRelays`. For tests. */
    query?: (relays: string[], filter: Filter, timeoutMs: number) => Promise<{
        events: NostrEvent[];
    }>;
}
export interface WavlakeCatalog {
    /** Read the catalog: once, and again only after a reading that found nothing. What was read, and whether all of it. */
    read(): Promise<{
        releases: number;
        tracks: number;
        whole: boolean;
    }>;
    readonly reading: boolean;
    readonly releases: readonly WavlakeRelease[];
    /** Find releases and tracks by the words typed, in what has been read. */
    search(words: string): WavlakeFound;
    /** A release's tracks, in its order. */
    tracksOf(r: WavlakeRelease): WavlakeTrack[];
}
/** Wavlake's catalog, read from its relay. */
export declare function createWavlake(o?: WavlakeOptions): WavlakeCatalog;
export interface WavlakeControlsOptions {
    /** The catalog to search. Left out, Wavlake's own (`createWavlake()`). */
    catalog?: WavlakeCatalog;
    /** The section its rows are in. Left out, a tab of its own, "Wavlake". */
    section?: string;
    /**
     * Leave the whole of it out while this returns true: in a world whose client draws the menu above it, where the
     * client's page plays the visitor's music (BitPortal's shell), and so is where Wavlake belongs.
     */
    hidden?: () => boolean;
}
/** What the rows under the search show: what was found, or one release's tracks. */
type Shown = {
    t: "none";
} | {
    t: "found";
    words: string;
    found: WavlakeFound;
} | {
    t: "release";
    words: string;
    found: WavlakeFound;
    release: WavlakeRelease;
    tracks: WavlakeTrack[];
};
/** The words said when a song plays only its preview: once a visit. */
export declare const WAVLAKE_PREVIEW_SAID: string;
/**
 * Wavlake's rows, in the visitor's own music: a box to search it in (the kit's keyboard in a headset), what was found,
 * and a release's tracks. The same rows at a desk, on a phone and in a headset. What plays is played by the visitor's
 * own player (`sounds.jukebox`): its rows (play and pause, the place in the song, next, back) work for these too.
 */
export declare function addWavlakeControls(controls: Controls, sounds: Sounds, opts?: WavlakeControlsOptions): {
    refresh(): void;
    readonly shown: Shown;
};
