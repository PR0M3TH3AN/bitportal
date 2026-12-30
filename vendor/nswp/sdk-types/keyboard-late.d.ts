import type { Keyboard, KeyboardOptions } from "./keyboard.js";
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
export declare const KEYS_LATE: {
    /** Keys that come sooner than this after the press aren't announced: they are the answer themselves. In ms. */
    readonly slowMs: 600;
    /** Asked this long ago and only here now, they don't come up by themselves: somebody may be at something else. In ms. */
    readonly keptMs: 15000;
    readonly coming: "One moment, the keyboard is loading…";
    readonly failed: "The keyboard didn't load. Press again, or refresh the page.";
    readonly ready: "The keyboard is here now. Press again.";
};
/** The page's own line, for what the keyboard has to say before it is there to say it, and the taking back of it (console.ts). */
export declare function setKeysSayOfPage(say: (line: string) => void, unsay?: (line: string) => void): void;
/** `load` is for tests: the file with the keys. */
export declare function createKeyboard(o: KeyboardOptions, load?: () => Promise<Pick<typeof import("./keyboard.js"), "createKeys">>): Keyboard;
