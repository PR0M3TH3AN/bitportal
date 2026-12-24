/**
 * A card in the crossing chamber, drawn by the client and never the world (docs/backlog/crossing-chamber-card.md; the
 * shape agreed with BitPortal through the orchestrator, 2026-12-09). BitPortal's Airlock asks with it in a headset:
 * where a door leads, the address whole, what to know first, what goes with the visitor, and Go or Back.
 *
 * Three parts, apart: the model (`createCardModel`), which holds what is up, what was pressed and the guard and the
 * countdown, given the time; the layout (`layCard`), which says where everything is from the model and a way to
 * measure words; and the drawing (`drawCard`), which paints a layout in the menu's own look (ui/sheet-look.ts). The
 * chamber (chamber.ts, `crossing.ask`) puts the drawing on a plane in front of the visitor and presses it by ray.
 *
 * What it promises the caller:
 *  - The address is drawn whole: wrapped, broken inside a word where it must be, never ended with an ellipsis.
 *  - No button is pressed sooner than `CARD.guardMs` after the card came up, or after its buttons changed.
 *  - A press resolves the `ask` that is waiting and leaves the card up. With no `ask` waiting it does nothing, and is
 *    never kept for the next.
 *  - At the countdown's end it resolves `{ button: "timeout" }` and does nothing else: the move is the caller's.
 */
import type { PressBox } from "./press-boxes.js";
import type { Measure } from "./menu-drawing.js";
export interface CardLine {
    text: string;
    /** Said as a warning: drawn in the warning colour. */
    warn?: boolean;
}
export interface CardSwitch {
    id: string;
    /** Its words. Where it can't be changed, the reason goes here too. */
    label: string;
    on: boolean;
    enabled?: boolean;
}
export interface CardChoice {
    id: string;
    label: string;
    options: {
        id: string;
        label: string;
        enabled?: boolean;
    }[];
    /** The option chosen now. */
    chosen: string;
}
export interface CardPage {
    id: string;
    label: string;
    lines: CardLine[];
}
export interface CardButton {
    id: string;
    label: string;
    enabled?: boolean;
    /**
     * In a headset only a press on the button itself is one: a card's buttons decide where somebody goes and what they
     * agree to. `false` for a harmless one ("Back"): a press just beside it is its press too.
     */
    careful?: boolean;
}
export interface CrossingCard {
    /** Where the door leads. */
    title: string;
    /** Its address, drawn whole. */
    address: string;
    lines?: CardLine[];
    switches?: CardSwitch[];
    /** Choices of one ("Go as"). */
    choices?: CardChoice[];
    /** Further pages ("More about this place"), each opened from a row and closed by Back. */
    pages?: CardPage[];
    /** One to three. Any more are left off. */
    buttons: CardButton[];
    /** The one button drawn first, as the way on. */
    lead?: string;
    /** Seconds: "Continuing in N…", with Cancel. At 0 the `ask` waiting resolves "timeout". */
    countdown?: number;
    /** Each switch or choice pressed: what they all are now. */
    onChange?(now: {
        switches: Record<string, boolean>;
        choices: Record<string, string>;
    }): void;
}
export interface CrossingAnswer {
    /** A button's id; "cancel" (the countdown's Cancel); or "timeout" (the countdown reached 0). */
    button: string;
    switches: Record<string, boolean>;
    choices: Record<string, string>;
}
/** Everything as drawn, for a trial (`crossing.read`). */
export interface CardRead {
    title: string;
    address: string;
    lines: CardLine[];
    switches: {
        id: string;
        label: string;
        on: boolean;
        enabled: boolean;
    }[];
    choices: {
        id: string;
        label: string;
        chosen: string;
        options: {
            id: string;
            label: string;
            enabled: boolean;
        }[];
    }[];
    buttons: {
        id: string;
        label: string;
        enabled: boolean;
        lead: boolean;
        careful: boolean;
    }[];
    pages: {
        id: string;
        label: string;
    }[];
    /** The page open, or null for the card itself. */
    page: string | null;
    /** The open page's own lines, as drawn (`lines` stays the card's); none while the card itself is up. */
    pageLines: CardLine[];
    /** Whole seconds left on the countdown, or null where none runs. */
    countdown: number | null;
    /** The Stop button's words while a known world goes straight through, or null. */
    stop: string | null;
    /** Whether an `ask` is waiting for a press. */
    asking: boolean;
    /** Whether the guard still holds its buttons. */
    guarded: boolean;
}
export declare const CARD: {
    /** No button is pressed sooner than this after the card comes up, or after its buttons change. */
    readonly guardMs: 900;
    /** The most buttons a card has. */
    readonly buttons: 3;
    /** The card's width in the menu's CSS pixels, and the most it is tall before what is on it scrolls. */
    readonly width: 560;
    readonly most: 640;
    readonly pad: 18;
    readonly gap: 10;
    readonly row: 44;
    readonly button: 48;
};
/** A card as the kit draws it: its own copy, the buttons cut to three, each choice's chosen one of its options. */
export declare function cleanCard(c: CrossingCard): CrossingCard;
/** What can be pressed on the card, by name: as `layCard` names its boxes, and as `CardModel.press` takes them. */
export type CardTarget = `button:${string}` | `switch:${string}` | `option:${string}` | `page:${string}` | "back" | "cancel" | "stop";
export interface CardModel {
    /** Whether a card, or Stop, is up. */
    readonly up: boolean;
    /** Bumped by everything that changes what is drawn. */
    readonly version: number;
    /** The card, cleaned, or null. */
    readonly card: CrossingCard | null;
    readonly page: string | null;
    readonly stopLabel: string | null;
    /** Put a card up (or redraw the one up, as `update` does) and wait for a press. */
    ask(card: CrossingCard, now: number): Promise<CrossingAnswer>;
    /** Redraw what is up in place: lines, switches, choices, buttons, the countdown. Buttons changed start the guard again. */
    update(part: Partial<CrossingCard>, now: number): void;
    /** Only a Stop button, while a known world goes straight through: resolves when it is pressed. */
    stop(label: string | undefined, now: number): Promise<void>;
    /** Open a page, or (null) go back to the card. Opening one stops the countdown. */
    openPage(id: string | null): void;
    /** Press something: true where it did something. */
    press(target: string, now: number): boolean;
    /** Each frame: the countdown. */
    tick(now: number): void;
    /** Take the card down. What was waiting is never answered. */
    dismiss(): void;
    read(now: number): CardRead | null;
}
export declare function createCardModel(): CardModel;
/** A thing on the card, in the card's CSS pixels: from the card's top, or (`scrolls`) from the top of what scrolls. */
export interface CardBox {
    /** What pressing it does (a `CardTarget`), or what it is: "title", "address", "line", "label", "count". */
    id: string;
    kind: "title" | "address" | "line" | "label" | "switch" | "option" | "page" | "back" | "count" | "cancel" | "button" | "stop";
    x: number;
    y: number;
    w: number;
    h: number;
    lines: string[];
    warn?: boolean;
    on?: boolean;
    enabled?: boolean;
    lead?: boolean;
    careful?: boolean;
    scrolls: boolean;
}
export interface CardLayout {
    width: number;
    height: number;
    /** Where what scrolls is shown, and how tall it all is. */
    view: {
        y: number;
        h: number;
    };
    content: number;
    boxes: CardBox[];
}
/**
 * How much larger the address is than the card's words: the one line a visitor reads letter by letter, where
 * look-alikes in mono at the card's distance are a real risk (about 15 px, 0.64° in a Quest 3S at 1.05 m; the
 * orchestrator, 2026-12-09). One more wrapped line is a small price.
 */
