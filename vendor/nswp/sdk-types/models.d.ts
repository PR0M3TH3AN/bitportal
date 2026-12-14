/**
 * The pieces the reference places are made of, modelled with mesh.ts: the
 * doorway's frame, walls, furniture, and a few things to look at.
 *
 * Each is a function that adds itself to a builder, standing at the builder's
 * current place. So a whole room is still one mesh, however much is in it.
 * Sizes are in metres and match what a home layout expects (spec §4.5).
 */
import * as THREE from "three";
import type { Frame, MeshBuilder, P2, V3 } from "./mesh.js";
import type { Footprint, Seat } from "./solids.js";
import { PORTAL_HEIGHT, PORTAL_WIDTH } from "./gate-size.js";
/** The doorway's opening, in metres. */
export { PORTAL_HEIGHT, PORTAL_WIDTH };
/**
 * The outline of the doorway's moulding, to sweep along a path: `hw` half its
 * width across the opening, `hd` half its depth, its corners cut by `bev`, and
 * a channel `c` to each side of the middle and `cd` deep let into its front and
 * its back. Paint it with `mouldingPaint`, which puts the light in the channels.
 */
export declare function mouldingProfile(hw: number, hd: number, bev: number, c: number, cd: number): P2[];
export declare function mouldingPaint(side: number): {
    glow?: number;
    shade?: number;
};
export declare function addArchFrame(b: MeshBuilder): void;
/**
 * The door to the visitor's main place (main-door.ts; docs/plans/the-cyberspace-door.md): a round arch 1.25 times as
 * tall as the standard door's, its moulding with a line of neon round the opening front and back; a lower arch either
 * side like wings, curving in to meet its sides; three stepped spires on its crown, each with neon up its face; and
 * the blocks and threshold it stands on. Its lights are the alloy's: drawn in the door's warm neon.
 */
export declare function addMainDoorFrame(b: MeshBuilder): void;
/** A run of wall, `length` long and `height` high, standing along x with its face to +Z. Bays of panels between posts with a seam of light. */
export declare function addWall(b: MeshBuilder, length: number, height: number, o?: {
    color?: THREE.ColorRepresentation;
}): void;
/** A plinth for a thing on show. Returns its footprint (solids.ts), for a world to make solid. */
export declare function addPlinth(b: MeshBuilder): {
    footprint: Footprint;
};
/** How long a kit bench is, left unsaid: two places. */
export declare const BENCH_LENGTH = 1.4;
/** The shortest and the longest a kit bench is made, in metres: one place, and a long row. */
export declare const BENCH_SHORTEST = 0.6;
export declare const BENCH_LONGEST = 12;
/**
 * A bench with a slatted back, sat on facing +z in its own frame. Returns its footprint and its seat (solids.ts), where
 * the builder placed it: one place for every 0.6 m of its length (`SEAT_PLACE`), at its seat's height. `length` is
 * across, in metres (1.4 left out, which seats two; kept to 0.6 to 12): its slats, its glow and its legs follow it.
 * `back: false` leaves the back off, as an organ's or a piano's bench is: its legs all stop under the seat.
 */
export declare function addBench(b: MeshBuilder, soft: THREE.ColorRepresentation, options?: {
    length?: number;
    back?: boolean;
}): {
    footprint: Footprint;
    seat: Seat;
};
/** A tall stool's seat height by default: a double bass player's, perched to reach the strings standing up. */
export declare const STOOL_HEIGHT = 0.72;
/**
 * A tall stool, sat on facing +z in its own frame, in the kit's furniture's style: a square seat with its line of light
 * underneath, four legs and a ring to rest the feet on. `height` is its seat's top (0.72 m left out, kept to 0.45 to
 * 0.9). Returns its footprint and its seat (solids.ts), one place, as a bench does.
 */
export declare function addStool(b: MeshBuilder, soft: THREE.ColorRepresentation, options?: {
    height?: number;
}): {
    footprint: Footprint;
    seat: Seat;
};
/** A table. Returns its footprint (solids.ts). */
export declare function addTable(b: MeshBuilder, soft: THREE.ColorRepresentation): {
    footprint: Footprint;
};
/** A standing lamp. Returns its footprint (solids.ts): its base. */
export declare function addLamp(b: MeshBuilder): {
    footprint: Footprint;
};
/**
 * A planter with a spray of blades growing from it, their tips lit.
 * A plant in a pot. Returns its footprint (solids.ts): its pot.
 */
export declare function addPlant(b: MeshBuilder, soft: THREE.ColorRepresentation, seed?: number): {
    footprint: Footprint;
};
/** The border of a picture: `w` by `h` inside, centred on the builder's place, facing +Z. */
export declare function addPictureFrame(b: MeshBuilder, w: number, h: number): void;
/** Frames for sweeping a profile round a closed curve. `at(u)` gives a point for u from 0 to 1. */
export declare function loopFrames(at: (u: number) => V3, steps: number): Frame[];
/** A flattened band, for a ribbon: `wide` across and `thick` through, with its edges eased and a seam of light along the outside. */
export declare function bandProfile(wide: number, thick: number): P2[];
/** The metal a place's things are made of: a few shades up from its ground, so they stand out from it. */
export declare function metalTone(ground: THREE.ColorRepresentation): THREE.Color;
/**
 * A ribbon tied in a knot, `size` across, centred on the builder's place, with
 * a seam of light round its outside. `p` and `q` choose the knot: 2 and 3 is a
 * trefoil, 2 and 5 a cinquefoil, 3 and 4 something busier.
 */
export declare function addKnot(b: MeshBuilder, size?: number, p?: number, q?: number): void;
/** Two ribbons winding round each other as they rise, `size` high, centred on the builder's place. */
export declare function addHelix(b: MeshBuilder, size?: number): void;
/** Three hoops, one inside another and each tipped a different way, round a point of light. */
export declare function addGyro(b: MeshBuilder, size?: number): void;
/** A cluster of crystals growing from one root, the tallest in the middle. About `size` high, standing on the builder's place. */
export declare function addCrystal(b: MeshBuilder, size?: number, seed?: number, at?: V3, degrees?: number): void;
/**
 * A tower of square frames, each turned a little further than the one below
 * and widest at the middle, so its corners draw four spirals. Every third
 * frame is lit. About `size` high, centred on the builder's place.
 */
export declare function addSpiral(b: MeshBuilder, size?: number): void;
/**
 * A tree: a trunk that turns a little as it rises, and tiers of leaves, each
 * edged with light and lit a little from beneath, like a lantern. `leaf` is the leaves' colour.
 */
export declare function addTree(b: MeshBuilder, leaf: THREE.ColorRepresentation, seed?: number, tall?: number): void;
