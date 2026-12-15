import { describe, expect, it } from "vitest";

/**
 * The site is built here and Vercel is sent only what is published (the owner, 2026-12-15): scripts/vercel-output.mjs
 * builds dist/.vercel/output and checks it against dist/, scripts/deploy.mjs sends it with --prebuilt, and
 * scripts/compare-headers.mjs says whether the headers served are the same.
 */
type Fs = { mkdtempSync(prefix: string): string; mkdirSync(path: string, o?: { recursive: boolean }): void; writeFileSync(path: string, text: string): void; readFileSync(path: URL, encoding: string): string; rmSync(path: string, how?: { recursive: boolean; force: boolean }): void };
type Path = { join(...parts: string[]): string };
const node = async <T>(name: string): Promise<T> => (await import(/* @vite-ignore */ ["node", name].join(":"))) as T;
const script = async <T>(name: string): Promise<T> => (await import(/* @vite-ignore */ ["..", "scripts", name].join("/"))) as T;
type Route = { src?: string; handle?: string; status?: number; headers?: Record<string, string>; continue?: boolean; has?: { type: string; value: string }[] };

const vercel = {
  redirects: [{ source: "/(.*)", has: [{ type: "host", value: "old.example" }], destination: "https://new.example/$1", permanent: false }],
  headers: [
    { source: "/walk(/.*)?", headers: [{ key: "Content-Security-Policy", value: "default-src 'self'" }] },
    { source: "/((?!fonts/).*)", headers: [{ key: "Cache-Control", value: "no-cache" }] },
  ],
};
const routes: Route[] = [
  { src: "^/((?:[^/]+/)*[^/\\.]+)$", headers: { Location: "/$1/" }, status: 308 },
  { src: "^(?:/(.*))$", headers: { Location: "https://new.example/$1" }, status: 307, has: [{ type: "host", value: "old.example" }] },
  { src: "^/walk(/.*)?$", headers: { "Content-Security-Policy": "default-src 'self'" }, continue: true },
  { src: "^(?:/((?!fonts/).*))$", headers: { "Cache-Control": "no-cache" }, continue: true },
  { handle: "filesystem" },
];

describe("the output built here, checked against dist/", () => {
  it("passes an output with every file and every rule, and names each thing missing", async () => {
    const fs = await node<Fs>("fs");
    const path = await node<Path>("path");
    const os = await node<{ tmpdir(): string }>("os");
    const { outputFaults } = await script<{ outputFaults(dist: string): string[] }>("vercel-output.mjs");
    const dist = fs.mkdtempSync(path.join(os.tmpdir(), "vercel-output-"));
    try {
      fs.writeFileSync(path.join(dist, "index.html"), "x");
      fs.mkdirSync(path.join(dist, "walk"));
      fs.writeFileSync(path.join(dist, "walk", "index.html"), "x");
      fs.writeFileSync(path.join(dist, "vercel.json"), JSON.stringify(vercel));
      expect(outputFaults(dist)[0]).toMatch(/config\.json is missing: run npm run vercel-output$/);
      const out = path.join(dist, ".vercel", "output");
      fs.mkdirSync(path.join(out, "static", "walk"), { recursive: true });
      fs.writeFileSync(path.join(out, "static", "index.html"), "x");
      fs.writeFileSync(path.join(out, "config.json"), JSON.stringify({ version: 3, routes }));
      // A file of the site's not sent (vercel.json is no file of it: it becomes the routes).
      expect(outputFaults(dist)).toEqual(["not in the output: walk/index.html"]);
      fs.writeFileSync(path.join(out, "static", "walk", "index.html"), "x");
      expect(outputFaults(dist)).toEqual([]);
      // A header rule changed on the way, or a redirect lost: named.
      fs.writeFileSync(path.join(out, "config.json"), JSON.stringify({ version: 3, routes: routes.map((r) => (r.src === "^/walk(/.*)?$" ? { ...r, headers: { "Content-Security-Policy": "default-src *" } } : r)).filter((r) => r.status !== 307) }));
      expect(outputFaults(dist)).toEqual(["the headers for /walk(/.*)? aren't in the output's routes as they are in vercel.json", "the redirect to https://new.example/$1 isn't in the output's routes"]);
    } finally {
      fs.rmSync(dist, { recursive: true, force: true });
    }
  });

  it("is built with the project's settings as Vercel records them: every one its default", async () => {
    const { PROJECT_SETTINGS } = await script<{ PROJECT_SETTINGS: Record<string, unknown> }>("vercel-output.mjs");
    expect(PROJECT_SETTINGS).toEqual({ framework: null, buildCommand: null, installCommand: null, outputDirectory: null, devCommand: null, rootDirectory: null });
  });
});

describe("deploying", () => {
  it("builds the output here first, and sends only that, with --prebuilt", async () => {
    const fs = await node<Fs>("fs");
    const deploy = fs.readFileSync(new URL("../scripts/deploy.mjs", import.meta.url), "utf8");
    expect(deploy).toContain('execFileSync("vercel", ["deploy", "--prebuilt", "--prod", "--yes"]');
    expect(deploy).not.toMatch(/\["deploy", dist/);
    expect(deploy.indexOf("buildOutput(dist);")).toBeGreaterThan(deploy.indexOf("keptForGoodFaults(dist)"));
    expect(deploy.indexOf("buildOutput(dist);")).toBeLessThan(deploy.indexOf('"--prebuilt"'));
  });
});

describe("the headers a built output's routes set", () => {
  it("follows Vercel's order: a redirect stops, rules that go on add their headers, a host rule only for its host", async () => {
    const { routeHeaders } = await script<{ routeHeaders(config: { routes: Route[] }, path: string, host: string): { status: number | null; headers: Record<string, string> } }>("compare-headers.mjs");
    expect(routeHeaders({ routes }, "/walk/", "new.example")).toEqual({ status: null, headers: { "content-security-policy": "default-src 'self'", "cache-control": "no-cache" } });
    expect(routeHeaders({ routes }, "/fonts/a.woff2", "new.example")).toEqual({ status: null, headers: {} });
    expect(routeHeaders({ routes }, "/walk", "new.example")).toEqual({ status: 308, headers: { location: "/walk/" } });
    expect(routeHeaders({ routes }, "/go/", "old.example")).toEqual({ status: 307, headers: { location: "https://new.example/go/" } });
  });
});
