/**
 * nswp-sdk/home — draws a home layout (spec §4.5) with Three.js, and the
 * standard portal that homes and worlds both use.
 *
 *   import { createHome } from "nswp-sdk/home";
 *   const home = createHome(layout);
 *   scene.add(home.group);
 *   // each frame: home.update(t, dt)
 *   // home.portals are the doors: send a visitor through with portal.go(p.destination)
 *
 * This is one renderer. A layout is data, so any other renderer can draw the
 * same home differently. Only the built-in catalogue is drawn here; a
 * published item (§10.4) appears as a marker of its place.
 */
import * as THREE from "three";
import { type Layout, type PortalDestination } from "@nswp/core";
import { type PortalWindowOptions } from "./three.js";
import { type DoorOffers } from "./door-offers.js";
import type { Offer } from "@nswp/core";
import type { Footprint, Seat } from "./solids.js";
export interface PortalGateOptions {
    /** First line of the sign above the portal. The address is always shown beneath it. */
    label?: string;
    /**
     * What kind of place it leads to, as that place's own announcement says: one of the core's `CATEGORIES`. The
     * sign then reads "A game at example.com". Left out, or anything else, and the sign says only the address.
     */
    category?: string | null;
    color?: THREE.ColorRepresentation;
    textColor?: string;
    /**
     * What the place it leads to offers, as that place's own announcement says: the core's `worldOffers`. The door
     * shows the eight a door shows, lit and dark, beside its frame. Left out, the door shows none: nothing is known.
     */
    offers?: readonly Offer[];
    /**
     * How the doorway's frame is drawn: `"alloy"`, the polished metal arch (the default), or `"wire"`, its edges as lit
     * lines on dark, for a place with a neon look. The opening, its glow and its sign are the same either way.
     */
    frame?: "alloy" | "wire";
    /**
     * Whether this is the door to the visitor's main place (main-door.ts): taller, warm neon round it, hyperspace inside,
     * the same in every world, whatever `color` and `frame` say. Left out: whether its address is the main place the kit
     * offers (`arrival.mainPlace()`).
     */
    main?: boolean;
}
export interface PortalGate {
    /** Place and turn this. The doorway stands on the floor at the group's origin and faces its local +Z. */
    group: THREE.Group;
    /** The surface to aim at: test rays against this. */
    target: THREE.Mesh;
    destination: PortalDestination;
    /** Whether it is the door to the visitor's main place, drawn as that door (`PortalGateOptions.main`). */
    readonly main: boolean;
    /** 1 while a visitor is aiming at the portal, 0 otherwise. The glow follows it. */
    aimed: number;
    /** What the place is called: the first line of its sign. */
    readonly name: string;
    setLabel(label: string): void;
    /**
     * Its name alone, large, in its sign's place while the visitor is far off (far-names.ts), or null for its sign as
     * ever. `words`: its lines. `letter`: their size, in metres. `down`: how far down it hangs, from the sign's first line
     * (0) to the sign's foot (1). `name` and `sign`: how much of each shows, 0 to 1. The door to the main place keeps its
     * sign.
     */
    setFarName(far: {
        words: string;
        letter: number;
        down: number;
        name: number;
        sign: number;
    } | null): void;
    /** Say what kind of place it leads to, on the sign: one of the core's `CATEGORIES`. Anything else says nothing. */
    setCategory(category: string | null | undefined): void;
    /**
     * Say what the people this visitor has reason to trust thought of the place, under the address: "★ 4.5 from 3"
     * (protocol/13-ratings.md). "" says nothing, which is what a door says when nobody they know has rated it.
     */
    setRating(mark: string): void;
    /**
     * Say on the sign what the place does with the things visitors carry, as its own announcement says
     * (protocol/17-items.md): "Items are part of play here", "No items here", or "Only some items here" where it has
     * lists of its own. A visitor is told before they go in. `allowed`, and a place that said nothing, says nothing: it
     * is the ordinary rule. `rule` is its rule's word, or the world itself (`items`, `items_only`, `items_refused`).
     */
    setItems(rule: string | {
        items?: string;
        items_only?: string[];
        items_refused?: string[];
    } | null | undefined): void;
    /**
     * The tiles beside the door that say what its world offers (door-offers.ts). Test rays against `offers.targets`,
     * ask `offers.offerOf` what a pointed-at tile means, and tell it with `offers.point` which one is pointed at.
     */
    offers: DoorOffers;
    /** Say what the place offers, when it is learned or changes: the core's `worldOffers`. */
    setOffers(offers: readonly Offer[]): void;
    /**
     * Show a preview of the destination through the portal (spec §5.8), clear glass unless water is asked for
     * (`PortalWindowOptions`: `surface`, `picture`, `motion`). Returns the window, for a world that needs to hide it
     * while it photographs itself, or ripple it where someone crosses (`ripplePortal`).
     *
     * The picture is given back with the doorway, unless `keepPicture`: then it stays the caller's, for a caller that
     * keeps pictures to show again (a hall of doors keeps the last few by their hash). A window taken out of the doorway
     * (`removeFromParent`) is the caller's to dispose; the doorway forgets it at its next `showThrough`.
     */
    showThrough(pano: THREE.Texture | null, opts?: Pick<PortalWindowOptions, "surface" | "picture" | "motion" | "field"> & {
        keepPicture?: boolean;
    }): THREE.Mesh;
    /**
     * The colour of the light the doorway gives off (the glow round its arch and the pool on the floor in front of it):
     * a door's own, as its picture gives it (`doorGlowOf`, docs/plans/door-glow-from-its-picture.md), or null for its
     * colour as made. Eased there over `fade` seconds (`DOOR_GLOW_FADE_S`); 0 is at once. The frame, its veil, its sign
     * and its tiles keep the colour it was made with.
     */
    setGlow(color: THREE.ColorRepresentation | null, opts?: {
        fade?: number;
    }): void;
    /** The colour its light is now, as `"#rrggbb"`: for tests and trials. */
    readonly glowColor: string;
    update(t: number, dt: number): void;
    /**
     * Take the doorway away for good: out of whatever holds it, and everything it made given back to the GPU (its sign,
     * its veil and glow, its offers, its frame's material, and the window and picture `showThrough` was handed). The
     * shapes every doorway shares are kept. For a place whose doors come and go (a hall of doors). Nothing it does after
     * this does anything.
     */
    dispose(): void;
}
/** The doorway's modelled frame, built once and shared by every doorway. Draw it in alloy (alloy.ts). */
export declare function archFrameGeometry(): THREE.BufferGeometry;
/**
 * The shape of a doorway's light, every doorway's (`gateGlow`): two upright sheets round the arch, a hand's width in
 * front and behind, and the pool on the floor (its corners laid on the floor by the shader, `floor`), in one shape, so
 * a doorway's light is one thing drawn, not three (the performance session: a hall of fifteen neon doors drew 45, the
 * floor's fifteen every frame, wherever the visitor looked, since its corners move in the shader and it was never left
 * out). Its bounds are where the shader puts it, so a doorway behind the visitor isn't drawn at all.
 */
