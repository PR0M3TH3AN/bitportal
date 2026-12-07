/**
 * A PROGRAMME (`programme.json`, NSWP-18, "A programme"): works one after another, hosted. Two parts, both a world's to
 * use with no runtime of its own:
 *
 * - **`ProgrammeRunner`**: which works are ready (as each work's parts are made on the device) and which have been
 *   played; `next()` (the call `music.next`) begins the first ready one not yet played. It raises the director's events
 *   (NSWP-18, "The director's events"): `music.generating`, `music.ready`, `music.begun`, `music.ended`,
 *   `music.waiting`, `music.interval`, `music.finished`.
 * - **`hostProgramme(runner, { lines, intervalSec, onEvent })`**, a `ProgrammeHost`: between works it says its line
 *   ("Thank you. We will be back in a moment."), once the last words sung have gone from the screen, and begins the next after `intervalSec` real seconds; while the next
 *   isn't ready, "We will be back in a moment.", and it begins the moment one is; at the end, its last line. Its lines
 *   are shown as the words of what is sung are, in the same place and look (and drawn in the scene in a headset,
 *   `update`); they are spoken words, not singing, so they show whatever the visitor's "Words of what is sung" is set to.
 *
 *   const runner = new ProgrammeRunner(programme, { begin: (work) => choirs.get(work)!.start(ctx.audio.context, ctx.audio.music) });
 *   const host = hostProgramme(runner);
 *   host.begin();                    // the first ready work, or "We will be back in a moment."
 *   runner.progress(work, made / total);  // as each work's parts are made
 *   runner.ended();                  // when the playing work has ended
 *
 * A world with a director of its own runs its rules over the same events: `onEvent` hears every one, and an event
 * it answers `"mine"` to is the world's to take: the host then doesn't say its line for it or begin the next itself.
 */
import * as THREE from "three";
export interface Programme {
    id: string;
    title: string;
    /** The works, by id, in the order they are played; one not ready in its turn is played when it is. */
    works: readonly string[];
    /** Seconds between one work's end and the next's beginning. */
    interval?: number;
    /** Begin again after the last. */
    loop?: boolean;
    /** What the host says. */
    lines?: {
        interval?: string;
        waiting?: string;
        finished?: string;
    };
}
/** The director's events of a programme, and its one call (NSWP-18). */
export declare const MUSIC_EVENTS: readonly ["music.generating", "music.ready", "music.begun", "music.ended", "music.waiting", "music.interval", "music.finished"];
export declare const MUSIC_CALLS: readonly ["music.next"];
export type MusicEventName = (typeof MUSIC_EVENTS)[number];
/** One of the director's events: `who` the work it is about, `value` the share made (0 to 100) for `music.generating`. */
export interface MusicEvent {
    name: MusicEventName;
    who?: string;
    value?: number;
}
/** What the host says when the programme says nothing of its own. */
export declare const HOST_LINES: {
    readonly interval: "Thank you. We will be back in a moment.";
    readonly waiting: "We will be back in a moment.";
    readonly finished: "That is the end of our programme. Thank you for listening.";
};
/**
 * The programme's runner. `begin(id)` is the world's: start that work's performers. `happen` hears each event (and so
 * does each `listen`er, as a host). The world tells the runner as each work's parts come ready (`progress`) and when
 * the playing work has ended (`ended`).
 */
export declare class ProgrammeRunner {
    readonly programme: Programme;
    private readonly o;
    private readonly entries;
    private readonly listeners;
    /** The work playing now, if any. */
    playing: string | null;
    /**
     * `pick`, where a world chooses what comes next itself (a jukebox, `music-jukebox.ts`): given the works ready now, in
     * the programme's order, the one to begin, or null to wait. Works are then played again as often as they are picked,
     * and the programme never finishes.
     */
    constructor(programme: Programme, o: {
        begin(work: string): void;
        happen?(e: MusicEvent): void;
        pick?(ready: readonly string[]): string | null;
    });
    /** Hear each event as it happens (a host does). Returns how to stop. */
    listen(fn: (e: MusicEvent) => void): () => void;
    /** Raise an event: to `happen`, then to each listener. */
    raise(e: MusicEvent): void;
    /** A work's parts: the share made (0 to 1). At 1 it is ready. */
    progress(work: string, share: number): void;
    /** The call `music.next`: begin the first work in order that is ready and not yet played. */
    next(): void;
    /** Whether a work's parts are all made. */
    isReady(work: string): boolean;
    /** Begin this work now, whatever the order: a work of the programme, ready, while nothing plays. Whether it began. */
    play(work: string): boolean;
    /** The playing work has ended. */
    ended(): void;
    /** What each work is: for a programme board. */
    get board(): {
        id: string;
        ready: boolean;
        played: boolean;
        playing: boolean;
    }[];
}
export interface ProgrammeHost {
    /** Begin the programme: the first ready work, or "We will be back in a moment." until one is. */
    begin(): void;
    /** What the host is saying now, or null. */
    readonly line: string | null;
    /**
     * In a headset, each frame, where the visitor's head is and the scene: its line is then drawn there as the words of
     * what is sung are. Out of one, null, or never called.
     */
    update(view: {
        at: THREE.Vector3;
        forward: THREE.Vector3;
        root: THREE.Object3D;
    } | null): void;
    /** Stop hosting: no more lines or beginnings. */
    dispose(): void;
}
/**
 * Hosts a programme: its lines and its intervals, over the runner's events. `onEvent` hears every event first; one it
 * answers `"mine"` to is the world's to take (the host then doesn't say its line for it or begin the next itself).
 * `intervalSec`, the programme's `interval`, or 8: real seconds between one work's end and the next's beginning.
 */
export declare function hostProgramme(runner: ProgrammeRunner, o?: {
    lines?: Programme["lines"];
    intervalSec?: number;
    onEvent?: (e: MusicEvent) => "mine" | void;
}): ProgrammeHost;
