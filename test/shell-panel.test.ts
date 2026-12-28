import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPanel, type Panel } from "../src/shell/panel.js";

/**
 * The sign-in address's panel, kept between openings (BitLogin's docs/sign-in-window.md, §SW19.8): what this page
 * says to the frame, and when the frame is kept and removed. A page stands in here, just enough of one for
 * panel.ts: elements that can be put in and taken out, and a frame that records what it is told.
 */
const AT = "https://bitlogin.network";
const ROOM = "https://portal.bitblocks.network";
const WORLD = "https://grove.bitblocks.network";

interface El {
  tag: string;
  className: string;
  dataset: Record<string, string>;
  style: { setProperty(k: string, v: string): void };
  children: El[];
  parent: El | null;
  heard: { said: Record<string, unknown>; to: string }[];
  contentWindow: { postMessage(said: Record<string, unknown>, to: string): void };
  listeners: Record<string, (() => void)[]>;
  focused: number;
  [k: string]: unknown;
}
let body: El;
let listeners: Record<string, ((e: unknown) => void)[]>;
const el = (tag: string): El => {
  const e: El = {
    tag,
    className: "",
    dataset: {},
    style: { setProperty() {} },
    children: [],
    parent: null,
    heard: [],
    contentWindow: { postMessage: (said, to) => void e.heard.push({ said, to }) },
    listeners: {},
    focused: 0,
    append(...more: El[]) {
      for (const m of more) {
        m.parent = e;
        e.children.push(m);
      }
    },
    remove() {
      if (e.parent) e.parent.children = e.parent.children.filter((c) => c !== e);
      e.parent = null;
    },
    before(other: El) {
      other.parent = e.parent;
      e.parent!.children.splice(e.parent!.children.indexOf(e), 0, other);
    },
    addEventListener(type: string, fn: () => void) {
      (e.listeners[type] ??= []).push(fn);
    },
    focus() {
      e.focused++;
    },
  };
  return e;
};
const fire = (type: string, e: unknown = {}): void => void (listeners[type] ?? []).forEach((fn) => fn(e));
const frames = (): El[] => body.children.flatMap((c) => c.children).filter((c) => c.tag === "iframe");
const boxes = (): El[] => body.children.filter((c) => c.className === "shell-panel");
const scrims = (): El[] => body.children.filter((c) => c.className === "shell-scrim");
/** BitLogin's page says something from the frame. */
const says = (frame: El, said: Record<string, unknown>, origin = AT): void => fire("message", { source: frame.contentWindow, origin, data: { bitlogin: "bitlogin-panel", v: 1, ...said } });
const last = (frame: El) => frame.heard[frame.heard.length - 1]!;

let panel: Panel;
let told: unknown[];
/** Open it from nothing and have BitLogin's page come up. */
const openCold = (asker: string, mode: "ask" | "wallet" | "account" = "account"): El => {
  panel.show(asker, mode, null);
  const frame = frames()[frames().length - 1]!;
  frame.listeners.load!.forEach((fn) => fn());
  says(frame, { t: "ready" });
  return frame;
};

beforeEach(() => {
  vi.useFakeTimers();
  body = el("body");
  listeners = {};
  told = [];
  Object.assign(globalThis, {
    document: { createElement: el, body },
    addEventListener: (type: string, fn: (e: unknown) => void) => void (listeners[type] ??= []).push(fn),
    innerWidth: 1440,
    innerHeight: 900,
  });
  panel = createPanel({ at: AT, told: (open, more) => void told.push(more ? { open, ...more } : { open }) });
});
afterEach(() => vi.useRealTimers());

