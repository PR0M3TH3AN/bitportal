/**
 * The chamber: the small round room a visitor leaves from and arrives in.
 *
 * Going from one world to another means leaving one website for another, and
 * a browser shows flat pages in between: the Airlock, then the new world's
 * own page. Nothing a world draws can change that. What it can do is make the
 * two ends of the trip the same place. Walls rise round the visitor as they
 * leave; they arrive standing in the same room, and its doors open onto the
 * new world once that world is ready. Whatever was loading is behind the doors.
 *
 * **It is scenery, and proves nothing.** The world a visitor is in draws it,
 * so a dishonest world could draw it any way it liked. The check on where a
 * door really leads is the Airlock, which is the visitor's own page and which
 * no world can draw. So a world's chamber never asks for anything, never says
 * "verified", and has nothing in it to press (protocol/02-doors.md).
 *
 * **The client's own chamber can hold the Airlock's card.** Where the page is
 * the visitor's own client (BitPortal's room, its `/go/`), the Airlock itself
 * asks in the chamber, in a headset, with no flat moment: `crossing.ask(card)`
 * (crossing-card.ts), `crossing.stop()` while a known world goes straight
 * through. A world's page never calls them: there they would be a world
 * pretending to be an Airlock.
 *
 *   const crossing = createCrossing({ scene, camera, accent });
 *   crossing.arrive({ title, ready: worldLoaded, hold: () => waitingToEnterVr });
 *   await crossing.leave({ title: "The Grove", address: "grove.example" }); portal.go(...);
 *   // each frame: crossing.update(t, dt)
 *   // a client's Airlock in a headset (docs/backlog/crossing-chamber-card.md):
 *   const answer = await crossing.ask({ title, address, lines, switches, choices, pages, buttons, lead, countdown });
 *   // and route its presses as the console's: const hit = crossing.pick(raycaster); crossing.aim(hit); crossing.press(hit)
 */
import * as THREE from "three";
import { type CardRead, type CrossingAnswer, type CrossingCard } from "./crossing-card.js";
import type { DoorSurface } from "./portal-threshold.js";
/**
 * While a card or Stop is up (docs/backlog/crossing-keeps-them-in.md; the owner's Quest, 2026-12-09): the head is
 * kept this far inside the wall whatever moves the visitor, and the card swings round to where they look once they
 * have turned further than `followPast` from it, easing at `ease` per second.
 */
export declare const CROSSING_HOLD: {
    readonly inside: number;
    readonly followPast: number;
    readonly ease: 4;
    readonly away: 1.05;
};
/**
 * Where the room is drawn in a frame: after everything else. It stands round
 * the visitor wherever they happen to be, which may be half inside a bench,
 * a wall or another person. Drawn in its turn it would have those poking
 * through its walls and standing in its floor. So it is drawn last, on a
 * cleared depth: whatever is inside its walls, or behind them, is painted
 * over, and its own parts still hide each other as they should.
 *
 * That alone covers what a world draws solid. What it draws see-through (a
 * doorway's field of light, a glow, a lamp's beam, a pane) is drawn later in
 * a frame than anything solid, whatever its turn, so a doorway the room came
 * up round showed through the walls from inside. So the room also shuts those
 * out, wherever it is in the view (`shutOut`, below).
 */
export declare const CHAMBER_ORDER = 10000;
/**
 * What the crossing's card draws, and what the room's sign over the doors says with it: during Stop alone the card
 * has no address, and the sign has it.
 */
export interface CrossingRead extends CardRead {
    sign: {
        title: string;
        address: string;
        note: string;
    };
}
export interface Chamber {
    group: THREE.Group;
    /** How far the doors are open: 0 shut, 1 open. */
    door: number;
    /** How much of the room is there: 0 nothing, 1 all of it. The walls rise from the floor. */
    presence: number;
    /**
     * What the sign over the doors says: where the door leads (the larger), its address, and a note. The address is
     * drawn whole, wrapped onto further lines where it is long.
     */
    say(lines: string[]): void;
    /** What the sign says now, as last given to `say`. */
    readonly saying: readonly string[];
    tick(t: number): void;
    dispose(): void;
}
/** The sign's sizes: its canvas, the room for words across it, and the sizes words are drawn at, the smallest still read across the room. */
export declare const SIGN: {
    readonly w: 1024;
    readonly h: 384;
    readonly across: 944;
    readonly pad: 22;
    readonly title: readonly [84, 72, 60];
    readonly address: readonly [52, 46, 40, 34, 30];
    readonly note: 40;
};
/** One line on the sign: its words, size, weight and how strongly drawn, and the middle of its line from the top. */
export interface SignRow {
    text: string;
    px: number;
    bold: boolean;
    alpha: number;
    y: number;
}
/**
 * Lay the sign over the doors: where the door leads (`lines[0]`), its address (`lines[1]`) and a note (`lines[2]`).
 * Each is wrapped whole onto as many lines as it needs, never cut and never squeezed sideways; the largest sizes that
 * fit are taken, the address no smaller than SIGN.address's last. The note goes first where there is no room for it;
 * past that (a very long address), its lines come closer together, every one of them still there.
 */
