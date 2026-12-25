/**
 * One button on a tab, for what BitLogin has to be opened for and wasn't in the press itself, and what they wanted is done
 * after it. It says what it does before it does it:
 *
 * - "Step out and allow": in a headset whose browser shows no page's window there. Nobody leaves VR but by their own press.
 * - "Open BitLogin": the browser held the window back. A press on it opens it at once.
 * - "Sign in to rate", and whatever else they pressed before signing in.
 *
 * It stands on the tab they pressed in until it is done, they are somebody else, something else is asked for, or five
 * minutes have gone: what somebody wanted then is not done to them later.
 */
import type { Controls } from "nswp-sdk/ui";

const ONE_BUTTON = "one-button";
export const WISH_MS = 5 * 60_000;

export interface OneButtonOptions {
  controls: Pick<Controls, "add" | "remove">;
  me(): string | null;
  /** Bring the menu up on this tab, at a screen or in the headset. */
  show(tab: string): void;
}
export interface OneButton {
  label: string | (() => string);
  short: string;
  /** Whether it is over: otherwise the button stays. */
  act(): Promise<boolean>;
}

export function createOneButton(o: OneButtonOptions): (tab: string, button: OneButton, show?: boolean) => void {
  let offer = 0;
  let clock: ReturnType<typeof setTimeout> | undefined;
  return (tab, button, show = true) => {
    const mine = ++offer, who = o.me(), until = Date.now() + WISH_MS;
    let busy = false;
    const stands = (): boolean => o.me() === who && Date.now() < until;
    const over = (): void => {
      if (mine !== offer) return;
      clearTimeout(clock);
      o.controls.remove(ONE_BUTTON);
    };
    // Its time over it goes without a word, unless they are answering just then.
    clearTimeout(clock);
    clock = setTimeout(() => void (busy || over()), WISH_MS);
    o.controls.remove(ONE_BUTTON);
    o.controls.add({
      id: "one-button",
      section: tab,
      icon: "key",
      tone: "primary",
      label: button.label,
      short: button.short,
      hidden: () => !busy && !stands(),
      act: () => {
        if (busy) return;
        if (!stands()) return over();
        busy = true;
        void button.act().then((done) => (done ? over() : undefined), over).finally(() => {
          busy = false;
          if (!stands()) over();
        });
      },
    });
    if (show) o.show(tab);
  };
}
