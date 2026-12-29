import { afterEach, expect, it, vi } from "vitest";
import { enterShell, enterShellEarly } from "../src/shared/enter-shell.js";
import { PLAIN_KEY, shellWanted } from "../src/shared/shell-way.js";
import { takeSince } from "../src/opening/words.js";

afterEach(() => vi.unstubAllGlobals());

function page(path: string, flags: number) {
  const url = new URL(path, "https://portal.test");
  const went: string[] = [];
  const data = new Map(flags & 1 ? [[PLAIN_KEY, "1"]] : []);
  const tab = {
    location: { pathname: url.pathname, search: url.search, hash: url.hash, replace: (to: string) => went.push(to) },
    get sessionStorage() {
      if (flags & 2) throw Error("no storage");
      return {
        getItem: (k: string) => data.get(k) ?? null,
        removeItem: (k: string) => data.delete(k),
        setItem: (k: string, v: string) => data.set(k, v),
      };
    },
    get top(): unknown { return flags & 4 ? {} : this; },
    nswp: flags & 8 ? { navigate() {} } : undefined,
    __bitportalOpening: { at: 125, said: !!(flags & 16) },
  };
  return { w: tab as unknown as Window, went, data, url };
}

it("hands off before the room graph, once, with the same address, plain choice and clock as the old entry", () => {
  vi.stubGlobal("MOVED_TO", "");
  let seed = 43, early = 0;
  const random = (n: number) => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 8) % n;
  for (let i = 0; i < 512; ++i) {
    const path = ["/walk/", "/walk", "/walk/cyberspace/", "/walk/cyberspace"][random(4)]!
      + ["", "?xr=emulate", "?plain=1", "?plain=0", "?plain=1&plain=0", "?q=☀&a=%23"][random(6)]!
      + ["", "#back&xr=1", "#room=a%2Bb", "#cyberspace", "#to=//elsewhere", "#q=😃"][random(6)]!;
    const flags = i % 3 === 0 ? 0 : random(32);
    const old = page(path, flags), next = page(path, flags);
    const expected = shellWanted(old.w);
    const fast = enterShellEarly(next.w);
    if (fast) ++early;
    expect(fast).toBe(expected && !old.url.searchParams.has("plain"));
    // Even on a warm cache, when main catches up with a pending navigation.
    expect(enterShell(next.w)).toBe(expected);
    const { pathname, search, hash } = old.url;
    expect(next.went).toEqual(expected ? ["/shell/#to=" + encodeURIComponent(pathname + search + hash)] : []);
    if (expected) expect(takeSince(126, () => next.w.sessionStorage)).toEqual({ at: 125, said: !!(flags & 16) });
    expect(next.data).toEqual(old.data);
  }
  expect(early).toBeGreaterThan(60);
});

it("never takes an unrelated page or a move away from the original checks", () => {
  vi.stubGlobal("MOVED_TO", "");
  for (const path of ["/shell/", "/go/", "/walk/else/", "/walk//", "/carry/", "/"]) expect(enterShellEarly(page(path, 0).w)).toBe(false);
  vi.stubGlobal("MOVED_TO", "https://new.test");
  expect(enterShellEarly(page("/walk/", 0).w)).toBe(false);
  expect(enterShellEarly(page("/walk/cyberspace/", 0).w)).toBe(false);
});

it("runs the handoff from the existing blocking script before module requests are required", async () => {
  const { readFileSync } = await import(/* @vite-ignore */ ["node", "fs"].join(":")) as { readFileSync(path: string, encoding: string): string };
  const read = (path: string) => readFileSync(path, "utf8");
  expect(read("src/opening/opening.ts")).toMatch(/if \(enterShellEarly\(\)\) return;[\s\S]*since.said = true/);
  expect(read("scripts/build.mjs")).toMatch(/opening: join\(root, "src\/opening\/opening.ts"\).*MOVED_TO: JSON.stringify\(movedTo\)/);
  expect(read("src/walk/index.html")).toMatch(/early.js[\s\S]*<!-- opening -->[\s\S]*type="module"/);
  expect(read("src/walk/main.ts")).toMatch(/if \(handOver\(\)\) return;\s+if \(enterShell\(\)\) return;/);
});
