import { type ChrPoint, type ChrRig } from "./rig.js";
export declare const chrManners: {
    plain: {
        rate: number;
        lift: number;
        ground: number;
        sway: number;
        arms: number;
    };
    careful: {
        rate: number;
        lift: number;
        ground: number;
        sway: number;
        arms: number;
    };
    hurried: {
        rate: number;
        lift: number;
        ground: number;
        sway: number;
        arms: number;
    };
    sneaking: {
        rate: number;
        lift: number;
        ground: number;
        sway: number;
        arms: number;
    };
};
export type ChrDials = typeof chrManners.plain & {
    weight?: number;
    limp?: number;
    pace?: number;
};
export type ChrRoot = ChrPoint & {
    yaw: number;
};
export type ChrGait = {
    frequency: number;
    duty: number;
    travel: number;
};
export declare const chrEase: (t: number) => number;
export declare function chrGait(g: ChrGait, speed: number, length: number, m: ChrDials): void;
export declare function chrTwoBone(root: ChrPoint, goal: ChrPoint, a: number, b: number, pole: ChrPoint, mid: ChrPoint, end: ChrPoint, limit?: number): number;
export type ChrSupport = {
    at: ChrPoint;
    normal: ChrPoint;
};
export type ChrGround = (x: number, z: number, yHint: number, margin: number, out: ChrSupport) => boolean;
export declare const chrFlat: ChrGround;
export declare class ChrWalk {
    readonly rig: ChrRig;
    readonly gait: {
        frequency: number;
        duty: number;
        travel: number;
    };
    readonly feet: {
        at: ChrPoint;
        normal: ChrPoint;
        from: ChrPoint;
        goal: {
            at: ChrPoint;
            normal: ChrPoint;
        };
        swing: number;
        hurry: boolean;
        planted: boolean;
        contact: boolean;
        shadow: ChrPoint;
        yaw: number;
        fromYaw: number;
        pitch: number;
        rocker: ChrPoint;
    }[];
    readonly last: {
        x: number;
        y: number;
        z: number;
        yaw: number;
    };
    readonly length: number;
    readonly radius: number;
    private floor;
    private standing;
    phase: number;
    speed: number;
    vx: number;
    vz: number;
    spin: number;
    arm: number;
    lean: number;
    drop: number;
    fresh: boolean;
    constructor(rig: ChrRig);
    follow(r: ChrRoot, dt: number, m: ChrDials, ground: ChrGround): void;
}
