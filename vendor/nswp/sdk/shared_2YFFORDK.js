import {
  HOLD_AGAIN,
  allowScript,
  onItemsChange,
  pageItemKeep,
  scriptAllowed,
  setShowsItems,
  showsItems
} from "./shared_XI6EGEZE.js";
import {
  BUY_TOO_OFTEN,
  dropReceipt,
  keepReceipt,
  readKeptReceipt,
  receiptStore,
  refusedWords,
  rowHere,
  worldSigner
} from "./shared_CYB66FR6.js";
import {
  CHECKING_PAID,
  NOT_PAID,
  NOT_PAID_SOON,
  NO_RECEIPT_YET,
  askedName,
  certain,
  closedWord,
  paymentClosed
} from "./shared_YB3HQIRI.js";
import {
  askOwn,
  fileFaultLine,
  ownHostsOnly,
  sendWell,
  setOwnHostsOnly
} from "./shared_GIGW6D57.js";
import {
  arrivedSettings,
  copiedRefused,
  reportSettings
} from "./shared_SVWJED46.js";

// packages/sdk/src/cancelled.ts
import { CANCELLED_KIND, CANCELLED_NAME, CANCELLED_ROUTE, CANCELLED_SPLIT_CODE, cancelledAnswer, cleanMark, DEFAULT_RELAYS, queryRelays, readCancelled, RECEIPT_ISSUERS } from "@nswp/core";
var CANCELLED_RETRY_SEC = 300;
var CANCELLED_FRESH_SECONDS = 3600;
var CANCELLED_KEPT = { key: "nswp:cancelled", chars: 6e5, most: 40 };
var CANCELLED_SLOW_MS = 1500;
var cancelledOnRelays = async (issuer, names) => (await queryRelays([...DEFAULT_RELAYS], { kinds: [CANCELLED_KIND], authors: [issuer.pubkey], "#d": [...names], limit: names.length })).events;
async function fetchCancelled(issuer, part = null) {
  if (typeof fetch !== "function") return null;
  if (part !== null && !/^[0-9a-f]$/.test(part)) return null;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 6e3);
  try {
    const res = await fetch(`${issuer.service}${CANCELLED_ROUTE}${part === null ? "" : `/${part}`}`, { credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer", signal: ctl.signal });
    if (res.status === 409 && part === null) {
      const said = await res.json().catch(() => null);
      return said?.error?.code === CANCELLED_SPLIT_CODE ? CANCELLED_SPLIT_CODE : null;
    }
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
function createCancelled(o = {}) {
  const issuers = o.issuers ?? RECEIPT_ISSUERS;
  const source = o.source ?? fetchCancelled;
  const relays = o.relays === void 0 ? o.source ? null : cancelledOnRelays : o.relays;
  const store = o.storage === void 0 ? receiptStore() : o.storage;
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  const kept = /* @__PURE__ */ new Map();
  const nextTry = /* @__PURE__ */ new Map();
  const fetching = /* @__PURE__ */ new Map();
  const asking = /* @__PURE__ */ new Map();
  const split = /* @__PURE__ */ new Set();
  const silent = /* @__PURE__ */ new Set();
  const again = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of [...listeners]) {
      try {
        fn();
      } catch {
      }
    }
  };
  const said = (mark, issuer, at) => {
    const copies = [kept.get(`${issuer} *`), kept.get(`${issuer} ${mark[0]}`)].filter((c) => !!c);
    const newest = Math.max(...copies.map((c) => c.signedAt));
    const answers = copies.filter((c) => c.signedAt === newest).map((c) => cancelledAnswer(c, mark, at));
    const issued = copies.length ? Math.max(...copies.map((c) => c.issuedAt)) : null;
    return { said: answers.includes("cancelled") ? "cancelled" : answers.includes("clear") ? "clear" : "unknown", issued };
  };
  const take = (event) => {
    const read = readCancelled(event, { issuers });
    if (!read.ok) return null;
    const k = `${read.list.issuer.pubkey} ${read.list.part ?? "*"}`;
    const had = kept.get(k);
    if (had && had.signedAt >= read.list.signedAt) return false;
    kept.set(k, read.list);
    return true;
  };
  const readStored = () => {
    try {
      const text = store?.getItem(CANCELLED_KEPT.key);
      const notes = text && text.length <= CANCELLED_KEPT.chars ? JSON.parse(text) : null;
      if (!Array.isArray(notes)) return;
      for (const note of notes.slice(0, CANCELLED_KEPT.most)) {
        const read = readCancelled(note, { issuers });
        if (read.ok && now() < read.list.validUntil) take(note);
      }
    } catch {
    }
  };
  let looked = false;
  const load = () => {
    if (looked) return;
    looked = true;
    readStored();
  };
  const save = () => {
    if (!store) return;
    readStored();
    const notes = [];
    let room = CANCELLED_KEPT.chars - 2;
    for (const c of [...kept.values()].filter((l) => now() < l.validUntil).sort((a, b) => b.signedAt - a.signedAt).slice(0, CANCELLED_KEPT.most)) {
      const note = JSON.stringify(c.event);
      if (note.length + 1 > room) continue;
      room -= note.length + 1;
      notes.push(note);
    }
    try {
      store.setItem(CANCELLED_KEPT.key, `[${notes.join(",")}]`);
    } catch {
    }
  };
  const takeAll = (got) => {
    const took = (Array.isArray(got) ? got.slice(0, CANCELLED_KEPT.most) : [got]).map(take);
    if (took.includes(true)) {
      save();
      changed();
    }
    return took.some((t) => t !== null);
  };
  const fetchOne = (issuer, part) => {
    const key = `${issuer.pubkey} ${part ?? "*"}`;
    const under = fetching.get(key);
    if (under) return under;
    if (now() < (nextTry.get(key) ?? 0)) return Promise.resolve();
    nextTry.set(key, now() + CANCELLED_RETRY_SEC);
    const going = (async () => {
      let got = null;
      try {
        got = await source(issuer, part);
      } catch {
        got = null;
      }
      if (part === null && got === CANCELLED_SPLIT_CODE) {
        silent.delete(issuer.pubkey);
        return "split";
      }
      const any = takeAll(got);
      if (any) silent.delete(issuer.pubkey);
      else silent.add(issuer.pubkey);
      if (part !== null && !any) split.delete(issuer.pubkey);
    })().finally(() => fetching.delete(key));
    fetching.set(key, going);
    return going;
  };
  const fromRelays = (issuer, digit) => {
    const key = `${issuer.pubkey} relays ${digit}`;
    const under = asking.get(key);
    if (under) return under;
    if (!relays || now() < (nextTry.get(key) ?? 0)) return Promise.resolve();
    nextTry.set(key, now() + CANCELLED_RETRY_SEC);
    const going = (async () => {
      try {
        takeAll([...await relays(issuer, [CANCELLED_NAME, ...digit ? [`${CANCELLED_NAME}:${digit}`] : []])]);
      } catch {
      }
    })().finally(() => asking.delete(key));
    asking.set(key, going);
    return going;
  };
  const refresh = async (key, mark) => {
    const issuer = issuers.find((i) => i.pubkey === key);
    if (!issuer) return;
    load();
    const m = mark === void 0 ? "" : cleanMark(mark);
    const service = fromService(issuer, m);
    if (relays) {
      let slow;
      const late = new Promise((done) => slow = setTimeout(() => done(true), CANCELLED_SLOW_MS));
      const waited = silent.has(key) || await Promise.race([service.then(() => false), late]);
      clearTimeout(slow);
      if (waited || silent.has(key)) await fromRelays(issuer, m.slice(0, 1));
    }
    await service;
  };
  const fromService = async (issuer, m) => {
    const key = issuer.pubkey;
    if (!split.has(key)) {
      if (await fetchOne(issuer, null) !== "split") return;
      split.add(key);
    }
    if (m) await fetchOne(issuer, m[0]);
  };
  const answer = (mark, issuer) => {
    const m = cleanMark(mark);
    if (!m || !issuers.some((i) => i.pubkey === issuer)) return "unknown";
    load();
    const at = now();
    const known = said(m, issuer, at);
    if (known.said === "unknown" || known.issued === null || at - known.issued >= CANCELLED_FRESH_SECONDS) void refresh(issuer, m);
    const k = `${issuer} ${m}`;
    if (known.said === "cancelled" && !again.has(k)) {
      const left = known.issued === null ? 0 : known.issued + CANCELLED_FRESH_SECONDS - at;
      again.set(
        k,
        setTimeout(() => {
          again.delete(k);
          if (said(m, issuer, now()).said === "cancelled") answer(m, issuer);
        }, Math.min(CANCELLED_FRESH_SECONDS, left > 0 ? left : CANCELLED_FRESH_SECONDS) * 1e3)
      );
    }
    return known.said;
  };
  return {
    answer,
    take(event) {
      load();
      const took = take(event) === true;
      if (took) {
        save();
        changed();
      }
      return took;
    },
    refresh,
    onChange(fn) {
      listeners.add(fn);
      return () => void listeners.delete(fn);
    }
  };
}

// packages/sdk/src/paid-shown.ts
import { readProof, saysForSale } from "@nswp/core";
var CHECKED_MOST = 512;
function createPaidShown(o) {
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  const issuers = o.issuers;
  const checked = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  let wake;
  let wakeAt = Infinity;
  const changed = () => {
    for (const fn of [...listeners]) {
      try {
        fn();
      } catch {
      }
    }
  };
  o.cancelled.onChange(changed);
  const wakeBy = (ends) => {
    if (ends >= wakeAt) return;
    wakeAt = ends;
    clearTimeout(wake);
    wake = setTimeout(() => {
      wakeAt = Infinity;
      changed();
    }, Math.max(0, Math.min(2147e6, (ends - now()) * 1e3 + 50)));
  };
  const paid = (thing) => saysForSale(o.note(thing));
  const signed = (word, thing, holder) => {
    const k = `${holder}
${thing}
${word}`;
    if (checked.has(k)) return checked.get(k);
    const read = readProof(word, { thing, holder, now: 0, cancelled: () => "clear", ...issuers ? { issuers } : {} });
    const got = read.ok ? { ends: read.proof.ends, mark: read.proof.mark, issuer: read.proof.issuer.pubkey } : null;
    if (checked.size >= CHECKED_MOST) checked.delete(checked.keys().next().value);
    checked.set(k, got);
    return got;
  };
  return {
    paid,
    shows(member, thing) {
      if (!paid(thing)) return true;
      const holder = member.identity;
      if (!holder) return false;
      const at = now();
      for (const word of member.proofs ?? []) {
        const proof = signed(word, thing, holder);
        if (!proof || proof.ends !== null && at >= proof.ends) continue;
        if (o.cancelled.answer(proof.mark, proof.issuer) !== "clear") continue;
        if (proof.ends !== null) wakeBy(proof.ends);
        wakeBy(at + CANCELLED_FRESH_SECONDS);
        return true;
      }
      return false;
    },
    onChange(fn) {
      listeners.add(fn);
      return () => void listeners.delete(fn);
    }
  };
}

// packages/sdk/src/selling.ts
import { cancelledMark, readReceipt, readThingForSale, saysForSale as saysForSale2, SELLING_OPEN } from "@nswp/core";
var LOOK_AGAIN_MS = [4e3, 1e4, 2e4, 4e4, 9e4];
var ASK_AGAIN_MS = [5e3, 15e3, 45e3, 12e4, 3e5];
var askAgainAfter = (times) => ASK_AGAIN_MS[Math.min(times, ASK_AGAIN_MS.length) - 1];
var UNSURE = "That didn't finish. If you did pay, press Buy again: what you paid is looked for first, and you see what is left to pay before anything goes.";
var NOT_SOLD_HERE = "This world can't sell this yet.";
var NOT_LOOKED = `Couldn't look for it just now. Press "Look again" in a moment.`;
var SALE_WAITS = {
  "sign-in": "This is for sale. Sign in if you have it already.",
  again: "Can't check right now whether this is yours. It tries again by itself."
};
function salePrice(thing) {
  const sats = `${thing.sats.toLocaleString("en-US")} sat${thing.sats === 1 ? "" : "s"}`;
  if (thing.term === null) return sats;
  const days = thing.term / 86400;
  return Number.isInteger(days) ? `${sats} for ${days} day${days === 1 ? "" : "s"}` : `${sats} for ${Math.round(thing.term / 3600)} hours`;
}
var buyFrom = async (signer, thing) => {
  if (signer.buyAnswer) return signer.buyAnswer(thing);
  const got = await signer.buy(thing);
  return got ? { is: "bought", delivery: null, ...got, proof: got.proof ?? null } : { is: "unanswered" };
};
var haveFrom = async (signer, thing) => {
  try {
    if (signer.haveAnswer) return await signer.haveAnswer(thing);
    const got = await signer.have(thing);
    return got ? { is: "yours", ...got, proof: got.proof ?? null } : { is: "none" };
  } catch {
    return { is: "unanswered" };
  }
};
function createSelling(o) {
  const open = o.open ?? SELLING_OPEN;
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  const answered = /* @__PURE__ */ new Map();
  const asking = /* @__PURE__ */ new Map();
  const silent = /* @__PURE__ */ new Map();
  const unfinished = /* @__PURE__ */ new Map();
  const unsure = /* @__PURE__ */ new Map();
  const none = /* @__PURE__ */ new Set();
  const listeners = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of [...listeners]) {
      try {
        fn();
      } catch {
      }
    }
  };
  const forSale = (thing) => {
    if (!open) return null;
    const note = o.note(thing);
    if (!note) return null;
    const read = readThingForSale(note, thing, { ...o.issuers ? { issuers: o.issuers } : {}, ...o.platform ? { platform: o.platform } : {} });
    return read.ok ? read.thing : null;
  };
  const sold = (thing) => saysForSale2(o.note(thing));
  const store = o.storage === void 0 ? receiptStore() : o.storage;
  let lists = null;
  const cancelledLists = () => {
    if (!lists) {
      lists = o.cancelled ?? createCancelled({ now, ...o.issuers ? { issuers: o.issuers } : {} });
      lists.onChange(changed);
    }
    return lists;
  };
  const check = (thing, event) => {
    const me = o.me();
    if (!event || !me) return null;
    const r = readReceipt(event, { listing: thing, buyer: me, now: now(), ...o.issuers ? { issuers: o.issuers } : {} });
    if (!r.ok) return null;
    if (cancelledLists().answer(cancelledMark(r.receipt.fulfillment), r.receipt.issuer.pubkey) !== "cancelled") return { until: r.receipt.expiresAt };
    dropReceipt(me, thing, event.id, store);
    takenBack.add(key(thing));
    return null;
  };
  const takenBack = /* @__PURE__ */ new Set();
  const earlier = /* @__PURE__ */ new Map();
  const theirs = (thing, k) => {
    const me = o.me();
    if (!me) return null;
    if (!earlier.has(k)) earlier.set(k, readKeptReceipt(me, thing, store));
    for (const got of [answered.get(k), earlier.get(k)]) {
      const held = got ? check(thing, got.event) : null;
      if (got && held) {
        if (takenBack.delete(k)) keepReceipt(me, thing, got, store);
        return { event: got.event, proof: got.proof, until: held.until };
      }
    }
    return null;
  };
  const keepHere = (thing, k, got) => {
    const me = o.me();
    if (me && key(thing) === k && check(thing, got.event)) keepReceipt(me, thing, got, store);
  };
  const key = (thing) => `${o.me() ?? ""} ${thing}`;
  const waits = (k) => {
    if (!o.me()) return !unheard() ? "sign-in" : justCome() ? null : "again";
    return silent.has(k) ? "again" : null;
  };
  const unheard = () => !o.me() && !!o.who && !o.who.heard();
  let listening = null;
  const justCome = () => unheard() && (!listening || listening.times < 2);
  let hearing = false;
  const heardNow = () => {
    if (!listening || unheard()) return;
    clearTimeout(listening.timer);
    listening = null;
    changed();
  };
  const listen = (atOnce) => {
    if (!unheard()) return;
    if (!hearing) {
      hearing = true;
      o.who.onChange?.(heardNow);
    }
    if (atOnce) o.who.ask();
    if (listening) return;
    const next = (times) => {
      const timer = setTimeout(() => {
        if (!unheard()) return heardNow();
        o.who.ask();
        next(times + 1);
        if (times === 1) changed();
      }, askAgainAfter(times));
      listening = { times, timer };
    };
    next(1);
  };
  const ask = (thing, atOnce = false) => {
    if (!o.me()) return listen(atOnce);
    const signer = o.signer();
    const k = key(thing);
    const before = silent.get(k);
    if (!signer && before) return;
    if (answered.get(k) || asking.has(k) || !atOnce && (answered.has(k) || before && before.asked)) return;
    clearTimeout(before?.timer);
    asking.set(
      k,
      (signer ? haveFrom(signer, thing) : Promise.resolve({ is: "unanswered" })).then((r) => {
        asking.delete(k);
        if (r.is !== "unanswered" && !answered.get(k)) answered.set(k, r.is === "yours" ? { event: r.event, proof: r.proof } : null);
        if (r.is === "yours") keepHere(thing, k, { event: r.event, proof: r.proof });
        if (answered.has(k)) silent.delete(k);
        else {
          const times = (silent.get(k)?.times ?? 0) + 1;
          const again = () => {
            if (key(thing) !== k) return void silent.delete(k);
            if (o.signer()) return ask(thing, true);
            silent.set(k, { times, timer: setTimeout(again, askAgainAfter(times)), asked: false });
          };
          silent.set(k, { times, timer: setTimeout(again, askAgainAfter(times)), asked: !!signer });
        }
        changed();
      })
    );
  };
  const lookAgain = async (thing, k, name) => {
    const mine = {};
    unfinished.set(k, mine);
    none.delete(k);
    changed();
    for (const ms of LOOK_AGAIN_MS) {
      await new Promise((ok) => setTimeout(ok, ms));
      if (unfinished.get(k) !== mine || key(thing) !== k) return null;
      const signer = o.signer();
      const got = signer ? await haveFrom(signer, thing) : null;
      if (got?.is === "none") none.add(k);
      if (unfinished.get(k) !== mine || key(thing) !== k) return null;
      if (got?.is !== "yours" || !check(thing, got.event)) continue;
      keep(thing, k, got);
      return `The receipt came: ${name} is yours, in every world.`;
    }
    return `No receipt for ${name} yet. Press Buy again to look for it: what you paid is looked for first, and you see what is left to pay before anything goes.`;
  };
  const keep = (thing, k, got) => {
    answered.set(k, { event: got.event, proof: got.proof ?? null });
    keepHere(thing, k, { event: got.event, proof: got.proof ?? null });
    unfinished.delete(k);
    unsure.delete(k);
    clearTimeout(silent.get(k)?.timer);
    silent.delete(k);
    changed();
  };
  const lookNow = async (thing, k, name) => {
    const signer = o.signer();
    const got = signer ? await haveFrom(signer, thing) : { is: "unanswered" };
    if (got.is === "yours" && key(thing) === k && check(thing, got.event)) keep(thing, k, got);
    if (check(thing, answered.get(k)?.event ?? null)) return { ok: true, said: `${name} is yours, in every world.` };
    if (got.is === "unanswered") return { ok: false, said: NOT_LOOKED };
    if (unsure.has(k)) unsure.set(k, "looked");
    changed();
    return { ok: false, said: NO_RECEIPT_YET };
  };
  const afterClosed = (thing, k, name, later) => {
    unsure.set(k, "unknown");
    return new Promise((say) => {
      void lookAgain(thing, k, name).then((words) => {
        if (!words || !unsure.has(k)) return say(words);
        if (none.has(k)) unsure.set(k, "looked");
        changed();
        say(null);
      });
      const mine = unfinished.get(k);
      void later.then((a) => {
        if (unfinished.get(k) !== mine || key(thing) !== k) return;
        if (a.is === "bought" && check(thing, a.event)) {
          keep(thing, k, a);
          say(`${name} is yours, in every world.`);
        } else if (a.is === "bought" || a.is === "unconfirmed") {
          unsure.delete(k);
          changed();
        } else if (a.is === "declined") {
          unfinished.delete(k);
          unsure.delete(k);
          changed();
          say(NOT_PAID);
        }
      });
    });
  };
  return {
    open,
    async settled(thing, pressed = false) {
      if (!sold(thing)) return true;
      ask(thing, pressed);
      if (theirs(thing, key(thing))) return true;
      await asking.get(key(thing));
      return answered.has(key(thing));
    },
    answer(thing) {
      if (!sold(thing)) return { is: "free" };
      const sale = forSale(thing);
      const k = key(thing);
      if (!answered.has(k)) ask(thing);
      const held = theirs(thing, k);
      if (held) return { is: "yours", thing: sale, until: held.until, receipt: held.event, proof: held.proof };
      if (!answered.has(k) && !(sale && (unfinished.has(k) || unsure.has(k)))) {
        const why = waits(k);
        return { ...sale ? { is: "not-known", thing: sale } : { is: "not-here", asking: asking.has(k) || justCome() }, ...why ? { waits: why } : {} };
      }
      return sale ? { is: "for-sale", thing: sale, ...unfinished.has(k) ? { unfinished: true } : {}, ...unsure.has(k) ? { closed: unsure.get(k) } : {} } : { is: "not-here", asking: false };
    },
    own(thing) {
      const a = this.answer(thing);
      if (a.is === "free") return null;
      return { proof: a.is === "yours" ? a.proof : null };
    },
    async buy(thing, meanwhile) {
      const sale = forSale(thing);
      if (!sale) return { ok: false, said: sold(thing) ? NOT_SOLD_HERE : "That isn't for sale." };
      const signer = o.signer();
      if (!signer || !o.me()) return { ok: false, said: "Sign in to buy it: what you buy goes with you to every world." };
      const k = key(thing);
      if (unsure.get(k) === "checking") return { ok: false, said: CHECKING_PAID };
      if (unsure.get(k) === "unknown") return lookNow(thing, k, sale.name);
      let answer = await buyFrom(signer, thing).catch(() => ({ is: "unanswered" }));
      const later = answer.is === "unanswered" ? answer.later : void 0;
      if (later) {
        unsure.set(k, "checking");
        changed();
        meanwhile?.(CHECKING_PAID);
        let heard = null;
        void later.then((a) => heard = a, () => {
        });
        answer = await closedWord(later) ?? answer;
        if (answer.is === "unanswered" && key(thing) === k) {
          const got = await haveFrom(signer, thing);
          if (key(thing) === k && got.is === "yours" && check(thing, got.event)) {
            keep(thing, k, got);
            return { ok: true, said: `${sale.name} is yours, in every world.` };
          }
          answer = certain(heard) ?? answer;
        }
        if (answer.is === "declined") {
          unsure.delete(k);
          changed();
          return { ok: false, said: NOT_PAID };
        }
        if (key(thing) !== k) {
          unsure.set(k, "unknown");
          changed();
          return { ok: false, said: UNSURE };
        }
        if (answer.is === "unanswered") return { ok: false, said: paymentClosed(sale.sats), later: afterClosed(thing, k, sale.name, later) };
        unsure.delete(k);
        if (answer.is === "refused") changed();
      }
      if (answer.is === "bought" && check(thing, answer.event)) {
        keep(thing, k, answer);
        return { ok: true, said: `${sale.name} is yours, in every world.` };
      }
      if (answer.is === "bought" || answer.is === "unconfirmed") return { ok: false, said: "Paid, but the receipt isn't here yet. Don't pay again: it is being looked for.", later: lookAgain(thing, k, sale.name) };
      if (answer.is === "declined") return { ok: false, said: unfinished.has(k) ? `Nothing more was charged for ${sale.name}. Press Buy again when you want to finish it.` : `Not bought: nothing was charged for ${sale.name}.` };
      if (answer.is === "refused" && answer.why === "slow" && unfinished.has(k)) return { ok: false, said: `Nothing more was paid for ${sale.name}. Try again in a little while.` };
      return { ok: false, said: answer.is === "refused" ? answer.words : UNSURE };
    },
    onChange(fn) {
      listeners.add(fn);
      return () => void listeners.delete(fn);
    }
  };
}

