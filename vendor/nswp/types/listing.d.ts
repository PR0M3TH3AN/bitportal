import { type ReceiptIssuer } from "./receipt.js";
import { type Share } from "./shares.js";
/** The kind a listing is: application data, addressed by its own name. */
export declare const LISTING_KIND = 30078;
/**
 * The least anything is sold for, in sats (the owner, 2026-11-21: section 13, 28 and 39). The selling service
 * registers nothing under it and the sign-in address shows no purchase under it; the kit shows nothing for sale
 * under it either.
 */
export declare const LEAST_PRICE_SATS = 500;
/** How many listings a world may be entered by: a day, a month, a year, for good, and room for a few more. */
export declare const ACCESS_MOST = 8;
/** What a listing says, once it has been checked. */
export interface Listing {
    /** Its coordinate: `30078:<the seller's key>:<its name>`. */
    readonly coordinate: string;
    /** Who sells it: the key that signed it. */
    readonly seller: string;
    /** What it is called, in the seller's words. Plain text, and theirs: show it as a name, never as a fact. */
    readonly name: string;
    /** What it costs, in sats. */
    readonly sats: number;
    /** How long it lasts, in seconds, or null for something bought for good. */
    readonly term: number | null;
    /** What buying it gives, where it says: the coordinate of a world or an item. "" where it doesn't. */
    readonly for: string;
    /** The service that sells it and signs its receipts: one the kit believes. */
    readonly issuer: ReceiptIssuer;
}
export type ListingRefusal = "not-a-listing" | "other-seller" | "not-signed" | "other-listing" | "not-for-sale" | "unknown-service" | "too-cheap" | "shared";
export type ListingRead = {
    readonly ok: true;
    readonly listing: Listing;
} | {
    readonly ok: false;
    readonly why: ListingRefusal;
};
/**
 * A name as it may be shown: one line of plain text, at most eighty characters, with nothing in it a reader can't
 * see. Control characters and the marks that hide or reorder text are dropped, so a name can't rearrange the line
 * it is shown on.
 */
export declare function cleanListingName(input: unknown): string;
/**
 * Read a listing a relay gave, as the one asked for. Good only if all of these hold, and refused with the first
 * that doesn't:
 *
 * - it is a note of the listing's kind, and `coordinate` is a listing's coordinate;
 * - it was signed by the seller the coordinate names (`other-seller`: nobody prices what isn't theirs), and the
 *   signature is real (`not-signed`);
 * - its own name is the one in the coordinate (`other-listing`);
 * - it is for sale now, through a service that signs receipts (`not-for-sale`);
 * - it has one price, in whole sats, and, if it lasts a time, says so once and properly (`not-a-listing`);
 * - the service it names is one whose receipts the kit believes (`unknown-service`): a purchase anywhere else
 *   would end in a receipt nothing here could take;
 * - it costs at least `LEAST_PRICE_SATS` (`too-cheap`);
 * - its price is not divided between several people (`shared`): shares are written down and not in force, and
 *   selling such a listing with them ignored would pay the seller what they wrote was someone else's.
 *
 * `issuers` is for a test or a trial against a service on one machine. Nothing in the kit lets a page pass it.
 */
export declare function readListing(event: unknown, coordinate: string, o?: {
    issuers?: readonly ReceiptIssuer[];
}): ListingRead;
/**
 * A thing for sale through a platform: the maker's own note for it (an item, a skin, a world), which is its listing
 * (protocol/10-identity.md, "A maker's own note as the listing"). Read as a buyer's kit reads one, to show its price.
 */
export interface ThingForSale {
    /** Its own coordinate, which is also what a receipt for it names: a hat's `37303:<the maker's key>:<its name>`. */
    readonly coordinate: string;
    /** Who made it: the key that signed it. */
    readonly maker: string;
    /** The platform that sells it here, among those its note names: the seller of record, paid last. */
    readonly platform: string;
    /** Every platform its note names (`nswp:platform`), in order. */
    readonly platforms: readonly string[];
    /** What it is called, in the maker's words. Plain text, and theirs: show it as a name, never as a fact. */
    readonly name: string;
    /** What it costs, in sats. */
    readonly sats: number;
    /** How long it lasts, in seconds, or null for something bought for good. */
    readonly term: number | null;
    /** How its price is divided (`readShares`), for "Who gets what". */
    readonly shares: readonly Share[];
    /** The service that sells it and signs its receipts: one the kit believes. */
    readonly issuer: ReceiptIssuer;
    /** The note it was read from, by its event id: a sale holds to the one registered, and a changed note isn't it. */
    readonly eventId: string;
}
/**
 * Whether a thing's own note says anything of a sale: a price other than nothing, a platform, a share, a term, or any
 * of the selling service's own words (`br:`). A thing whose note does is never free, whether or not this kit can read
 * the sale (`readThingForSale`), sells anything itself, or knows the service: a note may be written by rules newer
 * than the kit that reads it. It says only that, and never who may have the thing: a receipt does.
 */
export declare function saysForSale(event: unknown): boolean;
export type ThingForSaleRefusal = "not-a-listing" | "other-seller" | "not-signed" | "other-listing" | "not-for-sale" | "unknown-service" | "no-platform" | "shares";
export type ThingForSaleRead = {
    readonly ok: true;
    readonly thing: ThingForSale;
} | {
    readonly ok: false;
    readonly why: ThingForSaleRefusal;
};
/**
 * Whether a maker's own note says its thing is for sale through a platform, and at what price. Good only if:
 * - it is the note at `coordinate`, of the coordinate's own kind, really signed by the key in it (`other-seller`,
 *   `not-signed`, `other-listing`);
 * - it is for sale: `["br:status", "active"]` (BitUnlock's own word on a thing's note, never the thing's own
 *   `status`), sold through a selling service (`br:delivery`), at a price in whole sats (`not-for-sale`,
 *   `not-a-listing`);
 * - its service is one the kit believes (`unknown-service`);
 * - it names a platform (`nswp:platform`), and the one asked for where `o.platform` is given (`no-platform`);
 * - its shares read (`readShares`) with that platform as the seller, and the maker has a share of their own
 *   (`shares`).
 *
 * There is no least price here: under a platform the platform's rate sets it, and the selling service refuses one
 * too small to pay. Whether the note read is the one registered is the selling service's to say, at a quote.
 *
 * `issuers` is for a test or a trial against a service on one machine. Nothing in the kit lets a page pass it.
 */
export declare function readThingForSale(event: unknown, coordinate: string, o?: {
    issuers?: readonly ReceiptIssuer[];
    platform?: string;
}): ThingForSaleRead;
/**
 * How long something lasts, in words to put after a price: "for 30 days", "for 1 hour", and "once" for something
 * bought for good. In the largest whole unit that says it exactly.
 */
export declare function termWords(term: number | null): string;
/** A listing's price and how long it lasts, in words: "500 sats, for 30 days". */
export declare function priceWords(listing: Pick<Listing, "sats" | "term">): string;
/**
 * What a world's page may reach beyond itself and relays because it is paid: the address of each service whose
 * receipts the kit believes, by name, so its gate can ask whether a receipt was taken back. For a world that names
 * no listing: nothing at all. A free world's rules must not change because paid worlds exist.
 */
export declare function paidWorldReaches(access: unknown): string[];
/**
 * What a world may say it is entered by: listings' coordinates, each once, at most `ACCESS_MOST`, and, where
 * `sellers` is given, only those sold by one of those keys. Anything else is dropped. Empty means free.
 */
export declare function cleanAccess(input: unknown, sellers?: readonly string[]): string[];
