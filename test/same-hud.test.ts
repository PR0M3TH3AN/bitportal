import { describe, expect, it } from "vitest";
import { sameHud } from "../src/shell/menu.js";

describe("the visitor's HUD is the same in every world", () => {
  it("draws a world as the kit gives it: quiet drawn full, quiet while a round is played, hidden hidden", () => {
    const calm = { presence: "full", level: "quiet", playing: false };
    expect(sameHud(calm)).toBe(calm);
    const round = { presence: "quiet", level: "quiet", playing: true };
    expect(sameHud(round)).toBe(round);
    const hidden = { presence: "hidden", level: "hidden", playing: false };
    expect(sameHud(hidden)).toBe(hidden);
  });
  it("draws a page of this site's own at the level it chose: the Airlock's quiet stays one small mark", () => {
    const airlock = { presence: "full", level: "quiet", playing: false, sections: [] };
    expect(sameHud(airlock, true)).toEqual({ ...airlock, presence: "quiet" });
    expect(airlock.presence).toBe("full");
    const room = { presence: "full", level: "full", playing: false };
    expect(sameHud(room, true)).toBe(room);
    expect(sameHud({ presence: "hidden", level: "hidden" }, true).presence).toBe("hidden");
  });
  it("is what the shell's menu draws from, told whether the page is this site's own", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const menu = readFileSync(new URL("../src/shell/menu.ts", import.meta.url), "utf8");
    expect(menu).toContain("sameHud(asksFirst(origin === location.origin && title !== null ? asOurOwn(view, title || location.host) : view, asksTrusted(origin, location.origin)), origin === location.origin),");
    expect(menu).toContain("view: { value: () => titled(shown(below.port.view(), below.origin, below.world ? below.world.title : null), openingNow) },");
  });
});
