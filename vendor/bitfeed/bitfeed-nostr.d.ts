/* BitFeed 0.12.0: type declarations for bitfeed-nostr.js (@bitfeed/nostr). MIT license. */
import * as __external0 from "./bitfeed.js";

interface AbortSignal {
  readonly aborted: boolean;
  addEventListener(type: "abort", listener: () => void): void;
  removeEventListener(type: "abort", listener: () => void): void;
}

declare namespace __types {
  /**
   * The Nostr surface this adapter needs — and nothing more.
   *
   * `@bitfeed/nostr` deliberately does not depend on NDK or nostr-tools. It talks
   * to a `NostrClient`, a two-method interface any library can satisfy, and ships
   * duck-typed adapters for both in `./clients`. That keeps the adapter testable
   * against an in-memory client, lets an application reuse the pool it already
   * has, and stops a relay library's major version from becoming BitFeed's
   * problem (§74: remote providers are adapters, not privileged components).
   */
  /** A signed Nostr event (NIP-01). */
  export interface NostrEvent {
      id: string;
      pubkey: string;
      created_at: number;
      kind: number;
      tags: string[][];
      content: string;
      sig?: string;
  }
  /** A NIP-01 subscription filter. */
  export interface NostrFilter {
      ids?: string[];
      authors?: string[];
      kinds?: number[];
      since?: number;
      until?: number;
      limit?: number;
      search?: string;
      /** Single-letter tag filters, e.g. `"#t": ["bitcoin"]`. */
      [tagFilter: `#${string}`]: string[] | undefined;
  }
  export interface NostrQueryOptions {
      /** Relay URLs to prefer for this query. The client may ignore them. */
      relays?: string[];
      /** Abort signal, so a slow relay cannot stall composition indefinitely. */
      signal?: AbortSignal;
  }
  /**
   * What BitFeed needs from a relay layer.
   *
   * `query` is expected to return a de-duplicated set of events across whatever
   * relays the client talks to, and to resolve rather than hang when relays are
   * slow or dead — BitFeed composes what it has (§44's guarantee begins *after*
   * candidate collection, precisely because collection is not deterministic).
   */
  export interface NostrClient {
      query(filters: NostrFilter[], options?: NostrQueryOptions): Promise<NostrEvent[]>;
  }
  /**
   * The viewer, as this adapter needs to see them (§59).
   *
   * BitLogin can supply this, but nothing requires it to — any adapter that can
   * produce a pubkey works, which is why the field is a plain hex string rather
   * than a session object.
   */
  export interface NostrViewer {
      pubkey: string;
      /** Relays to prefer for this viewer's own state. */
      relays?: string[];
  }
  /**
   * BitViewer v1 (BitBlocks convention D10): one viewer object an application
   * builds once and hands to BitFeed and BitGate alike, as `context.viewer`.
   *
   * Every field is optional. A missing field means "unknown", so BitFeed reads
   * that list from the viewer's relays as before. `[]` means "known empty", so
   * nothing is read for it. A list the object carries is used as given.
   *
   * `mutes` is NIP-51's mute list (kind 10000) one to one: `p`, `t`, `e` and
   * `word` tags. Hashtags and muted words are matched case-insensitively.
   */
  export interface BitViewer {
      /** 64 hex. Missing for a signed-out viewer. */
      pubkey?: string;
      /** Relays to prefer for this viewer's own lists. */
      relays?: string[];
      /** Hex pubkeys the viewer follows (kind 3). */
      follows?: string[];
      /** Hashtags the viewer is interested in (kind 10015 `t` tags). */
      interests?: string[];
      /** The viewer's mute list; each part missing is unknown, `[]` known empty. */
      mutes?: {
          pubkeys?: string[];
          hashtags?: string[];
          events?: string[];
          words?: string[];
      };
      /** The application's own. BitFeed carries it and never reads, logs or sends it. */
      session?: unknown;
  }
}

declare namespace __kinds {
  /**
   * Nostr event kinds this adapter understands (§31).
   *
   * BitFeed reuses standard Nostr lists and sets wherever practical rather than
   * inventing proprietary equivalents — that is what makes a viewer's follows,
   * mutes, and interests portable between applications instead of trapped in one.
   */
  export const KIND_METADATA = 0;
  export const KIND_TEXT_NOTE = 1;
  export const KIND_CONTACTS = 3;
  export const KIND_REPOST = 6;
  export const KIND_REACTION = 7;
  export const KIND_GENERIC_REPOST = 16;
  export const KIND_LONG_FORM = 30023;
  export const KIND_ZAP_REQUEST = 9734;
  export const KIND_ZAP_RECEIPT = 9735;
  export const KIND_MUTE_LIST = 10000;
  export const KIND_PINNED_NOTES = 10001;
  export const KIND_RELAY_LIST = 10002;
  export const KIND_BOOKMARKS = 10003;
  export const KIND_INTERESTS = 10015;
  export const KIND_MEDIA_FOLLOWS = 10020;
  export const KIND_FOLLOW_SET = 30000;
  export const KIND_RELAY_SET = 30002;
  export const KIND_CURATION_SET = 30004;
  export const KIND_VIDEO_CURATION_SET = 30005;
  export const KIND_INTEREST_SET = 30015;
  /** Kinds that carry a viewer's portable state rather than content. */
  export const VIEWER_STATE_KINDS: readonly [3, 10000, 10002, 10003, 10015, 10020];
  /**
   * Kinds that are replaceable or addressable, and so have exactly one current
   * version per author (per `d` tag, for addressable ones).
   */
  export function isReplaceable(kind: number): boolean;
  export function isAddressable(kind: number): boolean;
}

declare namespace __tags {
  /**
   * Tag reading helpers.
   *
   * Nostr tags are untyped string arrays from an untrusted source: any event can
   * carry a malformed tag, a tag of the wrong arity, or a hundred thousand of
   * them. Every helper here is written to return something sensible rather than
   * throw, because a single bad event must not be able to abort composition of an
   * entire feed.
   */
  import NostrEvent = __types.NostrEvent;
  /** Values of every tag with the given name, in event order, skipping empties. */
  export function tagValues(event: NostrEvent, name: string): string[];
  /** The first value of the named tag, or null. */
  export function tagValue(event: NostrEvent, name: string): string | null;
  /** The `d` identifier of an addressable event. */
  export function dTag(event: NostrEvent): string | null;
  /**
   * Hashtags (`t` tags), lowercased and deduplicated.
   *
   * Case folding matters: `#Bitcoin` and `#bitcoin` are the same topic to a
   * reader, and treating them as different keys would quietly split a viewer's
   * interest weight across both spellings.
   */
  export function hashtags(event: NostrEvent): string[];
  /** Referenced event ids (`e` tags). */
  export function referencedEvents(event: NostrEvent): string[];
  /** Referenced pubkeys (`p` tags). */
  export function referencedPubkeys(event: NostrEvent): string[];
  /** Addressable coordinates (`a` tags), as `kind:pubkey:d`. */
  export function referencedAddresses(event: NostrEvent): string[];
  /**
   * The event this one replies to, preferring an explicit NIP-10 marker.
   *
   * Positional `e` tags are the legacy convention and are ambiguous, so a marked
   * tag always wins; the last unmarked tag is the fallback NIP-10 itself
   * describes.
   */
  export function replyTarget(event: NostrEvent): string | null;
  /** The thread root, preferring an explicit NIP-10 `root` marker. */
  export function threadRoot(event: NostrEvent): string | null;
  /** The addressable coordinate of an event, or null when it is not addressable. */
  export function addressOf(event: NostrEvent): string | null;
  /** Parses a `kind:pubkey:d` coordinate. */
  export function parseAddress(address: string): {
      kind: number;
      pubkey: string;
      identifier: string;
  } | null;
  /**
   * Deduplicates events, keeping one per identity.
   *
   * Replaceable and addressable events keep the newest per (kind, pubkey, `d`);
   * everything else keeps one per id. Relays legitimately return several versions
   * of a replaceable event, and picking arbitrarily would make a viewer's own
   * follow list depend on which relay answered first.
   */
  export function dedupeEvents(events: readonly NostrEvent[]): NostrEvent[];
}

declare namespace __normalize {
  /**
   * `nostr.event` — turns a Nostr event into a BitFeed candidate (§10).
   *
   * This normalizer is where the adapter earns its keep. It writes the *generic*
   * metadata keys the portable `bitfeed.*` providers already expect —
   * `createdAt`, `creator`, `topics` — alongside the Nostr-specific ones. So a
   * recipe can use `bitfeed.recency`, `bitfeed.preference`, and
   * `bitfeed.maxPerKey` against Nostr content with no Nostr-aware code in the
   * scoring path at all, which is exactly the boundary §80 asks for.
   */
  import BitFeedCandidate = __external0.BitFeedCandidate;
  import Normalizer = __external0.Normalizer;
  import NostrEvent = __types.NostrEvent;
  export interface NostrCandidateMetadata {
      createdAt: number;
      creator: string;
      topics: string[];
      kind: number;
      author: string;
      hashtags: string[];
      mentions: string[];
      replyTo: string | null;
      root: string | null;
      address: string | null;
      /** True when the event replies to another event (§53's thread diversity). */
      isReply: boolean;
  }
  export function eventMetadata(event: NostrEvent): NostrCandidateMetadata;
  /** Wraps an event as a candidate. Exported because sources build candidates too. */
  export function eventToCandidate(event: NostrEvent): BitFeedCandidate<NostrEvent>;
  /**
   * Rejects anything that is not a usable event.
   *
   * Events arrive from relays, which are untrusted: a malformed event should drop
   * out of the pool quietly rather than reach a provider that assumes `tags` is an
   * array. Note what this does *not* do — it does not verify signatures. Doing so
   * per candidate would be far too slow for a feed, and it is the relay client's
   * job (`NostrClient` implementations are expected to have verified already).
   */
  export function isUsableEvent(value: unknown): value is NostrEvent;
  export const eventNormalizer: Normalizer<unknown, NostrEvent>;
}

