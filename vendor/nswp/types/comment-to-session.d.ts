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
/** The agents a session can be of. One this kit doesn't know is left out: it couldn't say who that is. */
export declare const SESSION_KINDS: readonly ["claude", "codex"];
export type SessionKind = (typeof SESSION_KINDS)[number];
/** Their names, as every sentence has them. */
export declare const SESSION_KIND_NAMES: Readonly<Record<SessionKind, string>>;
/** One session a comment can go to. `id` is the signer's own name for it at this address, and no use at any other. */
export interface CommentSession {
    id: string;
    name: string;
    kind: SessionKind;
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
    kind: SessionKind;
    /** The person let this world send comments, and hasn't yet said that it may start a session: asked once, from their press (`agentsAllow` with `start`). */
    ask?: true;
    /**
     * The agents whose session it can go on from (`agentsSend` with `after`): it is then told what was said there last. Only a
     * session on the same computer. Left out, from none: a world doesn't offer it, since what it asked for would be dropped.
     */
    after?: SessionKind[];
}
/**
 * Why a computer that has this agent can't start a session with it now: it is being looked at (`checking`), the look wasn't
 * good (`not-proven`), the program is too old, or it can't be looked at there. `unknown` for a word this kit doesn't know.
 */
export declare const COMMENT_STARTS_NOT: readonly ["checking", "not-proven", "too-old", "cannot-check"];
export type CommentStartsNot = (typeof COMMENT_STARTS_NOT)[number] | "unknown";
export interface CommentComputer {
    name: string;
    /** When it last answered, in seconds; 0 where it never has. */
    heard: number;
    sessions: CommentSession[];
    /** The new sessions it can start. Left out where it can't, or doesn't say. */
    starts?: CommentStart[];
    /** Why it can't start one with an agent that it has. Never of one that stands in `starts`. */
    startsNot?: Partial<Record<SessionKind, CommentStartsNot>>;
    /**
     * The agents whose allowance is used up, as far as this computer has heard: until when, in seconds, or 0 where nobody said the
     * hour. They stay in `starts`. With 0 they may have bought more since, so it is said, and the press is left to them.
     */
    spent?: Partial<Record<SessionKind, number>>;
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
/** The reasons a step may come with. Any other is left out, and the step's own words are what is said. */
export declare const COMMENT_WHYS: {
    /** `turn`: the session is in the middle of one. `chatgpt`: it takes this only once it is open in ChatGPT on its computer. */
    readonly waiting: readonly ["turn", "chatgpt"];
    /** The agent's allowance is used up: `until` says until when, where that is known, and `kept` that the comment stands in the chat. */
    readonly unsure: readonly ["allowance"];
    /** `taken-back`: the person took it back. `after`: the session it was to go on from isn't there. The others as in `COMMENT_STARTS_NOT`. */
    readonly gone: readonly ["taken-back", "after", "not-proven", "too-old", "cannot-check"];
    /**
     * `many`: too many went, or were started, lately. `list`: the computer couldn't write it down. And of one that was to start a
     * session, `building`: that computer has as many at work as it takes; `seat`: the leave to build given with the same comment
     * before still stands (`CommentBuild.of`), and has to end first; the others as in `COMMENT_STARTS_NOT`.
     */
    readonly limited: readonly ["building", "many", "seat", "list", "checking", "not-proven", "too-old", "cannot-check"];
};
export type CommentWhy = (typeof COMMENT_WHYS)[keyof typeof COMMENT_WHYS][number];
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
    /** Why it stands there (`COMMENT_WHYS`). Left out where that isn't known. It may change while the step stays. */
    why?: CommentWhy;
    /** With `allowance`: until when, in seconds, where the hour is known. */
    until?: number;
    /** With `allowance`: the comment was found in the chat. Left out, nobody knows. */
    kept?: true;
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
 * `unreadable`, `build` (the leave to build isn't as it has to be, or its time is over: the comment didn't go either),
 * `after` (it can't go on from that session, and nothing went).
 */
export declare const COMMENT_SESSION_REFUSALS: readonly ["not-allowed", "unread", "no-session", "unreadable", "build", "after"];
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
