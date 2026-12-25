import { type SpatialComment } from "./spatial-comment.js";
/** `bytes`: the most of one comment, as `writeSpatialComment` writes it, in UTF-8. `asked`: the most ids in one question. */
export declare const COMMENT_TO_SESSION: {
    readonly bytes: 22000;
    readonly asked: 20;
    readonly computers: 12;
    readonly sessions: 60;
    readonly name: 40;
};
/** One session a comment can go to. `id` is the signer's own name for it at this address, and no use at any other. */
export interface CommentSession {
    id: string;
    name: string;
    kind: "claude" | "codex";
    state: "working" | "idle" | "waiting";
    /** When the person last sent it something, from anywhere, in seconds; 0 where that isn't known. */
    lastUsed: number;
}
/** What a session is doing, in the words every client shows: BitAgents' own (its list of threads), so that no two say it differently. */
export declare const SESSION_STATE_WORDS: {
    readonly working: "Working";
    readonly waiting: "Needs you";
    readonly idle: "Idle";
    readonly stopped: "Stopped";
    readonly unknown: "Unknown";
};
export interface CommentComputer {
    name: string;
    /** When it last answered, in seconds; 0 where it never has. */
    heard: number;
    sessions: CommentSession[];
}
export interface CommentSessions {
    asOf: number;
    computers: CommentComputer[];
}
/**
 * Where a comment stands. `sent`: a relay has it, and its computer hasn't answered. `waiting`: the computer holds it until the
 * session takes something. `given`: the session has it. `unsure`: it may have arrived. The others: nothing went, and why.
 */
export declare const COMMENT_STEPS: readonly ["sent", "waiting", "given", "unsure", "unreached", "old", "gone", "late", "limited", "field"];
export type CommentStep = (typeof COMMENT_STEPS)[number];
/** Nothing went, and nothing will by itself: the same comment may be sent again, to any session. */
export declare const COMMENT_NOT_GONE: readonly CommentStep[];
export interface CommentStanding {
    id: string;
    step: CommentStep;
    /** The session had it before this press. */
    again?: true;
}
/** Why the signer said no: `not-allowed` (ask the person), `unread` (its relays couldn't be read now), `no-session`, `unreadable`. */
export declare const COMMENT_SESSION_REFUSALS: readonly ["not-allowed", "unread", "no-session", "unreadable"];
export type CommentSessionRefusal = (typeof COMMENT_SESSION_REFUSALS)[number];
export declare const isCommentId: (v: unknown) => v is string;
export declare const isCommentSession: (v: unknown) => v is string;
/** The signer's list, as it may be shown: the newest-used first, each session once. Null for anything else. */
export declare function readCommentSessions(raw: unknown): CommentSessions | null;
/** One comment's step. A word this kit doesn't know is `unsure`: it is never read as sent, nor as not sent. */
export declare function readCommentStanding(raw: unknown): CommentStanding | null;
/**
 * The comment as it goes to a session: whole where it fits, else with as many of its points as do, and then `points`, how
 * many it was made with. Null where it can't be read, or doesn't fit even so.
 */
export declare function commentForSession(raw: unknown): Promise<{
    comment: SpatialComment;
    points?: number;
} | null>;
