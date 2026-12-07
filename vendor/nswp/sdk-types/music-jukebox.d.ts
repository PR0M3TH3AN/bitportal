/**
 * A JUKEBOX (NSWP-18, "A jukebox"): the works a world serves, played one after another for everyone in a room, each
 * the next one somebody asked for, or, when nobody has, the one played longest ago. Built on a programme
 * (`ProgrammeRunner` and `hostProgramme`, music-programme.ts): the same host's lines, the same intervals, the same
 * director's events.
 *
 * - **Who may ask:** anyone in the room, wherever they stand, guest or signed in. One ask each: a new one takes the
 *   place of their last. Two asking for the same work share its place, at the earlier ask. An ask goes when its asker
 *   leaves, and is spent once its work begins. So the queue is never longer than the number present.
 * - **Who chooses:** the member who has been in the room longest (by the joining time each says, and the room's own
 *   word on who came after whom), and on their leaving the next. Alone, the visitor is their own host. Only the host
 *   begins a work: it says which, and the moment it begins, by the wall clock, a second and a half ahead, so everyone
 *   begins it together; anyone coming later joins it where it has got to.
 * - **What travels** is the room's own channel, two words (protocol/06-rooms.md): `juke:here:` (each member's joining
 *   time and their ask, said to all when it changes and to each newcomer) and `juke:now:` (the host's: what plays,
 *   its start, and the next few, one message to all at each start and to each newcomer). Someone blocked is never
 *   heard, so neither are their asks.
 *
 *   const juke = new Jukebox(programme, { begin: (w, from) => choirs.get(w)!.start(ctx, dest, from), stop: (w) => choirs.get(w)!.stop() });
 *   juke.setChannel(roomJukeboxChannel(presence.session));   // again whenever the room changes; null out of one
 *   juke.begin();
 *   juke.progress(work, share);   // as each work's parts come
 *   juke.ended();                 // when the playing work has ended
 *   scene.add(jukeboxBoard(juke)); jukeboxMenu(juke, controls);
 */
import * as THREE from "three";
import { ProgrammeRunner, type MusicEvent, type Programme, type ProgrammeHost } from "./music-programme.js";
import type { UiAction, UiSection } from "./ui/model.js";
export declare const JUKE: {
    /** How far ahead the host sets a work's start, so its word reaches everyone before it begins. */
    readonly leadMs: 1500;
    /**
     * How long a visitor just come into a room listens before choosing as its host: long enough for the channels to
     * those already there to open (a second or two here). One opening later still is followed as soon as it does.
     */
    readonly settleMs: 3000;
    /** How many of the queue the board shows; the menu lists them all. */
    readonly shown: 3;
    /** The longest word the room carries. */
    readonly longest: 200;
};
export interface JukeAsk {
    work: string;
    /** When it was asked, by the asker's wall clock, in milliseconds. */
    at: number;
}
export type JukeWord = {
    t: "here";
    since: number;
    ask: JukeAsk | null;
} | {
    t: "now";
    work: string;
    start: number;
    next: string[];
};
/** A member's word: when they joined the room (unix seconds), and their ask, if any. */
export declare function jukeHere(since: number, ask: JukeAsk | null): string;
/** The host's word: what plays and when it began (or begins), and as many of the next as fit in one message. */
export declare function jukeNow(work: string, start: number, next?: readonly string[]): string;
/** Reads a jukebox word strictly: anything else is null. */
export declare function readJukeWord(said: string): JukeWord | null;
/** The room's host: who has been there longest (the earliest `since`), the lower key between two of the same second. */
export declare function jukeboxHost(members: Iterable<{
    key: string;
    since: number;
}>): string | null;
export interface JukeQueued {
    work: string;
    /** The earliest ask for it: its place in the queue. */
    at: number;
    /** Who asked, by key, the earliest first. */
    askers: string[];
}
/**
 * The queue: each present member's ask that is for a work of the jukebox and not spent (asked after that work last
 * began), one place a work, at its earliest ask, in that order. One ask a member, so never longer than those present.
 */
