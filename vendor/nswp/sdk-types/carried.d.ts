/** How long after the world's controls are up the line is said: once the view is there to say it in. */
export declare const CARRIED_SAY_MS = 1500;
/** The words for what stayed behind, the first time they're asked for on this address; null after, or where nothing did. */
export declare function whatStayed(storage?: Pick<Storage, "getItem" | "setItem"> | null | undefined): string | null;
/** Say what stayed behind, once, a moment after a world's controls are up. */
export declare function sayWhatStayed(controls: {
    say(text: string): void;
}, storage?: Pick<Storage, "getItem" | "setItem"> | null): void;
