/**
 * The message box lets go of the keys as the page goes out of sight. Back after a short look away, whoever was writing
 * goes on where they were, without another press.
 *
 * Not everywhere: on a phone, or where BitBrowser's keyboard stands in front of the person, the keys would come up by
 * themselves at every look. So on a computer with a mouse, and in BitBrowser only where its keys took the lower part of
 * this very window: it told so by making the page lower while they wrote.
 */
export const SHORT_MS = 60_000;
/** Going away, the window may be whole again a moment before the page is told that it is hidden. */
const JUST_MS = 1_000;

/** Whether keys stand in this window now: the same width, and much lower than it has been. */
export function keysInWindow(now: () => number) {
  let width = 0, tall = 0, low = false, wasLow = -Infinity;
  return {
    size(w: number, h: number): void {
      if (w !== width) width = w, tall = 0;
      tall = Math.max(tall, h);
      const is = h <= tall * .7;
      if (low && !is) wasLow = now();
      low = is;
    },
    here: (): boolean => low || now() - wasLow <= JUST_MS,
  };
}

export function keepCursor(field: HTMLTextAreaElement, o: {
  /** The conversation the box writes to now; "" where it can't be written in. */
  chat(): string;
  /** Whether the box has the keys. */
  writing(): boolean;
  /** Nothing else has them, and nothing stands over the box. */
  free(): boolean;
  mouse(): boolean;
  bitbrowser(): boolean;
  now?(): number;
}) {
  const now = o.now ?? Date.now, keys = keysInWindow(now);
  let left: { chat: string; from: number; to: number; at: number } | undefined;
  return {
    size: keys.size,
    /** Going out of sight, before the box lets go. */
    leave(): void {
      const chat = o.chat();
      left = chat && o.writing() && (o.bitbrowser() ? keys.here() : o.mouse()) ?
        { chat, from: field.selectionStart, to: field.selectionEnd, at: now() } : undefined;
    },
    back(): void {
      const was = left;
      left = undefined;
      if (!was || now() - was.at > SHORT_MS || o.chat() !== was.chat || !o.free()) return;
      field.focus({ preventScroll: true });
      field.setSelectionRange(was.from, was.to);
    },
  };
}
