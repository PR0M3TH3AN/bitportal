/**
 * Room on BitRelay for a signed-in person's own records: their saves, and what a page sends for them.
 *
 * BitRelay gives an account that has claimed it more room than anyone else's records get, and counts a record towards
 * it only on a connection signed in as its author. A world never makes that sign-in. It hands the signed record to
 * the sign-in address, which sends it on as them (`relayPublish`, protocol/10-identity.md).
 *
 * - BitRelay is asked directly first. Once it has answered "auth-required:" in this visit, what follows is handed over
 *   at once.
 * - Only for BitRelay, only for records of whoever is signed in, and only where the sign-in address says it can.
 *   Anywhere else everything is as `publishEvent` does it.
 * - "Full" and "no more today" are told apart, in the words relays use, so that a page which makes room does it for the
 *   first only. Full counts for that record: one that replaces an older one may still go. No more today is not asked
 *   again before midnight UTC, BitRelay's own day.
 * - One record at a time. Nothing waits for it where another relay has the record: what comes later goes to `onLate`.
 * - A save that BitRelay hasn't said it has is remembered on the device, by its id, until it has. Where the page was
 *   closed halfway, the next visit finds it on the person's other relays and hands it over, a while after the world has
 *   loaded, saying nothing to anyone (`finishSaves`). `savesOwed` says which those are.
 * - A page that stays open doesn't wait for a next visit: while something is owed, BitRelay is asked again (`AGAIN`).
 * - What was saved before any of this stands in no such note. A page that knows which records those are gives their ids
 *   (`handOverSaves`), and says before each whether it may go now.
 */
import { publishEvent, queryRelays } from "@nswp/core";
import type { WorldSigner } from "./signer.js";
/** How long one handed-over record holds up the next (and the answer, where nothing else took it). A later answer still counts. */
export declare const HAND_OVER_MS = 10000;
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
/**
 * The person's saves of this world that BitRelay hasn't said it has, by id: for a page that tells them where a save is.
 * As this device knows it: one left halfway in an earlier visit is among them until it has been handed over.
 */
export declare function savesOwed(who: string, store?: Pick<Storage, "getItem"> | null): Set<string>;
export interface RoomOptions {
    /** For tests: how relays are asked, which the usual ones are, and where the device's note is kept. */
    query?: typeof queryRelays;
    usual?: () => string[];
    storage?: Store | null;
}
/** So long after the page began to save, or after they signed in, before an earlier visit's saves are looked after. */
export declare const FINISH_AFTER_MS = 15000;
/**
 * While a save is still owed and the page stays open: so long until BitRelay is asked again, twice as long after each time in
 * vain, up to `mostMs`. Back in sight or online it is asked `soonMs` after that, though no sooner than `apartMs` after the last
 * time. With a save on its way, or another tab at it, the look waits `apartMs` more.
 */
export declare const AGAIN: {
    readonly firstMs: number;
    readonly mostMs: number;
    readonly soonMs: 5000;
    readonly apartMs: 60000;
};
/** Before one of a page's older saves goes: now, not now (asked again in a while), or never (deleted meanwhile, say). */
export type MayGo = boolean | "never";
export interface HandedSaves {
    /** So many BitRelay has now, those it had already among them. */
    done: number;
    /** It still lacks these. */
    left: string[];
    /** These never will be there: deleted, not this world's, or on no relay any more. Not to be given again. */
    gone: string[];
    /**
     * Why it ended before the list did, other than at `most`: `full`, their room is; `today`, no more goes before midnight UTC;
     * `hour`, the sign-in address takes no more older ones this hour, which is no refusal; `unclaimed`, no larger room, or
     * a sign-in address that can't; `offline`, BitRelay (or every other relay) was silent, or it is full or busy itself, not their room; `signed-out`, or someone else is in.
     */
    why?: "full" | "today" | "hour" | "unclaimed" | "offline" | "signed-out";
}
/**
 * Saves of the signed-in person's from before this kit noted what BitRelay lacks: a page that finds them in its own library
 * gives their ids, the ones that matter most first. BitRelay is asked which it has; the others are fetched from the person's
 * other relays and handed over one at a time, in the same line as what they save now.
 *
 * - `may(id)` is asked before anything is fetched, and again as that one's turn comes: false while they play or save. It may take a
 *   moment (a promise), but a save made meanwhile waits for it, ten seconds at most.
 * - It ends at the first "full" and at "no more today". Nothing is cleared for it, nothing said, nothing asked of anyone.
 * - It keeps no list: the page makes it anew at the next visit, without those that were `gone`. One list at a time.
 * - One that got no clear answer in two visits goes last from then on, so that it holds up none behind it.
 */
export declare function handOverSaves(signer: WorldSigner, ids: readonly string[], o?: {
    may?: (id: string) => MayGo | Promise<MayGo>;
    most?: number;
    publish?: typeof publishEvent;
} & RoomOptions): Promise<HandedSaves>;
/**
 * `publishEvent`, with BitRelay's room for the person signed in: called the same way and answering the same, so it can
 * be given wherever a `publish` is taken (`sendWell`, `createSaves`). A page's own signer is given by `worldPublish()`
 * (ui/identity.ts).
 */
export declare function publishWithRoom(signer: () => WorldSigner | null | undefined, publish?: typeof publishEvent, room?: RoomOptions): typeof publishEvent;
export {};
