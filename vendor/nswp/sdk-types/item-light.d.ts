/**
 * The light of the place on what people hold (`itemLight()`). A world whose rooms are lit by its own programs, from
 * light worked out ahead of time, has no lamp a held thing's plain material could see: colours came out dim there, and
 * steel, which shows little but what it reflects, nearly black.
 *
 * So the world says what light there is where the visitor stands: six colours, one for each way it comes from, and its
 * strongest lamp. Everything drawn of an item takes them: held, held by others, lying to be picked up. One set for all of
 * them, a few numbers a frame, no picture and no light of three's. A world that never asks for it is drawn as before, with
 * the same programs.
 */
import * as THREE from "three";
export interface ItemLight {
    /**
     * The six colours, as light arriving on a white face turned that way over π: +x, −x, +y, −y, +z, −z of the place's own
     * axes. Three numbers each.
     */
    readonly from: Float32Array;
    /** The place's own axes in the world, where it is turned. */
    readonly turn: THREE.Matrix3;
    /** The way to its strongest lamp, in the world, and what of the light above comes from it: the glint on metal. */
    readonly way: THREE.Vector3;
    readonly glint: THREE.Color;
    /** How much of it is taken, 0 to 1: 0 where the place has none of its own, and three's lights are all there is. */
    on: number;
}
/** Let what is drawn of an item take the place's light. Once for each material; asked again, it does nothing. */
export declare function takesItemLight(root: THREE.Object3D): void;
/** How bright the light a world said is, all round: for dust and the like. Null where no world says any. */
export declare function itemLightNow(): number | null;
/** The page's one light for items: a world asks for it as it starts, before any item is drawn, and keeps it up to date. */
export declare function itemLight(): ItemLight;
