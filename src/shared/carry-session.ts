/**
 * Passing a headset session on through a page that only sends the visitor somewhere else: `/go/` on the way home from a
 * world, or on the way to change their look, which sends them on to the room at once.
 *
 * BitBrowser carries a move made while a session is held into the next page (docs/plans/airlock-in-vr.md, "Keeping
 * the headset on across the move"), and grants the page it carried a session with no press (`sessiongranted`). A page
 * that moves on without taking that session hasn't held one, so there is nothing for BitBrowser to carry. So such a
 * page takes the granted session and moves while holding it. Elsewhere nothing carries a session, and the page moves
 * at once, as it always did.
 *
 * The grant is listened for from the moment this is loaded: a browser says it early (as the kit's `whenSessionGranted`).
 */

let granted = false;
const waiting = new Set<() => void>();
try {
  // One browser stops running the page altogether when asked to listen: it is left alone, as the kit leaves it.
  if (typeof navigator !== "undefined" && navigator.xr && !/WebXRViewer\//i.test(navigator.userAgent)) {
    (navigator.xr as unknown as EventTarget).addEventListener("sessiongranted", () => {
      granted = true;
      for (const fn of [...waiting]) fn();
      waiting.clear();
    });
  }
} catch {
  /* not offered here */
}

/** How long a page that is only passing through waits for the grant: well inside BitBrowser's 3 s for a world to enter. */
export const GRANT_WAIT_MS = 1500;

/** Kept while the page moves on: the session BitBrowser carries. */
let holding: XRSession | null = null;

/**
 * Move to `href` (replacing this page in the history), holding the granted session where there is one to hold. `carry`
 * says whether to try at all: the visitor left a headset session, in BitBrowser, in a page of its own (not a frame).
 */
export async function moveOnCarried(href: string, carry: boolean, o: { wait?: number; xr?: XRSystem | undefined; go?: (href: string) => void } = {}): Promise<void> {
  const go = o.go ?? ((h: string) => location.replace(h));
  const xr = o.xr ?? (typeof navigator !== "undefined" ? navigator.xr : undefined);
  if (carry && xr) await takeGranted({ ...(o.wait !== undefined ? { wait: o.wait } : {}), xr });
  go(href);
}

/**
 * The session the browser grants with no press, taken and held: where it is granted within `wait`. Null where none
 * is, or it couldn't be started. Held until the page goes, so that what it moves to is carried in the headset.
 */
export async function takeGranted(o: { wait?: number; xr?: XRSystem | undefined; ask?: () => Promise<XRSession | null> } = {}): Promise<XRSession | null> {
  const xr = o.xr ?? (typeof navigator !== "undefined" ? navigator.xr : undefined);
  if (!xr) return null;
  if (holding) return holding;
  const now = granted || (await new Promise<boolean>((resolve) => {
    const done = () => resolve(true);
    waiting.add(done);
    setTimeout(() => {
      waiting.delete(done);
      resolve(granted);
    }, o.wait ?? GRANT_WAIT_MS);
  }));
  // Asked for here, or (`ask`) taken from the kit where it asked first thing on arriving (go/arrive.ts).
  const ask = o.ask ?? (() => xr.requestSession("immersive-vr", { optionalFeatures: ["local-floor", "hand-tracking"] }));
  if (now) holding = await ask().catch(() => null);
  return holding;
}

/** Let go of a session taken here, where the page stays after all. */
export async function releaseHeld(): Promise<void> {
  const s = holding;
  holding = null;
  try {
    await s?.end();
  } catch {
    /* already ended */
  }
}

/** For tests: say the grant came. */
export function grantForTest(): void {
  granted = true;
  for (const fn of [...waiting]) fn();
  waiting.clear();
}

/** For tests: whether a session is held as the page moves. */
export function holdingForTest(): boolean {
  return !!holding;
}
