import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { hashOf } from "../src/agents/attachments.js";
import { pictureType, pictureView, readBundles, unsignedFile, type Asked } from "../src/agents/pictures.js";
import { foldSteps, type AgentLine, type HostAnswer } from "../src/shared/agents.js";
import { readMessages } from "../src/shared/agents-format.js";

const id = (n: number) => n.toString(16).padStart(32, "0");
const png = (n: number, fill: number) => new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, ...Array<number>(n).fill(fill)]);

/** As much of a page as a picture's place uses. */
class El {
  children: El[] = [];
  dataset: Record<string, string> = {};
  parentNode: El | null = null;
  naturalWidth = 0; naturalHeight = 0; clientWidth = 0; clientHeight = 0;
  className = ""; textContent = ""; type = ""; title = ""; alt = ""; src = ""; decoding = "";
  isConnected = true;
  top = 0;
  /** Its list of steps is closed. The browser still gives it a size. */
  closed = false;
  onclick?: () => void;
  waits = false;
  classList = { toggle: (_: string, on: boolean) => { this.waits = on; } };
  attributes: Record<string, string> = {};
  constructor(readonly tag: string) {}
  setAttribute(k: string, v: string) { this.attributes[k] = v; }
  getAttribute(k: string) { return this.attributes[k] ?? null; }
  append(...els: El[]) { for (const e of els) { e.leave(); e.parentNode = this; this.children.push(e); } }
  replaceChildren(...els: El[]) { this.children = []; this.append(...els); }
  leave() { const p = this.parentNode; if (p) p.children = p.children.filter(c => c !== this); this.parentNode = null; }
  remove() { this.leave(); }
  replaceWith(e: El) { const p = this.parentNode!, i = p.children.indexOf(this); e.leave(); this.parentNode = null; e.parentNode = p; p.children[i] = e; }
  closest(what: string) { return what === "details:not([open])" && this.closed ? this : null; }
  getBoundingClientRect() { const h = 44; return { top: this.top, bottom: this.top + h, height: this.tag === "record" ? 600 : h, width: h }; }
  get words(): string { return this.tag === "img" ? `[${this.alt}]` : this.textContent + this.children.map(c => c.words).join("|"); }
}

/** What watches a picture's size, told by hand. */
const sizes: (() => void)[] = [];
const free = vi.fn();
let made = 0;
beforeEach(() => {
  vi.useFakeTimers();
  made = 0;
  sizes.length = 0;
  vi.stubGlobal("ResizeObserver", class { constructor(f: () => void) { sizes.push(f); } observe() {} });
  vi.stubGlobal("document", { createElement: (tag: string) => new El(tag) });
  vi.spyOn(URL, "createObjectURL").mockImplementation(() => `blob:${++made}`);
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(free);
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks(); free.mockReset(); });

/** A computer with these pictures, `each` of them in one upload. */
function computer(pictures: Map<string, Uint8Array>, each = 12) {
  const store = new Map<string, Uint8Array<ArrayBuffer>>(), asked: string[][] = [];
  const signing = { held: async () => true, allow: async () => "", sign: async (hash: string) => "signed " + hash, week: () => true };
  const ask = async (ids: string[]): Promise<HostAnswer> => {
    asked.push(ids);
    const have = ids.filter(i => pictures.has(i)), now = have.slice(0, each), gone = ids.filter(i => !pictures.has(i));
    const all = now.flatMap(i => [...pictures.get(i)!]), raw = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
    const body = new Uint8Array([...iv, ...new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new Uint8Array(all)))]);
    const hash = await hashOf(body.buffer);
    store.set(hash, body);
    let start = 0;
    const places = now.map(i => { const p = { id: i, start, length: pictures.get(i)!.length }; start += p.length; return p; });
    const bundles = now.length ? [{ hash, key: Array.from(raw, b => b.toString(16).padStart(2, "0")).join(""), size: body.length, expires: Math.floor(Date.now() / 1000) + 86400, pictures: places }] : [];
    return { answered: true, ok: true, why: "", content: { bundles, left: have.slice(each), gone } };
  };
  const request = (async (url: string) => {
    const body = store.get(url.split("/").at(-1)!)!;
    return new Response(body, { headers: { "Content-Length": String(body.length) } });
  }) as unknown as typeof fetch;
  return { asked, ask, request, store, signing };
}
/** The page's own timers run at once; the sealing and opening are real, and take the time they take. */
const real = globalThis.setTimeout;
const settle = async () => { for (let i = 0; i < 25; i++) { await vi.advanceTimersByTimeAsync(100); await new Promise<void>(r => real(r, 10)); } };
const el = (e: HTMLElement) => e as unknown as El;

