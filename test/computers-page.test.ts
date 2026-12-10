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

describe("adding a computer in a headset (walk/computers.ts, pairLines and the rows that ask)", () => {
  it("shows its key whole, in groups of four, nothing left out", async () => {
    const { pairLines } = await import("../src/walk/computers.js");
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
    expect(page).toContain('addEventListener("hashchange", () => void computers.fromAddress(location.hash));');
  });
});
