/**
 * "Step out and allow": the one button that leaves VR for a yes at the sign-in address, in a headset whose browser shows
 * no page's window there. It says what it does before it does it: nobody drops out of VR unless they do it themselves.
 * It stands on the tab they pressed in until they answered, went about as somebody else, or asked for something else.
 */
import type { Controls } from "nswp-sdk/ui";

export const STEP_OUT = "step-out-allow";

export interface StepOutOptions {
  controls: Pick<Controls, "add" | "remove">;
  me(): string | null;
  presenting(): boolean;
  /** Bring the menu up on this tab, in the headset. */
  show(tab: string): void;
  /** Out of VR in this press, `run`, and the way back into VR once it is over (the kit's `outOfVr`). */
  aside(run: () => Promise<boolean>): Promise<boolean>;
}

export function createStepOut(o: StepOutOptions): (tab: string, act: () => Promise<boolean>) => void {
  let offer = 0;
  return (tab, act) => {
    const mine = ++offer, who = o.me();
    let busy = false;
    const over = (): void => {
      if (mine === offer) o.controls.remove(STEP_OUT);
    };
    o.controls.remove(STEP_OUT);
    o.controls.add({
      id: STEP_OUT,
      section: tab,
      icon: "key",
      tone: "primary",
      // Out of VR already, by their own headset's button: there is nothing to step out of.
      label: () => (o.presenting() ? "Step out and allow" : "Allow"),
      short: "Allow",
      hidden: () => o.me() !== who,
      act: () => {
        if (busy) return;
        if (o.me() !== who) return over();
        busy = true;
        void o.aside(act).then((done) => (done ? over() : undefined), over).finally(() => (busy = false));
      },
    });
    o.show(tab);
  };
}
