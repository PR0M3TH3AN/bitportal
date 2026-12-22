import { describe, expect, it } from "vitest";
import { bitportal, bitportalDoor } from "../src/shared/debug/bitportal.js";
import { checkSchema, DebugLog } from "../src/shared/debug/log.js";
import { buildHere } from "../src/shared/debug/device.js";
import { followSwitch, LOG_SWITCH, logsKept } from "../src/shared/debug/switch.js";
import { debugText } from "../src/shell/debug-sheet.js";

const store = () => {
  const kept = new Map<string, string>();
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
};

describe("the debug log", () => {
  it("has lists of plain words only", () => {
    expect(() => (checkSchema(bitportal), checkSchema(bitportalDoor))).not.toThrow();
  });
  it("can't be made to hold an address or a name: anything not listed is left out", () => {
    const log = new DebugLog(bitportal, { device: "desktop" }, () => 1000);
    log.add("place", { what: "https://moss.example/" as "room", result: "came-up", ms: 1200 });
    const text = log.text();
    expect(text).toContain("place · result came-up · ms 1200");
    expect(text).not.toContain("moss");
  });
  it("reads this page's and, after it, the last door's", () => {
    const s = store();
    const door = new DebugLog(bitportalDoor, { device: null }, () => 500);
    door.add("door", { way: "headset", result: "no-session", ms: 9000 });
    door.keep(s);
    const page = new DebugLog(bitportal, { device: null }, () => 500);
    page.add("menu", { result: "ready", ms: 700 });
    const text = debugText(page, s);
    expect(text.indexOf("menu · result ready")).toBeGreaterThan(-1);
    expect(text.indexOf("door · way headset · result no-session")).toBeGreaterThan(text.indexOf("The last door"));
    expect(debugText(page, null)).not.toContain("The last door");
  });
  it("names the build by the mark every page carries, and says nothing of seconds nobody counted", () => {
    const page = (content?: string) => ({ querySelector: () => (content === undefined ? null : { content }) }) as unknown as Document;
    const log = new DebugLog(bitportal, { device: "desktop", build: buildHere(page("9a49fc7ba8f5f41c722c947c67b104ea")) }, () => 500);
    expect(debugText(log, null).split("\n")[0]).toBe("bitportal · build 9a49fc7b · desktop");
    expect(buildHere(page())).toBeUndefined();
  });
  it("follows the kit's own switch: off, it notes nothing and what it held is gone, the last door's too", () => {
    const s = store();
    const log = new DebugLog(bitportal, { device: null }, () => 500, s);
    log.add("menu", { result: "ready", ms: 700 });
    const door = new DebugLog(bitportalDoor, { device: null }, () => 500);
    door.keep(s);
    followSwitch(log, () => s);
    expect(log.text()).toContain("menu · result ready");
    s.setItem(LOG_SWITCH, "0");
    followSwitch(log, () => s);
    log.add("menu", { result: "failed", ms: 900 });
    expect(debugText(log, s)).not.toMatch(/menu ·|The last door/);
    s.removeItem(LOG_SWITCH);
    followSwitch(log, () => s);
    log.add("menu", { result: "late", ms: 900 });
    expect(log.text()).toContain("menu · result late");
    expect(logsKept(() => { throw new Error("no storage here"); })).toBe(true);
  });
  it("knows the switch by the name the kit keeps it under", async () => {
    const { readFileSync, readdirSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string; readdirSync(path: URL): string[] };
    const kit = new URL("../vendor/nswp/sdk/", import.meta.url);
    const text = readdirSync(kit).filter((f) => f.endsWith(".js")).map((f) => readFileSync(new URL(f, kit), "utf8")).join("\n");
    expect(text).toContain(`WORLD_LOG_KEY = "${LOG_SWITCH}"`);
    expect(text).toContain('getItem(WORLD_LOG_KEY) !== "0"');
  });
  it("has nothing in its files that could send it", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    for (const f of ["shared/debug/log.ts", "shared/debug/bitportal.ts", "shared/debug/device.ts", "shared/debug/switch.ts", "shell/debug-sheet.ts"])
      expect(readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8")).not.toMatch(/fetch\(|sendBeacon|XMLHttpRequest|WebSocket|postMessage/);
  });
});
