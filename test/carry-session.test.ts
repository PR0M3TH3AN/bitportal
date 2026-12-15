import { describe, expect, it } from "vitest";

const carry = await import("../src/shared/carry-session.js");

/** A headset's browser, stood in: what sessions were asked of it, in turn with where the page went. */
const browser = () => {
  const said: string[] = [];
  const xr = { requestSession: async (mode: string) => (said.push(`session ${mode}`), { end: async () => {} }) } as unknown as XRSystem;
  return { said, xr, go: (h: string) => void said.push(`go ${h}`) };
};

describe("passing a headset session on through /go/", () => {
  it("moves at once, asking nothing, where it isn't to carry one", async () => {
    const b = browser();
    const started = Date.now();
    await carry.moveOnCarried("/walk/#back&xr=1", false, { xr: b.xr, go: b.go, wait: 2000 });
    expect(b.said).toEqual(["go /walk/#back&xr=1"]);
    expect(Date.now() - started).toBeLessThan(200);
  });

  it("with no grant in time, moves on as before, asking nothing", async () => {
    const b = browser();
    await carry.moveOnCarried("/walk/#back&xr=1", true, { xr: b.xr, go: b.go, wait: 30 });
    expect(b.said).toEqual(["go /walk/#back&xr=1"]);
    expect(carry.holdingForTest()).toBe(false);
  });

  it("granted, takes the session first and moves while holding it, never after", async () => {
    const b = browser();
    const moving = carry.moveOnCarried("/walk/#back&xr=1", true, { xr: b.xr, go: b.go, wait: 5000 });
    carry.grantForTest();
    await moving;
    expect(b.said).toEqual(["session immersive-vr", "go /walk/#back&xr=1"]);
    expect(carry.holdingForTest()).toBe(true);
  });

  it("a session refused is no reason not to go", async () => {
    const said: string[] = [];
    const xr = { requestSession: async () => Promise.reject(new Error("no")) } as unknown as XRSystem;
    await carry.moveOnCarried("/walk/#look&xr=1", true, { xr, go: (h) => void said.push(h), wait: 10 });
    expect(said).toEqual(["/walk/#look&xr=1"]);
  });

  it("the passes from /go/ to the room carry it only in BitBrowser, from a headset, in a page of its own", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const airlock = readFileSync(new URL("../src/go/airlock.ts", import.meta.url), "utf8");
    expect(airlock).toContain("const carriesOn = (fromHeadset: boolean): boolean => fromHeadset && inBitBrowser() && !inShell();");
    // Every way /go/ sends a visitor on to the room, and none left to `location.replace` alone.
    expect(airlock.match(/await moveOnCarried\(/g)).toHaveLength(3);
    expect(airlock).not.toMatch(/location\.replace\(/);
  });
});

describe("passing on a session the kit asked for first thing", () => {
  it("takes it with the page's own ask, not the browser's", async () => {
    const b = browser();
    const kitHeld = { end: async () => {} } as unknown as XRSession;
    await carry.releaseHeld();
    carry.grantForTest();
    expect(await carry.takeGranted({ xr: b.xr, ask: async () => kitHeld })).toBe(kitHeld);
    expect(b.said).toEqual([]);
    await carry.releaseHeld();
  });
});
