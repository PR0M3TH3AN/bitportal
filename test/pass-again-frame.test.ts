// The sign-in address's frame is put in place of by another only straight after it didn't answer, and never while a
// person has something open with it (src/shared/session.ts, `askSignInAfresh`; src/walk/pass-again.ts, `askPastSilence`).
// The fault this is for (the orchestrator's reading of PR 680, 2026-12-22): a tip open as the minute ended lost its
// answer, so a payment that went through would have been told as not finished, and paid twice.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getPublicKey } from "@nswp/core";
import { askPastSilence } from "../src/walk/pass-again.js";

const ME = getPublicKey(new Uint8Array(32).fill(5));
interface Frame { answers: boolean; destroyed: boolean; tip?: (paid: unknown) => void; phone?: (ok: boolean) => void }
const frames: Frame[] = [];
/** What a client made next answers. */
let nextAnswers = false;

const makeClient = () => {
  const f: Frame = { answers: nextAnswers, destroyed: false };
  frames.push(f);
  const state = () => (f.answers ? { signedIn: true, pubkey: ME, name: "Ada" } : { signedIn: false });
  return {
    ready: () => (f.answers ? Promise.resolve(state()) : new Promise(() => {})),
    state,
    onChange: () => () => {},
    destroy: () => void (f.destroyed = true),
    // As BitLogin's own: what is asked is answered to this client, and to no other once it has been put away.
    tip: () => new Promise((done) => (f.tip = (paid) => !f.destroyed && done(paid))),
    signInFromPhone: () => ({ opened: true, done: new Promise<boolean>((done) => (f.phone = (ok) => !f.destroyed && done(ok))) }),
  };
};
vi.mock("/vendor/bitlogin/bitlogin-client.js", () => ({ createBitLoginClient: makeClient }));

/** The sleeps and the 8 s waits, run on. */
const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
const start = async () => {
  vi.resetModules();
  const session = await import("../src/shared/session.js");
  const first = session.readSignedIn();
  await pass(20_000);
  expect(await first).toBeNull();
  expect(session.signInSilent()).toBe(true);
  expect(frames).toHaveLength(1);
  let who: { pubkey: string } | null = null;
  let held = 0;
  const minuteEnds = () => askPastSilence({ once: async () => void (who = await session.readSignedIn()), silent: session.signInSilent, free: session.signInFree, afresh: session.askSignInAfresh, hold: () => void held++ });
  return { session, minuteEnds, who: () => who, held: () => held };
};

beforeEach(() => {
  vi.useFakeTimers();
  frames.length = 0;
  nextAnswers = false;
  const kept = new Map<string, string>();
  vi.stubGlobal("localStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
  vi.stubGlobal("location", new URL("https://portal.bitblocks.network/walk/"));
  vi.stubGlobal("addEventListener", () => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("a sign-in address asked again", () => {
  it("is given a new frame where the one there still doesn't answer, and that one is heard", async () => {
    const s = await start();
    nextAnswers = true;
    const done = s.minuteEnds();
    await pass(20_000);
    await done;
    expect(frames.map((f) => f.destroyed)).toEqual([true, false]);
    expect(s.who()?.pubkey).toBe(ME);
  });

  it("keeps the same frame where it answered late", async () => {
    const s = await start();
    frames[0]!.answers = true;
    const done = s.minuteEnds();
    await pass(20_000);
    await done;
    expect(frames).toHaveLength(1);
    expect(frames[0]!.destroyed).toBe(false);
    expect(s.who()?.pubkey).toBe(ME);
  });

  it("leaves a tip open as the minute ends alone, and the tip comes back with its true answer", async () => {
    const s = await start();
    const tip = s.session.tipPerson({ to: ME, sats: 21 });
    const done = s.minuteEnds();
    await pass(180_000);
    expect(frames).toHaveLength(1);
    expect(s.held()).toBe(1);
    // Paid, on BitLogin's page, three minutes on: this page hears that it went.
    frames[0]!.tip!({ preimage: "00" });
    expect(await tip).toBe(true);
    nextAnswers = true;
    await pass(60_000);
    await done;
    expect(frames.map((f) => f.destroyed)).toEqual([true, false]);
  });

  it("leaves a phone sign-in alone, and keeps its frame once that has answered", async () => {
    const s = await start();
    const phone = s.session.signInFromPhone();
    const done = s.minuteEnds();
    await pass(180_000);
    expect(frames).toHaveLength(1);
    frames[0]!.answers = true;
    frames[0]!.phone!(true);
    expect(await phone!.done).toBe(true);
    await pass(60_000);
    await done;
    expect(frames).toHaveLength(1);
    expect(s.who()?.pubkey).toBe(ME);
  });
});
