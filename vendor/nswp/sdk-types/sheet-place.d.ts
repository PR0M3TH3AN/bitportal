/**
 * A menu's sheet in a headset is one large picture, and sending it to the graphics chip anew takes longer than a frame.
 * So what changes often on it, the row a hand is on or the words being typed, is a small picture of its own, which the
 * sheet's surface shows in its place. The large one stays as it was sent, and there is no seam and no draw more.
 */
import * as THREE from "three";
/** One place on a sheet, shown from a small picture of its own. */
export interface SheetPlace {
    /** Show it: `at` is its place, in the units `of` gives the sheet's size in. The same canvas each time. */
    show(canvas: HTMLCanvasElement, at: {
        x: number;
        y: number;
        w: number;
        h: number;
    }, of: {
        width: number;
        height: number;
    }): void;
    clear(): void;
}
/** A canvas as a texture: a new one where its size has changed, the same one told to load again where not. */
export declare function canvasTexture(had: THREE.Texture | null, canvas: HTMLCanvasElement): THREE.Texture;
/** The canvas as this thing's picture. */
export declare function paintOn(mesh: THREE.Mesh, canvas: HTMLCanvasElement): void;
/** Give a sheet its two places, the second over the first. */
export declare function sheetPlaces(mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>): readonly [SheetPlace, SheetPlace];
