/**
 * Signing out while a tip is open at BitLogin: its answer isn't heard here any more, and the room says so ("We didn't
 * hear whether your tip to Ada was paid. Check your wallet before you send it again."). The room is then joined again
 * as a guest, which says a line of its own a moment later. That one goes behind More, so that the tip's stays read.
 */

/** The kit's words for a tip it heard nothing of end so (`tipEnded`), and for whom the room sees, begin so. */
const TIP_UNHEARD = /was paid\. Check your wallet before you send it again\.$/;
const ROOM_SEES = /^The room sees (a guest|you as .+) now\./;
/** The room has been joined again well within this. */
const JOINED_WITHIN_MS = 20_000;

interface Lines {
  say(text: string, more?: string): void;
  onSay(fn: (text: string, more?: string) => void): () => void;
}

/** Call it before signing out, only while a tip is open. It ends by itself. */
export function keepTipLine(controls: Lines, ms = JOINED_WITHIN_MS): void {
  let kept = "";
  const stop = controls.onSay((text) => {
    if (TIP_UNHEARD.test(text)) return void (kept = text);
    if (!kept || !ROOM_SEES.test(text)) return;
    const line = kept;
    end();
    // Once this line has been said to everyone who listens.
    queueMicrotask(() => controls.say(line, text));
  });
  const timer = setTimeout(() => end(), ms);
  const end = (): void => {
    clearTimeout(timer);
    stop();
  };
}