declare namespace __viewer {
  /**
   * Resolving the viewer (§59).
   *
   * BitFeed must not require BitLogin, so the adapter accepts a viewer in
   * whatever shape the host already has: a bare hex pubkey, an object carrying
   * one, or a BitLogin-style session. Anything that can produce a pubkey works.
   */
  import BitFeedContext = __external0.BitFeedContext;
  /**
   * Extracts the viewer's pubkey from a context, or null when composing for a
   * signed-out viewer.
   *
   * Null is a legitimate, common state — a logged-out home feed still composes,
   * it simply has no follows or interests to draw on. Providers that need a
   * viewer should return empty rather than throw, so signing out degrades the
   * feed instead of breaking the page.
   */
  export function viewerPubkey(context: BitFeedContext): string | null;
  /** Relay hints the viewer carries, if any. */
  export function viewerRelays(context: BitFeedContext): string[];
  export function isValidPubkey(value: string): boolean;
  /** The lists a BitViewer carries (D10); a field left out is unknown. */
  export interface GivenViewerLists {
      follows?: string[];
      interests?: string[];
      mutes: {
          pubkeys?: string[];
          hashtags?: string[];
          events?: string[];
          words?: string[];
      };
  }
  /**
   * The lists the viewer object carries, read field by field. Only `follows`,
   * `interests` and `mutes` are looked at: `session` is never read.
   */
  export function givenViewerLists(context: BitFeedContext): GivenViewerLists;
}

declare namespace __lists_parse {
  import NostrEvent = __types.NostrEvent;
  export interface MuteState {
      pubkeys: string[];
      hashtags: string[];
      events: string[];
      words: string[];
  }
  export interface CurationSet {
      identifier: string;
      title: string | null;
      events: string[];
      addresses: string[];
  }
  export interface RelayState {
      read: string[];
      write: string[];
  }
  /** kind 3 — the viewer's follow list. */
  export function parseFollows(event: NostrEvent | null): string[];
  /** kind 10020 — media follows, a narrower list some clients maintain. */
  export function parseMediaFollows(event: NostrEvent | null): string[];
  /**
   * kind 10000 — the mute list.
   *
   * Hashtags and words are lowercased so muting `#Politics` also mutes
   * `#politics`; a mute that depends on capitalisation is a mute that quietly
   * does not work.
   */
  export function parseMuteList(event: NostrEvent | null): MuteState;
  /** kind 10015 — declared interests, as hashtags plus references to interest sets. */
  export function parseInterests(event: NostrEvent | null): {
      hashtags: string[];
      setAddresses: string[];
  };
  /** kind 30015 — a named interest set, keyed by its `d` identifier. */
  export function parseInterestSets(events: readonly NostrEvent[]): Map<string, string[]>;
  /** kind 30000 — named follow sets. */
  export function parseFollowSets(events: readonly NostrEvent[]): Map<string, string[]>;
  /** kinds 30004/30005 — curation sets of articles or videos. */
  export function parseCurationSets(events: readonly NostrEvent[]): Map<string, CurationSet>;
  /**
   * kind 10002 — the relay list.
   *
   * A bare `r` tag with no marker means both read and write, which is the common
   * case and easy to get wrong by treating the marker as required.
   */
  export function parseRelayList(event: NostrEvent | null): RelayState;
  /**
   * kind 30002 — named relay sets (§31).
   *
   * Distinct from the relay *list* (10002), which says where a viewer publishes
   * and reads generally. A relay set is a named group — "my niche relays", "the
   * work ones" — that a feed can be scoped to, which is what makes a per-lane
   * relay choice expressible rather than global.
   */
  export function parseRelaySets(events: readonly NostrEvent[]): Map<string, string[]>;
  /**
   * Folds decrypted private list entries into a public list.
   *
   * NIP-51 lists keep private entries in encrypted `content`; opening them needs
   * the viewer's signer, which this package deliberately does not hold (§59:
   * BitLogin handles identity, BitFeed consumes it). A host that has decrypted
   * them passes the tags here.
   */
  export function mergePrivateEntries(publicValues: string[], privateTags: string[][]): string[];
}

declare namespace __lists_loader {
  /**
   * Loading a viewer's portable Nostr state.
   *
   * Every source that needs "who does this viewer follow" would otherwise issue
   * its own relay query, so a three-lane recipe would fetch the same follow list
   * three times. The loader fetches all of it in one round trip and caches the
   * result, which is the difference between a feed that opens promptly and one
   * that does not.
   */
  import CacheAdapter = __external0.CacheAdapter;
  import NostrClient = __types.NostrClient;
  import NostrEvent = __types.NostrEvent;
  import CurationSet = __lists_parse.CurationSet;
  import MuteState = __lists_parse.MuteState;
  import RelayState = __lists_parse.RelayState;
  export interface ViewerState {
      pubkey: string;
      follows: string[];
      mediaFollows: string[];
      mutes: MuteState;
      interests: string[];
      interestSetAddresses: string[];
      interestSets: Map<string, string[]>;
      followSets: Map<string, string[]>;
      curationSets: Map<string, CurationSet>;
      relays: RelayState;
      /** kind 30002 — named relay sets, keyed by their `d` identifier. */
      relaySets: Map<string, string[]>;
  }
  export function emptyViewerState(pubkey: string): ViewerState;
  export interface LoadViewerStateOptions {
      client: NostrClient;
      pubkey: string;
      relays?: string[];
      cache?: CacheAdapter;
      /** Cache lifetime in seconds. A viewer's lists change rarely. */
      ttl?: number;
      signal?: AbortSignal;
  }
  /**
   * Fetches every list in one query and parses them.
   *
   * Failures are absorbed: an unreachable relay yields an empty state rather than
   * an exception, so a viewer whose relays are down still gets a feed composed
   * from whatever lanes do not need their lists. A source that would rather fail
   * loudly can check `state.follows.length` itself.
   */
  export function loadViewerState(options: LoadViewerStateOptions): Promise<ViewerState>;
  /**
   * The same, without asking for the kinds in `skip`: lists the application
   * already handed over (a BitViewer's, D10). Their fields come back empty, for
   * the caller to fill. Cached under its own key, so a full read never finds a
   * partial one. Internal: not exported from the package.
   */
  export function loadViewerStateWithout(options: LoadViewerStateOptions, skip: readonly number[]): Promise<ViewerState>;
  export function parseViewerState(pubkey: string, events: readonly NostrEvent[]): ViewerState;
  /**
   * Every hashtag the viewer has expressed interest in, from the interests list
   * and every interest set they maintain.
   */
  export function allInterestHashtags(state: ViewerState): string[];
  /**
   * The audience for a "following"-style feed, preferring media follows when the
   * viewer maintains them and falling back to the general follow list (§50).
   */
  export function followAudience(state: ViewerState, preferMedia: boolean): string[];
  /**
   * Relays for a named set, falling back to the viewer's general read relays.
   *
   * Returns an empty array when neither exists, which the adapter reads as "use
   * whatever relays were configured" rather than "query nothing" — a viewer who
   * has not published a relay list should still get a feed.
   */
  export function relaysForSet(state: ViewerState, name: string | undefined): string[];
}

declare namespace __adapter {
  /**
   * Shared plumbing for every Nostr provider.
   *
   * Providers need a relay client, and a recipe cannot supply one — a recipe is
   * portable data, and a relay connection is emphatically not (§26). So the host
   * injects it once when registering, and every provider closes over it.
   */
  import BitFeedContext = __external0.BitFeedContext;
  import CacheAdapter = __external0.CacheAdapter;
  import ViewerState = __lists_loader.ViewerState;
  import NostrClient = __types.NostrClient;
  import NostrEvent = __types.NostrEvent;
  export interface NostrAdapterOptions {
      client: NostrClient;
      /** Shared with the engine's cache when you have one (§72). */
      cache?: CacheAdapter;
      /** Relays used when neither the viewer nor the recipe names any. */
      relays?: string[];
      /** Default per-source event ceiling. */
      limit?: number;
      /** Viewer-list cache lifetime, in seconds. */
      viewerStateTtl?: number;
  }
  export interface NostrAdapter {
      readonly options: NostrAdapterOptions;
      /** The viewer's lists, loaded once per run and reused across providers. */
      viewerState(context: BitFeedContext): Promise<ViewerState>;
      query(filters: Parameters<NostrClient["query"]>[0], context: BitFeedContext, relays?: string[]): Promise<NostrEvent[]>;
      relaysFor(context: BitFeedContext): string[];
  }
  /**
   * Where a prefetched viewer state rides on the context.
   *
   * Object-identity memoization alone is not enough: `withNostrPreferences()`
   * loads the state to build a preference profile and then returns a *new*
   * context, and the engine wraps that again before handing it to providers. Each
   * of those is a different object, so a WeakMap keyed on identity would miss and
   * refetch the viewer's lists mid-run.
   *
   * Putting the state on the context itself makes the hand-off explicit and
   * survives every one of those copies, since they all spread `metadata`.
   */
  export const VIEWER_STATE_KEY = "nostr:viewerState";
  /** Returns a context carrying `state`, so the run reuses it instead of refetching. */
  export function withViewerState(context: BitFeedContext, state: ViewerState): BitFeedContext;
  export function createAdapter(options: NostrAdapterOptions): NostrAdapter;
  /** The per-source event ceiling: recipe limit, then adapter default, then 200. */
  export function resolveLimit(requested: number | undefined, options: NostrAdapterOptions): number;
}

