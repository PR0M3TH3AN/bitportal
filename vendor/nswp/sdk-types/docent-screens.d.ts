/**
 * The Docent's two screens, its eye and its chest, as panels of lit dots (docs/plans/docent-figure.md, slice 2;
 * bitportal-art `assets/robot/docent/eye-faces.md` and `PLAYER.md`). After the 3D artist's reference
 * (`preview/led-screen.js`) and the playground's `src/docent/screens-three.ts`.
 *
 * - **The eye** (material `eye`): its face area is u 0 to 0.75 of its picture, 24 by 24 dots; the rest is the ring,
 *   which glows the look's `light`. It shows, first that applies: an emoji they are showing just now (slice 3); their
 *   profile picture; a face from the artist's set, chosen by their mark (`PERSON_FACES`).
 * - **The chest** (material `screen`): 36 by 24 dots. Their banner, cropped from its middle to 3:2, with their mark
 *   small in its corner; else their mark, large.
 *
 * Each pixel is one round dot with dark gaps round it, so a picture is a pixel portrait, never a photo. A picture is a
 * texture of its own, 24 by 24 or 36 by 24, given to the panel whole (`cols` 1, `tile` 0); a face of the set is one
 * tile of the artist's atlas, one picture for everyone. Every Docent's panels are the same program.
 */
import * as THREE from "three";
/** The faces of the artist's set a person's mark chooses among, until the artist draws a set for people. */
export declare const PERSON_FACES: readonly ["idle", "smile", "happy", "curious", "thoughtful", "wink", "ok", "star"];
/** The eye's and the chest's dots, across and down. */
export declare const EYE_DOTS: readonly [24, 24];
export declare const CHEST_DOTS: readonly [36, 24];
/** The artist's face atlas: its picture and which tile each face starts at. */
export interface FaceAtlas {
    texture: THREE.Texture;
    columns: number;
    first: Record<string, number>;
}
/** A panel of lit dots on one of the Docent's materials. */
export interface LedPanel {
    /** Show one tile of an atlas of `columns` square columns: a face of the set. */
    tile(atlas: THREE.Texture, columns: number, tile: number): void;
    /** Show one picture whole, a dot to a pixel. */
    picture(texture: THREE.Texture): void;
}
/**
 * Make a material a panel of lit dots, in place: `dots` across and down, the picture filling u 0 to `faceU` and the
 * rest a ring that glows `rim`, where there is one.
 */
export declare function ledPanel(material: THREE.MeshStandardMaterial, dots: readonly [number, number], faceU?: number, rim?: THREE.Color | null): LedPanel;
/** A canvas as a panel's picture: a dot to a pixel, never smoothed. */
export declare function dotsTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture;
/** Which face of the set a mark chooses: the same face for the same person, everywhere. */
export declare function personFace(mark: string): (typeof PERSON_FACES)[number];
/**
 * The chest's picture: their banner (already cropped to 36 by 24, `loadPictureDots`) with their mark small in its
 * lower right corner on a dark tile, so a person's chest always carries it; or, with no banner, their mark large.
 * An agent's (`designation`, from the world that draws it) shows its designation's emoji and no mark: that is the
 * tell between an agent and a person, who are both Docents.
 */
export declare function chestPicture(mark: string, light: string, banner: CanvasImageSource | null, designation?: string): HTMLCanvasElement;
/** The artist's face atlas, from where the world serves the kit's Docent files: fetched once. Null where it can't be had. */
export declare function faceAtlas(at: string): Promise<FaceAtlas | null>;
/** For tests: forget the atlases fetched. */
export declare function resetFaceAtlases(): void;
/**
 * An emoji as a screen's dots: drawn by this viewer's own emoji font, as tall as the screen, in its middle, on the dark
 * of the lens. The eye's 24 by 24 unless `dots` says the chest's (`CHEST_DOTS`). Nothing is fetched for it. Null where
 * there is no page to draw on.
 */
export declare function emojiDots(emoji: string, dots?: readonly [number, number]): HTMLCanvasElement | null;
