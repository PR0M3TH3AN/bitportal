import { type EventTemplate, type NostrEvent } from "./event.js";
import type { Issue } from "./result.js";
import { type ItemSale } from "./selling-terms.js";
export declare const ITEM_LIMITS: {
    readonly title: 60;
    readonly summary: 280;
    /** No side of an item is longer than this, in metres. A file that is larger is scaled down to fit. */
    readonly metres: 4;
    /** How many shapes its hit box may be made of, and how many moments may have an animation. */
    readonly colliders: 8;
    readonly clips: 16;
    /** The longest an address may be. */
    readonly url: 300;
    /** How many sounds of its own it may name, and how many things it may send out. */
    readonly sounds: 12;
    readonly sends: 4;
    /** The most letters on one of its buttons. */
    readonly label: 16;
    /** How many of its colours a holder may choose. */
    readonly tints: 4;
    /** The longest a trail behind a thing sent out may be, in seconds of its flight. */
    readonly trail: 0.6;
    /**
     * How it is held (`grip`, `carry`, `muzzle`; protocol/17-items.md, "Where it is held from"): at most two grips, a
     * point at most this far outside its box, and a grip's palm and fingers at least this many degrees apart.
     */
    readonly grips: 2;
    readonly gripReach: 0.1;
    readonly gripApart: 30;
};
/** A colour, as it is written: "#rrggbb". */
export declare const HEX: RegExp;
/**
 * A colour of the item that whoever holds it may choose: its name (which is also the name its model's material
 * goes by, as `tint:<slot>`), what a visitor is shown it as, and the colour it is until they choose.
 */
export interface ItemTint {
    slot: string;
    label: string;
    color: string;
}
/**
 * A thing an item may send out: a dart, a ball. It is a shape of its own, and it says, by name, which of the
 * item's sounds go with what happens to it. What it does to a person it reaches is said apart, in `effects`.
 */
export interface ItemSend {
    name: string;
    model: ItemFile;
    /** Its box in metres. */
    size: [number, number, number];
    /** Which of the item's sounds is heard when it lands and sticks, when it drops off, and when it reaches a person. */
    lands?: string;
    drops?: string;
    strikes?: string;
    /** Which is heard by whoever sent it, when it reaches a person: the tick that goes with a hit mark. */
    tells?: string;
    /**
     * A streak of light behind it as it flies, this many seconds of its flight long. It follows the arc the thing
     * flew, in the colour of the tint that has the thing's own name, where there is one.
     */
    trail?: number;
    /**
     * How it flies, where the item says (docs/plans/games-with-items.md, 1): metres a second, up to
     * `PLAY_LIMITS.speed`; seconds it stays stuck, up to `PLAY_LIMITS.stick`; how far its aim may be thrown off at
     * random, in radians either way, up to `PLAY_LIMITS.spread`; and how far it is sent above the aim, in radians,
     * -0.5 to 0.5. Where said, these are what it flies by, whatever the item's script asks.
     */
    speed?: number;
    stick?: number;
    spread?: number;
    lift?: number;
    /**
     * It is a bullet: too fast to be seen as a thing, and slowed by the air (protocol/17-items.md, "A bullet"). Metres a
     * second as it leaves, up to 1,000; how much the air slows it (`bulletAt` in play.ts); how far above the sight it is
     * sent and how far its aim may be thrown off, in radians. All four, or it isn't one. A reader that doesn't know
     * the word flies it by the numbers above.
     */
    bullet?: ItemBullet;
}
export interface ItemBullet {
    speed: number;
    slows: number;
    lift: number;
    spread: number;
}
/**
 * How many of a thing it sends an item holds, and how it is loaded (`rounds`): 1 to 99 of it; a reload of so many
 * seconds (0.1 to 10), and at least so many seconds between one sent and the next (0.05 to 5). Where an item says
 * it, the kit keeps the count, whatever its script counts.
 */
