/** How fast things fall, in metres a second, each second. The same everywhere, so an arc is the same for all. */
export declare const GRAVITY = 9.8;
export declare const PLAY_LIMITS: {
    /** The fastest anything may be sent out, in metres a second. */
    readonly speed: 40;
    /** The longest a thing may stay stuck where it landed, in seconds. */
    readonly stick: 10;
    /** The most a thing's aim may be thrown off at random, in radians either way: about six degrees. */
    readonly spread: 0.1;
    /** The longest a thing may fly before it is gone, in seconds. */
    readonly life: 5;
    /** How far from the middle of a world anything may be said to start, in metres. */
    readonly far: 10000;
    /** How many things one person may send out: a burst, and then so many a second. */
    readonly burst: 8;
    readonly perSecond: 6;
    /**
     * How many of anyone's things are flown or left lying at once, by default: safe on a headset in a full room. The
     * oldest go first. A world may raise it by its own code, to `flownTop` at most; and no one sender, a visitor or a
     * world's own body, has more than `flownEach` of them at once.
     */
    readonly flown: 48;
    readonly flownEach: 12;
    readonly flownTop: 192;
    /** How long a hit may wait for the person hit to say so, in seconds, before the thing drops off them. */
    readonly agree: 0.6;
    /** The most an item's own words may be: its counter. */
    readonly words: 24;
};
/** One thing sent out: which of its item's things it is, where it started, and how it was going. */
export interface Shot {
    /** Its number among the things its sender has sent out on this visit. */
    id: number;
    /** Which of the item's described things it is. */
    name: string;
    from: [number, number, number];
    /** Metres a second. */
    velocity: [number, number, number];
    /** How long it stays where it lands, in seconds. */
    stick: number;
    /**
     * How much the air slows it, where its item says it is a bullet (`ItemSend.bullet`). Never said to a room: whoever
     * draws it takes it from the item (`flownAs`). Left out, nothing slows it.
     */
    slows?: number;
}
/**
 * What a bullet may be (`ItemSend.bullet`; protocol/17-items.md, "A bullet"): how fast, how much the air slows it, and
 * when it is gone, in seconds and in metres of its way. How often one may be sent is as for anything else (`PLAY_LIMITS`).
 */
export declare const BULLET_LIMITS: {
    readonly speed: 1000;
    readonly slows: readonly [0.001, 1];
    readonly life: 2;
    readonly way: 800;
};
/**
 * A thing sent out, as it is said to a room. Null if it couldn't be: no name, a place or a speed that isn't a
 * number. Speed and stick are brought within their ceilings here, and again by whoever reads it.
 */
export declare function buildShot(o: Shot): string | null;
/**
 * Read what a member said they sent out. Null for anything that isn't one. `most`: the fastest it may be, where the
 * reader looks at the item afterwards (`flownAs`); left out, the fastest anything but a bullet may be.
 */
export declare function parseShot(text: unknown, most?: number): Shot | null;
/** A thing sent as its own item lets it fly: a bullet up to its own speed, slowed by the air; anything else as ever. */
export declare function flownAs(shot: Shot, bullet?: {
    speed: number;
    slows: number;
}): Shot;
/**
 * How far a bullet has flown along the way it was sent, how far it has fallen below it, and how fast it still goes,
 * `t` seconds after it was sent at `speed`. The air slows it by `slows` times its speed to the power 1.5, which is near
 * enough to what is measured from 900 to 300 metres a second, and has an answer in one step: so everyone gets the same,
 * however often they draw. With u = 1 / √speed, u grows evenly with time.
 */
export declare function bulletAt(speed: number, slows: number, t: number): {
    way: number;
    fall: number;
    speed: number;
};
/** How long a bullet takes to fly so many metres of its way: endless where the air stops it before that. */
export declare function bulletTakes(speed: number, slows: number, way: number): number;
/** Where a thing is, `t` seconds after it was sent out: straight on, and falling; a bullet slower as it goes. */
export declare function shotAt(shot: Pick<Shot, "from" | "velocity" | "slows">, t: number): [number, number, number];
/** Someone saying a thing reached them: whose it was, which, and where on them (from their feet, in metres). */
export interface Hit {
    /** Who sent it out. */
    by: string;
    id: number;
    /** Where it struck, from the middle of where they stand, at floor height. */
    at: [number, number, number];
}
export declare function buildHit(o: Hit): string | null;
export declare function parseHit(text: unknown): Hit | null;
/** Something an item did that the others see or hear: one of its own sounds, or one of its own animations. */
export interface Did {
    kind: "sound" | "clip";
    name: string;
}
/**
 * A movement of an item's that is a pose and not a moment: its name begins with this. A pose stays as it ended,
 * until another pose is played: the darts left in a magazine, a lid that is open. Any other movement is played
 * once and the thing is as it was. Which is which is its maker's to say, in the name they give it in the model.
 */
export declare const POSE = "pose";
export declare const isPose: (clip: string) => boolean;
export declare function buildDid(o: Did): string | null;
export declare function parseDid(text: unknown): Did | null;
/**
 * The colours a visitor is offered for an item's tints. Whoever reads a colour takes any that is written as one;
 * these are only what the kit's own menu steps through.
 */
