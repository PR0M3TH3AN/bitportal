import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt } from "@nswp/core";
import { DRAFTS_KEY, followDrafts, keepDrafts, type Drafts, type Held } from "../src/agents/drafts.js";
import { stillAgain, type Again } from "../src/agents/open-again.js";
import type { Vault } from "../src/shared/sync.js";

const DAY = 86_400_000;
function person(n: number) {
  const secret = new Uint8Array(32).fill(n), pubkey = getPublicKey(secret), key = getConversationKey(secret, pubkey);
  const asked = { sign: 0, seal: 0, open: 0 };
  const vault: Vault = { pubkey, sign: async t => (asked.sign++, finalizeEvent(t, secret)), seal: async text => (asked.seal++, nip44Encrypt(text, key)), open: async note => (asked.open++, nip44Decrypt(note.content, key)) };
  return { pubkey, vault, asked };
}
function device() {
  const kept = new Map<string, string>(), at = { now: 100 * DAY, visit: false, locked: false };
  const storage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
  let line: Promise<unknown> = Promise.resolve();
  const alone = <T>(work: () => Promise<T>): Promise<T> => { const next = line.then(work, work); line = next.catch(() => {}); return next; };
  /** A page of theirs, opened new. */
  const page = (who: ReturnType<typeof person>) => keepDrafts({ storage, alone, now: () => at.now, mayKeep: () => !at.visit, vault: async () => at.locked ? null : who.vault });
  return { kept, at, page };
}
const words = (...drafts: [string, string][]): Drafts => ({ drafts, sending: [] });
const me = person(3), other = person(4);

it("has them back in a new page, an hour after the browser closed the old one, and unreadable meanwhile", async () => {
  const d = device(), a = d.page(me), here = words(["laptop/one", "Half a thought é"], ["desk/two", "Another"]);
  expect(a.unsaved(me.pubkey, here)).toBe(true);
  expect(await a.save(me.pubkey, here)).toBe(true);
  expect(a.unsaved(me.pubkey, here)).toBe(false);
  // Nothing readable on the disk: not the words, and not which thread they are for.
  expect(d.kept.get(DRAFTS_KEY)).not.toMatch(/thought|Another|laptop|desk/);
  d.at.now += DAY / 24;
  expect(await d.page(me).load(me.pubkey)).toEqual(here);
  // The signer is asked as a key is made or opened, never for each word.
  await a.save(me.pubkey, words(["laptop/one", "Half a thought, more"]));
  expect(me.asked).toEqual({ sign: 1, seal: 1, open: 1 });
});

it("doesn't bring back what was sent while it was still being written down", async () => {
  const d = device(), a = d.page(me);
  const going = a.save(me.pubkey, { drafts: [["h/1", "Typed and sent at once"]], sending: ["h/1"] }), gone = a.save(me.pubkey, words());
  expect(await Promise.all([going, gone])).toEqual([true, true]);
  expect(d.kept.size).toBe(0);
  expect(await d.page(me).load(me.pubkey)).toBeUndefined();
});

it("lets them go once sent, on sign-out, for somebody else, and after seven days", async () => {
  const d = device(), a = d.page(me), here = words(["h/1", "Words"]);
  await a.save(me.pubkey, here);
  expect(await a.save(me.pubkey, words())).toBe(true);
  expect(d.kept.size).toBe(0);

  await a.save(me.pubkey, here);
  a.forget();
  expect(d.kept.size).toBe(0);
  // One that was being written as they signed out isn't put back.
  const late = a.save(me.pubkey, here);
  a.forget();
  expect(await late).toBe(false);
  expect(d.kept.size).toBe(0);

  await a.save(me.pubkey, here);
  expect(await d.page(other).load(other.pubkey)).toBeUndefined();
  expect(d.kept.size).toBe(0);

  await d.page(me).save(me.pubkey, here);
  d.at.now += 7 * DAY;
  expect(await d.page(me).load(me.pubkey)).toBeUndefined();
  expect(d.kept.size).toBe(0);
});

