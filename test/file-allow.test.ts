// Sharing a file asks BitLogin first whether it holds the visitor's yes, and opens its window only where it doesn't
// (src/shared/session.ts, `askFor`). A blocked window was taken for a no at every press (the owner, 2026-12-22).
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getPublicKey } from "@nswp/core";

const ME = getPublicKey(new Uint8Array(32).fill(5));
interface Made { files: boolean; windows: number; destroyed: boolean }
const made: Made[] = [];
/** The page's own frame, and what was signed: in a frame asked for files or not, and its kind. */
let first: Made | undefined;
const signed: [boolean, number][] = [];
/** The whole set each frame asked for, as it was made. */
const sets: number[][] = [];
/** What BitLogin holds them for, whether its window opens, how long its frame takes, and whether it signs for a file. */
const bitlogin = { holds: true, opens: true, loads: 0, signs: true, guest: false };

vi.mock("/vendor/bitlogin/bitlogin-client.js", () => ({
  createBitLoginClient: ({ permissions }: { permissions: { sign: number[] } }) => {
    const me: Made = { files: permissions.sign.includes(24242), windows: 0, destroyed: false };
    made.push(me);
    sets.push(permissions.sign);
    const state = () => bitlogin.guest ? { signedIn: false, guest: true, pubkey: ME, needsMore: true } :
      !me.files || bitlogin.holds ? { signedIn: true, pubkey: ME } : { signedIn: false, needsMore: true };
    const loaded = new Promise<void>((done) => setTimeout(done, bitlogin.loads));
    return {
      ready: async () => (await loaded, state()),
      state,
      onChange: () => () => {},
      destroy: () => void (me.destroyed = true),
      signIn: async () => { await loaded; me.windows++; if (bitlogin.opens) bitlogin.holds = true; return bitlogin.opens; },
      signEvent: async (t: { kind: number }) => { signed.push([me.files, t.kind]); if (!bitlogin.signs) throw new Error("refused"); return {}; },
      nip44: { encrypt: async () => "" },
    };
  },
}));

