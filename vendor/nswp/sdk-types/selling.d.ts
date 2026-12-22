/**
 * A paid thing, to a visitor: what it is to them, and buying it (docs/plans/selling-a-paid-item-and-skin.md, step 1).
 *
 * A thing is for sale where its maker's own note says so, sold through a platform (`readThingForSale`): the note is
 * its listing. To a visitor it is one of four things, the same wherever it is shown:
 * - `free`: its note doesn't sell it;
 * - `not-known`: it is for sale, and whether they have it hasn't been answered yet (or can't be: nobody signed in);
 * - `for-sale`: it is for sale, and they have no receipt for it;
 * - `yours`: they hold a receipt for it that this kit checked itself (BitUnlock's signature, this thing, this
 *   holder, not run out), until when it runs out.
 *
 * Whether they have it is asked of their own sign-in address (`have`), once per thing per visit, and never believed
 * without the receipt. Buying is the sign-in address's own panel (`buy`): the world never presses it. Nothing here
 * moves money or holds a key.
 */
import { type NostrEvent, type Receipt, type ReceiptIssuer, type ThingForSale } from "@nswp/core";
import type { BuyAnswer } from "./signer.js";
/**
 * What a visitor's sign-in address answers about purchases: the kit's own signer's `have`, `buy` and `buyAnswer`. One
 * with no `buyAnswer` (a stand-in) can only say bought or not, and a "not" of its is never taken for "nothing was paid".
 */
export interface SellingSigner {
    have(listing: string): Promise<(Receipt & {
        event: NostrEvent;
        proof?: string | null;
    }) | null>;
    buy(listing: string): Promise<(Receipt & {
        event: NostrEvent;
        proof?: string | null;
    }) | null>;
    buyAnswer?(listing: string): Promise<BuyAnswer>;
}
/** What came of pressing Buy, in words for them. */
export interface Buying {
    ok: boolean;
    said: string;
    /**
     * Where they paid and the receipt wasn't there yet: what to say once the looking is over (it came, or it didn't).
     * Null where there is nothing left to say, such as when they pressed Buy again meanwhile.
     */
    later?: Promise<string | null>;
}
/** How long after a payment with no receipt it is looked for again, each after the last, in milliseconds. */
export declare const LOOK_AGAIN_MS: readonly number[];
export type SaleAnswer = {
    readonly is: "free";
} | {
    readonly is: "not-known";
    readonly thing: ThingForSale;
}
/** `unfinished`: they paid toward it this visit, and no receipt has come yet. */
 | {
    readonly is: "for-sale";
    readonly thing: ThingForSale;
    readonly unfinished?: true;
} | {
    readonly is: "yours";
    readonly thing: ThingForSale;
    readonly until: number | null;
    readonly receipt: NostrEvent;
    readonly proof: string | null;
};
export interface SellingOptions {
    /** A thing's signed note, the newest known (the item store's `note`). */
    note(thing: string): NostrEvent | null;
    /** The visitor's sign-in address, where they are signed in. Null for a guest or a page with none. */
    signer(): SellingSigner | null;
    /** Who the visitor is: the key their receipts name. */
    me(): string | null;
    /** The services believed. For a trial against a sandbox; left out, the kit's own. */
    issuers?: readonly ReceiptIssuer[];
    /** The platform this kit sells through, where its note names several. Left out, the first it names. */
    platform?: string;
    /** Now, in seconds. */
    now?: () => number;
    /**
     * Whether this sells at all. Left out, the kit's `SELLING_OPEN`, which is false: then every thing is free here,
     * nothing is asked of their sign-in address, and nothing is bought. Only a trial against a sandbox passes true.
     */
    open?: boolean;
}
export interface Selling {
    /** What a thing is to this visitor now. Asks their sign-in address once, the first time, where it can. */
    answer(thing: string): SaleAnswer;
    /** Buy it, on the sign-in address's own panel. Says what happened, in words for them. */
    buy(thing: string): Promise<Buying>;
    /** Told whenever an answer changes. */
    onChange(fn: () => void): () => void;
    /**
     * This visitor's own thing, as the room is told of it: null where it is free here; else the proof they show beside
     * it, or null where they have none (not theirs, not known yet, or no proof came with the receipt).
     */
    own(thing: string): {
        proof: string | null;
    } | null;
}
/** A price in words: "1,000 sats", and how long it lasts where it has a term. */
export declare function salePrice(thing: Pick<ThingForSale, "sats" | "term">): string;
export declare function createSelling(o: SellingOptions): Selling;
