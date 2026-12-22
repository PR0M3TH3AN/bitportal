/**
 * Two answers for someone at a desk whose mouse looks round (the kit's intense way, where a doorway is walked into and
 * a click never opens it: `pressOf`, "use").
 *
 * - A click on a door says so, instead of nothing: the first two times in a visit.
 * - A browser that won't let the page hold the mouse leaves them looking only as far as the window's edge, with a
 *   pointer they can't see. They get the casual way on this page, where a click works. What they chose is kept as it was.
 */

/** Said when a click meets a door. */
export const WALK_IN = "Walk in with W.";
/** How many times it is said in a visit. */
export const WALK_IN_MOST = 2;
/** Said when the browser wouldn't hold the mouse. */
export const MOUSE_REFUSED = "Your browser kept the mouse, so click a door to go to it, click where you want to stand, and drag to look round.";
/** How long after a press on the view a refusal is that press's, in milliseconds. */
export const REFUSED_WITHIN = 2000;

/** Counts the clicks that met a door: true while the line is still to be said. */
export function doorClicks(): (met: { door: boolean; item: boolean; does: string }) => boolean {
  let said = 0;
  return ({ door, item, does }) => door && !item && does === "nothing" && said < WALK_IN_MOST && ++said > 0;
}

/**
 * Whether the browser has refused this page the mouse. Only a refusal of the visitor's own press on the view counts,
 * and only on a page that never held it: a browser also refuses for a moment after Escape lets the mouse go.
 */
export function mouseHold(): { pressed(at: number): void; held(): void; failed(at: number): boolean; readonly refused: boolean } {
  let press = -Infinity;
  let everHeld = false;
  let refused = false;
  return {
    pressed: (at) => void (press = at),
    held: () => void (everHeld = true),
    /** True the one time it becomes refused. */
    failed(at) {
      if (refused || everHeld || at - press > REFUSED_WITHIN) return false;
      return (refused = true);
    },
    get refused() {
      return refused;
    },
  };
}
