import { describe, expect, it } from "vitest";

// The visitor's computers, a page of their own (src/computers/main.ts), on the room's own code (src/walk/computers.ts).
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("Your computers, at /computers/", () => {
  it("uses the room's own code, with a tab of its own; the room keeps them under Panels", async () => {
    const page = await read("src/computers/main.ts");
    const room = await read("src/walk/main.ts");
    const code = await read("src/walk/computers.ts");
    expect(page).toContain('import { addComputers } from "../walk/computers.js";');
    expect(page).toContain("section: SECTION,");
    expect(page).toContain('const SECTION = "computers";');
    expect(code).toContain('const section = o.section ?? "panels";');
    expect(code).toContain('if (section !== "panels") controls.addSection({ id: section, label: "Your computers"');
    expect(code).not.toContain('section: "panels"');
    // The room passes no section: its rows stay under Panels.
    expect(room).not.toMatch(/addComputers\(\{[^}]*section:/);
  });

  it("is built, served under the rules every page has (framed by nothing), and offers a link's computer, never adds it", async () => {
    const build = await read("scripts/build.mjs");
    expect(build).toContain('"computers/main": join(root, "src/computers/main.ts"),');
    expect(build).toContain('cpSync(join(root, "src/computers/index.html"), join(out, "computers/index.html"));');
    expect(build).toContain('{ source: "/((?!(?:walk|go|shell|item-box)(?:/|$)).*)", headers: guards(csp) },');
    const page = await read("src/computers/main.ts");
    expect(page).toContain("if (location.hash) computers.fromAddress(location.hash);");
  });
});
