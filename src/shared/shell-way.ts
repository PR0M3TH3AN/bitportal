/**
 * The page that keeps the screen, by its address, and whether a page of BitPortal goes into it: on their own, needing
 * nothing else, so the front page can ask them and load nothing more (src/landing/main.ts). The rest is src/shared/shell.ts.
 */

/** The page that holds the screen. */
export const SHELL_PATH = "/shell/";

/** Where this tab keeps that it is to go the ordinary way: the page that holds the screen didn't work here. */
export const PLAIN_KEY = "bitportal:plain";

/**
 * Whether a page of BitPortal opened by its own address should be shown inside the page that keeps the screen
 * instead (the owner, 2026-11-21: "should be our new default process and the old method should be our fall back").
 *
 * On every device (the owner, later that day, having tried it on a phone: "works well on mobile. Make it the
 * default for all modes. Including VR"). It began as a desk's alone, since a desk is where a filled screen is
 * lost at every door; but it is also what draws the sign-in address's panel over the world, so a phone and a
 * headset's browser want it as much. Where a screen can't be filled at all the page says so, and worlds offer no
 * control for it (`holds` in src/shell/main.ts).
 *
 * Not in a frame already, and not in a tab that has been told to go the ordinary way (`?plain=1`, or the page
 * that holds the screen having found that what it showed didn't come up). That stays: it is the way back for a
 * browser this turns out not to work in.
 */
export function shellWanted(w: Window = window): boolean {
  try {
    if (w.top !== w) return false;
    const asked = new URLSearchParams(w.location.search).get("plain");
    if (asked === "1") w.sessionStorage.setItem(PLAIN_KEY, "1");
    if (asked === "0") w.sessionStorage.removeItem(PLAIN_KEY);
    return w.sessionStorage.getItem(PLAIN_KEY) !== "1";
  } catch {
    return false;
  }
}

