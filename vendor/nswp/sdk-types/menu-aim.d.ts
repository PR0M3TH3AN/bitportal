/**
 * Pointing at the kit's menus in a headset, the whole of it, for any page (docs/backlog/what-you-can-touch.md): which
 * button a hand means, what is lit, and the short line and dot that say so. The owner, 2026-12-23: "I still can't see a
 * consistent context aware pointer. Some menus I still need to hunt around for buttons."
 *
 * - **On a button:** it is lit, the dot on it is large, and the hand feels one light tick as it arrives.
 * - **On an empty place of a menu:** the dot is small and quiet. A press just beside a button (`MENU_AIM.beside`) is that
 *   button's: the nearest one, and none where two are as near. Never one that leaves, deletes or pays (`carefulRow`):
 *   those are pressed on themselves.
 * - **Near an open menu** (`MENU_AIM.near` round its edge): a faint line, and the dot on the edge nearest to where the
 *   hand points, so it always shows which way to go. With no menu, keyboard or card open there is none of this.
 * - **With both hands up,** the one on something to press has it, whichever that is: a hand that hangs, and points at the
 *   floor, never keeps the other from being asked. With both on something, it stays with the hand that has it until the
 *   other presses, or is clearly moved there (`LEAD_HAND`): a hand's own sway is no such move, and nor is walking.
 * - **The word More on a line just said** hangs low in view and in front of the room, so it gives way: a door, a panel's
 *   button or a thing of the world's behind it is what the hand is on. The floor behind it is not.
 *
 * Every menu of the kit says where its pressable things are (`boards()`), and nothing else here knows any of them, so a
 * new one is a new `boards()` and no page changes. A page does this each frame in a headset, and the same `pick` where a
 * trigger is let go, so what was lit is what is pressed. The keyboard's keys are pressed as the trigger goes down.
 * What came up while the trigger was held isn't pressed by letting it go: a menu, another page of it, a row (`up`).
 *
 *   const menus = createMenuAim(scene, { console: xrConsole, panels, crossing, tick: (hand) => input.pulse(hand, ...MENU_AIM.tick) });
 *   const seen = menus.update(dt, camera, hands, { ray, world });   // hands: the lead first (`createLeadHand`)
 *   if (menus.down(raycaster, hand)) return;                        // on `selectstart`: a key of the keyboard, typed now
 *   if (menus.up(raycaster, hand)) return;                          // on `select`: that press was the keyboard's, or is nobody's
 *   const on = menus.pick(raycaster); if (on) menus.press(on);      // and else, before anything of the world's
 *   menus.drop(hand);                                               // on `selectend`, whatever came of it
 */
import * as THREE from "three";
import type { Keyboard } from "./keyboard.js";
import type { PressBoard, PressBox } from "./press-boxes.js";
import { type PressPointer, type RayHit } from "./press-pointer.js";
export declare const MENU_AIM: {
    /** Degrees off a menu's edge within which the way to it shows, and over how many of them it fades in. */
    readonly near: 15;
    readonly fadesOver: 5;
    /** Degrees beside a button within which a press is still that button's; two whose distances differ by less than `tie` are as near. */
    readonly beside: 1.5;
    readonly tie: 0.2;
    /** The tick as a hand arrives on a button: how strong, and for how many milliseconds; and the least time between two. */
    readonly tick: readonly [0.18, 12];
    readonly apartMs: 50;
    /** And as a key of the keyboard goes down. */
    readonly pressed: readonly [0.5, 20];
    /**
     * How long a hand keeps the line on an empty place of a menu, with the other on a button: longer than an arm's sway off
     * a button and back, or the line hops from hand to hand while both only sway (at 0.4 s, 32 times in 20 s; BitPortal,
     * 2026-12-24). The other's press takes it at once, a clear movement as it arrives.
     */
    readonly keepsS: 1.5;
    /** A hand clearly moved has arrived, and takes the line, once it turns by less than this, in degrees a second. */
    readonly arrives: 25;
};
type AimRect = {
    x: number;
    y: number;
    w: number;
    h: number;
};
/** A point of the board, in its units, in the room. */
export declare function boardPoint(b: PressBoard, x: number, y: number, into: THREE.Vector3): THREE.Vector3;
/**
 * How far outside a rectangle of the board a ray points, in degrees, and the point of its edge that is nearest as the
 * hand sees it (into `into`). Along each side the angle has one least place, found outright: nothing is searched for.
 */
export declare function offEdge(b: PressBoard, r: AimRect, ray: THREE.Ray, into: THREE.Vector3): number;
/**
 * The button meant by a ray that is on none, by pointing just beside it: the nearest within `MENU_AIM.beside`, on the
 * board the ray is on where it is on one. Null where two are as near, and where the nearest is a careful one. A point
 * just inside it goes into `into`.
 */
