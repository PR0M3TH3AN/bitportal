/**
 * How large a board is and where it stands, for whoever asks if it is read (board-read.ts) or covered (held-clear.ts). One
 * board at a time: the box and the way into it are those of the last one measured.
 */
import * as THREE from "three";
/** The box round what is drawn of the board measured, in its own space, and the way into that space. */
export declare const boardBox: THREE.Box3;
export declare const boardBack: THREE.Matrix4;
/** Measure a board. False where nothing of it is drawn. */
export declare function measureBoard(board: THREE.Object3D): boolean;
/** Whether it is drawn: itself and everything it hangs in, up to a scene. */
export declare function boardDrawn(board: THREE.Object3D): boolean;
/** Drawn, and its nearest part within these metres of `head`, or within `widths` of its own width; measured, if so. */
export declare function boardNear(board: THREE.Object3D, head: THREE.Vector3, metres: number, widths?: number): boolean;
