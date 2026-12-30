// Travel from site to site stays in VR (the owner, 2026-12-15): the kit's arriveImmersive first thing in /walk/ and,
// for a headset visitor going on into a world, in /go/, with BitBrowser's showArrival hint (go/arrive.ts).
import { describe, expect, it } from "vitest";
import { ARRIVE_SESSION_INIT } from "nswp-sdk/three";
import { ARRIVE_AS, arriveFromHeadset, askThroughKit, SESSION_INIT, showArrivalNow, type ArriveKit } from "../src/go/arrive";
import { cameFromHeadset } from "../src/shared/came-from-headset";

const read = async (path: string) => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};
const session = (name: string) => ({ name, end: async () => {} }) as unknown as XRSession;

describe("BitBrowser's showArrival", () => {
  it("is asked where the browser has it, with nothing else", () => {
    const said: string[] = [];
    const w = { nswp: { can: (n: string) => n === "showArrival", showArrival: async () => (said.push("shown"), true) } } as unknown as Window;
    expect(showArrivalNow(w)).toBe(true);
    expect(said).toEqual(["shown"]);
  });
  it("is never called where the browser doesn't say it has it, or has no nswp at all", () => {
    const said: string[] = [];
    expect(showArrivalNow({ nswp: { can: () => false, showArrival: async () => (said.push("shown"), true) } } as unknown as Window)).toBe(false);
    expect(showArrivalNow({ nswp: { can: () => true } } as unknown as Window)).toBe(false);
    expect(showArrivalNow({} as Window)).toBe(false);
    expect(said).toEqual([]);
  });
  it("a hint that throws or refuses changes nothing", () => {
    const w = { nswp: { can: () => true, showArrival: () => Promise.reject(new Error("no")) } } as unknown as Window;
    expect(showArrivalNow(w)).toBe(true);
    expect(showArrivalNow({ nswp: { can: () => { throw new Error("no"); } } } as unknown as Window)).toBe(false);
  });
});

describe("/go/ arriving from a headset", () => {
  it("shows itself, then asks the kit first thing, as the Airlock", async () => {
    const said: string[] = [];
    const kit: ArriveKit = { arriveImmersive: (o) => void said.push(`arrive ${o?.title} ${o?.accent} ${o?.immersive}`), takeArrival: () => null };
    const w = { nswp: { can: () => true, showArrival: async () => (said.push("shown"), true) } } as unknown as Window;
    expect(await arriveFromHeadset({ w, load: async () => kit })).toBe(kit);
    // Asked on the arrival alone too (kit 0.159.3): only a headset visitor's /go/ gets here.
    expect(said).toEqual(["shown", `arrive ${ARRIVE_AS.title} ${ARRIVE_AS.accent} true`]);
  });
  it("a kit that can't be loaded leaves the page as it was", async () => {
    expect(await arriveFromHeadset({ w: {} as Window, load: () => Promise.reject(new Error("offline")) })).toBeNull();
  });
  it("passing the session on takes the kit's held session, never asking twice", async () => {
    const asked: string[] = [];
    const held = session("held");
    const kit: ArriveKit = { arriveImmersive: () => {}, takeArrival: () => Promise.resolve(held) };
    expect(await askThroughKit(kit, async () => (asked.push("asked"), session("own")))()).toBe(held);
    expect(asked).toEqual([]);
  });
  it("asks itself where the kit's session came to nothing: refused, or ended before it was taken", async () => {
    const own = session("own");
    expect(await askThroughKit({ arriveImmersive: () => {}, takeArrival: () => Promise.resolve(null) }, async () => own)()).toBe(own);
    expect(await askThroughKit({ arriveImmersive: () => {}, takeArrival: () => Promise.reject(new Error("no")) }, async () => own)()).toBe(own);
  });
  it("asks itself where the kit asked for nothing, or there is no kit", async () => {
    const own = session("own");
    const kit: ArriveKit = { arriveImmersive: () => {}, takeArrival: () => null };
    expect(await askThroughKit(kit, async () => own)()).toBe(own);
    expect(await askThroughKit(null, async () => own)()).toBe(own);
  });
  it("is wired in /go/ only for a headset visitor going on, and its session passed on through the kit", async () => {
    const go = await read("src/go/airlock.ts");
    expect(go).toContain("const arriving = req.immersive ? arriveFromHeadset() : Promise.resolve(null);");
    expect(go).toContain("take: async () => takeGranted({ ask: askThroughKit(await arriving,");
    // After the ways home and to the room, which move on at once holding the session themselves.
    expect(go.indexOf("const arriving =")).toBeGreaterThan(go.indexOf('await moveOnCarried(`/walk/#back${xr1 ? "&xr=1" : ""}`'));
    // From the chunk the chamber is drawn with: one held session for both, and none of it for a desk or phone.
    const arrive = await read("src/go/arrive.ts");
    expect(arrive).toContain('import("../shared/kitArrive.js")');
    expect(await read("src/shared/kitArrive.ts")).toContain('export { arriveImmersive, sessionInit, takeArrival } from "nswp-sdk/three";');
    expect(arrive).not.toMatch(/^import (?!type)[^\n]*nswp-sdk\/three/m);
  });
});

