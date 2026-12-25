/**
 * Who gets a comment: the visitor's own agent sessions, the one used last first, and what became of a comment sent to one
 * (protocol/19-spatial-comments.md). No drawing here: the comment tool's card shows it (comment-tool.ts), and a world with a
 * panel of its own can too. Everything comes from the visitor's signer (`WorldSigner.commentLine`), only where it offers it.
 *
 * What a button names never changes under a hand: the session shown stays until another is chosen, however the list
 * changes meanwhile. Where it is gone, none is chosen.
 */
import { type CommentSessions, type CommentStanding, type CommentStep, type SpatialComment } from "@nswp/core";
import type { CommentSessionsLine } from "./signer.js";
export declare const COMMENT_CHOICE: {
    /** A computer that hasn't answered for this long is taken to be off, in seconds. */
    readonly offS: 120;
    /** A sent comment with no word from its computer for this long is said to have none, in ms. */
    readonly quietMs: 8000;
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
    readonly off: "Your computer is off. It gets there when it's back on.";
    readonly quiet: "Sent. Your computer hasn't answered yet.";
    readonly unsure: "Not confirmed. Look at the chat before you send it again.";
    readonly unreached: "No relay could be reached. Try again in a moment.";
    readonly old: "This computer needs a newer BitAgents.";
    readonly gone: "That session is gone. Choose another.";
    readonly late: "It came too late, so your agent didn't get it. Send it again.";
    readonly limited: "That's many comments at once. Try again in a minute.";
    readonly field: "This comment can't be sent from here.";
    readonly unanswered: "No answer yet. Press again: it never arrives twice.";
    readonly onItsWay: (name: string) => string;
    readonly waiting: (name: string) => string;
    readonly given: (name: string) => string;
};
/** A session as a row shows it. */
export interface CommentTarget {
    id: string;
    name: string;
    computer: string;
    off: boolean;
    /** Under the name: its computer, and what it is doing. */
    detail: string;
}
/** What is written down of a comment that was sent, to find it again after a reload. */
export interface CommentWent {
    name: string;
    off?: true;
}
export interface CommentResult {
    /** It went, or may have: the comment is not to be sent anew by itself. */
    went: boolean;
    step: CommentStep | null;
    /** One plain sentence for the visitor. */
    said: string;
}
/** Every session of every computer, the one used last first. */
export declare function commentTargets(list: CommentSessions): CommentTarget[];
/** Where a comment stands, in one sentence. `quiet`: its computer has had time to answer. */
export declare function commentStandingSaid(step: CommentStep, to: CommentWent, quiet?: boolean): string;
export type CommentLooked = "ready" | "ask" | "unread" | null;
export interface CommentChoice {
    /** Whether the signer offers it here, now. Where not, a comment is laid ready in BitAgents, as anywhere. */
    readonly offered: boolean;
    /** `ask`: their yes is needed first, once. `looking`: nothing is known yet. `unread`: it couldn't be read. */
    readonly state: "ask" | "looking" | "ready" | "unread";
    readonly targets: readonly CommentTarget[];
    readonly chosen: CommentTarget | null;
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
     * `asked`: at a press, so a look already on its way from before it is no answer to it.
     */
    look(asked?: boolean): Promise<CommentLooked>;
    /** Ask for their yes, from a press; then the list. */
    allow(): Promise<boolean>;
    /** Send to the chosen one, from a press. */
    send(comment: SpatialComment): Promise<CommentResult>;
    /** Where these stand now; null where nothing could be asked. */
    standing(ids: readonly string[]): Promise<CommentStanding[] | null>;
    /** Told when the signer has news of the list or of a comment, and when this has changed. */
    onChange(fn: (news: boolean) => void): () => void;
    dispose(): void;
}
/** `who`: whose sessions these are. Another account's begin anew. */
export declare function createCommentChoice(o: {
    line: () => CommentSessionsLine | null;
    who: () => string | null;
}): CommentChoice;
