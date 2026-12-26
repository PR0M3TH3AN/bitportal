/**
 * A comment a world in the frame lays ready for an agent of the visitor's (NSWP-19): this page's side of it. Fetched
 * only when a world says the word, as the page that frames a world starts without knowing who the visitor is.
 *
 * It is kept for BitAgents (shared/comments-desk.ts) and nothing more: no menu opens, nothing is sent, and the world is
 * told only that it was kept, or that no more are. Never who is signed in, or whether they have agents at all. The
 * page checks before this that the word came from the frame, from a place that may be shown there.
 */
import { commentsHere } from "../shared/comments-here.js";
import type { CommentsDesk } from "../shared/comments-desk.js";
import { commentKept, commentRefused, readCommentWord, type CommentAnswer } from "../shared/spatial-comment.js";

/** Kept from one site in a minute, and words of any kind read in one: more is nobody's pressing. */
export const COMMENT_PACE = { kept: 10, heard: 40 } as const;

export function commentWords(desk: Pick<CommentsDesk, "lay">, now: () => number = Date.now) {
  let heard: number[] = [], kept: { origin: string; at: number }[] = [], busy = false;
  /** The answer for the world, or null where none is given: it is no comment, or one that says another site made it. */
  return async (data: unknown, origin: string): Promise<CommentAnswer | null> => {
    const t = now();
    heard = heard.filter((at) => t - at < 60_000);
    kept = kept.filter((k) => t - k.at < 60_000);
    if (heard.length >= COMMENT_PACE.heard) return null;
    heard.push(t);
    const comment = readCommentWord(data, origin);
    if (!comment) return null;
    if (busy || kept.filter((k) => k.origin === origin).length >= COMMENT_PACE.kept) return commentRefused(comment.id, "full");
    busy = true;
    try {
      const how = await desk.lay(comment);
      if (how === "no") return null;
      if (how === "full") return commentRefused(comment.id, "full");
      kept.push({ origin, at: t });
      return commentKept(comment.id);
    } finally {
      busy = false;
    }
  };
}

let words: ReturnType<typeof commentWords> | undefined;
export const commentWord = (data: unknown, origin: string): Promise<CommentAnswer | null> => (words ??= commentWords(commentsHere().desk))(data, origin);
