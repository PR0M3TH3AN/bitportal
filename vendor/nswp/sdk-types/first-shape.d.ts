/**
 * The first of a world's shapes a ray meets, for what is asked often (a bullet's step, a laser's dot). It gives what
 * `Raycaster.intersectObjects(shapes)[0]` gives, for much less: three goes through every triangle of every shape whose
 * sphere the ray enters, however far behind the first one met that is, and through every copy of an instanced one. Here
 * the triangles of a big shape are kept in runs, each with the box round it, and the copies with the sphere round each
 * and a box round every run of them, put in order by where they are; three is asked only in the runs the ray enters, the nearest first, and only for the triangles it may meet there.
 *
 * What is kept goes by the version three itself draws by (`needsUpdate`), so a shape that is changed is measured anew.
 * Its `boundingSphere` is its own to keep right, as it is for three. Which way each shape of a list is asked is worked
 * out once for that list: one given another `raycast` is asked by it from the next list on.
 *
 * What is kept can be made ahead, a little at a time (`readyShapes`), and a ray can be told to make none of it (`ready`):
 * it leaves out what was never made, and goes by what was made last where a shape has changed since. Of an instanced shape
 * the places of its copies are kept too, since a world that draws only what is in view puts them in another order as
 * somebody turns: what was made last is then still where they all are.
 */
import * as THREE from "three";
/**
 * Make all that is kept of these shapes a little at a time, so that no ray through a big world is the one that pays for
 * it: from the `from`th on, for so many milliseconds. Gives how many are done. One that has changed again before it was
 * done, as one that is moved in every picture does, is passed by: it can never be.
 */
export declare function readyShapes(shapes: readonly THREE.Object3D[], from: number, ms: number): number;
/**
 * `likely`: what was met the last time, asked first, so that nearly everything behind it is left out at once. `ready`:
 * nothing is made for it, so it takes no longer the first time (`readyShapes`); what isn't ready is left out. A copy it
 * meets may be another one by now: how that is turned is said with it (`turned`), and its number isn't to be used.
 */
export declare function firstShape(shapes: readonly THREE.Object3D[], ray: THREE.Raycaster, likely?: THREE.Object3D | null, ready?: boolean): THREE.Intersection | undefined;
