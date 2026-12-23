import { publishEvent, queryRelays, type DiscoveredRelays, type Filter, type NostrEvent, type QueryOptions, type QueryResult } from "@nswp/core";
/**
 * `queryRelays`, or a stand-in for it, as an option. Written as a method, so a stand-in made for one filter is taken
 * as well: it is handed several only by a caller that asks with several (the item store, `ITEM_ASK_TOGETHER`).
 */
interface Querying {
    query?(relays: string[], filter: Filter | Filter[], timeoutMs?: number, o?: Pick<QueryOptions, "onEvent" | "soonMs" | "onRest">): Promise<QueryResult>;
}
/** Answered soon after the first relay that has it, and told once more when all have finished (core `queryRelays`). */
type Soon = Pick<QueryOptions, "soonMs" | "onRest">;
/** Remember how these relays answered: what `queryRelays` or `publishEvent` said of each. */
export declare function learnFrom(results: Record<string, string>, now?: number): void;
/**
 * Where to send something of a person's, or look for it: their own relays, best first, and the usual ones if too few
 * of theirs are up. `for` leaves out relays found closed to reading or to writing; `usualAtLeast` makes sure of that
 * many usual relays among them.
 */
export declare function relaysWell(o: {
    own: string[];
    usual: string[];
    for?: "read" | "write";
    usualAtLeast?: number;
}, now?: number): {
    relays: string[];
    own: number;
    added: string[];
};
export interface SentWell {
    /** How many relays took it. */
    took: number;
    /** Every relay that was tried. */
    relays: string[];
    /** How many of those were the person's own. */
    own: number;
}
/**
 * Send something of a person's to the relays that are working, until `RELAY_PICK.took` of them said they took it.
 *
 * - Their own relays, best first, and always at least `RELAY_PICK.usual` of the usual ones as well: a world that
 *   hasn't their relay list yet looks only there. Never for a wrapped private message, which goes only where its
 *   reader said.
 * - Where fewer than `RELAY_PICK.took` took it, the rest of the usual relays are tried once. `took` says how many
 *   took it in all, for the caller to say so where it is fewer, and to send it again.
 * - Relays found closed to writing take no place.
 */
export declare function sendWell(event: NostrEvent, o: {
    own: string[];
    usual: string[];
    publish?: typeof publishEvent;
    now?: () => number;
} & Querying): Promise<SentWell>;
/** Ask the relays that are working, and remember how each answered. */
export declare function askWell(filter: Filter | Filter[], o: {
    own: string[];
    usual: string[];
    timeoutMs?: number;
    now?: () => number;
    onEvent?: (event: NostrEvent) => void;
} & Soon & Querying): Promise<QueryResult>;
/**
 * `askWell` for what a screen waits on: `use` is given what was found soon after the first relay that has it
 * (`RELAY_PICK.soonMs`), and once more with everything when the last has finished. `whole` says which: only then does
 * "not found" mean anything, and only then is a newer version of a note sure to have come. Null where asking failed.
 * Done once `use` has been called the first time.
 */
export declare function askSoon(filter: Filter | Filter[], o: Omit<Parameters<typeof askWell>[1], "soonMs" | "onRest">, use: (got: QueryResult | null, whole: boolean) => void): Promise<void>;
/** What a look for a person's own note found: the notes, and whether there is none or it couldn't be looked for. */
export interface AskedOwn {
    events: NostrEvent[];
    /** "found": something came back. "none": enough relays answered to the end and none had it. "unreached": too few answered to say. */
    state: "found" | "none" | "unreached";
    /** Per relay asked: "eose", "timeout", or what it said instead. BitRelay only where it had the note, or was asked alone. */
    relays: Record<string, string>;
    /** Their own relays, as their relay list gives them; empty where none was found. */
    own: string[];
}
/**
 * A person's own relays, as their relay list gives them, for sending something of theirs: by the same rules as a
 * look (`askOwn`). The visitor's own list (`mine`) is kept on their device once known and used at once, while a
 * newer one is asked for behind; anyone else's is kept for the page's life. A list not found is never kept: it is
 * asked for again next time. Empty where none was found.
 */
