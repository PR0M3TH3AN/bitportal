/**
 * The view the kit's Docents are seen in, so that their size on the screen can choose their mesh (docent.ts,
 * `DOCENT_MESH`). Apart from docent.ts so that the view controls can name it without the Docent's code.
 */
import type * as THREE from "three";
/** The renderer and camera every Docent here is seen through: their size on the screen chooses their mesh. */
export declare function watchDocentView(renderer: THREE.WebGLRenderer, camera: THREE.Camera): void;
/**
 * How many pixels tall a metre is, one metre from the eye, in the view watched (`watchDocentView`): in a headset its
 * eye buffer's height and its eye's own field of view, else the page's view in CSS pixels. 0 where there is no view.
 */
export declare function docentPixelsPerMetre(view?: {
    renderer: THREE.WebGLRenderer;
    camera: THREE.Camera;
} | null): number;
