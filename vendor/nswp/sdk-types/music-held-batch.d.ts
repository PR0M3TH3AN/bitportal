/**
 * A choir's held instruments and bows drawn in ONE CALL (docs/backlog/cathedral-over-budget-near-the-stage.md, item 2):
 * each is already one mesh in the stand-ins' one material (`music-instruments.ts`), and here every one of them, in
 * every player's hands, is drawn together, so a band of seven costs one call where it cost twelve.
 *
 * Each model keeps its place in its player's hands, by its own name (`held-<id>`, `bow-<id>`): its mesh is taken out
 * and a bare object of the same name and place put where it was, so everything that places it, moves it, hides it or
 * finds it by name does as it did. Its shape goes into one `THREE.BatchedMesh` under the choir's group, and just
 * before that is drawn, each copy is put where its object is in the world and shown only while its object and all it
 * is held in are (a bow lifted away, a figure not yet there). Nothing looks different: the same shapes, in the same
 * material, where they were.
 */
import * as THREE from "three";
/**
 * Every stand-in mesh under `models` drawn as one `THREE.BatchedMesh`, to be added under `under` (whose world place
 * it is drawn in), or null where there is none to draw. A mesh in any other material, or of another shape of data
 * than the first, is left as it is, drawn on its own.
 */
export declare function heldInOneDraw(models: readonly THREE.Object3D[], under: THREE.Object3D): THREE.BatchedMesh | null;
