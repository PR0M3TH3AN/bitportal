import { describe, expect, it } from "vitest";

// The kit's early listener (kit 0.159.1): first in the head of the pages a headset visitor arrives at, before any
// module, so a session the browser grants before those modules have loaded is still heard (README, "Arriving in VR
// at once").
// Node's fs, as test/policy.test.ts takes it: this project has no Node types.
const fs = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL): Uint8Array & { toString(): string } };
const bytes = (f: string) => fs.readFileSync(new URL(`../${f}`, import.meta.url));
const read = (f: string) => new TextDecoder().decode(bytes(f));
const sha256 = async (b: ArrayLike<number>) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array(b)))].map((x) => x.toString(16).padStart(2, "0")).join("");

describe("the kit's early listener", () => {
  for (const page of ["src/walk/index.html", "src/go/index.html"]) {
    it(`is the first script in ${page}'s head, a plain one before any module`, () => {
      const html = read(page);
      const head = html.slice(0, html.indexOf("</head>"));
      const scripts = [...html.matchAll(/<script\b[^>]*>/g)].map((m) => m[0]);
      expect(scripts[0]).toBe('<script src="/early.js">');
      expect(head).toContain(scripts[0]);
      expect(html.indexOf(scripts[0])).toBeLessThan(html.indexOf('type="module"'));
      // Right after the charset and the page's width, which are lines of the page itself: nothing before it could be slow
      // to come. The width stands first, or a phone lays the page out as a computer's until this script is here.
      expect(head).toMatch(/<meta charset="utf-8">\n(<!--[^\n]*-->\n)?<meta name="viewport" content="width=device-width, initial-scale=1">\n(<!--[^\n]*-->\n)?<script src="\/early\.js"><\/script>\n/);
    });
  }

  it("is the kit's own, vendored and recorded, and copied to the site's root", async () => {
    const file = bytes("vendor/nswp/sdk/early.js");
    const recorded = JSON.parse(read("vendor/integrity.json")).packages["@nswp/core"].files["sdk/early.js"];
    expect(await sha256(file)).toBe(recorded);
    expect(read("vendor/nswp/sdk/early.js")).toContain('addEventListener("sessiongranted"');
    expect(read("vendor/nswp/sdk/early.js")).not.toMatch(/\bimport\b|\bexport\b/);
    expect(read("scripts/vendor.mjs")).toContain('cpSync(join(repo, "packages", "sdk", "assets", "early.js"), join(out, "sdk", "early.js"));');
    expect(read("scripts/build.mjs")).toContain('cpSync(join(root, "vendor/nswp/sdk/early.js"), join(out, "early.js"));');
  });

  it("runs under the pages' own rules: script-src 'self', with nothing that would stop a file from it", () => {
    const build = read("scripts/build.mjs");
    expect(build).toContain(`"script-src 'self'"`);
    expect(build).not.toContain("strict-dynamic");
    // Asked for each time, like the pages: the root's no-cache rule covers /early.js.
    expect(build).toContain('{ source: "/((?!fonts/|previews/|chunks/).*)", headers: [{ key: "Cache-Control", value: "no-cache" }] }');
  });
});
