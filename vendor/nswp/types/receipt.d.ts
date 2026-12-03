/** The kind a receipt is: application data, addressed by its own name. */
export declare const RECEIPT_KIND = 30078;
/** A service whose receipts are believed: its name for people, its address, and the key it signs with. */
export interface ReceiptIssuer {
    readonly name: string;
    readonly service: string;
    readonly pubkey: string;
}
/**
 * The services whose receipts the kit believes. A list, and a short one: BitUnlock, whose key was read from its own
 * signed policy at `/.well-known/bitunlock.json` on 2026-11-21. Another service that signs receipts the same way is
 * one more line here, and adding a line is the owner's decision, not a world's.
 */
export declare const RECEIPT_ISSUERS: readonly ReceiptIssuer[];
/**
 * A listing's coordinate, as it may be asked about: `30078:<the seller's key>:<its name>`. "" for anything else.
 * The seller's key is in it, which is what lets anyone see whose thing was sold with no call to anyone.
 */
export declare function cleanListing(input: unknown): string;
/**
 * A thing sold through a platform, by its own coordinate: `<its kind>:<the maker's key>:<its name>`, any addressable
 * kind (30000 to 39999: an item 37303, a world 37300, a listing 30078, later a skill). Under a platform the maker's own
 * note for the thing is the listing (protocol/10-identity.md, "A maker's own note as the listing"), so a receipt for a
 * hat names the hat itself. "" for anything else. The name follows `cleanListing`'s rule.
 */
export declare function cleanThingSold(input: unknown): string;
/** The key that sells a listing: the one in its coordinate. "" where it isn't one. */
export declare function listingSeller(listing: unknown): string;
/** What a receipt says, once it has been checked. */
export interface Receipt {
    /** Who signed it. */
    readonly issuer: ReceiptIssuer;
    /** What was bought: the listing's coordinate, or, through a platform, the thing's own (a hat's `37303:…`). */
    readonly listing: string;
    /** Whose it is: who bought it, in the first form; who has it (`holderPubkey`), in the second. */
    readonly buyer: string;
    /** Who sold it: the seller account. For a sale through a platform, the platform. */
    readonly seller: string;
    /** Which form it is in: 1 or 2. */
    readonly form: 1 | 2;
    /** How it was come by. Always "bought" in the first form. A gift is bought, held by someone other than who paid. */
    readonly acquired: "bought" | "granted";
    /** What paid for it, in the second form: "lightning" or "ecash". Null for a grant, and in the first form. */
    readonly paidBy: "lightning" | "ecash" | null;
    /** The maker, for a sale through a platform (the second form): the key in the coordinate. Null otherwise. */
    readonly maker: string | null;
    /** The platform terms note it was sold under, by its event id, beside `maker`. Null otherwise. */
    readonly platformTerms: string | null;
    /** Who paid for a gift, only where they chose to be named. Null otherwise. */
    readonly giftFrom: string | null;
    /** Who granted it, for a grant: the account, or a world's owner for an invitation. Null otherwise. */
    readonly grantedBy: string | null;
    /** When it was signed, in seconds. */
    readonly issuedAt: number;
    /** When it stops, in seconds, or null for something bought for good. */
    readonly expiresAt: number | null;
    /** Its own name at the service: what a "was this taken back?" question is asked about. */
    readonly fulfillment: string;
}
export type ReceiptRefusal = "not-a-receipt" | "not-signed" | "unknown-issuer" | "other-listing" | "other-buyer" | "run-out";
export type ReceiptCheck = {
    readonly ok: true;
    readonly receipt: Receipt;
} | {
    readonly ok: false;
    readonly why: ReceiptRefusal;
};
/**
 * Read a receipt and check it, in either form. Good only if: it is really signed, by a service on the list; it is a
 * receipt in a form this knows, under its own right name; the key in its coordinate is the seller's (the first form,
 * and the second where no maker is named) or the maker's (a sale through a platform); and, where asked, it is for this
 * listing, it is this buyer's (holder's), and it has not run out. `now` is in seconds.
 *
 * It does not ask whether the receipt was taken back: nothing in a receipt can say.
 */
export declare function readReceipt(event: unknown, expect?: {
    listing?: string;
    buyer?: string;
    now?: number;
    issuers?: readonly ReceiptIssuer[];
}): ReceiptCheck;
/** A lightning address, as one: `name@host`, lower case. "" for anything else. Public: typing or showing one gives nothing away. */
export declare function cleanLightningAddress(input: unknown): string;
/** The least and the most that may be asked for in one tip, in sats: what the sign-in address will take as a request at all. */
export declare const TIP_LIMITS: {
    readonly least: 1;
    readonly most: 1000000;
};
/** An amount for a tip, as one: a whole number of sats within the limits, or null. */
export declare function cleanTip(input: unknown): number | null;
