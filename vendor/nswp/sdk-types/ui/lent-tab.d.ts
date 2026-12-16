/**
 * A tab the client lends this world (protocol/02-doors.md, "A tab the client lends"): the world's end. The client's
 * own tab (BitPortal's Agents), drawn in this world's own menu where the client's can't be seen: in a headset, the
 * console on the forearm. Rows and their conversation come down as words; a press goes up by the client's id, and
 * the client acts on it. Nothing of it is kept here, and it is never described back upward.
 */
import type { MenuClientTab } from "@nswp/core";
import type { Controls } from "./model.js";
/** Before the id of every tab and row lent by the client: so nothing lent can stand for a world's own, or the kit's. */
export declare const LENT = "lent:";
export interface LentTab {
    /** What the client lent now, or null for nothing. */
    take(tab: MenuClientTab | null): void;
}
export declare function createLentTab(controls: Controls, say: (word: Record<string, unknown>) => void): LentTab;
