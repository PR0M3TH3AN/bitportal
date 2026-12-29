/**
 * What the kit says (`controls.say`), in a headset: one line, low in view, for a few seconds. At a desk and on a
 * phone the flat controls show what is said in their strip; in a headset that page isn't drawn, so until this, "In
 * your hand.", "Put away.", a refusal's reason and the like were a sound at most (the orchestrator, 2026-12-01: every
 * flat function is in VR).
 *
 * As the desk's strip: one line at a time, the newest in place of the last, gone after as long as the strip keeps it
 * (`sayStays`: 4.2 seconds for a short line, a little more for each letter past sixty, ten at most), so the same
 * words are up as long in both ways. Not a thing to read while moving: it stays where it came up, and follows only
 * once the visitor has turned or walked well away.
 *
 * Where: low in front of the eyes, `SAID_LINE.ahead` out and `below` down (about 24 degrees under the line of sight),
 * just above the console's Menu button while the menu is put away, and under the open menu's bar: below what is
 * aimed at, which is mostly ahead. It is never in the way of a ray: what is pointed at through it is what is pressed.
 * Only the word More, on a line with the rest of its words behind it (`controls.say(text, more)`, the room's notice),
 * can be pointed at and pressed, by the console's own `pick` (`hit`): pressed, the rest shows in place, as the flat
 * strip's More does (the orchestrator, 2026-12-15: "VR is the point: the headset should be able to read the rest too").
 * And More gives way to a door or a button behind it, which is what they came for (`SAID_MORE`, menu-aim.ts): just
 * arrived, a near door's middle is behind this line, and a press meant for it read out the rest (BitPortal, 2026-12-24).
 *
 * One line comes before what is being said: where to look for what they just opened (`rowsNow.waits`, "It's on your
 * wrist."). What it takes the place of is said on afterwards, for the time it had left.
 *
 * The console owns it (console.ts), so every world with the kit's console has it, with nothing for the world to do.
 */
import * as THREE from "three";
import { type Controls } from "./ui/model.js";
import type { PressBoard } from "./press-boxes.js";
export declare const SAID_LINE: {
    /** How far ahead of the eyes, and how far below them, in metres. */
    readonly ahead: 0.8;
    readonly below: 0.36;
    /** How wide, in metres, and in the canvas's own pixels (the menu's words come out a little larger than the sheet's). */
    readonly wide: 0.36;
    readonly px: 360;
    /** The most rows a long line wraps to; past that it ends in "…". */
    readonly rows: 3;
    /** The most rows the whole of a line takes once its More is pressed (the room's notice is six). */
    readonly opened: 8;
    /** Seconds to come up, and to go. */
    readonly fadeIn: 0.15;
    readonly fadeOut: 0.3;
    /** How far, in metres, where it would be now is from where it is before it moves there. */
    readonly settle: 0.35;
    /** What a line that waits took the place of comes back within so many seconds, and with so many left at least. */
    readonly keeps: 10;
    readonly worth: 1;
    /** Drawn after the menu (30) and before the hands (40). */
    readonly order: 35;
};
/**
 * What the console's `pick` says for the word More. A page that asks `pick` itself, not through `createMenuAim`, lets a
 * door or a button of its own on the same ray go first where it hears this.
 */
export declare const SAID_MORE = "said-more";
export interface SaidLine {
    object: THREE.Mesh;
    /** The words up now, or "" (for tests). */
    readonly showing: string;
    /** Up now with the rest of its words behind More, not yet pressed: the console picks it then (`hit`). */
    readonly pressable: boolean;
    /** Whether a ray falls on the word More (only while `pressable`): the console's `pick` asks. */
    hit(raycaster: THREE.Raycaster): boolean;
    /** Where it can be pressed, while it can (menu-aim.ts). */
    board(): PressBoard | null;
    /**
     * Each frame, with the eyes, the way they face (level part used), and the object it hangs in (the console's group),
     * or with `presenting` false to put it away.
     */
    update(dt: number, head: THREE.Vector3, facing: THREE.Vector3, parent: THREE.Object3D, presenting: boolean, beside?: SaidBeside | null): void;
}
/**
 * Where the line goes while the menu is open, so it is never over it: a point by the menu, the line's top there and
 * hanging down from it (`up` false: under the open menu's bar), or its bottom there (`up` true: over the menu on the
 * wrist, where the hand is under it). The line is as big in view there as it is low in front of the eyes.
 */
export interface SaidBeside {
    at: THREE.Vector3;
    up: boolean;
    /**
     * The way the menu lies, in the room, for one that lies along an arm: the line lies the same way, below the menu's own
     * lower edge. Upright and turned to the eyes, it stood slanted across a menu looked down on (seen 2026-12-21). Left
     * out for an upright menu.
     */
    lies?: THREE.Quaternion | null;
}
export declare function createSaidLine(controls: Controls): SaidLine;
