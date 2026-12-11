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
 * - **What travels** is the room's own channel (protocol/06-rooms.md): `juke:here:` (each member's joining time and
 *   their ask, said to all when it changes and to each newcomer) and `juke:now:` (the host's: what plays, its start,
 *   and the next few, one message to all at each start and to each newcomer); and, for the host's time,
 *   `juke:ping:`/`juke:pong:` (each member's to the host alone and its answer: a few on choosing a host, then one every
 *   20 s, so the host answers as many as there are members, never their square). Someone blocked is never heard, so
 *   neither are their asks.
 * - **One time:** the host's clock. Each member reads how far theirs is from it from its answers (the one that came back
 *   soonest of the last few: half its round trip each way) and begins and joins by it, so a phone whose clock is off
 *   still hears the work with everyone. A member holds the host's word until its first few answers are in (1 s at
 *   most); a host that never answers (an older kit) is followed by the member's own clock, as before. The host's next few are the asks, then what the music would choose if nobody
 *   asks (`jukeboxChoices`), one plain list: a kit that knows only asks reads it as before.
 *
 *   const juke = new Jukebox(programme, { begin: (w, from, keep) => choirs.get(w)!.start(ctx, dest, from, { keep }), stop: (w) => choirs.get(w)!.stop() });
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
    /** How many the board shows next: the queue's first, then the music's own choices. The menu lists the whole queue. */
    readonly shown: 3;
    /** The longest word the room carries. */
    readonly longest: 200;
    /** How many times a member asks the host's time on choosing a host, how far apart, and then how often. */
    readonly pings: 3;
    readonly pingApartMs: 100;
    readonly pingEveryMs: 20000;
    /** How many answers a member keeps (the one that came back soonest is its reading), and the longest round trip taken. */
    readonly pongsKept: 8;
    readonly longestTripMs: 5000;
    /**
     * How long a member holds the host's word for its first answers (all of the first few: one round trip can be slow one
     * way, and the work is begun by what is read then), at most.
     */
    readonly holdForTimeMs: 1000;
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
}
/** A member asking the host's time: its own clock when it asked, in milliseconds. */
 | {
    t: "ping";
    sent: number;
}
/** The host's answer: the asker's time, given back, and the host's own when it answered. */
 | {
    t: "pong";
    sent: number;
    host: number;
};
/** A member asking the host's time (to the host alone). */
export declare function jukePing(sent: number): string;
/** The host's answer to `jukePing` (to the asker alone): their time, given back, and its own. */
export declare function jukePong(sent: number, host: number): string;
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
/**
 * What the music would choose, one after another, if nobody asked: `jukeboxPick`'s rule run on. Every work but those
 * in `leave` (asked for, or playing), those ready first, each by the one played longest ago (never played first, in
 * the programme's order).
 */
