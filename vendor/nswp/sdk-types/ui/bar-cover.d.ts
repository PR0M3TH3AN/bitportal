/**
 * What the menu's own parts cover of the view at each edge, from where they are drawn (`Hud.cover`), and a way for
 * whoever passes that on to hear when it may have changed.
 *
 * Kept apart from the menu's own file for the reason sheet-box.ts is: the port and the keeper are loaded with the page,
 * and the menu may be fetched later. Neither is a name a world or a client uses.
 */
type CoverBox = Pick<DOMRect, "top" | "bottom" | "width" | "height">;
/**
 * The mark at the top and the bar at the foot, as they are laid out in a view this high. A part that has no size
 * covers nothing: just mounted, or not shown, its box is all zeros, and read as a place it would be the view's top.
 */
export declare function edgesCovered(mark: CoverBox, bar: CoverBox, high: number): {
    top: number;
    bottom: number;
    left: number;
    right: number;
};
/** Hear when what this menu covers may have changed: ask it again then. Returns how to stop. */
export declare function onCoverChange(menu: object | null, fn: () => void): () => void;
/** A menu says that what it covers may have changed: its bar has been laid out, or its client has said it anew. */
export declare function coverMayHaveChanged(menu: object | null): void;
/**
 * Watches the parts a menu's cover is measured from, and says so as one is laid out, grown or put away. A browser reports
 * a size only at a drawn frame, and only where it isn't the one it reported last. So a part measured without a size, and
 * back before the next frame, would never be reported, and "covers nothing" would stand: whoever measures one so says it
 * (`unsized`), and it is watched afresh, which reports it whenever it next has a size.
 */
export declare function watchCover<P extends Element>(menu: object, parts: readonly P[]): {
    unsized(part: P): void;
    stop(): void;
};
export {};
