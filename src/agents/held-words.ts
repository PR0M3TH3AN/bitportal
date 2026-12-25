// The words of a press that lets another AI go on (agents-switch.ts) stay among the unsent ones, sealed on this device
// like those (drafts.ts), under a name of their own, until its first turn is over. Should that fail with nothing changed,
// they are back in the box, also on a page that was opened since: a page closed meanwhile never costs them a message.
import type { Kind } from "../shared/agents-switch-words.js";

export function heldWords(o: {
  /** The unsent words, by "computer/session". */
  drafts: Map<string, string>;
  presses: { left(press: string): { state: "open" | "freed" | "over"; kind: Kind }; putBack(press: string): void };
  /** Nothing is written there now. */
  empty(key: string): boolean;
  /** They are in the box again. */
  back(key: string, words: string, kind: Kind): void;
}) {
  const nameOf = (key: string, press: string) => key + "#" + press;
  return {
    keep(key: string, press: string, words: string): void { o.drafts.set(nameOf(key, press), words); },
    of: (key: string, press: string): string | undefined => o.drafts.get(nameOf(key, press)),
    over(key: string, press: string): void { o.drafts.delete(nameOf(key, press)); },
    /** Those of a page before this one whose end is known by now. */
    look(): void {
      for (const [name, words] of [...o.drafts]) {
        const at = name.indexOf("#");
        if (at < 0) continue;
        const key = name.slice(0, at), press = name.slice(at + 1), { state, kind } = o.presses.left(press);
        if (state === "open") continue;
        o.drafts.delete(name);
        if (state === "over") continue;
        o.presses.putBack(press);
        if (!o.empty(key)) continue;
        o.drafts.set(key, words);
        o.back(key, words, kind);
      }
    },
  };
}
