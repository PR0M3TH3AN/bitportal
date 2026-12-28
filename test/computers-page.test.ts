import { describe, expect, it } from "vitest";
// Imported with the file, not inside a test: its first import is slow on a busy machine, and a test's 5 s would pay it.
import { hasProgram, OPENING_MS, pairLines } from "../src/walk/computers.js";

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

  it("says in the middle of the page what to do while there is nothing on it, and only once it is known who they are", async () => {
    const code = await read("src/walk/computers.ts");
    expect(code).toContain('who ? "Add a computer" : "Sign in to add a computer"');
    expect(code).toContain("onclick: () => (who ? void identify().then(explain) : o.signIn())");
    // Drawn with the list, which waits for who is signed in; until then it is hidden, as the page is written.
    expect(code).toContain("drawEmpty(mine.length + open.length);");
    expect(await read("src/computers/index.html")).toContain('<main id="none-yet" class="none-yet" hidden></main>');
    // The room has more in it than this, and says nothing of the kind.
    expect(await read("src/walk/main.ts")).not.toContain("none-yet");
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

describe("A newer version, with a terminal open", () => {
  it("isn't loaded by itself: the page's own row for it knows of terminals, and is there before the kit adds one that doesn't", async () => {
    const computers = await read("src/walk/computers.ts");
    expect(computers).toContain('if (!o.controls.has("fresh")) o.controls.add(freshAction(o.controls, { busy: () => o.presenting() || running()');
    for (const page of ["src/walk/main.ts", "src/computers/main.ts"]) {
      const s = await read(page);
      const [mine, kits] = [s.indexOf("= addComputers({"), s.indexOf("void addViewControls(controls")];
      expect(mine, page).toBeGreaterThan(0);
      expect(mine, page).toBeLessThan(kits);
    }
  });
  it("counts a terminal that is open, or on its way for a while, and never for good one that doesn't come up", () => {
    const then = 1_000_000;
    expect(hasProgram("open", then, then + 100 * OPENING_MS)).toBe(true);
    for (const at of ["signing", "finding", "asking", "connecting"] as const) {
      expect(hasProgram(at, then, then + 1000), at).toBe(true);
      expect(hasProgram(at, then, then + OPENING_MS), at).toBe(false);
    }
    for (const at of ["ended", "closed"] as const) expect(hasProgram(at, then, then), at).toBe(false);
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
    // What opens the window puts the menu away, after it: the place has heard by then to leave the mouse free.
    expect(menu).toMatch(/computersWindow\.show\(pubkey\);\s+menu\.setOpen\(false\);/);
    expect(menu.match(/computersWindow\.show\(/g)?.length).toBe(1);
    expect(menu).toContain("if (!computersWindow.open && !menu.open) o.view.focus();");
    const shell = await read("src/shell/main.ts");
    expect(shell).toContain("computersChanged: tell,");
    // In the one place that says the word, so that no word about the screen goes without it while the window is up.
    expect(shell).toContain('...(shellMenu?.computersUp() || choosing.up ? { mouse: "free" } : {})');
    expect(shell.match(/nswp: "screen", holds/g)?.length).toBe(1);
    expect(menu).toContain("const mine = who ? computersOf(loadComputers(), who) : [];");
    expect(menu.match(/hidden: presenting,|hidden: \(\) => presenting\(\) \|\|/g)?.length).toBe(4);
    expect(menu).toContain('hidden: () => !presenting(), act: () => {} },');
    // The shell's menu loads no three.js: the window is a frame, and the 3D is the page's own.
    expect(await read("src/shell/computers-window.ts")).not.toMatch(/from "three"|nswp-sdk\/three/);
  });
});

describe("adding a computer in a headset (walk/computers.ts, pairLines and the rows that ask)", () => {
  it("shows its key whole, in groups of four, nothing left out", () => {
    const npub = "npub1" + "qpzry9x8gf2tvdw0s3jn54khce6mua7l".repeat(2).slice(0, 58);
    const lines = pairLines(npub);
    expect(lines.join(" ").replace(/ /g, "")).toBe(npub);
    for (const line of lines) for (const g of line.split(" ")) expect(g.length).toBeLessThanOrEqual(4);
    expect(lines.length).toBeLessThanOrEqual(5);
  });

  it("asks only in a headset and only on a press; a link never adds", async () => {
    const code = await read("src/walk/computers.ts");
    // The rows are hidden on a flat screen, where the sheet asks.
    expect(code.match(/hidden: flat/g)?.length).toBe(3);
    expect(code).toContain('label: known ? "Keep it" : "Add this computer", short: "Add", hidden: flat, act: addPending },');
    // Nothing is stored but in addPending (a press) and the sheet's own Add (a press).
    expect(code.match(/storeComputers\(next\)/g)?.length).toBe(2);
    const page = await read("src/computers/main.ts");
    expect(page).toContain('addEventListener("hashchange", () => void (openFrom(location.hash) || computers.fromAddress(location.hash)));');
  });
});
