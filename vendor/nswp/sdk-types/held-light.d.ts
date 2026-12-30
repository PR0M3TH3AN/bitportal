/**
 * The light of the lamps on held things (held-lamp.ts says which there are, and where): a cone of 45 degrees and 20
 * metres, a bright middle, a faint ring and a soft edge, a cool white that is a little warm at its edge.
 *
 *   createHeldLight({ scene, lamps: kit.lamps });   // once: it follows the scene's drawing by itself
 *
 * - **This visitor's own** throws shadows of everything in the cone, the other visitors and the items as well, though
 *   those throw none in the world's own light. Not of the thing it is on, nor of this visitor's own hands: they are right
 *   at the lens, and would darken half the room.
 * - **Other people's**: the nearest two light, without shadows. The rest show their lens only, which is held-lamp.ts's.
 * - **Off it isn't there**: no light in the scene, no picture of depths, the programs the world had before.
 * - **It is made ready when somebody takes a thing with a lamp**, a program in each picture (lit-ready.ts). Turned on
 *   before that is done, it shines as soon as it is.
 *
 * A world's materials need nothing for it. A world that makes this light in a way of its own (the Forge does) leaves
 * this out.
 */
import * as THREE from "three";
import type { HeldLamp, HeldLamps } from "./held-lamp.js";
/** Metres and radians. */
export declare const HELD_LIGHT: {
    readonly half: number;
    readonly far: 20;
    /** Nothing nearer to the lens than this throws a shadow. */
    readonly near: 0.1;
    /** How many of other people's light. */
    readonly others: 2;
    /** Points across the picture of depths: on a computer, and on anything else. */
    readonly depth: {
        readonly fine: 1024;
        readonly light: 512;
    };
};
/** How bright the light is, and its color, `r` of the way from the middle of the cone to its edge. */
export declare function lampProfile(r: number): [number, number, number];
export interface CastingBodies {
    /** Lets what throws no shadow throw one, and what a lamp is on throw none, until `back`. */
    lend(lamps: readonly HeldLamp[]): void;
    back(): void;
}
/** What a world knows better than its meshes show. */
export interface CastingRules {
    /** Solid and lit, and still not to be lent a shadow. What throws one in the sun keeps it. */
    leave?(mesh: THREE.Mesh): boolean;
    /** Unlit, and still a solid thing that throws one: a sign's face, a button. */
    also?(mesh: THREE.Mesh): boolean;
    /** What draws its depths, for a shape that is made or cut in its own program. */
    depth?(mesh: THREE.Mesh): THREE.Material | null | undefined;
    /** The lamp's own shadow. Every other light's in the scene is drawn without what is lent. */
    shadow?: object;
}
/** Whether a lamp's light falls on all of it and none goes through. */
export declare function isSolid(mesh: THREE.Mesh, unlit?: boolean): boolean;
/**
 * Everything solid a lamp lights throws a shadow in it, however the sun's or a room's own light treats it: a world leaves much out of those
 * for what it costs there. `castShadow` of what throws none is turned on for the lamp's own depths and back again. What says `nswpNoLampShadow` in
 * its `userData`, and all that hangs on it, throws none in a lamp's light, whatever it does in the sun's: this visitor's own hands do.
 */
export declare function castingBodies(scene: THREE.Scene, rules?: CastingRules): CastingBodies;
export interface HeldLight {
    /** three's candela, at the middle of the cone. */
    power: number;
    /** Whether this visitor's own would shine at once. */
    readonly ready: boolean;
    dispose(): void;
}
export interface HeldLightOptions {
    scene: THREE.Scene;
    lamps: HeldLamps;
    /** A computer: a finer picture of depths. */
    fine?: boolean;
}
export declare function createHeldLight({ scene, lamps, fine }: HeldLightOptions): HeldLight;
