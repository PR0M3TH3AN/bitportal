/**
 * A deliberately small NIP-01 relay client: one REQ per relay, collect until
 * EOSE or timeout, verify every signature locally (spec §5.6). Works in
 * browsers and Node 22+ (global WebSocket).
 */
import { type NostrEvent } from "./event.js";
export interface Filter {
    ids?: string[];
    authors?: string[];
    kinds?: number[];
    since?: number;
    until?: number;
    limit?: number;
    [tag: `#${string}`]: string[] | undefined;
}
/**
 * BitRelay, the first of the usual relays (the owner, 2026-12-21). It keeps records and refuses everything live
 * (kinds 20000 to 29999: a room's handshake, a terminal's, an agent's state), and has a daily allowance for each key.
 * So it is always one relay more and never one instead of another (`pickRelays`), and never in a list for live kinds.
 */
export declare const BITRELAY = "wss://relay.bitblocks.network";
/**
 * Four relays that also pass live kinds on. Checked 2026-11-17: these accepted WebSocket connections and the
 * reference announcements. relay.damus.io refused WebSocket upgrades from our test network.
 */
export declare const LIVE_RELAYS: readonly string[];
/** The usual relays: where records are looked for and sent, for a world and a person that name none of their own. */
export declare const DEFAULT_RELAYS: string[];
/**
 * Where a room's handshake happens (protocol/06-rooms.md, "Finding each other"): eight relays, `LIVE_RELAYS` and
 * four more, each run by someone else, so two visitors who each reach most of them share several. The owner,
 * 2026-11-25: two of his computers met in the Grove's room on one relay only, one of them reaching nothing else.
 * The four were chosen on 2026-11-25 by the relay monitors' reports (NIP-66), each one's own document (NIP-11: no
 * sign-in, payment or proof of work asked) and an answer from here; all run strfry, which passes room handshakes on.
 * That they carry them is untried until rooms use them. A world that names its own relays uses those instead, but for
 * BitRelay (`liveRelays`).
 */
export declare const ROOM_RELAYS: readonly string[];
/** The relays someone named, for a live kind: without BitRelay, which refuses them, and `usual` where that leaves none. */
export declare function liveRelays(named: readonly string[] | null | undefined, usual: readonly string[]): string[];
/** A person's own relay list (NIP-65): the relays they say they write to and read from. */
export declare const RELAY_LIST_KIND = 10002;
export interface RelayList {
    /** Where they publish: where their notes are sent, and where to look for them. */
    write: string[];
    /** Where they read: where a note that mentions them is sent. */
    read: string[];
}
/**
 * A relay's address as it may be connected to: `wss`, a real host name, no
 * credentials, at most 200 characters. "" for anything else. A list is
 * someone's own say, and still only an address on the open web is dialled:
 * never plain `ws`, a bare machine name, or a number for a machine.
 */
export declare function cleanRelayUrl(url: unknown): string;
/**
 * The relays to name in an address (`naddr`), out of the ones a note is on: the first two, and BitRelay as well where
 * it comes among them. It is one relay more, never one instead of another, so an address still names two others.
 */
export declare function relayHints(relays: readonly string[]): string[];
/**
 * Read someone's relay list out of what relays returned: their newest kind
 * 10002 event, its `r` tags, cleaned, with no relay twice and at most `max`
 * of each. A tag with no marker is both. Null when they have published none.
 * The events are taken as already checked (`queryRelays` checks every
 * signature); whose they are is checked here.
 */
export declare function readRelayList(events: NostrEvent[], pubkey: string, max?: number): RelayList | null;
/**
 * Where one of someone's notes is sent, and where theirs are looked for
 * (NIP-65): the relays they write to. A list too thin to count on (fewer
 * than two) is filled out from `fallback`, to four in all; with no list, it
 * is `fallback`. `own` says how many of them are the person's own.
 */
