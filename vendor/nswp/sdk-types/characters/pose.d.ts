import type { ChrState } from "./step.js";
import { type ChrPoint, type ChrRig } from "./rig.js";
import { ChrWalk, type ChrDials, type ChrGround, type ChrRoot } from "./walk.js";
export type ChrBlock = {
    kind: "swing" | "bounce" | "follow" | "look" | "reach" | "hold" | "noise";
    bone: string;
    strength: number;
    tempo: number;
    phase: number;
    when: "always" | "moving" | "still" | "greeting";
    axis: "x" | "y" | "z";
    point?: ChrPoint;
};
export type ChrIntent = {
    look?: ChrPoint;
    reach?: ChrPoint;
    hand?: number;
    jaw?: number;
    grip?: number;
    greet?: boolean;
};
export type ChrMotion = {
    dials: ChrDials;
    blocks: ChrBlock[];
};
export declare const chrMotion: () => ChrMotion;
export declare class ChrPose {
    readonly rig: ChrRig;
    readonly motion: ChrMotion;
    readonly walk: ChrWalk;
    readonly joints: {
        at: ChrPoint;
        turn: ChrPoint;
        rise: number;
    }[];
    readonly layers: {
        b: ChrBlock;
        index: number;
        arm: number;
        weight: number;
        lag: number;
        elapsed: number;
    }[];
    readonly hands: {
        swing: number;
        weight: number;
        target: ChrPoint;
        request: number;
        error: number;
    }[];
    readonly pelvis: ChrPoint;
    private edge;
    private pole;
    private goal;
    private shift;
    private greeting;
    private greeted;
    private time;
    private readonly details;
    private readonly eyeShare;
    private cycles;
    private readonly explicitReach;
    private lookYaw;
    private lookPitch;
    private height;
    private hovering;
    constructor(rig: ChrRig, motion?: ChrMotion);
    play(): void;
    reset(): void;
    step(root: ChrRoot, dt: number, ground?: ChrGround, intent?: ChrIntent): this;
}
export declare function chrBetween(out: ChrRoot, a: ChrState, b: ChrState, fraction: number): boolean;
