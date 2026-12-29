/**
 * A press on the bar counts where it goes down and comes up on the same key, and the key still means the same. The kit
 * holds the bar still under a finger for 1.2 s; held longer, the bar is drawn as it now is, and a touch that ends then
 * is given to whatever has come there: a finger put down on "Go to Cyberspace" pressed "Home" (2026-12-29,
 * trials/cyberspace-bar-still.mjs). The kit keeps a key's element for as long as the key is on the bar, its words
 * changed in place, so both are compared. A key that is held down (Enter, a number) presses once, not at each repeat.
 */
import { barMeaning } from "../shared/bar-meaning.js";

export interface PressedOn {
  key: unknown;
  means: string;
}

export interface KeyPress {
  /** Went down: on this key of the bar, or on none of them (null). */
  began(on: PressedOn | null): void;
  ended(now: number): void;
  dropped(): void;
  /** Whether a click there is that press. One that no press came before (a script, a screen reader) is let through. */
  meant(on: PressedOn | null, now: number): boolean;
}

/** A click comes at once after its press ends. */
const CLICK_WITHIN_MS = 1000;

export function keyPress(): KeyPress {
  let from: PressedOn | null | undefined;
  let endedAt = Infinity;
  const dropped = (): void => {
    from = undefined;
    endedAt = Infinity;
  };
  return {
    began(on) {
      from = on;
      endedAt = Infinity;
    },
    ended(now) {
      endedAt = now;
    },
    dropped,
    meant(on, now) {
      const was = now - endedAt > CLICK_WITHIN_MS ? undefined : from;
      dropped();
      return was === undefined || (was?.key === on?.key && was?.means === on?.means);
    },
  };
}

const onBar = (e: Event): PressedOn | null => {
  const key = e.composedPath().find((n): n is Element => n instanceof Element && n.matches(".hotbar button"));
  return key ? { key, means: barMeaning(key.getAttribute("aria-label") ?? "") } : null;
};
const typedIn = (e: Event): boolean => {
  const at = e.composedPath()[0];
  return at instanceof HTMLElement && (at.matches("input, textarea, select") || at.isContentEditable);
};

/** Ends what is no press on the bar before the kit hears it. `root` is where the bar is drawn. */
export function sameKeyOnly(root: ShadowRoot | HTMLElement): void {
  const pointer = keyPress();
  const space = keyPress();
  const stop = (e: Event): void => {
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  // The press that began last, by whichever finger. A click that says it is another's is let through.
  let finger = -1;
  window.addEventListener("pointerdown", (e) => {
    finger = e.pointerId;
    pointer.began(onBar(e));
  }, true);
  window.addEventListener("pointerup", (e) => e.pointerId === finger && pointer.ended(performance.now()), true);
  window.addEventListener("pointercancel", (e) => e.pointerId === finger && pointer.dropped(), true);
  window.addEventListener("keydown", (e) => {
    if (e.key === " " && !e.repeat) {
      // Off the bar it is a jump, and no click comes of it: one that comes meanwhile is another key's, or the wheel's.
      const on = onBar(e);
      if (on) space.began(on);
      else space.dropped();
    }
    // The kit presses a number's key at each repeat, and the browser a button's at each repeat of Enter.
    else if (e.repeat && ((/^[1-9]$/.test(e.key) && !typedIn(e)) || (e.key === "Enter" && onBar(e)))) stop(e);
  }, true);
  window.addEventListener("keyup", (e) => e.key === " " && space.ended(performance.now()), true);
  root.addEventListener("click", (e) => {
    // Pressed from the keyboard, a button's click counts no presses.
    const { detail, pointerId } = e as PointerEvent;
    if (detail !== 0 && pointerId !== undefined && pointerId !== finger) return;
    if (!(detail === 0 ? space : pointer).meant(onBar(e), performance.now())) stop(e);
  }, true);
}
