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
 * description, hashtags, languages or its site's address (`matchesQuery`, as the lobby finds). The visitor's own worlds
 * come first; strangers' worlds after them, shown only where their own site vouches, which is asked as their door comes
 * near (src/walk/cyberspace.ts).
 */
import { coordinate, parseWorldEvent, verifyEvent, WORLD_KIND, type NostrEvent } from "@nswp/core";
import type { Catalog, Entry } from "./catalog.js";
import { matchesQuery } from "./find.js";

/**
 * A coordinate keeps its first slot and provenance. Only its signed revision can
 * change. Neither a stale saved door nor a stale bundle can mask a withdrawal.
 * Candidates come from the existing allowed lists, saves and followed authors.
 */
export function currentDoors(entries: readonly Entry[], room: Catalog, pool: Catalog): Entry[] {
  const doors = new Map<string, Entry>();
  for (const entry of entries) {
    const held = doors.get(entry.id);
    if (!held) doors.set(entry.id, entry);
    else if (entry.event.created_at > held.event.created_at) doors.set(entry.id, { ...held, world: entry.world, event: entry.event });
  }
  const result: Entry[] = [];
  for (const slot of doors.values()) {
    let latest = slot;
    for (const source of [room, pool]) {
      const revision = source.revision(slot.id);
      if (revision && revision.event.created_at > latest.event.created_at) latest = { ...slot, ...revision };
    }
    if (latest.world.status !== "retired" && room.permits(slot.id, latest.world)) result.push(latest);
  }
  return result;
}

/** How many announcements the pool keeps: the newest, one per world. */
export const POOL_MOST = 500;
/** How long the pool is used before the broad question is asked again. */
export const POOL_FRESH_MS = 60 * 60 * 1000;
/** The one question the pool asks, whatever is searched for: it names no word, no tag and no person. */
export const POOL_FILTER = Object.freeze({ kinds: Object.freeze([WORLD_KIND]), limit: POOL_MOST });
/** How many doors a page of a hall holds: the fixed stretch shows one page. */
export const PAGE_DOORS = 12;

export interface Pool {
  /** When the broad question was last answered, in ms since 1970, or 0 for never. */
  at: number;
  events: NostrEvent[];
}

/**
 * Further back: when the pool comes back full (`POOL_MOST` worlds, so there may be older ones it couldn't hold) and the
 * visitor searches, the same broad question is asked again of the same relays, each page `until` the oldest held, a
 * few pages at most (the orchestrator, 2026-12-04). It names no word, no tag and no person: a relay learns only that
 * this visitor wanted older announcements. Each page is searched here, on the device, and its finds say "Found
 * further back". Nothing found further back is kept: the pool stays the newest `POOL_MOST`.
 */
export const FURTHER_PAGES = 3;
/** The pool is full: the relays may hold older worlds than it does. */
export const poolFull = (pool: readonly NostrEvent[]): boolean => pool.length >= POOL_MOST;
/** The question for the page before `held`: the pool's own, and older than the oldest held. */
export function furtherFilter(held: readonly NostrEvent[]): { kinds: number[]; limit: number; until: number } | null {
  if (!held.length) return null;
  const oldest = held.reduce((m, e) => Math.min(m, e.created_at), Number.POSITIVE_INFINITY);
  return { kinds: [...POOL_FILTER.kinds], limit: POOL_MOST, until: oldest };
}
/** A page from further back: its good announcements of worlds not already held, newest of each, newest first. */
export function furtherPage(events: readonly unknown[], held: readonly NostrEvent[]): NostrEvent[] {
  const had = new Set(held.map(worldOf));
  return tidyPool(events, Number.POSITIVE_INFINITY).filter((e) => !had.has(worldOf(e)));
}
const worldOf = (e: NostrEvent): string => `${e.pubkey}:${e.tags.find((t) => t[0] === "d")?.[1] ?? ""}`;

/** The newest good announcement of each world, newest first, at most `most` (the pool's `POOL_MOST`). Anything that doesn't check out is dropped. */
export function tidyPool(events: readonly unknown[], most: number = POOL_MOST): NostrEvent[] {
  const newest = new Map<string, NostrEvent>();
  for (const e of events) rememberWorld(newest, e);
  return newestWorlds(newest, most);
}

function rememberWorld(newest: Map<string, NostrEvent>, e: unknown): void {
  if (!verifyEvent(e) || e.kind !== WORLD_KIND) return;
  const parsed = parseWorldEvent(e);
  if (!parsed.ok) return;
  const id = coordinate({ kind: WORLD_KIND, pubkey: e.pubkey, identifier: parsed.value.d });
  const had = newest.get(id);
  if (!had || e.created_at > had.created_at) newest.set(id, e);
}

function newestWorlds(newest: Map<string, NostrEvent>, most: number): NostrEvent[] {
  return [...newest.values()].sort((a, b) => b.created_at - a.created_at || a.id.localeCompare(b.id)).slice(0, most);
}

// IndexedDB returns fresh objects. Checking several hundred signatures in one
// success callback can hold the XR loop for seconds. Yield to a browser task
// (a microtask alone never gives rendering or input a turn).
export function yieldToBrowser(): Promise<void> {
  const scheduler = (globalThis as { scheduler?: { yield?(): Promise<void> } }).scheduler;
  return scheduler?.yield?.() ?? new Promise((resume) => setTimeout(resume, 0));
}

/** Same validation, ordering and limit as tidyPool, for a private snapshot read from disk. */
export async function restoreWorlds(events: readonly unknown[], pause = yieldToBrowser): Promise<NostrEvent[]> {
  const newest = new Map<string, NostrEvent>();
  let until = performance.now() + 3;
  let count = 0;
  for (const event of events) {
    if (count && (count >= 16 || performance.now() >= until)) {
      await pause();
      until = performance.now() + 3;
      count = 0;
    }
    rememberWorld(newest, event);
    count++;
  }
  return newestWorlds(newest, POOL_MOST);
}

/** Whether the pool is to be asked for again. */
export const poolStale = (pool: Pick<Pool, "at">, now: number): boolean => !pool.at || now - pool.at > POOL_FRESH_MS || now < pool.at;

/**
 * Whether the pool's question was answered: some relay said it had sent everything (`eose`) and worlds came back. Only
 * then is the pool fresh for the hour (`POOL_FRESH_MS`). A question every relay let run out (a busy phone that asked
 * late and was given up on), or one that came back with nothing, is asked again: after `POOL_RETRY_MS` in this visit,
 * and on the next visit, since what is kept keeps its older time.
 */
export const poolAnswered = (got: { events: readonly unknown[]; relays: Readonly<Record<string, string>> }): boolean => got.events.length > 0 && Object.values(got.relays).some((said) => said === "eose");

/** After a question that wasn't answered, asked again this long after, in turn; then not again until the next visit. */
export const POOL_RETRY_MS: readonly number[] = [10_000, 30_000, 90_000];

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
        db.close();
        const at = typeof kept?.at === "number" ? kept.at : 0;
        void restoreWorlds(Array.isArray(kept?.events) ? kept.events : []).then(
          (events) => done({ at, events }),
          () => done({ at: 0, events: [] }),
        );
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
  /** Everyone else's, as this copy permits them: shown only where their own site vouches (the caller checks). */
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
