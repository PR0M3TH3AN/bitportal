/** The tag a share is written in, on a listing. */
export declare const SHARE_TAG = "nswp:share";
/** Who a share is for when it is for whichever client brought the buyer: this word, where a key would be. */
export declare const SHARE_CLIENT = "client";
/**
 * Who a share is for when it is for the world the buyer stood in when they bought (a shop's share): this word, where a
 * key would be. Not `client`, which already means the client that brought the buyer in listings people have signed,
 * and a client and a world can differ. Paid only where the selling service says the place may be (the platform's
 * terms let it be a shop, it stocks the thing (stock.ts), and it is none of the buyer, the seller and the author).
 */
export declare const SHARE_PLACE = "place";
/**
 * The words a kit writes on the shares of a thing sold under a platform: the platform's own share, the maker's, and a
 * shop's. Only words, shown to the buyer: the rule doesn't depend on them.
 */
export declare const SHARE_WORDS: {
    readonly platform: "platform";
    readonly maker: "maker";
    readonly shop: "shop";
};
/**
 * The tag on a maker's own note naming a platform that may sell it, one tag for each: `["nswp:platform", <its key>]`.
 * A note with none is sold by nobody but its maker.
 */
export declare const PLATFORM_TAG = "nswp:platform";
/**
 * The limits. `most`: how many shares a listing may have, the seller's among them (each is its own payment, from
 * its own place, and a buyer waits for every one: four to begin, at the selling service's asking).
 * `whole`: what the parts add up to. `least`: the least any one payment may be, in sats (a smaller one costs more to
 * send than it carries). `label`: the longest a share's word may be.
 */
export declare const SHARE_LIMITS: {
    readonly most: 4;
    readonly whole: 10000;
    readonly least: 10;
    readonly label: 32;
};
/** One share, as a listing gives it. */
export interface Share {
    /** Whose it is: a key, `client` or `place`. */
    readonly to: string;
    /** How much: parts in ten thousand of the price. */
    readonly parts: number;
    /** What it is for, in a word or two, as the buyer is shown it. */
    readonly label: string;
}
export type SharesRefusal = "not-a-share" | "too-many" | "twice" | "not-whole" | "no-seller";
export type SharesRead = {
    readonly ok: true;
    readonly shares: readonly Share[];
} | {
    readonly ok: false;
    readonly why: SharesRefusal;
};
/** A share's word, as one: a line of at most `SHARE_LIMITS.label` characters with nothing unseen in it, or "". */
export declare function cleanShareLabel(input: unknown): string;
/**
 * The platforms a maker's own note names as ones that may sell it (`nswp:platform`): each a key, in the order given,
 * each once. A tag that isn't exactly `["nswp:platform", <64 lowercase hex>]` is left out, so a malformed one names no
 * platform rather than some other.
 */
export declare function readPlatforms(tags: unknown): string[];
/**
 * The shares a listing's tags give, for a listing sold by `seller`. A listing with no `nswp:share` at all has none
 * (`shares` is empty: the seller is paid everything). One with any must have them all right, or the listing can't be
 * sold with shares at all: nothing is guessed, dropped or made to fit.
 *
 * Right means: each is exactly `["nswp:share", <a key, "client" or "place">, <parts: 1 to 10000, in digits>]` with, if
 * it likes, a word after; at most `SHARE_LIMITS.most` of them; nobody twice; the seller among them; adding up to the
 * whole.
 */
export declare function readShares(tags: unknown, seller: unknown): SharesRead;
/** One payment a price comes to. */
export interface SharePart {
    /** Who is paid: a key. */
    readonly to: string;
    /** How much, in sats. */
    readonly sats: number;
    /** What it is for, as the buyer is shown it. */
    readonly label: string;
    /** Whether this is the seller's own part: the one paid last, and the one the service's charge came out of. */
    readonly seller: boolean;
}
export type SplitRefusal = "not-a-price" | "no-seller" | "no-author" | "too-small";
export type SplitRead = {
    readonly ok: true;
    readonly parts: readonly SharePart[];
} | {
    readonly ok: false;
    readonly why: SplitRefusal;
};
/**
 * What a price comes to, person by person, in the order it is to be paid: the smallest first and the seller last,
 * so that a payment cut short leaves as little astray as it can.
 *
 * `shares` is what `readShares` gave (empty for a listing with none). `charge` is what the selling service takes, in
 * sats: it comes out of the seller's part.
 *
 * `author` is whoever signed the listing. Left out, or the seller, it is the seller: every listing today. Where it is
 * someone else (a maker whose own note a platform sells), they must have a share of their own, or this is refused.
 * The author is paid what is left: their own parts, whatever share wasn't paid, and what rounding down left over. So
 * every other person, the seller included, is paid exactly their parts rounded down, and the seller's charge comes out
 * of that. Where the author is the seller, that is the rule as it always was.
 *
 * `client` is the key of the client that brought the buyer, where one did and can be paid. `place` is the key of the
 * world the buyer stood in, where the selling service says it may be paid (it is a shop under the platform's terms,
 * it stocks the thing, and it is none of the buyer, the seller and the author). Left out, or the seller's or the
 * author's own key (or, for `place`, the `buyer`'s), and that share is the author's. A key named twice (a client or a
 * place who is also named in the listing) is one person, paid once.
 *
 * Whether a client or a place can be paid is the selling service's to say. So for one listing there are several right
 * answers, with and without each of them, and whoever checks the service's plan against the listing takes any of
 * those, and nothing else.
 *
 * Refused, and so not to be sold this way, where any one payment would be under `SHARE_LIMITS.least`.
 */
export declare function splitPrice(price: unknown, shares: readonly Share[], seller: unknown, o?: {
    client?: string;
    place?: string;
    buyer?: string;
    author?: string;
    charge?: number;
}): SplitRead;
