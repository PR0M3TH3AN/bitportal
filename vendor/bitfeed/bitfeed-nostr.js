/* BitFeed 0.12.0: @bitfeed/nostr, single-file browser build. MIT license.
 * Imports the engine from ./bitfeed.js, which must sit beside it.
 * https://github.com/PR0M3TH3AN/bitfeed */

// ../nostr/src/kinds.ts
var KIND_METADATA = 0;
var KIND_TEXT_NOTE = 1;
var KIND_CONTACTS = 3;
var KIND_REPOST = 6;
var KIND_REACTION = 7;
var KIND_GENERIC_REPOST = 16;
var KIND_LONG_FORM = 30023;
var KIND_ZAP_REQUEST = 9734;
var KIND_ZAP_RECEIPT = 9735;
var KIND_MUTE_LIST = 1e4;
var KIND_PINNED_NOTES = 10001;
var KIND_RELAY_LIST = 10002;
var KIND_BOOKMARKS = 10003;
var KIND_INTERESTS = 10015;
var KIND_MEDIA_FOLLOWS = 10020;
var KIND_FOLLOW_SET = 3e4;
var KIND_RELAY_SET = 30002;
var KIND_CURATION_SET = 30004;
var KIND_VIDEO_CURATION_SET = 30005;
var KIND_INTEREST_SET = 30015;
var VIEWER_STATE_KINDS = [
  KIND_CONTACTS,
  KIND_MUTE_LIST,
  KIND_RELAY_LIST,
  KIND_BOOKMARKS,
  KIND_INTERESTS,
  KIND_MEDIA_FOLLOWS
];
function isReplaceable(kind) {
  return kind === 0 || kind === 3 || kind >= 1e4 && kind < 2e4;
}
function isAddressable(kind) {
  return kind >= 3e4 && kind < 4e4;
}

// ../nostr/src/tags.ts
function tagValues(event, name) {
  const out = [];
  for (const tag of event.tags) {
    if (!Array.isArray(tag)) continue;
    if (tag[0] !== name) continue;
    const value = tag[1];
    if (typeof value === "string" && value.length > 0) out.push(value);
  }
  return out;
}
function tagValue(event, name) {
  return tagValues(event, name)[0] ?? null;
}
function dTag(event) {
  return tagValue(event, "d");
}
function hashtags(event) {
  const seen = /* @__PURE__ */ new Set();
  for (const value of tagValues(event, "t")) seen.add(value.toLowerCase());
  return [...seen];
}
function referencedEvents(event) {
  return tagValues(event, "e");
}
function referencedPubkeys(event) {
  return tagValues(event, "p");
}
function referencedAddresses(event) {
  return tagValues(event, "a");
}
function replyTarget(event) {
  let lastUnmarked = null;
  for (const tag of event.tags) {
    if (!Array.isArray(tag) || tag[0] !== "e") continue;
    const id = tag[1];
    if (typeof id !== "string" || id.length === 0) continue;
    const marker = tag[3];
    if (marker === "reply") return id;
    if (marker === void 0 || marker === "") lastUnmarked = id;
  }
  return lastUnmarked;
}
function threadRoot(event) {
  for (const tag of event.tags) {
    if (!Array.isArray(tag) || tag[0] !== "e") continue;
    if (tag[3] === "root" && typeof tag[1] === "string") return tag[1];
  }
  return referencedEvents(event)[0] ?? null;
}
function addressOf(event) {
  const identifier = dTag(event);
  if (identifier === null) return null;
  return `${event.kind}:${event.pubkey}:${identifier}`;
}
function parseAddress(address) {
  const parts = address.split(":");
  if (parts.length < 3) return null;
  const kind = Number(parts[0]);
  const pubkey = parts[1];
  if (!Number.isInteger(kind) || typeof pubkey !== "string" || pubkey.length === 0) return null;
  return { kind, pubkey, identifier: parts.slice(2).join(":") };
}
function dedupeEvents(events) {
  const byKey = /* @__PURE__ */ new Map();
  for (const event of events) {
    const replaceable = event.kind === 0 || event.kind === 3 || event.kind >= 1e4 && event.kind < 2e4;
    const addressable = event.kind >= 3e4 && event.kind < 4e4;
    const key = addressable ? `${event.kind}:${event.pubkey}:${dTag(event) ?? ""}` : replaceable ? `${event.kind}:${event.pubkey}` : `id:${event.id}`;
    const existing = byKey.get(key);
    if (existing === void 0) {
      byKey.set(key, event);
      continue;
    }
    if (event.created_at > existing.created_at) byKey.set(key, event);
    else if (event.created_at === existing.created_at && event.id < existing.id) {
      byKey.set(key, event);
    }
  }
  return [...byKey.values()];
}

// ../nostr/src/normalize.ts
function eventMetadata(event) {
  const tags = hashtags(event);
  const reply = replyTarget(event);
  return {
    createdAt: event.created_at,
    creator: event.pubkey,
    topics: tags,
    kind: event.kind,
    author: event.pubkey,
    hashtags: tags,
    mentions: referencedPubkeys(event),
    replyTo: reply,
    root: threadRoot(event),
    address: addressOf(event),
    isReply: reply !== null
  };
}
function eventToCandidate(event) {
  return {
    id: event.id,
    type: `nostr:${event.kind}`,
    value: event,
    metadata: eventMetadata(event)
  };
}
function isUsableEvent(value) {
  if (typeof value !== "object" || value === null) return false;
  const event = value;
  return typeof event.id === "string" && event.id.length > 0 && typeof event.pubkey === "string" && typeof event.created_at === "number" && Number.isFinite(event.created_at) && typeof event.kind === "number" && Array.isArray(event.tags) && typeof event.content === "string";
}
var eventNormalizer = {
  id: "nostr.event",
  normalize(input) {
    if (!isUsableEvent(input)) return null;
    return eventToCandidate(input);
  }
};

// ../nostr/src/viewer.ts
var HEX_64 = /^[0-9a-f]{64}$/;
function normalizePubkey(value) {
  if (typeof value !== "string") return null;
  const lower = value.trim().toLowerCase();
  return HEX_64.test(lower) ? lower : null;
}
function viewerPubkey(context) {
  const viewer = context.viewer;
  if (viewer === void 0 || viewer === null) return null;
  const direct = normalizePubkey(viewer);
  if (direct !== null) return direct;
  if (typeof viewer === "object") {
    const record = viewer;
    return normalizePubkey(record.pubkey) ?? normalizePubkey(record.publicKey);
  }
  return null;
}
function viewerRelays(context) {
  const viewer = context.viewer;
  if (typeof viewer !== "object" || viewer === null) return [];
  const relays = viewer.relays;
  return Array.isArray(relays) ? relays.filter((relay) => typeof relay === "string") : [];
}
function isValidPubkey(value) {
  return HEX_64.test(value.toLowerCase());
}
function stringList(value, lower) {
  if (!Array.isArray(value)) return void 0;
  const out = /* @__PURE__ */ new Set();
  for (const entry of value) {
    if (typeof entry !== "string") continue;
    const trimmed = entry.trim();
    if (trimmed === "") continue;
    out.add(lower ? trimmed.toLowerCase() : trimmed);
  }
  return [...out];
}
function givenViewerLists(context) {
  const viewer = context.viewer;
  if (typeof viewer !== "object" || viewer === null || Array.isArray(viewer)) return { mutes: {} };
  const record = viewer;
  const given = { mutes: {} };
  const follows = stringList(record.follows, true);
  if (follows !== void 0) given.follows = follows;
  const interests = stringList(record.interests, true);
  if (interests !== void 0) given.interests = interests;
  const mutes = record.mutes;
  if (typeof mutes === "object" && mutes !== null && !Array.isArray(mutes)) {
    const parts = mutes;
    const pubkeys = stringList(parts.pubkeys, true);
    if (pubkeys !== void 0) given.mutes.pubkeys = pubkeys;
    const hashtags2 = stringList(parts.hashtags, true);
    if (hashtags2 !== void 0) given.mutes.hashtags = hashtags2;
    const events = stringList(parts.events, true);
    if (events !== void 0) given.mutes.events = events;
    const words = stringList(parts.words, true);
    if (words !== void 0) given.mutes.words = words;
  }
  return given;
}

// ../nostr/src/lists/parse.ts
function parseFollows(event) {
  if (event === null || event.kind !== KIND_CONTACTS) return [];
  return [...new Set(referencedPubkeys(event))];
}
function parseMediaFollows(event) {
  if (event === null || event.kind !== KIND_MEDIA_FOLLOWS) return [];
  return [...new Set(referencedPubkeys(event))];
}
function parseMuteList(event) {
  if (event === null || event.kind !== KIND_MUTE_LIST) {
    return { pubkeys: [], hashtags: [], events: [], words: [] };
  }
  return {
    pubkeys: [...new Set(referencedPubkeys(event))],
    hashtags: [...new Set(tagValues(event, "t").map((value) => value.toLowerCase()))],
    events: [...new Set(referencedEvents(event))],
    words: [...new Set(tagValues(event, "word").map((value) => value.toLowerCase()))]
  };
}
function parseInterests(event) {
  if (event === null || event.kind !== KIND_INTERESTS) return { hashtags: [], setAddresses: [] };
  return {
    hashtags: [...new Set(tagValues(event, "t").map((value) => value.toLowerCase()))],
    setAddresses: [...new Set(referencedAddresses(event))]
  };
}
function parseInterestSets(events) {
  const out = /* @__PURE__ */ new Map();
  for (const event of events) {
    if (event.kind !== KIND_INTEREST_SET) continue;
    const identifier = dTag(event);
    if (identifier === null) continue;
    out.set(identifier, [...new Set(tagValues(event, "t").map((value) => value.toLowerCase()))]);
  }
  return out;
}
function parseFollowSets(events) {
  const out = /* @__PURE__ */ new Map();
  for (const event of events) {
    if (event.kind !== KIND_FOLLOW_SET) continue;
    const identifier = dTag(event);
    if (identifier === null) continue;
    out.set(identifier, [...new Set(referencedPubkeys(event))]);
  }
  return out;
}
function parseCurationSets(events) {
  const out = /* @__PURE__ */ new Map();
  for (const event of events) {
    if (event.kind !== KIND_CURATION_SET && event.kind !== KIND_VIDEO_CURATION_SET) continue;
    const identifier = dTag(event);
    if (identifier === null) continue;
    out.set(identifier, {
      identifier,
      title: tagValues(event, "title")[0] ?? null,
      events: [...new Set(referencedEvents(event))],
      addresses: [...new Set(referencedAddresses(event))]
    });
  }
  return out;
}
function parseRelayList(event) {
  if (event === null || event.kind !== KIND_RELAY_LIST) return { read: [], write: [] };
  const read = /* @__PURE__ */ new Set();
  const write = /* @__PURE__ */ new Set();
  for (const tag of event.tags) {
    if (!Array.isArray(tag) || tag[0] !== "r") continue;
    const url = tag[1];
    if (typeof url !== "string" || url.length === 0) continue;
    const marker = tag[2];
    if (marker === "read") read.add(url);
    else if (marker === "write") write.add(url);
    else {
      read.add(url);
      write.add(url);
    }
  }
  return { read: [...read], write: [...write] };
}
function parseRelaySets(events) {
  const out = /* @__PURE__ */ new Map();
  for (const event of events) {
    if (event.kind !== KIND_RELAY_SET) continue;
    const identifier = dTag(event);
    if (identifier === null) continue;
    out.set(identifier, [...new Set(tagValues(event, "relay"))]);
  }
  return out;
}
function mergePrivateEntries(publicValues, privateTags) {
  const merged = new Set(publicValues);
  for (const tag of privateTags) {
    const value = tag[1];
    if (typeof value === "string" && value.length > 0) merged.add(value);
  }
  return [...merged];
}

