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
 *  - What a page opens ("show:<section>") while no wrist is up waits at the wrist, with a line that says so, and is there
 *    as one comes up (`ON_THE_WRIST`). With a wrist up it is on that arm at once.
 *  - While the other hand holds its trigger on the menu, the menu stands still, a second at the most.
 *  - A field of it is written in where it is, on the arm, with the keys on its lower part (key-sheet.ts). The arm lowered, it
 *    is out of sight and ends nothing: raised again, it goes on in the same place. Only where no arm wears it does it come
 *    before the eyes for that.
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
import type { AskWords } from "./menu-press.js";
import { type SheetMenu, type SliderGrab } from "./console-sheet.js";
import { type Controls, type PanelAnswer, type PanelAsk } from "./ui/model.js";
import type { PressBoard } from "./press-boxes.js";
export interface XrConsole {
    readonly gameAnchor?: THREE.Group;
    /** For opt-in wrist workspaces only. Grab immediately after pick. */
    readonly workspaceSurface?: THREE.Mesh | null;
    /** Visible sheet and panel bounds for an editor aim guide. Exclude the supporting wrist. */
    guideSheet?(slot: number): Pick<SheetMenu, "surface" | "layout"> | null;
    grabSlider?(hit: string): SliderGrab | null;
    /** Add this to the scene (not to the camera or the rig). */
    group: THREE.Group;
    /** Also while it is out of sight with a lowered arm, a field of it being written in: there again as the arm comes up. */
    readonly open: boolean;
    /** Whether it is out of sight like that now: it takes no press and no stick, and the hands are the world's. */
    readonly lowered: boolean;
    /** The section it shows while open (its id: "your-look", say), or "" while it is put away. */
    readonly section: string;
    /** Which menu is up, BitPortal's or the world's, on which section, and which question of BitLogin's; "" while it is put away (menu-aim.ts). */
    readonly onPage: string;
    /**
     * Opened, it is on the arm that is up, or waits at the wrist for one (`ON_THE_WRIST`). With `"here"` it opens in front of
     * the eyes where no arm is up: for a trial, or a world that means that. It stays there until it is put away or a wrist is
     * turned up for it (a bare hand's with its palm: one that points shows its back). A section that stays on an arm up or down
     * (`keepWrist`, as the Forge's tools do) is on the arm either way, `"here"` or not.
     */
    setOpen(open: boolean, where?: "here"): void;
    /**
     * Ask for words on the menu itself, while it is open: over the lower part of your own panel where the tab is one, else
     * under the rows of the tab that is up. For a row whose press asks something. The menu stays on the arm that wears it, and
     * the answer says what ended the writing (`PanelAnswer`). Null, not a promise, while the menu is put away or the page has no
     * keyboard: ask with `panels.keyboard.ask` then, which stands in the room.
     */
    ask(o: PanelAsk): Promise<PanelAnswer | null> | null;
    /** What this ray points at on the console: a name to hand to aim() and press(), or null. */
    pick(raycaster: THREE.Raycaster): string | null;
    /**
     * A ray points just beside the open menu, and the way to it is shown (menu-aim.ts): the hand it comes from is still
     * using the menu, if it was on it a moment ago, and doesn't take it to its own arm.
     */
    pointedBeside(raycaster: THREE.Raycaster): void;
    aim(hit: string | null): void;
    press(hit: string): void;
    /** What of it can be pressed now, and where: the said line's More, the tiles, the open menu (menu-aim.ts). */
    boards(): PressBoard[];
    /** Call every frame. `presenting` is whether a headset session is running. */
    update(dt: number, camera: THREE.Camera, presenting: boolean): void;
    /** What the kit is saying in the headset just now, low in view (said-line.ts), or "". For tests. */
    readonly saying: string;
    /** What it shows right now, in words. For tests. */
    describe(): {
        showing: boolean;
        open: boolean;
        mount: "wrist" | "floating";
        scale: number;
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
        clock: string;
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
    /**
     * For tests: where a thing is in the room, by the words `pressLabelled` takes: "Menu" (the arch), the world's tile by
     * its name, or anything on the open menu (console-sheet.ts, `whereIs`); and the menu's state.
     */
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
    ask?: AskWords;
    /**
     * Whether a hand is busy with something of the world's (a held blaster being aimed): its palm turned up then
     * doesn't bring the arch up. A hand pressing any of its buttons never does.
     */
    localPanel?: (section: string) => import("./ui/model.js").ConsolePanel | undefined;
    busy?: (hand: "left" | "right") => boolean;
    /** Keep a non-modal workspace on the same tracked arm until explicitly dismissed. */
    keepWrist?: (section: string) => boolean;
    /**
     * The boards of your world that people read: a lectern, a search panel, a wall of text. While somebody reads one,
     * what the kit says in a headset comes over its top edge, never over the board, and the first-time hint for the menu on
     * the wrist waits (board-read.ts, arm-hint.ts). The kit's own panels and keyboard count by themselves. Asked ten times
     * a second while something is being said or that hint is still to come, and never else.
     */
    reading?: () => Iterable<THREE.Object3D | null | undefined>;
}): XrConsole;
export { ARM_MENU, ARM_TILE } from "./arm-up.js";
