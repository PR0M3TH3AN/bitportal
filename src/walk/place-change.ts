/** How long the cover stands without a word: an ordinary crossing is over by then, and says nothing. */
export const WORDS_AFTER = 1000;
/** How long a crossing may take to be ready before it is undone. */
export const GIVES_UP_AFTER = 15000;

/** One local trip. The source stays available until the destination has drawn under cover. */
export function createPlaceChange(layer: {
  cover(): void;
  /** Still not ready after WORDS_AFTER: what the visitor is waiting for is said, over the cover. */
  waiting?(): void;
  probe(prepared: () => void): void;
  recover(): void;
}) {
  let active: { fail(): void } | null = null;
  return {
    get pending() { return active !== null; },
    fail() { active?.fail(); },
    begin(restore: () => void) {
      if (active) return null;
      let probing = false;
      const attempt = {
        current: () => active === attempt,
        fail() {
          if (!attempt.current()) return;
          clearTimeout(timer);
          clearTimeout(words);
          active = null;
          try { restore(); } finally { layer.recover(); }
        },
        ready(commit: () => void) {
          if (!attempt.current() || probing) return;
          probing = true;
          // A headset offer can legitimately outlive the preparation timeout.
          clearTimeout(timer);
          clearTimeout(words);
          layer.probe(() => {
            if (!attempt.current()) return;
            commit();
            active = null;
          });
        },
      };
      active = attempt;
      const timer = setTimeout(attempt.fail, GIVES_UP_AFTER);
      const words = setTimeout(() => layer.waiting?.(), WORDS_AFTER);
      layer.cover();
      return attempt;
    },
  };
}
