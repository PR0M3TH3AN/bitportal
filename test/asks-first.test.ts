import { describe, expect, it } from "vitest";
import { ASKS_GAP_MS, asksFirst, asksRaiser, asksTrusted } from "../src/shell/menu.js";

/**
 * A question from BitLogin ("BitLogin asks", `bl-asks`) is drawn first in the shell's menu, and brings the sheet up
 * on itself, only from this site's own pages and its family's: BitLogin gives the VR way to nobody else. Anywhere
 * else a tab of that id is a world's like any other. And the sheet is raised at most once in a few seconds.
 */
const HERE = "https://portal.bitblocks.network";
const view = { sections: [{ id: "travel" }, { id: "you" }, { id: "help" }, { id: "bl-asks" }, { id: "doors" }] };

describe("BitLogin's question in the shell", () => {
  it("is BitLogin's from this site's own pages and its family's, by the kit's reading of an address", () => {
    expect(asksTrusted(HERE, HERE)).toBe(true);
    expect(asksTrusted("https://grove.bitblocks.network", HERE)).toBe(true);
    expect(asksTrusted("https://bitblocks.network", HERE)).toBe(true);
  });
  it("is a world's tab like any other from anywhere else: never first, never raising", () => {
    for (const other of ["https://evil.example", "https://bitblocks.network.evil.example", "https://notbitblocks.network", "http://grove.bitblocks.network", "https://grove.bitblocks.network:8443", null, undefined, ""]) {
      expect(asksTrusted(other, HERE), String(other)).toBe(false);
      expect(asksFirst(view, asksTrusted(other, HERE)).sections.map((s) => s.id)[0], String(other)).toBe("travel");
    }
  });
  it("is drawn first where it is trusted, the others in their order", () => {
    expect(asksFirst(view, asksTrusted("https://grove.bitblocks.network", HERE)).sections.map((s) => s.id)).toEqual(["bl-asks", "travel", "you", "help", "doors"]);
    const none = { sections: [{ id: "travel" }, { id: "you" }] };
    expect(asksFirst(none)).toBe(none);
    const first = { sections: [{ id: "bl-asks" }, { id: "travel" }] };
    expect(asksFirst(first)).toBe(first);
  });
  it("raises the sheet at most once in a few seconds", () => {
    let t = 1000;
    const mayRaise = asksRaiser(() => t);
    expect(mayRaise()).toBe(true);
    t += ASKS_GAP_MS - 1;
    expect(mayRaise()).toBe(false);
    t += 1;
    expect(mayRaise()).toBe(true);
    expect(ASKS_GAP_MS).toBe(5000);
  });
  it("is narrowed in both halves of the shell: the view's order and the sheet's raising", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const menu = readFileSync(new URL("../src/shell/menu.ts", import.meta.url), "utf8");
    expect(menu).toContain("sameHud(asksFirst(origin === location.origin && title !== null ? asOurOwn(view, title || location.host) : view, asksTrusted(origin, location.origin)), origin === location.origin),");
    expect(menu).toContain("view: { value: () => titled(shown(below.port.view(), below.origin, below.world ? below.world.title : null), openingNow) },");
    expect(menu).toContain("const asking = asksTrusted(below.origin, location.origin) && !!below.world?.sections.some((s) => s.id === ASKS_TAB);");
    expect(menu).toContain("if (!mayRaise()) return;");
  });
});
