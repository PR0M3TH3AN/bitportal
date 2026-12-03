/**
 * The most entries in either list. Each entry is at most about 140 bytes as a tag, so both lists full are about
 * 18 KB: well inside the 64 KB many relays take for one event, in an announcement every door and lobby fetches. A
 * maker's key names all of their items in one entry. Past this, `nswp sign-world` refuses to sign, and a reader
 * ignores the rest.
 */
export declare const ITEMS_LISTED_MOST = 64;
/** What the holder of an item a world refuses is told, on that item: the same words everywhere. */
export declare const ITEM_REFUSED_WORDS = "Not allowed here";
/** A world's lists: each one left out where the world didn't say it. */
export interface ItemLists {
    items_only?: string[];
    items_refused?: string[];
}
/**
 * A world's lists as they may be used, from its world.json (or a parsed `World`), with how many entries were skipped
 * as malformed and how many past `ITEMS_LISTED_MOST` were left out. A list said in some other shape than a list is
 * taken as present and empty: `items_only` then lets nothing in, and `items_refused` refuses nothing.
 */
export declare function cleanItemLists(world: unknown): {
    lists: ItemLists;
    skipped: number;
    over: number;
};
/**
 * Whether a world takes this item: by its rule for items and its own lists. `world` is its world.json or a parsed
 * `World` (`items`, `items_only`, `items_refused`); `item` an item's coordinate, or an item's `maker` and `d`.
 * Something that isn't an item is never taken.
 */
export declare function itemAllowed(world: unknown, item: string | {
    maker: string;
    d: string;
} | null | undefined): boolean;
/**
 * A world's rule for items as words for a visitor, on a door or at the Airlock: only where it is not the ordinary
 * one. A place where items are part of the game is always said, and so is one that has turned them off, for
 * whoever is carrying something; and one with lists of its own, where some items are refused. Null where they
 * simply work. `rule` is the rule's word, or the world itself (`items`, `items_only`, `items_refused`).
 */
export declare function itemsWords(rule: unknown): string | null;
/**
 * What is wrong with a world's lists of items as its maker wrote them (its world.json), or null where nothing is:
 * either list too long or not a list, an entry that is neither an item nor a maker, or an item it offers
 * (`items_offered`) that its own rule or lists refuse. `nswp sign-world` and the builds refuse a world with one.
 */
export declare function itemListsIssue(input: unknown): string | null;
