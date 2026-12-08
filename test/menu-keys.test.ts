import { describe, expect, it } from "vitest";
import { isMenuKey } from "../src/shared/menu-keys.js";

// The menu's own keys (src/shell/menu.ts) are the ones that never fill the screen at the first press (src/shell/main.ts,
// fillAtFirstPress; src/walk/main.ts, fillAtPressWhenAsked): one list, read by all three.
describe("isMenuKey", () => {
  it("is the bar's digits, M, the summons and Escape", () => {
    for (const key of ["0", "1", "5", "9"]) expect(isMenuKey({ code: `Digit${key}`, key })).toBe(true);
    expect(isMenuKey({ code: "KeyM", key: "m" })).toBe(true);
    expect(isMenuKey({ code: "KeyM", key: "M" })).toBe(true);
    expect(isMenuKey({ code: "Backquote", key: "`" })).toBe(true);
    expect(isMenuKey({ code: "Escape", key: "Escape" })).toBe(true);
  });
  it("is no other key: walking, looking, typing", () => {
    for (const [code, key] of [["KeyW", "w"], ["ArrowUp", "ArrowUp"], ["Space", " "], ["Tab", "Tab"], ["Enter", "Enter"], ["KeyA", "a"]]) expect(isMenuKey({ code, key })).toBe(false);
  });
});