declare namespace __lists_index {
  export import mergePrivateEntries = __lists_parse.mergePrivateEntries;
  export import parseCurationSets = __lists_parse.parseCurationSets;
  export import parseFollowSets = __lists_parse.parseFollowSets;
  export import parseFollows = __lists_parse.parseFollows;
  export import parseInterestSets = __lists_parse.parseInterestSets;
  export import parseInterests = __lists_parse.parseInterests;
  export import parseMediaFollows = __lists_parse.parseMediaFollows;
  export import parseMuteList = __lists_parse.parseMuteList;
  export import parseRelayList = __lists_parse.parseRelayList;
  export import parseRelaySets = __lists_parse.parseRelaySets;
  export import CurationSet = __lists_parse.CurationSet;
  export import MuteState = __lists_parse.MuteState;
  export import RelayState = __lists_parse.RelayState;
  export import allInterestHashtags = __lists_loader.allInterestHashtags;
  export import emptyViewerState = __lists_loader.emptyViewerState;
  export import followAudience = __lists_loader.followAudience;
  export import loadViewerState = __lists_loader.loadViewerState;
  export import parseViewerState = __lists_loader.parseViewerState;
  export import relaysForSet = __lists_loader.relaysForSet;
  export import LoadViewerStateOptions = __lists_loader.LoadViewerStateOptions;
  export import ViewerState = __lists_loader.ViewerState;
}

declare namespace __sources_index {
  /**
   * Nostr sources (§30, §82).
   *
   * Each one turns a Nostr concept — follows, hashtags, interests, sets — into a
   * plain candidate pool. They are the *only* place in a BitFeed pipeline that
   * needs to know Nostr exists; once a source has run, everything downstream sees
   * ordinary candidates with ordinary metadata (§10).
   */
  import SourceProvider = __external0.SourceProvider;
  import NostrAdapter = __adapter.NostrAdapter;
  import NostrEvent = __types.NostrEvent;
  /** `nostr.following` — content from the people the viewer follows. */
  export function followingSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /**
   * `nostr.mediaFollows` — the media follow list, falling back to normal follows
   * when the viewer keeps no separate media list (§50).
   */
  export function mediaFollowsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /** `nostr.authors` — content from an explicit author list in the recipe. */
  export function authorsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /**
   * `nostr.hashtags` — hashtag search with ANY / ALL / NOT logic (§32).
   *
   * `params.any` (or `params.tags`) is served by the relay; `params.all` and
   * `params.not` are enforced locally.
   */
  export function hashtagsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /**
   * `nostr.interests` — content matching the viewer's declared interests,
   * gathered from their interests list and every interest set they keep (§33).
   */
  export function interestsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /**
   * `nostr.followSets` — content from a named follow set (`params.set` = its `d`).
   *
   * With `params.curators` (hex keys or npubs, at most 50), the sets are those
   * the curators published (kind 30000), not the viewer's: the newest version
   * of each, newest set first, their members taken up to the lane's limit.
   */
  export function followSetsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /**
   * `nostr.curationSets` — the events a curation set points at (§31).
   *
   * Curation sets reference content two ways: by event id and by addressable
   * coordinate. Both are resolved, because a set that silently dropped its
   * long-form entries would look like a curator's mistake rather than ours.
   * Entries are taken in set order up to the lane's limit, ids and addresses
   * together.
   *
   * With `params.curators` (hex keys or npubs, at most 50), the sets are those
   * the curators published (kinds 30004 and 30005), not the viewer's: the
   * newest version of each, newest set first.
   */
  export function curationSetsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /** `nostr.events` — explicit event ids named by the recipe. */
  export function eventsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /**
   * `nostr.kinds` — a broad query by kind alone.
   *
   * Useful for a global "latest" lane, and the source most likely to strain a
   * relay, so it takes a tighter default ceiling than the others.
   */
  export function kindsSource(adapter: NostrAdapter): SourceProvider<NostrEvent>;
  /** Every source this adapter provides, keyed by provider id. */
  export function createSources(adapter: NostrAdapter): Record<string, SourceProvider<NostrEvent>>;
}

declare namespace __filters_index {
  /**
   * Nostr filters (§13, §37).
   *
   * These are hard exclusions: they run before ranking and no score can rescue a
   * candidate they drop. That is deliberate — a viewer who muted someone did not
   * ask for "less of them", they asked for none (§35).
   */
  import Filter = __external0.Filter;
  import NostrAdapter = __adapter.NostrAdapter;
  /** `nostr.kinds` — keeps only the event kinds a recipe asks for. */
  export const kindsFilter: Filter;
  /**
   * `nostr.muteList` — enforces the viewer's mute list (§31, §37).
   *
   * Covers all four things a NIP-51 mute list can hold: authors, hashtags,
   * individual events, and words. Word muting scans the content case-insensitively
   * and is opt-in via `params.words`, because it is the one that most often
   * catches more than the viewer meant.
   *
   * Thread awareness matters here: muting an event should mute its replies too,
   * or a muted thread keeps resurfacing one reply at a time.
   */
  export function muteListFilter(adapter: NostrAdapter): Filter;
  /**
   * `nostr.notReplies` — drops replies, keeping top-level posts.
   *
   * A separate filter rather than a flag on `nostr.kinds`, because "is this a
   * reply" is a NIP-10 tag question, not a kind question — replies and top-level
   * notes are both kind 1.
   */
  export const notRepliesFilter: Filter;
  export function createFilters(adapter: NostrAdapter): Record<string, Filter>;
}

declare namespace __enrichers_index {
  /**
   * Nostr enrichers (§12).
   *
   * Engagement and social distance are the two expensive things a Nostr feed
   * wants to know, and both are pool-shaped rather than candidate-shaped: you
   * fetch reactions for two hundred events in one query, not two hundred queries.
   * That is exactly why §12 makes enrichment a batched stage — a per-candidate
   * scorer doing this work would issue an N+1 storm against public relays.
   *
   * These write plain numbers into candidate metadata. The scorers that read them
   * are then trivial and, more importantly, replaceable: an application that
   * disagrees about what a zap is worth swaps the scorer, not the fetching.
   */
  import Enricher = __external0.Enricher;
  import NostrAdapter = __adapter.NostrAdapter;
  export interface EngagementMetadata {
      zapSats: number;
      zapCount: number;
      uniqueZappers: number;
      reactionCount: number;
      uniqueReactors: number;
      repostCount: number;
      replyCount: number;
      /** Engagement from people the viewer follows — the basis of §51's "zapped by people you follow". */
      zapSatsFromFollows: number;
      reactionsFromFollows: number;
      repostsFromFollows: number;
      /**
       * With `hops: 2`, engagement from the "near" ring: people the viewer's
       * follows follow, who aren't followed by the viewer. Present only when the
       * ring could be read, so a scorer can tell "nobody near engaged" from "not
       * known". Replies are split by follows and near only in that mode.
       */
      zapSatsFromNear?: number;
      reactionsFromNear?: number;
      repostsFromNear?: number;
      repliesFromFollows?: number;
      repliesFromNear?: number;
  }
  /**
   * `nostr.engagement` — counts zaps, reactions, reposts, and replies.
   *
   * `params.kinds` narrows which engagement types are fetched, since an
   * application that only scores zaps should not pay for reaction traffic.
   *
   * `params.hops: 2` (default 1) also counts engagement from the viewer's near
   * ring (see `nearRing`), reading the contact lists of their `params.nearSample`
   * (default 100, at most 500) most recently followed. It adds the `*FromNear`
   * fields and splits replies, which the scorers' `nearWeight` and
   * `strangerWeight` read.
   */
  export function engagementEnricher(adapter: NostrAdapter): Enricher;
  /**
   * `nostr.socialGraph` — social distance from the viewer to each author.
   *
   * 0 is the viewer, 1 is someone they follow, 2 is a follow-of-a-follow, and
   * anything further is reported as `params.maxDistance` (default 4) rather than
   * computed — the graph gets exponentially more expensive per hop and no feed
   * needs to distinguish "four hops" from "nine".
   *
   * Second-hop resolution is **opt-in** (`params.depth: 2`) and costs one query
   * per chunk of followed authors. At depth 1, every non-follow is simply "far",
   * which is enough for most feeds and free.
   */
  export function socialGraphEnricher(adapter: NostrAdapter): Enricher;
  export function createEnrichers(adapter: NostrAdapter): Record<string, Enricher>;
}

