import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt } from "@nswp/core";
import { DRAFTS_KEY, followDrafts, keepDrafts, sameWords, type Drafts, type Held, type News, type Shown } from "../src/agents/drafts.js";
import { stillAgain, type Again, type Open } from "../src/agents/open-again.js";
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

it("a save asked for before another place sent the words doesn't put them back", async () => {
  const d = device(), a = d.page(me), b = d.page(me), here = words(["h/1", "Sent in the menu"]);
  await a.save(me.pubkey, here);
  await b.load(me.pubkey);
  await b.save(me.pubkey, words()); // gone from there
  let boxes = here;
  const under = a.save(me.pubkey, words(["h/1", "Sent in the menu"], ["h/2", "More"]));
  const news = a.news(me.pubkey, () => boxes, all => { boxes = words(); expect(all.map(n => [n.key, n.text])).toEqual([["h/1", ""]]); });
  const late = a.save(me.pubkey, here);
  await Promise.all([under, news, late]);
  expect((await d.page(me).load(me.pubkey))?.drafts.some(([k]) => k === "h/1") ?? false).toBe(false);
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

it("keeps the thread in front beside the words, sealed, and neither takes the other along", async () => {
  const d = device(), a = d.page(me), open: Open = { host: "laptop", id: "one", wide: false, mark: { line: "the-marked-line", at: 1700, path: [1, 2], by: -0.25 } };
  await a.keepPlace(me.pubkey, open);
  // Long enough never to stand in the sealed letters by chance, as two of them did.
  const readable = /laptop|"one"|the-marked-line/;
  expect(JSON.stringify(open)).toMatch(readable);
  expect(d.kept.get(DRAFTS_KEY)).not.toMatch(readable);
  expect(await d.page(me).load(me.pubkey)).toBeUndefined(); // no words, and the place stays
  expect(await d.page(me).place(me.pubkey)).toEqual(open);
  await a.save(me.pubkey, words(["laptop/one", "Words"]));
  await a.save(me.pubkey, words());
  expect(await d.page(me).place(me.pubkey)).toEqual(open);
  await a.save(me.pubkey, words(["laptop/one", "Words"]));
  await a.keepPlace(me.pubkey, { host: "desk", id: "two", wide: true });
  expect(await d.page(me).load(me.pubkey)).toEqual(words(["laptop/one", "Words"]));
  expect(await d.page(me).place(me.pubkey)).toEqual({ host: "desk", id: "two", wide: true });
  // For somebody else, after seven days and on sign-out it is gone as the words are.
  expect(await d.page(other).place(other.pubkey)).toBeUndefined();
  d.at.now += 7 * DAY;
  expect(await d.page(me).place(me.pubkey)).toBeUndefined();
  await d.page(me).load(me.pubkey);
  expect(d.kept.size).toBe(0);
  const late = a.keepPlace(me.pubkey, open);
  a.forget();
  await late;
  expect(d.kept.size).toBe(0);
});

it("writes the thread in front only where it changed here, and never for a visit only", async () => {
  const d = device(), a = d.page(me), b = d.page(me), one: Open = { host: "h", id: "1", wide: false }, two: Open = { host: "h", id: "2", wide: false };
  await a.keepPlace(me.pubkey, one);
  await b.keepPlace(me.pubkey, two);
  await a.keepPlace(me.pubkey, one); // nothing moved there since
  expect(await d.page(me).place(me.pubkey)).toEqual(two);
  d.at.visit = true;
  await d.page(me).keepPlace(me.pubkey, one);
  expect(await d.page(me).place(me.pubkey)).toEqual(two);
  // What couldn't be written is tried again.
  d.at.visit = false;
  d.at.locked = true;
  const c = d.page(me);
  await c.keepPlace(me.pubkey, one);
  d.at.locked = false;
  await c.keepPlace(me.pubkey, one);
  expect(await d.page(me).place(me.pubkey)).toEqual(one);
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

describe("the same words in every place on this device", () => {
  let places: { words: { stop(): void } }[] = [];
  const listeners = new Set<(e: { key: string }) => void>();
  let sealing = 0;
  beforeEach(() => {
    sealing = 0;
    for (const name of ["importKey", "encrypt", "decrypt"] as const) {
      const real = crypto.subtle[name].bind(crypto.subtle) as (...a: unknown[]) => Promise<unknown>;
      vi.spyOn(crypto.subtle, name).mockImplementation((async (...a: unknown[]) => { sealing++; try { return await real(...a); } finally { sealing--; } }) as never);
    }
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
    vi.stubGlobal("document", { hidden: false, addEventListener() {}, removeEventListener() {} });
    vi.stubGlobal("addEventListener", (type: string, f: (e: { key: string }) => void) => { if (type === "storage") listeners.add(f); });
    vi.stubGlobal("removeEventListener", (_: string, f: (e: { key: string }) => void) => { listeners.delete(f); });
  });
  afterEach(() => {
    for (const p of places) p.words.stop();
    places = [];
    listeners.clear();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  /** One turn of the real event loop. Sealing the box isn't on the made-up clock, and takes as long as the computer is busy. */
  const turn = () => new Promise<void>(done => { const { port1, port2 } = new MessageChannel(); port1.onmessage = () => { port1.close(); done(); }; port2.postMessage(0); });
  const settle = async (ms = 0) => { await vi.advanceTimersByTimeAsync(ms); for (let quiet = 0; quiet < 5; quiet = sealing ? 0 : quiet + 1) await turn(); };
  /** A place as threads.ts keeps its words: boxes emptied for anybody else, and none put back while it is out of sight. */
  function place(d: ReturnType<typeof device>, out = { signed: false }) {
    let owner: string | null = null, visible = false;
    const boxes = new Map<string, string>(), sending = new Set<string>(), asked: string[] = [];
    const at: { front?: Open; touched: boolean; here: boolean; put?: string } = { touched: false, here: true };
    const render: Shown = Object.assign((account: string | null, on: boolean) => {
      if (account !== owner) boxes.clear();
      if (!on || account !== owner) at.front = undefined;
      if (on && !visible) at.touched = false;
      owner = account; visible = on;
    }, {
      again: () => owner ? { owner, drafts: [...boxes] as [string, string][], ...(sending.size ? { sending: [...sending] } : {}), ...(at.front ? { open: at.front } : {}) } : undefined,
      touched: () => at.touched,
      archived: (was: Open) => was.id === at.put,
      openAgain(was: Again, open: boolean) {
        if (owner !== was.owner || !visible) return false;
        if (open && was.open && !at.front) {
          if (!at.here) return false;
          at.front = was.open;
        }
        for (const [k, t] of was.drafts) if (!boxes.has(k)) { boxes.set(k, t); if (was.sending?.includes(k)) asked.push(k); }
        return true;
      },
      takeWords(news: News[]) {
        for (const n of news) if ((boxes.get(n.key) ?? "") === n.was) { if (n.text) boxes.set(n.key, n.text); else boxes.delete(n.key); if (n.sending) asked.push(n.key); }
      },
    });
    let who: string | null = null, on = false;
    const draw = () => words.draw(who, on);
    const words = sameWords({ render, drafts: d.page(me), signedOut: () => out.signed, came: draw, openToo: () => false });
    const p = { boxes, sending, asked, words, at, draw,
      choose: async (id: string, more: Partial<Open> = {}) => { at.touched = true; at.front = { host: "h", id, wide: false, ...more }; (render as Shown).placed?.(); await settle(500); },
      show: async (account: string | null, seen: boolean) => { who = account; on = seen; draw(); await settle(); },
      type: async (key: string, text: string) => { if (text) boxes.set(key, text); else boxes.delete(key); words.wrote(); await settle(500); } };
    places.push(p);
    return p;
  }
  const told = async () => { for (const f of listeners) f({ key: DRAFTS_KEY }); await settle(); };

  it("written in a headset's room and left at once, they are there in the menu over a world, and on the page", async () => {
    const d = device(), room = place(d);
    await room.show(me.pubkey, true);
    await room.type("laptop/one", "Move the arch");
    const menu = place(d), page = place(d);
    await menu.show(me.pubkey, true);
    await page.show(me.pubkey, true);
    expect(menu.boxes.get("laptop/one")).toBe("Move the arch");
    expect(page.boxes.get("laptop/one")).toBe("Move the arch");
  });

  it("a place opened again has what was written elsewhere meanwhile, and none of what was sent there", async () => {
    const d = device(), a = place(d), b = place(d);
    await a.show(me.pubkey, true);
    await a.type("h/1", "First");
    await a.type("h/2", "Second");
    await b.show(me.pubkey, true);
    await a.show(me.pubkey, false);
    await b.type("h/1", "First, and more");
    await b.type("h/2", ""); // sent
    await b.type("h/3", "Third");
    await a.show(me.pubkey, true);
    expect(a.boxes).toEqual(new Map([["h/1", "First, and more"], ["h/3", "Third"]]));
    // Nor does it bring back later what was sent.
    await settle(5000);
    expect(new Map((await d.page(me).load(me.pubkey))!.drafts)).toEqual(new Map([["h/1", "First, and more"], ["h/3", "Third"]]));
  });

  it("the thread last in front, and where they were reading it, open in the next place that is shown", async () => {
    const d = device(), page = place(d), menu = place(d), room = place(d), mark = { line: "k", at: 5, path: [0], by: 0 };
    await page.show(me.pubkey, true);
    expect(page.at.front).toBeUndefined();
    await page.choose("1", { mark });
    await menu.show(me.pubkey, true);
    expect(menu.at.front).toEqual({ host: "h", id: "1", wide: false, mark });
    await menu.choose("2");
    // Never moved by another place, and that one's visit doesn't write its own over the newer one.
    await settle(5000);
    expect(page.at.front?.id).toBe("1");
    await room.show(me.pubkey, true);
    expect(room.at.front?.id).toBe("2");
    // Put away and shown again, as a headset's menu is all the time.
    await room.show(me.pubkey, false);
    expect(room.at.front).toBeUndefined();
    await room.show(me.pubkey, true);
    expect(room.at.front?.id).toBe("2");
  });

  it("they choose for themselves: nothing opens once they pressed something, after half a minute, or where the list was in front", async () => {
    const d = device(), page = place(d);
    await page.show(me.pubkey, true);
    await page.choose("1");
    const late = async (then: (p: ReturnType<typeof place>) => Promise<void> | void) => {
      const p = place(d);
      p.at.here = false; // its computer hasn't answered yet
      await p.show(me.pubkey, true);
      expect(p.at.front).toBeUndefined();
      await then(p);
      p.at.here = true;
      p.draw();
      await settle();
      return p.at.front?.id;
    };
    expect(await late(() => {})).toBe("1");
    expect(await late(p => { p.at.touched = true; })).toBeUndefined();
    // The made-up clock here moves the timers alone.
    expect(await late(() => { const at = Date.now() + 30_001; vi.spyOn(Date, "now").mockReturnValue(at); })).toBeUndefined();
    vi.mocked(Date.now).mockRestore();
    // Put in the archive since: it doesn't come back by itself.
    expect(await late(p => { p.at.put = "1"; })).toBeUndefined();
    await page.choose("1", { list: true });
    expect(await late(() => {})).toBeUndefined();
  });

  it("nothing of it is left after they sign out", async () => {
    const d = device(), out = { signed: false }, page = place(d, out);
    await page.show(me.pubkey, true);
    await page.choose("1");
    out.signed = true;
    await page.show(null, false);
    expect(d.kept.size).toBe(0);
    out.signed = false;
    await page.show(me.pubkey, true);
    expect(page.at.front).toBeUndefined();
  });

  it("both open: what is written in one comes to the other, and never over what they write there", async () => {
    const d = device(), a = place(d), b = place(d);
    await a.show(me.pubkey, true);
    await b.show(me.pubkey, true);
    await a.type("h/1", "From a");
    await told();
    expect(b.boxes.get("h/1")).toBe("From a");
    b.boxes.set("h/1", "From a, going on in b");
    await a.type("h/1", "From a!");
    await told();
    expect(b.boxes.get("h/1")).toBe("From a, going on in b");
  });

  it("words on their way in one place aren't offered in another, until that place must have gone", async () => {
    const d = device(), a = place(d), b = place(d);
    await a.show(me.pubkey, true);
    await b.show(me.pubkey, true);
    a.sending.add("h/1");
    await a.type("h/1", "Going");
    await told();
    expect(b.boxes.size).toBe(0);
    d.at.now += 61_000;
    await told();
    expect([b.boxes.get("h/1"), b.asked]).toEqual(["Going", ["h/1"]]);
  });

  it("a box that can't be read takes nothing from an open place", async () => {
    const d = device(), a = place(d);
    await a.show(me.pubkey, true);
    await a.type("h/1", "Mine");
    const kept = JSON.parse(d.kept.get(DRAFTS_KEY)!);
    d.kept.set(DRAFTS_KEY, JSON.stringify({ ...kept, box: btoa("something else altogether") }));
    await told();
    expect(a.boxes.get("h/1")).toBe("Mine");
  });

  it("a sign-in lost for a moment loses none, and a sign-out by their press takes them everywhere", async () => {
    const d = device(), out = { signed: false }, a = place(d, out);
    await a.show(me.pubkey, true);
    await a.type("h/1", "Kept");
    a.boxes.set("h/1", "Kept, the last of it too");
    await a.show(null, false);
    await a.show(me.pubkey, true);
    expect(a.boxes.get("h/1")).toBe("Kept, the last of it too");
    await settle(3000);
    expect(await d.page(me).load(me.pubkey)).toEqual(words(["h/1", "Kept, the last of it too"]));
    out.signed = true;
    await a.show(null, false);
    expect([a.boxes.size, d.kept.size]).toEqual([0, 0]);
    out.signed = false;
    await a.show(me.pubkey, true);
    expect(a.boxes.size).toBe(0);
  });

  it("none are put on the device for somebody here for this visit only", async () => {
    const d = device(), a = place(d);
    d.at.visit = true;
    await a.show(me.pubkey, true);
    await a.type("h/1", "Only here");
    await a.show(me.pubkey, false);
    expect(d.kept.size).toBe(0);
    expect(a.boxes.get("h/1")).toBe("Only here");
  });
});

it("distinguishes a completed send seen in another tab from just clearing its words", async () => {
  const d = device(), a = d.page(me), b = d.page(me);
  const start = words(["h/1", "Move"], ["h/2", "Unsure"]);
  await a.save(me.pubkey, start);
  await b.load(me.pubkey);
  await b.save(me.pubkey, { ...start, sending: ["h/1"] });
  const news: News[] = [];
  const look = () => a.news(me.pubkey, () => start, list => news.push(...list));
  await look();
  expect(news).toEqual([]);
  await b.save(me.pubkey, words());
  await look();
  expect(news.map(n => [n.key, !!n.sent])).toEqual([["h/1", true], ["h/2", false]]);
});
