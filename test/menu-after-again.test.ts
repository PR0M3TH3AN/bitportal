import { expect, it } from "vitest";
import { portBelow } from "nswp-sdk/menu";
import { createControls } from "nswp-sdk/ui";
import { whoseWord } from "../src/shell/whose-word.js";

/**
 * A page of ours that failed to load, and loaded itself again, came up with no menu for as long as it stood (the desktop's
 * runs of 873, 2026-12-29): the kit's end takes the second page's `here` for the first page, which had none, and drops the
 * place at its own load. The page around says it twice then (src/shell/whose-word.ts). The port here is the kit's own. If
 * the first test is red with a new kit, the kit tells the two apart itself, and whose-word.ts can go.
 */
type Fn = (e: unknown) => void;
/** A frame, and the menu's end over it. A page that shows its document is one of ours, or the frame cleared. */
const around = (mended = true) => {
  const loads = new Set<Fn>(), hears = new Set<Fn>();
  const contentWindow = { postMessage: () => {} };
  const frame = { contentWindow, addEventListener: (_: string, fn: Fn) => loads.add(fn), removeEventListener: () => {}, focus: () => {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }) };
  let document: object | null = null, origin = "", loadedOnce = false, last: unknown = null;
  const whose = whoseWord(() => document);
  let below: ReturnType<typeof portBelow> | null = null;
  const o = {
    menuStarts() {
      below = portBelow(frame as unknown as HTMLIFrameElement, { controls: createControls({ title: "BitPortal" }), loaded: loadedOnce && !whose.early, origin: "https://ours.example", settings: () => ({}), hear: { addEventListener: (_: string, fn: Fn) => void hears.add(fn), removeEventListener: () => {} } } as unknown as Parameters<typeof portBelow>[1]);
      // As src/shell/main.ts says it again to a menu that starts later.
      if (last) for (const fn of hears) fn(last);
    },
    /** Another page is in the frame, not loaded yet. */
    ours() { document = {}; origin = "https://ours.example"; },
    theirs(at: string) { document = null; origin = at; },
    load() { loadedOnce = true; whose.load(); for (const fn of loads) fn({}); },
    here() {
      last = { source: contentWindow, origin, data: { nswp: "here", at: "/", menu: 1 } };
      const twice = whose.here();
      for (const fn of hears) { fn(last); if (mended && twice) fn(last); }
    },
    /** The site whose menu stands, or "". */
    get stands() { return below?.speaks ? below.origin : ""; },
  };
  return o;
};
const OURS = "https://ours.example", A = "https://a.example", B = "https://b.example";

it("said once, the menu loses a place whose page before it loaded without a word", () => {
  const f = around(false);
  f.menuStarts();
  f.ours(); f.load();
  f.ours(); f.here();
  expect(f.stands).toBe(OURS);
  f.load();
  expect(f.stands).toBe("");
});

it("a page of ours that comes up on the second load keeps its menu, and the next silent page doesn't get it", () => {
  const f = around();
  f.menuStarts();
  f.ours(); f.load();
  f.ours(); f.here(); f.load();
  expect(f.stands).toBe(OURS);
  f.theirs(B); f.load();
  expect(f.stands).toBe("");
});

it("so do our room after a stranger's silent page, and a world after the frame was cleared", () => {
  for (const [silent, next, who] of [["theirs", "ours", OURS], ["ours", "theirs", A]] as const) {
    const f = around();
    f.menuStarts();
    f[silent](B); f.load();
    f[next](A); f.here(); f.load();
    expect(f.stands).toBe(who);
  }
});

it("a world, or a page of ours, that speaks long after its own load leaves nothing over the silent page after it", () => {
  for (const slow of ["theirs", "ours"] as const) {
    const f = around();
    f.menuStarts();
    f[slow](A); f.load(); f.here();
    expect(f.stands).not.toBe("");
    f.theirs(B); f.load();
    expect(f.stands).toBe("");
  }
});

it("one stranger's page after another can't be told apart: as before, nothing of the first stands over the second", () => {
  const f = around();
  f.menuStarts();
  f.theirs(A); f.load();
  f.theirs(B); f.here(); f.load();
  expect(f.stands).toBe("");
});

it("and the same where the menu starts only after the word", () => {
  const again = around();
  again.ours(); again.load();
  again.ours(); again.here();
  again.menuStarts();
  again.load();
  expect(again.stands).toBe(OURS);
  const late = around();
  late.theirs(A); late.load(); late.here();
  late.menuStarts();
  expect(late.stands).toBe(A);
  late.theirs(B); late.load();
  expect(late.stands).toBe("");
});

it("an ordinary place: its word before its load or after it, and loaded again in the frame", () => {
  for (const early of [true, false]) {
    const f = around();
    f.menuStarts();
    for (let i = 0; i < 3; i++) {
      f.ours();
      if (early) { f.here(); f.load(); } else { f.load(); f.here(); }
      expect(f.stands).toBe(OURS);
    }
    f.theirs(B); f.load();
    expect(f.stands).toBe("");
  }
});
