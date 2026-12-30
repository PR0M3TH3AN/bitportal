import { type MenuFileKind, type Meaning, type UiHud, type UiLook, type UiPiece, type UiSpec } from "@nswp/core";
import { type Means, type MeaningSaid, type MeantThing } from "../means.js";
import { type PlaceOffer, type PlaceOffered } from "../offer.js";
import { type ChatView, type UiChat } from "./chat.js";
import { type FeedView, type UiFeed } from "./feed.js";
import { type LettersView, type UiLetters } from "./letters.js";
import { type IconName } from "./icons.js";
import type { FieldFits } from "../keys.js";
import { type RowIs, type RowNowView, type RowsNow } from "./row-now.js";
import { DEFAULT_THEME, type UiTheme } from "./theme.js";
/**
 * The kit's one-time questions on how a visitor moves (fps.ts, visitor-switches.ts, comfort-controls.ts). At a
 * desk each is asked by whoever draws the menu, which above a world is the client; so a world never describes
 * them to a client (menu-above.ts), and their ids need not be a client's. Not part of the package's entries.
 */
export declare const KIT_QUESTION_TABS: readonly string[];
type Text = string | (() => string);
/** A bar that is moved along: where it is, where it ends, and words for where it is. Each is asked for as it is drawn. */
export interface UiSlider {
    value(): number;
    max(): number;
    text?(): string;
}
export interface UiAction {
    id: string;
    /** What it says. A function is read again as things change, so the words follow what they describe. */
    label: Text;
    /** A function is read again as things change, like the label. */
    icon?: IconName | (() => IconName);
    /** Which group it belongs to. Sections the kit doesn't know are added after the ones it does. */
    section?: string;
    /**
     * What a press does. For a row the visitor types into (`kind: "field"`) it is given what they typed, at their
     * press and not before. Where the menu has no box to type in (a headset's console draws the row as a button),
     * it is given nothing, and asks for the text its own way. For a bar that is moved along (`kind: "slider"`) it is
     * given where it was moved to, as a number in text. For a row that takes a file (`kind: "file"`) it is
     * given the file the visitor chose, second, and nothing first; where the menu can show no chooser, nothing at all.
     */
    act(typed?: string, file?: Blob): void | Promise<void>;
    /** Leave it out while this returns true. */
    hidden?: () => boolean;
    /** For something that is on or off: whether it is on now. */
    on?: () => boolean;
    /** A function is read again as things change, like the label: a row that is the main button only some of the time. */
    tone?: "normal" | "primary" | "warn" | (() => "normal" | "primary" | "warn");
    /**
     * Whether, in a headset, only a press on the row itself is one. Beside any other row a press up to 1.5° off counts as
     * that row's (menu-aim.ts), since a held-out hand sways. The kit knows its own rows; a world's own takes only a press on
     * itself until it says `careful: false`. Say that of one that only opens, shows or changes something the same press
     * puts back.
     */
    careful?: boolean;
    /** A tile's small icon in its corner, saying something about the thing at a glance (the bag's: it is in your bag). */
    mark?: IconName | (() => IconName | null);
    /** A tile drawn greyed: not the visitor's yet (offered here). Still pressable: grey is never "unavailable". */
    faint?: () => boolean;
    /** Drawn faded while it takes no press yet: for the moment after it came up under a finger. */
    waits?: () => boolean;
    /** Put it in the row of things always at hand. Keep that row to six. */
    hotbar?: boolean;
    /**
     * A thing the visitor keeps on their bar themselves (a thing from their bag: `pinnedItems`): on the bar after the
     * place's own six, its picture its key, and not a row in its tab. Only the visitor's own Bag adds these.
     */
    kept?: boolean;
    /**
     * Put it at the front of that row, ahead of what is always there: for what the visitor is doing right now with
     * the thing in their hand. So it is never one of those left off a narrow screen, and its key is 1 or 2.
     */
    lead?: boolean;
    /** A word or two for where there is little room, such as under a hotbar key. */
    short?: Text;
    /**
     * A few words under a row's label, smaller, on what pressing it does ("A passkey, a password, or a new account"):
     * for a row whose label alone wouldn't say which to choose. Not carried by the menu's port: a client drawing the
     * menu shows the label alone.
     */
    detail?: Text;
    /**
     * What kind of control it is. Each kind is drawn by one small function in
     * each renderer, so a new kind is added there and nowhere else.
     * "swatch" is a choice of colour, and needs `color`. "tile" is a thing with a picture of itself, one of several
     * laid out side by side: it needs `picture`. "line" is something to read and not to press: an icon, its words
     * (the whole sentence, in `label`) and whether it is so (`on`). A line never answers a press, is never focused
     * as a button and never goes on the hotbar; its `act` is never called. "copy" is a button that copies its `copy`
     * for the visitor. "field" is typed into: a box, and a button with the label, whose press gives `act` the text.
     * Whoever draws the menu does both of those itself: where a client above draws it, a press there is not a press
     * in this page, and a browser lets a page copy only at one (protocol/02-doors.md, "The client has the menu").
     * "file" takes a file from the visitor's device: whoever draws the menu opens the browser's chooser at the press,
     * offering only the kinds in `accept`, and gives `act` the file they chose. "save" is a button whose press may end
     * in something to save (`saveFile`): where a client above draws the menu, what is saved goes up to it.
     * "slider" is a bar to move along, for a place in something that runs (a song): it needs `slider`, and its `act`
     * is given where the visitor moved it to. It is never on the hotbar. It is one of the menu's own controls and no
     * word of the menu's port carries it, so a world's row of this kind is not described to a client. A menu that
     * draws no bar (a headset's console) leaves it out: give the same thing as buttons beside it.
     */
    kind?: "button" | "swatch" | "tile" | "line" | "copy" | "field" | "file" | "save" | "slider";
    /**
     * For a "slider" row: where it is now and where it ends, both asked for as it is drawn and again while it is in
     * sight, so that something that runs is seen to; and words for where it is ("1:23 of 3:45"). An end of 0 is "not
     * known yet": the bar is drawn, and can't be moved.
     */
    slider?: UiSlider;
    /**
     * For a "line" row: how far something is, 0 to 1, or null while it goes on and nobody knows how far. A bar stands under the
     * words then, only to be seen: no arrows, no knob, no press, no focus, and a screen reader hears it as progress. Read
     * again as things change, like the label. The words say what is going on; a kit from before this shows them alone.
     */
    progress?: () => number | null;
    /** For a "copy" row: the text to copy. */
    copy?: Text;
    /**
     * For a "field" row: what it holds now. A headset's keyboard opens with it, so that one letter of a name is mended
     * without typing all of it again; cleared there and sent, `act` is given "". Read by this page alone: no word of the menu's port carries it.
     */
    holds?: Text;
    /**
     * For a "field" row: what is typed into it, where that decides a headset's keys. "number" and "color" open on a pad of
     * large keys; "plain" is an address, a key or a search: letters, with no capital put in at the start. Read by this page alone.
     */
    fits?: FieldFits;
    /** For a "field" row: the word on the key that ends the writing in a headset, short: "Search", "Rename". Left out, by its label, or "Done". */
    does?: Text;
    /**
     * For a "field" row: which thing it is about, in a word that is another for each: the song search, this sign, this
     * person. In a headset, what was typed and not sent is then there again the next time the row is pressed, for the same
     * thing alone, and only while `holds` is as it was. Left out, the row always opens with what it holds. Read by this page alone.
     */
    about?: Text;
    /** For a "file" row: the kinds of file it takes (the core's `MENU_FILE_KINDS`). */
    accept?: readonly MenuFileKind[];
    /**
     * For a tile: its picture as it is now, or null while there is none (a renderer then shows its first letter).
     * Asked again whenever the menu is drawn.
     */
    picture?: () => CanvasImageSource | null;
    /** A function is read again as things change, for a swatch that shows a choice as it stands. */
    color?: Text;
}
/**
 * A card at the head of a section: who, or what, the section is about just
 * now. The People section shows whoever was chosen. Every word on it is
 * plain text, and what a person wrote about themselves is shown as theirs.
 */
