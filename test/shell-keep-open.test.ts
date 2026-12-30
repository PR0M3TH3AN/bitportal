import { describe, expect, it } from "vitest";

// The shell's half of the keys plan (NSWP docs/plans/keys-held-while-playing.md, section 5): under the page that
// keeps the screen, only that page can ask before leaving and hold keys, so it does, with the kit's own code, on the
// world's own word that a round is being played. trials/shell-keep-open.mjs holds it with real presses.
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the page that keeps the screen keeps a played world open", () => {
  it("runs the kit's keepOpen on the world's word that it is being played, and only at a desk out of a headset", async () => {
    const menu = await read("src/shell/menu.ts");
    expect(menu).toContain('import { keepOpen, leavingOnPurpose } from "nswp-sdk/keep-open";');
    expect(menu).toContain("const played = (): boolean => below.world?.playing === true;");
    expect(menu).toContain('const atDesk = (): boolean => (controls.moving() === "intense" || controls.moving() === "casual") && !presenting();');
    expect(menu).toContain("const kept = keepOpen({ playing: played, keysInUse: () => atDesk() && played(), atDesk, say: (words) => controls.say(...oneLine(words)) });");
    // Looked at again whenever the way of playing or the world's report changes (a headset put on or off).
    expect(menu).toContain("controls.onMoving(() => kept.check());");
    expect(menu).toContain("below.onChange(() => kept.check());");
    // Once, and nowhere else: no second copy of what the kit does, and no key list of this site's own.
    expect(menu.split("keepOpen(").length - 1).toBe(1);
    expect(menu).not.toMatch(/keyboard\.lock|addEventListener\("beforeunload"|import { [^}]*GAME_KEYS/);
  });

  it("goes by its own way out without asking first", async () => {
    const main = await read("src/shell/main.ts");
    const menu = await read("src/shell/menu.ts");
    expect(menu).toContain("leaving: () => leavingOnPurpose(),");
    // The one way this page itself is left (a place didn't come up: the ordinary way, as a page of its own; or this
    // site's own page asking for the whole tab), and the place that didn't come up goes by it.
    const leave = main.slice(main.indexOf('const leave = (to: string, why = "asked", replace = false): void => {'), main.indexOf("const giveUp ="));
    expect(leave.indexOf("shellMenu?.leaving();")).toBeGreaterThan(-1);
    expect(leave.indexOf("shellMenu?.leaving();")).toBeLessThan(leave.indexOf("location.assign(to);"));
    expect(leave.indexOf("shellMenu?.leaving();")).toBeLessThan(leave.indexOf("location.replace(to);"));
    expect(main.slice(main.indexOf("const giveUp = (why: string): void => {"), main.indexOf("const await_ =")).includes("leave(to, why, !slow || atAirlock());")).toBe(true);
    expect(main.split("location.assign(").length - 1).toBe(1);
    // The kit's code isn't loaded with this page's first file: only with the menu, which is loaded after the frame.
    expect(main).not.toContain("nswp-sdk/keep-open");
  });
});
