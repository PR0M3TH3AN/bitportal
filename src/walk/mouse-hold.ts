/**
 * A browser that won't let the page hold the mouse. At a desk the mouse looks round from the start (the kit's intense
 * way): refused, a visitor turns only as far as the window's edge, with a pointer they can't see. They get the casual
 * way on this page, where a plain click works. What they chose is kept as it was.
 */

/** Said when the browser wouldn't hold the mouse. */
export const MOUSE_REFUSED = "Your browser kept the mouse, so click a door to go to it, click where you want to stand, and drag to look round.";
/** How long after a press on the view a refusal is that press's, in milliseconds. */
export const REFUSED_WITHIN = 2000;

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
