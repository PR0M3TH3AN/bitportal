/** What the kit asks a headset session for, here and in `addViewControls`: the same, so the one may stand for the other. */
export declare const ARRIVE_SESSION_INIT: XRSessionInit;
/** The quiet room's card: its size in metres, how far ahead it hangs, and its picture's pixels. */
export declare const ARRIVE_CARD: {
    readonly wide: 1.2;
    readonly tall: 0.3;
    readonly ahead: 2;
    readonly px: readonly [1024, 256];
};
export interface ArriveImmersiveOptions {
    /** The world's name on the card ("Arriving at …"). The page's title, or its host, if not given. */
    title?: string;
    /** The card's colour, as `#rrggbb`: the world's own accent. The kit's own, if not given. */
    accent?: string;
}
export interface ArrivalTimes {
    /** When `arriveImmersive` was called, and when the session was asked for and given (ms from the page's start), or null. */
    called: number | null;
    asked: number | null;
    given: number | null;
    /** When the world took it over, or null. */
    taken: number | null;
    /** What it was asked for on: the browser's grant, or the arrival saying they were in a headset; null if not asked. */
    why: "grant" | "arrival" | null;
}
/**
 * Ask for a carried headset session the moment the browser grants one, and hold it until the world takes it over.
 * Call it first thing, before the scene is built. Calling it again does nothing.
 */
export declare function arriveImmersive(o?: ArriveImmersiveOptions): void;
/**
 * The session asked for on arriving, for the world's renderer to take over (`renderer.xr.setSession`): null if none
 * was asked for, or it was taken already. Once taken, the kit's quiet room stops drawing; the promise is null if the
 * browser refused it, or it ended before it was taken.
 */
export declare function takeArrival(): Promise<XRSession | null> | null;
/** When each step of arriving came, for a trial or a meter. */
export declare function arrivalTimes(): ArrivalTimes;