export interface UiCard {
    /** Their name. */
    title: string;
    /** The world's name, on a card a world described in a tab its client draws: said over it, as its rows are marked. */
    world?: string;
    /** A word for how they are known here: "By name", "Guest". */
    tag: string;
    /** Whether that word is one to trust a little more: a name their own client vouched for. */
    proven: boolean;
    /** One line under the name: the short form of their key, or that nobody vouched for them. */
    sub: string;
    /** Their key in full, to copy, or "". */
    copy: string;
    /** What they wrote about themselves, or "". Their own words, not a fact. */
    text: string;
    /** Where their picture is (for `loadPicture`), or "". */
    picture: string;
    /**
     * Their picture itself, already in hand, where there is no address to fetch it from: a card a framed world
     * described, whose picture crossed to the client's page as a bitmap. A client never fetches an address a world
     * names (protocol/02-doors.md, "The client has the menu").
     */
    face?: CanvasImageSource;
    /** A colour that stands for them where there is no picture, as CSS. */
    color: string;
    /** What is so about them now: recording, sharing their screen. */
    now: string[];
    /**
     * For a card about a thing and not a person: its picture as it is this moment, drawn large and asked for again
     * many times a second, so it may turn. Null while there is none.
     */
    draw?: () => CanvasImageSource | null;
    /**
     * Which of the section's own actions are about this card, by id: what to do with the thing it shows. Where
     * there is room they are drawn inside the card, beside its picture, and not in the list under it. Whatever
     * draws the menu may ignore this and list them as usual.
     */
    acts?: string[];
    /** In place of a picture: the sign for how what it is about stands (ui/row-now.ts), and "ask" for a question. */
    sign?: RowIs | "ask";
}
/** Optional local canvas layout for a world's own XR tools. Never sent over the menu bridge. */
/** Local client code only. Never part of a section sent over a bridge. */
export interface ConsolePanel extends WorldSheet {
    /** `kit.ask`: words for a field of the panel's own, written on this very sheet. Not there where the page has no keyboard. */
    press(id: string, kit?: PanelKit): void;
    /**
     * The field and its keys have come up over the panel's lower part, or a line more is written, or they have gone: the
     * height still in sight above them, in the panel's own units; null as all of it is there again.
     */
    room?(height: number | null): void;
    scroll(x: number, y: number, delta: number): void;
}
export interface PanelKit {
    ask(o: PanelAsk): Promise<PanelAnswer | null>;
}
/** Words asked for in the menu itself (`ConsolePanel.press`, `XrConsole.ask`). */
export interface PanelAsk {
    /** What is being asked for, shown over the words. */
    title: string;
    value?: string;
    /** More than one line: enter starts a new one, and `does` ends. */
    multiline?: boolean;
    maxLength?: number;
    /** Which keys it takes: a number, a color, or something written as it is (an address, a search). */
    fits?: FieldFits;
    /** What the key that ends it says: "Send", "Search". "Done" where it isn't said. */
    does?: string;
    /** Which field this is, and which thing it is about (`UiAction.about`): with both, what isn't sent is kept for the next time. */
    id?: string;
    about?: string;
    /** The words so far, each time they change: whatever ends the writing, the last ones have been here. */
    onText?(text: string): void;
    /** Aborted by the page, the writing is over, with the words so far (`by: "left"`). */
    until?: AbortSignal;
}
/**
 * The words, and what ended the writing. `"done"`: the key that says so (`does`). `"left"`: anything else, and they may be half a
 * sentence: another thing pressed, another tab, the menu closed, the headset taken off. Only `"done"` may ever send them.
 * Null in its place: given up on purpose (Escape).
 */
