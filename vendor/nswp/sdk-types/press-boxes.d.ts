/**
 * What each of the kit's menus says of itself, for pointing at it in a headset (menu-aim.ts): the plane it is painted
 * on and where on it the pressable things are.
 */
import type * as THREE from "three";
/** A thing that can be pressed, in its board's own units from the board's top left. */
export interface PressBox {
    /** What the board's own `pick` says for it. */
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    /** It leaves, deletes, pays or the like: only a press on the thing itself is one, never a press beside it. */
    careful?: boolean;
    /** What a press on it does, in a word or two (`pressMeans`): a key that came to mean something else as the trigger was held takes nothing. */
    means?: string;
    /** It is there, and does nothing now: a press on it isn't given to the one beside it. */
    off?: boolean;
}
/** One flat thing with buttons on it: a menu's sheet, its bar, a keyboard, a card. */
export interface PressBoard {
    /** The plane it is painted on, in its own x and y. */
    surface: THREE.Mesh;
    width: number;
    height: number;
    boxes: PressBox[];
    /** Where it takes a ray, where that isn't all of it. */
    areas?: readonly {
        x: number;
        y: number;
        w: number;
        h: number;
    }[];
    /** A menu, a keyboard or a card that is up to be used: the way to it shows. False for what only hangs or lies there. */
    menu: boolean;
    /** The hand that wears it: the way to it is never shown from that one. */
    worn?: "left" | "right";
}
/** The two lists, for the test that every row of the kit is in one of them. */
export declare const pressRows: () => {
    beside: string[];
    exact: string[];
};
/**
 * Whether only a press on the row itself is one. What the row says of itself (`UiAction.careful`) comes first, then its
 * warning tone, then which row of the kit's it is, never its words: those are translated, and begin with people's names.
 * A row the kit doesn't know, a world's own, takes only a press on itself until it says `careful: false`; a bar that is
 * moved along is harmless by its kind.
 */
export declare function carefulRow(item: {
    id?: string;
    label?: string;
    kind?: string;
    tone?: string;
    careful?: boolean;
} | null | undefined): boolean;
