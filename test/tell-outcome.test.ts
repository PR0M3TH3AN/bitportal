import { afterEach, describe, expect, it, vi } from "vitest";
import { inBitBrowser } from "../src/shared/shell-way.js";
import { lastWord, readOutcome, refusedEnd, tellAnswerTime, tellArrival, tellCrossing, tellDoorTime, tellMessage, tellUsed } from "../src/shared/tell-outcome.js";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};
const portal = "https://portal.bitblocks.network";
/** This page in a frame of `path` on `origin`, and what it told that page. */
const framed = (origin: string, path: string) => {
  const post = vi.fn();
  const top = { location: { origin, pathname: path }, postMessage: post };
  vi.stubGlobal("window", { top, parent: top, location: { origin: portal } });
  vi.stubGlobal("location", { origin: portal });
  return post;
};
afterEach(() => vi.unstubAllGlobals());

describe("what the pages in the frame tell the page above, for the daily totals", () => {
  it("goes to this site's own page that keeps the screen, and to no other", () => {
    const own = framed(portal, "/shell/");
    tellCrossing("headset", "went");
    tellArrival("room", true);
    expect(own.mock.calls[0]).toEqual([{ nswp: "outcome", name: "crossing", a: "headset", b: "went" }, portal]);
    expect(own.mock.calls[1]![0]).toMatchObject({ name: "arrive", a: "room", b: "drawn", ms: expect.any(Number) });
    for (const post of [framed("https://other.test", "/shell/"), framed(portal, "/")]) {
      tellCrossing("page", "went");
      expect(post).not.toHaveBeenCalled();
    }
  });
  it("is taken from a page that has just gone, which the browser names no window for: from this site alone, and an outcome alone", () => {
    vi.stubGlobal("location", { origin: portal });
    const said = { nswp: "outcome", name: "message", a: "confirmed", b: "codex" };
    expect(lastWord({ source: null, origin: portal, data: said })).toBe(true);
    // A window that is there is the frame's or it isn't: the shell compares it.
    expect(lastWord({ source: {} as Window, origin: portal, data: said })).toBe(false);
    expect(lastWord({ source: null, origin: "https://other.test", data: said })).toBe(false);
    for (const data of [{ nswp: "here", at: "/walk/" }, { nswp: "whole", to: "/" }, { bitportal: "renew" }, null, "outcome"]) expect(lastWord({ source: null, origin: portal, data })).toBe(false);
  });
  it("is read as listed words and a time, and nothing else gets through", () => {
    expect(readOutcome({ nswp: "outcome", name: "crossing", a: "page", b: "not-here", to: "https://x.test", ms: 5 })).toEqual({ name: "crossing", a: "page", b: "not-here" });
    expect(readOutcome({ name: "arrive", a: "cyberspace", b: "drawn", ms: 1200 })).toEqual({ name: "arrive", a: "cyberspace", b: "drawn", ms: 1200 });
    for (const bad of [null, "arrive", { name: "place", a: "room", b: "came-up" }, { name: "crossing", a: "page", b: "https://x.test" }, { name: "arrive", a: "The Grove", b: "drawn" }]) expect(readOutcome(bad)).toBeNull();
  });
  it("tells how a message to one of their agents ended, and never which or what", async () => {
    const own = framed(portal, "/shell/");
    tellMessage("answered", "claude");
    tellAnswerTime(2512.7, "codex");
    expect(own.mock.calls.map(([said]) => said)).toEqual([
      { nswp: "outcome", name: "message", a: "answered", b: "claude" }, { nswp: "outcome", name: "answer-time", b: "codex", ms: 2513 }]);
    for (const [said] of own.mock.calls) expect(readOutcome({ ...said, session: "s", text: "private" })).toEqual(Object.fromEntries(Object.entries(said).filter(([k]) => k !== "nswp")));
    for (const bad of [{ name: "message", a: "answered", b: "my laptop" }, { name: "message", a: "private words", b: "claude" }, { name: "message", a: "sent" },
      { name: "answer-time", b: "codex" }, { name: "answer-time", b: "codex", ms: Infinity }, { name: "answer-time", b: "The Grove", ms: 5 }]) expect(readOutcome(bad)).toBeNull();
    const shell = await read("src/shell/main.ts");
    expect(shell).toContain('countOutcome("world", told.name, timeWord(told.ms), told.b)');
  });
  it("tells that BitAgents was used, and where from: the room's menu or a headset", async () => {
    const own = framed(portal, "/shell/");
    tellUsed("vr");
    expect(own.mock.calls.map(([said]) => said)).toEqual([{ nswp: "outcome", name: "used-today", a: "vr" }]);
    expect(readOutcome({ name: "used-today", a: "menu", b: "npub1x" })).toEqual({ name: "used-today", a: "menu" });
    for (const a of ["page", "The Grove", 5]) expect(readOutcome({ name: "used-today", a })).toBeNull();
    expect(await read("src/shell/main.ts")).toContain('countOutcome("world", told.name, told.a, device)');
  });
  it("tells how long a door took, as a time alone, and not in BitBrowser", async () => {
    const own = framed(portal, "/shell/");
    tellDoorTime(412.6);
    expect(own.mock.calls.map(([said]) => said)).toEqual([{ nswp: "outcome", name: "door-time", ms: 413 }]);
    expect(readOutcome({ name: "door-time", ms: 413, a: "The Grove", to: "https://x.test" })).toEqual({ name: "door-time", ms: 413 });
    for (const ms of [undefined, -5, NaN, "400"]) expect(readOutcome({ name: "door-time", ms })).toBeNull();
    vi.stubGlobal("window", { ...(window as object), nswp: { navigate: () => {} } });
    own.mockClear();
    if (inBitBrowser()) tellDoorTime(400);
    expect(inBitBrowser()).toBe(true);
    expect(own).not.toHaveBeenCalled();
    expect(await read("src/shell/main.ts")).toContain('countOutcome("world", told.name, waitWord(told.ms), device)');
  });
  it("tells it only where a door was gone straight through, at a desk and in a headset", async () => {
    const go = await read("src/go/airlock.ts");
    expect(go.match(/tellDoorTime\(/g)).toHaveLength(1);
    expect(go).toContain("if (straight && pressedAt !== null) tellDoorTime(Date.now() - pressedAt);");
    const room = await read("src/walk/main.ts");
    expect(room.match(/tellDoorTime\(/g)).toHaveLength(1);
    expect(room).toContain("if (done.straightAt) tellDoorTime(done.straightAt - pressed);");
    expect(await read("src/walk/vr-airlock.ts")).toContain('if (crossing === "straight" && !held) return go(true);');
  });
  it("says why a door couldn't be opened only as one of four kinds", () => {
    expect(["destination_unresolved", "block_list_unread", "adult_not_allowed", "operator_blocked_maker", "anything_else"].map(refusedEnd)).toEqual(["not-found", "unreachable", "not-here", "not-here", "failed"]);
  });
  it("uses only words BitPulse's script takes", async () => {
    const script = await read("src/shared/usage-client.js");
    expect(script).toContain('"browser headset page",\n        "went stayed failed unreachable not-here not-found"');
    expect(script).toContain('"sent confirmed read answered failed silent",\n        "claude codex"');
    expect(script).toMatch(/"used-today": \[\s*"bitagents",\s*1,\s*"page browser-panel menu vr",\s*"@device",\s*"day"/);
    expect(script).toContain('"answer-time": ["bitagents", 300, "@time", "claude codex", "day"]');
    expect(script).toMatch(/"door-time": \[\s*"bitportal",\s*10,\s*"@wait",\s*"quest-3s bitbrowser phone desktop unknown",\s*\]/);
    expect(script).toContain('arrive: ["bitportal", 1, "room cyberspace", "drawn no-graphics"]');
  });
  it("is heard only from this site's own page in the frame", async () => {
    expect(await read("src/shell/main.ts")).toContain('said.nswp === "outcome" && e.origin === location.origin');
  });
});
