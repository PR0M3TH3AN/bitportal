/**
 * What the kit asks a headset session for, here and in `addViewControls`: the same, so the one may stand for the other.
 * These are the kit's own; a world adds its own to every ask with `sessionFeatures`, and `sessionInit()` is what is
 * asked with.
 */
export declare const ARRIVE_SESSION_INIT: XRSessionInit;
/**
 * Ask every headset session the kit asks for, from now on, for these WebXR features too: `"layers"` (projection layers,
 * which multiview needs), `"depth-sensing"`, `"hit-test"`, `"anchors"`, any the browser knows. In place of wrapping
 * `navigator.xr.requestSession`. Always optional: a browser without one still gives the session, and the session's
 * `enabledFeatures` says what it was given. Call it first thing, before `arriveImmersive` (or give them to it as
 * `features`), so the session asked for on arriving has them too: a session already asked for keeps what it was
 * asked with. A name given twice is asked for once.
 */
export declare function sessionFeatures(...names: string[]): void;
/** What the kit asks a headset session for now: `ARRIVE_SESSION_INIT`, with any feature a world added. */
export declare function sessionInit(): XRSessionInit;
/** The quiet room's card: its size in metres, how far ahead it hangs, and its picture's pixels. */
export declare const ARRIVE_CARD: {
    readonly wide: 1.2;
    readonly tall: 0.3;
    readonly ahead: 2;
    readonly px: readonly [1024, 256];
};
export interface ArriveImmersiveOptions {
    /** "wormhole": the crossing's own stars, moving on where the page before left them (hyperspace.ts), until the target renderer takes this same XR session. */
    style?: "chamber" | "wormhole";
    /**
     * Whether things may move here, asked each frame: a page's own answer, where it knows the visitor's setting (their
     * client's menu, say). Left out, it is what they brought with them, or chose on this site. A device that asks for
     * less motion always wins. For "wormhole".
     */
    motion?: () => boolean;
    /** The world's name on the card ("Arriving at …"). The page's title, or its host, if not given. */
    title?: string;
    /** The card's colour, as `#rrggbb`: the world's own accent. The kit's own, if not given. */
    accent?: string;
    /**
     * The page's own arrival says the visitor left a headset session to come (BitPortal's `#…&xr=1`, an Airlock's own
     * fragment): asked for at once, with no grant, exactly as on a `#nswp=` arrival that says `immersive`. The same held
     * session, and a refusal the same: asked again at a grant. Leave it out (or false) and only `#nswp=` is read; false
     * never stops that.
     */
    immersive?: boolean;
    /** WebXR features to ask every headset session for, this one first (`sessionFeatures`): `["layers"]`, say. */
    features?: string[];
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
/** Whether a headset session has been asked for on arriving: whoever is here wears one, before a controller says so. */
export declare const headsetComing: () => boolean;
/**
 * The session asked for on arriving, for the world's renderer to take over (`renderer.xr.setSession`, then
 * `sayInputSources(session)`, so its controllers reach the world): null if none
 * was asked for, or it was taken already. The kit's quiet room draws on until the world's own layer takes its place,
 * so it is still up, and still moving, while the world makes its shader programs (warm.ts); the promise is null if the
 * browser refused it, or it ended before it was taken.
 */
export declare function takeArrival(): Promise<XRSession | null> | null;
/**
 * Tell three of the controllers a session has already. three connects a controller (`renderer.xr.getController(i)`,
 * and with it every select and squeeze) only when the session says a source was added, after `setSession`. A session
 * held before the world's view took it over (`arriveImmersive`) had said so already, to no one: the visitor
 * arrived in VR with nothing they pressed reaching the world (Worlds, COMBATRIG, 2026-12-15). So it is said again, once,
 * for the sources there are now. A session just started has none yet. `heard`: sources the session has said it added
 * since just before `setSession`, which three heard itself: they are left out, as three would tell its controllers of
 * them again ("connected" a second time).
 */
export declare function sayInputSources(session: XRSession, heard?: Iterable<XRInputSource>): void;
/**
 * How the start gives the held room its frames: after this much work a pause is taken, and one waits this long at most
 * for a frame (less once one didn't come: a headset taken off gives none, and the start must never hang).
 */
export declare const STARS_TURN: {
    readonly afterMs: 90;
    readonly waitMs: 100;
    readonly againMs: 20;
};
/** Is a carried session asked for or held (`arriveImmersive`), with the world being built behind it? */
export declare const starsHeld: () => boolean;
/**
 * Between two pieces of a world's start: lets the held room draw a frame, so the stars go on while the world is built.
 *
 *   buildTheHall();
 *   await pauseForStars();
 *   buildTheGarden();
 *
 * No session is carried (a flat page): it is settled already, and the start runs on in the same task as without it.
 * Asked for and not yet given, the page only gets a turn to hear the answer. Called often it costs little: nothing is
 * waited for until `STARS_TURN.afterMs` of work are done.
 * What is awaited can hear a message or an answer from the network in between: set up what those need first.
 */
export declare function pauseForStars(): Promise<void>;
/** When each step of arriving came, for a trial or a meter. */
export declare function arrivalTimes(): ArrivalTimes;
/** That way, once, for the crossing's own stars to run on in it (wormhole.ts). */
export declare function heldFront(): [number, number] | null;
