// packages/sdk/src/no-answer.ts
var NO_ANSWER_HOLD = { first: 30, most: 600 };
function createNoAnswer(now, hold = NO_ANSWER_HOLD) {
  const kept = /* @__PURE__ */ new Map();
  return {
    held: (key) => {
      const k = kept.get(key);
      return !!k && now() < k.until;
    },
    due: (key) => {
      const k = kept.get(key);
      return !!k && now() >= k.until;
    },
    has: (key) => kept.has(key),
    asking: (key) => kept.get(key)?.until === Number.POSITIVE_INFINITY,
    ask(key) {
      const k = kept.get(key);
      kept.set(key, { until: Number.POSITIVE_INFINITY, hold: k?.hold ?? 0 });
    },
    noAnswer(key) {
      const last = kept.get(key)?.hold ?? 0;
      const next = last ? Math.min(hold.most, last * 2) : hold.first;
      kept.set(key, { until: now() + next * 1e3, hold: next });
    },
    forget: (key) => void kept.delete(key)
  };
}

// packages/sdk/src/relay-book.ts
import { BITRELAY, cleanRelayUrl, DISCOVERY, DISCOVERY_RELAYS, learnRelays, pickDiscovered, pickRelays, publishEvent, queryRelays, readRelayList, RELAY_DISCOVERY_KIND, RELAY_LIST_KIND, RELAY_PICK, usualBeside, verifyEvent, WRAP_KIND } from "@nswp/core";
var KEY = "nswp:relays";
var notes = null;
var read = () => {
  if (notes) return notes;
  try {
    const kept = JSON.parse(globalThis.localStorage?.getItem(KEY) ?? "{}");
    notes = kept && typeof kept === "object" && !Array.isArray(kept) ? kept : {};
  } catch {
    notes = {};
  }
  return notes;
};
function learnFrom(results, now = Date.now()) {
  notes = learnRelays(read(), results, now);
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(notes));
  } catch {
  }
}
function relaysWell(o, now = Date.now()) {
  return pickRelays({ ...o, notes: withMonitors(read()), now });
}
var openOf = (urls, to, at) => {
  const notes2 = withMonitors(read());
  return [...new Set(urls.map(cleanRelayUrl).filter(Boolean))].filter((u) => pickRelays({ own: [u], usual: [], notes: notes2, now: at, for: to }).relays.includes(u));
};
var withMonitors = (kept) => {
  if (!found?.closed.length) return kept;
  const next = { ...kept };
  for (const url of found.closed) next[url] = { ...next[url] ?? { ok: 0, failed: 0, at: found.at }, closed: { ...next[url]?.closed ?? {}, write: found.at } };
  return next;
};
async function sendWell(event, o) {
  const publish = o.publish ?? publishEvent;
  const now = o.now ?? (() => Date.now());
  const wrapped = event.kind === WRAP_KIND;
  const first = relaysWell({ own: o.own, usual: o.usual, for: "write", ...wrapped ? {} : { usualAtLeast: RELAY_PICK.usual } }, now());
  const onLate = (late) => learnFrom(late, now());
  const sent = await publish(first.relays, event, void 0, { onLate }).catch(() => ({ relays: Object.fromEntries(first.relays.map((r) => [r, "error: not sent"])) }));
  learnFrom(sent.relays, now());
  let took = 0;
  let others = 0;
  const count = (relays) => {
    for (const [url, said] of Object.entries(relays)) {
      if (said !== "ok") continue;
      took++;
      if (cleanRelayUrl(url) !== BITRELAY) others++;
    }
  };
  count(sent.relays);
  const tried = [...first.relays];
  if (others < RELAY_PICK.took && !(wrapped && took > 0)) {
    const rest = openOf(usualBeside(o.own, o.usual).filter((r) => !tried.includes(cleanRelayUrl(r))), "write", now());
    if (rest.length) {
      const again = await publish(rest, event).catch(() => ({ relays: Object.fromEntries(rest.map((r) => [r, "error: not sent"])) }));
      learnFrom(again.relays, now());
      count(again.relays);
      tried.push(...rest);
    }
  }
  if (others === 0 && maySendBackUp(tried, o) && event.kind !== WRAP_KIND) {
    const more = (await foundRelays({ not: tried, now, ...o.query ? { query: o.query } : {} })).open;
    for (let round = 0; round < BACKUP_ROUNDS && others === 0; round++) {
      const batch = more.slice(round * BACKUP_AT_ONCE, (round + 1) * BACKUP_AT_ONCE);
      if (!batch.length) break;
      const last = await publish(batch, event).catch(() => ({ relays: Object.fromEntries(batch.map((r) => [r, "error: not sent"])) }));
      learnFrom(last.relays, now());
      count(last.relays);
      tried.push(...batch);
    }
  }
  return { took, relays: tried, own: first.own };
}
async function askWell(filter, o) {
  const now = o.now ?? (() => Date.now());
  const asked = relaysWell(o, now()).relays;
  return queryBacked(asked, filter, o.timeoutMs ?? 4e3, { ...o.query ? { query: o.query } : {}, now, ...o.onEvent ? { onEvent: o.onEvent } : {}, ...soonOf(o) });
}
var soonOf = (o) => ({ ...o.soonMs !== void 0 ? { soonMs: o.soonMs } : {}, ...o.onRest ? { onRest: o.onRest } : {} });
async function askSoon(filter, o, use) {
  let first = false;
  let rest = null;
  const got = await askWell(filter, { ...o, soonMs: RELAY_PICK.soonMs, onRest: (all) => first ? use(all, true) : void (rest = all) }).catch(() => null);
  first = true;
  use(rest ?? got, !!rest || !got?.early);
}
var LIST_KEY = "nswp:relays:list";
var MENDED_KEY = "nswp:relays:mended";
var MENDED_FOR_MS = 24 * 3600 * 1e3;
var lists = /* @__PURE__ */ new Map();
var keptList = (who) => {
  try {
    const kept = JSON.parse(globalThis.localStorage?.getItem(LIST_KEY) ?? "null");
    return verifyEvent(kept) && kept.kind === RELAY_LIST_KIND && kept.pubkey === who ? kept : null;
  } catch {
    return null;
  }
};
var keepList = (list) => {
  try {
    globalThis.localStorage?.setItem(LIST_KEY, JSON.stringify(list));
  } catch {
  }
};
var mendedHere = {};
var mended = () => {
  try {
    const kept = JSON.parse(globalThis.localStorage?.getItem(MENDED_KEY) ?? "null");
    return kept && typeof kept === "object" && !Array.isArray(kept) ? kept : mendedHere;
  } catch {
    return mendedHere;
  }
};
var refusedReading = (said) => /^closed: (auth-required|restricted):/.test(said);
var ASK_WIDER = 2;
var askEach = async (urls, filter, ms, query, now, into, events) => {
  await Promise.all(
    urls.map(async (url) => {
      const got = await query([url], filter, ms).catch(() => ({ events: [], relays: { [url]: "error: not asked" } }));
      learnFrom(got.relays, now());
      const ids = /* @__PURE__ */ new Set();
      for (const e of got.events) {
        if (!verifyEvent(e)) continue;
        ids.add(e.id);
        events.set(e.id, e);
      }
      into.set(url, { said: got.relays[url] ?? Object.values(got.relays)[0] ?? "timeout", ids });
    })
  );
};
var newest = (events) => events.slice().sort((x, y) => y.created_at - x.created_at || (x.id < y.id ? -1 : 1))[0] ?? null;
var putBack = (note, asked, o) => {
  if (!o.publish && typeof document === "undefined") return;
  if (note.kind === WRAP_KIND) return;
  const done = mended();
  const at = o.now();
  const missing = [...asked.entries()].filter(([url, a]) => a.said === "eose" && !a.ids.has(note.id) && !(at - (done[`${url} ${note.id}`] ?? -Infinity) < MENDED_FOR_MS)).map(([url]) => url);
  const ownFirst = [...missing.filter((u) => o.first?.includes(u)), ...missing.filter((u) => !o.first?.includes(u))];
  const to = openOf(ownFirst, "write", at).slice(0, RELAY_PICK.mend);
  if (!to.length) return;
  const next = Object.fromEntries(Object.entries(done).filter(([, when]) => at - when < MENDED_FOR_MS));
  for (const url of to) next[`${url} ${note.id}`] = at;
  mendedHere = next;
  try {
    globalThis.localStorage?.setItem(MENDED_KEY, JSON.stringify(next));
  } catch {
  }
  void (o.publish ?? publishEvent)(to, note).then((sent) => learnFrom(sent.relays, o.now())).catch(() => null);
};
var askFirst = (urls, filter, most, grace, query, now, into, events, pending) => new Promise((done) => {
  let left = urls.length;
  let graceTimer = null;
  let oneMore = null;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (graceTimer) clearTimeout(graceTimer);
    if (oneMore) clearTimeout(oneMore);
    clearTimeout(cap);
    done();
  };
  const cap = setTimeout(finish, most);
  if (!left) return finish();
  for (const url of urls) {
    const asking = askEach([url], filter, most, query, now, into, events).then(() => {
      left--;
      if (events.size && !graceTimer) graceTimer = setTimeout(finish, grace);
      if (left === 0) finish();
      else if (left === 1 && !oneMore && urls.includes(BITRELAY) && !into.has(BITRELAY) && urls.some((u) => into.get(u)?.said === "eose")) oneMore = setTimeout(finish, RELAY_PICK.oneMoreMs);
    });
    pending?.push(asking);
  }
});
var listOf = async (who, o) => {
  const asked = /* @__PURE__ */ new Map();
  const events = /* @__PURE__ */ new Map();
  const best = relaysWell({ own: [], usual: o.usual, for: "read" }, o.now()).relays;
  await askFirst(best, { kinds: [RELAY_LIST_KIND], authors: [who], limit: 4 }, RELAY_PICK.listWaitMs, RELAY_PICK.graceMs, o.query, o.now, asked, events);
  const had = o.mine ? keptList(who) : lists.get(who) ?? null;
  const list = newest([...events.values(), ...had ? [had] : []].filter((e) => e.kind === RELAY_LIST_KIND && e.pubkey === who));
  if (!list) return null;
  if (o.mine) {
    keepList(list);
    putBack(list, asked, o);
  } else lists.set(who, list);
  return list;
};
async function relaysOf(who, o) {
  const known = o.mine ? keptList(who) : lists.get(who) ?? null;
  const coming = listOf(who, { usual: o.usual, mine: !!o.mine, query: o.query ?? queryRelays, ...o.publish ? { publish: o.publish } : {}, now: o.now ?? (() => Date.now()) }).catch(() => null);
  const list = known ?? await coming;
  return readRelayList(list ? [list] : [], who)?.write ?? [];
}
async function askOwn(filter, who, o) {
  const query = o.query ?? queryRelays;
  const now = o.now ?? (() => Date.now());
  const mine = !!o.mine;
  const first = o.timeoutMs ?? 4e3;
  const asked = /* @__PURE__ */ new Map();
  const events = /* @__PURE__ */ new Map();
  const pending = [];
  let bitrelay = false;
  const ask = (urls, ms) => {
    const next = urls.filter((u) => !asked.has(u) && !(bitrelay && u === BITRELAY));
    bitrelay ||= next.includes(BITRELAY);
    return askFirst(next, filter, ms, RELAY_PICK.graceMs, query, now, asked, events, pending);
  };
  const spare = /* @__PURE__ */ new Set();
  const telling = () => [...asked.entries()].filter(([url]) => !spare.has(url) && (url !== BITRELAY || asked.size === 1)).map(([, a]) => a);
  const answered = () => telling().filter((a) => a.said === "eose").length;
  const counted = () => telling().filter((a) => !refusedReading(a.said)).length;
  const known = mine ? keptList(who) : lists.get(who) ?? null;
  const coming = listOf(who, { usual: o.usual, mine, query, ...o.publish ? { publish: o.publish } : {}, now });
  const ownOf = (list2) => readRelayList(list2 ? [list2] : [], who)?.write ?? [];
  const firstPick = relaysWell({ own: ownOf(known), usual: o.usual, for: "read", usualAtLeast: 1 }, now()).relays;
  const list = await Promise.all([ask(firstPick, first), coming]).then(([, l]) => l ?? known);
  const own = ownOf(list);
  await ask(relaysWell({ own, usual: [], for: "read" }, now()).relays, first);
  if (mine && events.size === 0) {
    const rest = openOf(own, "read", now()).filter((u) => !asked.has(u));
    const askedOfOwn = () => own.filter((u) => asked.has(u)).length;
    for (let i = 0, wave = 1; i < rest.length && events.size === 0; i += RELAY_PICK.wave, wave++) {
      const batch = rest.slice(i, i + RELAY_PICK.wave);
      o.onWave?.(wave, askedOfOwn() + batch.length, own.length);
      await ask(batch, RELAY_PICK.waveMs);
    }
    if (events.size === 0 && answered() < Math.max(RELAY_PICK.least, moreThanHalf(counted()))) {
      const wider = openOf(usualBeside(own, o.usual), "read", now()).filter((u) => !asked.has(u)).slice(0, ASK_WIDER);
      if (wider.length) await ask(wider, RELAY_PICK.waveMs);
    }
    const late = [...asked.entries()].filter(([url, a]) => a.said === "timeout" && (url !== BITRELAY || asked.size === 1)).map(([url]) => url);
    for (let i = 0, wave = 1; i < late.length && events.size === 0; i += RELAY_PICK.wave, wave++) {
      o.onWave?.(wave, askedOfOwn(), own.length);
      await askFirst(late.slice(i, i + RELAY_PICK.wave), filter, RELAY_PICK.lateMs, RELAY_PICK.graceMs, query, now, asked, events, pending);
    }
  }
  if (answered() === 0 && events.size === 0 && mayAskBackUp([...asked.keys()], o)) {
    const more = (await foundRelays({ not: [...asked.keys()], ...o.query ? { query: o.query } : {}, now })).open.slice(0, BACKUP_AT_ONCE);
    for (const url of more) spare.add(url);
    if (more.length) await ask(more, first);
  }
  const all = [...events.values()];
  const saidBy = () => Object.fromEntries([...asked.entries()].filter(([url, a]) => a.ids.size > 0 || !spare.has(url) && (url !== BITRELAY || asked.size === 1)).map(([url, a]) => [url, a.said]));
  const relays = saidBy();
  let state = "found";
  if (!all.length) {
    const n = counted();
    const everyOne = !mine || openOf(own, "read", now()).every((u) => asked.has(u) || bitrelay && u === BITRELAY);
    const enough = mine ? surelyNone(relays, now()) : n > 0 && answered() >= Math.min(n, Math.max(3, Math.ceil(n / 2)));
    state = enough && everyOne ? "none" : "unreached";
  }
  const ownDevice = o.mine;
  const shown = newest(all);
  void Promise.all(pending).then(() => {
    const everything = [...events.values()];
    const latest = newest(everything);
    if (latest && shown && latest.id !== shown.id && latest.created_at > shown.created_at && o.onNewer)
      o.onNewer({ events: everything, state: "found", relays: saidBy(), own });
    if (ownDevice) {
      const note = newest([...everything, ...ownDevice.kept ? [ownDevice.kept] : []]);
      if (note && note.pubkey === who) putBack(note, asked, { ...o.publish ? { publish: o.publish } : {}, now, first: own });
    }
  });
  return { events: all, state, relays, own };
}
var FOUND_KEY = "nswp:relays:found";
var FOUND_FOR_MS = 24 * 3600 * 1e3;
var backup = true;
var found = null;
var finding = null;
var discoveryNow = () => Date.now();
var discoveryMiss = createNoAnswer(() => discoveryNow());
function relayBackup(on) {
  if (on !== void 0) backup = on;
  return backup;
}
function foundRelays(o = {}) {
  const now = o.now ?? (() => Date.now());
  const without = (all) => ({ open: all.open.filter((r) => !(o.not ?? []).includes(r)), closed: all.closed });
  if (!found) {
    try {
      const kept = JSON.parse(globalThis.localStorage?.getItem(FOUND_KEY) ?? "null");
      const list = (v) => Array.isArray(v) ? v.filter((r) => typeof r === "string" && /^wss:\/\//.test(r)).slice(0, 400) : [];
      if (kept && typeof kept.at === "number") found = { at: kept.at, open: list(kept.open), closed: list(kept.closed) };
    } catch {
    }
  }
  if (found && now() - found.at < FOUND_FOR_MS) return Promise.resolve(without(found));
  discoveryNow = now;
  if (!finding && discoveryMiss.held("discovery")) return Promise.resolve(without(found ?? { open: [], closed: [] }));
  finding ??= (async () => {
    discoveryMiss.ask("discovery");
    const since = Math.floor(now() / 1e3) - DISCOVERY.freshSec;
    const got = await (o.query ?? queryRelays)([...DISCOVERY_RELAYS], { kinds: [RELAY_DISCOVERY_KIND], since, limit: 500 }, 5e3).catch(() => null);
    const picked = pickDiscovered(got?.events ?? [], { now: Math.floor(now() / 1e3), most: 24 });
    if (!picked.open.length && !picked.closed.length) discoveryMiss.noAnswer("discovery");
    else {
      discoveryMiss.forget("discovery");
      found = { at: now(), ...picked };
      try {
        globalThis.localStorage?.setItem(FOUND_KEY, JSON.stringify(found));
      } catch {
      }
    }
    return picked;
  })().finally(() => {
    finding = null;
  });
  return finding.then(without);
}
var BACKUP_AT_ONCE = 4;
var BACKUP_ROUNDS = 3;
var mayAskBackUp = (relays, o) => backup && relays.length > 0 && (!!o.query || typeof document !== "undefined");
var maySendBackUp = (relays, o) => backup && relays.length > 0 && (o.publish ? !!o.query : !o.query && typeof document !== "undefined");
var answeredWell = (got) => {
  const all = Object.entries(got.relays);
  return all.some(([url, said]) => said === "eose" && (url !== BITRELAY || got.events.length > 0 || all.length === 1));
};
var withoutBareWord = (got) => answeredWell(got) || !(BITRELAY in got.relays) ? got : { ...got, relays: Object.fromEntries(Object.entries(got.relays).filter(([url]) => url !== BITRELAY)) };
async function queryBacked(relays, filter, timeoutMs = 4e3, o = {}) {
  const query = o.query ?? queryRelays;
  const now = o.now ?? (() => Date.now());
  const each = { ...o.onEvent ? { onEvent: o.onEvent } : {}, onLate: (late) => learnFrom(late, now()) };
  let known = {};
  const onRest = (whole) => {
    learnFrom(Object.fromEntries(Object.entries(whole.relays).filter(([url]) => known[url] === void 0)), now());
    o.onRest?.(withoutBareWord(whole));
  };
  const all = await query(relays, filter, timeoutMs, o.soonMs === void 0 ? each : { ...each, soonMs: o.soonMs, onRest });
  known = all.relays;
  learnFrom(all.relays, now());
  const got = withoutBareWord(all);
  if (!mayAskBackUp(relays, o) || answeredWell(got)) return got;
  const more = (await foundRelays({ not: relays, ...o })).open.slice(0, BACKUP_AT_ONCE);
  if (!more.length) return got;
  const again = await query(more, filter, timeoutMs, each).catch(() => null);
  if (!again) return got;
  learnFrom(again.relays, now());
  const byId = new Map([...got.events, ...again.events].map((e) => [e.id, e]));
  return { events: [...byId.values()], relays: { ...got.relays, ...again.relays } };
}
async function publishBacked(relays, event, o = {}) {
  const publish = o.publish ?? publishEvent;
  const now = o.now ?? (() => Date.now());
  const sent = await publish(relays, event, void 0, { onLate: (late) => learnFrom(late, now()) });
  learnFrom(sent.relays, now());
  if (!maySendBackUp(relays, o) || event.kind === WRAP_KIND || Object.values(sent.relays).some((said) => said === "ok")) return sent;
  const more = (await foundRelays({ not: relays, ...o.query ? { query: o.query } : {}, now })).open;
  const all = { ...sent.relays };
  for (let round = 0; round < BACKUP_ROUNDS; round++) {
    const batch = more.slice(round * BACKUP_AT_ONCE, (round + 1) * BACKUP_AT_ONCE);
    if (!batch.length) break;
    const again = await publish(batch, event).catch(() => null);
    if (!again) continue;
    learnFrom(again.relays, now());
    Object.assign(all, again.relays);
    if (Object.values(again.relays).some((said) => said === "ok")) break;
  }
  return { relays: all };
}
var SILENT_KEY = "nswp:relays:silent";
var SILENT_GONE = { times: 3, overMs: 24 * 3600 * 1e3, apartMs: 3600 * 1e3 };
var silentHere = {};
var silences = () => {
  let kept = null;
  try {
    kept = JSON.parse(globalThis.localStorage?.getItem(SILENT_KEY) ?? "null");
  } catch {
  }
  if (!kept || typeof kept !== "object" || Array.isArray(kept)) return { ...silentHere };
  const when = (n) => typeof n === "number" && Number.isFinite(n) && n > 0;
  const out = {};
  for (const [url, v] of Object.entries(kept)) {
    if (when(v)) out[url] = { since: v, last: v, times: 1 };
    else if (v && typeof v === "object") {
      const { since, last, times } = v;
      if (when(since) && when(last) && since <= last && Number.isInteger(times) && times > 0) out[url] = { since, last, times };
    }
  }
  return out;
};
var moreThanHalf = (n) => Math.floor(n / 2) + 1;
function surelyNone(relays, now, own) {
  const said = new Map(Object.entries(relays).map(([url, word]) => [cleanRelayUrl(url) || url, word]));
  const all = own ? [...new Set(own.map((url) => cleanRelayUrl(url) || url))] : [...said.keys()];
  const counting = all.length > 1 ? all.filter((url) => url !== BITRELAY) : all;
  if (counting.some((url) => !said.has(url))) return false;
  const asked = counting.map((url) => [url, said.get(url)]).filter(([, word]) => !refusedReading(word));
  const answered = asked.filter(([, said2]) => said2 === "eose").length;
  if (!answered) return false;
  const silent = silences();
  for (const [url, said2] of asked) {
    const had = silent[url];
    if (said2 === "eose") delete silent[url];
    else if (!had || had.last > now) silent[url] = { since: now, last: now, times: 1 };
    else if (now - had.last >= SILENT_GONE.apartMs) silent[url] = { since: had.since, last: now, times: had.times + 1 };
  }
  silentHere = Object.fromEntries(Object.entries(silent).sort((a, b) => b[1].last - a[1].last).slice(0, RELAY_PICK.kept));
  try {
    globalThis.localStorage?.setItem(SILENT_KEY, JSON.stringify(silentHere));
  } catch {
  }
  const gone = (s) => !!s && s.times >= SILENT_GONE.times && now - s.since >= SILENT_GONE.overMs;
  const n = asked.filter(([url, said2]) => said2 === "eose" || !gone(silent[url])).length;
  return answered >= (own ? n : Math.min(n, Math.max(3, moreThanHalf(n))));
}

// packages/sdk/src/unasked.ts
import { isTryingHost, publicAddressProblem } from "@nswp/core";
var pageHost = () => {
  try {
    return globalThis.location?.hostname ?? "";
  } catch {
    return "";
  }
};
var pageHref = () => {
  try {
    return globalThis.location?.href ?? "";
  } catch {
    return "";
  }
};
var pageBase = () => {
  try {
    return globalThis.document?.baseURI || pageHref();
  } catch {
    return pageHref();
  }
};
function mayFetchUnasked(url, host = pageHost(), page = pageHref(), base = page ? pageBase() || page : "") {
  if (typeof url !== "string" || !url) return false;
  let resolved;
  try {
    resolved = base ? new URL(url, base) : new URL(url);
  } catch {
    return false;
  }
  try {
    if (page && resolved.origin !== "null" && resolved.origin === new URL(page).origin) return !resolved.username && !resolved.password;
  } catch {
  }
  const problem = publicAddressProblem(resolved.href);
  if (!problem) return true;
  return problem !== "address" && !!host && isTryingHost(host);
}

export {
  NO_ANSWER_HOLD,
  createNoAnswer,
  learnFrom,
  relaysWell,
  sendWell,
  askWell,
  askSoon,
  relaysOf,
  askOwn,
  relayBackup,
  foundRelays,
  queryBacked,
  publishBacked,
  surelyNone,
  mayFetchUnasked
};
