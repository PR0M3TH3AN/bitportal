/**
 * The headset console: a world's controls inside an immersive session, where
 * the page and its HUD can't be seen.
 *
 * It is the flat menu itself, drawn for a headset (console-sheet.ts, from the
 * same `controls.view()` and the same measures, `SHEET_LOOK`): the sheet with
 * its tabs and rows, the bar under it, whatever is pointed at come forward,
 * and the chat panel beside it (docs/plans/headset-menu.md). It lives on the
 * arm (docs/backlog/headset-menu-on-the-arm.md):
 *
 *  - Either hand turned palm up, a controller turned over or a tracked hand,
 *    and held a moment, shows the arch on that forearm, and beside it the
 *    world's own tile where it has one (`controls.worldMenu`). Turned back,
 *    they go. A hand pressing a button, or aiming, never brings them up.
 *  - The other hand's press on the arch opens BitPortal's menu; on the world's
 *    tile, the world's own (or the world's own press). The menu is the same
 *    horizontal one with its bar, smaller, and moves with the arm.
 *  - No controller button opens it: every face button is the world's. Where no
 *    hand or controller is tracked at all (gaze and pinch), a small arch floats
 *    low in front instead, as it did before: nothing else opens it there.
 *
 * Hands are never covered: the menu is drawn before them (`MENU_ORDER`). A
 * world can't cover or take the arch. The first time in a headset, a line says
 * where the menu is.
 *
 * A world with an interface of its own can turn this down (`Presence`, in
 * ui/model.ts). Hidden, nothing shows until the world opens it with setOpen().
 *
 * Everything is pressed with `select` (spec §21.2). It is drawn by the world:
 * it is that world's console, not a trusted surface (spec §3.2).
 *
 *   const xrConsole = createConsole(controls, { renderer, rig });
 *   scene.add(xrConsole.group);
 *   // each frame:        xrConsole.update(dt, camera, renderer.xr.isPresenting)
 *   // when aiming a ray: const hit = xrConsole.pick(raycaster); xrConsole.aim(hit);
 *   // on select:         if (hit) xrConsole.press(hit);
 */
import * as THREE from "three";
import type { Controls } from "./ui/model.js";
export interface XrConsole {
    /** Add this to the scene (not to the camera or the rig). */
    group: THREE.Group;
    readonly open: boolean;
    /** The section it shows while open (its id: "your-look", say), or "" while it is put away. */
    readonly section: string;
    setOpen(open: boolean): void;
    /** What this ray points at on the console: a name to hand to aim() and press(), or null. */
    pick(raycaster: THREE.Raycaster): string | null;
    aim(hit: string | null): void;
    press(hit: string): void;
    /** Call every frame. `presenting` is whether a headset session is running. */
    update(dt: number, camera: THREE.Camera, presenting: boolean): void;
    /** What the kit is saying in the headset just now, low in view (said-line.ts), or "". For tests. */
    readonly saying: string;
    /** What it shows right now, in words. For tests. */
    describe(): {
        showing: boolean;
        open: boolean;
        mount: "wrist" | "floating";
        section: string;
        sections: string[];
        buttons: string[];
        lines: string[];
        linesPage: {
            page: number;
            pages: number;
        };
        note: string;
        card: string;
        arm: "left" | "right" | "";
        menu: "world" | "kit";
    };
    /** Press the thing with these words: a button, a section, "Menu" (the arch), the world's tile by its name, or "Close". For tests. */
    pressLabelled(label: string): boolean;
    /**
     * Whether a ray rests on the menu, so that a stick scrolls it and doesn't also walk or turn the visitor: give it to
     * the input layer (`createXrInput({ sticksTaken: () => xrConsole.scrolling })`).
     */
    readonly scrolling: boolean;
    /** For tests: where a thing is in the room (console-sheet.ts, `whereIs`), and its state. */
    sheet: {
        whereIs(label: string): [number, number, number] | null;
        readonly state: {
            rowsScroll: number;
            forward: string;
            lifted: number;
            chat: string;
        };
    };
}
/**
 * Where the menu a headset shows comes in the order of drawing: over the room, whatever is nearer, and under the
 * visitor's own hands (`HANDS_ORDER`, input.ts), which are drawn after it.
 */
export declare const MENU_ORDER = 30;
export declare function createConsole(controls: Controls, opts: {
    renderer: THREE.WebGLRenderer;
    rig: THREE.Object3D;
    /** Ask for words on the kit's keyboard in the headset (`panels.keyboard.ask`): for a row to type in, and the chat panel. */
    ask?: (o: {
        title: string;
        maxLength?: number;
        multiline?: boolean;
    }) => Promise<string | null>;
    /**
     * Whether a hand is busy with something of the world's (a held blaster being aimed): its palm turned up then
     * doesn't bring the arch up. A hand pressing any of its buttons never does.
     */
    busy?: (hand: "left" | "right") => boolean;
}): XrConsole;
/**
 * The arch and the world's tile on the forearm: each 4.5 cm wide, 1 cm apart. At the 45 cm or so a forearm turned up
 * is from the eyes, that is 5.7° across: the floating arch's 15 cm at 75 cm was 11.4°, a pointing target of the same
 * order as the bar's keys.
 */
export declare const ARM_TILE: {
    readonly width: 0.045;
    readonly gap: 0.01;
};
/**
 * The menu opened on the arm: the same horizontal menu with its bar, at 0.5 of its floating size, 12 cm above the
 * forearm and a fifth of the way to the eyes. Floating, it is 1.0 m wide at about 1.05 m: 51° across. On the arm it is
 * 0.5 m wide at about 0.45 m: 58° across, so its text is a little larger in view than the floating menu's, which was
 * sized to be read on a Quest 3S (SHEET_LOOK; docs/plans/headset-menu.md).
 */
export declare const ARM_MENU: {
    readonly scale: 0.5;
    readonly above: 0.12;
    readonly towardEyes: 0.2;
};
