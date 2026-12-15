/**
 * The Docent: the standard figure the kit draws for a person (docs/backlog/docent-as-the-player.md, phase 1;
 * docs/plans/docent-figure.md). The 3D artist's robot, made for the owner of this project (assets/docent/
 * PROVENANCE.md), in the person's look's colours, walked from where their head is.
 *
 *   const docent = createDocent(look);          // at once; its body arrives when the file has (`ready`)
 *   scene.add(docent.group);
 *   docent.head.position.copy(eyes);  docent.head.quaternion.copy(facing);
 *   docent.step(dt);                            // every frame: the body stands, walks and looks from the head
 *
 * One file for everyone, fetched once from where the world serves the kit's docentFiles (`docent/kit/`) and never from
 * anyone else. Each figure is a copy of it sharing its shapes and its pictures, with three materials of its own
 * (body, eye, chest), whose programs are shared. Its bones, lengths and materials are read from the file by name,
 * never by place, so a newer file from the artist drops in.
 *
 * As a `Figure` (figure.ts) it has a head, a torso and two hands: places the kit already hangs a person's name,
 * picture and what they hold on. The head is where their eyes are, facing -Z. A hand made visible is a hand being
 * tracked: the arm on that side reaches for it, at the Docent's own size, and a hand past reach is drawn at full
 * reach.
 */
import * as THREE from "three";
import { type HandsClosed, type Look, type PlayerSize } from "@nswp/core";
import { type ArmShape, type LegShape, type Torso } from "./docent-walk.js";
import type { Figure } from "./figure.js";
import { type HowHeld } from "./held.js";
/**
 * How many Docents move fully at once, and how far off each level of detail starts, in metres: the nearest first.
 * Under `lod1` the finest; to `lod2` the middle one; beyond, or past the first `rigs`, the plainest, its limbs set
 * `farHz` times a second; beyond `glide`, it glides without stepping.
 *
 * Read afresh every frame, so a world may lower them while it runs, with no Docent made again: in a headset,
 * `DOCENT_LIMITS.rigs = 8`, say, where sixteen cost too much (measured on a laptop only, so far).
 */
export declare const DOCENT_LIMITS: {
    rigs: number;
    lod1: number;
    lod2: number;
    glide: number;
    farHz: number;
};
/**
 * Which of its three meshes a Docent is drawn with, by how tall it is on the screen, in the screen's pixels (a
 * headset's: its eye buffer's). What it wears and does keeps to `DOCENT_LIMITS` by distance: its hat, its accessory,
 * its hands closing, how often its limbs are set. Only the mesh is chosen here, and never finer than its level.
 * From `finest` pixels tall the finest mesh, from `middle` the middle one, under that the plainest: a Docent across
 * the room is a hundred pixels tall, where the plainest mesh draws as the finest does (the Cathedral's stage,
 * 2026-12-14), and one up close keeps the middle mesh at least. A mesh changes only once its size is `hysteresis`
 * past the threshold, so a Docent standing at one, or a head swaying in a headset, doesn't flip between two.
 * `height` is the Docent's own standing height in metres. Read afresh each frame, as the limits are.
 */
export { docentPixelsPerMetre, watchDocentView } from "./docent-view.js";
export declare const DOCENT_MESH: {
    height: number;
    finest: number;
    middle: number;
    hysteresis: number;
};
/** The mesh for a Docent this many pixels tall, given the mesh it was last drawn with (the size's own choice). */
export declare function docentMeshBySize(pixels: number, previous?: 0 | 1 | 2, m?: {
    finest: number;
    middle: number;
    hysteresis: number;
}): 0 | 1 | 2;
/** What an agent's chest says it is (the agents' `designation`): drawn on its chest screen. A person never has one. */
export interface DocentDesignation {
    emoji: string;
    title?: string;
}
export interface DocentOptions {
    /** Where the world serves the kit's Docent docentFiles. Left out, "/docent/kit/". */
    at?: string;
    /** For an agent a world draws: what its chest shows. Never for a person. */
    designation?: DocentDesignation | null;
    /** Their pass checked out, so the mark they wear is their identity key's. Never set on anyone's say-so. */
    proven?: boolean;
}
/** The artist's hand clips (`hand-<pose>-<side>`, each from open at 0 s to closed at 1 s; the fingers only). */
export type DocentHandPose = "relaxed" | "wrap" | "pinch" | "point" | "trigger" | "flat";
/**
 * What a hand does for how closed it is said to be (`hands`, in tenths up to 0.9, so 0.9 is fully closed), and
 * whether it holds a thing whose first press is a trigger.
 */
