/**
 * "Comment to an agent" as it stands from a world's first moment: its row, and the row that counts the comments not
 * sent. The tool behind them (comment-tool.ts: the pen, the card, the sending) is a file of its own, fetched quietly
 * once the place stands still (late.ts). By the first press it is there, and that press opens it at once.
 *
 * - Pressed before it has come, the press isn't lost: it says so, the menu stays, and the pen is out as it comes.
 * - A file that didn't come is asked for again at the next press.
 * - Comments that wait here have their pins drawn by the tool: with any, it is fetched as soon as the world draws.
 */
import type { CommentTool, CommentToolOptions } from "./comment-tool.js";
import type { Controls, UiAction } from "./ui/model.js";
/** The most that wait in one world, the most characters they take together, and where they are kept (comment-book.ts). */
export declare const COMMENT_BOOK: {
    readonly most: 20;
    readonly chars: 600000;
    readonly key: "nswp:comments:v1:";
    readonly went: "nswp:comments-went:v1:";
    readonly tried: "nswp:comments:try";
    readonly room: 4000;
};
export declare const COMMENT_ROW_SAYS: {
    readonly row: "Comment to an agent";
    readonly waiting: (n: number) => string;
    readonly onItsWay: (n: number) => string;
    readonly coming: "One moment, it's loading…";
    readonly failed: "That didn't load. Press it again, or refresh the page.";
    readonly ready: "Ready now. Press it again.";
};
/** Pressed this long ago and only here now, the pen doesn't come out by itself: they may be at something else. In ms. */
export declare const COMMENT_PRESS_MS = 15000;
/** A file that comes sooner than this after the press isn't announced: the card itself is the answer. In ms. */
export declare const COMMENT_SLOW_MS = 600;
/** Which place this is, and where its comments are kept. */
export declare const commentPlace: (o: Pick<CommentToolOptions, "place">) => string;
export declare function commentShelf(o: Pick<CommentToolOptions, "store">): NonNullable<CommentToolOptions["store"]> | null;
/** The tool's two rows, the same before it has come and after. */
export declare function commentRows(o: {
    count: () => {
        all: number;
        went: number;
    };
    start: () => void;
    next: () => void;
}): [UiAction, UiAction];
export interface CommentRows {
    /** Hear a headset session's triggers: said before three takes the session, so that the pen is asked first. */
    watch(session: XRSession): void;
    /** The tool, once its file has come. */
    readonly tool: CommentTool | null;
    dispose(): void;
}
/** The two rows now, and the tool behind them as it comes. */
export declare function addCommentRows(controls: Controls, o: CommentToolOptions, late?: {
    load?: () => Promise<Pick<typeof import("./comment-tool.js"), "addCommentTool">>;
    after?: PromiseLike<unknown>;
}): CommentRows;
