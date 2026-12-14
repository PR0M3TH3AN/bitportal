/**
 * The owner's Sessions relay: the kit's side of BitLogin's three asks for it (BitLogin `docs/sessions-relay.md`,
 * R5a; docs/backlog/build-from-inside-a-world.md, part 3). A page served from the relay's own address asks its
 * visitor's signer to sign the relay's sign-in (NIP-42, kind 22242), to write and seal a message to one of their
 * Claude Code sessions, and to open a wrap from one. These check what comes back before the page uses it.
 *
 * 22242, 13, 14 and 1059 stay in `NEVER_KINDS`: none of this goes through `sign`. The signer makes each event
 * itself, from the few things the page gives, and only for the one relay its person set in BitLogin.
 */
import { type NostrEvent } from "./event.js";
import { type Message } from "./message.js";
/** A relay's sign-in (NIP-42). */
export declare const RELAY_AUTH_KIND = 22242;
/** A message of the threads as the signer hands it over: the kind 14 rumor whole, never signed (NIP-17). */
export interface SessionsRumor {
    id: string;
    kind: number;
    pubkey: string;
    created_at: number;
    tags: string[][];
    content: string;
}
/** A challenge as BitLogin takes it: 1 to 256 printable characters. */
export declare function cleanChallenge(input: unknown): string;
/** Whether a relay sign-in is the one asked for: the visitor's, signed, kind 22242, exactly the relay and the challenge, nothing more. */
export declare function isSessionsAuthAsked(signed: unknown, o: {
    pubkey: string | null;
    relay: string;
    challenge: string;
}): signed is NostrEvent;
/** Whether what came back from `sessionsSeal` is the message asked for, written by the visitor, and sealed twice by them. */
export declare function isSessionsSealAsked(sealed: unknown, o: {
    pubkey: string | null;
    to: string;
    text: string;
    replyTo?: string;
}): sealed is {
    message: SessionsRumor;
    seals: [NostrEvent, NostrEvent];
};
/**
 * A message of the threads, as `sessionsOpen` gave it, read as any message is (`readMessage`) at a session thread's
 * length (`SESSION_LIMITS`): its reply, subject and start kept, its id its own hash. Null for anything else.
 */
export declare function readSessionsMessage(rumor: unknown, reader: string): Message | null;
/** The words of a message to a session as they are sent: cleaned, at a session thread's length. "" for nothing. */
export declare const cleanSessionsText: (text: unknown) => string;
