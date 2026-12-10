/* BitFeed 0.12.0: @bitfeed/access, single-file browser build. MIT license.
 * Imports the engine from ./bitfeed.js, which must sit beside it.
 * https://github.com/PR0M3TH3AN/bitfeed */

// ../access/src/filter.ts
import { providers } from "./bitfeed.js";

// ../access/src/lists.ts
import { sha256Hex } from "./bitfeed.js";
var GOVERNANCE_KIND = 30078;
var CURATION_SET_KIND = 30004;
var WORLD_KIND = 37300;
var ITEM_KIND = 37303;
var LIST_NAME_CHARS = 128;
var LIST_LIMITS = Object.freeze({
  /** How far ahead of the reader's clock a copy may be dated, in seconds. */
  ahead: 600,
  /** NSWP-08: the most worlds a curation set gives; the rest are not read. */
  curationEntries: 200,
  curationTitleChars: 200,
  curationDescriptionChars: 1e3,
  curationDChars: 128,
  /** The most bytes of UTF-8 an address's identifier may be (BitGate's subject grammar). */
  identifierBytes: 512
});
var ACCESS_SCOPES = [
  "user-allow",
  "user-deny",
  "address-allow",
  "address-deny",
  "topic-allow",
  "topic-deny",
  "word-deny"
];
var TERM_SCOPES = Object.freeze({ "topic-deny": "t", "topic-allow": "t", "word-deny": "word" });
var TERM_MAX_LENGTH = Object.freeze({ t: 64, word: 100 });
var isTermScope = (scope) => Object.hasOwn(TERM_SCOPES, scope);
function normalizeTerm(tag, value) {
  if (typeof value !== "string" || value.length === 0 || value.length > TERM_MAX_LENGTH[tag]) return null;
  if (/[\u0000-\u001f\u007f]/.test(value)) return null;
  if (tag === "t" && (/\s/.test(value) || value.startsWith("#"))) return null;
  if (tag === "word" && (/^\s|\s$/.test(value) || /\s\s/.test(value) || /[^\S ]/.test(value))) return null;
  return value.toLowerCase();
}
var HEX64 = /^[0-9a-f]{64}$/;
var HEX128 = /^[0-9a-f]{128}$/;
var NAMESPACE = /^[a-z0-9][a-z0-9._-]{0,63}$/;
var isHex64 = (value) => typeof value === "string" && HEX64.test(value);
function isSignedShape(event) {
  if (typeof event !== "object" || event === null) return false;
  const e = event;
  return Number.isInteger(e.kind) && e.kind >= 0 && Number.isInteger(e.created_at) && typeof e.content === "string" && Array.isArray(e.tags) && e.tags.every((tag) => Array.isArray(tag) && tag.every((part) => typeof part === "string")) && isHex64(e.id) && isHex64(e.pubkey) && typeof e.sig === "string" && HEX128.test(e.sig);
}
function eventFields(value) {
  if (typeof value !== "object" || value === null) return null;
  const v = value;
  const tags = v.tags;
  return {
    id: v.id,
    pubkey: v.pubkey,
    created_at: v.created_at,
    kind: v.kind,
    tags: Array.isArray(tags) ? tags.map((tag) => Array.isArray(tag) ? [...tag] : tag) : tags,
    content: v.content,
    sig: v.sig
  };
}
function signedCopy(value) {
  const copy = eventFields(value);
  return copy !== null && isSignedShape(copy) ? copy : null;
}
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
function checks(verify, copy) {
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
}
function newest(events) {
  let best = null;
  for (const event of events) {
    if (best === null || event.created_at > best.created_at || event.created_at === best.created_at && event.id < best.id) {
      best = event;
    }
  }
  return best;
}
var tagsNamed = (event, name) => event.tags.filter((tag) => tag[0] === name);
function governanceD(namespace, scope) {
  return `${namespace}:governance:${scope}:v1`;
}
function isNamespace(value) {
  return typeof value === "string" && NAMESPACE.test(value);
}
var COORDINATE = /^(\d+):([0-9a-f]{64}):([\s\S]*)$/;
function utf8Bytes(value) {
  let bytes = 0;
  for (const char of value) {
    const code = char.codePointAt(0);
    bytes += code < 128 ? 1 : code < 2048 ? 2 : code < 65536 ? 3 : 4;
  }
  return bytes;
}
function cleanCoordinate(value) {
  if (typeof value !== "string") return null;
  const match = COORDINATE.exec(value);
  if (match === null) return null;
  const kind = Number(match[1]);
  const name = match[3];
  if (!Number.isSafeInteger(kind) || kind > 65535 || name === "") return null;
  if (/[\u0000-\u001f\u007f]/.test(name) || utf8Bytes(name) > LIST_LIMITS.identifierBytes) {
    return null;
  }
  return `${kind}:${match[2]}:${name}`;
}
function coordinateOfKind(kind) {
  const prefix = `${kind}:`;
  return (value) => {
    if (typeof value !== "string" || !value.startsWith(prefix)) return null;
    const key = value.slice(prefix.length, prefix.length + 64);
    const name = value.slice(prefix.length + 65);
    if (!HEX64.test(key) || value[prefix.length + 64] !== ":") return null;
    if (name.length < 1 || name.length > LIST_NAME_CHARS || /[\u0000-\u001f\u007f]/.test(name)) return null;
    return value;
  };
}
function candidatesFor(events, q) {
  const candidates = [];
  const futureDated = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of events) {
    const event = signedCopy(raw);
    if (event === null) continue;
    if (event.kind !== q.kind || event.pubkey !== q.signer || seen.has(event.id)) continue;
    const ds = tagsNamed(event, "d");
    if (ds.length !== 1 || ds[0]?.[1] !== q.d) continue;
    if (!checks(q.verify, event)) continue;
    seen.add(event.id);
    if (event.created_at > q.now + LIST_LIMITS.ahead) futureDated.push(event.id);
    else candidates.push(event);
  }
  return { candidates, futureDated };
}
function readGovernanceEntries(event, scope, cleanAddress = cleanCoordinate) {
  const scopeTags = tagsNamed(event, "scope");
  if (scopeTags.length > 0 && scopeTags[0]?.[1] !== scope) return { ok: false, reason: "tag_mismatch" };
  const people = scope === "user-allow" || scope === "user-deny";
  const term = isTermScope(scope) ? TERM_SCOPES[scope] : null;
  const entries = [];
  const seen = /* @__PURE__ */ new Set();
  let skipped = 0;
  for (const tag of tagsNamed(event, term ?? (people ? "p" : "a"))) {
    const entry = term !== null ? normalizeTerm(term, tag[1]) : people ? isHex64(tag[1]) ? tag[1] : null : cleanAddress(tag[1]);
    if (entry === null) skipped += 1;
    else if (!seen.has(entry)) {
      seen.add(entry);
      entries.push(entry);
    }
  }
  return { ok: true, entries, skipped };
}
function resolveGovernanceList(events, q) {
  const { candidates, futureDated } = candidatesFor(events, {
    kind: GOVERNANCE_KIND,
    signer: q.signer,
    d: governanceD(q.namespace, q.scope),
    verify: q.verify,
    now: q.now
  });
  const chosen = newest(candidates);
  if (chosen === null) return { ok: false, reason: "not_found", futureDated };
  const read = readGovernanceEntries(chosen, q.scope, q.cleanAddress);
  if (!read.ok) return { ok: false, reason: read.reason, id: chosen.id, futureDated };
  return {
    ok: true,
    id: chosen.id,
    signer: chosen.pubkey,
    createdAt: chosen.created_at,
    entries: read.entries,
    skipped: read.skipped,
    futureDated,
    warnings: []
  };
}
function parseCurationSet(input, o = {}) {
  const errors = /* @__PURE__ */ new Set();
  const warnings = /* @__PURE__ */ new Set();
  const addressKind = o.addressKind ?? WORLD_KIND;
  const done = (list) => ({
    valid: errors.size === 0,
    errors: [...errors].sort(),
    warnings: [...warnings].sort(),
    list: errors.size === 0 ? list : null
  });
  const copy = eventFields(input);
  if (copy === null) {
    errors.add("not_an_event");
    return done(null);
  }
  const e = copy;
  if (e.kind !== CURATION_SET_KIND) errors.add("wrong_kind");
  if (!Array.isArray(e.tags) || !e.tags.every((tag) => Array.isArray(tag) && tag.every((part) => typeof part === "string"))) {
    errors.add("invalid_tags");
    return done(null);
  }
  if (!Number.isInteger(e.created_at)) errors.add("invalid_created_at");
  if (o.requireSigned === true && !isSignedShape(e)) errors.add("not_signed");
  const pubkey = isHex64(e.pubkey) ? e.pubkey : void 0;
  if (e.pubkey !== void 0 && pubkey === void 0) errors.add("invalid_pubkey");
  const tags = e.tags;
  const first = (name) => tags.find((tag) => tag[0] === name)?.[1];
  const d = first("d");
  if (d === void 0) errors.add("missing_tag");
  else if (d.length > LIST_LIMITS.curationDChars) errors.add("value_too_long");
  let title = first("title") ?? "";
  if (title.length > LIST_LIMITS.curationTitleChars) {
    warnings.add("value_too_long");
    title = title.slice(0, LIST_LIMITS.curationTitleChars);
  }
  let description = first("description") ?? "";
  if (description.length > LIST_LIMITS.curationDescriptionChars) {
    warnings.add("value_too_long");
    description = description.slice(0, LIST_LIMITS.curationDescriptionChars);
  }
  const entries = [];
  for (const tag of tags) {
    if (tag[0] !== "a") continue;
    const match = tag[1] ? COORDINATE.exec(tag[1]) : null;
    if (match === null || Number(match[1]) !== addressKind || match[3] === "") continue;
    const coordinate = `${Number(match[1])}:${match[2]}:${match[3]}`;
    if (entries.includes(coordinate)) continue;
    if (entries.length === LIST_LIMITS.curationEntries) {
      warnings.add("too_many_worlds");
      break;
    }
    entries.push(coordinate);
  }
  return done({
    d: d ?? "",
    title: title || (d ?? ""),
    description,
    entries,
    createdAt: Number.isInteger(e.created_at) ? e.created_at : 0,
    ...pubkey !== void 0 ? { pubkey } : {}
  });
}
function readCurationSet(event, o) {
  if (typeof o?.verify !== "function") return { ok: false, reason: "no_verifier" };
  const copy = eventFields(event);
  const parsed = parseCurationSet(copy, { requireSigned: true, ...o.addressKind !== void 0 ? { addressKind: o.addressKind } : {} });
  if (!parsed.valid || parsed.list === null) return { ok: false, reason: "invalid", errors: parsed.errors };
  if (!checks(o.verify, copy)) return { ok: false, reason: "bad_signature" };
  return {
    ok: true,
    id: copy.id,
    list: parsed.list,
    warnings: parsed.warnings
  };
}
function resolveCurationSet(events, q) {
  const { candidates, futureDated } = candidatesFor(events, {
    kind: CURATION_SET_KIND,
    signer: q.signer,
    d: q.d,
    verify: q.verify,
    now: q.now
  });
  const chosen = newest(candidates);
  if (chosen === null) return { ok: false, reason: "not_found", futureDated };
  const read = readCurationSet(chosen, { verify: q.verify, ...q.addressKind !== void 0 ? { addressKind: q.addressKind } : {} });
  if (!read.ok) {
    return { ok: false, reason: "invalid", id: chosen.id, ...read.errors !== void 0 ? { errors: read.errors } : {}, futureDated };
  }
  return {
    ok: true,
    id: chosen.id,
    signer: chosen.pubkey,
    createdAt: chosen.created_at,
    entries: read.list.entries,
    skipped: 0,
    futureDated,
    warnings: read.warnings
  };
}

