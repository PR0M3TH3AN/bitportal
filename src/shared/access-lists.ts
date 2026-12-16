/**
 * The operators' lists, read: which lists to ask relays for, what they say now (`accessFor`), which items they refuse
 * (`itemsRefused`), and the copies this device keeps (`bitportal:access`). Plain reading, with BitFeed's list reader
 * (`bitfeed/access`) and no ranking engine, so the pages that only need to know what is refused (the shell, the
 * Airlock) don't load one. src/shared/access.ts says the rules, re-exports all of this, and runs the lists through
 * BitFeed's engines.
 */
import { isRead, knownEmptyNotices, listFilters, resolveAccess, type ListStatus as AccessListStatus, type AccessSnapshot } from "bitfeed/access";
import { DEFAULT_RELAYS, getTagValue, verifyEvent, type NostrEvent } from "@nswp/core";
import { verifiedEvent } from "./verified.js";
import bundleJson from "../starter/starter-set.json";
import type { StarterBundle } from "./catalog.js";
import { INSTANCE } from "./instance.js";

export type { AccessSnapshot } from "bitfeed/access";

const bundle = bundleJson as unknown as StarterBundle;
/** The lists' namespace: the same name as this copy's allow list. */
export const ACCESS_NAMESPACE = INSTANCE.allowList;
/** The item lists' namespace, as BitGate names it: `bitportal.items`. */
export const ITEM_NAMESPACE = `${ACCESS_NAMESPACE}.items`;
/** The shipped starter set, by its coordinate: an allow list of its signer's. */
export const STARTER_SET = `30004:${bundle.curator}:${getTagValue(bundle.set, "d") ?? ""}`;
/** Who may say what this copy shows: the operators, and the starter set's signer. */
export const accessRoot = (): string[] => [...new Set([...INSTANCE.operators, bundle.curator])];

/** What to ask relays for, to know what the lists say now: each root key's allow and block lists, by name. */
export const accessQueries = (): Record<string, unknown>[] => listFilters({ operators: accessRoot(), namespace: ACCESS_NAMESPACE, allowList: INSTANCE.allowList, curationSets: [STARTER_SET], itemNamespace: ITEM_NAMESPACE });

/**
 * How many relays answered the lists request last time it was asked here (each sent end-of-results for every one of
 * `accessQueries()`): BitFeed's `relaysAnswered` (0.7.0). With two or more, a list no relay had is the operator's
 * unpublished one, `known_empty`, and read. Unset until asked on this page.
 */
let lastAnswered: number | undefined;

/** The relays that sent end-of-results for every one of a request's filters. */
export function relaysAnsweredOf(results: readonly { relays: Record<string, string> }[]): number {
  if (!results.length) return 0;
  const all = new Set(results.flatMap((r) => Object.keys(r.relays)));
  let n = 0;
  for (const relay of all) if (results.every((r) => r.relays[relay] === "eose")) n++;
  return n;
}

type Query = (relays: string[], filter: never, ms: number) => Promise<{ events: unknown[]; relays: Record<string, string> }>;
/**
 * Ask relays for the operators' lists, `ms` at most: the events, and how many relays answered the whole request,
 * which is remembered for `accessFor` here.
 */
export async function askAccess(query: Query, relays: string[], ms: number): Promise<{ events: unknown[]; relaysAnswered: number }> {
  const got = await Promise.all(accessQueries().map((f) => query(relays, f as never, ms).catch(() => ({ events: [] as unknown[], relays: {} as Record<string, string> }))));
  const relaysAnswered = relaysAnsweredOf(got);
  lastAnswered = Math.max(lastAnswered ?? 0, relaysAnswered);
  return { events: got.flatMap((r) => r.events), relaysAnswered };
}

/**
 * The lists found known empty, kept on this device (BitFeed's `knownEmpty`, 0.7.0), so a list its operator never
 * published counts as read from the start of the next visit, before any relay answers. Each `"<signer-hex>:<d>"`,
 * only for this copy's root keys, and replaced whole by what each reading says.
 */
