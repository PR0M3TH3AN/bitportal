/**
 * Wavlake's catalog, read (docs/backlog/wavlake-radio.md): what its releases and tracks say, made safe to show and
 * play, and found by the words a visitor types. Nothing here fetches; `wavlake.ts` does that.
 *
 * Wavlake publishes its catalog as signed Nostr events on its own relay (`WAVLAKE.relay`), which takes writes only
 * from Wavlake's publishing service:
 *
 * - a release (an album, an EP, a single) is kind 34139: `title`, `artist`, `released`, and an `a` tag for each of its
 *   tracks, in order (`36787:<pubkey>:<d>`);
 * - a track is kind 36787: `title`, `artist`, `album`, `duration` (seconds), and `access_mode`, "free" or "paywall".
 *
 * A free track plays whole. A paywalled one is paid for by the play from a Wavlake account (a cent a play, 2026-12);
 * nothing here pays, so it plays its preview, the first `WAVLAKE.previewSeconds`, and says so. Where it is played
 * from is made here from the track's own name on the one stream host, never taken from the event, so no event can
 * send the player anywhere else.
 */
import type { Song } from "./sound-store.js";
export declare const WAVLAKE: {
    /** Wavlake's relay: its catalog, signed. Reads are open, writes are Wavlake's (NIP-11 `restricted_writes`). */
    readonly relay: "wss://relay.wavlake.com";
    /** Where its tracks are played from: the one host a world's content rules let for it (`media-src`). */
    readonly stream: "https://stream.wavlake.com";
    /** Its own site: a track's page is `/track/<d>` there (it answers with the track's page, 2026-12-09). */
    readonly site: "https://wavlake.com";
    readonly kinds: {
        readonly release: 34139;
        readonly track: 36787;
    };
    /** How long a paywalled track's preview plays (its events say `preview_duration` 40). */
    readonly previewSeconds: 40;
    /** How many a page of the relay's answer holds at most (its NIP-11 `max_limit`). */
    readonly page: 100;
    /** How many pages of each kind are read at most: far beyond its catalog today (8 of releases, 18 of tracks). */
    readonly pages: 60;
    /** How many of each are shown for a search. */
    readonly shown: 8;
    /** The longest words a search is made with. */
    readonly searchChars: 80;
};
/** A release: an album, an EP or a single. */
export interface WavlakeRelease {
    /** `<pubkey>:<d>`: the same as its tracks' `a` tags name it by. */
    key: string;
    title: string;
    artist: string;
    /** When it came out, as its event says ("2022-10-05"), or "". */
    released: string;
    /** Its tracks' keys, in order. */
    tracks: string[];
}
/** A track. */
export interface WavlakeTrack {
    /** `<pubkey>:<d>`. */
    key: string;
    /** Its own name (`d`), which its stream is played by. */
    d: string;
    title: string;
    artist: string;
    album: string;
    /** How long it is, in seconds, or 0. */
    seconds: number;
    /** Played whole without paying. Otherwise only its preview plays here. */
    free: boolean;
    /** Where it is played from: on `WAVLAKE.stream`, whole or the preview. */
    src: string;
    /** Its page on Wavlake, where it is heard whole: `WAVLAKE.site`/track/<d>. */
    page: string;
}
/** A line safe to show: one line, nothing invisible, not too long. */
export declare function wavlakeWords(v: unknown, most?: number): string;
/** A release from its event, or null if it isn't one. */
export declare function cleanRelease(e: unknown): WavlakeRelease | null;
/** A track from its event, or null if it isn't one. */
export declare function cleanTrack(e: unknown): WavlakeTrack | null;
/** A track as a song for the visitor's own player: by its key, its artist named, played from Wavlake's stream. */
export declare function wavlakeSong(t: WavlakeTrack): Song;
/** What a search found: releases whose title or artist matches, and tracks whose title does. Best first. */
export interface WavlakeFound {
    releases: WavlakeRelease[];
    tracks: WavlakeTrack[];
}
/** Words to match by: small letters, no accents, no marks. */
export declare function wavlakeFold(s: string): string;
/**
 * How well a name matches what was typed: every typed word must begin a word of the name (or of its artist, given
 * with it). 3 where the whole name is what was typed, 2 where it begins with it, 1 where the words are in it, 0 not.
 */
export declare function wavlakeMatch(name: string, typed: string, artist?: string): number;
/** Search what has been read of the catalog. Releases by their title or artist; tracks by their title or artist. */
export declare function searchWavlake(typed: string, releases: readonly WavlakeRelease[], tracks: readonly WavlakeTrack[], most?: number): WavlakeFound;
/** A release's tracks, in its own order, from those read. Tracks not read are left out. */
export declare function releaseTracks(r: WavlakeRelease, byKey: ReadonlyMap<string, WavlakeTrack>): WavlakeTrack[];
/** "3:20". */
export declare function wavlakeClock(seconds: number): string;
