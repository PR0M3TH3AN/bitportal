import type * as THREE from "three";
import { type Brisk } from "./brisk.js";
import type { Controls } from "./ui/model.js";
/** Radians of turn for each pixel the mouse moves. */
export declare const LOOK_SPEED = 0.0022;
/** How far up or down a visitor can look: a little short of straight up, so the view never flips. */
export declare const PITCH_LIMIT: number;
/** Running is this many times walking. */
export declare const SPRINT = 1.75;
/** Where a visitor is looking after the mouse moved by (dx, dy) pixels. Yaw turns left for a move left; pitch is held within its limit. */
export declare function lookAfter(yaw: number, pitch: number, dx: number, dy: number, speed?: number): {
    yaw: number;
    pitch: number;
};
export interface Held {
    forward?: boolean;
    back?: boolean;
    left?: boolean;
    right?: boolean;
    sprint?: boolean;
}
/**
 * How far the held keys move a visitor facing `yaw` in `dt` seconds, over
 * the floor: [dx, dz] in metres. Walking diagonally is no faster than
 * walking straight, and looking up or down doesn't change the pace.
 */
export declare function strideOf(held: Held, yaw: number, speed: number, dt: number, sprint?: number): [number, number];
/** Which held thing a key is, or null for a key this doesn't move with. */
export declare function heldKey(code: string): keyof Held | null;
/** Where the choice is kept, for this site, unless a world names another place. */
export declare const DESK_KEY = "nswp:fps";
/** What the control says, and what is said when it is pressed. One wording, whatever draws the world. */
export declare const DESK_WORDS: {
    readonly intense: "Desk controls: intense";
    readonly casual: "Desk controls: casual";
    readonly nowIntense: "Intense: the mouse looks round. W, A, S, D walk, Shift runs, Space jumps, F uses what is in front of you, and Escape brings up this menu.";
    readonly nowCasual: "Casual: click where you want to stand, twice to run there, and drag to look round. W, A, S, D walk, Shift runs and Space jumps.";
};
/** The same two, in a brisk world (brisk.ts), whose keys do more. */
export declare const BRISK_WORDS: {
    readonly nowIntense: "Intense: the mouse looks round. W, A, S, D walk, Shift sprints, Alt walks slowly. Space jumps, Ctrl or C crouches: do both to climb onto things. E or F uses what is in front of you. Hold the right mouse button or Z to look closer. Escape brings up this menu.";
    readonly nowCasual: "Casual: click where you want to stand, twice to run there, and drag to look round. W, A, S, D walk, Shift sprints, Alt walks slowly. Space jumps, Ctrl or C crouches: do both to climb onto things. Hold the right mouse button or Z to look closer.";
};
/**
 * A way of moving that needs a mouse is not offered where there isn't one, or to a visitor who arrived using
 * their fingers on a device that has both (form.ts).
 *
 * Never in a headset's own browser: what points there is a hand or a controller, whatever the browser calls it.
 */
export declare const hasMouse: () => boolean;
/** Whether a visitor starts out moving the intense way at a desk: a saved or carried choice overrides the kit default. */
export declare function startsIntense(arrived: boolean, key?: string): boolean;
/** Keep the choice: casual is kept as plainly as intense, so a visitor who chose casual isn't asked again. */
export declare function keepIntense(on: boolean, key?: string): void;
/** Whether this site keeps a choice of how they move at a desk. */
export declare function keptIntense(key?: string): boolean;
/**
 * What a visitor is told the first time a world takes their mouse, once for each person and device: with the pointer
 * gone, the bar and the menu's button are in plain sight and can't be clicked. `key`: the menu's own key here, or null
 * where the world has none.
 */
export declare const mouseNote: (key: string | null) => string;
/** Where it is kept that they have been told. */
export declare const MOUSE_NOTED_KEY = "nswp:mouse-noted";
/** The words of the question asked once, the first time a visitor is at a desk with a mouse and no choice said or kept. */
export declare const DESK_QUESTION: {
    readonly casual: "Casual: click to walk, drag to look";
    readonly intense: "Intense: the mouse looks, keys walk";
};
export interface FpsOptions {
    /** What is clicked to look round: the canvas. */
    dom: HTMLElement;
    camera: THREE.Object3D;
    /** What is turned and moved: the camera's parent. */
    rig: THREE.Object3D;
    controls: Controls;
    /** The menu, so Escape can bring it up and looking can stop while it is open. */
    hud?: {
        readonly open: boolean;
        setOpen(open: boolean): void;
    } | null;
    /**
     * Whether the one-time question, "how you move at a desk", is this page's to ask. False where the visitor's
     * client draws the menu above this world: whoever draws the console asks, and the answer comes down as a setting
     * (visitor-switches.ts, `askDeskMoving`). Left out, it is this page's.
     */
    mayAsk?: () => boolean;
    /** A local editor needs a free cursor. Keep the saved movement choice for exploration. */
    freeCursor?: () => boolean;
    canStand(x: number, z: number): boolean;
    /** In a headset: this stands down. */
    presenting(): boolean;
    /**
     * F, or a click: use what the middle of the view points at. The click that takes the mouse is one too, so a press is
     * never lost; what must be meant (spending, signing, leaving) asks `takingMouse()` and waits for the next click.
     */
    onUse(by: "click" | "key"): void;
    /** The livelier way of moving, while a world asks for it (brisk.ts): it walks them, and slows the mouse as they look closer. */
    brisk?(): Pick<Brisk, "look" | "walk"> | null;
    /** Walking pace, in metres a second. */
    speed?: number;
    /** Crouched now (crouch.ts): walking goes at `CROUCH_PACE` of a walk, with no run. */
    crouched?(): boolean;
    /** They walked into something. */
    onBlocked?(): void;
    /** Whether the white dot in the middle of the view is wanted now (middle-dot.ts), asked each frame it would show. Left out, it always is. */
    middleDot?(): boolean;
    /** Start in it: their own client says they were moving this way where they came from. */
    arrived?: boolean;
    /** Keep the choice under this name, for this site. */
    keep?: string;
}
/**
 * Whether the press being acted on right now is also the click that takes the mouse: moving the intense way at a desk,
 * a visitor's first click on the view does both. They may only have meant to get back into the world, so a thing that
 * spends, signs, or takes them out of the world does nothing while this is true, and answers their next click. Read
 * it as the press arrives, before awaiting anything. False for every other press, and in a headset.
 */
export declare const takingMouse: () => boolean;
export interface Fps {
    /** Whether the visitor has chosen this way of moving, and nothing asks for the mouse to be left free just now. */
    readonly enabled: boolean;
    setEnabled(on: boolean): void;
    /** Whether the mouse is looking round now (the pointer is the page's). */
    readonly looking: boolean;
    /**
     * Call every frame. Returns true when this has the visitor's movement, and
     * the page's own keys and clicks should stand down.
     */
    update(dt: number): boolean;
    dispose(): void;
}
export declare function createFps(o: FpsOptions): Fps;
