/**
 * Arriving at `/go/` from a headset, on the way into a world: kept in VR from the first moment (the owner,
 * 2026-12-15: travel from site to site stays in VR).
 *
 * - **Shown at once** (`window.nswp.showArrival()`, BitBrowser's docs/bridge.md, chromium 0026): a page between two
 *   worlds that needs the visitor asks BitBrowser to show it in VR now, not after its 3-second wait, and BitBrowser
 *   doesn't give up on it. No press needed. Anywhere else it is undefined, and nothing is called.
 * - **Asked for first thing** (the kit's `arriveImmersive`, kit 0.159.0): at the browser's grant the kit asks for
 *   the session at once and holds it, drawing its quiet room ("Arriving at The Airlock"), until the chamber's
 *   `addViewControls` takes it over. It comes from the kit's own file the chamber (`go/vr.ts`) is drawn with
 *   (`../shared/kitArrive.ts` names what is used of it), so the two share one held session. A desk or phone visitor
 *   never loads it.
 */
import type { ArriveImmersiveOptions } from "nswp-sdk/three";

/** The kit's arriving, as this page uses it. */
export interface ArriveKit {
  arriveImmersive(o?: ArriveImmersiveOptions): void;
  takeArrival(): Promise<XRSession | null> | null;
  /** What the kit asks a headset session for (kit 0.163.0): its own features, and any a page added. */
  sessionInit?(): XRSessionInit;
}

/**
 * What a session is asked for where the kit isn't loaded (a desk or phone visitor's page never loads it): the kit's own
 * `ARRIVE_SESSION_INIT`, kept the same by test/arrive-in-vr.test.ts. It was `local-floor` alone, so a session this
 * site asked for itself had no hand tracking, and someone using their hands crossed with none.
 */
export const SESSION_INIT: XRSessionInit = { optionalFeatures: ["local-floor", "hand-tracking"] };

type Hint = { can?: (name: string) => boolean; showArrival?: () => Promise<boolean> };

/** Asked to be shown in VR now, where the browser has the hint. Whether it was asked. */
export function showArrivalNow(w: Window = window): boolean {
  const n = (w as Window & { nswp?: Hint }).nswp;
  try {
    if (!n?.can?.("showArrival") || typeof n.showArrival !== "function") return false;
    void Promise.resolve(n.showArrival()).catch(() => false);
    return true;
  } catch {
    return false;
  }
}

/** The Airlock's card in the kit's quiet room. */
export const ARRIVE_AS: ArriveImmersiveOptions = { title: "The Airlock", accent: "#3df2a0", style: "wormhole" };

/**
 * Shown at once, and the session asked for first thing. Resolves the kit, for taking the session it holds; null
 * where it couldn't be loaded.
 */
export function arriveFromHeadset(o: { w?: Window; load?: () => Promise<ArriveKit> } = {}): Promise<ArriveKit | null> {
  showArrivalNow(o.w);
  const load = o.load ?? (() => import("../shared/kitArrive.js"));
  return load()
    .then((kit) => {
      // Only a headset visitor's /go/ gets here (the Airlock's own fragment says `immersive`): asked for at once, with
      // no grant, as well as at one (kit 0.159.3), and held the same.
      kit.arriveImmersive({ ...ARRIVE_AS, immersive: true });
      return kit;
    })
    .catch(() => null);
}

/**
 * How a page passing the session on (go/through.ts) asks for it, where the kit may hold it already: the kit's held
 * session where it asked, else its own request. A tick first, so that at a grant the kit, listening too, has asked.
 * Where the kit's comes to nothing (refused, or ended before it was taken), asked for here after all: the door is
 * still handed on in the headset where a session can be had (desktop run of PR 502, go-straight-through).
 */
export function askThroughKit(kit: ArriveKit | null, ask: (init: XRSessionInit) => Promise<XRSession | null>): () => Promise<XRSession | null> {
  // Asked for as the kit asks: the same features, its own and any a page added.
  const init = (): XRSessionInit => kit?.sessionInit?.() ?? SESSION_INIT;
  return async () => {
    if (!kit) return ask(init());
    await new Promise((r) => setTimeout(r, 0));
    const held = kit.takeArrival();
    return (held ? await held.catch(() => null) : null) ?? ask(init());
  };
}
