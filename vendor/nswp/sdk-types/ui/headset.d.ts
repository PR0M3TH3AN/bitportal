/**
 * Run this each time the browser says a session may start with no press at all, and now if it already has.
 * `again` is false for the first time on this page (a session carried through a door) and true for each after it (a
 * session given back on the same page, as after a sign-in window over it closed). Returns how to stop.
 */
export declare function whenSessionGranted(fn: (again: boolean) => void): () => void;
export interface HeadsetOffer {
    remove(): void;
    /** The press that was taken didn't start a session. The next one is tried. */
    failed(): void;
}
/**
 * Put the offer up. `enter` is called on a press anywhere but on the way to stay, and must start the session in
 * that same turn (a browser allows it only then). `stay` is called when they would rather look round on the
 * screen: with the link, or Escape. Whoever put it up takes it down (`remove`), once a session has started or
 * they have chosen to stay.
 */
export declare function offerHeadset(title: string, enter: () => void, stay: () => void, opts?: {
    asked?: boolean;
    back?: boolean;
    open?: boolean;
    waiting?: Promise<void>;
}): HeadsetOffer;
