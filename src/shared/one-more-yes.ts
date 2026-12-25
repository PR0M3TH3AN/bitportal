/**
 * One thing more of the visitor's sign-in address, from their own press (the bag, following, private messages), and
 * what they wanted done afterwards by itself: never "press this again" (the owner, 2026-12-25: "with One login and no
 * annoyance").
 *
 * - Mostly it holds the yes already, and nothing opens (session.ts, `askFor` and `held`).
 * - At a screen, or in a headset whose browser shows a page's windows there: its window or panel, from this press.
 * - In any other headset nothing of it can be seen, and nobody leaves VR but by their own press: the tab then has a
 *   button that says so ("Step out and allow", walk/one-button.ts), and what they wanted is done after it.
 *
 * A no, or a window simply closed, is theirs: nothing is said of it, and everything stands as it was.
 */
import { askFor, held, signInHost, stillOpenWords } from "./session.js";

/** The headset of the page this is on; left out where there is none. */
export interface InHeadset {
  /** Whether this browser shows a page's windows in the headset (walk/own-page.ts, `windowsInVr`). */
  windows(): boolean;
  /**
   * Put one button on `tab` and bring that tab up (walk/one-button.ts). `act` runs where BitLogin's screen can be seen,
   * out of VR where it must be, and says whether it is over (else the button stays). `held`: the browser held the window back.
   * `show`: false leaves the menu as it is.
   */
  offer(tab: string, act: () => Promise<boolean>, held?: boolean, show?: boolean): void;
  /** Taken at a press: whether they are still where they pressed, asked later. Somebody who went on isn't pulled back. */
  place(): () => boolean;
}

export interface OneMoreYes {
  /** Who is signed in. The yes, and the wish, are only ever theirs. */
  me(): string | null;
  presenting(): boolean;
  headset?: InHeadset;
  say(text: string): void;
}

/**
 * Ask for `what`; `then` is what they wanted. `words.needs`: what needs the yes, as its sentence begins ("Following needs").
 * `words.done`: what they have now, where `then` doesn't say so itself; `words.late`: the same
 * where it does, said only after a yes that came too late for the wish. `late`: done then in place of `then`, and only
 * ever something that shows, never something that changes. Returns what to say meanwhile.
 */
export function oneMoreYes(o: OneMoreYes, what: "bag" | "people" | "messages", tab: string, words: { needs: string; done?: string; late?: string; tab: string }, then: () => void, late?: () => void): string {
  const open = stillOpenWords();
  if (open) return open;
  const where = signInHost(), who = o.me(), until = Date.now() + 5 * 60_000;
  const go = (): void => {
    // What somebody wanted is never done for another account, nor long after: a late yes is still said, and `late` shows
    // what it opened.
    if (o.me() !== who) return;
    const inTime = Date.now() <= until;
    const say = words.done ?? (inTime ? "" : words.late);
    if (say) o.say(say);
    (inTime ? then : late)?.();
  };
  const still = o.headset?.place() ?? (() => true);
  const inWindow = async (): Promise<boolean> => {
    if (o.me() !== who) return true;
    const answer = await askFor(what);
    if (answer === "allowed") go();
    else if (answer === "blocked") {
      o.say("Your browser held BitLogin's window back.");
      o.headset?.offer(tab, inWindow, true, still());
    }
    else if (answer === "open") o.say(stillOpenWords());
    return answer === "allowed" || answer === "declined";
  };
  if (o.presenting() && !o.headset?.windows()) {
    void held(what, { pressed: true }).then((yes) => {
      if (yes) return go();
      if (o.me() !== who) return;
      const here = still();
      o.say(`${words.needs} your yes at ${where}, once.${here ? "" : ` It is in the menu, under ${words.tab}.`}`);
      o.headset?.offer(tab, inWindow, false, here);
    });
    return `Asking ${where}…`;
  }
  void inWindow();
  return `Asking ${where}…`;
}
