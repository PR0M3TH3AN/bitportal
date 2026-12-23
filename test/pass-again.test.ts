// The room asks again for a pass its sign-in address didn't give just then (src/walk/pass-again.ts).
import { describe, expect, it } from "vitest";
import { createPassAgain, passWaitWords, PASS_WAITS, seenByName } from "../src/walk/pass-again.js";

const made = () => {
  const timers: { fn: () => void; ms: number; off: boolean }[] = [];
  const asked: string[] = [];
  let began = 0;
  const p = createPassAgain({
    again: (why) => void asked.push(why),
    began: () => void began++,
    after: (fn, ms) => { const t = { fn, ms, off: false }; timers.push(t); return t; },
    cancel: (t) => void ((t as { off: boolean }).off = true),
  });
  return { p, timers, asked, began: () => began, fire: () => { const t = timers.at(-1)!; if (!t.off) t.fn(); } };
};

describe("a pass that didn't come", () => {
  it("is asked for again after a minute, and says so once", () => {
    const m = made();
    expect(m.p.heard("a", "slow")).toBe(false);
    expect(m.timers.map((t) => t.ms)).toEqual([60_000]);
    m.fire();
    expect(m.asked).toEqual(["slow"]);
    m.p.heard("a", "slow");
    expect(m.timers.map((t) => t.ms)).toEqual([60_000, 120_000]);
    expect(m.began()).toBe(1);
    m.fire();
    expect(m.p.heard("a", "ok")).toBe(true);
    expect(m.p.waiting).toBeNull();
  });
  it("is asked for as often as the kit asks in a world, and then no more", async () => {
    const { readFileSync, readdirSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string; readdirSync(p: URL): string[] };
    const sdk = new URL("../vendor/nswp/sdk/", import.meta.url);
    const kit = readdirSync(sdk).filter((f) => f.endsWith(".js")).map((f) => /PASS_WAITS_MIN = \[([\d, ]+)\]/.exec(readFileSync(new URL(f, sdk), "utf8"))?.[1]).find(Boolean);
    expect(kit?.split(",").map(Number)).toEqual([...PASS_WAITS]);
    const m = made();
    for (const _ of PASS_WAITS) { m.p.heard("a", "silent"); m.fire(); }
    m.p.heard("a", "silent");
    expect(m.timers).toHaveLength(PASS_WAITS.length);
    expect(m.p.waiting?.over).toBe(true);
  });
  it("is never asked for again after a no, or once nobody is waited for", () => {
    const m = made();
    m.p.heard("a", "no");
    expect(m.timers).toHaveLength(0);
    m.p.heard("a", "slow");
    m.p.stop();
    m.fire();
    expect(m.asked).toEqual([]);
    expect(m.p.heard("a", "ok")).toBe(false);
  });
  it("begins afresh for someone else, and keeps the asking already on its way", () => {
    const m = made();
    m.p.late("a");
    expect(m.timers).toHaveLength(0);
    m.p.heard("a", "silent");
    m.p.heard("a", "silent");
    expect(m.timers).toHaveLength(1);
    m.p.heard("b", "slow");
    expect(m.timers[0]!.off).toBe(true);
    expect(m.timers[1]!.ms).toBe(60_000);
    expect(m.p.heard("a", "ok")).toBe(false);
  });
  it("counts no try for one that was put off", () => {
    const m = made();
    m.p.heard("a", "silent");
    m.p.hold();
    expect(m.timers[0]!.off).toBe(true);
    m.p.heard("a", "silent");
    expect(m.timers.at(-1)!.ms).toBe(60_000);
  });
  it("says why in one line, and what happens next", () => {
    expect(passWaitWords({ why: "slow", over: false }, "bitlogin.network")).toBe("The room sees you as a guest for a moment. bitlogin.network is busy, trying again.");
    expect(passWaitWords({ why: "silent", over: true }, "bitlogin.network")).toBe("The room sees you as a guest. bitlogin.network isn't answering. Load this page again later to be named.");
  });
});

describe("a pass that comes after the room was joined", () => {
  const made = () => {
    const at = { pass: undefined as object | undefined, guest: false, joins: 0 };
    const named = seenByName({ pass: () => at.pass, seenAsGuest: () => at.guest, again: async () => { at.joins++; return true; } });
    return { at, named };
  };
  it("joins again, whichever came last: the pass or the room", async () => {
    const a = made();
    a.at.guest = true;
    expect(await a.named()).toBe(false);
    a.at.pass = {};
    expect(await a.named()).toBe(true);
    const b = made();
    b.at.pass = {};
    expect(await b.named()).toBe(false);
    b.at.guest = true;
    expect(await b.named()).toBe(true);
    expect([a.at.joins, b.at.joins]).toEqual([1, 1]);
  });
  it("once for each pass, even where the room goes on seeing a guest", async () => {
    const { at, named } = made();
    at.pass = {};
    at.guest = true;
    await named();
    await named();
    expect(at.joins).toBe(1);
    at.pass = {};
    await named();
    expect(at.joins).toBe(2);
  });
  it("never for somebody the room sees by name already: a pass renewed after three hours moves nobody", async () => {
    const { at, named } = made();
    at.pass = {};
    await named();
    at.pass = {};
    await named();
    expect(at.joins).toBe(0);
  });
});
