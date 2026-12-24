// The words someone wrote in Agents and hasn't sent, kept on this device so that closing the page, or the whole
// browser, never loses them. Sealed: each device makes a key of its own, which only their sign-in address can open, and
// only while they are signed in. The page then holds it in memory. Gone once sent, on their own sign-out and after seven
// days. A sign-in that is lost takes nothing with it: the words wait, sealed, for the same person, as long as ever.
import type { NostrEvent } from "@nswp/core";
import type { Vault } from "../shared/sync.js";
import { stillAgain, type Again } from "./open-again.js";

export const DRAFTS_KEY = "bitportal:agents-drafts";
const NOTE_KIND = 30078, NOTE_NAME = "bitportal/agents-drafts";
const DAY = 86_400_000, KEPT_MS = 7 * DAY, MOST = 50, MOST_CHARS = 400_000, WAIT_MS = 15_000;

/** By "computer/session": the words, and which of them were on their way as the page went. */
export interface Drafts { drafts: [string, string][]; sending: string[] }
interface Entry { text: string; at: number; sending?: true }
/** `lock` is this device's key, sealed by them to themselves in a note that is never sent; `box` holds the words. */
interface Stored { owner: string; at: number; lock: NostrEvent; box: string }

export interface DraftsOptions {
  vault(owner: string): Promise<Vault | null>;
  /** Not for somebody signed in for this visit only: nothing of theirs is put on the device. */
  mayKeep(owner: string): boolean;
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">;
  /** One page at a time reads and writes. */
  alone?<T>(work: () => Promise<T>): Promise<T>;
  now?(): number;
}
const b64 = (bytes: Uint8Array): string => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s); };
const unb64 = (text: string): Uint8Array<ArrayBuffer> => Uint8Array.from(atob(text), c => c.charCodeAt(0));
const soon = <T>(work: Promise<T>): Promise<T> => new Promise((done, no) => {
  const timer = setTimeout(() => no(Error("no answer")), WAIT_MS);
  work.then(done, no).finally(() => clearTimeout(timer));
});

export function keepDrafts(o: DraftsOptions) {
  const storage = o.storage ?? localStorage, now = o.now ?? Date.now;
  const alone = o.alone ?? (<T>(work: () => Promise<T>): Promise<T> =>
    navigator.locks ? navigator.locks.request(DRAFTS_KEY, work) as Promise<T> : work());
  let mine: { owner: string; lock: NostrEvent; key: CryptoKey } | null = null;
  /** What this page has written or read, so that it changes only what it changed itself: another page may be open. */
  let last = new Map<string, string>(), lastOwner = "", epoch = 0, locks = 0, saving = 0;
  const said = ({ drafts, sending }: Drafts) => new Map(drafts.filter(([, text]) => text).map(([key, text]) => [key, (sending.includes(key) ? ">" : "=") + text]));
  const changes = (owner: string, here: Drafts) => {
    const next = said(here), was = owner === lastOwner ? last : new Map<string, string>();
    return { next, list: [...new Set([...next.keys(), ...was.keys()])].filter(key => next.get(key) !== was.get(key)) };
  };

  function read(): Stored | null {
    try {
      const v = JSON.parse(storage.getItem(DRAFTS_KEY) ?? "null") as Stored | null;
      return v && typeof v.owner === "string" && typeof v.at === "number" && typeof v.box === "string" && v.lock?.pubkey === v.owner && v.lock.kind === NOTE_KIND ? v : null;
    } catch { return null; }
  }
  /** The key of what is stored, or a new one where nothing of theirs is. Null: it can't be had just now. */
  async function unlock(owner: string, stored: Stored | null): Promise<typeof mine> {
    if (mine?.owner === owner && (!stored || stored.lock.id === mine.lock.id)) return mine;
    const at = locks, vault = await soon(o.vault(owner));
    if (!vault || vault.pubkey !== owner) return null;
    let raw: Uint8Array<ArrayBuffer>, lock: NostrEvent;
    if (stored) {
      lock = stored.lock;
      raw = unb64(await soon(vault.open(lock)));
    } else {
      raw = crypto.getRandomValues(new Uint8Array(32));
      lock = await soon(vault.sign({ kind: NOTE_KIND, created_at: Math.floor(now() / 1000), tags: [["d", NOTE_NAME]], content: await soon(vault.seal(b64(raw))) }));
    }
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
    raw.fill(0);
    const got = { owner, lock, key };
    if (at === locks) mine = got;
    return got;
  }
  async function open(key: CryptoKey, box: string): Promise<Map<string, Entry>> {
    try {
      const all = unb64(box), text = await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(0, 12) }, key, all.slice(12));
      const list = JSON.parse(new TextDecoder().decode(text)) as [string, Entry][];
      return new Map(list.filter(([k, e]) => typeof k === "string" && typeof e?.text === "string" && typeof e.at === "number" && now() - e.at < KEPT_MS));
    } catch { return new Map(); }
  }

  return {
    /** Whether something here isn't on the device yet. */
    unsaved: (owner: string, here: Drafts): boolean => changes(owner, here).list.length > 0,
    /** What was left on this device by them; null where it can't be opened just now. */
    async load(owner: string): Promise<Drafts | undefined | null> {
      const at = epoch;
      return alone(async () => {
        let stored = read();
        if (stored && stored.owner !== owner) {
          // Somebody else's: nobody's here any more.
          storage.removeItem(DRAFTS_KEY);
          stored = null;
        }
        const got = stored && await unlock(owner, stored);
        if (stored && !got) return null;
        const list = got ? [...await open(got.key, stored!.box)] : [];
        if (at !== epoch) return undefined;
        if (got && !list.length) storage.removeItem(DRAFTS_KEY);
        if (!list.length) return undefined;
        const drafts = { drafts: list.map(([key, e]): [string, string] => [key, e.text]), sending: list.filter(([, e]) => e.sending).map(([key]) => key) };
        last = said(drafts);
        lastOwner = owner;
        return drafts;
      }).catch(() => null);
    },
    /** Writes what changed here. False where something of theirs isn't on the device. */
    async save(owner: string, here: Drafts): Promise<boolean> {
      const at = epoch;
      if (!saving && !changes(owner, here).list.length) return true;
      saving++;
      return alone(async () => {
        // Against what the save before this one wrote: words sent while it was still under way are taken back out.
        const { next, list: changed } = changes(owner, here);
        if (!changed.length) return true;
        // For this visit only: what they send or clear still goes from here, and nothing is added.
        const list = o.mayKeep(owner) ? changed : changed.filter(key => !next.has(key));
        if (!list.length) return false;
        const found = read(), stored = found?.owner === owner ? found : null;
        const got = await unlock(owner, stored);
        if (!got) return false;
        const all = stored ? await open(got.key, stored.box) : new Map<string, Entry>();
        for (const key of list) {
          const text = next.get(key);
          all.delete(key);
          if (text) all.set(key, { text: text.slice(1), at: now(), ...(text[0] === ">" ? { sending: true as const } : {}) });
        }
        // The newest stay. Never one of the page's own quietly left out: then it isn't saved, and says so.
        const kept = [...all].slice(-MOST);
        while (kept.length && kept.reduce((n, [, e]) => n + e.text.length, 0) > MOST_CHARS) kept.shift();
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, got.key, new TextEncoder().encode(JSON.stringify(kept))));
        if (at !== epoch) return false;
        if (kept.length) storage.setItem(DRAFTS_KEY, JSON.stringify({ owner, at: now(), lock: got.lock, box: b64(new Uint8Array([...iv, ...sealed])) } satisfies Stored));
        else storage.removeItem(DRAFTS_KEY);
        if (list === changed) last = next;
        else for (const key of list) last.delete(key);
        lastOwner = owner;
        return list === changed && [...next.keys()].every(key => kept.some(([k]) => k === key));
      }).catch(() => false).finally(() => { saving--; });
    },
    /** Nobody is signed in any more: the key goes from this page, and the words stay sealed where they are. */
    lock(): void { locks++; mine = null; },
    /** They signed out here, or somebody else signed in: words and key go at once. */
    forget(): void {
      epoch++;
      locks++;
      mine = null;
      last = new Map();
      lastOwner = "";
      storage.removeItem(DRAFTS_KEY);
    },
    /** Nobody is signed in, and nobody pressed "Sign out": seven days since they last wrote, then gone, as signed in. */
    nobody(): void {
      const stored = read();
      if (stored && now() - stored.at >= KEPT_MS) storage.removeItem(DRAFTS_KEY);
    },
  };
}

