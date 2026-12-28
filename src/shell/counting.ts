/**
 * What is counted, told to whoever came straight into the room or one of our worlds: BitPulse's short words in a line over
 * the place, on a flat screen. It takes neither the view nor the keys. Before this they were told only as they opened the
 * menu, so whoever never opened it was never counted.
 *
 * Told is: the line could be read for twelve seconds (faded in whole), or they put it away. Whoever leaves sooner is told the next time.
 * It comes three seconds after the place is in sight. The menu's own messages on arriving stand low in the view for ten
 * seconds; it waits for them, and goes while one is up, only where they would stand in its way. It stands below whatever the
 * menu has at the top; the front page gives it a place of its own (landing/line-place.ts), and its time counts while it is in sight. Where there is no room for it (a small phone with large text, one lying on its
 * side) it isn't shown, and the menu's sheet tells them. "Turn it off" works at once. A file of its own, fetched only for whoever still has to be told.
 */
import type { UsageWords } from "../shared/usage-words.js";

/** How long the words are in sight before they count as told, and how long a place is left alone first. */
export const TOLD_MS = 12_000;
export const SETTLED_MS = 3_000;
const TICK_MS = 500;
/** How long after its last movement a mouse on the line still counts as pointing at it. */
const POINTED_MS = 4000;
/** The most of the screen's height the line may take, and what is left free below it for the bar and the thumb controls. */
const MOST = 0.45, BELOW = 190;

/**
 * The line's clock, asked every little while. "clear": nothing stands over the place, and the tab is in sight. "held": they
 * are pointing at the line (`pointing`) or have gone into it with the keys: it stays as long as they do, and the time doesn't count.
 */
export function countingClock(): (now: number, s: { clear: boolean; held: boolean }) => "away" | "up" | "told" {
  let last: number | undefined, settled = 0, inSight = 0;
  return (now, { clear, held }) => {
    // A tab that slept, or a page too busy to ask, has shown nobody anything meanwhile.
    const passed = last === undefined ? 0 : Math.min(2 * TICK_MS, Math.max(0, now - last));
    last = now;
    if (!clear) {
      settled = 0;
      return "away";
    }
    if (settled < SETTLED_MS) {
      settled += passed;
      if (settled < SETTLED_MS) return "away";
      return "up";
    }
    if (!held) inSight += passed;
    return inSight >= TOLD_MS ? "told" : "up";
  };
}

/**
 * Whether they point at the line: a mouse that moved on it in the last few seconds. Not one that only lies there: the line
 * comes where it may be resting, and the browser then says it has "entered", so the line would stand for good.
 */
export function pointing(): { moved(x: number, y: number, now: number): void; left(): void; now(now: number): boolean } {
  let at: readonly [number, number] | undefined, last = -Infinity;
  return {
    moved(x, y, now) {
      // The first place heard of may be where it lay already.
      if (at && (at[0] !== x || at[1] !== y)) last = now;
      at = [x, y];
    },
    left() {
      at = undefined;
      last = -Infinity;
    },
    now: (now) => now - last < POINTED_MS,
  };
}

/** How long after a new message of the menu's the line is read out: a screen reader says that message first. */
export const SPOKEN_MS = 3000;

/** Asked at every look with the messages in sight: whether the last new one is long enough ago to have been read out. */
export function quietAfter(): (now: number, messages: readonly object[]) => boolean {
  const heard = new WeakSet<object>();
  let last = -Infinity;
  return (now, messages) => {
    for (const m of messages) if (!heard.has(m)) heard.add(m), (last = now);
    return now - last >= SPOKEN_MS;
  };
}

const touch = (a: DOMRect, b: DOMRect): boolean => a.height > 0 && a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;

/** In the page: no room for it now, there but not whole in sight (its time stands still), or seen. */
export type Stands = "no" | "there" | "seen";

export interface CountingOptions {
  /** The words, while this visitor still has to be shown them. */
  words(): UsageWords | null;
  /** Whether the place is in sight with nothing over it, and is one of ours, on a flat screen. */
  clear(): boolean;
  /** How far down the menu's own parts at the top reach between two sides of the view. */
  topTaken(left: number, right: number): number;
  /** The menu's messages in sight, which go by themselves: the line never stands on one, and is read out after them. */
  messages?(): readonly Element[];
  /** Puts it in the page, on one that is read from its top: the front page. Asked at every look, with the line drawn. */
  place?(line: HTMLElement): Stands;
  /** All the words, with the switch. */
  more(): void;
  /** Counting off, for good. */
  off(): void;
  /** What it then says, where the switch isn't in the menu. */
  offSays?: string;
  /** The keys go back to the place. */
  back(): void;
}

