import { describe, expect, it, vi } from "vitest";
import { lettersHere, ONLY_IN_THE_WHOLE } from "../src/shared/letters.js";

type Fs = { readFileSync(p: URL, e?: string): string & { length: number }; readdirSync(p: URL, o: { recursive: boolean }): string[]; statSync(p: URL): { size: number } };
const fs = async (): Promise<Fs> => (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as Fs;
const at = (path: string): URL => new URL(`../${path}`, import.meta.url);
type Cut = Record<string, { whole: string; here: string[]; onlyInTheWhole: string[] }>;
const cuts = async (): Promise<Cut> => JSON.parse((await fs()).readFileSync(at("scripts/letters.json"), "utf8")) as Cut;
const inside = (ranges: string[]) => {
  const spans = ranges.map((r) => r.slice(2).split("-").map((h) => parseInt(h, 16)));
  return (c: string): boolean => spans.some(([a, b]) => c.codePointAt(0)! >= a! && c.codePointAt(0)! <= (b ?? a!));
};

describe("the site's letters, cut to what nearly every page needs", () => {
  it("are at most 90 KB for a first visit", async () => {
    const { statSync } = await fs();
    const kb = Object.keys(await cuts()).reduce((sum, f) => sum + statSync(at(`public/fonts/${f}`)).size, 0) / 1024;
    expect(kb, "The letters every first visit waits for are over 90 KB. Cut them again to fewer (scripts/cut-letters.py), or leave the new ones to the whole files; on a slow phone line 195 KB are a second.").toBeLessThanOrEqual(90);
  });
  it("name in the style exactly the letters that are only in the whole files", async () => {
    const css = (await fs()).readFileSync(at("public/bitportal.css"), "utf8");
    for (const [file, cut] of Object.entries(await cuts())) {
      expect(css).toContain(`url("/fonts/${file}")`);
      const face = css.slice(css.indexOf(`url("/fonts/${cut.whole}")`));
      expect(/unicode-range: ([^;]+);/.exec(face.slice(0, face.indexOf("}")))?.[1]?.split(", ")).toEqual(cut.onlyInTheWhole);
      // And the signs drawn by hand go by the same letters.
      const only = inside(cut.onlyInTheWhole);
      for (let n = 0x20; n < 0x3000; n++) expect(ONLY_IN_THE_WHOLE.test(String.fromCharCode(n)), n.toString(16)).toBe(only(String.fromCharCode(n)));
      // As the fonts' licence asks of a changed file (2 c).
      expect(file).toContain("derivative");
    }
  });
  it("hold accents, quotation marks and dashes", async () => {
    for (const cut of Object.values(await cuts())) for (const c of "éüłşŞğıİőžčřđþßæøåñçȘț“”‘’„«»–—…•€™·×") {
      const known = inside([...cut.here, ...cut.onlyInTheWhole]);
      if (known(c)) expect(inside(cut.here)(c), c).toBe(true);
    }
  });
  it("hold every letter of our own words, and of the names in the built-in list of worlds", async () => {
    const { readFileSync, readdirSync } = await fs();
    const files = readdirSync(at("src/"), { recursive: true }).filter((f) => /\.(ts|html|json)$/.test(f));
    const only = Object.values(await cuts()).map((c) => inside(c.onlyInTheWhole));
    const outside: string[] = [];
    for (const f of files) {
      // Our words, not our comments: a comment may name any letter.
      const text = readFileSync(at(`src/${f}`), "utf8").replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$|<!--[\s\S]*?-->/gm, "");
      for (const c of text) if (c > "\u007f" && only.some((is) => is(c))) outside.push(`${f}: ${c}`);
    }
    expect(outside, "These letters are only in the whole files, so a page that shows them downloads 203 KB more").toEqual([]);
  });
});

describe("letters on a sign drawn by hand", () => {
  const fonts = (has: () => boolean) => {
    const come: (() => void)[] = [];
    const fail: (() => void)[] = [];
    return { come, fail, check: vi.fn(has), load: vi.fn(() => new Promise<FontFace[]>((ok, no) => (come.push(() => ok([])), fail.push(() => no(new Error("gone")))))) };
  };
  it("are drawn at once where they are here", () => {
    const f = fonts(() => true);
    expect(lettersHere("700 76px X", "Moss", () => {}, f)).toBe(true);
    expect(f.load).not.toHaveBeenCalled();
  });
  it("are asked for where they aren't, and the sign is drawn again once", async () => {
    const f = fonts(() => false);
    const again = vi.fn();
    expect(lettersHere("700 76px X", "Ελλάδα", again, f)).toBe(false);
    expect(f.load).toHaveBeenCalledWith("700 76px X", "Ελλάδα");
    expect(again).not.toHaveBeenCalled();
    f.come[0]!();
    await vi.waitFor(() => expect(again).toHaveBeenCalledTimes(1));
    expect(lettersHere("700 76px X", "Ελλάδα", again, f)).toBe(true);
  });
  it("are asked for in the whole file even where the small one was waited for first", async () => {
    let small = false;
    let whole = false;
    const come: (() => void)[] = [];
    const f = { check: (_: string, text = " ") => ([...text].every((c) => (ONLY_IN_THE_WHOLE.test(c) ? whole : small))), load: vi.fn(() => new Promise<FontFace[]>((ok) => come.push(() => ok([])))) };
    const moss = vi.fn();
    const hellas = vi.fn();
    expect(lettersHere("700 76px X", "Moss", moss, f)).toBe(false);
    small = true;
    come[0]!();
    await vi.waitFor(() => expect(moss).toHaveBeenCalledTimes(1));
    expect(lettersHere("700 76px X", "Moss", moss, f)).toBe(true);
    expect(lettersHere("700 76px X", "Ελλάδα", hellas, f)).toBe(false);
    expect(f.load).toHaveBeenLastCalledWith("700 76px X", "Ελλάδα");
    expect(hellas).not.toHaveBeenCalled();
    whole = true;
    come[1]!();
    await vi.waitFor(() => expect(hellas).toHaveBeenCalledTimes(1));
    expect(lettersHere("700 76px X", "Ελλάδα", hellas, f)).toBe(true);
  });
  it("don't leave the sign empty where they can't be had, or not in good time", async () => {
    const gone = fonts(() => false);
    const again = vi.fn();
    lettersHere("700 76px X", "Ω", again, gone);
    gone.fail[0]!();
    await vi.waitFor(() => expect(again).toHaveBeenCalledTimes(1));
    vi.useFakeTimers();
    const slow = fonts(() => false);
    const late = vi.fn();
    lettersHere("700 76px X", "Ω", late, slow);
    vi.advanceTimersByTime(3000);
    expect(late).toHaveBeenCalledTimes(1);
    expect(lettersHere("700 76px X", "Ω", late, slow)).toBe(true);
    vi.useRealTimers();
  });
});
