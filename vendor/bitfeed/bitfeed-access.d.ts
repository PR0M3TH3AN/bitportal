/* BitFeed 0.5.0: type declarations for bitfeed-access.js (@bitfeed/access). MIT license. */
import * as __external0 from "./bitfeed.js";

declare namespace __lists {
  /**
   * Reading signed allow and block lists, in the formats BitGate defines
   * (`docs/governance-lists.md` in PR0M3TH3AN/bitgate) and held to BitGate's
   * own vectors (`vectors/`).
   *
   * Two formats:
   *
   * - **Application-wide lists**: kind 30078, `d` =
   *   `<namespace>:governance:<scope>:v1`, people as `p` tags and addressable
   *   things (worlds) as `a` coordinates. Read the way BitGate's
   *   `decodeContribution` and `readNamedList` read them.
   * - **Curation sets** (NIP-51 kind 30004, NSWP-08): a host's list of worlds,
   *   read as they are, as BitGate's `readCurationSet` and
   *   `resolveCurationSet` read them.
   *
   * Every list is read with the application's own signature check (`verify`).
   * There is no unverified mode: a check that returns anything but `true`
   * (a promise included) fails, and a list that cannot be verified counts for
   * nothing.
   *
   * Nothing here is Nostr transport. The application asks its relays for the
   * exact lists (`listFilters()` says which) and hands over whatever came back.
   */
  /** A Nostr event as relays give it. Nothing is trusted until checked. */
  export interface NostrEvent {
      id: string;
      pubkey: string;
      created_at: number;
      kind: number;
      tags: string[][];
      content: string;
      sig: string;
  }
  /**
   * A NIP-01 signature check: `true` when the event's id and signature are
   * valid. The application passes its own (BitPortal: `@nswp/core`'s
   * `verifyEvent`); this package carries no cryptography.
   */
  export type Verify = (event: NostrEvent) => boolean;
  /** The kind of an application-wide governance list (NIP-78 application data). */
  export const GOVERNANCE_KIND = 30078;
  /** The kind of a curation set (NIP-51, NSWP-08). */
  export const CURATION_SET_KIND = 30004;
  /** An NSWP world, the only entry a curation set of worlds holds by default. */
  export const WORLD_KIND = 37300;
  /** An NSWP item (NSWP-17), the entries of an item namespace's lists. */
  export const ITEM_KIND = 37303;
  /** The longest name an address list's entry may carry, in JavaScript string length (BitGate's WORLD_COORDINATE and ITEM_COORDINATE). */
  export const LIST_NAME_CHARS = 128;
  export const LIST_LIMITS: Readonly<{
      /** How far ahead of the reader's clock a copy may be dated, in seconds. */
      ahead: 600;
      /** NSWP-08: the most worlds a curation set gives; the rest are not read. */
      curationEntries: 200;
      curationTitleChars: 200;
      curationDescriptionChars: 1000;
      curationDChars: 128;
      /** The most bytes of UTF-8 an address's identifier may be (BitGate's subject grammar). */
      identifierBytes: 512;
  }>;
  /**
   * The scopes this package reads: people and addressable things (BitGate's
   * application-wide lists), and hashtags and words (BitGate's term lists,
   * docs/governance-lists.md "Hashtags and words").
   */
  export const ACCESS_SCOPES: readonly ["user-allow", "user-deny", "address-allow", "address-deny", "topic-allow", "topic-deny", "word-deny"];
  export type AccessScope = (typeof ACCESS_SCOPES)[number];
  /** Which tag a term list's entries are in. There is no `word-allow`. */
  export const TERM_SCOPES: Readonly<{
      readonly "topic-deny": "t";
      readonly "topic-allow": "t";
      readonly "word-deny": "word";
  }>;
  /** The longest an entry may be, in JavaScript string length, before lowercasing. */
  export const TERM_MAX_LENGTH: Readonly<{
      readonly t: 64;
      readonly word: 100;
  }>;
  /**
   * One term-list entry, as BitGate's `normalizeTerm` reads it: lowercased with
   * `toLowerCase` and nothing else rewritten (no trimming, no Unicode
   * normalization). Null, to be skipped and counted, when it is empty, longer
   * than its ceiling (64 for a hashtag, 100 for a word), or holds a control
   * character; a hashtag with whitespace or a leading `#`; a word with a space
   * at either end, a double space, or whitespace other than a space.
   */
  export function normalizeTerm(tag: "t" | "word", value: unknown): string | null;
  export const isHex64: (value: unknown) => value is string;
  /** The shape of a signed event: lowercase-hex id, pubkey and sig, integer kind and time, string tags. */
  export function isSignedShape(event: unknown): event is NostrEvent;
  /** Runs the application's check on a copy, so checking can never change what the caller holds. */
  export function checks(verify: Verify, event: NostrEvent): boolean;
  /** The newest event, a tie going to the smallest id (NIP-01). */
  export function newest<E extends {
      created_at: number;
      id: string;
  }>(events: readonly E[]): E | null;
  /** The `d` of an application-wide list. */
  export function governanceD(namespace: string, scope: AccessScope): string;
  export function isNamespace(value: unknown): value is string;
  /**
   * An address coordinate as a list entry: `<kind>:<64 lowercase hex>:<name>`.
   * The kind is read as a number (so `037300` is `37300`, as NSWP reads it). The
   * name is kept exactly, with no trimming: 1 to 512 bytes of UTF-8 with no
   * control character, colons allowed. Null for anything else.
   */
  export function cleanCoordinate(value: unknown): string | null;
  /**
   * An address list's entry of one kind, as BitGate reads its world and item
   * lists (`WORLD_COORDINATE`, `ITEM_COORDINATE`): exactly `<kind>:<64
   * lowercase hex>:<name>`, the name 1 to 128 characters with no control
   * character, kept exactly. A coordinate of another kind (an item on the world
   * list, a listing), a longer name, or anything else is null: skipped and
   * counted.
   */
  export function coordinateOfKind(kind: number): (value: unknown) => string | null;
  /** Why a list's chosen copy could not be read. */
  export type ListRefusal = "tag_mismatch" | "invalid";
  /** One list as resolved from what relays gave. */
  export type ListResult = {
      ok: true;
      /** The copy that is the list. */
      id: string;
      signer: string;
      createdAt: number;
      /** People (64 lowercase hex) or coordinates, each once, in the list's order. */
      entries: string[];
      /** Entries that were not one, skipped and counted. */
      skipped: number;
      /** Copies dated too far ahead, left out before choosing. */
      futureDated: string[];
      /** Structural warnings (curation sets: `too_many_worlds`, `value_too_long`). */
      warnings: string[];
  } | {
      ok: false;
      reason: "not_found";
      futureDated: string[];
  } | {
      ok: false;
      reason: ListRefusal;
      id: string;
      errors?: string[];
      futureDated: string[];
  };
  /**
   * Reads one application-wide list event's entries, as BitGate's
   * `decodeContribution` and `readNamedList` do (and `decodeTermList`, for
   * hashtags and words: only the scope's own tag is read, `t` or `word`). A `scope` tag that disagrees
   * with the `d` refuses the list. `p` entries must be 64 lowercase hex, `a`
   * entries a clean coordinate; anything else is skipped and counted, so one
   * bad entry never discards the rest.
   */
  export function readGovernanceEntries(event: NostrEvent, scope: AccessScope, cleanAddress?: (value: unknown) => string | null): {
      ok: true;
      entries: string[];
      skipped: number;
  } | {
      ok: false;
      reason: ListRefusal;
  };
  /**
   * One signer's application-wide list: the newest verified copy of
   * `<namespace>:governance:<scope>:v1` by `signer`. If that copy can't be
   * read, the list is unreadable; an older copy never stands in, because it was
   * replaced.
   */
  export function resolveGovernanceList(events: readonly unknown[], q: {
      namespace: string;
      scope: AccessScope;
      signer: string;
      verify: Verify;
      now: number;
      /**
       * How an `a` entry is read. Default `cleanCoordinate`, BitGate's general
       * grammar. A vocabulary with a stricter rule passes its own, as BitUnlock's
       * listing lists do (`30078` only, a name of at most 256 characters).
       */
      cleanAddress?: (value: unknown) => string | null;
  }): ListResult;
  /** A curation set read as NSWP-08 reads it. */
  export interface CurationSet {
      d: string;
      title: string;
      description: string;
      /** Coordinates of the entries of `addressKind`, each once, in the curator's order. */
      entries: string[];
      createdAt: number;
      pubkey?: string;
  }
  /**
   * The structural reader for a curation set, issue for issue with NSWP's own
   * (`packages/core/src/list.ts`) and BitGate's `parseCurationSet`: kind 30004
   * with a `d` (at most 128 characters); the first `title` and `description`
   * (cut at 200 and 1,000 characters, with a `value_too_long` warning); entries
   * are the `a` tags whose kind, read as a number, is `addressKind` and whose
   * name is not empty, each once, at most 200 (`too_many_worlds`). Anything else
   * on the list is passed over without complaint.
   */
  export function parseCurationSet(input: unknown, o?: {
      requireSigned?: boolean;
      addressKind?: number;
  }): {
      valid: boolean;
      errors: string[];
      warnings: string[];
      list: CurationSet | null;
  };
  /** One curation set, read for governance: its structure, then the application's signature check. */
  export function readCurationSet(event: unknown, o: {
      verify: Verify;
      addressKind?: number;
  }): {
      ok: true;
      id: string;
      list: CurationSet & {
          pubkey: string;
      };
      warnings: string[];
  } | {
      ok: false;
      reason: "no_verifier" | "invalid" | "bad_signature";
      errors?: string[];
  };
  /**
   * The current copy of the curation set `30004:<signer>:<d>`, chosen exactly
   * as NSWP-08 chooses it: candidates are kind-30004 events signed by that key,
   * with exactly one `d` equal to the list's, and a good signature; copies more
   * than 600 seconds ahead are left out first and named; the newest of the rest
   * (a tie to the smallest id) is read in full, and if it can't be, there is no
   * list.
   */
  export function resolveCurationSet(events: readonly unknown[], q: {
      signer: string;
      d: string;
      verify: Verify;
      now: number;
      addressKind?: number;
  }): ListResult;
}

