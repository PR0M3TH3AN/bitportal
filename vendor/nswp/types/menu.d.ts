/**
 * The client has the menu: the words between a world in a frame and the page above it that draws the visitor's
 * console (protocol/02-doors.md, "The client has the menu"; docs/plans/the-clients-menu.md).
 *
 * A client that keeps the screen can draw the console itself, above the world, so that it is the same in every
 * world. The world's own console steps aside and says a few words upward: what it is called, the tabs it fills,
 * and the state of the things only it can run. Presses on those come back down as words.
 *
 * This file is those words as data, and nothing else: what each side may say, the limits a client holds a world
 * to, and the reading of whatever arrives. Nothing here draws, sends or listens. Everything a world says is plain
 * data, shown as text; nothing in it is ever run. What is over a limit is left out, never cut to fit.
 *
 * Both sides read with these functions, so a world and a client built from different copies of the kit agree on
 * what a word means. The examples are `vectors/menu-words.json`.
 */
import { type ItemsRule } from "./constants.js";
import { type TravelSettings } from "./settings.js";
/** The version of these words this code speaks: what a world says as `menu` in its `here`, and a client as `v`. */
export declare const MENU_VERSION = 1;
/** What a client holds a world to, whatever it sends. */
export declare const MENU_LIMITS: {
    /**
     * Tabs in one description: 16 (was 12 until 2026-11-25, when BitPortal's room, with a guest's tabs, had 14 and lost
     * two without a word). Past it, the rest are left out, and said in the console (`readMenuWorld`).
     */
    readonly sections: 16;
    /** Rows in one tab. */
    readonly rows: 60;
    /** Rows in all. */
    readonly allRows: 200;
    /** Characters in a row's label, and in any other short line. */
    readonly label: 120;
    /** Pixels a side, for a picture. */
    readonly picture: 256;
    /** Bytes of description, as JSON, without its pictures. */
    readonly bytes: 65536;
    /** Tabs of its own a world may add. */
    readonly ownTabs: 2;
    /** Rows in `hand`: what is in the visitor's hand does on its first and second press. */
    readonly hand: 2;
    /** Characters in words shown for a moment. */
    readonly say: 200;
    /** Characters in the rest of them, shown only when the visitor presses More beside them (`more`). */
    readonly sayMore: 300;
    /** Characters of text a `copy` row carries. */
    readonly copy: 2000;
    /** Characters typed into a `field` row. */
    readonly field: 500;
    /** Characters in the world's name. */
    readonly title: 80;
    /** Characters in a tab's note, and in what a card says at length. */
    readonly note: 400;
    /** Bytes in a file the visitor chose for a `file` row: 64 MB. */
    readonly file: number;
    /** Characters in that file's own name. A longer name is left out, and the file goes without one. */
    readonly fileName: 255;
    /** Bytes in a picture or a clip a world hands up to be saved: 64 MB. */
    readonly save: number;
    /** How many a world may hand up in answer to one press. */
    readonly saves: 12;
    /** Pixels, for any number in what a client says its menu covers of a world's view, and in a world's `buttons`. */
    readonly covers: 8192;
    /** Boxes in a world's `buttons`: the buttons it draws over its view, which a client's lines keep clear of. */
    readonly buttons: 8;
    /** Characters in a message of a conversation a client lends a world (`clientTab.letters`): a session's 8,000. */
    readonly letter: 8000;
    /** Lines of that conversation, the newest: older ones stay with the client. */
    readonly letterLines: 60;
    /** Reports in a client's answer with its fault log, and characters in all of it as JSON. */
    readonly logParts: 3;
    readonly log: 65536;
};
/**
 * How long a framed world waits for a client to say it has the menu, before drawing its own. 100 ms (300 until
 * 2026-11-25): a world under a page that says nothing is that much late with its menu, for every visitor, and a
 * client that has the menu answers from its first script. Not less without timing a real client on a real phone:
 * a world that gives up too soon shows its own menu under its client's (docs/plans/the-clients-menu.md, section 6).
 */
