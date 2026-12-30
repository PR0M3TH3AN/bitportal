/**
 * The stick and buttons a touch screen gets where a place offers them and the visitor says yes (`controls.offer({ pad
 * })`; docs/plans/intent-in-every-mode.md, section 5, step 6). The owner chose from pictures, 2026-12-02: the bar
 * stepped aside while it is up, upright and on its side alike.
 *
 * - **The stick under the left thumb:** walk, the way it is pushed; pushed right out (`RUN_PAST`), run. A touch near
 *   its middle (`STICK_REST`) is nothing, so a thumb resting on it doesn't creep.
 * - **The buttons under the right:** Fire large, Reload and Crouch small, round the corner and up the right edge.
 *   Upright, Reload above Fire and Crouch below it; on its side, Crouch in the corner, Reload over it, Fire over that,
 *   so the held thing, low and right of the middle, has the buttons to its right and above, never over it.
 * - **The view between still drags to look,** and a tap on a target there still fires at it.
 *
 * What each button does is its meaning (`fire`, `reload`, `crouch`): the held item's own presses where something is
 * held, and a world's `means` hears them the same as any way of playing gives them. A button for a meaning nothing
 * here has isn't shown. The sizes are the playground's (nswp-agents D177).
 */
import { type UiTheme } from "./ui/theme.js";
/** Pushed this far out of the stick's reach (0 to 1), a walk is a run. */
export declare const RUN_PAST = 0.85;
/** Nearer its middle than this (0 to 1), the stick is at rest. */
export declare const STICK_REST = 0.18;
/** The stick's ring and its knob, and the buttons, across, in CSS pixels. */
export declare const PAD_SIZES: {
    readonly ring: 120;
    readonly knob: 52;
    readonly fire: 78;
    readonly small: 54;
    readonly gap: 12;
    readonly edge: 18;
    readonly foot: 18;
};
/** What the buttons are for now: their words, or "" where there is nothing to do with one. */
export interface PadButtons {
    fire: string;
    reload: string;
    crouch: string;
    /** What is on of the held thing's lamp and laser ("Light: on", "Laser: off"), where it has one. */
    light?: string;
}
export interface TouchPad {
    /** Show it, with these buttons, in these colours; or put it away with null. */
    show(buttons: PadButtons | null, theme: UiTheme): void;
    /** Where the stick is pushed now: across (+ right) and ahead (+ up the screen), each -1 to 1, and whether to run. */
    readonly stick: {
        x: number;
        y: number;
        run: boolean;
    };
    /** Whether it is showing. */
    readonly up: boolean;
    /** What is showing, for tests and for keeping a held thing clear of it: each part's words and box. */
    info(): {
        up: boolean;
        upright: boolean;
        parts: {
            part: "stick" | "fire" | "reload" | "crouch" | "light";
            label: string;
            x: number;
            y: number;
            w: number;
            h: number;
        }[];
    };
    dispose(): void;
}
export declare function createTouchPad(o: {
    fire(down: boolean): void;
    reload(): void;
    crouch(down: boolean): void;
    light?(): void;
}): TouchPad;
