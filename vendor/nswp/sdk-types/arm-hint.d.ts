/**
 * When the first-time hint for the menu on the wrist (`FIND_ARM_LINE`) is said in a headset: once no board has been read
 * for half a second (board-read.ts). In front of one all the while, it comes after half a minute all the same, by the board
 * and not over it: it is how the menu is found. Somebody who opens the menu first has found it, and never hears it. It
 * follows the owner's rule for everything of this kind: "they should be there when the user needs them and gone when they
 * are not needed or might get in the way".
 *
 * The hint alone waits: everything else that is said comes at once. The console owns it (console.ts).
 */
/** First guesses: seconds with nothing being read before the hint comes, and the longest it waits for that. */
export declare const ARM_HINT: {
    readonly clearS: 0.5;
    readonly waitS: 30;
};
export interface ArmHint {
    /**
     * Each frame, at `now` (seconds), until it is `done`: whether to say the hint now. `reading` is whether a board is being
     * read, and `busy` while another line is up, which the hint never takes the place of.
     */
    frame(now: number, reading: boolean, busy: boolean): boolean;
    /** Out of the headset: the waiting begins again next time. */
    away(): void;
    /** The menu was opened, or the hint said on another visit: nothing more to say. */
    stop(): void;
    readonly done: boolean;
}
export declare function createArmHint(): ArmHint;
