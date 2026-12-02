/**
 * Items in play, handed to a world's own code (`kit.play`, `ctx.play`; docs/backlog/play-from-a-worlds-code.md):
 * where a thing sent came to rest and what it reached, a world's say over how many of a thing are carried, and a
 * world's own bodies holding and firing an item. Made from the kit's own `Play` (play.ts), which runs all of it; this
 * hands over a part of it, and keeps the rest out.
 *
 * What stays out: nothing new is said to the room (landings, bodies and supply are each page's own, as in `Play`);
 * nothing of an item's script; and nothing that fires, reloads, gives or takes what a visitor holds (`use`, `second`,
 * `held` are not here).
 *
 * And nothing more of anyone than the room already says. A landing on a person reaches a world only as `said`: that
 * person's own say that it reached them, which the room carries (`hit:`). This page's own guess that a flight reached
 * someone else is never handed. `object` is the world's own shape or body, never a person's figure.
 *
 *   kit.play?.onLanded((l) => { if (l.on === "body" && l.who === "target-1") score++; });
 *   await kit.play?.bodyHolds({ id: "guard", head, hand }, coordinate);   // a world's own body takes an item
 *   kit.play?.sendFor("guard", { at: visitorHead });                       // and fires it, by the item's own words
 */
import * as THREE from "three";
import type { Items } from "./items.js";
import type { Landed, Play } from "./play.js";
/** A thing sent come to rest, as a world's own code is told of it. */
export interface WorldLanded {
    /**
     * Who sent it: a person's key (the room says it with each `shot:`), or a world's body's id. This visitor's own
     * shots carry their key while they are in a room, and "" while they aren't: there is no key of theirs here then.
     */
    by: string;
    /** Whether this visitor sent it: their own shot. Nothing of anyone else is in it: it is only `by` against their key. */
    mine: boolean;
    /** The item's coordinate, the thing's name, and its number. */
    item: string;
    name: string;
    id: number;
    /** Where it came to rest. */
    at: [number, number, number];
    /** What it came to rest on: a shape of the world, a person, or one of the world's own bodies. */
    on: "world" | "person" | "body";
    /** The person's key or the body's id; null on the world. */
    who: string | null;
    /** The world's own shape or body it met; null on a person, and where none was met. */
    object: THREE.Object3D | null;
    /** On a person or a body: where it met them. Null on the world. */
    part: "head" | "body" | null;
    /** `flown`: worked out by this page from its flight (the world and its bodies). `said`: a person's own say. */
    how: "flown" | "said";
}
/** A world's own body: its id (never a person's key), its head (where its eyes are), and the hand it holds things in. */
export interface WorldBody {
    id: string;
    head: THREE.Object3D;
    hand: THREE.Object3D;
    /** How high its eyes stand above its feet, in metres (1.5 left out). */
    eye?: number;
}
/** Items in play, as a world's own code has them. */
export interface WorldPlay {
    /** Be told of every thing sent that comes to rest here. Returns how to stop. */
    onLanded(fn: (landed: WorldLanded) => void): () => void;
    /**
     * How many of a thing the visitor (or a world's body, by its id) carries beyond what is loaded, and the most;
     * null for no end of them. Kept in this page only.
     */
    supply(name: string, o: {
        carried: number;
        most: number;
    } | null, body?: string): void;
    /** So many more carried (a pack picked up), up to the most. */
    refill(name: string, n: number, body?: string): void;
    /** How many things a member of the room (by key) or a world's body (by id) has sent since this page began. */
    sentBy(key: string): number;
    /**
     * A world's own body takes an item in hand by its coordinate, fetched and checked as anyone's held item is (its
     * description, its files' hashes, the model budget); no script is ever run for it. Resolves to what is drawn in
     * `hand`, or null: put away (`item` null), refused, or past `WORLD_BODIES_MOST` holding at once.
     */
    bodyHolds(body: WorldBody, item: string | null): Promise<THREE.Object3D | null>;
    /** A body sends one of what its item sends (the first, or `name`) toward `at`, by the item's own words. */
    sendFor(id: string, o: {
        at: THREE.Vector3;
        name?: string;
    }): boolean;
}
/** How many of a world's bodies may hold an item at once: past it, `bodyHolds` gives null. Big worlds are many bodies. */
export declare const WORLD_BODIES_MOST = 32;
/**
 * Items in play for a world's own code, from the kit's `Play`: given as it is, or as a way to ask for it where it is
 * made after the world's code first runs. `items` fetches and checks a body's item. Where the play is asked for
 * later, `landed` is how its host hears what comes to rest (the presence's `onLanded`): it hands each one on.
 */
export declare function worldPlay(play: Play | (() => Play | null), o: {
    items: Items;
    listen?: (fn: (l: Landed) => void) => void; /** This visitor's key in the room, or null out of one. */
    me?: () => string | null;
}): WorldPlay;
