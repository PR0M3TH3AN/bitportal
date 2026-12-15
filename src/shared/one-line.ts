// The kit's said line, one line with More (kit 0.158.0, `controls.say(text, more)`): a line of BitPortal's own that runs
// past about one line goes as its first words, with the rest behind More. On a phone that keeps Sign in and the menu's
// last rows in sight without a scroll; in a headset the ray and trigger on More show the rest in place.

/** About one line in the said strip on a phone. A line longer than this is split. */
export const ONE_LINE = 90;
/** The kit's limits: the line, and what is behind More. */
export const SAID_MOST = 200;
export const MORE_MOST = 300;

/** What `controls.say` takes: the line, and the rest behind More where there is one. */
export type Said = [text: string, more?: string];

/**
 * A line as the kit says it: whole where it is short, else its first sentence, with the rest behind More. The kit
 * joins the two as "line. rest", so the line goes without its full stop, as the kit's own "You are in the room". Whole
 * where it has no full stop to split at, or the parts wouldn't fit the kit's limits.
 */
export function oneLine(words: string): Said {
  if (words.length <= ONE_LINE) return [words];
  const at = words.search(/\.(?=\s+\S)/);
  if (at < 1) return [words];
  const text = words.slice(0, at);
  const more = words.slice(at + 1).trim();
  return text.length <= SAID_MOST && more.length <= MORE_MOST ? [text, more] : [words];
}

/**
 * Lines said as one (the room's: "Saved The Grove" / "It's kept on your wall"), each its own sentence: whole where the
 * whole is short, else the first line with the rest behind More.
 */
export function linesAsOne(lines: string[]): Said {
  const sentences = lines.filter(Boolean).map((l, i, all) => (i < all.length - 1 && !/[.!?:,]$/.test(l) ? `${l}.` : l));
  const whole = sentences.join(" ");
  if (whole.length <= ONE_LINE || sentences.length < 2) return oneLine(whole);
  const [first, ...rest] = sentences;
  if (/[?!]$/.test(first!)) return oneLine(whole);
  const text = first!.replace(/[.:,]$/, "");
  const more = rest.join(" ");
  return text.length <= SAID_MOST && more.length <= MORE_MOST ? [text, more] : oneLine(whole);
}
