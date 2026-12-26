/**
 * A keyboard to type on inside a headset.
 *
 * Asked for by a field of the kit's menu, its keys are the lower part of that menu, right under the field; asked for by
 * a scene, it is a sheet of its own with the menu's look (key-sheet.ts). For a terminal it is a board under the screen.
 *
 * It is drawn by the page, in the scene, so it works on every headset: the
 * keys are pressed with a select, like everything else. A real keyboard
 * joined to the headset types into it as well, and so does a paste. Where a
 * headset's browser offers its own keyboard to a page, one key hands over to
 * it; that is the visitor's choice, because few browsers have it and it has
 * been tried on none here. A Paste key types what is on the headset's
 * clipboard, where the browser gives it to the page; where it won't, the
 * keyboard says so in the headset and hands over to the headset's own
 * keyboard, whose paste is the browser's own. Never by ending the session.
 *
 *   const keyboard = createKeyboard({ scene, camera, accent });
 *   const text = await keyboard.ask({ title: "A note", multiline: true });   // null if they gave up
 *   // each frame: keyboard.update(t)
 *   // with a ray: const hit = keyboard.pick(raycaster); keyboard.aim(hit); on select: keyboard.press(hit)
 *
 * Better, and what `createMenuAim` (menu-aim.ts) does for a page: hand by hand, `down` as the trigger goes down and `up`
 * as it is let go. The key under the hand then is the one typed, at once, however the hand moves while it pulls.
 */
import * as THREE from "three";
import { type FieldFits } from "./keys.js";
import { type Voice } from "./speech.js";
import type { PressBoard } from "./press-boxes.js";
import { type KeySheet } from "./key-sheet.js";
export interface KeyboardOptions {
    scene: THREE.Scene;
    camera: THREE.Camera;
    accent?: THREE.ColorRepresentation;
    textColor?: string;
    /** The headset session, if there is one: asked whether its browser has a keyboard of its own to offer. */
    session?: () => XRSession | null | undefined;
    /** What turns speech into words, where a page has its own. Left out, the keyboard makes one. */
    voice?: Voice;
}
export interface AskOptions {
    /** What is being asked for, shown over the words. */
    title: string;
    value?: string;
    /** More than one line: enter starts a new one, and Done ends. */
    multiline?: boolean;
    maxLength?: number;
    /** What it is for, where that decides its keys: a number, a color, or something written as it is (an address, a search). */
    fits?: FieldFits;
    /** What the key that ends it says: "Search", "Send". "Done" where it isn't said. */
    does?: string;
    /** The menu's own: which of its fields this is, and the sheet its keys come up on. */
    id?: string;
    /** Which thing the field is about (`UiAction.about`): what isn't sent is kept for it. Left out, nothing is kept. */
    about?: string;
    on?: KeySheet;
}
export interface LiveOptions {
    /** What the keys go to, shown over them. */
    title: string;
    /** Each press, as it happens: the bytes a terminal takes. */
    onKey(bytes: string): void;
    /** The visitor put it away, or something else took the keyboard. */
    onClose?(): void;
}
export interface Keyboard {
    readonly group: THREE.Group;
    /** Whether it is up. */
    readonly open: boolean;
    /** Whether it is up for a terminal: every key sent as it is pressed. */
    readonly isLive: boolean;
    /** Whether it is up as the lower part of a menu, under that menu's own field: then the menu isn't put away for it. */
    readonly inMenu: boolean;
    /**
     * Speaking instead of typing. Where something can turn speech into words
     * (the visitor's own computer, or their browser), the keyboard has a Speak
     * key. Anything else that takes text can use the same one button.
     */
    readonly voice: Voice;
    /**
     * Put the keyboard up for something that takes keys as they are typed, a
     * terminal. It has Esc, Tab, Ctrl and the arrows, and stays up until it is
     * put away. A real keyboard is the caller's to listen to.
     */
    live(o: LiveOptions): void;
    closeLive(): void;
    /** Put the keyboard up in front of the visitor and wait. Resolves with what they wrote, or null if they gave up. */
    ask(o: AskOptions): Promise<string | null>;
    /** Put it away, as if they gave up. */
    cancel(): void;
    /** What this ray points at: a name to hand to `aim()` and `press()`, or null. While it is up it is in the way of what is behind it. */
    pick(raycaster: THREE.Raycaster): string | null;
    /** Mark the key this hand points at. A page that points with one hand at a time leaves `hand` out. */
    aim(hit: string | null, hand?: number): void;
    /** A whole press at once, for a page that has only that. */
    press(hit: string): void;
    /**
     * This hand's trigger went down on `hit`: a letter is typed now, and delete or an arrow repeats while it is held. What
     * ends the writing, and what a browser allows only at a finished press (Speak, Paste, the headset's own keyboard), is
     * done as it is let go. True where there was a key.
     */
    down(hit: string, hand: number): boolean;
    /** Let go, on `hit` or null. True where this press began on the keyboard: then it is no press of anything else. */
    up(hit: string | null, hand: number): boolean;
    /** This hand's press came to nothing: its trigger ended with no press, or the hand is gone. */
    drop(hand: number): void;
    /** Its keys, and where they are, while it is up (menu-aim.ts). */
    boards(): PressBoard[];
    /** Where a key is in the world, for a test to point at. */
    pointOf(hit: string): THREE.Vector3 | null;
    /** What is written so far, and which keys are showing. */
    info(): {
        open: boolean;
        live: boolean;
        title: string;
        value: string;
        layer: string;
        shift: string;
        ctrl: boolean;
        keys: string[];
        voice: string;
        notice: string;
    };
    update(t: number): void;
    dispose(): void;
}
/**
 * What the keyboard says when Paste gets nothing, in the headset, in place of its title. Refused with no keyboard of
 * the headset's own to hand over to, it says what every row that reads what was copied says (`copiedRefused`,
 * client-frame.ts): in a world shown inside another page, why, and what does work.
 */
export declare const PASTE_SAID: {
    readonly empty: "Nothing to paste: the clipboard is empty.";
    /** The browser refused, and the headset has its own keyboard: handed over to it. */
    readonly toSystem: "This browser keeps its clipboard from the page. Paste with the headset's keyboard, open now.";
    /** The browser refused, and there is no keyboard of the headset's own: `copiedRefused`'s words, for "the words". */
    readonly refused: (inFrame?: boolean) => string;
};
export declare function createKeyboard(o: KeyboardOptions): Keyboard;
