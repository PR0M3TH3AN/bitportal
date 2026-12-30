/**
 * The menu drawn on a canvas, the same as the flat menu: for a headset, where a page's own elements can't be seen
 * (docs/plans/headset-menu.md). It lays out what the controls hold (`controls.view()`) by the flat menu's own rules,
 * with the flat menu's own measures (`SHEET_LOOK`, ui/sheet-look.ts), and draws it: the sheet (its tabs, its rows in
 * two columns, a card, notes, the strip for a said line, the foot) and the bar of things at hand.
 *
 * Laying out and drawing are apart. `laySheet` and `layBar` say where everything is, from the view and a way to
 * measure words, and nothing else: the gate's test holds them to known numbers without a browser
 * (test/menu-drawing.test.ts), and `trials/headset-menu-same.mjs` holds them to the flat menu as a browser lays it
 * out, tab by tab, within 2 px. `drawSheet` and `drawBar` paint a layout.
 *
 * Lengths are the flat menu's CSS pixels. A caller draws them at any scale (`scale`): a headset's sheet is 1.0 m
 * for the flat menu's 780.
 */
import type { Layer } from "./keys.js";
import { type PressBox } from "./press-boxes.js";
import { type IconName } from "./ui/icons.js";
import { type Controls, type UiCard, type UiItemView, type UiSectionView, type UiView } from "./ui/model.js";
import type { ClockSays } from "./ui/clock.js";
import type { UiPiece } from "@nswp/core";
/** How wide words are, in CSS pixels, in a CSS font (`"500 13px …"`). A browser's canvas measures; a test counts. */
export type Measure = (text: string, font: string) => number;
/** A thing on the menu, where it is, in the flat menu's CSS pixels from the sheet's (or the bar's) own top left. */
export interface MenuBox {
    /** What pressing it does: "tab:<id>", "act:<item id>", "pin", "close", "tabs-left", "tabs-right"; or what it is. */
    id: string;
    /** What it is: "tab", "row", "line", "field", "slider", "file", "swatch", "tile", "card", "from", "note", "said", "pin", "close", "key", "more"; "now" a row that waits (ui/row-now.ts), "nowkey" a button of it. */
    kind: string;
    x: number;
    y: number;
    w: number;
    h: number;
    /** Its words, as drawn: wrapped into lines where it wraps. */
    lines?: string[];
    /** A row's few words under its label (`UiItemView.detail`), as wrapped. */
    detail?: string[];
    item?: UiItemView;
    card?: UiCard;
    /** What a button on a page's own sheet says of itself (`WorldButton`). */
    careful?: boolean;
    off?: boolean;
}
/** The sheet, laid out for one tab. */
export interface SheetLayout {
    local?: import("./ui/model.js").ConsolePanel;
    workspace?: true;
    workspacePanels?: readonly {
        x: number;
        y: number;
        w: number;
        h: number;
    }[];
    width: number;
    /** One size on every tab: what the tallest of them needs, as the flat menu's is (`sizeSheet`, ui/hud.ts). */
    height: number;
    section: UiSectionView | null;
    tabs: MenuBox[];
    /** How far the strip of tabs is slid along, and whether there is more to either side. */
    tabsScroll: number;
    more: {
        left: boolean;
        right: boolean;
    };
    /** Where the list of rows is, and how tall what is in it is (it scrolls inside its room where that is taller). */
    rowsAt: {
        y: number;
        h: number;
    } | null;
    rowsContent: number;
    /** The rows, cards, tiles and the rest, where they are with the list scrolled to its top. */
    rows: MenuBox[];
    note: MenuBox | null;
    said: MenuBox | null;
    /** The strip a said line has, above the foot. */
    says: MenuBox;
    pin: MenuBox | null;
    close: MenuBox;
    /** Being written in: the keys, where the foot was, and the two small buttons over the field. */
    writing?: WritingPlaces;
    /** The field and its keys over the foot of a page's own panel: from where down, how many of its units one of theirs is, and what is there. */
    asks?: {
        y: number;
        by: number;
        L: AskLayout;
    };
}
/** Where the parts of a field being written in are: the keys under it, the small ones over it, its words, and all of the field. */
export interface WritingPlaces {
    keys: MenuBox[];
    buttons: MenuBox[];
    words: MenuPart;
    field: MenuPart;
}
/** A field being written in, in a headset: the menu's own, with the keys under it on the same sheet. */
export interface Writing {
    /** The field: a row's box id ("act:<item id>"), or "chat-write". */
    id: string;
    words: string;
    /** Where the next letter goes, in characters from the start. Left out, at the end. */
    caret?: number;
    /** What the key that ends it says: "Search", "Send", "Save". */
    does: string;
    layer?: Layer;
    /** The pad this field opened on: the way back to it from the signs. */
    pad?: "number" | "color";
    shift?: boolean;
    /** Shift was pressed by hand: the comma and the full stop have their other signs too. */
    byHand?: boolean;
    /** What the page can offer over the field, beside Clear. */
    paste?: boolean;
    system?: boolean;
    /** More than one line: a key for a new one. */
    lines?: boolean;
    /** So many lines of it are shown at the most, and it scrolls from there. Left out, the menu's own four. */
    most?: number;
    /** Somebody is speaking to it. */
    listening?: boolean;
    /** Nothing here can turn speech into words: Speak is dim, in its place, and says so when it is pressed. */
    deaf?: boolean;
    /** A line in place of what the field is for, while it matters more: "The room can't hear you now." */
    says?: string;
    /** The keys the hands are on. */
    aimed?: readonly string[];
}
export declare function writeWith(how: typeof import("./menu-writing.js")): void;
/** The same, for whoever holds a field that is written in. */
export declare const menuWriting: () => typeof import("./menu-writing.js");
export declare const S: 13;
export declare const LH: 1.35;
/**
 * The world's skin for the piece being laid out or drawn now (ui/skin.ts): how round, the type, how heavy the icons,
 * and its size. Set at the start of each lay and draw (`useSkin`), as the flat HUD sets its variables.
 */
