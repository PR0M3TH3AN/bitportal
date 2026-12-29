import { describe, expect, it } from "vitest";
import { showsInShell } from "../src/shared/shell.js";

// Cyberspace's own address (NSWP docs/backlog/enter-cyberspace.md; approved by the orchestrator, 2026-12-02):
// `/walk/cyberspace/`, a route of the room's own page under the room's own rules. trials/cyberspace-address.mjs holds
// it with real presses.
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("Cyberspace's own address", () => {
  it("is the landing page's way in: Enter Cyberspace", async () => {
    const landing = await read("src/landing/index.html");
    expect(landing).toContain('<a id="walk-in" class="button primary" href="/walk/cyberspace/">Enter Cyberspace</a>');
    expect(landing).not.toContain(">Walk in<");
  });

  it("is a page the page that keeps the screen may show, as any page under /walk/ is", () => {
    expect(showsInShell("/walk/cyberspace/", "https://portal.bitblocks.network")).toBe(true);
  });

  it("opens straight into Cyberspace, titled so from the start, the room never drawn first", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('const startsInCyberspace = /^\\/walk\\/cyberspace\\/?$/.test(location.pathname) || location.hash.replace(/^#/, "").split("&").includes("cyberspace");');
    expect(room).toContain('if (startsInCyberspace) {\n    renderer.domElement.style.visibility = "hidden";');
    expect(room).toContain('title: startsInCyberspace ? "Cyberspace" : "Your room"');
  });

  it("follows the place in the address, and says where it is in the kit's own word", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('history.replaceState(history.state, "", `/walk/cyberspace/${location.search}${roomPart(location.hash)}`);');
    expect(room).toContain('history.replaceState(history.state, "", `/walk/${location.search}${roomPart(location.hash)}`);');
    expect(room.split("hereAgain();").length - 1).toBe(2);
    const shell = await read("src/shared/shell.ts");
    expect(shell).toContain('say({ nswp: "here", at: at.slice(0, 300), menu: MENU_VERSION, again: true });');
  });

  // The bar is centred, so a key that comes late moves every other one (trials/cyberspace-bar-still.mjs, 2026-12-28).
  it("has its keys on the bar before anything is waited for, and isn't said twice to the page above", async () => {
    const room = await read("src/walk/main.ts");
    const at = (text: string): number => {
      expect(room.split(text).length - 1, text).toBe(1);
      return room.indexOf(text);
    };
    const waits = at("\n  await buildDoors();");
    for (const key of ["addRoomControls(controls, presence", "addJump(controls,", "void addViewControls(controls,", '    id: "main",', '    id: "home",']) expect(at(key), key).toBeLessThan(waits);
    expect(at("addJump(controls,")).toBeLessThan(at("void addViewControls(controls,"));
    expect(await read("src/shared/shell.ts")).toContain("if (at === saidAt) return;");
  });

  // The Room is home, for everyone (docs/plans/the-room-is-home.md): one Home row, and no Room row beside it.
  it("offers Home, which is the Room, and no Room row beside it", async () => {
    const room = await read("src/walk/main.ts");
    // One row, with the kit's own id `home`, so the bar puts it first (the kit's BAR_FIRST: the main place, Home, Join).
    expect(room.match(/id: "home",/g)?.length).toBe(1);
    expect(room).not.toMatch(/id: "(go-home|cyberspace-home|cyberspace-back)"/);
    expect(room).toContain('label: "Home: your room",');
    expect(room).toContain("hidden: () => !cyber && !towardsCyber,");
    expect(room).toContain("act: () => leaveCyber(),");
    // A home world of their own is a frame in the Room, gone to through the Airlock as any door is.
    expect(room).toContain("const goHomeWorld = (): void => {");
  });
});
