/**
 * What the blank frames of the room's wall say (docs/plans/the-room-is-home.md).
 *
 * Saved doors live in the browser they were saved in, and with the account. Somebody who saved some on a computer and
 * opens their room on a headset, not signed in there, finds blank frames that say "Save a door and it goes here", as
 * if theirs were lost. So for whoever isn't signed in the first blank frame says where they are, with the sign-in the
 * menu has; the next still says how one is saved. With one blank frame left, it is the saving one.
 */
export type Blank = "sign-in" | "save";

export const SAVE_ONE = "Save a door\nand it goes here";
export const DOORS_ELSEWHERE = "Saved doors on another device?\nSign in to see them here.";

/** What each of `count` blank frames is for, in their order. `signedOut` only once that is known. */
export function blankFrames(count: number, signedOut: boolean): Blank[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => (i === 0 && signedOut && count > 1 ? "sign-in" : "save"));
}
