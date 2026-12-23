import { afterEach, expect, it, vi } from "vitest";
import { LOOK_MS, loadNewer, ONCE_MS, pageBuild, servedBuild, watchBuild } from "../src/shared/newer.js";
import { keepOpen, keptOpen } from "../src/agents/open-again.js";

const MIN = 60_000, ONE = "1".repeat(32), TWO = "2".repeat(32);
function page(o: { safe?: boolean; last?: number } = {}) {
  const at = { now: 100 * MIN, served: ONE, safe: o.safe ?? true };
  const reload = vi.fn(), offer = vi.fn(), served = vi.fn(async () => at.served);
  const did = () => [reload.mock.calls.length, offer.mock.calls.length];
  return { at, served, did, it: loadNewer({ mine: ONE, served, safe: () => at.safe, last: o.last ?? 0, reload, offer, now: () => at.now }) };
}
afterEach(() => vi.unstubAllGlobals());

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

it("opens again what was open, for a minute and for this tab", () => {
  const kept = new Map<string, string>();
  vi.stubGlobal("sessionStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) });
  const open = { owner: "o", host: "h", id: "i", wide: true };
  expect(keepOpen(open, 1000)).toBe(true);
  expect(keptOpen(2000)).toEqual({ last: 1000, open });
  expect(keptOpen(1000 + 2 * MIN)).toEqual({ last: 1000 });
  kept.clear();
  expect(keptOpen(2000)).toEqual({ last: 0 });
});