// ../nostr/src/lists/loader.ts
function emptyViewerState(pubkey) {
  return {
    pubkey,
    follows: [],
    mediaFollows: [],
    mutes: { pubkeys: [], hashtags: [], events: [], words: [] },
    interests: [],
    interestSetAddresses: [],
    interestSets: /* @__PURE__ */ new Map(),
    followSets: /* @__PURE__ */ new Map(),
    curationSets: /* @__PURE__ */ new Map(),
    relays: { read: [], write: [] },
    relaySets: /* @__PURE__ */ new Map()
  };
}
function newest(events, kind) {
  let best = null;
  for (const event of events) {
    if (event.kind !== kind) continue;
    if (best === null || event.created_at > best.created_at) best = event;
  }
  return best;
}
async function loadViewerState(options) {
  return loadViewerStateWithout(options, []);
}
var VIEWER_KINDS = [
  KIND_CONTACTS,
  KIND_MUTE_LIST,
  KIND_RELAY_LIST,
  KIND_INTERESTS,
  KIND_MEDIA_FOLLOWS,
  KIND_FOLLOW_SET,
  KIND_INTEREST_SET,
  KIND_RELAY_SET,
  KIND_CURATION_SET,
  KIND_VIDEO_CURATION_SET
];
async function loadViewerStateWithout(options, skip) {
  const { client, pubkey, cache, ttl = 300 } = options;
  const skipped = [...new Set(skip)].filter((kind) => VIEWER_KINDS.includes(kind)).sort((x, y) => x - y);
  const kinds = VIEWER_KINDS.filter((kind) => !skipped.includes(kind));
  const cacheKey = skipped.length === 0 ? `bitfeed:nostr:viewer:${pubkey}` : `bitfeed:nostr:viewer:${pubkey}:without:${skipped.join(",")}`;
  if (cache !== void 0) {
    const cached = await cache.get(cacheKey);
    if (cached !== void 0 && Array.isArray(cached.events)) {
      return parseViewerState(pubkey, cached.events);
    }
  }
  let events;
  try {
    events = await client.query(
      [
        {
          authors: [pubkey],
          kinds
        }
      ],
      {
        ...options.relays !== void 0 ? { relays: options.relays } : {},
        ...options.signal !== void 0 ? { signal: options.signal } : {}
      }
    );
  } catch {
    return emptyViewerState(pubkey);
  }
  const deduped = dedupeEvents(events);
  if (cache !== void 0 && deduped.length > 0) {
    await cache.set(cacheKey, { events: deduped }, ttl);
  }
  return parseViewerState(pubkey, deduped);
}
function parseViewerState(pubkey, events) {
  const interests = parseInterests(newest(events, KIND_INTERESTS));
  return {
    pubkey,
    follows: parseFollows(newest(events, KIND_CONTACTS)),
    mediaFollows: parseMediaFollows(newest(events, KIND_MEDIA_FOLLOWS)),
    mutes: parseMuteList(newest(events, KIND_MUTE_LIST)),
    interests: interests.hashtags,
    interestSetAddresses: interests.setAddresses,
    interestSets: parseInterestSets(events),
    followSets: parseFollowSets(events),
    curationSets: parseCurationSets(events),
    relays: parseRelayList(newest(events, KIND_RELAY_LIST)),
    relaySets: parseRelaySets(events)
  };
}
function allInterestHashtags(state) {
  const out = new Set(state.interests);
  for (const tags of state.interestSets.values()) {
    for (const tag of tags) out.add(tag);
  }
  return [...out];
}
function followAudience(state, preferMedia) {
  if (preferMedia && state.mediaFollows.length > 0) return state.mediaFollows;
  return state.follows;
}
function relaysForSet(state, name) {
  if (name !== void 0) {
    const set = state.relaySets.get(name);
    if (set !== void 0 && set.length > 0) return set;
  }
  return state.relays.read;
}

// ../nostr/src/adapter.ts
var VIEWER_STATE_KEY = "nostr:viewerState";
function prefetchedState(context, pubkey) {
  const value = context.metadata?.[VIEWER_STATE_KEY];
  if (typeof value !== "object" || value === null) return null;
  const state = value;
  return state.pubkey === pubkey ? state : null;
}
function withViewerState(context, state) {
  return {
    ...context,
    metadata: { ...context.metadata, [VIEWER_STATE_KEY]: state }
  };
}
function givenKinds(given) {
  const kinds = [];
  if (given.follows !== void 0) kinds.push(KIND_CONTACTS);
  if (given.interests !== void 0) kinds.push(KIND_INTERESTS);
  const { pubkeys, hashtags: hashtags2, events, words } = given.mutes;
  if (pubkeys !== void 0 && hashtags2 !== void 0 && events !== void 0 && words !== void 0) {
    kinds.push(KIND_MUTE_LIST);
  }
  return kinds;
}
function withGivenLists(state, given) {
  return {
    ...state,
    follows: given.follows ?? state.follows,
    interests: given.interests ?? state.interests,
    mutes: {
      pubkeys: given.mutes.pubkeys ?? state.mutes.pubkeys,
      hashtags: given.mutes.hashtags ?? state.mutes.hashtags,
      events: given.mutes.events ?? state.mutes.events,
      words: given.mutes.words ?? state.mutes.words
    }
  };
}
function createAdapter(options) {
  const perRun = /* @__PURE__ */ new WeakMap();
  const relaysFor2 = (context) => {
    const fromViewer = viewerRelays(context);
    if (fromViewer.length > 0) return fromViewer;
    return options.relays ?? [];
  };
  return {
    options,
    relaysFor: relaysFor2,
    async viewerState(context) {
      const pubkey = viewerPubkey(context);
      const given = givenViewerLists(context);
      if (pubkey === null) return withGivenLists(emptyViewerState(""), given);
      const prefetched = prefetchedState(context, pubkey);
      if (prefetched !== null) return withGivenLists(prefetched, given);
      const key = context;
      const existing = perRun.get(key);
      if (existing !== void 0) return existing;
      const relays = relaysFor2(context);
      const pending = loadViewerStateWithout(
        {
          client: options.client,
          pubkey,
          ...relays.length > 0 ? { relays } : {},
          ...options.cache !== void 0 ? { cache: options.cache } : {},
          ...options.viewerStateTtl !== void 0 ? { ttl: options.viewerStateTtl } : {}
        },
        givenKinds(given)
      ).then((state) => withGivenLists(state, given));
      perRun.set(key, pending);
      return pending;
    },
    async query(filters, context, relays) {
      const target = relays ?? relaysFor2(context);
      const queryOptions = target.length > 0 ? { relays: target } : {};
      return options.client.query(filters, queryOptions);
    }
  };
}
function resolveLimit(requested, options) {
  return requested ?? options.limit ?? 200;
}

// ../nostr/src/curators.ts
var MAX_CURATORS = 50;
var HEX_642 = /^[0-9a-f]{64}$/;
var CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
function polymod(values) {
  const generators = [996825010, 642813549, 513874426, 1027748829, 705979059];
  let chk = 1;
  for (const value of values) {
    const top = chk >>> 25;
    chk = (chk & 33554431) << 5 ^ value;
    for (let i = 0; i < 5; i += 1) if ((top >>> i & 1) === 1) chk ^= generators[i];
  }
  return chk >>> 0;
}
function npubToHex(value) {
  const text = value.trim();
  if (text !== text.toLowerCase() && text !== text.toUpperCase()) return null;
  const lower = text.toLowerCase();
  if (!lower.startsWith("npub1") || lower.length !== 63) return null;
  const words = [];
  for (const char of lower.slice(5)) {
    const word = CHARSET.indexOf(char);
    if (word === -1) return null;
    words.push(word);
  }
  const hrp = [..."npub"].map((c) => c.charCodeAt(0));
  const expanded = [...hrp.map((c) => c >>> 5), 0, ...hrp.map((c) => c & 31)];
  if (polymod([...expanded, ...words]) !== 1) return null;
  const data = words.slice(0, -6);
  const bytes = [];
  let acc = 0;
  let bits = 0;
  for (const word of data) {
    acc = acc << 5 | word;
    bits += 5;
    while (bits >= 8) {
      bits -= 8;
      bytes.push(acc >>> bits & 255);
    }
  }
  if (bytes.length !== 32 || bits >= 5 || (acc & (1 << bits) - 1) !== 0) return null;
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
}
function normalizeCurators(value, path = "curators") {
  const entries = typeof value === "string" ? [value] : Array.isArray(value) ? value : null;
  if (entries === null) return { curators: [], issues: [`${path} must be an array of hex keys or npubs`] };
  const issues = [];
  const curators = [];
  entries.forEach((entry, index) => {
    const hex = typeof entry !== "string" ? null : HEX_642.test(entry.trim().toLowerCase()) ? entry.trim().toLowerCase() : npubToHex(entry);
    if (hex === null) {
      issues.push(`${path}[${index}] is not a 64-character hex key or an npub`);
      return;
    }
    if (!curators.includes(hex)) curators.push(hex);
  });
  if (curators.length > MAX_CURATORS) {
    issues.push(`${path} names ${curators.length} curators; at most ${MAX_CURATORS} are read`);
  }
  return { curators, issues };
}

