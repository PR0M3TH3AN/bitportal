/**
 * The spots tried, in order: degrees to the left of the way visitors face as they arrive (negative is to the right),
 * and metres away along the floor. All within 45° of the way they face, so it is in view as they arrive, at a desk and
 * in a headset (the orchestrator, 2026-12-15: "the door is meant to be seen on arriving"). To one side first; then
 * further out and nearer the middle, past the world's doors where they stand to either side. Then wider than that, where
 * a visitor turns a little to find it: better than in front of what the world is about. Straight ahead is last: it
 * covers the middle, so it is stood on only where it is clear and no spot off to a side is (a narrow hall).
 */
export declare const MAIN_DOOR_SPOTS: readonly (readonly [degrees: number, metres: number])[];
/**
 * How much floor the door needs, in metres: half its width with its wings and a little room (`halfWide`), and how far
 * in front of it a visitor stands to walk in (`before`). From any other door's middle, at least `fromDoors`. And how
 * much of the world's own doors it may hide from where visitors arrive (`hiddenMost`, a part of a door's width), as
 * the doors are drawn: the main door's frame with its wings is `mainHalf` either side of its middle, a door's `doorHalf`.
 * Its opening, the hyperspace a visitor sees and walks into, is `openingHalf` either side: what must be in plain view.
 */
export declare const MAIN_DOOR_ROOM: {
    readonly halfWide: 1.4;
    readonly before: 1.6;
    readonly fromDoors: number;
    readonly mainHalf: 1.28;
    readonly doorHalf: 1.01;
    readonly openingHalf: number;
    readonly hiddenMost: 0.25;
};
export interface MainDoorSpotOptions {
    /** Where visitors arrive, on the floor: x and z. */
    at: readonly [number, number];
    /** The way they face as they arrive, in degrees: an entry point's `yaw` (0 faces -Z, turning to the left as it grows). */
    yaw: number;
    /** Whether a visitor may stand at (x, z): the world's own floor, solids and edges. */
    canStand(x: number, z: number): boolean;
    /** Where the world's own doors stand (x, z): the main door keeps `MAIN_DOOR_ROOM.fromDoors` from each. */
    doors?: readonly (readonly [number, number])[];
    /**
     * Whether the view across (x, z) is open: floor there, and nothing drawn standing on it (a solid itself, without the
     * room a visitor's body keeps from it; a sign). Asked of the way from the arrival to the door's opening, instead of
     * `canStand`: a line of sight may pass close by a plinth a visitor would walk round. `canStand`, where not given.
     */
    canSee?(x: number, z: number): boolean;
    /**
     * What the door must never hide from where they arrive, as a world's own doors: its welcome sign (where it hangs, x
     * and z, and half its width). The Workshop, 2026-12-16: the door stood in front of its welcome sign.
     */
    keepSeen?: readonly {
        at: readonly [number, number];
        half: number;
    }[];
    /**
     * What the world is about, where it names it (`centrepieceSetting`): the door never stands in front of any part of
     * it as they arrive, nor in it. Left out, the way straight ahead is all that is kept clear for it.
     */
    centrepiece?: Centrepiece | null;
    /**
     * The world's own word for where it stands (`mainDoorSetting`): there, and nowhere else is tried. What is wrong with
     * the place, if anything is, is said on the try (`but`), for the page to warn its maker.
     */
    exact?: {
        at: readonly [number, number];
        facing?: number;
    } | null;
}
/** What a world is about, on the floor: where its middle is (x, z), and half its width as seen by those arriving, in metres. */
export interface Centrepiece {
    at: readonly [number, number];
    half: number;
}
/** A world's `centrepiece` setting, read: `{ "at": [x, z], "half": metres }` (half left out, 1). null for anything else. */
export declare function centrepieceSetting(said: unknown): Centrepiece | null;
/**
 * A world's `mainDoor` setting, read: false is no door; `{ "at": [x, z] }`, with `"facing"` in degrees if it shouldn't
 * face where visitors arrive, is exactly there; anything else (true, or nothing said) is the kit's own choice, null.
 */
