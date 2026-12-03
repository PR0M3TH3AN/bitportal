/**
 * The operators' lists, applied through BitFeed (BitFeed 0.2.0's `@bitfeed/access`, vendored at vendor/bitfeed/; the
 * owner's word of 2026-12-02: "bitportal takes advantage of its features and benefits from bitfeeds advancemetns").
 *
 * Who may say what this copy shows: its operators (`INSTANCE.operators`) and the key that signed the starter set it
 * ships with, which counts as one of them (src/shared/instance.ts). Read from INSTANCE, so a change of operators
 * follows. What they say:
 * - **an allow list:** each one's list of worlds named `INSTANCE.allowList` (the curation set BitPortal already reads),
 *   and the shipped starter set, whose copy stands until a newer verified copy replaces it;
 * - **block lists** (`<namespace>:governance:address-deny:v1` and `user-deny:v1`, kind 30078): worlds, and people,
 *   that are never shown, whatever any list or recipe says.
 *
 * The snapshot is plain data, resolved here from signed events checked with `verifyEvent`, and handed to every
 * composition with `withAccess`. Every engine that shows worlds runs `access.lists` as an enforced stage
 * (`accessEnforce`): no recipe can leave it out. How each list read is the operator's to see, and nobody else's.
 */
import { createBitFeed, createRegistry, providers } from "bitfeed";
import { accessEnforce, listFilters, registerAccessProviders, resolveAccess, withAccess, type ListStatus as AccessListStatus, type AccessSnapshot } from "bitfeed/access";
import { getTagValue, verifyEvent, type NostrEvent } from "@nswp/core";
import bundleJson from "../starter/starter-set.json";
import type { StarterBundle } from "./catalog.js";
import { INSTANCE } from "./instance.js";

export type { AccessSnapshot } from "bitfeed/access";

const bundle = bundleJson as unknown as StarterBundle;
/** The lists' namespace: the same name as this copy's allow list. */
export const ACCESS_NAMESPACE = INSTANCE.allowList;
/** The shipped starter set, by its coordinate: an allow list of its signer's. */
export const STARTER_SET = `30004:${bundle.curator}:${getTagValue(bundle.set, "d") ?? ""}`;
/** Who may say what this copy shows: the operators, and the starter set's signer. */
export const accessRoot = (): string[] => [...new Set([...INSTANCE.operators, bundle.curator])];

/** What to ask relays for, to know what the lists say now: each root key's allow and block lists, by name. */
export const accessQueries = (): Record<string, unknown>[] => listFilters({ operators: accessRoot(), namespace: ACCESS_NAMESPACE, allowList: INSTANCE.allowList, curationSets: [STARTER_SET] });

/** Resolve what the lists say, from the shipped set and whatever signed events are at hand (relays', kept ones). */
export function accessFor(events: readonly unknown[], now: number = Math.floor(Date.now() / 1000)): AccessSnapshot {
  return resolveAccess({
    events: [bundle.set, ...events],
    operators: accessRoot(),
    namespace: ACCESS_NAMESPACE,
    allowList: INSTANCE.allowList,
    curationSets: [STARTER_SET],
    verify: (e) => verifyEvent(e as NostrEvent),
    now,
  });
}

/** The lists an operator should hear of: not found, unreadable, or with a copy dated ahead of this clock. Never a visitor's to see. */
export function listTroubles(snapshot: AccessSnapshot): AccessListStatus[] {
  return snapshot.lists.filter((l) => l.status === "not_found" || l.status === "unreadable" || l.futureDated.length > 0);
}

// ---------------------------------------------------------------- in an order of BitPortal's own, through the lists

