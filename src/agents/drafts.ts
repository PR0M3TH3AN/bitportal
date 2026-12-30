// The words someone wrote in Agents and hasn't sent, kept on this device so that closing the page, or the whole
// browser, never loses them. Sealed: each device makes a key of its own, which only their sign-in address can open, and
// only while they are signed in. The page then holds it in memory. Gone once sent, on their own sign-out and after seven
// days. A sign-in that is lost takes nothing with it: the words wait, sealed, for the same person, as long as ever.
// The page, the menu over a world and the panel in a headset all keep them here (`sameWords`), so they are the same words.
// Beside them, sealed the same way: the thread that was last in front on this device, and where in it they were reading.
import type { NostrEvent } from "@nswp/core";
import type { Vault } from "../shared/sync.js";
import { readOpen, stillAgain, type Again, type Open } from "./open-again.js";

export const DRAFTS_KEY = "bitportal:agents-drafts";
const NOTE_KIND = 30078, NOTE_NAME = "bitportal/agents-drafts";
const DAY = 86_400_000, KEPT_MS = 7 * DAY, MOST = 50, MOST_CHARS = 400_000, WAIT_MS = 15_000;

/** By "computer/session": the words, and which of them were on their way as the page went. */
export interface Drafts { drafts: [string, string][]; sending: string[] }
/** What another place of theirs on this device made of the words for a thread: "" where they are sent or cleared. */
export interface News { key: string; was: string; text: string; sending: boolean; sent?: boolean }
interface Entry { text: string; at: number; sending?: true }
/** `lock` is this device's key, sealed by them to themselves in a note that is never sent; `box` holds the words, `place` the thread. */
interface Stored { owner: string; at: number; lock: NostrEvent; box: string; place?: string }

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
  let lastPlace = "", last = new Map<string, string>(), lastOwner = "", epoch = 0, locks = 0, saving = 0, told = 0;
  /** By thread: when another place's words for it were last taken in (`news`), counted by `told`. */
  const heard = new Map<string, number>();
  // Only a transition we saw from sending these words to removing them can distinguish Send from Clear.
  const inFlight = new Set<string>();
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
  /** Null: it can't be read, which is not the same as empty. */
  async function opened(key: CryptoKey, box: string): Promise<Map<string, Entry> | null> {
    try {
      const all = unb64(box), text = await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(0, 12) }, key, all.slice(12));
      const list = JSON.parse(new TextDecoder().decode(text)) as [string, Entry][];
      return new Map(list.filter(([k, e]) => typeof k === "string" && typeof e?.text === "string" && typeof e.at === "number" && now() - e.at < KEPT_MS));
    } catch { return null; }
  }
  const boxed = async (key: CryptoKey, value: unknown): Promise<string> => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    return b64(new Uint8Array([...iv, ...new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(value))))]));
  };
  /** The thread that was in front; undefined where none is kept, it is older than the words may be, or it can't be read. */
  async function placeIn(key: CryptoKey, stored: Stored): Promise<Open | undefined> {
    if (typeof stored.place !== "string") return undefined;
    try {
      const all = unb64(stored.place), text = await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(0, 12) }, key, all.slice(12));
      const v = JSON.parse(new TextDecoder().decode(text)) as { at?: unknown; open?: unknown } | null;
      return typeof v?.at === "number" && now() - v.at < KEPT_MS ? readOpen(v.open) : undefined;
    } catch { return undefined; }
  }
  const open = async (key: CryptoKey, box: string): Promise<Map<string, Entry>> => await opened(key, box) ?? new Map<string, Entry>();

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
        inFlight.clear();
        if (lastOwner !== owner) (last = new Map()), (lastOwner = owner);
        if (got && !list.length && !await placeIn(got.key, stored!)) storage.removeItem(DRAFTS_KEY);
        if (!list.length) return undefined;
        const drafts = { drafts: list.map(([key, e]): [string, string] => [key, e.text]), sending: list.filter(([, e]) => e.sending).map(([key]) => key) };
        last = said(drafts);
        return drafts;
      }).catch(() => null);
    },
    /** Writes what changed here. False where something of theirs isn't on the device. */
    async save(owner: string, here: Drafts): Promise<boolean> {
      const at = epoch, since = told;
      if (!saving && !changes(owner, here).list.length) return true;
      saving++;
      return alone(async () => {
        // Against what the save before this one wrote: words sent while it was still under way are taken back out.
        // And not what another place sent or wrote after this was asked for: here it is only the older words.
        const { next, list: differ } = changes(owner, here), changed = differ.filter(key => (heard.get(key) ?? 0) <= since);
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
        const box = await boxed(got.key, kept), place = stored?.place;
        if (at !== epoch) return false;
        if (kept.length || place) storage.setItem(DRAFTS_KEY, JSON.stringify({ owner, at: now(), lock: got.lock, box, ...(place ? { place } : {}) } satisfies Stored));
        else storage.removeItem(DRAFTS_KEY);
        if (lastOwner !== owner) (last = new Map()), (lastOwner = owner);
        // Only what was written now: another place's words may have come in meanwhile (`news`).
        for (const key of list) {
          inFlight.delete(key);
          const text = next.get(key);
          if (text) last.set(key, text);
          else last.delete(key);
        }
        return list === changed && [...next.keys()].every(key => kept.some(([k]) => k === key));
      }).catch(() => false).finally(() => { saving--; });
    },
    /**
     * What another place of theirs wrote, sent or cleared since. Only for words nobody touched here: what is being
     * written in front of them always stays. `take` gets it in the same breath as it counts as known.
     */
    async news(owner: string, here: () => Drafts | undefined, take: (news: News[]) => void): Promise<void> {
      const at = epoch;
      if (lastOwner !== owner) return;
      await alone(async () => {
        const found = read(), stored = found?.owner === owner ? found : null;
        const got = stored && await unlock(owner, stored);
        const all = got ? await opened(got.key, stored!.box) : stored ? null : new Map<string, Entry>();
        const mine = all && here();
        if (!mine || at !== epoch || lastOwner !== owner) return;
        const written = said(mine), news: News[] = [];
        for (const key of new Set([...last.keys(), ...all.keys()])) {
          const e = all.get(key), was = last.get(key), is = e && (e.sending ? ">" : "=") + e.text;
          const sent = inFlight.delete(key) && !e;
          if (is === was || written.get(key) !== was || mine.sending.includes(key)) continue;
          // On its way from there just now: what becomes of it is told in a moment.
          if (e?.sending && now() - e.at < 60_000) {
            if (e.text === was?.slice(1)) inFlight.add(key);
            continue;
          }
          news.push({ key, was: was?.slice(1) ?? "", text: e?.text ?? "", sending: !!e?.sending, ...(sent ? { sent } : {}) });
          heard.set(key, told + 1);
          if (is) last.set(key, is);
          else last.delete(key);
        }
        if (news.length) told++, take(news);
      }).catch(() => {});
    },
    /** The thread last in front on this device, whichever place of theirs showed it. */
    async place(owner: string): Promise<Open | undefined> {
      const at = epoch;
      return alone(async () => {
        const found = read(), got = found?.owner === owner ? await unlock(owner, found) : null;
        const open = got ? await placeIn(got.key, found!) : undefined;
        if (at !== epoch) return undefined;
        lastPlace = open ? owner + JSON.stringify(open) : "";
        return open;
      }).catch(() => undefined);
    },
    /** Keeps the thread in front here, where that changed here: another place's stays until they move in this one. */
    async keepPlace(owner: string, open: Open): Promise<void> {
      const at = epoch, next = owner + JSON.stringify(open), was = lastPlace;
      if (next === was || !o.mayKeep(owner)) return;
      lastPlace = next;
      await alone(async () => {
        // Written over since it was asked for, while something else was being kept: the newest is on its way itself.
        if (lastPlace !== next) return;
        const found = read(), stored = found?.owner === owner ? found : null;
        const got = await unlock(owner, stored);
        if (!got) throw Error("not kept");
        const words = stored ? await opened(got.key, stored.box) : new Map<string, Entry>();
        const place = await boxed(got.key, { at: now(), open }), box = words ? await boxed(got.key, [...words]) : stored!.box;
        if (at === epoch) storage.setItem(DRAFTS_KEY, JSON.stringify({ owner, at: now(), lock: got.lock, box, place } satisfies Stored));
      }).catch(() => { if (lastPlace === next) lastPlace = was; });
    },
    /** Nobody is signed in any more: the key goes from this page, and the words stay sealed where they are. */
    lock(): void { locks++; mine = null; },
    /** They signed out here, or somebody else signed in: words and key go at once. */
    forget(): void {
      epoch++;
      locks++;
      mine = null;
      last = new Map();
      inFlight.clear();
      lastOwner = lastPlace = "";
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

/** What a place that shows the threads (threads.ts) does with the words. */
export interface Shown {
  (account: string | null, visible: boolean): void;
  again(): Again | undefined;
  openAgain(was: Again, open: boolean): boolean;
  takeWords(news: News[]): void;
  /** Whether they pressed, typed or scrolled anything in it since it was last shown: from then on they choose. */
  touched(): boolean;
  /** They put that thread away since: it doesn't come back by itself. */
  archived?(open: Open): boolean;
  /** Set here, called there: another thread, or another place in it. */
  placed?: () => void;
  /** Whether all they wrote is on this device now, so that the page could be closed. */
  safe?(on: boolean): void;
}
/** How long a place just shown waits for the last thread to be there: then they have looked elsewhere. */
const PLACE_MS = 30_000;
/**
 * One person's unsent words, the same in every place on this device that shows their threads: the page, the menu over a
 * world, the panel in a headset. Each place draws its threads through `draw`, so the words are put away before who is
 * signed in changes there, and brought back after. A place that is shown with no thread open also opens the one last in
 * front on this device, where they were reading; one that has a thread open is never moved by another.
 */
export function sameWords(o: {
  render: Shown;
  drafts: ReturnType<typeof keepDrafts>;
  signedOut(): boolean;
  /** Something came back: draw again. */
  came(): void;
  /** Kept as this page loaded itself again. */
  again?: Again;
  /** Whether the thread that stood open may still be opened: not once they have had time to choose for themselves. */
  openToo(): boolean;
}) {
  const held: Held = { again: o.again };
  const here = () => stillAgain(held.again, o.render.again());
  const as = (a: Again): Drafts => ({ drafts: a.drafts, sending: a.sending ?? [] });
  const words = followDrafts({ drafts: o.drafts, held, here, signedOut: o.signedOut, came: o.came });
  let bring: { owner: string; until: number; open?: Open } | undefined;
  let account: string | null = null, shown = false, soon: ReturnType<typeof setTimeout> | undefined;
  const mine = () => { const a = here(); return a && a.owner === account ? a : undefined; };
  const look = () => {
    // Not while what was left is still to be put back: it would be told of words that aren't in their thread yet.
    if (account && shown && !held.again) void o.drafts.news(account, () => { const a = mine(); return a && as(a); }, news => o.render.takeWords(news));
  };
  const save = async (): Promise<void> => {
    const a = mine();
    if (!a) return;
    // Both begun before anything is waited for: the threads may be empty a moment later.
    const words = o.drafts.save(a.owner, as(a));
    if (shown && a.open && !held.again) void o.drafts.keepPlace(a.owner, a.open);
    o.render.safe?.(await words);
  };
  /** The last thread, once it is here: tried at every draw until they choose for themselves. */
  const place = (): void => {
    if (!bring?.open) return;
    if (bring.owner !== account || Date.now() > bring.until || bring.open.list || o.render.touched() || o.render.again()?.open || o.render.archived?.(bring.open)) return void (bring = undefined);
    // What the page itself kept as it loaded again comes first.
    if (held.again?.open && o.openToo()) return;
    const { owner, open } = bring;
    if (o.render.openAgain({ owner, open, drafts: [] }, true)) bring = undefined;
  };
  const hidden = () => { if (document.hidden) void save(); else look(); };
  const stored = (e: StorageEvent) => { if (e.key === DRAFTS_KEY) look(); };
  const leaving = () => void save();
  const every = setInterval(leaving, 2000);
  const wrote = (): void => { clearTimeout(soon); soon = setTimeout(leaving, 400); };
  o.render.placed = wrote;
  document.addEventListener("visibilitychange", hidden);
  addEventListener("pagehide", leaving);
  addEventListener("storage", stored);
  return {
    here, save,
    /** Something of theirs isn't back in its thread yet. */
    waiting: (): boolean => !!held.again,
    /** Whether something written here isn't on the device yet. */
    unsaved: (): boolean => { const a = here(); return !!a && o.drafts.unsaved(a.owner, as(a)); },
    /** They wrote or moved something: kept in a moment, as a door may take the page away at any time. */
    wrote,
    draw(who: string | null, visible: boolean): void {
      // Before the threads go out of sight or to somebody else, which empties their boxes.
      if (shown && !visible) void save();
      words.who(account = who);
      o.render(who, visible);
      const { again } = held;
      const back = !!again && !!who && (who !== again.owner || o.render.openAgain(again, o.openToo()));
      if (back) held.again = undefined;
      const opened = visible && !shown;
      shown = visible;
      if (opened || back) look();
      if (!visible) bring = undefined;
      else if (opened && who && !o.render.again()?.open) {
        const asked = bring = { owner: who, until: Date.now() + PLACE_MS };
        void o.drafts.place(who).then(open => {
          if (bring !== asked) return;
          bring = open && { ...asked, open };
          if (open) o.came();
        });
      } else place();
    },
    stop(): void {
      void save();
      clearInterval(every);
      clearTimeout(soon);
      document.removeEventListener("visibilitychange", hidden);
      removeEventListener("pagehide", leaving);
      removeEventListener("storage", stored);
    },
  };
}
