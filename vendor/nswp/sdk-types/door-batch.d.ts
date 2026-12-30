/**
 * Every doorway's opening (its veil) and every doorway's light (`gateGlow`'s two sheets and its pool), drawn together:
 * one draw for all the veils a scene and one for all the lights, where each doorway was two draws of its own (a draw
 * for each eye in a headset). With three doorways in view that was six draws an eye; it is two. A door hall's row of
 * doorways is still two.
 *
 * - Each doorway keeps its own meshes, where they were, as what a ray meets (`target`, the opening) and as where its
 *   light stands, with a material that draws nothing. Each time a scene is drawn (`onSceneFrame`), after three has
 *   worked out where everything is, every doorway's meshes that three would draw (everything over them visible, up to
 *   that scene) are written into the scene's two instanced meshes: where they stand, their colour and how aimed at they
 *   are. Nothing is made new in a frame.
 * - The shaders are the doorway's own, with its colour and aim read from the instance instead of a uniform; the
 *   clock is every doorway's (they were all handed the same one). The lights add, so their order never mattered;
 *   the veils are solid.
 * - A veil a picture covers is not drawn (`covered`): the window stands 4 mm before it, too little where distance is kept
 *   in 16 bits. It is there again in the first drawing the window isn't in.
 * - Each point is brought before the eye first and projected then: `projectionMatrix * (viewMatrix * …)`. Without the
 *   brackets the card multiplies the matrices first, and 600 m from the world's middle that loses more than those 4 mm:
 *   the veil stood before the picture, a whole door at a time, and changed with every move of the head.
 * - Their frames too: every polished arch (alloy) one draw, every neon one (`frame: "wire"`) another, each in its
 *   doorway's colour and answering its aim, as its own material did.
 * - The main place's door is not here: its frame, hyperspace, light and sign are its own two draws (main-door.ts).
 */
import * as THREE from "three";
/** A doorway drawn here: its opening and light meshes, their colours (read each frame) and how aimed at it is. */
export interface BatchedDoor {
    veil: THREE.Mesh;
    glow: THREE.Mesh;
    /** Its frame, polished (`"alloy"`) or neon (`"wire"`), in `veilColor`, the colour the doorway was made with. */
    frame: THREE.Mesh;
    frameKind: "alloy" | "wire";
    veilColor: THREE.Color;
    glowColor: THREE.Color;
    aim: number;
}
/** The shapes every doorway shares (home.ts): its light's, and its frame's in either look. */
export interface DoorShapes {
    glow: () => THREE.BufferGeometry;
    arch: () => THREE.BufferGeometry;
    wire: () => THREE.BufferGeometry;
}
/** What draws nothing: a doorway's own opening and light, kept for rays and to say where they stand. */
export declare const DRAWS_NOTHING: THREE.MeshBasicMaterial;
/** The veils' material, every scene's (its clock is every doorway's). */
export declare function doorVeilMaterial(): THREE.ShaderMaterial;
/** The lights' material, every scene's: added light, drawn at the owner's strength (`DOOR_GLOW_STRENGTH`). */
export declare function doorGlowMaterial(): THREE.ShaderMaterial;
/**
 * The polished frames' material, every scene's: alloy at a doorway's gloss, its colour (`uAccent`) and aim (`uAim`)
 * read from the instance, on every doorway's clock.
 */
export declare function doorFrameMaterial(): THREE.ShaderMaterial;
/** The neon frames' material, every scene's: each doorway's colour, unlit and untouched by tone mapping. */
export declare function doorWireMaterial(): THREE.ShaderMaterial;
/**
 * A doorway drawn by its scene's shared veil, light and frame from now on. `doorShapes` are the shapes every doorway
 * shares (home.ts `gateGlowGeometry`, `archFrameGeometry`, `wireFrameGeometry`).
 */
export declare function batchDoor(door: BatchedDoor, doorShapes: DoorShapes): void;
/** A doorway given back: drawn no more. */
export declare function unbatchDoor(door: BatchedDoor): void;
/** Each frame, from each doorway's `update`: its scene drawn through the shared meshes, and the doorways' clock. */
export declare function noticeDoor(door: BatchedDoor, t: number): void;
/** This scene's meshes (veils, lights, polished frames, neon frames), for tests and the draw-budget trial. */
export declare function doorBatchesOf(scene: THREE.Scene): THREE.InstancedMesh[];
