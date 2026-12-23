import { expect, it, vi } from "vitest";
import { shelfCounts, shelfKind, shelfStep } from "../src/shared/shelf-counts.js";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};
/** A stand-in for the browser's observer: `show` puts an element on screen. */
const eyes = () => {
  const all: { on: Set<Element>; show(e: Element): void }[] = [];
  class Eye {
    on = new Set<Element>();
    constructor(private fn: (e: unknown[]) => void) { all.push(this); }
    observe(e: Element) { this.on.add(e); }
    disconnect() { this.on.clear(); }
    show(e: Element) { if (this.on.has(e)) this.fn([{ isIntersecting: true, target: e }]); }
  }
  return { Eye: Eye as unknown as typeof IntersectionObserver, show: (e: Element) => all.forEach((x) => x.show(e)) };
};
const first = () => ({}) as Element;

it("says a kind and a step, and never a shelf's own name", () => {
  expect(["start", "gentle", "new", "tag-secrethobby", "plain", "yours", "list-0", "strangers", "found", "started"].map(shelfKind))
    .toEqual(["start", "gentle", "new", "tag", "other", "other", "other", "other", "other", "other"]);
  expect([1, 3, 4, 10, 11, 30, 31, 500].map(shelfStep)).toEqual(["1-3", "1-3", "4-10", "4-10", "11-30", "11-30", "over-30", "over-30"]);
});

it("counts a kind once, when it is on screen and the page has filled, with the size it had then", () => {
  const count = vi.fn();
  const { Eye, show } = eyes();
  const s = shelfCounts(count, Eye);
  const draw = (...shelves: [string, number, Element][]) => { s.clear(); for (const x of shelves) s.drawn(...x); s.watch(); };
  const [a, b, c, d, empty] = [first(), first(), first(), first(), first()];
  draw(["start", 2, a], ["tag-one", 5, b]);
  show(a);
  expect(count).not.toHaveBeenCalled();
  s.ready();
  show(a);
  show(a);
  expect(count.mock.calls).toEqual([["shelf-shown", "1-3", "start"]]);
  // Drawn again, larger: the same kind isn't counted again. Two hashtags are one kind.
  draw(["start", 40, c], ["tag-one", 5, b], ["tag-two", 12, d], ["yours", 0, empty]);
  for (const e of [c, d, b, a, empty]) show(e);
  expect(count.mock.calls).toEqual([["shelf-shown", "1-3", "start"], ["shelf-shown", "11-30", "tag"]]);
});

it("counts each pick, and nothing breaks in a browser without an observer", () => {
  const count = vi.fn();
  const s = shelfCounts(count, undefined);
  s.drawn("new", 2, first());
  s.ready();
  s.picked("tag-secrethobby", 4);
  s.picked("tag-secrethobby", 4);
  expect(count.mock.calls).toEqual([["shelf-picked", "4-10", "tag"], ["shelf-picked", "4-10", "tag"]]);
});

it("goes out only through the lobby's own choices, in words the script knows, and starts after the first notice", async () => {
  const lobby = await read("src/lobby/main.ts");
  expect(lobby).toContain('shelfCounts((name, step, kind) => countOutcome("lobby", name, step, kind))');
  expect(lobby.indexOf("await past;")).toBeGreaterThan(lobby.lastIndexOf("await refresh();"));
  const script = await read("src/shared/usage-client.js");
  for (const name of ["shelf-shown", "shelf-picked"]) {
    const words = script.slice(script.indexOf(`"${name}"`)).split("]")[0];
    for (const w of ['"1-3 4-10 11-30 over-30"', '"start gentle new tag other"']) expect(words).toContain(w);
  }
});
