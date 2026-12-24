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
/** Whether a row leaves, deletes, pays or the like. What the row says of itself (`UiAction.careful`) comes first. */
export declare function carefulRow(item: {
    label: string;
    short?: string;
    tone?: string;
    careful?: boolean;
} | null | undefined): boolean;
