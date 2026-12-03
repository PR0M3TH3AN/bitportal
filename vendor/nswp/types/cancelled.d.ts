import { type NostrEvent } from "./event.js";
import { type ReceiptIssuer } from "./receipt.js";
/** The kind the list is: application data, addressed by its own name. */
export declare const CANCELLED_KIND = 30078;
/** The list's own name, and the start of each part's (`<name>:<0-f>`) and of every mark's hashed words. */
export declare const CANCELLED_NAME = "bitunlock:cancelled:v1";
/**
 * Where the service serves it, under its own address: the signed note itself, to anyone. Once the list is split, each
 * part is at `<route>/<0-f>`, and the route itself answers 409 with the code `CANCELLED_SPLIT_CODE`, never an empty
 * list a reader could take for "nothing cancelled" (BitUnlock main 1621471).
 */
export declare const CANCELLED_ROUTE = "/v1/cancelled";
/** The code of the service's 409 at `CANCELLED_ROUTE` once its list is split: read the part for the mark instead. */
export declare const CANCELLED_SPLIT_CODE = "cancelled_list_split";
/**
 * How much of a list is read. One entry is about 45 characters and the service splits past about a thousand, so these
 * leave room many times over and still bound what a copy from a stranger can cost.
 */
export declare const CANCELLED_LIMITS: {
    readonly chars: 400000;
    readonly entries: 8000;
};
/** A receipt's mark on the list, from its fulfillment id. "" for something that isn't one. */
export declare function cancelledMark(fulfillment: string): string;
/** A mark as it may be asked about: 32 lowercase hex. "" for anything else. */
export declare function cleanMark(input: unknown): string;
/** One copy of the list, as checked. */
export interface CancelledList {
    /** The service that signed it. */
    readonly issuer: ReceiptIssuer;
    /** Which part it is: the first hex digit of every mark on it, or null for the whole list. */
    readonly part: string | null;
    /** When the note was signed (`created_at`): how a newer copy is told from an older one. */
    readonly signedAt: number;
    readonly issuedAt: number;
    /** Until when it may be used, in seconds. */
    readonly validUntil: number;
    /** Each cancelled receipt's mark, and when that receipt would have run out anyway (null: never). */
    readonly marks: ReadonlyMap<string, number | null>;
    /** The note itself, to hand on: it is as good from anyone as from the service. */
    readonly event: NostrEvent;
}
export type CancelledRefusal = "not-a-list" | "unknown-issuer" | "not-signed" | "too-big";
export type CancelledRead = {
    readonly ok: true;
    readonly list: CancelledList;
} | {
    readonly ok: false;
    readonly why: CancelledRefusal;
};
/**
 * Read a copy of the list and check it: signed by a believed service, under the list's own name or one part's, in the
 * shape settled with the service. One entry the reader can't read refuses the whole copy: a copy that is understood
 * only in part could leave out the very receipt that was taken back. Whether it is still in date is asked of
 * `cancelledAnswer`, since a copy past its date is still the newest one known.
 */
export declare function readCancelled(event: unknown, o?: {
    issuers?: readonly ReceiptIssuer[];
}): CancelledRead;
/**
 * What a list says of one receipt, at `now` (seconds):
 * - `cancelled`: it is on the list, and hasn't run out (one that has run out is refused anyway);
 * - `clear`: the list is in date, covers this mark, and doesn't name it;
 * - `unknown`: the list is past its `validUntil`, or doesn't cover this mark (another part), or isn't a mark.
 * Only `clear` lets a paid thing be drawn on someone else.
 */
export declare function cancelledAnswer(list: CancelledList | null, mark: string, now: number): "cancelled" | "clear" | "unknown";
