/**
 * Which button does what, by the hand that holds it, in a headset (docs/backlog/hands-everywhere-and-hand-swap.md,
 * part 3; the owner, 2026-12-09: "The dart guns reload also seems missing from the buttons"). While a thing that does
 * something is held, its presses are its holding hand's: the trigger is the first ("Fire"), and B, or Y on the left,
 * the second ("Reload"; the owner's choice of 2026-12-01). The held hand closes round the thing and its controller
 * isn't drawn, so nothing in view said so.
 *
 * A small tag just above the holding hand says it, in the menu's look:
 *
 *     Trigger  Fire
 *     B        Reload
 *
 * Shown for a few seconds each time such a thing is taken up (or goes to the other hand), and again whenever the
 * thumb rests on that hand's B or Y (the controller feels a touch before a press), for a moment after it leaves.
 * Otherwise it is away: nothing stays in view. It turns to face the visitor, and moves with the hand.
 *
 *   const tag = createHeldTag();
 *   scene.add(tag.group);
 *   // each frame: tag.update(dt, { grip, side, does, touching, camera, accent })
 */
import * as THREE from "three";
export declare const HELD_TAG: {
    /** How long it shows when a thing is taken up, or changes hands, in seconds. */
    readonly firstS: 5;
    /** How long it stays once the thumb has left B or Y, in seconds. */
    readonly afterTouchS: 1.2;
    /** How long it takes to come and go, in seconds. */
    readonly fadeS: 0.2;
    /** How wide it is, in metres. */
    readonly width: 0.1;
    /** How far above the holding hand's grip, in metres. */
    readonly above: 0.11;
};
/** What the thing in hand does on each press (`play.does`). */
export interface HeldDoes {
    use?: string | null;
    second?: string | null;
}
/** The tag's lines, by the hand that holds it: [the control, what it does]. None where the thing does nothing. */
export declare function heldTagLines(does: HeldDoes | null, side: "left" | "right"): [string, string][];
/** Where the tag stands: what it last said, how long it has left, and how far it has come in. */
export interface HeldTagState {
    key: string;
    left: number;
    k: number;
}
export declare const HELD_TAG_START: HeldTagState;
/**
 * One frame of it: `key` names what is held and in which hand ("" for nothing that does something), `touching` whether
 * the holding hand's thumb is on its B or Y. Shown on a new key for `firstS`, and while touching and `afterTouchS`
 * after; faded in and out over `fadeS`.
 */
export declare function stepHeldTag(s: HeldTagState, o: {
    dt: number;
    key: string;
    touching: boolean;
}): HeldTagState;
export interface HeldTag {
    /** Add this to the scene. */
    readonly group: THREE.Group;
    /**
     * Each frame, in a headset: the holding hand's grip and side, what the thing does, whether the thumb is on B or Y,
     * the camera it faces, and the accent. `grip` null (nothing held, or not presenting) puts it away.
     */
    update(dt: number, o: {
        grip: THREE.Object3D | null;
        side: "left" | "right" | null;
        does: HeldDoes | null;
        touching: boolean;
        camera: THREE.Camera;
        accent?: string;
    }): void;
    /** Puts it over the hand again, as that is now: right before a picture, when whatever carries the hand has moved on. */
    place(): void;
    /** What it shows now, for tests: its lines, the hand, and how far it has come in (0 away, 1 shown). */
    readonly shown: {
        lines: [string, string][];
        side: "left" | "right" | null;
        k: number;
    };
    dispose(): void;
}
/** The tag above the holding hand, in a headset. */
export declare function createHeldTag(): HeldTag;