export interface PanelAnswer {
    text: string;
    by: "done" | "left";
}
export interface WorldSheet {
    key: string;
    width: number;
    height: number;
    draw(g: CanvasRenderingContext2D, section: UiSectionView, hot: string | null, scroll: number, track: (box: {
        x: number;
        w: number;
    }, text: string) => {
        left: number;
        wide: number;
    }): {
        /** Omit for a solid sheet. Only these panels intercept rays on split workspaces. */
        panels?: readonly {
            x: number;
            y: number;
            w: number;
            h: number;
        }[];
        fixed: WorldButton[];
        rows: WorldButton[];
        viewport: {
            y: number;
            h: number;
        };
        content: number;
    };
}
/** A button on a sheet a page draws itself. Give each its `label`, and `careful: false` where a near miss does no harm. */
export interface WorldButton {
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    label?: string;
    /**
     * As `UiAction.careful`: in a headset only a press on the button itself is one, until it says `false`. The menu's tabs
     * (`tab:…`) and its `close` need not say it. One with a row of the menu behind it (`act:…`) goes by that row.
     */
    careful?: boolean;
    /** It is there, and does nothing now: the kit gives it no press, and gives a press on it to no other button. */
    off?: boolean;
}
export interface UiSection {
    workspace?: () => WorldSheet | undefined;
    /** Lay world tool tiles beside their inspector on the wrist when space permits. */
    toolRail?: boolean;
    id: string;
    label: string;
    icon?: IconName;
    /** A card at the head of the section, or null for none. Asked each time the section is drawn. */
    card?: () => UiCard | null;
    /** A few lines shown with the section: what a visitor should know before using it. */
    note?: Text;
}
/**
 * A world's own tile beside the arch (`controls.worldMenu`; docs/backlog/headset-menu-on-the-arm.md, "The same HUD on
 * every device"): its name and icon, and either the tabs of its own it opens, drawn by the kit in the same sheet and
 * place in the world's colour, or a press of the world's own for something the kit doesn't draw.
 */
