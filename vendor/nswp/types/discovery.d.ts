/**
 * Worlds found only through doors (protocol/01-worlds.md, "Found only through doors"; protocol/08-lists.md, "Worlds
 * found only through doors"; docs/plans/worlds-found-only-through-doors.md). A world whose announcement says
 * `["discovery", "doors"]` is left out of everything that gathers worlds, and still shown wherever someone is led to it:
 *
 * - **left out of** search, feeds and their sorts, halls built by ranking, starter sets, lists by anyone but the
 *   world's own key, and shop browsing;
 * - **still shown through** a door that names it (any world's, any key's), a list by its own key, the visitor's own
 *   Saved Doors and history, and its exact address (an `naddr` or a link pasted into Travel or the Airlock).
 *
 * Every gatherer asks the one filter, `gathered(things, through, worldOf)`, so a new feed can't forget it.
 *
 *   const shown = gathered(results, "search", (r) => r.world);
 *   const listed = gathered(list.worlds.map(worldByCoordinate), { list: list.pubkey! });
 *
 * It is the maker's wish, which a compliant client keeps. It is not secrecy: the announcement is public on relays, and a
 * client that ignores the tag can still list it. A world that must be closed to people is by invitation.
 */
import type { Discovery } from "./constants.js";
import type { World } from "./world.js";
/**
 * How a world came to be shown. Ways a world is gathered with others (a doors world is left out of them):
 * `search` (words, topics, a maker's name), `feed` (any feed and its sorts), `ranked` (a hall or shelf built by
 * ranking), `starter` (a starter set), `shop` (shop and catalogue browsing), `{ list: <pubkey> }` (a list, by the key
 * that signed it). Ways someone is led to it (it is shown): `door` (a door that names it), `saved` (the visitor's
 * Saved Doors), `history` (where they have been), `address` (its exact address, given).
 */
export type FoundThrough = "search" | "feed" | "ranked" | "starter" | "shop" | "door" | "saved" | "history" | "address" | {
    readonly list: string;
};
/** The ways someone is led to a world, where a doors world is shown as any world is. */
export declare const LED_THROUGH: readonly ["door", "saved", "history", "address"];
/** The ways worlds are gathered with others, where a doors world is left out. A list is one, unless it is by the world's own key. */
export declare const GATHERED_THROUGH: readonly ["search", "feed", "ranked", "starter", "shop"];
/** What `discoveryOf` reads: a world as `parseWorldEvent` gives it, or its announcement as relays give it. */
export type DiscoverySaid = Pick<World, "discovery"> | {
    readonly tags: readonly (readonly string[])[];
};
/**
 * Where a world may be found, as its maker says: `doors` or `open`. It reads a parsed world, or an announcement's own
 * tags, by the same rule: any `discovery` word but `open` is `doors`, so a world is never shown in more places than its
 * maker asked; nothing said (or an empty tag) is `open`.
 */
export declare function discoveryOf(world: DiscoverySaid | null | undefined): Discovery;
/**
 * Whether a world may be shown, found the way it was. An `open` world always may. A `doors` world may where someone is
 * led to it (`LED_THROUGH`), or through a list signed by its own key; never where it is gathered with others.
 */
export declare function findable(world: (DiscoverySaid & {
    pubkey?: string;
}) | null | undefined, through: FoundThrough): boolean;
/**
 * The one filter every gatherer uses: of the things it gathered, those that may be shown, found the way they were, in
 * their order. `worldOf` gives each thing's world (a parsed world or its announcement; left out, the thing is its
 * world). A thing with no world to read is kept: nothing says it is found only through doors.
 */
export declare function gathered<T>(things: readonly T[], through: FoundThrough, worldOf?: (thing: T) => (DiscoverySaid & {
    pubkey?: string;
}) | null | undefined): T[];
