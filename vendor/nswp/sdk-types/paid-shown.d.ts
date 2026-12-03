/**
 * Whether a paid thing someone holds or wears is drawn on them, for everyone else (protocol/10-identity.md, "A paid
 * thing held or worn shows its proof"; docs/plans/selling-a-paid-item-and-skin.md, "Shown to others").
 *
 * A thing is paid where its own signed note sells it (`readThingForSale`), read by the kit that draws it, never on the
 * wearer's word. A paid thing is drawn on a member only beside a proof that checks out (`readProof`): signed by a
 * believed service for this thing and the key their checked pass names, not run out, and with that service's list of
 * cancelled receipts in date and not naming it. Anything else, and they are seen holding or wearing nothing, as with
 * an item a world refuses: nobody is told, and nothing is asked again until they show a new proof. A guest (no checked
 * pass) can't show one. A free thing, and every thing while selling is closed (`SELLING_OPEN`), is drawn as always.
 *
 * The work follows who is seen, not how many are in the room: a member's proofs are checked only when one of their
 * things is about to be drawn, each signature once (two at most per member: their word doesn't name its thing, so a
 * thing is tried against each), and then only the end and the list are looked at again. Whoever draws is told when an
 * answer may have changed: a newer cancelled list, a proof running out, and an hour on from a paid thing drawn, so the
 * list is asked again by then and a receipt taken back is put away within the hour.
 */
import { type NostrEvent, type ReceiptIssuer } from "@nswp/core";
import { type CancelledKeeper } from "./cancelled.js";
export interface PaidShownOptions {
    /** A thing's signed note, the newest known (the item store's `note`). */
    note(thing: string): NostrEvent | null;
    /** The cancelled lists, kept for the visit (`createCancelled`). */
    cancelled: CancelledKeeper;
    /** The services believed, for things for sale and proofs. Left out, the kit's own. */
    issuers?: readonly ReceiptIssuer[];
    /** The platform this kit sells through, where a note names several. */
    platform?: string;
    /** Now, in seconds. */
    now?: () => number;
    /** Whether selling is open. Left out, the kit's `SELLING_OPEN`: closed, every thing is drawn as always. */
    open?: boolean;
}
/** Who holds or wears it: the key their checked pass names (none for a guest), and the proofs they showed. */
export interface Shower {
    readonly identity?: string;
    readonly proofs?: readonly string[];
}
export interface PaidShown {
    /** Whether this thing is drawn on this member now. */
    shows(member: Shower, thing: string): boolean;
    /** Whether this thing is paid, to this kit: drawn only beside a proof. */
    paid(thing: string): boolean;
    /** Told whenever an answer may have changed: a newer cancelled list, a proof running out, or an hour on. */
    onChange(fn: () => void): () => void;
}
export declare function createPaidShown(o: PaidShownOptions): PaidShown;
