import * as THREE from "three";
import { type Comfort, type Handedness, type PadState } from "./actions.js";
import { MOVE_NOTE, MOVE_QUESTION } from "./comfort-controls.js";
import { type HandThrow } from "./throw.js";
import { type Strike } from "./swing.js";
export { MOVE_NOTE, MOVE_QUESTION };
import type { Controls } from "./ui/model.js";
export interface GrabOptions {
    /** How close a hand must be, in metres from the thing's surface. Default 0.1. */
    reach?: number;
    /** May it be picked up by pointing at it from a distance and squeezing? It comes to the hand. Default true. */
    far?: boolean;
    /** Taken from a distance, does it come to the hand? False keeps it at arm's length and moves it from there: right for something large. Default true. */
    pull?: boolean;
    /**
     * When let go: stay where it is put, go back to where it was, or fly as thrown: with the hand's own speed and way
     * over its last tenth of a second, turning as the wrist turned, and falling, until it comes to rest on the floor
     * (throw.ts; no help at all). Default "stay".
     */
    release?: "stay" | "return" | "throw";
    onGrab?: (slot: number) => void;
    /** Let go, and how it was thrown (`handThrow`): nought from a still hand. A world's own game may fly it itself. */
    onRelease?: (slot: number, thrown: HandThrow) => void;
    /**
     * While held, its swing meeting a shape of the world is a strike (swing.ts): told what it met, where, and how hard
     * (its speed there), at least `STRIKE_LEAST` and one strike on one thing per `STRIKE_AGAIN`. No help. Default false.
     */
    strikes?: boolean;
    onStrike?: (slot: number, met: THREE.Object3D, strike: Strike) => void;
    /** While held, being held across the front of the body is a block (`isBlocking`): told as it begins and ends. */
    blocks?: boolean;
    onBlock?: (slot: number, on: boolean) => void;
}
export interface XrInputOptions {
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    /** The object that moves the visitor around; the camera is inside it. */
    rig: THREE.Object3D;
    camera: THREE.Camera;
    /**
     * The visitor arrived from a headset moving the intense way (their own client says so): they move that way
     * here too. A preference, and theirs to change.
     */
    arrivedIntense?: boolean;
    /** May the visitor's head be at (x, z)? Walking stops where this says no. Left out, anywhere. */
    canStand?: (x: number, z: number) => boolean;
    /**
     * Whether a thing thrown may fly on through (x, z) at height y: left out, where a visitor could stand. A page with
     * solid things (solids.ts) says they are passed over above their height, as a ball goes over a bench.
     */
    canFlyThrough?: (x: number, z: number, y: number) => boolean;
    /**
     * Step to where the controller in this slot points, exactly as a `select` on
     * the floor would. Called when a stick pushed forward is let go. Left out,
     * a stick doesn't step, and pointing and selecting still does.
     */
    stepFrom?: (slot: number) => void;
    /**
     * The pace of stepping (stroll.ts), shared with the world's own steps: a step backwards with the stick is
     * taken only when it allows, so stepping back is no faster than any other way of going.
     */
    pace?: {
        take(metres: number): boolean;
    };
    /**
     * No longer called: every face button is the world's, and the menu is on the arm (console.ts; the owner,
     * 2026-12-09). Kept so a page that still gives it builds; B or Y on a free hand is `onUpper`.
     * @deprecated
     */
    onMenu?: () => void;
    /** B or Y went down on a hand that holds nothing with a second press: the world's to use, by that hand's slot. */
    onUpper?: (slot: number) => void;
    /**
     * The slot of the hand that holds an item now (`presence.holdingHand`), or -1: its B or Y is the item's second
     * press (`onSecond`), and the menu is on the free hand's (the owner, 2026-12-01). Left out, nothing is held.
     */
    holding?: () => number;
    /** B or Y went down on the hand that holds an item: its second press (Reload). */
    onSecond?: (slot: number) => void;
    /** Whether the console is open: then B or Y reloads nothing. */
    menuOpen?: () => boolean;
    /**
     * No longer called: B or Y held summoned the console, which is now on the arm, turned palm up, where no world can
     * take it (console.ts). Kept so a page that still gives it builds.
     * @deprecated
     */
    onSummon?: () => void;
    /** The jump button (A or X) went down. Give it the world's jump: `() => jump.jump()` (jump.ts). */
    onJump?: () => void;
    /** The light on the controllers and hands. */
    accent?: THREE.ColorRepresentation;
    /** Give the visitor their choices under "Moving" in the controls. */
    controls?: Controls;
    /** Draw controllers and hands. Default true. A world with hands of its own turns this off. */
    models?: boolean;
    /**
     * Where this world serves the kit's held hands (packages/sdk/assets/hands/, copied beside the page as the kit's
     * sounds are), for example "/hands/kit/". Given, a Quest's controllers are drawn as the kit's see-through hand
     * holding a see-through controller, moved by the trigger, grip and thumb (held-hands.ts). Left out, or where they
     * can't be had, the kit's own drawing is kept, as for any other controller.
     */
    handsAt?: string;
    /** Keep the hand readable over transparent scenery while using an editor. */
    solidHands?: () => boolean;
    /**
     * Whether the sticks are the menu's just now: while a ray rests on the headset's menu, a stick scrolls it and
     * doesn't also walk or turn the visitor (`XrConsole.scrolling`). Left out, never.
     */
    sticksTaken?: () => boolean;
    /** A world can reserve horizontal movement on the left stick for tool size. */
    leftXForTool?: () => boolean;
}
export interface XrInputInfo {
    comfort: Comfort;
    /** What is in each of the two slots. */
    slots: {
        hand: Handedness;
        kind: "controller" | "hand" | "none";
        pad: PadState;
    }[];
    /** Slots choosing where to step: a stick is held forward. */
    aiming: number[];
    /** What each slot holds, by the name given to `grabbable`, or null. */
    holding: (string | null)[];
    /** How much of the view's edge is darkened, 0 to 1. */
    narrow: number;
    /** How dark the whole view is just now, 0 to 1: above 0 only while the kit fades a jump. */
    dark: number;
    /** How dark the view was as each of the last few jumps was made: 1 for a faded one, 0 for a cut. For tests. */
    jumped: number[];
    /** Buzzes sent so far, for tests: nothing else can see one. */
    pulses: number;
}
export interface XrInput {
    readonly comfort: Comfort;
    /** Whether the visitor moves the intense way in a headset: walking and turning smoothly. */
    readonly intense: boolean;
    /** Change how the visitor moves. `keep` remembers it as their choice, for this site. */
    setComfort(patch: Partial<Comfort>, keep?: boolean): void;
    /** Call once per frame with the seconds since the last one. */
    update(dt: number): void;
    /**
     * Make a jump: `fn` moves the visitor at once (a step, a respawn, a teleporter). In a headset, for someone whose
     * `fade` setting is on (casual's default), the view fades to black, `fn` runs while it is dark, and the view comes
     * back: nothing is seen to move. Otherwise `fn` runs now, an instant cut, as intense keeps.
     */
    jump(fn: () => void): void;
    /** Make something a visitor can pick up. Returns a function that takes that back. */
    grabbable(object: THREE.Object3D, opts?: GrabOptions): () => void;
    /** True while a pinch in this slot is holding something: its `select` picked that up, and is not a press. */
    claimed(slot: number): boolean;
    /** A short buzz in the hand, where the controller can. Strength 0 to 1, length in milliseconds. */
    pulse(slot: number, strength?: number, ms?: number): void;
    /** The last thing let go, and how it was thrown: for a trial, and a world that wants to know. Null before any. */
    readonly lastThrow: {
        slot: number;
        thrown: HandThrow;
    } | null;
    /** The last strike, by which hand, on what (its name) and how hard: for a trial. Null before any. */
    readonly lastStrike: {
        slot: number;
        met: string;
        strike: Strike;
    } | null;
    /** The hands holding something across the front of the body now (`blocks`), by slot. */
    readonly blocking: number[];
    info(): XrInputInfo;
    dispose(): void;
}
/**
 * Where the visitor's own hands come in the order of drawing: after the menu a headset shows (`MENU_ORDER`,
 * console.ts), and so over it.
 */
export declare const HANDS_ORDER = 40;
/**
 * The visitor's own hands are drawn last, and over the menu, wherever they are held.
 *
 * The menu in a headset is drawn over the room with no regard to what is nearer, so that a wall can't hide it. Drawn
 * the usual way, a hand was painted first and the menu over it: a visitor reaching for a row lost sight of the hand
 * they were reaching with. The owner, 2026-11-24: "we need to make sure that the menu is not drawn above the hands
 * in VR", and then "ok lets draw the hands last".
 *
 * So everything under `root` is drawn in the last pass, after the menu. It is still hidden by what is really in
 * front of it in the room (a wall a hand is put through), since it keeps its place in depth; the menu keeps none.
 * Whatever is drawn of a hand goes through here: the kit's controller and joints today, and a better model or a
 * world's own when there is one.
 */
export declare function drawnLast(root: THREE.Object3D): void;
export declare function createXrInput(opts: XrInputOptions): XrInput;
