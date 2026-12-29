import { afterEach, beforeEach, expect, it } from "vitest";

/** A release keeps the scripts of the releases before it, so a tab that was open finds its own (scripts/keep-chunks.mjs). */
type Fs = { mkdtempSync(p: string): string; mkdirSync(p: string, o: object): void; writeFileSync(p: string, t: string): void; readFileSync(p: string, e: string): string; readdirSync(p: string): string[]; rmSync(p: string, o: object): void };
const node = async <T>(name: string): Promise<T> => (await import(/* @vite-ignore */ ["node", name].join(":"))) as T;
const script = async <T>(name: string): Promise<T> => (await import(/* @vite-ignore */ ["..", "scripts", name].join("/"))) as T;
type Keep = { keepChunks(before: string, next: string, now?: number): { kept: number; bytes: number; gone: number; own: number }; KEPT_LIST: string };
type Kept = { keepForGood(dir: string, folder: string, which: (n: string) => boolean): object[]; keptForGoodFaults(dir: string): string[]; CHUNK_LICENCES: string };

const DAY = 86_400_000, NOW = Date.parse("2027-01-10T12:00:00Z");
let fs: Fs, dir: string, keep: Keep, kept: Kept;
beforeEach(async () => {
  fs = await node<Fs>("fs");
  dir = fs.mkdtempSync(`${(await node<{ tmpdir(): string }>("os")).tmpdir()}/keep-chunks-`);
  keep = await script<Keep>("keep-chunks.mjs");
  kept = await script<Kept>("kept-for-good.mjs");
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

/** A build as scripts/build.mjs leaves it: its chunks, under rules that name them. */
const build = (name: string, chunks: Record<string, string>): string => {
  const at = `${dir}/${name}`;
  fs.mkdirSync(`${at}/chunks`, { recursive: true });
  fs.writeFileSync(`${at}/index.html`, name);
  fs.writeFileSync(`${at}/nswp-build.json`, `{"build":"${name}"}`);
  for (const [file, text] of Object.entries(chunks)) fs.writeFileSync(`${at}/chunks/${file}`, text);
  fs.writeFileSync(`${at}/vercel.json`, JSON.stringify({ cleanUrls: true, headers: [
    { source: "/((?!fonts/|previews/|chunks/).*)", headers: [{ key: "Cache-Control", value: "no-cache" }] },
    ...kept.keepForGood(at, "chunks", (n) => n.endsWith(".js")),
    { source: kept.CHUNK_LICENCES, headers: [{ key: "Cache-Control", value: "no-cache" }] },
  ] }));
  return at;
};
const chunks = (at: string) => fs.readdirSync(`${at}/chunks`).sort();
const list = (at: string) => JSON.parse(fs.readFileSync(`${at}/${keep.KEPT_LIST}`, "utf8")) as Record<string, string>;
const cacheOf = (at: string, path: string) => (JSON.parse(fs.readFileSync(`${at}/vercel.json`, "utf8")) as { headers: { source: string; headers: { value: string }[] }[] }).headers.filter((r) => new RegExp(`^${r.source}$`).test(path)).map((r) => r.headers[0]?.value);

it("the new build keeps its own files, and has the old scripts beside them, asked about each time", () => {
  const a = build("a", { "chunk-AAAAAAAA.js": "one", "cyberspace-BBBBBBBB.js": "two", "chunk-SAMESAME.js": "same" });
  const b = build("b", { "chunk-CCCCCCCC.js": "new", "chunk-SAMESAME.js": "same" });
  expect(keep.keepChunks(a, b, NOW)).toEqual({ kept: 2, bytes: 6, gone: 0, own: 2 });
  expect(chunks(b)).toEqual(["chunk-AAAAAAAA.js", "chunk-CCCCCCCC.js", "chunk-SAMESAME.js", "cyberspace-BBBBBBBB.js"]);
  expect(fs.readFileSync(`${b}/chunks/cyberspace-BBBBBBBB.js`, "utf8")).toBe("two");
  expect(cacheOf(b, "/chunks/cyberspace-BBBBBBBB.js")).toEqual(["no-cache"]);
  expect(cacheOf(b, "/chunks/chunk-CCCCCCCC.js")[0]).toContain("immutable");
  expect(kept.keptForGoodFaults(b)).toEqual([]);
  // What the build says of itself is the build's own.
  expect(fs.readFileSync(`${b}/nswp-build.json`, "utf8")).toBe('{"build":"b"}');
  expect(fs.readFileSync(`${b}/index.html`, "utf8")).toBe("b");
});

it("only scripts named by what is in them: no page, licence or plain name comes along", () => {
  const a = build("a", { "chunk-AAAAAAAA.js": "one", "chunk-AAAAAAAA.js.LEGAL.txt": "words", "menu.js": "plain" });
  fs.writeFileSync(`${a}/feed-worker.js`, "old");
  const b = build("b", { "chunk-CCCCCCCC.js": "new" });
  keep.keepChunks(a, b, NOW);
  expect(chunks(b)).toEqual(["chunk-AAAAAAAA.js", "chunk-CCCCCCCC.js"]);
  expect(fs.readdirSync(b).sort()).toEqual(["chunks", "index.html", "kept-chunks.json", "nswp-build.json", "vercel.json"]);
});

it("over several releases a script stays seven days from the one that no longer had it, however old it was", () => {
  const a = build("a", { "chunk-AAAAAAAA.js": "one" });
  // The release before was live for a month: its script still has its seven days.
  const b = build("b", { "chunk-BBBBBBBB.js": "two" });
  keep.keepChunks(a, b, NOW);
  const c = build("c", { "chunk-CCCCCCCC.js": "three" });
  keep.keepChunks(b, c, NOW + 6 * DAY);
  expect(list(c)).toEqual({ "chunk-AAAAAAAA.js": new Date(NOW).toISOString(), "chunk-BBBBBBBB.js": new Date(NOW + 6 * DAY).toISOString() });
  const d = build("d", { "chunk-DDDDDDDD.js": "four" });
  expect(keep.keepChunks(c, d, NOW + 7 * DAY + 1)).toMatchObject({ kept: 2, gone: 1 });
  expect(chunks(d)).toEqual(["chunk-BBBBBBBB.js", "chunk-CCCCCCCC.js", "chunk-DDDDDDDD.js"]);
});

it("a script that comes back is the build's own again, and has its seven days anew when it next goes", () => {
  const a = build("a", { "chunk-AAAAAAAA.js": "one" });
  const b = build("b", { "chunk-BBBBBBBB.js": "two" });
  keep.keepChunks(a, b, NOW);
  const c = build("c", { "chunk-AAAAAAAA.js": "one" });
  keep.keepChunks(b, c, NOW + DAY);
  expect(list(c)).toEqual({ "chunk-BBBBBBBB.js": new Date(NOW + DAY).toISOString() });
  expect(cacheOf(c, "/chunks/chunk-AAAAAAAA.js")).toHaveLength(1);
  const d = build("d", { "chunk-DDDDDDDD.js": "four" });
  keep.keepChunks(c, d, NOW + 9 * DAY);
  expect(list(d)["chunk-AAAAAAAA.js"]).toBe(new Date(NOW + 9 * DAY).toISOString());
});

it("one name with two contents stops it, and nothing is copied", () => {
  const a = build("a", { "chunk-AAAAAAAA.js": "one", "chunk-SAMESAME.js": "this" });
  const b = build("b", { "chunk-CCCCCCCC.js": "new", "chunk-SAMESAME.js": "that" });
  expect(() => keep.keepChunks(a, b, NOW)).toThrow("One name, two files: chunk-SAMESAME.js. Nothing was copied.");
  expect(chunks(b)).toEqual(["chunk-CCCCCCCC.js", "chunk-SAMESAME.js"]);
  expect(fs.readdirSync(b)).not.toContain("kept-chunks.json");
});

it("stops for the same folder, one that isn't a build, and a build that has kept some already", () => {
  const a = build("a", { "chunk-AAAAAAAA.js": "one" });
  const b = build("b", { "chunk-BBBBBBBB.js": "two" });
  expect(() => keep.keepChunks(a, a, NOW)).toThrow("one folder");
  expect(() => keep.keepChunks(`${dir}/nowhere`, b, NOW)).toThrow("not a built BitPortal");
  keep.keepChunks(a, b, NOW);
  expect(() => keep.keepChunks(a, b, NOW)).toThrow("already");
});