export declare function docentHandPose(c: {
    trigger: number;
    squeeze: number;
}, holdsTrigger?: boolean): {
    pose: DocentHandPose;
    amount: number;
};
/** How a Docent moves this frame: fully, its limbs set a few times a second, or gliding without a step. */
export type DocentMoves = "full" | "far" | "glide";
export interface DocentFigure extends Figure {
    /** The Docent's own copy of the model, once its file has arrived: what hides it while its wearer has a model of their own. */
    readonly model: THREE.Object3D;
    /** True once the body is drawn; false where the file couldn't be had, and the figure stays empty. */
    readonly ready: Promise<boolean>;
    /** Every material of its own, for fading it as someone comes close. */
    readonly materials: readonly THREE.Material[];
    /**
     * Where something worn on the head hangs, as a held thing hangs at a hand (docs/backlog/hats.md): on the file's
     * `headTop`, -Z forward and +Y up, so a hat's file sits on it as it is, the middle of its base at the origin.
     * What `wear` puts on goes here; the look's accessory is the file's own, beside it.
     */
    readonly headSocket: THREE.Object3D;
    /**
     * Put a hat on (protocol/17-items.md, "Worn things"), in place of the look's own accessory, or take it off with
     * null and the accessory is back. Its `idle` clip loops, unless `still` says they want no motion: then it stands
     * as its file has it. A far Docent (level 2) draws no hat, as it draws no accessory.
     */
    wear(hat: THREE.Object3D | null, o?: {
        clips?: readonly THREE.AnimationClip[];
        idle?: string;
        still?: () => boolean;
    }): void;
    /** The hat it wears, or null. */
    readonly worn: THREE.Object3D | null;
    readonly options: DocentOptions;
    /**
     * Stand, walk and look from where the head is now, `dt` seconds on. `level` is the level of detail to draw, 0 the
     * finest; `moves` how much of it to work out; `onScreen` how many pixels tall it is, which chooses its mesh where
     * given (`docentPlan`, `DOCENT_MESH`).
     */
    step(dt: number, level?: 0 | 1 | 2, moves?: DocentMoves, onScreen?: number): void;
    /**
     * What its eye shows: a picture already in dots (24 by 24: their profile picture, `loadPictureDots`), or null for
     * the face from the artist's set their mark chooses.
     */
    setFace(picture: HTMLCanvasElement | null): void;
    /**
     * Show a named face from the artist's set on its eye (the same atlas as the faces a mark chooses: "happy",
     * "surprised", "shouting" and the rest in docent-faces.json), over whatever it shows; null gives back what it showed
     * before (the picture, or the face its mark chooses). For figures a world makes, its performers and the people it
     * draws: the kit never calls it on a visitor's own Docent, and a visitor's own face (`/face`) stays theirs. A name
     * the atlas doesn't have shows the set's `idle`.
     */
    showFace(name: string | null): void;
    /**
     * Speak for `seconds`: the eye shows the set's speaking faces in turn (`DOCENT_SPEAKING`: its mouth shut, then
     * open), then settles back to what it showed. Each call starts the time again; 0 stops at once. For figures a world
     * makes (a character talking, `addTalk`'s `face`), as `showFace`; a named face shown while it speaks comes after.
     */
    speaking(seconds: number): void;
    /** Whether it is speaking now. */
    readonly isSpeaking: boolean;
    /**
     * A performer's body over the step, from a world's own reading of its music (nswp-sdk/music): each number eased in
     * over a few frames, laid on the bones' stepped pose every step so nothing piles up from one frame to the next, and
     * nothing at all at null. `sway`: the chest's roll, radians, + to its left, within ±0.25. `breath`: 0 to 1, the chest
     * lifting (up to 0.08 rad back; the upper chest instead, and the shoulders rising up to 0.1 rad each, where a file has
     * those bones: the kit's Docent has neither). `nod`: the neck forward, radians,
     * within ±0.3, over where it looks. `lean`: the spine forward, radians, within ±0.3, over the walker's own lean.
     * Not on a seated Docent, nor on one whose limbs aren't posed this step (far, or gliding).
     */
    perform(p: DocentPerform | null): void;
    /**
     * What its chest shows: their banner already in dots (36 by 24), their mark small in its corner; or null for their
     * mark, large.
     */
    setChest(banner: HTMLCanvasElement | null): void;
    /**
     * Draw it to a visitor's size (docs/plans/docent-figure.md, phase 2), or at its own with null: its legs from the
     * eye height, the rest as the whole body, its arms from the reach, each within the file's ranges (`docentFit`).
     * Its feet go `eye` below its head, on the floor its visitor stands on. With `ease`, it grows or shrinks to the
     * size at 2 cm a second at most (from the standard Docent, where it had none), never at a jump: a room's word.
     */
    setSize(size: PlayerSize | null, o?: {
        ease?: boolean;
    }): void;
    /** The size it is drawn to, or null for its own. */
    readonly size: PlayerSize | null;
    /**
     * Close its hands as its visitor's are (the room word `hands`, docs/plans/docent-figure.md, phase 2, slice 3), or
     * open them at rest with null. Each hand takes the artist's clip for what it is doing, sampled at how far: holding
     * a thing whose first press is a trigger in that hand (`trigger`), `hand-trigger` at the trigger; the squeeze with
     * no trigger, `hand-point` at the squeeze; both, `hand-wrap` at the squeeze; the trigger alone, `hand-pinch` at the
     * trigger; neither, `hand-relaxed`. It closes toward that over a few frames, never at a jump.
     */
    setHands(hands: HandsClosed | null, o?: {
        trigger?: "left" | "right" | null;
    }): void;
    /** What each hand is doing and how far, as it closes toward it: for tests. */
    readonly closing: Record<"left" | "right", {
        pose: DocentHandPose;
        amount: number;
    }>;
    /**
     * Hold a thing in its palm (docs/backlog/how-things-are-held.md, the kit's turn, piece A), by how it is held
     * (`howHeld`), or put it down with null. The thing goes in the right palm by the main grip: where the palm goes on
     * it, the way the palm faces and the way the fingers run; a second grip is the left hand's. With `side` "left" (its
     * visitor said they hold things in their left hand, the room word `hand`) all of it is mirrored: the left palm by
     * the main grip mirrored, the right hand on the second. The hand closes round
     * it by the artist's clip for the grip (`trigger` for a grip with one), unless its visitor's said `hands` press
     * something else. At a desk the arm carries it as `carry` says, bent by the two-bone solve; with that hand
     * tracked it is where the hand grips: a thing `aimed` pointing along the visitor's ray (`DOCENT_RAY_IN_GRIP`),
     * anything else hanging upright from the palm. It stays its own size whatever size the Docent is drawn to.
     *
     * By level of detail: the nearest two hold it in the palm, the fingers closed round it and a second hand on its
     * grip; the far one (level 2) holds it in the palm, its limbs set a few times a second, with no finger pose and
     * the second hand left at its side; one gliding keeps it where its hand was last posed.
     */
    hold(thing: THREE.Object3D | null, how?: HowHeld | null, side?: "left" | "right"): void;
    /** What it holds, how (as said, not mirrored), and in which hand, or null. */
    readonly held: {
        thing: THREE.Object3D;
        how: HowHeld;
        side: "left" | "right";
    } | null;
    /**
     * The floor its visitor sits over, in the world, while their size says they are seated (docs/plans/docent-figure.md,
     * phase 2, slice 4): where its feet go and where the small seat under it stands. Null for its own: as low as its
     * shins put its feet.
     */
    setFloor(y: number | null): void;
    /**
     * The top of a world's seat its visitor sits on, in the world (docs/plans/seats.md, part 3), or null for none: while
     * their size says seated, its hips go onto that seat, at its height, and its own small seat (`seatUnder`) is not shown.
     */
    setSeat(top: number | null): void;
    /**
     * The small seat it sits on while seated with no seat of the world's under it (`seatUnder`): a plain low pedestal in
     * its look's glow colour, from the floor to its hips, gone when it stands. Shown or not, for tests and engines.
     */
    readonly seatUnder: THREE.Object3D;
    /** How that size is drawn (`docentFit`), or null: for tests. */
    readonly fit: DocentFit | null;
    /** What it shows now, for tests: a picture or the face its mark chooses; a banner or its mark; a hat, its look's accessory or nothing on its head. */
    readonly showing: {
        face: "picture" | "set" | "named";
        chest: "banner" | "mark" | "designation";
        head: "hat" | "accessory" | "none";
    };
    /** Steps taken: for tests. */
    readonly steps: number;
}
/** What a performer's body does over the step (`DocentFigure.perform`): radians, but `breath` 0 to 1. */
export interface DocentPerform {
    sway: number;
    breath: number;
    nod: number;
    lean: number;
}
/** The most of each, whatever a world asks: radians (`breath` is 0 to 1). */
export declare const DOCENT_PERFORM_MOST: {
    readonly sway: 0.25;
    readonly breath: 1;
    readonly nod: 0.3;
    readonly lean: 0.3;
};
/** Where a person's eyes are above the floor they stand on, as worlds set it: the Docent's feet go this far below. */
export declare const DOCENT_STANDING_EYES = 1.6;
/** The set's faces a speaking Docent's eye shows in turn (its mouth shut, then open), and how long each stays, seconds. */
export declare const DOCENT_SPEAKING: {
    readonly faces: readonly ["smile", "curious"];
    readonly flip: 0.16;
};
/**
 * The small seat a seated Docent sits on (`seatUnder`): its radius, and how far its top is below the hips, in metres
 * at the Docent's own size. Where its feet go from the hips: forward by this share of the thigh.
 */
