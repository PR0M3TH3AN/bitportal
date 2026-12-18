import { Group } from "three";
import { type GamePiece, type GameView, type GameLayout } from "./ui/game-layout.js";
export type GameButton = {
    id: string;
    key?: string;
    label: string;
    selected?: boolean;
    press: () => void;
};
type Move = (id: GamePiece["id"], slot: GamePiece["slot"]) => void;
/** One optional presentation per local player. Call update on changes or a bounded clock. */
export declare function createGameHud(layout: GameLayout, move?: Move): {
    update: (view: GameView, buttons: GameButton[], xr: boolean, arm?: Group, scale?: number) => void;
    hide: () => void;
    destroy: () => void;
};
export {};
