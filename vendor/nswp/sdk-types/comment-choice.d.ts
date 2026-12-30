/**
 * Who gets a comment: the visitor's own agent sessions, the one used last first, and what became of a comment sent to one
 * (protocol/19-spatial-comments.md). No drawing here: the comment tool's card shows it (comment-tool.ts), and a world with a
 * panel of its own can too. Everything comes from the visitor's signer (`WorldSigner.commentLine`), only where it offers it.
 *
 * What a button names never changes under a hand: the session shown stays until another is chosen, however the list
 * changes meanwhile. Where it is gone, none is chosen.
 */
import { type CommentBuild, type CommentedWorld, type CommentSessions, type CommentStanding, type CommentStartsNot, type CommentStep, type SessionKind, type SpatialComment } from "@nswp/core";
import type { CommentSessionNo, CommentSessionsLine } from "./signer.js";
export declare const COMMENT_CHOICE: {
    /** A computer that hasn't answered for this long is taken to be off, in seconds. */
    readonly offS: 120;
    /** A sent comment with no word from its computer for this long is said to have none, in ms. */
    readonly quietMs: 8000;
    /** How often, in ms, and how many times at most, the comment that started a session is asked about with no news of it. */
    readonly startAskMs: 60000;
    readonly startAsks: 12;
};
export declare const COMMENT_CHOICE_SAYS: {
    readonly looking: "Looking for your sessions…";
    readonly none: "None of your sessions takes a comment now.";
    /** The list holds no computer at all. Most people have none, so only their own press brings it up (`CommentChoice.nobody`). */
    readonly noComputer: "No computers found. If you've added one, open BitPortal once.";
    readonly unread: "Your sessions couldn't be read. Try again in a moment.";
    readonly notAllowed: "BitLogin asks you once if this world may.";
    readonly asking: "Asking BitLogin…";
    /** In a headset where no page of BitLogin's can be shown. */
    readonly onPhone: (site: string) => string;
    readonly notYes: "Not allowed yet, so nothing went. Press again to be asked.";
    /** The question wasn't put to them: their sign-in puts only so many in a minute, and pressing again at once brings none up. */
    readonly tooSoon: "You were asked a moment ago, so nothing went. Try again in a minute.";
    readonly off: "Your computer is off. It gets there when it's back on.";
    readonly quiet: "Sent. Your computer hasn't answered yet.";
    readonly unsure: "Not confirmed. Look at the chat before you send it again.";
    readonly unreached: "No relay could be reached. Try again in a moment.";
    readonly old: "This computer needs a newer BitAgents.";
    readonly gone: "That session is gone. Choose another.";
    readonly late: "It came too late, so your agent didn't get it. Send it again.";
    readonly limited: "That's many comments at once. Try again in a minute.";
    readonly field: "This comment can't be sent from here.";
    /** Sent with leave to build here, and that was wrong or over. The world makes a new one at their next press. */
    readonly build: "It didn't go: the leave to build here has run out. Press again.";
    readonly unanswered: "No answer yet. Press again: it never arrives twice.";
    readonly onItsWay: (name: string) => string;
    readonly waiting: (name: string) => string;
    readonly given: (name: string) => string;
    /** A session that isn't there yet, as a row names it. */
    readonly newChat: "New chat that can build";
    /** Of a comment that is to start one (`CommentTarget.starts`), where the words above wouldn't be true. */
    readonly starting: "Starting a new chat…";
    readonly started: "Your new chat has it.";
    readonly notThere: "That computer isn't there now, so no chat was started.";
    readonly tooLate: "It came too late, so no chat was started.";
    readonly manyChats: "No chat was started: that's many new ones at once. Try again in a few minutes.";
    /** The computer has as many at work as it takes. One is sent away only in the world it builds in, so the place is named. */
    readonly enoughBuild: "Enough agents are building already. Send one away in the world it builds in, or wait until it's done.";
    /** The leave to build given with the same comment before still stands. */
    readonly sameBuild: "An agent is still building that comment. Send that agent away first, then send the comment again.";
    /** Where it isn't known why, or the reason is one that nobody here can do anything about. */
    readonly noneStarted: "No chat was started just now. Try again in a minute.";
    readonly cantTake: "Your computer can't take it just now. Try again in a minute.";
    readonly startUnsure: "It may have started. Look again in a moment.";
    readonly takenBack: "Taken back. It wasn't sent.";
    /** The new session was to go on from one that it can't go on from. */
    readonly cantGoOn: "It can't go on from that chat, so no new one was started.";
    /** It is open to nobody but ChatGPT, and gets the comment there. */
    readonly inChatGpt: (agent: string, on: string) => string;
    /** The allowance is used up, `until` that hour; "" where nobody said it. Then whether the comment stands in the chat. */
    readonly spent: (agent: string, until: string) => string;
    readonly kept: "Your comment is in the chat.";
    readonly notKept: "Look at the chat before you send it again.";
    /** On the row of a new one, before the press. */
    readonly spentRow: (agent: string, when: string) => string;
    /** Why an agent that is on that computer can't be started there. */
    readonly checking: (agent: string) => string;
    readonly notProven: (agent: string, on: string) => string;
    readonly tooOld: (agent: string, on: string) => string;
    readonly cannotCheck: (agent: string, on: string) => string;
    /** The button beside `notProven` (`CommentChoice.look` with `check`). */
    readonly tryAgain: "Try again";
};
/** What a press that asked for their yes is told where none came (`CommentChoice.allow`): what to do about it is true, also where they weren't asked at all. */
export declare const commentNotYes: () => string;
/**
 * An hour still to come, as the person's own clock has it, with the day where that isn't today: `until` for "until …", `at` for
 * "again …". Both "" where it isn't known, or has passed. `now` in seconds.
 */
