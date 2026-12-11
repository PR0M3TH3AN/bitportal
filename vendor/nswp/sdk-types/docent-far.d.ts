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
