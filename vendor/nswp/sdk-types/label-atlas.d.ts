/**
 * One label atlas: every written label in a world (`textSprite`, `speechSprite`: door names, signs, name cards, speech
 * bubbles) drawn from shared pages, one draw for each page, where each label was a draw of its own (and a texture of
 * its own). docs/controls-kit.md "Labels share one atlas".
 *
 * - A page is 1024 × 1024. Labels are packed on it in shelves, each with its own edge drawn again round it (a gutter),
 *   so neither a neighbour nor the page's smaller pictures (mipmaps) bleed into it. A new page opens when one is full.
 * - Every label on a page, in one state (depth test, depth write, draw order, layers), is one instance of one
 *   InstancedMesh of quads. Each instance has its rectangle on the page, its centre, its rotation, its size, its tint
 *   and its opacity. The quad is turned to face the camera in the vertex shader, as three's own Sprite does, with the
 *   view matrix of whichever eye is being drawn.
 * - A label is still a `THREE.Sprite` (an `AtlasLabel`), where its maker puts it, with its own material and its own
 *   canvas. It is never drawn itself (its material reads as not visible to the renderer). Each time its scene is drawn
 *   the atlas reads it: where it is in the world, whether it and everything over it is visible, its opacity. Code that
 *   moves, hides, fades, raycasts or disposes it works as it did.
 * - Its words drawn again repaint only its own rectangle of the page (`texSubImage2D` of that rectangle, through
 *   `renderer.copyTextureToTexture`). A page is never sent whole: 1024² is about 4 MB, a long task on a headset.
 * - A label wider or taller than a page, or one made with `{ atlas: false }`, is drawn as a sprite of its own, as
 *   before.
 */
import * as THREE from "three";
/**
 * Pixels across and down one page of the atlas: two columns of `textSprite`'s 1024-wide labels with their gutters
 * (2 × (1024 + 2 × `ATLAS_GUTTER`)). A page of 1024 held about three of a world's labels, and four starter worlds
 * stayed over the draw budget; this one holds 28 one-line labels, a page or two a world (Performance, 2026-12-16).
 * Not a power of two, which WebGL2 draws, smaller pictures and all; under 4096, which every headset takes. About
 * 17 MB a page with its smaller pictures, against today's 1024-wide texture for every label.
 */
export declare const ATLAS_PAGE = 2064;
/** Pixels of a label's own edge drawn again round it: what its own texture's clamped edge was. */
export declare const ATLAS_GUTTER = 4;
/** Where something is on a page, in its pixels from the top left (a canvas's way round). */
export interface AtlasRect {
    x: number;
    y: number;
    w: number;
    h: number;
}
interface Span {
    x: number;
    w: number;
    used: boolean;
}
interface Shelf {
    y: number;
    h: number;
    /** What is taken and what is free along it, left to right, up to `end`. */
    spans: Span[];
    end: number;
}
/**
 * Rectangles packed on one page in shelves: a rectangle goes on the lowest shelf it fits that wastes least of its
 * height, else on a new shelf under the last. A freed rectangle is joined to free space beside it, and given to the
 * next that fits.
 */
export declare class ShelfPacker {
    readonly size: number;
    readonly shelves: Shelf[];
    constructor(size?: number);
    /** The top of the space under the last shelf. */
    get top(): number;
    /** Whether nothing is on the page. */
    get empty(): boolean;
    place(w: number, h: number): AtlasRect | null;
    private take;
    free(rect: AtlasRect): void;
}
/** What the atlas needs of a renderer: three's WebGLRenderer. */
export interface AtlasRenderer {
    copyTextureToTexture(src: THREE.Texture, dst: THREE.Texture, srcRegion?: THREE.Box2 | null, dstPosition?: THREE.Vector2 | null): void;
    domElement?: {
        addEventListener?(type: string, fn: () => void): void;
    };
}
/** A page: its texture on the graphics card, sent to only a label's rectangle at a time, and what is packed on it. */
export interface AtlasPage {
    index: number;
    texture: THREE.DataTexture;
    packer: ShelfPacker;
}
/** A label's place: its page, its rectangle (gutter and all), and where its own pixels start inside it. */
export interface AtlasSlot {
    page: AtlasPage;
    rect: AtlasRect;
    padX: number;
    padY: number;
    /** The label's own pixels, as its canvas was when it was placed or last drawn. */
    w: number;
    h: number;
}
/** How a label's canvas is drawn for its words, and how big the sprite is for that canvas. */
export interface LabelMaker {
    paint(canvas: HTMLCanvasElement, text: string): void;
    shape(sprite: THREE.Sprite, canvas: HTMLCanvasElement): void;
}
export interface LabelOptions {
    /**
     * `false`: drawn as a sprite of its own, with its own texture and its own draw, as before the atlas. For a label
     * that must be sorted on its own against something transparent beside it. Default: in the atlas.
     */
    atlas?: boolean;
}
/** Each label's state that three sorts or draws by: labels that differ in any are drawn in different meshes. */
interface LabelState {
    flags: number;
    blending: THREE.Blending;
    renderOrder: number;
    groupOrder: number;
    layers: number;
}
/** One page's labels in one state, as drawn in one scene: one InstancedMesh, one draw. */
export declare class AtlasBatch {
    readonly scene: THREE.Object3D;
    readonly page: AtlasPage;
    readonly state: LabelState;
    readonly holder: THREE.Group<THREE.Object3DEventMap>;
    mesh: THREE.InstancedMesh;
    readonly material: THREE.ShaderMaterial;
    /** This frame's labels in it, farthest first once written. */
    readonly members: AtlasLabel[];
    private capacity;
    private uv;
    private look;
    private tint;
    private readonly sphere;
    constructor(scene: THREE.Object3D, page: AtlasPage, state: LabelState);
    private makeMesh;
    /** Write this frame's labels in, the farthest first (three's order for things seen through), and say how many. */
    write(): void;
    dispose(): void;
}
/**
 * A label drawn from the atlas: a sprite where its maker put it, with its own material (opacity, colour, depth test,
 * rotation as a sprite's) and its own canvas (`material.map`, for anything that reads its picture), never drawn
 * itself while it has a place on a page.
 */
