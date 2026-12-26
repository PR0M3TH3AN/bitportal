import { beforeEach, expect, it, vi } from "vitest";
import { nextModels } from "../src/agents/next-model.js";
import { keepAgain, keptAgain, stillAgain, theirs } from "../src/agents/open-again.js";

const HERE = "h/1", OTHER = "h/2", USES = "Next message uses large. Your provider’s rates may differ.";
beforeEach(() => {
  const kept = new Map<string, string>();
  vi.stubGlobal("sessionStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) });
});

it("belongs to its thread, whichever is open, until they choose the session's own again", () => {
  const m = nextModels();
  m.pick(HERE, "large");
  expect([m.of(HERE), m.words(HERE), m.of(OTHER), m.words(OTHER)]).toEqual(["large", USES, "", ""]);
  // The same thread opened again: its computer says once more what it offers.
  m.offered(OTHER, ["small"]);
  m.offered(HERE, ["small", "large"]);
  expect(m.of(HERE)).toBe("large");
  m.pick(HERE, "");
  expect([m.of(HERE), m.words(HERE), m.size]).toEqual(["", "", 0]);
});

it("says so when the model is no longer offered, until they choose or send", () => {
  const m = nextModels(), GONE = "large is no longer offered here. Next message uses the session’s own model.";
  m.pick(HERE, "large");
  m.offered(HERE, ["small"]);
  m.offered(HERE, ["small"]);
  expect([m.of(HERE), m.words(HERE)]).toEqual(["", GONE]);
  m.used(HERE, "");
  expect(m.words(HERE)).toBe("");
  m.pick(HERE, "large");
  m.offered(HERE, []);
  expect(m.words(HERE)).toBe(GONE);
  m.pick(HERE, "small");
  expect(m.words(HERE)).toContain("small");
});

it("is used up by the message that was delivered with it, and by no other", () => {
  const m = nextModels();
  m.pick(HERE, "large");
  m.pick(OTHER, "small");
  m.used(HERE, "large");
  expect([m.of(HERE), m.of(OTHER)]).toEqual(["", "small"]);
  // They chose another while the message was on its way.
  m.pick(HERE, "small");
  m.used(HERE, "large");
  expect(m.of(HERE)).toBe("small");
});

it("goes with the person, and with a computer that is forgotten", () => {
  const m = nextModels();
  m.pick(HERE, "large");
  m.pick("g/1", "large");
  m.offered("g/1", []);
  m.keep(key => key.startsWith("h/"));
  expect([m.of(HERE), m.words("g/1")]).toEqual(["large", ""]);
  m.clear();
  expect([m.size, m.words(HERE)]).toEqual([0, ""]);
});

it("comes back after the page has loaded itself again, under what they chose since", () => {
  const m = nextModels();
  m.pick(HERE, "large");
  m.pick(OTHER, "large");
  const was = { owner: "o", drafts: [] as [string, string][], models: m.all() };
  expect([theirs(was), theirs({ owner: "o", drafts: [] }), theirs(undefined)]).toEqual([true, false, false]);
  keepAgain(was, 1000);
  const back = keptAgain(2000).again;
  expect(back).toEqual(was);
  // Loaded once more before Agents was opened: still held, with what is newer.
  expect(stillAgain(back, undefined)).toEqual(was);
  expect(stillAgain(back, { owner: "o", drafts: [], models: [[OTHER, "small"]] })?.models).toEqual([[HERE, "large"], [OTHER, "small"]]);
  expect(stillAgain(back, { owner: "p", drafts: [] })?.models).toBeUndefined();
  const next = nextModels();
  next.pick(OTHER, "small");
  next.back(back!.models);
  expect([next.of(HERE), next.of(OTHER)]).toEqual(["large", "small"]);
  // Nothing but pairs of words is taken from the browser's storage.
  sessionStorage.setItem("bitportal:agents-again", JSON.stringify({ at: 1000, again: { owner: "o", drafts: [], models: [["h/1", 7], "x", ["h/1", "large", "more"]] } }));
  expect(keptAgain(2000).again).toEqual({ owner: "o", drafts: [] });
});
