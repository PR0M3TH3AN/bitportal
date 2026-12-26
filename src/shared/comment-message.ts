/**
 * A comment made in a world, as BitAgents takes it, shows it and sends it to an agent. The words are the kit's, the same
 * for whoever hands a comment over: a page of ours, or the helper on their computer.
 */
import { commentInShort as short, readCommentMessage } from "@nswp/core";

export { commentMessage, readCommentMessage, takeComment, type SentComment } from "@nswp/core";

/** Under a comment a world sent with their account: nobody can prove that they pressed Send there. */
export const FROM_WORLD = "Sent by this world with your account.";

/** A comment in a few plain words, for a place that only has text: null for any other message. */
export function commentInShort(message: string): string | null {
  const words = short(message);
  return words && !readCommentMessage(message)!.pressed ? `${words}\n${FROM_WORLD}` : words;
}
