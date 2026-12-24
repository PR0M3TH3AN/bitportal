/**
 * One fault log in Help, where a client draws the menu above a world (protocol/02-doors.md, "The fault log").
 *
 * The rows are the client's own, so that a press on them is one its page saw, whoever's world is in the frame. Read
 * opens the world's log too; its lines stand under the world's name, and the client's under them, under the client's.
 * Copy takes both. The switch and Clear cover both. At a desk and on a phone nothing of the client's goes to the world.
 */
import type { MenuWorld } from "@nswp/core";
import { type ClientLogPart } from "../log-lines.js";
import type { Controls, UiView } from "./model.js";
/** A client's own fault log, given to `portBelow` (`log`). */
export interface ClientLog {
    /** Whose lines these are, as their heading: "BitPortal". */
    name: string;
    on(): boolean;
    /** The visitor's switch. Off is also the end of everything kept: this page's, the one before it, the last door's. */
    setOn(on: boolean): void;
    /** Forget everything kept, and go on. */
    clear(): void;
    /**
     * The reports as they are now: this page, the page before it, the last door. `shared` where they go to a world's
     * page to be drawn in a headset: leave out what is only for the client's own page.
     */
    parts(shared: boolean): ClientLogPart[];
    /**
     * Whether a place is the client's own site. Only such a place is given the reports in a headset, and only from one
     * are the switch and Clear taken there. Left out, none is.
     */
    ours?(origin: string): boolean;
}
export interface ClientLogRows {
    /** The view with the world's own rows for its log left out, and the client's lines last in Help. */
    lay(view: UiView, world: MenuWorld | null): UiView;
    /** The visitor's switch, from a world this client takes it from. */
    setOn(on: boolean): void;
    /** Another page is in the frame: the log is closed. */
    close(): void;
}
export declare function clientLogRows(controls: Controls, log: ClientLog, now: {
    world(): MenuWorld | null;
    worldsId: string;
    say(word: Record<string, unknown>): void;
}): ClientLogRows;
