/**
 * What is held in a hand never covers a card or a key: while it is between an eye and one of the kit's boards (a panel, the
 * keyboard, a buying card, a talk's; kit-boards.ts), it is drawn faint, and the board is read through it. It stays in the
 * hand, where it was, and does what it does. For a Bag item, a world's own held thing (presence.ts) and whatever a hand
 * picked up (input.ts), at a desk and in a headset. The hands themselves stay as they are, drawn last.
 */
import * as THREE from "three";
/** First guesses, all of them. */
export declare const HELD_CLEAR: {
    /** How much of the thing is still seen. */
    readonly share: 0.18;
    /** Seconds between two looks, that it stays faint after it is out of the way, and that turning faint or solid takes. */
    readonly lookS: 0.1;
    readonly keepS: 0.3;
    readonly turnS: 0.12;
    /** Metres round a board that count as the board. */
    readonly edge: 0.02;
    /** A board whose nearest part is further than this, in metres, isn't being read (board-read.ts, `BOARD_READ.near`). */
    readonly near: 2.5;
    /** Unless it is a wide one: that is read, and its keys are pressed, from this many times its own width. */
    readonly widths: 2.5;
};
/** Whether `thing` is before the board (its box, and the way into its space) for an eye there: any part of it, by the box round each. */
export declare function heldCovers(thing: THREE.Object3D, box: THREE.Box3, back: THREE.Matrix4, from: THREE.Vector3): boolean;
export interface HeldClear {
    /** Each frame, with what is held, once it is where it will be drawn. What is no longer among them is solid again. */
    tend(dt: number, things: Iterable<THREE.Object3D | null | undefined>): void;
    /** Whether this is faint now, or turning so. */
    faint(thing: THREE.Object3D): boolean;
}
/** What it needs of the renderer: whether a session stands, its eyes, and making programs early where it can. */
interface Renderer {
    xr: {
        readonly isPresenting: boolean;
        getCamera?(): {
            readonly cameras: readonly THREE.Camera[];
        };
    };
    compile?(scene: THREE.Object3D, camera: THREE.Camera, target?: THREE.Scene | null): unknown;
}
export declare function createHeldClear(o: {
    renderer: Renderer;
    camera: THREE.Camera;
}): HeldClear;
export {};