export interface UiWorldMenu {
    /** On the tile, read aloud, and over the world's tabs. A short name: 24 characters at most are kept. */
    name: string;
    /** One of the kit's icons. Not the kit's own arch or door ("menu", "door"). */
    icon?: IconName;
    /** Or a small square picture of the world's own, drawn inside the tile's frame, never in place of it. Asked for as it is drawn. */
    picture?: () => CanvasImageSource | null;
    /** Tabs this world added (`addSection`): they leave BitPortal's strip and are opened by the tile. */
    tabs?: string[];
    /** Instead of tabs: what pressing the tile does, for a menu the world draws itself. */
    press?: () => void;
    /**
     * With `press`: the arch is a toggle with the world's own interface, for a game that draws its own (the owner,
     * 2026-12-14: "I see the arch icon as a toggle"; docs/world-owned-interface.md, "The Arch is a toggle"). No tile
     * beside the arch: while BitPortal's menu is open, the arch's own spot shows this tile, and pressing it puts
     * BitPortal's menu away, as Close does: the game hears `menuClose` and shows its own view again. The summons calls
     * `press`; the arch, the quiet mark among them, opens BitPortal's menu. At a desk, on a phone and on the arm alike.
     * Without `press` it is not read.
     */
    toggle?: boolean;
    /** A workspace with dedicated controls and no pause menu can make the desk key an Arch shortcut. */
    deskArch?: boolean;
}
/** The world's tile as drawn (`UiView.world`). */
export interface UiWorldView {
    deskArch?: boolean;
    name: string;
    icon: IconName | null;
    picture?: () => CanvasImageSource | null;
    /** The world's own colour: the tile is drawn in it whatever look the visitor chose. */
    accent: string;
    /** Its tabs, in the order the world gave them; empty where it presses instead. */
    tabs: string[];
    /** The tile is a press of the world's own (`press`), not tabs. */
    press: boolean;
    /** The arch is a toggle with the world's own interface (`UiWorldMenu.toggle`): the tile is drawn only in the arch's spot, while BitPortal's menu is open. */
    toggle: boolean;
}
/** Names a world's tile may not take: the arch is BitPortal's, and nothing passes for it. */
export declare const WORLD_TILE_REFUSED: {
    readonly names: readonly ["bitportal", "menu", "bitportal's menu", "bitportal menu"];
    readonly icons: readonly ["menu", "door"];
    readonly nameMost: 24;
};
/** Why a world's tile is refused, or "" where it is taken. */
export declare const worldTileRefusal: (m: UiWorldMenu, standard: readonly string[]) => string;
export interface UiItemView {
    id: string;
    label: string;
    icon: IconName | null;
    on: boolean | null;
    tone: "normal" | "primary" | "warn";
    /** What the row says of itself (`UiAction.careful`), where it does. */
    careful?: boolean;
    /** The number key that presses it from the hotbar, or "". */
    key: string;
    short: string;
    /** A few words under the label, smaller (`UiAction.detail`), where it has them. */
    detail?: string;
    /** How it stands while it waits, or what came of it (ui/row-now.ts): drawn in place of the row's own words. */
    now?: RowNowView;
    kind: "button" | "swatch" | "tile" | "line" | "copy" | "field" | "file" | "save" | "slider";
    /** For a "slider" row: asked for as it is drawn. Not part of what is written out as text. */
    slider?: UiSlider;
    /** For a "line" row that says how far something is: 0 to 1 in whole hundredths, or null while nobody knows (`UiAction.progress`). */
    progress?: number | null;
    /** For a "copy" row: the text to copy. */
    copy?: string;
    /** For a "field" row: what it holds now, where the row says. */
    holds?: string;
    /** For a "field" row: what is typed into it, where the row says. */
    fits?: FieldFits;
    /** For a "field" row: the word on the key that ends the writing, where the row says. */
    does?: string;
    /** For a "field" row: which thing it is about, where the row says. */
    about?: string;
    /** For a "file" row: the kinds of file it takes. */
    accept?: readonly MenuFileKind[];
    color: string;
    /** A tile's small icon in its corner, or null. */
    mark: IconName | null;
    /** A tile drawn greyed, and still pressable. */
    faint: boolean;
    /** It takes no press yet, and is drawn faded. */
    waits?: true;
    /** A tile's picture, asked for as it is drawn. Not part of what is written out as text. */
    picture?: () => CanvasImageSource | null;
    /** A thing the visitor keeps on their bar themselves (`UiAction.kept`): drawn there as its picture. */
    kept?: true;
    /** It leads the bar (`UiAction.lead`): what is in the visitor's hand does on a press. */
    lead?: true;
    /**
     * Whose row it is, where it isn't the menu's own: the name of the world in the frame, for a row that world
     * described to a client drawing the menu above it. Such rows stand below the client's own in a tab both fill,
     * under this name, so that a world's part is never taken for the client's.
     */
    from?: string;
    /**
     * The world's name on every row a world described to a client drawing the menu above it, wherever it stands: in a
     * tab both fill, a tab of the world's own, on the bar, or in hand. The menu draws such a row in a look of its own,
     * apart from the client's, and says the name with it, so a world's row is never taken for the client's own, whatever
     * its words: a world may have its own "Pay" for its shop, and it is plainly the world's.
     */
    world?: string;
}
export interface UiSectionView {
    workspace?: () => WorldSheet | undefined;
    /** Lay world tool tiles beside their inspector on the wrist when space permits. */
    toolRail?: boolean;
    id: string;
    label: string;
    icon: IconName | null;
    note: string;
    card: UiCard | null;
    items: UiItemView[];
    /** The visitor keeps this tab on their bar. */
    pinned: boolean;
    /**
     * What the world in the frame says in this tab, where the menu is its client's: a note of the world's own, shown
     * after the menu's own note and under the world's name. Never in `note`, which is the menu's own words.
     */
    said?: {
        from: string;
        note: string;
    };
    /** The tab is the world's own, opened by its tile beside the arch (`controls.worldMenu`), not by the arch. */
    world?: true;
}
/** A tab of the menu the visitor keeps on their bar: pressing it brings the menu up on that tab. */
export interface UiPinView {
    /** The tab's id. */
    id: string;
    label: string;
    icon: IconName | null;
    /** The number key that presses it, or "". */
    key: string;
}
/** Everything a renderer needs to draw, with every word already worked out. */
/**
 * How much of the screen the controls take. A world with an interface of its
 * own leads, and these controls stay out of its way (spec §21.3).
 *
 * - "full": the whole HUD (the title card, the bar with the visitor's pins), and in a headset the Menu button and
 *   the wrist.
 * - "quiet": the same HUD, in every world (the owner, 2026-11-30: "all worlds should have the same HUD"); the
 *   keyboard is the world's (the bar's number keys, the menu's key and the chat's are off: the summons still brings
 *   the menu up), and the world picks the corner of the mark shown while a round is being played.
 * - "hidden": nothing until the world opens it. For a world that draws these
 *   actions in menus of its own, or for a moment that shouldn't be interrupted.
 *
 * While a round is being played (`setPlaying`), the bar and the title step aside, in any but "hidden": one faint mark
 * in the world's corner, and a line says the controls are behind it. The summons (`~`, or a tap on the mark on a
 * phone) brings the whole HUD up in its places; in a headset, the arch is on a forearm turned palm up. `presence` and a view's `presence` say how it is drawn; `level`,
 * what the world chose.
 */
