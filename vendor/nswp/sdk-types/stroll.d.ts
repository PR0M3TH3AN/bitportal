/** Metres a second: the pace the keys walk at, and so the pace a tap walks at. */
export declare const WALK_SPEED = 2.4;
/** How much faster a run is than a walk, however it is asked for: Shift, two taps, or a stick pressed in. */
export declare const RUN = 1.75;
/**
 * Radians a second: how fast the left and right arrow keys turn someone, the casual way on a flat screen. A
 * quarter turn in a little under a second: quick enough to look about, slow enough to stop where they meant.
 */
export declare const KEY_TURN = 1.9;
/**
 * The fastest anyone goes on foot, in metres a second: a run. Nobody in a room covers ground faster than this,
 * whatever they hold or wear: keys, a mouse, a finger on a phone, or a headset's sticks and steps.
 */
export declare const TOP_SPEED: number;
/** Two taps within this many milliseconds are a run. */
export declare const DOUBLE_TAP = 400;
/**
 * How far one tap or click takes a visitor on a flat screen, in metres: two and a half seconds of walking.
 *
 * It was three. But a visitor standing up, looking level, can't see the floor nearer than about 2.8 metres: it is
 * below the bottom of their screen. So the mark for where a press would take them, and the line to it, were never
 * on screen. At six they are in the lower part of the view, where a press on the floor is made. It is still a walk
 * at the keys' pace and never a jump, and it is shown before it is taken, so it surprises nobody.
 */
export declare const TAP_REACH = 6;
/** How many stretches a path may have waiting. More taps than this are not added until some are walked. */
export declare const PATH_MOST = 12;
/** How fast the view turns to face the way they walk, at most, in radians a second: a little under half a turn. */
export declare const FACE_RATE = 2.8;
/** How far dragging turns a visitor on a flat screen, in radians a pixel. Dragging right brings what was on the left round. */
export declare const DRAG_LOOK = 0.005;
/**
 * How far a drag tilts the view up or down on a flat screen moving the casual way, at most, in radians: about sixty
 * degrees either way (the owner, 2026-11-22: "B, as recommended", with the tilt "about 60 degrees up and down").
 * Enough to look at someone on a balcony or something at their feet; never so far that up and down are lost.
 */
export declare const TILT_LIMIT: number;
/** How fast the view comes back to level once they walk, in radians a second: from the full tilt in under a second. */
export declare const LEVEL_RATE = 1.6;
/**
 * Where a visitor looks after a drag of (dx, dy) pixels on a flat screen, moving the casual way: a drag sideways
 * turns them as it always has, and a drag up or down tilts the view, held within `TILT_LIMIT`. The drag takes the
 * world with it, as the sideways one does: dragging down brings what was above into view.
 */
export declare function dragTurn(yaw: number, pitch: number, dx: number, dy: number, speed?: number): {
    yaw: number;
    pitch: number;
};
/** The tilt a moment later while they walk: eased back towards level, never past it. */
export declare function levelled(pitch: number, dt: number, rate?: number): number;
/** What a camera's tilt is read from: how it is turned about its own three axes. */
type Turned = {
    x: number;
    y?: number;
    z?: number;
};
/** How far a flat view is tilted, or 0 for one a headset turned: that is a head's pose, and never only a tilt. */
export declare const flatTilt: (r: Turned) => number;
/**
 * Cameras whose tilt goes from the casual look to the mouse's as it stands, since the client's window has gone (fps.ts
 * says so, `createDragLook` asks once). Any other hand-over is level.
 */
export declare const tiltKept: WeakSet<object>;
/**
 * Looking round by dragging, on a flat screen moving the casual way: the rig turns, the camera tilts. While it isn't
 * theirs to move (the intense way of moving holds the view to the mouse, a headset holds it to the head), it leaves
 * the view alone, and hands it over level. Only a window of the client's that comes and goes (mouse-free.ts) leaves the
 * tilt as it stands, both ways: the view is the visitor's then too.
 */
export declare function createDragLook(o: {
    rig: {
        rotation: {
            y: number;
        };
    };
    camera: {
        rotation: {
            x: number;
            y?: number;
            z?: number;
        };
    };
    scale?: () => number;
}): {
    /** A drag of (dx, dy) pixels. */
    drag(dx: number, dy: number): void;
    /** Call every frame: `walking` while a walk is under way (a tap's, or the keys'); `active` while the view is the drag's to move. */
    update(dt: number, s: {
        walking: boolean;
        active: boolean;
    }): void;
    /** Bring the view level now. */
    level(): void;
    readonly pitch: number;
};
/** The spot a tap leads to: the one tapped, or the point `reach` metres towards it when it is further off. */
export declare function reachOf(fromX: number, fromZ: number, toX: number, toZ: number, reach?: number): [number, number];
/**
 * The spots of a dotted line over the floor from one place to another: evenly spaced, starting a little way out
 * from under the visitor's feet and stopping short of where they are going, which has a mark of its own.
 */
