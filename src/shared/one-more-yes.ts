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
   */
  offer(tab: string, act: () => Promise<boolean>, held?: boolean): void;
}

export interface OneMoreYes {
  /** Who is signed in. The yes, and the wish, are only ever theirs. */
  me(): string | null;
  presenting(): boolean;
  headset?: InHeadset;
  say(text: string): void;
}

/** Ask for `what`; `then` is what they wanted. `needs`: what needs the yes, as its sentence begins ("Following needs"). Returns what to say meanwhile. */
export function oneMoreYes(o: OneMoreYes, what: "bag" | "people" | "messages", tab: string, needs: string, then: () => void): string {
  const open = stillOpenWords();
  if (open) return open;
  const where = signInHost(), who = o.me(), until = Date.now() + 5 * 60_000;
  /** "Asking…" is never the last word: what follows may only redraw the tab. */
  const go = (): void => {
    // What somebody wanted is never done for another account, nor long after.
    if (o.me() !== who || Date.now() > until) return;
    o.say("Ready.");
    then();
  };
  const inWindow = async (): Promise<boolean> => {
    if (o.me() !== who) return true;
    const answer = await askFor(what);
    if (answer === "allowed") go();
    else if (answer === "blocked") {
      o.say("Your browser held BitLogin's window back.");
      o.headset?.offer(tab, inWindow, true);
    }
    else if (answer === "open") o.say(stillOpenWords());
    return answer === "allowed" || answer === "declined";
  };
  if (o.presenting() && !o.headset?.windows()) {
    void held(what, { pressed: true }).then((yes) => {
      if (yes) return go();
      if (o.me() !== who) return;
      o.say(`${needs} your yes at ${where}, once.`);
      o.headset?.offer(tab, inWindow);
    });
    return `Asking ${where}…`;
  }
  void inWindow();
  return `Asking ${where}. If it needs your yes, its window opens.`;
}
