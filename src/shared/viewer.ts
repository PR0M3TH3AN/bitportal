/**
 * BitViewer v1 (BitBlocks convention D10; BitFeed 0.8.0's `@bitfeed/nostr`): one viewer object, built once from what
 * BitPortal knows of the visitor, and handed to BitFeed (and to BitGate, once its release takes one) as
 * `context.viewer`. It is never sent to a world, and never leaves this device.
 *
 * - `pubkey`: the signed-in key, or left out for a guest.
 * - `relays`: their relays.
 * - `follows`: who they follow (kind 3), as this device keeps it; left out where it isn't known.
 * - `interests`: the hashtags of their interests list (NIP-51 kind 10015, `t` tags), lowercased.
 * - `mutes`: their mute list (NIP-51 kind 10000) one to one: `p` people, `t` hashtags, `e` events, `word` words. Only
 *   its public tags: the private part is sealed to their key, and nothing here opens it.
 *
 * Each field follows BitFeed's rule: left out is unknown, `[]` is known empty. A list is known once a relay answered
 * the request for it; then no copy found means they keep none, which is empty.
 */
import { resolveMutes, type MuteSnapshot } from "bitfeed/access";
import type { BitViewer } from "bitfeed/nostr";
import { verifyEvent, type NostrEvent } from "@nswp/core";

export type { BitViewer } from "bitfeed/nostr";
export const MUTE_LIST_KIND = 10000;
export const INTERESTS_KIND = 10015;
/** What to ask the visitor's relays for, for their viewer: their mute list and interests list. */
export const viewerFilter = (pubkey: string) => ({ kinds: [MUTE_LIST_KIND, INTERESTS_KIND], authors: [pubkey], limit: 4 });

/** The viewer, and their mutes as BitFeed's `access.mutes` reads them (null where not known). */
export interface Viewer {
  viewer: BitViewer;
  mutes: MuteSnapshot | null;
}

const HEX = /^[0-9a-f]{64}$/;

export function viewerOf(o: {
  /** Signed in as, or null for a guest. */
  pubkey: string | null;
  relays: readonly string[];
  follows: readonly string[] | null;
  /** What their relays gave for `viewerFilter`, or null where no relay answered (unknown). */
  lists: readonly unknown[] | null;
  now: number;
}): Viewer {
  const viewer: BitViewer = { relays: [...o.relays] };
  if (!o.pubkey || !HEX.test(o.pubkey)) return { viewer, mutes: null };
  viewer.pubkey = o.pubkey;
  if (o.follows) viewer.follows = o.follows.filter((p) => HEX.test(p));
  if (!o.lists) return { viewer, mutes: null };
  const mutes = resolveMutes({ events: o.lists.filter((e) => (e as NostrEvent)?.kind === MUTE_LIST_KIND), viewer: o.pubkey, verify: (e) => verifyEvent(e as NostrEvent), now: o.now });
  viewer.mutes = { pubkeys: mutes.people, hashtags: mutes.topics, events: mutes.events, words: mutes.words };
  viewer.interests = interestsOf(o.lists, o.pubkey, o.now);
  return { viewer, mutes };
}

/** The newest interests list they signed (not dated more than ten minutes ahead): its hashtags, lowercased, once each. */
function interestsOf(lists: readonly unknown[], pubkey: string, now: number): string[] {
  const theirs = lists
    .filter((e): e is NostrEvent => {
      const ev = e as NostrEvent;
      return ev?.kind === INTERESTS_KIND && ev.pubkey === pubkey && Array.isArray(ev.tags) && ev.created_at <= now + 600 && verifyEvent(ev);
    })
    .sort((a, b) => b.created_at - a.created_at || a.id.localeCompare(b.id));
  const newest = theirs[0];
  if (!newest) return [];
  return [...new Set(newest.tags.filter((t) => t[0] === "t" && typeof t[1] === "string" && t[1].trim()).map((t) => t[1]!.trim().replace(/^#/, "").toLowerCase()))].slice(0, 200);
}

/** Whether a world is muted for them: its maker, or one of its hashtags (where BitFeed's engine doesn't run). */
export function mutedWorld(mutes: MuteSnapshot | null, world: { pubkey: string; topics: readonly string[] }): boolean {
  if (!mutes) return false;
  return mutes.people.includes(world.pubkey) || world.topics.some((t) => mutes.topics.includes(t.toLowerCase()));
}

type Query = (relays: string[], filter: never, ms: number) => Promise<{ events: unknown[]; relays: Record<string, string> }>;
/**
 * Ask their relays for their mute and interests lists, `ms` at most, and build their viewer. A guest's is built with
 * nothing asked. Where no relay answers, the lists stay unknown.
 */
export async function askViewer(query: Query, o: { pubkey: string | null; relays: readonly string[]; follows: readonly string[] | null; ms?: number; now?: number }): Promise<Viewer> {
  const now = o.now ?? Math.floor(Date.now() / 1000);
  if (!o.pubkey || !HEX.test(o.pubkey)) return viewerOf({ pubkey: null, relays: o.relays, follows: null, lists: null, now });
  const got = await query([...o.relays], viewerFilter(o.pubkey) as never, o.ms ?? 4000).catch(() => ({ events: [] as unknown[], relays: {} as Record<string, string> }));
  const answered = Object.values(got.relays).some((s) => s === "eose");
  return viewerOf({ pubkey: o.pubkey, relays: o.relays, follows: o.follows, lists: answered ? got.events : null, now });
}
