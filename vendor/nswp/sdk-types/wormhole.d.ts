import * as THREE from "three";
import type { DoorSurface } from "./portal-threshold.js";
/** The protected frame and the one concealed draw before reveal. No second scene target or XR session. */
export declare function wormhole(scene: THREE.Scene, camera: THREE.Camera): {
    approach(surface?: DoorSurface, side?: number, mix?: number): void;
    world(renderer: THREE.WebGLRenderer, draw: () => void, step: number): void;
    orient(surface?: DoorSurface, side?: number): void;
    warm(renderer: THREE.WebGLRenderer): void;
    probe(renderer: THREE.WebGLRenderer, draw: () => void): boolean;
    draw(renderer: THREE.WebGLRenderer, opening: number, moving: boolean, time: number, sign: THREE.Object3D | null, card: THREE.Object3D | null, keep?: THREE.Object3D[]): void;
    dispose(): void;
};