// packages/sdk/src/bag.ts
import { BAG_KIND, BAG_LIMITS, bagIn, bagTints, changeBag, tintBag, DEFAULT_RELAYS as DEFAULT_RELAYS2, itemCoordinate, newestBag, publishEvent, queryRelays as queryRelays2, RELAY_PICK, SITE_MARKS, verifyEvent } from "@nswp/core";
var FRESH_MS = 6e4;
var ADD_REFUSED = {
  item: "This can't be added.",
  unread: "Your bag couldn't be read. Try again.",
  full: "Your bag is full.",
  slow: "Try again later."
};
function createBag(opts) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays2;
  const publish = opts.publish ?? publishEvent;
  const usual = () => opts.relays ?? DEFAULT_RELAYS2;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers2 = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers2) fn();
  };
  const keyFor = (who) => `nswp:bag:${who}`;
  const readKept = (who) => {
    try {
      const kept = JSON.parse(store?.getItem(keyFor(who)) ?? "null");
      return verifyEvent(kept) && kept.kind === BAG_KIND && kept.pubkey === who ? kept : null;
    } catch {
      return null;
    }
  };
  const keep = (bag) => {
    try {
      store?.setItem(keyFor(bag.pubkey), JSON.stringify(bag));
    } catch {
    }
  };
  const unsentKey = (who) => `nswp:bag:${who}:unsent`;
  const unsent = (who) => {
    try {
      return store?.getItem(unsentKey(who)) ?? null;
    } catch {
      return null;
    }
  };
  const markSent = (bag, took) => {
    try {
      if (took >= RELAY_PICK.took) store?.removeItem(unsentKey(bag.pubkey));
      else store?.setItem(unsentKey(bag.pubkey), bag.id);
    } catch {
    }
  };
  let known = null;
  let looking = null;
  let progress = null;
  const look = async (who) => {
    const kept = readKept(who);
    const onNewer = (later) => {
      const newer = newestBag(later.events.filter((e) => verifyEvent(e)), who);
      if (!newer || !known || known.who !== who || known.bag && newer.created_at <= known.bag.created_at) return;
      keep(newer);
      known = { ...known, bag: newer, answered: true };
      changed();
    };
    const onWave = (_wave, asked, of) => {
      if (opts.me() !== who) return;
      progress = { asked, of };
      changed();
    };
    const got = await askOwn({ kinds: [BAG_KIND], authors: [who], limit: 4 }, who, { usual: usual(), mine: { kept }, query, publish, timeoutMs: 4e3, now, onNewer, onWave }).catch(() => null).finally(() => progress = null);
    const answered = !!got && got.state !== "unreached";
    const own = got?.own ?? [];
    const found = newestBag((got?.events ?? []).filter((e) => verifyEvent(e)), who);
    const bag = found && kept ? kept.created_at > found.created_at ? kept : found : found ?? kept;
    if (kept && bag === kept && (unsent(who) === kept.id || answered && (!found || found.id !== kept.id)))
      void sendWell(kept, { own, usual: usual(), publish, query, now }).then((sent) => markSent(kept, sent.took)).catch(() => null);
    if (bag && bag !== kept) keep(bag);
    if (opts.me() !== who) return;
    known = { who, bag, answered, own, at: now(), none: !bag && got?.state === "none" };
    changed();
  };
  const inBag = (at) => at.bag || at.answered ? bagIn(at.bag) : null;
  const load = async (fresh = false) => {
    const who = opts.me();
    if (!who) {
      if (known) {
        known = null;
        changed();
      }
      return null;
    }
    if (known && known.who !== who) known = null;
    if (!fresh && known && now() - known.at < FRESH_MS) return inBag(known);
    looking ??= look(who).finally(() => {
      looking = null;
    });
    await looking;
    return known && known.who === who ? inBag(known) : null;
  };
  const change = async (itemIn2, adding, title) => {
    const who = opts.me();
    const it = title || "It";
    const item = itemCoordinate(itemIn2);
    if (!who) return { ok: false, why: "signed-out", said: "No bag is kept on this visit: nothing here holds a key of yours." };
    if (!opts.hand && adding && opts.addOne && (opts.mayAdd?.() ?? true) && item) return addOffered(who, item, it);
    if (!opts.hand) return { ok: false, why: "read-only", said: "Your bag is changed at your home, not from here." };
    if (!item) return { ok: false, why: "refused", said: "That isn't an item." };
    if (!opts.hand.ready()) return { ok: false, why: "not-allowed", said: "This place hasn't been let change your bag." };
    await load(true);
    const at = known && known.who === who ? known : null;
    if (!at) return { ok: false, why: "unreachable", said: "Your bag couldn't be looked for. Nothing was changed." };
    if (!at.bag) {
      if (!at.answered) return { ok: false, why: "unreachable", said: "No relay could be reached to find your bag, so nothing was changed. Try again in a moment." };
      if (!adding) return { ok: false, why: "already", said: `${it} isn't in your bag.` };
      if (!at.none) return { ok: false, why: "unreachable", said: "Too few of your relays answered to be sure you have no bag yet, so nothing was changed. Try again in a moment." };
    }
    const has = bagIn(at.bag).includes(item);
    if (adding === has) return { ok: true, why: "already", said: adding ? `${it} is already in your bag.` : `${it} isn't in your bag.` };
    const made = changeBag(at.bag, { ...adding ? { add: item } : { remove: item }, now: now() / 1e3, fromNothing: at.bag === null });
    const signed = made ? await opts.hand.sign(made).catch(() => null) : null;
    const same = signed && verifyEvent(signed) && signed.pubkey === who && signed.kind === BAG_KIND && JSON.stringify(signed.tags.filter((t) => !SITE_MARKS.includes(t[0] ?? ""))) === JSON.stringify(made.tags);
    if (!signed || !same) return { ok: false, why: "refused", said: signed ? "It couldn't be signed. Your bag is as it was." : refusedWords("It couldn't be signed. Your bag is as it was.") };
    keep(signed);
    known = { who, bag: signed, answered: true, own: at.own, at: now() };
    changed();
    const sent = await sendWell(signed, { own: at.own, usual: usual(), publish, query, now }).catch(() => null);
    markSent(signed, sent?.took ?? 0);
    if (!sent || sent.took === 0) return { ok: false, why: "not-sent", said: "Signed, but no relay took it. It is kept on this device and will be sent again." };
    const done = adding ? `${it} is in your bag. Anyone can see what is in it.` : `${it} is out of your bag.`;
    if (sent.took < RELAY_PICK.took) return { ok: true, said: `${done} Only ${sent.took === 1 ? "1 relay has" : `${sent.took} relays have`} it so far; it is sent again the next time your bag is looked at.` };
    return { ok: true, said: done };
  };
  const addOffered = async (who, item, it) => {
    await load().catch(() => null);
    const found = known && known.who === who ? known.bag : null;
    const got = await opts.addOne(item, found).catch(() => ({ refused: null }));
    if ("refused" in got) return { ok: false, why: "refused", said: got.refused ? ADD_REFUSED[got.refused] : "It wasn't put in your bag. Your bag is as it was." };
    if (got.event.pubkey !== who) return { ok: false, why: "refused", said: "It wasn't put in your bag. Your bag is as it was." };
    keep(got.event);
    known = { who, bag: got.event, answered: true, own: known?.own ?? [], at: now() };
    changed();
    if (got.had) return { ok: true, why: "already", said: `${it} is already in your bag.` };
    const sent = await sendWell(got.event, { own: known.own, usual: usual(), publish, query, now }).catch(() => null);
    markSent(got.event, sent?.took ?? 0);
    if (!sent || sent.took === 0) return { ok: false, why: "not-sent", said: "Signed, but no relay took it. It is kept on this device and will be sent again." };
    const done = `${it} is in your bag. Anyone can see what is in it.`;
    if (sent.took < RELAY_PICK.took) return { ok: true, said: `${done} Only ${sent.took === 1 ? "1 relay has" : `${sent.took} relays have`} it so far; it is sent again the next time your bag is looked at.` };
    return { ok: true, said: done };
  };
  let starting = null;
  const start = async (itemsIn) => {
    const who = opts.me();
    if (!who) return { ok: false, why: "signed-out", said: "No bag is kept on this visit: nothing here holds a key of yours." };
    if (!opts.hand) return { ok: false, why: "read-only", said: "Your bag is changed at your home, not from here." };
    if (!opts.hand.ready()) return { ok: false, why: "not-allowed", said: "This place hasn't been let change your bag." };
    const items = [...new Set(itemsIn.map((i) => itemCoordinate(i)).filter(Boolean))].slice(0, BAG_LIMITS.items);
    if (!items.length) return { ok: false, why: "refused", said: "There was nothing to put in your bag." };
    await load(true);
    const at = known && known.who === who ? known : null;
    if (!at) return { ok: false, why: "unreachable", said: "Your bag couldn't be looked for, so none was started." };
    if (at.bag) return { ok: false, why: "already", said: "You have a bag already. Nothing was put in it." };
    if (!at.none) return { ok: false, why: "unreachable", said: "Too few of your relays answered to be sure you have no bag, so none was started." };
    let made = null;
    for (const item of items) made = changeBag(made, { add: item, now: now() / 1e3, fromNothing: made === null }) ?? made;
    if (!made) return { ok: false, why: "refused", said: "There was nothing to put in your bag." };
    made = { ...made, created_at: Math.floor(now() / 1e3) };
    const signed = await opts.hand.sign(made).catch(() => null);
    const same = signed && verifyEvent(signed) && signed.pubkey === who && signed.kind === BAG_KIND && JSON.stringify(signed.tags.filter((t) => !SITE_MARKS.includes(t[0] ?? ""))) === JSON.stringify(made.tags);
    if (!signed || !same) return { ok: false, why: "refused", said: signed ? "It couldn't be signed. No bag was started." : refusedWords("It couldn't be signed. No bag was started.") };
    keep(signed);
    known = { who, bag: signed, answered: true, own: at.own, at: now() };
    changed();
    const sent = await sendWell(signed, { own: at.own, usual: usual(), publish, query, now }).catch(() => null);
    markSent(signed, sent?.took ?? 0);
    const many = items.length === 1 ? "1 thing" : `${items.length} things`;
    if (!sent || sent.took === 0) return { ok: false, why: "not-sent", said: `Your bag was started with ${many}, but no relay took it yet. It is kept on this device and will be sent again.` };
    return { ok: true, said: `Your bag is started, with ${many} in it. Anyone can see what is in it.` };
  };
  const TINTS_KEY = "nswp:tints";
  const keptTints = () => {
    try {
      const kept = JSON.parse(store?.getItem(TINTS_KEY) ?? "{}");
      return kept && typeof kept === "object" && !Array.isArray(kept) ? kept : {};
    } catch {
      return {};
    }
  };
  const tintTimers = /* @__PURE__ */ new Map();
  const writeTints = async (item) => {
    const who = opts.me();
    if (!who || !opts.hand?.ready()) return;
    await load(true);
    const at = known && known.who === who ? known : null;
    const made = at?.bag ? tintBag(at.bag, { item, tints: keptTints()[item] ?? {}, now: now() / 1e3 }) : null;
    const signed = made ? await opts.hand.sign(made).catch(() => null) : null;
    const same = signed && verifyEvent(signed) && signed.pubkey === who && signed.kind === BAG_KIND && JSON.stringify(signed.tags.filter((t) => !SITE_MARKS.includes(t[0] ?? ""))) === JSON.stringify(made.tags);
    if (!signed || !same) return;
    keep(signed);
    known = { who, bag: signed, answered: true, own: at?.own ?? [], at: now() };
    changed();
    const sent = await sendWell(signed, { own: at?.own ?? [], usual: usual(), publish, query, now }).catch(() => null);
    markSent(signed, sent?.took ?? 0);
  };
  return {
    tints(itemIn2) {
      const item = itemCoordinate(itemIn2);
      const fromBag = known && known.who === opts.me() ? bagTints(known.bag)[item] ?? {} : {};
      const here = keptTints()[item];
      const clean = (o) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter((e) => typeof e[1] === "string" && /^#[0-9a-f]{6}$/.test(e[1])));
      return { ...fromBag, ...clean(here) };
    },
    setTints(itemIn2, tints) {
      const item = itemCoordinate(itemIn2);
      if (!item) return;
      try {
        store?.setItem(TINTS_KEY, JSON.stringify({ ...keptTints(), [item]: tints }));
      } catch {
      }
      changed();
      if (!opts.hand) return;
      clearTimeout(tintTimers.get(item));
      tintTimers.set(item, setTimeout(() => void writeTints(item).catch(() => null), 2500));
    },
    items: () => known && known.who === opts.me() ? inBag(known) : null,
    looking: () => progress,
    load,
    canChange: () => !!opts.hand,
    canAdd: () => !!opts.hand || !!opts.addOne && (opts.mayAdd?.() ?? true),
    add: (item, title = "") => change(item, true, title),
    remove: (item, title = "") => change(item, false, title),
    start(items) {
      const before = starting;
      const run = (async () => {
        if (before) await before.catch(() => null);
        return start(items);
      })();
      starting = run;
      void run.finally(() => {
        if (starting === run) starting = null;
      });
      return run;
    },
    onChange(fn) {
      watchers2.add(fn);
      return () => void watchers2.delete(fn);
    }
  };
}

