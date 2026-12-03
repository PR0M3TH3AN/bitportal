/* BitFeed 0.2.0: @bitfeed/access, single-file browser build. MIT license.
 * Imports the engine from ./bitfeed.js, which must sit beside it.
 * https://github.com/PR0M3TH3AN/bitfeed */

// ../access/src/filter.ts
import { providers } from "./bitfeed.js";

// ../access/src/lists.ts
var GOVERNANCE_KIND = 30078;
var CURATION_SET_KIND = 30004;
var WORLD_KIND = 37300;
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
var ACCESS_SCOPES = ["user-allow", "user-deny", "address-allow", "address-deny"];
var HEX64 = /^[0-9a-f]{64}$/;
var HEX128 = /^[0-9a-f]{128}$/;
var NAMESPACE = /^[a-z0-9][a-z0-9._-]{0,63}$/;
var isHex64 = (value) => typeof value === "string" && HEX64.test(value);
function isSignedShape(event) {
  if (typeof event !== "object" || event === null) return false;
  const e = event;
  return Number.isInteger(e.kind) && e.kind >= 0 && Number.isInteger(e.created_at) && typeof e.content === "string" && Array.isArray(e.tags) && e.tags.every((tag) => Array.isArray(tag) && tag.every((part) => typeof part === "string")) && isHex64(e.id) && isHex64(e.pubkey) && typeof e.sig === "string" && HEX128.test(e.sig);
}
function checks(verify, event) {
  try {
    return verify({ ...event, tags: event.tags.map((tag) => [...tag]) }) === true;
  } catch {
    return false;
  }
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
function candidatesFor(events, q) {
  const candidates = [];
  const futureDated = [];
  const seen = /* @__PURE__ */ new Set();
  for (const event of events) {
    if (!isSignedShape(event)) continue;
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
  const entries = [];
  const seen = /* @__PURE__ */ new Set();
  let skipped = 0;
  for (const tag of tagsNamed(event, people ? "p" : "a")) {
    const entry = people ? isHex64(tag[1]) ? tag[1] : null : cleanAddress(tag[1]);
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
  if (typeof input !== "object" || input === null) {
    errors.add("not_an_event");
    return done(null);
  }
  const e = input;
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
  const parsed = parseCurationSet(event, { requireSigned: true, ...o.addressKind !== void 0 ? { addressKind: o.addressKind } : {} });
  if (!parsed.valid || parsed.list === null) return { ok: false, reason: "invalid", errors: parsed.errors };
  if (!checks(o.verify, event)) return { ok: false, reason: "bad_signature" };
  return {
    ok: true,
    id: event.id,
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

// ../access/src/filter.ts
var ACCESS_CONTEXT_KEY = "access";
var ACCESS_FILTER_ID = "access.lists";
var DEFAULT_ADDRESS_FIELDS = Object.freeze(["address", "id"]);
var DEFAULT_PEOPLE_FIELDS = Object.freeze(["author", "pubkey", "creator"]);
var prepared = /* @__PURE__ */ new WeakMap();
var isStringArray = (value) => Array.isArray(value) && value.every((entry) => typeof entry === "string");
function setsOf(context) {
  const snapshot = context[ACCESS_CONTEXT_KEY];
  if (typeof snapshot !== "object" || snapshot === null) {
    throw new Error("no access snapshot in context.access: resolve one with resolveAccess and pass it with withAccess");
  }
  const cached = prepared.get(snapshot);
  if (cached !== void 0) return cached;
  if (snapshot.v !== 1 || !isStringArray(snapshot.operators) || !isStringArray(snapshot.people?.allow) || !isStringArray(snapshot.people?.deny) || !isStringArray(snapshot.addresses?.allow) || !isStringArray(snapshot.addresses?.deny)) {
    throw new Error("context.access is not an access snapshot (v1)");
  }
  const sets = {
    operators: new Set(snapshot.operators),
    peopleAllow: new Set(snapshot.people.allow),
    peopleDeny: new Set(snapshot.people.deny),
    addressAllow: new Set(snapshot.addresses.allow),
    addressDeny: new Set(snapshot.addresses.deny)
  };
  prepared.set(snapshot, sets);
  return sets;
}
function fieldsParam(value, fallback) {
  return isStringArray(value) ? value : fallback;
}
function accessKeysOf(candidate, params = {}) {
  const addresses = /* @__PURE__ */ new Set();
  for (const field of fieldsParam(params.address, DEFAULT_ADDRESS_FIELDS)) {
    const coordinate = cleanCoordinate(providers.readField(candidate, field));
    if (coordinate !== null) addresses.add(coordinate);
  }
  const people = /* @__PURE__ */ new Set();
  for (const field of fieldsParam(params.people, DEFAULT_PEOPLE_FIELDS)) {
    const value = providers.readField(candidate, field);
    if (isHex64(value)) people.add(value);
  }
  for (const coordinate of addresses) people.add(coordinate.split(":")[1]);
  return { addresses: [...addresses], people: [...people] };
}
var accessListsFilter = {
  id: ACCESS_FILTER_ID,
  async evaluate(candidate, context, params) {
    const sets = setsOf(context);
    const { addresses, people } = accessKeysOf(candidate, params);
    if (addresses.some((address) => sets.addressDeny.has(address))) return false;
    if (people.some((person) => sets.peopleDeny.has(person) && !sets.operators.has(person))) return false;
    if (params.allowOnly === true) {
      return addresses.some((address) => sets.addressAllow.has(address)) || people.some((person) => sets.peopleAllow.has(person) || sets.operators.has(person));
    }
    return true;
  }
};

// ../access/src/snapshot.ts
import { hashObject } from "./bitfeed.js";
var MAX_OPERATORS = 4;
var sorted = (values) => [...new Set(values)].sort();
function parseListCoordinate(coordinate) {
  if (typeof coordinate !== "string") return null;
  const match = /^(\d+):([0-9a-f]{64}):([\s\S]+)$/.exec(coordinate);
  if (match === null || Number(match[1]) !== CURATION_SET_KIND) return null;
  return { signer: match[2], d: match[3] };
}
function statusOf(list, signer, d, result) {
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
    return { list, signer, d, status: "not_found", entries: 0, skipped: 0, futureDated: result.futureDated, warnings: [] };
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
  const operators = sorted(options.operators ?? []);
  if (operators.length < 1 || operators.length > MAX_OPERATORS || !operators.every(isHex64)) {
    throw new TypeError(`operators must be 1 to ${MAX_OPERATORS} keys, each 64 lowercase hex`);
  }
  if (!Number.isInteger(options.now)) {
    throw new TypeError("now must be an integer number of unix seconds");
  }
  const curationSets = (options.curationSets ?? []).map((coordinate) => {
    const parsed = parseListCoordinate(coordinate);
    if (parsed === null) throw new TypeError(`Not a curation set's coordinate (30004:<64 hex>:<d>): ${JSON.stringify(coordinate)}`);
    if (!operators.includes(parsed.signer)) {
      throw new TypeError(`${coordinate} is signed by a key that is not in operators; put its signer in the root first`);
    }
    return parsed;
  });
  const events = Array.isArray(options.events) ? options.events : [];
  const { verify, now, namespace } = options;
  const people = { allow: /* @__PURE__ */ new Set(), deny: /* @__PURE__ */ new Set() };
  const addresses = { allow: /* @__PURE__ */ new Set(), deny: /* @__PURE__ */ new Set() };
  const lists = [];
  for (const signer of operators) {
    for (const scope of ACCESS_SCOPES) {
      const result = resolveGovernanceList(events, { namespace, scope, signer, verify, now });
      lists.push(statusOf(scope, signer, governanceD(namespace, scope), result));
      if (!result.ok) continue;
      const target = scope === "user-allow" ? people.allow : scope === "user-deny" ? people.deny : scope === "address-allow" ? addresses.allow : addresses.deny;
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
      lists.push(statusOf("curation-set", signer, options.allowList, result));
      if (result.ok) for (const entry of result.entries) addresses.allow.add(entry);
    }
  }
  const read = new Set(options.allowList !== void 0 ? operators.map((key) => `${key}:${options.allowList}`) : []);
  for (const { signer, d } of curationSets) {
    if (read.has(`${signer}:${d}`)) continue;
    read.add(`${signer}:${d}`);
    const result = resolveCurationSet(events, { signer, d, verify, now, addressKind: options.addressKind ?? WORLD_KIND });
    lists.push(statusOf("curation-set", signer, d, result));
    if (result.ok) for (const entry of result.entries) addresses.allow.add(entry);
  }
  const body = {
    v: 1,
    namespace,
    operators,
    people: { allow: sorted(people.allow), deny: sorted(people.deny) },
    addresses: { allow: sorted(addresses.allow), deny: sorted(addresses.deny) },
    lists
  };
  return { ...body, hash: hashObject(body) };
}
function listFilters(o) {
  const authors = sorted(o.operators);
  return [
    { kinds: [GOVERNANCE_KIND], authors, "#d": ACCESS_SCOPES.map((scope) => governanceD(o.namespace, scope)) },
    ...o.allowList !== void 0 ? [{ kinds: [CURATION_SET_KIND], authors, "#d": [o.allowList] }] : [],
    ...(o.curationSets ?? []).flatMap((coordinate) => {
      const parsed = parseListCoordinate(coordinate);
      return parsed === null ? [] : [{ kinds: [CURATION_SET_KIND], authors: [parsed.signer], "#d": [parsed.d] }];
    })
  ];
}

// ../access/src/index.ts
function registerAccessProviders(registry) {
  return registry.registerFilter(ACCESS_FILTER_ID, accessListsFilter);
}
function accessEnforce(options = {}) {
  return {
    filters: [
      {
        provider: ACCESS_FILTER_ID,
        params: {
          allowOnly: options.allowOnly === true,
          ...options.address !== void 0 ? { address: [...options.address] } : {},
          ...options.people !== void 0 ? { people: [...options.people] } : {}
        }
      }
    ]
  };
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
  DEFAULT_PEOPLE_FIELDS,
  GOVERNANCE_KIND,
  LIST_LIMITS,
  MAX_OPERATORS,
  WORLD_KIND,
  accessEnforce,
  accessKeysOf,
  accessListsFilter,
  cleanCoordinate,
  governanceD,
  isHex64,
  isSignedShape,
  listFilters,
  newest,
  parseCurationSet,
  parseListCoordinate,
  readCurationSet,
  readGovernanceEntries,
  registerAccessProviders,
  resolveAccess,
  resolveCurationSet,
  resolveGovernanceList,
  withAccess
};
//# sourceMappingURL=bitfeed-access.js.map