it("opens what is near the view, several in one, and says so for one that is gone", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([[id(1), png(40, 1)], [id(2), png(90, 2)], [id(3), png(10, 3)]]));
  const view = pictureView(new El("record") as unknown as HTMLElement, c.ask, () => true, c.signing, c.request);
  const [a, b, gone, hidden] = [["wall.png", 1], ["floor.png", 2], ["lost.png", 9], ["step.png", 3]].map(([name, n]) => el(view.show({ id: id(n as number), name: name as string })));
  hidden!.closed = true;
  expect(a!.words).toBe("Loading wall…");
  await settle();
  expect(c.asked).toEqual([[id(1), id(2), id(9)]]);
  expect([a!.words, b!.words, gone!.words, hidden!.words]).toEqual(["[wall]", "[floor]", "lost: no longer on its computer.", "Loading step…"]);
  // The steps are opened: only then is theirs asked for.
  hidden!.closed = false;
  view.look();
  await settle();
  expect(c.asked[1]).toEqual([id(3)]);
  // The row is drawn again: from memory, at once.
  expect(el(view.show({ id: id(1), name: "wall.png" })).words).toBe("[wall]");
  await settle();
  expect(c.asked.length).toBe(2);
  view.clear();
  expect(free).toHaveBeenCalledTimes(3);
});
/** A computer that uploads only by their signature (nswp-agents D399). `file`: what it waits to send. */
function waiting(c: ReturnType<typeof computer>) {
  const calls: string[] = [], state = { held: true, allow: "", file: "" };
  let ready: HostAnswer | undefined;
  const ask = async (ids: string[], more: Asked): Promise<HostAnswer> => {
    calls.push(more.proof ?? (more.lost ? "lost " + more.lost.join() : "ask"));
    if (more.lost) ready = undefined;
    if (ready && !more.proof) return ready;
    if (more.proof === "signed " + state.file && more.proof !== "signed ") return ready = await c.ask(ids);
    state.file = calls.length.toString(16).padStart(64, "a");
    return { answered: true, ok: true, why: "", content: { bundles: [], left: ids, gone: [], sign: [{ hash: state.file, size: 5000 }] } };
  };
  const signing = { held: async () => state.held, allow: async () => { calls.push("allow"); if (!state.allow) state.held = true; return state.allow; },
    sign: async (hash: string) => "signed " + hash, week: () => true };
  return { calls, state, ask, signing };
}
it("signs for what its computer sealed, by itself where BitLogin holds their yes", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([[id(1), png(40, 1)], [id(2), png(50, 2)]])), w = waiting(c);
  const view = pictureView(new El("record") as unknown as HTMLElement, w.ask, () => true, w.signing, c.request);
  const [a, b] = [1, 2].map(n => el(view.show({ id: id(n), name: `${n}.png` })));
  await settle();
  expect([a!.words, b!.words]).toEqual(["[1]", "[2]"]);
  expect(w.calls).toEqual(["ask", "signed " + w.state.file]);
});
it("without their yes one press on Allow is for every picture, and nothing is signed before", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([[id(1), png(40, 1)], [id(2), png(50, 2)]])), w = waiting(c);
  Object.assign(w.state, { held: false, allow: "Not allowed." });
  const view = pictureView(new El("record") as unknown as HTMLElement, w.ask, () => true, w.signing, c.request);
  const [a, b] = [1, 2].map(n => el(view.show({ id: id(n), name: `${n}.png` })));
  await settle();
  expect([a!.words, b!.words]).toEqual(["1: this picture needs your yes in BitLogin.|Allow", "2: this picture needs your yes in BitLogin.|Allow"]);
  expect(w.calls).toEqual(["ask"]);
  a!.children[1]!.onclick!();
  await settle();
  expect([a!.words, b!.words]).toEqual(["1: Not allowed.|Allow", "2: this picture needs your yes in BitLogin.|Allow"]);
  expect(w.calls).toEqual(["ask", "allow"]);
  w.state.allow = "";
  a!.children[1]!.onclick!();
  await settle();
  expect([a!.words, b!.words]).toEqual(["[1]", "[2]"]);
});
it("a file the host let go is sealed and signed for again, once", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([[id(1), png(40, 1)]])), w = waiting(c);
  const first = pictureView(new El("record") as unknown as HTMLElement, w.ask, () => true, w.signing, c.request);
  first.show({ id: id(1), name: "a.png" });
  await settle();
  first.clear();
  const gone = [...c.store.keys()];
  const request = (async (url: string) => gone.includes(url.split("/").at(-1)!) ? new Response("", { status: 404 }) : c.request(url)) as unknown as typeof fetch;
  w.calls.length = 0;
  const view = pictureView(new El("record") as unknown as HTMLElement, w.ask, () => true, w.signing, request);
  const a = el(view.show({ id: id(1), name: "a.png" }));
  await settle();
  expect(a.words).toBe("[a]");
  expect(w.calls).toEqual(["ask", "lost " + gone[0], "signed " + w.state.file]);
  view.clear();
  // Never round and round.
  const none = (async () => new Response("", { status: 404 })) as unknown as typeof fetch;
  w.calls.length = 0;
  const b = el(pictureView(new El("record") as unknown as HTMLElement, w.ask, () => true, w.signing, none).show({ id: id(1), name: "a.png" }));
  await settle();
  expect(b.words).toBe("a: couldn’t be opened.|Try again");
  expect(w.calls).toHaveLength(3);
});
it("signs for one file of a size it could have asked for, and nothing else a computer names", () => {
  const hash = "a".repeat(64);
  expect(unsignedFile({ sign: [{ hash, size: 2_000_000 }] })).toBe(hash);
  for (const sign of [undefined, "x", [], [null], [{ hash, size: 2_000_001 }], [{ hash, size: 28 }], [{ hash: "/etc", size: 99 }], [{ hash, size: 99 }, { hash, size: 99 }]])
    expect(unsignedFile({ sign })).toBe("");
});
it("one the browser can't draw says so, in every place it stands, and isn't asked for again", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([[id(1), png(40, 1)]]));
  const view = pictureView(new El("record") as unknown as HTMLElement, c.ask, () => true, c.signing, c.request);
  const [a, b] = [el(view.show({ id: id(1), name: "wall.png" })), el(view.show({ id: id(1), name: "wall.png", named: true }))];
  await settle();
  expect([a.words, b.words]).toEqual(["[wall]", "[wall]"]);
  (a.children[0]!.children[0] as unknown as { onerror(): void }).onerror();
  await settle();
  expect([a.words, b.words, c.asked.length]).toEqual(["wall: can’t be shown.", "Can’t be shown.", 1]);
  expect(free).toHaveBeenCalled();
});
it("one that fits at its own size is no button, until the chat is narrower than it", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([[id(1), png(40, 1)]]));
  const view = pictureView(new El("record") as unknown as HTMLElement, c.ask, () => true, c.signing, c.request);
  const box = el(view.show({ id: id(1), name: "small.png" }));
  await settle();
  const zoom = box.children[0]!, image = zoom.children[0]!;
  const across = (n: number) => { image.clientWidth = n; image.clientHeight = n / 2; sizes.at(-1)!(); };
  image.naturalWidth = 300; image.naturalHeight = 150;
  expect(zoom.tag).toBe("button");
  across(300);
  expect(box.children).toEqual([image]);
  across(200);
  expect([box.children, zoom.children]).toEqual([[zoom], [image]]);
  // Pressed, it stands at its own size too: it stays a button, to fit it again.
  zoom.onclick!();
  across(300);
  expect(box.words).toContain("Pictures, and what opens them, are deleted after 7 days at most.");
  // A computer from before puts them up for a day: then nothing is said.
  c.signing.week = () => false;
  zoom.onclick!();
  expect(box.children).toEqual([zoom]);
  zoom.onclick!();
  expect(box.children).toEqual([zoom]);
  zoom.onclick!();
  c.signing.week = () => true;
  zoom.onclick!();
  expect(box.children[0]).toBe(zoom);
  view.clear();
});
it("under its name in a reply, the line doesn't say the name again", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map());
  const view = pictureView(new El("record") as unknown as HTMLElement, c.ask, () => true, c.signing, c.request);
  const box = el(view.show({ id: id(1), name: "lost.png", named: true }));
  expect(box.words).toBe("Loading…");
  await settle();
  expect(box.words).toBe("No longer on its computer.");
  view.clear();
});
it("far ones wait, and what didn't fit the first upload comes with the next", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([1, 2, 3, 4].map(n => [id(n), png(20, n)])), 2);
  const view = pictureView(new El("record") as unknown as HTMLElement, c.ask, () => true, c.signing, c.request);
  const far = el(view.show({ id: id(4), name: "far.png" }));
  far.top = 5000;
  await settle();
  expect(c.asked).toEqual([]);
  const near = [1, 2, 3].map(n => el(view.show({ id: id(n), name: `${n}.png` })));
  await settle();
  expect(c.asked).toEqual([[id(1), id(2), id(3), id(4)], [id(3), id(4)]]);
  expect(near.map(e => e.words)).toEqual(["[1]", "[2]", "[3]"]);
});
it("a refusal is said with its reason, once, and Try again asks again", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const c = computer(new Map([[id(1), png(20, 1)]]));
  let refuse = true, asks = 0;
  const view = pictureView(new El("record") as unknown as HTMLElement, async ids => {
    asks++;
    return refuse ? { answered: true, ok: false, why: "Today’s uploads to Blossom are used up.", content: { bundles: [], left: ids, gone: [] } } : c.ask(ids);
  }, () => true, c.signing, c.request);
  const box = el(view.show({ id: id(1), name: "wall.png" }));
  await settle();
  expect(box.children[0]!.textContent).toBe("wall: Today’s uploads to Blossom are used up.");
  view.look();
  await settle();
  expect(asks).toBe(1);
  refuse = false;
  box.children[1]!.onclick!();
  await settle();
  expect([asks, box.words]).toEqual([2, "[wall]"]);
});
it("draws only a picture, by its bytes, and nothing after the thread is left", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  expect(pictureType(new TextEncoder().encode("<svg xmlns='http://www.w3.org/2000/svg'/>"))).toBe("");
  expect(pictureType(png(3, 0))).toBe("image/png");
  const c = computer(new Map([[id(1), new TextEncoder().encode("<svg onload='bad()'></svg>")], [id(2), png(9, 1)]]));
  let here = true;
  const view = pictureView(new El("record") as unknown as HTMLElement, c.ask, () => here, c.signing, c.request);
  const bad = el(view.show({ id: id(1), name: "drawing.png" }));
  await settle();
  expect(bad.words).toBe("drawing: can’t be shown.");
  const late = el(view.show({ id: id(2), name: "late.png" }));
  here = false;
  await settle();
  expect([late.words, made]).toEqual(["Loading late…", 0]);
});
it("reads only whole places in a bundle, and a turn's pictures with its steps or the person's own words", () => {
  const b = { hash: "a".repeat(64), key: "b".repeat(64), size: 128, expires: 9, pictures: [{ id: id(1), start: 0, length: 100 }, { id: id(2), start: 50, length: 51 }, { id: "../x", start: 0, length: 1 }, null] };
  expect(readBundles({ bundles: [b, null, { hash: 1 }], left: [id(3), 4], gone: "no" })).toEqual({ bundles: [{ ...b, pictures: [b.pictures[0]] }], left: [id(3)], gone: [] });
  const session = "a1111111-1111-4111-8111-111111111111";
  const m = readMessages({ session, showsPictures: 1, turns: [{ who: "agent", words: "Done.", steps: ["Read: wall.png"], pictures: [{ id: id(1), name: "wall.png" }, { id: "/etc/passwd", name: "x" }], morePictures: 3 }, { who: "user", words: "Hi", pictures: [{ id: id(1), name: "x" }, { id: "no", name: "y" }] }, { who: "agent", words: "Hi", pictures: [{ id: id(1), name: "x" }] }] })!;
  expect(m.showsPictures).toBe(true);
  expect([m.turns[0]!.pictures, m.turns[0]!.morePictures, m.turns[1]!.pictures, m.turns[2]!.pictures]).toEqual([[{ id: id(1), name: "wall.png" }], 3, [{ id: id(1), name: "x" }], undefined]);
  const line = (n: number, more?: number): AgentLine => ({ key: String(n), who: "note", text: "", at: 1, steps: ["Read"], pictures: [{ id: id(n), name: `${n}.png` }], ...(more ? { morePictures: more } : {}) });
  expect(foldSteps([line(1, 2), line(2)])[0]).toMatchObject({ pictures: [{ id: id(1) }, { id: id(2) }], morePictures: 2 });
});