export declare function gateGlowGeometry(): THREE.BufferGeometry;
/**
 * A wire doorway's frame: thin lit tubes along the arch's inner and outer edges, front and back, and across its feet.
 * One shape for every wire doorway; each has its own colour.
 */
export declare function wireFrameGeometry(): THREE.BufferGeometry;
export { DOOR_GLOW_FADE_S, DOOR_GLOW_STRENGTH } from "./gate-size.js";
export declare function createPortalGate(destination: PortalDestination, opts?: PortalGateOptions): PortalGate;
export interface HomeOptions {
    textColor?: string;
    /** Relay hints written into portal destinations, so an Airlock can find the worlds. */
    relays?: string[];
    /** Add a soft overall light and a key light, for things of your own that need them. The home's own models don't. Default true. */
    lights?: boolean;
    /** Draw the sky, the ground and the skyline. Default true. Pass false to stand the home in a place of your own. */
    environment?: boolean;
}
export interface Home {
    group: THREE.Group;
    /** The home's doors, in layout order. */
    portals: PortalGate[];
    /** Placements this renderer doesn't draw (published items), shown as markers. */
    markers: number;
    /**
     * What stands on the floor (docs/plans/seats.md): each bench, table, lamp, plant and plinth's footprint, in the
     * home's own frame (its group's), for a page to make solid where it puts the home.
     */
    solids: Footprint[];
    /** Where one may sit, in the same frame: each bench's seat, one place for every 0.6 m of it. */
    seats: Seat[];
    update(t: number, dt: number): void;
}
/**
 * A soft round glow, to put round something that gives off light. Drawn from the shared label atlas: added light
 * comes out the same in any order, so a world's halos are one draw together, where each was a draw of its own.
 */
