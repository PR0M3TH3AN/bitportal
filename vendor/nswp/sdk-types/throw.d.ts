/** Where a hand was, and how it was turned, at a moment (seconds), in the world. */
export interface HandSample {
    t: number;
    at: readonly [number, number, number];
    /** Its turn, as a quaternion x, y, z, w. */
    turn: readonly [number, number, number, number];
}
/** What a throw is: the way and speed it leaves with (metres a second), and its spin (radians a second about x, y, z). */
export interface HandThrow {
    velocity: [number, number, number];
    spin: [number, number, number];
    /** How fast, metres a second. */
    speed: number;
}
/** Over how long a hand's motion makes the throw, in seconds: its last tenth. */
export declare const THROW_WINDOW = 0.1;
/** The fastest a thrown thing may leave, metres a second: as fast as anything sent out (NSWP-17). */
export declare const THROW_MOST: 40;
/** The fastest it may spin, radians a second: about six turns a second. */
export declare const SPIN_MOST = 40;
/** Samples kept: no older than this window and a little more, and never more than this many. */
export declare const HAND_SAMPLES_KEPT = 16;
/**
 * The throw from a hand's last samples, newest last: its speed and way from the first sample within the last
 * `THROW_WINDOW` to the newest, its spin from how its turn changed between them. Still, or with fewer than two
 * samples, nothing: a thing let go from a still hand drops.
 */
export declare function handThrow(samples: readonly HandSample[]): HandThrow;
