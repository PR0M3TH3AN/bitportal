/**
 * Where "Signed in as …" stands (ui/hud.ts, `sayWho`): at the top centre, and just below whatever can be pressed there. A
 * world may have a bar of its own along the top, and a line that says something for a few seconds never lies over a
 * button. Nobody has to say where theirs are: the page is looked at while the line is up, and only then.
 */
export interface AsBox {
    x: number;
    y: number;
    w: number;
    h: number;
}
export declare const AS_PLACE: {
    /** Between the line and what it keeps clear of, in CSS pixels. */
    readonly gap: 8;
    /** Its foot never stands lower than this share of the view's height: further down it is in the way of the view itself. */
    readonly most: 0.45;
    /** Something pressable that covers more of the view than this is the view (a world that is pressed anywhere), not a button on it. */
    readonly whole: 0.4;
};
/** How far below its own place it stands, 0 where that is clear; null where no place near the top is. */
export declare function asPlace(home: AsBox, buttons: readonly AsBox[], view: {
    w: number;
    h: number;
}): number | null;
/**
 * What can be pressed on this page and is there to see, in CSS pixels: in the page itself and in every open shadow root in
 * it, where a world may well have its bar (the Forge's toolbar), but those of `own`, the menu this is for.
 */
export declare function pressedOnPage(own?: Element): AsBox[];
