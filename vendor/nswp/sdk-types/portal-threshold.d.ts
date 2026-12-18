import * as THREE from "three";
import type { PortalGate } from "./home.js";
export interface DoorSurface {
    /** Local physical identity. Increment revision whenever a gate is rebound. */
    key: string;
    revision: number;
    /** Floor origin in the plane of the aperture, +Z front. */
    frame: THREE.Object3D;
    pane?: THREE.Object3D;
    profile: {
        width: number;
        height: number;
        spring: number;
        shape?: "arch" | "rect";
    };
    sides: "front" | "both";
    eligible: boolean;
    /** A solid, authored door still needs its own use action. Offset is from its center to each face. */
    useOnly?: {
        faceOffset: number;
    };
}
export interface Contact {
    key: string;
    revision: number;
    side: 1 | -1;
    point: THREE.Vector3;
    u: number;
    v: number;
}
export interface Sample {
    previous: THREE.Vector3;
    current: THREE.Vector3;
    /** World eye positions and all near-plane corners. */
    nearPoints: readonly THREE.Vector3[];
    intent: "move" | "physical" | "lean" | "none";
    continuous: boolean;
    marginM: number;
    /** First unrelated obstacle as a fraction of the segment, when sweeping an unclamped step. */
    blockedAt?: number;
    dt?: number;
    missingPose?: boolean;
}
/** Reused until the next sample. Only a committed contact owns its snapshot. */
export interface Decision {
    active?: string;
    mix: number;
    cover: boolean;
    contact?: Contact;
    commit?: Contact;
}
export interface Threshold {
    sample(gates: readonly DoorSurface[], input: Sample): Decision;
    reset(reason: string): void;
    disarm(contact: Contact): void;
}
export declare function createPortalThreshold(): Threshold;
/** Call once after locomotion, before drawing either eye. The returned buffers belong to this probe. */
export declare function createPortalProbe(): {
    reset: () => void;
    read(camera: THREE.Camera, renderer: THREE.WebGLRenderer, anchor: THREE.Vector3, intent: Sample["intent"] | "auto", dt: number): Sample;
};
/** A gate's group origin is on the floor. Host applications supply the visible gates in scene order. */
export declare function createPortalWalk(): {
    reset(): void;
    update(gates: readonly PortalGate[], camera: THREE.Camera, renderer: THREE.WebGLRenderer, rig: THREE.Object3D, dt: number, allowed: boolean, panels?: readonly DoorSurface[]): {
        decision: Decision;
        index: number;
        active: number;
        surfaces: readonly DoorSurface[];
    };
};
