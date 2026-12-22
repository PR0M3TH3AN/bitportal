/**
 * Whether a move this page has just started was stopped before the next page came: Go back in BitBrowser's menu while
 * the next world is slow to answer (BitBrowser's docs/crossing.md), or a browser's own Stop. The page is still running
 * then, with everything it covered for the crossing, and its headset session is still on.
 *
 * The browser says so as `navigateerror`, from its Navigation API. Not taken from the session being seen again
 * ("visible-blurred", then "visible"): that also happens when they open BitBrowser's menu and choose to stay on the way,
 * with the world still coming.
 *
 * The same event also comes when this page moves again, though the first load may still be under way: even
 * `history.replaceState` ends the first move's event (Chromium's NavigationApi::DispatchNavigateEvent). The new move's
 * own `navigate` follows it at once, in the same call, so an error with one right behind it isn't a stop. After a write
 * of the page's own address the browser has nothing more to say of the load, so from then on, and only then, a stop is
 * taken from the session being seen again.
 *
 * Called right before the move is started. Heard once, and not after this page has gone (a browser may bring it back
 * whole later); what it returns stops listening.
 */
export function whenStopped(stopped: () => void, w: Window = window, session: () => XRSession | null | undefined = () => null): () => void {
  const nav = (w as Window & { navigation?: EventTarget }).navigation;
  if (!nav) return () => {};
  /** Since the last error: the move that ended the one before it, if one did. */
  let next: { sameDocument: boolean } | null = null;
  let seen: XRSession | null = null;
  let away = false;
  const done = (): void => {
    nav.removeEventListener("navigateerror", failed);
    nav.removeEventListener("navigate", moved);
    w.removeEventListener("pagehide", done);
    seen?.removeEventListener("visibilitychange", look);
    over = true;
  };
  let over = false;
  const say = (): void => {
    if (over) return;
    done();
    stopped();
  };
  const look = (): void => {
    if (seen?.visibilityState !== "visible") away = true;
    else if (away) say();
  };
  const moved = (e: Event): void => {
    next = { sameDocument: (e as Event & { destination?: { sameDocument?: boolean } }).destination?.sameDocument === true };
  };
  const failed = (): void => {
    next = null;
    setTimeout(() => {
      if (over) return;
      if (!next) return say();
      if (!next.sameDocument || seen) return;
      seen = session() ?? null;
      away = !!seen && seen.visibilityState !== "visible";
      seen?.addEventListener("visibilitychange", look);
    }, 0);
  };
  nav.addEventListener("navigateerror", failed);
  nav.addEventListener("navigate", moved);
  w.addEventListener("pagehide", done);
  return done;
}
