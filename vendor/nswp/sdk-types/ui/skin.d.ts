/**
 * A world's skin, drawn (protocol/11-the-visitors-console.md, "A world's skin"): what of it the controls draw now
 * (`UiView.looks`) as the few values every piece is drawn from. The flat HUD takes them as CSS variables, each piece's
 * on its own elements; the headset console reads the same values for its canvas (`skinOf`).
 *
 * - `--r`: how round corners are, 1 round, 0.5 soft, 0 square. Every corner of the HUD is a length times it, but a
 *   person's picture, which stays round.
 * - `--font`: the type, a system font stack (core `UI_TYPE_STACKS`): nothing is fetched.
 * - `--icon-w`: how heavy the icons' lines are, 1 as drawn, more for "bold".
 * - `--s`: size, the visitor's own times the skin's.
 * - colours, each kept readable on its glass as the world's four are (`LOOK_CONTRAST`).
 */
import { type UiCorners, type UiIcons, type UiLook, type UiPiece } from "@nswp/core";
import type { UiLooks } from "./model.js";
import { type UiTheme } from "./theme.js";
/**
 * Every corner of the HUD as its length times `--r`, the skin's roundness (ui/skin.ts): 1 round, 0.5 soft, 0
 * square. A person's picture (50%) and a corner taken from its parent stay as they are.
 */
export declare const skinnable: (css: string) => string;
/** How round each corner style is, times every corner's own length. */
export declare const CORNER_ROUNDNESS: Readonly<Record<UiCorners, number>>;
/** How heavy each icon style's lines are, times the kit's own. */
export declare const ICON_WEIGHT: Readonly<Record<UiIcons, number>>;
/** Where each of the client's pieces is in the flat HUD: the elements its look is set on. */
export declare const PIECE_SELECTORS: Readonly<Record<UiPiece, string>>;
/** One look as the values it is drawn with: the colours readable on the glass they stand on. */
export declare function skinValues(look: UiLook, theme: UiTheme): {
    roundness?: number;
    font?: string;
    iconWeight?: number;
    size?: number;
    colours: Partial<Record<"accent" | "ink" | "glass" | "warn", string>>;
};
/**
 * The flat HUD's stylesheet for a skin: the whole look on the host (its size multiplied into `--s` there by the
 * HUD itself), and each piece's own on that piece's elements. Empty for a world with no skin, or a visitor who keeps
 * their client's own look.
 */
export declare function skinCss(looks: UiLooks, theme: UiTheme): string;
/** The values one piece is drawn with: the whole look and that piece's own over it, for a canvas (the headset's console). */
export declare function skinOf(looks: UiLooks, piece: UiPiece, theme: UiTheme): ReturnType<typeof skinValues>;
