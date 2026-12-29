export type ChrPoint = {
    x: number;
    y: number;
    z: number;
};
export declare const chrPoint: (x?: number, y?: number, z?: number) => ChrPoint;
export declare function chrSet(p: ChrPoint, x: number, y: number, z: number): ChrPoint;
export declare const chrDistance: (a: ChrPoint, b: ChrPoint) => number;
export declare const chrClamp: (n: number, lo: number, hi: number) => number;
export type ChrBone = {
    name: string;
    parent: number;
    rest: ChrPoint;
    limit: number;
    mirror?: number;
};
export type ChrChain = {
    first: number;
    upper: number;
    lower: number;
    phase: number;
    pole: ChrPoint;
    sole: number;
    halfDepth: number;
    roll?: {
        up: number[];
        along: number[];
    };
    heel?: number;
    toe?: number;
};
export type ChrRig = {
    bones: ChrBone[];
    legs: ChrChain[];
    arms: ChrChain[];
    parts: Record<number, number>;
    confidence: number;
    notes: string[];
};
export declare function chrMeasure(r: ChrRig): void;
export declare function chrChain(r: ChrRig, arm: boolean, start: ChrPoint, mid: ChrPoint, end: ChrPoint, pole: ChrPoint, sole?: number, halfDepth?: number): number;
