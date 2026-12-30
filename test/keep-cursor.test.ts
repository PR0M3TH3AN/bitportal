import { expect, it } from "vitest";
import { keepCursor, keysInWindow, SHORT_MS } from "../src/agents/keep-cursor.js";

const made = (more: { bitbrowser?: boolean; mouse?: boolean } = {}) => {
  const at = { now: 1_000_000, chat: "desk/one", writing: true, free: true, focused: 0, cursor: [3, 5] };
  const field = { get selectionStart() { return at.cursor[0]; }, get selectionEnd() { return at.cursor[1]; }, focus() { at.focused++; at.writing = true; },
    setSelectionRange(a: number, b: number) { at.cursor = [a, b]; } } as unknown as HTMLTextAreaElement;
  const c = keepCursor(field, { chat: () => at.chat, writing: () => at.writing, free: () => at.free, mouse: () => more.mouse ?? true, bitbrowser: () => !!more.bitbrowser, now: () => at.now });
  c.size(1104, 620);
  /** Away for so long: the box lets go meanwhile. True where it has the keys again. */
  const away = (ms = 2000) => { at.focused = 0; c.leave(); at.writing = false; at.cursor = [0, 0]; at.now += ms; c.back(); return at.focused === 1; };
  return { at, c, away };
};
it("goes on where they were after a short look away, and only if they were writing", () => {
  const { at, away } = made();
  expect(away()).toBe(true);
  expect(at.cursor).toEqual([3, 5]);
  at.writing = false;
  expect(away()).toBe(false);
  at.writing = true;
  expect(away(SHORT_MS + 1)).toBe(false);
});
it("never in another conversation, nor where something else has the keys", () => {
  const { at, c } = made();
  c.leave(); at.chat = "desk/two"; c.back();
  expect(at.focused).toBe(0);
  c.leave(); at.free = false; c.back();
  expect(at.focused).toBe(0);
  c.back();
  expect(at.focused).toBe(0);
});
it("not on a phone, and in BitBrowser only where its keys stand in the window", () => {
  expect(made({ mouse: false }).away()).toBe(false);
  const { at, c, away } = made({ bitbrowser: true });
  expect(away()).toBe(false);
  at.writing = true;
  c.size(1104, 280);
  expect(away()).toBe(true);
  // The window is whole again just before the page is hidden, and the keys come up again after it.
  c.size(1104, 620);
  at.now += 200;
  expect(away()).toBe(true);
  c.size(1104, 280);
  expect(away()).toBe(true);
  // Put away by hand, and looked at a moment later.
  c.size(1104, 620);
  at.now += 5000;
  expect(away()).toBe(false);
});
it("a turned or narrower window isn't keys", () => {
  const keys = keysInWindow(() => 5000);
  keys.size(390, 844); keys.size(844, 390);
  expect(keys.here()).toBe(false);
  keys.size(844, 200);
  expect(keys.here()).toBe(true);
});
