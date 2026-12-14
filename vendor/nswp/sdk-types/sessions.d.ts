/**
 * The owner's Claude Code sessions, through his own Sessions relay (docs/backlog/build-from-inside-a-world.md, part
 * 3; nswp-agents `docs/sessions-thread-format.md`; BitLogin's `docs/sessions-relay.md`).
 *
 * Only on a page whose own server carries the relay (`sessionsRelayHere`, scripts/serve-local.mjs
 * `--sessions-relay`): the relay is at `wss://<this page's host>/sessions-relay`, and BitLogin signs for that one
 * address and nothing else. This connects, signs in when the relay asks (NIP-42: the signer signs, for the address
 * connected to), asks for every wrap to the visitor, and has the signer open them: announcements make a session,
 * and each session's messages and the visitor's own copies make its thread. Sending is the signer's writing and
 * sealing, then wrapping here (kind 1059, a throwaway key), as a person's messages are (messages.ts).
 *
 * Nothing here holds a key or sees a message the signer didn't open.
 */
import { type Message, type NostrEvent, type SessionsRumor } from "@nswp/core";
/** What signs in, writes and opens for the visitor: their signer (signer.ts), whose answers it has already checked. */
export interface SessionsHand {
    /** The visitor's key here, or null where nobody is signed in. */
    pubkey(): string | null;
    auth(relay: string, challenge: string): Promise<NostrEvent | null>;
    seal(to: string, text: string, replyTo?: string): Promise<{
        message: SessionsRumor;
        seals: [NostrEvent, NostrEvent];
    } | null>;
    open(wrap: NostrEvent): Promise<Message | "not-sessions" | null>;
}
/** As much of a WebSocket as this uses. */
export interface SessionsSocket {
    readonly readyState: number;
    send(data: string): void;
    close(): void;
    onopen: (() => void) | null;
    onmessage: ((e: {
        data: unknown;
    }) => void) | null;
    onclose: (() => void) | null;
    onerror: (() => void) | null;
}
export interface SessionsOptions {
    /** The relay, as this page reaches it: `wss://<host>/sessions-relay`. */
    url: string;
    hand: SessionsHand;
    /** Opens a socket: the browser's own unless said (tests). */
    socket?: (url: string) => SessionsSocket;
    /** Now, in milliseconds. */
    now?: () => number;
    /** How long to wait before connecting again after the relay went, in milliseconds, by how many times in a row. */
    againMs?: (times: number) => number;
}
/** One Claude Code session, as it last announced itself. */
export interface Session {
    key: string;
    name: string;
    folder: string;
    branch: string;
    /** When it last announced itself, in seconds: "last started" (never "running": nothing says a session stopped). */
    started: number;
    /** When it last said anything, in seconds. */
    at: number;
    /** How many of its messages came since the visitor last looked. */
    unread: number;
}
/**
 * "off": nobody is signed in, or it was stopped. "connecting", "signing-in": on the way. "ready": reading. "refused":
 * the signer wouldn't sign in to this relay (BitLogin has another set, or it is off, or this isn't its site), or the
 * relay wouldn't take it. "gone": the relay can't be reached; it is tried again.
 */
export type SessionsState = "off" | "connecting" | "signing-in" | "ready" | "refused" | "gone";
export interface Sessions {
    readonly url: string;
    state(): SessionsState;
    /** Every session that announced itself, the latest to speak first. */
    sessions(): Session[];
    /** One session's thread, oldest first: its messages and the visitor's to it. */
    thread(key: string): Message[];
    /** Write to a session. Resolves when the relay has taken it, or with a few words if it wasn't sent. */
    send(key: string, text: string, replyTo?: string): Promise<{
        ok: boolean;
        said: string;
    }>;
    /** The visitor has looked at a session's thread. */
    seen(key: string): void;
    onChange(fn: () => void): () => void;
    /** Connect, where someone is signed in. Again after `stop`, or after the signer said no. */
    start(): void;
    stop(): void;
}
/** The most kept: messages, wraps waiting for their session's announcement, and the longest wrap taken. */
export declare const SESSIONS_KEPT: {
    readonly messages: 2000;
    readonly waiting: 300;
    readonly wrapChars: 200000;
};
export declare function createSessions(o: SessionsOptions): Sessions;
/**
 * A thread in the order it is drawn: each message, then what answers it (and what answers those), oldest first
 * throughout. A reply to something not in the thread stands in time order.
 */
export declare function threaded(messages: readonly Message[]): Message[];
/** How long a message to a session waits before it is said to be not answered yet, in seconds. */
export declare const NOT_ANSWERED_SEC = 180;
/**
 * When the visitor's latest message to a session was written, if the session hasn't answered it (nothing from it
 * since, and nothing marked a reply to it) and it has waited `NOT_ANSWERED_SEC` or more. Null otherwise.
 */
export declare function notAnswered(thread: readonly Message[], session: string, nowSec: number): number | null;