// packages/sdk/src/kept-stills.ts
var KEPT_STILL_GRACE_MS = 1500;
var KEPT_THUMB_MS = 2e4;
var KEPT_STILL_WRITE_MS = 300;
var keptStillIdle = (fn) => {
  const g = globalThis;
  if (g.requestIdleCallback) g.requestIdleCallback(fn, { timeout: KEPT_STILL_WRITE_MS });
  else setTimeout(fn, KEPT_STILL_WRITE_MS);
};
var keptStillDecode = (size) => async (picture) => {
  if (typeof document === "undefined" || typeof createImageBitmap === "undefined") return null;
  try {
    const bitmap = await createImageBitmap(picture);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const scale = Math.min(size / bitmap.width, size / bitmap.height);
    const w = bitmap.width * scale;
    const h = bitmap.height * scale;
    canvas.getContext("2d")?.drawImage(bitmap, (size - w) / 2, (size - h) / 2, w, h);
    bitmap.close();
    return canvas;
  } catch {
    return null;
  }
};
var keptStillEncode = (still) => new Promise((done) => {
  try {
    still.toBlob((blob) => done(blob), "image/webp", 0.9);
  } catch {
    done(null);
  }
});
function keptStills(inner, o = {}) {
  const keep = o.keep === void 0 ? pageItemKeep() : o.keep;
  const grace = o.graceMs ?? KEPT_STILL_GRACE_MS;
  const now = () => typeof performance === "undefined" ? Date.now() : performance.now();
  const idle = o.idle ?? keptStillIdle;
  const decode = o.decode ?? keptStillDecode(o.size ?? 256);
  const encode = o.encode ?? keptStillEncode;
  const watchers2 = /* @__PURE__ */ new Set();
  const tell = () => {
    for (const fn of [...watchers2]) fn();
  };
  const kept = /* @__PURE__ */ new Map();
  const looking = /* @__PURE__ */ new Map();
  const keeping = /* @__PURE__ */ new Set();
  const thumbs = /* @__PURE__ */ new Map();
  const thumbSince = /* @__PURE__ */ new Map();
  const thumbMs = o.thumbMs ?? KEPT_THUMB_MS;
  const keyOf = (item, tints) => `${item.model.sha256}|${Object.entries(tints ?? {}).sort(([a], [b]) => a < b ? -1 : 1).map(([slot, color]) => `${slot}=${color}`).join(",")}`;
  const thumbOf = (item, tints, key) => {
    const named = item.thumb;
    if (!named || !o.thumb) return null;
    if (o.refused?.(item) || inner.gaveUp?.(item, tints)) return null;
    let since = thumbSince.get(key);
    if (since === void 0) {
      thumbSince.set(key, since = now());
      setTimeout(tell, thumbMs + 1);
    }
    if (now() - since > thumbMs) return null;
    if (thumbs.has(named.sha256)) return thumbs.get(named.sha256) ?? null;
    thumbs.set(named.sha256, null);
    void o.thumb(item).then((bytes) => bytes ? decode(new Blob([bytes])) : null).then((canvas) => {
      if (!canvas) return;
      thumbs.set(named.sha256, canvas);
      tell();
    }).catch(() => {
    });
    return null;
  };
  const keepDrawn = (key, item, tints, picture) => {
    if (!keep || keeping.has(key)) return;
    keeping.add(key);
    kept.set(key, picture);
    idle(
      () => void encode(picture).then((blob) => blob ? keep.keepStill(item.model.sha256, tints ?? {}, blob) : void 0).catch(() => {
      })
    );
  };
  const still = (item, tints) => {
    if (!showsItems()) return null;
    const key = keyOf(item, tints);
    const had = kept.get(key);
    if (had) return had;
    if (keep && had === void 0 && keep.mayHaveStills() && !(looking.has(key) && now() - looking.get(key) > grace)) {
      if (!looking.has(key)) {
        looking.set(key, now());
        if (grace > 0) setTimeout(() => looking.has(key) && tell(), grace + 1);
        void keep.still(item.model.sha256, tints ?? {}).then((blob) => blob ? decode(blob) : null).catch(() => null).then((canvas) => {
          looking.delete(key);
          if (kept.get(key)) return;
          kept.set(key, canvas);
          if (canvas || !keeping.has(key)) tell();
        });
      }
      return thumbOf(item, tints, key);
    }
    const drawn = inner.still(item, tints);
    if (drawn) {
      keepDrawn(key, item, tints, drawn);
      return drawn;
    }
    return thumbOf(item, tints, key);
  };
  return {
    still,
    // The chosen thing turns, drawn from its model; until it can be, it is shown still, as kept.
    turning: (item, tints, moving) => showsItems() ? inner.turning(item, tints, moving) ?? still(item, tints) : null,
    onChange(fn) {
      watchers2.add(fn);
      inner.onChange(fn);
    }
  };
}

