/**
 * The card among the stars between two worlds, in a headset (docs/wormhole-crossing.md): where a door leads, as they leave,
 * and where they are arriving. BitBrowser draws one of its own between the two pages (its docs/design.md, wolvic patch 0163).
 * To the visitor it is one card, so its place, width, ground and corners are the same on the whole way: under the far end,
 * which it never covers. With no three.js, so the room held on arriving (arrive.ts) draws it too.
 */
import type { Measure } from "./menu-drawing.js";
/**
 * In metres: how far ahead of the eyes it stands, how far below them its upper edge is (10 degrees), and how wide it is (18
 * degrees). The rest in the pixels of its picture, 1024 to its width. It is 0.36 m tall (`least`) whatever it says, its middle
 * 0.63 m below the eyes. The smallest words, 44 pixels tall, have capitals of half a degree: a line that doesn't fit at that
 * size goes onto another, and a card with more than it holds grows downwards, never wider.
 */
export declare const CROSSING_SIGN: {
    readonly away: 2.5;
    readonly below: 0.45;
    readonly wide: 0.82;
    readonly px: 1024;
    readonly across: 916;
    readonly pad: 54;
    readonly under: 62;
    readonly least: 450;
    readonly most: 1100;
    readonly title: readonly [64, 56, 50];
    readonly address: readonly [56, 50, 44];
    readonly ground: "#101e34";
    readonly edge: "#6784a5";
    readonly soft: "#b2c7df";
    readonly corner: 66;
    readonly line: 4;
};
/** The words of the button that leads back to where they came from: whole in the headset's menu, short on the bar of a screen. */
export declare const HOME_ROW: {
    readonly label: "Go home";
    readonly short: "Home";
};
/** The sign over a place that can't be opened. `homeRow`: what that button is called where they are now, if there is one. */
export declare const unableToOpen: (homeRow?: string) => string[];
export interface CrossingSignRow {
    text: string;
    px: number;
    bold: boolean;
    /** The world's own ink, or the softer one of an address and a note. */
    soft: boolean;
    /** The middle of the line, from the top. */
    y: number;
}
/**
 * Lay its words: where the door leads (`lines[0]`), its address (`lines[1]`) and a note (`lines[2]`), each on one line at the
 * largest size it fits, or whole on more lines at its smallest. `foot`: pixels kept free under them, from `end`. The note goes first where an
 * address takes all the room there is; past that the lines come closer together, every one of them still there.
 */
export declare function layCrossingSign(measure: Measure, lines: readonly string[], foot?: number): {
    rows: CrossingSignRow[];
    tall: number;
    end: number;
};
/** The card's ground, edge and round corners, over the whole of a canvas. */
export declare function crossingGround(g: CanvasRenderingContext2D, w: number, h: number): void;
/** The card, drawn: its canvas, how tall it stands in metres, and where its words end, in pixels from its top. */
export declare function drawCrossingSign(lines: readonly string[], ink: string, foot?: number): {
    canvas: HTMLCanvasElement;
    tall: number;
    end: number;
};