declare namespace __mutes {
  import Verify = __lists.Verify;
  /** NIP-51: the mute list, one replaceable event per person. */
  export const MUTE_LIST_KIND = 10000;
  export interface ResolveMutesOptions {
      /** Whatever the application has: relays' answers for `{ kinds: [10000], authors: [viewer] }`, a cached copy. */
      events: readonly unknown[];
      /** The viewer, 64 lowercase hex. Only a list they signed counts. */
      viewer: string;
      /** The application's NIP-01 check. Required; there is no unverified mode. */
      verify: Verify;
      /** Unix seconds. Copies dated more than ten minutes ahead are left out. */
      now: number;
      /**
       * Private entries, already decrypted by the application with the viewer's
       * signer (NIP-51 keeps them in the encrypted `content`). Read exactly as
       * the public tags are. This package never decrypts anything.
       */
      privateTags?: readonly string[][];
  }
  export interface MuteSnapshot {
      v: 1;
      viewer: string;
      /** People, 64 lowercase hex, sorted. */
      people: string[];
      /** Hashtags, lowercased, sorted. */
      topics: string[];
      /** Words and phrases, lowercased, sorted. Matched as whole words. */
      words: string[];
      /** Event ids, sorted. A reply to a muted event is muted with it. */
      events: string[];
      /** `ok`, `empty`, or `not_found` (no copy, or every copy dated too far ahead). */
      status: "ok" | "empty" | "not_found";
      /** The copy that is the list. */
      id?: string;
      futureDated: string[];
      /** Entries that weren't one, skipped and counted. */
      skipped: number;
      hash: string;
  }
  /**
   * The viewer's mute list: the newest copy of kind 10000 signed by the viewer
   * whose signature checks out, leaving out copies dated more than ten minutes
   * ahead. `p` and `e` entries must be 64 lowercase hex; `t` and `word` entries
   * are read as BitGate reads term lists (lowercased; malformed ones skipped and
   * counted). Throws a `TypeError` without a verifier, a viewer key, or
   * whole-second time.
   */
  export function resolveMutes(options: ResolveMutesOptions): MuteSnapshot;
}

