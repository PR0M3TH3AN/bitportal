import { describe, expect, it } from "vitest";
import { SEARCH_MOST, searchFromHash, searchText } from "../src/shared/search-arrival.js";

/**
 * `/walk/cyberspace/#q=<text>`: anyone can write the link, so what it says is only ever text for the search box
 * (src/shared/search-arrival.ts). These hold the parse; trials/search-on-arrival.mjs tries the arrival in a browser.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("a search asked for by the link they came by", () => {
  it("is nothing where there is nothing: no q, an empty q, only spaces", () => {
    for (const hash of ["", "#", "#q", "#q=", "#q=%20%20", "#q=+++", "#cyberspace", "#back&xr=1"]) expect(searchFromHash(hash).text, hash).toBeNull();
    expect(searchText(undefined)).toBeNull();
    expect(searchText(null)).toBeNull();
    expect(searchText("")).toBeNull();
  });

  it("reads an ordinary search as a link writes it, %20 or + for a space, any language", () => {
    expect(searchFromHash("#q=grove").text).toBe("grove");
    expect(searchFromHash("#q=quiet%20grove").text).toBe("quiet grove");
    expect(searchFromHash("#q=quiet+grove").text).toBe("quiet grove");
    expect(searchFromHash("q=%23music").text).toBe("#music");
    expect(searchFromHash(`#q=${encodeURIComponent("café über 森")}`).text).toBe("café über 森");
    expect(searchFromHash(`#q=${encodeURIComponent("50% off")}`).text).toBe("50% off");
    // The first q is the one: a second can't add to it.
    expect(searchFromHash("#q=one&q=two").text).toBe("one");
  });

  it("is at most what the search box holds, cut by characters, never halving one", () => {
    expect(SEARCH_MOST).toBe(80);
    const long = searchFromHash(`#q=${"a".repeat(500)}`).text!;
    expect(long).toBe("a".repeat(SEARCH_MOST));
    const faces = searchFromHash(`#q=${encodeURIComponent("😀".repeat(100))}`).text!;
    expect(Array.from(faces)).toHaveLength(SEARCH_MOST);
    expect(faces).toBe("😀".repeat(SEARCH_MOST));
    expect(searchFromHash(`#q=${encodeURIComponent("word ".repeat(40))}`).text!.endsWith(" ")).toBe(false);
  });

  it("takes out control and invisible formatting characters, and makes runs of space one", () => {
    expect(searchText("a\u0000b\u0007c\u001bd\u007fe\u0085f")).toBe("a b c d e f");
    expect(searchText("line one\nline two\r\n\tthree")).toBe("line one line two three");
    // Right-to-left overrides, zero-width joiners and the like can't dress the text up as something else.
    expect(searchText("abc‮gpj.exe")).toBe("abc gpj.exe");
    expect(searchText("a​b⁠c﻿d")).toBe("a b c d");
    expect(searchText("x y z")).toBe("x y z");
    expect(searchFromHash("#q=%00%01%02").text).toBeNull();
  });

  it("keeps what looks like markup, an address or a command as plain text, and a broken escape is no search", () => {
    expect(searchFromHash(`#q=${encodeURIComponent('<img src=x onerror="alert(1)">')}`).text).toBe('<img src=x onerror="alert(1)">');
    expect(searchFromHash(`#q=${encodeURIComponent("javascript:alert(1)")}`).text).toBe("javascript:alert(1)");
    expect(searchFromHash(`#q=${encodeURIComponent("https://evil.example/")}`).text).toBe("https://evil.example/");
    expect(searchFromHash("#q=%E0%A4%A").text).toBeNull();
    expect(searchFromHash("#q=%").text).toBeNull();
  });

  it("leaves every other part of the fragment as it was, and takes q off", () => {
    expect(searchFromHash("#q=grove").rest).toBe("");
    expect(searchFromHash("#cyberspace&q=grove").rest).toBe("#cyberspace");
    expect(searchFromHash("#back&q=grove&xr=1").rest).toBe("#back&xr=1");
    expect(searchFromHash("#q=%").rest).toBe("");
    expect(searchFromHash("#xr=1").rest).toBe("#xr=1");
    expect(searchFromHash("#queue=1").text).toBeNull();
    expect(searchFromHash("#queue=1").rest).toBe("#queue=1");
  });

  it("goes only into the search box, as typed, and is never drawn as markup", async () => {
    const cyber = await read("src/walk/cyberspace.ts");
    expect(cyber).toContain("state.query = deps.searching;\n    input.value = state.query;");
    const main = await read("src/walk/main.ts");
    expect(main).toContain("const arrivedSearching = searchFromHash(location.hash);");
    expect(main).toContain("let searchOnArrival = startsInCyberspace ? arrivedSearching.text : null;");
    expect(main).toContain("searching: searchOnArrival ?? back?.query ?? \"\",");
    // Used once: going into Cyberspace again later starts with nothing searched.
    expect(main).toContain("      });\n      searchOnArrival = null;");
    // Nowhere put into the page's markup.
    for (const src of [cyber, main]) expect(src).not.toMatch(/innerHTML[^;\n]*(searching|searchOnArrival|arrivedSearching)/);
  });
});