describe("/walk/ arriving from a headset", () => {
  it("is read from the room's own address: back (or look) from a headset", () => {
    expect(cameFromHeadset("#back&xr=1")).toBe(true);
    expect(cameFromHeadset("back&you&xr=1")).toBe(true);
    expect(cameFromHeadset("#look&xr=1")).toBe(true);
    expect(cameFromHeadset("#back")).toBe(false);
    expect(cameFromHeadset("#xr=1")).toBe(false);
    expect(cameFromHeadset("#back&xr=10")).toBe(false);
    expect(cameFromHeadset("")).toBe(false);
  });
  it("asks on the arrival alone where it says so, and the same reading offers the way back in", async () => {
    const main = await read("src/walk/main.ts");
    expect(main).toContain("const fromHeadset = cameFromHeadset(location.hash);");
    expect(main).toMatch(/arriveImmersive\(\{ title: [^\n]*, immersive: fromHeadset \}\);/);
    expect(main.indexOf("const fromHeadset =")).toBeLessThan(main.indexOf("  arriveImmersive({ title: "));
    expect(main).toContain("const backToHeadset = fromHeadset || !!stood?.headset;");
  });
  it("asks first thing, before the room is built", async () => {
    const main = await read("src/walk/main.ts");
    const at = main.indexOf("  arriveImmersive({ title: ");
    expect(at).toBeGreaterThan(main.indexOf("if (enterShell()) return;"));
    expect(at).toBeLessThan(main.indexOf("renderer = new THREE.WebGLRenderer("));
    expect(at).toBeLessThan(main.indexOf("await Promise.all([document.fonts.load("));
  });
});

describe("a session this site asks for itself", () => {
  it("is asked for as the kit asks: the kit's own features where it isn't loaded, its sessionInit where it is", async () => {
    // The kit's own, so a crossing from a headset keeps hand tracking (it was local-floor alone).
    expect(SESSION_INIT).toEqual(ARRIVE_SESSION_INIT);
    const asked: XRSessionInit[] = [];
    const own = {} as XRSession;
    await askThroughKit(null, async (init) => (asked.push(init), own))();
    const added = { optionalFeatures: ["local-floor", "hand-tracking", "layers"] };
    await askThroughKit({ arriveImmersive: () => {}, takeArrival: () => null, sessionInit: () => added }, async (init) => (asked.push(init), own))();
    expect(asked).toEqual([SESSION_INIT, added]);
  });
});

it("the Airlock's stars in a headset are still for whoever switched motion off, in our menu or in the world they left", async () => {
  const { readFileSync } = (await import(["node", "fs"].join(":"))) as { readFileSync(path: URL, how: string): string };
  const vr = readFileSync(new URL("../src/go/vr.ts", import.meta.url), "utf8");
  expect(vr).toContain("const motion = (): boolean => o.controls.theme.motion && o.req.settings?.motion !== false;");
  expect(vr).toMatch(/createCrossing\(\{[^}]*\bmotion,/);
});
