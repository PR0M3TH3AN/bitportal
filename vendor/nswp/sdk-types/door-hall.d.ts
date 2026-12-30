/**
 * A hall of doors (docs/backlog/a-feed-of-doors.md, "A first reading"; the orchestrator's names of 2026-12-02): a
 * corridor lined on both sides with doorways, the kit's own gates at their least distance apart (`DOOR_SPACING`),
 * that takes its doors from whatever feeds it, a page at a time. It builds the next stretch as the visitor nears the
 * end and takes away what is far behind, so it costs the same however far they walk. It knows nothing of feeds,
 * search or ranking: any world can line a hall with its own doors.
 *
 *   const hall = createDoorHall({ feed: async (cursor) => ({ doors, next }), device: () => "desk" });
 *   scene.add(hall.group);
 *   // each frame: hall.update(dt, head, camera); and the page's own canStand asks hall.canStand(x, z)
 *   hall.onGates(() => …);   // doors come and go: the page takes them for walking into, aiming and its door list
 *
 * Pictures: only a few doors show where they lead (`HALL_PICTURES_MOST`), those in sight first (`HALL_SIGHT`), and a door whose picture its feeder
 * hasn't cleared to load (`pictureNow` false: a stranger's server would see the visitor's address) shows none until
 * the visitor asks for that one (`seeWhereItLeads`). Its sign says so, in the kit's own words (`HALL_WORDS`).
 *
 * A page that is slow never leaves a blank wall: the corridor goes on as unlit arches under a sign saying more doors
 * are on their way, a page that failed is asked again with growing gaps, and a feed that has no more ends the hall
 * in a lit arch, facing back the way they came.
 *
 * Every doorway is a window from its first frame (docs/plans/doors-come-to-be-seen.md, "Every door is water at once"):
 * the door's own colour, and its picture fading up when it comes. Clear glass since 2026-12-16 (the owner: "I decided
 * that i no longer like that shader over the door images"; docs/backlog/doors-clear-again.md): the soft picture a
 * stand-in, the full ones of the nearest doors in sight in its place (`sharpen`).
 *
 * Arriving (`arriving: true`, §5a): a page's doors appear nearest first, each drawing in and settling a little after
 * the one before, and the end arch travels back to its new end over the same time; a door can be pressed (it is among
 * `gates()`) once it has settled. `again()` starts over in the same hall: what stands leaves, the arch comes back
 * toward the mouth, and the first page is asked for again. Where motion is turned down, all of it is in place at once.
 */
import * as THREE from "three";
import { type FoundThrough, type NostrEvent, type PortalDestination } from "@nswp/core";
import { type FarNames } from "./far-names.js";
import { type PortalGate } from "./home.js";
import { type GlowWalls, type GlowWallsOptions } from "./glow-walls.js";
/** One door a feeder hands the hall. The words on its sign beyond `label` and `why` are the kit's. */
export interface HallDoor {
    /** Where it leads, as a gate takes it. The hall never opens it: a door goes through the page's own way. */
    destination: PortalDestination;
    /** What the door is called, on its sign. Plain text, cut to 60 characters. */
    label: string;
    /** Why it is here ("Here because …"), a line under it. Plain text, cut to 80. */
    why?: string;
    /** The place's 360° picture, checked against its hash before it is shown. */
    picture?: {
        url: string;
        sha256: string;
    };
    /**
     * The place's small, soft copy of it (`pano-soft`, protocol/04-previews.md: at most 256x128 and 16 KB), checked
     * against its own hash: shown on every doorway standing before (or instead of) the full one. It
     * loads by the same rule as `picture` (`pictureNow`, or the visitor's own press).
     */
    soft?: {
        url: string;
        sha256: string;
    };
    /**
     * Whether its picture may load as the visitor nears it. False for a stranger's (their server would see the visitor's
     * address): then it loads only at the visitor's own press on that door (`seeWhereItLeads`).
     */
    pictureNow: boolean;
    /**
     * The place's own signed announcement, where the feeder has it. The kit checks it (signed, and naming where the door
     * leads) before it draws anything from it: the tiles beside the door, what kind of place it is. Nothing else a
     * feeder says about another world is drawn as the kit's.
     */
    announcement?: NostrEvent;
    /** A signed list of worlds that names this door's place, where the feeder has one: "Listed by …", once checked. */
    listedBy?: NostrEvent;
}
/** A page of doors, and how to ask for the next: its cursor, or null where there are no more. */
export interface HallPage {
    doors: HallDoor[];
    next: string | null;
}
/** How the visitor plays, for how much is drawn at once. */
export type HallDevice = "desk" | "phone" | "headset";
/** The most doorways standing at once, for how the visitor plays. Measured on the phone and headset sizes in trials/door-hall.mjs. */
export declare const HALL_DOORS_MOST: Readonly<Record<HallDevice, number>>;
/** The most doorways showing where they lead at once (the window's water is the heavy part). */
export declare const HALL_PICTURES_MOST: Readonly<Record<HallDevice, number>>;
/**
 * A hall window's picture, whatever size its file is: a doorway a few metres off shows no more than this, and it is a
 * quarter of the upload of a 2048x1024 panorama. Decoded to this size off the page's thread (`decodePanorama`).
 */
