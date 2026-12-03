/**
 * A hall of doors (docs/backlog/a-feed-of-doors.md, "A first reading"; the orchestrator's names of 2026-12-02): a
 * corridor lined on both sides with doorways, the kit's own gates at their least distance apart (`DOOR_SPACING`),
 * that takes its doors from whatever feeds it, a page at a time. It builds the next stretch as the visitor nears the
 * end and takes away what is far behind, so it costs the same however far they walk. It knows nothing of feeds,
 * search or ranking: any world can line a hall with its own doors.
 *
 *   const hall = createDoorHall({ feed: async (cursor) => ({ doors, next }), device: () => "desk" });
 *   scene.add(hall.group);
 *   // each frame: hall.update(dt, head); and the page's own canStand asks hall.canStand(x, z)
 *   hall.onGates(() => …);   // doors come and go: the page takes them for walking into, aiming and its door list
 *
 * Pictures: only the nearest doors show where they lead (`HALL_PICTURES_MOST`), and a door whose picture its feeder
 * hasn't cleared to load (`pictureNow` false: a stranger's server would see the visitor's address) shows none until
 * the visitor asks for that one (`seeWhereItLeads`). Its sign says so, in the kit's own words (`HALL_WORDS`).
 *
 * A page that is slow never leaves a blank wall: the corridor goes on as unlit arches under a sign saying more doors
 * are on their way, a page that failed is asked again with growing gaps, and a feed that has no more ends the hall
 * in a lit arch, facing back the way they came.
 */
import * as THREE from "three";
import { type NostrEvent, type PortalDestination } from "@nswp/core";
import { type PortalGate } from "./home.js";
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
 * Pictures no doorway shows any more, kept by their hash to be shown again without fetching, checking, decoding or
 * uploading them again, beyond those shown (`HALL_PICTURES_MOST`): walking back and forth costs nothing. Every hall on
 * the page shares them. The least recently shown goes first.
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
}
export interface DoorHall {
    /** Place and turn this: the corridor runs from its origin along its local −Z. */
    group: THREE.Group;
    /** May a visitor stand at (x, z), in the world's coordinates: inside the corridor, short of where it ends for now. */
    canStand(x: number, z: number): boolean;
    /** The frame's step, with where the visitor's head is in the world. */
    update(dt: number, head: THREE.Vector3): void;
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
    /** How it stands, for a page's tests and trials. */
    info(): {
        doors: number;
        gates: number;
        pictures: number;
        asking: boolean;
        state: "more" | "asking" | "retrying" | "done";
        says: string | null;
        to: number;
    };
    /** Take it all away. */
    dispose(): void;
}
/**
 * How the hall's pictures stand, for tests and trials: kept, kept with no doorway showing them (`idle`), and on their
 * way now (`coming`: being fetched, checked and decoded), so that a test can wait for them rather than for a while.
 */
export declare function hallPicturesInfo(): {
    kept: number;
    idle: number;
    coming: number;
};
export declare function createDoorHall(o: DoorHallOptions): DoorHall;
