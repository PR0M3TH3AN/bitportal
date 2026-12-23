// Sharing a file asks BitLogin first whether it holds the visitor's yes, and opens its window only where it doesn't
// (src/shared/session.ts, `askFor`). A blocked window was taken for a no at every press (the owner, 2026-12-22).
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getPublicKey } from "@nswp/core";

const ME = getPublicKey(new Uint8Array(32).fill(5));
interface Made { files: boolean; windows: number; destroyed: boolean }
const made: Made[] = [];
/** What BitLogin holds them for, whether its window opens, how long its frame takes, and whether it signs for a file. */
const bitlogin = { holds: true, opens: true, loads: 0, signs: true, guest: false };

vi.mock("/vendor/bitlogin/bitlogin-client.js", () => ({
  createBitLoginClient: ({ permissions }: { permissions: { sign: number[] } }) => {
    const me: Made = { files: permissions.sign.includes(24242), windows: 0, destroyed: false };
    made.push(me);
    const state = () => bitlogin.guest ? { signedIn: false, guest: true, pubkey: ME, needsMore: true } :
      !me.files || bitlogin.holds ? { signedIn: true, pubkey: ME } : { signedIn: false, needsMore: true };
    const loaded = new Promise<void>((done) => setTimeout(done, bitlogin.loads));
    return {
      ready: async () => (await loaded, state()),
      state,
      onChange: () => () => {},
      destroy: () => void (me.destroyed = true),
      signIn: async () => { await loaded; me.windows++; if (bitlogin.opens) bitlogin.holds = true; return bitlogin.opens; },
      signEvent: async () => { if (!bitlogin.signs) throw new Error("refused"); return {}; },
      nip44: { encrypt: async () => "" },
    };
  },
}));

const start = async () => {
  vi.resetModules();
  const session = await import("../src/shared/session.js");
  await session.readSignedIn();
  made.length = 0;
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
  vi.useFakeTimers();
  Object.assign(bitlogin, { holds: false, opens: false });
  const starting = start();
  await vi.advanceTimersByTimeAsync(100);
  const session = await starting;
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
  vi.useFakeTimers();
  const starting = start();
  await vi.advanceTimersByTimeAsync(100);
  const session = await starting;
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
