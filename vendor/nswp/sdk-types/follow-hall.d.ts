/**
 * A page taking a hall of doors' doorways as they come and go (the hall of doors, step 3; the orchestrator's names of
 * 2026-12-02). One kit piece for every page: our worlds', the template's, BitPortal's. The page keeps its own list of
 * doors, for walking into one and aiming at one, and its own way through the visitor's Airlock; this tells it what
 * came and what went (before the hall disposes it), and lists the hall's standing doors in a section of the menu.
 *
 *   const followed = followHall(hall, { add: (g) => doors.add(g), drop: (g) => doors.delete(g), travel: (g) => go(g), controls });
 *
 * **A feeder may not make the kit's claims.** A hall can be fed by any world's code. A feeder's own words (a door's
 * `label` and `why`) are drawn as the world's. What is said about another world is drawn only from what the kit itself
 * checked:
 * - **its announcement** (`HallDoor.announcement`): signed, and naming where the door leads; then the tiles beside it,
 *   what kind of place it is and what it does with items, from that announcement;
 * - **a list naming it** (`HallDoor.listedBy`): signed, and naming its world; then "Listed by …";
 * - **whether its site vouches for it:** never from a feeder. Its card says "Not checked", with "Check this site",
 *   which asks that site for its manifest at the visitor's own press (their address goes to that site only when they
 *   ask), and keeps the answer a day;
 * - **what people thought of it:** the kit's own tally (`createDoorRatings`), asked once for each page of doors.
 */
import { type Offer, type World, queryRelays } from "@nswp/core";
import type { DoorHall, HallDoor } from "./door-hall.js";
import type { PortalGate } from "./home.js";
import type { Controls } from "./ui/model.js";
/** The menu's section for a hall's doors, where a page names none. */
export declare const HALL_SECTION = "Doors here";
/** How long the answer to "Check this site" is kept, in milliseconds: a day. */
export declare const SITE_CHECK_KEPT_MS: number;
export interface HallPageHooks {
    /** A doorway came: put it in the page's own list (for walking into it, aiming at it). */
    add(gate: PortalGate): void;
    /** A doorway went: take it out. Told before the hall disposes it. */
    drop(gate: PortalGate): void;
    /** Take this door: the page's own way, through the visitor's Airlock. */
    travel(gate: PortalGate): void;
    controls: Controls;
    /** The menu section's name. Left out, `HALL_SECTION`. */
    section?: string;
    /** For what people thought of each place: the visitor's key here, and the people they follow where they have let this page see who that is. Left out, no ratings. */
    ratings?: {
        me(): string | null;
        counted(): readonly string[] | null;
        relays?: string[];
        query?: typeof queryRelays;
    };
    /** How a site's manifest is fetched. Left out, the page's own `fetch`. */
    fetch?: typeof fetch;
    /** Where "Check this site"'s answers are kept. Left out, the page's own `localStorage`. */
    storage?: Pick<Storage, "getItem" | "setItem"> | null;
    now?: () => number;
}
/** What the kit checked of one door: never more than it could check. */
export interface HallChecked {
    /** Its own announcement, where one came, was signed and names where the door leads. */
    world: World | null;
    /** The place, by its coordinate, where the kit knows it. */
    coordinate: string | null;
    /** What it offers, from that announcement only. */
    offers: Offer[] | null;
    /** Whose signed list names it, as a short npub, once checked. */
    listedBy: string | null;
    /** Its site's own word, where the visitor asked for it: true or false; null where nobody asked. */
    vouched: boolean | null;
}
export interface FollowedHall {
    /** What the kit checked of the door a doorway is. */
    checked(gate: PortalGate): HallChecked | null;
    /** "Check this site": ask that door's site whether it vouches for its announcement. Null where there is nothing to ask with. */
    checkSite(gate: PortalGate): Promise<boolean | null>;
    /** Stop: the page is told nothing more, and the section is emptied. */
    stop(): void;
}
/** Check what a feeder handed of a door: only what is signed and names where the door leads is kept. */
export declare function checkHallDoor(door: HallDoor): Omit<HallChecked, "vouched">;
export declare function followHall(hall: DoorHall, page: HallPageHooks): FollowedHall;