declare namespace __snapshot {
  import AccessScope = __lists.AccessScope;
  import Verify = __lists.Verify;
  /** The most operator keys a snapshot takes, as BitGate's root. */
  export const MAX_OPERATORS = 4;
  export interface ResolveAccessOptions {
      /** Whatever the application's relays returned for `listFilters()`, plus any signed copy it ships. */
      events: readonly unknown[];
      /**
       * The root: the keys whose lists count, 1 to 4, each 64 lowercase hex. Each
       * may allow and block. Put in every key the site vouches for, including the
       * key that signed a list the site ships with (BitPortal:
       * `[...INSTANCE.operators, bundle.curator]`, since instance.ts says that key
       * "counts as one of them").
       */
      operators: readonly string[];
      /** The lists' namespace: `<namespace>:governance:<scope>:v1`. BitPortal's is `bitportal`. */
      namespace: string;
      /**
       * The `d` of the operators' curation set of allowed worlds
       * (`30004:<operator>:<d>`, NSWP-08), read as it is. BitPortal's is
       * `bitportal`. Leave out to read none.
       */
      allowList?: string;
      /**
       * Further curation sets that are allow lists, each by its own coordinate
       * `30004:<signer>:<d>`, such as a starter set the site ships with
       * (BitPortal: `30004:<curator>:bitportal-starter-test`). Each signer must be
       * in `operators`. Pass the shipped copy in `events`: it is a candidate like
       * any other, so it stands until a newer verified copy replaces it (NSWP-08).
       */
      curationSets?: readonly string[];
      /**
       * The kind of address the namespace's address lists and the curation sets
       * hold. Default 37300 (an NSWP world). Entries of any other kind are
       * skipped and counted: an item on the world list blocks nothing (item
       * blocks belong on the item lists).
       */
      addressKind?: number;
      /**
       * The namespace of the item lists (BitGate's `bitportal.items`): items
       * allowed and blocked (`address-allow` / `address-deny`, items of kind
       * 37303 only) and item makers allowed and blocked (`user-allow` /
       * `user-deny`). Leave out to read none.
       */
      itemNamespace?: string;
      /** The application's NIP-01 signature check. Required; there is no unverified mode. */
      verify: Verify;
      /** The reader's clock, unix seconds. Required, so the snapshot is reproducible. */
      now: number;
  }
  /** Which list a status is about. */
  export type ListName = AccessScope | "curation-set";
  export interface ListStatus {
      list: ListName;
      /** The operator key the list is signed by. */
      signer: string;
      /** For a curation set, its `d`; for the others, the governance `d`. */
      d: string;
      /**
       * - `ok`: read, with entries.
       * - `empty`: read, naming nobody.
       * - `not_found`: no copy came back (or every copy was dated too far ahead).
       * - `unreadable`: the newest good copy was refused (`reason`). It counts for
       *   nothing, and an older copy is not used in its place.
       */
      status: "ok" | "empty" | "not_found" | "unreadable";
      reason?: string;
      /** The copy that is the list. */
      id?: string;
      entries: number;
      skipped: number;
      /** Copies dated more than ten minutes ahead, left out. Worth telling the operator. */
      futureDated: string[];
      warnings: string[];
  }
  export interface AccessSnapshot {
      v: 1;
      namespace: string;
      operators: string[];
      /** People: 64 lowercase hex, sorted. */
      people: {
          allow: string[];
          deny: string[];
      };
      /** Addressable things (worlds) by coordinate, sorted. */
      addresses: {
          allow: string[];
          deny: string[];
      };
      /** Hashtags, lowercased, sorted (term lists `topic-allow`, `topic-deny`). */
      topics: {
          allow: string[];
          deny: string[];
      };
      /** Words and phrases, lowercased, sorted (term list `word-deny`; there is no allow). */
      words: {
          deny: string[];
      };
      /**
       * The item lists (`itemNamespace`): items allowed and blocked, by
       * coordinate, and makers whose items are allowed and blocked, by key, sorted.
       * Empty when no item namespace was read.
       */
      items: {
          allow: string[];
          deny: string[];
          makersAllow: string[];
          makersDeny: string[];
      };
      /** One status per operator per list, so the page can say what was read and what wasn't. */
      lists: ListStatus[];
      /** `sha256:` and the hex sha256 of the canonical JSON (RFC 8785) of everything above, as core's `hashObject` gives it. */
      hash: string;
  }
  /** A curation set's coordinate, `30004:<64 lowercase hex>:<d>`, or null. The `d` is kept exactly. */
  export function parseListCoordinate(coordinate: unknown): {
      signer: string;
      d: string;
  } | null;
  /**
   * Reads every operator's lists and combines them.
   *
   * - Each operator's copy of each list is its own replaceable event; the
   *   newest verified copy per operator is that operator's list. Lists from
   *   different operators add up: every operator may allow and block.
   * - The allow list is the union of every readable allow list: each
   *   operator's `allowList` curation set, each operator's `address-allow`
   *   list, and every set in `curationSets`. A new list only adds; nothing
   *   replaces anything.
   * - A list that can't be verified, or can't be read, counts for nothing: a
   *   block list that can't be read blocks nobody, and an allow list that can't
   *   be read allows nobody. Both are named in `lists`, so the application can
   *   say so.
   * - Blocked beats allowed: that is applied when the snapshot is used, not
   *   here, so the snapshot keeps both sides as the lists say them.
   *
   * Throws a `TypeError` for a missing verifier, a bad namespace, operators
   * that aren't 1 to 4 keys, or a `now` that isn't whole seconds.
   */
  export function resolveAccess(options: ResolveAccessOptions): AccessSnapshot;
  /**
   * The relay filters that fetch exactly the lists `resolveAccess` reads: by the
   * operators' keys and the exact `d`s, never by anything about the viewer. An
   * application asks its relays for these and passes back what came.
   */
  export function listFilters(o: {
      operators: readonly string[];
      namespace: string;
      allowList?: string;
      curationSets?: readonly string[];
      itemNamespace?: string;
  }): Array<{
      kinds: number[];
      authors: string[];
      "#d": string[];
  }>;
}

