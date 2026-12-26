import { describe, expect, it } from "vitest";

/**
 * BitPortal can be added to a home screen (public/manifest.webmanifest; the orchestrator, 2026-12-09): it opens full
 * screen from the front page, and each page names its app manifest. trials/installed.mjs tries it in Chrome.
 */
type Fs = { readFileSync(path: URL, encoding: string): string; readdirSync(path: URL): string[]; existsSync(path: URL): boolean };
const fs = async () => (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as Fs;

describe("the web app manifest", () => {
  it("names BitPortal, opens full screen at the front page, with its icons", async () => {
    const { readFileSync, existsSync } = await fs();
    const m = JSON.parse(readFileSync(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"));
    expect(m).toMatchObject({ id: "/", name: "BitPortal", short_name: "BitPortal", start_url: "/", scope: "/", display: "fullscreen", display_override: ["fullscreen", "standalone"], background_color: "#04070b", theme_color: "#04070b" });
    expect(m.icons.map((i: { sizes: string; purpose: string }) => `${i.sizes} ${i.purpose}`)).toEqual(["192x192 any", "512x512 any", "512x512 maskable"]);
    for (const icon of m.icons as { src: string }[]) expect(existsSync(new URL(`../public${icon.src}`, import.meta.url))).toBe(true);
  });

  it("launches Agents directly with an independent scope and usable icons", async () => {
    const { readFileSync, existsSync } = await fs();
    const m = JSON.parse(readFileSync(new URL("../public/agents.webmanifest", import.meta.url), "utf8"));
    expect(m).toMatchObject({ id: "/agents/", name: "BitAgents", start_url: "/agents/", scope: "/agents/", display: "standalone" });
    expect(m.icons.length).toBeGreaterThanOrEqual(2);
    for (const icon of m.icons) expect(existsSync(new URL(`../public${icon.src}`, import.meta.url))).toBe(true);
    const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
    expect(build).toContain('{ source: "/agents.webmanifest", headers: [{ key: "Content-Type", value: "application/manifest+json" }] },');
    expect(build).toContain('has: [{ type: "host", value: "agents.bitblocks.network" }], destination: "https://portal.bitblocks.network/agents/"');
  });

  it("names the correct manifest on every page and serves it as a manifest", async () => {
    const { readFileSync, readdirSync, existsSync } = await fs();
    const pages = readdirSync(new URL("../src/", import.meta.url)).filter((d) => existsSync(new URL(`../src/${d}/index.html`, import.meta.url)));
    expect(pages.length).toBeGreaterThan(8);
    for (const d of pages) expect(readFileSync(new URL(`../src/${d}/index.html`, import.meta.url), "utf8"), d).toContain(d === "agents" ? '<link rel="manifest" href="/agents.webmanifest">' : '<link rel="manifest" href="/manifest.webmanifest">');
    const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
    expect(build).toContain('{ source: "/manifest.webmanifest", headers: [{ key: "Content-Type", value: "application/manifest+json" }] },');
  });
});
