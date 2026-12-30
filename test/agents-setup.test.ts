import { afterEach, describe, expect, it, vi } from "vitest";
import type { Controls } from "nswp-sdk/ui";
import { headingOf, setup } from "../src/agents/setup.js";

describe("the first page of Agents", () => {
  it("is headed BitAgents until they are in, and Computers after", () => {
    for (const id of ["agents-sign-in", "agents-allow", "agents-allow-again"]) expect(headingOf([id])).toBe("BitAgents");
    expect(headingOf(["agents-pair", "agents-not-now"])).toBe("Add a computer");
    expect(headingOf(["agents-add"])).toBe("Computers");
  });
});

/** As much of a page as this list uses. */
class El {
  children: El[] = [];
  parent: El | null = null;
  dataset: Record<string, string> = {};
  textContent = ""; className = ""; value = ""; type = ""; hidden = false;
  onclick?: () => void;
  constructor(readonly tag: string) {}
  setAttribute() {}
  get firstElementChild() { return this.children[0] ?? null; }
  get nextElementSibling() { return this.parent!.children[this.parent!.children.indexOf(this) + 1] ?? null; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); this.parent = null; }
  insertBefore(el: El, next: El | null) {
    el.remove();
    this.children.splice(next ? this.children.indexOf(next) : this.children.length, 0, el);
    el.parent = this;
  }
  append(...els: El[]) { for (const el of els) this.insertBefore(el, null); }
  replaceChildren() { for (const c of [...this.children]) c.remove(); }
  querySelector(tag: string): El | null { return this.children.find((c) => c.tag === tag) ?? null; }
}
type Row = { id: string; label: string; kind?: string; tone?: string; detail?: string };

describe("the list while someone types in it", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("keeps the field, and every row that stays, as rows come, go, move and change their words", async () => {
    const page: Record<string, El> = {};
    vi.stubGlobal("document", { getElementById: (id: string) => (page[id] ??= new El("div")), createElement: (tag: string) => new El(tag) });
    let rows: Row[] = [], redraw = () => {};
    const run = vi.fn();
    const show = setup({ view: () => ({ sections: [{ id: "agents", note: "", items: rows }] }), onSay() {}, subscribe: (fn: () => void) => void (redraw = fn), run } as unknown as Controls);
    const to = async (...next: Row[]) => { rows = next; redraw(); await Promise.resolve(); };
    const field = { id: "agents-add", kind: "field", label: "Add a computer" };
    const line = (id: string, label: string) => ({ id, kind: "line", label });
    const words = () => page.actions!.children.map((c) => (c.tag === "form" ? "[field]" : c.textContent));
    rows = [line("agents-c-1", "Desk: asking…"), { id: "a", label: "A" }, { id: "b", label: "B" }, field, { id: "z", label: "Z" }];
    show(true, true);
    expect(words()).toEqual(["Desk: asking…", "A", "B", "[field]", "Z"]);
    const [desk, a, b, form, z] = page.actions!.children;
    form!.querySelector("input")!.value = "npub1half";
    const moved = vi.spyOn(form!, "remove");
    await to(line("agents-c-1", "Desk: online"), line("agents-c-2", "Attic: asking…"), { id: "b", label: "B · 1 new" }, { id: "a", label: "A" }, { id: "n", label: "N" }, field, { id: "z", label: "Z" });
    expect(words()).toEqual(["Desk: online", "Attic: asking…", "B · 1 new", "A", "N", "[field]", "Z"]);
    const now = page.actions!.children;
    expect([now[0], now[3], now[2], now[5], now[6]]).toEqual([desk, a, b, form, z]);
    // Moving it in the page would take the focus from it.
    expect(moved).not.toHaveBeenCalled();
    expect(form!.querySelector("input")!.value).toBe("npub1half");
    now[2]!.onclick!();
    expect(run).toHaveBeenCalledExactlyOnceWith("b");
    await to({ id: "z", label: "Z" });
    expect(words()).toEqual(["Z"]);
    expect(page.actions!.children[0]).toBe(z);
  });
  it("shows the few words a row has under its name, and nothing where it has none", async () => {
    const page: Record<string, El> = {};
    vi.stubGlobal("document", { getElementById: (id: string) => (page[id] ??= new El("div")), createElement: (tag: string) => new El(tag) });
    const items: Row[] = [{ id: "a", label: "Share: off", detail: "Your browser asks sites not to count you." }, { id: "b", label: "B", detail: "" }];
    setup({ view: () => ({ sections: [{ id: "agents", note: "", items }] }), onSay() {}, subscribe() {}, run() {} } as unknown as Controls)(true, true);
    expect(page.actions!.children.map((c) => [c.textContent, ...c.children.map((s) => s.tag + ": " + s.textContent)])).toEqual([["Share: off", "small: Your browser asks sites not to count you."], ["B"]]);
  });
});
