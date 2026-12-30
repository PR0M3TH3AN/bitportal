/**
 * Items in play, drawn (protocol/17-items.md): the things an item sends out, what they do to the people they
 * reach, and the item's own logic.
 *
 * Who decides what, here:
 * - **The item's script** runs in its locked box on the device of whoever carries it (`item-box.ts`). It asks for
 *   one of a few things; this file does them, or doesn't.
 * - **Every device flies a thing the same way,** from the few numbers its sender said (`shotAt` in the core):
 *   straight on and falling, so it has to be aimed higher to go further.
 * - **It sticks to whatever solid shape it meets:** any mesh of the world. Nothing of the world has to be an
 *   item. It lets go after a few seconds, drops, and is gone.
 * - **The person a thing reaches decides that it did,** on their own device, and says so. Until they have, it
 *   only looks stuck to them, and drops off if they never say so.
 * - **What it does to them is the world's rule.** Where the world has none, it takes from their health
 *   (`HEALTH`), which comes back by itself.
 *
 * Nothing here runs anything of an item on anyone's device but its carrier's. What the others get is words: a
 * thing was sent out from here, going this way.
 */
import { type Item, type ItemLists } from "@nswp/core";
import * as THREE from "three";
import type { HeldLamps } from "./held-lamp.js";
import { type MadeOf, type Tracers } from "./bullets.js";
import { allowScript, mayHold, scriptAllowed } from "./hold.js";
import { type ItemBoxOptions } from "./item-box.js";
import type { Items } from "./items.js";
import type { Sounds } from "./sound.js";
/** Someone else in the room, as this needs them: where they are, what to stick things to, what they hold. */
export interface PlayPerson {
    pubkey: string;
    /** Where their head is, in the world. */
    head: THREE.Vector3;
    /** Something of theirs that moves with them, for a thing to stay stuck to. */
    body: THREE.Object3D;
    /** Their head, to put a bar over. */
    over: THREE.Object3D;
    /** The whole of their figure, which blinks while they have nothing left. */
    root?: THREE.Object3D;
    /** The item they say they hold, by its coordinate, and what is drawn for it. */
    holding: string;
    held: THREE.Object3D | null;
    /** Which way their head is turned, where known: for where on them a thing struck (`Landed.part`). */
    turn?: THREE.Quaternion;
}
/**
 * A thing sent come to rest, as a world's page is told (`PlayOptions.onLanded`, `play.on("landed")`;
 * docs/plans/games-with-items.md, 2): whose and what (`by`, the item's coordinate, the thing's name and id), where,
 * and on what: `"world"`, a person's key, or a world's own body. `part`: `head` where it passed within a ball the
 * size of that person's head (`HEAD_BALL`), else `body`; null on the world. `how`: `flown`, worked out by this page
 * from its flight; `said`, a person saying it reached them (or this visitor, on their own page). A person's say-so is
 * final for whether they were reached; a world that keeps score counts only `said` for people.
 */
export interface Landed {
    by: string;
    item: string;
    name: string;
    id: number;
    at: [number, number, number];
    on: string;
    object: THREE.Object3D | null;
    part: "head" | "body" | null;
    how: "flown" | "said";
}
/**
 * A world's own body (an NPC, an agent's figure) holding an item (`play.bodyHolds`; docs/plans/games-with-items.md, 4),
 * run by each page itself: its id (what `Landed.by` and `Landed.on` name it by), its head (where its eyes are and which
 * way it looks: for where it stands, and where on it a thing struck), and what is drawn of the item in its hand, which
 * the world draws (`DocentFigure.hold`): for its muzzle and its clips. `eye` is how high its eyes stand above its feet
 * (1.5 m left out), so things reach it as they would a person of that height.
 */
export interface PlayBody {
    id: string;
    head: THREE.Object3D;
    held: THREE.Object3D | null;
    eye?: number;
}
/**
 * Where a person's head is, for `Landed.part`: a ball this big about it, its middle so far behind and above their eyes,
 * turned with their head (docs/plans/games-with-items.md, 2: "a head is where the head is").
 */
export declare const HEAD_BALL: {
    readonly radius: 0.14;
    readonly back: 0.06;
    readonly up: 0.04;
};
/**
 * How near a thing's flight must have passed a person for their saying it reached them to be taken: within this many
 * metres of their shape, at any moment of its flight up to this many seconds on from now. Poses come about fifteen
 * times a second and pages disagree by a frame or two, so it is wide.
 */