describe("the sign-in panel is kept between openings", () => {
  it("is loaded from nothing the first time, told who is asking, and comes up when it says it heard", () => {
    const frame = openCold(WORLD, "ask");
    expect(frame.src).toBe(`${AT}/connect/panel/`);
    expect(frame.heard).toEqual([{ said: { bitlogin: "bitlogin-panel", v: 1, t: "hello", mode: "ask", world: WORLD }, to: AT }]);
    expect(told).toEqual([{ open: true }]);
    expect(panel.open).toBe(true);
  });

  it("is hidden and told so when it closes, with its frame still in the page", () => {
    const frame = openCold(ROOM, "wallet");
    says(frame, { t: "close", allowed: false });
    expect(panel.open).toBe(false);
    expect(panel.kept).toBe(true);
    expect(frames()).toEqual([frame]);
    expect(boxes()[0]!.dataset.kept).toBe("");
    expect(scrims()).toEqual([]);
    expect(last(frame)).toEqual({ said: { bitlogin: "bitlogin-panel", v: 1, t: "hide" }, to: AT });
    expect(told).toEqual([{ open: true }, { open: false, allowed: false }]);
  });

  it("is shown again with `show` for the mode asked, with no new frame, and is up at once", () => {
    const frame = openCold(ROOM, "wallet");
    says(frame, { t: "close" });
    panel.show(ROOM, "account", null);
    expect(frames()).toEqual([frame]);
    expect(last(frame)).toEqual({ said: { bitlogin: "bitlogin-panel", v: 1, t: "show", mode: "account" }, to: AT });
    expect(boxes()[0]!.dataset.kept).toBeUndefined();
    expect(scrims().length).toBe(1);
    expect(told.slice(2)).toEqual([{ open: true }]);
    // It said its size as it drew: it stays, however long it is open.
    says(frame, { t: "size", size: "tall", height: 500 });
    vi.advanceTimersByTime(60_000);
    expect(frames()).toEqual([frame]);
    expect(panel.open).toBe(true);
  });

  it("names the world again when it is shown for a question of the world's", () => {
    const frame = openCold(WORLD, "ask");
    says(frame, { t: "close", allowed: true });
    panel.show(WORLD, "switch", null);
    expect(last(frame).said).toEqual({ bitlogin: "bitlogin-panel", v: 1, t: "show", mode: "switch", world: WORLD });
  });

  it("is told nothing but hello, show and hide, each to the sign-in address alone", () => {
    const frame = openCold(ROOM, "wallet");
    says(frame, { t: "size", size: "tall", height: 400 });
    fire("keydown", { key: "Escape" });
    panel.show(ROOM, "wallet", null);
    says(frame, { t: "size", size: "tall", height: 400 });
    scrims()[0]!.listeners.click!.forEach((fn) => fn());
    fire("resize");
    expect(frame.heard.map((h) => h.said.t)).toEqual(["hello", "hide", "show", "hide"]);
    expect(frame.heard.every((h) => h.to === AT)).toBe(true);
  });

  it("is never shown for another place: a frame kept for one origin is removed, and a new one loaded", () => {
    const first = openCold(ROOM, "wallet");
    says(first, { t: "close" });
    const heard = first.heard.length;
    panel.show(WORLD, "wallet", null);
    expect(frames()).not.toContain(first);
    expect(first.heard.length).toBe(heard);
    expect(frames().length).toBe(1);
    expect(frames()[0]).not.toBe(first);
  });

  it("is removed when the place in the frame becomes another origin's, and kept for a page of the same one", () => {
    const frame = openCold(ROOM, "account");
    says(frame, { t: "close" });
    panel.placeIs(ROOM);
    expect(panel.kept).toBe(true);
    panel.placeIs(WORLD);
    expect(panel.kept).toBe(false);
    expect(frames()).toEqual([]);
  });

  it("is removed after five minutes hidden, and when the page goes, and when it is dropped", () => {
    let frame = openCold(ROOM);
    says(frame, { t: "close" });
    vi.advanceTimersByTime(5 * 60_000 - 1);
    expect(panel.kept).toBe(true);
    vi.advanceTimersByTime(1);
    expect(panel.kept).toBe(false);
    expect(frames()).toEqual([]);

    frame = openCold(ROOM);
    says(frame, { t: "close" });
    fire("pagehide");
    expect(frames()).toEqual([]);

    frame = openCold(ROOM);
    panel.drop();
    expect(panel.open).toBe(false);
    expect(frames()).toEqual([]);
  });

  it("is not heard while hidden, and is heard from nowhere but the sign-in address", () => {
    const frame = openCold(ROOM);
    says(frame, { t: "close" });
    const before = told.length;
    says(frame, { t: "ready" });
    says(frame, { t: "close", allowed: true });
    expect(told.length).toBe(before);
    panel.show(ROOM, "account", null);
    says(frame, { t: "close", allowed: true }, "https://elsewhere.example");
    expect(panel.open).toBe(true);
  });

  it("answers a hidden panel that came up afresh with `hide` again, and hears nothing else from it", () => {
    const frame = openCold(ROOM, "wallet");
    says(frame, { t: "close" });
    expect(frame.heard.map((h) => h.said.t)).toEqual(["hello", "hide"]);
    const before = told.length;
    // BitLogin's page loads itself afresh in the kept frame (a newer build) and says it is ready: it is told to hide.
    says(frame, { t: "ready" });
    expect(frame.heard.map((h) => h.said.t)).toEqual(["hello", "hide", "hide"]);
    expect(last(frame).to).toBe(AT);
    // Still kept and hidden; the world is told nothing; nothing else it says is read.
    expect(panel.open).toBe(false);
    expect(panel.kept).toBe(true);
    expect(boxes()[0]!.dataset.kept).toBe("");
    says(frame, { t: "size", size: "tall", height: 400 });
    says(frame, { t: "close", allowed: true });
    expect(told.length).toBe(before);
    expect(frame.heard.map((h) => h.said.t)).toEqual(["hello", "hide", "hide"]);
    // Not from another address, and not from another frame.
    says(frame, { t: "ready" }, "https://elsewhere.example");
    says(el("iframe"), { t: "ready" });
    expect(frame.heard.length).toBe(3);
    // And its five minutes run as before.
    vi.advanceTimersByTime(5 * 60_000);
    expect(panel.kept).toBe(false);
    expect(frames()).toEqual([]);
  });

  it("is loaded anew where a panel shown again never draws: an older panel knows no `show`", () => {
    const old = openCold(ROOM, "wallet");
    says(old, { t: "close" });
    panel.show(ROOM, "wallet", null);
    vi.advanceTimersByTime(1500);
    expect(frames()).not.toContain(old);
    const fresh = frames()[0]!;
    expect(fresh).not.toBe(old);
    fresh.listeners.load!.forEach((fn) => fn());
    expect(fresh.heard[0]!.said).toMatchObject({ t: "hello", mode: "wallet" });
    says(fresh, { t: "ready" });
    // The world was told once that it is up, not twice.
    expect(told.slice(2)).toEqual([{ open: true }]);
    // And that wait is paid once: no frame is kept by this page again.
    says(fresh, { t: "close" });
    expect(panel.kept).toBe(false);
    expect(frames()).toEqual([]);
    expect(fresh.heard.map((h) => h.said.t)).toEqual(["hello"]);
  });

  it("is removed, not kept, where it never came up", () => {
    panel.show(ROOM, "account", null);
    vi.advanceTimersByTime(6000);
    expect(told).toEqual([{ open: false, failed: true }]);
    expect(panel.kept).toBe(false);
    expect(frames()).toEqual([]);
  });

  it("is removed at once when it says it signed out or locked while hidden", () => {
    for (const why of ["signed-out", "locked"]) {
      const frame = openCold(ROOM);
      says(frame, { t: "close" });
      expect(panel.kept).toBe(true);
      says(frame, { t: "gone", why });
      expect(panel.kept, why).toBe(false);
      expect(frames()).toEqual([]);
    }
  });

  it("takes `gone` only from its own frame at the sign-in address, and only with those two words", () => {
    const frame = openCold(ROOM);
    says(frame, { t: "close" });
    says(frame, { t: "gone", why: "signed-out" }, "https://elsewhere.example");
    fire("message", { source: {}, origin: AT, data: { bitlogin: "bitlogin-panel", v: 1, t: "gone", why: "locked" } });
    for (const why of ["", "Locked", "other", 1, null, undefined, { why: "locked" }]) says(frame, { t: "gone", why });
    says(frame, { t: "gone", why: "locked", v: 2 });
    fire("message", { source: frame.contentWindow, origin: AT, data: { t: "gone", why: "locked" } });
    fire("message", { source: frame.contentWindow, origin: AT, data: null });
    expect(panel.kept).toBe(true);
    expect(frames()).toEqual([frame]);
  });

  it("is ended, not kept, when it says this browser keeps nothing for it and its window is open", () => {
    const frame = openCold(WORLD, "ask");
    says(frame, { t: "no-storage", opened: true });
    expect(panel.open).toBe(false);
    expect(panel.kept).toBe(false);
    expect(frames()).toEqual([]);
    expect(scrims()).toEqual([]);
    expect(told).toEqual([{ open: true }, { open: false }]);
    // Nothing more said to it: no `hide`, and no window opened from here.
    expect(frame.heard.map((h) => h.said.t)).toEqual(["hello"]);
  });

  it("stays up for `no-storage` without `opened: true`, or from anywhere but its own frame at the sign-in address", () => {
    const frame = openCold(ROOM);
    for (const opened of [undefined, false, "true", 1, null]) says(frame, { t: "no-storage", opened });
    says(frame, { t: "no-storage", opened: true }, "https://elsewhere.example");
    fire("message", { source: {}, origin: AT, data: { bitlogin: "bitlogin-panel", v: 1, t: "no-storage", opened: true } });
    says(frame, { t: "no-storage", opened: true, v: 2 });
    expect(panel.open).toBe(true);
    expect(frames()).toEqual([frame]);
    expect(told).toEqual([{ open: true }]);
  });

  it("stays up when it says so while shown, and is removed, not kept, when it closes", () => {
    const frame = openCold(ROOM);
    const before = told.length;
    says(frame, { t: "gone", why: "signed-out" });
    expect(panel.open).toBe(true);
    expect(frames()).toEqual([frame]);
    expect(told.length).toBe(before);
    says(frame, { t: "close" });
    expect(panel.kept).toBe(false);
    expect(frames()).toEqual([]);
    expect(frame.heard.map((h) => h.said.t)).toEqual(["hello"]);
    // The next opening is a new frame, kept again as any other.
    const next = openCold(ROOM);
    says(next, { t: "close" });
    expect(panel.kept).toBe(true);
  });
});