export declare const DOCENT_SEAT: {
    radius: number;
    belowHips: number;
    feetForward: number;
};
/** The file, read once, and what is measured from it once. */
interface DocentFile {
    scene: THREE.Object3D;
    clips: THREE.AnimationClip[];
    legs: LegShape;
    arms: ArmShape;
    torso: Torso;
    /** Where the ankles are above the floor, the eyes above the floor and before the body's middle. */
    ankleY: number;
    eyes: number;
    eyeZ: number;
    /** How far each limb segment may be lengthened or shortened, as a factor of what it is (`extras.bitportal.limbs`). */
    ranges: DocentRanges;
}
/** Each segment's range, and the two bones a change to it moves (`<side>` for "left" or "right"). */
export interface DocentRange {
    kmin: number;
    kmax: number;
    moves: readonly string[];
}
export interface DocentRanges {
    upper_arm: DocentRange;
    forearm: DocentRange;
    thigh: DocentRange;
    shin: DocentRange;
}
/** How far past its limbs' ranges the whole body is scaled, either way (the orchestrator, on the artist's advice). */
export declare const DOCENT_BODY_SCALE: readonly [0.92, 1.075];
/** How a Docent is drawn to a size: each segment's factor, and the whole body's. */
export interface DocentFit {
    legs: {
        thigh: number;
        shin: number;
    };
    upperArm: number;
    forearm: number;
    body: number;
    /** The eye height and the reach it comes to, drawn: short of what was asked only past every range. */
    eye: number;
    reach: number;
}
/**
 * Fit the Docent to a size, by the artist's rule (docs/plans/docent-figure.md, phase 2): the legs from the eye, the
 * remainder as the whole body, then the arms from the reach. Two segments share a factor until one reaches the end
 * of its range, and the other carries on alone. Worked out from the file's own lengths and ranges, never constants.
 */
