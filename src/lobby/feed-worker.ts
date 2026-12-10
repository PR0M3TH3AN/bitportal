/**
 * BitFeed runs here, off the main thread, so ranking never competes with
 * drawing (NSWP spec §14).
 */
import { ENGINE_VERSION, rankShelves } from "../shared/rank.js";
import type { Candidate, Shelf } from "../shared/shelves.js";
import type { AccessSnapshot } from "../shared/access.js";
import type { Viewer } from "../shared/viewer.js";

export interface FeedRequest {
  candidates: Candidate[];
  now: number;
  daySeed: string;
  /** The hashtags the visitor likes: each of the first few gets a shelf of its own. */
  liked?: string[];
  /** The hashtags they asked for less of. With `liked`, their tastes: BitFeed's preference profile (src/shared/tastes.ts). */
  disliked?: string[];
  /** What the operators' lists say, resolved on the page (plain data: it crosses to here as it is). */
  access: AccessSnapshot;
  /** The visitor as BitFeed takes them (BitViewer v1, src/shared/viewer.ts), and their mutes: plain data too. */
  viewer?: Viewer | null;
}
export interface FeedResponse {
  ok: boolean;
  shelves: Shelf[];
  engine: string;
  error?: string;
}

self.onmessage = async (e: MessageEvent<FeedRequest>) => {
  const { candidates, now, daySeed, liked, disliked, access, viewer } = e.data;
  let res: FeedResponse;
  try {
    res = { ok: true, shelves: await rankShelves(candidates, now, daySeed, { like: liked ?? [], dislike: disliked ?? [] }, access, viewer ?? null), engine: ENGINE_VERSION };
  } catch (err) {
    res = { ok: false, shelves: [], engine: ENGINE_VERSION, error: err instanceof Error ? err.message : String(err) };
  }
  self.postMessage(res);
};
