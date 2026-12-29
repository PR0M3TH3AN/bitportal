import { afterEach, expect, it, vi } from "vitest";
import { onArrival, supportsVr } from "../src/walk/arrival-loads.js";
import { askAgain } from "../src/shared/ask-again.js";

afterEach(() => vi.unstubAllGlobals());

it("asks once, only on the direct route, with the same module and VR answer for both completion orders", async () => {
  let seed = 0xf001;
  const next = () => seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  for (let i = 0; i < 320; ++i) {
    const direct = (next() >>> 16) % 2 === 0;
    const slow = (next() >>> 16) % 2 === 0;
    const kind = next() % 6;
    let checks = 0;
    vi.stubGlobal("navigator", {
      get xr() {
        if (kind === 0) throw Error("no access");
        if (kind === 1) return undefined;
        return { isSessionSupported(mode: string) {
          if (mode === "immersive-vr") checks++;
          if (kind === 2) throw Error("unsupported");
          if (kind === 3) return Promise.reject(Error("unavailable"));
          return Promise.resolve(kind === 5);
        } };
      },
    });
    const vr = supportsVr();
    expect(checks).toBe(kind < 2 ? 0 : 1);
    let calls = 0;
    const module = { id: next() };
    let finish!: () => void;
    const pending = new Promise<typeof module>(resolve => { finish = () => resolve(module); });
    const file = onArrival(direct, () => { calls++; return pending; });
    expect(calls).toBe(direct ? 1 : 0);
    if (!slow) { finish(); await vr; }
    const wanted = file();
    if (slow) finish();
    expect(await wanted).toBe(module);
    expect(await vr).toBe(kind === 5);
    expect(calls).toBe(1);
  }
});

it("keeps askAgain available after a failed early import and a failed retry", async () => {
  const tried: string[] = [];
  const offline = Object.assign(async () => { throw Error("offline"); }, { toString: () => '() => import("./place.js")' });
  const file = onArrival(true, askAgain(offline, "https://portal.test/walk/main.js", async url => {
    tried.push(url);
    if (tried.length === 1) throw Error("still offline");
    return "ready";
  }));
  await new Promise(resolve => setTimeout(resolve, 0));
  await expect(file()).rejects.toThrow("still offline");
  expect(await file()).toBe("ready");
  expect(tried).toEqual(["https://portal.test/walk/place.js?again=2", "https://portal.test/walk/place.js?again=3"]);
});

it("does not put the VR probe behind the fonts or the direct import behind door ranking and program warmup", async () => {
  const { readFileSync } = await import(/* @vite-ignore */ ["node", "fs"].join(":")) as { readFileSync(path: string, encoding: string): string };
  const main = readFileSync("src/walk/main.ts", "utf8");
  const order = ["arriveImmersive({", "xrDevice.installRuntime(", "vrReady = supportsVr()", "await Promise.all([document.fonts.load(",
    "await vrReady", "renderer = new THREE.WebGLRenderer(", "onArrival(startsInCyberspace,", "await buildDoors();", "await kitThree.warmPrograms("];
  let at = -1;
  for (const word of order) {
    at = main.indexOf(word, at + 1);
    expect(at, word).toBeGreaterThan(-1);
  }
  expect(main).toContain("await Promise.all([cyberspaceFile(), loadPool()])");
});