export declare const HALL_PICTURE_SIZE: Readonly<{
    width: number;
    height: number;
}>;
/**
 * Idle pictures kept by hash across all halls on the page, least recently shown evicted first. While pictures are
 * in use, idle ones can also fill unused desktop picture slots. Giving back the last active one restores this limit.
 */
export declare const HALL_PICTURES_KEPT = 8;
/**
 * Doorways taken away behind the visitor, kept as they were (sign, tiles, frame) to be stood again if they turn back,
 * rather than built afresh. The longest ago goes first, and is disposed then.
 */
export declare const HALL_GATES_KEPT = 8;
/** The kit's own words in a hall. A feeder gives only a door's `label` and `why`. */
export declare const HALL_WORDS: {
    readonly see: "See where it leads";
    readonly coming: "More doors are on their way";
    readonly retrying: "Couldn't load more. Trying again.";
    readonly end: "That's all for now";
};
export interface DoorHallOptions {
    /** Pages of doors: asked with null first, then with each page's `next` until it is null. */
    feed(cursor: string | null): Promise<HallPage>;
    /** How the visitor plays now. Left out, a desk. */
    device?: () => HallDevice;
    /** `"neon"` draws the doorways as lit edges (`frame: "wire"`); `"plain"`, the polished arch. Left out, plain. */
    look?: "plain" | "neon";
    /** The doorways' colour. */
    color?: THREE.ColorRepresentation;
    textColor?: string;
    /** Whether things may move for this visitor (their Motion): off, a door's water is still. */
    motion?: () => boolean;
    /** How a picture is fetched. Left out, the page's own `fetch`, with no credentials and no referrer. */
    fetch?: typeof fetch;
    /** The time now, in milliseconds. For tests. */
    now?: () => number;
    /**
     * Doors appear as they come (§5a of docs/plans/doors-come-to-be-seen.md): a page's doors nearest first, each
     * drawing in and settling `HALL_ARRIVING.gapS` after the one before, the end arch travelling back to its new end over
     * the same time. Left out (false), a page's doors stand at once, as they always did. Under `motion()` false, in
     * place at once either way.
     */
    arriving?: boolean;
    /**
     * The words over the end arch, by how many doors the hall holds: the page's own ("Search above" over a search hall
     * nobody has searched yet), or null for no sign at all. `undefined` gives the kit's own (`HALL_WORDS.end`). Left
     * out, always the kit's. Kept to the arch's width.
     */
    endWords?: (doors: number) => string | null | undefined;
    /**
     * Whether a door's full picture comes as the visitor nears it (`"near"`, the default: it takes the soft one's place on
     * the nearest few, `HALL_PICTURES_MOST`, the soft one only a stand-in while it loads), or never (`"never"`: every door
     * stays its soft picture, and nothing large is fetched). A door with no soft picture shows its full one on the nearest
     * few either way. "near" since the doors went back to clear glass (the owner, 2026-12-16; docs/backlog/
     * doors-clear-again.md): a soft picture seen clearly is a blur, which the water was there to hide.
     */
    sharpen?: "near" | "never";
    /**
     * How many of the nearest doorways have moving water; those further off are still (their swell stopped, the
     * cheapest form of the same window). Left out, `HALL_WATER_MOST` for how the visitor plays.
     */
    waterMost?: number;
    /**
     * The light each door gives off (the glow round its arch and the pool in front of it): `"picture"`, the default, its
     * own picture's colour, lifted (`doorGlowOf`), from its soft picture as it comes, eased in over `DOOR_GLOW_FADE_S`
     * (at once under reduced motion); a door with no picture, or before it comes, in the hall's colour. `"accent"`: every
     * door in the hall's colour. The frames, the signs and the tiles are the hall's colour either way.
     */
    glow?: "picture" | "accent";
    /**
     * Glowing walls behind its doors (glow-walls.ts): `true`, or their look (`color`, `height`, `density`, `fade`,
     * `motes`). They stand `HALL_WALL_X` out from its middle, behind both rows of doors and past where a visitor walks,
     * from its origin to `HALL_WALLS_PAST_END` beyond its end arch, and follow the arch as it travels. Their colour, left
     * out, is the hall's `color`, or the kit's blue where it has none. Light only: they tint the doors seen through them
     * at an angle, never cover them. Left out, none.
     */
    walls?: boolean | Pick<GlowWallsOptions, "color" | "height" | "density" | "fade" | "motes" | "moteColor">;
    /**
     * Whether the nearest of its far doors show their name alone, large enough to read from where the visitor stands
     * (far-names.ts). On, unless `false`.
     */
    farNames?: boolean;
    /**
     * What feeds it, where it gathers worlds (`FoundThrough`, @nswp/core's discovery.ts): `"search"`, `"feed"`,
     * `"ranked"`, `"starter"`, `"shop"` or `{ list: <its signer> }`. A door whose own announcement says it is found only
     * through doors (`["discovery", "doors"]`) is then left out (`hallMayShow`). Left out, a hall of the world's own doors,
     * or of the visitor's Saved Doors or history, which shows every door it is handed; a door that came through a list
     * signed by another key (its `listedBy`) is still left out there.
     */
    through?: FoundThrough;
}
/**
 * Whether a hall shows a door a feeder handed it, found the way the hall's are (protocol/01-worlds.md, "Found only
 * through doors"). Read from the door's own announcement, where it came with one: a world found only through doors is
 * left out of a hall that gathers worlds (`through` a search, a feed, ranking, a starter set, a shop, or a list by
 * another key), and out of any hall where it came only through a list another key signed (`listedBy`), unless that
 * hall is of doors that name it, Saved Doors, history or addresses given. A door with no announcement is shown:
 * nothing says it is found only through doors.
 */
