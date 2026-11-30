import { describe, expect, it } from "vitest";
import { sameHud } from "../src/shell/menu.js";

describe("the visitor's HUD is the same in every world", () => {
  it("draws a quiet world full: the title card, the bar and the pin row", () => {
    const view = { presence: "quiet", sections: [{ id: "play" }] };
    expect(sameHud(view)).toEqual({ presence: "full", sections: [{ id: "play" }] });
    expect(view.presence).toBe("quiet");
  });
  it("leaves a full world as it is, and a hidden one hidden", () => {
    const full = { presence: "full" };
    expect(sameHud(full)).toBe(full);
    const hidden = { presence: "hidden" };
    expect(sameHud(hidden)).toBe(hidden);
  });
  it("leaves a page of this site's own at the level it says: the Airlock's quiet stays quiet", () => {
    const airlock = { presence: "quiet", sections: [{ id: "travel" }] };
    expect(sameHud(airlock, true)).toBe(airlock);
    expect(sameHud({ presence: "hidden" }, true).presence).toBe("hidden");
    expect(sameHud({ presence: "quiet" }, false).presence).toBe("full");
  });
  it("is what the shell's menu draws from, told whether the page is this site's own", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const menu = readFileSync(new URL("../src/shell/menu.ts", import.meta.url), "utf8");
    expect(menu).toContain("view: { value: () => sameHud(asksFirst(");
    expect(menu).toContain("asksTrusted(below.origin, location.origin)), below.origin === location.origin) },");
  });
});
