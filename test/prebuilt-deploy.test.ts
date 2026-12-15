import { describe, expect, it } from "vitest";

/**
 * The site is built here and Vercel is sent only what is published (the owner, 2026-12-15): scripts/prebuilt.mjs (the
 * NSWP repo's, unchanged) lays dist/ out as Vercel's Build Output and checks it keeps vercel.json's rules,
 * scripts/deploy.mjs sends it with --prebuilt, and scripts/compare-headers.mjs says whether the headers served are the same.
 */
type Fs = { readFileSync(path: URL, encoding: string): string };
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

describe("the Build Output, checked against vercel.json (scripts/prebuilt.mjs, the NSWP repo's)", () => {
  it("keeps every header rule and the redirect, and the clean addresses and trailing slash are known", async () => {
    const { headersKept } = await script<{ headersKept(v: unknown, c: unknown): string[] }>("prebuilt.mjs");
    expect(headersKept({ ...vercel, cleanUrls: true, trailingSlash: true }, { routes })).toEqual([]);
    // A header rule changed on the way, or the redirect lost: named.
    const changed = routes.map((r) => (r.src === "^/walk(/.*)?$" ? { ...r, headers: { "Content-Security-Policy": "default-src *" } } : r)).filter((r) => r.status !== 307);
    expect(headersKept(vercel, { routes: changed })).toEqual(["headers for /walk(/.*)?", "redirect from /(.*)"]);
    // Anything else in vercel.json is not passed unseen.
    expect(headersKept({ ...vercel, rewrites: [], functions: {} }, { routes })).toEqual([`"functions" in vercel.json, which this check doesn't know: look at the output's routes before deploying`]);
  });

  it("is built with the settings of a folder that is already the site", async () => {
    const { STATIC_SETTINGS } = await script<{ STATIC_SETTINGS: Record<string, unknown> }>("prebuilt.mjs");
    expect(Object.values(STATIC_SETTINGS).every((v) => v === null)).toBe(true);
  });
});

describe("deploying", () => {
  it("lays the build out here, after its checks, and sends only that, prebuilt; the stage removed after", async () => {
    const fs = await node<Fs>("fs");
    const deploy = fs.readFileSync(new URL("../scripts/deploy.mjs", import.meta.url), "utf8");
    expect(deploy).toContain("const stage = prebuild(dist, { orgId: project.orgId, projectId: project.projectId });");
    expect(deploy).toMatch(/try \{\n  console\.log\(deployPrebuilt\(stage\)\);\n\} finally \{\n  rmSync\(stage, \{ recursive: true, force: true \}\);\n\}/);
    expect(deploy).not.toMatch(/"vercel", \["deploy"/);
    expect(deploy.indexOf("prebuild(dist")).toBeGreaterThan(deploy.indexOf("keptForGoodFaults(dist)"));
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