export declare function hallMayShow(door: Pick<HallDoor, "announcement" | "listedBy">, through?: FoundThrough): boolean;
/** How far out from a hall's middle its glowing walls stand (`walls`): behind its doors (2.2 m), past where a visitor walks (2.05 m). */
export declare const HALL_WALL_X = 2.75;
/** How far past a hall's end arch its glowing walls run, so the arch never stands at a wall's raw edge. */
export declare const HALL_WALLS_PAST_END = 2.5;
/**
 * How many of the nearest doorways have moving water, for how the visitor plays: the rest are still. Every doorway
 * standing, as things are: trials/hall-frame-times.mjs (2026-12-04, made-up graphics on a phone-sized view) found 16
 * windows of water within a few per cent of the 4 a hall drew before, and still water no cheaper than moving, so
 * nothing is stilled by default. A world may still ask for fewer (`waterMost`).
 */
export declare const HALL_WATER_MOST: Readonly<Record<HallDevice, number>>;
/** A soft picture's size, as its window reads it (`pano-soft`'s own). */
export declare const HALL_SOFT_SIZE: Readonly<{
    width: number;
    height: number;
}>;
/** Soft pictures kept by their hash beyond those shown, every hall on the page sharing them: they are small (128 KB each on the graphics card). */
export declare const HALL_SOFTS_KEPT = 48;
/**
 * A slow connection (docs/plans/doors-come-to-be-seen.md §7a): soft pictures fetched at most `softs` at a time,
 * nearest first, each given up on after `softS` seconds for this visit; full ones only once every standing door's soft
 * one has come or been given up on, at most `full` at a time, each given up on after `fullS`, and dropped the moment
 * no doorway wants it. A door never waits for any of it.
 */
