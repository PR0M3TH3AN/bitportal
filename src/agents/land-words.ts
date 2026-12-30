/**
 * What they wrote on a headset's keys, put into the box it was begun for. The box may have changed meanwhile: another
 * device sent or cleared its words, or wrote others. Neither side's words are ever lost: then both stand in it.
 * `was`: what stood there as they began.
 */
export function landWords(now: string, was: string, text: string): { words: string; both: boolean } {
  if (now === was || !now.trim() || text.includes(now)) return { words: text, both: false };
  if (!text.trim() || now.includes(text)) return { words: now, both: false };
  return { words: now + "\n\n" + text, both: true };
}