declare namespace __filter {
  /**
   * `access.lists` and `access.mutes`: the operator's lists and the viewer's
   * mutes, applied to every candidate.
   *
   * Meant to run as *enforced* filters (`createBitFeed({ enforce })`), so they
   * run in every recipe and no shared recipe can lift them. `access.lists` reads
   * the operator's snapshot from `context.access` (`withAccess`); `access.mutes`
   * reads the viewer's from `context.mutes` (`withMutes`). Both compare only
   * what the candidate carries:
   *
   * - **Worlds and other addressable things** by coordinate, from the fields in
   *   `params.address` (default `address`, then `id` when the id is one).
   * - **People** by key, from `params.people` (default `author`, `pubkey`,
   *   `creator`), and the key inside each coordinate: a world's announcer is its
   *   author.
   * - **Hashtags** from `params.topics` (default `topics`, `hashtags`), each
   *   lowercased, matched exactly.
   * - **Words and phrases** in the text fields `params.text` (default `title`,
   *   `summary`, `description`, `content`), each field on its own, as whole
   *   words (matching.ts).
   * - **Events** (mutes only) by id, from `params.events` (default `id`, `root`,
   *   `replyTo`), so a muted thread's replies go with it.
   */
  import BitFeedCandidate = __external0.BitFeedCandidate;
  import Filter = __external0.Filter;
  /** The context key the operator's snapshot travels under. */
  export const ACCESS_CONTEXT_KEY = "access";
  /** The context key the viewer's mute snapshot travels under. */
  export const MUTES_CONTEXT_KEY = "mutes";
  /** The provider ids. */
  export const ACCESS_FILTER_ID = "access.lists";
  export const MUTES_FILTER_ID = "access.mutes";
  export const DEFAULT_ADDRESS_FIELDS: readonly string[];
  export const DEFAULT_PEOPLE_FIELDS: readonly string[];
  export const DEFAULT_TOPIC_FIELDS: readonly string[];
  export const DEFAULT_TEXT_FIELDS: readonly string[];
  export const DEFAULT_EVENT_FIELDS: readonly string[];
  /** What a candidate is, for the lists. */
  export interface AccessKeys {
      addresses: string[];
      people: string[];
      topics: string[];
      /** Each text field, prepared for word matching. */
      texts: string[];
      events: string[];
  }
  /** What a candidate carries that a list can name. */
  export function accessKeysOf(candidate: BitFeedCandidate, params?: {
      address?: unknown;
      people?: unknown;
      topics?: unknown;
      text?: unknown;
      events?: unknown;
  }): AccessKeys;
  /**
   * `access.lists`: in this order,
   * 1. A blocked world, person, hashtag or word is left out, and an item on
   *    items-blocked or by a maker on item-makers-blocked (or on the people
   *    block list). An operator's own things are never blocked by a people or
   *    an address list, items included: not the operator's key, and not a
   *    coordinate the operator authored.
   * 2. With `params.allowOnly`, only what an allow list names passes: the world
   *    itself or its author. An operator's own things always pass.
   *    Items (coordinates of kind 37303) answer to the item lists instead:
   *    with `params.curatedItems`, only an item on items-allowed, or one whose
   *    maker is on item-makers-allowed, passes (an operator's own items pass
   *    as allowed). `allowOnly` does not apply to items.
   * 3. With `params.topicsOnly`, only what carries a hashtag on a `topic-allow`
   *    list passes (BitGate's "strict feed"). An unreadable or missing
   *    `topic-allow` list allows nothing, as every allow list.
   * 4. Everything else passes.
   * With no snapshot in the context it throws, and an enforced filter that
   * throws leaves the candidate out: forgetting the lists must not lift them.
   */
  export const accessListsFilter: Filter;
  /**
   * `access.mutes`: what the viewer muted is left out, for them: a person (and
   * their worlds), a hashtag, a word or phrase as whole words, an event and its
   * replies. With no mute snapshot in the context nothing is muted, since a
   * viewer without a mute list is the normal case.
   */
  export const accessMutesFilter: Filter;
}

