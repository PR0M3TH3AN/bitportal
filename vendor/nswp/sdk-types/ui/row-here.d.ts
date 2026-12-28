import { type Controls } from "./model.js";
import type { RowHandle } from "./row-now.js";
/**
 * The row being pressed, to say on it what its press came to. Asked for as the press runs, before anything is waited
 * for. `as`: another row that stands for it, where the one pressed goes (a tip's amount). `still`: whether that row is
 * still about the same thing.
 */
export declare function rowHere(controls: Controls, as?: string, still?: () => boolean): RowHandle;
/**
 * Said once their sign-in address's window was asked for, where the row they pressed, or the line the menu speaks in,
 * doesn't already say that it is asking, or that the browser held it back.
 */
export declare function sayOfWindow(controls: Controls, words: string): void;
