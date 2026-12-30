/**
 * The key on the corner of the menu's button, while the page holds the mouse.
 *
 * Moving the intense way at a desk the pointer is the view's, so nothing can be pressed and no hint comes up on hover: the
 * button itself then says which key it is, as the bar's keys do (BitPortal's session, 2026-12-28: once the first line was
 * gone, nothing on the page named the menu's key).
 */
import type { UiView } from "./model.js";
/** What brings the menu up from where they are. "" where nothing need be said: the pointer is free, or the menu is up already. */
export declare function menuKeySaid(view: Pick<UiView, "keys" | "world">, now: {
    mouse: boolean;
    open: boolean;
    up: boolean;
}): {
    menu: string;
    quiet: string;
};
/** Whether this page holds the mouse: no pointer of theirs is on it. */
export declare const pageHoldsMouse: () => boolean;
