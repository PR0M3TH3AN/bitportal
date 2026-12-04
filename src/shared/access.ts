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
 *   that are never shown, whatever any list or recipe says;
 * - **item lists** (BitGate's `bitportal.items` namespace, BitFeed 0.5.0): items, and item makers, that are never drawn
 *   or offered here (`itemsRefused`). Items aren't curated: none is held back for not being on an allow list.
 *
 * The snapshot is plain data, resolved here from signed events checked with `verifyEvent`, and handed to every
 * composition with `withAccess`. Every engine that shows worlds runs `access.lists` as an enforced stage
 * (`accessEnforce`): no recipe can leave it out. How each list read is the operator's to see, and nobody else's.
 */
import { createBitFeed, createRegistry, providers } from "bitfeed";
import { accessEnforce, registerAccessProviders, withAccess, type AccessSnapshot } from "bitfeed/access";
import { INSTANCE } from "./instance.js";

// What the lists say, and the copies kept of them, are read in access-lists.ts (no ranking engine there).
export * from "./access-lists.js";
import { denyRead } from "./access-lists.js";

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
export async function strangersThrough<T extends { id: string; adult: boolean }>(items: readonly T[], access: AccessSnapshot, now: number = Math.floor(Date.now() / 1000), operators: readonly string[] = INSTANCE.operators): Promise<T[]> {
  // Not knowing is not allowed: until every operator's worlds block and people block are read, a stranger's world is
  // held (left out for now, never shown and then taken away). In block-only mode BitFeed passes everything while a
  // list is `not_found`, so this is asked here, before it (`denyRead`).
  if (items.length === 0 || !denyRead(access, operators)) return [];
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
