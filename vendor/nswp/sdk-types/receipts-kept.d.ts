/**
 * What somebody bought stays in their hand when nobody answers: the receipts this page has checked, kept on the device
 * (selling.ts uses them; docs/plans/selling-a-paid-item-and-skin.md).
 *
 * One account's at a time, whoever is signed in here. Another account's take their place, and they go when that account
 * signs out (signer.ts says when; a page that signs people in its own way calls `forgetReceipts`). Nothing read from here
 * is believed: whoever reads one checks it as if it had just come, its signature too.
 */
import type { NostrEvent } from "@nswp/core";
type ReceiptStore = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export interface KeptReceipt {
    readonly event: NostrEvent;
    readonly proof: string | null;
}
export declare const RECEIPTS_KEPT: {
    readonly key: "nswp:receipts";
    /** So many things' receipts at most, the newest. */
    readonly most: 64;
    /** A longer text than this isn't read, and isn't written. */
    readonly chars: 400000;
};
export declare const receiptStore: () => ReceiptStore | null;
/** The receipt kept for this account and thing, unchecked. */
export declare function readKeptReceipt(me: string, thing: string, store: ReceiptStore | null): KeptReceipt | null;
/** Keep one that was just checked. */
export declare function keepReceipt(me: string, thing: string, got: KeptReceipt, store: ReceiptStore | null): void;
/** One that was taken back: gone from here too. Only that one: another tab may have kept a newer one for the same thing. */
export declare function dropReceipt(me: string, thing: string, id: string, store: ReceiptStore | null): void;
/**
 * Take every kept receipt off this device but `except`'s: null, or left out, all of them. Called as somebody signs out,
 * or as another account signs in. The kit's own signer calls it; a page with its own way of signing in calls it itself.
 */
export declare function forgetReceipts(except?: string | null, store?: ReceiptStore | null): void;
export {};
