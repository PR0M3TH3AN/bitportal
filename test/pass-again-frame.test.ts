// The sign-in address's frame is put in place of by another only straight after it didn't answer, and never while a
// person has something open with it (src/shared/session.ts, `askSignInAfresh`; src/walk/pass-again.ts, `askPastSilence`).
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getPublicKey } from "@nswp/core";
import { askPastSilence } from "../src/walk/pass-again.js";

const ME = getPublicKey(new Uint8Array(32).fill(5));
interface Frame { answers: boolean; destroyed: boolean; asked?: boolean; tips?: number; tip?: (paid: unknown, why?: string) => void; phone?: (ok: boolean) => void }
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
    signIn: () => { f.asked = true; return Promise.resolve(false); },
    propose: () => { f.asked = true; return Promise.resolve(null); },
    tip: (_: unknown, o?: { why?: (reason: string) => void }) => new Promise((done) => (f.tips = (f.tips ?? 0) + 1) && (f.tip = (paid, why) => { if (f.destroyed) return; if (why) o?.why?.(why); done(paid); })),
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

  it("leaves a tip in progress as the minute ends alone", async () => {
    const s = await start();
    const tip = s.session.tipPerson({ to: ME, sats: 21 });
    const done = s.minuteEnds();
    await pass(180_000);
    expect(frames).toHaveLength(1);
    expect(s.held()).toBe(1);
    // Paid, on BitLogin's page, three minutes on: this page hears that it went.
    frames[0]!.tip!({ preimage: "00" });
    expect(await tip).toEqual({ is: "paid", preimage: "00", proven: false });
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

  it("isn't asked for anything else while a tip is in progress, and a line says so", async () => {
    const { session } = await start();
    frames[0]!.answers = true;
    const tip = session.tipPerson({ to: ME, sats: 21 });
    expect(session.stillOpenWords()).toBe(`Your tip is still open at ${session.signInHost()}. Finish it there first, then press this again.`);
    expect(await session.askFor("bag")).toBe("open");
    expect(await session.signIn()).toBe(false);
    expect(await session.switchAccount()).toBe(false);
    expect(session.signInWindow("ask")).toBeNull();
    expect(session.signInFromPhone()).toBeNull();
    expect(await session.secureAccount()).toBe("not");
    expect(await session.proposeToPerson({ kind: 5, content: "", tags: [] })).toBeNull();
    expect(await session.tipPerson({ to: ME, sats: 21 })).toEqual({ is: "refused", words: session.stillOpenWords() });
    expect(frames).toHaveLength(1);
    expect(frames[0]!.asked).toBeUndefined();
    expect(frames[0]!.tips).toBe(1);
    frames[0]!.tip!({ preimage: "00" });
    expect(await tip).toEqual({ is: "paid", preimage: "00", proven: false });
    // Done: the same press asks now.
    expect(session.stillOpenWords()).toBe("");
    void session.askFor("bag");
    await pass(20_000);
    expect(frames.length).toBeGreaterThan(1);
    expect(frames[1]!.asked).toBe(true);
  });

  it("says of a tip with no yes that it isn't known", async () => {
    const { session } = await start();
    const { readdirSync, readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readdirSync(p: URL): string[]; readFileSync(p: URL, e: string): string };
    const tip = session.tipPerson({ to: ME, sats: 21 });
    frames[0]!.tip!(null);
    expect(await tip).toEqual({ is: "unanswered" });
    expect(session.stillOpenWords()).toBe("");
    // The kit's words for that, as the room says them.
    const sdk = new URL("../vendor/nswp/sdk/", import.meta.url);
    expect(readdirSync(sdk).some((f) => f.endsWith(".js") && readFileSync(new URL(f, sdk), "utf8").includes("was paid. Check your wallet before you send it again."))).toBe(true);
    // Never asked at all: that is sure.
    expect(await session.tipPerson({ sats: 21 })).toEqual({ is: "refused", words: "Nothing was sent: the tip couldn't be asked for." });
  });

  it("says of a tip that ended without a yes what BitLogin said of it", async () => {
    const { session } = await start();
    const ends = async (why: string) => {
      const tip = session.tipPerson({ to: ME, sats: 21 });
      frames[0]!.tip!(null, why);
      return tip;
    };
    expect(await ends("declined")).toEqual({ is: "declined" });
    expect(await ends("open")).toEqual({ is: "refused", words: `Something is still open at ${session.signInHost()}. Finish it there first, then press this again.` });
    // Pressed, and how it ended isn't known; and a word this page doesn't know is no surer.
    expect(await ends("unclear")).toEqual({ is: "unanswered" });
    expect(await ends("later")).toEqual({ is: "unanswered" });
    // A no of one tip says nothing of the next.
    expect(await ends("")).toEqual({ is: "unanswered" });
  });
});