// ../nostr/src/params.ts
function stringArrayParam(params, key) {
  const value = params[key];
  if (typeof value === "string") return value.length > 0 ? [value] : [];
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === "string" && item.length > 0);
}
function numberArrayParam(params, key) {
  const value = params[key];
  if (typeof value === "number" && Number.isFinite(value)) return [value];
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === "number" && Number.isFinite(item));
}
function booleanParam(params, key, fallback) {
  const value = params[key];
  return typeof value === "boolean" ? value : fallback;
}
function intParam(params, key, fallback) {
  const value = params[key];
  return typeof value === "number" && Number.isFinite(value) ? Math.floor(value) : fallback;
}
function stringParam(params, key, fallback) {
  const value = params[key];
  return typeof value === "string" && value.length > 0 ? value : fallback;
}
function hashtagParam(params, key) {
  return [...new Set(stringArrayParam(params, key).map((tag) => tag.replace(/^#/, "").toLowerCase()))];
}

// ../nostr/src/sources/index.ts
var AUTHOR_CHUNK = 250;
function chunk(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
function toCandidates(events, limit) {
  return dedupeEvents(events.filter(isUsableEvent)).sort((a, b) => b.created_at - a.created_at).slice(0, limit).map(eventToCandidate);
}
function baseFilter(params) {
  const kinds = numberArrayParam(params, "kinds");
  const since = params.since;
  const until = params.until;
  return {
    kinds: kinds.length > 0 ? kinds : [KIND_TEXT_NOTE],
    ...typeof since === "number" ? { since } : {},
    ...typeof until === "number" ? { until } : {}
  };
}
function applyHashtagLogic(events, all, not) {
  if (all.length === 0 && not.length === 0) return [...events];
  return events.filter((event) => {
    const tags = new Set(hashtags(event));
    if (all.length > 0 && !all.every((tag) => tags.has(tag))) return false;
    if (not.length > 0 && not.some((tag) => tags.has(tag))) return false;
    return true;
  });
}
async function queryByAuthors(adapter, authors, params, limit, context, relays) {
  if (authors.length === 0) return [];
  const base2 = baseFilter(params);
  const batches = await Promise.all(
    chunk(authors, AUTHOR_CHUNK).map(
      (slice) => adapter.query([{ ...base2, authors: [...slice], limit }], context, relays)
    )
  );
  return batches.flat();
}
function relaysFor(state, params) {
  const name = stringParam(params, "relaySet", "");
  if (name === "") return void 0;
  const resolved = relaysForSet(state, name);
  return resolved.length > 0 ? resolved : void 0;
}
function curatorsParam(params, provider) {
  if (params.curators === void 0) return null;
  const { curators, issues } = normalizeCurators(params.curators, "params.curators");
  if (issues.length > 0) throw new TypeError(`${provider}: ${issues.join("; ")}`);
  return curators;
}
var CURATOR_SET_LIMIT = 500;
async function curatorSets(adapter, curators, kinds, names, context) {
  if (curators.length === 0) return [];
  const filter = { authors: [...curators], kinds: [...kinds], limit: CURATOR_SET_LIMIT };
  if (names.length > 0) filter["#d"] = [...names];
  const events = await adapter.query([filter], context);
  return dedupeEvents(
    events.filter((event) => kinds.includes(event.kind) && curators.includes(event.pubkey) && dTag(event) !== null)
  ).sort((a, b) => b.created_at - a.created_at || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
function followingSource(adapter) {
  return {
    id: "nostr.following",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const state = await adapter.viewerState(context);
      const authors = followAudience(state, false);
      return toCandidates(
        await queryByAuthors(adapter, authors, input.params, limit, context, relaysFor(state, input.params)),
        limit
      );
    }
  };
}
function mediaFollowsSource(adapter) {
  return {
    id: "nostr.mediaFollows",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const state = await adapter.viewerState(context);
      const authors = followAudience(state, true);
      return toCandidates(
        await queryByAuthors(adapter, authors, input.params, limit, context, relaysFor(state, input.params)),
        limit
      );
    }
  };
}
function authorsSource(adapter) {
  return {
    id: "nostr.authors",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const authors = stringArrayParam(input.params, "authors");
      return toCandidates(await queryByAuthors(adapter, authors, input.params, limit, context), limit);
    }
  };
}
function hashtagsSource(adapter) {
  return {
    id: "nostr.hashtags",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const any = [.../* @__PURE__ */ new Set([...hashtagParam(input.params, "any"), ...hashtagParam(input.params, "tags")])];
      const all = hashtagParam(input.params, "all");
      const not = hashtagParam(input.params, "not");
      const queryTags = any.length > 0 ? any : all;
      if (queryTags.length === 0) return [];
      const events = await adapter.query(
        [{ ...baseFilter(input.params), "#t": queryTags, limit: limit * 2 }],
        context
      );
      return toCandidates(applyHashtagLogic(events, all, not), limit);
    }
  };
}
function interestsSource(adapter) {
  return {
    id: "nostr.interests",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const state = await adapter.viewerState(context);
      const tags = allInterestHashtags(state);
      if (tags.length === 0) return [];
      const events = await adapter.query(
        [{ ...baseFilter(input.params), "#t": tags, limit: limit * 2 }],
        context,
        relaysFor(state, input.params)
      );
      return toCandidates(applyHashtagLogic(events, [], state.mutes.hashtags), limit);
    }
  };
}
function followSetsSource(adapter) {
  return {
    id: "nostr.followSets",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const names = stringArrayParam(input.params, "set");
      const curators = curatorsParam(input.params, "nostr.followSets");
      if (curators !== null) {
        const people = [];
        for (const set of await curatorSets(adapter, curators, [KIND_FOLLOW_SET], names, context)) {
          for (const member of referencedPubkeys(set)) {
            if (people.length >= limit) break;
            if (!people.includes(member)) people.push(member);
          }
        }
        return toCandidates(await queryByAuthors(adapter, people, input.params, limit, context), limit);
      }
      const state = await adapter.viewerState(context);
      const authors = /* @__PURE__ */ new Set();
      for (const [identifier, members] of state.followSets) {
        if (names.length > 0 && !names.includes(identifier)) continue;
        for (const member of members) authors.add(member);
      }
      return toCandidates(
        await queryByAuthors(
          adapter,
          [...authors],
          input.params,
          limit,
          context,
          relaysFor(state, input.params)
        ),
        limit
      );
    }
  };
}
function curationSetsSource(adapter) {
  return {
    id: "nostr.curationSets",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const names = stringArrayParam(input.params, "set");
      const curators = curatorsParam(input.params, "nostr.curationSets");
      const ids = /* @__PURE__ */ new Set();
      const addresses = /* @__PURE__ */ new Set();
      const take = (events, coordinates) => {
        for (const id of events) if (ids.size + addresses.size < limit) ids.add(id);
        for (const address of coordinates) if (ids.size + addresses.size < limit) addresses.add(address);
      };
      if (curators !== null) {
        const kinds = [KIND_CURATION_SET, KIND_VIDEO_CURATION_SET];
        for (const set of await curatorSets(adapter, curators, kinds, names, context)) {
          take([...new Set(referencedEvents(set))], [...new Set(referencedAddresses(set))]);
        }
      } else {
        const state = await adapter.viewerState(context);
        for (const [identifier, set] of state.curationSets) {
          if (names.length > 0 && !names.includes(identifier)) continue;
          take(set.events, set.addresses);
        }
      }
      const filters = [];
      if (ids.size > 0) filters.push({ ids: [...ids] });
      for (const address of addresses) {
        const parsed = parseAddress(address);
        if (parsed === null) continue;
        filters.push({
          kinds: [parsed.kind],
          authors: [parsed.pubkey],
          "#d": [parsed.identifier],
          limit: 1
        });
      }
      if (filters.length === 0) return [];
      return toCandidates(await adapter.query(filters, context), limit);
    }
  };
}
function eventsSource(adapter) {
  return {
    id: "nostr.events",
    async load(input, context) {
      const limit = resolveLimit(input.limit, adapter.options);
      const ids = stringArrayParam(input.params, "ids");
      if (ids.length === 0) return [];
      return toCandidates(await adapter.query([{ ids: ids.slice(0, limit) }], context), limit);
    }
  };
}
function kindsSource(adapter) {
  return {
    id: "nostr.kinds",
    async load(input, context) {
      const limit = Math.min(resolveLimit(input.limit, adapter.options), intParam(input.params, "max", 500));
      return toCandidates(
        await adapter.query([{ ...baseFilter(input.params), limit }], context),
        limit
      );
    }
  };
}
function createSources(adapter) {
  return {
    "nostr.following": followingSource(adapter),
    "nostr.mediaFollows": mediaFollowsSource(adapter),
    "nostr.authors": authorsSource(adapter),
    "nostr.hashtags": hashtagsSource(adapter),
    "nostr.interests": interestsSource(adapter),
    "nostr.followSets": followSetsSource(adapter),
    "nostr.curationSets": curationSetsSource(adapter),
    "nostr.events": eventsSource(adapter),
    "nostr.kinds": kindsSource(adapter)
  };
}

// ../nostr/src/filters/index.ts
function eventOf(value) {
  if (typeof value !== "object" || value === null) return null;
  const event = value;
  return typeof event.id === "string" && Array.isArray(event.tags) ? event : null;
}
var kindsFilter = {
  id: "nostr.kinds",
  async evaluate(candidate, _context, params) {
    const kinds = numberArrayParam(params, "kinds");
    if (kinds.length === 0) return true;
    const event = eventOf(candidate.value);
    return event === null ? false : kinds.includes(event.kind);
  }
};
function muteListFilter(adapter) {
  return {
    id: "nostr.muteList",
    async evaluate(candidate, context, params) {
      const event = eventOf(candidate.value);
      if (event === null) return true;
      const state = await adapter.viewerState(context);
      const { mutes } = state;
      if (mutes.pubkeys.includes(event.pubkey)) return false;
      if (mutes.events.length > 0) {
        const muted = new Set(mutes.events);
        if (muted.has(event.id)) return false;
        const root = threadRoot(event);
        if (root !== null && muted.has(root)) return false;
        if (referencedEvents(event).some((id) => muted.has(id))) return false;
      }
      if (mutes.hashtags.length > 0) {
        const tags = new Set(hashtags(event));
        if (mutes.hashtags.some((tag) => tags.has(tag))) return false;
      }
      if (booleanParam(params, "words", true) && mutes.words.length > 0) {
        const content = event.content.toLowerCase();
        if (mutes.words.some((word) => content.includes(word))) return false;
      }
      return true;
    }
  };
}
var notRepliesFilter = {
  id: "nostr.notReplies",
  async evaluate(candidate) {
    return candidate.metadata?.isReply !== true;
  }
};
function createFilters(adapter) {
  return {
    "nostr.kinds": kindsFilter,
    "nostr.muteList": muteListFilter(adapter),
    "nostr.notReplies": notRepliesFilter
  };
}

// ../nostr/src/zaps.ts
var MULTIPLIERS = {
  m: 1e-3,
  u: 1e-6,
  n: 1e-9,
  p: 1e-12
};
var SATS_PER_BTC = 1e8;
function bolt11Millisats(invoice) {
  const normalized = invoice.trim().toLowerCase();
  const separator = normalized.lastIndexOf("1");
  if (separator === -1) return null;
  const match = /^ln(?:bc|tb|bcrt|tbs)(\d+)?([munp])?$/.exec(normalized.slice(0, separator));
  if (match === null) return null;
  const digits = match[1];
  if (digits === void 0) return null;
  const amount = Number(digits);
  if (!Number.isFinite(amount)) return null;
  const suffix = match[2];
  const btc = suffix === void 0 ? amount : amount * (MULTIPLIERS[suffix] ?? 0);
  if (btc <= 0) return null;
  return Math.round(btc * SATS_PER_BTC * 1e3 * 1e3) / 1e3;
}
function zapRequestMillisats(receipt) {
  const description = tagValue(receipt, "description");
  if (description === null) return null;
  try {
    const request = JSON.parse(description);
    if (!Array.isArray(request.tags)) return null;
    for (const tag of request.tags) {
      if (!Array.isArray(tag) || tag[0] !== "amount") continue;
      const amount = Number(tag[1]);
      if (Number.isFinite(amount) && amount > 0) return Math.round(amount);
    }
  } catch {
    return null;
  }
  return null;
}
function zapSats(receipt) {
  const invoice = tagValue(receipt, "bolt11");
  const millisats = invoice === null ? null : bolt11Millisats(invoice);
  if (millisats === null) return null;
  return Math.floor(millisats / 1e3);
}
function zapSender(receipt) {
  const upper = tagValue(receipt, "P");
  if (upper !== null) return upper;
  const description = tagValue(receipt, "description");
  if (description === null) return null;
  try {
    const request = JSON.parse(description);
    return typeof request.pubkey === "string" ? request.pubkey : null;
  } catch {
    return null;
  }
}

