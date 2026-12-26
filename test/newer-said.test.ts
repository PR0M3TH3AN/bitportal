import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { LOOK_MS } from "../src/shared/newer.js";
import { NEWER_MORE, NEWER_SAID, sayNewer } from "../src/shared/newer-said.js";

const ONE = "a".repeat(32), TWO = "b".repeat(32);
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("document", { hidden: false, addEventListener: () => {} });
  vi.stubGlobal("addEventListener", () => {});
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("says a newer version once, by itself, with nothing loaded again", async () => {
  const say = vi.fn();
  sayNewer({ say, quiet: () => true, mine: ONE, served: async () => TWO });
  await vi.advanceTimersByTimeAsync(3 * LOOK_MS);
  expect(say.mock.calls).toEqual([[NEWER_SAID, NEWER_MORE]]);
});

it("says nothing where the site serves this version, or can't be asked", async () => {
  const say = vi.fn();
  for (const mark of [ONE, ""]) sayNewer({ say, quiet: () => true, mine: ONE, served: async () => mark });
  await vi.advanceTimersByTimeAsync(3 * LOOK_MS);
  expect(say).not.toHaveBeenCalled();
});

it("waits for a quiet moment, also where one passed while it was asking", async () => {
  const say = vi.fn();
  let quiet = false;
  const served = vi.fn(async () => { quiet = false; return TWO; });
  sayNewer({ say, quiet: () => quiet, mine: ONE, served });
  await vi.advanceTimersByTimeAsync(LOOK_MS);
  expect(served).not.toHaveBeenCalled();
  quiet = true;
  await vi.advanceTimersByTimeAsync(60_000);
  expect(served).toHaveBeenCalledTimes(1);
  expect(say).not.toHaveBeenCalled();
  quiet = true;
  await vi.advanceTimersByTimeAsync(60_000);
  expect(say).toHaveBeenCalledTimes(1);
  expect(served).toHaveBeenCalledTimes(1);
});

it("is said over somebody else's world, and over our own place only once that is newer than this page: the kit says it there", async () => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  const read = (file: string): string => readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8");
  expect(read("shell/menu.ts")).toMatch(/sayNewer\(\{.*quiet: \(\) => below\.speaks && \(below\.origin !== location\.origin \|\| ownPlaceRenewed\(o\.view\)\) && !presenting\(\)/);
  expect(read("walk/main.ts")).not.toContain("sayNewer");
  expect(read("shared/newer-said.ts")).not.toMatch(/reload\(/);
});