export const KNOWN_EMPTY_KEY = "bitportal:access-known-empty";
const KNOWN_EMPTY_MOST = 32;
export function loadKnownEmpty(storage: Pick<Storage, "getItem"> | null = safeStorage(), root: readonly string[] = accessRoot()): string[] {
  try {
    const raw = JSON.parse(storage?.getItem(KNOWN_EMPTY_KEY) ?? "[]") as unknown;
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string" && /^[0-9a-f]{64}:\S{1,200}$/.test(x) && root.includes(x.slice(0, 64))).slice(0, KNOWN_EMPTY_MOST) : [];
  } catch {
    return [];
  }
}
function keepKnownEmpty(now: readonly string[] | undefined, storage: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null = safeStorage()): void {
  if (!now) return;
  const next = [...now].filter((x) => accessRoot().includes(x.slice(0, 64))).slice(0, KNOWN_EMPTY_MOST);
  try {
    if (JSON.stringify(next) === JSON.stringify(loadKnownEmpty(storage))) return;
    if (next.length) storage?.setItem(KNOWN_EMPTY_KEY, JSON.stringify(next));
    else storage?.removeItem(KNOWN_EMPTY_KEY);
  } catch {
    /* kept for this page only */
  }
}
/** BitFeed's console lines for lists known empty, each said once a page (the same words as BitGate's). */
const said = new Set<string>();
function sayNotices(snapshot: AccessSnapshot): void {
  for (const line of knownEmptyNotices(snapshot)) {
    if (said.has(line)) continue;
    said.add(line);
    console.info(line);
  }
}

/** For tests: forget what this page asked and said. */
export function resetAccessReading(): void {
  lastAnswered = undefined;
  said.clear();
}

/**
 * Resolve what the lists say, from the shipped set and whatever signed events are at hand (relays', kept ones), with
 * how many relays answered (the last ask here, unless given) and the lists kept as known empty. What it finds known
 * empty now is kept for next time, and BitFeed's line for each is said once.
 */
export function accessFor(events: readonly unknown[], now: number = Math.floor(Date.now() / 1000), answered: number | undefined = lastAnswered): AccessSnapshot {
  const snapshot = resolveAccess({
    events: [bundle.set, ...events],
    operators: accessRoot(),
    namespace: ACCESS_NAMESPACE,
    allowList: INSTANCE.allowList,
    curationSets: [STARTER_SET],
    itemNamespace: ITEM_NAMESPACE,
    verify: (e) => verifiedEvent(e),
    now,
    ...(answered !== undefined ? { relaysAnswered: answered } : {}),
    knownEmpty: loadKnownEmpty(),
  });
  keepKnownEmpty(snapshot.knownEmpty);
  sayNotices(snapshot);
  return snapshot;
}

/** How long a reading of the same lists is kept: a list's expiry is in seconds, and is seen within this. */
export const ACCESS_KEPT_MS = 30_000;
let lastAccess: { parts: readonly (readonly unknown[])[]; answered: number | undefined; knownEmpty: string; at: number; snapshot: AccessSnapshot } | undefined;
/**
 * `accessFor` over the events in `parts`, worked out once while each part is the same array (a page replaces its
 * arrays when new events come and never changes one in place), the same relays had answered, the same lists were known
 * empty, and for `ACCESS_KEPT_MS` at most. The room asks this many times a second in a search, and each answer had
 * BitFeed hash every list again (2.2 ms in a search's frame at a Quest's speed: the performance session, 2026-12-16).
 */
export function accessOf(parts: readonly (readonly unknown[])[], nowMs: number = Date.now()): AccessSnapshot {
  const knownEmpty = JSON.stringify(loadKnownEmpty());
  const was = lastAccess;
  if (was && was.answered === lastAnswered && was.knownEmpty === knownEmpty && nowMs - was.at >= 0 && nowMs - was.at < ACCESS_KEPT_MS && was.parts.length === parts.length && was.parts.every((p, i) => p === parts[i])) return was.snapshot;
  const snapshot = accessFor(parts.flat(), Math.floor(nowMs / 1000));
  lastAccess = { parts: [...parts], answered: lastAnswered, knownEmpty: JSON.stringify(loadKnownEmpty()), at: nowMs, snapshot };
  return snapshot;
}

