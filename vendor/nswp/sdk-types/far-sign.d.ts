/**
 * A door's name alone, as its far sign shows it (far-names.ts): one or two short lines on the sign's own dark plate, as
 * wide as they are. A label in the shared atlas, sized each frame by where the visitor stands.
 */
import type * as THREE from "three";
export interface FarSign {
    sprite: THREE.Sprite;
    /** `up`: the sign's middle over the floor; `tall`: its height, both in metres. */
    place(far: {
        words: string;
        letter: number;
        down: number;
        name: number;
    }, up: number, tall: number): void;
    dispose(): void;
}
export declare function createFarSign(words: string, color: string): FarSign;
