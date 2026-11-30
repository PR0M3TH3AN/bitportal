/**
 * Each identity's list of devices signed out (protocol/10-identity.md, "Signing a device out"; kind 37312,
 * `d` = `nswp-devices-out`), read from their relays when someone arrives by a pass a headset's own key made: at most
 * once a day for each identity, and kept on this device meanwhile. Only a read the relays answered counts for the
 * day: one that reached nobody is tried again after an hour. The grant's own expiry is the backstop meanwhile.
 *
 *   const out = createDevicesOut();
 *   out.known(identity);               // what was last read, for checking a pass now; undefined if never
 *   await out.ask(identity);           // read it, unless it was read in the last day
 *
 * What is kept is public: identities, the device keys they signed out, and when. Never anyone's own key.
 */
import { queryRelays } from "@nswp/core";
/** How often one identity's list is read: once a day. */
export declare const DEVICES_OUT_EVERY_MS: number;
/** How soon a read that reached no relay is tried again: an hour. One bad moment doesn't leave a device trusted for a day. */
export declare const DEVICES_OUT_RETRY_MS: number;
/** The most identities whose lists are kept on this device; the longest unread go first. */
export declare const DEVICES_OUT_KEPT = 200;
export interface DevicesOut {
    /** The list last read for this identity: each device key and the time before which its grants are refused. */
    known(identity: string): ReadonlyMap<string, number> | undefined;
    /**
     * Read this identity's list from their relays, unless it was read in the last day, or tried in the last hour
     * without reaching a relay: then what is known. Undefined where it has never been read and no relay answered.
     */
    ask(identity: string): Promise<ReadonlyMap<string, number> | undefined>;
}
export interface DevicesOutOptions {
    /** The usual relays, beside the identity's own. */
    relays?: string[];
    /** For tests: how relays are asked. Left out, the network is. */
    query?: typeof queryRelays;
    now?: () => number;
    /** For tests: where it is kept. Left out, this device's local storage. */
    storage?: Pick<Storage, "getItem" | "setItem"> | null;
}
export declare function createDevicesOut(opts?: DevicesOutOptions): DevicesOut;
/** This page's one reader, kept on this device. */
export declare function devicesOut(): DevicesOut;
