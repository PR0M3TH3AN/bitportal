/**
 * Ranks the lobby's shelves with BitFeed. Every provider is BitFeed's own (BitFeed 0.4.0: `bitfeed.listOrder`,
 * `bitfeed.preference`, `bitfeed.fieldScore`, `bitfeed.fieldMatch`, `bitfeed.hasKey`); what is BitPortal's is the data
 * each world carries and the visitor's tastes, which go in the context, never in a recipe.
 * Pure: no DOM, no network, so it runs in a worker and in tests alike.
 */
import { createBitFeed, createRegistry, ENGINE_VERSION, explanationRows, providers, type BitFeed, type BitFeedCandidate, type BitFeedResult, type ComposeRequest } from "bitfeed";
import { accessEnforce, registerAccessProviders, withAccess, withMutes, type AccessSnapshot } from "bitfeed/access";
import type { Viewer } from "./viewer.js";
import { INSTANCE } from "./instance.js";
import { shelfDefs, whySentence, type Candidate, type Shelf } from "./shelves.js";
import { preferenceProfile } from "./tastes.js";

export { ENGINE_VERSION };

// The operators' lists are a stage of BitFeed's own (`access.lists`, src/shared/access.ts), on the same registry.
const registry = registerAccessProviders(providers.registerStandardProviders(createRegistry()));

// Every shelf runs the operators' lists, whatever its recipe says: what they block is never on one, and on a copy that
// shows only its operators' list, nothing else is.
// And the visitor's own mute list (BitViewer's `mutes`), where it is known.
/** The lobby's BitFeed: the worker makes it once (`serveWorkerFeed`, src/lobby/feed-worker.ts), and tests here. */
export const shelfFeed = (): BitFeed => createBitFeed({ registry, enforce: accessEnforce({ allowOnly: INSTANCE.allowListOnly, mutes: true }) });
/** This thread's own, made only when something ranks here (the lobby's page ranks in the worker). */
let feed: BitFeed | null = null;

/** The visitor's tastes: what they like, and what they don't. Either may be empty. */
export interface ShelfTastes {
  like: readonly string[];
  dislike?: readonly string[];
}

/** The lobby's worlds as BitFeed's candidates: sent to the worker once, and again only as they change. */
export const shelfCandidates = (candidates: readonly Candidate[]): BitFeedCandidate<string>[] =>
  candidates.map((c) => ({ id: c.id, value: c.id, metadata: c as unknown as Record<string, unknown> }));

/** One compose: everything but the candidates, which are already where it runs. */
export type ShelfCompose = (request: Omit<ComposeRequest, "candidates">) => Promise<BitFeedResult<unknown>>;

/**
 * Every shelf, composed one by one by `compose` (in the worker, over the candidates sent to it; or here, over the
 * ones given): the operators' lists and the visitor's mutes travel in each one's context. `only`: just the shelves
 * with these ids (the room's walls want only "start").
 */
export async function composeShelves(compose: ShelfCompose, now: number, daySeed: string, tastes: ShelfTastes, access: AccessSnapshot, viewer: Viewer | null = null, only?: readonly string[]): Promise<Shelf[]> {
  const base = withAccess({ now, ...(viewer ? { viewer: viewer.viewer } : {}), metadata: { [providers.PREFERENCE_CONTEXT_KEY]: preferenceProfile({ like: tastes.like, dislike: tastes.dislike ?? [] }) } }, access);
  const context = viewer?.mutes ? withMutes(base, viewer.mutes) : base;
  const shelves: Shelf[] = [];
  for (const def of shelfDefs(daySeed, tastes.like)) {
    if (only && !only.includes(def.id)) continue;
    const result = await compose({ recipe: def.recipe, context, ...(def.limit ? { limit: def.limit } : {}) });
    shelves.push({
      id: def.id,
      title: def.title,
      blurb: def.blurb,
      items: result.items.map((item) => ({ id: item.candidate.id, why: whySentence(explanationRows(item)) })),
    });
  }
  return shelves;
}

/** The same shelves, composed on this thread over `candidates` (tests, and anything without the worker). */
export function rankShelves(candidates: Candidate[], now: number, daySeed: string, tastes: ShelfTastes, access: AccessSnapshot, viewer: Viewer | null = null): Promise<Shelf[]> {
  const input = shelfCandidates(candidates);
  const here = (feed ??= shelfFeed());
  return composeShelves((request) => here.compose({ ...request, candidates: input }), now, daySeed, tastes, access, viewer);
}