export declare function createHalo(color: THREE.ColorRepresentation, size: number): THREE.Sprite;
/**
 * Draw a home layout. Positions are metres from the home's origin, which is
 * where the returned group sits. The home stands under its own sky, and
 * everything built in is modelled metal with seams of light in the room's accent.
 */
export declare function createHome(layout: Layout, opts?: HomeOptions): Home;
export { PORTAL_WIDTH, PORTAL_HEIGHT } from "./models.js";
export { leadsToMainPlace } from "./main-door.js";
export { halfViewOf, itemInReach, NOT_SHOWN, reachSpot, REACH_ROOM, REACH_SPOTS, type ItemInReach, type ItemInReachOptions, type ReachSpotOptions } from "./item-in-reach.js";
export { centrepieceSetting, mainDoorCandidates, mainDoorSetting, mainDoorSpot, mainDoorTries, MAIN_DOOR_ROOM, MAIN_DOOR_SPOTS, type Centrepiece, type MainDoorCandidate, type MainDoorSpot, type MainDoorSpotOptions, type MainDoorTry, type MainDoorWhy } from "./main-door-spot.js";
export { createDoorOffers, doorOfferPlaces, OFFER_COLUMN_X, OFFER_ICONS, OFFER_TILE, OFFER_TILES_KEPT, offerTilesInfo, offerTilesOf, type DoorOffers, type DoorOffersOptions } from "./door-offers.js";
export { createEnvironment, GROUND, type Environment, type EnvironmentOptions } from "./environment.js";
export { createGlowWalls, GLOW_MOTES_MOST, GLOW_RUN_SHORTEST, GLOW_WALL_COLOR, GLOW_WALL_DENSITY, GLOW_WALL_FADE, GLOW_WALL_HEIGHT, GLOW_WALL_LANE, type GlowRun, type GlowSegment, type GlowWalls, type GlowWallsOptions } from "./glow-walls.js";
export { MeshBuilder, type Paint, type BoxOptions, type Frame, type V3, type P2 } from "./mesh.js";
export { createAlloy, type Alloy, type AlloyOptions } from "./alloy.js";
export { addArchFrame, addBench, addStool, STOOL_HEIGHT, addCrystal, BENCH_LENGTH, BENCH_LONGEST, BENCH_SHORTEST, addGyro, addHelix, addKnot, addLamp, addPictureFrame, addPlant, addPlinth, addSpiral, addTable, addTree, addWall, bandProfile, loopFrames, metalTone, mouldingPaint, mouldingProfile } from "./models.js";
export { BODY_RADIUS, cleanFootprint, cleanSeat, createSeats, createSolids, FOOTPRINT_MOST, inFrame, onFootprint, SEAT_PLACE, seatPlaces, type Footprint, type Seat, type Seats, type Solids } from "./solids.js";
export { facingStep, freePlace, frontOf, placesOf, routeTo, throughDoorway, SEAT_FRONT_M, SEAT_NEAR_M, SEAT_TAKEN_M, seatWords, taken, type SeatPlace } from "./seating.js";
