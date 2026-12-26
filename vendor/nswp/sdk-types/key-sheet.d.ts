/**
 * What the keyboard in a headset is drawn on (keyboard.ts). Where a menu's field is written in, that is the menu itself: the
 * keys open out of its lower edge, under its own field, on the same sheet (console-sheet.ts). Where a scene asks for words
 * with no menu up, it is a sheet of its own with the menu's look, made here. The keyboard is the same one in both.
 */
import * as THREE from "three";
import { type MenuPart, type Writing, type WritingPlaces } from "./menu-drawing.js";
import type { UiView } from "./ui/model.js";
/** What a sheet is written on with, and what it can ask of the keyboard. */
export interface KeySheet {
    /** Show the field as it stands now; null: the writing is over. `end` puts the keyboard away, for a press elsewhere on the sheet. */
    write(w: Writing | null, end?: () => void): void;
    /** Where its keys are; null while it isn't in view, and then the keyboard goes on on a sheet of its own. */
    readonly keys: SheetKeys | null;
}
export interface SheetKeys extends WritingPlaces {
    surface: THREE.Mesh;
    /** The sheet's size, in the units the keys are placed in. */
    width: number;
    height: number;
    /** How round its keys are, in the same. */
    round: number;
    /** Where in the words a point on them is. */
    caretAt(x: number, y: number): number;
}
/** The page's menu, whose colours and shapes a sheet of keys without a menu takes too. */
export declare function setKeyLookOfPage(look: () => UiView): void;
export declare const KEY_SHEET: {
    /** The flat menu's pixels across, and metres to each: 0.65 m wide. */
    readonly width: 480;
    readonly perPx: 0.00135;
};
/** What of a sheet the words change: the field alone, where the keys and the sheet's size stay as they are. */
export declare function fieldPart(field: MenuPart): MenuPart;
/** The keyboard's own sheet, for words asked for with no menu up. Its middle, sideways, and where its field meets its keys are at 0. */
export declare function createKeySheet(o: {
    accent: string;
    ink: string;
}): KeySheet & {
    mesh: THREE.Mesh;
    title: string;
    dispose(): void;
};
