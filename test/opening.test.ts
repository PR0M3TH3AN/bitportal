import { describe, expect, it } from "vitest";
import { failedWords, keepSince, openingOf, openingWords, takeSince } from "../src/opening/words.js";

const HERE = "https://portal.bitblocks.network/shell/";
const node = async (at: string): Promise<string> => {
  const fs = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  return fs.readFileSync(new URL(`../${at}`, import.meta.url), "utf8");
};
const store = (): Storage => {
  const kept = new Map<string, string>();
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) } as unknown as Storage;
};

describe("what is said while a place opens", () => {
  it("names this site's own places, and says no room's name from a link", () => {
    expect(openingWords(openingOf("/walk/cyberspace/", HERE))).toBe("Opening Cyberspace…");
    expect(openingWords(openingOf("/walk/cyberspace/?plain=0#x", HERE))).toBe("Opening Cyberspace…");
    expect(openingWords(openingOf("/walk/", HERE))).toBe("Opening your room…");
    expect(openingWords(openingOf("/walk/#room=Free_sats_here", HERE))).toBe("Opening the room…");
    expect(openingWords(openingOf("/go/#dest=x", HERE))).toBe("Opening…");
    expect(openingWords(openingOf("https://[", HERE))).toBe("Opening…");
  });
  it("says someone else's world by its whole address, and its name only from the door gone through, in one line", () => {
    expect(openingOf("https://forge.bitblocks.network/x", HERE)).toEqual({ name: "a world", address: "forge.bitblocks.network", own: false });
    const long = `${"bitportal-".repeat(6)}.example`;
    expect(openingOf(`https://${long}/`, HERE).address).toBe(long);
    // Its address handed on as its name is still no name, however long.
    expect(openingOf(`https://${long}/`, HERE, long)).toEqual({ name: "a world", address: long, own: false });
    const named = openingOf("https://moss.example/", HERE, ` Moss\n\u202eHollow ${"x".repeat(90)}`);
    expect(named.name).toHaveLength(60);
    expect(named.name.startsWith("Moss Hollow x")).toBe(true);
    expect(named.address).toBe("moss.example");
  });
  it("says a file that didn't come in the place's own name", () => {
    expect(failedWords({ name: "Cyberspace" })).toBe("Cyberspace didn't load. Check your connection.");
    expect(failedWords({ name: "your room" })).toBe("Your room didn't load. Check your connection.");
    expect(failedWords({ name: "" })).toBe("This didn't load. Check your connection.");
    expect(failedWords({ name: "Cyberspace" }, "fault")).toBe("Cyberspace didn't open. Try again.");
  });
});

describe("the seconds, handed from page to page", () => {
  it("are read once, and only where they can be this visit's", () => {
    const s = store();
    keepSince({ at: 1000.4, said: true }, () => s);
    expect(takeSince(7000, () => s)).toEqual({ at: 1000, said: true });
    expect(takeSince(7000, () => s)).toBeNull();
    keepSince({ at: 1000, said: false }, () => s);
    expect(takeSince(62_000, () => s)).toBeNull();
    keepSince({ at: 9000, said: false }, () => s);
    expect(takeSince(7000, () => s)).toBeNull();
    for (const bad of ["{", "7", '["x",true]']) {
      s.setItem("bitportal:opening", bad);
      expect(takeSince(7000, () => s)).toBeNull();
    }
  });
});

describe("the page's own part of it", () => {
  it("stands in all three pages, before any of their code, and says the agreed words", async () => {
    const build = await node("scripts/build.mjs");
    expect(build.match(/withOpening\(/g)).toHaveLength(3);
    for (const page of ["src/walk/index.html", "src/shell/index.html"]) {
      const html = await node(page);
      expect(html.indexOf("<!-- opening -->")).toBeLessThan(html.indexOf('type="module"'));
      expect(html.indexOf('href="/opening.js"')).toBeLessThan(html.indexOf('href="/bitportal.css"'));
    }
    const part = await node("scripts/opening.mjs");
    for (const words of [
      "3D worlds you walk into, right in your browser. No app, no account.",
      "Still loading. The first visit takes longest.",
      "Your connection seems slow. Still loading.",
      "Drag to look. Tap the floor to walk. Tap a door to walk to it, and again to go in.",
    ]) expect(part).toContain(words);
    // Nothing inline: the pages' rules allow neither a script nor a style of their own.
    expect(part).not.toMatch(/style=|<style|<script>/);
  });
  it("sets no text as page code, and goes wherever the walk's page is ready or has failed", async () => {
    expect(await node("src/opening/opening.ts")).not.toMatch(/innerHTML|insertAdjacent|document\.write/);
    const walk = await node("src/walk/main.ts");
    // A fault while the place is built is said, and stays a fault for the log.
    expect(walk).toMatch(/void start\(\)\.catch\(\(e\) => \{\n  openingFault\(\);[^}]*throw e;/);
    expect(walk.match(/openingDone\(\);/g)!.length).toBeGreaterThanOrEqual(5);
  });
});
