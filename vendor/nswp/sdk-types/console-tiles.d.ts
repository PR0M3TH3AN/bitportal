/**
 * The console's two tiles by their words, for tests and for pressing by words (console.ts `pressLabelled`,
 * `sheet.whereIs`): "Menu" is the arch (or "Back to <world>" while a game holds the visitor), the world's name is its
 * tile. One function for both, so what can be pressed by its words can always be found by them: BitPortal's
 * computers trial looked for the arch by its plane's width, which stopped matching at kit 0.159.0 when the arch became
 * a scaled tile (2026-12-16).
 */
import * as THREE from "three";
export interface ConsoleTiles {
    arch: THREE.Object3D;
    worldTile: THREE.Object3D;
    /** The world's name, where the world gave one. */
    world: string | null;
    /** Whether the arch now takes the visitor back to the game (`Back to <world>`) rather than opening the menu. */
    backToGame: boolean;
}
/** Which tile these words name, and which it does when pressed; null if none does. Shown or not is `shown`'s. */
export declare function tileNamed(label: string, t: ConsoleTiles): {
    tile: THREE.Object3D;
    does: "open" | "world";
} | null;
/** Whether a thing is drawn: it and every group it is in visible. */
export declare function shown(o: THREE.Object3D): boolean;
/** Where a tile named by these words is in the room, its middle, while it is drawn; null otherwise. */
export declare function whereTile(label: string, t: ConsoleTiles): [number, number, number] | null;