export declare let skinNow: {
    roundness: number;
    font: string;
    iconWeight: number;
    size: number;
    typed: boolean;
};
/** Take a piece's skin from the view, and give its colours (each readable on its glass), the theme's where it has none. */
export declare function useSkin(view: UiView, piece: UiPiece): {
    accent: string;
    ink: string;
    glass: string;
    warn: string;
};
/**
 * A world's type is drawn at least semi-bold in a headset: the system's mono, narrow and serif faces are thinner than
 * the kit's, and thin strokes on a canvas seen through a headset lose their contrast (measured on a pale console in
 * the made-up Quest 3: 2.7 to 1 at the regular weight, against 8.7 for the kit's own type).
 */
export declare const font: (scale: number, size?: number, weight?: number, mono?: boolean) => string;
/** Words wrapped into lines no wider than `width`, at spaces, as a browser does where nothing says otherwise. */
export declare function wrapWords(measure: Measure, text: string, f: string, width: number): string[];
/**
 * How each kind of row is laid out: across the whole width, or in a column (`half`), or one of a run laid side by
 * side. A kind added to ui/model.ts fails the type check here until it is drawn (and in ui/hud.ts, `kindLaid`).
 */
export declare function kindLaid(item: UiItemView): "half" | "full" | "run";
export interface LayOptions {
    measure: Measure;
    /** The sheet's width: `SHEET_LOOK.sheet.wide` (two columns, a desk's) or `.narrow` (one column, a phone's). */
    width?: number;
    /** The most the sheet may be tall, in CSS pixels. */
    most?: number;
    /** The world's name, for the line under a row that sends something to it. */
    title?: string;
    /** How far the strip of tabs was slid along before (from its start, 0, where left out). */
    tabsScroll?: number;
    /**
     * Bring the open tab into sight, as the flat menu does when a tab is chosen or the menu comes up: from where the
     * strip was, slid only as far as it takes, clear of the arrows. Left out, so; false keeps it where it was.
     */
    bring?: boolean;
    /**
     * Whether the bar is shown, and with it the foot's "Keep this tab on your bar": as at a desk, only where the
     * world's presence is "full" (a quiet world, a game, keeps the bar away). Left out, so.
     */
    bar?: boolean;
    /**
     * The line said just now, as the flat sheet's strip shows it (its newest), or nothing. The strip is as tall as the
     * line wraps, to four lines (`line-clamp: 4` in ui/hud.ts), and the rows give it the room, as the flat sheet's do:
     * the sheet's own height is still found with the strip one line high, so it stays the size it was as lines come
     * and go. Left out, the strip is one line high.
     */
    says?: string;
    /**
     * The line said has the rest of its words behind More, not yet pressed: the strip is pressable, as `says-more`
     * (`sheetAt`, `boxAt`), and a press shows the rest in place (`said:more`). Opened, `says` is the whole, and the strip
     * takes the room it wraps to, as the flat strip's does.
     */
    saysMore?: boolean;
    /** One of this tab's fields is being written in: the list ends with it, and the keys take the foot's place. */
    writing?: Writing;
}
/** The most lines a said line takes in the sheet's strip, as the flat strip's `line-clamp`. */
export declare const SAYS_MOST_LINES = 4;
export declare function laySheet(view: UiView, sectionId: string, o: LayOptions): SheetLayout;
/** The bar laid out: the place's own keys, then the tabs kept on it, as at a desk. */
/**
 * The headset's bar: what is in the hand (`lead`: Fire, Reload) first, while something that does something is held
 * (the owner, 2026-12-09: "The dart guns reload also seems missing from the buttons"; the orchestrator: "Fire and
 * Reload leading the headset bar while something is held"). At a desk the place's own first keys lead, and the number
 * keys say so; in a headset there is no keyboard to press them on, so while the held keys lead their numbers are left
 * off rather than shown out of order. Nothing held, the bar is the desk's.
 */