export declare class AtlasLabel extends THREE.Sprite {
    readonly atlas: LabelAtlas;
    readonly maker: LabelMaker;
    material: THREE.SpriteMaterial;
    readonly canvas: HTMLCanvasElement;
    text: string;
    slot: AtlasSlot | null;
    /** Its rectangle is to be sent again. */
    dirty: boolean;
    /** How far it is along the camera's view this frame: the farthest are drawn first. */
    depth: number;
    /** What its material's `visible` was last set to: three reads `false` while the atlas draws it. */
    shown: boolean;
    /** The mesh it went in last frame, and the state that chose it. */
    batch: AtlasBatch | null;
    readonly state: LabelState;
    constructor(atlas: LabelAtlas, text: string, maker: LabelMaker, params: THREE.SpriteMaterialParameters);
    /** Its words drawn again: its own rectangle repainted, or a new one where it no longer fits its own. */
    setText(text: string): void;
    updateMatrixWorld(force?: boolean): void;
    /** On a page (its material then reads hidden), the atlas draws it: three passes over it (hidden-skip.ts). */
    intersectsFrustum(frustum: THREE.Frustum): boolean;
}
/** The pages, every label on them, and each scene's meshes that draw them. */
export declare class LabelAtlas {
    readonly pageSize: number;
    readonly pages: AtlasPage[];
    readonly labels: AtlasLabel[];
    private readonly scenes;
    private readonly hooked;
    private renderer;
    private readonly watched;
    private scratch;
    private scratchTexture;
    private readonly at;
    constructor(pageSize?: number);
    /** A label placed on a page, or left to draw itself where it is too big for one. */
    add(label: AtlasLabel): void;
    remove(label: AtlasLabel): void;
    /** Its canvas changed: kept in its rectangle where it still fits, else moved to one that does. */
    redrawn(label: AtlasLabel): void;
    private place;
    private unplace;
    private newPage;
    /** A label is in the world: its scene is drawn through the atlas from now on. */
    notice(label: AtlasLabel): void;
    /**
     * Each time the scene is drawn, after three has worked out where everything is and before it chooses what to draw:
     * three's `scene.onBeforeRender`. A world's own is kept and called first, set before or after.
     */
    private hook;
    /** The meshes drawing this scene's labels (for tests and the draw-budget trial). */
    batchesOf(scene: THREE.Object3D): AtlasBatch[];
    /** One drawing of `scene` by `camera`: rectangles sent where words changed, and every visible label put in its mesh. */
    frame(renderer: AtlasRenderer, scene: THREE.Object3D, camera: THREE.Camera): void;
    private batchFor;
    /** Every label's rectangle whose words changed, sent on its own; a page's smaller pictures made once, after its last. */
    private send;
    /** A label's rectangle, drawn on a canvas of its size: its canvas, and its edges drawn again into the gutter. */
    private paint;
}
/** The atlas every label in the page shares. */
export declare const labelAtlas: LabelAtlas;
/**
 * A label: from the shared atlas, or with `{ atlas: false }` a sprite of its own exactly as before (its own canvas,
 * texture and material). Either way a `THREE.Sprite`, placed, hidden, faded and given back as one.
 */
export declare function makeLabel(text: string, maker: LabelMaker, params: THREE.SpriteMaterialParameters, opts?: LabelOptions, atlas?: LabelAtlas): THREE.Sprite;
/**
 * A label's words drawn again in place, in the atlas or out: only its own rectangle is sent again (or, on its own,
 * its own texture). False for a sprite that isn't a label.
 */
export declare function setLabelText(sprite: THREE.Sprite, text: string): boolean;
export {};