// ../access/src/matching.ts
var WORD_CHAR = /^[\p{L}\p{M}\p{N}]$/u;
function prepareText(text) {
  return text.toLowerCase().replace(/\s+/gu, " ").normalize("NFC");
}
function charBefore(text, index) {
  if (index <= 0) return "";
  const low = text.charCodeAt(index - 1);
  if (index >= 2 && low >= 56320 && low <= 57343) {
    const high = text.charCodeAt(index - 2);
    if (high >= 55296 && high <= 56319) return text.slice(index - 2, index);
  }
  return text.slice(index - 1, index);
}
function charAt(text, index) {
  const code = text.codePointAt(index);
  return code === void 0 ? "" : String.fromCodePoint(code);
}
function wordMatcher(entry) {
  const needle = entry.normalize("NFC");
  return {
    test(text) {
      if (needle.length === 0) return false;
      for (let at = text.indexOf(needle); at !== -1; at = text.indexOf(needle, at + 1)) {
        if (!WORD_CHAR.test(charBefore(text, at)) && !WORD_CHAR.test(charAt(text, at + needle.length))) return true;
      }
      return false;
    }
  };
}
function matchesWord(entry, text) {
  return wordMatcher(entry.toLowerCase()).test(prepareText(text));
}
function prepareHashtags(hashtags) {
  return hashtags.map((tag) => tag.toLowerCase());
}

