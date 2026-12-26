/**
 * A door that didn't open (the owner's Quest in the Starter Home, 2026-12-09: he walked into the Grove's door in
 * BitBrowser, the browser dropped it, and the world waited on it for good, every door dead for the rest of the visit;
 * docs/backlog/door-didnt-open.md).
 *
 * `portal.go` says so (`GoOptions.stayed`) when a browser that takes doors itself answers no, or gives no answer and
 * the page is still in front of them `GO_UNANSWERED_S` seconds later. The world then lets them go on: a step back out
 * of the arch (`stepOutOfDoor`), a line saying what to do (`stayedLine`), and the door works again, so walking in or
 * pressing it is the Try again. A door walked into is also let go of, with nothing said, once they are
 * `DOOR_STAYED.back` metres out of its doorway (`fromDoorway`): they walked away from it. A browser's own Airlock can
 * take a while, so that, not a timer, is what lets them go there.
 */
import * as THREE from "three";
export declare const DOOR_STAYED: {
    /** How far out of the doorway, in metres, they are put back, and how far out a door walked into lets go of them. */
    back: number;
    /**
     * What is said of a door that failed, in every way of playing (in a headset, the said line). Not for every no: `stayedLine(why)`
     * gives what to say of each, which may be nothing.
     */
    words: string;
};
/** How far a point is from a doorway's plane, in metres: in front of it is more than nothing, behind it less. */
export declare function fromDoorway(door: THREE.Object3D, point: THREE.Vector3): number;
/**
 * Put the visitor `metres` out of the doorway on the side they came from (`side`: what `fromDoorway` said as they went
 * in; by default the side their head is now, in front where it is right in it): the rig moved along the door's own
 * forward until the head is that far from its plane. A walk carries them on a little while the browser is asked, so
 * the side they came from is the one to go back to. Nothing moves where they already are. Says whether they were moved.
 */
export declare function stepOutOfDoor(door: THREE.Object3D, rig: THREE.Object3D, camera: THREE.Object3D, side?: number, metres?: number): boolean;