it('waits the same seven days where nobody is signed in and nobody pressed "Sign out"', async () => {
  const d = device();
  await d.page(me).save(me.pubkey, words(["h/1", "Words"]));
  d.at.now += 7 * DAY - 1;
  d.page(me).nobody();
  expect(d.kept.size).toBe(1);
  expect(await d.page(me).load(me.pubkey)).toEqual(words(["h/1", "Words"]));
  d.at.now += 1;
  d.page(me).nobody();
  expect(d.kept.size).toBe(0);
});

it("changes only what this page changed: another may be open", async () => {
  const d = device(), a = d.page(me), b = d.page(me);
  await Promise.all([a.save(me.pubkey, words(["h/1", "From a"])), b.save(me.pubkey, words(["h/2", "From b"]))]);
  const c = d.page(me), all = (await c.load(me.pubkey))!;
  expect(new Map(all.drafts)).toEqual(new Map([["h/1", "From a"], ["h/2", "From b"]]));
  await c.save(me.pubkey, words(["h/2", "From b"])); // the first is sent there
  await a.save(me.pubkey, words(["h/1", "From a"])); // nothing new here: it doesn't bring it back
  expect(await d.page(me).load(me.pubkey)).toEqual(words(["h/2", "From b"]));
});

it("says so where they aren't kept, and never writes over what it can't open", async () => {
  const d = device();
  await d.page(me).save(me.pubkey, words(["h/1", "Old"]));
  const before = d.kept.get(DRAFTS_KEY);
  d.at.locked = true;
  const a = d.page(me);
  expect(await a.load(me.pubkey)).toBeNull();
  expect(await a.save(me.pubkey, words(["h/2", "New"]))).toBe(false);
  expect(a.unsaved(me.pubkey, words(["h/2", "New"]))).toBe(true);
  expect(d.kept.get(DRAFTS_KEY)).toBe(before);
  // Signed in for this visit only: nothing is added, and what is sent still goes.
  d.at.locked = false;
  d.at.visit = true;
  const b = d.page(me);
  expect(await b.load(me.pubkey)).toEqual(words(["h/1", "Old"]));
  expect(await b.save(me.pubkey, words(["h/1", "Old"], ["h/2", "New"]))).toBe(false);
  expect(await b.save(me.pubkey, words(["h/2", "New"]))).toBe(false);
  expect(d.kept.size).toBe(0);
});

it("remembers which were on their way as the page went", async () => {
  const d = device(), a = d.page(me);
  await a.save(me.pubkey, { drafts: [["h/1", "Going"]], sending: ["h/1"] });
  expect(await d.page(me).load(me.pubkey)).toEqual({ drafts: [["h/1", "Going"]], sending: ["h/1"] });
  await a.save(me.pubkey, words(["h/1", "Going"])); // it didn't go
  expect(await d.page(me).load(me.pubkey)).toEqual(words(["h/1", "Going"]));
});

