/**
 * One line said over the place in the frame, for a while, with nothing to press: near the top, below what the menu has
 * there, so that it never lies over the bar's keys. Its time runs only while it can be read: with something of this page's
 * over the place (the menu's sheet) it steps aside and comes back for what it has left. While the world says a headset is
 * presenting, nobody sees this page, so its time stands still; but it stays up, because that is only the world's word and a
 * world mustn't be able to keep the line from anybody.
 */
const TICK_MS = 250;
/** Left free between the menu's parts at the top and the line. */
const GAP = 12;

export function passingLine(o: {
  line: HTMLElement;
  words: string;
  /** How long it is to be in sight. */
  ms: number;
  /** Whether they are still where it is said. */
  here(): boolean;
  /** Whether nothing stands over the place. */
  clear(): boolean;
  /** Whether the world says they see it alone, in a headset. */
  unread(): boolean;
  /** How far down the menu's own parts at the top reach between two sides of the view: 0 while there are none. */
  topTaken(left: number, right: number): number;
  /** It is in sight for the first time. */
  seen?(): void;
  /** It has had its time, or they have gone on. */
  gone?(): void;
}): void {
  const { line } = o;
  let left = o.ms, last = performance.now(), told = false, read = false;
  const look = (): void => {
    const now = performance.now();
    // A page that slept, or was too busy to look, has shown it to nobody meanwhile.
    if (read) left -= Math.min(2 * TICK_MS, now - last);
    last = now;
    if (left <= 0 || !o.here()) {
      clearInterval(timer);
      line.hidden = true;
      return o.gone?.();
    }
    read = false;
    if (document.visibilityState !== "visible" || !o.clear()) return void (line.hidden = true);
    line.textContent = o.words;
    line.hidden = false;
    const at = line.getBoundingClientRect(), taken = o.topTaken(at.left, at.right);
    // Nothing of the menu there yet: where the style puts it.
    line.style.top = taken ? `${Math.ceil(taken) + GAP}px` : "";
    read = !o.unread();
    if (read && !told) {
      told = true;
      o.seen?.();
    }
  };
  const timer = setInterval(look, TICK_MS);
  look();
}