export interface ItemRounds {
    of: string;
    count: number;
    reload?: number;
    every?: number;
}
/**
 * What one of an item's things asks of a person it reaches. It is words, never code: "take 1 from their health".
 * The person's own device does it, by the rules of the world they are in, and may do nothing.
 */
export interface ItemEffect {
    /** Which of the things it sends out. */
    of: string;
    state: "health";
    /** How much is taken. A whole number from 1 to 5. */
    take: number;
}
/**
 * How an item is aimed, where it has a sight to aim by: the point of the sight, in the item's own space as it is
 * drawn (metres from the middle of its base, with its front toward -z), and how much narrower the holder sees
 * while they aim (1 is no narrower; 0.45 is the narrowest a renderer goes). It asks; the renderer decides.
 */
export interface ItemAim {
    at: [number, number, number];
    zoom: number;
}
/** How a hand closes on a grip (the artist's hands): round a handle, thumb to finger, or flat under it. A closed list. */
export declare const ITEM_CLOSES: readonly ["wrap", "pinch", "flat"];
export type ItemClose = (typeof ITEM_CLOSES)[number];
/**
 * How a thing is carried when nothing is being done with it: hanging in one hand, upright and steady before the
 * body, in both hands before the chest, brought up along its `aim`, or at the shoulder. A closed list; a body that
 * can't draw `shoulder` yet draws it as `side`.
 */
export declare const ITEM_CARRIES: readonly ["side", "level", "front", "aimed", "shoulder"];
export type ItemCarry = (typeof ITEM_CARRIES)[number];
/**
 * Where a hand takes an item (`grip`), in its own space as it is drawn (metres from the middle of its base, its
 * front toward -z): where the middle of the palm goes, the way the palm faces (out of it, toward the thing), the way
 * the fingers run, and how the hand closes. Optional: how far it closes (0 open to 1 closed, where its fingers meet
 * the thing), and where the index lies along a frame to pull a trigger.
 */
export interface ItemGrip {
    at: [number, number, number];
    palm: [number, number, number];
    fingers: [number, number, number];
    close: ItemClose;
    closed?: number;
    trigger?: [number, number, number];
}
/** What its two presses are called, for the buttons a visitor is shown: "Fire", "Reload". */
export interface ItemDoes {
    use?: string;
    second?: string;
}
/**
 * What an item can be, as its description says. A closed list: a world knows what each means, and ignores one it
 * doesn't. What happens when someone holds, sits on or touches it is the world's rule.
 */
export declare const ITEM_BEHAVIORS: readonly ["holdable", "sittable", "touchable", "readable", "wearable"];
export type ItemBehavior = (typeof ITEM_BEHAVIORS)[number];
/**
 * A hat: an item whose `behavior` is `wearable` and which `fits` the `head` (protocol/17-items.md, "Worn things").
 * Worn one at a time, at the Docent's head, in place of its look's own accessory.
 */
export declare const canBeWorn: (item: Pick<Item, "behaviors" | "fits">) => boolean;
/**
 * What a worn thing's model may have: far less than a held thing's, since everyone in a crowd wears one, and it is
 * on every head someone sees. From the artist's twelve hats (5 to 24 KB, 48 to 570 triangles, two or three
 * materials, no pictures): about four times the largest. A material to a colour its wearer may choose
 * (`ITEM_LIMITS.tints`), no picture, no skeleton and no morphs. A hat over this is not worn, and is never drawn
 * made simpler: a plain line says why.
 */
export declare const HAT_BUDGET: {
    readonly bytes: 100000;
    readonly triangles: 800;
    readonly meshes: 8;
    readonly materials: 4;
    readonly texture: 0;
    readonly joints: 0;
    readonly morphs: 0;
};
/** Where an item may go: placed in a room, or on one of a person's attachment points. */
export declare const ITEM_FITS: readonly ["place", "head", "back", "hand-left", "hand-right", "side"];
export type ItemFit = (typeof ITEM_FITS)[number];
/**
 * The moments an item may have an animation for (`clip`) and a sound for (`plays`). `reload`: a reload begins;
 * `reloaded`: it ends; `empty`: one is asked for with none left; `away`: it is put away. `rounds` is the clip for a
 * count, `#` in its name standing for how many are left (`pose#`): for a clip only.
 */
