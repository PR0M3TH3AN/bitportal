import { describe, expect, it } from "vitest";
import { checkReport, checkSchema, DebugLog, type Schema } from "nswp-sdk/debug-log";
import { whereItRan } from "@nswp/core";
import { bitportal, bitportalDoor } from "../src/shared/debug/bitportal.js";
import { buildHere } from "../src/shared/debug/device.js";
import { followSwitch, LOG_SWITCH, logsKept } from "../src/shared/debug/switch.js";
import { bitportalShared, faultLog } from "../src/shell/fault-log.js";

const store = () => {
  const kept = new Map<string, string>();
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
};
const nowhere = () => { throw new Error("no storage here"); };
const ran = whereItRan({ agent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36", kit: "0.174.0" });
const OURS = "https://grove.bitblocks.network";
/** A visit: the page before this one, this page and the last door, each with something noted, BitLogin's panel too. */
const visit = () => {
  const tab = store();
  const device = store();
  const before = new DebugLog(bitportal, { ran }, () => 500, tab);
  before.add("place", { what: "door", result: "came-up", ms: 300 });
  before.add("panel", { result: "allowed", ms: 4000 });
  before.keep();
  const door = new DebugLog(bitportalDoor, { ran }, () => 500);
  door.add("door", { way: "headset", result: "no-session", ms: 9000 });
  door.keep(device);
  const page = new DebugLog(bitportal, { ran, build: "9a49fc7b" }, () => 500, tab);
  page.add("menu", { result: "ready", ms: 700 });
  page.add("panel", { result: "window", ms: 900 });
  return { page, device, log: faultLog(page, () => device, (o) => o === OURS) };
};

describe("BitPortal's own fault log", () => {
  it("has lists of plain words only", () => {
    for (const words of [bitportal, bitportalDoor, bitportalShared]) expect(() => checkSchema(words)).not.toThrow();
  });
  it("can't be made to hold an address or a name: anything not listed is left out", () => {
    const log = new DebugLog(bitportal, { ran }, () => 1000);
    log.add("place", { what: "https://moss.example/" as "room", result: "came-up", ms: 1200 });
    expect(log.text()).toContain("place · result came-up · ms 1200");
    expect(log.text()).not.toContain("moss");
  });
  it("names the build by the mark every page carries", () => {
    const page = (content?: string) => ({ querySelector: () => (content === undefined ? null : { content }) }) as unknown as Document;
    expect(buildHere(page("9a49fc7ba8f5f41c722c947c67b104ea"))).toBe("9a49fc7b");
    expect(buildHere(page())).toBeUndefined();
  });
});

describe("the log as the kit's menu takes it", () => {
  it("is this page's, the one before it and the last door's, each passing the kit's own checks", () => {
    const parts = visit().log.parts(false);
    expect(parts.map((p) => p.which)).toEqual(["now", "before", "door"]);
    for (const p of parts) expect(checkReport(p.report, p.words)).toBe(true);
    expect(JSON.stringify(parts)).toContain("no-session");
    // On this page's own screen BitLogin's panel is in it.
    expect(parts[0]!.report.events.map((e) => e[2])).toContain("panel");
  });
  it("says nothing of BitLogin's panel to a world's page, in the lines or in the list of words", () => {
    const { log } = visit();
    const parts = log.parts(true);
    expect(parts.map((p) => p.which)).toEqual(["now", "before", "door"]);
    expect(JSON.stringify(parts)).not.toMatch(/panel|allowed|window|never-ready|made-again/);
    // The rest is there, and still passes the checks a world's kit makes of it.
    expect(parts[0]!.report.events.map((e) => e[2])).toEqual(["menu"]);
    expect(parts[1]!.report.events.map((e) => e[2])).toEqual(["place"]);
    for (const p of parts) expect(checkReport(p.report, p.words as Schema)).toBe(true);
    // Handing it over takes nothing from this page's own.
    expect(JSON.stringify(log.parts(false))).toContain("panel");
  });
  it("is for this site's own places only", async () => {
    const { log } = visit();
    expect([log.ours!(OURS), log.ours!("https://moss.example")]).toEqual([true, false]);
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const menu = readFileSync(new URL("../src/shell/menu.ts", import.meta.url), "utf8");
    expect(menu).toContain("log: faultLog(o.log, () => localStorage, (origin) => origin === location.origin || SHELL_WORLDS.includes(origin)),");
  });
  it("cleared, forgets all three and goes on", () => {
    const { page, log } = visit();
    log.clear();
    expect(log.parts(false).map((p) => [p.which, p.report.events.length])).toEqual([["now", 0]]);
    page.add("menu", { result: "late", ms: 900 });
    expect(log.parts(false)[0]!.report.events).toHaveLength(1);
  });
  it("turned off, forgets all three, notes nothing and is kept so; on again, it starts empty", () => {
    const { page, device, log } = visit();
    log.setOn(false);
    page.add("menu", { result: "failed", ms: 900 });
    expect([log.on(), device.getItem(LOG_SWITCH), logsKept(() => device)]).toEqual([false, "0", false]);
    expect(log.parts(false).map((p) => [p.which, p.report.events.length])).toEqual([["now", 0]]);
    log.setOn(true);
    expect([log.on(), device.getItem(LOG_SWITCH)]).toEqual([true, null]);
    page.add("menu", { result: "late", ms: 900 });
    expect(log.parts(false)[0]!.report.events).toHaveLength(1);
  });
  it("works where the browser keeps nothing: the switch holds for this page", () => {
    const page = new DebugLog(bitportal, { ran: null }, () => 500);
    const log = faultLog(page, nowhere, () => false);
    log.setOn(false);
    expect(log.on()).toBe(false);
    log.setOn(true);
    log.clear();
    expect(log.parts(true).map((p) => p.which)).toEqual(["now"]);
    expect(logsKept(nowhere)).toBe(true);
  });
  it("drops a log the last version of this page kept, whole", () => {
    const device = store();
    device.setItem("bitpulse.debug.bitportal-door", JSON.stringify({ at: Date.now(), report: { v: 1, app: "bitportal-door", build: null, device: null, events: [], seconds: [] } }));
    expect(faultLog(new DebugLog(bitportal, { ran }, () => 500), () => device, () => false).parts(false).map((p) => p.which)).toEqual(["now"]);
  });
});

describe("the switch, one for the world's log and this one", () => {
  it("is followed where another page of this site changed it, the last door's log gone with it", () => {
    const { page, device, log } = visit();
    followSwitch(page, () => device);
    expect(log.parts(false)).toHaveLength(3);
    device.setItem(LOG_SWITCH, "0");
    followSwitch(page, () => device);
    expect([log.on(), log.parts(false).length]).toEqual([false, 1]);
    device.removeItem(LOG_SWITCH);
    followSwitch(page, () => device);
    expect(log.on()).toBe(true);
  });
  it("is known by the name the kit keeps it under", async () => {
    const { readFileSync, readdirSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string; readdirSync(path: URL): string[] };
    const kit = new URL("../vendor/nswp/sdk/", import.meta.url);
    const text = readdirSync(kit).filter((f) => f.endsWith(".js")).map((f) => readFileSync(new URL(f, kit), "utf8")).join("\n");
    expect(text).toContain(`WORLD_LOG_KEY = "${LOG_SWITCH}"`);
    expect(text).toContain('getItem(WORLD_LOG_KEY) !== "0"');
  });
  it("has nothing in its files that could send it", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    for (const f of ["shared/debug/bitportal.ts", "shared/debug/device.ts", "shared/debug/switch.ts", "shell/fault-log.ts"])
      expect(readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8")).not.toMatch(/fetch\(|sendBeacon|XMLHttpRequest|WebSocket|postMessage/);
  });
});
