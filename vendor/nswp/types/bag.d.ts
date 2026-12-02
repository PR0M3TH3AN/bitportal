/**
 * What a person has: their bag (protocol/17-items.md, "A visitor's bag").
 *
 * A bag is a list of items, by their coordinates, kept by the person whose it is: ones they made, ones they took
 * up from someone else's site, ones a world gave them. It is one note, signed by their key, and public: what
 * someone carries is on show anyway.
 *
 * Like a follow list (people.ts), it is replaced whole each time. So it is changed the same careful way: from the
 * newest that can be found, one line at a time, keeping everything else, and never written from nothing unless
 * the person has said they have none.
 *
 * Nothing here signs anything or talks to a relay.
 */
import { type EventTemplate, type NostrEvent } from "./event.js";
/** A person's bag: addressable, one for each person. Experimental; not allocated by the NIPs process. */
export declare const BAG_KIND = 37308;
/** The one name a bag is kept under. */
export declare const BAG_D = "bag";
export declare const BAG_LIMITS: {
    /** No more than this many items are read from a bag. */
    readonly items: 200;
};
/** An item's coordinate as it may be used: `37303:<maker>:<name>`. "" for anything else. */
export declare function itemCoordinate(input: unknown): string;
/** The items a bag names, in its order, each once. Empty for anything that isn't one. */
export declare function bagIn(event: Pick<NostrEvent, "tags"> | null | undefined): string[];
/** The newest bag by this person among what relays returned, or null. Whose it is, is checked here. */
export declare function newestBag(events: readonly NostrEvent[], pubkey: string): NostrEvent | null;
/**
 * A bag with one item put in or taken out, ready to be signed by its owner. Null when there is nothing to sign:
 * no change asked for, something that isn't an item, one already there, one that isn't, or no bag to change
 * unless `fromNothing` says the person truly has none. Everything else in it is kept as it was.
 */
/**
 * The colours a person chose for the things in their bag, where they chose any: for each item, its tints by name.
 * They are part of how they carry it, so they are in the bag: a `tint` line naming the item, then
 * `<slot>=#rrggbb` for each. Only for items that are in the bag.
 */
export declare function bagTints(event: Pick<NostrEvent, "tags"> | null | undefined): Record<string, Record<string, string>>;
/**
 * A bag with the colours of one thing in it changed, ready to be signed by its owner. Null when there is nothing
 * to sign: no bag, a thing that isn't in it, or the colours it already has. Everything else is kept as it was.
 */
export declare function tintBag(newest: Pick<NostrEvent, "kind" | "created_at" | "tags"> | null, change: {
    item: string;
    tints: Record<string, string>;
    now: number;
}): EventTemplate | null;
export declare function changeBag(newest: Pick<NostrEvent, "kind" | "created_at" | "tags"> | null, change: {
    add?: string;
    remove?: string;
    relay?: string;
    now: number;
    fromNothing?: boolean;
}): EventTemplate | null;
/** Why a signer said no to adding one thing, where it says: the bag is full, couldn't be read, the item isn't one it may add, or too many asks. */
export declare const BAG_ADD_REFUSALS: readonly ["full", "unread", "item", "slow"];
export type BagAddRefusal = (typeof BAG_ADD_REFUSALS)[number];
/** The most entries of a world's `items_offered` that are read. */
export declare const ITEMS_OFFERED_MOST = 60;
/**
 * What a signer gave back for an added item is the visitor's bag with that item in it: a bag (kind 37308, `d` bag),
 * signed by their key, naming the item. A world never publishes or trusts an answer without this.
 */
export declare function isBagAdded(event: unknown, o: {
    pubkey: string | null;
    item: string;
}): event is NostrEvent;
/** One entry of `items_offered`: an item's coordinate, or an `naddr` naming one (its relays kept for the signer). "" otherwise. */
export declare function offeredItem(input: unknown): string;
/** The item an entry of `items_offered` names, by its coordinate. "" for one that names none. */
export declare function offeredCoordinate(entry: string): string;
/**
 * What a world offers to put in its visitors' bags, from its manifest (or its world.json): `items_offered`, each an
 * item's coordinate or an `naddr` naming one, the first `ITEMS_OFFERED_MOST` read, each once. Empty where it says none.
 */
export declare function itemsOffered(manifest: unknown): string[];
