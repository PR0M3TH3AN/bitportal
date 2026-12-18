export interface Fresh {
    /** The site has been updated since this page was loaded. */
    readonly stale: boolean;
    /**
     * Ask now. `returning` is true when the visitor has just come back to the page (it became visible, or a browser
     * brought it back from memory): then, if it is stale and they aren't busy, it is loaded again at once.
     * Resolves to whether it is stale.
     */
    check(returning?: boolean): Promise<boolean>;
    /** Load the page again, for the latest. */
    reload(): void;
    stop(): void;
}
export interface FreshOptions {
    running?: string | null;
    /** The mark of what this page was made from, or null if the host gives none. Left out: the page's and its script's own. */
    stamp?: () => Promise<string | null>;
    /** Whether the visitor is in the middle of something a reload would break: in a room, in a headset, writing. */
    busy?: () => boolean;
    /** The site was updated and the page wasn't loaded again: say so. Called once. */
    onStale?: () => void;
    /** Load the page again. Left out: `location.reload()`. */
    reload?: () => void;
    /** The time now, in milliseconds. For tests. */
    now?: () => number;
    /** For tests: watch nothing by itself, and wait to be asked. */
    manual?: boolean;
    /**
     * Word of a new build, from whoever has it: calls `fn` each time, and returns what stops it. Left out: on a page
     * on a local host, its development server's (`localBuilds`); everywhere else, none.
     */
    builds?: (fn: () => void) => () => void;
}
/**
 * A development server's word of each new build of this site (`LOCAL_BUILD_PATH`; scripts/serve-local.mjs), for a
 * page on a local host. A server without it answers with nothing, and nothing more is asked. A deployed site never.
 */
export declare function localBuilds(fn: () => void): () => void;
/**
 * Load the page again, having first asked for it afresh. A plain reload asks the site whether the page has
 * changed, and where its HTML hasn't, the browser goes on with the copy it kept and the headers that copy came
 * with: the page's content rules among them, however they have changed since. Asking for the page outright
 * replaces that copy, headers and all, so the page that then loads is under the rules its site sends today.
 * (Every page is also marked so that it changes with its rules, core `stampPage`: this is for a page that isn't.)
 */
export declare function reloadAfresh(ready?: () => boolean, prepare?: () => Promise<boolean>): Promise<boolean>;
export declare const runningBuild: () => string | null;
export declare function watchFresh(o?: FreshOptions): Fresh;