export declare function docentFit(file: Pick<DocentFile, "eyes" | "legs" | "arms" | "ranges">, size: Pick<PlayerSize, "eye" | "reach">): DocentFit;
/**
 * The Docent's file from `at`, fetched once for every figure on the page and measured. Null where it couldn't be
 * had or isn't the Docent: then the kit's simple figure is drawn instead.
 */
export declare function docentFile(at?: string): Promise<DocentFile | null>;
/** The file from `at` if it has already arrived (null if it couldn't be had), or undefined while it hasn't. */
export declare function docentFileNow(at?: string): DocentFile | null | undefined;
/** For tests: hand in a file as if it had been fetched from `at`. */
export declare function setDocentFile(scene: THREE.Object3D, clips: THREE.AnimationClip[], at?: string, extras?: unknown): DocentFile | null;
/** For tests: forget every file. */
export declare function resetDocentFiles(): void;
/**
 * Which level of detail each Docent is drawn at and how much of it moves, given how far each is from the viewer, in
 * the same order: the nearest `rigs` within `lod2` move fully, the rest a few times a second, and the far ones glide.
 * Where the view is known (`watchDocentView`; or `perMetre`, `docentPixelsPerMetre`'s), `onScreen` says how many
 * pixels tall each is, for `step` to choose its mesh by (`DOCENT_MESH`).
 */