export declare function writeRelaysFor(list: RelayList | null, fallback: string[]): {
    relays: string[];
    own: number;
};
/** What is remembered of one relay: how often it answered and how often it didn't, lately, and when it was last tried. */
export interface RelayNote {
    ok: number;
    failed: number;
    /** When it was last tried, in milliseconds. */
    at: number;
    /**
     * Where it was found closed, and when (milliseconds): to reading, where it answered a question with CLOSED
     * "auth-required:" or "restricted:"; to writing, where it answered a note with OK false and one of those, or a
     * relay monitor found it asks for proof of who someone is or for payment. Kept apart: a paid relay may refuse a
     * note and still answer a question. Forgotten after `RELAY_PICK.staleMs`, as the rest is. An AUTH challenge on
     * its own is not closed: some relays send one and then answer to the end.
     */
    closed?: {
        read?: number;
        write?: number;
    };
}
export type RelayNotes = Record<string, RelayNote>;
export declare const RELAY_PICK: {
    /** A person's own relays are used up to this many. */
    readonly most: 6;
    /** There should be this many that are thought to be working, their own or not. */
    readonly least: 3;
    /** Below this, a relay is thought not to be working. One nothing is known of scores 0.5. */
    readonly working: 0.34;
    /** What is remembered of a relay fades: past this many tries, the counts are halved, so lately counts for more. */
    readonly remembered: 8;
    /** A relay that hasn't been tried for this long is given another chance: what was known of it is forgotten. */
    readonly staleMs: number;
    /** No more relays than this are remembered. */
    readonly kept: 40;
    /** How many of a person's listed relays are taken from their list (NIP-65): enough to find a note on any of them. */
    readonly listed: 24;
    /**
     * Where a look for a visitor's own note on their own device found nothing, how many more of their relays are asked
     * at once, and how long each such wave is waited for. Waves go on until it is found or every listed relay is asked.
     */
    readonly wave: 4;
    readonly waveMs: 3000;
    /** A relay that ran out of time is asked once more, at the end of the waves, and waited for this long. */
    readonly lateMs: 6000;
    /** A note of a person's is sent once this many relays said they took it (OK true). Fewer is said, and sent again. */
    readonly took: 3;
    /** At most this many relays have a visitor's own newest note put back on them after a look, each at most once a day. */
    readonly mend: 6;
    /**
     * A person's own note always goes to at least this many of the usual relays too, whether or not enough of their
     * own took it: a world that hasn't their relay list yet looks only there, and the list itself is found only there.
     */
    readonly usual: 1;
    /** How long a look waits for a person's relay list, at the most, while the usual relays are asked. */
    readonly listWaitMs: 6000;
    /**
     * Once one relay has given what was asked for (a person's relay list, or their note), how long the rest are given
     * before it is taken: a newer one may be on another. Sooner where every relay asked has answered. So one relay
     * that never answers holds nothing up once another has answered with it.
     */
    readonly graceMs: 1000;
    /**
     * The same, where what comes later still replaces what was shown first (`queryRelays`, `soonMs` with `onRest`): a
     * name, a score, what is for sale. Short, as nothing is lost by it.
     */
    readonly soonMs: 300;
    /** BitRelay is one relay more: once every other has finished and one has answered, it is waited for this much longer. */
    readonly oneMoreMs: 500;
};
/**
 * The usual relays, for someone whose own list is `own`. A list of their own that leaves BitRelay out is a choice, and
 * kept to: BitRelay is no usual relay for them. Someone with no list has all of `usual`, as has everyone where it
 * names nothing but BitRelay.
 */
export declare function usualBeside(own: readonly string[], usual: readonly string[]): string[];
/** How far a relay can be counted on, 0 to 1, from what is remembered of it. Nothing known is 0.5. */
export declare function relayScore(note: RelayNote | undefined, now: number): number;
/**
 * What is remembered, after some relays were asked or sent to: `results` is what `queryRelays` or `publishEvent`
 * said of each. "ok" and "eose" are an answer; anything else is none, or a refusal.
 */
export declare function learnRelays(notes: RelayNotes, results: Record<string, string>, now: number): RelayNotes;
/**
 * Where to send something of a person's, and where to look for it.
 *
 * Their own relays come first, always: it is where they said they write, and where anyone looking for them will
 * look. They are put in order of how well they have been answering. If fewer than `least` of them are thought to
 * be working, the best of the usual relays are added, so that what is sent is kept somewhere that is up.
 * `own` is how many of the result are the person's own; `added` is which were added.
 *
 * BitRelay, among the usual relays, is one more than would otherwise be picked, first, while it is answering: with a
 * daily allowance and nothing older than itself on it, it must not take a backup's place. Never for someone whose own
 * list leaves it out (`usualBeside`).
 */
export declare function pickRelays(o: {
    own: string[];
    usual: string[];
    notes: RelayNotes;
    now: number;
    for?: "read" | "write";
    usualAtLeast?: number;
}): {
    relays: string[];
    own: number;
    added: string[];
};
export interface QueryResult {
    events: NostrEvent[];
    /** Per relay: "eose", "timeout", or an error message. */
    relays: Record<string, string>;
    /** Given before every relay had finished (`soonMs`): a relay not in `relays` is still being heard. */
    early?: true;
}
/** How `queryRelays` is told of more than its answer. */
export interface QueryOptions {
    /** Handed each new event as it comes, also those that come after an early answer. */
    onEvent?: (event: NostrEvent) => void;
    auth?: RelayAuth;
    /**
     * Answer this long after the first relay has said it sent everything, where something was found, and not only once
     * the slowest has: one silent relay then holds nothing up. Nothing found yet is never an early answer, as another
     * relay may have it. The rest are heard to their own end: `onRest`, and `onEvent`.
     */
    soonMs?: number;
    /** Called once after an early answer, when every relay has finished: with everything found and how each answered. */
    onRest?: (whole: QueryResult) => void;
    /**
     * Called where the answer was given without BitRelay (`RELAY_PICK.oneMoreMs`), with how it ended after all. It is not
     * in the answer's `relays`: slow to answer is not failing.
     */
    onLate?: (relays: Record<string, string>) => void;
}
/**
 * How long a relay is given to answer once it has been asked, at least, where its connection opened late: a page
 * that opens many at once (a Bag's items, each asked of several relays) can spend most of the bound connecting. On
 * the live portal (0.103.0) one item's only relay with its note was asked 0.2 s before the bound and answered just
 * after it, and the tile stayed unnamed.
 *
 * And how long a relay still sending is given after the last thing it sent, where that runs past the bound: each
 * event is checked on the page's own thread as it comes, so a long answer on a busy page arrives slowly. BitPortal
 * (2026-12-08, load 25): Cyberspace's pool, asked for up to 500 announcements as its build ran, was given up on mid-
 * answer. Never past the bound and this much more from the REQ, so a relay that sends forever still ends.
 */
