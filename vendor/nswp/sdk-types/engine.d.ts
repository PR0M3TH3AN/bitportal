export { acoustics, bounds, bump, check, claim, cover, door, events, gate, headset, jumped, kit, load, menu, moved, offers, open, play, playing, presence, run, save, say, target, view, who, worldMenu } from "./engine-menu.js";
export { frame } from "./engine-world.js";
export { hands } from "./engine-hands.js";
export { armTiles, armTilesPixels, engineConsole as console, consolePixels } from "./engine-console.js";
export { entryPlace } from "./engine-presence.js";
export { items, itemSecond, itemsInfo, itemTap, itemUse, model, press } from "./engine-items.js";
export { board, docent, DOCENT_POSE_FLOATS, figure, people, peopleInfo } from "./engine-people.js";
export { capturePreview, previewFaces, previewViews } from "./engine-panorama.js";
export { doorGlow } from "./engine-glow.js";
export { roomHear, roomHeard, roomSay, roomUnhear } from "./engine-room-values.js";
/** Bumped when what the functions take or give changes, so an engine's side can tell. 20: `cover()` and `bounds()`. 21: `playing()`. 22: `press()`. 23: `held.at`, where to draw the held thing. 24: `main()`, the client's main place. 25: `files` in a frame, grown when models that failed may come now. 26: `acoustics()`, the room's echo. 27: `doorGlow()` and its `glow` event, a door's light in its picture's colour. 28: `worldMenu()`, the world's own tile, and its `world-row` and `world-menu` events. 29: the menu on the arm: `hands()` takes grips and the head and answers `arm`; `armTiles()` and `armTilesPixels()`; `kit().armTile` and `armMenu`. 30: `hands()` answers `armPlace`, where the arch and the menu go on the forearm, given each grip's `along`. 31: `mainDoor()` and `still()`, and `kit().mainDoor`: the door to the main place drawn as its own. 32: `mainDoorPlaces()`, where that door stands where a world placed none. 33: `armPlace.aside`, null until the menu on the arm is known to be open. 34: `hands()` takes each pad's `ray` and `holds`, brings the arch to a wrist the other hand reaches for, and answers `armPointed`. */
export declare const VERSION = 34;
/** The kit this script was built from, as a world's manifest should say it (`"kit": NSWP.KIT`). */
export declare const KIT = "0.189.0";
/** Where the crossing's room is: "arriving" (doors shut, the world loading), "opening", "none", "leaving", "shut", or "failed". */
export declare function crossing(): string;
/**
 * How much of the world has arrived, from 0 to 1, or anything else (-1, say) for "loading, and nobody knows how much".
 *
 * - **Before the doors open,** the line of light over them fills. The page that starts the engine calls this as the
 *   engine downloads. `words` aren't shown there: the room's sign is the world's name and address.
 * - **Once the visitor is in** (after `ready()`, or asking for the menu, or on a page with no room), it is a line in the
 *   visitor's menu: `words` (plain text, at most 80 characters, "Loading the arena") and how far along. The menu,
 *   the way home and everything else work throughout. `loaded()`, or `loading(1)`, ends it.
 *
 * So a world that takes a while to be playable opens the doors as soon as there is something to see, and says what
 * it is still loading meanwhile, rather than keeping the visitor in the room.
 */
export declare function loading(fraction: number, words?: string): void;
/** The world has finished loading: the line in the visitor's menu that said it was still loading goes. */
export declare function loaded(): void;
/**
 * The world is ready to be stepped into: the doors open. Asking for the menu does this by itself, so a world calls
 * it only if it asked for its menu with `hold` true, to open the doors at a moment of its own choosing.
 */
export declare function ready(): void;
/** The world couldn't start: the doors stay shut, and the sign says why. Plain words, shown as text. */
export declare function failed(words: string): void;
/**
 * How the visitor arrived, as JSON. Reading it takes it out of the page's
 * address, as it must be: an arrival is for this visit and not for whoever
 * the address is shared with next.
 *
 * `form` is how to lay things out for them on a flat screen: "touch" or
 * "desk". It is how they were in the place they came from, where this device
 * can do the same, and otherwise what the device is.
 *
 * `settings` is what they had set where they came from (volumes, text size
 * and the rest). The menu and the sounds here begin from them already; an
 * engine with an interface of its own may read them too.
 *
 * `arrived` is false for someone who came by an ordinary link, and every
 * other field then has its plain value. `name` and `pubkey` are filled only
 * for someone signed in here, whose pass checks out for this site; otherwise
 * `guest` is true. It changes when they sign in or out in the menu: ask `who()`
 * when a `who` event comes. `canGoHome` says whether `home()` would lead anywhere, and
 * `signIn()` with it: both go to the visitor's own client.
 */