export declare function relaysOf(who: string, o: {
    usual: string[];
    mine?: boolean;
    query?: typeof queryRelays;
    publish?: typeof publishEvent;
    now?: () => number;
}): Promise<string[]>;
/**
 * Look for a person's own note: `filter` asks for it, `who` is whose it is.
 *
 * - Their relay list is asked for on the usual relays while the usual relays are asked for the note, and waited
 *   for up to `RELAY_PICK.listWaitMs`. When it comes, their own relays, best first, are asked too. The visitor's own
 *   list, once known, is kept on their device and used at once next time while a newer one is asked for. A list
 *   not found is never kept: it is asked for again next time.
 * - `mine`, the visitor's own note on their own device: where nothing was found, the rest of their listed relays
 *   (up to `RELAY_PICK.listed`) are asked in waves of `RELAY_PICK.wave`, each waited for `RELAY_PICK.waveMs`; then
 *   where too few have answered to say "none", up to two more of the usual relays not yet asked (`ASK_WIDER`), waited
 *   for `RELAY_PICK.waveMs`; then each relay that ran out of time is asked once more, waited for `RELAY_PICK.lateMs`. `onWave` is told as each wave begins (its number, and how many of their own relays are asked with it, of how many)
 *   begins. Their newest note, found or `mine.kept` on the device, is put back where it is missing (`RELAY_PICK.mend`).
 *   Anyone else's note gets the first look and no more: no waves, nothing put back.
 * - "none" only once every relay there was to ask was asked, and at least half of those asked answered to the end,
 *   and never fewer than three of them (or all, where fewer than three could be asked). Otherwise "unreached". For the
 *   visitor's own note (`mine`), which may be written over on that word, more than half (`surelyNone`).
 * - Relays found closed to reading take no place, in this look too: one that answered CLOSED "auth-required:" or
 *   "restricted:" counts neither as asked nor as answered. One that answered with a challenge to sign in and then to the end
 *   answered like any other.
 * - Where nobody answered at all, a few relays monitors found working are asked, as `askWell` does. What they have is
 *   taken; that they have nothing says nothing, since nothing of this person's was ever sent to them.
 */
export declare function askOwn(filter: Filter, who: string, o: {
    usual: string[];
    mine?: {
        kept?: NostrEvent | null;
    } | false;
    query?: typeof queryRelays;
    publish?: typeof publishEvent;
    timeoutMs?: number;
    now?: () => number;
    onWave?: (wave: number, asked: number, of: number) => void;
    onNewer?: (got: AskedOwn) => void;
}): Promise<AskedOwn>;
/** Whether the backup is used, and the way to turn it off or on for this page. On unless turned off. */
export declare function relayBackup(on?: boolean): boolean;
/**
 * What relay monitors have found (NIP-66): relays to try as a backup, and relays that are closed to a stranger.
 * Asked for once a day at most, from relays that keep monitors' notes, and kept on the device. It is asked for
 * only when it is needed: when everything else has failed, or when a visitor is choosing where their private
 * messages should reach them. Empty, never an error, when no monitor could be asked.
 */
export declare function foundRelays(o?: {
    not?: readonly string[];
    query?: typeof queryRelays;
    now?: () => number;
}): Promise<DiscoveredRelays>;
/**
 * Ask relays, and where none of them answers, ask a few that monitors have found working. The same call as the
 * core's `queryRelays`: for anything that asks relays and would rather have an answer than none.
 */
export declare function queryBacked(relays: string[], filter: Filter | Filter[], timeoutMs?: number, o?: {
    now?: () => number;
    onEvent?: (event: NostrEvent) => void;
} & Soon & Querying): Promise<QueryResult>;
/**
 * Send something to relays, and where none of them takes it, to a few that monitors have found working. The same
 * call as the core's `publishEvent`.
 *
 * Never for a wrapped private message: that goes where its reader said their messages reach them, and nowhere
 * else, or it is never read.
 */
export declare function publishBacked(relays: string[], event: NostrEvent, o?: {
    publish?: typeof publishEvent;
    query?: typeof queryRelays;
    now?: () => number;
}): Promise<{
    relays: Record<string, string>;
}>;
/**
 * When a relay has no more say in whether a person has a note at all: silent at least `times` separate times over at
 * least `overMs`, each time while others answered. Silences less than `apartMs` after the last one counted are the same
 * one, so opening a world again and again adds nothing; and two slow answers, however far apart, are only two (the
 * orchestrator, reading #2077, 2026-12-21).
 */
export declare const SILENT_GONE: {
    readonly times: 3;
    readonly overMs: number;
    readonly apartMs: number;
};
/**
 * Whether what these relays said, where none had the note, is enough to believe there is none. A note not found and a
 * note that isn't there look alike, and one written over the first is lost: ask this before writing a first one.
 *
 * - `relays` alone, as `askOwn` gives them (a person's own and the usual ones): more than half of those with a say
 *   answered, and never fewer than three, or all where there are fewer. A note goes to three relays, and with six
 *   asked, the three silent ones could be the three that have it.
 * - With `own`, the person's own relays: every one of them with a say answered, and nobody else is counted. For a page
 *   that asked with `queryBacked`, whose answer has the word of backups too, which were never sent anything of theirs.
 *   Where they have named none, give the relays the page writes their notes to.
 *
 * One that refuses to be read has no say, nor one long silent (`SILENT_GONE`); that is kept on the device, and
 * forgotten the moment it answers. Nor BitRelay beside others. `now` is in milliseconds.
 */
export declare function surelyNone(relays: Record<string, string>, now: number, own?: readonly string[]): boolean;
/** For tests: forget everything. */
export declare function forgetRelays(): void;
export {};