export type Presence = "full" | "quiet" | "hidden";
/** What of a world's skin is drawn (`UiView.looks`). */
export interface UiLooks {
    whole: UiLook;
    pieces: Partial<Record<UiPiece, UiLook>>;
}
export type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
/** Which keys the HUD answers to. A game needs its keys more than a menu does. */
export interface UiKeys {
    /** The key that opens the menu, or null for none. */
    menu: string | null;
    /** Whether 1 to 6 press the hotbar. */
    hotbar: boolean;
    /** The key that opens the chat panel to write in, or null for none. Enter does too, while this is a key. */
    chat: string | null;
}
/**
 * The world is still loading, though the visitor is in it (`setLoading`): its own words for what, and how far along,
 * from 0 to 1, or null where it can't say.
 */
export interface UiLoading {
    fraction: number | null;
    words: string;
}
export interface UiView {
    title: string;
    address: string;
    target: string;
    /** A few more lines about what is pointed at. */
    detail: string[];
    /** Still loading, though the visitor is in: a line in the HUD and the headset console. Null when it isn't. */
    loading: UiLoading | null;
    /** How it is drawn now: "hidden", "quiet" while a round is being played, else "full". */
    presence: Presence;
    /** What the world chose (`setPresence`). */
    level: Presence;
    /** A round is being played (`setPlaying`). */
    playing: boolean;
    /** In a client's menu: the world below holds the mouse (core `MenuWorld.mouse`). A page's own menu asks the page itself. */
    mouse?: boolean;
    /**
     * How the client's HUD is drawn now (protocol/11-the-visitors-console.md, "A world's skin"): the world's `ui.hud`,
     * but "restyled" while a HUD of its own means no action (core `uiHudNow`). At "own" the HUD is drawn as the quiet
     * form, on a touch screen too: only the mark, at `skin.mark.corner`, `skin.mark.dim` faint.
     */
    hud: UiHud;
    /** The world's skin, as core cleaned it (`setSkin`). */
    skin: UiSpec;
    /**
     * What of the skin is drawn now, after the visitor's own choices: `whole` for every piece, and each piece's own
     * fields over it. At "full", colours only; the whole's colours are already in `theme`, as the world's ask. Colours
     * the visitor chose for themselves leave every piece's out, and the visitor's own look in every world
     * (`ownLook`) leaves all of it out.
     */
    looks: UiLooks;
    /** The bar at the top of the screen (a restyled skin's `bar: "top"`), at a desk and on a phone. */
    barTop: boolean;
    /** A touch screen's stick and buttons are up (`setPad`): the bar steps aside while they are. */
    pad: boolean;
    /**
     * The hand what is held is drawn in at a desk and on a phone (`setHeldSide`): "left" while something is held in the
     * left, drawn low on the left of the view, and the lines said over the view then stand on the right. Else "right".
     */
    heldSide: "left" | "right";
    corner: Corner;
    keys: UiKeys;
    sections: UiSectionView[];
    hotbar: UiItemView[];
    /** The tabs they keep on the bar, after its own keys, in the order they pinned them. Only tabs this place has. */
    pins: UiPinView[];
    /** They have pinned as many as may be: another can't be until one is taken off. */
    pinsFull: boolean;
    theme: UiTheme;
    /** The world's own tile beside the arch, or null for none (`controls.worldMenu`). */
    world: UiWorldView | null;
    /** What the people in the room have written (ui/chat.ts). */
    chat: ChatView;
    /** The visitor's own public posts, and the place to send out another (ui/feed.ts). */
    feed: FeedView;
    /** A private conversation with one person (ui/letters.ts). */
    letters: LettersView;
    /** The row that waits for their sign-in address now, for a menu that is away or on another tab (ui/row-now.ts). */
    asks?: (RowNowView & {
        row: string;
    }) | null;
}
/** How the visitor is playing (`Controls.moving`): the four ways of playing, a headset's first. */
export type ControlsMoving = "headset" | "intense" | "casual" | "touch";
export declare const CONTROLS_MOVING: readonly ControlsMoving[];
/** How much of the view the visitor's menu covers at each edge, in the page's pixels (`Controls.cover`). */
export interface ControlsCover {
    top: number;
    bottom: number;
    left: number;
    right: number;
}
export interface Controls {
    readonly theme: UiTheme;
    /**
     * The world's own ask of colours, without the visitor's choice: what `theme` would be for someone who chose none.
     * Said to a client above this page (`{ nswp: "look" }`, client-frame.ts) so its bar is drawn in them.
     */
    readonly worldColours: Pick<UiTheme, "accent" | "ink" | "glass" | "warn">;
    add(...actions: UiAction[]): void;
    remove(id: string): void;
    /** Whether there is a control with this id, showing or not. */
    has(id: string): boolean;
    addSection(section: UiSection): void;
    /**
     * The world's own tile beside the arch, at a desk, on a phone and on the arm in a headset: its name and icon, and
     * the tabs of its own it opens (drawn by the kit, in the same sheet and place, in the world's colour) or a press of
     * its own. Null takes it away. Called again, it replaces it. Refused (false, and said in the console) where it
     * could pass for the arch, or names one of BitPortal's own tabs: the arch is the visitor's way out of any world.
     */
    worldMenu(menu: UiWorldMenu | null): boolean;
    /** The world's tile as given, or null. */
    readonly worldTile: UiWorldMenu | null;
    /**
     * Which menu the sheet shows: the world's (its tile's tabs) or BitPortal's (every other tab). Set by whatever draws
     * the menu, as the visitor picks; told to everyone that draws it.
     */
    menuOf: "world" | "kit";
    /**
     * Say what the visitor is pointing at, or "" for nothing. `detail` is a
     * few more lines about it: what it is, why it is here, how to use it. On a
     * flat screen they are shown beside the controls, the same size wherever
     * the thing is, so that a world needn't hang a sign in front of it.
     */
    setTarget(text: string, detail?: string[]): void;
    /**
     * A few words shown for a moment. `more`, where given, is the rest of them: the line shows alone, with a More
     * press beside it that shows the rest in place (the room's notice: "You are in the room", and More). So a long
     * notice takes one line of the menu's strip, and never pushes a tab's rows out of sight.
     */
    say(text: string, more?: string): void;
    /**
     * Take back a line said a moment ago that no longer holds (`text`, as it was said): it goes at once wherever it is
     * still up, and nothing happens where it has gone. "Look in your wallet…" must not stand beside the next tip's answer.
     */
    unsay(text: string): void;
    /**
     * The world is still loading, though the visitor is in it: a slim line in the HUD and the headset console says so,
     * in the world's own words (plain text, at most 80 characters) and with how far along it is (0 to 1) where it can
     * say. Nothing is held up by it: the console, the way home and everything else work throughout. Null ends it.
     */
    setLoading(state: {
        fraction?: number;
        words?: string;
    } | null): void;
    /** Do an action by its id, as pressing it would. Returns false if it isn't there or isn't showing. */
    run(id: string, typed?: string, file?: Blob): boolean;
    /** How each pressed row stands while it waits, and what came of it. The kit's own; not for a world to use. */
    readonly rowsNow?: RowsNow;
    /** Change the look. `keep` also remembers it as this visitor's choice, for this site. */
    setTheme(patch: Partial<UiTheme>, keep?: boolean): void;
    /** How the controls are drawn now (see `Presence`): what the world chose, and whether a round is being played. */
    readonly presence: Presence;
    /** How much of the screen the controls take. A world can change it as it goes. */
    setPresence(presence: Presence): void;
    /**
     * A round is being played, or is over: while it is, the bar and the title step aside (see `Presence`), and are back
     * the moment it ends. For the length of a round only, never a whole visit.
     */
    setPlaying(on: boolean): void;
    /**
     * The world's skin for the console (protocol/11-the-visitors-console.md, "A world's skin"): its `ui` from
     * world.json or the page, `{ hud, skin, mark }`, cleaned by core field by field. Its colours are the world's ask of
     * the look, under the visitor's own; the rest is drawn at "restyled"; "own" leaves only the mark. A client above
     * this page is told it, so it draws its own bar and menu in it. A client drawing a framed world's skin says
     * `drawnNow`: its `hud` is as that world draws it now, the world's actions being the world's (`portBelow`).
     */
    setSkin(ui: unknown, opts?: {
        drawnNow?: boolean;
    }): void;
    /** The world's skin, as cleaned. */
    readonly skin: UiSpec;
    /** How the HUD is drawn now (`UiView.hud`). */
    readonly hud: UiHud;
    /**
     * Open the visitor's console from a button of the world's own: the client's, where a client above draws it, and
     * this page's own where none does. A convenience, never the only way back: the mark and the summons always are.
     */
    openMenu(): void;
    /**
     * A touch screen's stick and buttons are up, or put away (touch-pad.ts): set by the offer when a place's pad is
     * taken and when it is put away. While they are up the bar steps aside, upright and on its side alike (the owner,
     * 2026-12-02); the rest stays.
     */
    setPad(on: boolean): void;
    /** Whether a touch screen's stick and buttons are up. */
    readonly pad: boolean;
    /**
     * Something is held in the left hand ("left"), or in the right or nothing is ("right"): set by the item's controls
     * (item-controls.ts) as the visitor swaps hands. What is held is then drawn low on the left of the view, and the
     * lines said over the view stand on the right, so a message the visitor needs to read never lies over it.
     */
    setHeldSide(side: "left" | "right"): void;
    /** Which corner the quiet mark sits in. */
    setCorner(corner: Corner): void;
    /**
     * Which place this is, for a page with more than one: the name in the menu's title card and in a client's
     * description of the world, and `sub` the line under it (the address given at the start, until this). Left out,
     * `sub` stays as it was.
     */
    setTitle(title: string, sub?: string): void;
    /** Which keys the HUD answers to. */
    setKeys(keys: Partial<UiKeys>): void;
    /** The tabs the visitor keeps on their bar, by id, in order. They go with them to the next world (settings.ts). */
    readonly pins: readonly string[];
    /**
     * Pin a tab of the menu to the bar, or take it off. It is the visitor's own doing, from the menu: a world
     * doesn't pin for them. False if it couldn't be: the bar holds `PINS_MOST`, or there is no such tab.
     */
    setPinned(section: string, pinned: boolean): boolean;
    /**
     * Take every key for the world, or give them back. While claimed, the HUD
     * answers to no key at all; its mark can still be clicked. For play that
     * needs the whole keyboard.
     */
    claimInput(claimed: boolean): void;
    view(): UiView;
    /** Be told when something changed: a new action, the theme, the target. Returns how to stop being told. */
    subscribe(fn: () => void): () => void;
    /** Be told when there is something to say: the line, and the rest behind More where there is one. */
    onSay(fn: (text: string, more?: string) => void): () => void;
    /** Be told when a line that was said is taken back (`unsay`): its words, as they were said. */
    onUnsay(fn: (text: string) => void): () => void;
    /**
     * Say that something happened, by a short name: a control was pressed
     * (`press`, which `run` says itself), the menu opened, a room was joined.
     * Nothing is shown. It is for whatever makes the controls heard or felt.
     */
    signal(name: string): void;
    onSignal(fn: (name: string) => void): () => void;
    /**
     * How much of the view the visitor's menu covers at each edge, in the page's pixels, whoever draws it: the bar and
     * the marks that are always there (`KeptMenu.cover`), never what comes and goes. Zeros where no menu is drawn, or
     * while it is hidden (in a headset). The same four are on the page's root as CSS variables, kept current:
     * `--nswp-cover-top`, `-bottom`, `-left`, `-right`, so a world's own words can keep clear with no script.
     */
    cover(): ControlsCover;
    /** Be told when what the menu covers changes (the `cover` event): measured as the bars change, never each frame. */
    onCover(fn: (cover: ControlsCover) => void): () => void;
    /** Say what the menu covers now: for whoever keeps the menu (`keepMenu`), not a world. */
    setCover(cover: ControlsCover): void;
    /**
     * How the visitor is playing now (docs/plans/intent-in-every-mode.md, section 6): in a headset, at a desk the
     * intense way (the mouse is the view) or the casual way, or by touch. For a world to lay out for how they play.
     * Theirs, and read on their own page only: nothing of it is said to a room.
     */
    moving(): ControlsMoving;
    /** Be told when how the visitor plays changes. */
    onMoving(fn: (moving: ControlsMoving) => void): () => void;
    /** Say how the visitor plays now: for whoever reads their input (the world's page), not a world's own code. */
    setMoving(moving: ControlsMoving): void;
    /**
     * Say what a player can mean here (docs/plans/intent-in-every-mode.md): meanings from one list (core `MEANINGS`),
     * each in words of the world's own, heard from every way of playing by the one table, and from code by `mean`.
     * Never a key. Put away with `done`.
     */
    means(list: readonly MeaningSaid[]): Means;
    /**
     * The place offers more than walking about, and the visitor takes it or not (offer.ts): a stick and buttons on a
     * touch screen (`pad`), the intense way at a casual desk (`intense`). One line of the world's own (`says`) is said
     * once a visit; the rows are the kit's. Nothing is offered in a headset. Put away with `done` as the place is left.
     */
    offer(o: PlaceOffer): PlaceOffered;
    /**
     * The things a click or a tap means something on now (`MeaningSaid.things`), for whoever draws the place: on a
     * casual desk and a phone, a press on one is `meanOn` its meaning, on it.
     */
    meantThings(): MeantThing[];
    /** A click or a tap on a thing a world said a meaning of: the world is told it, with the thing. */
    meanOn(meaning: Meaning, thing: unknown): void;
    /** What the people in the room write to each other (ui/chat.ts). The room fills it; every renderer draws it. */
    readonly chat: UiChat;
    /** The visitor's own public posts (ui/feed.ts). The room fills it once something signs for them; every renderer draws it. */
    readonly feed: UiFeed;
    /** A private conversation with one person (ui/letters.ts). Whoever holds the visitor's messages fills it; every renderer draws it. */
    readonly letters: UiLetters;
}
export interface ControlsOptions {
    /** The world's name. */
    title: string;
    /** Its address, as a visitor should read it. This is the world speaking about itself, not a verification. */
    address?: string;
    /** The look this world would like. The visitor's own choice overrides it. */
    theme?: Partial<UiTheme>;
    sections?: UiSection[];
    /** How much of the screen the controls take. "full" unless the world says otherwise. */
    presence?: Presence;
    /** Which corner the quiet mark sits in. Top left by default. */
    corner?: Corner;
    /** The world's skin (`setSkin`): its world.json's `ui`. */
    ui?: unknown;
    keys?: Partial<UiKeys>;
}
/** The tabs the menu has its own name for, by id, in the order they are shown. */
export declare const STANDARD_TABS: readonly string[];
/** What one of them is called, and its icon: the menu's own words for it, whoever fills it. Null for any other tab. */
export declare const standardTab: (id: string) => {
    label: string;
    icon: IconName | null;
} | null;
/**
 * The order of the things every place has, wherever in a world's code they
 * were added. So the taskbar reads the same in every world, and the same
 * number key does the same thing: the way home is first, then the visitor's
 * doors, the headset, the room and its chat, and jumping. A world's own things come after,
 * in the order it added them.
 */