declare namespace __scorers_index {
  /**
   * Nostr scorers (§11, §15).
   *
   * Every one of these reads numbers an enricher already fetched, so they are
   * cheap, synchronous in spirit, and — the part that matters — replaceable. An
   * application that disagrees about what a zap is worth swaps one scorer rather
   * than reimplementing relay traffic.
   *
   * They also carry BitFeed's anti-gaming primitives (§75), because engagement is
   * the signal most worth attacking:
   *
   * - **Logarithmic scaling**, so ten thousand sats is not a hundred times one
   *   hundred sats. Linear engagement scoring is what makes buying a top slot
   *   affordable.
   * - **Unique-participant weighting**, so one person zapping fifty times counts
   *   for far less than fifty people zapping once.
   * - **Score caps**, so no single signal can dominate a composed score.
   * - **Trust weighting**, so engagement from people the viewer actually follows
   *   counts for more than engagement from strangers.
   * - **Social-distance weighting** (opt-in): with `nostr.engagement`'s
   *   `hops: 2`, `params.nearWeight` and `params.strangerWeight` (each 0–1,
   *   default 1) weigh engagement from the near ring and from everyone else, so
   *   sock puppets nobody near the viewer follows count for little. When the
   *   rings aren't known (a signed-out viewer, one who follows no one, a slow
   *   read) the weights don't apply and the score is as without them.
   *
   * None of this is turned on by BitFeed's own authority — a recipe chooses these
   * scorers and their weights, and §76 stands: popularity is one optional signal,
   * never a synonym for quality.
   */
  import Scorer = __external0.Scorer;
  /**
   * `nostr.zaps` — zap value, log-scaled and weighted by who sent it.
   *
   * `params.cap` (default 10,000 sats) is where the curve flattens;
   * `params.followsWeight` (default 0.3) is how much extra weight zaps from the
   * viewer's follows carry.
   */
  export const zapsScorer: Scorer;
  /**
   * `nostr.reactions` — reaction count, scored on *unique* reactors.
   *
   * Counting reactions rather than reactors would make a single account with a
   * script look like a crowd.
   */
  export const reactionsScorer: Scorer;
  /** `nostr.reposts` — repost count, log-scaled. */
  export const repostsScorer: Scorer;
  /**
   * `nostr.replies` — conversation activity (§53).
   *
   * Worth keeping separate from reactions: a busy reply thread means something
   * different from a pile of likes, and an application may want to reward one and
   * not the other. It is also the signal most easily confused with controversy,
   * which is why it is offered rather than assumed.
   */
  export const repliesScorer: Scorer;
  /**
   * `nostr.socialDistance` — closeness of the author to the viewer.
   *
   * Decays by `params.decay` (default 0.5) per hop: the viewer scores 1, a follow
   * 0.5, a follow-of-a-follow 0.25. Requires `nostr.socialGraph` to have run.
   */
  export const socialDistanceScorer: Scorer;
  export function createScorers(): Record<string, Scorer>;
}

declare namespace __zaps {
  import NostrEvent = __types.NostrEvent;
  /**
   * Extracts the amount from a bolt11 invoice, in millisatoshis.
   *
   * Returns null for an amountless invoice, which is valid bolt11 and simply
   * carries no amount to read.
   *
   * The result may be fractional: the `p` (pico-BTC) multiplier is 0.1 millisats
   * per unit, so `lnbc1p` is a tenth of a millisat. bolt11 requires pico amounts
   * to be a multiple of 10 and such an invoice is therefore malformed, but
   * rounding it to a flat zero would report a paid invoice as carrying no amount
   * at all — a silent wrong answer where a small odd one is harmless, since
   * `zapSats` floors to whole sats anyway.
   */
  export function bolt11Millisats(invoice: string): number | null;
  /** The `amount` tag of the zap request embedded in a receipt's `description`. */
  export function zapRequestMillisats(receipt: NostrEvent): number | null;
  /**
   * The zap's value in satoshis, or null when the invoice does not state one.
   *
   * Deliberately no fallback to the zap request's `amount` tag: that tag is
   * attacker-controlled, and consulting it whenever the invoice is missing or
   * unparseable would make "unparseable invoice" a feature for anyone inflating
   * their own engagement. A zap without a readable invoice amount contributes
   * nothing.
   */
  export function zapSats(receipt: NostrEvent): number | null;
  /**
   * Who sent the zap.
   *
   * The receipt's own `pubkey` is the recipient's LNURL server, not the sender,
   * so counting unique zappers by that field would report every zap as coming
   * from the same person. The sender is the `P` tag, or the embedded request's
   * author.
   */
  export function zapSender(receipt: NostrEvent): string | null;
}

declare namespace __preferences {
  /**
   * Turning portable Nostr state into a BitFeed preference profile (§33, §35).
   *
   * Nostr gives us two of the five concepts §35 distinguishes: declared interests
   * (an explicit "more of this") and mute lists (a hard exclusion). It has no
   * standard representation for *soft disinterest*, snoozes, or session fatigue —
   * so this builds what the protocol actually carries and leaves room for the
   * application to merge in its own local state.
   *
   * That gap is the point of §40's local-first model: portable state from Nostr,
   * plus behavioural inference the viewer's device keeps to itself, combining
   * into one profile without a central behavioural dossier.
   */
  import BitFeedContext = __external0.BitFeedContext;
  import PreferenceProfile = __external0.PreferenceProfile;
  import NostrAdapter = __adapter.NostrAdapter;
  import ViewerState = __lists_loader.ViewerState;
  export interface PreferenceOptions {
      /** Weight given to each declared interest. */
      interestWeight?: number;
      /**
       * Local, application-supplied weights merged over the Nostr-derived ones —
       * soft disinterests, inferred affinities, anything the viewer's device knows
       * and no relay should (§40, §41).
       */
      local?: Partial<PreferenceProfile>;
  }
  /**
   * Builds a profile from a viewer's lists.
   *
   * Muted hashtags become hard exclusions rather than large negative weights,
   * because that is what a mute *is* (§35): scoring cannot rescue it. Local
   * weights are merged last so an application's own signal can refine — but not
   * silently override — what the viewer explicitly declared (§38).
   */
  export function preferenceProfileFromViewerState(state: ViewerState, options?: PreferenceOptions): PreferenceProfile;
  /**
   * Returns a context carrying the viewer's preference profile, ready for
   * `compose()`.
   *
   * Call this before composing rather than expecting a provider to do it: the
   * profile belongs in the context, never in the recipe, because a recipe is
   * publishable and forkable and a profile is private state (§41). Making the
   * host do it keeps that boundary visible instead of incidental.
   *
   * ```javascript
   * const context = await withNostrPreferences(adapter, { viewer, surface: "home" });
   * const result = await bitfeed.compose({ recipe, context });
   * ```
   */
  export function withNostrPreferences(adapter: NostrAdapter, context: BitFeedContext, options?: PreferenceOptions): Promise<BitFeedContext>;
  /**
   * Prefetches the viewer's lists onto a context without building a preference
   * profile — for hosts that want the one-fetch guarantee but supply preferences
   * from their own local model (§40).
   */
  export function withNostrViewerState(adapter: NostrAdapter, context: BitFeedContext): Promise<BitFeedContext>;
}

declare namespace __register {
  /**
   * Registering the Nostr adapter (§24, §83).
   *
   * One call wires every `nostr.*` provider into a registry and hands back the
   * adapter, which the host also needs for `withNostrPreferences()`. Nothing here
   * is required by BitFeed Core — an application that never calls this has an
   * engine with no idea Nostr exists, which is the whole design (§28).
   */
  import ProviderRegistry = __external0.ProviderRegistry;
  import NostrAdapter = __adapter.NostrAdapter;
  import NostrAdapterOptions = __adapter.NostrAdapterOptions;
  export interface RegisterNostrOptions extends NostrAdapterOptions {
      /** Replace existing registrations instead of throwing on a duplicate. */
      overwrite?: boolean;
  }
  /**
   * Registers every `nostr.*` provider and returns the adapter.
   *
   * ```javascript
   * const adapter = registerNostrProviders(registry, { client, cache });
   * const context = await withNostrPreferences(adapter, { viewer, surface: "home" });
   * ```
   */
  export function registerNostrProviders(registry: ProviderRegistry, options: RegisterNostrOptions): NostrAdapter;
  /** Every provider id this adapter registers — useful for capability checks (§25). */
  export const NOSTR_PROVIDER_IDS: readonly ["nostr.event", "nostr.following", "nostr.mediaFollows", "nostr.authors", "nostr.hashtags", "nostr.interests", "nostr.followSets", "nostr.curationSets", "nostr.events", "nostr.kinds", "nostr.muteList", "nostr.notReplies", "nostr.engagement", "nostr.socialGraph", "nostr.zaps", "nostr.reactions", "nostr.reposts", "nostr.replies", "nostr.socialDistance", "nostr.endorsements", "nostr.friends", "nostr.ratings"];
}

