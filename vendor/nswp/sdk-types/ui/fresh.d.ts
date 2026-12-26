/**
 * The control that tells a visitor the world they are in has been updated,
 * and loads the latest (fresh.ts; protocol/09-what-a-world-owes.md, "Always
 * the latest"). It is in every world's console, and also on the bar when an update is available.
 */
import { type Fresh } from "../fresh.js";
import type { Controls, UiAction } from "./model.js";
export declare const sayInVr: (controls: Controls, presenting: () => boolean) => void;
/**
 * Whether a reload now would break what they are doing: in a room with someone else, or with their microphone open;
 * writing; signing in (BitLogin's grant would go to a page that is gone); a program running in a terminal here, which
 * ends with the page; or what `busy` adds (in a headset, say).
 * In a room alone, it is not: everyone joins the open room as they arrive (protocol/06), and a reload puts them back
 * in it, so counting that as busy left every world with rooms never loading a new build by itself.
 */
export declare function reloadWouldBreak(controls: Pick<Controls, "view">, busy?: () => boolean): boolean;
/**
 * Automatic updates only on safe returns. Manual updates always require confirmation. A world can refuse either and
 * verify its own checkpoint.
 *
 * `prepare` is asked last, once the site has answered and just before the page is loaded again, and is told whether a
 * person pressed (`manual`) or it happens by itself. True: the page is loaded again. False: it is kept open, and they
 * are told. Words: kept open, and told in those words, or not at all where they are empty (they chose to stay, and know
 * it). It may take as long as it needs, and nothing else reloads meanwhile. So a page whose own client is about to
 * reload the whole tab can leave it unanswered while that goes on: there is then one reload, the client's. It should
 * still answer in the end if the tab stays, or the row says "Checking world…" for good. Not asked where `fresh` is
 * given: then the reload is that watcher's own.
 */
export declare function freshAction(controls: Controls, opts?: {
    busy?: () => boolean;
    prepare?: (how: {
        manual: boolean;
    }) => Promise<boolean | string>;
    safe?: () => boolean;
    fresh?: Fresh;
}): UiAction;