export declare const STANDARD_ORDER: readonly string[];
/** A world's word that it is still loading, as the console shows it: plain text, one line, a fraction or none. */
/**
 * How long words said for a moment stay up, in milliseconds. Four seconds and a little for a short line, as it has
 * always been; and for a longer one, a little more for each letter past sixty, up to ten seconds: what most needs
 * reading is often long (that others can see you are recording, that pressing Buy again charges nothing), and four
 * seconds is not enough to read three lines of it.
 */
export declare const SAY_STAYS: {
    readonly least: 4200;
    readonly most: 10000;
    readonly easy: 60;
    readonly each: 70;
};
/**
 * A said line and the rest behind its More (`say(text, more)`), as one: the whole words that More shows. Joined with
 * ". " only where the line doesn't already end in a mark of its own (. ! ? … : ; , and any closing quote or bracket
 * after one), so "You are in the room." and its rest read "room. Others", never "room.. Others" (BitPortal,
 * 2026-12-15). Every place in the kit that shows the whole uses this; a client drawing its own words should too.
 */
export declare const sayWhole: (text: string, more?: string) => string;
export declare const sayStays: (text: string) => number;
export declare function cleanLoading(state: {
    fraction?: unknown;
    words?: unknown;
} | null | undefined): UiLoading | null;
export declare const controlsOf: <C extends object>(controls: C) => C;
/**
 * For the kit's own touch pad, which the page makes (touch-pad.ts): which meanings some world means now, for which
 * buttons to show, and a button's meaning given as a key gives it. Not on `Controls`: a world has `means.mean` and its
 * own list, and nothing else needs these.
 */
