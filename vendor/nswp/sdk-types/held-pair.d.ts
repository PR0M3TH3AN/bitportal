/**
 * The two held controllers drawn together (held-hands.ts). Each side's controller is one mesh and one set of edge
 * lines (`mergedController`): two draws a side for each eye, four for the pair. Here, while both are shown in a scene,
 * one mesh and one set of lines draw both, two draws for each eye, and each side's own is left out of that drawing
 * only (put back as it ends). Each side's parts keep moving as before: the pair is given every part's place just
 * before it is drawn, and the graphics card puts each point there, as each side's own does.
 *
 * A side is listed with its scene the first time it draws itself. While either side is hidden (held undrawn until its
 * programs are made, holding something, not tracked, or put away), or the pair's own program is being made, each side
 * draws itself, as before.
 */
import * as THREE from "three";
/** A side's controller as `mergedController` made it, and how to make the look it is drawn with. */
export interface HeldSideDrawn {
    side: "left" | "right";
    /** Its one mesh, with its edge lines as its child. */
    one: THREE.Mesh;
    lines: THREE.LineSegments;
    /** The file's part meshes (hidden), whose places the points follow, in the order of `heldPart`. */
    parts: THREE.Mesh[];
    /** Its shell's and edges' look, made again (moved by `at`) for the pair. */
    look: (at: THREE.Matrix4[]) => {
        shell: THREE.Material;
        edges: THREE.Material;
    };
}
/** A side that drew itself in `scene`: listed there (the newest of its side), and the scene's frames watched. */
export declare function heldSideDrawn(scene: THREE.Scene | null | undefined, side: HeldSideDrawn): void;
/** For tests and trials: the pair's mesh drawing in `scene`, if any. */
export declare function heldPairOf(scene: THREE.Scene): THREE.Mesh | null;
