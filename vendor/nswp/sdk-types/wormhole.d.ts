import * as THREE from "three";
import type { DoorSurface } from "./portal-threshold.js";
/** Where their eyes are, in the world: between the two in a headset, where three's own camera stands at the left one. */
export declare function eyesAt(renderer: THREE.WebGLRenderer, camera: THREE.Camera, out: THREE.Vector3): THREE.Vector3;
/** The protected frame and the one concealed draw before reveal. No second scene target or XR session. */
export declare function wormhole(scene: THREE.Scene, camera: THREE.Camera): {
    approach(surface?: DoorSurface, side?: number, mix?: number): void;
    world(renderer: THREE.WebGLRenderer, draw: () => void, moving: boolean, step: number): void;
    orient(surface?: DoorSurface, side?: number): void;
    /** The quiet room (arrive.ts) drew these stars in this session before now: they go on running the same way. */
    goOn(renderer: THREE.WebGLRenderer): boolean;
    /** The level way the stars come from, in the space the camera stands in (its rig's). */
    far: Readonly<THREE.Vector3>;
    warm(renderer: THREE.WebGLRenderer): void;
    probe(renderer: THREE.WebGLRenderer, draw: () => void): boolean;
    draw(renderer: THREE.WebGLRenderer, opening: number, moving: boolean, time: number, sign: THREE.Object3D | null, card: THREE.Object3D | null, keep?: THREE.Object3D[]): void;
    dispose(): void;
};
