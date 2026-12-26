/**
 * Out of VR for a moment, and back in one press (docs/backlog/bitlogin-from-a-headset.md, everything-in-vr.md). The
 * owner, 2026-11-25: "just make it as rare and a seemless as possible", and "the only thing that should force us out
 * of VR is the initial phone pairing and the browsers immurrsive VR site to site limitation".
 *
 * A headset draws nothing but the world, so BitLogin's own screens (its panel, its window, its page for signing in
 * from a phone) can't be seen in one. Where a press needs one, `outOfVr` ends the session itself and opens it, in
 * that same press; then "Back into VR" is up over the page, pressable once BitLogin's screen has gone, and one press
 * goes back in where they were (place, facing, what is in hand: ending a session moves nothing).
 *
 * Kept small and replaceable: only the few reasons in `VR_ASIDE` come here, and a test of the kit's own source holds
 * it to them (packages/sdk/test/vr-aside.test.ts). Once BitLogin's screens are drawn in VR for a visitor who chose
 * that, the wallet's, Files', buying's and an Allow's go away from here. Handed on from `nswp-sdk/three` (`outOfVr`,
 * `whenWindowGone`, `Opened`, `VrAsideWhy`), for a world's own presses that need BitLogin's screens.
 */
import { type Controls } from "./model.js";
/** Why a press goes out of VR: the few things only BitLogin's own screens can do. */
/**
 * `file`: a file from the headset's own storage, for a row that takes one. No browser lets a page pick one inside
 * immersive VR, the same kind of limit as going from site to site (given 2026-11-25). For a visitor who chose BitLogin's
 * VR way, their BitLogin Files will be offered in VR instead, once BitLogin's half is released.
 */
export declare const VR_ASIDE: readonly ["sign-in", "phone", "secure", "wallet", "files", "buy", "allow", "file"];
export type VrAsideWhy = (typeof VR_ASIDE)[number];
/**
 * What the press opened. `shown`: whether BitLogin's screen is up (false: the browser refused a window). `gone`: when
 * it has gone again (closed, or answered), and "Back into VR" may be pressed.
 */
export interface Opened {
    shown: boolean;
    gone: Promise<void>;
}
/** What a page with a headset session lends `outOfVr` (three.ts, `addViewControls`). */
export interface VrAsideHost {
    presenting(): boolean;
    /** End the session. Nothing about where they stand or what they hold changes. */
    end(): Promise<void>;
    /** Put up "Back into VR", pressable once `waiting` is done. */
    back(waiting: Promise<void>): void;
    /** Put up one press that opens BitLogin, where the browser refused to from inside VR; then "Back into VR". */
    openFromHere(open: () => Opened): void;
}
/** Said by `addViewControls` for the controls of a page that can be in a headset. */
export declare function hostVrAside(controls: Controls, host: VrAsideHost): void;
/**
 * What each way out says in VR, every time, before it goes (the owner took a session ending into a flat page with no
 * word for a crash, 2026-12-09): why, what to do out there, and that "Back into VR" brings them back.
 */
export declare const VR_ASIDE_SAYS: Record<VrAsideWhy, string>;
/**
 * What is said where the browser shows the page's window in the headset (`windowsShownInVr`) and it opened there: the
 * visitor stays in VR, so nothing about leaving, and only the phone's says to finish elsewhere. A file from the device
 * is never such a window.
 */
export declare const VR_WINDOW_SAYS: Record<Exclude<VrAsideWhy, "file">, string>;
/**
 * How long the line is up in VR before the session ends: long enough to read the first time on a device, shorter
 * after. Both well inside the few seconds a browser lets a press open a window.
 */
export declare const VR_ASIDE_HOLD: {
    readonly firstMs: 2500;
    readonly laterMs: 1500;
};
/**
 * Whether the browser shows a window this page opens where the visitor is, a headset included (browser/spec.md,
 * section 4, `nswp.can("windows")`: BitBrowser draws it as a panel over the world). Found by asking, never by which
 * browser it is; a browser that doesn't say so is taken not to.
 */
export declare function windowsShownInVr(): boolean;
/** How often a window shown in VR checks that the session is still on, while the window is up. */
export declare const OUTSIDE_END_LOOK_MS = 500;
/**
 * Open BitLogin's screen for `why`, from the visitor's press. Out of a headset it just opens, and in one where the
 * browser shows a page's window in the headset (`windowsShownInVr`) it opens there, the session kept, and says so
 * (`VR_WINDOW_SAYS`); should VR end there without the kit (the headset paused), "Back into VR" is put up, pressable once
 * the window has gone. In one elsewhere, it says why in VR (`VR_ASIDE_SAYS`) and holds that line up (`VR_ASIDE_HOLD`); then the screen is
 * opened, still from the press, the session ended, and "Back into VR" put up. Where a window was refused, one press on the flat page opens it. In a
 * headset what comes back says `shown: true` at once (it is on its way), and `gone` when the screen opened has gone.
 */
export declare function outOfVr(controls: Controls, open: () => Opened, why: VrAsideWhy): Opened;
/** A window of BitLogin's: gone once it is closed. Watched, since a closed window says nothing. */
export declare function whenWindowGone(win: Window | null): Promise<void>;
/**
 * BitLogin's screen opened by the signer or the client, which could be the client's panel or a window: gone when
 * the client says its panel has closed, or, for a window, when it is seen closed or this page has the focus back.
 */
export declare function whenScreenGone(panel: boolean): Promise<void>;