// ../access/src/snapshot.ts
import { hashObject } from "./bitfeed.js";
var ITEM_SCOPES = ["address-allow", "address-deny", "user-allow", "user-deny"];
var MAX_OPERATORS = 4;
var sorted = (values) => [...new Set(values)].sort();
var DENY_SCOPES = ["address-deny", "user-deny"];
function isRead(row) {
  return row !== void 0 && (row.status === "ok" || row.status === "empty" || row.status === "known_empty") && row.futureDated.length === 0;
}
function parseKnownEmpty(entry) {
  return typeof entry === "string" && /^[0-9a-f]{64}:[\s\S]+$/.test(entry) ? entry : null;
}
function unreadOf(lists, operators) {
  const denyDs = sorted(lists.filter((row) => DENY_SCOPES.includes(row.list)).map((row) => row.d));
  return Object.fromEntries(
    operators.map((key) => [key, denyDs.filter((d) => !isRead(lists.find((row) => row.signer === key && row.d === d)))])
  );
}
function parseListCoordinate(coordinate) {
  if (typeof coordinate !== "string") return null;
  const match = /^(\d+):([0-9a-f]{64}):([\s\S]+)$/.exec(coordinate);
  if (match === null || Number(match[1]) !== CURATION_SET_KIND) return null;
  return { signer: match[2], d: match[3] };
}
function statusOf(list, signer, d, result, knownEmpty) {
  if (result.ok) {
    return {
      list,
      signer,
      d,
      status: result.entries.length > 0 ? "ok" : "empty",
      id: result.id,
      entries: result.entries.length,
      skipped: result.skipped,
      futureDated: result.futureDated,
      warnings: result.warnings
    };
  }
  if (result.reason === "not_found") {
    const status = result.futureDated.length === 0 && knownEmpty(signer, d) ? "known_empty" : "not_found";
    return { list, signer, d, status, entries: 0, skipped: 0, futureDated: result.futureDated, warnings: [] };
  }
  return {
    list,
    signer,
    d,
    status: "unreadable",
    reason: result.errors !== void 0 && result.errors.length > 0 ? `${result.reason}:${result.errors.join(",")}` : result.reason,
    id: result.id,
    entries: 0,
    skipped: 0,
    futureDated: result.futureDated,
    warnings: []
  };
}
function resolveAccess(options) {
  if (typeof options?.verify !== "function") {
    throw new TypeError("resolveAccess needs a signature check: pass { verify }. There is no unverified mode.");
  }
  if (!isNamespace(options.namespace)) {
    throw new TypeError(`Not a list namespace: ${JSON.stringify(options.namespace)}`);
  }
  if (options.itemNamespace !== void 0 && (!isNamespace(options.itemNamespace) || options.itemNamespace === options.namespace)) {
    throw new TypeError(`Not an item namespace (and not the main one): ${JSON.stringify(options.itemNamespace)}`);
  }
  const operators = sorted(options.operators ?? []);
  if (operators.length < 1 || operators.length > MAX_OPERATORS || !operators.every(isHex64)) {
    throw new TypeError(`operators must be 1 to ${MAX_OPERATORS} keys, each 64 lowercase hex`);
  }
  if (!Number.isInteger(options.now)) {
    throw new TypeError("now must be an integer number of unix seconds");
  }
  const { relaysAnswered } = options;
  if (relaysAnswered !== void 0 && !(Number.isInteger(relaysAnswered) && relaysAnswered >= 0)) {
    throw new TypeError("relaysAnswered must be a whole number of relays, 0 or more");
  }
  if (options.knownEmpty !== void 0 && !Array.isArray(options.knownEmpty)) {
    throw new TypeError('knownEmpty must be an array of "<signer-hex>:<d>" strings');
  }
  const savedEmpty = new Set((options.knownEmpty ?? []).map(parseKnownEmpty).filter((entry) => entry !== null));
  const knownEmpty = (signer, d) => (relaysAnswered ?? 0) >= 2 || savedEmpty.has(`${signer}:${d}`);
  const curationSets = (options.curationSets ?? []).map((coordinate) => {
    const parsed = parseListCoordinate(coordinate);
    if (parsed === null) throw new TypeError(`Not a curation set's coordinate (30004:<64 hex>:<d>): ${JSON.stringify(coordinate)}`);
    if (!operators.includes(parsed.signer)) {
      throw new TypeError(`${coordinate} is signed by a key that is not in operators; put its signer in the root first`);
    }
    return parsed;
  });
  const events = (Array.isArray(options.events) ? options.events : []).map(signedCopy).filter((event) => event !== null);
  const { verify, now, namespace } = options;
  const people = { allow: /* @__PURE__ */ new Set(), deny: /* @__PURE__ */ new Set() };
  const addresses = { allow: /* @__PURE__ */ new Set(), deny: /* @__PURE__ */ new Set() };
  const topics = { allow: /* @__PURE__ */ new Set(), deny: /* @__PURE__ */ new Set() };
  const words = { deny: /* @__PURE__ */ new Set() };
  const items = { allow: /* @__PURE__ */ new Set(), deny: /* @__PURE__ */ new Set(), makersAllow: /* @__PURE__ */ new Set(), makersDeny: /* @__PURE__ */ new Set() };
  const lists = [];
  const worldEntry = coordinateOfKind(options.addressKind ?? WORLD_KIND);
  const itemEntry = coordinateOfKind(ITEM_KIND);
  for (const signer of operators) {
    for (const scope of ACCESS_SCOPES) {
      const result = resolveGovernanceList(events, { namespace, scope, signer, verify, now, cleanAddress: worldEntry });
      lists.push(statusOf(scope, signer, governanceD(namespace, scope), result, knownEmpty));
      if (!result.ok) continue;
      const target = {
        "user-allow": people.allow,
        "user-deny": people.deny,
        "address-allow": addresses.allow,
        "address-deny": addresses.deny,
        "topic-allow": topics.allow,
        "topic-deny": topics.deny,
        "word-deny": words.deny
      }[scope];
      for (const entry of result.entries) target.add(entry);
    }
    if (options.allowList !== void 0) {
      const result = resolveCurationSet(events, {
        signer,
        d: options.allowList,
        verify,
        now,
        addressKind: options.addressKind ?? WORLD_KIND
      });
      lists.push(statusOf("curation-set", signer, options.allowList, result, knownEmpty));
      if (result.ok) for (const entry of result.entries) addresses.allow.add(entry);
    }
    if (options.itemNamespace !== void 0) {
      for (const scope of ITEM_SCOPES) {
        const result = resolveGovernanceList(events, { namespace: options.itemNamespace, scope, signer, verify, now, cleanAddress: itemEntry });
        lists.push(statusOf(scope, signer, governanceD(options.itemNamespace, scope), result, knownEmpty));
        if (!result.ok) continue;
        const target = { "address-allow": items.allow, "address-deny": items.deny, "user-allow": items.makersAllow, "user-deny": items.makersDeny }[scope];
        for (const entry of result.entries) target.add(entry);
      }
    }
  }
  const read = new Set(options.allowList !== void 0 ? operators.map((key) => `${key}:${options.allowList}`) : []);
  for (const { signer, d } of curationSets) {
    if (read.has(`${signer}:${d}`)) continue;
    read.add(`${signer}:${d}`);
    const result = resolveCurationSet(events, { signer, d, verify, now, addressKind: options.addressKind ?? WORLD_KIND });
    lists.push(statusOf("curation-set", signer, d, result, knownEmpty));
    if (result.ok) for (const entry of result.entries) addresses.allow.add(entry);
  }
  const body = {
    v: 1,
    namespace,
    operators,
    people: { allow: sorted(people.allow), deny: sorted(people.deny) },
    addresses: { allow: sorted(addresses.allow), deny: sorted(addresses.deny) },
    topics: { allow: sorted(topics.allow), deny: sorted(topics.deny) },
    words: { deny: sorted(words.deny) },
    items: {
      allow: sorted(items.allow),
      deny: sorted(items.deny),
      makersAllow: sorted(items.makersAllow),
      makersDeny: sorted(items.makersDeny)
    },
    lists,
    unread: unreadOf(lists, operators),
    ...relaysAnswered !== void 0 ? { relaysAnswered } : {},
    ...relaysAnswered !== void 0 || options.knownEmpty !== void 0 ? { knownEmpty: sorted(lists.filter((row) => row.status === "known_empty").map((row) => `${row.signer}:${row.d}`)) } : {}
  };
  return { ...body, hash: hashObject(body) };
}
function listFilters(o) {
  const authors = sorted(o.operators);
  return [
    { kinds: [GOVERNANCE_KIND], authors, "#d": ACCESS_SCOPES.map((scope) => governanceD(o.namespace, scope)) },
    ...o.itemNamespace !== void 0 ? [{ kinds: [GOVERNANCE_KIND], authors, "#d": ITEM_SCOPES.map((scope) => governanceD(o.itemNamespace, scope)) }] : [],
    ...o.allowList !== void 0 ? [{ kinds: [CURATION_SET_KIND], authors, "#d": [o.allowList] }] : [],
    ...(o.curationSets ?? []).flatMap((coordinate) => {
      const parsed = parseListCoordinate(coordinate);
      return parsed === null ? [] : [{ kinds: [CURATION_SET_KIND], authors: [parsed.signer], "#d": [parsed.d] }];
    })
  ];
}

