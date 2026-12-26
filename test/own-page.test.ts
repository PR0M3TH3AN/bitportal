// @ts-expect-error node:fs, in the test runner only.
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { ownPageAt, windowsInVr } from "../src/walk/own-page.js";

const g = globalThis as { nswp?: unknown };
afterEach(() => { delete g.nswp; });

describe("their own pages in a headset whose browser shows windows there", () => {
  it("opens each at the sign-in address, whatever path that address is given with", () => {
    for (const from of ["https://bitlogin.network/", "https://bitlogin.network/connect/", "https://bitlogin.network"]) {
      expect(ownPageAt(from, "account")).toBe("https://bitlogin.network/connect/");
      expect(ownPageAt(from, "files")).toBe("https://bitlogin.network/connect/?in=menu#files");
      expect(ownPageAt(from, "wallet")).toBe("https://bitlogin.network/connect/?in=menu#wallet");
      expect(ownPageAt(from, "library")).toBe("https://bitlogin.network/connect/#purchases");
    }
  });
  it("asks the browser, and takes anything but a plain yes for a no", () => {
    expect(windowsInVr()).toBe(false);
    g.nswp = { can: (what: string) => what === "windows" };
    expect(windowsInVr()).toBe(true);
    g.nswp = { can: () => "yes" };
    expect(windowsInVr()).toBe(false);
    g.nswp = { can: () => { throw new Error("no"); } };
    expect(windowsInVr()).toBe(false);
    g.nswp = {};
    expect(windowsInVr()).toBe(false);
  });
  it("is what the room's rows do there, before the panel is asked for, and gives the page no handle", () => {
    const room = readFileSync(new URL("../src/walk/main.ts", import.meta.url), "utf8");
    const rows = room.slice(room.indexOf("const ownPageHere ="), room.indexOf("const carefulHere ="));
    const opened = rows.indexOf('window.open(ownPageAt(signInAddress(), mode), "_blank", "noopener");');
    expect(opened).toBeGreaterThan(-1);
    expect(opened).toBeLessThan(rows.indexOf("askClientForSignIn(mode)"));
    expect(room).toContain("canAccount: () => panelHere() || (renderer.xr.isPresenting && windowsInVr()),");
  });
});
