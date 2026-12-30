/**
 * The names of far doors, large enough to read (docs/controls-kit.md, "Names on far doors").
 *
 * A door's sign is 2.2 m wide with letters 12 cm tall: right from a few steps off, a few pixels from across a hall. So
 * from `FAR_NAMES.from` metres on, the nearest doors in each direction show their name alone in the sign's place, at one
 * size in the visitor's view however far off they are. Walking up, it shrinks to the sign's own letters, and the sign
 * with its address is back before the door can be gone through by a press (`DOOR_REACH` is half as far).
 *
 * The rule is in angles, so it is one for a phone, a desk and a headset, and it goes by where the visitor stands, never
 * by where they look: turning the head changes nothing. A name gets the room to its neighbours: two lines at most, then
 * a little smaller, then cut with "…". Where there isn't room for a few letters, the door keeps its sign. Two names never
 * meet, a far sign that a name would run into is left out meanwhile, and a name hangs where the sign does, over every
 * doorway.
 *
 * Every hall in a scene shares one reckoning, so names of two halls don't run into each other either. Each name is a
 * label in the shared atlas: no draw of its own.
 */
import * as THREE from "three";
import type { PortalGate } from "./home.js";
export declare const FAR_NAMES: {
    /** Metres from the eyes to a sign from which its door shows its name alone. Nearer, the sign as ever. */
    readonly from: 6;
    /** And back to the sign only this much nearer: a step to and fro changes nothing. */
    readonly hold: 0.4;
    /** Metres at which the name has grown from the sign's own letters to `letter`. */
    readonly grown: 8.5;
    /** The letters' size in the view, in degrees (their font size: a capital is about 0.7 of it). */
    readonly letter: 1.55;
    /** How much smaller they may be before a name is cut. */
    readonly smaller: 0.8;
    readonly lines: 2;
    /** The least and the most room a line has, in letters' sizes. With less than the least, the door keeps its sign. */
    readonly roomLeast: 4;
    readonly roomMost: 11;
    /** Kept free between two names, in degrees: more than a walk brings them together between two reckonings. */
    readonly gap: 0.8;
    /** A far sign goes when a name comes this near to it, in degrees, and is back once the name is twice as far off. */
    readonly clear: 1.5;
    /** A cut name says at least this many letters, or its door keeps its sign. A third name is shown whole or not at all. */
    readonly cutLeast: 6;
    /** The most names within `around` degrees to either side of each other. */
    readonly most: 3;
    readonly around: 45;
    /** How often it is reckoned, and how long a name takes to come, and to go: it is gone before a neighbour takes its room. */
    readonly lookS: 0.1;
    readonly fadeS: 0.2;
    readonly goneS: 0.1;
    /** How long its letters take to grow or shrink where its room changed, in seconds. */
    readonly sizeS: 0.5;
};
/** Space beside and between a name's lines, in letters' sizes. */
export declare const FAR_NAME_PAD = 0.3;
/** How large a name's letters are in the view at a distance, in degrees: the sign's own at `from`, `letter` from `grown` on. */
export declare function farLetter(metres: number): number;
/** A name laid out: its lines, the widest of them with its padding (in letters' sizes), its letters' share of full size. */
export interface FarWords {
    lines: string[];
    wide: number;
    share: number;
    cut: boolean;
}
/** A name in the room it has. `measure` gives a text's width in letters' sizes. */
export declare function farWords(name: string, room: number, measure: (text: string) => number): FarWords;
/** A door as the reckoning sees it: its sign's middle from the eyes, in metres. */
export interface FarDoor {
    x: number;
    y: number;
    z: number;
    name: string;
    /** What it shows now, so that a step to and fro changes nothing. */
    now?: {
        words: FarWords;
        room: number;
    } | null;
    /** Its sign is left out now, for a name that would run into it. */
    out?: boolean;
    /** It keeps its sign whatever happens (the door to the main place). */
    keeps?: boolean;
}
/** What each door shows: its sign, nothing (a name runs across where its sign would be), or its name. */
export type FarShows = {
    is: "sign";
} | {
    is: "none";
} | {
    is: "name";
    words: FarWords;
    room: number;
};
export declare function farNames(doors: readonly FarDoor[], measure: (text: string) => number): FarShows[];
export interface FarNames {
    /** A frame's step: the doors standing, and where the visitor's eyes are in the world. */
    update(dt: number, gates: Iterable<PortalGate>, eyes: THREE.Vector3): void;
    /** For trials: each door that shows its name alone, or nothing. */
    info(): {
        name: string;
        shows: "name" | "none";
        lines: string[];
        letter: number;
    }[];
    dispose(): void;
}
/** The names of one owner's doors: a hall's, or a world's own. */
export declare function createFarNames(): FarNames;