export declare const HALL_FETCHING: {
    readonly softs: 3;
    readonly softS: 8;
    readonly full: 2;
    readonly fullS: 20;
};
/** A full picture shown stays until its door is this much further off than the nearest few's furthest: a step back and forth changes nothing. */
export declare const HALL_PICTURE_HOLD_M = 2;
/**
 * The few full pictures go to the doors somebody can see, nearest first, and then to the nearest of the others: doors stand
 * at the sides, and on an upright phone the nearest few are all out of sight. A door counts as in or out of sight once it
 * has been so for `steadyS`, so that a quick turn of the head fetches nothing; `unseenM` is how much further off one that is out of sight counts.
 */
export declare const HALL_SIGHT: {
    readonly steadyS: 0.3;
    readonly unseenM: 1000;
};
/** How doors arrive in a hall that says `arriving` (§5a): the gap between one door and the next, how long one takes to settle, how far above it starts. */
export declare const HALL_ARRIVING: {
    readonly gapS: 0.15;
    readonly settleS: 0.6;
    readonly rise: 0.25;
    readonly riseHeadset: 0.08;
};
export interface DoorHall {
    /** Place and turn this: the corridor runs from its origin along its local −Z. */
    group: THREE.Group;
    /** May a visitor stand at (x, z), in the world's coordinates: inside the corridor, short of where it ends for now. */
    canStand(x: number, z: number): boolean;
    /** For continuous travel only. Also allows the sill of a visible, settled doorway. */
    canStandThrough(x: number, z: number): boolean;
    /**
     * The frame's step, with where the visitor's head is in the world, and the camera they look through (the page's own, in a
     * headset too): the doors in sight get the full pictures first. Without a camera, the nearest do.
     */
    update(dt: number, head: THREE.Vector3, camera?: THREE.Camera): void;
    /** The doorways standing now. */
    gates(): PortalGate[];
    /**
     * Be told when doorways come or go: told before one that goes is disposed, so a page drops it first. Returns how to
     * stop.
     */
    onGates(fn: () => void): () => void;
    /** Be told of each page of doors as it comes, as the feeder gave it (cleaned): for one question about all of them. */
    onPage(fn: (doors: readonly HallDoor[]) => void): () => void;
    /** What a doorway is: the door its feeder gave. */
    doorOf(gate: PortalGate): HallDoor | null;
    /** The visitor's own press on a door whose picture was held: it loads, for that door. */
    seeWhereItLeads(gate: PortalGate): void;
    /**
     * Start over in this hall, without making a new one: what stands leaves (backwards under motion, at once without),
     * its pages are forgotten, the end arch comes back toward the mouth, and the feeder is asked for its first page
     * again. Pictures already kept stay kept.
     */
    again(): void;
    /**
     * How it stands, for a page's tests and trials. `arriving`: doors still drawing in or settling. `end`: where the end
     * arch stands now and where it is going, in metres along the hall. `settled`: nothing arriving, the arch where it is
     * going, a page answered since it began (or since `again()`), and none being asked for: what a trial waits for.
     */
    info(): {
        doors: number;
        gates: number;
        /** Full pictures showing. */
        pictures: number;
        /** Soft pictures showing. */
        softs: number;
        /** Doorways standing whose water is still (past the nearest `waterMost`). */
        still: number;
        asking: boolean;
        state: "more" | "asking" | "retrying" | "done";
        says: string | null;
        to: number;
        arriving: number;
        end: {
            at: number;
            to: number;
        };
        /** Its glowing walls (`walls`), or null where it has none. */
        walls: ReturnType<GlowWalls["info"]> | null;
        /** Its far doors that show their name alone, or nothing (`farNames`). */
        names: ReturnType<FarNames["info"]>;
        settled: boolean;
        /** The hall's own clock, in seconds: what its arriving is timed by, whatever the page's frame rate. For trials. */
        time: number;
    };
    /** Take it all away. */
    dispose(): void;
}
/**
 * How the hall's pictures stand, for tests and trials: full pictures kept, kept with no doorway showing them
 * (`idle`), and pictures of either kind on their way now (`coming`: being fetched, checked and decoded), so that a test
 * can wait for them rather than for a while; and the soft ones kept.
 */
export declare function hallPicturesInfo(): {
    kept: number;
    idle: number;
    coming: number;
    softKept: number;
};
export declare function createDoorHall(o: DoorHallOptions): DoorHall;