export declare function headsetBar(view: UiView): UiView;
export declare function layBar(view: UiView, o: {
    measure: Measure;
}): {
    width: number;
    height: number;
    keys: MenuBox[];
    theirs: number | null;
};
/**
 * Where tabs are shown along the strip as it is slid (ui/tabs-whole.ts): only whole ones, clear of the arrows. A tab
 * half under an arrow is neither drawn nor offered until the strip is slid on (BitPortal's 18th tab, Lists, 2026-12-09;
 * its stranger walk, 2026-12-16: "Pe…" by the arrow read as broken). Whole, its middle is half a tab clear of the arrow,
 * so a press aimed there, wobbling as a hand does, lands on the tab.
 */
export declare function tabsBand(L: Pick<SheetLayout, "tabs" | "tabsScroll" | "width" | "more">): {
    from: number;
    to: number;
};
/**
 * Where a pressable thing is on the sheet just now, by its id: with the strip of tabs and the list as they are slid.
 * Null where it isn't on the sheet, or is slid out of sight.
 */
export declare function boxAt(L: SheetLayout, id: string, rowsScroll: number): MenuBox | null;
/** How the menu is drawn: its scale, its glass, what is pointed at, and what has come forward off it. */
export interface DrawOptions {
    /** Canvas pixels to each of the flat menu's CSS pixels. */
    scale: number;
    /** The glass's fill: darker than a desk's, since nothing is blurred behind it in a headset. */
    glass?: number;
    /** What is pointed at: lit, as the flat menu lights what is under the mouse. */
    hot?: string | null;
    /** What has come forward off the sheet: its place is left an empty slot, so its words aren't seen twice. */
    hollow?: string | null;
    /** How far the list of rows is scrolled. */
    rowsScroll?: number;
    /** Pictures for tiles and a thing's card, by item id or "card". */
    picture?: (id: string) => CanvasImageSource | null;
    /** The field being written in, as it was laid out with. */
    writing?: Writing;
    /** Only this part of it, in the flat menu's pixels, on a canvas the part's size times the scale: one row, not the sheet. */
    part?: MenuPart;
}
/** A part of the sheet or the bar, in the flat menu's CSS pixels. */
export interface MenuPart {
    x: number;
    y: number;
    w: number;
    h: number;
}
/** Whether a thing, or its light a little outside it, is in the part that is drawn. */
export declare const inPart: (o: DrawOptions, b: MenuPart, dx?: number, dy?: number) => boolean;
export type G = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
export declare function iconAt(g: G, name: IconName | null, x: number, y: number, size: number, color: string): void;
export declare const corners: (r: number | readonly number[]) => number[];
/**
 * The light on what a hand points at (`LOOK.aimed`), over its own fill and edge and under its words. Its line keeps
 * inside the thing: come forward, a thing is cut out along its edge (console-sheet.ts).
 */
export declare function lightAimed(g: G, box: Paint["box"], ink: Paint["ink"], b: {
    x: number;
    y: number;
    w: number;
    h: number;
}, r: number | readonly number[], fill?: number): void;
/**
 * How dense the ground under it all is. Written on, it lets nothing through: in a headset light is added up as light, and
 * a twentieth of a white wall or a lit sign behind it is a grey one can read through the words.
 */
