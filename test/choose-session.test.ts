/** The window over a world: which comment it opens for, what it says while there is nothing to choose, and its end. */
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Agents } from "../src/shared/agents.js";
import { CHOOSE, noneWords, wentTo } from "../src/shared/comment-choice-words.js";

const SITE = "https://world.example", ME = "b".repeat(64), PC = "a".repeat(64);
let me: string | null = ME, waiting: { id: string; site: string; proved: boolean; message: string }[] = [], went = new Set<string>(), busy = false, heard = new Set<() => void>(), sent: [string, string][] = [], along: string[] = [];
const changed = (): void => { for (const fn of [...heard]) fn(); };
vi.mock("../src/shared/comments-here.js", () => ({
  commentsHere: () => ({
    look() {}, desk: {
      who() {}, notice: () => "Sent", sending: () => busy, going: () => (busy ? { said: "Sending…", busy } : undefined), waiting: () => [],
      find: (id: string) => waiting.find((w) => w.id === id) ?? null, sent: (id: string) => went.has(id), fleeting: () => !me, along: (id: string) => void along.push(id),
      onChange: (fn: () => void) => (heard.add(fn), () => heard.delete(fn)),
      send: async (id: string, message: string, to: { key: string }) => { sent.push([message, to.key]); busy = true; changed(); busy = false; waiting = waiting.filter((w) => w.id !== id); went.add(id); changed(); },
    },
  }),
}));
vi.mock("../src/agents/comment-body.js", () => ({ commentBody: (w: { message: string; facts?: string[] }) => [Object.assign(new El("p"), { textContent: w.message }), facts(w.facts ?? [])], cardWords: () => null, exact: () => new El("details") }));
vi.mock("../src/agents/comment-card.js", () => ({ chatTarget: (_: unknown, host: string, session: string) => ({ key: `${host[0]}/${session}` }) }));
vi.mock("../src/shared/agents-home.js", () => ({ agentsMe: (asGuest: boolean) => (asGuest ? null : me) }));
vi.mock("../src/shared/session.js", () => ({ asks: () => ["messages"], needsAllow: () => false, knownSignedIn: () => (me ? { pubkey: me } : null), onSignedInChange: (fn: () => void) => (signs.add(fn), () => signs.delete(fn)) }));
const signs = new Set<() => void>();
let asGuest = false;
vi.mock("../src/shared/look.js", () => ({ goesAsGuest: () => asGuest }));
vi.mock("../src/shared/agent-library.js", () => ({ getSeen: () => ({}) }));

