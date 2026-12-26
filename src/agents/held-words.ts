// The words of a press that lets another AI go on (agents-switch.ts) stay among the unsent ones, sealed on this device
// like those (drafts.ts), under a name of their own, until its first turn is over. Should that fail with nothing changed,
// they are back in the box, also on a page that was opened since: a page closed meanwhile never costs them a message.
// What they have begun to write by then stays, below them.
import { backAbove, type Kind } from "../shared/agents-switch-words.js";

export function heldWords(o: {
  /** The unsent words, by "computer/session". */
  drafts: Map<string, string>;
  /** `to`: the chat it went to, "computer/session", where it got that far. */
  presses: { left(press: string): { state: "open" | "freed" | "over"; kind: Kind; to?: string }; putBack(press: string): void };
  /** The most characters one message takes. */
  most: number;
  /** What is written there now can't be touched: it is being sent, or spoken. */
  busy?(key: string): boolean;
  /** This stands in that box now, for a chat whose words are in `drafts` already. */
  show(key: string, words: string): void;
  /** Words of an earlier press came back by themselves, or (`fits` false) are still waiting for an empty box. */
  told(key: string, kind: Kind, fits: boolean): void;
}) {
  const nameOf = (key: string, press: string) => key + "#" + press;
  /** Too long together with what stands in the box: not tried again until that is empty. */
  const waits = new Set<string>();
  const put = (key: string, words: string) => {
    if (words) o.drafts.set(key, words);
    else o.drafts.delete(key);
    o.show(key, words);
  };
  /** Into the box, above what stands there and what they wrote in the chat it went to. False: they are kept, and wait. */
  function bring(key: string, press: string, words: string, to = ""): boolean {
    const name = nameOf(key, press);
    // Kept before anything else is touched.
    o.drafts.set(name, words);
    if (o.busy?.(key) || (to && o.busy?.(to))) return false;
    const here = o.drafts.get(key) ?? "", there = to ? o.drafts.get(to) ?? "" : "";
    const own = here && there ? backAbove(here, there) : here || there;
    const all = backAbove(words, own);
    if (all.length > o.most) {
      waits.add(name);
      // What they wrote over there still comes along, where it has room: that chat is gone.
      if (there && own.length <= o.most) put(to, ""), put(key, own);
      return false;
    }
    waits.delete(name);
    o.drafts.delete(name);
    o.presses.putBack(press);
    if (there) put(to, "");
    put(key, all);
    return true;
  }
  return {
    bring,
    keep(key: string, press: string, words: string): void { o.drafts.set(nameOf(key, press), words); },
    of: (key: string, press: string): string | undefined => o.drafts.get(nameOf(key, press)),
    over(key: string, press: string): void { o.drafts.delete(nameOf(key, press)); },
    /** Words of a press that is given back are still kept beside this chat, and not in its box. */
    waiting: (key: string): boolean => [...o.drafts.keys()].some((name) => name.startsWith(key + "#") && o.presses.left(name.slice(key.length + 1)).state === "freed"),
    /** Those whose end is known by now: of a page before this one, or that had no room until now. */
    look(): void {
      for (const [name, words] of [...o.drafts]) {
        const at = name.indexOf("#");
        if (at < 0) continue;
        const key = name.slice(0, at), press = name.slice(at + 1), { state, kind, to } = o.presses.left(press);
        if (state === "open") continue;
        if (state === "over") { o.drafts.delete(name); continue; }
        const waited = waits.has(name);
        if (waited && o.drafts.get(key)) continue;
        const fits = bring(key, press, words, to);
        if (fits || (!waited && waits.has(name))) o.told(key, kind, fits);
      }
    },
  };
}