export declare const groundOf: (o: DrawOptions) => number;
/** Paint a laid-out sheet onto `g`, at `o.scale`. The canvas is the layout's size times the scale. */
/** The clock's plate (ui/clock.ts), in the flat menu's pixels. */
export interface ClockLayout {
    width: number;
    height: number;
    day: {
        words: string;
        font: number;
        x: number;
    };
    time: {
        words: string;
        font: number;
        x: number;
    };
}
export declare function layClock(view: UiView, says: ClockSays, measure: Measure): ClockLayout;
/** Draw it, `at` so many of the canvas's own pixels in from its top left. */
export declare function drawClock(g: G, view: UiView, L: ClockLayout, o: {
    scale: number;
    glass?: number;
    at?: readonly [number, number];
}): void;
export declare function drawSheet(g: G, view: UiView, L: SheetLayout, o: DrawOptions): void;
export interface Paint {
    acc(a: number): string;
    ink(a: number): string;
    glass(a: number): string;
    warn(a: number): string;
    box(x: number, y: number, w: number, h: number, r: number | readonly number[]): void;
    textAt(words: string, x: number, y: number, f: string, color: string, middle?: boolean): void;
    scale: number;
}
/** Paint a laid-out bar onto `g`, at `o.scale`. */
export declare function drawBar(g: G, view: UiView, L: ReturnType<typeof layBar>, o: DrawOptions & {
    open?: string | null;
}): void;
export interface MenuDrawingOptions {
    /** The sheet's width: two columns (`SHEET_LOOK.sheet.wide`) or one (`.narrow`, on the wrist). */
    width?: number;
    /** Canvas pixels to each of the flat menu's CSS pixels. */
    scale?: number;
    /** The glass's fill. */
    glass?: number;
    /** The most the sheet may be tall. */
    most?: number;
    /** Whether it can be seen just now: nothing is drawn that nobody sees. */
    shown?: () => boolean;
    /** Local XR console only. Never draw a world's workspace on a client tab. */
    localPanel?: (section: string) => import("./ui/model.js").ConsolePanel | undefined;
    workspace?: boolean;
    /**
     * What is pointed at is shown by the caller, over the pictures (console-sheet.ts): they stay as they are while a hand
     * goes from row to row. A world's workspace still draws its own.
     */
    aimedApart?: boolean;
    /** Told each time a picture has been drawn anew. */
    painted?: (what: "sheet" | "bar") => void;
}
/** The menu's two pictures, the sheet and the bar, kept drawn as the controls change. */
export interface MenuDrawing {
    readonly sheet: HTMLCanvasElement;
    readonly bar: HTMLCanvasElement;
    /** The tab that is up. */
    section: string;
    /** What is pointed at, by a box's id, or null. */
    aimed: string | null;
    /** What has come forward off the sheet, left an empty slot where it was. */
    hollow: string | null;
    /** The field of this tab that is being written in, with the keys under it on the sheet, or null. */
    writing: Writing | null;
    /**
     * What is written in isn't a row of the tab but was asked for by the page, or by the panel a page draws itself (`PanelKit`):
     * what is asked, or null. A panel keeps its place, with the field and its keys over its lower part.
     */
    asked: string | null;
    /** How tall the sheet may be while a field of it is written in, where that isn't `most`. */
    writtenMost: number | null;
    /** The same for the bar: what is pointed at on it, and what has come forward off it. */
    barAimed: string | null;
    barHollow: string | null;
    /** How far the list of rows, and the strip of tabs, are slid along. The strip is slid to the open tab as it opens. */
    rowsScroll: number;
    tabsScroll: number;
    /** The layouts last drawn: where every pressable thing is, in the flat menu's CSS pixels. */
    readonly sheetLayout: SheetLayout | null;
    readonly barLayout: ReturnType<typeof layBar> | null;
    /** Draw both, where what they show has changed. True where either was drawn anew. */
    paint(): boolean;
    /** Whatever they show, the next `paint` draws them anew. */
    again(): void;
    /**
     * The menu comes up on this tab ("" for the first): its rows from the top, and the strip from its start, slid only as
     * far as that tab needs. So Travel and BitAgents are in sight as it opens, however far along the strip was left.
     */
    openOn(section: string): void;
    /** What is at a point of the sheet (in CSS pixels from its top left): a pressable box's id, or null. */
    sheetAt(x: number, y: number): string | null;
    barAt(x: number, y: number): string | null;
    /** A row that waits has just moved the list (ui/row-now.ts, `createListHold`): nothing in it takes a press yet. */
    readonly held: boolean;
    /** Their own press puts such a row away: the list moves as they meant it to. */
    pressedNow(): void;
}
/**
 * The menu on two canvases, from `controls.view()`: the sheet and the bar, drawn as the flat menu is. Where each
 * thing is comes with them (`sheetLayout`, `sheetAt`), for a ray to find. Pressing is the caller's.
 */
