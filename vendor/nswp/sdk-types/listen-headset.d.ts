/**
 * BitBrowser as a listener ("speech/1", docs/speech.md in its repository): this page's sound goes to the browser over a
 * message port, and words come back. They are made on the headset. The browser opens no microphone for it.
 *
 * The browser posts the port to the page when it has loaded, and again when the page is given the microphone, if nobody
 * answered. One page has one port, however many keyboards it has, so it is kept here for all of them.
 */
import type { Listener } from "./listen.js";
/** A listener over one port, until it is closed for a newer one. */
export declare function headsetListener(port: MessagePort): Listener & {
    close(): void;
};
/**
 * BitBrowser's listener for this page, as it comes and as a newer one takes its place: `fn` is given it, or null while
 * there is none. Only a page at the top of its tab gets one. Returns how to stop being told.
 */
export declare function onHeadsetListener(fn: (l: Listener | null) => void): () => void;
