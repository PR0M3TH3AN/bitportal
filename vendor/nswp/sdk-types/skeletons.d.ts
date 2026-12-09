/**
 * One skeleton for a figure's meshes that move with the same bones.
 *
 * A model's skinned meshes often share one skin: a Docent's three levels of detail, each in three pieces, are all
 * bound to the same 57 bones. Three's loader and its skinned clone still give each mesh a skeleton of its own, and the
 * renderer works out every skeleton's bones and sends them to the graphics card once a frame for each one in view: a
 * Docent did it three times a frame for the level shown (the performance session's measure: 36 sends a frame for the
 * Cathedral's twelve singers). Meshes whose skeletons have the same bones, in the same order, at the same rests are
 * given one of them, so the bones are worked out and sent once. What is drawn is the same: a mesh keeps its own bind.
 */
import type * as THREE from "three";
/**
 * Give the skinned meshes under `root` that move with the same bones at the same rests one skeleton between them.
 * Call it on a model before it is first drawn. Returns how many meshes were given another's skeleton.
 */
export declare function shareSkeletons(root: THREE.Object3D): number;