export declare const MENU_WAIT_MS = 100;
/**
 * How long a menu keeps an asking for a tab it doesn't have yet (`show`, or a world's own "show this tab"). A world
 * may ask for a tab of its own a moment before whoever draws the menu has heard of that tab; the menu comes up
 * where it last was, and goes to the tab if it arrives within this, unless the visitor has chosen a tab meanwhile
 * or put the menu away. Two seconds: a world says a changed description within an eighth of a second of the
 * change, and a slow device a few times that, so two seconds has room to spare; and it is short enough that a tab
 * arriving later doesn't move a visitor who has settled on another.
 */
export declare const MENU_SHOW_KEEP_MS = 2000;
/** How long a client waits for a world to leave by itself, before taking the visitor home. */
export declare const LEAVE_MS = 1000;
/** How long after a press on a `save` row a client still takes what the world hands up for it. */
export declare const MENU_SAVE_MS = 10000;
/**
 * How long that press is held open instead, once the world has answered it with `making`: it heard the press and
 * is making what was asked for. A slow device takes longer than ten seconds over a picture, and a visitor who
 * pressed should not get nothing for it. It is still that one press, on that one row.
 */
export declare const MENU_MAKING_MS = 60000;
/**
 * The visitor's own tabs. A world never fills, reads or presses them, and is never told what is in them.
 * (`figure` is "Your look" and `look` is "Display": the names are the kit's, and travel as pins already. `agents` is
 * BitAgents, the visitor's own agents.)
 */
export declare const MENU_VISITOR_TABS: readonly ["you", "agents", "figure", "bag", "wallet", "files", "following", "messages", "look"];
/**
 * The tabs every place has that a world fills: its room and people, its own doors under Travel, its keeper's list.
 * Several are filled by both: the client's own rows come first in them, and the world's stand below, under the
 * world's name. Sound, Help and Moving are of that kind. The volumes and the visitor's own music are the client's,
 * and a world adds what is its own (the piece it is playing); the client's help comes first, and a world's words
 * about itself are a note after it; how the visitor moves is the client's to switch, and a world adds what it does
 * for them (a jump). Nothing typed goes to a world from any of the three: a `field` row there is left out.
 */