// ../nostr/src/enrichers/index.ts
var ID_CHUNK = 100;
function chunk2(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
var PAGES_IN_FLIGHT = 4;
async function inPages(pages, ask) {
  const answers = new Array(pages.length);
  let next = 0;
  let failed = false;
  const worker = async () => {
    while (!failed && next < pages.length) {
      const index = next;
      next += 1;
      try {
        answers[index] = await ask(pages[index]);
      } catch (error) {
        failed = true;
        throw error;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(PAGES_IN_FLIGHT, pages.length) }, worker));
  return answers;
}
function emptyEngagement() {
  return {
    zapSats: 0,
    zapCount: 0,
    uniqueZappers: 0,
    reactionCount: 0,
    uniqueReactors: 0,
    repostCount: 0,
    replyCount: 0,
    zapSatsFromFollows: 0,
    reactionsFromFollows: 0,
    repostsFromFollows: 0
  };
}
var NEAR_SAMPLE_MAX = 500;
var NEAR_RING_MAX = 1e4;
var NEAR_TIMEOUT_MS = 3e3;
async function nearRing(adapter, state, context, sample) {
  if (state.follows.length === 0 || state.pubkey === "") return null;
  const cache = adapter.options.cache;
  const cacheKey = `bitfeed:nostr:near:${state.pubkey}:${sample}`;
  if (cache !== void 0) {
    const cached = await cache.get(cacheKey);
    if (Array.isArray(cached)) return new Set(cached.filter((key) => typeof key === "string"));
  }
  const sampled = state.follows.slice(-sample);
  const controller = new AbortController();
  let timer;
  let lists;
  try {
    const relays = adapter.relaysFor(context);
    const read = adapter.options.client.query([{ kinds: [KIND_CONTACTS], authors: sampled, limit: sampled.length }], {
      ...relays.length > 0 ? { relays } : {},
      signal: controller.signal
    });
    const late = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("near ring timed out")), NEAR_TIMEOUT_MS);
    });
    lists = await Promise.race([read, late]);
  } catch {
    return null;
  } finally {
    if (timer !== void 0) clearTimeout(timer);
    controller.abort();
  }
  const byAuthor = /* @__PURE__ */ new Map();
  for (const list of dedupeEvents(lists)) {
    if (list.kind === KIND_CONTACTS) byAuthor.set(list.pubkey, list);
  }
  if (byAuthor.size === 0) return null;
  const follows = new Set(state.follows);
  const ring = /* @__PURE__ */ new Set();
  for (const author of [...sampled].reverse()) {
    const list = byAuthor.get(author);
    if (list === void 0) continue;
    for (const key of referencedPubkeys(list)) {
      if (ring.size >= NEAR_RING_MAX) break;
      if (key !== state.pubkey && !follows.has(key)) ring.add(key);
    }
  }
  if (cache !== void 0) await cache.set(cacheKey, [...ring], adapter.options.viewerStateTtl ?? 300);
  return ring;
}
function engagementEnricher(adapter) {
  return {
    id: "nostr.engagement",
    async enrich(candidates, context, params) {
      const out = /* @__PURE__ */ new Map();
      const ids = candidates.map((candidate) => candidate.id).filter((id) => id.length > 0);
      if (ids.length === 0) return out;
      const wanted = new Set(
        Array.isArray(params.kinds) && params.kinds.length > 0 ? params.kinds : [KIND_REACTION, KIND_REPOST, KIND_GENERIC_REPOST, KIND_ZAP_RECEIPT, KIND_TEXT_NOTE]
      );
      const state = await adapter.viewerState(context);
      const follows = new Set(state.follows);
      const hops = Math.max(1, Math.min(2, intParam(params, "hops", 1)));
      const sample = Math.max(1, Math.min(NEAR_SAMPLE_MAX, intParam(params, "nearSample", 100)));
      const ringPending = hops === 2 ? nearRing(adapter, state, context, sample) : Promise.resolve(null);
      let events;
      try {
        const batches = await inPages(
          chunk2(ids, ID_CHUNK),
          (slice) => adapter.query([{ kinds: [...wanted], "#e": [...slice] }], context)
        );
        events = batches.flat();
      } catch {
        await ringPending;
        return out;
      }
      const ring = await ringPending;
      const totals = /* @__PURE__ */ new Map();
      const zappers = /* @__PURE__ */ new Map();
      const reactors = /* @__PURE__ */ new Map();
      const counted = /* @__PURE__ */ new Set();
      for (const event of events) {
        const targets = referencedEvents(event);
        const target = targets[targets.length - 1];
        if (target === void 0) continue;
        const dedupeKey = `${event.id}:${target}`;
        if (counted.has(dedupeKey)) continue;
        counted.add(dedupeKey);
        const entry = totals.get(target) ?? emptyEngagement();
        if (ring !== null && entry.zapSatsFromNear === void 0) {
          entry.zapSatsFromNear = 0;
          entry.reactionsFromNear = 0;
          entry.repostsFromNear = 0;
          entry.repliesFromFollows = 0;
          entry.repliesFromNear = 0;
        }
        const fromFollow = follows.has(event.pubkey);
        const fromNear = ring !== null && ring.has(event.pubkey);
        if (event.kind === KIND_REACTION) {
          entry.reactionCount += 1;
          if (fromFollow) entry.reactionsFromFollows += 1;
          if (fromNear) entry.reactionsFromNear = (entry.reactionsFromNear ?? 0) + 1;
          const set = reactors.get(target) ?? /* @__PURE__ */ new Set();
          set.add(event.pubkey);
          reactors.set(target, set);
        } else if (event.kind === KIND_REPOST || event.kind === KIND_GENERIC_REPOST) {
          entry.repostCount += 1;
          if (fromFollow) entry.repostsFromFollows += 1;
          if (fromNear) entry.repostsFromNear = (entry.repostsFromNear ?? 0) + 1;
        } else if (event.kind === KIND_ZAP_RECEIPT) {
          const sats = zapSats(event) ?? 0;
          const sender = zapSender(event);
          entry.zapCount += 1;
          entry.zapSats += sats;
          if (sender !== null) {
            const set = zappers.get(target) ?? /* @__PURE__ */ new Set();
            set.add(sender);
            zappers.set(target, set);
            if (follows.has(sender)) entry.zapSatsFromFollows += sats;
            else if (ring !== null && ring.has(sender)) entry.zapSatsFromNear = (entry.zapSatsFromNear ?? 0) + sats;
          }
        } else if (event.kind === KIND_TEXT_NOTE) {
          entry.replyCount += 1;
          if (ring !== null && fromFollow) entry.repliesFromFollows = (entry.repliesFromFollows ?? 0) + 1;
          if (fromNear) entry.repliesFromNear = (entry.repliesFromNear ?? 0) + 1;
        }
        totals.set(target, entry);
      }
      for (const candidate of candidates) {
        const entry = totals.get(candidate.id);
        if (entry === void 0) continue;
        entry.uniqueZappers = zappers.get(candidate.id)?.size ?? 0;
        entry.uniqueReactors = reactors.get(candidate.id)?.size ?? 0;
        out.set(candidate.id, entry);
      }
      return out;
    }
  };
}
function socialGraphEnricher(adapter) {
  return {
    id: "nostr.socialGraph",
    async enrich(candidates, context, params) {
      const out = /* @__PURE__ */ new Map();
      const state = await adapter.viewerState(context);
      const maxDistance = intParam(params, "maxDistance", 4);
      const depth = Math.max(1, Math.min(2, intParam(params, "depth", 1)));
      const follows = new Set(state.follows);
      const secondHop = /* @__PURE__ */ new Map();
      if (depth >= 2 && follows.size > 0) {
        const authors = candidateAuthors(candidates).filter(
          (author) => author !== state.pubkey && !follows.has(author)
        );
        if (authors.length > 0) {
          try {
            const batches = await inPages(
              chunk2([...follows], 250),
              (slice) => adapter.query([{ kinds: [KIND_CONTACTS], authors: slice }], context)
            );
            const wanted = new Set(authors);
            for (const contactList of batches.flat()) {
              for (const followed of referencedPubkeys(contactList)) {
                if (wanted.has(followed)) secondHop.set(followed, 2);
              }
            }
          } catch {
          }
        }
      }
      for (const candidate of candidates) {
        const author = typeof candidate.metadata?.author === "string" ? candidate.metadata.author : null;
        if (author === null) continue;
        const distance = author === state.pubkey ? 0 : follows.has(author) ? 1 : secondHop.get(author) ?? maxDistance;
        out.set(candidate.id, { socialDistance: distance, fromFollow: distance <= 1 });
      }
      return out;
    }
  };
}
function candidateAuthors(candidates) {
  const authors = /* @__PURE__ */ new Set();
  for (const candidate of candidates) {
    const author = candidate.metadata?.author;
    if (typeof author === "string" && author.length > 0) authors.add(author);
  }
  return [...authors];
}
function createEnrichers(adapter) {
  return {
    "nostr.engagement": engagementEnricher(adapter),
    "nostr.socialGraph": socialGraphEnricher(adapter)
  };
}