// ../access/src/filter.ts
var ACCESS_CONTEXT_KEY = "access";
var MUTES_CONTEXT_KEY = "mutes";
var ACCESS_FILTER_ID = "access.lists";
var MUTES_FILTER_ID = "access.mutes";
var DEFAULT_ADDRESS_FIELDS = Object.freeze(["address", "id"]);
var DEFAULT_PEOPLE_FIELDS = Object.freeze(["author", "pubkey", "creator"]);
var DEFAULT_TOPIC_FIELDS = Object.freeze(["topics", "hashtags"]);
var DEFAULT_TEXT_FIELDS = Object.freeze(["title", "summary", "description", "content"]);
var DEFAULT_EVENT_FIELDS = Object.freeze(["id", "root", "replyTo"]);
var isStringArray = (value) => Array.isArray(value) && value.every((entry) => typeof entry === "string");
var fieldsParam = (value, fallback) => isStringArray(value) ? value : fallback;
function accessKeysOf(candidate, params = {}) {
  const read = (field) => providers.readField(candidate, field);
  const addresses = /* @__PURE__ */ new Set();
  for (const field of fieldsParam(params.address, DEFAULT_ADDRESS_FIELDS)) {
    const coordinate = cleanCoordinate(read(field));
    if (coordinate !== null) addresses.add(coordinate);
  }
  const people = /* @__PURE__ */ new Set();
  for (const field of fieldsParam(params.people, DEFAULT_PEOPLE_FIELDS)) {
    const value = read(field);
    if (isHex64(value)) people.add(value);
  }
  for (const coordinate of addresses) people.add(coordinate.split(":")[1]);
  const topics = /* @__PURE__ */ new Set();
  for (const field of fieldsParam(params.topics, DEFAULT_TOPIC_FIELDS)) {
    const value = read(field);
    const values = Array.isArray(value) ? value : [value];
    for (const tag of prepareHashtags(values.filter((v) => typeof v === "string"))) topics.add(tag);
  }
  const texts = [];
  for (const field of fieldsParam(params.text, DEFAULT_TEXT_FIELDS)) {
    const value = read(field);
    if (typeof value === "string" && value.length > 0) texts.push(prepareText(value));
  }
  const events = /* @__PURE__ */ new Set();
  for (const field of fieldsParam(params.events, DEFAULT_EVENT_FIELDS)) {
    const value = read(field);
    if (isHex64(value)) events.add(value);
  }
  return { addresses: [...addresses], people: [...people], topics: [...topics], texts, events: [...events] };
}
var prepared = /* @__PURE__ */ new WeakMap();
var optionalList = (value) => value === void 0 ? [] : isStringArray(value) ? value : null;
function accessOf(context) {
  const snapshot = context[ACCESS_CONTEXT_KEY];
  if (typeof snapshot !== "object" || snapshot === null) {
    throw new Error("no access snapshot in context.access: resolve one with resolveAccess and pass it with withAccess");
  }
  const cached = prepared.get(snapshot);
  if (cached !== void 0) return cached;
  const topicAllow = optionalList(snapshot.topics?.allow);
  const topicDeny = optionalList(snapshot.topics?.deny);
  const wordDeny = optionalList(snapshot.words?.deny);
  const itemAllow = optionalList(snapshot.items?.allow);
  const itemDeny = optionalList(snapshot.items?.deny);
  const makerAllow = optionalList(snapshot.items?.makersAllow);
  const makerDeny = optionalList(snapshot.items?.makersDeny);
  if (snapshot.v !== 1 || !isStringArray(snapshot.operators) || !isStringArray(snapshot.people?.allow) || !isStringArray(snapshot.people?.deny) || !isStringArray(snapshot.addresses?.allow) || !isStringArray(snapshot.addresses?.deny) || topicAllow === null || topicDeny === null || wordDeny === null || itemAllow === null || itemDeny === null || makerAllow === null || makerDeny === null) {
    throw new Error("context.access is not an access snapshot (v1)");
  }
  const sets = {
    operators: new Set(snapshot.operators),
    peopleAllow: new Set(snapshot.people.allow),
    peopleDeny: new Set(snapshot.people.deny),
    addressAllow: new Set(snapshot.addresses.allow),
    addressDeny: new Set(snapshot.addresses.deny),
    topicAllow: new Set(topicAllow),
    topicDeny: new Set(topicDeny),
    words: wordDeny.map(wordMatcher),
    events: /* @__PURE__ */ new Set(),
    itemAllow: new Set(itemAllow),
    itemDeny: new Set(itemDeny),
    makerAllow: new Set(makerAllow),
    makerDeny: new Set(makerDeny)
  };
  prepared.set(snapshot, sets);
  return sets;
}
function mutesOf(context) {
  const snapshot = context[MUTES_CONTEXT_KEY];
  if (snapshot === void 0 || snapshot === null) return null;
  const cached = typeof snapshot === "object" ? prepared.get(snapshot) : void 0;
  if (cached !== void 0) return cached;
  if (typeof snapshot !== "object" || snapshot.v !== 1 || !isStringArray(snapshot.people) || !isStringArray(snapshot.topics) || !isStringArray(snapshot.words) || !isStringArray(snapshot.events)) {
    throw new Error("context.mutes is not a mute snapshot (v1)");
  }
  const sets = {
    operators: /* @__PURE__ */ new Set(),
    peopleAllow: /* @__PURE__ */ new Set(),
    peopleDeny: new Set(snapshot.people),
    addressAllow: /* @__PURE__ */ new Set(),
    addressDeny: /* @__PURE__ */ new Set(),
    topicAllow: /* @__PURE__ */ new Set(),
    topicDeny: new Set(snapshot.topics),
    words: snapshot.words.map(wordMatcher),
    events: new Set(snapshot.events),
    itemAllow: /* @__PURE__ */ new Set(),
    itemDeny: /* @__PURE__ */ new Set(),
    makerAllow: /* @__PURE__ */ new Set(),
    makerDeny: /* @__PURE__ */ new Set()
  };
  prepared.set(snapshot, sets);
  return sets;
}
var anyWord = (words, texts) => words.length > 0 && texts.some((text) => words.some((word) => word.test(text)));
var accessListsFilter = {
  id: ACCESS_FILTER_ID,
  async evaluate(candidate, context, params) {
    const sets = accessOf(context);
    const keys = accessKeysOf(candidate, params);
    const byOperator = (address) => sets.operators.has(address.split(":")[1]);
    if (keys.addresses.some((address) => sets.addressDeny.has(address) && !byOperator(address))) return false;
    if (keys.people.some((person) => sets.peopleDeny.has(person) && !sets.operators.has(person))) return false;
    const items = keys.addresses.filter((address) => address.startsWith(`${ITEM_KIND}:`));
    const isItem = items.length > 0;
    if (isItem) {
      if (items.some((item) => sets.itemDeny.has(item) && !byOperator(item))) return false;
      if (keys.people.some((person) => sets.makerDeny.has(person) && !sets.operators.has(person))) return false;
    }
    if (keys.topics.some((topic) => sets.topicDeny.has(topic))) return false;
    if (anyWord(sets.words, keys.texts)) return false;
    if (isItem) {
      if (params.curatedItems === true) {
        const allowed = items.some((item) => sets.itemAllow.has(item)) || keys.people.some((person) => sets.makerAllow.has(person) || sets.operators.has(person));
        if (!allowed) return false;
      }
    } else if (params.allowOnly === true) {
      const allowed = keys.addresses.some((address) => sets.addressAllow.has(address)) || keys.people.some((person) => sets.peopleAllow.has(person) || sets.operators.has(person));
      if (!allowed) return false;
    }
    if (params.topicsOnly === true && !keys.topics.some((topic) => sets.topicAllow.has(topic))) return false;
    return true;
  }
};
var accessMutesFilter = {
  id: MUTES_FILTER_ID,
  async evaluate(candidate, context, params) {
    const mutes = mutesOf(context);
    if (mutes === null) return true;
    const keys = accessKeysOf(candidate, params);
    if (keys.people.some((person) => mutes.peopleDeny.has(person))) return false;
    if (keys.topics.some((topic) => mutes.topicDeny.has(topic))) return false;
    if (keys.events.some((id) => mutes.events.has(id))) return false;
    return !anyWord(mutes.words, keys.texts);
  }
};
var HOLD_FILTER_ID = "access.hold";
var holdPrepared = /* @__PURE__ */ new WeakMap();
function holdOf(context) {
  const snapshot = context[ACCESS_CONTEXT_KEY];
  if (typeof snapshot !== "object" || snapshot === null) {
    throw new Error("no access snapshot in context.access: resolve one with resolveAccess and pass it with withAccess");
  }
  const cached = holdPrepared.get(snapshot);
  if (cached !== void 0) return cached;
  if (!isStringArray(snapshot.operators) || !Array.isArray(snapshot.lists) || typeof snapshot.namespace !== "string") {
    throw new Error("context.access is not an access snapshot (v1)");
  }
  const rows = snapshot.lists.map((row) => ({
    list: String(row.list),
    signer: String(row.signer),
    d: String(row.d),
    status: String(row.status),
    futureDated: isStringArray(row.futureDated) ? row.futureDated : []
  }));
  const main = (scope) => `${snapshot.namespace}:governance:${scope}:v1`;
  const itemAddress = rows.find((r) => r.list === "address-deny" && !r.d.startsWith(`${snapshot.namespace}:`))?.d;
  const itemUser = rows.find((r) => r.list === "user-deny" && !r.d.startsWith(`${snapshot.namespace}:`))?.d;
  const state = {
    operators: new Set(snapshot.operators),
    rows,
    mainDeny: { address: main("address-deny"), user: main("user-deny") },
    itemDeny: itemAddress !== void 0 && itemUser !== void 0 ? { address: itemAddress, user: itemUser } : null
  };
  holdPrepared.set(snapshot, state);
  return state;
}
var rowRead = (state, key, d) => isRead(state.rows.find((r) => r.signer === key && r.d === d));
var accessHoldFilter = {
  id: HOLD_FILTER_ID,
  async evaluate(candidate, context, params) {
    const state = holdOf(context);
    const sets = accessOf(context);
    const keys = accessKeysOf(candidate, params);
    if (keys.people.some((person) => state.operators.has(person))) return true;
    const items = keys.addresses.filter((address) => address.startsWith(`${ITEM_KIND}:`));
    const others = keys.addresses.filter((address) => !address.startsWith(`${ITEM_KIND}:`));
    if (others.some((address) => sets.addressAllow.has(address)) || items.some((item) => sets.itemAllow.has(item)) || keys.people.some((person) => sets.peopleAllow.has(person) || items.length > 0 && sets.makerAllow.has(person))) {
      return true;
    }
    const required = [];
    if (keys.people.length > 0) required.push(state.mainDeny.user);
    if (others.length > 0) required.push(state.mainDeny.address);
    if (items.length > 0 && state.itemDeny !== null) required.push(state.itemDeny.address, state.itemDeny.user);
    const holdFor = isStringArray(params.holdFor) && params.holdFor.length > 0 ? params.holdFor : null;
    const read = (d) => holdFor !== null ? holdFor.every((key) => rowRead(state, key, d)) : [...state.operators].some((key) => rowRead(state, key, d));
    return required.every(read);
  }
};