/** What the page itself holds until the threads are here to take it: words not sent, and the thread that was open. */
export interface Held { again: Again | undefined }
/**
 * What becomes of someone's words as who is signed in changes. `who` is told before the threads are drawn for them, as
 * those empty their boxes for anybody else.
 */
export function followDrafts(o: {
  drafts: Pick<ReturnType<typeof keepDrafts>, "load" | "lock" | "forget" | "nobody">;
  held: Held;
  /** What is written on the page now, with what is still held. */
  here(): Again | undefined;
  /** They pressed "Sign out" (session.ts, `signedOutHere`). */
  signedOut(): boolean;
  /** Something came back: draw again. */
  came(): void;
  now?(): number;
}) {
  const now = o.now ?? Date.now;
  let of = "", lostAt = 0;
  const load = async (owner: string): Promise<void> => {
    const left = await o.drafts.load(owner);
    if (of !== owner) return;
    // BitLogin didn't open them just now, as may be right after a sign-in was lost: asked again.
    if (left === null) return void setTimeout(() => { if (of === owner) void load(owner); }, 20_000);
    if (!left) return;
    o.held.again = stillAgain({ owner, ...left }, o.held.again);
    o.came();
  };
  return {
    who(account: string | null): void {
      if (account) {
        if (account === of) return;
        of = account;
        lostAt = 0;
        if (o.held.again && o.held.again.owner !== account) o.held.again = undefined;
        void load(account);
      } else if (o.signedOut()) {
        o.drafts.forget();
        o.held.again = undefined;
        of = "";
      } else {
        if (of) {
          // Their sign-in ran out or got lost: what stands on the page is kept in it, for them alone.
          const here = o.here();
          o.held.again = here?.owner === of ? here : undefined;
          o.drafts.lock();
          of = "";
          lostAt = now();
        } else if (lostAt && now() - lostAt >= DAY) {
          // An open page with nobody signed in holds them for a day; what is sealed on the device waits on.
          o.held.again = undefined;
          lostAt = 0;
        }
        o.drafts.nobody();
      }
    },
  };
}
