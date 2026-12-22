/** Arrival context and entry assertions (spec §4.4). */
import { type TravelSettings } from "./settings.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { type EventTemplate, type NostrEvent } from "./event.js";
import { type Result } from "./result.js";
/** A client's main place: what the first row of every Travel tab goes to (protocol/03-arrival.md, "The main place"). */
export interface MainPlace {
    /** Plain text, shown as it is: "Go to <title>". */
    title: string;
    /** An https address on the site of the Airlock it came with. */
    url: string;
}
/** The most a main place's title may be, in characters. */
export declare const MAIN_PLACE_LIMITS: {
    readonly title: 80;
};
/**
 * A main place as said, kept whole or not at all: a title of plain text (1 to `MAIN_PLACE_LIMITS.title` characters,
 * nothing that hides or reorders text), and an https address on the same site as `airlock`, the Airlock it came
 * with. Where there is no Airlock to hold it to, or any of it fails, there is none: never a title trimmed to fit, or an
 * address taken from somewhere else.
 */
export declare function readMainPlace(v: unknown, airlock: string | undefined): MainPlace | null;
export interface Arrival {
    v: string;
    entry?: string;
    /**
     * One item the visitor followed a link to see (protocol/02-doors.md, "A door to one thing"): its coordinate. The
     * world stands it near where they arrive, where it takes that item and they have items on. It names a thing and
     * nothing more: it buys, signs, equips, holds and bags nothing, and what they read of it is from its own signed note.
     * For this arrival only: never passed on to the next world.
     */
    item?: string;
    /** Return address for outbound portals (spec §6.3). */
    airlock?: string;
    /**
     * The visitor's client's main place (protocol/03-arrival.md, "The main place"): a title and an address, the first
     * row of every Travel tab ("Go to Cyberspace"). Said only by their own client, beside `airlock`, and kept only where
     * its address is on that Airlock's own site (`readMainPlace`), so a link can't point a world's first row elsewhere.
     */
    main?: MainPlace;
    /**
     * Where the visitor's signer is (protocol/10-identity.md, "Signing from a
     * world"): the https address its `signer/` and `connect/` pages are
     * under. Said by their own client, which may keep its signer somewhere
     * other than beside its Airlock. Left out, it is beside the Airlock.
     */
    signer?: string;
    assertion?: NostrEvent;
    avatar?: string;
    /** The visitor's look, inline (spec §4.2): for someone who hasn't published an avatar. */
    look?: string;
    receipts?: NostrEvent[];
    /**
     * A pass (protocol/10-identity.md): the visitor's identity key saying that
     * `sessionKey` speaks for them at the destination. Present only with
     * `sessionKey`, and only when the visitor chose to go by name.
     */
    pass?: NostrEvent;
    /** The secret half of the session key the pass names, as 64 hex characters. A throwaway, made for this trip. */
    sessionKey?: string;
    /**
     * The device grant behind the pass (protocol/10-identity.md, "A device's own key"), where the pass was made by a
     * headset's own key: the identity saying that device key may make passes here. Present only with `pass`.
     */
    device?: NostrEvent;
    /**
     * The visitor left a headset session to make this trip. A world offers the
     * way back into one before anything else (protocol/02-doors.md). It says
     * what they were doing, not who they are.
     */
    immersive?: true;
    /**
     * This world is where the visitor starts: the home they chose
     * (protocol/07-homes.md). Said only by their own client, bringing them
     * home. From here "home" leads nowhere new, so the world offers the way to
     * their doors instead.
     */
    home?: true;
    /**
     * The visitor was among people where they came from, and stays among them
     * here: the world joins its open room without asking again. Said only by
     * their own client (protocol/03-arrival.md, "Staying joined").
     */
    joined?: true;
    /**
     * Their microphone was on, and they have told their client it may stay on
     * as they travel. Read only with `joined`. The browser still decides
     * whether this world may use a microphone at all.
     */
    mic?: true;
    /**
     * People the visitor has blocked, by the identity key behind each name:
     * their own client's list, which goes where they go. A world doesn't
     * connect them to anyone on it for this visit, and doesn't keep it
     * (protocol/03-arrival.md, "Blocks that travel").
     */
    blocked?: string[];
    /**
     * How the visitor was moving where they came from, when it was the
     * intense way: at a desk, the mouse looks and keys walk; in a headset,
     * they walk and turn smoothly. A world that offers the two ways starts
     * them in this one. A preference, and theirs to change the moment they
     * arrive. Left out, the casual way.
     */
    moving?: "intense";
    /**
     * What the visitor was using a flat screen with where they came from:
     * their fingers ("touch") or a mouse and keys ("desk"). A world that lays
     * itself out differently for the two starts them the same way, where
     * their device can do both. A preference, and theirs to change by simply
     * using the other. Left out, the world works it out from the device.
     * A headset session is `immersive`.
     */
    form?: "touch" | "desk";
    /**
     * The visitor's settings where they came from: their volumes, the size of
     * their text, whether things move, their hands in a headset, whether their
     * screen was filled. A world starts from them, so nothing has to be set
     * again, and they are the visitor's to change the moment they arrive.
     * Anything unknown or out of range has been left out. Preferences and
     * nothing more (protocol/11-the-visitors-console.md).
     */
    settings?: TravelSettings;
}
export declare function encodeArrival(a: Omit<Arrival, "v"> & {
    v?: string;
}): string;
/** Decode and validate the value of `#nswp=`. Never trusts its contents: verify assertions and receipts separately. */
export declare function decodeArrival(value: string): Result<Arrival>;
/** Append `nswp=<arrival>` to a destination's fragment, keeping any existing fragment. */
export declare function buildArrivalUrl(destination: string, arrival: Omit<Arrival, "v">): string;
/** Find `nswp=` in a fragment. Returns the raw value, or null. */
export declare function arrivalParam(hash: string): string | null;
/** The fragment with `nswp=` removed (for `history.replaceState` scrubbing). */
export declare function stripArrivalParam(hash: string): string;
export declare function randomNonce(): string;
export interface EntryAssertionInput {
    /** The destination URL the user is entering. */
    url: string;
    nonce?: string;
    createdAt?: number;
    ttlSec?: number;
    /** Ask the world to apply the user's public NIP-51 mute list. */
    shareMutes?: boolean;
}
export declare function buildEntryAssertion(input: EntryAssertionInput): EventTemplate;
export interface VerifyAssertionOptions {
    /** The verifying world's own origin, e.g. `https://museum.example`. */
    origin: string;
    now?: number;
    /** Event IDs already accepted; a hit means replay. Servers must persist these until expiry. */
    seen?: {
        has(id: string): boolean;
    };
}
export interface VerifiedAssertion {
    pubkey: string;
    id: string;
    expiresAt: number;
    shareMutes: boolean;
}
export declare function verifyEntryAssertion(event: unknown, opts: VerifyAssertionOptions): Result<VerifiedAssertion>;
/** Hex helper re-exported for callers that store nonces as hex. */
export declare const toHex: typeof bytesToHex;
