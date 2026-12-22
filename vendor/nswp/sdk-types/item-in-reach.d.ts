/**
 * One item a visitor followed a link to see, stood near where they arrive (protocol/02-doors.md, "A door to one thing";
 * `Arrival.item`): on a plinth of the kit's, a step ahead and to one side, with a card that says what its own signed note
 * says. It is drawn for this visitor alone, and for this arrival. Anyone can write such a link, so standing it does
 * nothing else: nothing is bought, signed, equipped, held or bagged, and no script of the item's runs. What happens on a
 * press is the page's to say, and is the visitor's own doing.
 *
 *   const shown = await itemInReach({ item: arrival.item, items, takes, blocked, at, yaw, canStand, canSee, accent, … });
 *   if (shown.ok) scene.add(shown.group); else controls.say(shown.said);
 *
 * Where the place doesn't take it, the visitor has items off, they blocked its maker, no note of it is found, its model
 * can't be drawn or there is no clear floor for it, there is one quiet line and the visit is as any other.
 */
import { type Item } from "@nswp/core";
import * as THREE from "three";
import type { Items } from "./items.js";
import type { Footprint } from "./solids.js";
/** The one line for an item that isn't shown, whatever the reason: it says nothing of whose choice that was. */
export declare const NOT_SHOWN = "The item you came to see isn't shown here.";
/**
 * Where it may stand: degrees to the left of the way they face as they arrive, and metres ahead. A step or two away and
 * to a side, the right first (a welcome hangs ahead and a little to the left), never across the way straight ahead.
 */
export declare const REACH_SPOTS: readonly (readonly [degrees: number, metres: number])[];
/** The floor its plinth needs clear round its middle, and the room it keeps from the doors, in metres. */
export declare const REACH_ROOM: {
    readonly floor: 0.55;
    readonly fromDoors: 1.8;
};
export interface ReachSpotOptions {
    /** Where they arrive, on the floor (x, z), and the way they face, in degrees (an entry point's `yaw`). */
    at: readonly [number, number];
    yaw: number;
    canStand(x: number, z: number): boolean;
    /** Whether the view across (x, z) is open (the main door's `canSee`). Left out, `canStand`. */
    canSee?(x: number, z: number): boolean;
    /** Where the doors stand (x, z). */
    doors?: readonly (readonly [number, number])[];
    /** How far to a side their view reaches as they arrive, in degrees (`halfViewOf`). Spots in it are tried before any that isn't. */
    halfView?: number;
}
/** How far to a side a camera sees, in degrees: from its up-and-down field and the shape of the screen. */
export declare const halfViewOf: (camera: {
    fov: number;
    aspect: number;
}) => number;
/**
 * How far towards the middle of the view a card `wide` metres across is moved to be all in view as they arrive, in
 * metres; 0 where it is already. It hangs over a thing `far` metres off and `deg` degrees to a side, and stays over it:
 * in a view too narrow for both, its outer edge stops just past the thing.
 */
export declare function cardInward(deg: number, far: number, wide: number, halfView: number): number;
/** The first spot clear all round and on the way to it, of those in view as they arrive before the rest, or null. */
export declare function reachSpot(o: ReachSpotOptions): {
    x: number;
    z: number;
} | null;
export interface ItemInReachOptions extends ReachSpotOptions {
    /** The item's coordinate, as the arrival says it. */
    item: string;
    items: Pick<Items, "describe" | "model">;
    /** Whether this place takes it, now: its rule and its lists (`itemAllowed`). */
    takes(item: string): boolean;
    /** The keys of people this visitor has blocked. */
    blocked?: readonly string[];
    /** The floor's height where they arrive. */
    floor?: number;
    /** What its plinth is made of: the place's own metal. */
    material: THREE.Material;
    /** Its card: a sprite with these words, made as the place makes its signs (its `scale.x` is its width). Left out, no card. */
    card?(heading: string, words: string): THREE.Object3D;
}
export type ItemInReach = {
    ok: true;
    item: Item;
    /** Its plinth, the item and its card, placed: add it to the scene. */
    group: THREE.Group;
    /** What a press on it lands on: the item and its plinth. */
    thing: THREE.Object3D;
    /** What nobody walks through. */
    footprint: Footprint;
} | {
    ok: false;
    said: string;
    why: "no item" | "items off" | "not taken here" | "blocked" | "no note" | "no model" | "no floor";
};
/** Look the item up, check it, and make what stands. Rejects never: whatever fails is a line to say. */
export declare function itemInReach(o: ItemInReachOptions): Promise<ItemInReach>;
