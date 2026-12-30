import * as THREE from "three";
import { type SheetLayout } from "./menu-drawing.js";
import type { Controls } from "./ui/model.js";
import type { PressBoard } from "./press-boxes.js";
import type { AskWords } from "./menu-press.js";
import type { PanelAnswer, PanelAsk } from "./ui/model.js";
/** The sheet's width, in metres, floating (the owner's B) and on the wrist. */
export declare const SHEET_M: {
    readonly floating: 1;
    readonly wrist: 0.36;
};
/** How far a thing pointed at comes forward, in metres, and how long it takes, in seconds. */
export declare const FORWARD: {
    readonly by: 0.035;
    readonly takes: 0.12;
    readonly clear: 0.01;
};
/**
 * The most the sheet may be tall, in the flat menu's pixels: floating, 520 (0.67 m, about 35° down at 1.05 m with
 * the bar, the design's B); on the wrist, a phone's 640 (0.48 m). A longer tab scrolls, as on a flat screen.
 */
export declare const SHEET_MOST: {
    readonly floating: 520;
    readonly wrist: 640;
};
/**
 * How tall the sheet may be while a field of it is written in on the arm: the tabs, the row being answered and the keys. As
 * wide there as the menu always is (26 cm), so a key is 2.6° across and 2.8° tall from 45 cm (arm-up.ts `ARM_MENU.scale`).
 */
export declare const WRITTEN_ON_ARM = 450;
/** Snapshot at trigger-down, so a hand drag stays on the original axis even as the wrist turns. */
export interface SliderGrab {
    id: string;
    direction: THREE.Vector3;
    width: number;
    at: number;
    max: number;
}
export interface SheetMenu {
    readonly surface: THREE.Mesh;
    readonly layout: SheetLayout | null;
    grabSlider(hit: string): SliderGrab | null;
    /** Its meshes, to add to the console's group. */
    readonly root: THREE.Group;
    /** The tab that is up. */
    section: string;
    /** How far its list is scrolled. */
    scrolled: number;
    /** Draw it for this mount, where anything it shows has changed. */
    paint(mount: "wrist" | "floating"): void;
    /** What this ray points at: "sheet:<id>", "bar:<id>", "pane" (the glass, nothing on it), or null. */
    pick(raycaster: THREE.Raycaster): string | null;
    /** What of it can be pressed now, and where, the front one first (menu-aim.ts). */
    boards(worn?: "left" | "right"): PressBoard[];
    /** How far along its ray the last `pick` met the menu, in metres. */
    readonly far: number;
    /** How wide the bar is, in metres at the menu's own size: 0 where none is shown. */
    barWide(presence: string): number;
    aim(hit: string | null): void;
    /** Do what pressing it does. Says "close" where it closed the menu. */
    press(hit: string): "close" | void;
    /** Each frame while open: scrolls by the sticks, brings the thing pointed at forward. */
    update(dt: number, session: XRSession | null | undefined, mount: "wrist" | "floating", presence: string): void;
    /** Whether a ray rests on it: the sticks are its, and don't walk or turn the visitor. */
    readonly holding: boolean;
    /** A field on it is being written in, with the keys on its lower part. */
    readonly writing: boolean;
    /** And it is over a page's own panel, which keeps its size and its place for it. */
    readonly writingOnPanel: boolean;
    /**
     * Words for the page itself, written on the menu that is up: over the lower part of the page's own panel, where the tab is
     * one, else under the rows of the tab. Null where there is no keyboard.
     */
    ask(o: PanelAsk): Promise<PanelAnswer | null> | null;
    /**
     * The menu is put away. Within a moment of the first letter that is a page that makes room for a keyboard of the older
     * kind: the keyboard goes on on a sheet of its own. Later it is the person, and the writing is over.
     */
    away(): void;
    /** For tests: the tabs, and the pressable things of the open tab, by their words. */
    describe(): {
        sections: string[];
        buttons: string[];
        lines: string[];
        note: string;
        card: string;
        clock: string;
        section: string;
    };
    /** For tests: press the thing with these words. */
    pressLabelled(label: string): boolean;
    /**
     * For tests: where the thing with these words is in the room, its middle: a tab, a row, "Close", "Keep this tab on
     * your bar", or "bar:<words>" for a key on the bar. Null where it isn't shown.
     */
    whereIs(label: string): [number, number, number] | null;
    /** For tests: how far the list is scrolled, whether something has come forward and how far, and the chat panel's side. */
    readonly state: {
        rowsScroll: number;
        forward: string;
        lifted: number;
        chat: string;
    };
}
export interface SheetMenuOptions {
    localPanel?: (section: string) => import("./ui/model.js").ConsolePanel | undefined;
    menuOrder?: number;
    motion: () => boolean;
    shown: () => boolean;
    /** Ask for words on the kit's keyboard (keyboard.ts, `ask`), for a typed row and the chat panel. Null: no keyboard. */
    ask?: AskWords;
    /** The arm it is on now, or "": written in, it keeps its width and its place there. */
    worn?: () => "left" | "right" | "" | "lowered";
    /** Whether it is out of sight with a lowered arm, with what is being written in it (`KeySheet.waits`). */
    waits?: () => boolean;
    /** Bring the menu up: the chat panel stands beside it, so asking for the panel brings it up too. */
    open?: () => void;
}
export declare function createSheetMenu(controls: Controls, opts: SheetMenuOptions): SheetMenu;
