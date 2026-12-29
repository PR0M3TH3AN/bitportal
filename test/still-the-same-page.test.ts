import { expect, it } from "vitest";
import { portBelow } from "nswp-sdk/menu";
import { createControls } from "nswp-sdk/ui";
import { believed, isUp, whoseWord } from "../src/shell/whose-word.js";

/**
 * Between the room and Cyberspace no page is loaded, and the bar's keys stay where they are: the room's page says `here`
 * with `again`, and the page around passes that on only of the very document that spoke last. The port is the kit's own.
 */
type Fn = (e: unknown) => void;
const OURS = "https://ours.example";
const row = (id: string, label: string) => ({ id, label, section: "travel", hotbar: true });
const world = (...rows: object[]) => ({ nswp: "menu", world: { title: "A place", sections: [{ id: "travel", title: "Travel", rows }], bar: [], state: {} } });

const around = (mended = true) => {
  const loads = new Set<Fn>(), hears = new Set<Fn>(), told: Record<string, unknown>[] = [];
  // A port, since Node's own event takes nothing else for its source.
  const contentWindow = Object.assign(new MessageChannel().port1, { postMessage: (word: Record<string, unknown>) => void told.push(word) });
  const frame = { contentWindow, addEventListener: (_: string, fn: Fn) => loads.add(fn), removeEventListener: () => {}, focus: () => {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }) };
  let document: object | null = null, origin = "", last = "", heard = false, unproven = false;
  const whose = whoseWord(() => document);
  const below = portBelow(frame as unknown as HTMLIFrameElement, { controls: createControls({ title: "BitPortal" }), loaded: false, origin: OURS, settings: () => ({}), hear: { addEventListener: (_: string, fn: Fn) => void hears.add(fn), removeEventListener: () => {} } } as unknown as Parameters<typeof portBelow>[1]);
  const pass = (data: object) => {
    const sent = { source: contentWindow, origin, data } as unknown as MessageEvent;
    const said = data as { nswp?: string };
    const e = believed(sent, isUp({ ours: origin === OURS, stays: whose.stays(), sameSite: last === origin, awaited: false, unproven }));
    const stays = (e.data as { again?: unknown }).again === true;
    if (stays) whose.again();
    const twice = said.nswp === "here" && !stays && whose.here() && mended;
    if (said.nswp === "here") {
      // As src/shell/main.ts keeps it: the word proves the page that loaded without one, or else the load to come.
      if (unproven) unproven = false;
      else if (!stays) heard = true;
      last = origin;
    }
    for (const fn of hears) { fn(e); if (twice) fn(e); }
  };
  return {
    below, told, whose, pass,
    page(at: string) { document = at === OURS ? {} : null; origin = at; },
    load() { unproven = !heard; heard = false; whose.load(); for (const fn of loads) fn({}); },
    here(at: string, again = false) { pass({ nswp: "here", at, menu: 1, ...(again ? { again: true } : {}) }); },
    /** The time a silent page is given has run out. */
    waited() { unproven = false; },
    get proven() { return !unproven; },
    get rows() { return (below.world?.sections ?? []).flatMap((s) => s.rows.map((r) => r.label)); },
  };
};
const inTheRoom = () => {
  const f = around();
  f.page(OURS); f.here("/walk/"); f.load();
  f.pass(world(row("main", "Go to Cyberspace"), row("room-chat", "Chat")));
  expect(f.rows).toEqual(["Go to Cyberspace", "Chat"]);
  return f;
};

it("the same page at its other place keeps its menu until it describes itself anew", () => {
  const f = inTheRoom();
  f.here("/walk/cyberspace/", true);
  expect(f.rows).toEqual(["Go to Cyberspace", "Chat"]);
  f.pass(world(row("home", "Home"), row("room-chat", "Chat")));
  expect(f.rows).toEqual(["Home", "Chat"]);
});

it("and no load is waited for: the silent page after it has nothing of its menu", () => {
  const f = inTheRoom();
  f.here("/walk/cyberspace/", true);
  expect(f.whose.early).toBe(false);
  f.page("https://silent.example"); f.load();
  expect(f.below.speaks).toBe(false);
  expect(f.rows).toEqual([]);
});

