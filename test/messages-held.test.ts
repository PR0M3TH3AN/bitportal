// Agents work with the sign-in alone: BitLogin is asked without a window first, and by itself (src/shared/session.ts,
// `messagesHeld`; the owner, 2026-12-25: "just the users profile logged into bitportal and no extra stepps").
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getPublicKey } from "@nswp/core";

const ME = getPublicKey(new Uint8Array(32).fill(5));
interface Made { messages: boolean; bag: boolean; windows: number; destroyed: boolean }
const made: Made[] = [];
const signedBy: Made[] = [];
const bitlogin = { holds: true, opens: true, signedIn: true, answers: true };
let finish: (() => void) | undefined;

vi.mock("/vendor/bitlogin/bitlogin-client.js", () => ({
  createBitLoginClient: ({ permissions }: { permissions: { sign: number[] } }) => {
    const me: Made = { messages: permissions.sign.includes(13), bag: permissions.sign.includes(37308), windows: 0, destroyed: false };
    made.push(me);
    const state = () => !bitlogin.signedIn ? { signedIn: false } : !me.messages || bitlogin.holds ? { signedIn: true, pubkey: ME } : { signedIn: false, needsMore: true };
    return {
      ready: () => (bitlogin.answers || !me.messages ? Promise.resolve(state()) : new Promise(() => {})),
      state,
      onChange: () => () => {},
      destroy: () => void (me.destroyed = true),
      signIn: async () => { me.windows++; if (bitlogin.opens) bitlogin.holds = true; return bitlogin.opens; },
      signEvent: () => new Promise((_, no) => { signedBy.push(me); finish = () => no(new Error("over")); }),
      nip44: { encrypt: async () => (me.messages ? "sealed" : Promise.reject(new Error("refused"))) },
    };
  },
}));

