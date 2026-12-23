import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { markReloaded } from "nswp-sdk/keep-open";
import { ANSWER_MS, askAround, fillAgain, isRenewing, keepFill, markRoom, type Renewing } from "../src/shared/renew.js";

const store = () => {
  const kept = new Map<string, string>();
  return { kept, getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
};
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the mark for the room, after the tab was loaded again", () => {
  it("is the kit's own, to the letter", () => {
    const [ours, kits] = [store(), store()];
    markRoom("/walk/cyberspace/?a=1#b", ours, 1_800_000_000);
    markReloaded("/walk/cyberspace/", { storage: kits, now: () => 1_800_000_000 });
    expect([...ours.kept]).toEqual([...kits.kept]);
    expect(ours.kept.size).toBe(1);
  });
  it("is left for our own room and Cyberspace only", () => {
    const s = store();
    for (const at of ["/go/?to=x", "https://grove.bitblocks.network/", "/computers/", "/"]) markRoom(at, s);
    expect(s.kept.size).toBe(0);
  });
  it("is left only where the page around was itself loaded again, for the place it goes back to, and not where it was asked to open one", async () => {
    const main = await read("src/shell/main.ts");
    expect(main.match(/markRoom\(/g)?.length).toBe(1);
    expect(main).toContain("if (loadedAgain()) markRoom(kept);");
    expect(main).not.toContain("nswp-sdk/keep-open");
  });
});

describe("a filled screen, over the reload", () => {
  it("is asked for once, and only where it was filled", () => {
    const s = store();
    expect(fillAgain(s)).toBe(false);
    keepFill(true, s);
    expect(fillAgain(s)).toBe(true);
    expect(fillAgain(s)).toBe(false);
    keepFill(true, s);
    keepFill(false, s);
    expect(fillAgain(s)).toBe(false);
  });
});

describe("the room asks the page around it: one reload, never two", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());
  const asked = () => {
    let say: (a: Renewing) => void = () => {};
    const heard = { ask: vi.fn(), going: vi.fn(), stopped: vi.fn(), done: "waiting" as string | boolean };
    void askAround({ ask: heard.ask, going: heard.going, hear: (fn) => ((say = fn), heard.stopped) }).then((alone) => (heard.done = alone));
    return { heard, say: (a: Renewing) => say(a) };
  };
  it("an older page around says nothing: the room goes alone, after a moment", async () => {
    const { heard } = asked();
    await vi.advanceTimersByTimeAsync(ANSWER_MS - 1);
    expect(heard.done).toBe("waiting");
    await vi.advanceTimersByTimeAsync(1);
    expect(heard).toMatchObject({ done: true, stopped: expect.anything() });
    expect(heard.stopped).toHaveBeenCalledTimes(1);
  });
  it("it won't: the room goes alone at once", async () => {
    const { heard, say } = asked();
    say("no");
    await vi.advanceTimersByTimeAsync(0);
    expect(heard.done).toBe(true);
    expect(heard.going).not.toHaveBeenCalled();
  });
  it("it is going, however slowly: the room keeps still", async () => {
    const { heard, say } = asked();
    say("going");
    expect(heard.going).toHaveBeenCalledTimes(1);
    say("no");
    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(heard.done).toBe("waiting");
  });
  it("it stayed after all: nothing is loaded again", async () => {
    const { heard, say } = asked();
    say("going");
    say("stayed");
    await vi.advanceTimersByTimeAsync(0);
    // The kit says nothing at "": they have just chosen it.
    expect(heard.done).toBe("");
  });
  it("hears only its own words", () => {
    for (const d of [null, "going", { answer: "going" }, { bitportal: "renew" }, { bitportal: "renew", answer: "yes" }]) expect(isRenewing(d)).toBeNull();
    expect(isRenewing({ bitportal: "renew", answer: "no" })).toBe("no");
  });
  it("asks at a press only, never in a headset, and only where the sign-in surely stays; and nothing of theirs is lost by it", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("if (!manual || !inShell() || renderer.xr.isPresenting || !signInKept) return Promise.resolve(true);");
    expect(room).toContain("const signInKept = !(signedInKey || knownSignedIn()) || keptSignIn();");
    const menu = await read("src/shell/menu.ts");
    expect(menu).toContain("mayRenew: () => !presenting() && !o.panelOpen() && !computersWindow.running && agentsHere.tab.staying()?.waits() !== true && agentsHere.tab.staying()?.keep() !== false,");
  });
});
