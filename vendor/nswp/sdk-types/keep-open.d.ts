export { leavingOnPurpose } from "./leaving.js";
/**
 * The keys held for the page in full screen, and whose Ctrl shortcuts are refused while they are in use: the walking
 * keys and every key of the table at a desk that a browser acts on with Ctrl, and the number row (Ctrl with a digit
 * goes to another tab). Never Escape (the browser's way out of full screen) and never M (the menu's).
 */
export declare const GAME_KEYS: readonly ["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE", "KeyR", "KeyF", "KeyC", "KeyG", "KeyT", "KeyN", "Tab", "Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];
/** What the kit says once, where the browser can't hold keys, the first time Ctrl is pressed in full screen. */
export declare const CANT_HOLD_KEYS = "This browser can't keep Ctrl+W from closing the tab.";
export interface KeepOpenOptions {
    /** A world says it is being played (`controls.setPlaying`): leaving the page is asked about. */
    playing(): boolean;
    /** The game's keys are in use (a world here means something a desk key gives): their Ctrl shortcuts are refused. */
    keysInUse(): boolean;
    /** The visitor plays at a desk, out of a headset: in full screen the game's keys are held. */
    atDesk(): boolean;
    /** Where the browser can't hold keys, the kit's one line about it. */
    say?(words: string): void;
}
export interface KeepOpen {
    /** Look again at whether the keys should be held (the way of playing changed, a headset was put on or off). */
    check(): void;
    /** Whether the game's keys are asked for now: at a desk and the page shown. They are held only in full screen. */
    readonly holding: boolean;
    /** Stop: nothing is asked, held or refused any more. */
    stop(): void;
}
/** Keep the page open while a game is played: ask before leaving, hold the keys in full screen, refuse what it may. */
export declare function keepOpen(o: KeepOpenOptions): KeepOpen;
