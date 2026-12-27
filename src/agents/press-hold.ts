// A list that is drawn anew under a finger loses the press: the row it went down on is gone as it comes up, and the
// browser then tells nobody. So a list waits while something is pressed in it, and is drawn as soon as that is over.
const MOST_MS = 2000, AFTER_UP_MS = 80;

/** `held()` is true from a press in `area` until its click has been heard; then `free` draws what waited. */
export function holdWhilePressed(area: EventTarget, free: () => void, everywhere: EventTarget = window) {
  let held = false, timer: ReturnType<typeof setTimeout> | undefined;
  const release = () => {
    clearTimeout(timer);
    if (!held) return;
    held = false;
    free();
  };
  const within = (ms: number) => { clearTimeout(timer); timer = setTimeout(release, ms); };
  area.addEventListener("pointerdown", () => { held = true; within(MOST_MS); });
  // On a touch screen the click comes a moment after the finger is up.
  everywhere.addEventListener("pointerup", () => { if (held) within(AFTER_UP_MS); });
  // It became a scroll, or left: no click comes.
  everywhere.addEventListener("pointercancel", () => { if (held) within(0); });
  // After the row's own handler, which hears it before or after this one.
  everywhere.addEventListener("click", () => { if (held) within(0); }, true);
  // An explicit row action has already received its click. It can redraw before moving focus.
  return Object.assign(() => held, { acted: release });
}