export declare function docentPlan(distances: readonly number[], limits?: {
    rigs: number;
    lod1: number;
    lod2: number;
    glide: number;
}, perMetre?: number): {
    level: 0 | 1 | 2;
    moves: DocentMoves;
    onScreen?: number;
}[];
/**
 * The Docent for a look (or a key or seed to generate one from). It is made at once; its body is drawn when the
 * file has arrived (`ready`). Moved by its head and hands, as a `Figure` is, and `step` each frame.
 */
export declare function createDocent(look: Look | string, options?: DocentOptions): DocentFigure;
/**
 * Where what a Docent holds is, for tests and trials: the way its front points; how far its up is from the world's, and its front from the way
 * the body faces, flat, in degrees; how high its lowest point is over the floor under its eyes, and the holding palm
 * from its main grip, in metres; and how far the other palm is from a second grip, or null where it has none.
 */
export interface DocentHeldStance {
    /** The way its front (its -Z) points, in the world. */
    front: [number, number, number];
    tilt: number;
    facing: number;
    lowest: number;
    /** The hand it is in. */
    side: "left" | "right";
    palmOff: number;
    support: number | null;
}
/**
 * How a Docent stands now, for tests and trials: each knee's bend from straight and each upper arm's angle from
 * level (-90 hanging straight down, 0 held out level), in degrees; how far its hips are from over the middle of its
 * feet, and how far its lower sole is above the floor under its eyes (`head.y` less the standing eye height), in
 * metres. Right then left. Null before its body is drawn.
 */
export declare function docentStance(figure: DocentFigure): {
    knees: [number, number];
    arms: [number, number];
    hipsOff: number;
    feetUp: number;
    eye: number;
    handsOff: [number | null, number | null];
    reaching: {
        to: number;
        arm: number;
    }[];
    handAngle: [number, number];
    bodyOffHead: number;
    seat: {
        shown: boolean;
        top: number;
        bottom: number;
        hips: number;
        feet: number;
    };
    held: DocentHeldStance | null;
} | null;
/** Whether a figure is a Docent. */
export declare function isDocent(figure: Figure): figure is DocentFigure;
