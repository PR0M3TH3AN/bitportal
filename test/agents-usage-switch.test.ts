import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { usageSwitch } from "../src/agents/usage-switch.js";

class Box extends EventTarget { checked = false; disabled = false; type = "checkbox"; textContent = ""; }
interface Row { label(): string; detail(): string; on(): boolean; act(): void }

let box: Box, row: Row, said: string[], pressed: ReturnType<typeof vi.fn<() => void>>;
const make = (o: { asksNot?: boolean; canPress?: boolean; takes?: boolean } = {}): void => {
  said = [];
  pressed = vi.fn<() => void>();
  box = new Box();
  usageSwitch({
    controls: { add: (r?: unknown) => { if (r) row = r as Row; }, say: (text: string) => void said.push(text) } as never,
    section: "agents", box: box as never, hidden: () => false, pressed,
    // As BitPulse's own `bind` does it (usage-client.js): it fills the note, and may refuse a press.
    bind: ((input: Box, note: { textContent: string }) => {
      const update = (): void => {
        input.disabled = !!o.asksNot && o.canPress === false;
        note.textContent = !o.asksNot ? "" : input.checked ? "Asked not to. You turned it on." : "Asked not to, so it is off.";
      };
      input.addEventListener("change", () => { if (o.takes === false) input.checked = false; update(); });
      update();
      return () => {};
    }) as never,
  });
};
beforeEach(() => {
  vi.stubGlobal("document", { createElement: () => new Box() });
  vi.stubGlobal("addEventListener", () => {});
});
afterEach(() => vi.unstubAllGlobals());

it("says under its name why it is off where the browser asks sites not to count, and nothing elsewhere", () => {
  make();
  expect(row.detail()).toBe("");
  make({ asksNot: true });
  expect([row.label().endsWith(": off"), row.detail()]).toEqual([true, "Asked not to, so it is off."]);
  row.act();
  expect([row.label().endsWith(": on"), row.detail()]).toEqual([true, "Asked not to. You turned it on."]);
});

it("asks at every press whether they still have to be told, with the switch already as they set it", () => {
  make({ asksNot: true });
  const stood: boolean[] = [];
  pressed.mockImplementation(() => void stood.push(box.checked));
  row.act();
  row.act();
  expect(stood).toEqual([true, false]);
  // One the script didn't take stands off again before anything is asked.
  make({ asksNot: true, takes: false });
  pressed.mockImplementation(() => void stood.push(box.checked));
  row.act();
  expect(stood).toEqual([true, false, false]);
});

it("says why where it can't be changed, in the script's words, and changes nothing", () => {
  make({ asksNot: true, canPress: false });
  row.act();
  expect([said, box.checked, pressed.mock.calls.length]).toEqual([["Asked not to, so it is off."], false, 0]);
});