export declare const RELAY_ANSWER_MS = 1500;
/**
 * How long a relay's connection is kept open after the last asking on it has ended, in a browser: a page asks the same
 * few relays again and again (a hall's worlds, each item, people's names), and each new connection was a handshake and
 * a round trip before any answer (the performance session, 2026-12-08: Cyberspace opened 142 to 197 in its first
 * quarter minute, one for each question). Outside a browser (the CLI, tests) a connection closes as its last asking
 * ends, so a command never waits on an open socket.
 */
export declare const RELAY_KEEP_MS = 30000;
/**
 * At most this many askings share one connection; more open another. A relay that limits subscriptions on a
 * connection meets no more on one than it can take (many allow 10 to 20).
 */
export declare const RELAY_SUBS_PER_SOCKET = 8;
/**
 * The most one question may hold, over all its filters: values of one tag, authors, and filters. BitRelay refuses a larger
 * one whole (2026-12-22), and with it whatever only it has, so `queryRelays` asks such a question in parts.
 */
export declare const RELAY_ASK_MOST: {
    readonly tagValues: 100;
    readonly authors: 500;
    readonly filters: 8;
};
/** These filters as questions of a size every relay takes (`RELAY_ASK_MOST`). A `limit` then holds for each part. */
export declare function relayQuestions(filters: readonly Filter[]): Filter[][];
/**
 * Signing in to a relay that asks (NIP-42): given the relay's address and the challenge it sent on this connection,
 * the visitor's signed kind 22242 for exactly that relay and challenge, or null where they won't or can't. Asked
 * only when a relay refuses an asking or a publishing with "auth-required:", once for each connection.
 */
export type RelayAuth = (relay: string, challenge: string) => Promise<NostrEvent | null>;
/**
 * How long a relay is given to say whether it took a sign-in, from when it was sent. The signer's own time is not
 * counted: an asking waits for it as long as it would for the relay's answer (its own bound, again).
 */
export declare const RELAY_AUTH_MS = 4000;
/** Whether a signed event is a sign-in for exactly this relay and this challenge: nothing more is sent to it. */
export declare function isRelayAuthFor(event: unknown, relay: string, challenge: string): event is NostrEvent;
/** How many connections have been opened, and how many askings have used one already open: for trials and tests. */
export declare const relayCounts: {
    opened: number;
    shared: number;
};
/**
 * Ask relays for what a filter matches, and wait for each to say it has sent everything (or for `timeoutMs`; a relay
 * whose connection opened late has `RELAY_ANSWER_MS` from being asked, at least, and one still sending has it from the
 * last thing it sent, up to the bound and `RELAY_ANSWER_MS` more from being asked). Each event is checked as it comes;
 * `onEvent`, where given, is handed each new one at once, so a caller that can act on the first answer doesn't wait
 * for the slowest relay (bag-timing: a Bag tile waited 1.8 s for its note, which the fastest relay had sent in 0.25).
 * Askings of the same relay share its connection (`RELAY_KEEP_MS`), each under its own subscription.
 *
 * `auth`, where given, answers a relay that refuses the asking until the visitor signs in (NIP-42: "auth-required:"):
 * it is handed that relay's address and the challenge it sent, and the asking is made again once the relay takes the
 * sign-in. Without it, such a relay's status says it was refused, as before.
 *
 * A question too large for some relays (`RELAY_ASK_MOST`) is asked in parts, one after another on the same connection:
 * a relay has answered once it has answered them all, and one that refuses any has not.
 *
 * `soonMs` answers soon after the first relay that finishes, with `early: true`. The first to answer may hold an older
 * version of a note that is replaced, so whoever uses it takes what `onRest` (or `onEvent`) brings after.
 */
export declare function queryRelays(relays: string[], filter: Filter | Filter[], timeoutMs?: number, o?: QueryOptions): Promise<QueryResult>;
/** For addressable events: keep only the newest event per (pubkey, kind, d). */
export declare function latestAddressable(events: NostrEvent[]): NostrEvent[];
export interface PublishResult {
    relays: Record<string, string>;
}
/** Send an event to relays and wait for each one's OK (or `timeoutMs`), on the relay's shared connection. */
/**
 * Send an event to relays, and wait for each to say whether it took it (or for `timeoutMs`). `auth`, where given,
 * signs in to a relay that refuses it until the visitor does (NIP-42: "auth-required:"), and the event is sent again
 * once the relay takes the sign-in, with the bound given again.
 */
export declare function publishEvent(relays: string[], event: NostrEvent, timeoutMs?: number, o?: {
    auth?: RelayAuth;
    onLate?: (relays: Record<string, string>) => void;
}): Promise<PublishResult>;