export declare function mainDoorSetting(said: unknown): false | {
    at: [number, number];
    facing?: number;
} | null;
/** Where the door stands (x, z) and the way it faces, degrees (as `yaw`: toward the arrival). */
export interface MainDoorSpot {
    x: number;
    z: number;
    /** The door turned to face where visitors arrive: an Object3D's `rotation.y`, in degrees, for a door whose front is +Z. */
    facing: number;
}
/** A spot tried, with the points of floor (x, z) it needs a visitor able to stand on. */
export interface MainDoorCandidate extends MainDoorSpot {
    /** Every point: the door's own floor and room in front (`floor`), then the way to it from the arrival (`between`). */
    points: [number, number][];
    /** The door's own floor, its width and the room in front to walk up to it. */
    floor: [number, number][];
    /**
     * The view of its opening from where they arrive: lines from there to its middle, to either side of the opening and
     * halfway there, a point every quarter metre, so nothing a visitor can't stand in (a plinth, a lamp, a table) and
     * nothing drawn in the way (`canSee`: a sign) stands between them and it (2026-12-16: in the Gallery the first spot
     * was behind an exhibit's plinth).
     */
    between: [number, number][];
    /** Straight ahead, across what the world is about: only where it is clear and no other is, never as the least blocked. */
    middle?: true;
}
/** Each spot as tried, and why it was passed over: too near a door, it would hide one, or no floor. null: taken. */
export interface MainDoorTry {
    x: number;
    z: number;
    /** Degrees to the left of the way they face, and metres away (`MAIN_DOOR_SPOTS`). */
    spot: readonly [number, number];
    why: MainDoorWhy | "not tried" | null;
    /**
     * On the one taken, what is still wrong with it: where the world said exactly where (`exact`), why the kit would have
     * passed it over; "covers the middle" where the kit found no clear spot to either side.
     */
    but?: MainDoorWhy;
    /** The way it faces, in degrees, where the world said so (`exact`): otherwise toward where visitors arrive. */
    facing?: number;
    /**
     * Set on the one taken where no spot was clear, so a world always has its main door (the orchestrator, 2026-12-16:
     * a builder's full front room with no door is worse than a door beside a sign): of the spots clear of the world's
     * doors and welcome if any are, else of those only hiding the welcome, else of all; why it was passed over at first, and
     * how many of its points (`of`: its floor and the way to its opening) aren't clear. The fewest; the earlier spot of
     * those as few (nearest the way they face, as the spots are tried).
     */
    leastBlocked?: {
        was: MainDoorWhy;
        blocked: number;
        of: number;
    };
}
/** What can be wrong with a spot. */
export type MainDoorWhy = "hides the centrepiece" | "near a door" | "hides a door" | "hides the welcome" | "covers the middle" | "no floor" | "in the way";
/**
 * The spots to try, in order, each clear of the world's doors and hiding none of them, with the floor it needs: the
 * whole door's width, room in front to walk up to it, and the way back to where they arrive. An engine with floors of
 * its own (Godot) tries these with its own rays; `mainDoorSpot` with a world's `canStand`. `the rest`: those that would
 * be in the way of something of the world's, for where there are no others; in front of its centrepiece only if all are.
 */
export declare function mainDoorCandidates(o: Omit<MainDoorSpotOptions, "canStand">, which?: "clear of the doors" | "the rest"): MainDoorCandidate[];
/**
 * Every spot as tried, in order, and why each before the one taken was passed over: for a trial, or a world's maker.
 * One is always taken: the first clear spot, or where none is, the least blocked (`leastBlocked`), of those clear of
 * the world's doors if any are, else of them all.
 */
export declare function mainDoorTries(o: MainDoorSpotOptions): MainDoorTry[];
/** The spot for the main door: the first clear one, or the least blocked (`mainDoorTries`). null only with no spots. */
export declare function mainDoorSpot(o: MainDoorSpotOptions): MainDoorSpot | null;
