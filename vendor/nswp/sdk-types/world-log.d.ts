/**
 * A short debug log for every kit world, kept on the visitor's device: the last ten minutes at most, of what loaded,
 * which frames were late, which door didn't open and which part of the world stopped. When something goes wrong they
 * can read it and copy it from the menu's Help, or turn it off there.
 *
 * It holds only fixed words and capped numbers (world-events.ts lists every one). Never which world, who is here, an
 * address or an error's own text, and nothing here can send it anywhere: it has no network code (tests hold it to both).
 *
 * `addViewControls` makes it, so every Three.js world has it. A world with a log of its own counts its own frames:
 * `worldLog()!.countFrames = false`, or every frame would be counted twice.
 */
import type * as THREE from "three";
import { DebugLog } from "./debug-log.js";
import type { Controls } from "./ui/model.js";
import { worldEvents } from "./world-events.js";
/** Where a visitor's "off" is kept on their device. */
export declare const WORLD_LOG_KEY = "nswp:debug-log";
export interface WorldLog {
    readonly log: DebugLog<(typeof worldEvents)["events"]>;
    /** Whether it records: the visitor's own switch, kept on their device. */
    readonly on: boolean;
    setOn(on: boolean): void;
    /** The switch as it came with the visitor, or from their client: for this visit, and not kept here. */
    take(on: boolean): void;
    /** Whether the visitor is in a headset, where this page draws the menu itself. */
    readonly inHeadset: boolean;
    /** Called as a headset session begins and as it ends: another page draws the menu from then on. */
    onHeadset: (() => void) | null;
    /** False where the world's own log counts the frames. */
    countFrames: boolean;
    /** All of it in plain lines, the page before this one after it. */
    text(): string;
    dispose(): void;
}
type LogPage = Pick<Window, "addEventListener" | "removeEventListener" | "requestAnimationFrame" | "cancelAnimationFrame">;
export interface WorldLogOptions {
    /** For tests: the browser's own pieces. */
    page?: LogPage;
    agent?: string;
    /** Where "off" is kept, and (`tab`) where the log is kept for the page after this one. */
    device?: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null;
    tab?: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null;
    build?: string;
    clock?: () => number;
}
type LogRenderer = Pick<THREE.WebGLRenderer, "domElement" | "info" | "xr"> & Partial<Pick<THREE.WebGLRenderer, "getContext" | "getRenderTarget">>;
export declare function createWorldLog(renderer: LogRenderer, opts?: WorldLogOptions): WorldLog;
/** This page's log, or null before the world's view has been set up. */
export declare const worldLog: () => WorldLog | null;
/** The page's one log, with its rows in the menu's Help. Null where the browser won't have it: the world goes on. */
export declare function startWorldLog(renderer: LogRenderer, controls: Controls): WorldLog | null;
/** What the menu shows of the log, newest first, and what its Copy takes: this page, then the one before it. */
export declare function logShown(text: string, copyMost?: number): {
    lines: string[];
    copy: string;
};
/**
 * Help's rows: read the log, copy it, clear it and turn it off. Its words are made only when it is asked for.
 *
 * It is one log with the client's own, where a client is above (protocol/02-doors.md, "The fault log"). At a desk and
 * on a phone the client draws these rows itself. In a headset this page does, so it asks the client for its part, and
 * shows it only from a client this page names, and only the reports that are in the log's own fixed words.
 */
export declare function addLogControls(controls: Controls, me: WorldLog): void;
export {};