describe("a panel that says it is busy stays, hidden, when its place goes", () => {
  const busy = (frame: El, on: unknown = true) => says(frame, { t: "busy", busy: on });
  const heard = (frame: El) => frame.heard.map((h) => h.said.t);

  it("isn't put away by a press beside it, and has the keys again; once it is over, it is", () => {
    const frame = openCold(ROOM, "wallet");
    const beside = () => scrims()[0]!.listeners.click!.forEach((fn) => fn());
    busy(frame);
    const focused = frame.focused;
    beside();
    expect(panel.open).toBe(true);
    expect(frame.focused).toBe(focused + 1);
    busy(frame, false);
    beside();
    expect(panel.open).toBe(false);
  });

  it("isn't put away by a press beside it either while something they typed stands in it, and isn't kept for that when its place goes", () => {
    const typed = (frame: El, on: unknown = true) => says(frame, { t: "typed", typed: on });
    const beside = () => scrims()[0]!.listeners.click!.forEach((fn) => fn());
    for (const over of [(f: El) => typed(f, false), (f: El) => typed(f, "true"), (f: El) => says(f, { t: "ready" })]) {
      const frame = openCold(ROOM, "wallet");
      typed(frame);
      beside();
      expect(panel.open).toBe(true);
      over(frame);
      beside();
      expect(panel.open).toBe(false);
      panel.drop();
    }
    const frame = openCold(ROOM, "wallet");
    typed(frame);
    says(frame, { t: "close" });
    panel.placeIs(WORLD);
    expect(frames()).toEqual([]);
  });

  it("one that isn't busy is removed at once, as before: never said, said over, or said wrongly", () => {
    for (const words of [[], [true, false], ["true"], [1]]) {
      const frame = openCold(ROOM);
      for (const w of words) busy(frame, w);
      says(frame, { t: "close" });
      panel.placeIs(WORLD);
      expect(frames()).toEqual([]);
    }
  });

  it("stays where it is and is told nothing more, until it says it is over", () => {
    const frame = openCold(ROOM);
    busy(frame);
    says(frame, { t: "close" });
    panel.placeIs(WORLD);
    expect(frames()).toEqual([frame]);
    expect(boxes()[0]!.dataset.kept).toBe("");
    expect(panel.kept).toBe(false);
    // The place here now has a frame of its own, and the old one's words do nothing to it.
    const next = openCold(WORLD, "ask");
    expect(frames()).toEqual([frame, next]);
    const before = told.length;
    says(frame, { t: "close", allowed: true });
    says(frame, { t: "size", size: "tall", height: 700 });
    expect(panel.open).toBe(true);
    expect(told.length).toBe(before);
    busy(frame, false);
    expect(frames()).toEqual([next]);
    expect(heard(frame)).toEqual(["hello", "hide"]);
  });

  it("is heard while hidden too, before its place goes", () => {
    const frame = openCold(ROOM);
    says(frame, { t: "close" });
    busy(frame);
    panel.placeIs(WORLD);
    expect(frames()).toEqual([frame]);
  });

  it("goes five minutes after it was hidden, not after its place went", () => {
    const frame = openCold(ROOM);
    busy(frame);
    says(frame, { t: "close" });
    vi.advanceTimersByTime(4 * 60_000);
    panel.placeIs(WORLD);
    vi.advanceTimersByTime(59_000);
    expect(frames()).toEqual([frame]);
    vi.advanceTimersByTime(1_000);
    expect(frames()).toEqual([]);
  });

  it("goes at `gone`, and at a `ready` of its own: loaded afresh, it has nothing left to finish", () => {
    for (const word of [{ t: "gone", why: "signed-out" }, { t: "ready" }]) {
      const frame = openCold(ROOM);
      busy(frame);
      says(frame, { t: "close" });
      panel.placeIs(WORLD);
      expect(frames()).toEqual([frame]);
      says(frame, word);
      expect(frames()).toEqual([]);
      expect(heard(frame)).toEqual(["hello", "hide"]);
    }
  });

  it("is not shown again when its place comes back, and two at most stay: the oldest goes", () => {
    const old: El[] = [];
    for (let n = 0; n < 3; n++) {
      const frame = openCold(ROOM);
      busy(frame);
      says(frame, { t: "close" });
      panel.placeIs(WORLD);
      panel.placeIs(ROOM);
      old.push(frame);
    }
    expect(frames()).toEqual(old.slice(1));
  });

  it("slow to answer `show`: replaced, and left to finish only if busy", () => {
    for (const on of [true, false]) {
      const p = openCold(ROOM);
      if (on) busy(p);
      says(p, { t: "close" });
      panel.show(ROOM, "wallet", null);
      vi.advanceTimersByTime(1_500);
      expect(frames().includes(p)).toBe(on);
      expect(frames().length).toBe(on ? 2 : 1);
      expect(boxes().filter((b) => b.dataset.kept === undefined).length).toBe(1);
      // A page of its own for the next: this one keeps no frame again once `show` went unanswered.
      fire("pagehide");
      expect(frames()).toEqual([]);
      listeners = {};
      panel = createPanel({ at: AT, told: () => {} });
    }
  });

  it("believes it only from its own frame at the sign-in address", () => {
    const frame = openCold(ROOM);
    says(frame, { t: "busy", busy: true }, "https://elsewhere.example");
    says(frame, { t: "busy", busy: true, v: 2 });
    fire("message", { source: {}, origin: AT, data: { bitlogin: "bitlogin-panel", v: 1, t: "busy", busy: true } });
    says(frame, { t: "close" });
    panel.placeIs(WORLD);
    expect(frames()).toEqual([]);
  });
});
