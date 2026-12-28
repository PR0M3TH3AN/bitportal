import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Hud, UiAction } from "nswp-sdk/ui";

/** BitAgents in a menu that starts with the tab alone (src/shared/agents-later.ts). */
const m = vi.hoisted(() => ({ hosts: [] as { owner: string }[], asked: 0, signed: [] as (() => void)[] }));
vi.mock("../src/shared/session.js", () => ({ readSignedIn: async () => (m.asked++, null), onSignedInChange: (fn: () => void) => (m.signed.push(fn), () => {}) }));
vi.mock("../src/shared/agent-hosts.js", () => ({ loadAgentHosts: () => m.hosts, hostsOf: (list: { owner: string }[], me: string) => list.filter((h) => h.owner === me) }));
import { laterAgents } from "../src/shared/agents-later.js";

let heard: Map<string, () => void>, kept: Map<string, string>;
beforeEach(() => {
  heard = new Map(), kept = new Map();
  Object.assign(m, { hosts: [], asked: 0, signed: [] });
  vi.stubGlobal("addEventListener", (type: string, fn: () => void) => heard.set(type, fn));
  vi.stubGlobal("requestIdleCallback", (fn: () => void) => void setTimeout(fn));
  vi.stubGlobal("sessionStorage", { getItem: (k: string) => kept.get(k) ?? null });
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => (vi.unstubAllGlobals(), vi.restoreAllMocks()));
const soon = () => new Promise((r) => setTimeout(r, 10));

function page(o: { me?: string | null; fails?: number; quiet?: () => boolean; elsewhere?: string; presenting?: () => boolean; comesBack?: boolean } = {}) {
  const rows = new Map<string, UiAction>(), sections: string[] = [], mounted: unknown[] = [];
  let loads = 0, fails = o.fails ?? 0, looked = 0;
  /** The fewest rows the tab had at any moment: with none, the menu goes to another tab. */
  let least = Infinity;
  const count = () => { least = Math.min(least, rows.size); };
  const controls = {
    addSection: (s: { id: string }) => void sections.push(s.id),
    add: (...list: UiAction[]) => { for (const a of list) rows.set(a.id, a); count(); },
    remove: (id: string) => { rows.delete(id); count(); },
  };
  const home = { agents: { looking: () => looked++ }, allowed: () => true, again() {},
    tab: { refresh() {}, mount: (menu: unknown) => void mounted.push(menu), staying: () => ({ wasOpen: true }) } };
  const late = laterAgents({ controls: controls as never, me: () => o.me ?? null, relays: () => [], presenting: o.presenting ?? (() => false),
    ...(o.quiet ? { quiet: o.quiet } : {}), ...(o.elsewhere ? { elsewhere: o.elsewhere } : {}), ...(o.comesBack ? { comesBack: true } : {}) }, async () => {
    loads++;
    if (fails-- > 0) throw new TypeError("Failed to fetch dynamically imported module");
    return { homeAgents: (() => (controls.add({ id: "agents-sign-in", section: "agents", label: "Sign in", act() {} } as UiAction), home)) as never };
  });
  const shown = () => [...rows.values()].filter((a) => !a.hidden?.()).map((a) => (typeof a.label === "function" ? a.label() : a.label));
  return { late, rows, sections, mounted, shown, loads: () => loads, looked: () => looked, least: () => least };
}

it("starts with the tab alone, and fetches the rest once the place stands, one time", async () => {
  const p = page();
  await soon();
  expect([p.loads(), p.sections, p.shown()]).toEqual([0, ["agents"], ["Opening BitAgents…"]]);
  // Who is signed in is asked for as ever: the shell asks nowhere else.
  expect(m.asked).toBe(1);
  p.late.quietly(), p.late.quietly();
  await soon();
  expect([p.loads(), p.shown()]).toEqual([1, ["Sign in"]]);
});

it("opens at the first press: the tab fills by itself, and is never without a row", async () => {
  const p = page(), menu = {} as Hud;
  p.late.tab.mount(menu);
  const pressed = p.late.want();
  p.late.looking();
  expect(p.shown()).toEqual(["Opening BitAgents…"]);
  expect((await pressed)?.agents).toBe(p.late.agents);
  expect([p.loads(), p.shown(), p.mounted, p.least()]).toEqual([1, ["Sign in"], [menu], 1]);
  p.late.looking();
  expect(p.looked()).toBe(1);
});

it("waits for nothing where a computer of theirs is paired, now or by a sign-in later", async () => {
  m.hosts = [{ owner: "ada" }];
  const p = page({ me: "ada" });
  await soon();
  expect(p.loads()).toBe(1);
  const other = page({ me: "bob" });
  await soon();
  expect(other.loads()).toBe(0);
  m.hosts.push({ owner: "bob" });
  m.signed.at(-1)!();
  await soon();
  expect(other.loads()).toBe(1);
});

it("says so where it doesn't come, and a press, the tab opened again or the network brings it", async () => {
  for (const again of ["press", "tab", "online"] as const) {
    const p = page({ fails: 1 });
    expect(await p.late.want()).toBeNull();
    expect(p.shown()).toEqual(["BitAgents couldn’t be loaded. Check your connection, then try again.", "Try again"]);
    // Looked at for minutes, it isn't asked for each second.
    p.late.looking(), p.late.looking();
    await soon();
    expect(p.loads()).toBe(1);
    if (again === "press") void p.rows.get("agents-come")!.act();
    else if (again === "tab") void p.late.want();
    else heard.get("online")!();
    expect(p.shown()).toEqual(["Opening BitAgents…"]);
    await soon();
    expect([p.loads(), p.shown()]).toEqual([2, ["Sign in"]]);
  }
});

it("shows nothing where another menu has the tab, and says where it is in a headset", async () => {
  expect(page({ quiet: () => true }).shown()).toEqual([]);
  const p = page({ elsewhere: "It is in your room.", presenting: () => true, fails: 1 });
  expect(p.shown()).toEqual(["It is in your room."]);
  await p.late.want();
  expect(p.shown()).toEqual(["It is in your room."]);
});

it("comes at once, and tells the menu, where a chat stood open as the page loaded itself again", async () => {
  kept.set("bitportal:agents-menu-again", JSON.stringify({ at: 1, again: { owner: "ada" } }));
  const p = page({ comesBack: true }), open: unknown[] = [];
  p.late.ready(() => open.push(p.late.tab.staying()?.wasOpen));
  await soon();
  expect([p.loads(), open]).toEqual([1, [true]]);
  // Read already: only when it was stays.
  kept.set("bitportal:agents-menu-again", JSON.stringify({ at: 1 }));
  const next = page({ comesBack: true });
  await soon();
  expect(next.loads()).toBe(0);
});
