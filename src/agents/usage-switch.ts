import type { Controls } from "nswp-sdk/ui";
import type { bindUsage } from "../shared/usage.js";
import { followSwitch, SHARE } from "../shared/usage-words.js";

/**
 * The switch for the daily totals, a row under Computers: the same choice as in BitPortal's Settings. `box` is the switch
 * itself, which the notice shows as well. Under its name stands what BitPulse's script says to somebody whose browser asks
 * sites not to count. `pressed`: after each press here, so that whoever was never told what is counted is told at that press.
 */
export function usageSwitch(o: { controls: Pick<Controls, "add" | "say">; section: string; box: HTMLInputElement; bind: typeof bindUsage; hidden(): boolean; pressed(): void }): void {
  const { box, controls } = o, note = document.createElement("p");
  if (!o.bind(box, note)) return;
  followSwitch(box, () => controls.add());
  controls.add({
    id: "agents-usage-totals", section: o.section, label: () => `${SHARE}: ${box.checked ? "on" : "off"}`, detail: () => note.textContent ?? "", on: () => box.checked, hidden: o.hidden,
    act: () => {
      if (box.disabled) return controls.say(note.textContent || "This can’t be changed here.");
      box.checked = !box.checked;
      box.dispatchEvent(new Event("change"));
      o.pressed();
    },
  });
}