// ../nostr/src/scorers/index.ts
import { providers } from "./bitfeed.js";
var { numberParam } = providers;
function metadataNumber(metadata, key) {
  const value = metadata?.[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
var NEAR_REASON = "engaged with by people near you";
function ringShare(metadata, total, fromFollows, nearKey, params) {
  const near = metadata?.[nearKey];
  if (typeof near !== "number" || !Number.isFinite(near) || total <= 0) return 1;
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const nearWeight = clamp(numberParam(params, "nearWeight", 1));
  const strangerWeight = clamp(numberParam(params, "strangerWeight", 1));
  if (nearWeight === 1 && strangerWeight === 1) return 1;
  const follows = Math.min(total, Math.max(0, fromFollows));
  const nearAmount = Math.min(total - follows, Math.max(0, near));
  const others = total - follows - nearAmount;
  return (follows + nearAmount * nearWeight + others * strangerWeight) / total;
}
function nearEngaged(metadata, nearKey) {
  const near = metadata?.[nearKey];
  return typeof near === "number" && near > 0;
}
function logScale(value, cap) {
  if (value <= 0) return 0;
  if (cap <= 0) return 0;
  return Math.min(1, Math.log1p(value) / Math.log1p(cap));
}
var zapsScorer = {
  id: "nostr.zaps",
  async score(candidate, _context, params) {
    const cap = numberParam(params, "cap", 1e4);
    const followsWeight = numberParam(params, "followsWeight", 0.3);
    const sats = metadataNumber(candidate.metadata, "zapSats");
    if (sats <= 0) return { score: 0, reason: "no zaps" };
    const zapCount = metadataNumber(candidate.metadata, "zapCount");
    const uniqueZappers = metadataNumber(candidate.metadata, "uniqueZappers");
    const fromFollows = metadataNumber(candidate.metadata, "zapSatsFromFollows");
    const diversity = zapCount > 0 ? Math.min(1, uniqueZappers / zapCount) : 0;
    const share = ringShare(candidate.metadata, sats, fromFollows, "zapSatsFromNear", params);
    const base2 = logScale(sats, cap) * share * (0.5 + 0.5 * diversity);
    const trust = sats > 0 ? Math.min(1, fromFollows / sats) : 0;
    const score = Math.min(1, base2 * (1 + followsWeight * trust));
    return {
      score,
      reason: fromFollows > 0 ? "zapped by people you follow" : nearEngaged(candidate.metadata, "zapSatsFromNear") ? NEAR_REASON : "zapped",
      metadata: { sats, uniqueZappers, satsFromFollows: fromFollows }
    };
  }
};
var reactionsScorer = {
  id: "nostr.reactions",
  async score(candidate, _context, params) {
    const cap = numberParam(params, "cap", 50);
    const followsWeight = numberParam(params, "followsWeight", 0.3);
    const unique = metadataNumber(candidate.metadata, "uniqueReactors");
    const total = metadataNumber(candidate.metadata, "reactionCount");
    const counted = unique > 0 ? unique : total;
    if (counted <= 0) return { score: 0, reason: "no reactions" };
    const fromFollows = metadataNumber(candidate.metadata, "reactionsFromFollows");
    const trust = total > 0 ? Math.min(1, fromFollows / total) : 0;
    const share = ringShare(candidate.metadata, total, fromFollows, "reactionsFromNear", params);
    return {
      score: Math.min(1, logScale(counted, cap) * share * (1 + followsWeight * trust)),
      reason: nearEngaged(candidate.metadata, "reactionsFromNear") && fromFollows === 0 ? NEAR_REASON : "reactions",
      metadata: { uniqueReactors: counted }
    };
  }
};
var repostsScorer = {
  id: "nostr.reposts",
  async score(candidate, _context, params) {
    const cap = numberParam(params, "cap", 25);
    const followsWeight = numberParam(params, "followsWeight", 0.3);
    const count = metadataNumber(candidate.metadata, "repostCount");
    if (count <= 0) return { score: 0, reason: "no reposts" };
    const fromFollows = metadataNumber(candidate.metadata, "repostsFromFollows");
    const trust = Math.min(1, fromFollows / count);
    const share = ringShare(candidate.metadata, count, fromFollows, "repostsFromNear", params);
    return {
      score: Math.min(1, logScale(count, cap) * share * (1 + followsWeight * trust)),
      reason: nearEngaged(candidate.metadata, "repostsFromNear") && fromFollows === 0 ? NEAR_REASON : "reposts",
      metadata: { reposts: count }
    };
  }
};
var repliesScorer = {
  id: "nostr.replies",
  async score(candidate, _context, params) {
    const cap = numberParam(params, "cap", 25);
    const count = metadataNumber(candidate.metadata, "replyCount");
    if (count <= 0) return { score: 0, reason: "no replies" };
    const fromFollows = metadataNumber(candidate.metadata, "repliesFromFollows");
    const share = ringShare(candidate.metadata, count, fromFollows, "repliesFromNear", params);
    return {
      score: logScale(count, cap) * share,
      reason: nearEngaged(candidate.metadata, "repliesFromNear") && fromFollows === 0 ? NEAR_REASON : "conversation activity",
      metadata: { replies: count }
    };
  }
};
var socialDistanceScorer = {
  id: "nostr.socialDistance",
  async score(candidate, _context, params) {
    const decay = Math.min(1, Math.max(0, numberParam(params, "decay", 0.5)));
    const raw = candidate.metadata?.socialDistance;
    if (typeof raw !== "number" || !Number.isFinite(raw)) {
      return { score: 0, reason: "unknown social distance" };
    }
    return {
      score: Math.pow(decay, Math.max(0, raw)),
      reason: raw <= 1 ? "from someone you follow" : "social proximity",
      metadata: { socialDistance: raw }
    };
  }
};
function createScorers() {
  return {
    "nostr.zaps": zapsScorer,
    "nostr.reactions": reactionsScorer,
    "nostr.reposts": repostsScorer,
    "nostr.replies": repliesScorer,
    "nostr.socialDistance": socialDistanceScorer
  };
}

// ../nostr/src/preferences.ts
import { providers as providers2 } from "./bitfeed.js";
function preferenceProfileFromViewerState(state, options = {}) {
  const interestWeight = options.interestWeight ?? 0.8;
  const weights = {};
  for (const tag of allInterestHashtags(state)) weights[tag] = interestWeight;
  for (const [tag, weight] of Object.entries(options.local?.weights ?? {})) {
    if (typeof weight === "number" && Number.isFinite(weight)) weights[tag] = weight;
  }
  const exclusions = /* @__PURE__ */ new Set([...state.mutes.hashtags, ...options.local?.exclusions ?? []]);
  return {
    weights,
    ...exclusions.size > 0 ? { exclusions: [...exclusions] } : {},
    ...options.local?.snoozed !== void 0 ? { snoozed: options.local.snoozed } : {}
  };
}
async function withNostrPreferences(adapter, context, options = {}) {
  const state = await adapter.viewerState(context);
  const profile = preferenceProfileFromViewerState(state, options);
  return withViewerState(
    {
      ...context,
      metadata: {
        ...context.metadata,
        [providers2.PREFERENCE_CONTEXT_KEY]: profile
      }
    },
    state
  );
}
async function withNostrViewerState(adapter, context) {
  return withViewerState(context, await adapter.viewerState(context));
}

// ../nostr/src/endorsements/index.ts
import {
  hashObject,
  providers as providers3,
  sha256Hex
} from "./bitfeed.js";
var CURATION_SET_KIND = 30004;
var HEX64 = /^[0-9a-f]{64}$/;
var HEX128 = /^[0-9a-f]{128}$/;
var ENDORSEMENTS_CONTEXT_KEY = "endorsements";
var isEvent = (value) => {
  if (typeof value !== "object" || value === null) return false;
  const e = value;
  return typeof e.id === "string" && HEX64.test(e.id) && typeof e.pubkey === "string" && HEX64.test(e.pubkey) && typeof e.sig === "string" && HEX128.test(e.sig) && Number.isInteger(e.kind) && Number.isInteger(e.created_at) && typeof e.content === "string" && Array.isArray(e.tags) && e.tags.every((t) => Array.isArray(t) && t.every((p) => typeof p === "string"));
};
var copyOf = (value) => {
  if (typeof value !== "object" || value === null) return null;
  const v = value;
  const tags = v.tags;
  const copy = {
    id: v.id,
    pubkey: v.pubkey,
    created_at: v.created_at,
    kind: v.kind,
    tags: Array.isArray(tags) ? tags.map((tag) => Array.isArray(tag) ? [...tag] : tag) : tags,
    content: v.content,
    sig: v.sig
  };
  return isEvent(copy) ? copy : null;
};
var GOOD_LIMIT = 4096;
var goodSignatures = /* @__PURE__ */ new WeakMap();
function goodKey(copy) {
  const id = sha256Hex(JSON.stringify([0, copy.pubkey, copy.created_at, copy.kind, copy.tags, copy.content]));
  return id === copy.id ? `${copy.id}:${copy.sig}:${copy.pubkey}` : null;
}
function remember(verify, key) {
  let good = goodSignatures.get(verify);
  if (good === void 0) {
    good = /* @__PURE__ */ new Map();
    goodSignatures.set(verify, good);
  }
  good.set(key, true);
  if (good.size > GOOD_LIMIT) good.delete(good.keys().next().value);
}
var checks = (verify, copy) => {
  const key = goodKey(copy);
  if (key !== null && goodSignatures.get(verify)?.has(key) === true) return true;
  let ok;
  try {
    ok = verify(copy) === true;
  } catch {
    ok = false;
  }
  if (ok && key !== null) remember(verify, key);
  return ok;
};
function resolveEndorsements(options) {
  if (typeof options?.verify !== "function") {
    throw new TypeError("resolveEndorsements needs a signature check: pass { verify }. There is no unverified mode.");
  }
  const follows = [...new Set((options.follows ?? []).filter((k) => HEX64.test(k)))].sort();
  const followSet = new Set(follows);
  const counted = [.../* @__PURE__ */ new Set([...follows, ...(options.counted ?? []).filter((k) => HEX64.test(k))])].sort();
  const countedSet = new Set(counted);
  const listedBy = /* @__PURE__ */ new Map();
  for (const raw of options.lists ?? []) {
    const event = copyOf(raw);
    if (event === null || event.kind !== CURATION_SET_KIND || !followSet.has(event.pubkey)) continue;
    if (!checks(options.verify, event)) continue;
    for (const tag of event.tags) {
      if (tag[0] !== "a" || typeof tag[1] !== "string" || tag[1] === "") continue;
      const set = listedBy.get(tag[1]) ?? /* @__PURE__ */ new Set();
      set.add(event.pubkey);
      listedBy.set(tag[1], set);
    }
  }
  const rated = /* @__PURE__ */ new Map();
  for (const r of options.ratings ?? []) {
    if (typeof r !== "object" || r === null || !countedSet.has(r.by) || typeof r.subject !== "string" || r.subject === "") continue;
    if (!Number.isInteger(r.stars) || r.stars < 1 || r.stars > 5 || !Number.isInteger(r.at)) continue;
    const list = rated.get(r.subject) ?? [];
    list.push({ by: r.by, stars: r.stars, at: r.at, askedAt: [...r.askedAt ?? []].filter((o) => typeof o === "string").sort() });
    rated.set(r.subject, list);
  }
  const body = {
    v: 1,
    follows,
    counted,
    listedBy: Object.fromEntries([...listedBy].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([s, set]) => [s, [...set].sort()])),
    ratings: Object.fromEntries(
      [...rated].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([s, list]) => [
        s,
        list.sort((x, y) => x.by < y.by ? -1 : x.by > y.by ? 1 : y.at - x.at || x.stars - y.stars || (x.askedAt.join() < y.askedAt.join() ? -1 : 1))
      ])
    )
  };
  return { ...body, hash: hashObject(body) };
}
function withEndorsements(context, snapshot) {
  return { ...context, [ENDORSEMENTS_CONTEXT_KEY]: snapshot };
}
var DEFAULT_SUBJECT_FIELDS = ["address", "id"];
var DEFAULT_AUTHOR_FIELDS = ["author", "pubkey", "creator"];
var fieldsParam = (value, fallback) => Array.isArray(value) && value.every((v) => typeof v === "string") ? value : fallback;
var own = (record, key) => record !== void 0 && Object.hasOwn(record, key) ? record[key] : void 0;
function snapshotOf(context) {
  const snapshot = context[ENDORSEMENTS_CONTEXT_KEY];
  return typeof snapshot === "object" && snapshot !== null && snapshot.v === 1 ? snapshot : null;
}
var originOf = (url) => {
  if (typeof url !== "string") return "";
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
};
function endorsementsOf(candidate, context, params = {}) {
  const none = { made: false, makers: [], listers: [], raters: [], tally: { count: 0, average: 0 } };
  const snapshot = snapshotOf(context);
  if (snapshot === null) return none;
  const read = (field) => providers3.readField(candidate, field);
  const subjects = [...new Set(fieldsParam(params.subject, DEFAULT_SUBJECT_FIELDS).map(read).filter((v) => typeof v === "string" && v !== ""))];
  const authors = fieldsParam(params.author, DEFAULT_AUTHOR_FIELDS).map(read).filter((v) => typeof v === "string");
  const origin = originOf(read(typeof params.origin === "string" ? params.origin : "url"));
  const minStars = typeof params.minStars === "number" ? params.minStars : 4;
  const follows = new Set(snapshot.follows);
  const counted = new Set(snapshot.counted);
  const listers = /* @__PURE__ */ new Set();
  const newestBy = /* @__PURE__ */ new Map();
  for (const subject of subjects) {
    for (const key of own(snapshot.listedBy, subject) ?? []) if (follows.has(key)) listers.add(key);
    for (const r of own(snapshot.ratings, subject) ?? []) {
      if (origin !== "" && r.askedAt.includes(origin)) continue;
      const had = newestBy.get(r.by);
      if (had === void 0 || r.at > had.at) newestBy.set(r.by, r);
    }
  }
  const raters = /* @__PURE__ */ new Set();
  const stars = [];
  for (const [by, r] of newestBy) {
    if (follows.has(by) && r.stars >= minStars) raters.add(by);
    if (counted.has(by)) stars.push(r.stars);
  }
  const makers = [...new Set(authors.filter((a) => follows.has(a)))].sort();
  return {
    made: makers.length > 0,
    makers,
    listers: [...listers].sort(),
    raters: [...raters].sort(),
    tally: { count: stars.length, average: stars.length > 0 ? stars.reduce((s, n) => s + n, 0) / stars.length : 0 }
  };
}
var plural = (n, one, many) => n === 1 ? one : many.replace("#", String(n));
var endorsementsEnricher = {
  id: "nostr.endorsements",
  async enrich(candidates, context, params) {
    return new Map(candidates.map((c) => [c.id, { endorsements: endorsementsOf(c, context, params) }]));
  }
};
var friendsScorer = {
  id: "nostr.friends",
  async score(candidate, context, params) {
    const e = endorsementsOf(candidate, context, params);
    const people = /* @__PURE__ */ new Set([...e.listers, ...e.raters, ...e.makers]);
    const signals = e.listers.length + e.raters.length + (e.made ? 1 : 0);
    const reasons = [
      ...e.made ? ["someone you follow made it"] : [],
      ...e.listers.length > 0 ? [plural(e.listers.length, "someone you follow lists it", "# people you follow list it")] : [],
      ...e.raters.length > 0 ? [plural(e.raters.length, "someone you follow rated it well", "# people you follow rated it well")] : []
    ];
    return {
      score: Math.min(1, people.size / 3 + signals / 12),
      reason: reasons.slice(0, 2).join(" and "),
      metadata: { made: e.made, listers: e.listers.length, raters: e.raters.length }
    };
  }
};
var ratingsScorer = {
  id: "nostr.ratings",
  async score(candidate, context, params) {
    const { tally } = endorsementsOf(candidate, context, params);
    if (tally.count === 0) return { score: 0, reason: "" };
    return {
      score: tally.average / 5 * Math.min(1, 0.6 + tally.count / 10),
      reason: `it is rated ${tally.average.toFixed(1)} of 5 ${plural(tally.count, "by one person you count", "by # people you count")}`,
      metadata: { count: tally.count, average: tally.average }
    };
  }
};
function registerEndorsementProviders(registry, options) {
  return registry.registerEnricher("nostr.endorsements", endorsementsEnricher, options).registerScorer("nostr.friends", friendsScorer, options).registerScorer("nostr.ratings", ratingsScorer, options);
}

