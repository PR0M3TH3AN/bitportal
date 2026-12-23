import { expect, it } from "vitest";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt } from "@nswp/core";
import { DRAFTS_KEY, keepDrafts, type Drafts } from "../src/agents/drafts.js";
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

it("waits a day where nobody is signed in: a page can't tell why", async () => {
  const d = device();
  await d.page(me).save(me.pubkey, words(["h/1", "Words"]));
  d.at.now += DAY - 1;
  d.page(me).nobody();
  expect(d.kept.size).toBe(1);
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
  expect(await a.load(me.pubkey)).toBeUndefined();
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