/** Gives back what looks again at once: for when another place has come, so the line doesn't stand over it for a moment. */
export function startCounting(o: CountingOptions): (() => void) | undefined {
  const short = o.words()?.short;
  if (!short) return undefined;
  const line = document.createElement("section");
  line.className = "shell-counting";
  line.setAttribute("aria-label", "What may be counted here");
  line.hidden = true;
  const words = document.createElement("p");
  // Read out as it comes, without taking anybody from where they are: a place of its own, there and empty all along,
  // because words that are in place already as their line comes into sight aren't announced.
  const aloud = document.createElement("p");
  aloud.className = "shell-aloud";
  aloud.setAttribute("role", "status");
  const presses = document.createElement("div");
  line.append(words, presses);
  let timer: ReturnType<typeof setInterval> | undefined;
  const mouse = pointing();
  for (const type of ["pointerenter", "pointermove"] as const) line.addEventListener(type, (e) => {
    if (e.pointerType === "mouse") mouse.moved(e.screenX, e.screenY, performance.now());
  });
  line.addEventListener("pointerleave", () => mouse.left());
  const inIt = (): boolean => line.contains(document.activeElement);
  const away = (): void => {
    const had = inIt();
    line.hidden = true;
    mouse.left();
    if (had) o.back();
  };
  const end = (): void => {
    clearInterval(timer);
    away();
    line.remove();
    aloud.remove();
  };
  const press = (label: string, act: () => void): void => {
    const b = Object.assign(document.createElement("button"), { type: "button", className: "button", textContent: label });
    b.addEventListener("click", act);
    presses.append(b);
  };
  press("More", () => {
    end();
    o.more();
  });
  press("Turn it off", () => {
    o.off();
    clearInterval(timer);
    const had = inIt();
    presses.remove();
    aloud.textContent = words.textContent = o.offSays ?? "Usage totals are off. You can turn them on in the menu, under View.";
    if (had) o.back();
    // Gone sooner where something comes up over the place.
    const until = performance.now() + 5000;
    timer = setInterval(() => { if (performance.now() > until || !o.clear()) end(); }, TICK_MS);
  });
  press("OK", () => {
    o.words()?.shown();
    end();
  });
  document.body.append(line, aloud);
  const messages = (): readonly Element[] => o.messages?.() ?? [];
  const spoken = quietAfter();
  /** Puts it below what the menu has at the top, or in the page. Whether its words and presses then all have room. Nothing is painted meanwhile. */
  const fits = (): Stands => {
    const was = line.hidden;
    line.hidden = false;
    if (was) line.style.visibility = "hidden";
    if (!words.textContent) words.textContent = short;
    if (o.place) {
      const stands = o.place(line);
      line.style.visibility = "";
      line.hidden = was;
      return stands;
    }
    const b = line.getBoundingClientRect(), taken = o.topTaken(b.left, b.right);
    line.style.top = taken ? `max(5rem, ${Math.ceil(taken) + 12}px)` : "";
    const at = line.getBoundingClientRect();
    line.style.visibility = "";
    line.hidden = was;
    return at.height <= innerHeight * MOST && at.bottom <= innerHeight - BELOW && !messages().some((m) => touch(m.getBoundingClientRect(), at)) ? "seen" : "no";
  };
  const clock = countingClock();
  // Whether it could be read at the last look: faded in whole. Until then its time doesn't count, however slowly the page draws.
  let read = false;
  const look = (): void => {
    // Told elsewhere meanwhile (the menu, another tab), or switched off.
    const left = o.words();
    if (!left) return end();
    const was = read;
    read = !line.hidden && getComputedStyle(line).opacity === "1";
    const quiet = spoken(performance.now(), messages());
    const stands = document.visibilityState === "visible" && o.clear() ? fits() : "no";
    const now = clock(performance.now(), { clear: stands !== "no", held: stands === "there" || !was || !read || !aloud.textContent || mouse.now(performance.now()) || inIt() });
    if (now === "away") return away();
    if (now === "told") {
      left.shown();
      return end();
    }
    line.hidden = false;
    // Once: coming back after the menu, it isn't read out again.
    if (quiet && stands === "seen" && !aloud.textContent) aloud.textContent = short;
  };
  timer = setInterval(look, TICK_MS);
  // Not once it has ended, or says that counting is off: that goes by a timer of its own.
  const mine = timer;
  return () => { if (timer === mine && line.isConnected) look(); };
}
