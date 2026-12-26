import { type CommentedWorld, type SpatialComment } from "./spatial-comment.js";
/** `bytes`: the most of one comment, as `writeSpatialComment` writes it, in UTF-8. `asked`: the most ids in one question. */
export declare const COMMENT_TO_SESSION: {
    readonly bytes: 22000;
    readonly asked: 20;
    readonly computers: 12;
    readonly sessions: 60;
    readonly starts: 4;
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
    /** Whether it has the tools to build in a world, given leave (`CommentBuild`). Left out where that isn't known, which is no "no". */
    builds?: "yes" | "no";
    /** The world it was started for (`CommentStart`): there it can be offered again, instead of a new one each time. */
    buildsIn?: CommentedWorld;
}
/** What a session is doing, in the words every client shows: BitAgents' own (its list of threads), so that no two say it differently. */
export declare const SESSION_STATE_WORDS: {
    readonly working: "Working";
    readonly waiting: "Needs you";
    readonly idle: "Idle";
    readonly stopped: "Stopped";
    readonly unknown: "Unknown";
};
/**
 * A new session that a computer can start for a comment: `id` is a handle like a session's, and a comment sent to it starts
 * one. The same comment never starts a second.
 */
export interface CommentStart {
    id: string;
    kind: "claude";
    /** The person let this world send comments, and hasn't yet said that it may start a session: asked once, from their press (`agentsAllow` with `start`). */
    ask?: true;
}
export interface CommentComputer {
    name: string;
    /** When it last answered, in seconds; 0 where it never has. */
    heard: number;
    sessions: CommentSession[];
    /** The new sessions it can start. Left out where it can't, or doesn't say. */
    starts?: CommentStart[];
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
    /**
     * Only of a comment sent with leave to build (`CommentBuild`): whether the leave went along with it, and, once its computer
     * has said so, whether it could be used. It may turn from true to false. Left out, it is false.
     */
    build?: boolean;
    /**
     * Of a comment sent to a new session (`CommentStart`): the handle of the session it started, once that stands in the
     * list. Whatever comes after goes there.
     */
    session?: string;
    /**
     * Of one that is `limited`: `many` where too many went, or were started, lately; and of one that was to start a session,
     * `building` where that computer has as many at work as it takes, `seat` where the leave to build given with the same comment before
     * still stands (`CommentBuild.of`): that has to end first. Left out where that isn't known.
     */
    why?: "building" | "many" | "seat";
}
/** `chars`: the most of a leave to build, as JSON. `world`: of the world's name. `aheadS`: how far ahead it may end, in seconds. */
export declare const COMMENT_BUILD: {
    readonly chars: 1000;
    readonly relays: 3;
    readonly world: 80;
    readonly aheadS: number;
};
/**
 * Leave to build in this world, given along with one comment to one session. The world's page makes it, only at the
 * person's own press for it: the signer can't see that press, so the page has to hold it.
 */
export interface CommentBuild {
    v: 1;
    /** A key the page made for this alone (the public half, 64 hex), and the relays it listens on: one to three, `wss://`. */
    page: string;
    relays: string[];
    /** The secret for one seat (32 hex). A second press on the same leave keeps it, and the comment's id. */
    seat: string;
    /** The spot, in metres. */
    place: {
        x: number;
        z: number;
    };
    world: string;
    /** When it ends, in seconds. */
    until: number;
    /** The id of the comment this one repeats, where that went without leave. */
    of?: string;
}
/**
 * Why the signer said no: `not-allowed` (ask the person), `unread` (its relays couldn't be read now), `no-session`,
 * `unreadable`, `build` (the leave to build isn't as it has to be, or its time is over: the comment didn't go either).
 */
export declare const COMMENT_SESSION_REFUSALS: readonly ["not-allowed", "unread", "no-session", "unreadable", "build"];
export type CommentSessionRefusal = (typeof COMMENT_SESSION_REFUSALS)[number];
export declare const isCommentId: (v: unknown) => v is string;
export declare const isCommentSession: (v: unknown) => v is string;
/** The signer's list, as it may be shown: the newest-used first, each session once. Null for anything else. */
export declare function readCommentSessions(raw: unknown): CommentSessions | null;
/** A leave to build, read whole and never mended: null where a part isn't as it has to be, one is too many, or its time is over. */
export declare function readCommentBuild(raw: unknown, now?: number): CommentBuild | null;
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
