/**
 * The front room of a paid world: the gate, and the one control that asks a visitor to buy
 * (docs/plans/paying-for-things.md, sections 6, 6.1, 7.1 and 7.2; protocol/10-identity.md, "The front room").
 *
 *   const gate = worldGate();                        // nswp-sdk/three: this page's own signer and manifest
 *   addGateControls(controls, gate, { presenting: () => renderer.xr.isPresenting });
 *   const canStand = (x, z) => gate.open || !pastTheGate(x, z);
 *
 * A world puts the gate where it likes, and everything before it is free. This is the `soft` kind: the world and
 * every honest client keep to it, and it promises nothing against someone who means to get round it (a world is a
 * website, and its files are public). What it holds to:
 *
 * - **It opens on a receipt and on nothing else.** Never on the word "bought", a flag in an address, or a bare
 *   payment. The receipt is checked here (`readReceipt`) whoever else checked it: really signed, by a service the
 *   kit believes, for one of this world's own listings, this visitor's, and not run out.
 * - **It fails closed, and says why in plain words.** While anything is unknown it is shut.
 * - **What it is entered by is the world's own site's word:** its manifest's `access`, each listing sold by a key
 *   the manifest lets announce the world. Nobody prices a world that isn't theirs.
 * - **It shows what is for sale before anyone is asked:** the listing's name, its price, and how long it lasts,
 *   read from the seller's own signed note. Nothing under the least price is shown.
 * - **It never takes money.** The control calls `signer.buy`, and the visitor's own sign-in address does the rest
 *   on its own page.
 * - **A timed pass that runs out closes the gate where it stands,** after a notice and a couple of minutes, with
 *   no page loaded again under anyone.
 *
 * Nothing here draws anything: a world shows the gate its own way and reads `open`. The control is added to the
 * visitor's console, so it is the same on a flat screen and in a headset.
 */
import { publishEvent, type OwnerListChange, type Filter, type QueryResult, type Receipt } from "@nswp/core";
import { type ProfilesOptions } from "./profiles.js";
import type { WorldSigner } from "./signer.js";
import type { Controls } from "./ui/model.js";
/**
 * The gate's own times, in seconds. `grace`: how long someone inside has after their time runs out (the owner's
 * decision: a notice and a couple of minutes). `look`: how often what is held is asked about again, and the least
 * time between two askings of the selling service. `goodFor`: how long a receipt last found good stays good while
 * that service can't be reached (the owner's decision: someone who paid isn't locked out by a short outage).
 */
export declare const GATE_TIMES: {
    readonly grace: 120;
    readonly look: 300;
    readonly goodFor: 86400;
};
/** "free": this world names nothing for sale. "checking": not known yet, and shut. "ending": open, for the last couple of minutes of a pass that has run out. */
export type GateState = "free" | "checking" | "shut" | "open" | "ending";
/** Why a gate is shut, or "" where it isn't. Stable words for a test or a world's own drawing to go by. */
export type GateReason = "" | "no-manifest" | "not-own" | "no-signer" | "signed-out" | "nothing-held" | "run-out" | "taken-back" | "unchecked" | "blocked" | "not-invited";
/**
 * How the world owner's block list stands, as the gate last read it (protocol/10-identity.md, "A world's own
 * lists"). "none": this world keeps no lists. "reading": being read for the first time. "read": read, and it may name
 * nobody. "not-found": there is none. "unreadable": its newest copy was refused. "unanswered": no relay answered,
 * and the copy this device remembered (or none) is used.
 */