export declare function arrival(): string;
/**
 * Call once when the page comes up. `options` is JSON: `airlock` is the
 * Airlock to send a visitor through when they arrived without one of their
 * own, `signer` the sign-in address offered to a visitor no client
 * brought, `main` (`{ title, url }`, on the Airlock's site) the main place
 * offered to them, and `trustedClients` (https addresses) the clients this
 * page names, whose arrivals it believes for a sign-in address and a main
 * place's name. Returns what `arrival()` returns.
 */
export declare function start(options?: string): string;
/**
 * Send the visitor through a door. `destination` is JSON with `url`, and
 * `naddr` and `entryPoint` if the door has them. `state` is JSON saying how
 * they are leaving: `immersive` (from a headset session, which the engine
 * ends first), `joined`, `mic`, `moving`, `blocked`.
 *
 * Returns "" when they are on their way, or one word for why not: the page
 * is about to be left, so there is nothing to wait for.
 */
export declare function go(destination: string, state?: string): string;
/**
 * Take the visitor to their client's main place (`arrival.mainPlace()`, "Go to Cyberspace"): the first row of the
 * Travel tab, ahead of Home. Shows where it leads as it goes, its title and host. Returns false, and does nothing,
 * where there is none.
 */
export declare function main(state?: string): boolean;
/**
 * Whether a door to `url` is the door to the visitor's main place, to be drawn as that door and no other (taller, warm
 * neon, hyperspace inside: `kit().mainDoor`, docs/plans/the-cyberspace-door.md), as the Three.js kit draws its own.
 */
export declare function mainDoor(url: string): boolean;
/**
 * Where the door to the visitor's main place may stand in a world that placed none (docs/backlog/the-cyberspace-door.md,
 * State 2026-12-15; `mainDoorSpot` in the Three.js kit), as JSON: `{ "place": { "title", "url" } | null, "spots": [...] }`.
 * Given where visitors arrive and the way they face (`{ "at": [x, z], "yaw": degrees, "doors": [[x, z], ...], "centrepiece": { "at": [x, z], "half" } }`, yaw 0
 * facing -Z and growing to the left, as a camera's), the spots to try in order, each `{ x, z, facing, points }`: stand
 * the door at the first whose every point is floor a visitor can stand on (the engine's own rays), turned `facing`
 * degrees about up so its front faces them. Where none is, the one with the fewest points not clear, and failing any
 * spot clear of the world's doors, the same of `rest` (the spots near or hiding one): a world always has its door,
 * with a warning. The spot marked `middle` is straight ahead: taken only where it is clear. No main place (the visitor's client names none), no spots.
 */
export declare function mainDoorPlaces(json?: string): string;
/**
 * Whether the visitor wants things still: their look's Motion is off, or their system asks for less motion. What
 * moves by itself, as the hyperspace in the main place's door does, holds still while this is true. Cheap to ask; ask
 * it a few times a second at most.
 */
declare function wantsStill(): boolean;
export { wantsStill as still };
/** Take the visitor home: their own client's start. Returns false, and does nothing, when there is no way there. */
export declare function home(state?: string): boolean;
/**
 * The visitor asked to say who they are: to sign in, switch to another
 * profile, or go on as a guest. A world never asks that itself, so this
 * leaves for their own client, which asks them in its own way and brings them
 * back here, by name if they chose that. The menu offers it; call this from a
 * button of your own if you draw one. Returns false, and does nothing, when
 * they came through no client.
 */
export declare function signIn(state?: string): boolean;
/**
 * The visitor asked to change how they look. Their look is kept by their own
 * client and is the same in every world, so this leaves for it and brings
 * them back here wearing it. The menu offers it (a `figure` event); call this
 * then, or from a button of your own. A world never edits a look itself.
 */
export declare function changeLook(state?: string): boolean;
/**
 * The visitor asked to see their agents: their own client's to show, in its room (BitAgents), never a world's.
 * This leaves for it with the door back here, by the crossing's room, as every way out does. The menu offers it in
 * its BitAgents tab (an `agents` event, "Go to your agents"; where the browser can open it over the world, the menu does so and sends no event); call this then, or from a button of your own. Returns
 * false, and does nothing, towards a client on a site this page doesn't name, or with none.
 */
export declare function agents(state?: string): boolean;
/** Take the visitor to their doors: for a world that is someone's home, which offers this where it offers the way home. */
export declare function doors(state?: string): boolean;
