/**
 * Whether a move this page has just started was stopped before the next page came: Go back in BitBrowser's menu while
 * the next world is slow to answer (BitBrowser's docs/crossing.md), or a browser's own Stop. The page is still running
 * then, with everything it covered for the crossing, and its headset session is still on.
 *
 * The browser says so as `navigateerror`, from its Navigation API. Not taken from the session being seen again
 * ("visible-blurred", then "visible"): that also happens when they open BitBrowser's menu and choose to stay on the way,
 * with the world still coming.
 *
 * Called right before the move is started. Heard once, and not after this page has gone (a browser may bring it back
 * whole later); what it returns stops listening.
 */
export function whenStopped(stopped: () => void, w: Window = window): () => void {
  const nav = (w as Window & { navigation?: EventTarget }).navigation;
  if (!nav) return () => {};
  const done = (): void => {
    nav.removeEventListener("navigateerror", heard);
    w.removeEventListener("pagehide", done);
  };
  const heard = (): void => {
    done();
    stopped();
  };
  nav.addEventListener("navigateerror", heard);
  w.addEventListener("pagehide", done);
  return done;
}