// ../nostr/src/register.ts
function registerNostrProviders(registry, options) {
  const adapter = createAdapter(options);
  const registerOptions = options.overwrite === true ? { overwrite: true } : void 0;
  registry.registerNormalizer("nostr.event", eventNormalizer, registerOptions);
  for (const [id, provider] of Object.entries(createSources(adapter))) {
    registry.registerSource(id, provider, registerOptions);
  }
  for (const [id, provider] of Object.entries(createFilters(adapter))) {
    registry.registerFilter(id, provider, registerOptions);
  }
  for (const [id, provider] of Object.entries(createEnrichers(adapter))) {
    registry.registerEnricher(id, provider, registerOptions);
  }
  for (const [id, provider] of Object.entries(createScorers())) {
    registry.registerScorer(id, provider, registerOptions);
  }
  registerEndorsementProviders(registry, registerOptions);
  return adapter;
}
var NOSTR_PROVIDER_IDS = [
  "nostr.event",
  "nostr.following",
  "nostr.mediaFollows",
  "nostr.authors",
  "nostr.hashtags",
  "nostr.interests",
  "nostr.followSets",
  "nostr.curationSets",
  "nostr.events",
  "nostr.kinds",
  "nostr.muteList",
  "nostr.notReplies",
  "nostr.engagement",
  "nostr.socialGraph",
  "nostr.zaps",
  "nostr.reactions",
  "nostr.reposts",
  "nostr.replies",
  "nostr.socialDistance",
  "nostr.endorsements",
  "nostr.friends",
  "nostr.ratings"
];

