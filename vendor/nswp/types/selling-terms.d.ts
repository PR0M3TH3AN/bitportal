import { type ReceiptIssuer } from "./receipt.js";
/** A platform's terms note: application data, under its own name. */
export declare const PLATFORM_TERMS_KIND = 30078;
export declare const PLATFORM_TERMS_NAME = "bitunlock:platform-terms:v1";
/** A platform's terms, as checked. */
export interface PlatformTerms {
    /** The platform: the key that signed its terms, named on a note it may sell (`nswp:platform`). */
    readonly platform: string;
    /** Its rate: the parts in ten thousand its own share must be (`br:platform-rate`). */
    readonly rate: number;
    /** The most a shop's share may be, in parts (`br:place-max`); null where the maker chooses. */
    readonly placeMax: number | null;
    /** The selling service it binds to, as the kit believes it. */
    readonly service: ReceiptIssuer;
    /** The service's policy it accepted (`br:unlock-policy`). */
    readonly policy: string;
    readonly eventId: string;
}
export type PlatformTermsRefusal = "not-terms" | "not-signed" | "unknown-service" | "withdrawn";
export type PlatformTermsRead = {
    readonly ok: true;
    readonly terms: PlatformTerms;
} | {
    readonly ok: false;
    readonly why: PlatformTermsRefusal;
};
/**
 * Read a platform's terms note and check it: signed by the platform, under the terms' own name, binding a selling
 * service the kit believes (`issuers`, left out, the kit's own), with its rate in parts. One withdrawn (`status`
 * `withdrawn`) takes no new things.
 */
export declare function readPlatformTerms(event: unknown, o?: {
    issuers?: readonly ReceiptIssuer[];
}): PlatformTermsRead;
/**
 * A sale, as a thing's description carries it (`ItemInput.sale`), whole: everything its tags need but the maker's own
 * key, which is the signer's. Made by `saleFromTerms`.
 */
export interface ItemSale {
    /** Its price, in whole sats. */
    sats: number;
    /** How long it lasts once bought, in seconds; left out, for good. */
    term?: number;
    /** A shop's share, in parts in ten thousand; left out, none. */
    shop?: number;
    /** The platform that sells it, and its share in parts (its rate). */
    platform: string;
    rate: number;
    /** The selling service: its address and its key, and the policy accepted. */
    service: string;
    servicePubkey: string;
    policy: string;
}
export type SaleRefusal = "not-a-price" | "not-a-term" | "not-a-shop" | "shop-over-terms" | "no-maker-share";
/** A thing's sale from a platform's terms: its price in whole sats (1 or more), and a term in days and a shop's percent. */
export declare function saleFromTerms(terms: PlatformTerms, o: {
    sats: number;
    days?: number;
    shopPercent?: number;
}): {
    ok: true;
    sale: ItemSale;
} | {
    ok: false;
    why: SaleRefusal;
};
/** Whether a sale, as written in a description, is one this kit would write. Says why not, in words for a maker. */
export declare function saleProblem(sale: unknown): string | null;
/**
 * A sale's tags on a thing's own note, for the maker who signs it: exactly what `readThingForSale` reads, and what
 * BitUnlock registers (its `PRODUCT_TAGS`). The maker's share is what the platform's and a shop's leave.
 */
export declare function thingForSaleTags(sale: ItemSale, maker: string): string[][];
/**
 * What the selling service charges a platform's sale today (BitUnlock, `src/protocol/fees.ts` with the platform's own
 * account rate, the owner's word 2026-12-03): 1% rounded down, one sat at least. Used only to warn a maker of a price
 * too small to be sold over Lightning, never to refuse one.
 */
export declare const PLATFORM_SALE_FEE: {
    readonly bps: 100;
    readonly leastSats: 1;
};
/**
 * The least price a sale can be sold at over Lightning today: every one payment at least `SHARE_LIMITS.least`, the
 * platform's after the service's fee, with a shop paid where one is offered.
 */
export declare function leastSalePrice(sale: Pick<ItemSale, "rate" | "shop" | "platform">, fee?: {
    readonly bps: 100;
    readonly leastSats: 1;
}): number;
/** A sale in words, as a reader reads it: "for sale through d011…, 1,000 sats: you keep 82%, a shop that sells it 10%". */
export declare function saleWords(sale: Pick<ItemSale, "sats" | "term" | "shop" | "platform" | "rate">): string;
