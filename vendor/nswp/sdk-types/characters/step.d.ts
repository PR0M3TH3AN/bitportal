export declare const chrHz = 20;
export type ChrTriple = [number, number, number];
export declare const chrBody: {
    readonly standing: {
        readonly radius: 280;
        readonly height: 1780;
        readonly eyes: readonly [0, 1640, 65];
        readonly hand: readonly [-235, 1210, 170];
    };
    readonly crouching: {
        readonly radius: 280;
        readonly height: 1150;
        readonly eyes: readonly [0, 1030, 90];
        readonly hand: readonly [-235, 780, 190];
    };
};
export declare const chrRecipes: {
    readonly "swing.v1": {
        readonly revision: 1;
        readonly claim: "hand0";
        readonly interrupts: readonly ["stun", "cancel"];
        readonly markers: readonly [{
            readonly id: "swing.ready";
            readonly edge: 4;
        }, {
            readonly id: "swing.contact";
            readonly window: readonly [6, 9];
        }, {
            readonly id: "swing.close";
            readonly edge: 9;
        }, {
            readonly id: "swing.complete";
            readonly edge: 14;
        }];
        readonly cancel: "swing.cancel";
        readonly shape: {
            readonly kind: "sphere";
            readonly radius: 90;
            readonly reach: 920;
            readonly centres: readonly [readonly [-620, 1210, 370], readonly [-300, 1180, 730], readonly [195, 1150, 800], readonly [560, 1100, 470]];
        };
    };
};
declare const chrSwing: {
    readonly revision: 1;
    readonly claim: "hand0";
    readonly interrupts: readonly ["stun", "cancel"];
    readonly markers: readonly [{
        readonly id: "swing.ready";
        readonly edge: 4;
    }, {
        readonly id: "swing.contact";
        readonly window: readonly [6, 9];
    }, {
        readonly id: "swing.close";
        readonly edge: 9;
    }, {
        readonly id: "swing.complete";
        readonly edge: 14;
    }];
    readonly cancel: "swing.cancel";
    readonly shape: {
        readonly kind: "sphere";
        readonly radius: 90;
        readonly reach: 920;
        readonly centres: readonly [readonly [-620, 1210, 370], readonly [-300, 1180, 730], readonly [195, 1150, 800], readonly [560, 1100, 470]];
    };
};
type ChrMarker = (typeof chrSwing.markers)[number]["id"] | typeof chrSwing.cancel;
type ChrPosture = keyof typeof chrBody;
type ChrBodyState = {
    position: ChrTriple;
    velocity: ChrTriple;
    facing: number;
    support: number;
    posture: ChrPosture;
    teleport: boolean;
};
export type ChrAccepted = {
    seq: number;
    aim: ChrTriple;
    request: "swing.v1" | "aim" | "cancel";
    equipment: number;
};
export type ChrTick = ChrBodyState & {
    step: number;
    inputs: ChrAccepted[];
    stun: boolean;
    targets: number[];
    pending: number[];
};
type ChrPhase = "windup" | "ready" | "contact" | "recovery" | "complete" | "cancelled";
type ChrAction = {
    id: "swing.v1";
    revision: 1;
    instance: number;
    start: number;
    phase: ChrPhase;
    cancelled: null | "stun" | "cancel";
    hits: number[];
    socket: "hand0" | null;
    equipment: number;
};
export type ChrState = ChrBodyState & {
    actor: number;
    step: number;
    lastSeq: number;
    aim: ChrTriple;
    action: ChrAction | null;
    readyAt: number;
    pending: number[];
};
export type ChrEvent = {
    actor: number;
    instance: number;
    marker: ChrMarker;
    step: number;
    target: number | null;
};
export type ChrCheckpoint = {
    version: 1;
    after: ChrState;
};
export declare const chrEventKey: (e: ChrEvent) => string;
export declare function chrInitial(actor: number, after?: number): ChrState;
export declare const chrCheckpoint: (state: ChrState) => ChrCheckpoint;
export declare function chrRestore(c: ChrCheckpoint): ChrState;
export declare function chrSweep(previous: ChrState): {
    instance: number;
    from: readonly [-620, 1210, 370] | readonly [-300, 1180, 730] | readonly [195, 1150, 800] | readonly [560, 1100, 470];
    to: readonly [-620, 1210, 370] | readonly [-300, 1180, 730] | readonly [195, 1150, 800] | readonly [560, 1100, 470];
    radius: 90;
} | null;
export declare function chrAdvance(previous: ChrState, tick: ChrTick): {
    state: ChrState;
    events: ChrEvent[];
};
export {};