// ../nostr/src/presets.ts
import { RECIPE_SPEC, RecipeValidationError } from "./bitfeed.js";
function contentFilters(options) {
  const kinds = options.kinds ?? [KIND_TEXT_NOTE];
  return [
    { provider: "nostr.kinds", params: { kinds } },
    // Optional: a viewer with no mute list still composes fine, and an
    // application that has not registered the adapter is not broken by it.
    { provider: "nostr.muteList", optional: true },
    ...options.topLevelOnly === true ? [{ provider: "nostr.notReplies" }] : []
  ];
}
var nearEngagement = () => ({ provider: "nostr.engagement", optional: true, params: { hops: 2 } });
var TRENDING_RINGS = { nearWeight: 0.8, strangerWeight: 0.5 };
var DISCOVERY_RINGS = { nearWeight: 0.6, strangerWeight: 0.2 };
function base(name, options) {
  return {
    spec: RECIPE_SPEC,
    name,
    ...options.limit !== void 0 ? { limit: options.limit } : {}
  };
}
function latestRecipe(options = {}) {
  return {
    ...base("Latest", options),
    sources: [
      { provider: "nostr.kinds", lane: "latest", optional: true, input: { kinds: options.kinds ?? [KIND_TEXT_NOTE] } }
    ],
    filters: contentFilters(options),
    scorers: [{ provider: "bitfeed.recency", weight: 1 }]
  };
}
function followingRecipe(options = {}) {
  return {
    ...base("Following", options),
    sources: [
      {
        provider: "nostr.mediaFollows",
        lane: "following",
        optional: true,
        input: { kinds: options.kinds ?? [KIND_TEXT_NOTE] }
      }
    ],
    filters: contentFilters(options),
    scorers: [{ provider: "bitfeed.recency", weight: 1 }],
    constraints: [
      { provider: "bitfeed.maxPerKey", params: { field: "creator", max: 3, window: 10 } }
    ]
  };
}
function interestsRecipe(options = {}) {
  return {
    ...base("Interests", options),
    sources: [
      { provider: "nostr.interests", lane: "interests", optional: true, input: { kinds: options.kinds ?? [KIND_TEXT_NOTE] } },
      { provider: "nostr.curationSets", lane: "curated", optional: true }
    ],
    filters: [...contentFilters(options) ?? [], { provider: "bitfeed.exclude", params: { field: "topics" } }],
    scorers: [
      { provider: "bitfeed.preference", weight: 0.45 },
      { provider: "bitfeed.recency", weight: 0.35 },
      { provider: "nostr.socialDistance", weight: 0.2, optional: true }
    ],
    enrichers: [{ provider: "nostr.socialGraph", optional: true }],
    mix: [
      { lane: "interests", ratio: 0.8 },
      { lane: "curated", ratio: 0.2 }
    ],
    constraints: [
      { provider: "bitfeed.sessionFatigue", params: { field: "topics", decay: 0.6 } },
      { provider: "bitfeed.maxPerKey", params: { field: "creator", max: 2, window: 10 } }
    ]
  };
}
function hashtagRecipe(options = {}) {
  return {
    ...base("Hashtag", options),
    sources: [
      {
        provider: "nostr.hashtags",
        lane: "hashtag",
        optional: true,
        input: {
          kinds: options.kinds ?? [KIND_TEXT_NOTE],
          ...options.any !== void 0 ? { any: options.any } : {},
          ...options.all !== void 0 ? { all: options.all } : {},
          ...options.not !== void 0 ? { not: options.not } : {}
        }
      }
    ],
    filters: contentFilters(options),
    scorers: [{ provider: "bitfeed.recency", weight: 1 }],
    constraints: [
      { provider: "bitfeed.maxPerKey", params: { field: "creator", max: 2, window: 10 } }
    ]
  };
}
function listRecipe(set, options = {}) {
  return {
    ...base(`List: ${set}`, options),
    sources: [
      {
        provider: "nostr.followSets",
        lane: "list",
        optional: true,
        input: { set: [set], kinds: options.kinds ?? [KIND_TEXT_NOTE] }
      }
    ],
    filters: contentFilters(options),
    scorers: [{ provider: "bitfeed.recency", weight: 1 }]
  };
}
function trendingRecipe(options = {}) {
  return {
    ...base("Trending", options),
    sources: [
      { provider: "nostr.kinds", lane: "trending", optional: true, input: { kinds: options.kinds ?? [KIND_TEXT_NOTE] } }
    ],
    enrichers: [nearEngagement()],
    filters: contentFilters(options),
    scorers: [
      { provider: "nostr.zaps", weight: 0.3, params: { ...TRENDING_RINGS } },
      { provider: "nostr.reactions", weight: 0.2, params: { ...TRENDING_RINGS } },
      { provider: "nostr.reposts", weight: 0.15, params: { ...TRENDING_RINGS } },
      { provider: "bitfeed.recency", weight: 0.35, params: { halfLife: 21600 } }
    ],
    constraints: [
      { provider: "bitfeed.maxPerKey", params: { field: "creator", max: 1, window: 10 } }
    ]
  };
}
function discoverRecipe(options = {}) {
  return {
    ...base("Discover", options),
    sources: [
      { provider: "nostr.interests", lane: "interests", optional: true, input: { kinds: options.kinds ?? [KIND_TEXT_NOTE] } },
      { provider: "nostr.kinds", lane: "global", optional: true, input: { kinds: options.kinds ?? [KIND_TEXT_NOTE] } }
    ],
    enrichers: [
      { provider: "nostr.socialGraph", optional: true },
      nearEngagement()
    ],
    filters: [...contentFilters(options) ?? [], { provider: "bitfeed.exclude", params: { field: "topics" } }],
    scorers: [
      { provider: "bitfeed.random", weight: 0.35 },
      { provider: "bitfeed.preference", weight: 0.25 },
      { provider: "bitfeed.recency", weight: 0.2, params: { halfLife: 172800 } },
      { provider: "nostr.zaps", weight: 0.2, optional: true, params: { ...DISCOVERY_RINGS } }
    ],
    mix: [
      { lane: "interests", ratio: 0.6 },
      { lane: "global", ratio: 0.4 }
    ],
    constraints: [
      { provider: "bitfeed.sessionFatigue", params: { field: "topics", decay: 0.5 } },
      { provider: "bitfeed.maxPerKey", params: { field: "creator", max: 1, window: 12 } }
    ],
    exploration: 0.4
  };
}
function curatedDiscoveryRecipe(curators, options = {}) {
  const normalized = normalizeCurators(curators);
  const issues = [...normalized.issues];
  if (normalized.curators.length === 0 && issues.length === 0) issues.push("curators must name at least one curator");
  if (issues.length > 0) throw new RecipeValidationError(issues);
  const kinds = options.kinds ?? [KIND_TEXT_NOTE];
  const fill = options.fillFromGlobal !== false;
  const curated = { curators: normalized.curators, ...options.set !== void 0 ? { set: [...options.set] } : {} };
  return {
    ...base("Curated discovery", options),
    sources: [
      { provider: "nostr.following", lane: "following", optional: true, input: { kinds } },
      { provider: "nostr.curationSets", lane: "curated", optional: true, input: curated },
      { provider: "nostr.followSets", lane: "curatedPeople", optional: true, input: { ...curated, kinds } },
      ...fill ? [{ provider: "nostr.kinds", lane: "global", optional: true, input: { kinds } }] : []
    ],
    enrichers: [
      { provider: "nostr.socialGraph", optional: true },
      nearEngagement()
    ],
    filters: [...contentFilters(options) ?? [], { provider: "bitfeed.exclude", params: { field: "topics" } }],
    scorers: [
      { provider: "bitfeed.recency", weight: 0.35, params: { halfLife: 172800 } },
      { provider: "bitfeed.preference", weight: 0.3 },
      { provider: "nostr.zaps", weight: 0.2, optional: true, params: { ...DISCOVERY_RINGS } },
      { provider: "bitfeed.random", weight: 0.15 }
    ],
    mix: [
      { lane: "following", ratio: 0.4 },
      { lane: "curated", ratio: 0.4 },
      { lane: "curatedPeople", ratio: 0.2 },
      // This engine ignores a fill lane's ratio; an engine older than `fill`
      // mixes the lane at this small share instead.
      ...fill ? [{ lane: "global", ratio: 0.05, fill: true }] : []
    ],
    constraints: [
      { provider: "bitfeed.sessionFatigue", params: { field: "topics", decay: 0.5 } },
      { provider: "bitfeed.maxPerKey", params: { field: "creator", max: 1, window: 12 } }
    ],
    exploration: 0.2
  };
}
function forYouRecipe(options = {}) {
  const kinds = options.kinds ?? [KIND_TEXT_NOTE];
  return {
    ...base("For You", options),
    sources: [
      { provider: "nostr.mediaFollows", lane: "following", optional: true, input: { kinds } },
      { provider: "nostr.interests", lane: "interests", optional: true, input: { kinds } },
      { provider: "nostr.curationSets", lane: "curated", optional: true },
      { provider: "nostr.kinds", lane: "discovery", optional: true, input: { kinds } }
    ],
    enrichers: [
      { provider: "nostr.socialGraph", optional: true },
      nearEngagement()
    ],
    filters: [...contentFilters(options) ?? [], { provider: "bitfeed.exclude", params: { field: "topics" } }],
    policy: { provider: "bitgate.policy", optional: true },
    scorers: [
      { provider: "bitfeed.preference", weight: 0.3 },
      { provider: "nostr.socialDistance", weight: 0.2 },
      { provider: "bitfeed.recency", weight: 0.2 },
      { provider: "nostr.zaps", weight: 0.15, optional: true, params: { ...DISCOVERY_RINGS } },
      { provider: "bitfeed.random", weight: 0.15 }
    ],
    mix: [
      { lane: "following", ratio: 0.45 },
      { lane: "interests", ratio: 0.3 },
      { lane: "curated", ratio: 0.1 },
      { lane: "discovery", ratio: 0.15 }
    ],
    constraints: [
      { provider: "bitfeed.sessionFatigue", params: { field: "topics", decay: 0.6 } },
      { provider: "bitfeed.maxPerKey", params: { field: "creator", max: 2, window: 10 } }
    ],
    inserts: [{ provider: "adzap.feed", every: 12, optional: true }],
    exploration: 0.15
  };
}
var DAY = 86400;
function sortRecipe(name, provider, options) {
  const reasons = options.reasons ?? {};
  return {
    spec: RECIPE_SPEC,
    name,
    sources: [{ provider: "bitfeed.input", lane: "all" }],
    scorers: [
      { provider, weight: 0.85, ...Object.hasOwn(reasons, provider) ? { params: { reason: reasons[provider] } } : {} },
      {
        provider: "bitfeed.recency",
        weight: 0.15,
        params: {
          field: "createdAt",
          halfLife: options.halfLife ?? 60 * DAY,
          reason: Object.hasOwn(reasons, "bitfeed.recency") ? reasons["bitfeed.recency"] : ""
        }
      }
    ],
    ...options.seed !== void 0 ? { seed: options.seed } : {},
    ...options.limit !== void 0 ? { limit: options.limit } : {}
  };
}
function friendsSortRecipe(options = {}) {
  return sortRecipe("Friends sort", "nostr.friends", options);
}
function ratedSortRecipe(options = {}) {
  return sortRecipe("Rated sort", "nostr.ratings", options);
}
var NOSTR_RECIPES = {
  latest: latestRecipe,
  following: followingRecipe,
  interests: interestsRecipe,
  hashtag: hashtagRecipe,
  list: listRecipe,
  trending: trendingRecipe,
  discover: discoverRecipe,
  forYou: forYouRecipe
};

// ../nostr/src/clients/index.ts
import { sha256Hex as sha256Hex2 } from "./bitfeed.js";
var DEFAULT_TIMEOUT_MS = 4e3;
function isUsable(event) {
  return typeof event.id === "string" && typeof event.pubkey === "string" && typeof event.created_at === "number" && typeof event.kind === "number" && Array.isArray(event.tags) && typeof event.content === "string";
}
function idIsOwnHash(event) {
  return sha256Hex2(JSON.stringify([0, event.pubkey, event.created_at, event.kind, event.tags, event.content])) === event.id;
}
function createNdkClient(ndk, options = {}) {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  return {
    async query(filters, queryOptions) {
      if (filters.length === 0) return [];
      const relays = queryOptions?.relays;
      const relaySet = relays !== void 0 && relays.length > 0 && options.relaySetForUrls !== void 0 ? options.relaySetForUrls(relays) : void 0;
      const fetched = ndk.fetchEvents(filters, { closeOnEose: true }, relaySet);
      let timer;
      const timeout = new Promise((resolve) => {
        timer = setTimeout(() => resolve(null), timeoutMs);
      });
      let results;
      try {
        results = await Promise.race([fetched, timeout]);
      } finally {
        if (timer !== void 0) clearTimeout(timer);
      }
      if (results === null) return [];
      const events = [];
      for (const item of results) {
        const raw = typeof item.rawEvent === "function" ? item.rawEvent() : item;
        if (isUsable(raw) && idIsOwnHash(raw)) events.push(raw);
      }
      return dedupeEvents(events);
    }
  };
}
function closeQuietly(sub, reason) {
  try {
    const closing = sub.close(reason);
    if (closing instanceof Promise) closing.catch(() => void 0);
  } catch {
  }
}
function readRelay(pool, url, filter, maxWait, verifiedIds) {
  return new Promise((resolve) => {
    const events = [];
    let sub;
    let ended = false;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(events);
    };
    const end = (reason) => {
      if (ended) return;
      ended = true;
      if (sub !== void 0) closeQuietly(sub, reason);
    };
    const timer = setTimeout(() => {
      end("timed out");
      finish();
    }, maxWait * 2);
    try {
      sub = pool.subscribeMany?.([url], filter, {
        maxWait,
        alreadyHaveEvent: (id) => verifiedIds.has(id),
        onevent: (event) => {
          if (settled || verifiedIds.has(event.id)) return;
          verifiedIds.add(event.id);
          events.push(event);
        },
        oneose: () => end("closed automatically on eose"),
        onclose: () => finish()
      });
      if (sub === void 0) finish();
      else if (ended) closeQuietly(sub, "closed automatically on eose");
    } catch {
      finish();
    }
  });
}
function createNostrToolsClient(pool, options = {}) {
  const fallbackRelays = options.relays ?? [];
  const maxWait = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  return {
    async query(filters, queryOptions) {
      const relays = queryOptions?.relays ?? fallbackRelays;
      if (filters.length === 0 || relays.length === 0) return [];
      const verifiedIds = /* @__PURE__ */ new Set();
      const reads = filters.flatMap(
        (filter) => relays.map(async (url) => {
          if (typeof pool.subscribeMany === "function") {
            return readRelay(pool, url, filter, maxWait, verifiedIds);
          }
          try {
            return await pool.querySync([url], filter, { maxWait });
          } catch {
            return [];
          }
        })
      );
      const batches = await Promise.all(reads);
      return dedupeEvents(batches.flat().filter(isUsable));
    }
  };
}
function withTimeout(client, timeoutMs = DEFAULT_TIMEOUT_MS) {
  return {
    async query(filters, options) {
      let timer;
      const timeout = new Promise((resolve) => {
        timer = setTimeout(() => resolve([]), timeoutMs);
      });
      try {
        return await Promise.race([client.query(filters, options), timeout]);
      } finally {
        if (timer !== void 0) clearTimeout(timer);
      }
    }
  };
}

