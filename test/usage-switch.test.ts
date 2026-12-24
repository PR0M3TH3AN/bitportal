import { afterEach, expect, it, vi } from "vitest";
import { followSwitch } from "../src/shared/usage-words.js";

afterEach(() => vi.unstubAllGlobals());

it("draws the switch's row again when it was switched somewhere else, which the script says nothing of", () => {
  const page = new EventTarget(), box = Object.assign(new EventTarget(), { checked: true, disabled: false }) as unknown as HTMLInputElement;
  vi.stubGlobal("addEventListener", page.addEventListener.bind(page));
  // As the script's own `bind` does, before: it sets the box, with no "change".
  let kept = true;
  for (const back of ["storage", "focus", "pageshow"]) page.addEventListener(back, () => { box.checked = kept; });
  let row = "on";
  const redraw = vi.fn(() => { row = box.checked ? "on" : "off"; });
  followSwitch(box, redraw);
  for (const back of ["storage", "focus", "pageshow"]) {
    kept = !kept;
    page.dispatchEvent(new Event(back));
    expect(row).toBe(kept ? "on" : "off");
  }
  const drawn = redraw.mock.calls.length;
  page.dispatchEvent(new Event("focus"));
  expect(redraw).toHaveBeenCalledTimes(drawn);
  box.checked = !box.checked;
  box.dispatchEvent(new Event("change"));
  expect(row).toBe(box.checked ? "on" : "off");
});
