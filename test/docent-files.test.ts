import { describe, expect, it } from "vitest";

const read = async (path: string) => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the Docent's files, served from this site (kit 0.116.0: everyone's body where they wear no model of their own)", () => {
  it("are where the kit looks for them: the page's own /docent/kit/", async () => {
    const { readdirSync, readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readdirSync(p: URL): string[]; readFileSync(p: URL, e: string): string };
    const dir = new URL("../vendor/nswp/sdk/", import.meta.url);
    const kit = readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => readFileSync(new URL(f, dir), "utf8")).join("\n");
    expect(kit).toContain('const a = at ?? "/docent/kit/";');
  });

  it("are taken from the kit with the rest of it, recorded, and served at /docent/kit/ by the build", async () => {
    expect(await read("scripts/vendor.mjs")).toContain('cpSync(join(repo, "packages", "sdk", "assets", "docent"), join(out, "docent"), { recursive: true });');
    expect(await read("scripts/build.mjs")).toContain('cpSync(join(root, "vendor/nswp/docent"), join(out, "docent/kit"), { recursive: true });');
    const files = JSON.parse(await read("vendor/integrity.json")).packages["@nswp/core"].files as Record<string, string>;
    expect(Object.keys(files)).toEqual(expect.arrayContaining(["docent/docent.glb", "docent/docent-faces.json", "docent/docent-faces.png"]));
  });
});