declare namespace __presets {
  /**
   * Nostr feed recipes (§84).
   *
   * §84 sets a specific test: can an application implement Latest, Following,
   * Interests, Hashtag, List, Trending, Discover, and For You *without* adding
   * anything to BitFeed Core? These recipes are that test, written out. Every one
   * of them is plain data over registered providers — no engine mode, no special
   * case, nothing here the executor knows about.
   *
   * They are also a reasonable place for an application to start and then fork
   * (§65), rather than a canonical algorithm anyone must adopt (§77).
   *
   * **Every source here is marked `optional`, deliberately.** On a decentralized
   * network an unreachable or silent relay is the normal case, not an
   * exceptional one — it is the reason §44's determinism guarantee begins only
   * *after* candidate collection. A required source that throws aborts the whole
   * composition, so a single flaky relay would blank a page that could have
   * rendered three working lanes. Marked optional, the failure becomes a
   * diagnostic warning and the feed composes with what it has.
   *
   * The trade is real and worth stating: `optional` also downgrades a *missing*
   * provider from an error to a warning, so a typo'd id yields an empty lane
   * instead of a loud failure. That is acceptable here because these recipes
   * reference providers this package itself registers. An application writing its
   * own recipes should think about it again — see `docs/recipes.md` — and leave
   * sources required where a silent empty lane would be worse than an error.
   */
  import FeedRecipe = __external0.FeedRecipe;
  import corePresets = __external0.presets;
  type ShelfOptions = corePresets.ShelfOptions;
  export interface NostrRecipeOptions {
      /** Event kinds the feed is about. Defaults to kind 1 text notes. */
      kinds?: number[];
      limit?: number;
      /** Drop replies, so the feed is top-level posts. */
      topLevelOnly?: boolean;
  }
  /** Latest — a global firehose by kind, newest first. */
  export function latestRecipe(options?: NostrRecipeOptions): FeedRecipe;
  /**
   * Following — media follows where the viewer keeps them, normal follows
   * otherwise, ordered by recency with a light creator cap (§50).
   */
  export function followingRecipe(options?: NostrRecipeOptions): FeedRecipe;
  /** Interests — content matching the viewer's declared interests (§51). */
  export function interestsRecipe(options?: NostrRecipeOptions): FeedRecipe;
  /**
   * Hashtag — one topic, with the ANY / ALL / NOT logic §32 describes.
   *
   * ```javascript
   * hashtagRecipe({ any: ["bitcoin", "nostr"], all: ["video"], not: ["politics"] })
   * ```
   */
  export function hashtagRecipe(options?: NostrRecipeOptions & {
      any?: string[];
      all?: string[];
      not?: string[];
  }): FeedRecipe;
  /** List — a named follow set, treated as its own feed. */
  export function listRecipe(set: string, options?: NostrRecipeOptions): FeedRecipe;
  /**
   * Trending — engagement-led, but only under the anti-gaming terms §75 and §76
   * insist on: log-scaled, unique-participant weighted, capped, and never alone.
   * Recency still carries a third of the weight, so "trending" cannot mean "old
   * and popular".
   */
  export function trendingRecipe(options?: NostrRecipeOptions): FeedRecipe;
  /** Discover — deliberately outside the follow graph, exploration-forward. */
  export function discoverRecipe(options?: NostrRecipeOptions): FeedRecipe;
  /**
   * Curated discovery — discovery from curators the application names.
   *
   * Instead of a global "latest" lane, the outside-the-graph supply is the
   * NIP-51 sets the named curators published: their curation sets ("curated")
   * and the people in their follow sets ("curatedPeople"), mixed with the
   * viewer's follows. A person vouches for every entry, which is what keeps
   * spam out; the viewer's mutes and the operator's lists still apply.
   *
   * `curators` are hex keys or npubs, at most 50. A key that can't be read, or
   * an empty list, throws a RecipeValidationError naming each problem.
   * `options.set` keeps only the curators' sets with those `d` identifiers.
   * `options.kinds` applies to every lane: to keep long-form entries a curator
   * picked, include their kind (for example 30023).
   *
   * Never an empty feed: when the lanes above come back with too little
   * (curators who have published nothing yet, slow relays), a "global" lane of
   * the latest posts fills the rest of the page. It's a fill lane, so it never
   * takes a place while another lane has items, and each post it places says
   * so in its explanation. `fillFromGlobal: false` turns it off.
   */
  export function curatedDiscoveryRecipe(curators: readonly string[], options?: NostrRecipeOptions & {
      set?: string[];
      fillFromGlobal?: boolean;
  }): FeedRecipe;
  /**
   * For You — everything at once (§52).
   *
   * Follows, interests, curation, and discovery in declared proportions; social
   * graph and engagement as signals; policy from BitGate if registered; ads from
   * AdZap if registered. Both ecosystem providers are marked optional, so this
   * recipe runs unchanged whether or not an application has adopted them (§25).
   */
  export function forYouRecipe(options?: NostrRecipeOptions): FeedRecipe;
  /**
   * What the viewer's follows have publicly said, then how new: `nostr.friends`
   * 0.85 and `bitfeed.recency` 0.15 (half-life 60 days), recency only breaking
   * near-ties. Needs `withEndorsements` in the context.
   */
  export function friendsSortRecipe(options?: ShelfOptions): FeedRecipe;
  /**
   * The ratings of the people the viewer counts, then how new: `nostr.ratings`
   * 0.85 and `bitfeed.recency` 0.15. Needs `withEndorsements` in the context.
   */
  export function ratedSortRecipe(options?: ShelfOptions): FeedRecipe;
  /** The §84 target feeds, by name. */
  export const NOSTR_RECIPES: {
      readonly latest: typeof latestRecipe;
      readonly following: typeof followingRecipe;
      readonly interests: typeof interestsRecipe;
      readonly hashtag: typeof hashtagRecipe;
      readonly list: typeof listRecipe;
      readonly trending: typeof trendingRecipe;
      readonly discover: typeof discoverRecipe;
      readonly forYou: typeof forYouRecipe;
  };
}

declare namespace __clients_index {
  import NostrClient = __types.NostrClient;
  import NostrEvent = __types.NostrEvent;
  import NostrFilter = __types.NostrFilter;
  /** The slice of NDK this adapter uses. */
  export interface NdkLike {
      fetchEvents(filter: NostrFilter | NostrFilter[], options?: {
          closeOnEose?: boolean;
      }, relaySet?: unknown): Promise<Set<{
          rawEvent?: () => NostrEvent;
      } & Partial<NostrEvent>>>;
  }
  /** The parameters this adapter passes to nostr-tools' `subscribeMany`. */
  export interface SubscribeManyParamsLike {
      /** Asked for each id a relay sends, before its signature is checked. */
      alreadyHaveEvent?: (id: string) => boolean;
      /** Called only for a copy that matched the filter and passed the signature check. */
      onevent?: (event: NostrEvent) => void;
      oneose?: () => void;
      onclose?: (reasons: unknown) => void;
      maxWait?: number;
  }
  /** The slice of nostr-tools' `SimplePool` this adapter uses. */
  export interface SimplePoolLike {
      querySync(relays: string[], filter: NostrFilter, options?: {
          maxWait?: number;
      }): Promise<NostrEvent[]>;
      /**
       * Used when present, one relay at a time, so each relay's copies are read
       * and checked. Without it the adapter asks each relay with its own
       * `querySync`, which checks every relay's copy of every id.
       */
      subscribeMany?(relays: string[], filter: NostrFilter, params: SubscribeManyParamsLike): {
          close(reason?: string): unknown;
      };
  }
  export interface ClientOptions {
      /** Relays used when a query names none. */
      relays?: string[];
      timeoutMs?: number;
      /**
       * NDK only: builds the relay-set argument for a query that names relays,
       * e.g. `(urls) => NDKRelaySet.fromRelayUrls(urls, ndk)`. This package does
       * not import NDK, so it cannot construct one itself; without this factory,
       * per-query relay scoping falls back to NDK's default pool.
       */
      relaySetForUrls?: (urls: string[]) => unknown;
  }
  /**
   * Wraps an NDK instance.
   *
   * NDK returns its own event class; `rawEvent()` gets back to a plain NIP-01
   * object, which is what the rest of this package expects to hand to providers.
   * A copy whose id is not the hash of its own content is refused.
   */
  export function createNdkClient(ndk: NdkLike, options?: ClientOptions): NostrClient;
  /**
   * Wraps a nostr-tools `SimplePool`.
   *
   * Each relay's copies are read and checked; the first answer no longer
   * decides. This adapter reads each relay on its own and skips an id only once
   * a copy of it has passed the pool's checks, which keeps signature checks to
   * about one per id.
   *
   * Several filters fan out into concurrent reads and merge. A failing relay
   * resolves to nothing rather than rejecting the batch: a feed missing one lane
   * beats a feed that threw.
   */
  export function createNostrToolsClient(pool: SimplePoolLike, options?: ClientOptions): NostrClient;
  /**
   * Wraps a client so no query can hang composition.
   *
   * Relays go quiet without closing the connection, and a source that never
   * settles blocks the whole feed behind it. This resolves with whatever arrived
   * — which is the honest behaviour for a decentralized network, and the reason
   * §44's determinism guarantee starts *after* candidate collection.
   */
  export function withTimeout(client: NostrClient, timeoutMs?: number): NostrClient;
}

