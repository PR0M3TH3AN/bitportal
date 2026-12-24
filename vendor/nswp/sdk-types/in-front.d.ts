/**
 * Where something to write on stands in a headset: right in front of the person, a little below the eyes and facing them
 * squarely. It goes along as a stick walks or turns them. Turned or stepped away from with their own body, it comes
 * after them; the small ways a head moves while it reads and types leave it where it is.
 */
import * as THREE from "three";
export declare const IN_FRONT: {
    /** Metres from the eyes, and how far under straight ahead, in degrees: where the field meets the keys. */
    readonly away: 0.66;
    readonly below: 14;
    /** Turned this far from it, in degrees, or this many metres off its distance, it comes after them, until so near its place. */
    readonly turned: 40;
    readonly off: 0.3;
    readonly there: 0.02;
    /** Seconds it takes to come forward. */
    readonly comes: 0.3;
};
export interface InFront {
    /** It is wanted there from now on: at once, or eased from where it is. */
    begin(eased: boolean): void;
    /** Each frame. `thing` stands in the room itself, not in something that moves. */
    update(dt: number, camera: THREE.Camera, thing: THREE.Object3D): void;
}
export declare function createInFront(): InFront;
