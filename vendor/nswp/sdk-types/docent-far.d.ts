/**
 * A Docent drawn in one call at each level of detail (the far one, level 2, first; the near two since 2026-12-11): its body, eye and chest, three skinned meshes on one
 * skeleton, put into one mesh whose one material paints each part as its own material does. The body in its paint
 * (the shell, trim and glow its picture's quarters say, its finish's metalness and roughness, its clearcoat and sheen);
 * the eye and the chest as their LED panels, reading the same uniforms as theirs, so a new face or chest picture shows
 * here too. A part is told by a number on each of its points (`part`: 0 body, 1 eye, 2 chest). The orchestrator,
 * 2026-12-10, from Worlds' count of the Cathedral: a Docent was three draws at every distance.
 */
import * as THREE from "three";
/**
 * The far Docent's one material: `body` (its painted body, `paintedBody`) as it is, with the eye's and the chest's LED
 * panels (`ledPanel`'s, from their materials' `userData.led`) for the points told so. Null where a part is missing.
 */
export declare function farDocentMaterial(body: THREE.MeshPhysicalMaterial, eye: THREE.MeshStandardMaterial, screen: THREE.MeshStandardMaterial): THREE.MeshPhysicalMaterial | null;
/**
 * A level's body, eye and chest (skinned meshes on one skeleton, in `level`) put into one skinned mesh in `material`,
 * each point told its part: the body's points first, so the eye and the chest, which lie on it, are drawn after it (as
 * one mesh fades, its triangles draw in their own order). The three are taken out; the new one is bound as the first
 * was. Returns the new mesh, or null where the level isn't three such meshes (it is then left as it was). Every level
 * of detail is joined so, the far one first (its name).
 */
export declare function oneFarMesh(level: THREE.Object3D, material: THREE.Material): THREE.SkinnedMesh | null;
/**
 * The look's accessory (its halo, hat, crest, fins or antenna: `accessory-<name>` under `headTop`, painted from the
 * body) drawn in its body's one draw at each level, not as a draw of its own: Worlds' count of the Cathedral in a
 * headset, 2026-12-14, where every Docent within 12 m was two draws for each eye. Its points go after the body's in
 * the level's one shape, held by the head's bone as they were held by `headTop`, so they move as they did; the same
 * triangles, painted as the body is. Each Docent draws its own copy of the shape (its buffers shared), so that whether
 * its accessory shows is how far that copy is drawn. Returns that showing, and the accessory's node to show or hide
 * (an accessory that is one mesh is put under a bare node of its name and place, so that showing the node doesn't draw
 * the mesh); or null where the accessory or a level can't be put together this way (it is then drawn on its own).
 */
export declare function accessoryInOneDraw(levels: readonly THREE.SkinnedMesh[], accessory: THREE.Object3D): {
    node: THREE.Object3D;
    show: (shown: boolean) => void;
} | null;