export declare function besideButton(boards: readonly PressBoard[], ray: THREE.Ray, into: THREE.Vector3): PressBox | null;
/** What a hand is on, of the kit's: which of them, what its own `pick` says, and whether a press there does something. */
export interface MenuOn {
    of: "card" | "menu" | "panel" | "own";
    id: string;
    /** For a panel of the page's own: which. */
    own?: Aimable;
    button: boolean;
}
/** Anything of the kit's that a ray points at: each says what it is on, lights it, takes its press, and lists its things. */
export interface Aimable {
    pick(raycaster: THREE.Raycaster): string | null;
    aim(hit: string | null): void;
    press(hit: string): unknown;
    boards(): PressBoard[];
    /** Which menu is up, and on which page, for one that has several; "" with none up. Not what is drawn on it. */
    readonly onPage?: string;
    /** Told each frame a hand points beside a menu that is up, and is shown the way to it. */
    pointedBeside?(raycaster: THREE.Raycaster): void;
}
/** What a page hands over: whichever of these it has. The front one is asked first: the card, the keyboard, the menu, the panels. */
export interface AimedMenus {
    /** The crossing's card (chamber.ts). While it is up it is the only one. */
    crossing?: Aimable;
    /** The console, on the arm or in front (console.ts). */
    console?: Aimable;
    /** The panels, with their keyboard and library (panels.ts). */
    panels?: Aimable & {
        keyboard: {
            pick(raycaster: THREE.Raycaster): string | null;
        } & Partial<Pick<Keyboard, "aim" | "down" | "up" | "drop">>;
    };
    /**
     * Panels of the page's own that are up: a palette, a cockpit's dash. Before the kit's hanging panels, behind its menu.
     * The same object for a panel each time: a new one is a panel that has just come (`MenuAim.up`).
     */
    own?: () => readonly Aimable[];
    /** True while only the keyboard may be pointed at (one docked over a menu being typed into). */
    typing?: () => boolean;
    /** The light tick as a hand arrives on a button: `(hand) => input.pulse(hand, ...MENU_AIM.tick)`. */
    tick?: (hand: number) => void;
    /** The firmer one as a key goes down: `(hand) => input.pulse(hand, ...MENU_AIM.pressed)`. */
    pressed?: (hand: number) => void;
}
export interface AimingHand {
    hand: number;
    side?: XRHandedness | "";
    /** Its trigger is down. */
    down: boolean;
}
export interface MenuAimFrame {
    /** Point a raycaster where this hand points, and hand it over. */
    ray(hand: number): THREE.Raycaster;
    /**
     * What this hand is on in the world, asked only where it is on nothing of the kit's; null for nothing. With `hit`, the
     * line and dot show there (`pointsTo` is the kit's rule for when); without, the hand is only taken as the one that
     * points. `what: "floor"` is the least of all: that is where a hand points that hangs, so anything else comes before it.
     * Both hands may be asked in one frame, so act on the answer of the one that has it (`MenuSeen.hand`) afterwards.
     */
    world?(hand: number): {
        hit?: RayHit | null;
        what: string;
    } | null;
    /** Whether the line and dot may show from this hand now: false for one with a guide or a mark of its own. */
    shows?(hand: number, on: MenuOn | null): boolean;
}
export interface MenuSeen {
    /** The hand that has it: whose target is lit, or null. */
    hand: number | null;
    /** What of the kit's it is on. */
    on: MenuOn | null;
    /** What of the world's, as `world` said it. */
    what: string | null;
    /** What the line and dot say: on a button, on an empty place, or the way to a menu near by. Null: they aren't there. */
    says: "button" | "empty" | "near" | null;
}
export interface MenuAim {
    readonly pointer: PressPointer;
    /** What this ray is on of the kit's, or the button just beside it. The ray is left as it was. */
    pick(raycaster: THREE.Raycaster): MenuOn | null;
    press(on: MenuOn): void;
    /** This hand's trigger went down. True where that is the keyboard's: the key there is pressed now, and this press is nobody else's. */
    down(raycaster: THREE.Raycaster, hand: number): boolean;
    /**
     * It was let go, as a press. True where that press is nobody else's: it began on the keyboard, or it is let go on what
     * wasn't there as it began (a menu since opened, another page of it, a row or a panel that came), or on what has come to
     * mean something else since (`PressBox.means`: "Join them", now "Leave"). Where it began otherwise doesn't matter, nor a
     * count that has changed in its words.
     */
    up(raycaster: THREE.Raycaster, hand: number): boolean;
    /** It ended, with or without a press. */
    drop(hand: number): void;
    /** Each frame in a headset: lights what is pointed at, ticks, and draws the line and dot. `hands`: the lead first, which has it where both are on the floor or on nothing. */
    update(dt: number, camera: THREE.Camera, hands: readonly AimingHand[], frame: MenuAimFrame): MenuSeen;
    /** Everything of the kit's that can be pressed now, the front one first. */
    boards(): PressBoard[];
    /** Out of the headset: nothing is drawn. */
    hide(): void;
    dispose(): void;
}
export declare function holdHands(aim: MenuAim | null): void;
export declare function createMenuAim(parent: THREE.Object3D, o: AimedMenus): MenuAim;
export {};