declare namespace __matching {
  /**
   * Matching hashtags and words, the way BitGate recommends every reader match
   * them (docs/governance-lists.md, "Hashtags and words"), pinned by BitFeed's
   * own vectors (`vectors/matching.json`).
   *
   * - **A hashtag** matches a candidate's own hashtags, each lowercased with
   *   `toLowerCase`, **exactly**. A hashtag only written in the text, with no
   *   tag, is not a hashtag.
   * - **A word or phrase** matches whole words only, never a bare substring, so
   *   `ass` never hides "class". The text is lowercased, every run of
   *   whitespace becomes one space, and both sides are put in Unicode NFC. The
   *   entry must have a boundary on each side: the start or end of the text, or
   *   a character that is not a letter, a combining mark or a digit in any
   *   script.
   */
  /** The text as words are matched in it: lowercased, whitespace collapsed to single spaces, NFC. */
  export function prepareText(text: string): string;
  /** Something that tells whether a word-list entry occurs as whole words in a prepared text. */
  export interface WordMatcher {
      test(preparedText: string): boolean;
  }
  /**
   * A matcher for one word-list entry (already lowercased, as the list reader
   * gives it). It looks for the entry literally, with `indexOf`, and accepts an
   * occurrence only with a boundary on each side: no regular expression is
   * built from list data. The same rule as BitGate's
   * `(?<![\p{L}\p{M}\p{N}])entry(?![\p{L}\p{M}\p{N}])`.
   */
  export function wordMatcher(entry: string): WordMatcher;
  /** Whether a word or phrase occurs in the text as whole words. */
  export function matchesWord(entry: string, text: string): boolean;
  /** A candidate's hashtags as matched: each lowercased with `toLowerCase`, nothing else changed. */
  export function prepareHashtags(hashtags: readonly string[]): string[];
}