it("a page of ours loaded anew that says it by mistake is a new page", () => {
  for (const early of [true, false]) {
    const f = inTheRoom();
    f.page(OURS);
    if (early) { f.here("/walk/cyberspace/", true); expect(f.rows).toEqual([]); f.load(); } else { f.load(); f.here("/walk/cyberspace/", true); }
    expect(f.rows).toEqual([]);
    expect(f.below.speaks).toBe(true);
  }
});

it("somebody else's world keeps its menu too as it moves about, while no page is on its way", () => {
  const f = around();
  f.page("https://world.example"); f.here("/"); f.load();
  f.pass(world(row("a", "Their key")));
  f.here("/other", true);
  expect(f.rows).toEqual(["Their key"]);
  f.page("https://silent.example"); f.load();
  expect([f.rows, f.proven]).toEqual([[], false]);
});

it("is believed of another site only where it spoke last, nothing is on its way and nothing loaded without a word", () => {
  const up = { ours: false, stays: false, sameSite: true, awaited: false, unproven: false };
  expect(isUp(up)).toBe(true);
  for (const no of [{ sameSite: false }, { awaited: true }, { unproven: true }]) expect(isUp({ ...up, ...no })).toBe(false);
  // Of ours only the document counts.
  expect([isUp({ ...up, ours: true }), isUp({ ...up, ours: true, stays: true, unproven: true })]).toEqual([false, true]);
});

it("a world after a silent page answers as it is asked: its menu is back, and the silent page after it is proven by nothing", () => {
  // Whether it spoke while the silent page still had its time, or after that.
  for (const late of [false, true]) {
    const f = around();
    f.page("https://silent.example"); f.load();
    if (late) f.waited();
    f.page("https://world.example"); f.here("/"); f.load();
    expect(f.rows).toEqual([]);
    f.here("/", true); f.pass(world(row("a", "Their key")));
    expect([f.rows, f.proven]).toEqual([["Their key"], true]);
    f.page("https://silent.example"); f.load();
    expect([f.rows, f.proven]).toEqual([[], false]);
  }
});

it("a press on the old bar goes to the page as the key it was, never as what stands there next", () => {
  const f = inTheRoom();
  const old = f.below.port.view().sections.flatMap((s) => s.items).find((a) => a.label === "Go to Cyberspace")!;
  f.here("/walk/cyberspace/", true);
  f.told.length = 0;
  f.below.port.run(old.id);
  expect(f.told.filter((w) => w.press)).toEqual([expect.objectContaining({ press: "main" })]);
  // And the page itself runs no row that isn't there any more.
  const controls = createControls({ title: "Cyberspace" });
  let went = 0;
  controls.add({ id: "main", section: "travel", icon: "door", label: "Go to Cyberspace", hidden: () => true, act: () => void went++ });
  expect(controls.run("main")).toBe(false);
  expect(went).toBe(0);
});

/**
 * A kit to come (NSWP 2711) asks whoever is in the frame, after a load at which it let go of the place: `here` with `ask`.
 * The page says `here` again, with `again`, and describes itself whole. Of our own page the word is passed on as it is,
 * to a port that has forgotten its rows: it must take it as a new place's. Said once here, not twice, so that it lets go.
 */
it("a page of ours that answers when it is asked again gets its bar back whole, and leaves nothing over the next", () => {
  const rows = world(row("home", "Home"), row("room-chat", "Chat"));
  const f = around(false);
  f.page(OURS); f.load();
  f.page(OURS); f.here("/walk/cyberspace/"); f.pass(rows);
  expect(f.rows).toEqual(["Home", "Chat"]);
  f.load();
  expect([f.below.speaks, f.rows]).toEqual([false, []]);
  // The answer: believed of us, since it is the document that spoke last.
  expect(f.whose.stays()).toBe(true);
  f.here("/walk/cyberspace/", true); f.pass(rows);
  expect([f.below.speaks, f.rows]).toEqual([true, ["Home", "Chat"]]);
  // Then as ever: to the room with the bar still, and nothing of it over a silent page.
  f.here("/walk/", true);
  expect(f.rows).toEqual(["Home", "Chat"]);
  f.page("https://silent.example"); f.load();
  expect([f.below.speaks, f.rows]).toEqual([false, []]);
});
