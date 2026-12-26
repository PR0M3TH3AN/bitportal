import { transformSync } from "esbuild";
import { expect, it } from "vitest";

// Who decided something, and when, is a note for ourselves: it belongs in a comment. Settings once told every visitor
// "(the owner, 2026-12-03, …)". So no text in the source, and none in a page, has such a note in it.
const NOTE = /\bthe (owner|orchestrator)('s)?\b[^.]{0,30}\b20\d\d-\d\d/gi;

/** A source file as it ships: with its whitespace taken out, esbuild leaves no comment in. */
const shipped = (src: string): string => transformSync(src, { loader: "ts", legalComments: "none", charset: "utf8", minifyWhitespace: true }).code;
/** Each note in a text, with the words before it. */
const notes = (text: string): string[] => [...text.matchAll(NOTE)].map((m) => text.slice(Math.max(0, m.index - 60), m.index) + m[0]);
const noted = (src: string): string[] => notes(shipped(src));

it("finds a note in a text, and leaves one in a comment alone", () => {
  expect(noted('// the owner, 2026-12-03\nexport const a = "your room (the owner, 2026-12-03)";')).toHaveLength(1);
  expect(noted('/* the owner, 2026-12-03 */ export const a = `The site owner, ${1}`; // the owner, 2026-12-03')).toEqual([]);
});

it("no note of our own is in what a visitor can read", async () => {
  const { readdirSync, readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as {
    readdirSync(p: URL, o: { recursive: true }): string[]; readFileSync(p: URL, e: string): string };
  const src = new URL("../src/", import.meta.url), files = readdirSync(src, { recursive: true });
  const found: string[] = [];
  let read = 0;
  for (const file of files) {
    if (!/\.(ts|html)$/.test(file)) continue;
    const text = readFileSync(new URL(file, src), "utf8");
    read++;
    const seen = file.endsWith(".ts") ? noted(text) : notes(text.replace(/<!--[\s\S]*?-->/g, "").replace(/\/\*[\s\S]*?\*\//g, ""));
    found.push(...seen.map((t) => `${file}: ${t}`));
  }
  expect(read).toBeGreaterThan(100);
  expect(found).toEqual([]);
});
