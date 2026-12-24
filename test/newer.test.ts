import { afterEach, expect, it, vi } from "vitest";
import { LOOK_MS, loadNewer, NEWER, ONCE_MS, pageBuild, servedBuild, watchBuild } from "../src/shared/newer.js";
import { keepAgain, keptAgain, MENU_AGAIN, pressToLoad, stillAgain } from "../src/agents/open-again.js";

const MIN = 60_000, ONE = "1".repeat(32), TWO = "2".repeat(32);
function page(o: { safe?: boolean; last?: number } = {}) {
  const at = { now: 100 * MIN, served: ONE, safe: o.safe ?? true };
  const reload = vi.fn(), offer = vi.fn(), served = vi.fn(async () => at.served);
  const did = () => [reload.mock.calls.length, offer.mock.calls.length];
  return { at, served, did, it: loadNewer({ mine: ONE, served, safe: () => at.safe, last: o.last ?? 0, reload, offer, now: () => at.now }) };
}
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("loads a newer version by itself as they come back, once", async () => {
  const p = page();
  p.at.now += 90 * MIN;
  await p.it.back();
  expect(p.did()).toEqual([0, 0]);
  p.at.served = TWO;
  p.at.now += LOOK_MS;
  await p.it.back();
  await p.it.back();
  expect(p.did()).toEqual([1, 0]);
});

it("knows at its first look that a version came out while it was loading", async () => {
  const p = page();
  p.at.served = TWO;
  p.at.now += 1;
  await p.it.back();
  expect(p.did()).toEqual([1, 0]);
});

it("only says so where something would be lost, and loads it once nothing would", async () => {
  const p = page({ safe: false });
  p.at.served = TWO;
  p.at.now += MIN;
  await p.it.back();
  expect(p.did()).toEqual([0, 1]);
  p.at.safe = true;
  p.at.now += 1;
  await p.it.back();
  expect(p.did()).toEqual([1, 1]);
  expect(p.served).toHaveBeenCalledTimes(1);
});

it("never loads under their hands", async () => {
  const p = page();
  p.at.served = TWO;
  p.at.now += 6 * MIN;
  p.it.touch();
  await p.it.stay();
  expect(p.did()).toEqual([0, 1]);
  p.at.now += 5 * MIN;
  await p.it.stay();
  expect(p.did()).toEqual([1, 1]);
});

it("doesn't go round and round", async () => {
  const p = page({ last: 100 * MIN - 1 });
  p.at.served = TWO;
  p.at.now += MIN;
  await p.it.back();
  expect(p.did()).toEqual([0, 1]);
  p.at.now += ONCE_MS;
  await p.it.back();
  expect(p.did()).toEqual([1, 1]);
});

it("asks once in ten minutes, and says nothing where it gets no answer or has no mark of its own", async () => {
  const p = page();
  p.at.served = "";
  for (let i = 0; i < 5; i++) await p.it.back();
  expect(p.served).toHaveBeenCalledTimes(1);
  p.at.now += LOOK_MS;
  p.served.mockRejectedValueOnce(new Error("offline"));
  await p.it.back();
  expect(p.served).toHaveBeenCalledTimes(2);
  expect(p.did()).toEqual([0, 0]);
  const found = vi.fn(), served = vi.fn(async () => TWO);
  expect(await watchBuild({ mine: "", served, found }).look()).toBe(false);
  expect([served.mock.calls.length, found.mock.calls.length]).toEqual([0, 0]);
});

it("for a page with somebody in a world: says so once, and has nothing that loads it", async () => {
  const found = vi.fn(), watch = watchBuild({ mine: ONE, served: async () => TWO, found });
  expect([await watch.look(), await watch.look()]).toEqual([true, true]);
  expect(found).toHaveBeenCalledTimes(1);
  expect(Object.keys(watch)).toEqual(["look"]);
});

it("reads both marks as the kit's stampBuild writes them, the served one never from what the browser kept", async () => {
  const { stampBuild } = await import("@nswp/core");
  const files = new Map([["a.html", "<html><head></head></html>"], ["a.js", "1"]]);
  stampBuild([...files.keys()], (n: string) => new TextEncoder().encode(files.get(n)), (n: string, data: string | Uint8Array) => void files.set(n, typeof data === "string" ? data : new TextDecoder().decode(data)));
  const content = /name="nswp-build" content="([^"]*)"/.exec(files.get("a.html")!)![1]!;
  const mine = pageBuild({ querySelector: (() => ({ content })) as unknown as Document["querySelector"] });
  const request = vi.fn(async (_path: string, _how?: RequestInit) => new Response(files.get("nswp-build.json")));
  expect(await servedBuild(request as unknown as typeof fetch)).toBe(mine);
  expect(mine).toMatch(/^[a-f0-9]{32}$/);
  expect(request.mock.calls).toEqual([["/nswp-build.json", { cache: "no-store" }]]);
  for (const no of [new Response("", { status: 404 }), new Response("<!doctype html>"), new Response('{"build":7}'), new Response("null")])
    expect(await servedBuild((async () => no) as unknown as typeof fetch)).toBe("");
});

