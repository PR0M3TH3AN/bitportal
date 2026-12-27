/**
 * Send a comment made in this world to the visitor's agents (protocol/19-spatial-comments.md), at their press on
 * "Send to an agent":
 *
 *   const { ok, said } = await sendCommentToAgents({ signer: worldSigner(), comment });
 *
 * It is only laid ready: it waits in BitAgents, whole and in view, until the visitor sends it from there. Two ways
 * across, tried in this order:
 *
 * 1. In a client's frame (BitPortal's shell), handed to the page above, if it is a client this world believes. The
 *    browser tells that page which site it came from. It needs no sign-in, so it works for a guest.
 * 2. Anywhere else, by the visitor's own private inbox, where they let this world send their messages: written to
 *    `COMMENTS_ADDRESS`, which nobody can read, and of the two seals the signer makes only the visitor's own copy
 *    leaves this page.
 *
 * `said` is one plain sentence to show as it is. A comment that didn't go stays with the world, to be sent again.
 */
import { publishEvent, queryRelays, type SpatialComment } from "@nswp/core";
import type { WorldSigner } from "./signer.js";
export interface CommentSent {
    ok: boolean;
    /** One plain sentence for the visitor. */
    said: string;
    /** Their sign-in address is asking whether this world may send messages: nothing has failed, and nothing has gone. */
    asking?: true;
}
export interface CommentToSend {
    signer: Pick<WorldSigner, "state" | "pubkey" | "guest" | "more" | "offers" | "host" | "want" | "unlock" | "seal">;
    /** Its `site` is written here: this page's own origin, whatever it says. */
    comment: SpatialComment;
    /**
     * How this world asks its visitor for messages: the kit's own asking (signer-ask.ts, `askWorldSigner`), which
     * knows about headsets. Gives back the sentence to show, and calls `then` once they have said yes: the comment is
     * then sent, and `later` is told. Left out, the sign-in address is asked here, and the visitor presses Send again.
     */
    ask?: (then: () => void) => string;
    later?: (sent: CommentSent) => void;
    relays?: string[];
    query?: typeof queryRelays;
    publish?: typeof publishEvent;
    now?: () => number;
}
/** The sentences a visitor is told. */
export declare const COMMENT_SAID: {
    readonly waiting: "Waiting in BitAgents. Open it to send.";
    readonly signIn: "Sign in to send this to an agent.";
    readonly slow: "Try again in a minute.";
    readonly noInbox: "Open your messages in BitPortal once, then send it again.";
    readonly full: "BitAgents holds as many comments as it can. Send or remove some there first.";
    readonly off: "BitAgents isn't taking comments now.";
    readonly unreached: "No relay could be reached. Try again in a moment.";
    readonly notTaken: "No relay took it. Try again in a moment.";
    readonly unreadable: "This comment can't be sent from here.";
    readonly changed: "You signed in as someone else. Press Send again.";
    readonly noWindow: "Your browser held the window back. Allow windows for this site, then press Send again.";
};
/**
 * Lay a comment ready in the visitor's BitAgents. Call it from their press on Send, and never otherwise. Never
 * throws.
 */
export declare function sendCommentToAgents(o: CommentToSend): Promise<CommentSent>;
/** Whether a comment made here goes up to the client this world is shown in, which has the say on who gets it. */
export declare const commentGoesUp: () => boolean;