export declare const ITEM_MOMENTS: readonly ["idle", "touch", "held", "move", "use", "reload", "reloaded", "empty", "away", "rounds"];
export type ItemMoment = (typeof ITEM_MOMENTS)[number];
/** The moments a sound may go with: every one but a count's. */
export type ItemSoundMoment = Exclude<ItemMoment, "rounds">;
/** What `rounds` may say. */
export declare const ROUNDS_LIMITS: {
    readonly count: 99;
    readonly reload: readonly [0.1, 10];
    readonly every: readonly [0.05, 5];
};
/**
 * How a thing sent may fly, where its item says: each within what anything may, `PLAY_LIMITS`' speed, stick and
 * spread (said again here, so that this file reads nothing of play's; a test holds them the same), and a lift of
 * -0.5 to 0.5 radians.
 */
export declare const SEND_FLIGHT_LIMITS: {
    readonly speed: 40;
    readonly stick: 10;
    readonly spread: 0.1;
    readonly lift: 0.5;
};
/** What a bullet may say, said again here as the numbers above are: `BULLET_LIMITS` in play.ts, held the same by a test. */
export declare const SEND_BULLET_LIMITS: {
    readonly speed: 1000;
    readonly slows: readonly [0.001, 1];
    readonly lift: 0.05;
    readonly spread: 0.1;
};
export type ItemCollider = {
    shape: "box";
    centre: [number, number, number];
    size: [number, number, number];
} | {
    shape: "sphere";
    centre: [number, number, number];
    radius: number;
} | {
    shape: "capsule";
    centre: [number, number, number];
    radius: number;
    height: number;
};
/** A file an item names: where it is, and the SHA-256 its bytes must have. */
export interface ItemFile {
    url: string;
    sha256: string;
}
export interface ItemInput {
    /** Its name among its maker's items: lower-case letters, digits and hyphens. */
    d: string;
    title: string;
    summary?: string;
    /** The model: a GLB file, which every engine here reads. */
    model: ItemFile;
    thumb?: ItemFile;
    /** Its box in metres: width, height, depth. */
    size: [number, number, number];
    colliders?: ItemCollider[];
    /** Which animation in the file goes with which moment. */
    clips?: Partial<Record<ItemMoment, string>>;
    behaviors?: ItemBehavior[];
    fits?: ItemFit[];
    /** Who may use it: anyone, or only someone its maker has granted it to. */
    use?: "anyone" | "granted";
    /**
     * False: a guest account may not use it (`["guests", "no"]`, protocol/17-items.md, "Guests"), wherever they are.
     * Left out, guests may, where the world lets them.
     */
    guests?: boolean;
    /**
     * What it does of its own: a script, run only on the device of whoever carries it, shut away from everything
     * but its own item (protocol/17-items.md, "An item's own logic"). Named here, and run by nothing yet.
     */
    script?: ItemFile;
    /** Its own sounds, by name. Each is a small file, fetched and checked like its model. */
    sounds?: Record<string, ItemFile>;
    sends?: ItemSend[];
    /** How many of a thing it sends it holds, and how it is loaded: at most one for each. */
    rounds?: ItemRounds[];
    /** Which of its own sounds goes with which moment, for whoever draws it without its script. */
    plays?: Partial<Record<ItemSoundMoment, string>>;
    effects?: ItemEffect[];
    does?: ItemDoes;
    tints?: ItemTint[];
    aim?: ItemAim;
    /** Where a hand takes it: one grip, or two (the one further toward -x is the left hand's). */
    grips?: ItemGrip[];
    carry?: ItemCarry;
    /** Where what it sends leaves it: a point, only on an item that `sends` something. */
    muzzle?: [number, number, number];
    license?: string;
    /**
     * Sold through a platform (NSWP-10, "A maker's own note as the listing"): its price and the platform's terms, as
     * `nswp make-item --price` writes them (`saleFromTerms`). Signed, the note carries the sale's tags, its maker's share
     * under the signer's own key (`buildItem`'s `maker`). For sale only once it is registered with the service.
     */
    sale?: ItemSale;
}
export interface Item extends Required<Pick<ItemInput, "d" | "title" | "model" | "size">> {
    /** Who made it. */
    maker: string;
    /** Its coordinate: `37303:<maker>:<d>`. */
    id: string;
    summary: string;
    thumb: ItemFile | null;
    colliders: ItemCollider[];
    clips: Partial<Record<ItemMoment, string>>;
    behaviors: ItemBehavior[];
    fits: ItemFit[];
    use: "anyone" | "granted";
    /** Whether a guest account may use it: false where its maker said `["guests", "no"]`. */
    guests: boolean;
    script: ItemFile | null;
    sounds: Record<string, ItemFile>;
    sends: ItemSend[];
    rounds: ItemRounds[];
    plays: Partial<Record<ItemSoundMoment, string>>;
    effects: ItemEffect[];
    does: ItemDoes;
    tints: ItemTint[];
    aim: ItemAim | null;
    /** Where a hand takes it, the main hand's first: none where it doesn't say, and its holder works it out. */
    grips: ItemGrip[];
    /** How it is carried, or null where it doesn't say, or says a way this reader doesn't know. */
    carry: ItemCarry | null;
    muzzle: [number, number, number] | null;
    license: string;
    /** When its maker last described it, in seconds. */
    at: number;
}
/**
 * An item's box in its own space: from its colliders, else its size about the middle of its base. What its grips
 * and muzzle are held within.
 */
