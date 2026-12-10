/**
 * Keeping a player to a timeline others share (NSWP-18, a jukebox's room): where the timeline is now, against where the
 * player is by its own audio clock. A page's audio clock is set from the room's once, when a work begins, and then
 * runs on its own: it falls behind when the device's sound stalls (a busy machine, a phone or headset under load, a
 * Bluetooth link) and drifts a little anyway (3 to 9 ms a minute on a desk; a stall under load lost 5 s in 2 minutes,
 * the performance session's trial, 2026-12-10). Whatever is played by that clock stays where it slipped to, apart from
 * everyone else, until it is moved back.
 *
 * Looked at as often as the player looks ahead (`look`, every half second for the kit's choir): each look notes how far
 * apart the two are; every `samples` looks, the middle of them (so one late frame or audio callback says nothing) is
 * the gap, and past `within` it says how far to move. The player then moves its clock by that much (`Choir` does it
 * itself: `start(…, { keep })`).
 */
/** How far apart a player and its timeline may be before it moves, in seconds: under what the ear hears in a choir. */
export declare const IN_STEP_WITHIN_S = 0.05;
/** How many looks make one reading (the middle of them): half a second apart, two seconds for the kit's choir. */
export declare const IN_STEP_SAMPLES = 4;
export declare class InStep {
    private readonly where;
    private readonly within;
    private readonly samples;
    private gaps;
    /** Moves made, and their sum in seconds (+: the player was ahead and was moved later). */
    moves: number;
    moved: number;
    /** The last reading, in seconds (the player's position less the timeline's), or null before the first. */
    gap: number | null;
    /**
     * `where`: where the shared timeline is now, in the same seconds as the player's position (for a work, its seconds
     * since its start by the room's clock); null while there is none to keep to.
     */
    constructor(where: () => number | null, o?: {
        within?: number;
        samples?: number;
    });
    /** Where the timeline is now, or null. */
    get now(): number | null;
    /**
     * One look, `at` the player's position now (null: not playing). Returns how far the player is to move, in seconds
     * (its position less the timeline's: add it to the clock time of its second 0), or null to stay.
     */
    look(at: number | null): number | null;
    /** Forgets what it has noted (a player started again, or moved: the next reading is of where it is now). */
    reset(): void;
}