// ../access/src/notices.ts
var CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
function polymod(values) {
  const generators = [996825010, 642813549, 513874426, 1027748829, 705979059];
  let chk = 1;
  for (const value of values) {
    const top = chk >>> 25;
    chk = (chk & 33554431) << 5 ^ value;
    for (let i = 0; i < 5; i++) if (top >>> i & 1) chk ^= generators[i];
  }
  return chk;
}
function npubOf(hex) {
  if (!/^[0-9a-f]{64}$/.test(hex)) throw new TypeError("npubOf needs a key of 64 lowercase hex");
  const bytes = hex.match(/../g).map((pair) => parseInt(pair, 16));
  const words = [];
  let acc = 0;
  let bits = 0;
  for (const byte of bytes) {
    acc = acc << 8 | byte;
    bits += 8;
    while (bits >= 5) {
      bits -= 5;
      words.push(acc >>> bits & 31);
    }
  }
  if (bits > 0) words.push(acc << 5 - bits & 31);
  const hrp = "npub";
  const expanded = [...[...hrp].map((c) => c.charCodeAt(0) >>> 5), 0, ...[...hrp].map((c) => c.charCodeAt(0) & 31)];
  const mod = polymod([...expanded, ...words, 0, 0, 0, 0, 0, 0]) ^ 1;
  const checksum = Array.from({ length: 6 }, (_, i) => mod >>> 5 * (5 - i) & 31);
  return `${hrp}1${[...words, ...checksum].map((w) => CHARSET[w]).join("")}`;
}
function knownEmptyNotices(snapshot) {
  const lines = [];
  const answered = snapshot.relaysAnswered;
  for (const key of snapshot.operators) {
    const blockEmpty = snapshot.lists.some(
      (row) => row.signer === key && DENY_SCOPES.includes(row.list) && row.status === "known_empty"
    );
    if (!blockEmpty) continue;
    const how = (answered ?? 0) >= 2 ? `${answered} relays answered` : "known from an earlier load";
    lines.push(`No block list published for ${npubOf(key)} (${how}); showing everyone. Publish one with \`bitgate lists new\`.`);
  }
  if (answered === void 0 && snapshot.knownEmpty === void 0) {
    const unread = snapshot.lists.filter((row) => DENY_SCOPES.includes(row.list) && !isRead(row));
    if (unread.length > 0) {
      lines.push(
        "resolveAccess was given neither relaysAnswered nor knownEmpty, so a block list no relay had stays unread: strangers stay hidden until the operators publish lists. Unread: " + unread.map((row) => `${npubOf(row.signer)} ${row.d}`).join(", ") + "."
      );
    }
  }
  return lines;
}