// ---------------------------------------------------------------- read, or not yet

/**
 * The deny lists that must be read before a stranger's world is shown (the orchestrator's rule, settled with BitFeed
 * on 2026-12-03, word for word its coming `accessEnforce({ holdWhileUnread })`): for each of this copy's operators
 * (`INSTANCE.operators`, not "any root key"), its worlds block (`address-deny`) and its people block (`user-deny`, since
 * a world goes when its maker is blocked). "A deny list is read when its row is `ok` or `empty` and no copy of it is
 * dated in the future. `not_found` and `unreadable` hold, and so does a future-dated copy" (BitFeed's docs/access.md,
 * "Holding strangers while the block lists are unread"). A kept copy counts as read; a fresh one replaces it.
 * Moves to BitFeed's own switch with BitFeed 0.6.0.
 */
export const DENY_SCOPES = ["address-deny", "user-deny"] as const;
export type UnreadList = { signer: string; d: string; status: string };
export function denyUnread(snapshot: AccessSnapshot, operators: readonly string[] = INSTANCE.operators): UnreadList[] {
  const out: UnreadList[] = [];
  for (const signer of operators) {
    for (const scope of DENY_SCOPES) {
      const d = `${ACCESS_NAMESPACE}:governance:${scope}:v1`;
      const row = snapshot.lists.find((l) => l.signer === signer && l.d === d);
      // Read: BitFeed's own `isRead` (0.7.0): `ok`, `empty` or `known_empty`, with no copy dated in the future.
      if (!isRead(row)) out.push({ signer, d, status: !row ? "not_found" : row.futureDated.length && (row.status === "ok" || row.status === "empty" || row.status === "known_empty") ? "future_dated" : row.status });
    }
  }
  return out;
}
/** Whether every deny list that can hide a stranger's world has been read. Until then strangers' worlds are held. */
export const denyRead = (snapshot: AccessSnapshot, operators: readonly string[] = INSTANCE.operators): boolean => denyUnread(snapshot, operators).length === 0;

/**
 * Where to ask for the operators' lists: the visitor's own relays and the kit's defaults, always (the operators publish
 * there, and a visitor's own settings may name none of the relays that hold them).
 */
export const listRelays = (own: readonly string[]): string[] => [...new Set([...own, ...DEFAULT_RELAYS])];

/** The lists an operator should hear of: not found, unreadable, or with a copy dated ahead of this clock. Never a visitor's to see. */
export function listTroubles(snapshot: AccessSnapshot): AccessListStatus[] {
  return snapshot.lists.filter((l) => l.status === "not_found" || l.status === "unreadable" || l.futureDated.length > 0);
}


// ---------------------------------------------------------------- kept on the device

/**
 * Where the operators' lists are kept between visits (the orchestrator's name and rules, 2026-12-02), so a world they
 * blocked doesn't come back while relays are slow. Only the signed list events themselves are kept, never what was
 * made of them; they are checked again each time they are read (`accessFor` verifies every one); a newer copy
 * replaces a kept one; and nothing is kept that isn't one of the current root's lists, by its own name.
 */
export const ACCESS_KEY = "bitportal:access";
const GOVERNANCE_KIND = 30078;
const CURATION_KIND = 30004;
const SCOPES = ["user-allow", "user-deny", "address-allow", "address-deny"] as const;
/** How far ahead of this clock a kept copy may be dated, in seconds: BitFeed's own `LIST_LIMITS.ahead`. A copy dated
 * further ahead is not kept, so it can't push out the good current one and stay. */
export const KEPT_AHEAD_MOST = 600;

