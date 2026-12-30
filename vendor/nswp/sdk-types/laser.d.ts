/**
 * How a laser on something held is seen: a red dot on what its line meets, and its beam, which in clear air is next to
 * nothing and shows in fog, dust and rain. It lights nothing: the dot is laid on what is there. Which lasers are on and
 * where their lenses are is held-lamp.ts's; what a line meets, play.ts's.
 *
 * A world with weather its fog doesn't say (rain, dust in the air) says how much of a beam shows there itself, from 0
 * to 1: `scene.userData.nswpBeams`.
 */
import * as THREE from "three";
/** How wide the dot is close by, in metres, and the least it may be, in dots of the screen; how far one is looked for,
 * and somebody else's, and in what pieces, one a picture; the most that are drawn, and the pictures from where one search
 * for its dot begins to where the next does: more of them where a search takes long, so that it comes to about `cost`
 * milliseconds a picture (half of what all of a laser may take), but never more than `apart` milliseconds of them, or
 * than it has pieces. `aside`: no beam goes to a dot further off the gun's own way than this cosine (30 degrees). */
export declare const LASER: {
    readonly dot: 0.003;
    readonly least: 1.5;
    readonly beam: 0.0016;
    readonly far: 300;
    readonly others: 60;
    readonly pieces: readonly [60, 130, 210];
    readonly clear: 0.02;
    readonly most: 4;
    readonly looks: 3;
    readonly cost: 0.25;
    readonly apart: 170;
    readonly aside: 0.87;
};
/** Pictures until the next search begins, where one takes `search` milliseconds in all and a picture comes every `picture`. */
export declare const laserWait: (search: number, picture: number) => number;
/**
 * How much of a gun's own turn its laser goes with, from 0 to 1, by how many radians its lens points elsewhere than at
 * rest. A shot's small kick (1.5 degrees) is none of it: the dot is where the bullet goes. A reload's is all of it.
 */
export declare const laserTurn: (off: number) => number;
export interface LaserSeen {
    readonly dot: THREE.Mesh;
    readonly beam: THREE.Mesh;
    /** From its lens to what it meets, or as far as `LASER.far` with `lands` false: then no dot. */
    draw(lens: THREE.Vector3, to: THREE.Vector3, lands: boolean, camera: THREE.PerspectiveCamera, presenting: boolean, scene: THREE.Scene): void;
    hide(): void;
    dispose(): void;
}
export declare function createLaserSeen(scene: THREE.Scene): LaserSeen;
