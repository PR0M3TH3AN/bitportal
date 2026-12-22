import { afterEach, describe, expect, it, vi } from "vitest";
import { keepTipLine } from "../src/walk/tip-line.js";

const TIP = "We didn't hear whether your tip to Ada was paid. Check your wallet before you send it again.";
const GUEST = "The room sees a guest now.";

/** The menu's line, as the kit's controls say it. */
function lines() {
  const said: [string, string?][] = [];
  const fns = new Set<(text: string, more?: string) => void>();
  return {
    said,
    say(text: string, more?: string) {
      said.push(more ? [text, more] : [text]);
      for (const fn of [...fns]) fn(text, more);
    },
    onSay(fn: (text: string, more?: string) => void) {
      fns.add(fn);
      return () => void fns.delete(fn);
    },
    listening: () => fns.size,
  };
}
afterEach(() => vi.useRealTimers());

describe("the line of a tip open while signing out", () => {
  it("stays, with whom the room sees behind More", async () => {
    const c = lines();
    keepTipLine(c);
    c.say(TIP);
    c.say(GUEST);
    await Promise.resolve();
    expect(c.said.at(-1)).toEqual([TIP, GUEST]);
    expect(c.listening()).toBe(0);
  });
  it("covers nothing where the tip was heard of, and nothing else that is said", async () => {
    const c = lines();
    keepTipLine(c);
    c.say("21 sats went to Ada.");
    c.say(GUEST);
    c.say("Your bar is full");
    await Promise.resolve();
    expect(c.said.at(-1)).toEqual(["Your bar is full"]);
  });
  it("ends by itself", async () => {
    vi.useFakeTimers();
    const c = lines();
    keepTipLine(c);
    c.say(TIP);
    vi.advanceTimersByTime(20_000);
    c.say(GUEST);
    await Promise.resolve();
    expect(c.said.at(-1)).toEqual([GUEST]);
    expect(c.listening()).toBe(0);
  });
  it("knows the kit's own words", async () => {
    const { readdirSync, readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readdirSync(p: URL): string[]; readFileSync(p: URL, e: string): string };
    const sdk = new URL("../vendor/nswp/sdk/", import.meta.url);
    const all = readdirSync(sdk).filter((f) => f.endsWith(".js")).map((f) => readFileSync(new URL(f, sdk), "utf8")).join("\n");
    expect(all).toContain("was paid. Check your wallet before you send it again.`");
    expect(all).toContain('"The room sees a guest now."');
  });
});
