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

  it("is built, framed by this site alone, and offers a link's computer, never adds it", async () => {
    const build = await read("scripts/build.mjs");
    expect(build).toContain('"computers/main": join(root, "src/computers/main.ts"),');
    expect(build).toContain('cpSync(join(root, "src/computers/index.html"), join(out, "computers/index.html"));');
    expect(build).toContain('{ source: "/computers(/.*)?", headers: guards(cspComputers) },');
    const page = await read("src/computers/main.ts");
    expect(page).toContain("if (location.hash && !openFrom(location.hash)) computers.fromAddress(location.hash);");
  });

  it("opens a terminal from #open=<key> only on a computer already on the list, by its own row", async () => {
    const page = await read("src/computers/main.ts");
    expect(page).toContain('if (!/^[0-9a-f]{64}$/.test(key)) return true;');
    expect(page).toContain("const id = `terminal-${key.slice(0, 12)}`;");
    expect(page).toContain("if (controls.has(id)) void controls.run(id);");
    // Put back without it, so the same computer named again is heard again.
    expect(page).toContain('history.replaceState(null, "", location.pathname + location.search);');
  });
});

describe("Your computers in the shell's menu, over every world (shell/computers-window.ts)", () => {
  it("is a frame of the shell's own, of this site's page, handed nothing, beside the world's and under the menu", async () => {
    const win = await read("src/shell/computers-window.ts");
    expect(win).toContain('export const COMPUTERS_PAGE = "/computers/?in=shell";');
    expect(win).toContain('frame.allow = "";');
    expect(win).toContain("document.body.append(box);");
    const css = await read("public/bitportal.css");
    expect(css).toContain(".shell-computers { position: fixed; z-index: 0;");
    expect(css).toContain(".shell-computers[data-kept] { visibility: hidden; pointer-events: none; }");
  });
  it("lists only the signed-in visitor's computers, under a tab of its own, and none of it in a headset", async () => {
    const menu = await read("src/shell/menu.ts");
    expect(menu).toContain('controls.addSection({ id: "computers", label: "Your computers", icon: "panel",');
    expect(menu).toContain("const mine = who ? computersOf(loadComputers(), who) : [];");
    expect(menu.match(/hidden: presenting,|hidden: \(\) => presenting\(\) \|\|/g)?.length).toBe(4);
    expect(menu).toContain('hidden: () => !presenting(), act: () => {} },');
    // The shell's menu loads no three.js: the window is a frame, and the 3D is the page's own.
    expect(await read("src/shell/computers-window.ts")).not.toMatch(/from "three"|nswp-sdk\/three/);
  });
});
