/** The stars over the frame: up as it is sent somewhere, what they wait for, and that they always go. */
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DRAWN_MS, overFrame, type OverFrame } from "../src/shell/over-frame.js";
import type { ToStars } from "../src/shell/stars.js";

class El {
  hidden = false; inert = false; children: El[] = []; classes = new Set<string>();
  classList = { add: (c: string) => void this.classes.add(c), remove: (c: string) => void this.classes.delete(c), contains: (c: string) => this.classes.has(c), toggle: (c: string, on: boolean) => void (on ? this.classes.add(c) : this.classes.delete(c)) };
  set className(all: string) { this.classes = new Set(all.split(" ")); }
  setAttribute(): void {}
  after(e: El): void { layer = e; }
  replaceChildren(...all: El[]): void { this.children = all; }
  transferControlToOffscreen(): object { return {}; }
}
class FakeWorker {
  onmessage: ((e: { data: string }) => void) | null = null; onerror: (() => void) | null = null;
  constructor() { made.push(this); }
  postMessage(word: ToStars): void { told.push("canvas" in word ? "draw" : Object.keys(word)[0]!); }
  terminate(): void {}
}
let layer: El, made: FakeWorker[], told: string[], view: El, over: OverFrame, vr = false, opened = 0;
const says = (word: string): void => made.at(-1)!.onmessage!({ data: word });
beforeEach(() => {
  vi.useFakeTimers();
  made = []; told = []; vr = false; opened = 0; view = new El();
  vi.stubGlobal("document", { createElement: () => new El() });
  vi.stubGlobal("HTMLCanvasElement", El);
  vi.stubGlobal("Worker", FakeWorker);
  vi.stubGlobal("devicePixelRatio", 1); vi.stubGlobal("innerWidth", 800); vi.stubGlobal("innerHeight", 600);
  vi.stubGlobal("addEventListener", () => {});
  over = overFrame({ view: view as never, phone: false, still: () => false, presenting: () => vr, opened: () => void opened++ });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
const isGone = (): boolean => layer.hidden && !view.inert && !over.up;

it("stands over the frame at once, which takes no press and no keys, and opens where the place is there", () => {
  expect(isGone()).toBe(true);
  over.cover();
  expect([over.up, layer.hidden, view.inert, told]).toEqual([true, false, true, ["draw"]]);
  says("drew");
  over.uncover(true);
  expect([over.up, layer.hidden, view.inert, opened, told.at(-1)]).toEqual([false, false, false, 1, "open"]);
  says("opened");
  expect(isGone()).toBe(true);
});
it("waits for one of our own places to be drawn, and never for long", () => {
  over.cover(); says("drew");
  over.drew(); // the place they are leaving, or a word too early
  over.uncover(false);
  expect(over.up).toBe(true);
  over.drew();
  expect(over.up).toBe(false);
  says("opened");
  over.cover(); says("drew"); over.uncover(false);
  vi.advanceTimersByTime(DRAWN_MS - 1);
  expect(over.up).toBe(true);
  vi.advanceTimersByTime(1);
  expect(over.up).toBe(false);
});
it("goes even where the drawing never says so, or there was none", () => {
  over.cover(); says("drew"); over.uncover(true);
  vi.advanceTimersByTime(1000);
  expect(isGone()).toBe(true);
  over.cover(); says("none");
  expect(over.up).toBe(true);
  over.uncover(true);
  expect(isGone()).toBe(true);
  over.cover(); over.uncover(true); // there before the first picture of the stars
  expect(isGone()).toBe(true);
});
it("stays for the next place where they go on, and a late word of an old drawing is not heard", () => {
  over.cover(); says("drew"); over.uncover(false);
  over.cover();
  vi.advanceTimersByTime(DRAWN_MS * 2);
  expect([over.up, told]).toEqual([true, ["draw"]]);
  const old = made[0]!.onmessage!;
  over.uncover(true);
  over.cover(); // while they were opening
  old({ data: "opened" });
  expect([over.up, layer.hidden]).toEqual([true, false]);
});
it("is not drawn in a headset, and goes at once for what isn't a place", () => {
  vr = true;
  over.cover();
  expect(isGone()).toBe(true);
  vr = false;
  over.cover();
  over.end();
  expect(isGone()).toBe(true);
});
it("goes up with the cover's words, over the menu, and comes down again", () => {
  over.behind(true);
  expect(layer.classes.has("behind")).toBe(false);
  over.cover(); over.behind(true);
  expect(layer.classes.has("behind")).toBe(true);
  over.behind(false);
  expect(layer.classes.has("behind")).toBe(false);
});
