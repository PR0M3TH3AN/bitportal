/**
 * A fault log as the menu shows it: a world's own (world-log.ts), and the client's above it (ui/client-log.ts), which
 * is one log to whoever reads it, in two parts. Nothing here can send anything.
 */
import { type MenuLogPart } from "@nswp/core";
import { type Report, type Schema } from "./debug-log.js";
/** One report of a client's fault log, with the fixed words it is written in (`MenuLogPart`, checked). */
export interface ClientLogPart {
    which: MenuLogPart["which"];
    words: Schema;
    report: Report;
}
/** The newest lines of one report, newest first. What was drawn, and the line about the browser, are for the copy. */
export declare const newestLines: (part: string, most: number) => string[];
/** The most rows a client's part takes: every report's lines, and two headings. */
export declare const CLIENT_LOG_LINES: number;
/** A client's part, for the menu and for Copy. `name` is whose it is. */
export declare function clientLogShown(name: string, parts: readonly ClientLogPart[]): {
    lines: string[];
    copy: string;
};
/** What a client answered, with every report that isn't in the log's own words and numbers left out. */
export declare function checkedParts(said: readonly MenuLogPart[]): ClientLogPart[];
