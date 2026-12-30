/**
 * The kit's held hands: a see-through blue hand holding a see-through controller, for each side, in a headset with a
 * Quest's controllers (docs/backlog/hands-in-a-headset.md, part 2). Made by the 3D artist for the owner (bitportal-art
 * c30f660; packages/sdk/assets/hands/PROVENANCE.md), authored in WebXR grip space, so each goes straight onto its
 * controller's grip. The owner, 2026-11-25: "Use the live game as the testing ground. Ill let you know if they feel
 * off".
 *
 * Carried with the kit and served by the world itself, beside the kit's sounds (`hands/kit/`), never fetched from
 * anyone else while someone plays. Fetched once: on the first controller that is a Quest's, or before it where somebody is
 * known to wear a headset (`fetchHeldHands`), so a visitor on a flat screen fetches none of it.
 *
 * The hand's clips are moved as the artist named them: `hold`, `index-rest`/`index-pulled` by the trigger,
 * `fingers-open`/`fingers-squeezed` by the grip, and one of `thumb-lower`, `-upper`, `-stick`, `-rest` or `-up` by
 * which control the thumb is on. A file that has them also gives the thumb pressing (`thumb-lower-pressed`, `-upper-` and
 * `-stick-`) and riding the stick as it tilts (`thumb-stick-ride`), eased from one to another (held-thumb.ts); one
 * without them is moved as it always was. The controller's trigger, grip, buttons and stick move by its own parts, as the
 * WebXR Input Profiles code moves them. Not part of the package's entries.
 */
import * as THREE from "three";
import type { PadLike } from "./actions.js";
export type HeldSide = "left" | "right";
/** A Quest's controllers, by the profile ids a headset gives them: the ones these hands are made for. */
export declare function wantsHeldHands(profiles: readonly string[] | undefined): boolean;
export interface HeldModel {
    /** The hand and its controller, in grip space. */
    readonly group: THREE.Group;
    /**
     * Move them as the controller is held now, at `now` in ms (nothing is done when it is held just as it was last time and
     * the thumb is where it was going).
     */
    pose(pad: PadLike | null | undefined, solid?: boolean, now?: number): void;
    /**
     * How much of each of its clips it is drawn with, for tests and trials. A thumb that presses or rides the stick is moved
     * by its own poses: the control it is on is said by how far along it is to it, and each pressed clip by how far in.
     */
    weights(): Record<string, number>;
    /**
     * The hand's palm node (the artist's `palm`: -Y out of the palm, -Z the way the fingers run), where a held thing
     * goes by its grip; null where the hand's file has none.
     */
    readonly palm: THREE.Object3D | null;
    /**
     * Hold a thing (protocol/17-items.md, "Where it is held from"), or put it down with null. While one is held the
     * controller isn't drawn, and the hand closes round the thing by the artist's clip for its grip (`hand-<pose>-<side>`,
     * at how far the grip closes), over `hold`, in place of the trigger, grip and thumb clips. A hand whose file has no
     * such clip closes by `fingers-squeezed` as far.
     */
    hold(grip: {
        pose: "wrap" | "pinch" | "flat" | "trigger";
        amount: number;
    } | null): void;
    /** What it holds by, for tests: the clip and how far, or null. */
    readonly holding: {
        pose: string;
        amount: number;
        clip: boolean;
    } | null;
    /** Whether it is closed round something now: `holding !== null`, with no copy made, to be asked every frame. */
    readonly closed: boolean;
}
/** Which control the thumb is on, from the xr-standard buttons: A/X lower, B/Y upper, the stick, the thumb rest, or none. */
export declare function thumbOn(b: PadLike["buttons"]): "lower" | "upper" | "stick" | "rest" | "up";
type Loaded = {
    scene: THREE.Group;
    animations: THREE.AnimationClip[];
};
/**
 * How long a controller whose hand is still under way is drawn as nothing, in ms: past it the kit's own drawing is
 * shown until the hand is there. With the time a hand's programs may take (`WARM.handsWithinMs`), nobody holds
 * nothing for more than a second.
 */
export declare const HAND_WAIT_MS: number;
/**
 * Fetch the files of both hands ahead, for somebody who wears a headset but whose controllers haven't been told of yet.
 * The bytes alone, after everything the world itself is waiting for: nothing is made of them before `heldHand` asks, so
 * no picture is held up by them. One that fails is asked for again then.
 */
export declare function fetchHeldHands(at: string): void;
/**
 * The held hand and controller for `side`, from the world's `at` (where it serves the kit's hand files, for example
 * "/hands/kit/"). `finish` is given each mesh as it is made, so the kit draws it as it draws a hand (last, and not
 * aimed at). Null where the files couldn't be had: the kit's own drawing is kept then.
 */
export declare function heldHand(at: string, side: HeldSide, finish: (root: THREE.Object3D) => void): Promise<HeldModel | null>;
/** The held hand and controller from their files: exported for tests. */
export declare function buildHeldHand(ctl: Loaded, hand: Loaded, side: HeldSide, finish: (root: THREE.Object3D) => void): HeldModel;
/** The held hand on a grip, where one is drawn there. */
export declare function heldModelOn(grip: THREE.Object3D | null): HeldModel | null;
export {};
