/**
 * The two tiles on the forearm in a headset, painted: the arch (BitPortal's menu) and the world's own, in its colour
 * (docs/backlog/headset-menu-on-the-arm.md). The kit's own worlds hang them in their scene (console.ts); a world of
 * another engine is handed the same pixels (engine-console.ts, `armTiles`). Two of the kit's glass tiles, as the flat
 * menu's (ui/mark.ts).
 */
import type { UiView } from "./ui/model.js";
/** Each tile's picture, in pixels. */
export declare const ARM_TILE_PX: {
    readonly w: 256;
    readonly h: 280;
};
/** The arch: the mark with no words, lit while aimed at. Nothing blurs behind it here, so its glass covers more. */
export declare function paintArchTile(c: CanvasRenderingContext2D, w: number, h: number, theme: Pick<UiView["theme"], "accent" | "ink" | "glass">, hot: boolean): void;
/** What the world's tile is drawn from: a `UiView` has it, and so does whoever reads the controls for these alone. */
export interface WorldTileView {
    readonly theme: Pick<UiView["theme"], "ink" | "glass">;
    readonly world: Pick<NonNullable<UiView["world"]>, "icon" | "picture" | "accent"> | null;
}
/** The world's tile: the same tile in the world's colour, with its icon or picture in place of the arch. Blank for none. */
export declare function paintWorldTile(c: CanvasRenderingContext2D, w: number, h: number, v: WorldTileView, hot: boolean): void;