export declare function jukeboxChoices(works: readonly string[], lastStart: ReadonlyMap<string, number>, leave: Iterable<string>, ready: readonly string[]): string[];
/** The room as a jukebox needs it. `roomJukeboxChannel` makes one of the kit's `RoomSession`. */
export interface JukeboxChannel {
    /** This visitor's key in the room. */
    me(): string;
    /** When this visitor joined the room, in unix seconds. */
    since(): number;
    /**
     * Say a word to everyone, or to one member by key. `once`: said once only (the host's time, which a copy said again
     * later would only make wrong); otherwise as the channel says words.
     */
    send(word: string, to?: string, o?: {
        once?: boolean;
    }): void;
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
    tellJuke(said: string, to?: string, o?: {
        once?: boolean;
    }): void;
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
    /**
     * The next few, as the board shows them: the queue's first, then what the music chooses if nobody asks
     * (`chosen: "music"`, nobody in `askedBy`).
     */
    next: {
        work: string;
        title: string;
        askedBy: string[];
        chosen?: "asked" | "music";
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
    /**
     * Begin this work's performers, `from` seconds into it (0, or later for someone who came in after it began). `keep`
     * is where the work is now by the room's time (the host's clock, as this member reads it: `position`), in seconds,
     * or null once it no longer plays here: forward it to the performers (`Choir.start(ctx, out, from, { keep })`) and
     * they stay in step with the room, moved back whenever this device's sound slips (a busy page, a stall) and onto
     * the host's clock once this member has read it (a work begun before the host's first answers). A world that
     * leaves it out plays by this device's audio clock alone, from where it began.
     */
    begin(work: string, from: number, keep: () => number | null): void;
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
    /** The host whose time this member reads (null: it hosts, or is alone), and what it has heard of it. */
    private timeOf;
    private timeRound;
    private pongs;
    private readonly asked;
    /** The host's clock less this one's, in milliseconds, by its quickest answer; null before the first. */
    private offsetMs;
    /** The host gave no answer in time (an older kit): its word is followed at once, by this member's own clock. */
    private unanswered;
    /** The first few answers are in (or the time to wait for them is up): the host's word is followed at once. */
    private settledTime;
    /** The host's word, held for a first answer. */
    private held;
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
    /**
     * Where `work` is now by the room's time (the host's clock, as this member reads it), in seconds; null unless it is
     * the one playing here. For a performer kept to the room (`Choir.start(…, { keep })`): it follows each new reading.
     */
    position(work: string): number | null;
    /**
     * The host's time as this member reads it: its clock less this one's (ms; 0 hosting or alone), the round trip of the
     * answer that says so, and whether the host has answered at all (null: nothing to read).
     */
    get time(): {
        offsetMs: number;
        tripMs: number | null;
        answered: boolean;
    } | null;
    /** What plays, what comes next, and this visitor's own ask. */
    get board(): JukeboxBoard;
    titleOf(work: string): string;
    dispose(): void;
    private me;
    private mySince;
    private hereWord;
    private nameOf;
    private queue;
    /** What the music would choose next, by the rule, leaving out `leave`. */
    private choices;
    /** The host's next few, for its word: the queue, then the music's own choices after `work`. */
    private nextWords;
    private electedHost;
    /** Now by the room's time: the host's clock, as this member reads it. */
    private roomNow;
    /**
     * The host whose time to read: on choosing another, everything heard of the last is let go, and its time is asked a
     * few times and then every `pingEveryMs`, each to it alone and said once.
     */
    private watchTime;
    /** The host's word: followed now, or held for a first reading of its time (`holdForTimeMs` at most). */
    private followSoon;
    /** A held word followed, if it is still the host's last. */
    private release;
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
 * How big the board's smallest words are to be: as a menu row's words read on a desk's screen (13 px of its 720 px
 * tall view, the kit's 70° view), seen from `readFrom` metres. A phone held upright shows them a little larger (its
 * view is taller); held on its side, about half that (its view is 390 px tall): a world that wants them read there
 * sets `readFrom` twice as far.
 */
export declare const BOARD_READS: {
    readonly px: 13;
    readonly tall: 720;
    readonly fov: 70;
};
/** The height of the board's smallest words, in metres, to read from `readFrom` metres as a menu row does. */
export declare function boardLetterHeight(readFrom: number): number;
/** How tall words of `em` metres look, in pixels, from `distance` metres, on a view `tall` pixels high at `fov`°. */
export declare function pixelsAt(em: number, distance: number, tall: number, fov?: 70): number;
/** One line of the board as laid out: its words, their size and where it sits, both in the smallest words' height. */
export interface BoardLine {
    text: string;
    size: number;
    y: number;
    kind: "heading" | "title" | "next" | "asked" | "quiet";
    indent: number;
}
/**
 * Words to lines no wider than `width` at `size`, at most `most` lines, broken only between words. Where they won't
 * go, smaller, down to `least`; and only then, the last line ends at a word with "…": never a word cut.
 */
export declare function fitWords(text: string, width: number, measure: (t: string, size: number) => number, o: {
    size: number;
    least: number;
    most: number;
}): {
    lines: string[];
    size: number;
};
/**
 * The board's lines: "Playing now" and its title (up to two lines, smaller before it is ever cut), "Next" and the next
 * `next` (each up to two lines, with who asked, or that it is the music's own choice), and how many more asks. Sizes in
 * the smallest words' height: nothing smaller than 1. `width` the board's, less its margins. Also how tall these lines
 * are, margins and all (`height`), and the most it can ever need (`tallest`).
 */
export declare function boardLayout(board: JukeboxBoard, width: number, measure: (t: string, size: number) => number, next?: number): {
    lines: BoardLine[];
    height: number;
    tallest: number;
};
/**
 * The board by the stage: what plays and the next few, with who asked or that the music chose it, redrawn as they
 * change. `readFrom`: how far off it is to be read from, in metres; its smallest words are then as a menu row's read on
 * a desk (`BOARD_READS`), and it is as wide as 24 of them unless `width` says. Without it, `width` metres wide (2.4 if
 * not said). Its size is `userData.size` (width, height, and the smallest words' height), all in metres: `height` is
 * the most it can ever show, its plane that size and its middle the middle of that, never changed once made, so a
 * world places its foot by it, once. It is drawn only as tall as what it shows now, from its foot up, and grows upward
 * as lines come (`userData.shown`, its height now): above its last line nothing is drawn, and nothing is there to
 * press. Where there is no page (a test), a blank panel of the most it can show.
 */
export declare function jukeboxBoard(juke: Jukebox, o?: {
    width?: number;
    readFrom?: number;
    next?: number;
}): THREE.Mesh;
export {};
