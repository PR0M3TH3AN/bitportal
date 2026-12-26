/**
 * What an agent reads of a comment made in a place (protocol/19-spatial-comments.md, "What an agent reads"): one wording for
 * whoever hands one over, a client the person pressed Send in or a program on their own computer, and the reader that knows
 * such a message again in a chat.
 *
 * A comment's names and words come from a world, which may be anybody's: they are only ever text. Taken in, everything
 * invisible or that turns text round goes, and names are one line. Written out, each stands in quotes on a line of its own,
 * so none can pass for a line of the message itself.
 */
import { type CommentMark, type SpatialComment } from "./spatial-comment.js";
/** The most characters of the whole message: the most a chat takes at once. */
export declare const COMMENT_MESSAGE_CHARS = 8000;
/**
 * The comment as it may be kept, shown and sent, or null where it isn't one. The kit's reader has made it whole and
 * within its limits; what joins emoji goes here too, as a chat's own tidying takes it out: what is shown is what is sent.
 */
export declare function takeComment(raw: unknown): SpatialComment | null;
/**
 * How a comment came to whoever writes the message. It must be said, as the agent is told of it:
 *
 * - `pressed`: the person read it and pressed Send in this client of theirs. `proved`: the browser itself said which site it
 *   came from.
 * - `site`: a world sent it with the person's own account, and their signer names the site. Nobody can prove a press there.
 */
export type CommentCame = {
    pressed: "BitAgents" | "BitPortal";
    proved: boolean;
} | {
    site: string;
};
type Three = [number, number, number];
/** A drawing's lines in words: where each is, and the way they looked. */
export declare function describeInk(d: {
    view: {
        positionMm: Three;
        xyzw: readonly number[];
    };
    marks: readonly CommentMark[];
}): {
    strokes: {
        mode: import("./spatial-comment.js").CommentMarkMode;
        shape: string;
        count: number;
        lo: Three;
        hi: Three;
        centre: Three;
        ray: Three | null;
    }[];
    facing: Three | null;
    summary: string;
};
export interface CommentMessage {
    /** Exactly what is sent. */
    message: string;
    /** The comment in it: with fewer points than it was made with, where they didn't all fit. */
    comment: SpatialComment;
    shown: number;
    of: number;
}
export interface CommentMessageOptions {
    came: CommentCame;
    /** How many points it was made with, where some were left out before it came here. */
    of?: number;
    /** One sentence where it comes late: when it was written, and why only now. */
    late?: string;
}
/**
 * A comment as an agent is sent it, in one message's length. Give it one that `takeComment` gave back. Null where even the ends of its
 * lines don't fit, or where the signer names another site than the comment does.
 */
export declare function commentMessage(full: SpatialComment, o: CommentMessageOptions): Promise<CommentMessage | null>;
export interface SentComment {
    id: string;
    /** Whether the person pressed Send for it in a client of theirs. A world's own is false: nobody can prove a press there. */
    pressed: boolean;
    /** Their words, "" for none. */
    words: string;
    /** Where it was made, as the message says it. */
    where: string;
    /** What was drawn, where the record has the whole message. */
    comment: SpatialComment | null;
}
/** The comment in a message `commentMessage` wrote, also where a record cut its end off. Null for any other message. */
export declare function readCommentMessage(message: string): SentComment | null;
/** The same in a few plain words, for a place that only has text: null for any other message. */
export declare function commentInShort(message: string): string | null;
export {};
