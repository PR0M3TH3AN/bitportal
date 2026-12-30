import { afterEach, expect, it, vi } from "vitest";
import type { PanelAnswer, PanelAsk } from "nswp-sdk/ui";
import { agentsPanel } from "../src/walk/agentsPanel";
import { landWords } from "../src/agents/land-words";

// Exercise sheet.press and sheet.room together, with only the drawing surface,
// thread storage and keyboard supplied by the test.
const { threads, project } = vi.hoisted(() => ({ threads: vi.fn(), project: vi.fn() }));
vi.mock("../src/agents/threads", () => ({ threads, WORDS_MOVED: "moved" }));
vi.mock("../src/walk/agents-surface", () => ({ projectAgents: project }));
vi.mock("../src/shared/session", () => ({
  onSignedInChange() {}, visitOnly: () => false, quietVault: null, signedOutHere: false,
}));
vi.mock("../src/agents/drafts", () => ({
  keepDrafts() {}, sameWords: () => ({ draw() {}, wrote() {}, save() {} }),
}));
afterEach(() => vi.unstubAllGlobals());

async function open(id = "draft") {
  const record = { scrollTop: 46, scrollHeight: 900 };
  const surface = {
    style: { setProperty() {} }, setAttribute() {}, toggleAttribute() {}, append() {}, replaceChildren() {},
    replaceWith(link: HTMLLinkElement) { link.onload?.(new Event("load")); },
    getContext: () => ({ clearRect() {}, fillRect() {}, fillText() {} }), getBoundingClientRect: () => ({}),
  };
  const shadow = { append() {}, addEventListener() {}, querySelector: () => null,
    getElementById: (name: string) => name === "record" ? record : { ...surface } };
  vi.stubGlobal("document", { body: surface, addEventListener() {}, querySelector: () => ({ content: { cloneNode() {} } }),
    createElement: () => ({ ...surface, attachShadow: () => shadow }) });
  vi.stubGlobal("CSSStyleSheet", class { replaceSync() {} });
  vi.stubGlobal("MutationObserver", class { observe() {} });
  vi.stubGlobal("HTMLSelectElement", class {});
  vi.stubGlobal("HTMLInputElement", class {});
  class TextBox {
    id = id; value = ""; isConnected = true; dispatchEvent = vi.fn(); click = vi.fn();
    matches() { return false; } getClientRects() { return [1]; } getAttribute() { return null; }
  }
  vi.stubGlobal("HTMLTextAreaElement", TextBox);
  const element = new TextBox(), box = { key: id };
  project.mockReturnValue({ targets: [{ box: { id }, element }], regions: [] });
  let draft = "", visible = true;
  const land = vi.fn((_who: string, _box: object, was: string, text: string) => {
    draft = landWords(draft, was, text).words;
    element.value = draft;
    return true;
  });
  threads.mockReturnValue({ wristField: () => element, boxOf: () => id === "search" ? undefined : box, land, finished() {} });
  const fallback = vi.fn(async (): Promise<string | null> => "plain");
  const panel = agentsPanel({
    agents: { onChange() {}, computers: () => [{ host: { owner: "me" } }] } as never,
    controls: { theme: { ink: "#ffffff", glass: "#111111", accent: "#333333" }, letters: { touch() {} } } as never,
    allowed: () => true, visible: () => visible, account: () => "me", ask: fallback, capture: vi.fn(),
  });
  const { sheet } = panel;
  const draw = () => {
    panel.tick();
    return sheet.draw({ drawImage() {} } as never, {} as never, null, 0, vi.fn());
  };
  await vi.waitFor(() => expect(draw().fixed.some(t => t.id === id)).toBe(true));
  let question!: PanelAsk, answer!: (result: PanelAnswer | null) => void;
  const kit = { ask: (o: PanelAsk) => new Promise<PanelAnswer | null>(resolve => { question = o; answer = resolve; }) };
  return {
    start() { sheet.press(id, kit); return question; },
    async finish(result: PanelAnswer | null) { answer(result); await Promise.resolve(); },
    leave() { visible = false; element.isConnected = false; panel.tick(); },
    draft: () => draft, draw, sheet, land, element, box, fallback, record,
  };
}

it("advances the merge base on each letter and does not land Done twice", async () => {
  const x = await open(), q = x.start();
  for (const text of ["a", "ab", "abc"]) q.onText!(text);
  await x.finish({ by: "done", text: "abc" });
  expect(x.draft()).toBe("abc");
  expect(x.land.mock.calls.map(([, , was, text]) => [was, text])).toEqual([["", "a"], ["a", "ab"], ["ab", "abc"]]);
  expect(x.element.click).not.toHaveBeenCalled();
});

it.each(["draft", "new-thread-prompt"])("lands a late left answer for %s after hide and removal", async id => {
  const x = await open(id);
  x.start().onText!("hel");
  x.leave();
  await x.finish({ by: "left", text: "hello" });
  expect(x.land).toHaveBeenLastCalledWith("me", x.box, "hel", "hello", false);
  expect(x.draft()).toBe("hello");
  expect(x.element.click).not.toHaveBeenCalled();
});

it("never applies left to a search field", async () => {
  const x = await open("search");
  x.start();
  await x.finish({ by: "left", text: "partial" });
  expect(x.element.value).toBe("");
  expect(x.element.dispatchEvent).not.toHaveBeenCalled();
});

it("takes plain text or null from a keyboard without a kit", async () => {
  const x = await open();
  x.sheet.press("draft");
  await vi.waitFor(() => expect(x.draft()).toBe("plain"));
  x.fallback.mockResolvedValueOnce(null);
  x.sheet.press("draft");
  await vi.waitFor(() => expect(x.fallback).toHaveBeenCalledTimes(2));
  expect(x.land).toHaveBeenCalledTimes(1);
});

it("keeps writing across arm-down ticks and restores the full sheet on room(null)", async () => {
  const x = await open(), q = x.start();
  x.sheet.room!(240);
  q.onText!("a");
  // The kit keeps the tab open while lowered, without an answer or a room callback.
  for (let i = 0; i < 3; i++) expect(x.draw().viewport.h).toBe(240 - 48);
  expect(q.until?.aborted).toBe(false);
  expect(x.land).toHaveBeenCalledTimes(1);
  x.sheet.room!(165);
  q.onText!("ab");
  expect(x.draw().viewport.h).toBe(165 - 48);
  x.sheet.room!(null);
  expect(x.draw().viewport.h).toBe(738 - 48);
  expect(x.record.scrollTop).toBe(46);
  await x.finish(null);
  expect(x.draft()).toBe("");
  expect(x.fallback).not.toHaveBeenCalled();
});
