/**
 * The menu's rows kept across a redraw (ui/hud.ts). The menu is drawn again whenever anything it shows changes, which
 * in some worlds is several times a second. Laid out afresh each time (`replaceChildren`), every row was a new button:
 * the list was emptied, so it went back to its top, and the row under the visitor's pointer slid away and was gone
 * before their press came up (Worlds, 2026-12-11: the desk's Sound tab is taller than its room, and menu-rows heard
 * one or two presses of twenty). Here a row that shows the same as before is the very same element, and the list is
 * changed in place, so a row that is still there stays where it was, under the pointer, and so does the scroll.
 */
/** Rows by what they show: the same key draws the same row, so the element drawn last time is used again. */
export interface RowsKept<T> {
    /** A new drawing begins: what isn't asked for again by `end` is let go. */
    begin(): void;
    /** The element for this key: last drawing's, where it showed the same, else `make()`'s. Each one once a drawing. */
    keep(key: string, make: () => T): T;
    /** The drawing is done. */
    end(): void;
}
export declare function rowsKept<T>(): RowsKept<T>;
/** What `placeAll` needs of a parent: a DOM element, or a stand-in in a test. */
export interface PlacedIn<N> {
    readonly childNodes: ArrayLike<N>;
    insertBefore(node: N, before: N | null): unknown;
    removeChild(node: N): unknown;
}
/**
 * Make `parent`'s children exactly `want`, in order, moving only what must move: a child already in its place is not
 * touched (it isn't taken out and put back, so it keeps the pointer, the keys and its place in the scroll), and what
 * stays is never taken out on the way. Returns how many children were put in or moved.
 */
export declare function placeAll<N>(parent: PlacedIn<N>, want: readonly N[]): number;