export declare const MENU_WORLD_TABS: readonly ["travel", "room", "people", "camera", "panels", "view", "scores", "achievements", "guests", "sound", "help", "moving"];
/** The few keys that are the visitor's, which a world forwards while it has the keyboard. Never any other. */
export declare const MENU_KEYS: readonly ["summon", "escape", "menu", "bar-next", "bar-prev", "bar-choose", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
export type MenuKey = (typeof MENU_KEYS)[number];
/**
 * Before a tab's id, for the picture of the card at its head: a card has no id of its own, so its picture is sent
 * as `{ picture, id: "card:people" }`. So that this can never be taken for a row's picture, no row's id may begin
 * with it: a row that does is left out as it is read.
 */
export declare const MENU_CARD_PICTURE = "card:";
/**
 * How many pictures a second a world sends of a turning card (`turning` on a card: "Your look"'s preview, a thing that
 * turns), and only while its tab is the one the client's menu shows (`{ open: true, tab }`). Under the eight a second
 * a client takes for one thing: enough to see it turn and a change show, a bitmap of 256 pixels at most each time.
 */
export declare const MENU_TURNING_HZ = 5;
/**
 * What kind of row it is. `copy` and `field` are done by the client itself, since the word of a press is not a
 * press in the world's page: `copy` carries text the client writes to the clipboard, and `field` is typed into.
 *
 * `file` and `save` are the two things a browser gives only to the page that was pressed, handed across instead.
 * A `file` row has the client's page open the browser's chooser and hand the chosen file down with the press. A
 * `save` row's press may be answered by the world handing a picture or a clip up, which the client's page saves.
 */
export declare const MENU_ROW_KINDS: readonly ["button", "swatch", "tile", "line", "copy", "field", "file", "save"];
export type MenuRowKind = (typeof MENU_ROW_KINDS)[number];
/**
 * The kinds of file a `file` row may ask for. A world names some of these and never "any file": the chooser offers
 * only them, and a file of another kind is not handed over. A file's kind is the first part of the type the
 * browser gives it (`image/png` is an `image`).
 */
export declare const MENU_FILE_KINDS: readonly ["image", "video"];
export type MenuFileKind = (typeof MENU_FILE_KINDS)[number];
/** What a world may hand up to be saved: a picture or a clip, of one of these types. Anything else is not read. */
export declare const MENU_SAVE_TYPES: readonly ["image/jpeg", "image/png", "image/webp", "video/webm", "video/mp4"];
export type MenuSaveType = (typeof MENU_SAVE_TYPES)[number];
export interface MenuRow {
    id: string;
    label: string;
    /** A word or two for where there is little room. */
    short?: string;
    /** A name from the console's own set of icons. A client leaves out a name it has no icon for. */
    icon?: string;
    kind: MenuRowKind;
    /** Whether it is so, for a row that is on or off. */
    on?: boolean;
    tone?: "primary" | "warn";
    /** A colour, as `#rrggbb`. */
    color?: string;
    /** A tile's small icon in its corner. */
    mark?: string;
    /** A tile drawn greyed, and still pressable. */
    faint?: true;
    /** The world would have it on the bar. */
    bar?: true;
    /** For a `line` row that says how far something is: 0 to 1, or null while it goes on and nobody knows how far. */
    progress?: number | null;
    /** For a `copy` row: the text. */
    copy?: string;
    /** For a `file` row: the kinds of file it takes. */
    accept?: MenuFileKind[];
    /** A small picture, as whatever the caller's own check let through (a bitmap, in a browser). */
    picture?: unknown;
}
/** A card at the head of a tab: who, or what, the tab is about just now. Every word on it is plain text. */
export interface MenuCard {
    title: string;
    tag?: string;
    /** The mark for a name their own client vouched for. Only ever kept from a page of the client's own origin. */
    proven?: true;
    sub?: string;
    /** Text to copy from it (a key in full). */
    copy?: string;
    text?: string;
    color?: string;
    /** What is so about them now, a line each. */
    now?: string[];
    /** Which of the tab's rows are about this card, by id. */
    acts?: string[];
    /**
     * A card about a thing that turns or changes as it is looked at ("Your look"'s preview): its picture comes alone
     * as `card:<tab>`, several a second (`MENU_TURNING_HZ`) while its tab is the one shown, and is drawn large, as a
     * thing and not a face.
     */
    turning?: true;
    picture?: unknown;
}
export interface MenuSection {
    id: string;
    /** For a world's own tab only: its name. The tabs every place has are named by the client. */
    label?: string;
    icon?: string;
    note?: string;
    card?: MenuCard;
    rows: MenuRow[];
}
/**
 * Where a world's own way of signing in stands, as a fact. The client words its own row from it ("Sign in",
 * "Asking again…", "It didn't answer"): a world never supplies those words, and never puts a row in You.
 *
 * - `none`: this world names nothing that signs for a visitor. There is no signing in here.
 * - `ready`: it can be asked, or has answered.
 * - `asking`: asked, and waiting on the visitor's sign-in address.
 * - `unanswered`: the sign-in address didn't answer.
 */
export declare const MENU_SIGN_IN: readonly ["none", "ready", "asking", "unanswered"];
export type MenuSignIn = (typeof MENU_SIGN_IN)[number];
/** The things every place has and only the world can run. */
export interface MenuState {
    room: {
        has: boolean;
        joined: boolean;
        mic: boolean | null;
        count: number;
    };
    headset: {
        supported: boolean;
        presenting: boolean;
    };
    /** Whether this world has the visitor's name. */
    named: boolean;
    /**
     * Whether who it has is a guest account (protocol/10-identity.md, "A guest"): a key their sign-in address made, not
     * yet secured. Only where `named`. A client words its own You rows from it: who they are as a guest, and Secure.
     */
    guest: boolean;
    /** Where the world's own way of signing in stands (`MENU_SIGN_IN`). */
    signIn: MenuSignIn;
    /**
     * Whether the world does anything at the client's own "Sign out". Only an exact `false` hides that row; left out, as
     * by a page from before this was said, the row is shown.
     */
    signOut?: boolean;
    /** The address of what is in their hand, or "". */
    holding: string;
    /**
     * The hand it is in, as the world draws it at a desk and on a phone: "left" only while something is held and it is
     * the left (drawn low on the left of the view), else "right". A client's lines said over the view then stand on the
     * right, so they never lie over it.
     */
    heldSide: "left" | "right";
    /** The world's rule for items. */
    items: ItemsRule;
    /** Whether the place has a hum under its music: the visitor's own switch for it is shown only where it does. */
    hum: boolean;
    /** Whether the place has an echo (its `acoustics.reverb`): the visitor's own "Room echo" is shown only where it does. */
    echo: boolean;
}
/** A world's description of itself, as a client keeps it after reading. */
export interface MenuWorld {
    title: string;
    level: "full" | "quiet" | "hidden";
    /** A round is being played: the bar and the title step aside until it ends (protocol/02-doors.md). */
    playing?: true;
    corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
    /** The world's page holds the mouse just now: there is no pointer to press the client's menu with, so its button names its key. */
    mouse?: true;
    /** False while the world has taken every key. */
    keys: boolean;
    state: MenuState;
    /** What is pointed at: its name, then a few more lines about it. Empty for nothing. */
    target: string[];
    loading: {
        fraction: number | null;
        words: string;
    } | null;
    sections: MenuSection[];
    /**
     * What the thing in the visitor's hand does now, its first and second press ("Fire", "Reload"; protocol/17-items.md,
     * "Pressing it"): buttons, two at most, which lead the client's bar as they lead the world's own. They are rows of
     * no tab, since the Bag they stand in is the visitor's own and no world fills it. Pressed by id, as any row is.
     * Left out while nothing in hand does anything, and on a touch screen, where the world draws them under the thumb.
     */
    hand?: MenuRow[];
    /**
     * The buttons this world draws over its own view, where a client's menu is above it: an item's thumb buttons (Fire,
     * Reload) and the touch pad, each a box in pixels of the world's page, from its top left. A client keeps the lines it
     * says over the view clear of them, as the world's own menu does (the owner, 2026-12-03: "hidden behind the HUB
     * bar"; BitPortal's picture at 0.123.0: three lines said by the shell over Fire, the count and the sight). Eight at
     * most. Left out while there are none.
     */
    buttons?: MenuBox[];
    /**
     * The world's own tile beside the client's arch (protocol/02-doors.md, "The world's tile"): its name and icon, and
     * either the tabs of its own it opens (in the client's sheet, in the world's colour) or a press of the world's own
     * (`press`, answered by `{ tile: true }`). A client that doesn't know it ignores it and shows the arch alone. Never
     * the arch's own name or icon (`MENU_TILE_REFUSED`), and only tabs of the world's own, never the visitor's.
     */
    tile?: MenuTile;
    /**
     * That this world keeps a fault log its client can work (protocol/02-doors.md, "The fault log"), and whether it is
     * open for reading just now. A client with a log of its own then draws the rows for both.
     */
    log?: {
        open: boolean;
    };
}
/** One report of a client's fault log, as it answers a world with it. Read here for its shape only: the kit checks it. */
export interface MenuLogPart {
    /** This page of the client's, the one before it, or the last door the visitor went through. */
    which: (typeof MENU_LOG_PARTS)[number];
    /** The fixed words the report is written in. */
    words: Record<string, unknown>;
    report: Record<string, unknown>;
}
export declare const MENU_LOG_PARTS: readonly ["now", "before", "door"];
/** A world's tile as a client keeps it (`MenuWorld.tile`). */
export interface MenuTile {
    name: string;
    icon?: string;
    /** Tabs of the world's own in this description, in its order. Absent where it is a press. */
    tabs?: string[];
    press?: true;
    /**
     * With `press` alone: the arch is a toggle with the world's own interface (protocol/02-doors.md, "`tile`"). The
     * tile isn't drawn beside the arch; while the client's menu is open, the arch's own spot shows it, and a press there
     * puts the client's menu away (`{ open: false }`), back to the world's.
     */
    toggle?: true;
}
/** What a world's tile may not be: anything that could pass for the arch, the visitor's way out of any world. */
export declare const MENU_TILE_REFUSED: {
    readonly names: readonly ["bitportal", "menu", "bitportal's menu", "bitportal menu"];
    readonly icons: readonly ["menu", "door"];
    readonly nameMost: 24;
};
/** A box in pixels of a page, from its top left: whole numbers, within `MENU_LIMITS.covers`. */
export interface MenuBox {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface MenuReadOptions {
    /**
     * The page is of the client's own origin, exactly (its own room, its Airlock). Such a page may fill any tab, add
     * any number of its own, and put a `field` row anywhere. This is a client's rule about itself.
     */
    own?: boolean;
    /**
     * Visitor's tabs this client does not yet run itself, and so still takes from a world. A `field` row may stand
     * in one. Empty in a client that runs them all, which is what the protocol describes.
     */
    also?: readonly string[];
    /** Whether something sent as a picture may be kept: the caller's own check of its kind and size. No check, no pictures. */
    picture?: (value: unknown) => boolean;
}
/** The kind of a file, by the type the browser gives it (`image/png` is an `image`): one a row may ask for, or null. */
export declare function menuFileKind(type: unknown): MenuFileKind | null;
/**
 * A file's own name as it may go with the file: one line of plain text, `MENU_LIMITS.fileName` characters at most.
 * Undefined for anything else, and the file then goes without a name. Never cut to fit.
 */
export declare function menuFileName(name: unknown): string | undefined;
/**
 * The type of something handed up to be saved, without what follows a `;` (a recorder adds how it packed a clip):
 * one of `MENU_SAVE_TYPES`, or null.
 */
export declare function menuSaveType(type: unknown): MenuSaveType | null;
/**
 * What a row of `hand` may never carry: the icons of a client's own keys (its Home, and its menu's mark) and the
 * word "home". A world's two rows lead the client's bar, ahead of the client's own keys, so none of them may look
 * like one. A client also refuses one that carries its own name or the icon or words of any key of its own.
 */
export declare const MENU_HAND_REFUSED: {
    readonly icons: readonly ["home", "menu"];
    readonly words: readonly ["home"];
};
/**
 * A world's description as a client keeps it: everything unknown, over a limit or not the world's to say left
 * out. Null if it isn't a description at all, or is over the limit on its size once read. Never throws.
 *
 * The work done is bounded whatever is sent: only the first tabs and rows up to the limits are looked at.
 */
export declare function cleanMenuWorld(input: unknown, opts?: MenuReadOptions): MenuWorld | null;
/** How big a description is, as the limit counts it: the bytes of its JSON, as UTF-8, without its pictures. */
export declare function menuBytes(world: MenuWorld): number;
/**
 * The visitor's settings as a client says them to a world: the settings that travel (settings.ts), and nothing a
 * link couldn't carry.
 *
 * Of where people's files come from, only the stricter choice is among them: `filesOwnHosts: true`, which keeps
 * files to the visitor's own hosts. Nothing above a world can loosen it. The older `filesAnywhere` is read as it
 * always was (`true` dropped, `false` kept) and no longer means anything to a world.
 */
export type MenuSettings = TravelSettings;
/** Settings as a client said them, cleaned as a link's are. Never throws. */
export declare function cleanMenuSettings(input: unknown): MenuSettings;
/**
 * The settings a world may report back, by name: comfort and layout, and nothing else. A world's report can never
 * turn a privacy switch on, or change who the visitor is, what they hold or what they see of other people. And their
 * size (`size`), which only a headset reads, and so only the world they wear it in: their own client keeps it for
 * the next world. "Drawn at my own size" (`ownSize`) is taken from a report only as off. "Keep a fault log" (`faultLog`)
 * covers the client's own log too, so a client takes it only from a world on a site of its own.
 */
export declare const MENU_REPORTED: readonly ["headset", "intense", "turn", "hand", "narrow", "fade", "look", "fov", "wrist", "sound", "motion", "text", "tabs", "pins", "size", "mouseNoted", "faultLog"];
/** What a client takes from the settings a world reported: the ones named in `MENU_REPORTED`, cleaned. Never throws. */
export declare function reportedSettings(input: unknown): TravelSettings;
/**
 * What of a world's view its client's menu covers (`covers`). In whole CSS pixels of the world's own view, which is
 * the world's page as its own script measures it. Each edge is how far the menu reaches in from that edge, for what
 * is always there (a bar, the marks); all four are always said, 0 where nothing is covered. `sheet` is the box of
 * the sheet while it is up, from the view's top left: said as a box and never as an edge, so that a view moved clear
 * of the edges stays still as the sheet comes and goes.
 */
export interface MenuCovers {
    top: number;
    bottom: number;
    left: number;
    right: number;
    sheet?: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
}
/**
 * A client's own word, in its first `has` to a world it brought a visitor to, that they were in the open room where
 * they came from with their microphone on (protocol/02-doors.md, "Staying joined"): from the client's own record of
 * what that place reported, never from a link. A world believes it only from a client it names itself (its default
 * Airlock's site, its signer's, its listed clients), and only beside an arrival that says `joined`; then it opens the
 * microphone without a press.
 */
export interface MenuRoomWord {
    joined: true;
    mic: true;
}
/**
 * A client's answer to a world that asked for the microphone (`mic: "wanted"`, said up when the visitor pressed its
 * microphone row and the frame may not have it): protocol/02-doors.md, "The client has the menu".
 * - `yours`: the frame was lent the microphone already; the world opens it as it would anywhere.
 * - `again`: the client has just lent it, on the visitor's own press. The frame takes that up only when it loads again,
 *   so the world reloads itself, keeping where they stood, and the client's first word to the new page says the room
 *   and the microphone (`room`), which opens it without another press.
 * - `no`: not lent, and not lending it: no press of the visitor's was seen, or the client has no way to lend it. The world
 *   says the microphone is off here, and asks the browser for nothing.
 */
export type MenuMicAnswer = "yours" | "again" | "no";
/**
 * A tab of the client's own, lent to the world in its frame to draw in the world's own menu, where the client's can't
 * be seen (a headset session: protocol/02-doors.md, "A tab the client lends"). Rows of four kinds, and the
 * conversation it has up, if any. The world draws it and sends presses back by id; the client acts on a press only
 * for an id it last lent. Whatever is lent, the world can read and press: a client lends only to a world it trusts
 * as the visitor's own.
 */
export interface MenuClientTab {
    id: string;
    label: string;
    icon?: string;
    note?: string;
    /** `button`, `line`, `field` and `copy` rows only. */
    rows: MenuRow[];
    letters?: MenuClientLetters;
}
/** The conversation a lent tab has up (the kit's letters view), as words: the newest lines that fit. */
export interface MenuClientLetters {
    /** What a press to send is for: `{ tabPress: id, typed }`. */
    id: string;
    with: string;
    title: string;
    lead: string;
    /** How the last thing sent went, in a few words. */
    said: string;
    /** A next message suggested, or "". */
    suggestion: string;
    /** The most characters a message may have. */
    limit: number;
    lines: MenuClientLine[];
}
export interface MenuClientLine {
    key: string;
    mine: boolean;
    who: string;
    /** Plain text: cut to `MENU_LIMITS.letter` characters, with anything unseen but line breaks and tabs taken out. */
    text: string;
    /** When, in seconds. */
    at: number;
    /** Still on its way, or not sent. Absent: sent, or arrived. */
    state?: "sending" | "failed";
}
/**
 * A lent tab as a world keeps it: everything unknown, over a limit or of another kind left out; the conversation's
 * oldest lines left out until the whole is within `MENU_LIMITS.bytes`. Null if it isn't a tab at all. Never throws.
 */
export declare function cleanMenuClientTab(input: unknown): MenuClientTab | null;
/** What a client may say to a world. */
export type MenuWordDown = {
    what: "has";
    has: true;
    v: number;
    settings: MenuSettings;
    room?: MenuRoomWord;
    /**
     * How the visitor is seen here, from their own client, in its first word (protocol/05-looks.md, "Your look goes
     * with you"): their look in its inline form (spec §4.2), or null where they chose to be seen plain. Absent where the
     * client said nothing of it, which changes nothing: an older client says nothing.
     */
    look?: string | null;
    /** Their look note (kind 37301) as an naddr, beside the look: null where plain, absent where nothing was said. */
    avatar?: string | null;
} | {
    what: "has";
    has: false;
} | {
    what: "settings";
    settings: MenuSettings;
} | {
    what: "press";
    press: string;
    field?: string;
    file?: undefined;
}
/** The world's tile pressed, where it is a press of the world's own (`MenuTile.press`). */
 | {
    what: "tile";
} | {
    what: "press";
    press: string;
    file: Blob;
    kind: MenuFileKind;
    name?: string;
    field?: undefined;
} | {
    what: "open";
    open: boolean;
    tab?: string;
} | {
    what: "go";
    go: "home";
} | {
    what: "sign";
    sign: "out";
} | {
    what: "playing";
    playing: boolean;
} | {
    what: "covers";
    covers: MenuCovers;
} | {
    what: "mic";
    mic: MenuMicAnswer;
}
/** A tab of the client's lent to the world to draw in its own menu, or null to take it back. */
 | {
    what: "clientTab";
    tab: MenuClientTab | null;
}
/** The visitor cleared the fault log in their client's menu; or the client's own reports, to a world that asked. */
 | {
    what: "log";
    log: "clear" | MenuLogPart[];
};
/** What a world may say to a client. */
export type MenuWordUp = {
    what: "world";
    world: MenuWorld;
} | {
    what: "key";
    key: MenuKey;
} | {
    what: "say";
    say: string;
    more?: string;
}
/** A line it said that no longer holds: taken away if it is still up. */
 | {
    what: "unsay";
    unsay: string;
} | {
    what: "settings";
    settings: TravelSettings;
} | {
    what: "picture";
    id: string;
    picture: unknown;
} | {
    what: "save";
    id: string;
    save: Blob;
    type: MenuSaveType;
} | {
    what: "making";
    id: string;
} | {
    what: "show";
    show?: string;
} | {
    what: "mic";
    mic: "wanted";
}
/** In a headset the visitor pressed "Read the fault log" (the client's part is wanted), or "Clear the fault log". */
 | {
    what: "log";
    log: "wanted" | "clear";
}
/** A press on a row of a lent tab, or a message sent in its conversation (`typed`), by id. */
 | {
    what: "tabPress";
    id: string;
    typed?: string;
};
/**
 * A word from the page above, as a world reads it, or null if it is none of these words. One word says one thing:
 * the first of `has`, `settings`, `press`, `open`, `go`, `sign`, `playing`, `covers`, `mic`, `log` that is there. A word with anything in it that only a world
 * says is not read at all. Never throws.
 *
 * A `press` is given whatever its id: only the world knows what it last described, and it checks. A press may
 * carry what was typed (`field`) or a file the visitor chose (`file`), never both. A file is given with its kind
 * and, where it has one that may go with it, its name; the world checks the kind against the row it described.
 */
export declare function readMenuWordDown(data: unknown): MenuWordDown | null;
/**
 * A word from the page in the frame, as a client reads it, or null if it is none of these words. One word says one
 * thing: the first of `world`, `key`, `say`, `unsay`, `settings`, `picture`, `save`, `making`, `show`, `mic`, `log` that is there. A word with anything in
 * it that only a client says is not read at all. Never throws.
 *
 * A `save` is read here for what it is (a picture or a clip, within the limit, for a row by id). Whether it is the
 * answer to a press this client sent, and in time, only the client knows, and it checks.
 */
export declare function readMenuWordUp(data: unknown, opts?: MenuReadOptions): MenuWordUp | null;
/** Whether a `here` says the world speaks these words, and which version of them is spoken with it: the lower. 0 for none. */
export declare function menuVersionOf(here: unknown): number;
