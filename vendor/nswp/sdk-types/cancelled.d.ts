/**
 * The newest list of cancelled receipts, kept on the device (docs/plans/selling-a-paid-item-and-skin.md, "A receipt
 * taken back"; the reading itself is `@nswp/core`'s `readCancelled`).
 *
 * Before a paid thing is drawn on someone else, the kit asks this whether the proof beside it was taken back. The
 * answer comes from one signed list per service, never from a question about that one receipt, so nothing here tells
 * the service who is seen with what. This keeps, for each service, the newest copy whose signature it checked (never
 * an older one, so an old copy can't be replayed to un-cancel something), and fetches a newer one only when it needs
 * one: the first time a paid thing on someone is about to be drawn, and again whenever the copy in hand is more than
 * an hour old (`CANCELLED_FRESH_SECONDS`). One fetch per service every five minutes at most, whatever the size of the
 * room. Two times, then, and apart: how fresh a copy is (an hour), which is how soon a cancel is seen by others while
 * the service answers; and how long it may still be used when no newer one can be had (its own `validUntil`), which is
 * how long the service can be away before paid things stop being drawn on others. A copy handed in from anywhere else
 * (a relay, a test) is taken the same way, since its signature is what counts.
 *
 * Where the service is silent, relays are asked for the same signed note. The newest copies stay on the device until
 * their `validUntil`, so somebody who arrives while nothing answers still sees what others bought. And a receipt on the
 * list is asked about again each hour like any other: one given back counts again without the page being loaded anew.
 *
 * Past about a thousand entries the service splits its list into sixteen parts, by a mark's first hex digit. Then its
 * route answers 409 `cancelled_list_split`, and this reads the part for the mark it is asked about instead, from then
 * on. A copy of the whole list already kept still answers until its `validUntil`, or until a newer part does. Anything else that can't be read is
 * no copy at all, never "nothing cancelled".
 *
 * Its answer for a mark is `cancelled`, `clear`, or `unknown`; only `clear` lets a paid thing be drawn on someone else.
 */
import { type ReceiptIssuer } from "@nswp/core";
/**
 * Where copies of a service's list come from. Asked for the whole list (`part` null) or one part (`"0"`…`"f"`), it
 * answers with one note, a few, or nothing; or, asked for the whole list once it is split, `CANCELLED_SPLIT_CODE`.
 */
export type CancelledSource = (issuer: ReceiptIssuer, part: string | null) => Promise<unknown>;
/** Where copies are asked for while the service is silent: the newest notes of these names, signed by it. */
export type CancelledRelays = (issuer: ReceiptIssuer, names: readonly string[]) => Promise<readonly unknown[]>;
export interface CancelledOptions {
    /** The services believed. Left out, the kit's own. */
    issuers?: readonly ReceiptIssuer[];
    /** Where a copy is fetched from. Left out, the service's own routes (`GET <service>/v1/cancelled[/<0-f>]`). */
    source?: CancelledSource;
    /** Asked while the service is silent. Left out, the usual relays (none where a `source` is passed); null, none. */
    relays?: CancelledRelays | null;
    /** Where the newest copies stay between visits. Left out, this device's `localStorage`; null keeps none. */
    storage?: Pick<Storage, "getItem" | "setItem"> | null;
    /** Now, in seconds. */
    now?: () => number;
}
export interface CancelledKeeper {
    /** What the newest copy says of one mark, from the service with this key. Fetches a newer copy when it needs one. */
    answer(mark: string, issuer: string): "cancelled" | "clear" | "unknown";
    /** Take a copy from anywhere: kept where it is believed, signed, and newer than the one kept. Says whether it was. */
    take(event: unknown): boolean;
    /**
     * Fetch now, where the last try isn't too recent: the whole list, or, once the service has split it, the part for
     * `mark`. Resolves when it is done.
     */
    refresh(issuer: string, mark?: string): Promise<void>;
    /** Told whenever a kept copy changes. */
    onChange(fn: () => void): () => void;
}
/** How long after one fetch the next may be tried, in seconds: the service caches its answer for five minutes. */
export declare const CANCELLED_RETRY_SEC = 300;
/**
 * How old a copy may be before a newer one is fetched, in seconds, by its `issuedAt`. Not how long it may be used: a
 * copy is still used, where a newer one can't be had, until its own `validUntil`.
 */
export declare const CANCELLED_FRESH_SECONDS = 3600;
/** The copies kept on the device: under which name, and how long their text may be. The newest are kept first. */
export declare const CANCELLED_KEPT: {
    readonly key: "nswp:cancelled";
    readonly chars: 600000;
    readonly most: 40;
};
/** The usual relays, asked for the service's own signed notes. */
export declare const cancelledOnRelays: CancelledRelays;
/**
 * The service's own routes, asked as anyone: the whole list, or one part. Its answer is the signed note itself. A 409
 * whose code is `cancelled_list_split` says the list is split, and is answered as `CANCELLED_SPLIT_CODE`; any other
 * answer that isn't a note is nothing.
 */
export declare function fetchCancelled(issuer: ReceiptIssuer, part?: string | null): Promise<unknown>;
export declare function createCancelled(o?: CancelledOptions): CancelledKeeper;
