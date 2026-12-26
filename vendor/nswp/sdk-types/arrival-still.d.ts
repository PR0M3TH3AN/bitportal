/**
 * Whether someone who has arrived has done nothing yet: not moved, not turned, not touched anything. While that is so,
 * someone who was there first and is only now drawn, their connection having taken longer, still finds them arriving,
 * and they are stepped aside (`tendArrival` in presence.ts). After anything they do, they are never moved.
 */
import * as THREE from "three";
/**
 * How far a head may have gone from where it arrived, in metres, and how far round, in degrees. In a headset a head is
 * never quite still, so there it has a small allowance.
 */
export declare const ARRIVAL_STILL: {
    readonly flat: {
        readonly metres: 0.05;
        readonly degrees: 3;
    };
    readonly headset: {
        readonly metres: 0.25;
        readonly degrees: 20;
    };
};
export interface ArrivalStill {
    /** Asked each frame. Once no, it stays no, and nothing is listened to any more. */
    still(): boolean;
    end(): void;
}
export declare function watchArrival(o: {
    rig: THREE.Object3D;
    camera: THREE.Camera;
    controllers?: readonly THREE.Object3D[];
    presenting?: () => boolean;
}): ArrivalStill;
