/**
 * The comment tool's few buttons and the comment's words (comment-tool.ts), in the menu's own look (ui/sheet-look.ts):
 * dark glass, light edges, a white light on what is pointed at, and the menu's colour only on what is on. One
 * description, drawn twice: as a small card on the page, and in a headset on a canvas low in front of them, under
 * their hands. Neither does anything in a frame while nothing changes.
 */
import * as THREE from "three";
import type { PressBoard } from "./press-boxes.js";
import { type IconName } from "./ui/icons.js";
import type { UiTheme } from "./ui/theme.js";
export interface CommentButton {
    id: string;
    label: string;
    icon?: IconName;
    /** A choice of colour: drawn as that colour, its name read aloud. */
    swatch?: string;
    on?: boolean;
    /** A row of its own, as wide as the card, its label at the left. */
    wide?: boolean;
    /** A second, smaller line under the label. With it, the button is one line of each and never grows with what they say. */
    detail?: string;
    /** The one to press next. */
    main?: boolean;
    /** It loses something: in a headset, never taken by a press beside it. */
    careful?: boolean;
    /** There, and does nothing yet. */
    off?: boolean;
}
export interface CommentSheetView {
    title: string;
    /** The comment's words, on the page a box to write in; left out while pointing. */
    words?: {
        value: string;
        most: number;
        empty: string;
    };
    /** A line about what is happening, or "". */
    note: string;
    buttons: CommentButton[];
}
/** The buttons in their rows, the same on the page and in a headset: the colours in one, then two to a row, one alone where no other stands beside it. */
export declare function commentButtonRows(buttons: readonly CommentButton[]): {
    swatches: CommentButton[];
    rows: CommentButton[][];
};
export interface CommentCard {
    show(view: CommentSheetView, theme: UiTheme): void;
    hide(): void;
    dispose(): void;
}
/** The card on the page. What is typed is told as it is typed (`onWords`), and stays while the card is drawn again. */
export declare function createCommentCard(o: {
    onPress(id: string): void;
    onWords(text: string): void;
}): CommentCard;
export declare const COMMENT_BOARD: {
    readonly wide: 480;
    readonly pad: 16;
    readonly row: 52;
    readonly gap: 8;
    readonly swatch: 52;
    readonly px: 2;
    readonly tall: 60;
    readonly metres: 0.46;
    readonly ahead: 0.6;
    readonly below: 0.34;
    readonly tilt: -35;
    readonly order: 30;
    readonly foot: -0.2;
};
interface BoardBox extends CommentButton {
    x: number;
    y: number;
    w: number;
    h: number;
}
/** Where each button stands on the board. */
export declare function commentButtonBoxes(buttons: readonly CommentButton[], top: number): {
    boxes: BoardBox[];
    bottom: number;
};
export interface CommentBoard {
    readonly group: THREE.Group;
    readonly up: boolean;
    show(view: CommentSheetView, theme: UiTheme): void;
    hide(): void;
    /** Put it low in front of them: as it comes up, and again once they have walked off or turned well away from it. */
    follow(camera: THREE.Camera): void;
    pick(raycaster: THREE.Raycaster): string | null;
    aim(hit: string | null): void;
    press(hit: string): void;
    boards(): PressBoard[];
    dispose(): void;
}
export declare function createCommentBoard(scene: THREE.Object3D, onPress: (id: string) => void): CommentBoard;
export {};
