/**
 * How the Docent walks and how far its joints go (docs/plans/docent-figure.md): taken from the agents session's
 * playground (nswp-agents `agents/playground` 1eb288d: `src/walker/walker.ts`, `src/docent/limits.ts`,
 * `src/gaze.ts`), the parts it counts as settled, and trimmed to what a person's figure needs in phase 1. Sitting,
 * reaching, carrying, manners and four legs are left there.
 *
 * The body is moved by someone else (here, where a person's head is, as a room says). This works out what its legs
 * do about it: when each foot lifts, where it comes down, how the knee bends; and how the arms swing against the
 * legs. A foot on the ground is planted in the world, so it stays where it is while the body passes over it. Each
 * limb is solved as two bones. No model, no clips: arithmetic, the same on any machine.
 *
 * Learned, in the playground, from the design of three-procedural-locomotion (Pablo Mesquida, MIT), which was read
 * and not taken in. None of its code is here.
 */
import * as THREE from "three";
export interface Vec {
    x: number;
    y: number;
    z: number;
}
/** A pair of legs, in metres: read from the model's own bones, never constants (phase 2 draws it to a person's size). */
export interface LegShape {
    thigh: number;
    shin: number;
    /** Half the distance between the hips. */
    hipWidth: number;
    /** How high a foot lifts in a step. */
    lift: number;
}
/** A pair of arms: upper arm and forearm, where the shoulders sit (to either side, and above the hips). */
export interface ArmShape {
    upper: number;
    fore: number;
    shoulderWidth: number;
    shoulderHeight: number;
}
export interface LegPose {
    hip: Vec;
    knee: Vec;
    foot: Vec;
    planted: boolean;
}
export interface ArmPose {
    shoulder: Vec;
    elbow: Vec;
    hand: Vec;
    /** How far it has swung forward from hanging, in radians. */
    swing: number;
}
export interface WalkerPose {
    /** The middle of the hips. */
    pelvis: Vec;
    /** Which way the body faces, in radians: 0 faces +z, turning toward +x is positive. */
    heading: number;
    /** Leaning forward, in radians. */
    lean: number;
    legs: [LegPose, LegPose];
}
/** How far a head turns, tips up and tips down from the body's front, in degrees: past the turn, the body turns. */
export declare const NECK: {
    readonly turn: 80;
    readonly up: 45;
    readonly down: 60;
};
/**
 * How much of a leg's reach the hips stand at, standing still: a person's knees nearly straight (about 11 degrees
 * for the Docent). The playground stood at 0.97, which on the Docent's short legs bent the knees 26 degrees: a
 * crouch, seen from behind as a body pitched forward.
 */
export declare const WALK_STANDING = 0.995;
/**
 * Two bones from a root to an end (hip to foot, shoulder to hand): where the middle joint is. An end further than
 * the limb reaches is brought in to where it can, and `short` says by how much: a hand past reach is drawn at full
 * reach, never with the arm stretched.
 */
export declare function twoBone(root: Vec, end: Vec, upper: number, lower: number, bendsToward: Vec): {
    mid: Vec;
    end: Vec;
    short: number;
};
/** How the gait changes with speed, for legs of a given length: shorter legs step faster for the same speed. */
export declare function gaitAt(speed: number, legLength: number): {
    frequency: number;
    duty: number;
    travel: number;
};
/** Two legs that walk under a body something else moves, and two arms that swing against them. */
export declare class Walker {
    readonly shape: LegShape;
    /** Steps taken since the start: for tests. */
    steps: number;
    private position;
    private heading;
    private velocity;
    private phase;
    private height;
    private readonly legs;
    /** How fast the hips swing round as the body turns, in metres a second. */
    private spin;
    private armSwing;
    private armReach;
    private leanNow;
    private last;
    constructor(at: {
        x: number;
        z: number;
    }, heading: number, shape: LegShape);
    private get reach();
    /** The height of the hips, standing: a little short of straight. */
    get standing(): number;
    private get forward();
    /** To the body's left (+x when it faces +z, as the model's axes are). */
    private get left();
    private homeOf;
    get speed(): number;
    /** Whether both feet are on the ground under their hips: standing still. */
    get settled(): boolean;
    /** The body is here now, facing this way: where its legs are, `dt` seconds on. */
    follow(at: {
        x: number;
        z: number;
    }, heading: number, dt: number): WalkerPose;
    /** Each arm swings against the leg on its own side: forward as that foot is behind, back as it is ahead. */
    private swingArms;
    /**
     * Where the arms are, for the last pose, right then left: hanging from the shoulders and swung forward or back,
     * the elbow bending a little more as the arm comes forward and never backward.
     */
    arms(shape: ArmShape): [ArmPose, ArmPose] | [];
    private lift;
    private plant;
    /** Through the air from one spot to another: slow off the ground, slow onto it. */
    private arc;
}
/**
 * The torso in the model's space (+x its left, +y up, +z forward): what no arm passes through. Round across, an
 * ellipse `halfX` wide and `halfZ` deep, from `minY` to `maxY`, measured from the body's own skin.
 */
export interface Torso {
    halfX: number;
    minY: number;
    maxY: number;
    halfZ: number;
    /**
     * The body's own shape, height by height: at each `y`, how wide (`halfX`), how far it stands out in front (`front`)
     * and behind (`back`), straight between one and the next, from the lowest to the highest. Where it is given it is
     * the torso, hips and all, and `minY` to `maxY` with one ellipse are only its outline. (The widest band alone left
     * the hips below it open: a hand held at a figure's side or behind its back sank into them.)
     */
    slices?: readonly TorsoSlice[];
}
export interface TorsoSlice {
    y: number;
    halfX: number;
    front: number;
    back: number;
}
/** The body's half-width, and its depth on `p`'s side (front or back), at `p`'s height; null above or below it. */
export declare function torsoAt(p: THREE.Vector3, t: Torso): {
    a: number;
    b: number;
} | null;
/** The most an elbow or a knee bends, from straight. */
export declare const MOST_BEND: number;
/** Whether a point is inside the torso, with a gap round it. */
export declare function insideTorso(p: THREE.Vector3, t: Torso, gap?: number): boolean;
/**
 * An arm's elbow and hand, limited, in the model's space: not across the middle, not through the torso, the elbow
 * bent one way and no further than it bends. `side` is 1 for the left arm, -1 for the right.
 */
export declare function limitArm(side: number, shoulder: THREE.Vector3, elbow: THREE.Vector3, hand: THREE.Vector3, upper: number, fore: number, torso: Torso): void;
/** A leg's knee and foot, limited: the thigh within a hip's range, the knee bent forward and no further than it bends. */
export declare function limitLeg(side: number, hip: THREE.Vector3, knee: THREE.Vector3, foot: THREE.Vector3, thigh: number, shin: number): void;
