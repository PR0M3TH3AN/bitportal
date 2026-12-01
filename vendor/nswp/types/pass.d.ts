import { type EventTemplate } from "./event.js";
import { type Result } from "./result.js";
export declare const PASS_LIMITS: {
    readonly defaultTtlSec: number;
    readonly maxTtlSec: number;
    /** How far a reader's clock and a signer's may disagree. */
    readonly skewSec: 120;
    readonly nameChars: 48;
    /** The longest address a picture may have. */
    readonly pictureChars: 300;
    /** The most a pass says about its holder, in their own words. */
    readonly aboutChars: 280;
    /** A pass as JSON, as it travels between the members of a room. */
    readonly chars: 4000;
};
/**
 * A name as it may be shown: one line, no control or formatting characters,
 * no doubled spaces, at most 48 characters. Returns "" when nothing is left.
 */
export declare function cleanName(name: string): string;
/**
 * Where a picture is, as it may be fetched: an `https` address with no
 * credentials in it, at most 300 characters. Returns "" for anything else.
 * A picture is fetched from wherever its owner keeps it, so whoever shows one
 * tells that place their address: a reader shows pictures only to someone
 * who hasn't said not to (protocol/10-identity.md, "Pictures").
 */
export declare function cleanPicture(url: unknown): string;
/**
 * A few words someone wrote about themselves, as they may be shown: one line
 * of plain text, nothing invisible that reorders or hides it, at most 280
 * characters. Returns "" when nothing is left. It is their own say about
 * themselves and nothing more: a reader shows it as theirs, never as a fact.
 */
export declare const cleanAbout: (about: unknown) => string;
/** A seed that is a public key is a claim to that key. Only a pass makes the claim good. */
export declare function claimsKey(seed: string): boolean;
export interface RoomPassInput {
    /** The session public key the pass speaks for. */
    session: string;
    /** The world's address, or its origin. The pass is good at that origin and nowhere else. */
    origin: string;
    /** The name to be known by. Cleaned; left out when nothing is left. */
    name?: string;
    /** Where their picture is: the one in their Nostr profile. Left out unless it is an https address. */
    picture?: string;
    /** Where their banner is: the one in their Nostr profile. By the rules of `picture`. */
    banner?: string;
    /** A few words about themselves, from their Nostr profile. Cleaned and cut short; left out when nothing is left. */
    about?: string;
    createdAt?: number;
    ttlSec?: number;
}
/** A pass, ready for the identity key to sign. */
export declare function buildRoomPass(input: RoomPassInput): EventTemplate;
export interface VerifyPassOptions {
    /** The origin of the world doing the checking. */
    origin: string;
    /** The session key the pass must speak for: the key the member is using. */
    session?: string;
    now?: number;
    /**
     * The device grant that came with the pass (kind 27305, "A device's own key"), where one did: then the pass is
     * believed as the identity's that signed the grant, made by its device key, or not at all.
     */
    device?: unknown;
    /**
     * The identity's devices signed out (`parseDevicesOut`, kind 37312): each device key, with the time before which its
     * grants are refused. Read from that identity's own list; left out where none was had.
     */
    devicesOut?: ReadonlyMap<string, number>;
}
export interface VerifiedPass {
    /** The identity behind the session key. */
    pubkey: string;
    session: string;
    /** The name they chose to be known by, cleaned, or "" for none. */
    name: string;
    /** Where their picture is, or "" for none. It is theirs because their own key signed it; what is there is not checked. */
    picture: string;
    /** Where their banner is, or "" for none: by the rules of `picture`, and shown on the Docent's chest. */
    banner: string;
    /** What they wrote about themselves, cleaned, or "" for none. Their own words, not a fact. */
    about: string;
    expiresAt: number;
    id: string;
    /**
     * The pass is a guest account's (`["nswp:guest", "1"]`, protocol/10-identity.md, "A guest"): a key its sign-in
     * address made for a visitor nobody was signed in as, not yet secured. The same key in every world of its family.
     */
    guest: boolean;
    /**
     * The device key that made the pass, where a device grant came with it (`VerifyPassOptions.device`): the headset's
     * own key, which speaks for `pubkey` because the identity's grant says so. "" for a pass the identity signed itself.
     */
    device: string;
}
/** Check a pass. Nothing about it is believed until this says so. */
export declare function verifyRoomPass(event: unknown, opts: VerifyPassOptions): Result<VerifiedPass>;
/** A device grant (protocol/10-identity.md, "A device's own key"): the identity says a device key may make passes. */
export declare const DEVICE_GRANT_KIND = 27305;
/** The identity's list of devices signed out: replaceable, under the `d` below. */
export declare const DEVICES_OUT_KIND = 37312;
export declare const DEVICES_OUT_D = "nswp-devices-out";
export declare const DEVICE_LIMITS: {
    /** The longest a grant may last: as BitLogin's own grants. */
    readonly maxTtlSec: number;
    /** What a device is called, as the phone showed it. */
    readonly labelChars: 64;
    /** The most devices one list of devices signed out names; more are passed over. */
    readonly listed: 200;
    /** A grant as JSON, as it travels between the members of a room (`device:`, NSWP-06). */
    readonly chars: 2000;
};
/** Whether a grant's `nswp:origin` covers a reader's origin: the very origin, or a family it is in. */
export declare function deviceOriginCovers(granted: string, reader: string): boolean;
export interface DeviceGrantInput {
    /** The device's public key: the headset's own, never the identity key. */
    device: string;
    /** The site's address (its origin is used), or a family as `https://*.domain`. */
    origin: string;
    /** What the device is called, as the phone shows it. Cleaned; left out when nothing is left. */
    label?: string;
    createdAt?: number;
    ttlSec?: number;
}
/** A device grant, ready for the identity key to sign (on the person's phone). */
export declare function buildDeviceGrant(input: DeviceGrantInput): EventTemplate;
export interface DevicesOutInput {
    /** Each device signed out, with the time before which its grants are refused (now, for one signed out now). */
    devices: {
        device: string;
        before: number;
    }[];
    createdAt?: number;
}
/** The identity's list of devices signed out, ready for the identity key to sign. It replaces the one before. */
export declare function buildDevicesOut(input: DevicesOutInput): EventTemplate;
/**
 * Read an identity's list of devices signed out: each device key, with the time before which its grants are refused.
 * Only the identity's own list counts; an entry that can't be read is passed over, with a warning.
 */
export declare function parseDevicesOut(event: unknown, identity: string): Result<Map<string, number>>;
