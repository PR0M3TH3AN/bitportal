/**
 * Still scenery walked once, not every frame.
 *
 * Each frame three walks every object in the scene to work out where it is (`updateMatrixWorld`), whether anything
 * moved or not: BitPortal's Cyberspace hall is 614 objects, 359 of them its own still hall, and the walk was about
 * 0.8 ms of a 4.5 ms headset frame on a phone-speed processor (the performance session, 2026-12-16). Working out only
 * what changed saved nothing: the time is in visiting each object, not in its sums. `keepStill(group)` takes a whole
 * group out of the walk while nothing about it changes: it is walked again, all of it, the frame after the group
 * itself is moved, turned or resized, the frame after what it stands in moves, the frame after anything is added
 * anywhere inside it, and the frame after `moved()` is called. In the hall that took the walk from 0.8 to 0.4 ms a
 * frame, with every object exactly where three would put it.
 *
 * Something moved inside it without `moved()` (an animated model, a door that swings) is found within
 * `STILL_CHECK_EVERY` frames: a console line names it, and the group is walked every frame again from then on, as
 * three does. So a mistake shows as a moment's lag, never a lasting wrong picture.
 */
import * as THREE from "three";
/** Every how many frames a group kept still is looked through for something moved inside it without `moved()`. */
export declare const STILL_CHECK_EVERY = 60;
/** A group kept out of three's walk while nothing about it changes. */
export interface KeptStill {
    readonly root: THREE.Object3D;
    /** Say something inside was moved, turned, resized or had its matrix set: the whole group is walked next frame. */
    moved(): void;
    /** Walked every frame again, as three does. */
    release(): void;
    /** Whether it is still kept out of the walk (false after `release()`, or after something moved inside unsaid). */
    readonly kept: boolean;
}
/**
 * Keep `root` and everything inside it out of three's walk of the scene each frame while nothing about it changes.
 * Never round anything that moves on its own (people, agents, NPCs, held things, animated models, doors that swing):
 * keep those outside it, or call `moved()` after every move.
 * For still scenery of many objects: a hall, a town, a forest of separate trees. Keep anything that moves by itself
 * (an animated model, a door that swings, a figure) outside it, or call `moved()` after each move. `root` itself may
 * move freely, and what it stands in. `scene.updateMatrixWorld(true)` does not reach inside it: call `moved()`.
 * Called again for a root already kept, it goes on as before: each handle's `moved()` and `release()` act on it.
 */
export declare function keepStill(root: THREE.Object3D): KeptStill;
