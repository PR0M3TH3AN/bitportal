import { afterEach, expect, it, vi } from "vitest";
import { pullRefresh } from "../src/agents/refresh.js";

type Heard = Map<string, Set<(e: unknown) => void>>;
const node = () => {
  const heard: Heard = new Map();
  return {
    heard, closest: () => null,
    addEventListener: (type: string, f: (e: unknown) => void) => void heard.set(type, (heard.get(type) ?? new Set()).add(f)),
    removeEventListener: (type: string, f: (e: unknown) => void) => void heard.get(type)?.delete(f),
    tell: (type: string, e: object = {}) => { for (const f of [...(heard.get(type) ?? [])]) f(e); },
  };
};
const button = () => {
  const on = new Set<string>();
  return {
    hidden: false, disabled: false, onclick: null, setAttribute() {}, removeAttribute() {}, style: { setProperty() {}, removeProperty() {} },
    classList: { add: (c: string) => on.add(c), remove: (c: string) => on.delete(c), contains: (c: string) => on.has(c), toggle: (c: string, is: boolean) => void (is ? on.add(c) : on.delete(c)) },
  };
};
afterEach(() => void vi.unstubAllGlobals());

const at = (clientY: number) => ({ touches: [{ clientX: 200, clientY }] });
/** A finger on `row`, whose events reach the list only while the row is still in it. */
function pulled(far: number, drawnAnew: boolean) {
  vi.stubGlobal("document", { hidden: false });
  vi.stubGlobal("window", { getSelection: () => null });
  const area = Object.assign(node(), { scrollTop: 0, scrollHeight: 900, clientHeight: 600 }), row = node(), refresh = vi.fn(async () => {});
  pullRefresh(area as never, "top", button() as never, refresh);
  let inside = true;
  const both = (type: string, e: object = {}) => { row.tell(type, e); if (inside) area.tell(type, e); };
  both("touchstart", { ...at(200), target: row });
  both("touchmove", at(200 + far / 2));
  if (drawnAnew) inside = false;
  both("touchmove", at(200 + far));
  both("touchend");
  return { refresh, left: ["touchmove", "touchend", "touchcancel"].reduce((n, t) => n + (row.heard.get(t)?.size ?? 0), 0) };
}

it("a pull down asks once, and leaves nothing listening on the row", () => {
  const { refresh, left } = pulled(104, false);
  expect([refresh.mock.calls.length, left]).toEqual([1, 0]);
});
it("also when the list is drawn anew under the finger", () => {
  expect(pulled(104, true).refresh).toHaveBeenCalledOnce();
});
it("a short pull asks for nothing", () => {
  expect(pulled(32, false).refresh).not.toHaveBeenCalled();
});
