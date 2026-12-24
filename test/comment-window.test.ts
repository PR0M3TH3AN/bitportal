/** When the window for a comment opens over a world, and when it doesn't (src/shell/comment-window.ts). */
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { ChooseOptions } from "../src/shell/choose-session.js";
import { CLOSED_MOST, commentWindow } from "../src/shell/comment-window.js";

const SITE = "https://world.example", OTHER = "https://other.example";
let here: { id: string; o: ChooseOptions; busy: boolean }[], free: boolean, displaced: boolean, changes: boolean[], looked: number, answers: boolean[], wait: number, missing: Set<string>, still: boolean;
const now = () => here.at(-1)!;
function made() {
  return commentWindow({
    ready: () => (free ? { agents: { looking: () => void looked++ } as unknown as ChooseOptions["agents"], look: "menu" as unknown as Element, large: false } : null),
    displaced: () => displaced,
    load: async () => {
      if (wait) await new Promise((r) => setTimeout(r, wait));
      return { chooseSession(id: string, o: ChooseOptions) {
        if (missing.has(id)) return null;
        const it = { id, o, busy: false };
        here.push(it);
        return { close: () => o.closed(false), sending: () => it.busy };
      } };
    },
    changed: (open) => void changes.push(open),
  });
}
const say = async (w: ReturnType<typeof made>, id: string, { site = SITE, press = true } = {}) => {
  const done = w.comes(site, press)(id, () => still, (c) => void answers.push(c));
  await vi.advanceTimersByTimeAsync(0);
  return done;
};
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("document", { hidden: false });
  here = []; free = true; displaced = false; changes = []; looked = 0; answers = []; wait = 0; missing = new Set(); still = true;
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("opens at their press, says so to the world, and asks their computers while it is up", async () => {
  const w = made();
  await say(w, "one");
  expect([here.map((h) => [h.id, h.o.site, h.o.look]), answers, changes, w.up]).toEqual([[["one", SITE, "menu"]], [true], [true], true]);
  await vi.advanceTimersByTimeAsync(3000);
  expect(looked).toBe(3);
  now().o.closed(true);
  await vi.advanceTimersByTimeAsync(3000);
  expect([looked, changes, w.up]).toEqual([3, [true, false], false]);
});
it("not without a press, nor while something else is in front of them: the comment is kept, and the world hears that alone", async () => {
  const w = made();
  await say(w, "one", { press: false });
  free = false;
  await say(w, "two");
  expect([here, answers, changes]).toEqual([[], [false, false], []]);
});
it("one at a time: a second comment only waits", async () => {
  const w = made();
  await say(w, "one");
  await say(w, "two");
  expect([here.length, answers]).toEqual([1, [true, false]]);
});
it("closed twice without sending, it stays away for that site and for no other; one sent in between starts anew", async () => {
  const w = made();
  await say(w, "a"); now().o.closed(false);
  await say(w, "b"); now().o.closed(true);
  for (let i = 0; i < CLOSED_MOST; i++) await say(w, `c${i}`), now().o.closed(false);
  expect(here).toHaveLength(4);
  await say(w, "d");
  expect([here.length, answers.at(-1)]).toEqual([4, false]);
  await say(w, "e", { site: OTHER });
  expect([here.length, answers.at(-1)]).toEqual([5, true]);
});
it("put away by the page, which is no answer of theirs, and never while a comment is on its way", async () => {
  const w = made();
  for (let i = 0; i < 3; i++) await say(w, `a${i}`), w.close();
  expect([here.length, w.up]).toEqual([3, false]);
  await say(w, "b");
  now().busy = true;
  w.close();
  displaced = true;
  await vi.advanceTimersByTimeAsync(2000);
  expect([w.up, w.sending()]).toEqual([true, true]);
  now().busy = false;
  await vi.advanceTimersByTimeAsync(1000);
  expect(w.up).toBe(false);
});
it("a slow file: the world hears in time that it waits, and the window comes after, if they are still there", async () => {
  const w = made();
  wait = 900;
  void w.comes(SITE, true)("one", () => still, (c) => void answers.push(c));
  await vi.advanceTimersByTimeAsync(400);
  expect([answers, here.length]).toEqual([[false], 0]);
  await vi.advanceTimersByTimeAsync(600);
  expect(here).toHaveLength(1);
  w.close();
  void w.comes(SITE, true)("two", () => still, (c) => void answers.push(c));
  await vi.advanceTimersByTimeAsync(400);
  still = false;
  await vi.advanceTimersByTimeAsync(600);
  expect([here.length, answers.length]).toEqual([1, 2]);
});
it("one that isn't there to show opens nothing, and isn't held against the site", async () => {
  const w = made();
  for (const id of ["x", "y", "z"]) missing.add(id), await say(w, id);
  expect([here.length, w.up, changes.length]).toEqual([0, false, 6]);
  await say(w, "one");
  expect(here).toHaveLength(1);
});
