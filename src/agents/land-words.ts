/** Both edits began with `was`. Only unchanged or identical versions establish a clear winner. */
export function landWords(now: string, was: string, text: string, sent = false): { words: string; both: boolean; notice?: string } {
  if (text === was || text === now) return { words: now, both: false };
  if (now === was || !now.trim()) {
    if (sent) return { words: text, both: false, notice: "Already sent. Your edit is here." };
    if (!now && was.trim()) return { words: text, both: false, notice: "What stood here was sent or cleared while you wrote. Your edit is here." };
    return { words: text, both: false };
  }
  if (!text.trim()) return { words: now, both: false };
  return { words: now + "\n\n" + text, both: true };
}
export const BOTH_EDITS = "Other words came in while you wrote. Both are here.";

/** One keyboard session. Once a second edit arrives, merge the next letter
 * against that edit, never against the combination we just displayed. */
export function liveWords() {
  let displayed: string | undefined, other: string | undefined;
  return (now: string, was: string, text: string, sent = false, cancel = false): ReturnType<typeof landWords> => {
    if (now !== displayed && now !== was) other = now;
    if (cancel) return { words: other ?? text, both: false };
    const got = landWords(other ?? now, other ? "" : was, text, sent);
    displayed = got.words;
    return got;
  };
}
