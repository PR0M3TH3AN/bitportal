/** The tag a world's announcement says what it stocks in, once for each entry. */
export declare const STOCK_TAG = "stock";
/**
 * What a world stocks, as it may be used, from its world.json (or a parsed `World`), with how many entries were
 * skipped as malformed and how many past `ITEMS_LISTED_MOST` were left out. Left out where it named none.
 */
export declare function cleanStock(world: unknown): {
    stock?: string[];
    skipped: number;
    over: number;
};
/**
 * Whether a world stocks this thing: `thing` is its coordinate. It names it, or its maker; and, where it is an item,
 * the world takes it (its rule for items and its own lists). Something that isn't a coordinate is never stocked.
 */
export declare function stocks(world: unknown, thing: unknown): boolean;
/**
 * What is wrong with what a world stocks as its maker wrote it (its world.json), or null where nothing is: not a list,
 * too long, an entry that is neither a thing nor a maker, or an item it stocks that its own rule or lists refuse.
 * For `nswp sign-world` and the builds to refuse, as they refuse a malformed list of items.
 */
export declare function stockIssue(input: unknown): string | null;