// One small composition for what isn't ranked (a search's results, the plain list where ranking is off): it keeps the
// order it is given, and the operators' lists still run, as an enforced stage, so nothing they block is ever shown.
const registry = registerAccessProviders(providers.registerStandardProviders(createRegistry())).registerScorer("bitportal.order", {
  id: "bitportal.order",
  async score(c) {
    return { score: (c.metadata as { order?: number } | undefined)?.order ?? 0 };
  },
});
const engines = {
  listed: createBitFeed({ registry, enforce: accessEnforce({ allowOnly: INSTANCE.allowListOnly }) }),
  blocksOnly: createBitFeed({ registry, enforce: accessEnforce() }),
};
const IN_ORDER = { spec: "bitfeed/1", name: "In the order given", sources: [{ provider: "bitfeed.input", lane: "all" }], scorers: [{ provider: "bitportal.order", weight: 1 }] } as const;

/**
 * What the operators' lists let through of `items`, in the same order. `blocksOnly` for strangers' worlds (only what is
 * blocked is left out); otherwise as this copy shows worlds (on a copy that shows only its operators' list, only
 * what is on it).
 */
export async function throughAccess<T extends { id: string }>(items: readonly T[], access: AccessSnapshot, o: { blocksOnly?: boolean; now?: number } = {}): Promise<T[]> {
  if (items.length === 0) return [];
  const n = items.length;
  const engine = o.blocksOnly ? engines.blocksOnly : engines.listed;
  const result = await engine.compose({
    recipe: { ...IN_ORDER, sources: [...IN_ORDER.sources], scorers: [...IN_ORDER.scorers] },
    candidates: items.map((item, i) => ({ id: item.id, value: item.id, metadata: { order: (n - i) / n } })),
    context: withAccess({ now: o.now ?? Math.floor(Date.now() / 1000) }, access),
    limit: n,
  });
  const byId = new Map(items.map((item) => [item.id, item]));
  return result.items.flatMap((x) => (byId.has(x.candidate.id) ? [byId.get(x.candidate.id)!] : []));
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
  if (ev.kind === GOVERNANCE_KIND) return SCOPES.some((s) => d === `${ACCESS_NAMESPACE}:governance:${s}:v1`);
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

function safeStorage(): Storage | null {
  try {
    return localStorage;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- strangers' worlds

/**
 * Strangers' worlds, for Cyberspace's switch alone (the owner, 2026-12-02): through their own engine, whose enforced
 * stages no recipe can drop are the operators' block lists (blocks only: they are on nobody's allow list) and
 * not-for-adults. Whether a stranger's own site vouches for its world is asked later, as its door comes near, and is
 * never a stage here (src/walk/cyberspace.ts).
 */
const strangersRegistry = registerAccessProviders(providers.registerStandardProviders(createRegistry()))
  .registerScorer("bitportal.order", {
    id: "bitportal.order",
    async score(c) {
      return { score: (c.metadata as { order?: number } | undefined)?.order ?? 0 };
    },
  })
  .registerFilter("bitportal.notForAdults", {
    id: "bitportal.notForAdults",
    async evaluate(c) {
      return (c.metadata as { adult?: boolean } | undefined)?.adult !== true;
    },
  });
const strangersEngine = createBitFeed({ registry: strangersRegistry, enforce: { filters: [...(accessEnforce().filters ?? []), { provider: "bitportal.notForAdults" }] } });

/** What may be shown of strangers' worlds, in the order given: never one the operators block, never one for adults. */
export async function strangersThrough<T extends { id: string; adult: boolean }>(items: readonly T[], access: AccessSnapshot, now: number = Math.floor(Date.now() / 1000)): Promise<T[]> {
  if (items.length === 0) return [];
  const n = items.length;
  const result = await strangersEngine.compose({
    recipe: { ...IN_ORDER, sources: [...IN_ORDER.sources], scorers: [...IN_ORDER.scorers] },
    candidates: items.map((item, i) => ({ id: item.id, value: item.id, metadata: { order: (n - i) / n, adult: item.adult } })),
    context: withAccess({ now }, access),
    limit: n,
  });
  const byId = new Map(items.map((item) => [item.id, item]));
  return result.items.flatMap((x) => (byId.has(x.candidate.id) ? [byId.get(x.candidate.id)!] : []));
}