export declare const TINT_PALETTE: readonly {
    name: string;
    color: string;
}[];
/** A holder's choice of colours, kept to the tints the item says it has and to colours written as colours. */
export declare function cleanTints(item: {
    tints: readonly {
        slot: string;
    }[];
} | null | undefined, chosen: unknown): Record<string, string>;
/** The colours someone chose for what they hold, as they say them to a room: "tint:accent=f2691c,dart=35f0e0". */
export declare function buildTints(chosen: Record<string, string>): string;
/** Read them. Null for anything that isn't that; an empty choice is "as its maker made it". */
export declare function parseTints(text: unknown): Record<string, string> | null;
/** What is on, of a held thing's own lamp and laser (protocol/17-items.md, "A lamp and a laser"). */
export interface Lit {
    lamp: boolean;
    laser: boolean;
}
/** As its holder says it to a room: "lit:lamp,laser", "lit:lamp", "lit:laser", and "lit:" for both off. */
export declare function buildLit(lit: Lit): string;
/** Read it. Null for anything that isn't one of those four. */
export declare function parseLit(text: unknown): Lit | null;
/**
 * What someone wears on their head, as they say it to a room (protocol/17-items.md, "Worn things"): the hat's
 * coordinate and the colours they chose for it, as a held thing's are said: "wear:37303:<maker>:party
 * tint:cone=ff5fa2,pom=ffe14d". "wear:" alone is wearing nothing. Everyone who hears it fetches and checks the hat
 * for themselves, or draws none.
 */
export declare function buildWear(item: string, tints?: Record<string, string>): string;
/** Read it: the hat ("" for none) and its colours. Null for anything that isn't that. */
export declare function parseWear(text: unknown): {
    item: string;
    tints: Record<string, string>;
} | null;
/**
 * The state a world keeps of a person, where it keeps none of its own: health. It is theirs to say, as a hit is.
 * A world with a game of its own defines what it likes; this is what a place that only allows items has.
 */
export declare const HEALTH: {
    /** How much someone has when nothing has reached them. */
    readonly full: 5;
    /** The most one thing may take at once. */
    readonly most: 5;
    /** After this long with nothing reaching them, it begins to come back, in seconds. */
    readonly restSeconds: 4;
    /** And then one comes back every so many seconds, until they are full. */
    readonly regenSeconds: 1;
    /** How long they stay at nothing before they are back to full, in seconds. Nothing reaches them meanwhile. */
    readonly downSeconds: 3;
};
/** How much of something a person has, as they say it to the room: "st:health,3,5". */
export interface PersonState {
    name: "health";
    value: number;
    full: number;
}
export declare function buildState(o: PersonState): string | null;
export declare function parseState(text: unknown): PersonState | null;
/**
 * What a person has after something reached them, by the rules of a place with none of its own: `by` is taken
 * (never more than `HEALTH.most` at once, never below nothing).
 */
export declare function struck(value: number, by: number): number;
/**
 * Where along the way from `a` to `b` a thing first meets a person: a standing capsule of `radius`, from their feet
 * at `feet` up to `height`. Returns how far along (0 at `a`, 1 at `b`), or null if it passes them by. A person is
 * a simple shape that things can hit, and never the drawn figure.
 */
export declare function meetsPerson(a: readonly number[], b: readonly number[], feet: readonly number[], height: number, radius: number): number | null;
/** A person's shape for things to hit: how tall, and how wide, in metres. */
export declare const PERSON_SHAPE: {
    readonly radius: 0.28;
};
/**
 * Everything an item's script may ask of the kit, and how often (protocol/17-items.md, "An item's own logic").
 * A closed list: a script that asks for anything else is asking for nothing. Each is `burst` at once, and then
 * `perSecond`.
 */
export declare const ITEM_ASKS: {
    /** Play one of its own sounds, by name. */
    readonly play: {
        readonly burst: 6;
        readonly perSecond: 6;
    };
    /** Play one of its own animations, by name. */
    readonly clip: {
        readonly burst: 8;
        readonly perSecond: 8;
    };
    /** Send out one of the things it has described. */
    readonly send: {
        readonly burst: 8;
        readonly perSecond: 6;
    };
    /** Show its own words: a counter. */
    readonly show: {
        readonly burst: 8;
        readonly perSecond: 8;
    };
    /** Begin a reload, where its note says how many it holds (`rounds`): the kit keeps the count. */
    readonly reload: {
        readonly burst: 2;
        readonly perSecond: 2;
    };
};
export type ItemAsk = keyof typeof ITEM_ASKS;
/**
 * What an item's script is told of: its own item, and the passing of time. Nothing of the visitor or the world.
 * Where its note says how many it holds (`rounds`), the kit keeps the count and tells it: `sent` (with how many are
 * left), `empty` (one was asked for with none left), `reloading` and `reloaded`.
 */
export declare const ITEM_EVENTS: readonly ["held", "away", "use", "second", "tick", "sent", "empty", "reloading", "reloaded"];
export type ItemEvent = (typeof ITEM_EVENTS)[number];
/** The longest an item's script may be, in bytes, and how long it may go without answering before it is stopped. */
export declare const SCRIPT_LIMITS: {
    readonly bytes: 64000;
    readonly silentMs: 3000;
};
/** A gate that lets `burst` through at once and then `perSecond`: for what one person, or one script, may ask. */
export declare function createRate(burst: number, perSecond: number): {
    take(nowMs: number): boolean;
};
/** An ask as the kit takes it from a script: its name on the list, and what goes with it, tidied. Null otherwise. */
export declare function cleanAsk(name: unknown, args: unknown): {
    ask: "play" | "clip";
    name: string;
} | {
    ask: "send";
    name: string;
    speed: number;
    stick: number;
    lift: number;
    spread: number;
} | {
    ask: "show";
    text: string;
} | {
    ask: "reload";
} | null;
