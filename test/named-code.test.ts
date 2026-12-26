import { describe, expect, it } from "vitest";
// @ts-expect-error a build script, plain JavaScript
import { loadedAtStart, nameCode } from "../scripts/named-code.mjs";

const loads = (...paths: string[]) => ({ imports: paths.map((path) => ({ path, kind: "import-statement" })) });
const outputs = {
  "dist/walk/main.js": { imports: [...loads("dist/chunks/a.js", "dist/chunks/b.js").imports, { path: "dist/chunks/later.js", kind: "dynamic-import" }, { path: "/vendor/bitlogin/x.js", kind: "import-statement", external: true }] },
  "dist/chunks/a.js": loads("dist/chunks/b.js", "dist/chunks/c.js"),
  "dist/chunks/b.js": loads("dist/chunks/a.js"),
  "dist/chunks/c.js": loads(),
  "dist/chunks/later.js": loads(),
};

describe("a page's code files, named in the page", () => {
  it("are all it loads as it starts, once each, and nothing loaded only when it is needed", () => {
    expect(loadedAtStart(outputs, "dist/walk/main.js")).toEqual(["dist/chunks/a.js", "dist/chunks/b.js", "dist/chunks/c.js"]);
    expect(() => loadedAtStart(outputs, "dist/gone.js")).toThrow(/Not built/);
  });

  it("stand right before the page's own script, with what is ahead of it still first", () => {
    const page = '<head><script src="/early.js"></script></head><body><script type="module" src="/walk/main.js"></script></body>';
    expect(nameCode(page, "/walk/main.js", ["/chunks/a.js", "/chunks/$&.js"])).toBe(
      '<head><script src="/early.js"></script></head><body><link rel="modulepreload" href="/chunks/a.js"><link rel="modulepreload" href="/chunks/$&.js"><script type="module" src="/walk/main.js"></script></body>',
    );
    expect(() => nameCode("<body></body>", "/walk/main.js", [])).toThrow(/once/);
  });
});
