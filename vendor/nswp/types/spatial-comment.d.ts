import { type Message } from "./message.js";
/** Whole millimetres, y up, right-handed. */
export type Mm = [number, number, number];
export type CommentMarkMode = "surface" | "tip" | "plane";
export interface CommentMark {
    mode: CommentMarkMode;
    pointsMm: Mm[];
}
export interface SpatialComment {
    type: "spatial-comment";
    version: 1;
    /** 24 hex. The same comment sent twice has the same id; a changed one has a new id. */
    id: string;
    /** When it was made, in seconds. */
    created: number;
    /** The site it says it is from, as an origin. Proved only where a browser gave the same origin with it. */
    site: string;
    world: {
        name: string;
        id?: string;
        address?: string;
        revision?: string;
    };
    /** What zero is: "recipe-mm-y-up" in the Forge, "world-mm-y-up" elsewhere. */
    frame: string;
    /** The first point of the first mark. */
    anchorMm: Mm;
    /** Where it was seen from: `projection` is the camera's matrix, sixteen numbers, column by column. */
    view: {
        positionMm: Mm;
        xyzw: [number, number, number, number];
        projection: number[];
        scale: number;
        xr: boolean;
    };
    marks: CommentMark[];
    /** "#ffbb32" */
    color: string;
    weight: 1 | 2;
    /** Plain words. May be empty where a line was drawn; a spot alone needs words. */
    text: string;
    /** What was pointed at, only where the world really knows. */
    object?: {
        name: string;
        id?: string;
    };
}
/** The world a comment was made in, told apart from it: its site, and the name, id and address a comment has them by. */
export interface CommentedWorld {
    site: string;
    name: string;
    id?: string;
    address?: string;
}
/** Such a world as another program gives it, read as in a comment; null for anything else. */
export declare function readCommentedWorld(raw: unknown): CommentedWorld | null;
export declare const COMMENT_LIMITS: {
    /** The most characters of the words. */
    readonly text: 500;
    /** The most characters of a name: the world's, or the thing's. */
    readonly name: 100;
    /** The most characters of an id, an address or a revision. */
    readonly token: 300;
    readonly marks: 12;
    /** The most points in one mark. */
    readonly points: 384;
    /** No coordinate is further from zero than this, in millimetres. */
    readonly mm: 1000000000;
    /** The most characters of a comment written out. A full one is under it. */
    readonly chars: 240000;
    /** The most private messages one comment goes in. */
    readonly parts: 4;
    /** The most characters of packed data in one of them. */
    readonly partChars: 1880;
    /** How many days a relay is asked to keep one. */
    readonly keptDays: 7;
};
/**
 * Who a comment that goes by private message is addressed to: an address nobody holds the key of, so that every
 * client can tell these messages and keep them out of its conversations. The comment itself is read from the copy
 * the writer's signer seals to the writer. It is the first of sha256("<COMMENTS_PHRASE>:0"), ":1" and on that is a
 * point of the curve (":0" is); the tests work it out again.
 */
export declare const COMMENTS_ADDRESS = "41629a7d5301b67fb2c271c242c1ed6f883451c77a5825898b5bab1ea158bb34";
export declare const COMMENTS_PHRASE = "NSWP spatial comments, version 1: nobody holds the key of this address";
/** The label on the outer wrap of a comment, for a reader to ask by. It tells a relay that this is a comment. */
export declare const COMMENTS_LABEL = "nswp.comment";
/**
 * Read a comment from anyone: the object, or what `writeSpatialComment` wrote. Null unless every part of it is
 * there, of its kind and within its limits. What comes back is made new: nothing it doesn't know is kept, and the
 * words and names have nothing hidden left in them, so what is shown is what there is. Reading what it gave back
 * gives the same again. Never throws.
 */
export declare function readSpatialComment(raw: unknown): SpatialComment | null;
/** A comment written out, always in the one order. Throws for one that its reader wouldn't take. */
export declare function writeSpatialComment(c: SpatialComment): string;
/** A comment as it fits: with how many of its points it still has (`shown`), of how many. */
export interface ThinnedComment {
    comment: SpatialComment;
    shown: number;
    of: number;
}
/**
 * The same comment, with as many of its points as leave `writeSpatialComment` at most `chars` characters long. Those
 * its lines need least go first; never a word, the ends of a line, or the anchor. Null where it can't be read, or
 * doesn't fit even so.
 */
export declare function thinComment(c: SpatialComment, chars: number): Promise<ThinnedComment | null>;
/**
 * The private messages a comment goes in: one to four, each whole on its own line. A drawing too large for four
 * loses points, as with `thinComment`. Throws for a comment that its reader wouldn't take, or that can't be made
 * to fit.
 */
export declare function commentParts(c: SpatialComment): Promise<string[]>;
/**
 * What the outer wrap of each part says beside who it is for (`wrapSeal`, `tags`): the label to ask by, and when a
 * relay may let it go, seven days on and rounded up to a whole day, so that it doesn't say when it was sent.
 */
export declare const commentWrapTags: (now: number) => string[][];
/**
 * What to ask the relays in a person's inbox list for: their own comments, and nothing else of theirs. Nine days
 * back: seven that one is kept, and two that a wrap's time may be moved back.
 */
export declare const commentsFilter: (owner: string, now?: number) => {
    kinds: number[];
    "#p": string[];
    "#L": string[];
    since: number;
};
/** Whether a private message is a part of a comment, and so not something to show in a conversation. */
export declare const isCommentMessage: (m: Pick<Message, "to">) => boolean;
/**
 * The comments in a person's opened private messages (`readMessage`, `openWrap`, or their signer's `unwrap`), the
 * earliest first. Only messages to `COMMENTS_ADDRESS` and nobody else count: a reader is given such a message only
 * where they wrote it themselves. Give `from`, the person's own key, and that is checked again here. Parts are put
 * together only from one sender, only when all are there, and only when they fit their hash; two that claim the same
 * place spoil that one. A comment sent twice is given once, as it first came. Never throws.
 */
export declare function joinCommentParts(messages: readonly Pick<Message, "from" | "to" | "text" | "at">[], o?: {
    from?: string;
}): Promise<SpatialComment[]>;
/** Why a client didn't keep a comment: it holds as many as it can, or the visitor takes none. */
export declare const COMMENT_REFUSALS: readonly ["full", "off"];
export type CommentRefusal = (typeof COMMENT_REFUSALS)[number];
/** What a world says to the page above it, at the visitor's press on Send. */
export interface CommentWord {
    nswp: "comment";
    t: "comment";
    comment: SpatialComment;
}
/** What a client answers, by the comment's id. */
export type CommentAnswer = {
    nswp: "comment";
    t: "comment-kept";
    id: string;
} | {
    nswp: "comment";
    t: "comment-refused";
    id: string;
    why: CommentRefusal;
};
export declare const commentWord: (comment: SpatialComment) => CommentWord;
export declare const commentKept: (id: string) => CommentAnswer;
export declare const commentRefused: (id: string, why: CommentRefusal) => CommentAnswer;
/**
 * A comment from the page in a client's frame, or null. `origin` is what the browser gave with the message
 * (`event.origin`), and the comment must say the same site: from here on the client may say who it is from. The
 * client checks for itself that the message came from its own frame (`event.source`).
 */
export declare function readCommentWord(data: unknown, origin: string): SpatialComment | null;
/** A client's answer, as a world reads it, or null. */
export declare function readCommentAnswer(data: unknown): CommentAnswer | null;
