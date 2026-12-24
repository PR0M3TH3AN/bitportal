/**
 * What a hand is on, on the keyboard in a headset (keyboard.ts): the light a menu's row has (`SHEET_LOOK.aimed`) on the
 * key each hand points at, and a stronger one on a key that is pressed. One small shape over the board, one draw, so that a hand crossing the keys sends
 * no picture of the board anew. It is there only while a hand is on a key.
 */
import * as THREE from "three";
/** A key's place on the board in the board's own units from the middle, y upwards, and whether it is pressed. */
export interface KeyMark {
    x: number;
    y: number;
    w: number;
    h: number;
    pressed: boolean;
}
export interface KeyMarks {
    readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
    /** `look`: how round the keys are and how wide the light's edge is, in the same units. */
    show(marks: readonly KeyMark[], look?: {
        round: number;
        edge: number;
    }): void;
    dispose(): void;
}
/** In the units the keys are placed in: the keyboard scales it to what they are drawn on. */
export declare function createKeyMarks(): KeyMarks;
