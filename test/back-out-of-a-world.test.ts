import { afterEach, describe, expect, it, vi } from "vitest";

// The browser's Back from a world leads past the Airlock (trials/back-out-of-a-world.mjs): left in the tab's history, it
// knew the world by then and sent whoever came back to it straight on again.
const HERE = "https://portal.example";
const page = async (o: { framed: boolean }) => {
  vi.resetModules();
  const said: unknown[] = [], went: string[] = [];
  const top = { postMessage: (m: unknown) => void said.push(m), location: { origin: HERE, pathname: "/shell/" } };
  const w = { parent: null as unknown, top: null as unknown };
  w.parent = w.top = o.framed ? top : w;
  vi.stubGlobal("window", w);
  vi.stubGlobal("location", { origin: HERE, href: `${HERE}/go/`, pathname: "/go/", assign: (to: string) => void went.push(`assign ${to}`), replace: (to: string) => void went.push(`replace ${to}`) });
  return { said, went, shell: await import("../src/shared/shell.js") };
};
const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, how: string): string };
afterEach(() => vi.unstubAllGlobals());

describe("going on in this page's own place in the tab's history", () => {
  it("as a page of its own: replaced where it is asked, a step of its own otherwise", async () => {
    const { shell, went } = await page({ framed: false });
    shell.leaveWhole("https://world.example/", true);
    shell.leaveWhole("https://world.example/");
    expect(went).toEqual(["replace https://world.example/", "assign https://world.example/"]);
  });

  it("in the frame: the page that keeps the screen is told which", async () => {
    const { shell, said } = await page({ framed: true });
    shell.leaveWhole("https://world.example/", true);
    shell.leaveWhole("https://world.example/");
    expect(said).toEqual([{ nswp: "whole", to: "https://world.example/", replace: true }, { nswp: "whole", to: "https://world.example/", replace: false }]);
  });

  it("every way the Airlock's page sends somebody on asks for it; the room, which they do come back to, never", () => {
    const read = (path: string): string => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");
    const calls = read("go/airlock.ts").match(/\bgoFrom\(.*\);/g) ?? [];
    expect(calls).toHaveLength(2);
    for (const call of calls) expect(call).toContain("replace: true");
    expect(read("go/vr.ts")).toMatch(/moveWhileHeld\([\s\S]{0,700}?\}, true\),/);
    const room = read("walk/main.ts");
    const move = room.slice(room.indexOf("await moveWhileHeld("));
    expect(move.slice(0, move.indexOf(");\n") + 2)).not.toContain("}, true)");
  });

  it("gone to another site by the whole tab, the last place that came up is kept, one of BitPortal's own worlds or not", () => {
    const shell = readFileSync(new URL("../src/shell/main.ts", import.meta.url), "utf8");
    const leave = shell.slice(shell.indexOf("const leave = ("), shell.indexOf("const giveUp = ("));
    expect(leave).toContain("if (new URL(to, location.href).origin !== location.origin) {");
    expect(leave).not.toContain("strangersSite");
    expect(leave.indexOf("sessionStorage.setItem(AT_KEY, lastProven);")).toBeGreaterThan(leave.indexOf("leftWhole = true;"));
    expect(leave.indexOf("sessionStorage.setItem(AT_KEY, lastProven);")).toBeLessThan(leave.indexOf("location.assign(to)"));
    // A world too slow to wait for, coming up while the tab already leaves, isn't where they are: asked after the wait.
    const remember = shell.slice(shell.indexOf("const remember = async"), shell.indexOf("const fillAtFirstPress"));
    expect(remember).toContain("if (!(await mayShow(where)) || leftWhole) return;");
  });

  it("come back to by Back or Forward, Cyberspace is no fresh arrival; opened by a link, it is", async () => {
    const { cameByHistory } = await import("../src/shared/renew.js");
    const by = (type: string) => vi.stubGlobal("performance", { getEntriesByType: () => [{ type }] });
    by("back_forward");
    expect(cameByHistory()).toBe(true);
    for (const type of ["navigate", "reload"]) {
      by(type);
      expect(cameByHistory()).toBe(false);
    }
    expect(readFileSync(new URL("../src/walk/main.ts", import.meta.url), "utf8")).toContain("(kitThree.wasRefreshed() || cameByHistory())");
  });
});
