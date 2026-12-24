import { type PlayerSize } from "./size.js";
/**
 * What a visitor had in their hand as they left a world (protocol/17-items.md): which item, in which colours,
 * and the mark of its own logic if that was running for them.
 */
export interface HeldThrough {
    /** The item's address: `37303:<its maker>:<its name>`. */
    item: string;
    /** The colours they chose for it, by slot. */
    tints?: Record<string, string>;
    /** The SHA-256 of the item's script, if it was running: they had been told about it, and let it. */
    script?: string;
}
/**
 * What a visitor wore on their head as they left a world (protocol/17-items.md, "Worn things"): which hat, and in
 * which colours. A hat runs no logic of its own, so there is nothing more to say of it.
 */
export interface WornThrough {
    /** The hat's address: `37303:<its maker>:<its name>`. */
    item: string;
    /** The colours they chose for it, by slot. */
    tints?: Record<string, string>;
}
/** What goes with a visitor. Every part is optional: what isn't said is the next world's to decide. */
export interface TravelSettings {
    /**
     * Their volumes, each from 0 to 1, and whether everything is off; the room's hum and echo; `words`, "Words of what
     * is sung" (protocol/18-performances.md, "The words on screen"): false where they turned the words off; and `nudge`,
     * "Sound comes late? Nudge", in milliseconds (`SOUND_NUDGE`): what this device's sound takes to reach them beyond
     * what their browser says, which mouths and hands drawn to go with a sound wait for as well.
     */
    sound?: {
        off?: boolean;
        effects?: number;
        music?: number;
        voices?: number;
        hum?: boolean;
        echo?: boolean;
        words?: boolean;
        nudge?: number;
    };
    /** The size of text and controls, 1 being normal. */
    text?: number;
    /** Whether things move when they open and close. */
    motion?: boolean;
    /** Which wrist carries the console in a headset. */
    wrist?: "left" | "right" | "off";
    /** How far one turn goes in a headset, in degrees, turning a notch at a time. */
    turn?: 30 | 45 | 90;
    /** Which hand's stick moves them in a headset. */
    hand?: "left" | "right";
    /** Whether the view narrows while they move smoothly in a headset. */
    narrow?: boolean;
    /** Whether the view fades to black and back when the kit jumps them in a headset: a step, being stepped aside. */
    fade?: boolean;
    /** They prefer the world filling their screen: it is filled at their first press in each world. */
    full?: boolean;
    /** They prefer the intense way of moving at a desk: the mouse looks round and keys walk. */
    intense?: boolean;
    /**
     * How they prefer to move in a headset: `casual` (point at the floor to step there, turn a notch at a time) or
     * `intense` (one stick walks and the other turns, smoothly). Both are said, so a world can tell someone who chose
     * casual from someone never asked.
     */
    headset?: "casual" | "intense";
    /** How fast the view turns under a mouse or a finger, 1 being normal: from 0.25 to 3. */
    look?: number;
    /** How wide they see at a desk, top to bottom, in degrees: from 50 to 110. Left out, each world's own. */
    fov?: number;
    /**
     * Whether they see other people's pictures. A picture is fetched from wherever its owner keeps it, which tells
     * that place the visitor's address, so this is theirs to turn off. Left out, pictures are shown.
     */
    pictures?: boolean;
    /**
     * Whether they see people's own models (protocol/05-looks.md, "A model of your own"). Left out, they do, where a
     * world draws them. Turned off, everyone is drawn as their simple look.
     */
    models?: boolean;
    /**
     * Whether they see what other people write in a room, and may write there themselves. Left out, they do.
     * Turned off, nothing anyone writes is shown to them, and nobody is told.
     */
    chat?: boolean;
    /**
     * Whether anything people carry is fetched, drawn or run for them (protocol/17-items.md). Left out, it is, in
     * a world that has items. Turned off, it is off in the next world too: it is how they mute every item.
     */
    items?: boolean;
    /**
     * That other people's files (what their items are made of) are fetched only from the file hosts on the
     * visitor's own list (protocol/17-items.md, "Where a file is fetched from"). Only `false` travels: any world can
     * write a link, so turning loading from anywhere on can't come by one. It is turned on only by the visitor's own
     * press, in the place they are in. A `true` is dropped as it is read.
     */
    filesAnywhere?: false;
    /**
     * That other people's files are fetched only from the file hosts on the visitor's own list, the stricter choice
     * (protocol/17-items.md, "Where a file is fetched from"). Files come from where their notes say by default (the
     * owner, 2026-12-04). Only `true` travels: a link or a client can make it stricter, never looser. The older
     * `filesAnywhere: false` above is still read, and no longer means anything: every visitor who never touched the old
     * switch sent it.
     */
    filesOwnHosts?: true;
    /**
     * That every world's console is drawn in the visitor's client's own look, whatever skin the world has
     * (protocol/11-the-visitors-console.md, "A world's skin"). Off unless they choose it. Only `true` travels: a link
     * or a client may turn it on for them, and nothing turns it off but their own press.
     */
    ownLook?: true;
    /**
     * Which tabs of the menu they keep on their bar, by name, in the order they pinned them: `PINS_MOST` at most.
     * An empty list is a choice too: they took them all off. A name a world has no tab for is simply not shown
     * there. Only they pin: a world never does it for them.
     */
    pins?: string[];
    /**
     * Which things from their bag they keep on their bar, by their coordinates, in the order they pinned them:
     * `PINNED_ITEMS_MOST` at most (the owner, 2026-11-30: "user pinned items traveling across worlds seamlessly"). One
     * press on one there holds it, and a press on the one held puts it away. A thing a world doesn't allow is drawn
     * dimmed there, not dropped. Only they pin, as with tabs; and a thing is held from the bar only as it would be
     * from their Bag: where it is in their own bag, by the next world's rule (protocol/17-items.md).
     */
    pinnedItems?: string[];
    /**
     * What was in their hand, so that it is in their hand in the next world too; or `""`, when they put it away
     * themselves. A link can say this falsely, so a world acts on it only as far as is safe whoever wrote the
     * link: the thing is taken in hand only if it is in the visitor's own bag, as they signed it, and its logic
     * runs unasked only if it is the very script the link names. Anything else is as if nothing had been said.
     */
    holding?: HeldThrough | "";
    /**
     * What they wore on their head, so that they wear it in the next world too; or `""`, when they took it off
     * themselves. Taken up as `holding` is, and only as far: worn only if it is in their own bag, as they signed it,
     * where the next world draws items and lets them wear it.
     */
    wearing?: WornThrough | "";
    /**
     * Their size, as a headset read it (`PlayerSize`), so that their Docent is their size in the next world from the
     * first moment; or `""` when they turned "Drawn at my own size" off. It is a measurement of their body, so it is
     * never on a link and never taken from one: only their own client says it to the next world, in its first word.
     */
    size?: PlayerSize | "";
    /** Whether they are drawn at their own size in a headset ("Drawn at my own size"). Left out, they are. */
    ownSize?: boolean;
    /**
     * "Arrive unseen" (protocol/06-rooms.md, "Arriving in the room"): they arrive out of the room, and nobody sees them
     * until they join. Left out, or false, they arrive in the world's open room, seen, their microphone off. Their own
     * client says it both ways in its first word; an arrival, which a link writes, carries only `true`: a link can make
     * a visitor more private, never less (core `arrival.ts`).
     */
    unseen?: boolean;
    /**
     * What their Airlock does at a door that checks out ("Doors straight through", protocol/02-doors.md): `through`
     * goes straight through it, `ask` ("Ask at each door") shows the whole card first. Left out, `through`. A door with
     * anything off stops at the card either way. Only `ask` is always taken: `through` said by a link or a world never
     * turns a visitor's own `ask` off (`doorsSetting`).
     */
    doors?: "through" | "ask";
    /**
     * That they have been shown, once, what going straight through means and where to turn it off. Only `true`
     * travels, from anyone: a link can spare a visitor the note, and the note is all it spares.
     */
    doorsNoted?: true;
    /**
     * That they have been told, once, that the mouse looks round now and which keys bring the menu (moving the intense
     * way at a desk). Only `true` travels, from anyone: it spares them the line in the next world, and nothing else.
     */
    mouseNoted?: true;
    /**
     * "Keep a fault log" (protocol/11-the-visitors-console.md): whether the pages they visit keep a short log of what goes
     * wrong, on their own device. One switch for the world and for the client above it. Left out, each page's own. An
     * arrival carries only `false`: a link can stop a log, never start one they turned off (core `arrival.ts`).
     */
    faultLog?: boolean;
}
/** The most tabs of the menu a visitor may keep on their bar. */
export declare const PINS_MOST = 4;
/** The most things from their bag a visitor may keep on their bar. */
export declare const PINNED_ITEMS_MOST = 6;
/** The slowest and fastest the view may be set to turn, and the narrowest and widest it may be set to see. */
export declare const LOOK_RANGE: readonly [0.25, 3];
export declare const FOV_RANGE: readonly [50, 110];
/** The longest a set of settings may be on a link, in characters. */
export declare const SETTINGS_LINK_LIMIT = 900;
/**
 * "Sound comes late? Nudge" (protocol/11-the-visitors-console.md): milliseconds added to what the visitor's browser says
 * its sound takes to reach them, for a browser that says too little (Bluetooth headphones, often). From `least` to
 * `most`, in steps of `step`.
 */
export declare const SOUND_NUDGE: {
    readonly least: -100;
    readonly most: 400;
    readonly step: 50;
};
/** A nudge as it was said, on its nearest step within its range; undefined for anything not a number. */
export declare function cleanSoundNudge(v: unknown): number | undefined;
/** Settings as they were said, with everything unknown or out of range left out. Never throws. */
export declare function cleanSettings(input: unknown): TravelSettings;
/** Whether there is anything in them. */
export declare const hasSettings: (s: TravelSettings | undefined) => s is TravelSettings;
/** Settings as they go on a link: "" when there are none, or they would be too long to send. */
export declare function encodeSettings(settings: TravelSettings | undefined): string;
/** Settings read off a link. Anything unreadable is no settings at all. */
export declare function decodeSettings(text: unknown): TravelSettings;
