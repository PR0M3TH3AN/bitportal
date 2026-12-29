import { expect, it } from "vitest";
import { maybeInHeadset, ONCE_KEY, onceMore, type OnceMore } from "../src/opening/once-more.js";

const kept = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const page = (o: Partial<OnceMore> = {}) => {
  const seen = { reloads: 0, asked: 0 };
  return { seen, o: { storage: kept(), headset: false, answers: async () => (seen.asked++, true), reload: () => void seen.reloads++, ...o } satisfies OnceMore };
};

it("loads the page again once in a tab, and never a second time", async () => {
  const { seen, o } = page();
  expect(await onceMore(o)).toBe(true);
  expect(await onceMore(o)).toBe(false);
  expect(seen).toEqual({ reloads: 1, asked: 1 });
});

it("two files gone at once are one reload", async () => {
  const { seen, o } = page();
  expect((await Promise.all([onceMore(o), onceMore(o)])).filter(Boolean)).toHaveLength(1);
  expect(seen.reloads).toBe(1);
});

it("a site that doesn't answer is not loaded again, and the once is still to be had", async () => {
  for (const answers of [async () => false, async () => { throw new Error("no connection"); }]) {
    const { seen, o } = page({ answers });
    expect(await onceMore(o)).toBe(false);
    expect(seen.reloads).toBe(0);
    expect(o.storage?.getItem(ONCE_KEY)).toBeNull();
  }
});

it("never without a press in a headset, nor in a tab that can't keep that it did", async () => {
  for (const no of [{ headset: true }, { storage: null }, { storage: { getItem: () => null, setItem: () => {}, removeItem: () => {} } }, { storage: { ...kept(), setItem: () => { throw new Error("full"); } } }]) {
    const { seen, o } = page(no);
    expect(await onceMore(o)).toBe(false);
    expect(seen).toEqual({ reloads: 0, asked: 0 });
  }
});

it("knows a headset's browser by its name, and one that comes back in VR by the address", () => {
  const phone = "Mozilla/5.0 (Linux; Android 15) Chrome/143.0 Mobile Safari/537.36";
  expect(maybeInHeadset("Mozilla/5.0 (X11; Linux x86_64; Quest 3) OculusBrowser/36.0 Chrome/140 VR", "")).toBe(true);
  expect(maybeInHeadset(phone, "#back&xr=1")).toBe(true);
  expect(maybeInHeadset(phone, "#xr=1")).toBe(true);
  expect(maybeInHeadset(phone, "#to=%2Fwalk%2F&fill=1")).toBe(false);
  expect(maybeInHeadset(phone, "#room=xr=10")).toBe(false);
});
