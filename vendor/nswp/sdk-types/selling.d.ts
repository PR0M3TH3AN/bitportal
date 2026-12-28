/**
 * A paid thing, to a visitor: what it is to them, and buying it (docs/plans/selling-a-paid-item-and-skin.md, step 1).
 *
 * A thing is for sale where its maker's own note says so, sold through a platform (`readThingForSale`): the note is
 * its listing. To a visitor it is one of five things, the same wherever it is shown:
 * - `free`: its note says nothing of a sale (`saysForSale`);
 * - `not-here`: its note says it is for sale, and this page can't sell it: the kit doesn't sell yet (`SELLING_OPEN`),
 *   or can't read that sale, such as one written by newer rules. It can be looked at, and is held and worn only by
 *   someone who has it;
 * - `not-known`: it is for sale, and whether they have it hasn't been answered yet (or can't be: nobody signed in);
 * - `for-sale`: it is for sale, and they have no receipt for it;
 * - `yours`: they hold a receipt for it that this kit checked itself (BitUnlock's signature, this thing, this
 *   holder, not run out), until when it runs out.
 *
 * Whether they have it is asked of their own sign-in address (`have`), once per thing per visit, and never believed
 * without the receipt. No answer is never taken for "they don't": it is asked again by itself (`ASK_AGAIN_MS`), and at
 * once when they press for the thing. Buying is the sign-in address's own panel (`buy`): the world never presses it. Nothing here
 * moves money or holds a key.
 */
import { type NostrEvent, type Receipt, type ReceiptIssuer, type ThingForSale } from "@nswp/core";
import type { BuyAnswer, HaveAnswer } from "./signer.js";
/**
 * What a visitor's sign-in address answers about purchases: the kit's own signer's `have`, `buy`, `buyAnswer` and
 * `haveAnswer`. One with no `buyAnswer` (a stand-in) can only say bought or not, and a "not" of its is never taken for
 * "nothing was paid". One with no `haveAnswer` says "they don't" by null, and "no answer" by failing.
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
    haveAnswer?(listing: string): Promise<HaveAnswer>;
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
/** Where no answer came to whether they have a thing: how long until it is asked again, each after the last, in milliseconds. */
export declare const ASK_AGAIN_MS: readonly number[];
/**
 * Why it isn't known whether they have a thing: `sign-in`, nobody is signed in; `again`, no answer came and it is asked
 * again by itself; `press`, none came each time, and it is asked again when they press.
 */
export type SaleWaits = "sign-in" | "again" | "press";
type Closed = "checking" | "unknown" | "looked";
export type SaleAnswer = {
    readonly is: "free";
}
/** `asking`: whether they have it is being asked just now. */
 | {
    readonly is: "not-here";
    readonly asking: boolean;
    readonly waits?: SaleWaits;
} | {
    readonly is: "not-known";
    readonly thing: ThingForSale;
    readonly waits?: SaleWaits;
}
/**
 * `unfinished`: they paid toward it this visit, and no receipt has come yet. `closed`: its page was closed with nothing
 * said. "checking" while their sign-in address may still say how it ended; "unknown" until it has been looked for,
 * which is what the next `buy` does; and then "looked".
 */
 | {
    readonly is: "for-sale";
    readonly thing: ThingForSale;
    readonly unfinished?: true;
    readonly closed?: Closed;
}
/** `thing` is null where this page can't sell it, and so has read no more of its sale than that there is one. */
 | {
    readonly is: "yours";
    readonly thing: ThingForSale | null;
    readonly until: number | null;
    readonly receipt: NostrEvent;
    readonly proof: string | null;
};
/** What is said of a thing that is for sale, where this page can't sell it. */
export declare const NOT_SOLD_HERE = "This world can't sell this yet.";
/** Said at "Look again" where their sign-in address gave no answer: that isn't a no, so it stays to be looked for. */
export declare const NOT_LOOKED = "Couldn't look for it just now. Press \"Look again\" in a moment.";
/** What is said of a thing for sale while it isn't known whether they have it. */
export declare const SALE_WAITS: Readonly<Record<SaleWaits, string>>;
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
     * Whether this sells at all. Left out, the kit's `SELLING_OPEN`, which is false: then nothing is bought here, and a
     * thing for sale is `not-here`, or `yours` where they have it. Only a trial against a sandbox passes true.
     */
    open?: boolean;
}
export interface Selling {
    /** Whether this page sells at all (`SellingOptions.open`). */
    readonly open: boolean;
    /** What a thing is to this visitor now. Asks their sign-in address the first time, where it can, until it has answered. */
    answer(thing: string): SaleAnswer;
    /**
     * Whether what a thing is to them is settled, once any asking is over: false only where it is for sale and they
     * couldn't be asked about it yet (nobody is signed in, or their sign-in address isn't ready or gave no answer).
     * `pressed`: they pressed for it, so it is asked now, whenever it would have been asked again.
     */
    settled(thing: string, pressed?: boolean): Promise<boolean>;
    /**
     * Buy it, on the sign-in address's own panel. Says what happened, in words for them. Where its page was closed with
     * nothing said (`closed: "unknown"`), this only looks for the receipt: no question is put to them, and nothing is paid.
     * `meanwhile` is told what to say before it is over: that it is being checked whether anything was paid.
     */
    buy(thing: string, meanwhile?: (words: string) => void): Promise<Buying>;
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
export {};
