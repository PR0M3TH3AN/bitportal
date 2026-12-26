/** Where the card for a comment stands: in the full chat, and in the menu's plain one, which has less around it. */
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Agents } from "../src/shared/agents.js";

const wrap = { id: "a1", message: "Spatial comment", proved: true, shown: 1, of: 1 };
vi.mock("../src/shared/comments-here.js", () => ({
  commentsHere: () => ({
    desk: { waiting: () => [wrap], notice: () => "", more: () => false, going: () => undefined, sending: () => false, fleeting: () => false, onChange() {}, look() {}, inRecord() {} },
    look() {}, trouble: () => "", onTrouble() {},
  }),
}));
vi.mock("../src/agents/comment-body.js", () => ({ cardWords: () => ({ title: "Comment", words: "", facts: [], ink: "" }), commentBody: () => [], exact: () => new El("details") }));

/** As much of an element as the card touches. */
class El extends EventTarget {
  id = ""; className = ""; type = ""; textContent = ""; hidden = false; disabled = false; open = false; scrollTop = 0; onclick: (() => void) | null = null;
  children: El[] = []; parentElement: El | null = null;
  constructor(readonly tag: string) { super(); }
  setAttribute(): void {}
  append(...all: El[]): void { for (const c of all) { c.parentElement = this; this.children.push(c); } }
  replaceChildren(): void { this.children = []; }
  before(...all: El[]): void { const row = this.parentElement!.children; for (const c of all) { c.parentElement?.children.splice(c.parentElement.children.indexOf(c), 1); c.parentElement = this.parentElement; row.splice(row.indexOf(this), 0, c); } }
  get nextElementSibling(): El | null { const row = this.parentElement?.children ?? []; return row[row.indexOf(this) + 1] ?? null; }
  closest(what: string): El | null { return "#" + this.id === what ? this : this.parentElement?.closest(what) ?? null; }
  close(): void { this.open = false; }
  all(): El[] { return this.children.flatMap((c) => [c, ...c.all()]); }
}
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("document", { hidden: false, addEventListener() {}, createElement: (tag: string) => new El(tag) });
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  vi.stubGlobal("ResizeObserver", class { observe(): void {} });
  vi.stubGlobal("localStorage", { getItem: () => null });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

const host = "a".repeat(64);
const agents = { computers: () => [{ host: { pubkey: host, name: "laptop" }, state: { host: "laptop", sessions: [{ id: "1", title: "Lamps", kind: "claude", state: "idle", updated: 1, can: ["send"] }] } }], session: () => undefined, lines: () => [] } as unknown as Agents;
async function placed(around: string): Promise<El[]> {
  const { cardIn } = await import("../src/agents/comment-card.js");
  const root = new El("section"), list = new El("div"), form = new El("form");
  root.id = around;
  root.append(list, form);
  cardIn(agents, form as unknown as HTMLElement, list as unknown as HTMLElement).draw("b".repeat(64), null);
  return root.all();
}

it("in the full chat its session is a button, with the line over the list and the sessions beside it", async () => {
  const all = await placed("threads");
  const to = all.find((e) => e.className === "comment-to");
  expect([to?.tag, to?.textContent]).toEqual(["button", "To: Lamps · Choose another"]);
  expect(all.find((e) => e.className === "comments-waiting")?.textContent).toBe("1 comment waiting");
  expect(all.some((e) => e.className === "comment-sessions")).toBe(true);
});
it("in the menu's plain chat, which has no place for the sessions, it stands alone and says where it goes", async () => {
  const all = await placed("");
  const to = all.find((e) => e.className === "comment-to");
  expect([to?.tag, to?.textContent]).toEqual(["small", "To: Lamps"]);
  expect(all.some((e) => e.className === "comments-waiting" || e.className === "comment-sessions")).toBe(false);
  expect(all.some((e) => e.textContent === "Send here")).toBe(true);
});