declare namespace __index {
  /**
   * @bitfeed/access — an operator's signed allow and block lists, read,
   * checked, and applied in every recipe.
   *
   *   const access = resolveAccess({ events, operators, namespace: "bitportal",
   *                                  allowList: "bitportal", verify, now });
   *   registerAccessProviders(registry);
   *   const feed = createBitFeed({ registry, enforce: accessEnforce({ allowOnly: true }) });
   *   await feed.compose({ recipe, candidates, context: withAccess({ now }, access) });
   *
   * See docs/access.md.
   */
  import BitFeedContext = __external0.BitFeedContext;
  import EnforceOptions = __external0.EnforceOptions;
  import ProviderRegistry = __external0.ProviderRegistry;
  import MuteSnapshot = __mutes.MuteSnapshot;
  import AccessSnapshot = __snapshot.AccessSnapshot;
  export import ACCESS_SCOPES = __lists.ACCESS_SCOPES;
  export import CURATION_SET_KIND = __lists.CURATION_SET_KIND;
  export import GOVERNANCE_KIND = __lists.GOVERNANCE_KIND;
  export import ITEM_KIND = __lists.ITEM_KIND;
  export import LIST_LIMITS = __lists.LIST_LIMITS;
  export import TERM_MAX_LENGTH = __lists.TERM_MAX_LENGTH;
  export import TERM_SCOPES = __lists.TERM_SCOPES;
  export import WORLD_KIND = __lists.WORLD_KIND;
  export import cleanCoordinate = __lists.cleanCoordinate;
  export import governanceD = __lists.governanceD;
  export import isHex64 = __lists.isHex64;
  export import isSignedShape = __lists.isSignedShape;
  export import newest = __lists.newest;
  export import normalizeTerm = __lists.normalizeTerm;
  export import parseCurationSet = __lists.parseCurationSet;
  export import readCurationSet = __lists.readCurationSet;
  export import readGovernanceEntries = __lists.readGovernanceEntries;
  export import resolveCurationSet = __lists.resolveCurationSet;
  export import resolveGovernanceList = __lists.resolveGovernanceList;
  export import AccessScope = __lists.AccessScope;
  export import CurationSet = __lists.CurationSet;
  export import ListRefusal = __lists.ListRefusal;
  export import ListResult = __lists.ListResult;
  export import NostrEvent = __lists.NostrEvent;
  export import Verify = __lists.Verify;
  export import MAX_OPERATORS = __snapshot.MAX_OPERATORS;
  export import listFilters = __snapshot.listFilters;
  export import parseListCoordinate = __snapshot.parseListCoordinate;
  export import resolveAccess = __snapshot.resolveAccess;
  export import AccessSnapshot = __snapshot.AccessSnapshot;
  export import ListName = __snapshot.ListName;
  export import ListStatus = __snapshot.ListStatus;
  export import ResolveAccessOptions = __snapshot.ResolveAccessOptions;
  export import ACCESS_CONTEXT_KEY = __filter.ACCESS_CONTEXT_KEY;
  export import ACCESS_FILTER_ID = __filter.ACCESS_FILTER_ID;
  export import DEFAULT_ADDRESS_FIELDS = __filter.DEFAULT_ADDRESS_FIELDS;
  export import DEFAULT_EVENT_FIELDS = __filter.DEFAULT_EVENT_FIELDS;
  export import DEFAULT_PEOPLE_FIELDS = __filter.DEFAULT_PEOPLE_FIELDS;
  export import DEFAULT_TEXT_FIELDS = __filter.DEFAULT_TEXT_FIELDS;
  export import DEFAULT_TOPIC_FIELDS = __filter.DEFAULT_TOPIC_FIELDS;
  export import MUTES_CONTEXT_KEY = __filter.MUTES_CONTEXT_KEY;
  export import MUTES_FILTER_ID = __filter.MUTES_FILTER_ID;
  export import accessKeysOf = __filter.accessKeysOf;
  export import accessListsFilter = __filter.accessListsFilter;
  export import accessMutesFilter = __filter.accessMutesFilter;
  export import AccessKeys = __filter.AccessKeys;
  export import matchesWord = __matching.matchesWord;
  export import prepareHashtags = __matching.prepareHashtags;
  export import prepareText = __matching.prepareText;
  export import wordMatcher = __matching.wordMatcher;
  export import WordMatcher = __matching.WordMatcher;
  export import MUTE_LIST_KIND = __mutes.MUTE_LIST_KIND;
  export import resolveMutes = __mutes.resolveMutes;
  export import MuteSnapshot = __mutes.MuteSnapshot;
  export import ResolveMutesOptions = __mutes.ResolveMutesOptions;
  /** Registers `access.lists` and `access.mutes`. Nothing registers implicitly. */
  export function registerAccessProviders(registry: ProviderRegistry): ProviderRegistry;
  export interface AccessEnforceOptions {
      /** Only what an operator's allow list names passes (BitPortal's `allowListOnly`). Default false. */
      allowOnly?: boolean;
      /** Candidate fields holding a coordinate. Default `["address", "id"]`. */
      address?: string[];
      /** Candidate fields holding a person's key. Default `["author", "pubkey", "creator"]`. */
      people?: string[];
      /**
       * Only what carries a hashtag on a `topic-allow` list passes (BitGate's
       * "strict feed"). Default false.
       */
      topicsOnly?: boolean;
      /**
       * Items are curated: an item (kind 37303) passes only if it is on
       * items-allowed or its maker on item-makers-allowed (BitGate's
       * `item-shown-curated`). Default false: items show unless blocked.
       * `allowOnly` never applies to items.
       */
      curatedItems?: boolean;
      /** Candidate fields holding hashtags. Default `["topics", "hashtags"]`. */
      topics?: string[];
      /** Candidate text fields words are matched in, each on its own. Default `["title", "summary", "description", "content"]`. */
      text?: string[];
      /**
       * Also enforce the viewer's own mute list (`access.mutes`, read from
       * `context.mutes`; see `withMutes`). Default false.
       */
      mutes?: boolean;
      /** Candidate fields holding event ids, for mutes. Default `["id", "root", "replyTo"]`. */
      events?: string[];
  }
  /**
   * The `enforce` option that applies the lists in every composition. One
   * engine per mode: an allow-only feed and a feed of strangers' worlds (blocks
   * only) are two engines, which are cheap to build.
   */
  export function accessEnforce(options?: AccessEnforceOptions): EnforceOptions;
  /** The context with the viewer's mutes where `access.mutes` reads them. */
  export function withMutes<C extends BitFeedContext>(context: C, mutes: MuteSnapshot): C & {
      mutes: MuteSnapshot;
  };
  /** The context with the snapshot where `access.lists` reads it. */
  export function withAccess<C extends BitFeedContext>(context: C, snapshot: AccessSnapshot): C & {
      access: AccessSnapshot;
  };
}

