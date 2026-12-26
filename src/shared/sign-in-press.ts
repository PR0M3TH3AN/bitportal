/**
 * "Sign in", pressed on one of this site's own pages (the front page, the lobby, the Library), carried to the room it
 * opens. Someone who pressed it has already chosen: the room brings BitLogin's panel up as it opens, where it used to
 * open its menu on You for them to press Sign in a second time.
 *
 * A browser forgets a press when the page changes, and the page that keeps the screen shows the panel only at a press,
 * so that no world can put a sign-in in front of someone (src/shell/main.ts). This note stands for that one press. It
 * is kept for this tab by this site alone: a link can't carry it and a world can't write it. It is good once, for a
 * minute, and all it can do is show BitLogin's own question, which they still answer there.
 */
const KEY = "bitportal:sign-in-pressed";
/** Long enough for the room to open on a slow phone, and no longer. */
export const SIGN_IN_PRESS_MS = 60_000;

/** Note the press on a page's own Sign in link. One that opens another tab isn't noted: this tab stays where it is. */
export function noteSignInPress(link: HTMLElement): void {
  link.addEventListener("click", (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    try {
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* nothing kept: the room opens its menu on You, as it did */
    }
  });
}

/** When it was pressed, if that was within the minute; null otherwise. Left where it is, for the room to take. */
export function signInPressedAt(now: number = Date.now()): number | null {
  try {
    const at = Number(sessionStorage.getItem(KEY));
    return at > 0 && now >= at && now - at < SIGN_IN_PRESS_MS ? at : null;
  } catch {
    return null;
  }
}

/** Whether it was pressed just now, asked by the room: the note is gone once it has been. */
export function takeSignInPress(now: number = Date.now()): boolean {
  const at = signInPressedAt(now);
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* nothing was kept */
  }
  return at !== null;
}
