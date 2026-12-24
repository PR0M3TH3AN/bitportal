import type { Panels } from "nswp-sdk/three";

type Keyboard = Pick<Panels["keyboard"], "open" | "ask">;

/**
 * Words asked for by the headset's menu, on the kit's keyboard. While `typing`, the menu is only out of sight for a
 * keyboard on a sheet of its own, never closed: its tab, thread and scroll position are there again after it.
 *
 * Counted, not a yes or no: one press can end the words of one field and ask for the next, and the first one's end is
 * heard only after the second has begun.
 */
export function createMenuAsk(keyboard: () => Keyboard | undefined): { readonly typing: boolean; ask: Keyboard["ask"] } {
  let asked = 0;
  return {
    get typing() {
      return asked > 0;
    },
    async ask(options) {
      const keys = keyboard();
      if (!keys || keys.open) return null;
      asked++;
      try {
        // Whole, as the kit gave it: what is in it decides whether the keys come up on the menu itself.
        return await keys.ask(options);
      } finally {
        asked--;
      }
    },
  };
}