export import ACCESS_CONTEXT_KEY = __index.ACCESS_CONTEXT_KEY;
export import ACCESS_FILTER_ID = __index.ACCESS_FILTER_ID;
export import ACCESS_SCOPES = __index.ACCESS_SCOPES;
export import AccessEnforceOptions = __index.AccessEnforceOptions;
export import AccessKeys = __index.AccessKeys;
export import AccessScope = __index.AccessScope;
export import AccessSnapshot = __index.AccessSnapshot;
export import CURATION_SET_KIND = __index.CURATION_SET_KIND;
export import CurationSet = __index.CurationSet;
export import DEFAULT_ADDRESS_FIELDS = __index.DEFAULT_ADDRESS_FIELDS;
export import DEFAULT_EVENT_FIELDS = __index.DEFAULT_EVENT_FIELDS;
export import DEFAULT_PEOPLE_FIELDS = __index.DEFAULT_PEOPLE_FIELDS;
export import DEFAULT_TEXT_FIELDS = __index.DEFAULT_TEXT_FIELDS;
export import DEFAULT_TOPIC_FIELDS = __index.DEFAULT_TOPIC_FIELDS;
export import GOVERNANCE_KIND = __index.GOVERNANCE_KIND;
export import ITEM_KIND = __index.ITEM_KIND;
export import LIST_LIMITS = __index.LIST_LIMITS;
export import ListName = __index.ListName;
export import ListRefusal = __index.ListRefusal;
export import ListResult = __index.ListResult;
export import ListStatus = __index.ListStatus;
export import MAX_OPERATORS = __index.MAX_OPERATORS;
export import MUTES_CONTEXT_KEY = __index.MUTES_CONTEXT_KEY;
export import MUTES_FILTER_ID = __index.MUTES_FILTER_ID;
export import MUTE_LIST_KIND = __index.MUTE_LIST_KIND;
export import MuteSnapshot = __index.MuteSnapshot;
export import NostrEvent = __index.NostrEvent;
export import ResolveAccessOptions = __index.ResolveAccessOptions;
export import ResolveMutesOptions = __index.ResolveMutesOptions;
export import TERM_MAX_LENGTH = __index.TERM_MAX_LENGTH;
export import TERM_SCOPES = __index.TERM_SCOPES;
export import Verify = __index.Verify;
export import WORLD_KIND = __index.WORLD_KIND;
export import WordMatcher = __index.WordMatcher;
export import accessEnforce = __index.accessEnforce;
export import accessKeysOf = __index.accessKeysOf;
export import accessListsFilter = __index.accessListsFilter;
export import accessMutesFilter = __index.accessMutesFilter;
export import cleanCoordinate = __index.cleanCoordinate;
export import governanceD = __index.governanceD;
export import isHex64 = __index.isHex64;
export import isSignedShape = __index.isSignedShape;
export import listFilters = __index.listFilters;
export import matchesWord = __index.matchesWord;
export import newest = __index.newest;
export import normalizeTerm = __index.normalizeTerm;
export import parseCurationSet = __index.parseCurationSet;
export import parseListCoordinate = __index.parseListCoordinate;
export import prepareHashtags = __index.prepareHashtags;
export import prepareText = __index.prepareText;
export import readCurationSet = __index.readCurationSet;
export import readGovernanceEntries = __index.readGovernanceEntries;
export import registerAccessProviders = __index.registerAccessProviders;
export import resolveAccess = __index.resolveAccess;
export import resolveCurationSet = __index.resolveCurationSet;
export import resolveGovernanceList = __index.resolveGovernanceList;
export import resolveMutes = __index.resolveMutes;
export import withAccess = __index.withAccess;
export import withMutes = __index.withMutes;
export import wordMatcher = __index.wordMatcher;
