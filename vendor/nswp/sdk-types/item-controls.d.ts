/**
 * Pressing what is in your hand (protocol/17-items.md): the same two presses on every kind of device.
 *
 * An item that does something says what its presses are called ("Fire", "Reload"). They are offered the way
 * everything else is:
 *
 * - **On a touch screen, under the thumb** (thumb-presses.ts; the owner, 2026-11-22, option B): a sight in the
 *   middle of the view, the first press as a large round button by the right thumb and the second as a smaller one
 *   (by the left thumb, if the visitor says so). The first press sends along the sight. A tap on the view is a walk,
 *   exactly as with nothing in hand: on a touch screen a tap never fires.
 * - **On the bar,** everywhere but a touch screen (where they are under the thumb). At a desk they come right after
 *   the place's own first keys (the place, Leave, the microphone: `barInOrder`), so they are its number keys after
 *   those, and before anything else, so a narrow screen never leaves one off. In a headset they lead the menu's bar
 *   (`headsetBar`), and a tag over the holding hand says its trigger and its B or Y (held-tag.ts).
 * - **A click on the view, at a desk,** is the first press, and what it sends out goes where the visitor clicked
 *   (`tap`, which the world calls from its own handling of a press, after its panels). A press held is not: that
 *   is still how they walk. So an item that reloads on a press when it is empty is reloaded by a click.
 * - **At a desk in the intense way of moving,** the mouse button is the first press, since the pointer is the
 *   view's there, and the other mouse button, held, aims along the item's sight where it has one. R is the second
 *   press, in either way of moving. Which buttons and which key are the one table's (core `MEANING_TABLE`), as
 *   every world's are.
 * - **In a headset,** the trigger of the hand that holds it is the first press (`trigger`, which the world calls
 *   from its own handling of a trigger, after anything of its console that the hand was pointing at), and its B, or
 *   Y on the left, the second.
 *
 * Nothing is offered while the item in hand does nothing, or its logic isn't running.
 *
 * **A thing with a lamp or a laser** (held-lamp.ts) has them on F and T at a desk, in either way of moving, and E uses
 * things while such a thing is in hand, as F does with anything else; on a phone one button goes round them; in a headset
 * the trigger of the hand on its front grip does (`lamps`, which the world calls from its own handling of a trigger).
 *
 * And **"Swap hands"**, in the Bag tab while anything is held (`swap`): what is held goes into the other hand, nothing
 * dropped between. At a desk and on a phone it is drawn on the other side of the view; in a headset it is in the other
 * hand, as when the free hand grabs it (presence.ts, `SWAP_REACH`).
 */
import type * as THREE from "three";
import type { Play } from "./play.js";
import { type Lit } from "./held-lamp.js";
import type { Controls } from "./ui/model.js";
import { createThumbPresses } from "./thumb-presses.js";
export interface ItemControlsOptions {
    /** What is in play now (`presence.play`), or null in a world with no items. */
    play(): Play | null;
    /** Which hand holds the item in a headset (`presence.holdingHand`): its controller's index, or -1. */
    holdingHand(): number;
    /** The view: a press of the mouse on it, while the pointer is the view's, is the first press. */
    dom?: HTMLElement | null;
    /** They began, or stopped, aiming along the sight of what they hold (`presence.setSighting`). */
    sight?: (on: boolean) => void;
    /** Whether a headset session is running: nothing is put under the thumb then. */
    presenting?: () => boolean;
    /**
     * Taking what is held into the other hand (`presence.swapHands`, `presence.heldSide`), and whether anything is held:
     * the "Swap hands" press is offered while something is. Left out, it isn't offered.
     */
    swap?: {
        holds(): boolean;
        side(): "left" | "right";
        swap(): void;
    };
    /**
     * The lamp and the laser of what is in hand: which it has, what is on, and turning them (`presence.lamps`, `setLit`).
     * While it has a flashlight F is that, and E does all that F does with anything else in hand (means.ts, `useOnE`).
     * Left out, none are offered.
     */
    lamps?: {
        has(): Lit;
        lit(): Lit;
        set(lit: Partial<Lit>): void;
        /** Whether the lamp's light shows the moment it is turned on. Until it does, turning it on says so. Left out, it always does. */
        ready?(): boolean;
    };
    /** The desk's keys are the page's own just now (a world being built, seen from above): the held thing's rest. */
    keysAway?(): boolean;
}
/** A press shorter than this is a tap; one held longer is the visitor walking, as it always was. */
export declare const TAP_MS: 320;
/** How long the line that says how a thing is pressed stands, in milliseconds. */
export declare const HINT_MS = 3000;
/** What is said when a lamp is turned on whose light is still being made ready, and how long it stands at most, in milliseconds: some worlds never get that light. */
export declare const LAMP_WARMING = "Flashlight warming up\u2026";
export interface ItemControls {
    /** Call when what is held, or what it does, may have changed. */
    refresh(): void;
    /** A trigger was pressed in a headset, on nothing of the console: true if that was the item's first press. */
    trigger(hand: number): boolean;
    /**
     * The view was pressed, at a desk, on none of the visitor's panels: `ray` is where, and `heldMs` for how long.
     * True if that was the item's first press, sent the way they pressed: the world then does nothing else with it.
     * `pointerType` is the press's own (a `PointerEvent`'s): a touch is never the item's, it is a walk. Left out,
     * the device they last pressed with decides.
     */
    tap(ray: {
        origin: THREE.Vector3;
        direction: THREE.Vector3;
    }, heldMs: number, pointerType?: string): boolean;
    /** The next of light, laser, both and off, for what is in hand: false where it has neither. */
    lamps(): boolean;
    /** What a phone's button for them says now, or "" where what is in hand has neither. */
    lampWords(): string;
    /** What is under the thumb now, for tests. */
    thumbs(): ReturnType<ReturnType<typeof createThumbPresses>["info"]>;
    dispose(): void;
}
export declare function addItemControls(controls: Controls, o: ItemControlsOptions): ItemControls;