/** Whether an event is one of the current root's lists, by its own name: a block or allow list, or an allow list's set. */
function isRootList(e: unknown, root: readonly string[]): e is NostrEvent {
  if (!e || typeof e !== "object") return false;
  const ev = e as NostrEvent;
  if (!root.includes(ev.pubkey) || !Array.isArray(ev.tags)) return false;
  const d = getTagValue(ev, "d");
  if (ev.kind === GOVERNANCE_KIND) return [ACCESS_NAMESPACE, ITEM_NAMESPACE].some((ns) => SCOPES.some((s) => d === `${ns}:governance:${s}:v1`));
  if (ev.kind === CURATION_KIND) return d === INSTANCE.allowList || `${ev.kind}:${ev.pubkey}:${d}` === STARTER_SET;
  return false;
}
const slot = (e: NostrEvent) => `${e.kind}:${e.pubkey}:${getTagValue(e, "d") ?? ""}`;

/** The lists this device keeps: signed by the root, under their own names, each checked again. Empty where none are. */
export function loadKeptAccess(storage: Pick<Storage, "getItem"> | null = safeStorage(), root: readonly string[] = accessRoot()): NostrEvent[] {
  try {
    const raw = JSON.parse(storage?.getItem(ACCESS_KEY) ?? "[]") as unknown;
    return Array.isArray(raw) ? raw.filter((e): e is NostrEvent => isRootList(e, root) && verifyEvent(e as NostrEvent)) : [];
  } catch {
    return [];
  }
}

/** Keep what relays gave beside what is kept: the newest good copy of each list, the root's alone. Returns what is kept. */
export function keepAccess(events: readonly unknown[], storage: Pick<Storage, "getItem" | "setItem"> | null = safeStorage(), root: readonly string[] = accessRoot(), now: number = Math.floor(Date.now() / 1000)): NostrEvent[] {
  const newest = new Map<string, NostrEvent>();
  for (const e of [...loadKeptAccess(storage, root), ...events]) {
    if (!isRootList(e, root) || !verifyEvent(e) || e.created_at > now + KEPT_AHEAD_MOST) continue;
    const had = newest.get(slot(e));
    if (!had || e.created_at > had.created_at || (e.created_at === had.created_at && e.id < had.id)) newest.set(slot(e), e);
  }
  const kept = [...newest.values()];
  try {
    storage?.setItem(ACCESS_KEY, JSON.stringify(kept));
  } catch {
    /* kept for this visit only */
  }
  return kept;
}

// ---------------------------------------------------------------- items

/**
 * The items this copy refuses, as a world's own `items_refused` says it (NSWP-17, "A world's lists"): each an item's
 * coordinate or a maker's key. The kit's bag and presence take it as they take a world's: a refused item isn't drawn
 * on anyone and isn't offered, its holder sees "Not allowed here" on it, and it stays in their bag.
 *
 * From the operators' item lists (`items-blocked`, `item-makers-blocked`) and their people block list, as BitFeed's
 * `access.lists` reads them: an operator's own items, and an operator's key, are never refused. Items aren't curated
 * here (the orchestrator, 2026-12-03: "no curated items for now"), so an item allow list holds nothing back.
 */
export function itemsRefused(snapshot: AccessSnapshot): string[] {
  const ops = new Set(snapshot.operators);
  const authoredByOperator = (coordinate: string) => ops.has(coordinate.split(":")[1] ?? "");
  return [...new Set([...snapshot.items.deny.filter((c) => !authoredByOperator(c)), ...[...snapshot.items.makersDeny, ...snapshot.people.deny].filter((k) => !ops.has(k))])].sort();
}

/**
 * The items this copy refuses, from the lists this device keeps (`bitportal:access`): for the pages that don't ask
 * relays for the lists themselves, the shell and the Airlock. The room and the lobby keep them fresh. Worked out again
 * only when what is kept changes, since the kit asks each time it draws.
 */
let keptRefused: { raw: string | null; refused: string[] } | null = null;
export function keptItemsRefused(storage: Pick<Storage, "getItem"> | null = safeStorage()): string[] {
  let raw: string | null = null;
  try {
    raw = storage?.getItem(ACCESS_KEY) ?? null;
  } catch {
    raw = null;
  }
  if (!keptRefused || keptRefused.raw !== raw) keptRefused = { raw, refused: itemsRefused(accessFor(loadKeptAccess(storage))) };
  return keptRefused.refused;
}

function safeStorage(): Storage | null {
  try {
    return localStorage;
  } catch {
    return null;
  }
}
