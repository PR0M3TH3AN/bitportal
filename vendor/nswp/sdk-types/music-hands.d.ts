/**
 * WHERE A PERFORMER'S HANDS GO, waiting or singing, placed from its own body's shape so they are never inside
 * it (the owner: "There should be spaces where the arms can not go. like through the agents hips"), and not all the
 * same (the owner: "while they are singing they still all have the same hands in front pose").
 *
 * Each way is a place for each hand, with which way its fingers point and its palm faces, in the body's own space
 * (+x its left, +y up, +z its front; the right hand on -x). Heights go by its eyes; how far out goes by its torso
 * (a Docent's measured `torso`), so a hand clasped before it is just before its belly, one at its side is just clear of its hip,
 * and one behind it is just behind its back, whatever its shape.
 *
 * A singer's way changes at the end of a phrase, its favourite most often (`singHandsAt`), and the music then raises
 * and opens it (`raise`, `open`, 0 to 1, from `gesture`).
 */
import * as THREE from "three";
import { type Torso } from "./docent-walk.js";
import type { Performer } from "./music-performance.js";
export type HandsWay = "front" | "low" | "behind" | "sides" | "chest" | "open";
export interface HandPlace {
    at: THREE.Vector3;
    fingers: THREE.Vector3;
    palm: THREE.Vector3;
}
/** How far a hand's middle keeps from the skin (a hand is about this thick, and the knuckles stand off it). */
export declare const CLEAR = 0.06;
/** The widest the body is between two heights: an arm hanging from its shoulder passes all of it on the way down. */
export declare function widestBetween(torso: Torso, y0: number, y1: number): number;
/** The body's half-width, and how far it stands out in front and behind, at height `y` (its nearest where it has none). */
export declare function bodyAt(torso: Torso, y: number): {
    halfX: number;
    front: number;
    back: number;
};
/**
 * Both hands' places for a way of holding them. `raise` and `open` (0 to 1) are what the music asks: hands rise toward
 * the chest and part. `breath` (0 to 1) lifts them a little.
 */
export declare function handsFor(way: HandsWay, eyes: number, torso: Torso, raise?: number, open?: number, breath?: number): {
    right: HandPlace;
    left: HandPlace;
};
/** The ways a singer holds its hands while singing, its favourite first in its own list. */
export declare const SINGING_WAYS: readonly HandsWay[];
/** Which phrase of its line a performer is in at `t` (0 the first), by the syllables that end a phrase. */
export declare function phraseAt(f: Performer, t: number): number;
/** A singer's favourite way of holding its hands as it sings, from its seed. */
export declare function favouriteSinging(seed: number): HandsWay;
/**
 * How a singer holds its hands in this phrase: its favourite more often than not, now and then another, chosen again
 * at each phrase's end (in the breath between phrases, as a singer shifts), so the twelve are never all alike.
 */
export declare function singHandsAt(seed: number, f: Performer, t: number): HandsWay;
/**
 * A hand moved toward its place this frame (`k` of the way), kept out of the body as it goes: a hand going from before
 * it to behind it goes round its side, not through its hips.
 */
export declare function moveHand(hand: HandPlace, to: HandPlace, k: number, torso: Torso, side: 1 | -1): void;
/** A point inside the body (with a hand's clearance) pushed straight out to just clear of it, on `side` if at its middle. */
export declare function keepOut(p: THREE.Vector3, torso: Torso, side: 1 | -1, clear?: number): boolean;
