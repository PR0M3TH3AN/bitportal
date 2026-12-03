/**
 * Cyberspace's search (docs/plans/cyberspace.md, section 1; answered by the orchestrator, 2026-12-02).
 *
 * What it searches is a pool of announced worlds kept on this device: one broad question, the same whatever anyone
 * types (`kinds: [WORLD_KIND]`, newest first, at most `POOL_MOST`), asked again when the pool is older than
 * `POOL_FRESH_MS`. What is typed, found or walked past is never sent: not to a relay's own search (NIP-50), and not as a
 * hashtag filter (`#t`), since either would tell a relay what the visitor looks for. Nothing of it is kept with the
 * profile or told to a world.
 *
 * A search over the pool is a filter and an order, run here: every word somewhere in a world's title, summary,
 * description, hashtags, languages or its site's address (`matchesQuery`, as the lobby finds). Worlds from strangers
 * are left out unless the visitor turns on "Include worlds from strangers" on the panel, which is remembered on this
 * device and nowhere else.
 *
 * What it finds is handed out a page at a time (`pagesOf`), the shape the kit's hall of doors (`createDoorHall`) takes
 * from a feeder, `next` as the cursor: until the halls are out, the first page stands as a fixed stretch of doors.
 */
import { coordinate, parseWorldEvent, verifyEvent, WORLD_KIND, type NostrEvent } from "@nswp/core";
import type { Entry } from "./catalog.js";
import { matchesQuery } from "./find.js";

/** How many announcements the pool keeps: the newest, one per world. */
export const POOL_MOST = 500;
/** How long the pool is used before the broad question is asked again. */
export const POOL_FRESH_MS = 60 * 60 * 1000;
/** The one question the pool asks, whatever is searched for: it names no word, no tag and no person. */
export const POOL_FILTER = Object.freeze({ kinds: Object.freeze([WORLD_KIND]), limit: POOL_MOST });
/** Where the strangers switch is kept: on this device, "1" for on. */
export const STRANGERS_KEY = "bitportal:cyberspace-strangers";
/** How many doors a page of a hall holds: the fixed stretch shows one page. */
export const PAGE_DOORS = 12;

export interface Pool {
  /** When the broad question was last answered, in ms since 1970, or 0 for never. */
  at: number;
  events: NostrEvent[];
}

/** The newest good announcement of each world, newest first, at most `POOL_MOST`. Anything that doesn't check out is dropped. */
export function tidyPool(events: readonly unknown[]): NostrEvent[] {
  const newest = new Map<string, NostrEvent>();
  for (const e of events) {
    if (!verifyEvent(e) || e.kind !== WORLD_KIND) continue;
    const parsed = parseWorldEvent(e);
    if (!parsed.ok) continue;
    const id = coordinate({ kind: WORLD_KIND, pubkey: e.pubkey, identifier: parsed.value.d });
    const had = newest.get(id);
    if (!had || e.created_at > had.created_at) newest.set(id, e);
  }
  return [...newest.values()].sort((a, b) => b.created_at - a.created_at || a.id.localeCompare(b.id)).slice(0, POOL_MOST);
}

/** Whether the pool is to be asked for again. */
export const poolStale = (pool: Pick<Pool, "at">, now: number): boolean => !pool.at || now - pool.at > POOL_FRESH_MS || now < pool.at;

// ---------------------------------------------------------------- kept on the device

const DB = "bitportal-cyberspace";
const STORE = "pool";
const open = (): Promise<IDBDatabase | null> =>
  new Promise((done) => {
    try {
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => done(req.result);
      req.onerror = () => done(null);
      req.onblocked = () => done(null);
    } catch {
      done(null);
    }
  });

/** The pool as this device last kept it: empty where nothing is kept, or the browser keeps nothing. */
export async function loadPool(): Promise<Pool> {
  const db = await open();
  if (!db) return { at: 0, events: [] };
  return new Promise((done) => {
    try {
      const req = db.transaction(STORE, "readonly").objectStore(STORE).get("worlds");
      req.onsuccess = () => {
        const kept = req.result as Partial<Pool> | undefined;
        done({ at: typeof kept?.at === "number" ? kept.at : 0, events: tidyPool(Array.isArray(kept?.events) ? kept.events : []) });
        db.close();
      };
      req.onerror = () => {
        done({ at: 0, events: [] });
        db.close();
      };
    } catch {
      done({ at: 0, events: [] });
      db.close();
    }
  });
}