// ../access/src/mutes.ts
import { hashObject as hashObject2 } from "./bitfeed.js";
var MUTE_LIST_KIND = 1e4;
function resolveMutes(options) {
  if (typeof options?.verify !== "function") {
    throw new TypeError("resolveMutes needs a signature check: pass { verify }. There is no unverified mode.");
  }
  if (!isHex64(options.viewer)) throw new TypeError("viewer must be 64 lowercase hex");
  if (!Number.isInteger(options.now)) throw new TypeError("now must be an integer number of unix seconds");
  const candidates = [];
  const futureDated = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of Array.isArray(options.events) ? options.events : []) {
    const event = signedCopy(raw);
    if (event === null || event.kind !== MUTE_LIST_KIND || event.pubkey !== options.viewer || seen.has(event.id)) continue;
    if (!checks(options.verify, event)) continue;
    seen.add(event.id);
    if (event.created_at > options.now + LIST_LIMITS.ahead) futureDated.push(event.id);
    else candidates.push(event);
  }
  const chosen = newest(candidates);
  const people = /* @__PURE__ */ new Set();
  const topics = /* @__PURE__ */ new Set();
  const words = /* @__PURE__ */ new Set();
  const events = /* @__PURE__ */ new Set();
  let skipped = 0;
  const read = (tags) => {
    for (const tag of tags) {
      const [name, value] = tag;
      if (name === "p" || name === "e") {
        if (isHex64(value)) (name === "p" ? people : events).add(value);
        else skipped += 1;
      } else if (name === "t" || name === "word") {
        const term = normalizeTerm(name, value);
        if (term === null) skipped += 1;
        else (name === "t" ? topics : words).add(term);
      }
    }
  };
  if (chosen !== null) read(chosen.tags);
  read(options.privateTags ?? []);
  const any = people.size + topics.size + words.size + events.size > 0;
  const body = {
    v: 1,
    viewer: options.viewer,
    people: [...people].sort(),
    topics: [...topics].sort(),
    words: [...words].sort(),
    events: [...events].sort(),
    status: chosen === null && !any ? "not_found" : any ? "ok" : "empty",
    ...chosen !== null ? { id: chosen.id } : {},
    futureDated,
    skipped
  };
  return { ...body, hash: hashObject2(body) };
}

