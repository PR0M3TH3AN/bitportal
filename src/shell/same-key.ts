/**
 * A press on the bar is for the key it began on. The kit holds the bar still under a finger for 1.2 s; held longer, the
 * bar is drawn as it now is, and a touch that ends then is given to whatever key has come there: a finger put down on
 * "Go to Cyberspace" pressed "Home" (2026-12-29, trials/cyberspace-bar-still.mjs). Such a press does nothing here. The
 * kit keeps a key's element for as long as the key is on the bar, so a key that stayed is pressed however long it is held.
 */
export interface KeyPress<K> {
  began(key: K | null): void;
  ended(now: number): void;
  dropped(): void;
  /** Whether a click on this key is the press that began on it. One with no press before it (a script, a screen reader) is. */
  meant(key: K | null, now: number): boolean;
}

/** A click comes at once after its finger lifts. */
const CLICK_WITHIN_MS = 1000;

export function keyPress<K>(): KeyPress<K> {
  let on: K | null = null;
  let endedAt: number | null = null;
  const dropped = (): void => {
    on = null;
    endedAt = null;
  };
  return {
    began(key) {
      on = key;
      endedAt = null;
    },
    ended(now) {
      endedAt = now;
    },
    dropped,
    meant(key, now) {
      const from = endedAt !== null && now - endedAt > CLICK_WITHIN_MS ? null : on;
      dropped();
      return from === null || key === null || from === key;
    },
  };
}

/** Ends a click on the bar that began on another of its keys, before the kit hears it. `root` is where the bar is drawn. */
export function sameKeyOnly(root: ShadowRoot | HTMLElement): void {
  const press = keyPress<Element>();
  const keyOf = (e: Event): Element | null => (e.target instanceof Element ? e.target.closest(".hotbar button") : null);
  root.addEventListener("pointerdown", (e) => press.began(keyOf(e)), true);
  // The finger may lift, or be taken by a scroll, outside the menu.
  addEventListener("pointerup", () => press.ended(performance.now()), true);
  addEventListener("pointercancel", () => press.dropped(), true);
  root.addEventListener("click", (e) => {
    // Pressed from the keyboard, a button's click counts no presses.
    if ((e as MouseEvent).detail === 0 || press.meant(keyOf(e), performance.now())) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
}
