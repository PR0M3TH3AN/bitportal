/**
 * What the blank frames of the room's wall say (docs/plans/the-room-is-home.md).
 *
 * Saved doors live in the browser they were saved in, and with the account. Somebody who saved some on a computer and
 * opens their room on a headset, not signed in there, finds blank frames that say "Save a door and it goes here", as
 * if theirs were lost. So for whoever isn't signed in the first blank frame says where they are, with the sign-in the
 * menu has; the next still says how one is saved. With one blank frame left, it is the saving one.
 */
export type Blank = "sign-in" | "save";

/**
 * What each says, in two parts. `far` is large and short enough to be read from where people arrive, ten metres off; coming
 * near, it steps back to a heading and `near` grows in under it, so that the two read as one sentence.
 */
export const BLANK_WORDS: Record<Blank, { far: readonly string[]; near: readonly string[] }> = {
  "sign-in": { far: ["Doors on", "another", "device?"], near: ["Sign in to", "see them here."] },
  save: { far: ["Save", "a door"], near: ["and it goes here"] },
};

/** From here on out only the large words stand; from `NEAR` in, all of them. Between the two they go over with each step. */
export const FAR = 7;
export const NEAR = 4;

/** How much of the way from the large words (0) to the whole sentence (1) somebody `metres` away is. */
export function nearness(metres: number, motion = true): number {
  // With reduced motion there is nothing in between.
  if (!motion) return metres < (FAR + NEAR) / 2 ? 1 : 0;
  const k = Math.min(1, Math.max(0, (FAR - metres) / (FAR - NEAR)));
  return k * k * (3 - 2 * k);
}

/** Where the two parts stand at `k`: the size of each (1: as drawn), and how high its middle is, in metres. The rest follows close under its heading, which is a line shorter where a door is saved. */
export function blankPose(k: number, says: Blank = "sign-in"): { far: { size: number; y: number }; near: { size: number; y: number } } {
  return { far: { size: 1 - 0.45 * k, y: 1.36 + 0.14 * k }, near: { size: k, y: says === "save" ? 1.14 : 1.02 } };
}

/** What each of `count` blank frames is for, in their order. `signedOut` only once that is known. */
export function blankFrames(count: number, signedOut: boolean): Blank[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => (i === 0 && signedOut && count > 1 ? "sign-in" : "save"));
}
