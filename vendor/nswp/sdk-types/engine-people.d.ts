/**
 * Other people, for a world drawn by an engine that isn't JavaScript's (spec §9.4; docs/other-engines.md).
 *
 * Everything about a room that isn't drawing is the very code a Three.js world runs (presence.ts, room-controls.ts):
 * joining and leaving, who is here, where each of them is, their voices from where they stand, chat, the list of
 * people and a card for each, muting and blocking. Their figures, names, pictures and words are made here too, so
 * people look the same in every world, whatever it is made with.
 *
 * What is left for the engine is to draw what it is handed:
 *
 * - **a figure** for each person: three shapes (head, body, a hand), as corners with colours, in the kit's metal;
 * - **boards:** flat pictures that always face the viewer (a name, a picture, a few written words, a light);
 * - and to say where its own visitor's view is, each frame, as it already does.
 *
 *   NSWP.people('{}');                                        // once, after NSWP.menu
 *   const now = JSON.parse(NSWP.frame(JSON.stringify(view)));  // every frame: now.people
 *   NSWP.figure(person.figure);  NSWP.board(board.key);      // once each: what to draw them with
 *
 * **The Docent** (docs/plans/godot-docent.md): an add-on that draws it says so (`people('{"docent":true}')`), takes
 * its file once (`docent()`), and is handed each Docent's place, bones, paint and screens every frame. The kit poses
 * it, as in every Three.js world; the engine only draws it. An add-on that doesn't ask keeps the simple figure.
 */
import * as THREE from "three";
import { type Travelling } from "./room-controls.js";
/**
 * How many floats a Docent's pose starts with (docs/plans/godot-docent.md): each of its 57 bones' turn (x, y, z, w),
 * in the order `docent()` gives, then where its hips are (x, y, z), and one spare. Each bone a size moves comes after
 * these, where it is (x, y, z), in the order `docent()` gives as `fitted`.
 */
export declare const DOCENT_POSE_FLOATS = 232;
/** A Docent's pose (`DOCENT_POSE_FLOATS`, then the fitted bones' places), as little-endian 32-bit floats in base64. */
export declare function docentPose(skin: THREE.SkinnedMesh, fitted: readonly string[]): string;
/**
 * Begin. Call once, after `menu`. `options` is JSON: `sharedMusic` false for a place that wants none of its
 * visitors' music shared. The room's part of the menu is added: Join, the
 * microphone, chat, who is here. Nobody is joined to anything until they ask, having been told what it shows
 * of them, as in every world. Returns `{ ok }`.
 */
export declare function people(options?: string): string;
/** How the visitor is leaving, for the link that takes them on: joined, their microphone, whom they blocked here. */
export declare function travellingNow(): Partial<Travelling>;
/**
 * What to draw a figure with, as JSON, by the name a person in a frame gave (`figure`): `head`, `body` and `hand`
 * (the one shape for both), each a list of triangles' corners, and what the kit's metal needs to draw them:
 * `accent`, the colour of its lights, `gloss` and `sheen`. "" for a name no longer in use.
 *
 * A head faces -Z with its origin between the eyes. Each frame says where the head, the body and each hand are.
 */
export declare function figure(name: unknown): string;
/**
 * The Docent, for an add-on that draws it, as JSON, once (docs/plans/godot-docent.md). From the world's own site, as a
 * Three.js world takes it: `file`, the GLB's bytes in base64; `faces`, its faces' atlas (`png` in base64, and its
 * `json`); `bones`, the order a person's `pose` gives its bones in; `fitted`, the bones a size moves, in the order
 * their places follow; `screens`, each panel's dots and how much of it is the picture; `seat`, the radius of the seat
 * a seated Docent sits on. `{ ok: false, waiting: true }` while it is fetched (ask again next frame), and
 * `{ ok: false, why }` where it can't be had: then people stay stand-ins.
 */
export declare function docent(): string;
/** A board's picture, as a PNG in base64, by the key a frame gave. "" for a key no longer in use. */
export declare function board(key: unknown): string;
/** What this visitor sees of each person, as JSON: for tests. */
export declare function peopleInfo(): string;