it("brings back what was open and written, for a minute, once, and for this tab", () => {
  const kept = new Map<string, string>();
  vi.stubGlobal("sessionStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) });
  const again = { owner: "o", open: { host: "h", id: "i", wide: true }, drafts: [["h/other", "Half a thought"]] as [string, string][] };
  expect(keepAgain(again, 1000)).toBe(true);
  expect(keptAgain(2000)).toEqual({ last: 1000, again });
  expect([...kept.values()].join()).not.toMatch(/Half a thought|other/);
  expect(keptAgain(2000)).toEqual({ last: 1000 });
  keepAgain(again, 1000);
  expect(keptAgain(1000 + 2 * MIN)).toEqual({ last: 1000 });
  expect([...kept.values()].join()).not.toMatch(/Half a thought/);
  kept.clear();
  expect(keptAgain(2000)).toEqual({ last: 0 });
  vi.stubGlobal("sessionStorage", { setItem: () => { throw new Error("full"); } });
  expect(keepAgain(again)).toBe(false);
});

function line(o: { busy?: boolean; losing?: string; kept?: boolean } = {}) {
  vi.useFakeTimers();
  const at = { busy: false, losing: "", kept: true, ...o }, said: string[] = [], reload = vi.fn();
  return { at, said, reload, press: pressToLoad({ busy: () => at.busy, losing: () => at.losing, keep: () => at.kept, reload, say: (w) => void said.push(w) }) };
}
it("a press loads it at once where everything can be brought back", () => {
  const l = line();
  l.press();
  expect([l.reload.mock.calls.length, l.said]).toEqual([1, []]);
});
it("a press asks once more before something would be lost, and forgets that after a while", () => {
  for (const [o, what] of [[{ losing: "a file that isn’t sent" }, "a file that isn’t sent"], [{ kept: false }, "an unsent message"]] as const) {
    const l = line(o), asks = `You have ${what}. Press again to reload without it.`;
    l.press();
    expect([l.reload.mock.calls.length, l.said]).toEqual([0, [asks]]);
    vi.advanceTimersByTime(11_000);
    expect(l.said).toEqual([asks, NEWER]);
    l.press();
    expect(l.reload).not.toHaveBeenCalled();
    l.press();
    expect(l.reload).toHaveBeenCalledTimes(1);
  }
});
it("keeps the words only right before it goes, and asks for each thing that would be lost", () => {
  const l = line({ losing: "a file that isn’t sent", kept: false });
  l.press();
  l.press();
  expect([l.reload.mock.calls.length, l.said.map((w) => w.split(". ")[0])]).toEqual([0, ["You have a file that isn’t sent", "You have an unsent message"]]);
  l.press();
  expect(l.reload).toHaveBeenCalledTimes(1);
  const keep = vi.fn(() => true), press = pressToLoad({ busy: () => false, losing: () => "a file that isn’t sent", keep, reload: () => {}, say: () => {} });
  press();
  expect(keep).not.toHaveBeenCalled();
  press();
  expect(keep).toHaveBeenCalledTimes(1);
});
it("a press waits while something is on its way, and says when it no longer is", () => {
  const l = line({ busy: true });
  l.press();
  l.press();
  expect(l.reload).not.toHaveBeenCalled();
  vi.advanceTimersByTime(5000);
  expect(l.said.at(-1)).toMatch(/still on its way/);
  l.at.busy = false;
  vi.advanceTimersByTime(1000);
  expect(l.said.at(-1)).toBe(NEWER);
  l.press();
  expect(l.reload).toHaveBeenCalledTimes(1);
});

it("keeps the menu's thread apart from the page's, and what hasn't come back yet once more", () => {
  const kept = new Map<string, string>();
  vi.stubGlobal("sessionStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) });
  const was = { owner: "o", open: { host: "h", id: "i", wide: false }, drafts: [["h/i", "Old"], ["h/j", "Other"]] as [string, string][] };
  keepAgain(was, 1000, MENU_AGAIN);
  expect(keptAgain(2000)).toEqual({ last: 0 });
  expect(keptAgain(2000, MENU_AGAIN)).toEqual({ last: 1000, again: was });
  expect(stillAgain(was, undefined)).toEqual(was);
  expect(stillAgain(was, { owner: "o", drafts: [["h/i", "New"]] })).toEqual({ ...was, drafts: [["h/i", "New"], ["h/j", "Other"]] });
  expect(stillAgain(was, { owner: "p", drafts: [] })).toEqual({ owner: "p", drafts: [] });
});
