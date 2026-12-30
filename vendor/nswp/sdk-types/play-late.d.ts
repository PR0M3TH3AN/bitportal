/**
 * Items in play before the part that runs them has come (play.ts): what a page makes at its start, small, with every
 * call of `Play`'s. Things that shoot and act, with their bullets, marks, sounds and lasers, are a file of their own,
 * fetched the moment there is a sign of any: this page read the note of a thing that acts (in the Bag, laid here, in
 * somebody's hand), anything is taken in hand, somebody's laser is on, a member said something of one, or items are the
 * game here (`play`). So it is asked for before anyone can press, and a first visit with none of that carries none of it.
 *
 * Nothing is lost meanwhile: who holds what, what a world gives and what was just said are kept and handed on in their
 * order. A thing that acts goes into the hand once it can act (`ready`, as it waits for its own files); where that
 * takes too long, or the file doesn't come, it is in hand as a shape, says so, and one press on it is kept for a moment.
 */
import { type Item } from "@nswp/core";
import type { Play, PlayOptions } from "./play.js";
export declare const PLAY_LATE: {
    /** A thing taken in hand waits this long for it at the most, and is then in hand without. In ms. */
    readonly waitMs: 6000;
    /** Longer than this, and it is said that it takes a moment. In ms. */
    readonly slowMs: 600;
    /** One press made before it came is carried out if it comes within this long, and never later: a shot long after the press is nobody's. In ms. */
    readonly keptMs: 3000;
    /** What a member said is handed on if it is no older than this (a thing sent out still flies then). In ms. */
    readonly heardMs: 2000;
    /** How many of those are kept at once. */
    readonly heardMost: 64;
    /** After a failure it is asked for again by itself: after this long, then twice that, up to the most. In ms. */
    readonly againMs: 4000;
    readonly againMostMs: 60000;
    readonly coming: (title: string) => string;
    readonly failed: (title: string) => string;
};
/** The page's own line, for what a thing in hand has to say before it can act (item-controls.ts). Returns how to take it back. */
export declare function setPlaySaysOfPage(say: (line: string) => void): () => void;
/** Whether a thing does anything when pressed, sends anything out, or runs its maker's code. */
export declare const itemActs: (item: Pick<Item, "does" | "sends" | "script">) => boolean;
/** `load` is for tests: the file that runs them. */
export declare function latePlay(o: PlayOptions, load?: () => Promise<Pick<typeof import("./play.js"), "createPlay">>): Play;
