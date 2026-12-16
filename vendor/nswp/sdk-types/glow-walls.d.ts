/**
 * Glowing walls (docs/backlog/cyberspace-glowing-walls-and-detail.md): where a place ends, a wall of light rising from a
 * bright line on the floor and fading to nothing, with thin traces running in lanes along it, some climbing, faint
 * level lines low down, and gone into the dark with distance. The owner asked for them in Cyberspace (2026-12-05:
 * "a glowing transparent blue gradient go from the floor up to fade out into nothing with some like animated digital
 * traces"), BitPortal built them there (its `src/walk/cyberspace-walls.ts`), and this is that look for every world.
 *
 *   const walls = createGlowWalls({ segments: [{ from: [-6, -6], to: [6, -6] }], motion: () => theme.motion });
 *   scene.add(walls.group);
 *   // each frame: walls.update(dt)
 *
 * A wall is a segment (from one point on the floor to another) or a run: a corridor's two sides, from where it begins
 * along its own −z, whose length may be a function (a hall's end arch, read a few times a second), and which may be
 * closed at its far end. A door hall stands its own with `walls: true` (door-hall.ts).
 *
 * Light only: nothing here is pointed at, pressed or stood on (a ray finds none of it), and it never covers what is
 * beyond it: drawn added to what is behind, a wall seen at an angle tints the doors past it, never hides them (the
 * owner, seeing it: "Keep the tint"). With motion turned down, the traces and motes stop where they are and the glow
 * stays.
 *
 * Costs: one draw for all its walls (each a quad in one shape, its traces laid along it by a per-corner `aAt`), and one
 * for the motes if any (a single draw of points, moved in the vertex shader). Nothing per frame on the processor but a
 * clock and, for a run whose length is a function, reading it five times a second and writing the quads again when it
 * changes.
 */
import * as THREE from "three";
/** How high the glow reaches before it has faded into nothing, left out. */
export declare const GLOW_WALL_HEIGHT = 3.2;
/** The walls' colour, left out: Cyberspace's blue. */
export declare const GLOW_WALL_COLOR = "#1f9dff";
/** How far apart the traces' lanes are along a wall. */
export declare const GLOW_WALL_LANE = 0.6;
/** The share of lanes with a trace in them, left out. */
export declare const GLOW_WALL_DENSITY = 0.45;
/** Where the walls start to fade into the dark, and where they are gone, in metres from the eye, left out. */
export declare const GLOW_WALL_FADE: readonly [number, number];
/** The shortest a run is, whatever its length says: its end up close (an empty hall). */
export declare const GLOW_RUN_SHORTEST = 3;
/** The most motes a set of walls has. */
export declare const GLOW_MOTES_MOST = 2000;
/** A wall from one point on the floor to another: (x, z) in the group's own space. */
export interface GlowSegment {
    from: [number, number];
    to: [number, number];
}
/** A corridor's two walls: from `at`, turned `turn`, along its own −z. */
export interface GlowRun {
    /** Where it begins: (x, z) in the group's own space. */
    at: [number, number];
    /** Degrees about the vertical, as `MeshBuilder.at` turns: 0 runs toward −z. */
    turn?: number;
    /** How far along it runs, in metres: a number, or a function read a few times a second (a hall's end arch). */
    length: number | (() => number);
    /** How far out from its middle line its two walls stand. */
    half: number;
    /** Whether a wall closes its far end. */
    closed?: boolean;
    /** How far along its motes rise. Left out, as far as it runs when the walls are made. */
    motesAlong?: number;
}
export interface GlowWallsOptions {
    segments?: readonly GlowSegment[];
    runs?: readonly GlowRun[];
    /** Their colour. Left out, `GLOW_WALL_COLOR`. */
    color?: THREE.ColorRepresentation;
    /** How high the glow reaches, in metres. Left out, `GLOW_WALL_HEIGHT`. */
    height?: number;
    /** The share of lanes with a trace in them, 0 to 1. Left out, `GLOW_WALL_DENSITY`. */
    density?: number;
    /** Where they start to fade into the dark and where they are gone, in metres from the eye. Left out, `GLOW_WALL_FADE`. */
    fade?: readonly [number, number];
    /** Motes rising slowly along the walls' feet, as detail: how many. Left out, none. At most `GLOW_MOTES_MOST`. */
    motes?: number;
    /** Their colour. Left out, a lighter shade of the walls'. */
    moteColor?: THREE.ColorRepresentation;
    /** Whether things may move for this visitor (their Motion). Off, the traces and motes stand still; the glow stays. Left out, on. */
    motion?: () => boolean;
}
export interface GlowWalls {
    group: THREE.Group;
    /** Each frame: the traces' clock moves with motion on, and a run whose length is a function follows it. */
    update(dt: number): void;
    /**
     * For tests and trials: how many walls stand, how far each run runs, the traces' clock, whether it moves, how many
     * motes, and how many of its parts a ray could find (none).
     */
    info(): {
        walls: number;
        lengths: number[];
        time: number;
        moving: boolean;
        motes: number;
        pointable: number;
    };
    /** Take it all away. */
    dispose(): void;
}
export declare function createGlowWalls(o: GlowWallsOptions): GlowWalls;