export declare function jukeboxQueue(asks: Iterable<{
    key: string;
    ask: JukeAsk | null;
}>, lastStart: ReadonlyMap<string, number>, works: readonly string[]): JukeQueued[];
/** What the host begins next: the first asked for that is ready; else, of those ready, the one played longest ago. */
export declare function jukeboxPick(queue: readonly JukeQueued[], ready: readonly string[], lastStart: ReadonlyMap<string, number>, works: readonly string[]): string | null;
/** The room as a jukebox needs it. `roomJukeboxChannel` makes one of the kit's `RoomSession`. */
export interface JukeboxChannel {
    /** This visitor's key in the room. */
    me(): string;
    /** When this visitor joined the room, in unix seconds. */
    since(): number;
    /** Say a word to everyone, or to one member by key. */
    send(word: string, to?: string): void;
    /** Who is in the room now, but this visitor: their key, their name as the room shows it, and whether they came after. */
    members(): {
        pubkey: string;
        name: string;
        joinedAfterYou?: boolean;
    }[];
    /** Hear jukebox words, comings and goings. Returns how to stop. */
    listen(o: {
        heard(from: string, said: string): void;
        came(key: string): void;
        gone(key: string): void;
    }): () => void;
}
/** The structural part of the kit's `RoomSession` a jukebox uses. */
interface RoomLike {
    readonly self: {
        pubkey: string;
    };
    readonly joinedSince: number;
    readonly members: {
        pubkey: string;
        name: string;
        joinedAfterYou?: boolean;
    }[];
    tellJuke(said: string, to?: string): void;
    on(event: "juke" | "member" | "leave", fn: (m: {
        pubkey: string;
    }, said: string) => void): () => void;
}
/** A jukebox's channel over the kit's room (`presence.session`). */
export declare function roomJukeboxChannel(room: RoomLike): JukeboxChannel;
export interface JukeboxBoard {
    /** What plays, or null. */
    now: {
        work: string;
        title: string;
    } | null;
    /** The next few, as the board shows them. */
    next: {
        work: string;
        title: string;
        askedBy: string[];
    }[];
    /** The whole queue, as the menu lists it. */
    queue: {
        work: string;
        title: string;
        askedBy: string[];
    }[];
    /** This visitor's own ask, if not spent. */
    mine: string | null;
}
export interface JukeboxOptions {
    /** Begin this work's performers, `from` seconds into it (0, or later for someone who came in after it began). */
    begin(work: string, from: number): void;
    /** Stop this work's performers (one begun, or one about to be: harmless either way). */
    stop(work: string): void;
    /** Each work's title, by id; else its id. */
    titles?: Record<string, string>;
    /** The host's lines and interval, as `hostProgramme`'s. */
    lines?: Programme["lines"];
    intervalSec?: number;
    /** Every director's event, as `hostProgramme`'s `onEvent` (a world's own director). */
    onEvent?: (e: MusicEvent) => "mine" | void;
    /** For tests: the wall clock, in milliseconds. */
    now?: () => number;
}
export declare class Jukebox {
    readonly programme: Programme;
    private readonly o;
    readonly runner: ProgrammeRunner;
    readonly host: ProgrammeHost;
    private channel;
    private unlisten;
    private readonly members;
    /** Each member's last `now`, so a newly chosen host's word is followed at once. */
    private readonly nowOf;
    private readonly lastStart;
    private mine;
    /** What plays, or is about to, and when it begins. */
    private current;
    private hostNext;
    private startTimer;
    private readonly timers;
    private settledAt;
    private wasLeading;
    private begun;
    private disposed;
    private readonly changeFns;
    private readonly clock;
    private readonly works;
    constructor(programme: Programme, o: JukeboxOptions);
    /** The room, or null out of one (the visitor alone is their own host). Again whenever the room changes. */
    setChannel(channel: JukeboxChannel | null): void;
    /** Begin: the host chooses at once (alone) or once it has listened to the room; anyone else waits for its word. */
    begin(): void;
    /** A work's parts: the share made (0 to 1), as `ProgrammeRunner.progress`. */
    progress(work: string, share: number): void;
    /** The playing work has ended. */
    ended(): void;
    /** Ask for a work to be played next, or take the ask back (null). One ask each: a new one takes the last's place. */
    ask(work: string | null): void;
    /** Be told when what plays, the queue or the host changed. Returns how to stop. */
    onChange(fn: () => void): () => void;
    /** Whether this visitor chooses for the room now. */
    get hosting(): boolean;
    /** What plays, what comes next, and this visitor's own ask. */
    get board(): JukeboxBoard;
    titleOf(work: string): string;
    dispose(): void;
    private me;
    private mySince;
    private hereWord;
    private nameOf;
    private queue;
    private electedHost;
    private leading;
    /** Who hosts now: a newly chosen host follows on; anyone else follows the host's last word. */
    private elect;
    private heard;
    private came;
    private gone;
    /** The host chose `work` to begin at `start`: every ask for it from before is spent. */
    private spend;
    /** The host's pick, at the interval or when something is asked for while nothing plays. */
    private pick;
    /** The host's word: begin that work at its start, or join it where it has got to; stop anything else first. */
    private follow;
    /** The runner began a work: the performers begin at its start, or now, as far into it as it has got. */
    private beginNow;
    private later;
    private changed;
}
/** The menu's own part: what a world gives `jukeboxMenu` (the kit's controls do). */
export interface JukeboxControls {
    add(...actions: UiAction[]): void;
    addSection(section: UiSection): void;
}
/**
 * The jukebox's tab, "Ask for the next piece": what plays, the whole queue and who asked, and a row for each work
 * (pressed, it is this visitor's ask; pressed again, taken back). Works anywhere in the world, near the music or not.
 */
export declare function jukeboxMenu(juke: Jukebox, controls: JukeboxControls, o?: {
    section?: string;
}): void;
/**
 * The board by the stage: what plays and the next few, with who asked, drawn on a panel `width` metres wide that
 * redraws itself as they change. Where there is no page (a test), a blank panel.
 */
export declare function jukeboxBoard(juke: Jukebox, o?: {
    width?: number;
}): THREE.Mesh;
export {};
