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
import { type Look, type PlayerSize } from "@nswp/core";
import { type ArmShape, type LegShape, type Torso } from "./docent-walk.js";
import type { Figure } from "./figure.js";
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
     * finest; `moves` how much of it to work out (`docentPlan`).
     */
    step(dt: number, level?: 0 | 1 | 2, moves?: DocentMoves): void;
    /**
     * What its eye shows: a picture already in dots (24 by 24: their profile picture, `loadPictureDots`), or null for
     * the face from the artist's set their mark chooses.
     */
    setFace(picture: HTMLCanvasElement | null): void;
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
    /** How that size is drawn (`docentFit`), or null: for tests. */
    readonly fit: DocentFit | null;
    /** What it shows now, for tests: a picture or the face its mark chooses; a banner or its mark; a hat, its look's accessory or nothing on its head. */
    readonly showing: {
        face: "picture" | "set";
        chest: "banner" | "mark" | "designation";
        head: "hat" | "accessory" | "none";
    };
    /** Steps taken: for tests. */
    readonly steps: number;
}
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
 */
export declare function docentPlan(distances: readonly number[], limits?: {
    rigs: number;
    lod1: number;
    lod2: number;
    glide: number;
}): {
    level: 0 | 1 | 2;
    moves: DocentMoves;
}[];
/**
 * The Docent for a look (or a key or seed to generate one from). It is made at once; its body is drawn when the
 * file has arrived (`ready`). Moved by its head and hands, as a `Figure` is, and `step` each frame.
 */
export declare function createDocent(look: Look | string, options?: DocentOptions): DocentFigure;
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
} | null;
/** Whether a figure is a Docent. */
export declare function isDocent(figure: Figure): figure is DocentFigure;
export {};