export declare function padMeanings(controls: Controls): {
    give(meaning: Meaning, value: boolean | number): void;
    meant(): Meaning[];
};
/**
 * Whether a hold is held now, for any world here that means it (crouch, for the kit's own view: crouch.ts). Not on
 * `Controls`: a world asks its own `means.is`.
 */
export declare function heldMeaning(controls: Controls, meaning: Meaning): boolean;
/**
 * The keys that lead the bar, in this order, in every world and under every client: the main place, Home, joining
 * the room, and the microphone beside it while the visitor is in the room (it is hidden otherwise). The same key does the same thing wherever the visitor is (the owner, 2026-12-03: Fire was 1 in one world and
 * Home was 1 in the next). Home is either `home` (the visitor's own, back through their Airlock) or `go-home` (a
 * place's own way to its home, as BitPortal's Cyberspace has under the shell, which hides its own Home there): left
 * out, `go-home` came after Join (BitPortal's picture at 0.123.0, Join 1, Home 2).
 */
export declare const BAR_FIRST: readonly string[];
/**
 * The bar's keys in their one order: the place's own first (`BAR_FIRST`), then what is in the visitor's hand does
 * (`lead`: Fire, Reload), then the rest as they were added.
 */
export declare function barInOrder<T extends {
    id: string;
    lead?: boolean | true;
}>(keys: readonly T[]): T[];
export declare function createControls(opts: ControlsOptions): Controls;
export { DEFAULT_THEME };
/** Quiet tab worlds have their own always-available controls. The arch hands the screen to the kit. */
export declare const archSwaps: (v: UiView) => boolean;