export declare const ADDRESS = 1.15;
/** The card's fonts, by part. */
export declare const cardFont: (part: "title" | "address" | "text" | "label" | "button", scale?: number) => string;
/**
 * Words wrapped to `width`, never cut: at spaces where they can be, and inside a word that is wider than the line
 * on its own, after a "/", ".", "?", "&" or "=" where there is one, else anywhere. Every letter is kept. Never after
 * a "-": a line ending in one reads as a wrap hyphen, and "the-long-hall-of-" / "pictures" as "ofpictures". Where a
 * break would fall just after one, it moves before it, so the next line starts with the hyphen.
 */
export declare function wrapWhole(measure: Measure, text: string, f: string, width: number): string[];
/** Where everything on the card (or its open page, or Stop) is. */
export declare function layCard(m: Pick<CardModel, "card" | "page" | "stopLabel">, countdown: number | null, measure: Measure): CardLayout;
/** Everything on the card that can be pressed as it is scrolled now, where `cardAt` finds it (menu-aim.ts). */
export declare function cardPresses(L: CardLayout, scroll: number): PressBox[];
/** What is at (x, y) on the card, in its CSS pixels, with what scrolls scrolled by `scroll`: a target, "pane", or null. */
export declare function cardAt(L: CardLayout, x: number, y: number, scroll: number): string | null;
type G = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
export interface CardDrawOptions {
    scale: number;
    accent: string;
    ink: string;
    glass: string;
    warn: string;
    hot?: string | null;
    scroll?: number;
}
/** Paint a laid-out card onto `g`, at `o.scale`, in the menu's look. */
export declare function drawCard(g: G, L: CardLayout, o: CardDrawOptions): void;
export {};
