import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { failedWords, openingOf, openingWords, takeSince, type OpeningWindow } from "../src/opening/words.js";
import { enterShell } from "../src/shared/enter-shell.js";
import { isCyberspace } from "../src/shared/main-place.js";
import { PLAIN_KEY } from "../src/shared/shell-way.js";
import { restoreOpening } from "../src/shell/restore-opening.js";

const base = "https://portal.test";
const writes: string[] = [];
const data = new Map<string, string>();
const storage = {
  getItem: (k: string) => data.get(k) ?? null,
  setItem: (k: string, v: string) => data.set(k, v),
  removeItem: (k: string) => data.delete(k),
};

beforeEach(() => {
  vi.useFakeTimers({ now: 120000 });
  data.clear();
  writes.length = 0;
  vi.stubGlobal("MOVED_TO", "");
  vi.stubGlobal("sessionStorage", storage);
  vi.stubGlobal("localStorage", storage);
  vi.stubGlobal("navigator", { userAgent: "" });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

/** Run the actual opening script in each document. Let timers overlap before the old document unloads. */
async function visit(path: string, parent?: OpeningWindow, missing = false, silent = false) {
  const at = new URL(path, base);
  const go: string[] = [];
  const view = {
    location: { href: at.href, origin: at.origin, pathname: at.pathname, hash: at.hash, search: at.search, replace: (s: string) => go.push(s) },
    sessionStorage: storage, postMessage: vi.fn(),
  } as unknown as OpeningWindow;
  Object.assign(view, { top: parent ?? view, parent: parent ?? view });
  const classes = new Set<string>();
  let text = "", clock = "";
  const aloud = {
    get textContent() { return text; },
    set textContent(s: string) { writes.push(s); text = s; },
  } as HTMLElement;
  const label = { textContent: "", classList: { remove() {} } };
  const part = { textContent: "", addEventListener() {} };
  const events = new Map<string, () => void>();
  const cover = {
    isConnected: true,
    querySelector: (s: string) => s === ".opening-name" ? label : part,
    classList: { add: (s: string) => classes.add(s), contains: (s: string) => classes.has(s), toggle() {} },
    style: { setProperty: (_: string, value: string) => { clock = value; } },
    addEventListener: (name: string, fn: () => void) => events.set(name, fn),
  } as unknown as HTMLElement;
  vi.stubGlobal("window", view);
  vi.stubGlobal("location", view.location);
  vi.stubGlobal("document", {
    getElementById: (id: string) => id === "opening" ? cover : silent ? null : aloud,
    querySelector: () => aloud,
  });
  vi.stubGlobal("addEventListener", (name: string, fn: () => void) => events.set(name, fn));
  if (!missing) {
    vi.resetModules();
    await import("../src/opening/opening.js");
  }
  return { view, go, aloud, cover, label, clock: () => clock, events };
}

for (const delay of [10, 300]) {
  for (const plain of ["", "?plain=0"]) {
    it(`hands on only actual speech at ${delay} ms, reset ${!!plain}`, async () => {
      const path = "/walk/cyberspace/" + plain;
      if (plain) data.set(PLAIN_KEY, "1");
      const outer = await visit(path);
      const since = outer.view.__bitportalOpening!;
      expect(since.said).toBe(false);
      vi.advanceTimersByTime(delay);
      expect(since.said).toBe(!!plain && delay > 100);
      expect(enterShell(outer.view)).toBe(true);
      expect(outer.go).toEqual(["/shell/#to=" + encodeURIComponent(path)]);
      expect(data.has(PLAIN_KEY)).toBe(false);
      const shell = await visit(outer.go[0]!);
      const child = await visit(path, shell.view);
      expect(child.go).toEqual([]);
      vi.advanceTimersByTime(200);
      expect(writes).toEqual(["Opening Cyberspace"]);
      expect(shell.view.__bitportalOpening?.said).toBe(true);
    });
  }
}

it("restores the pending clock and speaks once if the shell did not get opening.js", async () => {
  const path = "/walk/#cyberspace&q=old+dog&room=Secret";
  const outer = await visit(path);
  const at = Math.round(outer.view.__bitportalOpening!.at);
  vi.advanceTimersByTime(300);
  const shell = await visit(outer.go[0]!, undefined, true);
  shell.view.__bitportalOpening = restoreOpening(path, shell.cover, shell.aloud);
  expect(shell.view.__bitportalOpening).toEqual({ at, said: true });
  expect(shell.clock()).toBe(`${at - Date.now()}ms`);
  expect(shell.label.textContent).toBe("Opening Cyberspace…");
  expect(takeSince()).toBeNull();
  await visit(path, shell.view);
  vi.advanceTimersByTime(200);
  expect(writes).toEqual(["Opening Cyberspace"]);
});

it("leaves the child a chance if neither top page has a live region", async () => {
  const path = "/walk/?plain=0#room=Private";
  const outer = await visit(path, undefined, false, true);
  vi.advanceTimersByTime(200);
  expect(enterShell(outer.view)).toBe(true);
  const shell = await visit(outer.go[0]!, undefined, true);
  shell.view.__bitportalOpening = restoreOpening(path, shell.cover, null);
  expect(shell.view.__bitportalOpening.said).toBe(false);
  await visit(path, shell.view);
  vi.advanceTimersByTime(200);
  expect(writes).toEqual(["Opening the room"]);
});

it("does not overwrite a failed opening with a pending announcement", async () => {
  const shell = await visit("/shell/#to=" + encodeURIComponent("/walk/#q=hidden&cyberspace"));
  shell.events.get("opening-fault")!();
  vi.advanceTimersByTime(220);
  expect(writes).toEqual(["Cyberspace didn't open. Try again."]);
  expect(shell.view.__bitportalOpening?.said).toBe(false);
});

it("names the exact destination and never an invitation or search in the sign or either error", () => {
  let seed = 1024;
  const n = (max: number) => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 8) % max;
  for (let i = 0; i < 320; ++i) {
    const path = ["/walk/", "/walk", "/walk/cyberspace/", "/walk/cyberspace"][n(4)]!;
    const parts = ["q=old+dog", "room=Private", "cyberspace", "q=cyberspace", "cyberspace=1", "CYBERSPACE", "%63yberspace", ""];
    const hash = Array.from({length: n(7)}, () => parts[n(parts.length)]!);
    const url = new URL(path + "#" + hash.join("&"), base);
    const cyber = path.includes("cyberspace") || hash.includes("cyberspace");
    const name = cyber ? "Cyberspace" : hash.includes("room=Private") ? "the room" : "your room";
    const opening = openingOf(url.href, base);
    expect(isCyberspace(url)).toBe(cyber);
    expect(openingWords(opening)).toBe("Opening " + name + "…");
    const title = name[0]!.toUpperCase() + name.slice(1);
    expect(failedWords(opening)).toBe(title + " didn't load. Check your connection.");
    expect(failedWords(opening, "fault")).toBe(title + " didn't open. Try again.");
  }
  expect(openingOf("/go/#cyberspace", base).name).toBe("");
  expect(openingOf("https://elsewhere.test/walk/#cyberspace", base).name).toBe("a world");
});
