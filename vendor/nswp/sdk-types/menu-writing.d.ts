/**
 * A field of the menu's while it is written in, and the keys under it: laid out and drawn as the rest of the menu is
 * (menu-drawing.ts), in the same units and with the same look. Only a keyboard in a headset ever asks for it, so it comes
 * with the keyboard's file and hands itself over (`writeWith`), and a first visit doesn't carry it.
 */
import { type AskLayout, type DrawOptions, type G, type Measure, type MenuBox, type MenuPart, type Paint, type SheetLayout, type Writing, type WritingPlaces } from "./menu-drawing.js";
import type { UiView } from "./ui/model.js";
import type { UiPiece } from "@nswp/core";
/** The field's words while it is written in, wrapped at any letter where a word is longer than the box, and its height. */
export declare function writingBox(m: Measure, scale: number, w: number, o: Writing): {
    lines: {
        from: number;
        text: string;
    }[];
    h: number;
};
/** Where in the words a press on them lands, counted as a string is: between the two letters it is nearest to. */
export declare function caretAt(view: UiView, piece: UiPiece, m: Measure, words: MenuPart, o: Writing, x: number, y: number): number;
/** How many lines of it are shown: what of the words the sheet's own size hangs on. */
export declare const writingTall: (m: Measure, view: UiView, w: number, o: Writing) => number;
/** The keys on the sheet's lower part, from `top`: a number row, the letters or the signs, and Speak always in one place. */
export declare function layKeys(width: number, top: number, o: Pick<Writing, "does" | "layer" | "pad" | "shift" | "byHand" | "lines">): {
    keys: MenuBox[];
    height: number;
};
/** The parts of a field being written in, whose small keys and words begin at `x`, `y` and are `w` wide. */
export declare function writingPlaces(m: Measure, scale: number, keys: MenuBox[], field: MenuPart, x: number, y: number, w: number, o: Writing): WritingPlaces;
/** A field being written in: what it is for, and its words in a box as wide as the row, with the caret. */
export declare function drawWriting(g: G, label: string, o: Writing, p: Paint, x: number, y: number, w: number): void;
/** The keys, each drawn as the menu's rows are: the one that ends the writing as its main row, one that is on as such. */
export declare function drawKeys(g: G, L: WritingPlaces, draw: DrawOptions, p: Paint, width: number): void;
export declare function layAsk(view: UiView, o: {
    measure: Measure;
    width: number;
    title: string;
    writing: Writing;
}): AskLayout;
export declare const layAsks: (view: UiView, panel: {
    width: number;
    height: number;
}, title: string, writing: Writing, measure: Measure) => NonNullable<SheetLayout["asks"]>;
/** Where that field and its keys are, in the panel's own units. */
export declare const placesOn: ({ y, by, L: { writing: w } }: NonNullable<SheetLayout["asks"]>) => WritingPlaces;
export declare function drawAsk(g: G, view: UiView, L: AskLayout, o: DrawOptions & {
    writing: Writing;
    joined?: boolean;
}): void;