export type ListState = "none" | "reading" | "read" | "not-found" | "unreadable" | "unanswered";
/** One thing a visitor can buy to get in, as its listing reads. */
export interface GateOffer {
    readonly listing: string;
    /** The seller's own name for it. */
    readonly name: string;
    readonly sats: number;
    /** How long it lasts, in seconds, or null for something bought for good. */
    readonly term: number | null;
    /** Its price and how long it lasts, in words: "500 sats, for 30 days". */
    readonly words: string;
}
/** What the gate needs of the page's signer: no more than it uses. */
export type GateSigner = Pick<WorldSigner, "state" | "pubkey" | "host" | "have" | "buy" | "guests" | "onChange" | "whenAnswered"> & Partial<Pick<WorldSigner, "buyAnswer">>;
export interface PaidGateOptions {
    /** The page's own signer, or null where the visitor came with none (`worldGate` gives it). Asked each time. */
    signer: () => GateSigner | null;
    /**
     * What this world is entered by, said outright. Left out, the world's own manifest is read for it, which is
     * the usual way. Either way each listing must be sold by a key the manifest lets announce this world. An empty
     * list is a free world: nothing is read, asked or shown.
     */
    listings?: readonly string[];
    /** This world's address. Left out, the page's own. */
    url?: string;
    /** The usual relays, asked for a listing beside the ones the manifest names. Left out, the kit's own list. */
    relays?: string[];
    /** For tests: what reads the world's own manifest. Left out, the file at this site's well-known address. */
    manifest?: () => Promise<unknown>;
    /** For tests: what asks relays. */
    query?: (relays: string[], filter: Filter, timeoutMs?: number) => Promise<QueryResult>;
    /** For tests: what sends a changed list to relays. */
    publish?: typeof publishEvent;
    /**
     * For tests: what asks the service that signed a receipt whether it has taken it back since. Left out, that
     * service is asked at its own address. "unknown" where it couldn't be asked.
     */
    status?: (receipt: Receipt) => Promise<"stands" | "taken-back" | "unknown">;
    /** For tests: the time, in milliseconds. */
    now?: () => number;
}
export interface PaidGate {
    readonly state: GateState;
    /** Whether a visitor may go past it now. The one thing a world needs to read. */
    readonly open: boolean;
    /** Why it is shut, as a stable word. */
    readonly reason: GateReason;
    /** Why it is shut, or what is about to happen, in plain words for the visitor. "" where there is nothing to say. */
    readonly why: string;
    /** What can be bought to get in: each listing that was read and holds up. */
    readonly offers: readonly GateOffer[];
    /** Whether what is for sale has been looked for yet: each listing read, or found not to hold up. */
    readonly read: boolean;
    /** When the pass that holds it open stops, in seconds, or null: it doesn't, or nothing is held. */
    readonly until: number | null;
    /** Whether the visitor is signed in here: buying needs it. */
    readonly signedIn: boolean;
    /**
     * The keys the world owner's block list names, where this world keeps lists (its manifest names `keepers`):
     * for the room, which neither shows nor hears anyone behind them. Never the visitor's own blocks, never kept with
     * them, never carried on to another world. Empty where the world keeps no lists or the list names nobody.
     */
    readonly ownerBlocked: readonly string[];
    /** Whether this world's rooms show only people whose pass checks out (its manifest's `named_only`). */
    readonly namedOnly: boolean;
    /** Whether guest accounts may come in (its manifest's `guests`; true where it says nothing). Not `guests`, the guest list. */
    readonly takesGuests: boolean;
    /** Whether guest accounts may use items here (its manifest's `guest_items`; true where it says nothing). */
    readonly guestItems: boolean;
    /** How the owner's block list stands. */
    readonly lists: ListState;
    /** Whether this world is by invitation (its manifest's `by_invitation`). */
    readonly byInvitation: boolean;
    /** How the owner's allow list stands, where the world is by invitation; "none" where it isn't. */
    readonly invites: ListState;
    /**
     * Who may be in this world's rooms, where it is by invitation: the people its owner's allow list names, and the
     * keepers. Null where the world isn't by invitation. Empty where the list couldn't be read: then only a keeper.
     */
    readonly invited: readonly string[] | null;
    /** The visitor's sign-in address, as a host to name in words. */
    readonly host: string;
    /** A purchase is with the visitor now, at their sign-in address. */
    readonly buying: boolean;
    /**
     * How a purchase stands whose page was closed with nothing said; "" where there is none. "checking" while their sign-in
     * address may still say how it ended, "not-paid" once it says that nothing was paid. "unknown" where no word came: the
     * next `buy` then only looks whether they hold it, with no question and no payment, and buying is offered again after.
     */
    readonly closedBuy: "" | "checking" | "unknown" | "not-paid";
    /** The visitor signed in here, where they are one of this world's keepers (their key), or null: "Who comes in" is theirs. */
    readonly keeper: string | null;
    /** Who the guest list itself names, as read (not the keepers, always let in), where the world is by invitation; else null. */
    readonly guests: readonly string[] | null;
    /**
     * Change one person on this world's own lists, for a keeper signed in here (protocol/10-identity.md, "The owner's
     * screen"): let in or take off the guest list (a world by invitation), block or unblock. Call it from a press.
     * Their sign-in address asks them on its own page; what comes back is checked, sent to relays, and taken here at
     * once. Where no list was found, the first press says so and a second, for the same change, starts one: a relay
     * that was down must not wipe a list. `said` is what to tell them, in words; `again` that a second press is wanted.
     */
    changeList(change: OwnerListChange, key: string): Promise<{
        ok: boolean;
        said: string;
        again?: boolean;
    }>;
    /**
     * Ask the visitor to buy one of the offers (the first, left out). Call it from a press. Their sign-in address
     * asks them on its own page. Resolves true only once a receipt that holds up has opened the gate.
     */
    buy(listing?: string): Promise<boolean>;
    /**
     * What to say of the last `buy` where it was never put to the visitor, since this site had asked too often: that
     * nothing was paid, and to wait. "" otherwise.
     */
    readonly refusal: string;
    /** Look again now: at what is held, and for any listing that couldn't be read. */
    check(): Promise<void>;
    /** Be told when anything above may have changed. Returns how to stop. */
    onChange(fn: () => void): () => void;
    /** Everything above, for a test to read. */
    info(): Record<string, unknown>;
    dispose(): void;
}
/** A gate for this world. With nothing for sale it is "free" at once and does nothing more. */
export declare function createPaidGate(opts: PaidGateOptions): PaidGate;
/**
 * The gate's control, in the visitor's console: one row for each thing that can be bought, saying its name, its
 * price and how long it lasts, and calling `signer.buy` at the visitor's press. It is there only while the gate is
 * shut (or about to be), and comes after the things every place has, so the way home keeps the first key.
 *
 * Someone who isn't signed in is offered sign-in by the same row, the way the kit already does it. In a headset,
 * where a sign-in address's own page can't be seen, it says to step out, as a tip does.
 */
export declare function addGateControls(controls: Controls, gate: PaidGate, opts?: {
    /** Whether the visitor is in a headset: a page that asks them can't be seen from in there. */
    presenting?: () => boolean;
    /** Which tab the rows go in. Left out, Travel: the gate is a door. */
    section?: string;
    /** What starts signing in, from a press. Left out, the kit's own sign-in row. False if nothing could be started. */
    signIn?: () => boolean;
    /** The owner's screen: who is here now, by their keys (those whose pass checked out), to offer a keeper. */
    here?: () => readonly string[];
    /** The owner's screen: who the visitor follows, by their keys, or null where that isn't known (`worldPeople().follows`). */
    follows?: () => readonly string[] | null;
    /** For tests: what reads what the visitor copied. Left out, the browser's clipboard. */
    copied?: () => Promise<string>;
    /** For tests: what asks relays for the names of the people on the owner's screen. Left out, the relays. */
    names?: ProfilesOptions["query"];
}): {
    refresh(): void;
    press(listing?: string): void;
};