declare namespace __local_index {
  /**
   * Local-first reads: a store of events this device has already fetched, and a
   * client that answers from it at once while the relays fill in what's new.
   *
   * `localFirstClient` wraps the application's `NostrClient`, so every provider,
   * enricher and list loader that reads through the client gains from it with
   * no recipe change. What it answers goes through composition exactly as a
   * relay's answer does: normalizing, the application's `enforce` (access
   * lists, mutes) and every filter run on it, so a stored event that is now
   * denied is never shown. The store answers before enforcement, never instead
   * of it.
   */
  import NostrClient = __types.NostrClient;
  import NostrEvent = __types.NostrEvent;
  import NostrFilter = __types.NostrFilter;
  /**
   * Where fetched events are kept. `memoryEventStore` here, and
   * `@bitfeed/web`'s `createIndexedDbEventStore` for a browser, follow the same
   * rules:
   * - Replaceable events (kinds 0, 3, 10000–19999) keep only the newest copy
   *   per author, and addressable ones (30000–39999) per author and `d` tag;
   *   on a tie, the lowest id (NIP-01).
   * - A deletion (kind 5) removes the events it names by `e` tag, and the
   *   addressable versions it names by `a` tag up to its own `created_at`, when
   *   it is signed by their author (NIP-09). It is remembered, so a deleted
   *   event that a relay sends again is not kept.
   * - Ephemeral events (kinds 20000–29999) are not kept.
   * - Past the cap, the oldest by `created_at` go first.
   * - `query` matches NIP-01 filters (`ids`, `authors`, `kinds`, `since`,
   *   `until`, `#x` tags, `limit`, newest first). A filter with `search` matches
   *   nothing: a store can't answer it.
   */
  export interface NostrEventStore {
      put(events: readonly NostrEvent[]): Promise<void>;
      query(filters: readonly NostrFilter[]): Promise<NostrEvent[]>;
  }
  export interface MemoryEventStoreOptions {
      /** The most events kept. Default 5,000. */
      maxEvents?: number;
  }
  export interface LocalFirstOptions {
      /**
       * Called when the relays' answer to a query that was served from the store
       * brought something new: events the store didn't have, or deletions of
       * ones it served. `fresh` counts them. Recompose here to show them.
       */
      onFresh?: (fresh: number) => void;
  }
  /** The address that only one version of an event may hold, or null for a regular event. */
  export function versionAddress(event: NostrEvent): string | null;
  /** True when `a` should replace `b` at the same address: newer, or as new with a lower id. */
  export function supersedes(a: NostrEvent, b: NostrEvent): boolean;
  export function matchesFilter(event: NostrEvent, filter: NostrFilter): boolean;
  /** Newest first; on a tie, the lowest id. */
  export function newestFirst(a: NostrEvent, b: NostrEvent): number;
  /** What a deletion names: ids by `e` tag, and addresses by `a` tag that are its author's own. */
  export function deletionTargets(deletion: NostrEvent): {
      ids: string[];
      addresses: string[];
  };
  /** Applies each filter's own limit, newest first, and merges without repeats. */
  export function answer(events: Iterable<NostrEvent>, filters: readonly NostrFilter[]): NostrEvent[];
  /** An event store in memory: for Node, tests, or a page that needn't remember. */
  export function memoryEventStore(options?: MemoryEventStoreOptions): NostrEventStore;
  /**
   * A client that answers from `store` when it can, and asks the relays too.
   *
   * - **The store has events for the query:** they are the answer, at once. The
   *   relays are asked in the background, with a check for deletions of what
   *   was served; their answer goes into the store, and `onFresh` is told when
   *   it brought something new. The next compose shows it.
   * - **The store has none:** the relays' answer, as without a store, and it is
   *   kept.
   * - **A query with `search`** always goes to the relays.
   *
   * So the first feed of a return visit may be a little old, until `onFresh`.
   * A failing store never fails a query: it answers as the relays do.
   */
  export function localFirstClient(client: NostrClient, store: NostrEventStore, options?: LocalFirstOptions): NostrClient;
}

declare namespace __endorsements_index {
  /**
   * Friends' public signals and counted ratings (BitPortal plan, PR 6).
   *
   * What people the viewer follows have publicly said about a candidate: they
   * made it, they list it (any NIP-51 curation set naming it), they rated it
   * well. And the ratings of the people the viewer *counts* (their follows, plus
   * whoever the application adds: the viewer, the curators on show), never
   * everyone's: keys cost nothing, so a count of everyone's ratings says
   * nothing.
   *
   * Two steps, like `@bitfeed/access`:
   *
   * 1. `resolveEndorsements` runs once, before composing, on the viewer's
   *    device: it checks every list's signature with the application's own
   *    `verify` and keeps plain data, a snapshot that survives `postMessage` to
   *    a worker. Ratings arrive already parsed (and verified) by the host, as
   *    `{ by, subject, stars, at, askedAt }`: BitFeed reads no rating kind.
   * 2. `nostr.endorsements` (an enricher), `nostr.friends` and `nostr.ratings`
   *    (scorers) read the snapshot from `context.endorsements` (`withEndorsements`).
   *
   * Nothing is fetched here and nothing about the viewer leaves the device.
   */
  import BitFeedCandidate = __external0.BitFeedCandidate;
  import BitFeedContext = __external0.BitFeedContext;
  import Enricher = __external0.Enricher;
  import ProviderRegistry = __external0.ProviderRegistry;
  import Scorer = __external0.Scorer;
  /** The context key the snapshot travels under. */
  export const ENDORSEMENTS_CONTEXT_KEY = "endorsements";
  export interface EndorsementEvent {
      id: string;
      pubkey: string;
      created_at: number;
      kind: number;
      tags: string[][];
      content: string;
      sig: string;
  }
  /** A rating as the host parsed it (NSWP's `parseRating` gives this shape). */
  export interface ParsedRating {
      /** Who gave it, 64 lowercase hex. */
      by: string;
      /** What it is of: the candidate's coordinate or id. */
      subject: string;
      /** Whole stars, 1 to 5. */
      stars: number;
      /** When, unix seconds. */
      at: number;
      /** The site origins a signer says asked for it. A rating the candidate's own site asked for isn't counted. */
      askedAt?: readonly string[];
  }
  export interface ResolveEndorsementsOptions {
      /** The people the viewer follows, 64 lowercase hex. Empty for a guest. */
      follows: readonly string[];
      /** Curation sets (kind 30004) naming candidates, as relays gave them. Only follows' lists count. */
      lists?: readonly unknown[];
      /** Ratings, already parsed and verified by the host. Only follows' and `counted` keys' count. */
      ratings?: readonly ParsedRating[];
      /** More keys whose ratings count in tallies: the viewer, the curators on show. Follows always count. */
      counted?: readonly string[];
      /** The application's NIP-01 check, for the lists. Required; there is no unverified mode. */
      verify: (event: EndorsementEvent) => boolean;
  }
  export interface EndorsementRating {
      by: string;
      stars: number;
      at: number;
      askedAt: string[];
  }
  export interface EndorsementSnapshot {
      v: 1;
      /** The viewer's follows, sorted. */
      follows: string[];
      /** Everyone whose ratings count in tallies: follows and `counted`, sorted. */
      counted: string[];
      /** Subject → the follows who list it, sorted. */
      listedBy: Record<string, string[]>;
      /**
       * Subject → every rating by a counted person, sorted by person then newest
       * first. All are kept, not only the newest: a rating the candidate's own
       * site asked for is set aside per candidate, before the newest is chosen.
       */
      ratings: Record<string, EndorsementRating[]>;
      hash: string;
  }
  /**
   * Reads what the viewer's follows have said, into plain data.
   *
   * - A list counts when it is a kind-30004 event signed by a follow and its
   *   signature checks out; each `a` tag naming a subject makes that follow a
   *   lister of it (a follow with several lists counts once).
   * - A rating counts when it is by a follow or a `counted` key, with whole
   *   stars 1 to 5. Each person's newest is chosen per candidate, later.
   *
   * Throws a `TypeError` without a verifier.
   */
  export function resolveEndorsements(options: ResolveEndorsementsOptions): EndorsementSnapshot;
  /** The context with the snapshot where the providers read it. */
  export function withEndorsements<C extends BitFeedContext>(context: C, snapshot: EndorsementSnapshot): C & {
      endorsements: EndorsementSnapshot;
  };
  /** What the follows and the counted said about one candidate. */
  export interface Endorsements {
      /** Someone the viewer follows made it. */
      made: boolean;
      /** The follows who made it. */
      makers: string[];
      /** Follows who list it. */
      listers: string[];
      /** Follows who rated it `minStars` or more. */
      raters: string[];
      /** The counted people's ratings: how many, and their average. */
      tally: {
          count: number;
          average: number;
      };
  }
  /**
   * What the snapshot says about one candidate. Its subjects come from
   * `params.subject` (default `address`, then `id`), its maker from
   * `params.author` (default `author`, `pubkey`, `creator`), and its site from
   * `params.origin` (default `url`): a rating the candidate's own site asked for
   * counts for nothing. A follow's rating counts toward "rated it well" at
   * `params.minStars` or more (default 4).
   */
  export function endorsementsOf(candidate: BitFeedCandidate, context: BitFeedContext, params?: Record<string, unknown>): Endorsements;
  /** `nostr.endorsements` — writes `metadata.endorsements` for later filters, scorers and the page. */
  export const endorsementsEnricher: Enricher;
  /**
   * `nostr.friends` — the follows' public signals: made it, list it, rated it
   * well. Score `min(1, people / 3 + signals / 12)`, where `people` is how many
   * different follows said anything and `signals` how many things they said, so
   * three friends saying one thing each outweighs one friend saying three. The
   * reason names the first two signals ("someone you follow made it and 2
   * people you follow list it").
   */
  export const friendsScorer: Scorer;
  /**
   * `nostr.ratings` — the counted people's ratings, confidence-damped:
   * `(average / 5) × min(1, 0.6 + count / 10)`, so one five-star rating counts
   * for less than ten four-star ones. Nobody counted: 0.
   */
  export const ratingsScorer: Scorer;
  /**
   * Registers `nostr.endorsements`, `nostr.friends` and `nostr.ratings`. They
   * need no relay client, so an application that holds its own events (BitPortal)
   * registers just these.
   */
  export function registerEndorsementProviders(registry: ProviderRegistry, options?: {
      overwrite?: boolean;
  }): ProviderRegistry;
}

