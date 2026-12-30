import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { LOOKED_KEY, MOST, unseen } from "../src/agents/unseen.js";

const ME = "1".repeat(64), PC = "2".repeat(64), LAPTOP = "3".repeat(64);
beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });
const chat = (id: string, lastReply: number, state = "idle", updated = 0) => ({ id, lastReply, state, updated });
type Chat = ReturnType<typeof chat>;
const kept = () => { const m = new Map<string, string>(); return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
function page(storage = kept(), began: Record<string, Chat[]> = {}, mayKeep = true) {
  const x = { me: ME as string | null, hidden: false, lists: began, shown: [] as number[] };
  const { look } = unseen({ me: () => x.me, hidden: () => x.hidden, mayKeep: () => mayKeep, show: (n) => x.shown.push(n), storage,
    views: () => Object.entries(x.lists).map(([pubkey, sessions]) => ({ host: { pubkey, owner: ME }, state: { sessions } })) as never });
  look();
  return { x, storage, look, away: () => { x.hidden = true; look(); }, back: () => { x.hidden = false; look(); },
    lists: (host: string, ...chats: Chat[]) => { x.lists = { ...x.lists, [host]: chats }; look(); }, now: () => x.shown.at(-1) ?? 0 };
}

it("counts chats, not messages, while the page is out of sight, and says only a number that changed", () => {
  const p = page();
  p.lists(PC, chat("a", 100), chat("b", 90));
  vi.advanceTimersByTime(10_000);
  expect(p.x.shown).toEqual([]);
  p.lists(PC, chat("a", 200), chat("b", 90)); // in front of them
  p.away();
  p.look();
  expect(p.x.shown).toEqual([]);
  p.lists(PC, chat("a", 300), chat("b", 90));
  p.lists(PC, chat("a", 400), chat("b", 90));
  p.look();
  expect(p.x.shown).toEqual([1]);
  p.lists(PC, chat("a", 400), chat("b", 90, "asks", 1)); // a question
  expect(p.x.shown).toEqual([1, 2]);
  p.back();
  vi.advanceTimersByTime(2_900);
  expect(p.now()).toBe(2);
  vi.advanceTimersByTime(200);
  expect(p.x.shown).toEqual([1, 2, 0]);
  p.away();
  p.look();
  expect(p.now()).toBe(0);
});
it("a glance shorter than three seconds leaves the number for the next one", () => {
  const p = page(kept(), { [PC]: [chat("a", 100)] });
  vi.advanceTimersByTime(10_000);
  p.away();
  p.lists(PC, chat("a", 200));
  p.back();
  vi.advanceTimersByTime(1_000);
  p.away();
  vi.advanceTimersByTime(60_000);
  expect(p.x.shown).toEqual([1]);
});
it("what only comes with the look counts too, and stays three seconds from then", () => {
  const p = page(kept(), { [PC]: [chat("a", 100)] });
  vi.advanceTimersByTime(10_000);
  p.away();
  p.back();
  vi.advanceTimersByTime(2_000);
  p.lists(PC, chat("a", 200));
  expect(p.now()).toBe(1);
  vi.advanceTimersByTime(2_900);
  expect(p.now()).toBe(1);
  vi.advanceTimersByTime(200);
  expect(p.now()).toBe(0);
});
it("a page loaded again goes by what was seen before, each computer by its own clock", () => {
  const first = page(kept(), { [PC]: [chat("a", 5_000_000)], [LAPTOP]: [chat("b", 100)] });
  vi.advanceTimersByTime(10_000);
  first.away();
  const again = page(first.storage);
  again.lists(PC, chat("a", 5_000_000));
  again.lists(LAPTOP, chat("b", 200));
  expect(again.x.shown).toEqual([1]);
});
it("an agent still writing isn't an answer; a new computer brings no news; never over the most", () => {
  const p = page(kept(), { [PC]: [chat("a", 100)] });
  vi.advanceTimersByTime(10_000);
  p.away();
  p.lists(PC, chat("a", 200, "working"));
  p.lists(LAPTOP, chat("b", 900), chat("c", 800));
  expect(p.x.shown).toEqual([]);
  p.lists(PC, chat("a", 300));
  expect(p.now()).toBe(1);
  p.lists(PC, ...Array.from({ length: MOST + 5 }, (_, i) => chat(String(i), 400)));
  expect(p.now()).toBe(MOST);
});
it("a sign-in for this visit only leaves nothing on the device", () => {
  const p = page(kept(), { [PC]: [chat("a", 100)] }, false);
  vi.advanceTimersByTime(10_000);
  p.away();
  p.lists(PC, chat("a", 200));
  expect([p.now(), p.storage.m.size]).toEqual([1, 0]);
});
it("nothing for nobody: signing out takes the number and what was kept", () => {
  const p = page(kept(), { [PC]: [chat("a", 100)] });
  vi.advanceTimersByTime(10_000);
  p.away();
  p.lists(PC, chat("a", 200));
  expect(p.storage.m.has(LOOKED_KEY)).toBe(true);
  p.x.me = null;
  p.look();
  expect([p.now(), p.storage.m.has(LOOKED_KEY)]).toEqual([0, false]);
  expect(JSON.stringify([...p.storage.m])).not.toContain("idle");
});