export declare function spentHour(until: number | undefined, now?: number): {
    until: string;
    at: string;
};
/** A session as a row shows it. */
export interface CommentTarget {
    id: string;
    name: string;
    kind: SessionKind;
    computer: string;
    off: boolean;
    /** Under the name: its computer, and what it is doing. */
    detail: string;
    /** Whether it can build in a world, given leave to (`CommentSession.builds`). Left out where that isn't known: it may still be asked. */
    builds?: "yes" | "no";
    /** The world it was started for (`CommentSession.buildsIn`), where it was started for one. */
    buildsIn?: CommentedWorld;
    /** It isn't there yet: a comment sent to it starts it (`CommentChoice.starts`). */
    starts?: true;
    /** Only with `starts`: they are to be asked first, once, whether this world may start one (`CommentChoice.allow` with `start`). */
    ask?: true;
    /** Its agent's allowance is used up, until then in seconds, or 0 where nobody said the hour: `commentSpent` says it for a row. */
    spent?: number;
}
/** An agent that is on that computer and can't be started there now, and why, in words for a row that can't be pressed. */
export interface CommentNoStart {
    kind: SessionKind;
    computer: string;
    why: CommentStartsNot;
    said: string;
    /** A look at their press may change it: `COMMENT_CHOICE_SAYS.tryAgain`, and then `CommentChoice.look(true, { check: kind })`. */
    again?: true;
}
/** Who can build in a world, as rows. */
export interface CommentBuilders {
    /**
     * One for each agent, and so never more than two, the first the one who built here last: the session that did, or else a new one
     * (`starts`) on the computer where that agent was used last. Only computers that are on.
     */
    top: CommentTarget[];
    /** New ones on their other computers that are on: under "On another computer". */
    others: CommentTarget[];
    /** Agents with no row in `top`, and why: said there, so that a row never goes without a word. */
    not: CommentNoStart[];
}
/** What is written down of a comment that was sent, to find it again after a reload. */
export interface CommentWent {
    name: string;
    /** Whose session it is, and on which computer: some sentences name them. Left out, the step's own words are said. */
    kind?: SessionKind;
    computer?: string;
    off?: true;
    /** It went to a new session, to be started for it (`CommentTarget.starts`): its steps read otherwise. */
    starts?: true;
}
export interface CommentResult {
    /** It went, or may have: the comment is not to be sent anew by itself. */
    went: boolean;
    step: CommentStep | null;
    /** One plain sentence for the visitor. */
    said: string;
    /** In place of a step: why the signer said no, and then nothing went; or `unanswered`: nothing was heard, and nothing is known. */
    refused?: CommentSessionNo["refused"];
    /** With a step: why it stands there, where that is known, and with `allowance` until when, and whether it is in the chat. */
    why?: CommentStanding["why"];
    until?: number;
    kept?: true;
    /** With a step, and only where leave to build was given with it: whether that went along (`CommentStanding.build`). */
    build?: boolean;
    /** Sent to a new session: the handle of the one it started, once that is known (`CommentStanding.session`). */
    session?: string;
}
/** Every session of every computer, the one used last first. */
export declare function commentTargets(list: CommentSessions): CommentTarget[];
/** The new sessions their computers can start, one row each, in the list's own order. */
export declare const commentStarts: (list: CommentSessions) => CommentTarget[];
/**
 * What the row of one that is to build says of a used-up allowance, "" for nothing. `wait`: the hour is known and still to come, so a press leads
 * nowhere, and the row is grey. Without the hour it is only said: they may have bought more since. Ask at each drawing: the
 * hour passes while the list stays. `now` in seconds.
 */