declare namespace __index {
  /**
   * @bitfeed/nostr — first-class Nostr support for BitFeed (§30, §82).
   *
   * Everything here is an *adapter* to BitFeed, not an assumption inside it.
   * BitFeed Core has no idea Nostr exists; this package translates follows,
   * lists, sets, hashtags, zaps, reactions, and the social graph into the generic
   * providers Core already knows how to run.
   */
  export import BitViewer = __types.BitViewer;
  export import NostrClient = __types.NostrClient;
  export import NostrEvent = __types.NostrEvent;
  export import NostrFilter = __types.NostrFilter;
  export import NostrQueryOptions = __types.NostrQueryOptions;
  export import NostrViewer = __types.NostrViewer;
  export import KIND_BOOKMARKS = __kinds.KIND_BOOKMARKS;
  export import KIND_CONTACTS = __kinds.KIND_CONTACTS;
  export import KIND_CURATION_SET = __kinds.KIND_CURATION_SET;
  export import KIND_FOLLOW_SET = __kinds.KIND_FOLLOW_SET;
  export import KIND_GENERIC_REPOST = __kinds.KIND_GENERIC_REPOST;
  export import KIND_INTERESTS = __kinds.KIND_INTERESTS;
  export import KIND_INTEREST_SET = __kinds.KIND_INTEREST_SET;
  export import KIND_LONG_FORM = __kinds.KIND_LONG_FORM;
  export import KIND_MEDIA_FOLLOWS = __kinds.KIND_MEDIA_FOLLOWS;
  export import KIND_METADATA = __kinds.KIND_METADATA;
  export import KIND_MUTE_LIST = __kinds.KIND_MUTE_LIST;
  export import KIND_PINNED_NOTES = __kinds.KIND_PINNED_NOTES;
  export import KIND_REACTION = __kinds.KIND_REACTION;
  export import KIND_RELAY_LIST = __kinds.KIND_RELAY_LIST;
  export import KIND_RELAY_SET = __kinds.KIND_RELAY_SET;
  export import KIND_REPOST = __kinds.KIND_REPOST;
  export import KIND_TEXT_NOTE = __kinds.KIND_TEXT_NOTE;
  export import KIND_VIDEO_CURATION_SET = __kinds.KIND_VIDEO_CURATION_SET;
  export import KIND_ZAP_RECEIPT = __kinds.KIND_ZAP_RECEIPT;
  export import KIND_ZAP_REQUEST = __kinds.KIND_ZAP_REQUEST;
  export import VIEWER_STATE_KINDS = __kinds.VIEWER_STATE_KINDS;
  export import isAddressable = __kinds.isAddressable;
  export import isReplaceable = __kinds.isReplaceable;
  export import addressOf = __tags.addressOf;
  export import dTag = __tags.dTag;
  export import dedupeEvents = __tags.dedupeEvents;
  export import hashtags = __tags.hashtags;
  export import parseAddress = __tags.parseAddress;
  export import referencedAddresses = __tags.referencedAddresses;
  export import referencedEvents = __tags.referencedEvents;
  export import referencedPubkeys = __tags.referencedPubkeys;
  export import replyTarget = __tags.replyTarget;
  export import tagValue = __tags.tagValue;
  export import tagValues = __tags.tagValues;
  export import threadRoot = __tags.threadRoot;
  export import eventMetadata = __normalize.eventMetadata;
  export import eventNormalizer = __normalize.eventNormalizer;
  export import eventToCandidate = __normalize.eventToCandidate;
  export import isUsableEvent = __normalize.isUsableEvent;
  export import NostrCandidateMetadata = __normalize.NostrCandidateMetadata;
  export import isValidPubkey = __viewer.isValidPubkey;
  export import viewerPubkey = __viewer.viewerPubkey;
  export import viewerRelays = __viewer.viewerRelays;
  export import VIEWER_STATE_KEY = __adapter.VIEWER_STATE_KEY;
  export import createAdapter = __adapter.createAdapter;
  export import resolveLimit = __adapter.resolveLimit;
  export import withViewerState = __adapter.withViewerState;
  export import NostrAdapter = __adapter.NostrAdapter;
  export import NostrAdapterOptions = __adapter.NostrAdapterOptions;
  export import authorsSource = __sources_index.authorsSource;
  export import createSources = __sources_index.createSources;
  export import curationSetsSource = __sources_index.curationSetsSource;
  export import eventsSource = __sources_index.eventsSource;
  export import followSetsSource = __sources_index.followSetsSource;
  export import followingSource = __sources_index.followingSource;
  export import hashtagsSource = __sources_index.hashtagsSource;
  export import interestsSource = __sources_index.interestsSource;
  export import kindsSource = __sources_index.kindsSource;
  export import mediaFollowsSource = __sources_index.mediaFollowsSource;
  export import createFilters = __filters_index.createFilters;
  export import kindsFilter = __filters_index.kindsFilter;
  export import muteListFilter = __filters_index.muteListFilter;
  export import notRepliesFilter = __filters_index.notRepliesFilter;
  export import createEnrichers = __enrichers_index.createEnrichers;
  export import engagementEnricher = __enrichers_index.engagementEnricher;
  export import socialGraphEnricher = __enrichers_index.socialGraphEnricher;
  export import EngagementMetadata = __enrichers_index.EngagementMetadata;
  export import createScorers = __scorers_index.createScorers;
  export import reactionsScorer = __scorers_index.reactionsScorer;
  export import repliesScorer = __scorers_index.repliesScorer;
  export import repostsScorer = __scorers_index.repostsScorer;
  export import socialDistanceScorer = __scorers_index.socialDistanceScorer;
  export import zapsScorer = __scorers_index.zapsScorer;
  export import bolt11Millisats = __zaps.bolt11Millisats;
  export import zapRequestMillisats = __zaps.zapRequestMillisats;
  export import zapSats = __zaps.zapSats;
  export import zapSender = __zaps.zapSender;
  export import preferenceProfileFromViewerState = __preferences.preferenceProfileFromViewerState;
  export import withNostrPreferences = __preferences.withNostrPreferences;
  export import withNostrViewerState = __preferences.withNostrViewerState;
  export import PreferenceOptions = __preferences.PreferenceOptions;
  export import NOSTR_PROVIDER_IDS = __register.NOSTR_PROVIDER_IDS;
  export import registerNostrProviders = __register.registerNostrProviders;
  export import RegisterNostrOptions = __register.RegisterNostrOptions;
  export import NOSTR_RECIPES = __presets.NOSTR_RECIPES;
  export import curatedDiscoveryRecipe = __presets.curatedDiscoveryRecipe;
  export import discoverRecipe = __presets.discoverRecipe;
  export import followingRecipe = __presets.followingRecipe;
  export import forYouRecipe = __presets.forYouRecipe;
  export import hashtagRecipe = __presets.hashtagRecipe;
  export import interestsRecipe = __presets.interestsRecipe;
  export import latestRecipe = __presets.latestRecipe;
  export import listRecipe = __presets.listRecipe;
  export import trendingRecipe = __presets.trendingRecipe;
  export import friendsSortRecipe = __presets.friendsSortRecipe;
  export import ratedSortRecipe = __presets.ratedSortRecipe;
  export import NostrRecipeOptions = __presets.NostrRecipeOptions;
  export import createNdkClient = __clients_index.createNdkClient;
  export import createNostrToolsClient = __clients_index.createNostrToolsClient;
  export import withTimeout = __clients_index.withTimeout;
  export import localFirstClient = __local_index.localFirstClient;
  export import memoryEventStore = __local_index.memoryEventStore;
  export import LocalFirstOptions = __local_index.LocalFirstOptions;
  export import MemoryEventStoreOptions = __local_index.MemoryEventStoreOptions;
  export import NostrEventStore = __local_index.NostrEventStore;
  export import ClientOptions = __clients_index.ClientOptions;
  export import NdkLike = __clients_index.NdkLike;
  export import SimplePoolLike = __clients_index.SimplePoolLike;
  export import ENDORSEMENTS_CONTEXT_KEY = __endorsements_index.ENDORSEMENTS_CONTEXT_KEY;
  export import endorsementsEnricher = __endorsements_index.endorsementsEnricher;
  export import endorsementsOf = __endorsements_index.endorsementsOf;
  export import friendsScorer = __endorsements_index.friendsScorer;
  export import ratingsScorer = __endorsements_index.ratingsScorer;
  export import registerEndorsementProviders = __endorsements_index.registerEndorsementProviders;
  export import resolveEndorsements = __endorsements_index.resolveEndorsements;
  export import withEndorsements = __endorsements_index.withEndorsements;
  export import EndorsementEvent = __endorsements_index.EndorsementEvent;
  export import EndorsementRating = __endorsements_index.EndorsementRating;
  export import EndorsementSnapshot = __endorsements_index.EndorsementSnapshot;
  export import Endorsements = __endorsements_index.Endorsements;
  export import ParsedRating = __endorsements_index.ParsedRating;
  export import ResolveEndorsementsOptions = __endorsements_index.ResolveEndorsementsOptions;
  export import mergePrivateEntries = __lists_index.mergePrivateEntries;
  export import parseCurationSets = __lists_index.parseCurationSets;
  export import parseFollowSets = __lists_index.parseFollowSets;
  export import parseFollows = __lists_index.parseFollows;
  export import parseInterestSets = __lists_index.parseInterestSets;
  export import parseInterests = __lists_index.parseInterests;
  export import parseMediaFollows = __lists_index.parseMediaFollows;
  export import parseMuteList = __lists_index.parseMuteList;
  export import parseRelayList = __lists_index.parseRelayList;
  export import parseRelaySets = __lists_index.parseRelaySets;
  export import CurationSet = __lists_index.CurationSet;
  export import MuteState = __lists_index.MuteState;
  export import RelayState = __lists_index.RelayState;
  export import allInterestHashtags = __lists_index.allInterestHashtags;
  export import emptyViewerState = __lists_index.emptyViewerState;
  export import followAudience = __lists_index.followAudience;
  export import loadViewerState = __lists_index.loadViewerState;
  export import parseViewerState = __lists_index.parseViewerState;
  export import relaysForSet = __lists_index.relaysForSet;
  export import LoadViewerStateOptions = __lists_index.LoadViewerStateOptions;
  export import ViewerState = __lists_index.ViewerState;
}

