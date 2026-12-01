/**
 * The Docent painted in someone's look (docs/plans/docent-figure.md; protocol/05-looks.md): `color` is its shell,
 * `accent` its trim, `light` everything that glows, and `finish` how the shell takes the light. After the 3D artist's
 * reference (bitportal-art `assets/robot/docent/preview/paint.js`) and the playground's `src/docent/paint.ts`.
 *
 * The model's one `body` material sorts every part into a region by the quarter of its picture (bitportal-art
 * `assets/robot/docent/PLAYER.md`): the shell (u < .5, v < .5) takes the look's `color`; the trim (u > .5, v < .5:
 * the neck, the joints' cups and lips, the collars, the strap lines) its `accent`; and everything that glows
 * (v > .5: the bands, the joint balls, the rims, the antenna's ball) its `light`. Mind the names: the look's
 * `accent` is the model's `trim`, and the model's `accent` is the look's `light`.
 */
import * as THREE from "three";
import type { Look } from "@nswp/core";
/** How a shell takes the light, for each of a look's finishes: a few numbers, as the artist set them (`preview/paint.js`). */
declare const DOCENT_FINISHES: {
    readonly matte: {
        readonly metalness: 0;
        readonly roughness: 0.78;
        readonly clearcoat: 0;
        readonly clearcoatRoughness: 0.5;
        readonly sheen: 0;
    };
    readonly gloss: {
        readonly metalness: 0;
        readonly roughness: 0.28;
        readonly clearcoat: 1;
        readonly clearcoatRoughness: 0.04;
        readonly sheen: 0;
    };
    readonly sheen: {
        readonly metalness: 0;
        readonly roughness: 0.5;
        readonly clearcoat: 0;
        readonly clearcoatRoughness: 0.5;
        readonly sheen: 1;
    };
};
/** The colours a Docent is painted in. */
export interface DocentPaint {
    shell: THREE.Color;
    trim: THREE.Color;
    glow: THREE.Color;
    finish: keyof typeof DOCENT_FINISHES;
}
/** A look's paint. */
export declare function docentPaint(look: Look): DocentPaint;
/** A look with each of its three colours the nearest of a world's palette (`FigureStyle.palette`), as `#rrggbb`. */
export declare function inPalette(look: Look, palette: readonly THREE.ColorRepresentation[]): Look;
/**
 * One white dot, for a Docent material whose own picture wasn't had (a page's rules refused it: in Chromium, three's
 * loader fetches a model's pictures through `blob:` addresses, which `connect-src` must let). Its paint and its
 * panels are read from where on its picture each point is, not from the picture, so with this in its place it is
 * drawn all the same. Without it, those shaders failed and the Docent wasn't drawn at all.
 */
export declare function docentPlainPicture(): THREE.DataTexture;
/**
 * A new `body` material in this paint, from the model's own. Every Docent's is the same program with its own
 * colours, so another person in the room compiles nothing.
 */
export declare function paintedBody(body: THREE.MeshStandardMaterial, paint: DocentPaint): THREE.MeshPhysicalMaterial;
export {};