class El extends EventTarget {
  id = ""; className = ""; type = ""; textContent = ""; hidden = false; disabled = false; open = false; scrollTop = 0; onclick: (() => void) | null = null; onload: (() => void) | null = null;
  children: El[] = []; parent: El | null = null; adoptedStyleSheets = []; style = { setProperty() {} }; classes = new Set<string>();
  classList = { toggle: (c: string, on: boolean) => void (on ? this.classes.add(c) : this.classes.delete(c)) };
  constructor(readonly tag: string) { super(); }
  setAttribute(): void {}
  focus(): void { focused = this; }
  attachShadow(): El { const root = new El("root"); this.append(root); return root; }
  append(...all: El[]): void { for (const c of all) { c.parent = this; this.children.push(c); if (c.tag === "link") queueMicrotask(() => c.onload?.()); } }
  replaceChildren(...all: El[]): void { this.children = []; this.append(...all); }
  remove(): void { this.parent!.children = this.parent!.children.filter((c) => c !== this); }
  showModal(): void { this.open = true; }
  close(): void {
    if (!this.open) return;
    this.open = false;
    for (const w of watchers) if (w.on === this) queueMicrotask(() => { if (watchers.has(w)) w.fn(); });
    // As a browser does: with its next frame, and not before.
    setTimeout(() => this.dispatchEvent(new Event("close")), frameMs);
  }
  all(): El[] { return this.children.flatMap((c) => [c, ...c.all()]); }
}
const facts = (lines: string[]): El => {
  const all = Object.assign(new El("div"), { className: "comment-facts" });
  all.append(...lines.map((textContent) => Object.assign(new El("small"), { textContent })));
  return all;
};
const watchers = new Set<{ fn: () => void; on: El | null }>();
let frameMs = 0;
let focused: El | null = null, body: El, sessions: object[] = [], told: Set<() => void>, closed: boolean[] = [];
const agents = { computers: () => [{ host: { pubkey: PC, name: "laptop" }, state: { host: "laptop", sessions } }], onChange: (fn: () => void) => (told.add(fn), () => told.delete(fn)), looking() {} } as unknown as Agents;
const session = (id: string, title: string, can = ["send"]) => ({ id, title, kind: "claude", state: "idle", updated: Number(id), can });
const comment = (id: string, more = {}) => ({ id, site: SITE, proved: true, message: `Words of ${id}`, ...more });
const seen = (e: El | null): boolean => !e || (!e.hidden && seen(e.parent));
const says = (): string[] => body.all().filter((e) => seen(e) && ["p", "strong", "small", "h2"].includes(e.tag) && e.textContent).map((e) => e.textContent);
const rows = (): El[] => body.all().find((e) => e.className === "comment-choices")!.children;
async function open(id: string, more = {}) {
  const { chooseSession } = await import("../src/shell/choose-session.js");
  const c = chooseSession(id, { agents, site: SITE, closed: (s) => closed.push(s), ...more });
  await vi.advanceTimersByTimeAsync(0);
  return c;
}
beforeEach(() => {
  vi.useFakeTimers();
  asGuest = false;
  signs.clear();
  body = new El("body"); told = new Set(); heard = new Set(); closed = []; sent = []; along = []; focused = null; went = new Set(); busy = false; me = ME;
  waiting = [comment("one"), comment("two")];
  sessions = [session("1", "Lamps"), session("2", "Doors")];
  vi.stubGlobal("document", { body, createElement: (tag: string) => new El(tag) });
  watchers.clear();
  frameMs = 0;
  vi.stubGlobal("MutationObserver", class {
    readonly mine: { fn: () => void; on: El | null };
    constructor(fn: () => void) { this.mine = { fn, on: null }; }
    observe(on: El): void { this.mine.on = on; watchers.add(this.mine); }
    disconnect(): void { watchers.delete(this.mine); }
  });
  vi.stubGlobal("CSSStyleSheet", class { replaceSync(): void {} });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("shows that one comment over the sessions, and one press after a moment sends it to that one", async () => {
  await open("one");
  expect(says()).toEqual([CHOOSE.title, "Words of one", "Doors", "laptop · Claude Code · idle", "Lamps", "laptop · Claude Code · idle", CHOOSE.stays]);
  // Its details stand under the sessions.
  const order = body.all().map((e) => e.className);
  expect(order.indexOf("comment-facts")).toBeGreaterThan(order.indexOf("comment-choices"));
  rows()[1]!.onclick!();
  expect(sent).toEqual([]);
  await vi.advanceTimersByTimeAsync(650);
  expect(rows()[1]!.disabled).toBe(false);
  rows()[1]!.onclick!();
  expect(sent).toEqual([["Words of one", "a/1"]]);
  expect(says()).toEqual([CHOOSE.title, "Sent to Lamps"]);
  // The other one that waits isn't brought up: it stays for BitAgents.
  await vi.advanceTimersByTimeAsync(2000);
  expect([closed, body.children.length, told.size, heard.size]).toEqual([[true], 0, 0, 0]);
});
it("a press in the first moment, which may have been meant for the world, makes the moment start anew", async () => {
  await open("one");
  await vi.advanceTimersByTimeAsync(500);
  body.all().find((e) => e.tag === "dialog")!.dispatchEvent(new Event("pointerdown"));
  await vi.advanceTimersByTimeAsync(500);
  expect(rows()[0]!.disabled).toBe(true);
  await vi.advanceTimersByTimeAsync(200);
  expect(rows()[0]!.disabled).toBe(false);
});
it("opens with the focus on its title: a key meant for the world doesn't close it unread", async () => {
  await open("one");
  expect([focused!.tag, focused!.textContent]).toEqual(["h2", CHOOSE.title]);
});
it("closed without choosing, nothing is sent and it waits on", async () => {
  const c = await open("one");
  c!.close();
  await vi.advanceTimersByTimeAsync(0);
  expect([closed, sent, waiting.length, body.children.length]).toEqual([[false], [], 2, 0]);
});
it("closed, it is gone at once, however late the browser says so, and only once", async () => {
  frameMs = 700;
  await open("one");
  body.all().find((e) => e.tag === "dialog")!.close();
  await vi.advanceTimersByTimeAsync(0);
  expect([closed, body.children.length, told.size, watchers.size]).toEqual([[false], 0, 0, 0]);
  await vi.advanceTimersByTimeAsync(1000);
  expect(closed).toEqual([false]);
  // One that was sent is still said to have been.
  await open("two");
  await vi.advanceTimersByTimeAsync(650);
  rows()[0]!.onclick!();
  await vi.advanceTimersByTimeAsync(1600);
  expect([closed, body.children.length]).toEqual([[false, true], 0]);
});
it("closed while the comment is on its way counts as sent, not as put away", async () => {
  await open("one");
  busy = true;
  body.all().find((e) => e.tag === "dialog")!.close();
  await vi.advanceTimersByTimeAsync(0);
  expect(closed).toEqual([true]);
});
it("closed before its looks were in, it never opens", async () => {
  const { chooseSession } = await import("../src/shell/choose-session.js");
  chooseSession("one", { agents, site: SITE, closed: (s) => closed.push(s) })!.close();
  await vi.advanceTimersByTimeAsync(10);
  expect([closed, body.children.length, told.size]).toEqual([[false], 0, 0]);
});
it("opens for nothing that isn't waiting, says another site, or came without the browser's word", async () => {
  waiting = [comment("a", { site: "https://elsewhere.example" }), comment("b", { proved: false })];
  expect([await open("a"), await open("b"), await open("c")]).toEqual([null, null, null]);
  expect([body.children.length, closed]).toEqual([0, []]);
});
it("one that was sent before says so, and shows nothing to press but Close", async () => {
  waiting = [];
  went.add("one");
  await open("one");
  expect(says()).toEqual([CHOOSE.title, CHOOSE.already]);
});
it("sessions come in as their computers answer, and nothing that stands there moves", async () => {
  sessions = [];
  await open("one");
  expect(says()).toEqual([CHOOSE.title, "Words of one", CHOOSE.none, CHOOSE.waits]);
  await vi.advanceTimersByTimeAsync(5000);
  sessions = [session("1", "Lamps")];
  for (const fn of told) fn();
  // It stands where Close stood a moment ago.
  expect([rows()[0]!.disabled, says().includes(CHOOSE.stays)]).toEqual([true, true]);
  await vi.advanceTimersByTimeAsync(650);
  expect(rows()[0]!.disabled).toBe(false);
  sessions = [session("9", "Newest"), session("1", "Lamps", [])];
  for (const fn of told) fn();
  expect(rows().map((r) => r.children[0]!.textContent)).toEqual(["Lamps", "Newest"]);
  expect(rows()[0]!.children[1]!.textContent).toBe(CHOOSE.away);
});
it("a guest reads that signing in is what is missing", async () => {
  me = null;
  await open("one");
  expect(says()).toEqual([CHOOSE.title, "Words of one", CHOOSE.guest, `${CHOOSE.waits} ${CHOOSE.fleeting}`]);
});
it("nobody signed in: Sign in stands beside Close where they can be asked, and goes once they are in", async () => {
  me = null;
  let pressed = 0, can = false;
  await open("one", { signIn: () => (can ? () => void pressed++ : null) });
  const labels = () => body.all().find((e) => e.className === "comment-actions")!.children.filter((e) => seen(e)).map((e) => e.textContent);
  expect(labels()).toEqual([CHOOSE.close]);
  can = true;
  changed();
  await vi.advanceTimersByTimeAsync(700);
  expect(labels()).toEqual([CHOOSE.signIn, CHOOSE.close]);
  body.all().find((e) => e.className === "comment-step")!.onclick!();
  expect([pressed, along]).toEqual([1, ["one"]]);
  // Signed in from another page of this site meanwhile: their sessions are there, and nothing to sign in to.
  me = ME;
  changed();
  expect([labels(), rows().length]).toEqual([[CHOOSE.close], 2]);
});
it("signed in and going as a guest: that is the reason, and there is nothing to sign in to", async () => {
  asGuest = true;
  await open("one", { signIn: () => () => {} });
  expect(says()).toContain(CHOOSE.asGuest);
  expect(body.all().find((e) => e.className === "comment-step")!.hidden).toBe(true);
});
it("after a yes, it waits until this page knows who they are, and four seconds at most", async () => {
  const { signedInSoon } = await import("../src/shell/choose-session.js");
  const ends = async (): Promise<number> => { let at = -1; const from = Date.now(); void signedInSoon().then(() => (at = Date.now() - from)); await vi.advanceTimersByTimeAsync(5000); return at; };
  expect(await ends()).toBe(0);
  me = null;
  expect(await ends()).toBe(4000);
  setTimeout(() => { me = ME; for (const fn of [...signs]) fn(); }, 700);
  expect([await ends(), signs.size]).toEqual([700, 0]);
});
it("a way further stands first beside Close, once, and only where there is one", async () => {
  me = null;
  let pressed = 0, way = false;
  const { commentsHere } = await import("../src/shared/comments-here.js"), { commentSessions } = await import("../src/agents/comment-sessions.js");
  const window = commentSessions(commentsHere(), () => [], () => { throw new Error("nothing goes"); }, { none: () => CHOOSE.guest, left() {}, step: () => (way ? { label: CHOOSE.signIn, press: () => void pressed++ } : null) });
  body.append(window.element as unknown as El);
  window.open("one");
  const foot = (): El[] => body.all().find((e) => e.className === "comment-actions")!.children.filter((e) => seen(e)), labels = () => foot().map((e) => e.textContent);
  expect(labels()).toEqual([CHOOSE.close]);
  await vi.advanceTimersByTimeAsync(650);
  way = true;
  window.draw();
  // It came in where Close stood: not at once.
  expect(labels()).toEqual([CHOOSE.signIn, CHOOSE.close]);
  expect(foot()[0]!.disabled).toBe(true);
  foot()[0]!.onclick!();
  expect([pressed, along]).toEqual([0, []]);
  await vi.advanceTimersByTimeAsync(650);
  expect(foot()[0]!.disabled).toBe(false);
  foot()[0]!.onclick!();
  expect([pressed, along]).toEqual([1, ["one"]]);
  busy = true;
  window.draw();
  expect(labels()).toEqual([CHOOSE.close]);
  busy = way = false;
  window.draw();
  expect(labels()).toEqual([CHOOSE.close]);
  window.dispose();
});
it("the words of an empty list name the nearest reason", () => {
  const pc = { answered: true, silent: false };
  expect(noneWords({ signedIn: false, allowed: false, computers: [] })).toBe(CHOOSE.guest);
  expect(noneWords({ signedIn: false, asGuest: true, allowed: true, computers: [pc] })).toBe(CHOOSE.asGuest);
  expect(noneWords({ signedIn: true, allowed: false, computers: [pc] })).toBe(CHOOSE.allow);
  expect(noneWords({ signedIn: true, allowed: true, computers: [] })).toBe(CHOOSE.noComputer);
  expect(noneWords({ signedIn: true, allowed: true, computers: [{ answered: false, silent: false }, pc] })).toBe(CHOOSE.asking);
  expect(noneWords({ signedIn: true, allowed: true, computers: [pc, { answered: false, silent: true }] })).toBe(CHOOSE.none);
  expect(wentTo("Sent. Codex will only read in this chat.", "Lamps")).toBe("Sent to Lamps. Codex will only read in this chat.");
  expect([wentTo("Waiting its turn", "Lamps"), wentTo("", "Lamps"), wentTo("Already removed on another page or device", "x")]).toEqual(["Waiting its turn in Lamps", CHOOSE.gone, "Already removed on another page or device"]);
});
