import type { Measure } from "./menu-drawing.js";
/**
 * Words wrapped to `width`, never cut: at spaces where they can be, and inside a word that is wider than the line
 * on its own, after a "/", ".", "?", "&" or "=" where there is one, else anywhere. Every letter is kept. Never after
 * a "-": a line ending in one reads as a wrap hyphen, and "the-long-hall-of-" / "pictures" as "ofpictures". Where a
 * break would fall just after one, it moves before it, so the next line starts with the hyphen.
 */
export declare function wrapWhole(measure: Measure, text: string, f: string, width: number): string[];