export declare function laySign(measure: (text: string, font: string) => number, lines: readonly string[]): SignRow[];
/** The room itself, standing at its group's origin with its doors towards -Z. */
export declare function createChamber(accent: THREE.ColorRepresentation, opts?: {
    textColor?: string;
}): Chamber;
export interface CrossingOptions {
    /** Wormhole callers must draw through renderFrame, including while the world is not ready. */
    style?: "chamber" | "wormhole";
    /** Moving streaks are opt-in in a headset. Motion preferences always win. */
    animated?: boolean;
    /** Restore a safe scene and dismiss, or offer recovery while the cover stays opaque. */
    onFailure?: (error: unknown) => void;
    scene: THREE.Scene;
    camera: THREE.Camera;
    accent: THREE.ColorRepresentation;
    textColor?: string;
    /** Whether things may move. Someone who asked for less motion gets the room without its rising and sinking. */
    motion?: () => boolean;
    /**
     * What is the visitor's own and stays in sight inside the room: their hands and controllers (the camera's
     * parent), a console. The room is drawn over everything else; these are drawn after it.
     */
    keep?: THREE.Object3D[];
    /** Show the visitor's controls for an explicit prompt during a hold, never just to warm a scene. */
    showControls?: () => boolean;
    /** The card's colours, as the visitor's menu is drawn (`controls.theme`). Left out, the kit's own. */
    look?: () => {
        accent: string;
        ink: string;
        glass: string;
        warn: string;
    };
    /** The headset's session, for the thumbsticks that scroll the card while a ray rests on it. */
    session?: () => XRSession | null | undefined;
}
export interface ArriveOptions {
    /** Wormhole only. Every view of the destination has drawn once, still concealed. */
    onPrepared?: () => void;
    /** For scenes whose own readiness depends on drawing. Never releases the hold. */
    probeWhileHeld?: boolean;
    /** This world's name, for the sign. */
    title: string;
    /** This world's own address, for the line under it. */
    address?: string;
    /** Settles when the world is ready to be seen. The doors stay shut until then. */
    ready?: Promise<unknown>;
    /** Keep the doors shut while this is true: until the visitor has put the headset view back on, say. */
    hold?: () => boolean;
}
export type CrossingState = "none" | "arriving" | "opening" | "leaving" | "shut";
export interface Crossing {
    /** Reversible near-plane guard only. Cannot initiate a trip. */
    preview(decision: {
        cover: boolean;
        mix?: number;
        contact?: {
            side: number;
        };
    }, surface?: DoorSurface): void;
    /** Immediate protection before starting work on a local swap or departure. */
    coverNow(): void;
    frameMode(): "world" | "cover" | "reveal";
    /** Draw once, last, for the whole frame. drawWorld must draw the scene synchronously. */
    renderFrame(renderer: THREE.WebGLRenderer, drawWorld: () => void): void;
    warm(renderer: THREE.WebGLRenderer): void;
    readonly state: CrossingState;
    /** Begin the visit inside the room. It opens when the world is ready, and then goes. */
    arrive(opts: ArriveOptions): void;
    /**
     * Bring the room up round the visitor, with where they are going over the
     * doors. Resolves when it is shut: leave then. The address shown is this
     * world's word for it; the visitor's Airlock shows the real one next.
     */
    leave(opts: {
        title: string;
        address?: string;
    }): Promise<void>;
    /** May the visitor's head be here? While the room is shut round them, only inside it. */
    allows(x: number, z: number): boolean;
    /** Each frame. */
    update(t: number, dt: number): void;
    /**
     * The client's Airlock only (never a world's page): put the card up in the chamber, bringing the room up round the
     * visitor if it isn't, or redraw the card that is up, and wait for a press. A press answers it and leaves the card
     * up; a press with nothing waiting does nothing. At the countdown's end it answers "timeout" and does nothing more.
     */
    ask(card: CrossingCard): Promise<CrossingAnswer>;
    /** Redraw the card that is up in place: its lines, switches, choices, buttons or countdown. */
    update(part: Partial<CrossingCard>): void;
    /** Only a Stop button, while a known world goes straight through: resolves when it is pressed. */
    stop(label?: string): Promise<void>;
    /** Open one of the card's pages, or (null) go back to the card. */
    page(id: string | null): void;
    /**
     * Take the card down, and open the room round the visitor again, as on arriving: for Back, where they stay in this
     * world. Going on, don't: the card goes with the page.
     */
    dismiss(): void;
    /** Everything on the card as drawn, or null: for trials. */
    read(): CrossingRead | null;
    /** What this ray points at on the card ("card:<what>"), or null. Ask it before anything else: the card is in front. */
    pick(raycaster: THREE.Raycaster): string | null;
    aim(hit: string | null): void;
    /** Press what `pick` said: true where it did something. */
    press(hit: string): boolean;
    /** Whether a ray rests on the card: its sticks scroll it, and don't walk or turn the visitor. */
    readonly holding: boolean;
    /**
     * Scroll the card by this many of its pixels (down is positive), where it is longer than it can show: a wheel turned
     * over it on a flat screen. False where there was nothing to scroll.
     */
    scrollBy(px: number): boolean;
    /**
     * A ray's trigger pressed on the card: from here until `dragEnd`, moving that ray up or down along the card drags
     * what scrolls with it (`dragMove` each frame). `hand` tells two rays apart. True where it began on the card.
     */
    dragStart(hand: number, raycaster: THREE.Raycaster): boolean;
    dragMove(hand: number, raycaster: THREE.Raycaster): void;
    /** The trigger let go: true where the ray dragged, so the release is no press. */
    dragEnd(hand: number): boolean;
    /** For tests: where the middle of something on the card is in the world ("button:go", "switch:mic"), or null. */
    whereIs(target: string): [number, number, number] | null;
    /**
     * For tests: the card's middle and size in metres, how far it stands from the visitor's eyes, and how far it is
     * scrolled of how far it can be (its pixels); null while down.
     */
    cardPlace(): {
        at: [number, number, number];
        size: [number, number];
        away: number;
        scroll: number;
        scrollsTo: number;
    } | null;
    dispose(): void;
}
export declare function createCrossing(o: CrossingOptions): Crossing;