/** Keep the pool on this device. Says whether it was kept. */
export async function storePool(pool: Pool): Promise<boolean> {
  const db = await open();
  if (!db) return false;
  return new Promise((done) => {
    try {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put({ at: pool.at, events: tidyPool(pool.events) }, "worlds");
      tx.oncomplete = () => {
        done(true);
        db.close();
      };
      tx.onerror = () => {
        done(false);
        db.close();
      };
    } catch {
      done(false);
      db.close();
    }
  });
}

/** Whether the visitor has turned on "Include worlds from strangers". Off unless they did. */
export function strangersOn(storage: Pick<Storage, "getItem"> | null = safeStorage()): boolean {
  try {
    return storage?.getItem(STRANGERS_KEY) === "1";
  } catch {
    return false;
  }
}
export function setStrangers(on: boolean, storage: Pick<Storage, "setItem" | "removeItem"> | null = safeStorage()): void {
  try {
    if (on) storage?.setItem(STRANGERS_KEY, "1");
    else storage?.removeItem(STRANGERS_KEY);
  } catch {
    /* it holds for this visit */
  }
}
function safeStorage(): Storage | null {
  try {
    return localStorage;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- the search

export interface Searched {
  entry: Entry;
  /** A stranger's world: from nobody on their lists, their follows or the curator's list. */
  stranger: boolean;
  /** "Here because …", or "". */
  why: string;
}

export interface SearchInput {
  query: string;
  /** A hashtag every result must carry, or "". */
  topic?: string;
  /** Worlds from their lists, their follows and the curator's list, in that order: no check is needed for these. */
  known: readonly Entry[];
  /** Everyone else's, as this copy permits them: shown only with the switch on. */
  strangers: readonly Entry[];
  includeStrangers: boolean;
}

const fold = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

/**
 * What a search finds, best first: a world whose title has every word first, then the rest that match; within each,
 * the visitor's own (known) before strangers, then in the order they were given (their lists' order, then newest).
 * Nothing typed: every world there is to show, in that order.
 */
export function search(input: SearchInput): Searched[] {
  const words = fold(input.query).split(/\s+/).filter(Boolean);
  const topic = (input.topic ?? "").trim().replace(/^#+/, "").toLowerCase();
  const seen = new Set<string>();
  const rows: { s: Searched; titled: boolean; order: number }[] = [];
  const consider = (entries: readonly Entry[], stranger: boolean, base: number) => {
    entries.forEach((entry, i) => {
      if (seen.has(entry.id)) return;
      if (topic && !entry.world.topics.includes(topic)) return;
      if (!matchesQuery(entry.world, input.query)) return;
      seen.add(entry.id);
      const title = fold(entry.world.title);
      const titled = words.length > 0 && words.every((w) => title.includes(w));
      const why = stranger ? "From someone you don't follow" : topic ? `Tagged #${topic}` : titled ? "Its name matches" : words.length ? "It mentions what you searched for" : "";
      rows.push({ s: { entry, stranger, why }, titled, order: base + i });
    });
  };
  consider(input.known, false, 0);
  if (input.includeStrangers) consider(input.strangers, true, input.known.length);
  rows.sort((a, b) => Number(b.titled) - Number(a.titled) || Number(a.s.stranger) - Number(b.s.stranger) || a.order - b.order);
  return rows.map((r) => r.s);
}

// ---------------------------------------------------------------- a page at a time

export interface Page<T> {
  doors: T[];
  /** The cursor for the page after this one, or null where there is no more. */
  next: string | null;
}
export interface Feeder<T> {
  next(cursor: string | null): Promise<Page<T>>;
}

/** What was found, handed out a page at a time: the shape a hall of doors takes. */
export function pagesOf<T>(items: readonly T[], size = PAGE_DOORS): Feeder<T> {
  const list = items.slice();
  return {
    async next(cursor) {
      const from = cursor === null ? 0 : Number.parseInt(cursor, 10);
      const start = Number.isFinite(from) && from >= 0 ? from : list.length;
      const doors = list.slice(start, start + size);
      const end = start + doors.length;
      return { doors, next: end < list.length ? String(end) : null };
    },
  };
}