// packages/sdk/src/shows-bought.ts
var KEY = "nswp:shows-bought";
var watchers = /* @__PURE__ */ new Set();
var shown = null;
function showsBought() {
  if (shown !== null) return shown;
  let kept = null;
  try {
    kept = globalThis.localStorage?.getItem(KEY) ?? null;
  } catch {
  }
  shown = kept !== "off";
  return shown;
}
function setShowsBought(on) {
  showsBought();
  if (shown === on) return;
  shown = on;
  try {
    if (on) globalThis.localStorage?.removeItem(KEY);
    else globalThis.localStorage?.setItem(KEY, "off");
  } catch {
  }
  for (const fn of [...watchers]) {
    try {
      fn();
    } catch {
    }
  }
}
function onBoughtChange(fn) {
  watchers.add(fn);
  return () => void watchers.delete(fn);
}

// packages/sdk/src/bagging.ts
import { canBeWorn, cleanSettings, decodeNaddr, ITEM_KIND, isTryingItem, itemAllowed, itemCoordinate as itemCoordinate2, ITEM_REFUSED_WORDS, PINNED_ITEMS_MOST, TINT_PALETTE } from "@nswp/core";
var HELD_KEY = "nswp:holding";
function keptHolding() {
  try {
    const kept = globalThis.localStorage?.getItem(HELD_KEY);
    return kept ? cleanSettings({ holding: JSON.parse(kept) }).holding : void 0;
  } catch {
    return void 0;
  }
}
var WORN_KEY = "nswp:wearing";
function keptWearing() {
  try {
    const kept = globalThis.localStorage?.getItem(WORN_KEY);
    return kept ? cleanSettings({ wearing: JSON.parse(kept) }).wearing : void 0;
  } catch {
    return void 0;
  }
}
function keepWearing(worn) {
  try {
    globalThis.localStorage?.setItem(WORN_KEY, JSON.stringify(worn));
  } catch {
  }
}
var PINNED_KEY = "nswp:bag:pinned";
function keptPinned() {
  try {
    const kept = globalThis.localStorage?.getItem(PINNED_KEY);
    return kept ? cleanSettings({ pinnedItems: JSON.parse(kept) }).pinnedItems ?? null : null;
  } catch {
    return null;
  }
}
function keepPinned(list) {
  try {
    globalThis.localStorage?.setItem(PINNED_KEY, JSON.stringify(list));
  } catch {
  }
}
function keepHolding(held) {
  try {
    globalThis.localStorage?.setItem(HELD_KEY, JSON.stringify(held));
  } catch {
  }
}
var PAGE = 24;
var TRYING_WORDS = "Not published: seen only by you, on this machine.";
function itemIn(text) {
  if (typeof text !== "string") return "";
  const plain = itemCoordinate2(/37303:[0-9a-f]{64}:[a-z0-9][a-z0-9-]{0,63}/.exec(text)?.[0]);
  if (plain) return plain;
  const address = /naddr1[02-9ac-hj-np-z]{20,400}/.exec(text)?.[0];
  if (!address) return "";
  try {
    const to = decodeNaddr(address);
    return to.kind === ITEM_KIND ? itemCoordinate2(`${ITEM_KIND}:${to.pubkey}:${to.identifier}`) : "";
  } catch {
    return "";
  }
}
var forSaleWords = (sale) => sale.is === "not-here" ? ": for sale, not here yet" : sale.is === "for-sale" || sale.is === "not-known" ? `: for sale, ${salePrice(sale.thing)}` : sale.is === "yours" ? showsBought() ? ", yours" : ", yours, only you see it" : "";
function addBagControls(controls, opts) {
  const allowedHere = (item) => opts.rule() === "none" || itemAllowed({ items: opts.rule(), ...opts.itemLists?.() }, item);
  const refusedHere = (item) => allowedHere(item) ? "" : `: ${ITEM_REFUSED_WORDS}`;
  const { bag, items } = opts;
  const selling = opts.selling ?? (items.note ? createSelling({ note: (thing) => items.note(thing), signer: () => null, me: opts.me }) : void 0);
  let shown2 = [];
  let chosen = null;
  let pages = 1;
  let wasMe = null;
  let looked = false;
  let lookingNow = false;
  let asking = "";
  let taking = "";
  const say = (text) => controls.say(text);
  const wanted = /* @__PURE__ */ new Set();
  let wantQueued = false;
  const want = (item) => {
    if (items.known(item)) return;
    wanted.add(item);
    if (wantQueued) return;
    wantQueued = true;
    queueMicrotask(() => {
      wantQueued = false;
      const now = [...wanted];
      wanted.clear();
      for (const thing of now) void items.describe(thing).then((found) => found && soon());
    });
  };
  const previews = opts.previews ? keptStills(opts.previews, { ...opts.keep !== void 0 ? { keep: opts.keep } : {}, ...items.thumb ? { thumb: (item) => items.thumb(item) } : {}, ...items.elsewhere ? { refused: (item) => items.elsewhere({ model: item.model, script: null }) } : {} }) : null;
  const still = (item) => () => {
    const described = items.known(item);
    return described && previews && showsItems() ? previews.still(described, bag.tints(item)) : null;
  };
  const titleOf = (item) => items.known(item)?.title ?? item.split(":")[2] ?? "an item";
  const wearing = () => opts.wearing?.() ?? "";
  const isHat = (item) => {
    const described = items.known(item);
    return !!opts.wear && !!described && canBeWorn(described);
  };
  const inUse = (item) => opts.holding() === item || !!item && wearing() === item;
  const change = (item, adding) => {
    const now = async () => {
      const done = await (adding ? bag.add(item, titleOf(item)) : bag.remove(item, titleOf(item)));
      say(done.said);
      refresh();
    };
    if (!(adding ? bag.canAdd() : bag.canChange())) return say("Your bag is changed at your home, not from here.");
    if (opts.allowed && !opts.allowed() && opts.ask) return say(opts.ask(() => void now()));
    void now();
  };
  const buyIt = async (item, meanwhile = say) => {
    const done = await selling.buy(item, meanwhile);
    refresh();
    void done.later?.then((words) => {
      if (words) say(words);
      refresh();
    });
    return done;
  };
  const saleOf = (item) => selling?.answer(item) ?? { is: "free" };
  const priced = (item) => {
    const sale = saleOf(item);
    if (sale.is === "not-here") return { elsewhere: true };
    if (sale.is === "yours") return { bought: true };
    return sale.is === "for-sale" || sale.is === "not-known" ? { price: salePrice(sale.thing) } : {};
  };
  const notTheirs = (item) => {
    const sale = saleOf(item);
    if ((sale.is === "not-here" || sale.is === "not-known") && sale.waits) return SALE_WAITS[sale.waits];
    if (sale.is === "not-here") return sale.asking ? "Checking whether you have it already: a moment." : `${titleOf(item)} is for sale, but not here. ${NOT_SOLD_HERE}`;
    return sale.is === "for-sale" || sale.is === "not-known" ? `${sale.thing.name} is for sale, ${salePrice(sale.thing)}. Buy it to hold it or wear it: then it's yours, in every world.` : null;
  };
  const maybeSold = (item) => !items.known(item) || saleOf(item).is !== "free";
  const lockedNow = async (item) => {
    if (!items.known(item)) await items.describe(item);
    await selling?.settled(item, true);
    return notTheirs(item);
  };
  const holdIt = async (item, again = HOLD_AGAIN) => {
    if (maybeSold(item)) {
      taking = item;
      refresh();
      const locked = await lockedNow(item);
      taking = "";
      if (locked) return { ok: false, said: locked };
    }
    const wasOff = !showsItems();
    if (wasOff) setShowsItems(true);
    taking = item;
    putAway = false;
    refresh();
    let done;
    try {
      done = await opts.hold(item, bag.tints(item));
    } catch {
      done = { ok: false, said: "That couldn't be taken in hand just now." };
    }
    taking = "";
    asking = !done.ok && done.said.includes(HOLD_AGAIN) ? item : "";
    done = { ok: done.ok, said: done.said.replace(HOLD_AGAIN, again) };
    return { ok: done.ok, said: wasOff ? `Items are on for you again, here and in the next world. ${done.said}` : done.said };
  };
  const wearIt = async (item) => {
    if (maybeSold(item)) {
      puttingOn = item;
      refresh();
      const locked = await lockedNow(item);
      puttingOn = "";
      if (locked) return { ok: false, said: locked };
    }
    const wasOff = !showsItems();
    if (wasOff) setShowsItems(true);
    puttingOn = item;
    tookOff = false;
    refresh();
    let done;
    try {
      done = await opts.wear(item, bag.tints(item));
    } catch {
      done = { ok: false, said: "That couldn't be put on just now." };
    }
    puttingOn = "";
    return { ok: done.ok, said: wasOff ? `Items are on for you again, here and in the next world. ${done.said}` : done.said };
  };
  const takeOffNow = async () => {
    tookOff = true;
    say((await opts.wear("")).said);
    refresh();
  };
  let askedWords = "";
  const saidUnkept = /* @__PURE__ */ new Set();
  const bagQuietly = async (item, me) => {
    if (!me || !bag.canAdd()) return saidUnkept.has(item) ? null : (saidUnkept.add(item), bagIt(item, me));
    if (opts.allowed && !opts.allowed() && opts.ask) return bagIt(item, me);
    const done = await bag.add(item, titleOf(item));
    return done.ok ? null : done.said;
  };
  const bagIt = async (item, me) => {
    if (!me) return "It isn't kept: no bag is kept on this visit.";
    if (!bag.canAdd()) return "Your bag isn't changed from here: it is kept by your own client.";
    if (opts.allowed && !opts.allowed() && opts.ask) {
      say(opts.ask(() => void bag.add(item, titleOf(item)).then((done) => (say(done.said), refresh()))));
      return null;
    }
    return (await bag.add(item, titleOf(item))).said;
  };
  const pressThing = (item, again = "Press it again to take it.") => async () => {
    chosen = item;
    if (taking === item || puttingOn === item) return say("It is on its way: its files are being fetched and checked.");
    if (opts.wear && wearing() === item) return takeOffNow();
    if (opts.holding() === item) {
      putAway = true;
      say((await opts.hold("")).said);
      return refresh();
    }
    if (opts.rule() === "none") {
      refresh();
      return say(`Can't be held here: ${opts.place?.() || "this place"} doesn't have items.`);
    }
    if (!allowedHere(item)) {
      refresh();
      return say(`${titleOf(item)}: ${ITEM_REFUSED_WORDS}.`);
    }
    const me = opts.me();
    const inBag = !!me && (bag.items() ?? []).includes(item);
    if (opts.wear && !items.known(item)) await items.describe(item);
    const own = !isHat(item) && !!items.known(item)?.does?.use;
    const [done, bagged] = await Promise.all([isHat(item) ? wearIt(item) : holdIt(item, again), inBag || isTryingItem(item) ? Promise.resolve(null) : own ? bagQuietly(item, me) : bagIt(item, me)]);
    if (askedWords) controls.signal(`hush:${askedWords}`);
    askedWords = "";
    const words = [done.ok && own ? "" : done.said, bagged ?? ""].filter(Boolean).join(" ");
    if (words) say(words);
    if (!done.ok) askedWords = words;
    refresh();
  };
  const fromCopy = async () => {
    let text = "";
    const keyboard = opts.presenting?.() ? opts.keyboard?.() ?? null : null;
    if (keyboard) text = await keyboard.ask({ title: "The item's address: naddr1\u2026 Paste it, or type it.", fits: "plain", maxLength: 420 }).catch(() => null) ?? "";
    else {
      try {
        text = await (opts.copied ? opts.copied() : navigator.clipboard.readText());
      } catch {
        return say(copiedRefused("Copy an item's address"));
      }
    }
    const item = itemIn(text);
    if (!item) return say("That isn't an item's address. Copy one from the place that keeps the item, and press again.");
    const described = await items.describe(item);
    if (!described) return say("No description of that item could be found, so it wasn't put in your bag.");
    chosen = item;
    change(item, true);
  };
  let cardActs = [];
  let pinned = (() => {
    const came = arrivedSettings().pinnedItems;
    if (came) keepPinned(came);
    return came ? [...came] : keptPinned();
  })();
  const setPinned = (list) => {
    pinned = list.slice(0, PINNED_ITEMS_MOST);
    keepPinned(pinned);
  };
  reportSettings(
    "pinnedItems",
    () => pinned ? { pinnedItems: pinned } : {},
    // Their own client says what they keep there now: taken as their own press would be.
    (said) => {
      if (!said.pinnedItems) return;
      setPinned(said.pinnedItems);
      refresh();
    }
  );
  let putAway = false;
  let tookOff = false;
  let puttingOn = "";
  let cameWearing = (() => {
    const came = arrivedSettings().wearing ?? keptWearing();
    return came && typeof came === "object" ? came : null;
  })();
  const wearOn = async (has) => {
    const came = cameWearing;
    cameWearing = null;
    if (!came || !opts.wear || wearing() || opts.rule() === "none" || !showsItems() || !has.includes(came.item)) return;
    const described = await items.describe(came.item);
    if (!described || !canBeWorn(described) || wearing()) return;
    if (selling && !await selling.settled(came.item)) return void (cameWearing ??= came);
    if (notTheirs(came.item) || wearing()) return;
    puttingOn = came.item;
    refresh();
    let done = { ok: false, said: "" };
    try {
      done = await opts.wear(came.item, came.tints ?? bag.tints(came.item));
    } catch {
    }
    puttingOn = "";
    if (done.ok) say(`${described.title} is still on your head.`);
    refresh();
  };
  let cameHolding = (() => {
    const came = arrivedSettings().holding ?? keptHolding();
    return came && typeof came === "object" ? came : null;
  })();
  const carryOn = async (has) => {
    const came = cameHolding;
    cameHolding = null;
    if (!came || opts.holding() || opts.rule() === "none" || !showsItems() || !has.includes(came.item)) return;
    const described = await items.describe(came.item);
    if (!described || opts.holding()) return;
    if (selling && !await selling.settled(came.item)) return void (cameHolding ??= came);
    if (notTheirs(came.item) || opts.holding()) return;
    if (described.script && came.script === described.script.sha256) allowScript(described.script.sha256);
    taking = came.item;
    refresh();
    let done = { ok: false, said: "" };
    try {
      done = await opts.hold(came.item, came.tints ?? bag.tints(came.item));
    } catch {
    }
    taking = "";
    if (done.ok) say(`${items.known(came.item)?.title ?? "What you were holding"} is still in your hand.`);
    refresh();
  };
  let drawnHolding = "";
  let drawnWearing = "";
  const refresh = () => {
    drawnHolding = opts.holding();
    drawnWearing = wearing();
    const held = heldNow();
    if (held !== void 0) keepHolding(held);
    const wornThrough = wornNow();
    if (wornThrough !== void 0 && opts.wear) keepWearing(wornThrough);
    for (const id of shown2) controls.remove(id);
    shown2 = [];
    const me = opts.me();
    if (me !== wasMe) {
      wasMe = me;
      chosen = null;
      pages = 1;
      looked = false;
    }
    const has = me ? bag.items() : null;
    const rule = opts.rule();
    if (has && cameHolding) void carryOn(has);
    if (has && cameWearing) void wearOn(has);
    const offers = () => [...new Set((opts.offered?.() ?? []).map((i) => itemCoordinate2(i)).filter((i) => i && !(has ?? []).includes(i)))].slice(0, 12);
    const add = (...actions) => {
      for (const a of actions) shown2.push(a.id);
      controls.add(...actions.map((a) => ({ section: "bag", ...a })));
    };
    for (const item of pinned ?? []) {
      want(item);
      add({
        id: `bag-kept-${item.split(":")[1].slice(0, 8)}-${item.split(":")[2]}`.slice(0, 60),
        kept: true,
        icon: "save",
        picture: still(item),
        on: () => inUse(item),
        faint: () => opts.rule() === "none" || !allowedHere(item),
        label: () => `${titleOf(item)}${opts.holding() === item ? ", in your hand: press to put it away" : wearing() === item ? ", on your head: press to take it off" : ""}, kept on your bar${refusedHere(item)}`,
        short: () => titleOf(item),
        act: pressThing(item)
      });
    }
    controls.addSection({
      id: "bag",
      label: "Bag",
      icon: "save",
      note: () => {
        const here = rule === "play" ? "Items are part of play here: what people hold can reach you." : rule === "allowed" ? "Items work here." : "Nothing carried is drawn or works in this place.";
        if (!me) return "No bag is kept on this visit.";
        if (has === null) {
          if (looked && !lookingNow) return "Your bag couldn't be looked for just now.";
          const far = bag.looking();
          if (far) return far.asked < far.of ? `Still looking: ${far.asked} of your ${far.of} relays asked.` : "Still looking: waiting for your slowest relays.";
          return "Looking for your bag.";
        }
        if (!showsItems()) return `Items are off for you, so nothing of anyone's is fetched, drawn or run, and each thing is shown by its first letter.${has.length ? ` ${has.length === 1 ? "1 thing" : `${has.length} things`} in your bag.` : ""}`;
        if (has.length === 0) return `Your bag is empty. ${bag.canChange() ? offers().length ? "Take one of the things offered here, or put an item in by its address." : "Put an item in by its address: copy it from the place that keeps the item." : bag.canAdd() && offers().length ? "Take one of the things offered here." : "Things are put in it at your home."} ${here}`;
        return `${has.length === 1 ? "1 thing" : `${has.length} things`} in your bag. Anyone can see what is in it. ${here}`;
      },
      card: () => {
        const item = chosen ? items.known(chosen) : null;
        if (!item) return null;
        const tints = bag.tints(item.id);
        return {
          title: item.title,
          tag: opts.holding() === item.id ? "In your hand" : wearing() === item.id ? "On your head" : !allowedHere(item.id) ? ITEM_REFUSED_WORDS : has?.includes(item.id) ? "In your bag" : isTryingItem(item.id) ? "Trying" : "Offered here",
          proven: false,
          sub: isTryingItem(item.id) ? TRYING_WORDS : `Made by ${item.maker.slice(0, 8)}\u2026`,
          copy: item.id,
          // Drawn as a plain box: why, by its cause (file-hosts.ts, `fileFaultLine`), after what its maker says of it.
          text: ((fault) => fault ? `${item.summary ? `${item.summary} ` : ""}${fileFaultLine(fault)}` : item.summary)(items.fault?.(item) ?? (items.elsewhere?.(item) ? { cause: "elsewhere", host: "" } : null)),
          picture: "",
          color: "",
          now: [],
          // What to do with it sits in the card with it: what it does while it is in their hand (the kit's own
          // rows for that, item-controls.ts), then holding it or putting it away, its colours, and keeping it.
          acts: [...opts.holding() === item.id ? ["item-use", "item-second"] : [], ...cardActs],
          // The thing itself, large and turning, in the colours they chose for it.
          ...previews && showsItems() ? { draw: () => previews.turning(item, tints, opts.motion?.() ?? controls.theme?.motion ?? true) } : {}
        };
      }
    });
    const tryTiles = () => {
      add(
        ...(items.trying?.() ?? []).map(
          (item) => ({
            id: `bag-try-${item.d}`.slice(0, 60),
            kind: "tile",
            icon: "save",
            picture: still(item.id),
            on: () => chosen === item.id,
            label: () => `Try: ${item.title}${opts.holding() === item.id ? ", in your hand" : ""}. ${TRYING_WORDS}`,
            short: () => `Try: ${item.title}`,
            act: pressThing(item.id)
          })
        )
      );
    };
    const offerTiles = (offered) => {
      for (const item of offered) want(item);
      add(
        ...offered.map(
          (item) => ({
            id: `bag-offer-${item.split(":")[1].slice(0, 8)}-${item.split(":")[2]}`.slice(0, 60),
            kind: "tile",
            icon: "save",
            picture: still(item),
            on: () => chosen === item,
            // Not theirs yet: greyed, and still theirs to take with a press.
            faint: () => !inUse(item),
            label: () => `${titleOf(item)}${opts.holding() === item ? ", in your hand" : wearing() === item ? ", on your head" : ""}, offered here, not in your bag${showsItems() ? "" : ": shown by its letter while items are off"}`,
            short: () => titleOf(item),
            act: pressThing(item)
          })
        )
      );
    };
    if (!me) {
      cardActs = [];
      offerTiles(offers());
      tryTiles();
      return;
    }
    const itemsOn = () => add({
      id: "bag-items-on",
      icon: "check",
      tone: "primary",
      label: "Turn items on",
      act: () => {
        setShowsItems(true);
        say("Items are on: drawn, and working where a place lets them, here and in the next world.");
        refresh();
      }
    });
    const housekeeping = () => {
      add({
        id: "bag-items",
        icon: "check",
        on: () => showsItems(),
        label: () => showsItems() ? "Items: on" : "Items: off. Nothing of anyone's is fetched, drawn or run",
        short: "Items",
        act: () => {
          setShowsItems(!showsItems());
          if (!showsItems() && opts.holding()) void opts.hold("");
          if (!showsItems() && wearing()) void opts.wear?.("");
          say(showsItems() ? "Items are drawn, here and in the next world that allows them." : "No item is fetched, drawn or run for you, here or in the next world.");
          refresh();
        }
      });
      if (selling && (selling.open || (has ?? []).some((i) => selling.answer(i).is === "yours")))
        add({
          id: "bag-shows-bought",
          icon: "check",
          on: () => showsBought(),
          label: () => showsBought() ? "Show what I bought: on. People see the paid things I hold or wear" : "Show what I bought: off. Nobody sees me holding or wearing a paid thing",
          short: "Show bought",
          act: () => {
            setShowsBought(!showsBought());
            say(showsBought() ? "People here see the paid things you hold or wear." : "Nobody sees you holding or wearing a paid thing. You still see it.");
            refresh();
          }
        });
    };
    if (has === null) {
      if (!showsItems()) itemsOn();
      housekeeping();
      if (!looked) {
        looked = true;
        lookingNow = true;
        void bag.load().finally(() => {
          lookingNow = false;
          refresh();
        });
      } else
        add({
          id: "bag-again",
          icon: "turn",
          label: "Look again",
          act: () => {
            looked = false;
            refresh();
          }
        });
      return;
    }
    if (chosen === null && opts.holding() && has.includes(opts.holding())) chosen = opts.holding();
    const holding = opts.holding();
    const away = () => ({
      id: "bag-away",
      icon: "close",
      tone: chosen === holding ? "primary" : "normal",
      label: `Put ${titleOf(holding)} away`,
      short: "Away",
      act: async () => {
        putAway = true;
        say((await opts.hold("")).said);
        refresh();
      }
    });
    const worn = wearing();
    const takeOff = () => ({
      id: "bag-off",
      icon: "close",
      tone: chosen === worn ? "primary" : "normal",
      label: `Take ${titleOf(worn)} off`,
      short: "Off",
      act: () => takeOffNow()
    });
    if (!showsItems()) itemsOn();
    const firstOfTheirs = shown2.length;
    if (chosen && has.includes(chosen)) {
      const item = chosen;
      const sale = saleOf(item);
      if (sale.is === "yours")
        add({ id: "bag-yours", kind: "line", icon: "check", label: `You have this${sale.until === null ? "" : `, until ${new Date(sale.until * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`}${showsBought() ? "" : `. Only you see it held or worn: "Show what I bought" is off`}`, act: () => {
        } });
      if (sale.is === "not-here") {
        const words = sale.waits ? SALE_WAITS[sale.waits] : sale.asking ? "Checking whether you have it already: a moment." : NOT_SOLD_HERE;
        add({ id: "bag-not-sold-here", kind: "line", icon: "save", label: words, act: () => say(words) });
        if (sale.waits && sale.waits !== "sign-in" && !sale.asking)
          add({
            id: "bag-check-again",
            icon: "check",
            tone: "primary",
            label: "Check again",
            act: async () => {
              const locked = await lockedNow(item);
              say(locked ?? `${titleOf(item)} is yours.`);
            }
          });
      } else if (sale.is === "for-sale" || sale.is === "not-known") {
        const buying = sale.is === "not-known" && !sale.waits;
        const unfinished = sale.is === "for-sale" && !!sale.unfinished;
        const unsure = sale.is === "for-sale" ? sale.closed : void 0;
        add({
          id: "bag-buy",
          icon: "save",
          tone: "primary",
          label: buying ? `${sale.thing.name}: for sale, ${salePrice(sale.thing)}. Checking whether you have it\u2026` : unsure === "checking" ? CHECKING_PAID : unsure === "unknown" ? `We don't know yet whether ${sale.thing.name} is paid. Look again` : unsure ? `Buy ${sale.thing.name} again: anything you paid is looked for first` : unfinished ? `Buy ${sale.thing.name} again: what you paid is looked for first` : `Buy ${sale.thing.name} \xB7 ${salePrice(sale.thing)}`,
          short: unsure === "checking" ? "Checking\u2026" : unsure === "unknown" ? "Look again" : unfinished ? "Buy again" : "Buy",
          act: async () => {
            if (buying) return say("Checking whether you have it already: a moment.");
            if (unsure === "checking") return say(CHECKING_PAID);
            const priceOf = `${sale.thing.name}: ${salePrice(sale.thing)}`;
            const row = rowHere(controls, void 0, () => chosen === item && saleOf(item).is === "for-sale");
            say(unsure === "unknown" ? row.working(`Looking for ${sale.thing.name}\u2026`) : row.working(`Asking ${askedName(worldSigner().host ?? "your sign-in address")}\u2026`, priceOf));
            const { said } = await buyIt(item, (words) => say(row.working(words)));
            const after = saleOf(item);
            if (after.is === "for-sale" && after.closed === "unknown") return say(row.unknown(`Your ${sale.thing.sats.toLocaleString("en-US")} sats may have gone.`, () => void controls.run("bag-buy"), said));
            if (said === BUY_TOO_OFTEN) return say(row.no(NOT_PAID, NOT_PAID_SOON, said));
            if (said === NOT_PAID) return say(row.no(NOT_PAID, priceOf));
            row.clear();
            say(said);
          }
        });
      } else if (puttingOn === item) add({ id: "bag-taking", icon: "check", label: `Putting ${titleOf(item)} on\u2026`, act: () => say("It is on its way: its files are being fetched and checked.") });
      else if (worn === item) add(takeOff());
      else if (isHat(item) && rule !== "none")
        add({
          id: "bag-wear",
          icon: "check",
          tone: "primary",
          label: `Wear ${titleOf(item)}`,
          short: "Wear",
          act: async () => {
            say((await wearIt(item)).said);
            refresh();
          }
        });
      else if (taking === item)
        add({ id: "bag-taking", icon: "check", label: `Taking ${titleOf(item)} in hand\u2026`, act: () => say("It is on its way: its files are being fetched and checked.") });
      else if (holding === item) add(away());
      else if (rule === "none") {
        add({
          id: "bag-nohold",
          icon: "close",
          label: `Can't be held here: ${opts.place?.() || "this place"} doesn't have items`,
          act: () => say("Each place says whether things can be carried in it. Most let them; this one has turned them off.")
        });
      } else {
        add({
          id: "bag-hold",
          icon: "check",
          tone: "primary",
          // An item that does things of its own runs its maker's code, shut away: the second press is their yes.
          label: asking === item ? `Let it run, and hold ${titleOf(item)}` : `Hold ${titleOf(item)}`,
          act: async () => {
            say((await holdIt(item)).said);
            refresh();
          }
        });
      }
      for (const tint of items.known(item)?.tints ?? []) {
        const now = bag.tints(item)[tint.slot] ?? tint.color;
        const at = TINT_PALETTE.findIndex((c) => c.color === now);
        add({
          id: `bag-tint-${tint.slot}`,
          kind: "swatch",
          color: now,
          icon: "check",
          label: `${tint.label}: ${TINT_PALETTE[at]?.name ?? "its maker's own"}`,
          short: tint.label,
          act: () => {
            const next = TINT_PALETTE[(at + 1) % TINT_PALETTE.length];
            const chosen2 = { ...bag.tints(item), [tint.slot]: next.color };
            bag.setTints(item, chosen2);
            opts.tinted?.(item, chosen2);
            say(`${tint.label}: ${next.name}. ${bag.canChange() ? "It goes with it to every world." : "For this place. Choose it at your home to keep it everywhere."}`);
            refresh();
          }
        });
      }
      const onBar = (pinned ?? []).includes(item);
      const barFull = !onBar && (pinned ?? []).length >= PINNED_ITEMS_MOST;
      add({
        id: "bag-keep",
        icon: "check",
        on: () => onBar,
        label: onBar ? "On your bar. Take it off" : barFull ? "Your bar is full" : "Keep this on your bar",
        short: "Bar",
        act: () => {
          if (onBar) setPinned((pinned ?? []).filter((i) => i !== item));
          else if (barFull) return say(`Take a thing off your bar to keep ${titleOf(item)} on it: ${PINNED_ITEMS_MOST} at most.`);
          else setPinned([...pinned ?? [], item]);
          say(onBar ? `${titleOf(item)} is off your bar.` : `${titleOf(item)} is on your bar, in every world: one press there holds it.`);
          refresh();
        }
      });
      if (bag.canChange()) add({ id: "bag-remove", icon: "close", label: `Take ${titleOf(item)} out of my bag`, act: () => change(item, false) });
    } else if (chosen && isTryingItem(chosen) && holding === chosen) {
      add(away());
    } else if (chosen && offers().includes(chosen)) {
      const item = chosen;
      if (holding === item) add(away());
      else if (worn === item) add(takeOff());
      else if (bag.canAdd()) add({ id: "bag-take", icon: "save", tone: "primary", label: `Put ${titleOf(item)} in my bag`, act: () => change(item, true) });
    }
    const known = chosen ? items.known(chosen) : null;
    if (known && ownHostsOnly() && items.fault?.(known)?.cause === "elsewhere") {
      add({
        id: "bag-files-makers",
        icon: "check",
        label: "Load files from where their makers keep them",
        short: "Load it",
        act: () => {
          setOwnHostsOnly(false);
          say(`Things people carry are fetched from where their makers keep them again. Each maker's site learns your address, and when you were near the thing. "Only load files from hosts I use", under People, turns it back.`);
          refresh();
        }
      });
    }
    cardActs = shown2.slice(firstOfTheirs);
    if (holding && holding !== chosen) add(away());
    if (worn && worn !== chosen) add(takeOff());
    const listed = has.slice(0, pages * PAGE);
    for (const item of listed) want(item);
    add(
      ...listed.map(
        (item) => ({
          id: `bag-${item.split(":")[1].slice(0, 8)}-${item.split(":")[2]}`.slice(0, 60),
          kind: "tile",
          icon: "save",
          picture: still(item),
          on: () => chosen === item,
          // In the bag (and in hand, which is in the bag): the bag in its corner. One this place refuses: dimmed, and said.
          mark: "bag",
          faint: () => !allowedHere(item),
          label: () => `${titleOf(item)}${opts.holding() === item ? ", in your hand" : wearing() === item ? ", on your head" : ""}${forSaleWords(saleOf(item))}${showsItems() ? "" : ": shown by its letter while items are off"}${refusedHere(item)}`,
          short: () => titleOf(item),
          act: pressThing(item)
        })
      )
    );
    offerTiles(offers());
    tryTiles();
    if (has.length > listed.length) {
      add({
        id: "bag-more",
        icon: "list",
        label: `Show more (${listed.length} of ${has.length})`,
        act: () => {
          pages++;
          refresh();
        }
      });
    }
    housekeeping();
    add({ id: "bag-look", icon: "turn", label: "Look again", short: "Look", act: () => (items.lookAgain?.(listed.filter((item) => !items.known(item))), void bag.load(true).then(refresh)) });
    if (bag.canChange()) add({ id: "bag-add", icon: "save", label: () => opts.presenting?.() && opts.keyboard?.() ? "Put in an item by its address" : "Put in the item I copied", short: "Add", act: () => void fromCopy() });
  };
  let drawing = false;
  const soon = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  bag.onChange(soon);
  selling?.onChange(soon);
  onItemsChange(soon);
  items.onChange?.(() => soon());
  previews?.onChange(soon);
  const notInBag = (item) => {
    const has = opts.me() ? bag.items() : null;
    return !opts.me() || has !== null && !has.includes(item);
  };
  const heldNow = () => {
    const item = opts.holding();
    if (!item) return putAway ? "" : void 0;
    if (notInBag(item)) return void 0;
    const script = items.known(item)?.script?.sha256;
    const tints = bag.tints(item);
    return { item, ...Object.keys(tints).length ? { tints } : {}, ...script && scriptAllowed(script) ? { script } : {} };
  };
  const wornNow = () => {
    const item = wearing();
    if (!item) return tookOff ? "" : void 0;
    if (notInBag(item)) return void 0;
    const tints = bag.tints(item);
    return { item, ...Object.keys(tints).length ? { tints } : {} };
  };
  if (opts.wear)
    reportSettings(
      "wearing",
      () => {
        const worn = wornNow();
        return worn === void 0 ? {} : { wearing: worn };
      },
      // Their own client says what is on their head now: acted on exactly as a link's word is, and no further.
      (said) => {
        const next = said.wearing;
        if (next === void 0) return;
        void (async () => {
          if (next === "") {
            if (!wearing()) return;
            tookOff = true;
            await opts.wear("").catch(() => {
            });
            return refresh();
          }
          if (wearing() === next.item) return;
          tookOff = false;
          cameWearing = next;
          refresh();
        })();
      }
    );
  reportSettings(
    "holding",
    () => {
      const held = heldNow();
      return held === void 0 ? {} : { holding: held };
    },
    // Their own client says what is in their hand now: they took something up, or put it away, in the menu the
    // client draws above this world, where the Bag is the client's own tab (settings.ts, `changeSettings`). It is
    // acted on exactly as a link's word is, and no further: taken in hand only if it is in their own bag as they
    // signed it, where this place lets things be carried, and with its own logic running unasked only if it is the
    // very script named. Putting away is always done.
    (said) => {
      const next = said.holding;
      if (next === void 0) return;
      void (async () => {
        if (next === "") {
          if (!opts.holding()) return;
          putAway = true;
          await opts.hold("").catch(() => {
          });
          return refresh();
        }
        if (opts.holding() === next.item) return;
        if (opts.holding()) await opts.hold("").catch(() => {
        });
        putAway = false;
        cameHolding = next;
        refresh();
      })();
    }
  );
  refresh();
  const watch = setInterval(() => {
    if (!taking && opts.holding() !== drawnHolding || !puttingOn && wearing() !== drawnWearing) refresh();
  }, 400);
  watch.unref?.();
  return {
    refresh,
    press: (item, again) => pressThing(item, again)(),
    hats() {
      if (!opts.wear || !opts.me()) return [];
      const out = [];
      for (const item of bag.items() ?? []) {
        if (!items.known(item)) {
          want(item);
          continue;
        }
        if (isHat(item) && allowedHere(item)) out.push({ item, title: titleOf(item), ...priced(item) });
      }
      return out;
    },
    hatsOffered(offered) {
      if (!opts.wear) return [];
      const mine = new Set(opts.me() ? bag.items() ?? [] : []);
      const out = [];
      for (const item of offered) {
        if (mine.has(item) || out.some((o) => o.item === item)) continue;
        if (!items.known(item)) {
          want(item);
          continue;
        }
        if (isHat(item) && allowedHere(item)) out.push({ item, title: titleOf(item), ...priced(item) });
      }
      return out;
    },
    async buy(item) {
      if (!selling) return { ok: false, said: "Nothing is sold here." };
      return buyIt(item);
    },
    async wear(item) {
      if (!opts.wear) return { ok: false, said: "Nothing is worn on the head in this place." };
      if (!item) {
        tookOff = true;
        const done2 = await opts.wear("");
        refresh();
        return done2;
      }
      const me = opts.me();
      const inBag = !!me && (bag.items() ?? []).includes(item);
      const [done, bagged] = await Promise.all([wearIt(item), inBag ? Promise.resolve(null) : bagIt(item, me)]);
      refresh();
      return { ok: done.ok, said: bagged ? `${done.said} ${bagged}` : done.said };
    },
    leftBehind() {
      const left = [opts.holding(), wearing()].filter((item) => item && notInBag(item));
      if (!left.length) return null;
      const names = left.map(titleOf).join(" and ");
      return `${names} ${left.length > 1 ? "stay" : "stays"} here: ${left.length > 1 ? "they aren't" : "it isn't"} in your bag, so ${left.length > 1 ? "they aren't" : "it isn't"} carried through a door.`;
    }
  };
}

export {
  CANCELLED_RETRY_SEC,
  CANCELLED_FRESH_SECONDS,
  fetchCancelled,
  createCancelled,
  createPaidShown,
  NOT_SOLD_HERE,
  salePrice,
  createSelling,
  ADD_REFUSED,
  createBag,
  keptStills,
  showsBought,
  setShowsBought,
  onBoughtChange,
  TRYING_WORDS,
  itemIn,
  addBagControls
};
