/** One local trip. The source stays available until the destination has drawn under cover. */
export function createPlaceChange(layer: {
  cover(): void;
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
          active = null;
          try { restore(); } finally { layer.recover(); }
        },
        ready(commit: () => void) {
          if (!attempt.current() || probing) return;
          probing = true;
          // A headset offer can legitimately outlive the preparation timeout.
          clearTimeout(timer);
          layer.probe(() => {
            if (!attempt.current()) return;
            commit();
            active = null;
          });
        },
      };
      active = attempt;
      const timer = setTimeout(attempt.fail, 15000);
      layer.cover();
      return attempt;
    },
  };
}