// ../nostr/src/local/index.ts
var isReplaceableKind = (kind) => kind === 0 || kind === 3 || kind >= 1e4 && kind < 2e4;
var isAddressableKind = (kind) => kind >= 3e4 && kind < 4e4;
var isEphemeralKind = (kind) => kind >= 2e4 && kind < 3e4;
var KIND_DELETION = 5;
function versionAddress(event) {
  if (isAddressableKind(event.kind)) {
    const d = event.tags.find((tag) => tag[0] === "d")?.[1] ?? "";
    return `${event.kind}:${event.pubkey}:${d}`;
  }
  if (isReplaceableKind(event.kind)) return `${event.kind}:${event.pubkey}`;
  return null;
}
function supersedes(a, b) {
  return a.created_at > b.created_at || a.created_at === b.created_at && a.id < b.id;
}
function matchesFilter(event, filter) {
  if (filter.search !== void 0) return false;
  if (filter.ids !== void 0 && !filter.ids.includes(event.id)) return false;
  if (filter.authors !== void 0 && !filter.authors.includes(event.pubkey)) return false;
  if (filter.kinds !== void 0 && !filter.kinds.includes(event.kind)) return false;
  if (filter.since !== void 0 && event.created_at < filter.since) return false;
  if (filter.until !== void 0 && event.created_at > filter.until) return false;
  for (const key of Object.keys(filter)) {
    if (key[0] !== "#" || key.length !== 2) continue;
    const wanted = filter[key];
    if (wanted === void 0) continue;
    const name = key[1];
    if (!event.tags.some((tag) => tag[0] === name && tag[1] !== void 0 && wanted.includes(tag[1]))) return false;
  }
  return true;
}
function newestFirst(a, b) {
  return b.created_at - a.created_at || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}
function deletionTargets(deletion) {
  const ids = [];
  const addresses = [];
  for (const tag of deletion.tags) {
    if (tag[0] === "e" && typeof tag[1] === "string") ids.push(tag[1]);
    if (tag[0] === "a" && typeof tag[1] === "string" && tag[1].split(":")[1] === deletion.pubkey) addresses.push(tag[1]);
  }
  return { ids, addresses };
}
function answer(events, filters) {
  const all = [...events];
  const out = /* @__PURE__ */ new Map();
  for (const filter of filters) {
    const matched = all.filter((event) => matchesFilter(event, filter)).sort(newestFirst);
    const kept = filter.limit === void 0 ? matched : matched.slice(0, Math.max(0, filter.limit));
    for (const event of kept) out.set(event.id, event);
  }
  return [...out.values()].sort(newestFirst);
}
function memoryEventStore(options = {}) {
  const maxEvents = Math.max(1, Math.floor(options.maxEvents ?? 5e3));
  const events = /* @__PURE__ */ new Map();
  const byAddress = /* @__PURE__ */ new Map();
  const deletedIds = /* @__PURE__ */ new Map();
  const deletedAddresses = /* @__PURE__ */ new Map();
  const remove = (id) => {
    const event = events.get(id);
    if (event === void 0) return;
    events.delete(id);
    const address = versionAddress(event);
    if (address !== null && byAddress.get(address) === id) byAddress.delete(address);
  };
  const forget = (map) => {
    while (map.size > maxEvents) {
      const oldest = map.keys().next();
      if (oldest.done === true) break;
      map.delete(oldest.value);
    }
  };
  return {
    async put(incoming) {
      for (const event of incoming) {
        if (isEphemeralKind(event.kind) || events.has(event.id)) continue;
        if (deletedIds.get(event.id) === event.pubkey) continue;
        const address = versionAddress(event);
        if (address !== null && isAddressableKind(event.kind)) {
          const until = deletedAddresses.get(address);
          if (until !== void 0 && event.created_at <= until) continue;
        }
        if (event.kind === KIND_DELETION) {
          const targets = deletionTargets(event);
          for (const id of targets.ids) {
            deletedIds.set(id, event.pubkey);
            if (events.get(id)?.pubkey === event.pubkey) remove(id);
          }
          for (const target of targets.addresses) {
            deletedAddresses.set(target, Math.max(deletedAddresses.get(target) ?? 0, event.created_at));
            const current = byAddress.get(target);
            if (current !== void 0 && events.get(current).created_at <= event.created_at) remove(current);
          }
          forget(deletedIds);
          forget(deletedAddresses);
        }
        if (address !== null) {
          const current = byAddress.get(address);
          if (current !== void 0) {
            if (!supersedes(event, events.get(current))) continue;
            remove(current);
          }
          byAddress.set(address, event.id);
        }
        events.set(event.id, event);
      }
      if (events.size > maxEvents) {
        const oldest = [...events.values()].sort(newestFirst).slice(maxEvents);
        for (const event of oldest) remove(event.id);
      }
    },
    async query(filters) {
      return answer(events.values(), filters);
    }
  };
}
var CHECK_CHUNK = 250;
function deletionChecks(served) {
  const ids = served.map((event) => event.id);
  const addresses = [...new Set(served.filter((event) => isAddressableKind(event.kind)).map((event) => versionAddress(event)))];
  const checks2 = [];
  for (let i = 0; i < ids.length; i += CHECK_CHUNK) checks2.push({ kinds: [KIND_DELETION], "#e": ids.slice(i, i + CHECK_CHUNK) });
  for (let i = 0; i < addresses.length; i += CHECK_CHUNK) checks2.push({ kinds: [KIND_DELETION], "#a": addresses.slice(i, i + CHECK_CHUNK) });
  return checks2;
}
function withoutDeleted(events) {
  const deletions = events.filter((event) => event.kind === KIND_DELETION);
  if (deletions.length === 0) return [...events];
  const ids = /* @__PURE__ */ new Map();
  const addresses = /* @__PURE__ */ new Map();
  for (const deletion of deletions) {
    const targets = deletionTargets(deletion);
    for (const id of targets.ids) ids.set(id, deletion.pubkey);
    for (const address of targets.addresses) addresses.set(address, Math.max(addresses.get(address) ?? 0, deletion.created_at));
  }
  return events.filter((event) => {
    if (ids.get(event.id) === event.pubkey) return false;
    const address = isAddressableKind(event.kind) ? versionAddress(event) : null;
    const until = address === null ? void 0 : addresses.get(address);
    return until === void 0 || event.created_at > until;
  });
}
function localFirstClient(client, store, options = {}) {
  const refreshing = /* @__PURE__ */ new Set();
  const keep = async (events) => {
    try {
      await store.put(events);
    } catch {
    }
  };
  const refresh = (filters, queryOptions, served) => {
    const key = JSON.stringify([filters, queryOptions?.relays ?? null]);
    if (refreshing.has(key)) return;
    refreshing.add(key);
    void (async () => {
      try {
        const fresh = await client.query([...filters, ...deletionChecks(served)], queryOptions);
        const had = new Set(served.map((event) => event.id));
        const unseen = fresh.filter((event) => !had.has(event.id)).map((event) => event.id);
        if (unseen.length > 0) {
          const known = await store.query([{ ids: unseen }]).catch(() => []);
          for (const event of known) had.add(event.id);
        }
        await keep(fresh);
        const count = fresh.filter((event) => !had.has(event.id)).length;
        if (count > 0) options.onFresh?.(count);
      } catch {
      } finally {
        refreshing.delete(key);
      }
    })();
  };
  return {
    async query(filters, queryOptions) {
      if (filters.some((filter) => filter.search !== void 0)) {
        const events2 = await client.query(filters, queryOptions);
        await keep(events2);
        return withoutDeleted(events2);
      }
      let stored = [];
      try {
        stored = await store.query(filters);
      } catch {
        stored = [];
      }
      if (stored.length > 0) {
        refresh(filters, queryOptions, stored);
        return stored;
      }
      const events = await client.query(filters, queryOptions);
      await keep(events);
      return withoutDeleted(events);
    }
  };
}
export {
  ENDORSEMENTS_CONTEXT_KEY,
  KIND_BOOKMARKS,
  KIND_CONTACTS,
  KIND_CURATION_SET,
  KIND_FOLLOW_SET,
  KIND_GENERIC_REPOST,
  KIND_INTERESTS,
  KIND_INTEREST_SET,
  KIND_LONG_FORM,
  KIND_MEDIA_FOLLOWS,
  KIND_METADATA,
  KIND_MUTE_LIST,
  KIND_PINNED_NOTES,
  KIND_REACTION,
  KIND_RELAY_LIST,
  KIND_RELAY_SET,
  KIND_REPOST,
  KIND_TEXT_NOTE,
  KIND_VIDEO_CURATION_SET,
  KIND_ZAP_RECEIPT,
  KIND_ZAP_REQUEST,
  NOSTR_PROVIDER_IDS,
  NOSTR_RECIPES,
  VIEWER_STATE_KEY,
  VIEWER_STATE_KINDS,
  addressOf,
  allInterestHashtags,
  authorsSource,
  bolt11Millisats,
  createAdapter,
  createEnrichers,
  createFilters,
  createNdkClient,
  createNostrToolsClient,
  createScorers,
  createSources,
  curatedDiscoveryRecipe,
  curationSetsSource,
  dTag,
  dedupeEvents,
  discoverRecipe,
  emptyViewerState,
  endorsementsEnricher,
  endorsementsOf,
  engagementEnricher,
  eventMetadata,
  eventNormalizer,
  eventToCandidate,
  eventsSource,
  followAudience,
  followSetsSource,
  followingRecipe,
  followingSource,
  forYouRecipe,
  friendsScorer,
  friendsSortRecipe,
  hashtagRecipe,
  hashtags,
  hashtagsSource,
  interestsRecipe,
  interestsSource,
  isAddressable,
  isReplaceable,
  isUsableEvent,
  isValidPubkey,
  kindsFilter,
  kindsSource,
  latestRecipe,
  listRecipe,
  loadViewerState,
  localFirstClient,
  mediaFollowsSource,
  memoryEventStore,
  mergePrivateEntries,
  muteListFilter,
  notRepliesFilter,
  parseAddress,
  parseCurationSets,
  parseFollowSets,
  parseFollows,
  parseInterestSets,
  parseInterests,
  parseMediaFollows,
  parseMuteList,
  parseRelayList,
  parseRelaySets,
  parseViewerState,
  preferenceProfileFromViewerState,
  ratedSortRecipe,
  ratingsScorer,
  reactionsScorer,
  referencedAddresses,
  referencedEvents,
  referencedPubkeys,
  registerEndorsementProviders,
  registerNostrProviders,
  relaysForSet,
  repliesScorer,
  replyTarget,
  repostsScorer,
  resolveEndorsements,
  resolveLimit,
  socialDistanceScorer,
  socialGraphEnricher,
  tagValue,
  tagValues,
  threadRoot,
  trendingRecipe,
  viewerPubkey,
  viewerRelays,
  withEndorsements,
  withNostrPreferences,
  withNostrViewerState,
  withTimeout,
  withViewerState,
  zapRequestMillisats,
  zapSats,
  zapSender,
  zapsScorer
};
//# sourceMappingURL=bitfeed-nostr.js.map
