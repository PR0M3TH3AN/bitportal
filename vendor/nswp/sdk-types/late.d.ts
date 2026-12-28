/**
 * A file loaded only when it is wanted (`import()`), that can be asked for again. When one fails to arrive, Chromium,
 * Firefox and WebKit all remember it for as long as the page is open: the same address gives the same failure back,
 * with no second request. Under a new address it is fetched anew. (BitPortal's, measured there on 2026-12-22.)
 *
 * The first go is the plain `import()`. After a failure, each further go asks for the same file with `?again=2`, `3`….
 * The file that failed never ran, so there is no second copy of it, and what it imports keeps its own addresses. Where
 * a file IT imports is the one that failed, WebKit never asks for that one again within the page: so where somebody is
 * waiting, they are told that refreshing the page helps.
 *
 * `load` holds one `import()` with its address written in it, and nothing else: the build puts the file's built address
 * there, and it is read from the function's own text, as nothing else in the page knows it. `from` is the address of
 * the file asking. Where no address can be read (a bundler with a loader of its own), the plain way is asked each time.
 */
export declare function askAgain<T>(load: () => Promise<T>, from: string, fetchAt?: (address: string) => Promise<T>): () => Promise<T>;
/** The address in a function's one `import("…")`, or null. */
export declare const importedAddress: (text: string) => string | null;
export declare const QUIET: {
    /** How often it looks whether the place stands still, in ms. */
    readonly lookMs: 500;
    /** The pictures drawn since the page itself had loaded, and the time it has to have been so, before anything is fetched. */
    readonly frames: 30;
    readonly restMs: 2000;
    /** From one part to the next, in ms: never two at once. */
    readonly apartMs: 250;
};
/**
 * Run something once the place stands still: the page and its first files loaded, no stars up any more, in sight, and
 * drawing for a while. A page that knows better when it is ready says so with `after`. `soon`: with no rest first, for
 * what somebody would miss on the page until it has come. Returns how to call it off.
 */
export declare function onceQuiet(run: () => unknown, o: {
    frames: () => number;
    after?: PromiseLike<unknown>;
    soon?: boolean;
}): () => void;
