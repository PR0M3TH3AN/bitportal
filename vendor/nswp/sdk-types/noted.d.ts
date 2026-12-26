/**
 * What a part of the kit notes for the world's debug log (world-log.ts), without loading it: a door in the small entry,
 * a room, a part of a frame that stopped. With no log on the page it goes nowhere. Fixed words and numbers only: the
 * log keeps nothing else (world-events.ts lists them all).
 */
import type { worldEvents } from "./world-events.js";
type NotedEvents = (typeof worldEvents)["events"];
type NotedValue<F> = F extends readonly (infer W)[] ? W : number;
export type NoteFor<K extends keyof NotedEvents> = {
    [F in keyof NotedEvents[K]]?: NotedValue<NotedEvents[K][F]>;
};
export type NoteTaker = <K extends keyof NotedEvents>(event: K, values: NoteFor<K>) => void;
/** The page's log takes the notes from here on. */
export declare function takeNotes(taker: NoteTaker | null): void;
/** Note one thing that happened. Never throws, and never waits. */
export declare const noteWorld: NoteTaker;
export {};