// ../access/src/index.ts
function registerAccessProviders(registry) {
  return registry.registerFilter(ACCESS_FILTER_ID, accessListsFilter).registerFilter(MUTES_FILTER_ID, accessMutesFilter).registerFilter(HOLD_FILTER_ID, accessHoldFilter);
}
function accessEnforce(options = {}) {
  const hold = options.holdWhileUnread !== false;
  const fields = {
    ...options.address !== void 0 ? { address: [...options.address] } : {},
    ...options.people !== void 0 ? { people: [...options.people] } : {},
    ...options.topics !== void 0 ? { topics: [...options.topics] } : {},
    ...options.text !== void 0 ? { text: [...options.text] } : {}
  };
  return {
    filters: [
      {
        provider: ACCESS_FILTER_ID,
        params: {
          allowOnly: options.allowOnly === true,
          topicsOnly: options.topicsOnly === true,
          curatedItems: options.curatedItems === true,
          ...fields
        }
      },
      ...hold ? [{ provider: HOLD_FILTER_ID, params: { ...fields, ...options.holdFor !== void 0 ? { holdFor: [...options.holdFor] } : {} } }] : [],
      ...options.mutes === true ? [
        {
          provider: MUTES_FILTER_ID,
          params: { ...fields, ...options.events !== void 0 ? { events: [...options.events] } : {} }
        }
      ] : []
    ],
    // The default holds: say so once, so an application that never passes
    // relaysAnswered or knownEmpty learns why strangers stay hidden. An
    // explicit holdWhileUnread (true or false) is a choice made, and says nothing.
    notices: options.holdWhileUnread === void 0 ? [
      "access.hold is on by default: strangers are held while the operators' block lists are unread. If you pass neither relaysAnswered nor knownEmpty to resolveAccess, strangers stay hidden until the operators publish lists. Pass holdWhileUnread: true or false to choose, and silence this."
    ] : []
  };
}
function withMutes(context, mutes) {
  return { ...context, [MUTES_CONTEXT_KEY]: mutes };
}
function withAccess(context, snapshot) {
  return { ...context, [ACCESS_CONTEXT_KEY]: snapshot };
}
export {
  ACCESS_CONTEXT_KEY,
  ACCESS_FILTER_ID,
  ACCESS_SCOPES,
  CURATION_SET_KIND,
  DEFAULT_ADDRESS_FIELDS,
  DEFAULT_EVENT_FIELDS,
  DEFAULT_PEOPLE_FIELDS,
  DEFAULT_TEXT_FIELDS,
  DEFAULT_TOPIC_FIELDS,
  GOVERNANCE_KIND,
  HOLD_FILTER_ID,
  ITEM_KIND,
  LIST_LIMITS,
  MAX_OPERATORS,
  MUTES_CONTEXT_KEY,
  MUTES_FILTER_ID,
  MUTE_LIST_KIND,
  TERM_MAX_LENGTH,
  TERM_SCOPES,
  WORLD_KIND,
  accessEnforce,
  accessHoldFilter,
  accessKeysOf,
  accessListsFilter,
  accessMutesFilter,
  cleanCoordinate,
  governanceD,
  isHex64,
  isRead,
  isSignedShape,
  knownEmptyNotices,
  listFilters,
  matchesWord,
  newest,
  normalizeTerm,
  npubOf,
  parseCurationSet,
  parseListCoordinate,
  prepareHashtags,
  prepareText,
  readCurationSet,
  readGovernanceEntries,
  registerAccessProviders,
  resolveAccess,
  resolveCurationSet,
  resolveGovernanceList,
  resolveMutes,
  unreadOf,
  withAccess,
  withMutes,
  wordMatcher
};
//# sourceMappingURL=bitfeed-access.js.map