export declare function createMenuDrawing(controls: Controls, opts?: MenuDrawingOptions): MenuDrawing;
/** A field and its keys on a sheet of their own, for a scene that asks for words with no menu up: the menu's look. */
export interface AskLayout {
    width: number;
    height: number;
    /** The lines over the field; none where it is short enough to stand beside the small keys, as a menu's field has it. */
    title: string[];
    label: string;
    writing: WritingPlaces;
}
export declare const ASKED_BOX = "act:nswp-asked";
/** How round a key is with this menu's look, in the flat menu's pixels. */
export declare const keyRound: (view: UiView) => number;
/** Which side of the panel is up: what the room writes, the visitor's own posts, or a private conversation. */
export type ChatSide = "room" | "feed" | "letters";
/** The flat menu's panel at the side (ui/hud.ts, `.chat`): its measures, from its styles. */
export declare const CHAT_LOOK: {
    readonly width: 340;
    readonly header: {
        readonly pad: readonly [9, 8, 8, 14];
        readonly tab: 30;
        readonly gap: 8;
    };
    readonly list: {
        readonly pad: readonly [10, 14];
        readonly gap: 7;
    };
    readonly form: {
        readonly pad: 8;
        readonly gap: 6;
        readonly box: number;
    };
    readonly corners: readonly [14, 6, 6, 14];
    readonly edge: 2;
};
export interface ChatLayout {
    width: number;
    height: number;
    side: ChatSide;
    /** The sides there are, as tabs, where more than one is there; else the one side's name. */
    tabs: MenuBox[];
    title: string;
    close: MenuBox;
    /**
     * The box to write in and its button, pressed together: the kit's keyboard asks for the words. Where a
     * conversation has a suggestion, the box shows it faded and the button is "Send it" (`chat-suggestion`), which
     * sends it with one press; the box still asks for other words.
     */
    write: MenuBox;
    /** Display copy fitted to the field. Keep the complete recipient prompt on the control. */
    writeLabel: string;
    send: MenuBox;
    /** The box shows a suggestion, not what to write. */
    suggested: boolean;
    /** Words over the list (the feed's and a conversation's own), and what was last said about sending. */
    lead: string[];
    said: string[];
    /**
     * The lines that fit, newest at the foot (the feed's newest at the top, under where to write). A room's line with a
     * link in it has `parts` too: each of its rows in runs, a link's run naming its place in `links`.
     */
    lines: {
        y: number;
        who: string;
        text: string[];
        parts?: {
            text: string;
            link?: number;
        }[][];
        small: string;
        mine: boolean;
        note: boolean;
        color: string;
        faint: boolean;
    }[];
    /** Each run of a link that is drawn, where a press on it lands, and where it leads: pressed, `chat-link:<n>`. */
    links: {
        box: MenuBox;
        url: string;
    }[];
    /** Nothing written yet: what it says instead. */
    empty: string[];
    /** Being written in: the keys at the foot, and the two small buttons over the box. */
    writing?: WritingPlaces;
}
/** Which sides are there now, in the flat panel's order. */
export declare function chatSides(view: UiView): ChatSide[];
/** The panel laid out for one side, `height` tall, as the flat one is at the side of a screen. */
export declare function layChat(view: UiView, side: ChatSide, o: {
    measure: Measure;
    height: number;
    width?: number;
    writing?: Writing;
}): ChatLayout;
/** Paint a laid-out panel onto `g`, at `o.scale`. */
export declare function drawChat(g: G, view: UiView, L: ChatLayout, o: DrawOptions): void;
/** Where a song's bar runs along its row, in the same pixels: where a press along it lands. */
export declare function sliderTrack(b: Pick<MenuBox, "x" | "w">, words: string, measure: Measure, scale: number): {
    left: number;
    wide: number;
};
/**
 * Everything on the sheet that can be pressed as it is slid now, where `sheetAt` finds it: for a hand pointing beside
 * one, and the way to it (menu-aim.ts). Something new to press belongs here as well as in `sheetAt`; menu-aim.test.ts
 * goes over the whole sheet and fails where the two differ.
 */
export declare function sheetPresses(L: SheetLayout, rowsScroll: number): PressBox[];
/** The same for the bar: a key takes a press a little above it too, as `barAt` does. */
export declare const barPresses: (B: {
    keys: MenuBox[];
}) => PressBox[];
/**
 * And for the panel of chat, posts and letters. Its suggestion is sent with one press, and a link somebody wrote leads away:
 * only a press on them is one. With no suggestion its Send only asks the keyboard for the words, as the box beside it does.
 */
export declare const chatPresses: (L: ChatLayout) => PressBox[];
/** What is at a point of the panel: a tab, the press that puts it away, where to write, or a link in a line. */
export declare function chatAt(L: ChatLayout, x: number, y: number): string | null;
