/**
 * Sitting on a world's seats (docs/plans/seats.md, part 3): which places are free, which one a press takes, and how a
 * visitor gets there. Data only: the page walks them, fades the view, lowers it and says they are seated
 * (sites/shared/world.ts). A seat is as solids.ts has it (`kit.seat`).
 *
 * - A place is taken while someone else's head is within `SEAT_TAKEN_M` of it, over the floor: the next one along is
 *   offered, and a seat with none free offers nothing.
 * - A visitor is walked to a seat from its sitting side only, never through it from behind (the agents' playground's
 *   finding): from behind, past its nearer end (behind it, then level with its front), then to its front, each leg
 *   clear of it.
 * - They stand up just in front of it (`SEAT_FRONT_M`), facing as they sat.
 * - The walk never goes through a doorway where another way round doesn't (`clear`): in the Grove, the nearer end of
 *   the bench by the main door led through that door, and a click to sit took the visitor to Cyberspace (2026-12-16).
 *   The page also takes no door by walking while the kit walks them to a seat.
 */
import { type Seat } from "./solids.js";
/** A place someone else's head is within this of, over the floor, is taken. */
export declare const SEAT_TAKEN_M = 0.3;
/** A seat with a free place within this of the visitor stands as a row ("Sit on the bench"), for the keys and a reader. */
export declare const SEAT_NEAR_M = 3;
/** Where a sitter is walked to, and stands up at: this far in front of their place. */
export declare const SEAT_FRONT_M = 0.55;
/** One place on a seat: which seat (its place in the page's list), which place on it, where, and which way it faces. */
export interface SeatPlace {
    seat: number;
    place: number;
    at: [number, number, number];
    facing: number;
}
/** Every place on these seats, seat by seat. */
export declare function placesOf(seats: readonly Seat[]): SeatPlace[];
/** Which way a seat faces, as a step over the floor: (x, z), 0 degrees toward +z, 90 toward +x. */
export declare function facingStep(facing: number): [number, number];
/** Whether someone (at one of `others`, over the floor) is on this place. */
export declare function taken(place: SeatPlace, others: readonly (readonly [number, number])[]): boolean;
/**
 * The free place a press takes: on `seat` where it is given (the one pressed), else on any seat; the nearest to `from`.
 * Null where every place is taken (or there are none).
 */
export declare function freePlace(seats: readonly Seat[], others: readonly (readonly [number, number])[], from: readonly [number, number], seat?: number): SeatPlace | null;
/** Just in front of a place, where a sitter is walked to and stands up. */
export declare function frontOf(place: SeatPlace): [number, number];
/**
 * The way to a place from `from`: straight to its front where they are on its sitting side; else past the seat's
 * nearer end, first behind it, then level with its front (so no leg clips its corner), then to its front. Points over
 * the floor. With `clear` (whether a straight leg from one point to the next goes through no doorway), the farther end
 * where the nearer one's way isn't clear and the farther one's is.
 */
export declare function routeTo(seats: readonly Seat[], place: SeatPlace, from: readonly [number, number], clear?: (a: readonly [number, number], b: readonly [number, number]) => boolean): [number, number][];
/**
 * Whether a straight walk from `a` to `b` (over the floor, in a doorway's own frame: x across it, z through it) goes
 * through that doorway: it crosses the doorway's plane within its opening, or ends within `depth` of it there. As the
 * page's own walk-in test reads a doorway (`walkedInto`), so what this calls clear is never taken by walking.
 */
export declare function throughDoorway(a: readonly [number, number], b: readonly [number, number], halfWidth: number, depth?: number): boolean;
/** What a seat's row and its press say: the world's own words, else the kit's. */
export declare function seatWords(says?: string | null): string;
