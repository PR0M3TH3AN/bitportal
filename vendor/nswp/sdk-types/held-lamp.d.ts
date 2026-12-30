/**
 * The lamp and the laser on a thing in someone's hand: which held things have one, whether it is on, and where it is and
 * which way it points in each picture. Nothing here lights or draws anything: whoever makes the light (a world, the
 * Forge) reads it from here, and the laser's dot and beam are the kit's own.
 *
 *   for (const lamp of lamps.lamps) if (lamp.on) shine(lamp.at, lamp.way);   // each picture, after the kit's update
 *
 * **What makes a lamp a lamp** is the name of a part of the item's own model, so nothing has to be said beside it: a
 * node named `flashlight` or `laser`, its origin in the middle of its lens and its front (−z, as a model's is) the way
 * it shines. A node beside it named `flashlight-lit` or `laser-lit` is the lens as it glows: its maker makes it no size
 * at all, so that a kit that knows nothing of this shows the lens dark, and it is shown while the thing is on.
 *
 * **A lamp counts only where something makes its light.** A list made without `lights` has no lamps in it, so nobody is
 * offered a flashlight that lights nothing: its key, its row and its buttons are as with a thing that has none. The
 * laser is always there.
 *
 * **What somebody else holds can't be a nuisance.** Their light, their laser and the glow of both lenses change together at
 * most twice in any second, and the last thing said wins (`heard`): a light that flashes fast can harm. A lens has to
 * lie on its thing, and what glows may be no larger than it (`LENS_ROOM`): otherwise that lamp isn't there.
 *
 * The list is the same one all the time, and so are the things in it: nothing is made for a picture. `at` and `way` are
 * written over each time; keep a copy if you keep them.
 */
import type { Lit } from "@nswp/core";
import * as THREE from "three";
export type { Lit };
/** The parts of a model this looks for, by name. */
export declare const LAMP_PARTS: {
    readonly lamp: "flashlight";
    readonly laser: "laser";
    readonly lit: "-lit";
};
/** The keys of the two at a desk, while the thing in hand has one; F goes on using things with anything else in hand, and E does with a lamp. */
export declare const LAMP_KEYS: {
    readonly lamp: "KeyF";
    readonly laser: "KeyT";
};
/** What the one button for them says: "Light: on", "Laser: on", "Both: on", and with nothing on the first it would turn on, "Light: off". */
export declare const litWords: (lit: Lit, has: Lit) => string;
/** One lamp, or one laser, on something held. */
export interface HeldLamp {
    /** Who holds it: "" for this visitor, someone's key, or the id of a world's own body. */
    readonly who: string;
    /** This visitor's own. */
    readonly own: boolean;
    readonly on: boolean;
    /** The middle of its lens, in the world, in metres. */
    readonly at: THREE.Vector3;
    /** The way it shines, in the world: one metre long. */
    readonly way: THREE.Vector3;
    /**
     * How far a moment of the model's own (a reload) has turned its lens inside the model, from where it is at rest, in the
     * model's own space: no turn at all while nothing plays.
     */
    readonly turned: THREE.Quaternion;
    /** What is drawn of the thing it is on: not for its own light to fall on, nor to throw a shadow in it. */
    readonly model: THREE.Object3D;
}
/** What the front hand's trigger and a phone's one button go round: the lamp, the laser, both, off. */
export declare function nextLit(now: Lit, has: Lit): Lit;
export interface HeldLamps {
    /** Every lamp in a hand here, on or off; this visitor's own first. The same list each time. */
    readonly lamps: readonly HeldLamp[];
    /** Every laser, as the lamps. */
    readonly lasers: readonly HeldLamp[];
    /** What a person's thing has: what a button may offer them. */
    has(who: string): Lit;
    /** What of it is on. */
    lit(who: string): Lit;
    /** Someone has this in hand now, by what is drawn of it; null, nothing. What was on for them is forgotten with it. */
    hold(who: string, model: THREE.Object3D | null): void;
    /** Turn them on or off, at once: this visitor's own press, or a world for a body of its own. What the thing hasn't got stays off. */
    set(who: string, lit: Partial<Lit>): void;
    /** Somebody else said what is on of theirs. It shows at once, or as soon as `FLASH_MS` lets it (`update`), and then as they said it last. */
    heard(who: string, lit: Lit): void;
    /** Nothing of theirs shines or glows for this visitor, until it is taken back: then it is as they have it by now. */
    quiet(who: string, on: boolean): void;
    /** Where each is now: once a picture, when everything held has its place. */
    update(): void;
    /**
     * Whether this visitor's lamp shows its light the moment it is turned on. Making a light ready takes a moment (lit-ready.ts), and whoever
     * makes it says here how far that is; until then a press leaves the lamp on, and its light comes by itself.
     */
    ready: boolean;
    /** A thing lies here for the taking, as it is drawn there, or no longer does: where it has a lamp, its light can be made ready beforehand. */
    awaits(model: THREE.Object3D, there: boolean): void;
    /** Whether one of those is a few steps from here. */
    nearby(from: THREE.Vector3): boolean;
    /** Told when one is taken, put away, turned on or turned off: to make a light ready, or to put it away. */
    onChange(fn: () => void): () => void;
}
/**
 * How long after any change of somebody else's lamps something of theirs may shine again, in milliseconds. Going dark is never
 * put off: so a change to something lit has a dark one after it at most, and no second holds more than two.
 */
export declare const FLASH_MS = 1000;
/** How far off its thing a lens, or its glow, may lie, in metres. */
export declare const LENS_ROOM = 0.05;
/** Whether a model has a lamp or a laser of its own. */
export declare function lampsOn(model: THREE.Object3D | null): Lit;
/** `lights`: this world, or something in it, makes the lamps' light. Left out, none of them is offered or turned on. */
export declare function createHeldLamps({ lights }?: {
    lights?: boolean;
}): HeldLamps;
