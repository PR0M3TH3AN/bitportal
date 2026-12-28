import { describe, expect, it } from "vitest";

/**
 * The build's chunks are kept for good by a browser, and nothing else under /chunks/ is (scripts/kept-for-good.mjs;
 * the owner's yes, 2026-12-08): a file kept for good must be named by its content, or a changed one would never reach
 * a visitor who had it. The build runs this check over what it wrote and stops on any fault.
 */
type Fs = { mkdtempSync(prefix: string): string; mkdirSync(path: string): void; writeFileSync(path: string, text: string): void; readFileSync(path: URL, encoding: string): string; rmSync(path: string, how?: { recursive: boolean; force: boolean }): void };
type Path = { join(...parts: string[]): string };
const node = async <T>(name: string): Promise<T> => (await import(/* @vite-ignore */ ["node", name].join(":"))) as T;
const check = async () => (await import(/* @vite-ignore */ ["..", "scripts", "kept-for-good.mjs"].join("/"))) as { keptForGoodFaults(dir: string): string[]; keepForGood(dir: string, folder: string, which?: (name: string) => boolean): { source: string; headers: { key: string; value: string }[] }[]; CHUNK_LICENCES: string; KEPT_FOR_GOOD: string; HASHED_WORDS: string };

describe("only hashed scripts are kept for good under /chunks/", () => {
  it("passes a build whose kept scripts are hashed, and names each one that is not, or that no rule covers", async () => {
    const fs = await node<Fs>("fs");
    const path = await node<Path>("path");
    const os = await node<{ tmpdir(): string }>("os");
    const { keptForGoodFaults, CHUNK_LICENCES, KEPT_FOR_GOOD, HASHED_WORDS } = await check();
      const unhashed = (p: string) => `${p} is kept for good with no content hash in its name (${HASHED_WORDS})`;
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kept-for-good-"));
    try {
      expect(keptForGoodFaults(dir)).toEqual(["dist/vercel.json is missing: run npm run build"]);
      const rules = [
        { source: "/((?!fonts/|previews/|chunks/).*)", headers: [{ key: "Cache-Control", value: "no-cache" }] },
        { source: "/chunks/(.*)\\.js", headers: [{ key: "Cache-Control", value: KEPT_FOR_GOOD }] },
        { source: CHUNK_LICENCES, headers: [{ key: "Cache-Control", value: "no-cache" }] },
      ];
      fs.writeFileSync(path.join(dir, "vercel.json"), JSON.stringify({ headers: rules }));
      fs.mkdirSync(path.join(dir, "chunks"));
      for (const name of ["chunk-J6NJSHS5.js", "chunk-J6NJSHS5.js.LEGAL.txt", "cyberspace-FXAZ3C3U.js", "lib-DC5U25ML.js.LEGAL.txt"]) fs.writeFileSync(path.join(dir, "chunks", name), "x");
      expect(keptForGoodFaults(dir)).toEqual([]);
      // A script with no hash in its name, kept for good: named. A file neither rule covers: named.
      fs.writeFileSync(path.join(dir, "chunks", "menu.js"), "x");
      fs.writeFileSync(path.join(dir, "chunks", "chunk-J6NJSHS5.js.map"), "x");
      expect(keptForGoodFaults(dir).sort()).toEqual(["/chunks/chunk-J6NJSHS5.js.map is under no caching rule", unhashed("/chunks/menu.js")]);
      // The fault says what was expected: a name with a hyphen before its hash looks hashed and isn't one esbuild gives.
      expect(HASHED_WORDS).toContain("/chunks/<name>-<hash>.js");
      expect(HASHED_WORDS).toContain("no hyphen");
      fs.writeFileSync(path.join(dir, "chunks", "my-entry-ABCD1234.js"), "x");
      expect(keptForGoodFaults(dir)).toContain(unhashed("/chunks/my-entry-ABCD1234.js"));
      fs.rmSync(path.join(dir, "chunks", "my-entry-ABCD1234.js"));
      fs.rmSync(path.join(dir, "chunks", "menu.js"));
      fs.rmSync(path.join(dir, "chunks", "chunk-J6NJSHS5.js.map"));
      // The licence files are never kept for good: a rule that kept all of /chunks/ for good names them.
      fs.writeFileSync(path.join(dir, "vercel.json"), JSON.stringify({ headers: [rules[0], { source: "/chunks/(.*)", headers: [{ key: "Cache-Control", value: KEPT_FOR_GOOD }] }] }));
      expect(keptForGoodFaults(dir).sort()).toEqual([unhashed("/chunks/chunk-J6NJSHS5.js.LEGAL.txt"), unhashed("/chunks/lib-DC5U25ML.js.LEGAL.txt")]);
      // And a path under two caching rules is named.
      fs.writeFileSync(path.join(dir, "vercel.json"), JSON.stringify({ headers: [...rules, { source: "/chunks/(.*)", headers: [{ key: "Cache-Control", value: "no-cache" }] }] }));
      expect(keptForGoodFaults(dir).every((f) => f.includes("under two caching rules"))).toBe(true);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("keeps the files that are in the build, by name, and none that is missing", async () => {
    const fs = await node<Fs>("fs");
    const path = await node<Path>("path");
    const os = await node<{ tmpdir(): string }>("os");
    const { keepForGood, KEPT_FOR_GOOD } = await check();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "keep-for-good-"));
    try {
      expect(keepForGood(dir, "chunks")).toEqual([]);
      fs.mkdirSync(path.join(dir, "chunks"));
      const names = Array.from({ length: 200 }, (_, i) => `chunk-${String(i).padStart(8, "A")}.js`);
      for (const name of [...names, "chunk-AAAAAAA1.js.LEGAL.txt"]) fs.writeFileSync(path.join(dir, "chunks", name), "x");
      const rules = keepForGood(dir, "chunks", (name) => name.endsWith(".js"));
      const kept = (p: string) => rules.filter((r) => new RegExp(`^${r.source}$`).test(p)).length;
      expect(names.map((n) => kept(`/chunks/${n}`))).toEqual(names.map(() => 1));
      for (const missing of ["none-ABCDEFGH.js", "chunk-AAAAAAA1.js.LEGAL.txt", "chunk-AAAAAAA1xjs", "chunk-AAAAAAA1.js/more", ""]) expect(kept(`/chunks/${missing}`), missing).toBe(0);
      expect(rules.length).toBeGreaterThan(1);
      expect(rules.every((r) => r.source.length < 1100 && r.headers[0]!.value === KEPT_FOR_GOOD)).toBe(true);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("is what the build writes and checks", async () => {
    const fs = await node<Fs>("fs");
    const build = fs.readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
    expect(build).toContain('{ source: "/((?!fonts/|previews/|chunks/).*)", headers: [{ key: "Cache-Control", value: "no-cache" }] },');
    expect(build).toContain('...keepForGood(out, "chunks", (name) => name.endsWith(".js")),');
    expect(build).toContain('...keepForGood(out, "fonts"),');
    expect(build).toContain('...keepForGood(out, "previews"),');
    // No rule of the build's keeps a whole folder: that is what kept a missing file.
    expect(build).not.toContain("immutable");
    expect(build).toContain('{ source: CHUNK_LICENCES, headers: [{ key: "Cache-Control", value: "no-cache" }] },');
    expect(build).toContain("const chunkFaults = keptForGoodFaults(out);");
    expect(build).toContain('chunkNames: "chunks/[name]-[hash]"');
    const deploy = fs.readFileSync(new URL("../scripts/deploy.mjs", import.meta.url), "utf8");
    expect(deploy.indexOf("const chunkFaults = keptForGoodFaults(dist);")).toBeGreaterThan(0);
    expect(deploy.indexOf("if (chunkFaults.length) throw new Error(")).toBeLessThan(deploy.indexOf("prebuild(dist"));
  });

  // Known here before a whole build stops on it: a script fetched only when it is needed is named after its file.
  it("fetches no file of ours later whose name the build would refuse", async () => {
    const fs = await node<Fs & { readdirSync(path: URL, how: { recursive: true }): string[] }>("fs");
    const src = new URL("../src/", import.meta.url);
    const later = fs.readdirSync(src, { recursive: true }).filter((name) => name.endsWith(".ts"))
      .flatMap((name) => [...fs.readFileSync(new URL(name, src), "utf8").matchAll(/\bimport\(\s*"(\.[^"]+)"\s*\)/g)].map((m) => `${name}: ${m[1]}`));
    expect(later.length).toBeGreaterThan(5);
    expect(later.filter((one) => !/\/[A-Za-z0-9_]+\.js$/.test(one))).toEqual([]);
  });
});
