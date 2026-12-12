import { describe, expect, it } from "vitest";

// Every browser a trial launches is sealed (trials/sealed.mjs): each `launch(`, `launchPersistentContext(` and
// `launchServer(` under trials/ names `SEALED` or `SEALED_LAUNCH`, or a `--host-resolver-rules` of its own, in the call
// itself. A page's routes stub what the page asks for, but not Chrome's own name lookups or background asks; a trial
// left unsealed could reach a real relay or site, and the owner's desktop test runner refuses it. As NSWP checks its
// own (scripts/check-trials-sealed.mjs).
const node = async () => {
  const fs = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readdirSync(p: URL): string[]; readFileSync(p: URL, e: string): string };
  return fs;
};

/** The text of a call's arguments, from the `(` at `open` to its own `)`: strings, templates and comments skipped. */
const callText = (src: string, open: number): string => {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") i = src.indexOf("\n", i) === -1 ? src.length : src.indexOf("\n", i);
    else if (c === "/" && src[i + 1] === "*") i = src.indexOf("*/", i + 2) + 1;
    else if (c === '"' || c === "'" || c === "`") {
      for (i++; i < src.length && src[i] !== c; i++) if (src[i] === "\\") i++;
    } else if (c === "(") depth++;
    else if (c === ")" && --depth === 0) return src.slice(open, i + 1);
  }
  return src.slice(open);
};

describe("trials: every browser launched is sealed (trials/sealed.mjs)", () => {
  it("names SEALED, SEALED_LAUNCH or --host-resolver-rules in each launch", async () => {
    const fs = await node();
    const dir = new URL("../trials/", import.meta.url);
    const files = fs.readdirSync(dir).filter((f) => /\.m?js$/.test(f));
    let launches = 0;
    const faults: string[] = [];
    for (const f of files) {
      const src = fs.readFileSync(new URL(f, dir), "utf8");
      for (const m of src.matchAll(/\.(launch|launchPersistentContext|launchServer)\(/g)) {
        launches++;
        if (/\bSEALED(_LAUNCH)?\b|--host-resolver-rules/.test(callText(src, m.index! + m[0].length - 1))) continue;
        faults.push(`trials/${f}:${src.slice(0, m.index).split("\n").length}`);
      }
    }
    expect(faults).toEqual([]);
    expect(launches).toBeGreaterThan(50);
  });

  it("seals by resolving no name, asking nothing in the background, and offering no mDNS names", async () => {
    const { SEALED } = (await import("../trials/sealed.mjs" as string)) as { SEALED: (...h: string[]) => string[] };
    expect(SEALED()).toEqual(["--host-resolver-rules=MAP * ~NOTFOUND", "--disable-background-networking", "--disable-features=WebRtcHideLocalIpsWithMdns"]);
    expect(SEALED("127.0.0.1")[0]).toBe("--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1");
  });
});