const start = async () => {
  vi.resetModules();
  made.length = 0;
  const session = await import("../src/shared/session.js");
  await session.readSignedIn();
  first = made[0];
  made.length = signed.length = sets.length = 0;
  return session;
};
beforeEach(() => {
  made.length = 0;
  Object.assign(bitlogin, { holds: true, opens: true, loads: 0, signs: true, guest: false });
  const kept = new Map<string, string>();
  vi.stubGlobal("localStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
  vi.stubGlobal("location", new URL("https://portal.bitblocks.network/agents/"));
  vi.stubGlobal("addEventListener", () => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("opens no window where BitLogin holds their yes already, also in a browser that would block it", async () => {
  bitlogin.opens = false;
  const session = await start();
  expect(await session.askFor("agent-files")).toBe("allowed");
  expect(made).toEqual([{ files: true, windows: 0, destroyed: false }]);
  expect(session.canShareAgentFiles()).toBe(true);
  expect(await session.askFor("agent-files")).toBe("allowed");
  expect(made).toHaveLength(1);
});

it("asks once in its window where it doesn't", async () => {
  bitlogin.holds = false;
  const session = await start();
  expect(await session.askFor("agent-files")).toBe("allowed");
  expect(made).toEqual([{ files: true, windows: 1, destroyed: false }]);
});

it("keeps the frame ready where the window was blocked, however slowly it loaded: the next press opens it", async () => {
  Object.assign(bitlogin, { holds: false, opens: false });
  // Loading the page's code takes real time, so the clock is held only from here.
  const session = await start();
  vi.useFakeTimers();
  bitlogin.loads = 4000;
  const first = session.askFor("agent-files");
  await vi.advanceTimersByTimeAsync(5000);
  expect(await first).toBe("blocked");
  expect(made).toEqual([{ files: true, windows: 1, destroyed: false }]);
  Object.assign(bitlogin, { opens: true, loads: 0 });
  const second = session.askFor("agent-files");
  await vi.advanceTimersByTimeAsync(100);
  expect(await second).toBe("allowed");
  expect(made).toEqual([{ files: true, windows: 2, destroyed: false }]);
});

it("asks in the window after BitLogin refused to sign for a file it said it holds them for", async () => {
  const session = await start();
  expect(await session.askFor("agent-files")).toBe("allowed");
  bitlogin.signs = false;
  const vault = await session.quietVault(ME);
  await expect(vault!.sign({ kind: 24242, created_at: 1, tags: [], content: "" })).rejects.toThrow();
  expect(session.canShareAgentFiles()).toBe(false);
  expect(await session.askFor("agent-files")).toBe("allowed");
  expect(made.at(-1)!.windows).toBe(1);
});

it("keeps the window ready after such a refusal too, where its frame is slow and the browser blocks it", async () => {
  // Loading the page's code takes real time, so the clock is held only from here.
  const session = await start();
  vi.useFakeTimers();
  const allowing = session.askFor("agent-files");
  await vi.advanceTimersByTimeAsync(100);
  await allowing;
  bitlogin.signs = false;
  const vault = await session.quietVault(ME);
  await expect(vault!.sign({ kind: 24242, created_at: 1, tags: [], content: "" })).rejects.toThrow();
  Object.assign(bitlogin, { holds: false, opens: false, loads: 4000 });
  const first = session.askFor("agent-files");
  await vi.advanceTimersByTimeAsync(5000);
  expect(await first).toBe("blocked");
});

it("never takes a guest for someone who allowed it", async () => {
  Object.assign(bitlogin, { guest: true, opens: false });
  const session = await start();
  expect(await session.askFor("agent-files")).not.toBe("allowed");
  expect(made[0]!.windows).toBe(1);
});

it("finds out by itself in a frame beside the page's own, which stays, on every page", async () => {
  for (const _ of ["this page", "the next one"]) {
    const session = await start();
    const vault = await session.quietVault(ME);
    // Never asked for as the page signs in: held for less, the whole page would look signed out.
    expect(first!.files).toBe(false);
    expect(await Promise.all([session.filesHeld(), session.filesHeld()])).toEqual([true, true]);
    expect(made).toEqual([{ files: true, windows: 0, destroyed: false }]);
    expect(first!.destroyed).toBe(false);
    expect(session.asks()).not.toContain("agent-files");
    expect(session.canShareAgentFiles()).toBe(true);
    // Uploads are signed in that frame, everything else where it always was.
    await vault!.sign({ kind: 13, created_at: 1, tags: [], content: "" }).catch(() => {});
    await vault!.sign({ kind: 24242, created_at: 1, tags: [], content: "" }).catch(() => {});
    expect(signed).toEqual([[false, 13], [true, 24242]]);
  }
});

it("where BitLogin doesn't hold it, opens no window, looks once, and leaves the page's frame alone", async () => {
  bitlogin.holds = false;
  const session = await start();
  expect(await session.filesHeld()).toBe(false);
  expect(made).toEqual([{ files: true, windows: 0, destroyed: true }]);
  expect(first!.destroyed).toBe(false);
  expect(await session.filesHeld()).toBe(false);
  expect(made).toHaveLength(1);
  expect(session.asks()).not.toContain("agent-files");
  // A press asks in the window; from then on it goes by itself.
  expect(await session.askFor("agent-files")).toBe("allowed");
  expect(await session.filesHeld()).toBe(true);
});

it("asks no more by itself once BitLogin refuses, and the page stays signed in", async () => {
  const session = await start();
  expect(await session.filesHeld()).toBe(true);
  bitlogin.signs = false;
  const vault = await session.quietVault(ME);
  await expect(vault!.sign({ kind: 24242, created_at: 1, tags: [], content: "" })).rejects.toThrow();
  expect(made).toEqual([{ files: true, windows: 0, destroyed: true }]);
  expect(first!.destroyed).toBe(false);
  expect((await session.quietVault(ME))?.pubkey).toBe(ME);
  expect(await session.filesHeld()).toBe(false);
});

it("a window for files asks for everything allowed so far too, as it is at the press", async () => {
  Object.assign(bitlogin, { holds: false, opens: false });
  localStorage.setItem("bitportal:asks", '["messages"]');
  const session = await start();
  expect(await session.filesHeld()).toBe(false);
  // Allowed from another page meanwhile.
  localStorage.setItem("bitportal:asks", '["people","messages"]');
  expect(await session.askFor("agent-files")).toBe("blocked");
  expect(new Set(sets.at(-1))).toEqual(new Set(session.permissionsFor(true, ["people", "messages", "agent-files"]).sign));
  // The frame is kept for the next press. If more was allowed since, it is made anew.
  let frames = sets.length;
  localStorage.setItem("bitportal:asks", '["people","messages","bag"]');
  bitlogin.opens = true;
  expect(await session.askFor("agent-files")).toBe("allowed");
  expect(sets.length).toBe(frames + 1);
  expect(sets.at(-1)).toEqual(expect.arrayContaining([3, 13, 10050, 22242, 24242, 37308, 30078]));
  frames = sets.length;
  expect(await session.askFor("agent-files")).toBe("allowed");
  expect(sets.length).toBe(frames);
});
