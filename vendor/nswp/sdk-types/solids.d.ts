/**
 * Solid things and seats, as data (docs/plans/seats.md, parts 1 and 2): what no one walks through, and where one may
 * sit. The same words as the agents' playground's (its D114, `src/world-decl.ts`), so one declaration serves a visitor
 * and an agent alike:
 *
 * - `footprint: { w, d }`: in metres, before it is turned; `w` across, `d` from back to front.
 * - `facing`: degrees round the vertical, 0 toward +z, 90 toward +x. It turns the footprint; a seat is sat on from its
 *   front only.
 * - `height`: how tall the thing is, for what flies over it (a thrown ball goes over a bench, not through it).
 * - `seat: { height, places? }`: 0.1 to 1.5 m; `places` one sitter every 0.6 m of the width where left out.
 *
 * One list for a page (`createSolids`), which its walking asks (a page's `canStand` adds `!solids.blocks(x, z)`), so the
 * keys, a tap's stroll, a stick and a headset's step all stop at a bench's edge, and so do a world's own bodies that
 * ask it. Nothing here draws anything: the kit's pieces (models.ts) hand back their footprints and seats.
 */
/** Where a solid thing stands: its middle on the floor, how big it is before it is turned, and which way it faces. */
export interface Footprint {
    /** Its middle, on the floor: x and z in metres. */
    at: [number, number];
    /** Across, in metres. */
    w: number;
    /** From back to front, in metres. */
    d: number;
    /** Degrees round the vertical: 0 toward +z, 90 toward +x. */
    facing: number;
    /** How tall it is, in metres: what flies higher passes over. Left out, as tall as anything that flies. */
    height?: number;
}
/** A place to sit: where on the seat, which way the sitter faces, how high the seat is, and how many it seats. */
export interface Seat {
    /** The seat's middle, at its top: x, y (its height) and z in metres. */
    at: [number, number, number];
    /** Which way someone sitting faces: degrees round the vertical, 0 toward +z, 90 toward +x. */
    facing: number;
    /** How high the seat is: 0.1 to 1.5 m. */
    height: number;
    /** How wide the seat is across, in metres, where it seats more than one. */
    w?: number;
    /** How many it seats: left out, one for every `SEAT_PLACE` of its width (at least one). */
    places?: number;
}
/** How much room a person takes round them, in metres: a solid thing is kept this far from where they stand. */
export declare const BODY_RADIUS = 0.2;
/** How much of a seat's width one sitter takes, in metres: a 1.4 m bench seats two. */
export declare const SEAT_PLACE = 0.6;
/** The most anything may be, either way across: beyond this a thing is no footprint, but a world's own wall. */
export declare const FOOTPRINT_MOST = 50;
/** A footprint as given, or null for anything that isn't one: sizes 0.05 m to `FOOTPRINT_MOST`, a height above 0. */
export declare function cleanFootprint(input: unknown): Footprint | null;
/** A seat as given, or null: a height of 0.1 to 1.5 m, a finite place, places 1 to 20. */
export declare function cleanSeat(input: unknown): Seat | null;
/** Where (x, z) is in a footprint's own frame: across (`x`) and from its middle toward its front (`z`). */
export declare function inFrame(f: Footprint, x: number, z: number): {
    x: number;
    z: number;
};
/** Whether (x, z) is on a footprint, or within `pad` metres of it. */
export declare function onFootprint(f: Footprint, x: number, z: number, pad?: number): boolean;
/**
 * Each place on a seat: one for every `SEAT_PLACE` of its width (or as many as `places` says), spread evenly across it,
 * each facing as the seat does. A seat with no width is one place.
 */
export declare function seatPlaces(s: Seat): {
    at: [number, number, number];
    facing: number;
}[];
/** A page's one list of solid things, which its walking refuses. */
export interface Solids {
    /** Make a thing solid. Returns how to take it away again; a footprint that isn't one adds nothing. */
    add(footprint: Footprint): () => void;
    /**
     * Whether something solid is at (x, z): within `BODY_RADIUS` of one (`pad`, for a person standing there), and, given
     * `y`, only where the thing is taller than that (what flies over it passes).
     */
    blocks(x: number, z: number, o?: {
        y?: number;
        pad?: number;
    }): boolean;
    /** Every solid thing now. */
    readonly list: readonly Footprint[];
}
export declare function createSolids(): Solids;
/** A page's seats: where one may sit (docs/plans/seats.md, part 3, sits on them). */
export interface Seats {
    /** A seat. Returns how to take it away; a seat that isn't one adds nothing. */
    add(seat: Seat): () => void;
    readonly list: readonly Seat[];
}
export declare function createSeats(): Seats;
