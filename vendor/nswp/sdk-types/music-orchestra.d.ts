/**
 * WHERE PLAYERS GO, when a world doesn't say (NSWP-18, "A stage": `players`): an orchestra laid out as one sits before
 * a choir, every player facing the conductor.
 *
 * - On rings about the conductor's mark, toward the choir, 2.3 m out and then every 1.2 m (the Cathedral's own marks
 *   for an orchestra of nineteen), each ring's places 1.2 m apart in a straight line, within 61° either side of the line to
 *   the choir, further round only where the choir leaves no room; a ring part filled, even about the middle, or half a
 *   place round where that would put a player straight behind another.
 * - Strings first, on the inner rings, from the audience's left: violins (the firsts before the seconds), violas,
 *   cellos, basses. Winds and any other instrument on the ring after the strings'. Keys at the audience's left side of
 *   everyone, turned across the stage and a little toward the choir, so its hands are seen (the organ's console).
 * - No place within a seated player's reach of the choir's rows or their risers.
 *
 * A world's own `players` wins, part by part: only the parts it leaves out are placed here. The same instruments are
 * placed the same way whichever work is playing: by what they are and their names, not by where a work lists them.
 */
import type { InstrumentDecl } from "./music-instruments.js";
export interface PlayerPlace {
    x: number;
    z: number;
    /** Radians about y, 0 toward the audience (+z). */
    facing: number;
}
interface Rows {
    rows: readonly {
        back: number;
        up: number;
    }[];
    parts: Record<string, {
        row: number;
        from: number;
        to: number;
    }>;
    conductor?: {
        x: number;
        z: number;
    };
}
/** How far apart players sit, and the rings they sit on: the first ring's radius and how much further each next is. */
export declare const ORCHESTRA: {
    apart: number;
    firstRing: number;
    ringsApart: number;
    spread: number;
    widest: number;
    clearOfChoir: number;
    hidden: number;
};
/** The front of the choir: the nearest edge to the audience of any row or riser a part stands on. */
export declare function choirFront(stage: Rows): number;
/**
 * Where each instrument part's player sits, by its part's id, for the parts the world's `players` leaves out. `parts`
 * are every instrument part on the stage: this work's and those waiting through it.
 */
export declare function orchestraLayout(stage: Rows & {
    players?: Record<string, PlayerPlace>;
}, parts: readonly {
    id: string;
    label: string;
    instrument: InstrumentDecl;
}[]): Record<string, PlayerPlace>;
export {};
