/**
 * AN INSTRUMENT IN ITS PLAYER'S HANDS (NSWP-18, "An instrument": `held`): where it is, where its bow is, and where each
 * hand goes, from the notes sounding, in its player's body's own space (+x its left, +y up, +z the way it faces).
 *
 * - **Bowed strings** (violin and viola under the chin, cello and double bass on the floor between the knees): the
 *   left hand stops the highest note sounding on the string its pitch picks (the highest open string at or below it),
 *   as far along as the note is above that string; the bow crosses that string between the bridge and the fingerboard,
 *   turned on the bridge's arch to it, drawn one way through a note and back through the next, further for a longer
 *   note. Between phrases its bow is lifted off the strings; through a long rest, or while it waits, it rests the
 *   instrument (a violin upright on its left knee) and its bow on its right knee.
 * - **A wind** (oboe): its reed at the lips, its bell lower for a low note and higher for a high one, both hands on its
 *   keys; a breath before each phrase, the instrument drawn a little from the lips for it. Through a long rest it rests
 *   on its right knee.
 *
 * What a body is, here, is where its own joints are now (its neck, eyes, shoulders and knees, as it sits): any
 * figure's, at any size. Every length given in metres is a body unit times `unit` (body units in a metre: the
 * figure's own scale's inverse).
 */
import * as THREE from "three";
import { type HeldDecl } from "./music-instruments.js";
import type { HandPlace } from "./music-hands.js";
import type { Note, Performer } from "./music-performance.js";
/** A body, in its own space: where its joints are now, as it sits. */
export interface HeldBody {
    /** The root of its neck, between its shoulders. */
    neck: THREE.Vector3;
    /** Its eyes. */
    eye: THREE.Vector3;
    shoulder: {
        left: THREE.Vector3;
        right: THREE.Vector3;
    };
    knee: {
        left: THREE.Vector3;
        right: THREE.Vector3;
    };
    /** How far its arm reaches, shoulder to hand. */
    reach: number;
    /** The floor under it. */
    floor: number;
    /** Body units in a metre. */
    unit: number;
}
/** Where a thing is, in the body's space: its origin and its turn. */
export interface HeldPlace {
    at: THREE.Vector3;
    turn: THREE.Quaternion;
}
export interface HeldPose {
    /** The instrument, by its own frame (`HeldDecl`). */
    instrument: HeldPlace;
    /** Its bow, by its own frame (origin at the frog, +y to the tip, hair on its -z), or null for none. */
    bow: HeldPlace | null;
    left: HandPlace;
    right: HandPlace;
    /** How full its chest is, 0 to 1: a wind's breath before a phrase. */
    breath: number;
    /** Where it looks: yaw (+ to its left) and pitch (+ up), in degrees. */
    gaze: {
        yaw: number;
        pitch: number;
    };
    /** What it is doing: playing a note, between notes with its instrument up, or resting it. */
    doing: "playing" | "up" | "resting";
    /** The string a bowed note is on (0 the lowest), and its note, while playing; else null. */
    string: number | null;
    key: number | null;
    /** How much of its bow its arm reaches, 0 to 1 (1 for a wind's). */
    bowReach: number;
    /** Where its bow's hair crosses the string, in the body's space; null where it has no bow, or rests it. */
    contact: THREE.Vector3 | null;
}
/** A rest this long, or longer, and the instrument comes down to the knee (seconds). */
export declare const HELD_REST = 3;
/** A breath before a phrase: this long before its first note (seconds). */
export declare const HELD_BREATH = 0.6;
/** A gap this long between notes begins a new phrase (seconds). */
export declare const HELD_PHRASE_GAP = 0.25;
/**
 * Where each is held, against its player's joints: a chin instrument's end this share of the way from the neck to the
 * left shoulder and this far ahead, its length along `along` and its top toward `top`; a floor instrument's spike this
 * far ahead of the knees, its top this far over the left shoulder; the bow this share of a string's body past its
 * bridge. Fitted to the kit's Docent's reach (its arms half a metre, shoulder to palm): a bow drawn where its arm
 * can't reach was left still.
 */
export declare const HELD_SHAPE: {
    chin: {
        toShoulder: number;
        ahead: number;
        along: [number, number, number];
        top: [number, number, number];
    };
    floor: {
        ahead: number;
        aheadBig: number;
        left: number;
        leftBig: number;
        over: number;
        overBig: number;
        topAhead: number;
        topAheadBig: number;
        bowPast: number;
        bowPastBig: number;
        side: number;
        sideBig: number;
    };
    bowPast: number;
    /** How far past its reach (shoulder to wrist) its palm is, metres. */
    palm: number;
    /** How far up the neck its left hand goes, as a share of its reach: higher, and it stops lower on the neck. */
    leftReach: number;
    /** Less of its bow than this in reach, and its hand draws a stroke this long (metres) this share of its reach out. */
    strokeLeast: number;
    stroke: number;
    strokeAt: number;
};
/**
 * Its bow as its hand holds it: from its palm (`frog`, where the hand really is: a short arm may not get to where it
 * was sent) through where its hair crosses the string, its hair down onto it. Null where the string is further than
 * the bow is long.
 */
export declare function bowThrough(frog: THREE.Vector3, contact: THREE.Vector3, top: THREE.Vector3, length: number, unit: number): HeldPlace | null;
/** The string a bowed note is stopped on (the highest open string at or below it), and how many semitones up it. */
export declare function stringFor(h: HeldDecl, key: number): {
    string: number;
    up: number;
};
/** Where along a bowed string (from its origin, metres) a note `up` semitones over its open string is stopped. */
export declare function stopAlong(h: HeldDecl, up: number): number;
/** What a part is doing on its notes at `t`: the note sounding (its highest), its place in the part, and the gaps. */
export declare function heldMoment(f: Performer, t: number): {
    note: Note | null;
    index: number;
    since: number;
    next: number;
    phraseIn: number;
    phraseFor: number;
};
/**
 * Where an instrument held in its player's hands is, its bow, and its hands, at `t` in its part (`f`), or resting
 * (`t` null: waiting, before or between works).
 */
export declare function heldPose(h: HeldDecl, body: HeldBody, f: Performer | null, t: number | null): HeldPose;
