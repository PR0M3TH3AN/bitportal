/**
 * THE CAST: the places a choir built for a work holds, and whether another work fits them. One rule, the kit's:
 * `Choir.perform` (nswp-sdk/music) refuses a work that breaks it, and `nswp music check` refuses a world's served work
 * that breaks it against the first work's cast, so a work can't drop out of a jukebox unseen.
 *
 * A singer's place is one voice of a part; a player's is a part's one player, at its instrument. A work fits a cast
 * where every part it has finds as many places of its kind and id (a part's singers; one player), and each player's
 * place has its instrument. A place it has nothing for stands and waits through it.
 */
import type { Performance, PerformancePart } from "./performance.js";
export interface CastPlace {
    kind: "singer" | "player";
    /** The part's id ("S", "organ"). */
    part: string;
    /** A player's instrument, as `instrumentOf` names it. */
    instrument?: string;
}
/** What an instrument part's sound is played on. Left out: the sound's own name (the kit names each so). */
export type InstrumentOf = (sound: string) => string;
/**
 * The places a choir built with these parts holds: a singer for each of a singing part's performers, and one player
 * for an instrument part with any.
 */
export declare function castOf(parts: readonly PerformancePart[], instrumentOf?: InstrumentOf): CastPlace[];
/**
 * What of `next` a cast has no place for, each said by its part's name; empty, it fits. (A part it wasn't built with,
 * more singers in a part than it has, or another instrument in a player's place.)
 */
export declare function castMisfits(places: readonly CastPlace[], next: Performance, instrumentOf?: InstrumentOf): string[];