export import BitViewer = __index.BitViewer;
export import ClientOptions = __index.ClientOptions;
export import CurationSet = __index.CurationSet;
export import ENDORSEMENTS_CONTEXT_KEY = __index.ENDORSEMENTS_CONTEXT_KEY;
export import EndorsementEvent = __index.EndorsementEvent;
export import EndorsementRating = __index.EndorsementRating;
export import EndorsementSnapshot = __index.EndorsementSnapshot;
export import Endorsements = __index.Endorsements;
export import EngagementMetadata = __index.EngagementMetadata;
export import KIND_BOOKMARKS = __index.KIND_BOOKMARKS;
export import KIND_CONTACTS = __index.KIND_CONTACTS;
export import KIND_CURATION_SET = __index.KIND_CURATION_SET;
export import KIND_FOLLOW_SET = __index.KIND_FOLLOW_SET;
export import KIND_GENERIC_REPOST = __index.KIND_GENERIC_REPOST;
export import KIND_INTERESTS = __index.KIND_INTERESTS;
export import KIND_INTEREST_SET = __index.KIND_INTEREST_SET;
export import KIND_LONG_FORM = __index.KIND_LONG_FORM;
export import KIND_MEDIA_FOLLOWS = __index.KIND_MEDIA_FOLLOWS;
export import KIND_METADATA = __index.KIND_METADATA;
export import KIND_MUTE_LIST = __index.KIND_MUTE_LIST;
export import KIND_PINNED_NOTES = __index.KIND_PINNED_NOTES;
export import KIND_REACTION = __index.KIND_REACTION;
export import KIND_RELAY_LIST = __index.KIND_RELAY_LIST;
export import KIND_RELAY_SET = __index.KIND_RELAY_SET;
export import KIND_REPOST = __index.KIND_REPOST;
export import KIND_TEXT_NOTE = __index.KIND_TEXT_NOTE;
export import KIND_VIDEO_CURATION_SET = __index.KIND_VIDEO_CURATION_SET;
export import KIND_ZAP_RECEIPT = __index.KIND_ZAP_RECEIPT;
export import KIND_ZAP_REQUEST = __index.KIND_ZAP_REQUEST;
export import LoadViewerStateOptions = __index.LoadViewerStateOptions;
export import LocalFirstOptions = __index.LocalFirstOptions;
export import MemoryEventStoreOptions = __index.MemoryEventStoreOptions;
export import MuteState = __index.MuteState;
export import NOSTR_PROVIDER_IDS = __index.NOSTR_PROVIDER_IDS;
export import NOSTR_RECIPES = __index.NOSTR_RECIPES;
export import NdkLike = __index.NdkLike;
export import NostrAdapter = __index.NostrAdapter;
export import NostrAdapterOptions = __index.NostrAdapterOptions;
export import NostrCandidateMetadata = __index.NostrCandidateMetadata;
export import NostrClient = __index.NostrClient;
export import NostrEvent = __index.NostrEvent;
export import NostrEventStore = __index.NostrEventStore;
export import NostrFilter = __index.NostrFilter;
export import NostrQueryOptions = __index.NostrQueryOptions;
export import NostrRecipeOptions = __index.NostrRecipeOptions;
export import NostrViewer = __index.NostrViewer;
export import ParsedRating = __index.ParsedRating;
export import PreferenceOptions = __index.PreferenceOptions;
export import RegisterNostrOptions = __index.RegisterNostrOptions;
export import RelayState = __index.RelayState;
export import ResolveEndorsementsOptions = __index.ResolveEndorsementsOptions;
export import SimplePoolLike = __index.SimplePoolLike;
export import VIEWER_STATE_KEY = __index.VIEWER_STATE_KEY;
export import VIEWER_STATE_KINDS = __index.VIEWER_STATE_KINDS;
export import ViewerState = __index.ViewerState;
export import addressOf = __index.addressOf;
export import allInterestHashtags = __index.allInterestHashtags;
export import authorsSource = __index.authorsSource;
export import bolt11Millisats = __index.bolt11Millisats;
export import createAdapter = __index.createAdapter;
export import createEnrichers = __index.createEnrichers;
export import createFilters = __index.createFilters;
export import createNdkClient = __index.createNdkClient;
export import createNostrToolsClient = __index.createNostrToolsClient;
export import createScorers = __index.createScorers;
export import createSources = __index.createSources;
export import curatedDiscoveryRecipe = __index.curatedDiscoveryRecipe;
export import curationSetsSource = __index.curationSetsSource;
export import dTag = __index.dTag;
export import dedupeEvents = __index.dedupeEvents;
export import discoverRecipe = __index.discoverRecipe;
export import emptyViewerState = __index.emptyViewerState;
export import endorsementsEnricher = __index.endorsementsEnricher;
export import endorsementsOf = __index.endorsementsOf;
export import engagementEnricher = __index.engagementEnricher;
export import eventMetadata = __index.eventMetadata;
export import eventNormalizer = __index.eventNormalizer;
export import eventToCandidate = __index.eventToCandidate;
export import eventsSource = __index.eventsSource;
export import followAudience = __index.followAudience;
export import followSetsSource = __index.followSetsSource;
export import followingRecipe = __index.followingRecipe;
export import followingSource = __index.followingSource;
export import forYouRecipe = __index.forYouRecipe;
export import friendsScorer = __index.friendsScorer;
export import friendsSortRecipe = __index.friendsSortRecipe;
export import hashtagRecipe = __index.hashtagRecipe;
export import hashtags = __index.hashtags;
export import hashtagsSource = __index.hashtagsSource;
export import interestsRecipe = __index.interestsRecipe;
export import interestsSource = __index.interestsSource;
export import isAddressable = __index.isAddressable;
export import isReplaceable = __index.isReplaceable;
export import isUsableEvent = __index.isUsableEvent;
export import isValidPubkey = __index.isValidPubkey;
export import kindsFilter = __index.kindsFilter;
export import kindsSource = __index.kindsSource;
export import latestRecipe = __index.latestRecipe;
export import listRecipe = __index.listRecipe;
export import loadViewerState = __index.loadViewerState;
export import localFirstClient = __index.localFirstClient;
export import mediaFollowsSource = __index.mediaFollowsSource;
export import memoryEventStore = __index.memoryEventStore;
export import mergePrivateEntries = __index.mergePrivateEntries;
export import muteListFilter = __index.muteListFilter;
export import notRepliesFilter = __index.notRepliesFilter;
export import parseAddress = __index.parseAddress;
export import parseCurationSets = __index.parseCurationSets;
export import parseFollowSets = __index.parseFollowSets;
export import parseFollows = __index.parseFollows;
export import parseInterestSets = __index.parseInterestSets;
export import parseInterests = __index.parseInterests;
export import parseMediaFollows = __index.parseMediaFollows;
export import parseMuteList = __index.parseMuteList;
export import parseRelayList = __index.parseRelayList;
export import parseRelaySets = __index.parseRelaySets;
export import parseViewerState = __index.parseViewerState;
export import preferenceProfileFromViewerState = __index.preferenceProfileFromViewerState;
export import ratedSortRecipe = __index.ratedSortRecipe;
export import ratingsScorer = __index.ratingsScorer;
export import reactionsScorer = __index.reactionsScorer;
export import referencedAddresses = __index.referencedAddresses;
export import referencedEvents = __index.referencedEvents;
export import referencedPubkeys = __index.referencedPubkeys;
export import registerEndorsementProviders = __index.registerEndorsementProviders;
export import registerNostrProviders = __index.registerNostrProviders;
export import relaysForSet = __index.relaysForSet;
export import repliesScorer = __index.repliesScorer;
export import replyTarget = __index.replyTarget;
export import repostsScorer = __index.repostsScorer;
export import resolveEndorsements = __index.resolveEndorsements;
export import resolveLimit = __index.resolveLimit;
export import socialDistanceScorer = __index.socialDistanceScorer;
export import socialGraphEnricher = __index.socialGraphEnricher;
export import tagValue = __index.tagValue;
export import tagValues = __index.tagValues;
export import threadRoot = __index.threadRoot;
export import trendingRecipe = __index.trendingRecipe;
export import viewerPubkey = __index.viewerPubkey;
export import viewerRelays = __index.viewerRelays;
export import withEndorsements = __index.withEndorsements;
export import withNostrPreferences = __index.withNostrPreferences;
export import withNostrViewerState = __index.withNostrViewerState;
export import withTimeout = __index.withTimeout;
export import withViewerState = __index.withViewerState;
export import zapRequestMillisats = __index.zapRequestMillisats;
export import zapSats = __index.zapSats;
export import zapSender = __index.zapSender;
export import zapsScorer = __index.zapsScorer;
