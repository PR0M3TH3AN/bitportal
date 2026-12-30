/**
 * The programs for one light more, made before it shines. three gives every lit material another program when the number
 * of lights in the scene changes, all of them in the picture that first shows the new light: that picture then takes as
 * long as an arrival. This makes them beside the ones in use, one in a picture, and three keeps both, so turning the
 * light on and off afterwards makes nothing.
 *
 * Used by the lights on held things (held-light.ts, and the Forge's own).
 */
import * as THREE from "three";
/** Whether light falls on it: what has another program for another number of lights. */
export declare const isLit: (m: THREE.Material) => boolean;
export interface LitReady<Kind extends string> {
    /** Whether the light of this kind can shine without anything being made for it. */
    has(kind: Kind): boolean;
    /**
     * A little more of it: call once a picture, inside the scene's own `onBeforeRender` or right before it is drawn. Of several kinds the
     * first that isn't ready goes first, and once all are, each is looked at again when something new was drawn. While a light shines,
     * `usual` is one of them: what comes into the scene then would otherwise be made in the picture the light goes out in.
     */
    step(renderer: THREE.WebGLRenderer, camera: THREE.Camera, kinds: Kind | readonly Kind[]): void;
    /** Nobody holds a light now: what is half done is left. What is made stays made. */
    rest(): void;
    /** For a trial: the parts that took a millisecond or more. */
    readonly slow: {
        kind: Kind;
        ms: number;
    }[];
    dispose(): void;
}
/**
 * `lit` runs what it is given with the lights as they stand while the new one shines, and puts them back. `unseen`: what
 * comes into the picture with the light and had none yet, like the glow in a lens. `depth`: what draws a mesh's depths
 * while the light shines, where that is something else than usual (`castingBodies`). `usual`: the kind that is the scene with none of
 * these lights, whose programs three makes itself, but for what comes while one shines.
 */
export declare function createLitReady<Kind extends string>(scene: THREE.Scene, lit: (kind: Kind, run: () => void) => void, unseen?: () => readonly THREE.Object3D[], depth?: (mesh: THREE.Mesh) => THREE.Material | null | undefined, usual?: Kind): LitReady<Kind>;