describe("as who is signed in changes on an open page", () => {
  const settle = () => new Promise((done) => setTimeout(done, 30));
  /** The Agents page: `boxes` is what stands in its threads, which are emptied for anybody else, as threads.ts does. */
  function open(d: ReturnType<typeof device>, who: ReturnType<typeof person>) {
    const drafts = d.page(who), held: Held = { again: undefined }, at = { out: false };
    let owner: string | null = null, boxes = new Map<string, string>();
    const here = (): Again | undefined => stillAgain(held.again, owner ? { owner, drafts: [...boxes] } : undefined);
    const follow = followDrafts({ drafts, held, here, signedOut: () => at.out, now: () => d.at.now, came: () => draw(owner) });
    const draw = (account: string | null): void => {
      follow.who(account);
      if (account !== owner) boxes = new Map();
      owner = account;
      if (owner && held.again?.owner === owner) { for (const [k, v] of held.again.drafts) if (!boxes.has(k)) boxes.set(k, v); held.again = undefined; }
    };
    return { at, held, draw, boxes: () => [...boxes], write: (k: string, v: string) => void boxes.set(k, v), save: () => drafts.save(owner!, words(...boxes)) };
  }

  it("a sign-out by their own press takes the words at once, for the same person too", async () => {
    const d = device(), p = open(d, me);
    p.draw(me.pubkey);
    p.write("h/1", "Words");
    await p.save();
    p.at.out = true;
    p.draw(null);
    expect([d.kept.size, p.held.again]).toEqual([0, undefined]);
    p.at.out = false;
    p.draw(me.pubkey);
    await settle();
    expect(p.boxes()).toEqual([]);
    // Pressed on another page, with this one closed: gone as Agents is next opened.
    await d.page(me).save(me.pubkey, words(["h/1", "Words"]));
    const later = open(d, me);
    later.at.out = true;
    later.draw(null);
    expect(d.kept.size).toBe(0);
  });

  it("a sign-in that is lost keeps them, the last ones written too, for the same person", async () => {
    const d = device(), p = open(d, me);
    p.draw(me.pubkey);
    p.write("h/1", "Saved");
    await p.save();
    p.write("h/2", "Written just now");
    p.draw(null);
    p.draw(null); // said again and again while nobody is signed in
    expect(p.boxes()).toEqual([]);
    expect(d.kept.size).toBe(1);
    p.draw(me.pubkey);
    await settle();
    expect(new Map(p.boxes())).toEqual(new Map([["h/1", "Saved"], ["h/2", "Written just now"]]));
    expect(await p.save()).toBe(true);
    // And in a new page, where this one was closed meanwhile.
    p.draw(null);
    const next = open(d, me);
    next.draw(null);
    next.draw(me.pubkey);
    await settle();
    expect(new Map(next.boxes())).toEqual(new Map([["h/1", "Saved"], ["h/2", "Written just now"]]));
  });

  it("another person who signs in has none of them, and they are gone", async () => {
    const d = device(), p = open(d, me);
    p.draw(me.pubkey);
    p.write("h/1", "Words");
    await p.save();
    p.draw(null);
    p.draw(other.pubkey);
    expect(p.boxes()).toEqual([]);
    expect(p.held.again).toBeUndefined();
    await settle();
    expect(p.boxes()).toEqual([]);
    // (This stand-in page has the first person's vault: what counts is that the store is emptied.)
    expect(d.kept.size).toBe(0);
  });

  it("lost for more than a day, the open page holds them no longer, and they come back from the device", async () => {
    const d = device(), p = open(d, me);
    p.draw(me.pubkey);
    p.write("h/1", "Words");
    await p.save();
    p.draw(null);
    d.at.now += DAY;
    p.draw(null);
    expect([d.kept.size, p.held.again]).toEqual([1, undefined]);
    p.draw(me.pubkey);
    await settle();
    expect(p.boxes()).toEqual([["h/1", "Words"]]);
  });

  it("asks again where BitLogin can't open them yet, and only for whoever is still signed in", async () => {
    vi.useFakeTimers();
    try {
      const load = vi.fn<(owner: string) => Promise<Drafts | undefined | null>>(async () => null), held: Held = { again: undefined }, came = vi.fn();
      const follow = followDrafts({ drafts: { load, lock() {}, forget() {}, nobody() {} }, held, here: () => held.again, signedOut: () => false, came });
      follow.who(me.pubkey);
      await vi.advanceTimersByTimeAsync(19_000);
      expect(load).toHaveBeenCalledTimes(1);
      load.mockResolvedValue(words(["h/1", "Words"]));
      await vi.advanceTimersByTimeAsync(2000);
      expect(held.again).toEqual({ owner: me.pubkey, ...words(["h/1", "Words"]) });
      expect(came).toHaveBeenCalledTimes(1);
      load.mockResolvedValue(null);
      follow.who(other.pubkey);
      await vi.advanceTimersByTimeAsync(1000);
      follow.who(null);
      await vi.advanceTimersByTimeAsync(60_000);
      expect(load).toHaveBeenCalledTimes(3);
    } finally { vi.useRealTimers(); }
  });
});