export declare function itemBox(item: Pick<Item, "size" | "colliders">): {
    min: [number, number, number];
    max: [number, number, number];
};
/**
 * The maker an unsigned item is tried under on the builder's own machine (docs/backlog/items-made-by-strangers.md):
 * no key's public half, so nothing signed by anyone is ever this one's. A reader takes an item under it only from
 * its own page's list (`createItems({ trying })`, on a host `isTryingHost` takes), never from a relay or another
 * person, and never says it to a room.
 */
export declare const TRYING_MAKER: string;
/** Whether a coordinate is an item tried unsigned (`TRYING_MAKER`'s): something only its builder sees. */
export declare const isTryingItem: (coordinate: string) => boolean;
/**
 * An unsigned description as a reader takes it, under `TRYING_MAKER`: for trying it on the builder's own machine.
 * Null where `itemProblems` finds an error. It is no signed item, and nothing here makes it one.
 */
export declare function tryingItem(input: unknown): Item | null;
/**
 * Everything wrong with an item's description, word by word, in words for its maker (protocol/17-items.md). `errors`
 * are what stop it being signed at all: `buildItem` is null exactly where there is one. `warnings` are what a reader
 * would leave out alone and the rest kept: an unknown behaviour, more sounds than it may have, words cut to fit. It
 * never throws, whatever it is given.
 */
export declare function itemProblems(input: unknown): {
    errors: Issue[];
    warnings: Issue[];
};
/**
 * An item's description, ready to be signed by its maker. Null if anything in it couldn't be used: a name that
 * isn't one, no title, a file that isn't an `https` address with a hash, or a size out of bounds.
 */
export declare function buildItem(o: ItemInput & {
    now: number;
    maker?: string;
}): EventTemplate | null;
/**
 * Read an item's description. Null for anything that isn't one, or names no usable model. What it doesn't
 * understand, it leaves out: an unknown behaviour, a shape that isn't one, a place it can't go. The signature is
 * the caller's to check (`verifyEvent`), and every file is checked against its hash by whoever fetches it.
 */
export declare function parseItem(event: NostrEvent | null | undefined): Item | null;
