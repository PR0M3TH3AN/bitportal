import { Group } from "three";
import { type GamePiece, type GameView, type GameLayout } from "./ui/game-layout.js";
import { type ViewBox } from "./view-covers.js";
export type GameButton = {
    id: string;
    key?: string;
    label: string;
    selected?: boolean;
    press: () => void;
};
type Move = (id: GamePiece["id"], slot: GamePiece["slot"]) => void;
/**
 * Where a game's buttons stand along the foot of the view, a box for each row of them as it is seen: what the lines said
 * over the view keep clear of. Buttons in the upper half are nowhere near those lines and are left out: a line can't
 * stand above them. `rows` is each row's own box, which cuts off what is scrolled out of it, and its buttons'.
 */
export declare function gameButtonsAtFoot(rows: readonly {
    row: ViewBox;
    buttons: readonly ViewBox[];
}[], tall: number): ViewBox[];
/** One optional presentation per local player. Call update on changes or a bounded clock. */
export declare function createGameHud(layout: GameLayout, move?: Move): {
    update: (view: GameView, buttons: GameButton[], xr: boolean, arm?: Group, scale?: number) => void;
    hide: () => void;
    destroy: () => void;
};
export {};