export declare function dotsBetween(fromX: number, fromZ: number, toX: number, toZ: number, opts?: {
    gap?: number;
    clear?: number;
    short?: number;
    most?: number;
}): [number, number][];
/**
 * The pace of stepping. In a headset the casual way to move is a step that lands at once, because a slide there
 * turns stomachs. Left unpaced, a press is a jump of five metres and a visitor who presses fast enough outruns
 * everybody. So each step is paid for after it is taken: the next may not land until someone running would have
 * covered the same ground. A short step is ready again almost at once; a long one takes about a second.
 *
 *   const pace = createStepPace();
 *   // a step of `far` metres is asked for:
 *   if (pace.take(far)) moveThere();
 *   // each frame, to show whether a press would do anything:
 *   reticle.material.opacity = pace.ready ? 0.8 : 0.25;
 */
export interface StepPace {
    /** Take a step of this many metres, if one may be taken now. False, and nothing is spent, if it is too soon. */
    take(metres: number): boolean;
    /** Whether a step may be taken now. */
    readonly ready: boolean;
    /** Seconds until one may. 0 when ready. */
    readonly wait: number;
}
export declare function createStepPace(o?: {
    speed?: number;
    now?: () => number;
}): StepPace;
/** How far ahead a slide has to be clear, in metres: more than a doorway in a wall is deep, so passing one is never going in. */
export declare const EDGE_CLEAR = 1.5;
type MayStand = (x: number, z: number) => boolean;
/** The most of one frame spent looking, in milliseconds: of a tapped walk on a flat screen, and of one headset's step. */
export declare const LOOK_MS = 4;
export declare const STEP_LOOK_MS = 2;
/**
 * Where a straight step from one spot towards another lands: there, or as near as sliding along an edge brings them
 * without going further than the step is long. For a step that lands at once, as a headset's does.
 *
 * Ask what it gives back at the press, and then once each frame for as long as it says null: it is the spot, as soon as
 * it is known. With nothing in the way that is at the press. At an edge it looks for `STEP_LOOK_MS` of a frame at most
 * and goes on in the next, so a slow moment makes a step a little later and never loses it.
 */
export declare function stepAlong(fromX: number, fromZ: number, toX: number, toZ: number, may: MayStand): () => [number, number] | null;
/**
 * One simple way round what stands between (x, z) and a spot: along the edge to either side until they are nearer and
 * can go on from there, the shorter of the two, as few straight stretches. Null where there is none that short. It is a look
 * at some hundreds of spots, all at once: a walk makes it in pieces, a little in each frame (`roundLook`).
 */
export declare function wayRound(x: number, z: number, toX: number, toZ: number, may: MayStand): [number, number][] | null;
export interface Stroll {
    /**
     * Start walking to (x, z), from wherever the visitor is, and forget any path they had tapped out. Asked twice
     * close together, or while already running, or with `run` true, they run there. For a walk the page starts
     * itself (up to a door, say). A press on the floor is `tap`.
     */
    to(x: number, z: number, run?: boolean): void;
    /**
     * A press on the floor at (x, z). Standing still, it starts a walk towards it, no further than one press
     * reaches. Already walking, it adds a stretch to the path, from where the path ends, as far as one press
     * reaches from there. Two presses close together are a run straight to the spot, with the rest forgotten.
     */
    tap(x: number, z: number): void;
    /** Where a press at (x, z) would lead: for the ring under the pointer. From the end of the path while walking. */
    reach(x: number, z: number): [number, number];
    /** Whether they are running to where they are headed. */
    readonly running: boolean;
    /** Where they will end up, or null: the end of the path. */
    readonly target: readonly [number, number] | null;
    /** The way they are going: each spot still to be walked to, in order. Empty when they are standing. */
    readonly path: readonly (readonly [number, number])[];
    /**
     * The way they are walking now, as a turn about the vertical for something that looks down -Z (a three.js
     * camera's rig), in radians. Null when they are standing.
     */
    readonly heading: number | null;
    /** `yaw`, turned a little towards the way they are walking: call it every frame of a walk with their own turn. */
    face(yaw: number, dt: number): number;
    /** Stop where they are. */
    stop(): void;
    /** Call every frame with the seconds since the last. */
    update(dt: number): void;
    /** Whether they are on their way somewhere. */
    readonly going: boolean;
}
export declare function createStroll(o: {
    /** Where the visitor's head is over the floor. */
    where(): [number, number];
    /** May they stand at (x, z)? */
    canStand(x: number, z: number): boolean;
    /** Move them by this much. */
    move(dx: number, dz: number): void;
    /** Metres a second. */
    speed?: number;
    /** A pace of the page's own now, in metres a second, in place of `speed` (brisk.ts); undefined for the usual one. */
    pace?: (running: boolean) => number | undefined;
    /** The longest step made without asking on the way (brisk.ts). Left out, a frame's step is asked about whole. */
    part?: number;
    /** Crouched now (crouch.ts): the walk goes at `CROUCH_PACE` of a walk, and a run stops. */
    crouched?: () => boolean;
    /** How far one press reaches, in metres. `TAP_REACH` when left out. */
    reach?: number;
    /** Called when something in the way stopped the walk short: it got no nearer along the edge, and saw no way round. */
    onBlocked?: () => void;
    /** The time now, in milliseconds. For tests. */
    now?: () => number;
}): Stroll;
export {};
