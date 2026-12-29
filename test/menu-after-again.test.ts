import { expect, it } from "vitest";
import { portBelow } from "nswp-sdk/menu";
import { createControls } from "nswp-sdk/ui";

/**
 * A page of ours that failed to load, and loaded itself again, came up with no menu for as long as it stood (the desktop's
 * runs of 873, 2026-12-29). The kit's end takes the second page's `here` for the first page's load, which had none, and
 * drops the place at its own load. src/shell/main.ts says it twice then. If the first test here is red with a new kit, the
 * kit tells the two apart itself, and that line can go.
 */
type Fn = (e: unknown) => void;
const port = (loaded = false) => {
  const loads = new Set<Fn>(), hears = new Set<Fn>();
  const contentWindow = { postMessage: () => {} };
  const frame = { contentWindow, addEventListener: (_: string, fn: Fn) => loads.add(fn), removeEventListener: () => {}, focus: () => {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }) };
  const below = portBelow(frame as unknown as HTMLIFrameElement, { controls: createControls({ title: "BitPortal" }), loaded, origin: "https://portal.bitblocks.network", settings: () => ({}), hear: { addEventListener: (_: string, fn: Fn) => void hears.add(fn), removeEventListener: () => {} } } as unknown as Parameters<typeof portBelow>[1]);
  const here = { source: contentWindow, origin: "https://portal.bitblocks.network", data: { nswp: "here", at: "/walk/cyberspace/", menu: 1 } };
  return { below, load: () => { for (const fn of loads) fn({}); }, here: () => { for (const fn of hears) fn(here); } };
};

it("said once, the menu loses a place whose page before it loaded without a word", () => {
  const p = port();
  p.load();
  p.here();
  expect(p.below.speaks).toBe(true);
  p.load();
  expect(p.below.speaks).toBe(false);
});

it("said twice, it keeps it through its own load, and the next page's load still drops it", () => {
  const p = port();
  p.load();
  p.here();
  p.here();
  p.load();
  expect(p.below.speaks).toBe(true);
  p.load();
  expect(p.below.speaks).toBe(false);
});

it("a menu that starts between the two is told that no load is waiting", () => {
  const p = port(false);
  p.here();
  p.load();
  expect(p.below.speaks).toBe(true);
});