export declare const HIT_MARGIN: {
    readonly metres: 1;
    readonly seconds: 0.5;
};
export interface PlayOptions {
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    /** What the visitor stands on: its height is the floor under them. */
    rig: THREE.Object3D;
    items: Items;
    sounds?: Sounds | null;
    /** What this place does with items. Nothing happens here where it is "none". */
    rule(): string;
    /**
     * This world's own lists of the items it takes (protocol/17-items.md, "A world's lists"). Nothing an item they
     * refuse sends out, sounds or plays is taken from anyone. Left out, every item the rule allows.
     */
    itemLists?(): ItemLists;
    /** Whether an item's own logic runs in this world, and where its box is served. Left out, items are shapes. */
    scripts?: boolean | ItemBoxOptions;
    /** Who this visitor is in the room, or null while they are in none. */
    me(): string | null;
    people(): PlayPerson[];
    /** Whether this visitor has muted what that person's items do. Asked only where items are allowed, not where they are the game. */
    itemsMuted?(pubkey: string): boolean;
    /** Say something of an item in play to the room. */
    tell(said: string): void;
    /**
     * Where a thing is aimed from and toward when this visitor sends one out. Left out, from beside their view, to where
     * it looks. Either way it leaves from the muzzle of what they hold where that is drawn in the scene, toward the same
     * point.
     */
    aim?: () => {
        from: THREE.Vector3;
        to: THREE.Vector3;
    } | null;
    /** Whether a shape of the world is solid to things sent out. Left out, every mesh that can be seen is. */
    solid?: (mesh: THREE.Mesh) => boolean;
    /** Be told when a thing sticks to a shape of the world: the world's own rule decides what that means. */
    onStruck?: (what: {
        object: THREE.Object3D;
        point: THREE.Vector3;
        by: string;
        name: string;
    }) => void;
    /** Be told of every thing sent that comes to rest, by anyone, on anything (`Landed`). `onStruck` is kept beside it. */
    onLanded?: (landed: Landed) => void;
    /**
     * How many things are flown or left lying at once, everyone's together, where a world wants more than the default
     * (`PLAY_LIMITS.flown`, 48: safe on a headset in a full room), up to `PLAY_LIMITS.flownTop` (192). No one sender has
     * more than `PLAY_LIMITS.flownEach` (12) either way.
     */
    flownMost?: number;
    /**
     * Which bullets glow as they fly (`ItemSend.bullet`): every one, every fourth and the last three of a magazine (left
     * out), or none. The others are seen by their flash and by what they strike.
     */
    tracers?: Tracers;
    /** Where the card with its count is on what this visitor holds, in the thing's own space. Left out, over its top. */
    counterAt?: () => [number, number, number];
    /** The lamps and lasers on what is held here (held-lamp.ts): the lasers' dots and beams are drawn from it. */
    lamps?: HeldLamps;
    /** Be told when this visitor's state changes, or what their item shows. */
    onChange?: () => void;
    /** Whether they are in a headset now: there, a thing goes where the hand points, and no ring is drawn. */
    presenting?: () => boolean;
    /** The world's own colour, for what is drawn of how the visitor is, and whether things may move for them. */
    theme?: () => {
        accent?: string;
        motion?: boolean;
    };
    /** Whether they are aiming along their item's sight now: then its own mark is what they aim by, and no ring is drawn. */
    sighting?: () => boolean;
    /**
     * The world is drawn by something else (another engine), which is the one that knows its shapes. Then nothing
     * here looks for what a thing ran into: each frame `snapshot()` says where each thing went, whatever draws the
     * world tests that, and says what it met with `met()` and where the floor is with `floored()`, a frame later.
     * Everything else is exactly as it is for a world drawn here: one flight, one set of rules.
     */
    deferred?: boolean;
    /**
     * The colours someone chose for what they hold: the visitor's own for their own key (or null, outside a room),
     * anyone else's as they said them. Left out, everything is the colour its maker gave it.
     */
    tintsOf?: (pubkey: string | null) => Record<string, string>;
}
export interface Play {
    /**
     * Resolves once items act here (true), or once that takes too long or fails (false): what runs them is a file of its
     * own, fetched when it is first needed (play-late.ts). A thing that acts is waited for before it is in hand; with
     * `item`, it is said where that takes a moment.
     */
    ready?(item?: Item): Promise<boolean>;
    /** What is said while the thing in hand can't act, since that file hasn't come; null where it can. */
    readonly notReady?: string | null;
    /** This visitor took an item in hand, with what is drawn for it; or put it away, with nulls. */
    held(item: Item | null, model: THREE.Object3D | null): Promise<void>;
    /**
     * The item's first press, and its second: what they do is its own to say. With `toward`, whatever the first
     * press sends out goes that way: where a visitor tapped or clicked.
     */
    use(toward?: THREE.Vector3): void;
    second(): void;
    /** Whether what they hold does anything on a press, and what its presses are called. */
    readonly does: {
        use: string;
        second: string;
    } | null;
    /** What their item shows of itself: its counter. */
    readonly words: string;
    /** How they are, by the rules of this place. */
    readonly health: {
        value: number;
        full: number;
    };
    /** A member said something of an item in play. */
    heard(from: string, said: string): void;
    /** A member left: what was theirs goes with them. */
    left(pubkey: string): void;
    update(dt: number): void;
    /** Be told of every thing sent that comes to rest (`Landed`), as `onLanded` is; returns a way to stop. */
    on(event: "landed", fn: (landed: Landed) => void): () => void;
    /** An item is drawn here that somebody else holds, or that lies here to be taken: what its bullets sound like is made ahead. */
    seen(item: Item): void;
    /**
     * A world's own body takes an item in hand, or puts it away with null (`PlayBody`): no script is run for it, ever (an
     * item's script runs only for the visitor carrying it); it fires by the item's note (`sendFor`). Each page runs the
     * world's bodies itself, so nothing of them is said to the room.
     */
    bodyHolds(body: PlayBody, item: Item | null): void;
    /**
     * A world's body sends one of what its item sends (the first, or `name`) toward `at`: from the muzzle on what is drawn
     * in its hand, flying by the item's note, counting its rounds and any supply the world gave it (`supply` with its id),
     * and playing the moments its note ties to sounds and clips. False where it isn't sent: none loaded, reloading, too
     * soon, or none carried.
     */
    sendFor(id: string, o: {
        at: THREE.Vector3;
        name?: string;
    }): boolean;
    /**
     * A world's say over how many of a thing this visitor carries beyond what is loaded (docs/plans/games-with-items.md,
     * 3): `carried`, and the most they may carry; null for no end of them, as an item has unless a world says. Kept in
     * this page only: nothing in the item, the bag or the room. Where its note says how many it holds (`rounds`), a
     * reload draws on what is carried, and with none carried a dry one can't reload; where it doesn't, each one sent
     * takes one, and with none it isn't sent. Either way its script is told `empty`.
     */
    supply(name: string, o: {
        carried: number;
        most: number;
    } | null, body?: string): void;
    /** So many more carried (a pack picked up), up to the most; nothing where no supply was said. For a body, by its id. */
    refill(name: string, n: number, body?: string): void;
    /** The switch of the lamp or the laser on what this visitor holds: heard by them. */
    clicked(what: "switch" | "laser"): void;
    /** Whether the dot of this visitor's own laser can be seen now: drawn, inside a flat screen's view, and with nothing before it. */
    readonly laserDotSeen: boolean;
    /** How many things a member of the room has sent out since this page began: for a world that counts what it gave. */
    sentBy(pubkey: string): number;
    /** For tests: what is in the air, stuck and lying, and what has happened. */
    info(): PlayInfo;
    /** Everything there is to draw this frame, as plain numbers: for a world drawn by another engine (`deferred`). */
    snapshot(): PlaySnapshot;
    /** A thing met a shape of the world, part of the way along a step `snapshot()` asked to have tested. */
    met(key: string, step: number, fraction: number, point: [number, number, number], ref?: string): void;
    /** Where the floor is under a thing that has let go. */
    floored(key: string, y: number): void;
    dispose(): void;
}
export interface PlayInfo {
    flying: number;
    stuck: number;
    falling: number;
    /** Where each thing is, and what it is stuck to: "world", a person's key, or "" in the air. */
    things: {
        by: string;
        id: number;
        state: string;
        on: string;
        onto: string;
        at: [number, number, number];
    }[];
    sent: number;
    /** How many of this visitor's things reached someone who said so. */
    landed: number;
    /** How many of other people's things reached this visitor. */
    taken: number;
    health: {
        value: number;
        full: number;
    };
    words: string;
    script: "none" | "running" | "stopped";
    /** Why the script last stopped, where it did: "silent", "asked", "no box", "failed". */
    stoppedBecause: string;
    /** Whether the mark that says "you hit someone" is showing. */
    marked: boolean;
    bars: Record<string, {
        value: number;
        full: number;
    }>;
    /** The last things to come to rest, as a world was told (`Landed`, without the object), newest last. */
    landings: (Omit<Landed, "object"> & {
        object: string | null;
    })[];
    /** What a world gives this visitor of each thing (`supply`): carried, and the most. */
    supply: Record<string, {
        carried: number;
        most: number;
    }>;
    /** A world's own bodies and what each holds: its item, how many are loaded, and whether it is reloading. */
    bodies: {
        id: string;
        item: string;
        left: number | null;
        reloading: boolean;
    }[];
    /**
     * People saying a thing reached them: taken; not taken because nothing flew near them (`HIT_MARGIN`); and not taken
     * because their word came after the thing was gone and forgotten (10 s on). And every other way a word that a
     * thing reached them goes untaken: said again (each is said twice: `again`), this page not in play (`away`), the
     * sayer muted here (`muted`), or not among the people this page knows just then (`unknown`).
     */
    hits: {
        kept: number;
        dropped: number;
        late: number;
        again: number;
        away: number;
        muted: number;
        unknown: number;
    };
    /** Marks left where bullets struck, bits thrown off, and what was struck last. Null before the first. */
    strikes: {
        marks: number;
        bits: number;
        last: MadeOf | null;
    } | null;
    /** The lasers that are on: whose, whether it meets anything, where its dot is and how wide. */
    lasers: {
        who: string;
        lands: boolean;
        at: [number, number, number];
        wide: number;
    }[];
    /**
     * Milliseconds one piece of a search for what a laser meets took, of the last thirty-one: the middle one, and the
     * longest; one at most in a picture. And all that is done for lasers in a picture, of the last 240: the mean, and the longest.
     */
    lasersTake: {
        usual: number;
        most: number;
    };
    /** The last sounds played of bullets, the kit's by their names and an item's own as "shot". */
    heard: string[];
}
/** What there is to draw, with nothing of any renderer in it. Distances are metres; a turn is x, y, z, w. */
export interface PlaySnapshot {
    things: {
        key: string;
        /** Which model: the hash its file is named by, and its box. */
        model: string;
        size: [number, number, number];
        /** The colours whoever sent it chose. */
        tints: Record<string, string>;
        state: "flying" | "stuck" | "falling" | "lying";
        /** What it is stuck to: "world", a person's key, or "". And what the engine said it met, where it said. */
        on: string;
        ref: string;
        at: [number, number, number];
        turn: [number, number, number, number];
        scale: number;
        /**
         * A step to test against the world's shapes: from `a` to `b`. Null where there is nothing to test. A thing
         * falls as it flies, so a step that took a while is a curve: `via` is then the places it passed between the
         * two, evenly spaced in time. Test from `a` through each to `b`, in order, and say how far along the whole
         * step the first meeting was (a meeting half way along the second of four pieces is 0.375).
         */
        test: {
            step: number;
            a: [number, number, number];
            b: [number, number, number];
            via?: [number, number, number][];
        } | null;
        /** It has let go and is falling: where is the floor under it? */
        down: boolean;
    }[];
    /** A streak of light behind a thing: points along its middle, each with how bright it is there, from 0 to 1. */
    trails: {
        key: string;
        color: string;
        width: number;
        points: [number, number, number, number][];
    }[];
    own: {
        /** The ring that says where a thing will go, and the mark that says one reached someone. */
        cross: boolean;
        mark: boolean;
        /** How they are, and how much of the bar to show, from 0 to 1. */
        health: {
            value: number;
            full: number;
            growing: number;
            down: boolean;
            shown: number;
        };
        /** How red the edge of the view is, from 0 to 1, and whether the view is breaking up. */
        red: number;
        glitch: boolean;
        /** What their item shows of itself. */
        words: string;
    };
    /** Animations of an item's own that began since the last snapshot: whose ("" for the visitor's own), and which. */
    clips: {
        who: string;
        name: string;
    }[];
}
export { allowScript, mayHold, scriptAllowed };
/** How far the view climbs with a bullet's shot, in radians (0.6 degrees), and how soon it is back, in seconds. */
export declare const BULLET_KICK: {
    readonly climbs: 0.0105;
    readonly seconds: 0.15;
};
export declare function createPlay(o: PlayOptions): Play;