const start = async () => {
  vi.resetModules();
  made.length = signedBy.length = 0;
  const session = await import("../src/shared/session.js");
  await session.readSignedIn();
  return session;
};
beforeEach(() => {
  Object.assign(bitlogin, { holds: true, opens: true, signedIn: true, answers: true });
  const kept = new Map<string, string>();
  vi.stubGlobal("localStorage", { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
  vi.stubGlobal("location", new URL("https://portal.bitblocks.network/agents/"));
  vi.stubGlobal("addEventListener", () => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("needs no press and no window where BitLogin holds them, and the next page starts with it", async () => {
  const session = await start();
  expect(session.messagesReady()).toBe(false);
  expect(await Promise.all([session.messagesHeld(), session.messagesHeld()])).toEqual([true, true]);
  expect(made.map((m) => [m.messages, m.windows])).toEqual([[false, 0], [true, 0]]);
  expect(session.asks()).toEqual(["messages"]);
  expect(await (await session.quietVault(ME))!.sealTo(ME, "hello")).toBe("sealed");
  const next = await start();
  expect(next.messagesReady()).toBe(true);
  expect(made).toHaveLength(1);
});

it("changes nothing at a no: they stay signed in, and are asked in its window only at a press", async () => {
  bitlogin.holds = false;
  const session = await start();
  expect(await session.messagesHeld()).toBe(false);
  expect(session.asks()).toEqual([]);
  expect(await session.readSignedIn()).toEqual({ pubkey: ME });
  expect(session.needsAllow()).toBe(false);
  expect(made[1]!.destroyed).toBe(true);
  expect(await session.messagesHeld()).toBe(false);
  expect(made).toHaveLength(2);
  expect(await session.askFor("messages")).toBe("allowed");
  expect(made.map((m) => m.windows)).toEqual([0, 0, 1]);
});

it("a press opens no window either where BitLogin holds them", async () => {
  bitlogin.opens = false;
  const session = await start();
  expect(await session.askFor("messages")).toBe("allowed");
  expect(made.some((m) => m.windows)).toBe(false);
});

it("looks again at a press after a no, which may have changed since", async () => {
  bitlogin.holds = false;
  const session = await start();
  await session.messagesHeld();
  bitlogin.holds = true;
  expect(await session.messagesHeld()).toBe(false);
  expect(await session.messagesHeld({ pressed: true })).toBe(true);
});

it("lets the old frame finish what it is signing", async () => {
  vi.useFakeTimers();
  const session = await start();
  const vault = await session.quietVault(ME);
  const signing = vault!.sign({ kind: 30078, created_at: 1, tags: [], content: "" }).catch((e: Error) => e.message);
  await session.messagesHeld();
  expect([signedBy[0] === made[0], made[0]!.destroyed]).toEqual([true, false]);
  finish!();
  expect(await signing).toBeTruthy();
  await vi.advanceTimersByTimeAsync(61_000);
  expect(made.map((m) => m.destroyed)).toEqual([true, false]);
});

it("asks nothing where nobody is signed in, and takes silence for no answer, not for a no", async () => {
  bitlogin.signedIn = false;
  expect(await (await start()).messagesHeld()).toBe(false);
  expect(made).toHaveLength(1);
  Object.assign(bitlogin, { signedIn: true, answers: false });
  vi.useFakeTimers();
  const session = await start(), look = session.messagesHeld();
  await vi.advanceTimersByTimeAsync(9000);
  expect(await look).toBe(false);
  bitlogin.answers = true;
  expect(await session.messagesHeld({ pressed: true })).toBe(true);
});

it("a page whose own frame is older than another page's yes takes it up, with all that was allowed", async () => {
  const session = await start();
  localStorage.setItem("bitportal:asks", JSON.stringify(["messages", "bag"]));
  expect(session.messagesReady()).toBe(false);
  expect(await session.messagesHeld()).toBe(true);
  expect(made.at(-1)).toMatchObject({ messages: true, bag: true });
  expect(session.asks()).toEqual(["messages", "bag"]);
});

it("looks again where another page's yes came meanwhile", async () => {
  const session = await start();
  const look = session.messagesHeld();
  localStorage.setItem("bitportal:asks", JSON.stringify(["messages"]));
  const second = session.messagesHeld();
  expect([await look, await second, session.messagesReady()]).toEqual([true, true, true]);
});

it("a page that didn't look itself can still seal after another page's yes", async () => {
  const session = await start();
  localStorage.setItem("bitportal:asks", JSON.stringify(["messages"]));
  expect(await (await session.quietVault(ME))!.sealTo(ME, "hello")).toBe("sealed");
});

it("a page whose BitLogin is silent waits for it once, not at every message", async () => {
  vi.useFakeTimers();
  const session = await start();
  localStorage.setItem("bitportal:asks", JSON.stringify(["messages"]));
  bitlogin.answers = false;
  const first = session.quietVault(ME);
  await vi.advanceTimersByTimeAsync(9000);
  expect(await first).not.toBeNull();
  const before = made.length;
  let done = false;
  void session.quietVault(ME).then(() => (done = true));
  await vi.advanceTimersByTimeAsync(50);
  expect([done, made.length]).toEqual([true, before]);
});

// The bag, who they follow and reports: the same first question (`held`), and at a press only.
it("opens no window for the bag, for following or for a report where BitLogin holds them", async () => {
  bitlogin.opens = false;
  const session = await start();
  for (const what of ["bag", "people", "report"] as const) expect(await session.askFor(what), what).toBe("allowed");
  expect(made.some((m) => m.windows)).toBe(false);
  expect(session.asks()).toEqual(["people", "bag", "report"]);
});
it("keeps each yes where two things are looked for at once", async () => {
  const session = await start();
  expect(await Promise.all([session.held("bag", { pressed: true }), session.held("messages", { pressed: true })])).toEqual([true, true]);
  expect(session.asks()).toEqual(["messages", "bag"]);
  expect(made.at(-1)).toMatchObject({ messages: true, bag: true, destroyed: false });
});
it("changes the bag by a frame that may, where another page of this site was allowed it", async () => {
  const session = await start();
  localStorage.setItem("bitportal:asks", JSON.stringify(["bag"]));
  expect(await session.quietSigner(ME)).not.toBeNull();
  expect(made).toHaveLength(1);
  expect(await session.quietSigner(ME, "bag")).not.toBeNull();
  expect(made.at(-1)).toMatchObject({ bag: true });
  expect(made).toHaveLength(2);
});
it("looks for none of them by itself: a page that only signs asks for no more", async () => {
  const session = await start();
  await session.quietSigner(ME, "bag");
  expect(made).toHaveLength(1);
  expect(session.asks()).toEqual([]);
});
