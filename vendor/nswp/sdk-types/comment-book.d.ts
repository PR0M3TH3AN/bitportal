/**
 * The comments somebody made in this world and hasn't sent (comment-tool.ts): kept in this browser, for this world
 * alone. Each is the form that is sent (core `SpatialComment`) and nothing else, read again as strictly as a
 * stranger's when it is taken out. One is written down as soon as it has a mark, so a closed tab loses nothing.
 */
import { type SpatialComment } from "@nswp/core";
/** The most that wait in one world, and the most characters they take together. */
export declare const COMMENT_BOOK: {
    readonly most: 20;
    readonly chars: 600000;
    readonly key: "nswp:comments:v1:";
};
export type CommentKept = "kept" | "full" | "not-kept";
/** Twelve random bytes, written as the form's id. A comment that changes gets a new one. */
export declare function newCommentId(): string;
export interface CommentBook {
    readonly list: readonly SpatialComment[];
    /** Keep this one: in the place of `was` where that is here, else first. Still held for this visit where the browser won't keep it. */
    put(comment: SpatialComment, was?: string): CommentKept;
    remove(id: string): void;
}
type CommentStore = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export declare function createCommentBook(place: string, store: CommentStore | null): CommentBook;
export {};
