/** The tab their sign-in address's question is drawn in (ui/vr-way.ts), there only while one is up. */
export declare const VR_ASKS_TAB = "bl-asks";
/** `held`: the browser held the window back. `no`: a payment that was not made, by their sign-in address's own word. */
export type RowIs = "asking" | "held" | "working" | "done" | "no" | "failed" | "unknown";
/** A press that comes up under the finger isn't taken this soon: it may have been meant for what was there. */
export declare const ROW_GUARD_MS = 900;
/** What came of it stands this long on the row; then the row is as it now is. */
export declare const ROW_DONE_MS = 4000;
export interface RowNowButton {
    label: string;
    /** The one a press on the row itself is. */
    main?: true;
}
/** As drawn. `ready`: its buttons take a press; before, they are drawn faded. */
export interface RowNowView {
    is: RowIs;
    words: string;
    small: string;
    buttons: RowNowButton[];
    ready: boolean;
    /** The row's own words, whose height it keeps. */
    was: string;
}
/** The sign-in address's window, as it was opened for a question. */
export interface RowWindow {
    /** What it is called: "BitLogin". */
    name: string;
    money: boolean;
    /** Bring it to the front, where that works. */
    front: (() => void) | null;
    still(): boolean;
    whenGone(fn: () => void): () => void;
    /**
     * Ask the sign-in address to put its question away. It never closes here: a payment that has begun goes on ("paying").
     * Null where it gives no word. Left out where nothing is asked that could be put away (signing in).
     */
    putAway?: () => Promise<"closed" | "paying" | "none" | null>;
}
/**
 * What a row says of what its press came to. Each returns what is still to be said: "" where the row is in sight and says
 * it itself, else the whole of it, for the line the menu speaks in.
 */
export interface RowHandle {
    /** It is being done, or looked for: nothing to press. */
    working(words: string, small?: string): string;
    /** `said`: more than the row has room for. */
    done(words: string, said?: string): string;
    /** Not paid, by their sign-in address's own word. */
    no(words: string, small?: string, said?: string): string;
    /** Certain that nothing was done. Stays until they press. `again` left out: only OK. Never of a payment. */
    failed(small: string, again?: () => void, said?: string): string;
    /** Nobody knows. Stays until they press, and never offers to do it again: only to look. */
    unknown(small: string, look: () => void, said?: string): string;
    /** Nothing to say: the row as it is. */
    clear(): void;
}
export interface RowsNow {
    /** How a row stands, or null for a row as it is. */
    of(id: string): RowNowView | null;
    /** The row that waits for their sign-in address now ("" where none was pressed), for whoever draws no row of it. */
    asks(): (RowNowView & {
        row: string;
    }) | null;
    /** A press on the row itself. False where the row is as it is, and the press is the row's own. */
    takes(id: string): boolean;
    /** A press on one of its buttons. */
    press(id: string, n: number): void;
    /** The row whose press is running now: one it presses in turn (Buy, which signs them in first) is that one's. */
    readonly pressing: string | null;
    /** Run what a press does, as this row's: what it opens and says is the row's. `by`: the row that pressed this one. */
    running<T>(id: string, by: string | null, again: () => void, label: () => string, act: () => T): T;
    /** Say that a renderer shows this row now. */
    seenBy(fn: (id: string) => boolean): () => void;
    asked(win: RowWindow): void;
    /**
     * A press for the sign-in address while its window is still up for another question: that one comes to the front, and
     * true is returned: this press opens nothing. Never where a window can't be brought to the front.
     */
    answerFirst(): boolean;
    held(name: string): boolean;
    here(as?: string, still?: () => boolean): RowHandle;
    /** Said in a headset for as long as it is set: a question waits at a wrist that isn't up (console.ts). */
    waits: string;
    /** What a row last said of itself, and when: for a question drawn in the menu, which is about the same thing. */
    told(): {
        is: RowIs;
        words: string;
        small: string;
        at: number;
    } | null;
    /** Press the row pressed last once more, for a question that came of it. Null where that was too long ago. */
    again(): (() => void) | null;
    /** Press "Look again" on the row that last said nobody knows. False where none does. */
    lookAgain(): boolean;
}
/** What a sign-in address is called on a row and in a line: "BitLogin", or the address of any other. */
export declare const askedName: (host: string) => string;
export declare const rowsAsked: (rows: RowsNow | undefined) => void;
/** The signer opened its window for a question, or to sign in. */
export declare const askWindowOpened: (win: RowWindow) => void;
/** The browser held it back. True where the row they pressed offers to open it again. */
export declare const askWindowHeld: (name: string) => boolean;
/** See `RowsNow.answerFirst`. */
export declare const askAnswerFirst: () => boolean;
export declare function createRowsNow(changed: () => void, tellThem?: (words: string) => void, after?: (fn: () => void, ms: number) => unknown): RowsNow;
/**
 * The list under a finger, where a row that begins to wait, or says what came of it, moves the ones under it: for as long
 * as its own buttons wait, nothing in that list takes a press. Not where their own press put it away.
 */
export declare function createListHold(): {
    moved(): void;
    readonly held: boolean;
};
