import { expect, it, vi } from "vitest";
import { newer, ONCE_MS, servedVersion } from "../src/agents/newer.js";

const MIN = 60_000;
function page(o: { safe?: boolean; last?: number } = {}) {
  const at = { now: 100 * MIN, served: "one", safe: o.safe ?? true };
  const reload = vi.fn(), offer = vi.fn(), served = vi.fn(async () => at.served);
  return { at, reload, offer, served, it: newer({ served, safe: () => at.safe, last: o.last ?? 0, reload, offer, now: () => at.now }) };
}

it("loads a new version by itself as they come back, once", async () => {
  const p = page();
  p.at.now += 90 * MIN;
  await p.it.back();
  expect([p.reload.mock.calls.length, p.offer.mock.calls.length]).toEqual([0, 0]);
  p.at.served = "two";
  p.at.now += 2 * MIN;
  await p.it.back();
  await p.it.back();
  expect([p.reload.mock.calls.length, p.offer.mock.calls.length]).toEqual([1, 0]);
});

it("only says so where something would be lost, and loads it once nothing would", async () => {
  const p = page({ safe: false });
  p.at.served = "two";
  p.at.now += 2 * MIN;
  await p.it.back();
  expect([p.reload.mock.calls.length, p.offer.mock.calls.length]).toEqual([0, 1]);
  p.at.safe = true;
  p.at.now += 1;
  await p.it.back();
  expect(p.reload).toHaveBeenCalledTimes(1);
});

it("never loads under their hands", async () => {
  const p = page();
  p.at.served = "two";
  p.at.now += 6 * MIN;
  p.it.touch();
  await p.it.stay();
  expect([p.reload.mock.calls.length, p.offer.mock.calls.length]).toEqual([0, 1]);
  p.at.now += 5 * MIN;
  await p.it.stay();
  expect(p.reload).toHaveBeenCalledTimes(1);
});

it("doesn't go round and round, nor trust an answer that tells no version", async () => {
  const soon = page({ last: 100 * MIN - 1 });
  soon.at.served = "two";
  soon.at.now += 2 * MIN;
  await soon.it.back();
  expect([soon.reload.mock.calls.length, soon.offer.mock.calls.length]).toEqual([0, 1]);
  soon.at.now += ONCE_MS;
  await soon.it.back();
  expect(soon.reload).toHaveBeenCalledTimes(1);
  const silent = page();
  silent.at.served = "";
  silent.at.now += 2 * MIN;
  await silent.it.back();
  silent.served.mockRejectedValueOnce(new Error("offline"));
  silent.at.now += 2 * MIN;
  await silent.it.back();
  expect([silent.reload.mock.calls.length, silent.offer.mock.calls.length]).toEqual([0, 0]);
});

it("asks no more than once a minute", async () => {
  const p = page();
  p.at.now += 2 * MIN;
  for (let i = 0; i < 5; i++) await p.it.back();
  expect(p.served).toHaveBeenCalledTimes(2);
});

it("knows a version by the marks of its script and its styles, both or neither", async () => {
  const answer = (marks: Record<string, string | null>) => (async (path: string) =>
    new Response(null, { headers: marks[path] ? { etag: marks[path]! } : {} })) as unknown as typeof fetch;
  expect(await servedVersion(answer({ "/agents/main.js": 'W/"a"', "/agents.css": '"b"' }))).toBe('"a" "b"');
  expect(await servedVersion(answer({ "/agents/main.js": '"a"', "/agents.css": null }))).toBe("");
});