export declare function commentSpent(t: Pick<CommentTarget, "kind" | "spent">, now?: number): {
    said: string;
    wait: boolean;
};
/** Who can build in a world, one rule for every page. `here`: whether that is the world they stand in. */
export declare function commentBuilders(list: CommentSessions, here: (world: CommentedWorld) => boolean): CommentBuilders;
/** The new sessions that can go on from this one: only on its own computer, while that is on, and only where the list says so. */
export declare function commentGoesOn(list: CommentSessions, session: string): CommentTarget[];
/**
 * Where a comment stands, in a sentence or two. `quiet`: its computer has had time to answer. `about`: its standing, whole, or
 * only the `why` in it, which leaves the hour out.
 */
export declare function commentStandingSaid(step: CommentStep, to: CommentWent, quiet?: boolean, about?: CommentStanding["why"] | Pick<CommentStanding, "why" | "until" | "kept">): string;
export type CommentLooked = "ready" | "ask" | "unread" | null;
export interface CommentChoice {
    /** Whether the signer offers it here, now. Where not, a comment is laid ready in BitAgents, as anywhere. */
    readonly offered: boolean;
    /** `ask`: their yes is needed first, once. `looking`: nothing is known yet. `unread`: it couldn't be read. */
    readonly state: "ask" | "looking" | "ready" | "unread";
    readonly targets: readonly CommentTarget[];
    /**
     * New sessions their computers can start for a comment, apart from `targets`: only a card that has a row for them shows
     * them, and none is ever chosen by itself. Empty where no computer offers one. Once a comment has gone to one, nobody is
     * chosen until the new session stands in the list, and then that is: so the next comment never starts another by itself.
     */
    readonly starts: readonly CommentTarget[];
    readonly chosen: CommentTarget | null;
    /** Who can build in this world, as rows (`commentBuilders`). `here`: whether a world is the one they stand in. */
    builders(here: (world: CommentedWorld) => boolean): CommentBuilders;
    /** The new sessions that can go on from this one (`commentGoesOn`), for a button that says so. */
    goesOn(session: string): CommentTarget[];
    /**
     * Why there is nobody to send to, in one sentence, for any card to show as it is; "" while there is somebody, or nothing
     * is known yet. That they have no computer is said only once a look at their press (`look(true)`) found none: until
     * then `noComputer` is true and this is "".
     */
    readonly nobody: string;
    /** Their list was read, and holds no computer. */
    readonly noComputer: boolean;
    choose(id: string): void;
    /**
     * Read the list afresh. Any time: what is known stays up meanwhile. Resolves with what this look found: the list, that
     * their yes is needed (`ask`), or neither (`unread`); null where another line, or a later look, has taken its place.
     * `asked`: at a press, so a look already on its way from before it is no answer to it. `check`: at their press on "Try
     * again", have their computers look again whether that agent can be started; what comes of it is news a while later.
     */
    look(asked?: boolean, o?: {
        check?: SessionKind;
    }): Promise<CommentLooked>;
    /**
     * Ask for their yes, straight from a press (a window opened later is held back); then the list. `start`: for a new session
     * that is still to be asked for (`CommentTarget.ask`), from the press that is to start it. What is known, and who is
     * chosen, stays up meanwhile, and after a no as well.
     */
    allow(o?: {
        start?: boolean;
    }): Promise<boolean>;
    /**
     * Send to the chosen one, from a press. `build`: leave to build here, only from their own press for that (`CommentSessionsLine.send`).
     * `after`: the session that the chosen new one goes on from, only from a press on a button that says so, for one of `goesOn`.
     */
    send(comment: SpatialComment, build?: CommentBuild, o?: {
        after?: string;
    }): Promise<CommentResult>;
    /** Where these stand now; null where nothing could be asked. */
    standing(ids: readonly string[]): Promise<CommentStanding[] | null>;
    /** Told when the signer has news of the list or of a comment, and when this has changed. */
    onChange(fn: (news: boolean) => void): () => void;
    dispose(): void;
}
/** What to write down of a comment that went to this one (`commentStandingSaid`). */
export declare const commentWent: (to: CommentTarget) => CommentWent;
/** `who`: whose sessions these are. Another account's begin anew. */
export declare function createCommentChoice(o: {
    line: () => CommentSessionsLine | null;
    who: () => string | null;
}): CommentChoice;
