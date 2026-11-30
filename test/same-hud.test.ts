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
  it("is what the shell's menu draws from", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    expect(readFileSync(new URL("../src/shell/menu.ts", import.meta.url), "utf8")).toContain("view: { value: () => sameHud(asksFirst(");
  });
});
