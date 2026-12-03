import { type ReceiptIssuer } from "./receipt.js";
/** The first line of every proof's message: what keeps its signature from being good for anything else. */
export declare const PROOF_NAME = "bitunlock:proof:v1";
/** The longest word a proof is: 172 characters with a ten-digit end, and room for a longer end than that. */
export declare const PROOF_LIMITS: {
    readonly chars: 180;
};
/** The message a proof signs, from its four parts. "" where any part isn't in its one exact form. */
export declare function proofMessage(thing: string, holder: string, ends: number | null, mark: string): string;
/** A proof's word, split into its three parts. Null where it isn't one, exactly as written. */
export declare function parseProofWord(word: unknown): {
    ends: number | null;
    mark: string;
    signature: string;
} | null;
/**
 * Sign a proof as a service does: for a stand-in service in tests and trials only. The kit never holds a service's
 * key; a real proof comes from the service, beside the receipt. "" where a part isn't in its exact form.
 */
export declare function signProof(o: {
    thing: string;
    holder: string;
    ends: number | null;
    mark: string;
    secretKey: Uint8Array;
    auxRand?: Uint8Array;
}): string;
/** A proof as checked: who has what, until when, from which service, and its mark on that service's list. */
export interface Proof {
    readonly thing: string;
    readonly holder: string;
    /** When it ends, in seconds, or null for never. */
    readonly ends: number | null;
    readonly mark: string;
    readonly issuer: ReceiptIssuer;
}
/**
 * Why a proof isn't believed:
 * - `not-a-proof`: not in its one exact form, or the thing or holder it is read beside isn't;
 * - `not-signed`: no believed service signed it for this thing and this holder (it is another's, or for another thing);
 * - `run-out`: now is at or past its end;
 * - `cancelled`: its mark is on the service's list of cancelled receipts;
 * - `no-list`: no list of that service's cancelled receipts in date is held, so whether it was taken back can't be told.
 */
export type ProofRefusal = "not-a-proof" | "not-signed" | "run-out" | "cancelled" | "no-list";
export type ProofCheck = {
    readonly ok: true;
    readonly proof: Proof;
} | {
    readonly ok: false;
    readonly why: ProofRefusal;
};
/**
 * Read a proof beside the thing it is shown with and the holder whose pass was checked, in the order BitUnlock reads
 * one: its form; its signature, by a believed service, over the message rebuilt from what the reader knows; its end;
 * then the cancelled list. `cancelled` answers what the newest list in date of that service says of a mark (the kit's
 * `createCancelled`): only "clear" lets it be held. `now` is in seconds.
 */
export declare function readProof(word: unknown, o: {
    thing: string;
    holder: string;
    now: number;
    cancelled: (mark: string, issuer: string) => "cancelled" | "clear" | "unknown";
    issuers?: readonly ReceiptIssuer[];
}): ProofCheck;
