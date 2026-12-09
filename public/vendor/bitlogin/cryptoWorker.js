import "./bitlogin-shared-zfPpCngK.js";
import { a as z, b as dl, c as Hi, d as Yi } from "./bitlogin-shared-PTIqjWaJ.js";
import { r as S, t as ye, w as Os, b as nt, v as I, x as qe, y as yl, z as fl, A as hl, B as pl, C as Dr, D as Ms, m as zi, E as wl, F as gl, G as vl, H as En, n as Oo, u as te, I as ml, i as qn, k as Mo, f as cr, g as Vn, s as bl, h as at, l as ct, J as lr, a as He, c as V, d as J, K as Io, L as kl, M as to, e as Wt, q as El, N as ae, O as _l } from "./bitlogin-shared-BZjgydjZ.js";
import { K as Sl, a as Pl, b as Q, D as Qi, c as Mn, d as Wn, e as tn, f as Do, S as ur, g as dr, h as Ot, j as fn, n as yr, k as Al } from "./bitlogin-shared-B7tPSmfK.js";
import { aF as hn, aG as rt, aH as Lo, aI as no, aJ as Kl, aK as jt, aL as Jt, aM as Ht, aN as xe, aO as Le, aP as Xi, aQ as Zi, aR as nn, aS as xo, ax as rn, w as jn, I as U, aT as he, ab as Jn, aa as Is, aU as ee, x as fr, Q as hr, J as Xe, K as ea, O as _e, f as Et, g as Uo, P as ta, c as na, aV as ra, aW as oa, Z as Rl, Y as sa, _ as Ds, $ as Tl, aX as on, aY as Ze, aZ as gt, a_ as $o, a$ as Nl, b0 as Cl, b1 as ia, b2 as Hn, b3 as Ol, b4 as Ml, b5 as Il, b6 as Dl, b7 as aa, b8 as Ll, b9 as xl, ba as Oe, bb as Me, bc as xt, B as Ul, bd as $l, be as Ls, bf as Bl, bg as xs, bh as Us, aC as Fl, U as $s, y as be, s as Bs, bi as Gl, bj as ql, bk as Vl, bl as Wl, bm as jl, bn as Jl, bo as Hl, bp as Yl, bq as zl, br as Ql, bs as Xl, bt as Lr, bu as Zl, bv as eu, bw as Fs, bx as tu, by as Gs, bz as nu, bA as ru, bB as ou, bC as qs, bD as Vs, bE as su, bF as iu, bG as au, bH as cu, bI as lu, bJ as uu, bK as xr, bL as _n, bM as Ws, bN as du, bO as yu, bP as ro, bQ as js, bR as fu, ag as Js, bS as hu, bT as Ut, af as pu, bU as Hs, bV as Ys, bW as ca, a9 as wu, bX as la, bY as zs, bZ as gu, b_ as vu, am as mu, an as bu, aj as Qs, av as ku, b$ as Eu, c0 as _u, c1 as Su, c2 as Pu, c3 as Au, c4 as Ku, c5 as Ru, c6 as Tu, c7 as Nu, al as Cu, c8 as Ou, c9 as Mu, ca as Iu, cb as Ur, cc as Du, cd as Lu, ce as xu } from "./bitlogin-shared-B1n10T5Y.js";
import { n as Uu, a as Bo, B as $u, d as Bu } from "./bitlogin-shared-CXbqrlGD.js";
import { a as Fu, c as ua, D as Xs, b as Sn, e as Gu, r as $r, V as fe, F as qu, i as Vu, f as Wu, g as ju, h as Ju, j as Hu, l as Yu, p as zu, m as Qu, n as Xu, o as Zu } from "./bitlogin-shared-CDpn6MSA.js";
import { v as da, h as ed, f as td } from "./bitlogin-shared-QUDGmAuk.js";
import { a as Fo, D as Go, b as qo } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as nd, pointFromHex as Br, OutputData as rd, Amount as Zs, deriveKeysetId as ei, deriveBlindingFactor as od, deriveSecret as sd, blindMessage as id, createSecretAndBlindingFactorDeriver as ad } from "./bitlogin-shared-BooorIKj.js";
import { e as ya, n as oo, f as cd, m as ld, g as ud, h as fa, i as so, j as Ue, k as dd, l as yd, A as io, P as fd, C as hd, r as pd, o as ti } from "./bitlogin-shared-CSF8FigO.js";
function ha(e) {
  const t = S(e.privateKey);
  return ye({
    pubkey: t,
    created_at: e.createdAt,
    kind: Sl,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function wd() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const Yn = 1e3, gd = 262144;
function vd(e) {
  const t = Math.min(e.limit ?? Yn, Yn);
  return Math.max(50, t * 3);
}
const md = 2048, bd = 1e4, kd = 100;
function Ed(e, t) {
  if (e.size >= md) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
class Mt {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  constructor(t, o = {}) {
    if (!hn(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, o) => {
      const n = wd(), r = new n(this.url);
      this.ws = r;
      const s = setTimeout(() => {
        o(new Error(`Timed out connecting to relay ${this.url}`));
      }, this.connectTimeoutMs);
      r.addEventListener("open", () => {
        clearTimeout(s);
        for (const [i, a] of this.subs)
          r.send(JSON.stringify(["REQ", i, a.filter]));
        t();
      }), r.addEventListener("error", () => {
        clearTimeout(s), o(new Error(`WebSocket error connecting to relay ${this.url}`));
      }), r.addEventListener("close", () => {
        this.connectPromise = null;
      }), r.addEventListener("message", (i) => {
        this.handleMessage(String(i.data));
      });
    }), this.connectPromise);
  }
  close() {
    this.ws?.close(), this.ws = null, this.connectPromise = null, this.subs.clear(), this.pendingPublishes.clear();
  }
  send(t) {
    if (!this.ws)
      throw new Error("Not connected to relay.");
    this.ws.send(JSON.stringify(t));
  }
  handleMessage(t) {
    if (t.length > gd)
      return;
    let o;
    try {
      o = JSON.parse(t);
    } catch {
      return;
    }
    if (!Array.isArray(o) || typeof o[0] != "string")
      return;
    const [n, ...r] = o;
    if (n === "EVENT") {
      const [s, i] = r;
      if (typeof s != "string")
        return;
      const a = this.subs.get(s);
      if (!a)
        return;
      const l = i?.id;
      if (typeof l != "string" || a.seenIds.has(l))
        return;
      if (a.onEvent) {
        const y = Date.now();
        if (y - a.liveWindowStart >= bd && (a.liveWindowStart = y, a.liveVerifies = 0), a.liveVerifies >= kd)
          return;
        a.liveVerifies++;
        const f = Os.check(i);
        if (!f || !ni(f, a.filter))
          return;
        Ed(a.seenIds, f.id), a.onEvent(f);
        return;
      }
      const c = Math.min(a.filter.limit ?? Yn, Yn);
      if (a.events.length >= c || a.verifyBudget <= 0)
        return;
      a.verifyBudget--;
      const d = Os.check(i);
      if (!d || !ni(d, a.filter))
        return;
      a.seenIds.add(d.id), a.events.push(d);
      return;
    }
    if (n === "EOSE") {
      const [s] = r;
      if (typeof s != "string")
        return;
      this.subs.get(s)?.onEose();
      return;
    }
    if (n === "OK") {
      const [s, i, a] = r;
      if (typeof s != "string" || typeof i != "boolean" || a !== void 0 && typeof a != "string")
        return;
      this.pendingPublishes.get(s)?.({ ok: i, message: a ?? "" }), this.pendingPublishes.delete(s);
      return;
    }
    if (n === "AUTH") {
      const [s] = r;
      if (typeof s != "string")
        return;
      this.respondToAuthChallenge(s);
      return;
    }
  }
  async respondToAuthChallenge(t) {
    if (!this.authPrivateKey)
      return;
    const o = S(this.authPrivateKey), n = ye({
      pubkey: o,
      created_at: Math.floor(Date.now() / 1e3),
      kind: Pl,
      tags: [
        ["relay", this.url],
        ["challenge", t]
      ],
      content: ""
    }, this.authPrivateKey);
    this.authenticated = !0, this.send(["AUTH", n]);
  }
  isAuthenticated() {
    return this.authenticated;
  }
  async publish(t, o = 8e3) {
    return await this.connect(), new Promise((n) => {
      const r = setTimeout(() => {
        this.pendingPublishes.delete(t.id), n({ ok: !1, message: "timeout: no OK received from relay" });
      }, o);
      this.pendingPublishes.set(t.id, (s) => {
        clearTimeout(r), n(s);
      }), this.send(["EVENT", t]);
    });
  }
  /**
   * Opens a subscription that stays live past EOSE: every verified,
   * filter-matching event is delivered to `onEvent` as it arrives, until the
   * returned handle is closed. Survives socket drops -- connect() re-issues
   * REQ for all open subscriptions on reopen -- though events published while
   * the socket was down are only seen if the relay replays them on the new REQ.
   */
  async subscribeLive(t, o) {
    await this.connect();
    const n = nt(z(8));
    return this.subs.set(n, {
      events: [],
      seenIds: /* @__PURE__ */ new Set(),
      verifyBudget: Number.POSITIVE_INFINITY,
      liveWindowStart: Date.now(),
      liveVerifies: 0,
      filter: t,
      onEose: () => {
      },
      onEvent: o
    }), this.send(["REQ", n, t]), {
      close: () => {
        if (this.subs.delete(n))
          try {
            this.send(["CLOSE", n]);
          } catch {
          }
      }
    };
  }
  async queryOnce(t, o = 8e3) {
    await this.connect();
    const n = nt(z(8));
    return new Promise((r, s) => {
      const i = [], a = (c) => {
        clearTimeout(l), this.subs.delete(n);
        try {
          this.send(["CLOSE", n]);
        } catch {
        }
        c ? s(c) : r(i);
      }, l = setTimeout(() => a(new Error("relay did not answer the subscription before the timeout")), o);
      this.subs.set(n, {
        events: i,
        seenIds: /* @__PURE__ */ new Set(),
        verifyBudget: vd(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => a()
      }), this.send(["REQ", n, t]);
    });
  }
}
function ni(e, t) {
  if (t.ids && !t.ids.some((o) => e.id.startsWith(o)) || t.authors && !t.authors.some((o) => e.pubkey.startsWith(o)) || t.kinds && !t.kinds.includes(e.kind) || t.since !== void 0 && e.created_at < t.since || t.until !== void 0 && e.created_at > t.until)
    return !1;
  for (const [o, n] of Object.entries(t)) {
    if (!o.startsWith("#") || !Array.isArray(n))
      continue;
    const r = o.slice(1), s = n;
    if (!e.tags.some((i) => i[0] === r && s.some((a) => a === (i[1] ?? ""))))
      return !1;
  }
  return !0;
}
const ri = "Not waited for: it didn't answer a moment ago.";
class L {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new Mt(n, o));
  }
  /** The relays waited for this time, and the ones not: those that failed a moment ago, unless that is every one. */
  split() {
    const t = [...this.connections.entries()], o = t.filter(([n]) => this.notWaitedFor(n));
    return o.length === t.length ? { waited: t, skipped: [] } : { waited: t.filter(([n]) => !this.notWaitedFor(n)), skipped: o };
  }
  /** A record sent to a relay not waited for: it has the copy when it comes back, and nothing waits on it. */
  sendUnwaited(t, o, n) {
    for (const [r, s] of t)
      s.publish(o, n).then((i) => this.heard(r, !0), () => this.heard(r, !1));
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: ri } }));
  }
  get relayUrls() {
    return [...this.connections.keys()];
  }
  /** Queries every configured relay and waits for a quorum of responses (or all timeouts) before returning (§16.2). */
  async queryQuorum(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), i = [...await Promise.all(n.map(async ([c, d]) => {
      try {
        const y = await d.queryOnce(t, o);
        return this.heard(c, !0), { relayUrl: c, events: y, responded: !0 };
      } catch (y) {
        return this.heard(c, !1), { relayUrl: c, events: [], responded: !1, error: y.message };
      }
    })), ...r.map(([c]) => ({ relayUrl: c, events: [], responded: !1, error: ri }))], a = i.filter((c) => c.responded).length, l = i.length;
    return {
      outcomes: i,
      quorumMet: a >= Math.ceil(l / 2),
      respondedCount: a,
      totalCount: l
    };
  }
  /** Publishes an event to every configured relay, best-effort (§15.6, §24.4). */
  async publishAll(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), s = this.sendUnwaited(r, t, o);
    return [...await Promise.all(n.map(async ([a, l]) => {
      try {
        const c = await l.publish(t, o);
        return this.heard(a, !c.message.startsWith("timeout")), { relayUrl: a, result: c };
      } catch (c) {
        return this.heard(a, !1), { relayUrl: a, result: { ok: !1, message: c.message } };
      }
    })), ...s];
  }
  /**
   * Sent to every relay, as `publishAll`; but finished once every relay has answered, or `graceMs` after `enough` of
   * them have taken it. A relay that connects and never answers then costs the grace, not the whole timeout. With
   * fewer than `enough` taking it, the whole timeout is waited, so nothing is called taken out of impatience. A relay
   * not waited for is reported as not having taken it.
   */
  publishEnough(t, o = 8e3, n = 2, r = 1500) {
    const { waited: s, skipped: i } = this.split(), a = this.sendUnwaited(i, t, o);
    return new Promise((l) => {
      const c = /* @__PURE__ */ new Map();
      let d = 0, y = null, f = !1;
      const h = () => {
        f || (f = !0, y && clearTimeout(y), l([...s.map(([p]) => c.get(p) ?? { relayUrl: p, result: { ok: !1, message: "Not waited for." } }), ...a]));
      };
      if (s.length === 0)
        return h();
      for (const [p, v] of s)
        v.publish(t, o).then((m) => (this.heard(p, !m.message.startsWith("timeout")), { relayUrl: p, result: m }), (m) => (this.heard(p, !1), { relayUrl: p, result: { ok: !1, message: m.message } })).then((m) => {
          if (!f) {
            if (c.set(p, m), m.result.ok && d++, c.size === s.length)
              return h();
            d >= Math.min(n, s.length) && !y && (y = setTimeout(h, r));
          }
        });
    });
  }
  closeAll() {
    if (!this.kept)
      for (const t of this.connections.values())
        t.close();
  }
}
function se(e) {
  return e.filter((t) => t.result.ok).length;
}
const pn = null, pa = [
  "wss://nos.lol",
  "wss://offchain.pub",
  "wss://nostr.bitcoiner.social",
  "wss://relay.mostr.pub",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  "wss://relay.snort.social",
  "wss://relay.damus.io",
  // Added 2026-11-18 after `scripts/relay-probe.mjs` measured the eight above
  // from one machine: nos.lol, relay.primal.net and relay.snort.social stored
  // everything; relay.mostr.pub and nostr-pub.wellorder.net never connected;
  // relay.damus.io connected about one time in eight; nostr.bitcoiner.social
  // intermittently refused capsule keys ("pubkey is not in our web of
  // trust"); and offchain.pub acknowledged and returned capsules, then held
  // only half of them minutes later. That is about four dependable relays,
  // and an account whose owner lost it to exactly this.
  //
  // NOTHING ABOVE IS REMOVED. Existing accounts live on those relays, and a
  // client that stopped asking them could no longer find those accounts.
  // These five each stored 8 of 8 capsule-shaped test events from throwaway
  // keys and still held all 8 on two later re-reads. That is minutes of
  // evidence, not months: re-run the probe before trusting any of them more.
  "wss://nostr.mom",
  "wss://relay.nostr.net",
  "wss://nostr-01.yakihonne.com",
  "wss://relay.nostr.wirednet.jp",
  "wss://nostr.sathoarder.com"
  // Measured again 2026-11-20, from one machine, re-read 15 to 17 minutes after publishing. NOTHING IS CHANGED BY
  // IT: one run adds no relay and removes none.
  //   Held 8 of 8: nos.lol, nostr.bitcoiner.social, relay.primal.net, nostr-01.yakihonne.com,
  //     relay.nostr.wirednet.jp, nostr.sathoarder.com.
  //   Accepted 8, held about half: offchain.pub (4), nostr.mom (4, then 3).
  //   Accepted 8, held 0 in one run and 4 in another: relay.snort.social.
  //   One of eight stored: relay.damus.io. Never connected: relay.mostr.pub, nostr-pub.wellorder.net,
  //     relay.nostr.net.
  // So six of these thirteen kept an account, against the floor of two acknowledgements.
  // Of 60 relays that NIP-66 monitors listed as open, 49 refused a capsule from a key they did not know. Five not
  // on this list held 8 of 8 through the re-read, once: nostr.hanshan.io, relay.nearhood.co.uk, relay.jmoose.rocks,
  // relay-fra.zombi.cloudrodion.com, relay.solomonstr.com. They are candidates for the next run, and are added
  // only if they hold again on another day (CONTRIBUTING.md, "Before a promotion: the relay probe").
], wa = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], _d = [], Sd = /^[0-9a-f]{64}$/u, Pd = 64;
function Fr(e) {
  return Array.isArray(e) && e.length <= Pd && e.every((t) => typeof t == "string" && hn(t)) && new Set(e).size === e.length;
}
function pr(e, t = pn, o = -1) {
  if (!t || !Sd.test(t) || /^0{64}$/u.test(t) || !I(e) || e.pubkey !== t || e.kind !== Q || qe(e, "d") !== Qi)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= o || !Fr(r.vaultRelays) || !Fr(r.discoveryRelays) || r.deprecated !== void 0 && !Fr(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function Ad(e) {
  return Math.max(0, e - 1);
}
function oi(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), i = [...new Set(n)].filter((a) => !r.has(a) && !s.has(a)).slice(0, Ad(e.length));
  return [...e, ...i];
}
async function Kd(e, t = pn, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new L([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [Q], authors: [t], "#d": [Qi], limit: 3 }, n)).outcomes.flatMap((l) => l.events);
  } finally {
    r.closeAll();
  }
  let i = null;
  for (const a of s) {
    const l = pr(a, t, o);
    l && (!i || l.version > i.list.version) && (i = { event: a, list: l });
  }
  return i;
}
const ga = "bitlogin:bootstrap-relays:v1";
async function va(e, t = pn) {
  if (!t)
    return null;
  try {
    const o = await e.get(ga);
    return o ? pr(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function In(e) {
  return {
    vaultRelays: oi(pa, e, "vault"),
    discoveryRelays: oi(wa, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function Rd(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? pn : t.maintainerPubkeyHex, n = await va(e, o);
  if (!o)
    return In(null);
  const r = In(n), s = n?.version ?? -1;
  try {
    let i = await Kd(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!i) {
      const a = await Td(t.httpsFallbackUrls ?? _d, o, s), l = a ? pr(a, o, s) : null;
      a && l && (i = { event: a, list: l });
    }
    return i ? (await e.set(ga, JSON.stringify(i.event)), In(i.list)) : r;
  } catch {
    return r;
  }
}
async function Td(e, t = pn, o = -1) {
  if (!t)
    return null;
  for (const n of e)
    try {
      if (new URL(n).protocol !== "https:")
        continue;
      const r = await fetch(n);
      if (!r.ok || Number(r.headers.get("content-length") ?? 0) > 1e6)
        continue;
      const i = await r.text();
      if (i.length > 1e6)
        continue;
      const a = JSON.parse(i);
      if (I(a) && pr(a, t, o))
        return a;
    } catch {
    }
  return null;
}
function P(...e) {
  for (const t of e)
    t && t.fill(0);
}
const Vo = /^[0-9a-f]{64}$/u, Nd = 8, Cd = 4096, Od = 256, Md = 512;
class yt extends Error {
  name = "BunkerUriParseError";
}
class Id extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class Dd extends Error {
  name = "Nip46ErrorResponse";
}
function Ld(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function xd(e) {
  if (e.length > Cd)
    throw new yt("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new yt("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new yt("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!Vo.test(o))
    throw new yt("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= Md))
  ].slice(0, Nd);
  if (n.length === 0)
    throw new yt("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > Od)
    throw new yt("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function Ud(e) {
  if (!Vo.test(e.clientPubkey))
    throw new Error("Client public key must be 64 hex characters.");
  if (e.relayUrls.length === 0)
    throw new Error("At least one relay is required.");
  if (!e.secret)
    throw new Error("A nostrconnect secret is required.");
  const t = new URLSearchParams();
  for (const o of e.relayUrls)
    t.append("relay", o);
  return t.set("secret", e.secret), e.name && t.set("name", e.name), e.perms?.length && t.set("perms", e.perms.join(",")), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
}
const $d = 12e4;
class si {
  clientSecretKey;
  clientPubkey;
  pointer;
  conversationKey;
  conns;
  onAuthUrl;
  requestTimeoutMs;
  pending = /* @__PURE__ */ new Map();
  subs = [];
  startPromise = null;
  userPubkeyKnown = null;
  closed = !1;
  constructor(t) {
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = S(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = rt(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? $d, this.conns = t.pointer.relayUrls.map((o) => new Mt(o, { authPrivateKey: t.clientSecretKey }));
  }
  /** The user pubkey this session signs for, once get_public_key has answered. */
  get userPublicKey() {
    return this.userPubkeyKnown;
  }
  async start() {
    if (this.closed)
      throw new Error("This signer connection is closed.");
    return this.startPromise || (this.startPromise = (async () => {
      const t = {
        kinds: [Mn],
        authors: [this.pointer.signerPubkey],
        "#p": [this.clientPubkey]
      }, o = await Promise.allSettled(this.conns.map((n) => n.subscribeLive(t, (r) => this.handleResponse(r))));
      if (this.subs = o.filter((n) => n.status === "fulfilled").map((n) => n.value), this.subs.length === 0)
        throw this.startPromise = null, new Error("Could not reach any of the signer's relays.");
    })()), this.startPromise;
  }
  handleResponse(t) {
    if (t.pubkey !== this.pointer.signerPubkey)
      return;
    let o;
    try {
      o = JSON.parse(Lo(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = Ld(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new Dd(o.error));
        return;
      }
      if (typeof o.result != "string") {
        n.reject(new Error("The signer returned a malformed response."));
        return;
      }
      n.resolve(o.result);
    }
  }
  async rpc(t, o) {
    await this.start();
    const n = nt(z(8)), r = no(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], i = ye({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: Mn,
      tags: s,
      content: r
    }, this.clientSecretKey), a = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new Id(t, this.requestTimeoutMs));
      }, this.requestTimeoutMs);
      this.pending.set(n, { resolve: d, reject: y, timer: f, authUrlSeen: !1 });
    });
    if (a.catch(() => {
    }), !(await Promise.allSettled(this.conns.map((d) => d.publish(i)))).some((d) => d.status === "fulfilled" && d.value.ok)) {
      const d = this.pending.get(n);
      throw d && (this.pending.delete(n), clearTimeout(d.timer)), new Error("No relay accepted the request to the signer.");
    }
    return a;
  }
  /** bunker:// flow: announce ourselves; any non-error answer is acceptance. */
  async connect() {
    await this.rpc("connect", [this.pointer.signerPubkey, this.pointer.secret ?? ""]);
  }
  async getUserPublicKey() {
    const t = (await this.rpc("get_public_key", [])).trim().toLowerCase();
    if (!Vo.test(t))
      throw new Error("The signer returned an invalid public key.");
    return this.userPubkeyKnown = t, t;
  }
  async signEvent(t) {
    const o = this.userPubkeyKnown ? { ...t, pubkey: this.userPubkeyKnown } : t, n = await this.rpc("sign_event", [JSON.stringify(o)]);
    let r;
    try {
      r = JSON.parse(n);
    } catch {
      throw new Error("The signer returned a malformed signed event.");
    }
    if (!I(r))
      throw new Error("The signer returned an event that does not verify.");
    if (this.userPubkeyKnown && r.pubkey !== this.userPubkeyKnown)
      throw new Error("The signer returned an event signed by a different identity.");
    if (r.kind !== t.kind || r.content !== t.content || r.created_at !== t.created_at || JSON.stringify(r.tags) !== JSON.stringify(t.tags))
      throw new Error("The signer returned a different event than the one requested.");
    return r;
  }
  async nip44Encrypt(t, o) {
    return this.rpc("nip44_encrypt", [t, o]);
  }
  async nip44Decrypt(t, o) {
    return this.rpc("nip44_decrypt", [t, o]);
  }
  async nip04Encrypt(t, o) {
    return this.rpc("nip04_encrypt", [t, o]);
  }
  async nip04Decrypt(t, o) {
    return this.rpc("nip04_decrypt", [t, o]);
  }
  /**
   * Pre-signs the courtesy protocol logout event (current NIP-46 defines
   * logout as exactly that -- a courtesy, never a security boundary). Must
   * run BEFORE close(), while the keys still exist; the caller then closes
   * IMMEDIATELY (local revocation must not wait on the network, BL-26) and
   * delivers the pre-signed event afterward via publishCourtesy().
   */
  buildLogoutEvent() {
    if (this.closed)
      return null;
    try {
      const t = nt(z(8)), o = no(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return ye({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: Mn,
        tags: [["p", this.pointer.signerPubkey]],
        content: o
      }, this.clientSecretKey);
    } catch {
      return null;
    }
  }
  /**
   * Best-effort, bounded delivery of a pre-signed event. Safe (and intended)
   * to run AFTER close(): it needs no key material, and RelayConnection
   * reconnects transiently to publish. Never throws.
   */
  async publishCourtesy(t, o = 2e3) {
    try {
      await Promise.race([
        Promise.allSettled(this.conns.map((n) => n.publish(t))),
        new Promise((n) => setTimeout(n, o))
      ]);
    } catch {
    } finally {
      for (const n of this.conns)
        n.close();
    }
  }
  close() {
    this.closed = !0;
    for (const t of this.subs)
      t.close();
    this.subs = [];
    for (const t of this.conns)
      t.close();
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new Error("The signer connection was closed."));
    this.pending.clear(), P(this.clientSecretKey), P(this.conversationKey);
  }
}
async function Bd(e) {
  const t = S(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new Mt(s, { authPrivateKey: e.clientSecretKey })), r = () => {
    for (const s of n)
      s.close();
  };
  return new Promise((s, i) => {
    let a = !1;
    const l = () => c(new Error("The signer-connection attempt was cancelled.")), c = (h) => {
      a || (a = !0, clearTimeout(d), e.signal?.removeEventListener("abort", l), r(), h instanceof Error ? i(h) : s(h));
    }, d = setTimeout(() => c(new Error(`No signer connected within ${Math.round(o / 1e3)}s. Scan or paste the connection code in your signer app, then try again.`)), o);
    if (e.signal?.aborted) {
      l();
      return;
    }
    e.signal?.addEventListener("abort", l, { once: !0 });
    const y = { kinds: [Mn], "#p": [t] }, f = (h) => {
      let p, v = null;
      try {
        v = rt(e.clientSecretKey, h.pubkey), p = JSON.parse(Lo(v, h.content));
      } catch {
        return;
      } finally {
        v && P(v);
      }
      p.result === e.secret && c({ signerPubkey: h.pubkey });
    };
    Promise.allSettled(n.map((h) => h.subscribeLive(y, f))).then((h) => {
      h.some((p) => p.status === "fulfilled") || c(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
function Wo() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function ma(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return Wo().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function ba(e, t, o) {
  const n = dl(), r = await ma(e), s = await Wo().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function ka(e, t, o, n) {
  const r = await ma(e);
  try {
    const s = await Wo().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const Ea = `abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`);
function Fd(e, t, o, n) {
  hl(e);
  const r = pl({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: i, asyncTick: a } = r;
  if (Dr(s), Dr(i), Dr(a), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const l = Ms(t), c = Ms(o), d = new Uint8Array(i), y = zi.create(e, l), f = y._cloneInto().update(c);
  return { c: s, dkLen: i, asyncTick: a, DK: d, PRF: y, PRFSalt: f };
}
function Gd(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), wl(r), o;
}
async function qd(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: i, DK: a, PRF: l, PRFSalt: c } = Fd(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = yl(y), h = new Uint8Array(l.outputLen);
  for (let p = 1, v = 0; v < s; p++, v += l.outputLen) {
    const m = a.subarray(v, v + l.outputLen);
    f.setInt32(0, p, !1), (d = c._cloneInto(d)).update(y).digestInto(h), m.set(h.subarray(0, m.length)), await fl(r - 1, i, () => {
      l._cloneInto(d).update(h).digestInto(h);
      for (let g = 0; g < m.length; g++)
        m[g] ^= h[g];
    });
  }
  return Gd(l, c, a, d, h);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const Vd = (e) => e[0] === "あいこくしん";
function _a(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function Sa(e) {
  const t = _a(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function Pa(e) {
  vl(e, 16, 20, 24, 28, 32);
}
const Wd = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([Oo(e)[0] >> t << t]);
};
function Aa(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), En.chain(En.checksum(1, Wd), En.radix2(11, !0), En.alphabet(e));
}
function jd(e, t) {
  const { words: o } = Sa(e), n = Aa(t).decode(o);
  return Pa(n), n;
}
function Jd(e, t) {
  return Pa(e), Aa(t).encode(e).join(Vd(t) ? "　" : " ");
}
function Hd(e, t) {
  try {
    jd(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const Yd = (e) => _a("mnemonic" + e);
function zd(e, t = "") {
  return qd(gl, Sa(e).nfkd, Yd(t), { c: 2048, dkLen: 64 });
}
function Ka(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return Jd(e, Ea);
}
function wr(e) {
  try {
    return Hd(zn(e), Ea);
  } catch {
    return !1;
  }
}
function zn(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function gr(e) {
  return zd(zn(e), "");
}
const Dn = [1024, 2048, 4096], et = 4;
function Qd(e) {
  const t = et + e.length, o = Dn.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${Dn[Dn.length - 1]} bytes minus ${et}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, et), n;
}
function Xd(e) {
  if (!Dn.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - et)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(et, et + o), r = e.slice(et + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function Zd(e) {
  const t = ml(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function ey(e) {
  return te(Zd(e));
}
const Ge = 16, ty = 283;
function ny(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function jo(e) {
  return e << 1 ^ ty & -(e >> 7);
}
function vt(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = jo(e);
  return o;
}
const ao = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= jo(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return nn(e), t;
})(), ry = /* @__PURE__ */ ao.map((e, t) => ao.indexOf(t)), oy = (e) => e << 24 | e >>> 8, Gr = (e) => e << 8 | e >>> 24;
function Ra(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((c, d) => t(e[d])), n = o.map(Gr), r = n.map(Gr), s = r.map(Gr), i = new Uint32Array(256 * 256), a = new Uint32Array(256 * 256), l = new Uint16Array(256 * 256);
  for (let c = 0; c < 256; c++)
    for (let d = 0; d < 256; d++) {
      const y = c * 256 + d;
      i[y] = o[c] ^ n[d], a[y] = r[c] ^ s[d], l[y] = e[c] << 8 | e[d];
    }
  return { sbox: e, sbox2: l, T0: o, T1: n, T2: r, T3: s, T01: i, T23: a };
}
const Jo = /* @__PURE__ */ Ra(ao, (e) => vt(e, 3) << 24 | e << 16 | e << 8 | vt(e, 2)), Ta = /* @__PURE__ */ Ra(ry, (e) => vt(e, 11) << 24 | vt(e, 13) << 16 | vt(e, 9) << 8 | vt(e, 14)), sy = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = jo(o))
    e[t] = o;
  return e;
})();
function Na(e) {
  xo(e);
  const t = e.length;
  ny(e);
  const { sbox2: o } = Jo, n = [];
  (!jt || !Jt(e)) && n.push(e = Ht(e));
  const r = Le(xe(e)), s = r.length, i = (l) => ge(o, l, l, l, l), a = new Uint32Array(t + 28);
  a.set(r);
  for (let l = s; l < a.length; l++) {
    let c = a[l - 1];
    l % s === 0 ? c = i(oy(c)) ^ sy[l / s - 1] : s > 6 && l % s === 4 && (c = i(c)), a[l] = a[l - s] ^ c;
  }
  return nn(...n), a;
}
function iy(e) {
  const t = Na(e), o = t.slice(), n = t.length, { sbox2: r } = Jo, { T0: s, T1: i, T2: a, T3: l } = Ta;
  for (let c = 0; c < n; c += 4)
    for (let d = 0; d < 4; d++)
      o[c + d] = t[n - c - 4 + d];
  nn(t);
  for (let c = 4; c < n - 4; c++) {
    const d = o[c], y = ge(r, d, d, d, d);
    o[c] = s[y & 255] ^ i[y >>> 8 & 255] ^ a[y >>> 16 & 255] ^ l[y >>> 24];
  }
  return o;
}
function $e(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function ge(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function ii(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = Jo;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let p = 0; p < c; p++) {
    const v = e[l++] ^ $e(i, a, t, o, n, r), m = e[l++] ^ $e(i, a, o, n, r, t), g = e[l++] ^ $e(i, a, n, r, t, o), k = e[l++] ^ $e(i, a, r, t, o, n);
    t = v, o = m, n = g, r = k;
  }
  const d = e[l++] ^ ge(s, t, o, n, r), y = e[l++] ^ ge(s, o, n, r, t), f = e[l++] ^ ge(s, n, r, t, o), h = e[l++] ^ ge(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: h };
}
function ay(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = Ta;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let p = 0; p < c; p++) {
    const v = e[l++] ^ $e(i, a, t, r, n, o), m = e[l++] ^ $e(i, a, o, t, r, n), g = e[l++] ^ $e(i, a, n, o, t, r), k = e[l++] ^ $e(i, a, r, n, o, t);
    t = v, o = m, n = g, r = k;
  }
  const d = e[l++] ^ ge(s, t, r, n, o), y = e[l++] ^ ge(s, o, t, r, n), f = e[l++] ^ ge(s, n, o, t, r), h = e[l++] ^ ge(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: h };
}
function cy(e) {
  if (xo(e), e.length % Ge !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + Ge);
}
function ly(e, t, o) {
  xo(e);
  let n = e.length;
  const r = n % Ge;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let a = Ge - r;
    a || (a = Ge), n = n + a;
  }
  o = Xi(n, o), Zi(e, o), (!jt || !Jt(e)) && (e = Ht(e));
  const s = xe(e);
  Le(s);
  const i = xe(o);
  return { b: s, o: i, out: o };
}
function uy(e, t) {
  if (!t)
    return e;
  const o = e.length;
  if (o === 0)
    throw new Error("aes/pkcs7: empty ciphertext not allowed");
  const n = e[o - 1];
  let r = 1;
  r &= n - 1 >>> 31 ^ 1, r &= 16 - n >>> 31 ^ 1;
  for (let s = 0; s < 16; s++) {
    const i = s - n >>> 31, a = (e[o - 1 - s] ^ n) === 0 ? 1 : 0;
    r &= a | i ^ 1;
  }
  if (!r)
    throw new Error("aes/pkcs7: wrong padding");
  return e.subarray(0, o - n);
}
function dy(e) {
  const t = new Uint8Array(16), o = xe(t);
  t.set(e);
  const n = Ge - e.length;
  for (let r = Ge - n; r < Ge; r++)
    t[r] = n;
  return o;
}
const Ca = /* @__PURE__ */ Kl({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, i) {
      const a = Na(t), { b: l, o: c, out: d } = ly(s, r, i);
      let y = o;
      const f = [a];
      (!jt || !Jt(y)) && f.push(y = Ht(y));
      const h = xe(y);
      Le(h);
      let p = h[0], v = h[1], m = h[2], g = h[3], k = 0;
      for (; k + 4 <= l.length; )
        p ^= l[k + 0], v ^= l[k + 1], m ^= l[k + 2], g ^= l[k + 3], { s0: p, s1: v, s2: m, s3: g } = ii(a, p, v, m, g), c[k++] = p, c[k++] = v, c[k++] = m, c[k++] = g;
      if (r) {
        const E = dy(s.subarray(k * 4));
        Le(E), p ^= E[0], v ^= E[1], m ^= E[2], g ^= E[3], { s0: p, s1: v, s2: m, s3: g } = ii(a, p, v, m, g), c[k++] = p, c[k++] = v, c[k++] = m, c[k++] = g;
      }
      return Le(c), nn(...f), d;
    },
    decrypt(s, i) {
      cy(s);
      const a = iy(t);
      let l = o;
      const c = [a];
      (!jt || !Jt(l)) && c.push(l = Ht(l));
      const d = xe(l);
      Le(d), i = Xi(s.length, i), Zi(s, i), (!jt || !Jt(s)) && c.push(s = Ht(s));
      const y = xe(s), f = xe(i);
      Le(y);
      let h = d[0], p = d[1], v = d[2], m = d[3];
      for (let g = 0; g + 4 <= y.length; ) {
        const k = h, E = p, b = v, A = m;
        h = y[g + 0], p = y[g + 1], v = y[g + 2], m = y[g + 3];
        const { s0: N, s1: C, s2: O, s3: M } = ay(a, h, p, v, m);
        f[g++] = N ^ k, f[g++] = C ^ E, f[g++] = O ^ b, f[g++] = M ^ A;
      }
      return Le(f), nn(...c), uy(i, r);
    }
  };
});
function Oa(e, t) {
  const o = cr(new Uint8Array([2]), Vn(t));
  return bl.getSharedSecret(e, o, !0).slice(1, 33);
}
function yy(e, t, o) {
  return fy(e, t, o, z(16));
}
function fy(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = Oa(e, t), s = Ca(r, n).encrypt(te(o));
  return `${qn.encode(s)}?iv=${qn.encode(n)}`;
}
function hy(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = qn.decode(o.slice(0, n)), s = qn.decode(o.slice(n + 4)), i = Oa(e, t), a = Ca(i, s).decrypt(r);
  return Mo(a);
}
class st extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class ai extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class Pe extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class Ma extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class Be extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class Ia extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function py(e) {
  return Oo(cr(te("bitlogin/password-salt/v1"), new Uint8Array([0]), te(e))).slice(0, 16);
}
async function sn(e, t) {
  const o = py(t), n = Uu(e), r = await Bo(n, o), s = at(ct("bitlogin/password-root/v1"), r), i = lr(s, "bitlogin/password-locator-signing/v1"), a = He(s, "bitlogin/password-capsule-encryption/v1", 32);
  return P(n, r, s), { locatorPrivateKey: i.scalar, capsuleKey: a };
}
function vr(e) {
  const t = at(ct("bitlogin/recovery-root/v1"), e), o = lr(t, "bitlogin/everyday-identity/v1");
  return P(t), o.scalar;
}
function Ho(e) {
  const t = at(ct("bitlogin/recovery-root/v1"), e), o = lr(t, "bitlogin/recovery-signing/v1"), n = He(t, "bitlogin/recovery-capsule-encryption/v1", 32);
  return P(t), { recoveryPrivateKey: o.scalar, capsuleKey: n };
}
function an(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const wy = { generation: -1, recoveryGeneration: -1 };
function Yo(e) {
  return `bitlogin:hwm:${e}`;
}
async function zo(e, t) {
  const o = await e.get(Yo(t));
  return o ? JSON.parse(o) : wy;
}
async function Da(e, t, o) {
  const n = await zo(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(Yo(t), JSON.stringify(r)), r;
}
async function gy(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(Yo(t), JSON.stringify(o));
}
function vy(e, t, o) {
  return ye({ pubkey: S(e), created_at: o, kind: Wn, tags: [], content: JSON.stringify(t) }, e);
}
function my(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return ye({ pubkey: S(e), created_at: o, kind: tn, tags: n, content: "" }, e);
}
function by(e, t, o) {
  return ye({
    pubkey: S(e),
    created_at: o,
    kind: Do,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function ky(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function Ey(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function _y(e) {
  const t = S(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new L(n), [s, i, a] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [Wn] }),
    r.queryQuorum({ authors: [t], kinds: [tn] }),
    r.queryQuorum({ authors: [t], kinds: [Do] })
  ]);
  r.closeAll();
  const l = s.outcomes.some((m) => m.events.length > 0), c = i.outcomes.some((m) => m.events.length > 0), d = a.outcomes.some((m) => m.events.length > 0), y = new L(n);
  let f = null, h = null, p = null;
  const v = [];
  if (!l && (e.name || e.about || e.picture)) {
    const m = vy(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    v.push(y.publishAll(m).then((g) => void (f = g)));
  }
  if (!c) {
    const m = my(e.everydayPrivateKey, e.generalRelays.map((g) => ({ url: g, read: !0, write: !0 })), o);
    v.push(y.publishAll(m).then((g) => void (h = g)));
  }
  if (!d) {
    const m = by(e.everydayPrivateKey, e.dmRelays, o);
    v.push(y.publishAll(m).then((g) => void (p = g)));
  }
  return await Promise.all(v), y.closeAll(), {
    profilePublished: f !== null && se(f) > 0,
    relayListAcknowledgedCount: h !== null ? se(h) : 0,
    dmRelayListAcknowledgedCount: p !== null ? se(p) : 0,
    profileSkippedExisting: l,
    relayListSkippedExisting: c,
    dmRelayListSkippedExisting: d
  };
}
async function it(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = await e.publishAll(t, o.timeoutMs), i = se(s), l = (await e.queryQuorum({ kinds: [Q], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((c) => c.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: i,
    readbackVerifiedCount: l,
    success: i >= n && l >= r
  };
}
function La(e) {
  return te(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function xa(e) {
  return te(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function Qo(e, t, o) {
  const n = ey(e), r = Qd(n), s = await ba(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: V(s.nonce),
    ciphertext: V(s.ciphertext)
  };
}
async function Xo(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = J(e.nonce), r = J(e.ciphertext), s = await ka(t, n, r, o), i = Xd(s);
  return JSON.parse(Mo(i));
}
class Zo extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const Sy = 1e6, Py = /^[0-9a-f]{64}$/u;
function G(e, t) {
  if (!e)
    throw new Zo(t);
}
function Qn(e) {
  return typeof e == "string" && Py.test(e);
}
function Ua(e) {
  G(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    G(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), G(hn(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function $a(e) {
  G(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = J(e);
  } catch {
    throw new Zo("account_id is not valid base64url (§12.4.2).");
  }
  G(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function Ba(e, t) {
  G(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = J(e);
  G(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), G(Io(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), G(Qn(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = S(o);
  G(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function Xn(e, t) {
  G(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = J(t);
  } catch {
    throw new Zo(`${e} is not valid base64url (§CV5.2).`);
  }
  G(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function Ay(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (G(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), Xn("connection_vault_root", t), Xn("vault_sudo_key", o));
}
function Ky(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (G(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), Xn("connection_vault_root", t), o !== void 0 && Xn("vault_sudo_key", o));
}
function Fa(e, t) {
  G(Number.isInteger(e) && e >= 0 && e <= Sy, `${t} is out of supported bounds (§12.4.8).`);
}
function Ry(e) {
  G(e.schema === dr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), $a(e.account_id), Fa(e.generation, "generation"), Ba(e.operational_private_key, e.operational_public_key), G(Qn(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), Ua(e.vault_relay_hints), Ky(e);
  const t = e.recovery_capsule_event;
  G(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), G(I(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), G(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function Ty(e) {
  G(e.schema === ur, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), $a(e.account_id), Fa(e.recovery_generation, "recovery_generation"), G(e.previous_recovery_event_id === null || Qn(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), Ba(e.operational_private_key, e.operational_public_key), G(Qn(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), Ua(e.vault_relay_hints), Ay(e);
}
function Ny(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = t.get(n.recoveryGeneration);
    if (r && r.eventId !== n.eventId)
      return {
        consistent: !1,
        warning: `Two different recovery capsules both claim generation ${n.recoveryGeneration}: possible fork, replay, or relay misbehavior.`
      };
    t.set(n.recoveryGeneration, n);
  }
  const o = [...e].sort((n, r) => n.recoveryGeneration - r.recoveryGeneration);
  for (let n = 1; n < o.length; n++) {
    const r = o[n];
    if (r.previousRecoveryEventId === null)
      return {
        consistent: !1,
        warning: `Generation ${r.recoveryGeneration} has a null previous-event link but is not the first generation.`
      };
    const s = t.get(r.recoveryGeneration - 1);
    if (!s)
      return {
        consistent: !1,
        warning: `Recovery generation ${r.recoveryGeneration - 1} is missing, so the chain up to generation ${r.recoveryGeneration} cannot be verified.`
      };
    if (r.previousRecoveryEventId !== s.eventId)
      return {
        consistent: !1,
        warning: `Recovery generation chain is broken between generation ${r.recoveryGeneration - 1} and ${r.recoveryGeneration}: possible replay or relay misbehavior.`
      };
  }
  return { consistent: !0 };
}
async function es(e) {
  const t = S(e.locatorPrivateKey), o = await Qo(e.payload, e.capsuleKey, La(t));
  return ye({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: Q,
    tags: [["d", Ot]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function Cy(e) {
  const t = S(e.oldLocatorPrivateKey);
  return ye({
    pubkey: t,
    created_at: e.createdAt,
    kind: Q,
    tags: [["d", Ot]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function Oy(e, t) {
  if (!I(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Xo(o, t, La(e.pubkey));
  return Ry(n), n;
}
async function ts(e) {
  const t = S(e.recoveryPrivateKey), o = await Qo(e.payload, e.capsuleKey, xa(t));
  return ye({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: Q,
    tags: [["d", fn]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function Ga(e, t) {
  if (!I(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Xo(o, t, xa(e.pubkey));
  return Ty(n), n;
}
function My(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function qr(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === Q && qe(r, "d") === o && I(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function qa(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [Q], authors: [t], "#d": [o], limit: 5 }, r), i = s.outcomes.flatMap((f) => f.events), a = qr(i, t, o), l = [];
  for (const f of a)
    try {
      const h = await n(f);
      l.push({ event: f, payload: h });
    } catch (h) {
      l.push({ event: f, payload: null, error: h.message });
    }
  const c = l.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: qr(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: l,
    best: c,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: My(f), held: qr(f.events, t, o).length }))
  };
}
async function _t(e, t, o, n = 8e3) {
  return qa(e, t, Ot, (r) => Oy(r, o), n);
}
async function co(e, t, o, n = 8e3) {
  return qa(e, t, fn, (r) => Ga(r, o), n);
}
function Iy(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : Ny(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const Dy = 5e3;
async function Va(e, t, o, n = Dy) {
  const r = [...new Set(t)], s = await e(r, o);
  if (s.best || s.candidates.length > 0)
    return s;
  const i = s.relays.filter((d) => d.state === "slow").map((d) => d.relayUrl);
  let a = s, l = 0;
  if (i.length > 0) {
    const d = await e(i, n);
    if (d.best || d.candidates.length > 0)
      return { ...d, quorumMet: !0, respondedCount: s.respondedCount + d.respondedCount, totalCount: s.totalCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
    l = d.relays.filter((y) => y.state !== "answered").length, a = { ...s, respondedCount: s.respondedCount + d.respondedCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
  }
  if (l > 0)
    throw new ai("slow");
  const c = a.relays.filter((d) => d.state !== "answered").length;
  if (c > 0)
    throw new ai("unreached", c);
  return { ...a, quorumMet: !0 };
}
async function Ly(e, t, o) {
  const n = qe(t, "d") ?? "", r = new L(e);
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), i = [], a = /* @__PURE__ */ new Map();
    for (const l of s.outcomes) {
      const c = l.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && qe(d, "d") === n);
      l.responded ? c.some((d) => d.id !== t.id) ? a.set(l.relayUrl, "held back: it holds another record at this address") : i.push(l.relayUrl) : a.set(l.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: i, heldBack: a };
  } finally {
    r.closeAll();
  }
}
async function ci(e) {
  const t = [...new Set(e.relayUrls)], o = async (c, d = t) => {
    if (d.length === 0)
      return /* @__PURE__ */ new Map();
    const y = new L(d);
    try {
      const f = await y.publishAll(c, e.timeoutMs);
      return new Map(f.map((h) => [
        h.relayUrl,
        { ok: h.result.ok, message: h.result.message ?? "" }
      ]));
    } finally {
      y.closeAll();
    }
  }, n = await Ly(t, e.credentialEvent, e.timeoutMs), [r, s] = await Promise.all([
    o(e.credentialEvent, n.ok),
    o(e.recoveryEvent)
  ]), i = new Map(r);
  for (const [c, d] of n.heldBack)
    i.set(c, { ok: !1, message: d });
  const a = { ok: !1, message: "no reply" }, l = t.map((c) => ({
    relayUrl: c,
    credential: i.get(c) ?? a,
    recovery: s.get(c) ?? a
  }));
  return {
    credentialAcknowledgedCount: l.filter((c) => c.credential.ok).length,
    recoveryAcknowledgedCount: l.filter((c) => c.recovery.ok).length,
    relaysTried: l.length,
    relays: l
  };
}
function xy(e) {
  const t = qe(e, "d");
  if (e.kind !== Q || t === void 0 || !I(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function Uy(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === Q && qe(s, "d") === o.dTag && I(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function li(e, t, o) {
  const n = xy(t), r = new L(e);
  try {
    const s = await r.queryQuorum({
      kinds: [Q],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((i) => [
      i.relayUrl,
      i.responded ? { status: Uy(i.events, t, n) } : { status: "unreachable", error: i.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function $y(e) {
  const t = [...new Set(e.relayUrls)], [o, n] = await Promise.all([
    li(t, e.credentialEvent, e.timeoutMs),
    li(t, e.recoveryEvent, e.timeoutMs)
  ]), r = t.map((s) => {
    const i = o.get(s) ?? { status: "unreachable" }, a = n.get(s) ?? { status: "unreachable" }, l = i.error ?? a.error;
    return {
      relayUrl: s,
      credential: i.status,
      recovery: a.status,
      ...l ? { error: l } : {}
    };
  });
  return {
    relays: r,
    totalCount: r.length,
    reachableCount: r.filter((s) => s.credential !== "unreachable" && s.recovery !== "unreachable").length,
    credentialCurrentCount: r.filter((s) => s.credential === "current").length,
    recoveryCurrentCount: r.filter((s) => s.recovery === "current").length,
    checkedAt: e.now ?? Math.floor(Date.now() / 1e3)
  };
}
const ns = $u.id, St = "aes-256-gcm-v1", Pt = "bitlogin-bip39-hkdf-v1", Wa = "bitlogin-recovery-hkdf-v1", By = 4, Fy = 64;
function At(e) {
  return [...new Set(e)].filter((t) => t.length <= Fy).slice(0, By);
}
function Kt(e) {
  return e ? { everyday_derivation: Wa } : {};
}
function ja(e) {
  return e.protocol?.everyday_derivation === Wa;
}
const Gy = 5e3;
async function rs(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((s) => s.state === "answered").map((s) => s.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = o.relays.filter((s) => s.state === "slow").map((s) => s.relayUrl);
  if (r.length > 0) {
    const s = await e.read(r, e.slowWaitMs ?? Gy);
    if (s.candidates.length > 0)
      return { state: "taken", result: s, answeredUrls: [...n, ...s.relays.filter((i) => i.state === "answered").map((i) => i.relayUrl)] };
    if (s.relays.some((i) => i.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const os = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function Ja(e) {
  const t = yr(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await sn(e.password, t);
  try {
    const s = S(n), i = await rs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (k, E) => {
        const b = new L(k, { authPrivateKey: n });
        try {
          return await _t(b, s, r, E);
        } finally {
          b.closeAll();
        }
      }
    });
    if (i.state === "taken")
      throw new Ma();
    if (i.state === "unchecked")
      throw new Pe(`Couldn't check that this login name and password are free: ${os[i.why]}. Nothing was registered. Try again in a moment.`);
    const a = i.writeUrls, l = e.everydayPrivateKey !== void 0;
    if (l && !Io(e.everydayPrivateKey))
      throw new Pe("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (l || !wr(zn(e.recoveryPhrase))))
      throw new Pe("That recovery phrase can't make this account.");
    const c = e.recoveryPhrase !== void 0 ? zn(e.recoveryPhrase) : Ka(Hi()), d = await gr(c);
    let y, f, h;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = Ho(d)), h = l ? e.everydayPrivateKey : vr(d);
    } finally {
      P(d);
    }
    const p = !l, v = z(32), m = z(32);
    let g = !1;
    try {
      const k = S(y), E = S(h), b = V(Yi()), A = {
        schema: ur,
        account_id: b,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: V(h),
        operational_public_key: E,
        recovery_public_key: k,
        connection_vault_root: V(v),
        vault_sudo_key: V(m),
        created_at: o,
        vault_relay_hints: At(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: St,
          recovery_derivation: Pt,
          ...Kt(p)
        }
      }, N = await ts({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: A
      }), C = new L(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let O;
      try {
        O = await it(C, N, {
          dTag: fn,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        C.closeAll();
      }
      if (!O.success)
        throw new Pe("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const M = {
        schema: dr,
        account_id: b,
        generation: 0,
        operational_private_key: V(h),
        operational_public_key: E,
        recovery_public_key: k,
        recovery_capsule_event: N,
        connection_vault_root: V(v),
        created_at: o,
        vault_relay_hints: At(e.vaultRelayUrls),
        protocol: {
          password_kdf: ns,
          capsule_encryption: St,
          recovery_derivation: Pt,
          ...Kt(p)
        }
      }, $ = await es({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: M
      }), W = new L(a, {
        authPrivateKey: n
      });
      let Ne;
      try {
        Ne = await it(W, $, {
          dTag: Ot,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        W.closeAll();
      }
      if (!Ne.success)
        throw new Pe("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return g = !0, {
        normalizedLoginName: t,
        recoveryPhrase: c,
        everydayPrivateKey: h,
        everydayPublicKey: E,
        recoveryPublicKey: k,
        locatorPublicKey: s,
        accountId: b,
        imported: l,
        everydayKeyDerived: p,
        connectionVaultRoot: v,
        vaultSudoKey: m,
        credentialEvent: $,
        recoveryEvent: N,
        credentialPublish: Ne,
        recoveryPublish: O
      };
    } finally {
      P(y, f), g || (l || P(h), P(v, m));
    }
  } finally {
    P(n, r);
  }
}
async function qy(e) {
  const { nsecOrHex: t, ...o } = e, n = Ha(t);
  return Ja({ ...o, everydayPrivateKey: n });
}
function Ha(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = kl(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = Vn(t.toLowerCase());
  else
    throw new Pe("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!Io(o))
    throw new Pe("The provided key is not a valid secp256k1 private key.");
  return o;
}
class ss {
  map = /* @__PURE__ */ new Map();
  async get(t) {
    return this.map.get(t);
  }
  async set(t, o) {
    this.map.set(t, o);
  }
  async delete(t) {
    this.map.delete(t);
  }
}
async function Vy(e) {
  const t = yr(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await sn(e.password, t), r = S(o), s = new L(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const i = await Va(async (h, p) => {
      if (h.length === e.vaultRelayUrls.length)
        return _t(s, r, n, p);
      const v = new L(h, { authPrivateKey: o });
      try {
        return await _t(v, r, n, p);
      } finally {
        v.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!i.quorumMet)
      throw new st("quorum-not-met");
    if (!i.best)
      throw new st(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const a = i.best.payload, l = e.store ?? new ss(), c = await zo(l, a.operational_public_key), d = a.generation < c.generation;
    if (d && !e.acknowledgeRollback)
      throw new Ia(c.generation, a.generation);
    const y = d ? `This device previously saw credential generation ${c.generation}, but the accepted capsule is generation ${a.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await Da(l, a.operational_public_key, {
      generation: a.generation
    });
    const f = i.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: J(a.operational_private_key),
      everydayPublicKey: a.operational_public_key,
      recoveryPublicKey: a.recovery_public_key,
      accountId: a.account_id,
      generation: a.generation,
      everydayKeyDerived: ja(a),
      credentialEvent: i.best.event,
      recoveryCapsuleEvent: a.recovery_capsule_event,
      connectionVaultRoot: a.connection_vault_root ? J(a.connection_vault_root) : void 0,
      rollbackWarning: y,
      relayDisagreementWarning: f
    };
  } finally {
    s.closeAll();
  }
}
function ui(e) {
  return e.filter((t) => I(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function Wy(e) {
  if (!wr(e.phrase))
    throw new Be("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await gr(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = Ho(t), r = vr(t), s = S(r);
  P(t, r);
  const i = S(o), a = new L(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let l;
  try {
    const v = async (m, g) => {
      if (m.length === e.vaultRelayUrls.length)
        return co(a, i, n, g);
      const k = new L(m, { authPrivateKey: o });
      try {
        return await co(k, i, n, g);
      } finally {
        k.closeAll();
      }
    };
    l = e.offlineRecoveryCapsuleEvents?.length ? await v(e.vaultRelayUrls, e.timeoutMs) : await Va(v, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    a.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const v = [];
    for (const E of e.offlineRecoveryCapsuleEvents)
      if (I(E))
        try {
          v.push({
            event: E,
            payload: await Ga(E, n)
          });
        } catch (b) {
          v.push({
            event: E,
            payload: null,
            error: b.message
          });
        }
    const m = /* @__PURE__ */ new Map();
    for (const E of [...l.candidates, ...v])
      m.set(E.event.id, E);
    const g = [...m.values()].sort((E, b) => b.event.created_at - E.event.created_at), k = g.find((E) => E.payload !== null) ?? null;
    l = {
      ...l,
      candidates: g,
      best: k,
      quorumMet: l.quorumMet || k !== null
    };
  }
  if (!l.quorumMet)
    throw new st("quorum-not-met");
  if (!l.best)
    throw new st(l.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const c = l.best.payload, d = Iy(l.candidates), y = J(c.operational_private_key), f = c.operational_public_key, { generalRelays: h, dmRelays: p } = await Ya(f, [...e.discoveryRelayUrls, ...c.vault_relay_hints], e.timeoutMs);
  return {
    everydayPrivateKey: y,
    everydayPublicKey: f,
    recoveryPrivateKey: o,
    recoveryPublicKey: i,
    recoveryCapsuleKey: n,
    accountId: c.account_id,
    currentRecoveryEvent: l.best.event,
    currentRecoveryPayload: c,
    generalRelays: h,
    dmRelays: p,
    chainWarning: d.consistent ? void 0 : d.warning,
    everydayKeyDerived: f === s
  };
}
async function Ya(e, t, o) {
  const n = new L([...new Set(t)]);
  let r = [], s = [];
  try {
    const i = await n.queryQuorum({ kinds: [tn], authors: [e], limit: 5 }, o), a = ui(i.outcomes.flatMap((d) => d.events));
    a && (r = ky(a));
    const l = await n.queryQuorum({ kinds: [Do], authors: [e], limit: 5 }, o), c = ui(l.outcomes.flatMap((d) => d.events));
    c && (s = Ey(c));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function za(e) {
  if (!wr(e))
    throw new Be("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await gr(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = Ho(t), r = vr(t);
    return {
      recoveryPrivateKey: o,
      recoveryPublicKey: S(o),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: S(r)
    };
  } finally {
    P(t);
  }
}
async function Qa(e, t, o) {
  const n = new L(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await co(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new st("quorum-not-met");
  if (r.best)
    throw new Be("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function jy(e) {
  const t = await za(e.phrase);
  try {
    await Qa(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new L([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [Wn, tn],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && I(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === Wn),
        relayListFound: r.some((s) => s.kind === tn)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    P(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function Jy(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await za(e.phrase);
  let n = !1;
  try {
    const r = await Qa(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: ur,
      account_id: V(Yi()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: V(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: V(z(32)),
      vault_sudo_key: V(z(32)),
      created_at: r === null ? t : an(r, t),
      vault_relay_hints: At(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: St,
        recovery_derivation: Pt,
        ...Kt(!0)
      }
    }, i = await ts({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), a = new L(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let l;
    try {
      l = await it(a, i, {
        dTag: fn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      a.closeAll();
    }
    if (!l.success)
      throw new Be("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: c, dmRelays: d } = await Ya(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
    return n = !0, {
      everydayPrivateKey: o.everydayPrivateKey,
      everydayPublicKey: o.everydayPublicKey,
      recoveryPrivateKey: o.recoveryPrivateKey,
      recoveryPublicKey: o.recoveryPublicKey,
      recoveryCapsuleKey: o.capsuleKey,
      accountId: s.account_id,
      currentRecoveryEvent: i,
      currentRecoveryPayload: s,
      generalRelays: c,
      dmRelays: d,
      everydayKeyDerived: !0
    };
  } finally {
    n || P(o.recoveryPrivateKey, o.capsuleKey, o.everydayPrivateKey);
  }
}
async function Hy(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = yr(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: i, capsuleKey: a } = await sn(e.newPassword, o);
  try {
    const l = S(i), c = await rs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (b, A) => {
        const N = new L(b, { authPrivateKey: i });
        try {
          return await _t(N, l, a, A);
        } finally {
          N.closeAll();
        }
      }
    });
    if (c.state === "unchecked")
      throw new Be(`Couldn't check that this login name and password are free: ${os[c.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (c.state === "taken") {
      const b = c.result.best?.payload ?? null;
      if (!(b !== null && b.account_id === n.accountId && b.operational_public_key === n.everydayPublicKey && b.recovery_public_key === n.recoveryPublicKey && b.generation === 0 && b.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new Be("Another account is already registered with that login name and password. Pick a different one.");
      d = c.answeredUrls;
    } else
      d = c.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: ur,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: V(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: an(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: At(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: St,
        recovery_derivation: Pt,
        ...Kt(n.everydayKeyDerived)
      }
    }, h = await ts({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), p = new L(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let v;
    try {
      v = await it(p, h, {
        dTag: fn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      p.closeAll();
    }
    if (!v.success)
      throw new Be("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = h, n.currentRecoveryPayload = f;
    const m = {
      schema: dr,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: V(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: h,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: c.state === "taken" && c.result.best ? an(c.result.best.event.created_at, t) : t,
      vault_relay_hints: At(e.vaultRelayUrls),
      protocol: {
        password_kdf: ns,
        capsule_encryption: St,
        recovery_derivation: Pt,
        ...Kt(n.everydayKeyDerived)
      }
    }, g = await es({
      locatorPrivateKey: i,
      capsuleKey: a,
      payload: m
    }), k = new L(d, {
      authPrivateKey: i
    });
    let E;
    try {
      E = await it(k, g, {
        dTag: Ot,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      k.closeAll();
    }
    if (!E.success)
      throw new Be("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await gy(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: o,
      locatorPublicKey: l,
      credentialEvent: g,
      refreshedRecoveryEvent: h,
      credentialPublish: E,
      recoveryPublish: v
    };
  } finally {
    P(i, a);
  }
}
async function Yy(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = yr(e.loginName), n = await sn(e.oldPassword, o), r = S(n.locatorPrivateKey), s = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let i;
  try {
    i = await _t(s, r, n.capsuleKey, e.timeoutMs);
  } finally {
    s.closeAll();
  }
  if (!i.quorumMet)
    throw new st("quorum-not-met");
  if (!i.best)
    throw new st(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const a = i.best.payload, l = i.best.event, c = e.store ?? new ss(), d = await zo(c, a.operational_public_key);
  if (a.generation < d.generation && !e.acknowledgeRollback)
    throw new Ia(d.generation, a.generation);
  const y = await sn(e.newPassword, o), f = S(y.locatorPrivateKey), h = await rs({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async (M, $) => {
      const W = new L(M, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await _t(W, f, y.capsuleKey, $);
      } finally {
        W.closeAll();
      }
    }
  });
  if (h.state === "taken")
    throw new Ma("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (h.state === "unchecked")
    throw new Pe(`Couldn't check that the new password is free under this login name: ${os[h.why]}. Your password wasn't changed. Try again in a moment.`);
  const p = h.writeUrls, v = a.generation + 1, m = {
    schema: dr,
    account_id: a.account_id,
    generation: v,
    operational_private_key: a.operational_private_key,
    operational_public_key: a.operational_public_key,
    recovery_public_key: a.recovery_public_key,
    recovery_capsule_event: a.recovery_capsule_event,
    // Carry only the session root. A legacy credential may contain the sudo
    // key, but rotation deliberately scrubs it; personal-tier access remains
    // phrase-gated through the recovery capsule.
    ...a.connection_vault_root !== void 0 ? { connection_vault_root: a.connection_vault_root } : {},
    created_at: t,
    vault_relay_hints: At(e.vaultRelayUrls),
    protocol: {
      password_kdf: ns,
      capsule_encryption: St,
      recovery_derivation: Pt,
      ...Kt(ja(a))
    }
  }, g = await es({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: m
  }), k = new L(p, {
    authPrivateKey: y.locatorPrivateKey
  }), E = await it(k, g, {
    dTag: Ot,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (k.closeAll(), !E.success)
    throw new Pe("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const b = Cy({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: an(l.created_at, t)
  }), A = ha({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: l.id,
    deletedEventKind: Q,
    createdAt: t
  }), N = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [C, O] = await Promise.all([
    N.publishAll(b, e.timeoutMs),
    N.publishAll(A, e.timeoutMs)
  ]);
  return N.closeAll(), await Da(c, a.operational_public_key, {
    generation: v
  }), {
    normalizedLoginName: o,
    oldLocatorPublicKey: r,
    newLocatorPublicKey: f,
    newGeneration: v,
    recoveryPublicKey: a.recovery_public_key,
    recoveryCapsuleEvent: a.recovery_capsule_event,
    newCredentialEvent: g,
    tombstoneEvent: b,
    deletionRequestEvent: A,
    newCredentialPublish: E,
    tombstoneAcknowledgedCount: se(C),
    deletionAcknowledgedCount: se(O)
  };
}
const zy = "bitlogin/connection-vault-root/v1", Qy = "bitlogin/connection-vault-signing/v1", Xy = "bitlogin/connection-record-encryption/v1", Zy = "bitlogin/connection-vault-personal/v1", lo = "bitlogin:connection:";
function ef(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return at(ct(zy), e);
}
function It(e) {
  return lr(e, Qy).scalar;
}
function Xa(e) {
  const t = It(e);
  try {
    return S(t);
  } finally {
    P(t);
  }
}
function tf(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return at(ct(Zy), cr(e, t));
}
function Za(e, t) {
  const o = mr(t);
  return He(e, cr(te(Xy), new Uint8Array([0]), o), 32);
}
function nf() {
  return V(z(16));
}
function mr(e) {
  const t = J(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function ec(e) {
  return mr(e), `${lo}${e}`;
}
function tc(e) {
  if (!e.startsWith(lo))
    return null;
  const t = e.slice(lo.length);
  try {
    return mr(t), t;
  } catch {
    return null;
  }
}
class j {
  privateKey;
  publicKeyHex;
  destroyed = !1;
  constructor(t) {
    this.privateKey = t, this.publicKeyHex = S(t);
  }
  assertAlive() {
    if (this.destroyed)
      throw new Error("This signer has been destroyed (session locked or logged out).");
  }
  getPublicKey() {
    return this.assertAlive(), this.publicKeyHex;
  }
  signEvent(t) {
    return this.assertAlive(), ye({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, o) {
    return this.assertAlive(), no(rt(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), Lo(rt(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), yy(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), hy(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    P(this.privateKey), this.destroyed = !0;
  }
}
const nc = "bitlogin.connection.v1", rc = "bitlogin.connection.nwc.v1", di = 120, rf = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), of = /* @__PURE__ */ new Set(["connectable", "personal"]);
class pt extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function oc(e, t) {
  return te(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function sc(e) {
  const t = e, o = (s) => {
    throw new pt(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== nc && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), of.has(t.tier) || o("tier must be connectable or personal."), rf.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > di) && o(`label must be a string of at most ${di} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function Vr(e) {
  sc(e.record);
  const t = It(e.vaultPrk), o = S(t), n = ec(e.record.connection_id), r = Za(e.recordPrk, e.record.connection_id), s = await Qo(e.record, r, oc(o, n));
  return ye({
    pubkey: o,
    created_at: an(e.previousCreatedAt, e.now),
    kind: Q,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function sf(e, t, o) {
  if (!I(e))
    throw new pt("Connection record event has an invalid id or signature.");
  const n = S(It(t));
  if (e.pubkey !== n)
    throw new pt("Connection record event is not signed by this vault's identity.");
  const r = qe(e, "d") ?? "", s = tc(r);
  if (s === null)
    throw new pt("Connection record event has a malformed d tag.");
  const i = JSON.parse(e.content), a = oc(e.pubkey, r), l = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const c of l) {
    let d;
    try {
      d = await Xo(i, Za(c.prk, s), a);
    } catch {
      continue;
    }
    if (sc(d), d.connection_id !== s)
      throw new pt("Connection record id does not match its d tag.");
    if (d.tier !== c.tier)
      throw new pt("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: c.tier, event: e };
  }
  return null;
}
function af(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const Zn = /^[0-9a-f]{64}$/u;
class Ie extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function yi(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new Ie("Not an NWC URI: it must start with nostr+walletconnect://");
  let o;
  try {
    o = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new Ie("The NWC URI is malformed.");
  }
  const n = o.hostname.toLowerCase();
  if (!Zn.test(n))
    throw new Ie("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let i = null, a = null;
  for (const [l, c] of o.searchParams.entries())
    if (l === "relay") {
      if (!hn(c))
        throw new Ie("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(c);
    } else if (l === "secret") {
      const d = c.toLowerCase();
      if (!Zn.test(d))
        throw new Ie("The NWC URI's secret is not a 64-char hex client key.");
      i = d;
    } else l === "lud16" ? a = c : s.push([l, c]);
  if (r.length === 0)
    throw new Ie("The NWC URI names no relay.");
  if (i === null)
    throw new Ie("The NWC URI carries no secret.");
  return {
    schema: rc,
    wallet_pubkey: n,
    relays: r,
    secret: i,
    lud16: a,
    extra_params: s
  };
}
function cf(e) {
  ic(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function lf(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function ic(e) {
  const t = e, o = (n) => {
    throw new Ie(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== rc && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !Zn.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !hn(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !Zn.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const uf = "bitlogin:vault-hwm:v2:", df = "bitlogin/vault-hwm-index/v2", ac = "bitlogin/vault-hwm-encryption/v2", yf = /^[0-9a-f]{64}$/u;
class Fe extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function is(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && yf.test(t.eventId);
}
function cc(e, t) {
  mr(t);
  const o = He(e, df, 32), n = te(t);
  try {
    return `${uf}${V(zi(Oo, o, n))}`;
  } finally {
    P(o, n);
  }
}
function ff(e, t) {
  return `bitlogin:vault-hwm:${Xa(e)}:${t}`;
}
async function hf(e, t, o) {
  const n = He(e, ac, 32), r = te(JSON.stringify(o)), s = te(t);
  try {
    const i = await ba(n, r, s), a = {
      v: 2,
      nonce: V(i.nonce),
      ciphertext: V(i.ciphertext)
    };
    return JSON.stringify(a);
  } finally {
    P(n, r, s);
  }
}
async function pf(e, t, o) {
  const n = He(e, ac, 32), r = te(t);
  let s;
  try {
    const i = JSON.parse(o);
    if (i.v !== 2 || typeof i.nonce != "string" || typeof i.ciphertext != "string")
      throw new Fe();
    s = await ka(n, J(i.nonce), J(i.ciphertext), r);
    const a = JSON.parse(Mo(s));
    if (!is(a))
      throw new Fe();
    return a;
  } catch (i) {
    throw i instanceof Fe ? i : new Fe();
  } finally {
    P(n, r), s && P(s);
  }
}
async function lc(e, t, o, n) {
  const r = cc(t, o);
  await e.set(r, await hf(t, r, n));
}
async function uc(e, t, o) {
  const n = cc(t, o), r = await e.get(n);
  if (r !== void 0)
    return pf(t, n, r);
  const s = ff(t, o), i = await e.get(s);
  if (i === void 0)
    return null;
  try {
    const a = JSON.parse(i);
    if (!is(a))
      throw new Fe();
    return await lc(e, t, o, a), await e.delete(s), a;
  } catch (a) {
    throw a instanceof Fe ? a : new Fe();
  }
}
async function dc(e, t, o, n) {
  if (!is(n))
    throw new Fe();
  const r = await uc(e, t, o);
  r && to({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await lc(e, t, o, n);
}
async function wf(e) {
  const t = It(e.vaultPrk), o = new L(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await it(o, e.event, {
      dTag: ec(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), P(t);
  }
  return n.success && await dc(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const fi = 500;
async function gf(e) {
  const t = It(e.vaultPrk), o = S(t), n = new L(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [Q], authors: [o], limit: fi }, e.timeoutMs);
  } finally {
    n.closeAll(), P(t);
  }
  const s = r.outcomes.some((c) => c.events.length >= fi), i = /* @__PURE__ */ new Map();
  for (const c of r.outcomes.flatMap((d) => d.events)) {
    if (!I(c) || c.pubkey !== o)
      continue;
    const d = tc(qe(c, "d") ?? "");
    if (d === null)
      continue;
    const y = i.get(d);
    (!y || to(c, y) > 0) && i.set(d, c);
  }
  const a = /* @__PURE__ */ new Map(), l = [];
  for (const [c, d] of i) {
    const y = await uc(e.store, e.vaultPrk, c);
    if (y !== null && to(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      l.push(c);
      continue;
    }
    a.set(c, d), await dc(e.store, e.vaultPrk, c, {
      createdAt: d.created_at,
      eventId: d.id
    });
  }
  return {
    events: a,
    rollbackWarnings: l,
    quorumMet: r.quorumMet,
    respondedCount: r.respondedCount,
    truncated: s
  };
}
class vf {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = ef(this.connectionVaultRoot), this.vaultPublicKey = Xa(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = tf(this.connectionVaultRoot, t), P(t);
  }
  /** Closes the sudo window and wipes the personal-tier key material. */
  endSudo() {
    this.personalPrk && P(this.personalPrk), this.personalPrk = null;
  }
  /**
   * Wipes everything this session holds, permanently.
   *
   * The ROOT is wiped too, not just the derived prk: the root regenerates the
   * prk and (with a sudo key) the personal prk, so leaving it live made
   * "wipes everything" false. And the session is marked destroyed rather than
   * merely zeroed, because a zeroed prk is not inert -- deriveRecordKey and
   * deriveVaultSigningKey over 32 zero bytes are deterministic, WORLD-
   * COMPUTABLE values. A stale reference calling createConnection() after
   * teardown would otherwise seal a wallet secret under a key any observer
   * can derive, sign it with a publicly known identity, and report success.
   * Failing loudly is the only safe behaviour.
   */
  destroy() {
    this.endSudo(), P(this.vaultPrk, this.connectionVaultRoot), this.destroyed = !0;
  }
  prkForTier(t) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    if (t === "connectable")
      return this.vaultPrk;
    if (!this.personalPrk)
      throw new Error("Personal-tier records require an open sudo window (enableSudo).");
    return this.personalPrk;
  }
  /** Builds a fresh record + its signed event. Purely local; publish separately. */
  async createConnection(t) {
    const o = t.now ?? Math.floor(Date.now() / 1e3), n = {
      schema: nc,
      connection_id: nf(),
      connection_type: t.connection_type,
      tier: t.tier,
      state: "active",
      label: t.label,
      created_at: o,
      updated_at: o,
      credential: t.credential,
      application_binding: t.application_binding ?? {
        origin: null,
        app_pubkey: null
      },
      notes: t.notes ?? null
    }, r = await Vr({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(t.tier),
      record: n,
      now: o
    });
    return { record: n, event: r };
  }
  /** Replaces a record's content. The tier is immutable — moving a secret
   *  between tiers is a delete-and-recreate, never a silent re-encryption. */
  async updateConnection(t, o, n) {
    const r = n ?? Math.floor(Date.now() / 1e3), s = {
      ...t.record,
      ...o,
      tier: t.record.tier,
      connection_id: t.record.connection_id,
      created_at: t.record.created_at,
      updated_at: r
    }, i = await Vr({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(s.tier),
      record: s,
      previousCreatedAt: t.event.created_at,
      now: r
    });
    return { record: s, event: i };
  }
  /** §CV11 step 2: the encrypted tombstone replacement. */
  async deleteConnection(t, o) {
    const n = o ?? Math.floor(Date.now() / 1e3), r = af(t.record, n), s = await Vr({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(r.tier),
      record: r,
      previousCreatedAt: t.event.created_at,
      now: n
    });
    return { record: r, event: s };
  }
  /** Trial-decrypts one event; personal-tier records resolve only inside a sudo window. */
  decryptEvent(t) {
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : sf(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return ha({
      privateKey: It(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: Q,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return wf({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return gf({ vaultPrk: this.vaultPrk, ...t });
  }
  /**
   * Fetches and decrypts everything decryptable right now. Outside a sudo
   * window the personal tier is simply absent from the result — invisible,
   * not erroring, exactly like the app-facing API contract.
   */
  async listConnections(t) {
    const o = await this.fetchEvents(t);
    if (!o.quorumMet && !t.acknowledgeIncompleteQuorum)
      throw new Error("Not enough vault relays answered to list your connections reliably. Check your connection and retry.");
    const n = [], r = [];
    for (const s of o.events.values())
      try {
        const i = await this.decryptEvent(s);
        i && n.push(i);
      } catch {
        r.push(s.id);
      }
    return n.sort((s, i) => i.record.updated_at - s.record.updated_at), {
      connections: n,
      rollbackWarnings: o.rollbackWarnings,
      unreadable: r,
      truncated: o.truncated,
      quorumMet: o.quorumMet
    };
  }
}
const mf = "bitlogin", Yt = "kv", mt = "device-keys", bf = 2;
function kf() {
  return new Promise((e, t) => {
    const o = indexedDB.open(mf, bf);
    o.onupgradeneeded = () => {
      const n = o.result;
      n.objectStoreNames.contains(Yt) || n.createObjectStore(Yt), n.objectStoreNames.contains(mt) || n.createObjectStore(mt);
    }, o.onsuccess = () => e(o.result), o.onerror = () => t(o.error);
  });
}
class Ef {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const t = kf().then(
        (o) => (o.onclose = () => {
          this.forget(t), this.onClosedUnder?.();
        }, o.onversionchange = () => {
          o.close(), this.forget(t);
        }, o),
        (o) => {
          throw this.forget(t), o;
        }
      );
      this.dbPromise = t;
    }
    return this.dbPromise;
  }
  /** Let this connection go, unless a newer one has already taken its place. */
  forget(t) {
    this.dbPromise === t && (this.dbPromise = null);
  }
  /**
   * Start a transaction, on a connection that is open. Where the kept connection turns out to be closed (the browser
   * closed it before its close event was heard), it is let go and one new connection is opened, once.
   */
  async transaction(t, o) {
    for (let n = 0; ; n++) {
      const r = this.db();
      let s;
      try {
        s = await r;
      } catch (i) {
        if (n > 0) throw i;
        continue;
      }
      try {
        return s.transaction(t, o);
      } catch (i) {
        this.forget(r);
        const a = i instanceof DOMException && i.name === "InvalidStateError";
        if (a && n === 0 && this.onClosedUnder?.(), n > 0 || !a) throw i;
      }
    }
  }
  async read(t, o) {
    const n = await this.transaction(t, "readonly");
    return new Promise((r, s) => {
      const i = n.objectStore(t).get(o);
      i.onsuccess = () => r(i.result), i.onerror = () => s(i.error), n.onabort = () => s(n.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async write(t, o) {
    const n = await this.transaction(t, "readwrite");
    return new Promise((r, s) => {
      o(n.objectStore(t)), n.oncomplete = () => r(), n.onerror = () => s(n.error), n.onabort = () => s(n.error ?? new DOMException("The write was stopped.", "AbortError"));
    });
  }
  async get(t) {
    return this.read(Yt, t);
  }
  async set(t, o) {
    return this.write(Yt, (n) => n.put(o, t));
  }
  async delete(t) {
    return this.write(Yt, (o) => o.delete(t));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const o = await this.read(mt, t);
    if (o) return o;
    const n = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(mt, (r) => r.add(n, t)), n;
    } catch {
      const r = await this.read(mt, t);
      if (r) return r;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    return this.write(mt, (o) => o.delete(t));
  }
}
const br = "bitlogin:session-public:v1";
function yc(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return typeof t.pubkey != "string" || typeof t.npub != "string" ? null : {
      pubkey: t.pubkey,
      npub: t.npub,
      ...typeof t.name == "string" && t.name ? { name: t.name } : {}
    };
  } catch {
    return null;
  }
}
async function _f(e, t) {
  try {
    const o = {
      pubkey: t.pubkey,
      npub: t.npub,
      ...t.name ? { name: t.name } : {}
    };
    await e.set(br, JSON.stringify(o));
  } catch {
  }
}
async function $t(e) {
  try {
    await e.delete(br);
  } catch {
  }
}
const Sf = "bitlogin:here:v1:", fc = (e) => Sf + e, Pf = "bitlogin:session:v1";
async function Af(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get(fc(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(Pf) === void 0 ? !1 : yc(await e.get(br))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const Kf = 400, Rf = 1e4;
async function Tf(e, t, o = (n) => new Promise((r) => setTimeout(r, n))) {
  let n = Kf;
  for (; ; ) {
    const r = await e();
    if (r !== null) return r;
    if (!t() || (await o(n), n = Math.min(n * 2, Rf), !t())) return null;
  }
}
const Nf = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Cf(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((o) => Array.isArray(o?.proofs) && o.proofs.length > 0)) throw new Error(Nf);
  return { keep: t, destroy: [] };
}
function Of(e) {
  let t = 0;
  for (const o of e) for (const n of Array.isArray(o?.proofs) ? o.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function Mf(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const wn = "bitlogin:session:v1", as = "bitlogin:session-device-key:v1";
function hc(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function pc(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", qt(e), "AES-GCM", !1, [t]);
}
async function Ln(e, t = wn) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return hc(n) ? "locked" : wc(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function Pn(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function An(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function qt(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function wc(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function uo(e, t, o, n = wn) {
  const r = {
    everydayPrivateKeyHex: Array.from(t.everydayPrivateKey, (s) => s.toString(16).padStart(2, "0")).join(""),
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...t.connectionVaultRoot ? {
      connectionVaultRootHex: Array.from(
        t.connectionVaultRoot,
        (s) => s.toString(16).padStart(2, "0")
      ).join("")
    } : {},
    ...t.vaultEnabled !== void 0 ? { vaultEnabled: t.vaultEnabled } : {},
    ...t.everydayKeyDerived !== void 0 ? { everydayKeyDerived: t.everydayKeyDerived } : {}
  };
  try {
    if (typeof e.getOrCreateDeviceKey != "function") {
      await e.delete(n);
      return;
    }
    const s = await e.getOrCreateDeviceKey(as), i = crypto.getRandomValues(new Uint8Array(12)), a = new TextEncoder().encode(JSON.stringify(r)), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, a), c = {
      v: 2,
      iv: Pn(i),
      ciphertext: Pn(new Uint8Array(l))
    };
    if (!o) {
      await e.set(n, JSON.stringify(c));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await pc(o, "encrypt"), new TextEncoder().encode(JSON.stringify(c))), f = { v: 3, iv: Pn(d), ciphertext: Pn(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function gc(e, t, o = wn, n) {
  let r;
  try {
    r = await e.get(o);
  } catch (s) {
    return n?.(hi(s)), null;
  }
  if (!r) return null;
  try {
    let s = JSON.parse(r);
    if (hc(s)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: qt(An(s.iv)) }, await pc(t, "decrypt"), qt(An(s.ciphertext)));
      s = JSON.parse(new TextDecoder().decode(c));
    }
    if (!wc(s) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const i = await e.getOrCreateDeviceKey(as), a = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: qt(An(s.iv)) },
      i,
      qt(An(s.ciphertext))
    ), l = JSON.parse(new TextDecoder().decode(a));
    return typeof l.everydayPrivateKeyHex != "string" || typeof l.accountId != "string" || typeof l.recoveryPublicKey != "string" || !l.activeCredentialEvent || !l.activeRecoveryEvent ? null : {
      everydayPrivateKey: Uint8Array.from(
        l.everydayPrivateKeyHex.match(/.{1,2}/g) || [],
        (c) => Number.parseInt(c, 16)
      ),
      accountId: l.accountId,
      recoveryPublicKey: l.recoveryPublicKey,
      activeCredentialEvent: l.activeCredentialEvent,
      activeRecoveryEvent: l.activeRecoveryEvent,
      ...typeof l.connectionVaultRootHex == "string" ? {
        connectionVaultRoot: Uint8Array.from(
          l.connectionVaultRootHex.match(/.{1,2}/g) || [],
          (c) => Number.parseInt(c, 16)
        )
      } : {},
      ...typeof l.vaultEnabled == "boolean" ? { vaultEnabled: l.vaultEnabled } : {},
      ...typeof l.everydayKeyDerived == "boolean" ? { everydayKeyDerived: l.everydayKeyDerived } : {}
    };
  } catch (s) {
    return n?.(hi(s)), null;
  }
}
function hi(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const If = "bitlogin:kept-session:v1:", ue = (e) => If + e;
async function Se(e, t = wn) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function pi(e) {
  try {
    await e.delete(wn), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(as);
  } catch {
  }
}
const Df = 27300, Rt = {
  /** The longest address a picture, or a banner, may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function wi(e) {
  if (typeof e != "string" || e.length > Rt.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= Rt.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const Lf = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function xf(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const o of e.slice(0, Rt.aboutChars * 8).normalize("NFC")) t += Lf(o.codePointAt(0)) ? " " : o;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, Rt.aboutChars).join("").trim();
}
function Ve(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, o = rn(t.name), n = wi(t.picture), r = wi(t.banner), s = xf(t.about);
  return !o && !n && !r && !s ? null : { ...o ? { name: o } : {}, ...n ? { picture: n } : {}, ...r ? { banner: r } : {}, ...s ? { about: s } : {} };
}
function Uf(e, t) {
  if (!I(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > Rt.contentChars) return null;
  let o;
  try {
    o = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o)) return null;
  const n = o;
  return Ve({ name: rn(n.display_name) || rn(n.displayName) || n.name, picture: n.picture, banner: n.banner, about: n.about });
}
function gi(e, t) {
  let o = null;
  for (const n of e)
    !I(n) || n.kind !== 0 || n.pubkey !== t || o && n.created_at <= o.at || (o = { at: n.created_at, profile: Uf(n, t) });
  return o?.profile ?? null;
}
const $f = /^[0-9a-f]{64}$/u;
function Bf(e) {
  const t = jn(e.site);
  if (!t || typeof e.session != "string" || !$f.test(e.session) || e.session === e.identity) return null;
  const o = Math.floor(e.nowSeconds), n = Ve(e.profile) ?? {}, r = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(o + Rt.passSec)]
  ];
  return n.name && r.push(["name", n.name]), n.picture && r.push(["picture", n.picture]), n.banner && !e.guest && r.push(["banner", n.banner]), n.about && r.push(["about", n.about]), { kind: Df, created_at: o, tags: r, content: "" };
}
const yo = "bitlogin:kept-accounts:v1", er = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, Ff = /^[0-9a-f]{64}$/u;
function cs(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !Ff.test(t.pubkey)) return null;
  const o = Ve({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = Wt(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function Gf(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, er.accounts * 2)) {
    const s = cs(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, er.accounts);
}
function qf(e, t, o, n = {}) {
  const r = e.find((a) => a.pubkey === t), s = cs({
    pubkey: t,
    at: o,
    name: rn(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const i = [s, ...e.filter((a) => a.pubkey !== t)];
  return { list: i.slice(0, er.accounts), dropped: i.slice(er.accounts).map((a) => a.pubkey) };
}
function Vf(e, t, o) {
  return e.map((n) => n.pubkey === t ? cs({ ...n, name: rn(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const xn = (e, t) => e.filter((o) => o.pubkey !== t);
async function we(e) {
  try {
    return Gf(await e.get(yo));
  } catch {
    return [];
  }
}
async function tt(e, t) {
  try {
    t.length === 0 ? await e.delete(yo) : await e.set(yo, JSON.stringify(t));
  } catch {
  }
}
const ls = "bitlogin:lock:v1", Wf = "bitlogin/lock/device/v1", jf = te("bitlogin:lock:device-wrap:v1"), me = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: 900
}, kt = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
};
function vc(e) {
  if (typeof e != "string") return null;
  const t = e.normalize("NFKC"), o = [...t].length;
  return o >= me.pinMin && o <= me.pinMax ? te(t) : null;
}
async function mc(e, t) {
  const o = z(12), n = await crypto.subtle.importKey("raw", kt(e), "AES-GCM", !1, ["encrypt"]), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: kt(o) }, n, kt(t));
  return { iv: V(o), wrapped: V(new Uint8Array(r)) };
}
async function bc(e, t) {
  try {
    const o = await crypto.subtle.importKey("raw", kt(e), "AES-GCM", !1, ["decrypt"]), n = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: kt(J(t.iv)) }, o, kt(J(t.wrapped))));
    return n.length === 32 ? n : null;
  } catch {
    return null;
  }
}
const kc = (e) => He(at(jf, e), Wf, 32), vi = (e) => !!e && typeof e == "object" && typeof e.iv == "string" && typeof e.wrapped == "string";
async function We(e) {
  let t;
  try {
    t = await e.get(ls);
  } catch {
    return null;
  }
  if (!t) return null;
  try {
    const o = JSON.parse(t);
    return o.v !== 1 || typeof o.tries != "number" || !Number.isInteger(o.tries) || o.tries < 0 || !vi(o.pin) || typeof o.pin.salt != "string" || o.device !== void 0 && (!vi(o.device) || typeof o.device.credentialId != "string") ? null : { v: 1, tries: o.tries, pin: o.pin, ...o.device ? { device: o.device } : {} };
  } catch {
    return null;
  }
}
const cn = (e, t) => e.set(ls, JSON.stringify(t));
async function zt(e) {
  try {
    await e.delete(ls);
  } catch {
  }
}
async function Jf(e, t, o) {
  const n = vc(t);
  if (!n) throw new Error(`A PIN is ${me.pinMin} to ${me.pinMax} characters.`);
  const r = o ? o.slice() : z(32), s = z(16), i = await Bo(n, s);
  try {
    const a = o ? await We(e) : null;
    await cn(e, { v: 1, tries: 0, pin: { salt: V(s), ...await mc(i, r) }, ...a?.device ? { device: a.device } : {} });
  } finally {
    i.fill(0), n.fill(0);
  }
  return r;
}
async function Hf(e, t, o, n) {
  const r = await We(e);
  if (!r) throw new Error("The lock is not on.");
  if (n.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(o)) throw new Error("That is not a device unlock.");
  const s = kc(n);
  try {
    await cn(e, { ...r, device: { credentialId: o, ...await mc(s, t) } });
  } finally {
    s.fill(0);
  }
}
async function Yf(e) {
  const t = await We(e);
  t?.device && await cn(e, { v: 1, tries: t.tries, pin: t.pin });
}
async function Ec(e, t) {
  const o = await We(e);
  if (!o) return { ok: !1, left: 0, removed: !0 };
  const n = o.tries + 1;
  await cn(e, { ...o, tries: n });
  const r = await t(o);
  return r ? (await cn(e, { ...o, tries: 0 }), { ok: !0, lockKey: r }) : n >= me.tries ? (await zt(e), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: me.tries - n, removed: !1 };
}
function zf(e, t) {
  return Ec(e, async (o) => {
    const n = vc(t);
    if (!n) return null;
    const r = await Bo(n, J(o.pin.salt));
    try {
      return await bc(r, o.pin);
    } finally {
      r.fill(0), n.fill(0);
    }
  });
}
function Qf(e, t) {
  return Ec(e, async (o) => {
    if (!o.device || t.length !== 32) return null;
    const n = kc(t);
    try {
      return await bc(n, o.device);
    } finally {
      n.fill(0);
    }
  });
}
const bt = "bitlogin:signer-grant:v1:", _c = "bitlogin:signer-grant-device-key:v1", le = {
  /**
   * A remembered grant's end: none, held as a date far ahead (2026-12-04, the owner: a site stays allowed until the
   * user takes it back). A grant that lets a site read private messages, or a headset's own key (Way 2), keeps the
   * end it was given.
   */
  openUntil: Is.openUntil,
  /** A grant that lets a site read private messages: seven days from Allow (the owner, 2026-11-20). */
  messagesSec: Is.messagesSec,
  /** What a site BitLogin knew was kept for before 2026-12-04, read only to date a grant kept then with no `at`. */
  oldKeepSec: 720 * 3600,
  /** The same for a site it did not know. */
  oldUnknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, Wr = (e) => e.at ?? e.until - ((U(e.site) ? Xe(e.site) : ea(e.site) !== null) ? le.oldKeepSec : le.oldUnknownKeepSec), fo = (e, t) => t?.includes("messages") ? Math.floor(e) + le.messagesSec : le.openUntil, Xf = /^[0-9a-f]{64}$/u;
function Re(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const us = (e) => U(e) || Re(e), mi = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), bi = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), ki = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, Zf = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function De(e, t, o) {
  const n = us(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || U(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), fo(o, !t.permissions && !U(n) ? he(t.more) : []));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const i = await e.getOrCreateDeviceKey(_c), a = JSON.stringify({
      site: n,
      key: Zf(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...Ve(t.profile) ? { profile: Ve(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? Jn.public.hourly : le.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !U(n) && he(t.more).length ? { more: he(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!U(n) && U(t.memberOf) ? { memberOf: U(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...ee(t.relays).length ? { relays: ee(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-le.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-Jn.sensitive.hourly) } : {}
    }), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, i, new TextEncoder().encode(a)), c = { v: 1, iv: mi(s), ciphertext: mi(new Uint8Array(l)) };
    return await e.set(bt + n, JSON.stringify(c)), !0;
  } catch {
    return !1;
  }
}
const Ei = "bitlogin:signer-grants-open-since:v1";
async function eh(e, t) {
  const o = await e.get(Ei), n = Number(o);
  if (o !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(Ei, String(r)), r;
}
async function re(e, t, o) {
  const n = us(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await eh(e, o), s = await e.get(bt + n);
    if (!s) return null;
    const i = JSON.parse(s);
    if (i.v !== 1 || typeof i.iv != "string" || typeof i.ciphertext != "string") return null;
    const a = await e.getOrCreateDeviceKey(_c), l = await crypto.subtle.decrypt({ name: "AES-GCM", iv: ki(bi(i.iv)) }, a, ki(bi(i.ciphertext))), c = JSON.parse(new TextDecoder().decode(l)), d = (A) => typeof A == "number" && Number.isFinite(A) && A > 0 ? Math.floor(A) : void 0, y = Ve(c.profile), f = c.permissions === void 0 ? void 0 : fr(c.permissions);
    if (f === null || f && (U(n) || !hr(n, f)))
      return await e.delete(bt + n), null;
    const h = (A, N) => Array.isArray(A) ? A.filter((C) => typeof C == "number" && Number.isFinite(C)).slice(-N) : [];
    if (c.site !== n || typeof c.key != "string" || !Xf.test(c.key) || typeof c.until != "number") return null;
    const v = !f && !U(n) && he(c.more).includes("messages") || c.deviceGrant !== void 0;
    if (!(v ? c.until > o : c.until >= le.openUntil || c.until > r) || c.until > le.openUntil)
      return await e.delete(bt + n), null;
    const g = v ? c.until : le.openUntil, k = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (A) => Number.parseInt(A, 16));
    let E;
    if (c.deviceGrant !== void 0) {
      if (!Fu(c.deviceGrant, S(k), n, o))
        return k.fill(0), await e.delete(bt + n), null;
      E = c.deviceGrant;
    }
    const b = {
      site: n,
      ...E ? { deviceGrant: E } : {},
      ...c.vr === !0 && !E && c.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (A) => Number.parseInt(A, 16)),
      until: g,
      ...typeof c.name == "string" && c.name ? { name: c.name.slice(0, 48) } : {},
      ...y ? { profile: y } : {},
      signed: h(c.signed, f ? Jn.public.hourly : le.signedKept),
      ...h(c.signedPass, le.passKept).length ? { signedPass: h(c.signedPass, le.passKept) } : {},
      ...!f && !U(n) && he(c.more).length ? { more: he(c.more) } : {},
      ...d(c.at) ? { at: d(c.at) } : {},
      ...!U(n) && U(c.memberOf) ? { memberOf: U(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...ee(c.relays).length ? { relays: ee(c.relays) } : {},
      ...d(c.checkedAt) ? { checkedAt: d(c.checkedAt) } : {},
      ...d(c.seenAt) ? { seenAt: d(c.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: h(c.signedSensitive, Jn.sensitive.hourly) } : {}
    };
    return g !== c.until && await De(e, b, o), b;
  } catch {
    return null;
  }
}
function th(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: he(e.more) } : {} }];
}
function nh(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function Bt(e, t) {
  const o = us(t);
  if (o)
    try {
      await e.delete(bt + o);
    } catch {
    }
}
const Sc = "bitlogin:signer-handoff:v1", rh = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), oh = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], sh = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], ih = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...oh, ...sh]);
function ah(e, t, o) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && "addOrder" in n != "removeOrder" in n : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && o(n.peerPublicKey) : !0;
}
const _i = /* @__PURE__ */ new Set([
  "configure",
  "getPublicKey",
  "signEvent",
  "getSessionStatus",
  "logout",
  "handoffBegin",
  "handoffAccept",
  // A headset signed in from a phone (docs/pair-a-headset.md): begun, heard and cancelled in its signer frame, which
  // may be a guest's. What arrives is opened as a hand-off is.
  "pairBegin",
  "pairPoll",
  "pairCancel",
  // A guest's phrase sealed to the phone that will secure it ("Create an account using Phone"): only a guest's
  // session, only for its own family's guest, and the page that asks never reads it.
  "guestSeal",
  // The receipts BitLogin's page handed this site's signer, kept beside its grant (docs/paying.md; owner, 2026-11-21).
  "signerHold",
  "signerHeld",
  // What an approved application may ask beyond signing (§SW9.5). Each is refused unless the session carries a
  // permission set, and then held to it (cryptoWorker.ts).
  "appEncrypt",
  "appDecrypt",
  "appDecryptEvent",
  // A room pass for the site the hand-off was sealed for, built whole in the worker (§SW16).
  "roomPass",
  // What a world keeps for its visitor (NSWP-12): written, found and opened for the site the session serves.
  "worldSave",
  "worldFind",
  "worldOpen",
  // One person followed or unfollowed, for a world the user let do that (NSWP-14; embedded/follows.ts).
  "worldFollow",
  // One thing a world offers, put in its visitor's bag (embedded/bag.ts).
  "worldBagAdd",
  // A score on one of a world's boards, built whole in the worker (embedded/scores.ts).
  "worldScore",
  // An achievement held in a world, built whole in the worker (embedded/achievements.ts).
  "worldAchieve",
  // Private messages sealed and opened, and where they reach the user, for a world let do that (embedded/messages.ts).
  "worldSeal",
  "worldUnwrap",
  "worldReach",
  // Asking the user's relays whether this site was taken back (docs/take-back.md). It reads one record and the
  // user's relay list, and can only end the grant or leave it be.
  "signerCheck",
  // Listening, while its page is visible, for a take-back made elsewhere (2026-12-04): its own grant's relays only.
  "signerWatch",
  // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts), between BitLogin's own frames.
  "carryReady",
  "carrySeal",
  "carryOpen",
  // Remembering a site, so the user is not asked on every page load (signerGrant.ts).
  "signerKeep",
  "signerRestore",
  "signerTouch",
  "signerForget"
]), ho = /^[0-9a-f]{64}$/;
function ch(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function lh(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const Pc = /^[0-9a-f]{32}$/u;
function Si(e, t, o, n, r = {}) {
  if (!ho.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = Re(n.site), h = fr(n.permissions);
    if (!f || !h || !hr(f, h)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: h };
  }
  const i = r.site === void 0 ? "" : Re(r.site);
  if (r.site !== void 0 && (!i || s && s.site !== i)) throw new Error("The hand-off names no usable site.");
  const a = Ve(r.profile), l = !!i && r.visitOnly !== !0 && r.remember === !0, c = r.family === void 0 ? "" : U(r.family);
  if (r.family !== void 0 && (!c || s && !Xe(c) || !l || !_e(i, c))) throw new Error("That is not a family this site may be allowed as.");
  const d = he(r.more);
  if (r.more !== void 0 && (d.length === 0 || !i || s || c)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !i || !da(i, c || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !ua(r.deviceGrant, { device: S(e), site: i, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new j(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: Sc, key: ch(e), ...s ? { app: s } : {}, ...i ? { site: i } : {}, ...a ? { profile: a } : {}, ...l ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...ee(r.relays).length ? { relays: ee(r.relays) } : {}, ...c ? { family: c } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && Pc.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function Ac(e, t) {
  if (!e || !ho.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const o = new j(t.slice());
  let n;
  try {
    n = o.nip44Decrypt(e.senderPublicKey, e.payload);
  } catch {
    throw new Error("The hand-off could not be opened.");
  } finally {
    o.destroy();
  }
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("The hand-off could not be read.");
  }
  if (r.v !== 1 || r.purpose !== Sc || typeof r.key != "string" || !ho.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = lh(r.key);
  try {
    S(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const i = r.site === void 0 ? null : Re(r.site);
  if (i === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const a = Ve(r.profile), l = r.remember === !0 && !!i, c = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = ee(r.relays), y = r.family === void 0 ? null : U(r.family);
  if (y === "" || y && (r.app !== void 0 && !Xe(y) || !l || !_e(i, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = he(r.more);
  if (r.more !== void 0 && (f.length === 0 || !i || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const h = typeof r.device == "string" && Pc.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const g = i ? ua(r.deviceGrant, { device: S(s), site: i, now: Date.now() / 1e3 }) : null;
    if (!g?.ok || r.app !== void 0 || g.origin !== (y || i))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    h.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !i || !da(i, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    h.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: i, profile: a, remember: l, at: c, relays: d, family: y, more: f, ...h };
  const p = r.app, v = p && typeof p == "object" ? Re(p.site) : "", m = p && typeof p == "object" ? fr(p.permissions) : null;
  if (!v || !m || !hr(v, m) || i && i !== v)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: v, permissions: m }, site: v, profile: a, remember: l, at: c, relays: d, family: y, more: [], ...h };
}
const uh = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", dh = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function yh(e, t) {
  const o = dh(t);
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${uh}`;
}
function fh(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, i = { ...s, id: El(s) }, a = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(i)) }), l = new j(ae());
  try {
    const c = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return l.signEvent({ kind: 1059, created_at: r - c, tags: [["p", n]], content: l.nip44Encrypt(n, JSON.stringify(a)) });
  } finally {
    l.destroy?.();
  }
}
const Kc = 38e3, Rc = "38172", hh = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], ph = 8;
function wh(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== Kc || !s.tags.some((i) => i[0] === "k" && i[1] === Rc)))
      for (const i of s.tags) {
        if (i[0] !== "u" || i[2] !== void 0 && i[2] !== "cashu") continue;
        const a = Et(i[1]);
        if (!a || !a.startsWith("https://") || hh.includes(a)) continue;
        const l = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !l.has(a) && l.size >= ph || (l.add(a), r.set(s.pubkey, l), (n.get(a) ?? n.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey));
      }
  return [...n].map(([s, i]) => ({ mint: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.mint.localeCompare(i.mint)).slice(0, o);
}
const po = 30078, wo = "bitlogin-receipt:", tr = 300, nr = "bitlogin:receipts:v1:";
function ds(e, t) {
  const o = e, n = o?.event;
  if (!n || typeof n != "object" || n.kind !== 30078 || typeof n.content != "string" || n.content.length > 8e3 || !Array.isArray(n.tags) || !I(n)) return null;
  try {
    if (JSON.parse(n.content).buyerPubkey !== t) return null;
  } catch {
    return null;
  }
  return {
    event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((r) => r.map(String)), content: n.content, sig: n.sig },
    title: typeof o?.title == "string" ? o.title.slice(0, 80) : "",
    via: jn(o?.via) || ""
  };
}
async function ys(e, t) {
  const o = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (i) => {
    try {
      const a = await e.get(i);
      return a ? JSON.parse(t.nip44Decrypt(o, a)) : null;
    } catch {
      return null;
    }
  }, s = await r(nr + o);
  for (const i of Array.isArray(s?.ids) ? s.ids.slice(0, tr) : []) {
    if (typeof i != "string") continue;
    const a = await r(`${nr}${o}:${i}`), l = ds(a, o);
    l && l.event.id === i && n.set(i, { ...l, saved: a?.saved === !0 });
  }
  return n;
}
async function fs(e, t, o, n) {
  const r = t.getPublicKey(), s = (i) => t.nip44Encrypt(r, JSON.stringify(i));
  for (const i of n) {
    const a = o.get(i);
    a && await e.set(`${nr}${r}:${i}`, s(a));
  }
  await e.set(nr + r, s({ ids: [...o.keys()] }));
}
const rr = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function Tc(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = Math.floor(e.now ?? Date.now() / 1e3), a = [];
  for (const [l, c] of t) {
    if (c.saved) continue;
    const d = o.signEvent({ kind: po, created_at: i, tags: [["d", wo + l]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: c.event, title: c.title, via: c.via })) });
    se(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (c.saved = !0, a.push(l));
  }
  a.length && await fs(n, o, t, a);
}
async function gh(e) {
  return rr(await ys(e.store, e.signer), !0);
}
async function vh(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await ys(o, t), i = await n.queryQuorum({ kinds: [po], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return rr(s, !0);
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const c of i.outcomes.flatMap((d) => d.events)) {
    if (c.kind !== po || c.pubkey !== r || !I(c)) continue;
    const d = c.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(wo)) continue;
    let y;
    try {
      y = ds(JSON.parse(t.nip44Decrypt(r, c.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(wo.length) || (a.add(y.event.id), !(s.has(y.event.id) || s.size >= tr) && (s.set(y.event.id, { ...y, saved: !0 }), l.push(y.event.id)));
  }
  for (const [c, d] of s)
    a.has(c) !== d.saved && (d.saved = a.has(c), l.push(c));
  return await fs(o, t, s, l), await Tc(e, s), rr(s, !1);
}
async function mh(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, tr).map((l) => ds(l, r)) : [];
  if (s.length === 0 || s.some((l) => !l)) throw new Error("That is not a receipt of this account's.");
  const i = await ys(n, o), a = [];
  for (const l of s)
    if (!i.has(l.event.id)) {
      if (i.size >= tr) throw new Error("This account keeps as many receipts as it can.");
      i.set(l.event.id, { ...l, saved: !1 }), a.push(l.event.id);
    }
  return await fs(n, o, i, a), await Tc(e, i).catch(() => {
  }), rr(i, !1);
}
function Nc(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = na(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = jn(t.service);
  return n ? { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: jn(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const Cc = (e) => Array.isArray(e) ? e.map(Nc).filter((t) => !!t).slice(-20) : [], go = 30078, vo = "bitlogin-pay-settings", Oc = "bitlogin:pay-settings:v1:";
async function Mc({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Oc + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: Uo(r.limitSats), orders: Cc(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const or = ({ signer: e, store: t }, o) => t.set(Oc + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Ic(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: go, created_at: Math.floor(t.at), tags: [["d", vo]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return se(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function bh(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Mc(e);
  const s = await o.queryQuorum({ kinds: [go], authors: [n], "#d": [vo], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const i = s.outcomes.flatMap((l) => l.events).filter((l) => l.kind === go && l.pubkey === n && l.tags.some((c) => c[0] === "d" && c[1] === vo) && I(l)).sort((l, c) => c.created_at - l.created_at)[0];
    let a = null;
    try {
      const l = i ? JSON.parse(t.nip44Decrypt(n, i.content)) : null;
      l && (a = { limitSats: Uo(l.limitSats), orders: Cc(l.orders), at: typeof l.at == "number" ? l.at : i.created_at, saved: !0 });
    } catch {
      a = null;
    }
    a && (!r || a.at > r.at) ? (r = a, await or(e, r)) : r && (!r.saved || !a) && (r.saved = await Ic(e, r), await or(e, r));
  }
  return { limitSats: r?.limitSats ?? ta.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function kh(e, t) {
  const o = t ?? {}, n = await Mc(e), r = { limitSats: n?.limitSats ?? ta.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (Uo(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = Nc({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((i) => !(i.listing === s.listing && i.service === s.service)), s].slice(-20);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await or(e, r), r.saved = await Ic(e, r).catch(() => !1), r.saved && await or(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const Eh = { enough: 2, graceMs: 700 };
function _h(e, t, o = Eh) {
  const n = e.map((s) => t(s)), r = (s, i) => new Promise((a) => {
    const l = [];
    let c = n.length, d = 0, y = null, f = !1;
    const h = () => {
      f || (f = !0, y && clearTimeout(y), a(l));
    };
    if (c === 0) return h();
    for (const p of n)
      s(p).then((v) => {
        f || (l.push(v), i(v) && d++);
      }).catch(() => {
      }).finally(() => {
        if (c--, c === 0) return h();
        d >= Math.min(o.enough, n.length) && !y && (y = setTimeout(h, o.graceMs));
      });
  });
  return {
    relayUrls: [...e],
    async queryQuorum(s, i) {
      const a = await r((l) => l.queryQuorum(s, i), (l) => l.respondedCount > 0);
      return { outcomes: a.flatMap((l) => l.outcomes), respondedCount: a.reduce((l, c) => l + c.respondedCount, 0) };
    },
    async publishAll(s, i) {
      return (await r((a) => a.publishAll(s, i), (a) => a.some((l) => l.result.ok))).flat();
    },
    closeAll() {
      for (const s of n) s.closeAll();
    }
  };
}
const mo = 30078, bo = "bitlogin-drive:", Vt = 10063, Sh = 24242, Qt = "bitlogin:drive:v1:", Ph = { autoPaySats: 0, at: 0, saved: !0 }, hs = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function ps(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...Ph } }, r = async (a) => {
    try {
      const l = await e.get(a);
      return l ? JSON.parse(t.nip44Decrypt(o, l)) : null;
    } catch {
      return null;
    }
  }, s = await r(Qt + o);
  if (!s) return n;
  for (const a of Array.isArray(s.folders) ? s.folders.slice(0, Go.folders + 1) : []) {
    if (typeof a != "string") continue;
    const l = await r(`${Qt}${o}:${a}`), c = Fo(l?.folder);
    c && n.folders.set(c.id, { folder: c, saved: l?.saved === !0 });
  }
  for (const a of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(a) && typeof a[0] == "string" && typeof a[1] == "number" && n.removed.set(a[0], a[1]);
  const i = s.settings;
  return n.settings = { ...hs(i), at: typeof i?.at == "number" ? i.at : 0, saved: i?.saved !== !1 }, n;
}
async function ws(e, t, o, n, r = []) {
  const s = t.getPublicKey(), i = (a) => t.nip44Encrypt(s, JSON.stringify(a));
  for (const a of n) {
    const l = o.folders.get(a);
    l && await e.set(`${Qt}${s}:${a}`, i(l));
  }
  for (const a of r) await e.delete(`${Qt}${s}:${a}`).catch(() => {
  });
  await e.set(Qt + s, i({ folders: [...o.folders.keys()], removed: [...o.removed], settings: o.settings }));
}
const jr = (e, t) => se(e) >= Math.min(2, t);
function Jr(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: mo, created_at: Math.floor(n), tags: [["d", bo + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const sr = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function Dc(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, i = [];
  for (const [a, l] of t.folders)
    l.saved || !jr(await r.publishAll(Jr(o, a, { v: 1, folder: l.folder }, Math.max(s, l.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (l.saved = !0, i.push(a));
  for (const [a, l] of [...t.removed])
    jr(await r.publishAll(Jr(o, a, { v: 1, deleted: !0, at: l }, Math.max(s, l)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(a);
  t.settings.saved || jr(await r.publishAll(Jr(o, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(s, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await ws(n, o, t, i);
}
async function Ah(e) {
  return sr(await ps(e.store, e.signer), !0);
}
async function Kh(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await ps(o, t), i = await n.queryQuorum({ kinds: [mo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return sr(s, !0);
  const a = /* @__PURE__ */ new Map();
  for (const d of i.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== mo || d.pubkey !== r || !I(d)) continue;
    const y = d.tags.find((h) => h[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith(bo)) continue;
    const f = y.slice(bo.length);
    (!a.has(f) || a.get(f).created_at < d.created_at) && a.set(f, d);
  }
  const l = [], c = [];
  for (const [d, y] of a) {
    let f;
    try {
      f = JSON.parse(t.nip44Decrypt(r, y.content));
    } catch {
      continue;
    }
    if (d === "settings") {
      const v = typeof f.at == "number" ? f.at : y.created_at;
      (s.settings.saved || v > s.settings.at) && (s.settings = { ...hs(f.settings), at: v, saved: !0 });
      continue;
    }
    const h = s.folders.get(d);
    if (f.deleted === !0) {
      const v = typeof f.at == "number" ? f.at : y.created_at;
      h && (h.saved || h.folder.at <= v) && (s.folders.delete(d), c.push(d)), s.removed.delete(d);
      continue;
    }
    const p = Fo(f.folder);
    !p || p.id !== d || s.removed.has(d) || h && !h.saved && h.folder.at >= p.at || h && h.saved && h.folder.at >= p.at || (s.folders.set(d, { folder: p, saved: !0 }), l.push(d));
  }
  for (const [d, y] of s.folders) a.has(d) || (y.saved = !1);
  return await ws(o, t, s, l, c), await Dc(e, s), sr(s, !1);
}
async function Rh(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(Fo);
  if (s.some((c) => !c)) throw new Error("That is not a folder this drive can keep.");
  const i = await ps(n, o), a = [], l = [];
  for (const c of s)
    i.folders.set(c.id, { folder: c, saved: !1 }), i.removed.delete(c.id), a.push(c.id);
  for (const c of t.remove ?? [])
    typeof c != "string" || !/^[0-9a-f]{16}$/u.test(c) || (i.folders.delete(c), i.removed.set(c, Math.floor(r)), l.push(c));
  if (i.folders.size > Go.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (i.settings = { ...hs(t.settings), at: Math.floor(r), saved: !1 }), await ws(n, o, i, a, l), await Dc(e, i), sr(i, !1);
}
function Th(e, t, o = Date.now() / 1e3) {
  const n = qo(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const i = e.signEvent({
    kind: Sh,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), a = new TextEncoder().encode(JSON.stringify(i));
  let l = "";
  for (const c of a) l += String.fromCharCode(c);
  return btoa(l).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const Lc = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => qo(t[1])).filter(Boolean))];
function Nh(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === Vt && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const i of Lc(s).filter((a) => a.startsWith("https://")).slice(0, 6)) (r.get(i) ?? r.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey);
  return [...r].map(([s, i]) => ({ server: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.server.localeCompare(i.server)).slice(0, o);
}
const Ch = "bitlogin/ecash-seed/v1", Oh = "nut13";
function Pi(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return He(at(ct(Ch), e), Oh, 64);
}
const ko = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), xc = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, gs = 2 ** 31 - 1, Ai = ad;
function vs(e, t) {
  return typeof Ai == "function" ? Ai(e, t) : (o) => ({ secret: sd(e, t, o), blindingFactor: od(e, t, o) });
}
function ms(e, t) {
  const o = e(t), n = new TextEncoder().encode(ko(o.secret)), { r, B_: s } = id(n, BigInt(`0x${ko(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const Uc = (e) => {
  if (typeof e != "string" || !xc.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function Mh(e, t, o, n) {
  const r = Uc(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(o) || o < 1 || o + n > gs) throw new Error("That counter is out of range.");
  const s = vs(e, r), i = [];
  for (let a = o; a < o + n; a++)
    try {
      i.push({ counter: a, id: r, B_: ms(s, a).B_ });
    } catch {
    }
  return i;
}
const Ki = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function bs(e, t) {
  const o = t?.keys;
  if (!o || typeof o != "object" || Object.keys(o).length === 0 || Object.keys(o).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? ei(o, { versionByte: 0 }) : ei(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function Ih(e, t, o, n) {
  const r = Uc(t), s = bs(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const i = n.map((c) => c?.counter);
  if (new Set(i).size !== i.length) throw new Error("Each counter is finished once.");
  const a = vs(e, r), l = { id: r, keys: s };
  return n.map((c) => {
    if (!Number.isSafeInteger(c?.counter) || c.counter < 1 || c.counter >= gs || !Number.isSafeInteger(c.amount) || c.amount < 1 || typeof c.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(c.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = ms(a, c.counter);
    if (!(typeof c.dleq?.e == "string" && typeof c.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!nd({ e: Ki(c.dleq.e), s: Ki(c.dleq.s) }, Br(y.B_), Br(c.C_), Br(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new rd({ amount: Zs.from(c.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: Zs.from(c.amount), C_: c.C_ }, l);
  });
}
function $c(e, t, o, n) {
  if (typeof t != "string" || !xc.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((a) => Number.isSafeInteger(a) && a > 0 && a <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > gs) throw new Error("That counter is out of range.");
  const r = [], s = vs(e, t);
  let i = n;
  for (const a of o)
    for (; ; ) {
      const l = i++;
      try {
        const c = ms(s, l);
        r.push({ amount: a, id: t, B_: c.B_, blindingFactor: c.r.toString(16).padStart(64, "0"), secret: ko(c.secret), counter: l });
        break;
      } catch (c) {
        if (i - n > o.length * 2) throw c;
      }
    }
  return { outputs: r, next: i };
}
const kr = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, lt = (e) => {
  if (typeof e != "string" || !kr.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, Er = (e, t) => `bitlogin:ecash-lane:v1:${e}:${lt(t)}`, Dh = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, Bc = (e) => `bitlogin:ecash-counters:v1:${e}`, ln = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, Fc = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", _r = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(Fc), { code: "no-seed-here" })), ks = (e) => `bitlogin:ecash-seed:${e}`;
async function Sr(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function Dt(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function gn(e, t) {
  return oa(await Sr(e, Er(e.signer.getPublicKey(), t)));
}
const vn = (e) => {
  if (!e.lock) throw Object.assign(new Error(Fc), { code: "no-seed-here" });
};
async function Lh(e, t) {
  return vn(e), gn(e, t);
}
async function xh(e, t, o, n) {
  vn(e);
  const r = e.seed();
  try {
    return Mh(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function Uh(e, t, o, n) {
  vn(e);
  const r = lt(t);
  await Ss(e, r, o);
  const s = e.seed();
  try {
    return Ih(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const Gc = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), qc = (e) => `bitlogin:ecash-keypins:v1:${e}`, Eo = /^[0-9a-f]{64}$/u, Vc = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(ct(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function Pr(e) {
  const t = await Sr(e, qc(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!kr.test(n)) continue;
    typeof r == "string" && Eo.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && Eo.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const Es = (e, t) => Dt(e, qc(e.signer.getPublicKey()), t), $h = "These aren't the keys this mint's keyset was first used with here.", Ri = /* @__PURE__ */ new Map();
function _s(e, t) {
  const o = e.signer.getPublicKey(), n = ln();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (Ri.get(o) ?? Promise.resolve()).then(t, t);
  return Ri.set(o, r.catch(() => {
  })), r;
}
async function Ss(e, t, o) {
  bs(t, o);
  const n = Vc(o);
  return _s(e, async () => {
    const r = await Pr(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error($h), { code: "pin-mismatch" });
    r[t] || await Es(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function Bh(e, t, o) {
  const n = lt(t);
  bs(n, o);
  const r = { hash: Vc(o), at: Math.floor(Date.now() / 1e3) };
  return _s(e, async () => {
    const s = await Pr(e), i = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await Es(e, { ...s, [n]: { hash: r.hash, at: i } }), { hash: r.hash, at: i };
  });
}
function Fh(e, t) {
  return _s(e, async () => {
    const o = await Pr(e), n = t.filter((r) => kr.test(r.keysetId) && Eo.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await Es(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function Gh(e, t, o) {
  const n = Er(e.signer.getPublicKey(), t), r = oa(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await gn(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await Dt(e, n, r), await Ps(e, t, r), r);
}
async function Wc(e) {
  const t = await Sr(e, Bc(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!kr.test(n) || !r || typeof r != "object"))
      for (const [s, i] of Object.entries(r)) ra(Number(s)) && Number.isSafeInteger(i) && ((o[n] ??= {})[s] = i);
  return o;
}
const Ti = /* @__PURE__ */ new Map();
async function Ps(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const a = await Wc(e), l = a[t] ??= {};
    (l[String(o.lane)] ?? 0) >= o.next || (l[String(o.lane)] = o.next, await Dt(e, Bc(n), a));
  }, s = ln();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const i = (Ti.get(n) ?? Promise.resolve()).then(r, r);
  return Ti.set(n, i.catch(() => {
  })), i;
}
function qh(e, t, o) {
  const n = lt(t);
  return ra(o) ? _r(e, ks(n), async () => {
    const r = await gn(e, n);
    if (r) return r;
    const s = { lane: o, next: Rl(o) };
    return await Dt(e, Er(e.signer.getPublicKey(), n), s), await Ps(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function Vh(e, t, o, n) {
  vn(e);
  const r = lt(t);
  return await Ss(e, r, n), _r(e, ks(r), async () => {
    const s = await gn(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const i = e.seed();
    let a;
    try {
      a = $c(i, r, o, s.next);
    } finally {
      i.fill(0);
    }
    if (a.next - 1 > sa(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const l = { lane: s.lane, next: a.next };
    return await Dt(e, Er(e.signer.getPublicKey(), r), l), await Ps(e, r, l), { outputs: a.outputs.map(Gc), from: s.next, next: a.next };
  });
}
function Wh(e, t, o) {
  const n = lt(t);
  return Number.isSafeInteger(o) ? _r(e, ks(n), async () => {
    const r = await gn(e, n);
    return !r || o <= r.next ? r : Gh(e, n, { lane: r.lane, next: Math.min(o, sa(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function jh(e, t, o) {
  vn(e);
  const n = lt(t);
  return await Ss(e, n, o), _r(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = Dh(e.signer.getPublicKey(), n), s = await Sr(e, r), i = Number.isSafeInteger(s?.next) && s.next >= Ds ? s.next : Ds;
    if (i > Tl) throw new Error("Every trial counter of this keyset has been used.");
    const a = e.seed();
    let l;
    try {
      l = $c(a, n, [1], i);
    } finally {
      a.fill(0);
    }
    return await Dt(e, r, { next: l.next }), Gc(l.outputs[0]);
  });
}
const Ni = /* @__PURE__ */ new Map();
function Te(e, t) {
  const o = e.getPublicKey(), n = ln();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (Ni.get(o) ?? Promise.resolve()).then(t, t);
  return Ni.set(o, r.catch(() => {
  })), r;
}
const jc = "bitlogin:ecash:v1:", un = (e) => e.startsWith("local:"), Jc = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`, As = 5e3, Ci = 86400;
function Oi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e) {
    const n = o?.id;
    typeof n == "string" && !t.has(n) && t.set(n, o);
  }
  return [...t.values()];
}
async function de(e, t) {
  const o = t.getPublicKey();
  try {
    const n = await e.get(jc + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? $o(r.wallet) : null, i = [];
    for (const l of Array.isArray(r.tokens) ? r.tokens : []) {
      const c = l, d = ia(c.proofs);
      typeof c.event == "string" && c.event.length <= 80 && Et(c.mint) && d?.length && i.push({ event: c.event, mint: Et(c.mint), proofs: d });
    }
    const a = Array.isArray(r.gone) ? r.gone.filter((l) => typeof l == "string" && /^[0-9a-f]{64}$/u.test(l)).slice(-As) : [];
    return {
      wallet: s,
      tokens: i,
      ...Number.isSafeInteger(r.walletAt) ? { walletAt: r.walletAt } : {},
      ...r.walletUnsent === !0 ? { walletUnsent: !0 } : {},
      ...a.length ? { gone: a } : {},
      ...Number.isSafeInteger(r.readAt) && r.readAt > 0 ? { readAt: r.readAt } : {}
    };
  } catch {
    return { wallet: null, tokens: [] };
  }
}
async function je(e, t, o) {
  const n = t.getPublicKey(), r = {
    wallet: o.wallet ? aa(o.wallet) : null,
    tokens: o.tokens,
    ...o.walletAt ? { walletAt: o.walletAt } : {},
    ...o.walletUnsent ? { walletUnsent: !0 } : {},
    ...o.gone?.length ? { gone: o.gone.slice(-As) } : {},
    ...o.readAt ? { readAt: o.readAt } : {}
  };
  await e.set(jc + n, t.nip44Encrypt(n, JSON.stringify(r)));
}
const ir = (e, t) => se(e) >= Math.min(2, t);
function Hc(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: gt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, Ll(t)) });
}
function Jh(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const Je = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: Jh(e.tokens),
  offline: t,
  unsaved: e.tokens.some((o) => un(o.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function dn(e) {
  return Object.entries(await Pr(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function Ar(e) {
  const t = await Wc(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function Yc(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function yn(e, t, o = [], n = []) {
  const r = Ml(e.trials, ...t.map((y) => y?.trials)), s = Il(e.counters, ...t.map((y) => y?.counters), o), i = Dl(n, e.pins, ...t.map((y) => y?.pins)), { trials: a, counters: l, pins: c, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...i.length ? { pins: i } : {} };
}
async function Hh(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = await Ar(e), a = await de(n, o);
  if (!a.wallet || Yc(a.wallet, yn(a.wallet, [], i, await dn(e)))) return null;
  const c = ((await r.queryQuorum({ kinds: [on], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((p) => p.events).filter((p) => p.kind === on && p.pubkey === s && I(p)).sort((p, v) => v.created_at - p.created_at || p.id.localeCompare(v.id))[0];
  let d = null;
  try {
    d = c ? $o(o.nip44Decrypt(s, c.content)) : null;
  } catch {
    d = null;
  }
  const y = await dn(e), f = await Te(o, async () => {
    const p = await de(n, o);
    if (!p.wallet) return null;
    const v = !!d && !!c && c.created_at >= (p.walletAt ?? 0), m = yn(v ? d : p.wallet, [p.wallet, d], i, y), g = Rr(t, Math.max(p.walletAt ?? 0, c?.created_at ?? 0));
    return await je(n, o, { ...p, wallet: m, walletAt: g, walletUnsent: !0 }), { wallet: m, at: g };
  });
  if (!f) return null;
  const h = await Kr(e, f.wallet, f.at);
  return Te(o, async () => {
    const p = await de(n, o);
    return h && p.walletAt === f.at && (delete p.walletUnsent, await je(n, o, p)), p;
  });
}
async function Kr(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: on, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, aa(t)) });
  return ir(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function Yh(e) {
  return Je(await de(e.store, e.signer), !0);
}
async function zh(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await de(o, t), i = Math.floor(e.now ?? Date.now() / 1e3), a = !s.readAt || i - s.readAt >= Ci || i < s.readAt, [l, c, d] = await Promise.all([
    n.queryQuorum({ kinds: [on], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [gt], authors: [r], limit: Ze.tokens }, 6e3),
    // Deletions since a day before the last full read, which is at most a day old: older ones were seen then, and their
    // records are in `gone`. One missed (another device's clock off) is read at the next full read, and until then its
    // record's proofs are left to the mint's word at the check.
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(gt)], limit: Ze.tokens, ...a ? {} : { since: Math.max(0, s.readAt - Ci) } }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!c || !l || !d || c.respondedCount === 0) return Je(s, !0);
  const y = (_, R) => _.filter((q) => q.kind === R && q.pubkey === r && I(q)), f = (_) => {
    try {
      return t.nip44Decrypt(r, _.content);
    } catch {
      return null;
    }
  }, h = y(l.outcomes.flatMap((_) => _.events), on).sort((_, R) => R.created_at - _.created_at || _.id.localeCompare(R.id))[0], p = h && $o(f(h) ?? "") || null, m = !!s.wallet && (!h || (s.walletAt ?? 0) > h.created_at) ? s.wallet : p ?? s.wallet;
  p?.pins?.length && await Fh(e, p.pins).catch(() => {
  });
  const g = m ? yn(m, [p, s.wallet], await Ar(e), await dn(e)) : null, k = Oi(c.outcomes.flatMap((_) => _.events)), E = new Set(s.gone ?? []), b = new Set(k.map((_) => _?.id).filter((_) => typeof _ == "string" && !E.has(_))), A = Oi(d.outcomes.flatMap((_) => _.events)).filter((_) => Array.isArray(_?.tags) && _.tags.some((R) => R[0] === "e" && typeof R[1] == "string" && b.has(R[1]))), N = y(A, 5).flatMap((_) => _.tags.filter((R) => R[0] === "e" && typeof R[1] == "string" && /^[0-9a-f]{64}$/u.test(R[1])).map((R) => R[1])), C = /* @__PURE__ */ new Set([...E, ...N]), O = /* @__PURE__ */ new Map();
  for (const _ of y(k.filter((R) => !C.has(R.id)), gt)) O.set(_.id, _);
  const M = [...O.values()].flatMap((_) => {
    const R = Nl(f(_) ?? "");
    return R ? [{ event: _.id, created_at: _.created_at, ...R }] : [];
  }), $ = Cl(M, C), W = new Set($.map((_) => _.event)), Ne = new Set($.flatMap((_) => _.proofs.map((R) => R.secret))), ne = new Set(M.flatMap((_) => _.del)), mn = new Map(M.map((_) => [_.event, _.proofs.map((R) => R.secret)])), Nr = (_) => c.outcomes.every((R) => {
    const q = new Set(R.events.map((H) => H.id));
    if (!q.has(_)) return !0;
    const Ce = new Set([...q].filter((H) => H !== _ && W.has(H)).flatMap((H) => mn.get(H) ?? []));
    return (mn.get(_) ?? []).every((H) => Ce.has(H));
  }), ut = M.filter((_) => !W.has(_.event) && !C.has(_.event) && !ne.has(_.event) && _.proofs.length > 0 && _.proofs.every((R) => Ne.has(R.secret)) && Nr(_.event));
  if (ut.length) {
    const _ = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...ut.map((R) => ["e", R.event]), ["k", String(gt)]], content: "" });
    await n.publishAll(_, 6e3).catch(() => []);
  }
  const bn = new Set($.flatMap((_) => _.proofs.map((R) => R.secret)));
  let kn = Math.max(h?.created_at ?? 0, s.walletAt ?? 0) || void 0, Cr = !1;
  if (g && !Yc(p, g)) {
    const _ = Rr(e.now ?? Date.now() / 1e3, kn);
    await Kr(e, g, _) ? kn = _ : Cr = !0;
  }
  const Ns = [.../* @__PURE__ */ new Set([...s.gone ?? [], ...N])].slice(-As), dt = {
    wallet: g,
    tokens: [...$],
    ...kn ? { walletAt: kn } : {},
    ...Cr ? { walletUnsent: Cr } : {},
    ...Ns.length ? { gone: Ns } : {},
    ...a ? { readAt: i } : s.readAt ? { readAt: s.readAt } : {}
  }, al = new Set(M.flatMap((_) => _.del));
  for (const _ of s.tokens.filter((R) => !un(R.event))) {
    if (O.has(_.event) || C.has(_.event) || al.has(_.event)) continue;
    const R = _.proofs.filter((q) => !bn.has(q.secret));
    if (R.length !== 0) {
      for (const q of R) bn.add(q.secret);
      dt.tokens.push({ event: _.event, mint: _.mint, proofs: R });
    }
  }
  const Or = /* @__PURE__ */ new Map();
  for (const _ of s.tokens.filter((R) => un(R.event))) {
    const R = _.proofs.filter((q) => !bn.has(q.secret));
    for (const q of R) bn.add(q.secret);
    R.length && Or.set(_.mint, [...Or.get(_.mint) ?? [], ...R]);
  }
  const Mr = [];
  for (const [_, R] of Or) for (let q = 0; q < R.length; q += Ze.proofsWritten) Mr.push({ mint: _, proofs: R.slice(q, q + Ze.proofsWritten) });
  const cl = e.now ?? Date.now() / 1e3, Cs = Mr.map((_) => Hc(t, _, cl)), ll = await Promise.all(Cs.map(async (_) => ir(await n.publishAll(_, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [_, R] of Mr.entries()) dt.tokens.push({ event: ll[_] ? Cs[_].id : Jc(), ...R });
  const ul = await Te(t, async () => {
    const _ = await de(o, t), R = new Set(s.tokens.map((Ce) => Ce.event)), q = new Set(dt.tokens.flatMap((Ce) => Ce.proofs.map((H) => H.secret)));
    for (const Ce of _.tokens.filter((H) => !R.has(H.event))) {
      const H = Ce.proofs.filter((Ir) => !q.has(Ir.secret));
      H.length && dt.tokens.push({ ...Ce, proofs: H });
      for (const Ir of H) q.add(Ir.secret);
    }
    return await je(o, t, dt), dt;
  });
  return Je(ul, !1);
}
const Rr = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function zc(e, t) {
  return Te(e.signer, async () => {
    const o = await de(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await je(e.store, e.signer, n), n;
  });
}
async function Qh(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(Et).filter(Boolean))];
  if (r.length === 0 || r.length > Ze.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await Ar(e), i = await dn(e), { wallet: a, at: l } = await Te(o, async () => {
    const d = await de(n, o), y = (d.wallet?.trials ?? []).filter((p) => r.includes(p.mint)), f = yn({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, i), h = Rr(e.now ?? Date.now() / 1e3, d.walletAt);
    return await je(n, o, { ...d, wallet: f, walletAt: h, walletUnsent: !0 }), { wallet: f, at: h };
  });
  if (!await Kr(e, a, l)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return Je(await zc(e, l), !1);
}
async function Qc(e, t, o) {
  const { signer: n, store: r, relays: s } = e, i = e.now ?? Date.now() / 1e3, a = new Set(t.destroy.filter((b) => typeof b == "string" && b.length <= 80)), l = t.keep.map((b) => ({ mint: Et(b.mint), proofs: ia(b.proofs, 5e3) }));
  if (l.some((b) => !b.mint || !b.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const c = await Te(n, async () => {
    const b = await de(r, n);
    {
      const O = /* @__PURE__ */ new Set();
      for (const M of b.tokens.filter(($) => !a.has($.event))) {
        un(M.event) && M.proofs.length && M.proofs.every(($) => O.has($.secret)) && a.add(M.event);
        for (const $ of M.proofs) O.add($.secret);
      }
    }
    const A = new Set(b.tokens.filter((O) => !a.has(O.event)).flatMap((O) => O.proofs.map((M) => M.secret))), N = l.flatMap((O) => {
      const M = [], $ = O.proofs.filter((W) => !A.has(W.secret));
      for (let W = 0; W < $.length; W += Ze.proofsWritten) M.push({ event: Jc(), mint: O.mint, proofs: $.slice(W, W + Ze.proofsWritten) });
      return M;
    }), C = {
      wallet: b.wallet,
      tokens: [...b.tokens.filter((O) => !a.has(O.event)), ...N],
      ...b.walletAt ? { walletAt: b.walletAt } : {},
      ...b.walletUnsent ? { walletUnsent: !0 } : {},
      ...b.gone?.length ? { gone: b.gone } : {},
      ...b.readAt ? { readAt: b.readAt } : {}
    };
    return await je(r, n, C), { added: N, next: C };
  }), { added: d } = c;
  o?.(Je(c.next, !1));
  const y = [...a].filter((b) => !un(b)), f = d.map((b, A) => Hc(n, { mint: b.mint, proofs: b.proofs, ...y.length && A === 0 ? { del: y } : {} }, i)), h = n.getPublicKey(), p = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: Hn, created_at: Math.floor(i), tags: [], content: n.nip44Encrypt(h, Ol({ ...t.history, created: f.map((b) => b.id), destroyed: y })) }) : null, [v, m] = await Promise.all([
    Promise.all(f.map(async (b) => ir(await s.publishAll(b, 6e3).catch(() => []), s.relayUrls.length))),
    p ? s.publishAll(p, 6e3).then((b) => ir(b, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), g = await Te(n, async () => {
    const b = await de(r, n), A = new Map(d.flatMap((N, C) => v[C] ? [[N.event, f[C].id]] : []));
    for (const N of b.tokens) A.has(N.event) && (N.event = A.get(N.event));
    return await je(r, n, b), b;
  }), k = v.every(Boolean);
  if (p && m && !k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [["e", p.id], ["k", String(Hn)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  if (y.length && k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [...y.map((A) => ["e", A]), ["k", String(gt)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  const E = await Hh(e, i);
  return Je(E ? { ...g, wallet: E.wallet, ...E.walletAt ? { walletAt: E.walletAt } : {}, walletUnsent: !!E.walletUnsent } : g, !1);
}
async function Xh(e, t) {
  const { signer: o, store: n } = e, r = t, s = Et(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const i = r.keysetId, a = r.outcome, l = await Ar(e), c = await dn(e), { wallet: d, at: y } = await Te(o, async () => {
    const f = await de(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const h = Rr(e.now ?? Date.now() / 1e3, f.walletAt), p = yn({ ...f.wallet, trials: xl(f.wallet.trials, { mint: s, keysetId: i, outcome: a, at: h }) }, [], l, c);
    return await je(n, o, { ...f, wallet: p, walletAt: h, walletUnsent: !0 }), { wallet: p, at: h };
  });
  return await Kr(e, d, y) ? Je(await zc(e, y), !1) : Je(await Te(o, () => de(n, o)), !1);
}
const Tr = "bitlogin:signer-guest:v1:", Lt = "bitlogin:signer-grant-device-key:v1", Tt = (e) => btoa(String.fromCharCode(...e)), Nt = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Ct = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function Ks(e) {
  const t = await gr(e);
  try {
    return vr(t);
  } finally {
    P(t);
  }
}
async function ce(e, t) {
  const o = U(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(Tr + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(Lt), i = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ct(Nt(r.iv)) }, s, Ct(Nt(r.ciphertext))), a = JSON.parse(new TextDecoder().decode(i));
    return a.family !== o || typeof a.phrase != "string" ? null : { key: await Ks(a.phrase), phrase: a.phrase };
  } catch {
    return null;
  }
}
async function Zh(e, t) {
  const o = U(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await ce(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const r = Ka(Hi()), s = await e.getOrCreateDeviceKey(Lt), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(Tr + o, JSON.stringify({ v: 1, iv: Tt(i), ciphertext: Tt(new Uint8Array(a)) }));
  const l = await ce(e, o);
  if (!l) throw new Error("The guest could not be kept here.");
  return l;
}
async function Mi(e, t) {
  const o = U(t);
  o && await e.delete(Tr + o);
}
const ar = "bitlogin:paired-guest:v1", ep = 1200;
async function tp(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await Ks(t);
  let r;
  try {
    r = S(n);
  } finally {
    P(n);
  }
  const s = await e.getOrCreateDeviceKey(Lt), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(ar, JSON.stringify({ v: 1, iv: Tt(i), ciphertext: Tt(new Uint8Array(a)) })), r;
}
async function np(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(ar);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(Lt), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ct(Nt(n.iv)) }, r, Ct(Nt(n.ciphertext))), i = JSON.parse(new TextDecoder().decode(s));
    return typeof i.phrase != "string" || typeof i.at != "number" || t - i.at > ep || t < i.at - 60 ? (await e.delete(ar), null) : i.phrase;
  } catch {
    return null;
  }
}
async function rp(e) {
  await e.delete(ar);
}
const _o = "bitlogin:carry-key:v1", Ii = "bitlogin:carry-sealed:v1", op = 600, sp = 60;
async function Xc(e, t) {
  const o = await e.getOrCreateDeviceKey(Lt), n = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: n }, o, new TextEncoder().encode(JSON.stringify(t)));
  return JSON.stringify({ v: 1, iv: Tt(n), ciphertext: Tt(new Uint8Array(r)) });
}
async function ip(e, t) {
  if (!t || typeof e.getOrCreateDeviceKey != "function") return null;
  const o = JSON.parse(t);
  if (o.v !== 1 || typeof o.iv != "string" || typeof o.ciphertext != "string") return null;
  const n = await e.getOrCreateDeviceKey(Lt), r = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ct(Nt(o.iv)) }, n, Ct(Nt(o.ciphertext)));
  return JSON.parse(new TextDecoder().decode(r));
}
async function ap(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = S(o);
    return await e.set(_o, await Xc(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    P(o);
  }
}
async function cp(e, t) {
  try {
    const o = await ip(e, await e.get(_o));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > op || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(_o).catch(() => {
    });
  }
}
async function lp(e, t) {
  const o = Number(await e.get(Ii).catch(() => {
  }));
  return Number.isFinite(o) && t - o < sp && t >= o ? !1 : (await e.set(Ii, String(Math.floor(t))), !0);
}
async function up(e, t, o) {
  const n = U(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (await ce(e, n)) throw new Error("A guest is kept here already.");
  if (typeof o != "string" || !wr(o)) throw new Error("That isn't a guest's phrase.");
  const r = await Ks(o);
  let s;
  try {
    s = S(r);
  } finally {
    P(r);
  }
  await e.set(Tr + n, await Xc(e, { family: n, phrase: o }));
  const i = await ce(e, n);
  if (!i || S(i.key) !== s) throw new Error("The guest could not be kept here.");
  return P(i.key), s;
}
async function Zc(e, t, o) {
  const n = dd(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...Vn(t), ...Vn(o)])));
  return Array.from(await Bu(n, r, fd), (s) => s.toString(16).padStart(2, "0")).join("");
}
const Y = () => Math.floor(Date.now() / 1e3), el = 2e3, dp = 9e4, yp = 3e4;
async function Un(e, t, o, n = el) {
  const r = /* @__PURE__ */ new Set(), s = [], i = [], a = setInterval(() => {
    for (const l of s) l.connect().catch(() => {
    });
  }, n);
  return await Promise.all(
    e.map(async (l) => {
      try {
        const c = new Mt(l);
        s.push(c), i.push(
          await c.subscribeLive(t, (d) => {
            r.has(d.id) || (r.add(d.id), o(d));
          })
        );
      } catch {
      }
    })
  ), () => {
    clearInterval(a);
    for (const l of i) l.close();
    for (const l of s) l.close();
  };
}
const So = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= Y();
}, fp = 9e4;
async function Di(e) {
  const t = ae(), o = S(t), n = new j(t.slice()), r = oo(e.code) || ld(), s = ud(), i = await Zc(r, s, o), a = fa(r, s, o), l = Y() + Math.min(e.ttlSec ?? so, so), c = new L([...e.relayUrls]);
  let d = "waiting", y, f, h, p = null, v = () => {
  }, m = null, g = null, k = !1, E = null;
  const b = () => {
    k || (k = !0, E && clearTimeout(E), c.closeAll(), n.destroy?.(), P(t));
  }, A = (C) => {
    d === "paired" || d === "ended" || d === "expired" || (d = C, m && clearInterval(m), g && clearTimeout(g), v(), C === "paired" && e.to && p ? E = setTimeout(b, fp) : b());
  }, N = () => {
    if (d !== "waiting" && d !== "found") return;
    const C = n.signEvent({
      kind: Ue,
      created_at: Y(),
      tags: [[yd, i], ["nswp:origin", e.site], ["expiration", String(l)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: a, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {}, ...e.wants && e.to && !e.create ? { wants: e.wants } : {} })
    });
    c.publishAll(C, 4e3).catch(() => []);
  };
  return v = await Un(e.relayUrls, { kinds: [Ue], "#p": [o], since: Y() - 10 }, (C) => {
    if (d !== "waiting" && d !== "found" && d !== "picked" || So(C)) return;
    let O = null;
    try {
      const $ = JSON.parse(C.content);
      typeof $.senderPublicKey == "string" && typeof $.payload == "string" && (O = $);
    } catch {
      O = null;
    }
    if (O) {
      if (d !== (e.create ? "picked" : "found") || C.pubkey !== p) return;
      if (e.to) {
        h = O, A("paired");
        return;
      }
      try {
        f = Ac(O, t);
      } catch {
        return;
      }
      A("paired");
      return;
    }
    let M;
    try {
      M = JSON.parse(n.nip44Decrypt(C.pubkey, C.content));
    } catch {
      return;
    }
    if (d === "waiting" && Number.isSafeInteger(M.found) && M.found >= 10 && M.found <= 99) {
      if (oo(M.code) !== r) return;
      p = C.pubkey, y = e.create ? ya() : M.found, d = "found";
      return;
    }
    if (e.create && d === "found" && C.pubkey === p && M.pick !== void 0) {
      if (M.pick !== y) return A("ended");
      d = "picked", g && clearTimeout(g), g = setTimeout(() => A("expired"), hd * 1e3);
      return;
    }
    M.end === !0 && C.pubkey === p && A("ended");
  }), N(), m = setInterval(N, e.republishMs ?? 2e3), g = setTimeout(() => A("expired"), Math.max(0, l - Y()) * 1e3), {
    code: r,
    expires: l,
    state: () => ({ status: d, ...y !== void 0 ? { number: y } : {}, ...f ? { opened: f } : {}, ...h ? { sealed: h } : {}, ...d === "picked" && p ? { phone: p } : {} }),
    async send(C) {
      if (d !== "picked" || !p) throw new Error("No phone typed this headset's number.");
      const O = n.signEvent({ kind: Ue, created_at: Y(), tags: [["p", p], ["expiration", String(Y() + io)]], content: C });
      await c.publishAll(O, 6e3);
    },
    cancel: () => {
      A("ended"), b();
    },
    async tell(C) {
      if (!(d !== "paired" || k || !p))
        try {
          const O = n.nip44Encrypt(p, JSON.stringify({ signedIn: C }));
          await c.publishAll(n.signEvent({ kind: Ue, created_at: Y(), tags: [["p", p], ["expiration", String(Y() + io)]], content: O }), 6e3);
        } finally {
          b();
        }
    }
  };
}
function hp(e) {
  const t = new j(ae()), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = async (l) => {
    if (n.has(l.id)) return;
    let c = () => {
    };
    const d = { said: null, heard: new Promise((y) => c = y), close: () => {
    }, hear: () => c() };
    n.set(l.id, d), d.close = await Un(e.relayUrls, { kinds: [Ue], "#p": [t.getPublicKey()], since: Y() - 10 }, (y) => {
      if (!(y.pubkey !== l.key || So(y)))
        try {
          const f = JSON.parse(t.nip44Decrypt(l.key, y.content));
          if (typeof f.signedIn != "boolean") return;
          d.said = f.signedIn, d.hear();
        } catch {
        }
    });
  };
  let s = null;
  const i = () => {
    s?.(), s = null;
  }, a = async (l, c, d = 0) => {
    i();
    const y = new L([...e.relayUrls]), f = () => y.publishAll(t.signEvent({ kind: Ue, created_at: Y(), tags: [["p", l.key], ["e", l.id], ["expiration", String(Y() + io)]], content: c }), 6e3);
    try {
      await f();
    } catch (v) {
      throw y.closeAll(), v;
    }
    if (d <= 0) return y.closeAll();
    const h = setInterval(() => void f().catch(() => []), el), p = setTimeout(i, d);
    s = () => {
      clearInterval(h), clearTimeout(p), y.closeAll();
    };
  };
  return {
    async find(l, { waitMs: c = 6e3, settleMs: d = 2e3 } = {}) {
      const y = oo(l);
      if (!y) return [];
      const f = /* @__PURE__ */ new Map();
      await new Promise((p) => {
        let v = null, m = () => {
        };
        const g = () => {
          m(), p();
        }, k = setTimeout(g, c);
        Un(e.relayUrls, { kinds: [Ue], since: Y() - so }, (E) => {
          const b = pd(E, Y());
          if (!b || b.hint !== fa(y, b.salt, b.key)) return;
          const A = f.get(b.key);
          (!A || A.at <= b.at) && f.set(b.key, b), v || (v = setTimeout(() => {
            clearTimeout(k), g();
          }, d));
        }).then((E) => m = E);
      });
      const h = [];
      for (const p of [...f.values()].sort((v, m) => m.at - v.at).slice(0, cd))
        await Zc(y, p.salt, p.key) === p.hash && (o.set(p.key, y), h.push(p));
      return h;
    },
    async found(l) {
      const c = o.get(l.key);
      if (!c) throw new Error("That headset wasn't found by its code here.");
      const d = ya();
      return await a(l, t.nip44Encrypt(l.key, JSON.stringify({ found: d, code: c })), dp), d;
    },
    async end(l) {
      await a(l, t.nip44Encrypt(l.key, JSON.stringify({ end: !0 })));
    },
    async answer(l, c) {
      await r(l).catch(() => {
      }), await a(l, JSON.stringify(c), yp);
    },
    async outcome(l, { waitMs: c = 45e3 } = {}) {
      const d = n.get(l.id);
      return d ? (await Promise.race([d.heard, new Promise((y) => setTimeout(y, c))]), d.close(), n.delete(l.id), d.said !== null && i(), d.said) : null;
    },
    stop: i,
    async pick(l, c, { waitMs: d = 25e3 } = {}) {
      const y = t.getPublicKey();
      return new Promise((f) => {
        let h = () => {
        }, p = !1;
        const v = (g) => {
          p || (p = !0, clearTimeout(m), h(), f(g));
        }, m = setTimeout(() => v(null), d);
        Un(e.relayUrls, { kinds: [Ue], "#p": [y], since: Y() - 10 }, (g) => {
          if (!(g.pubkey !== l.key || So(g)))
            try {
              const k = JSON.parse(g.content).phrase;
              if (!k || typeof k.senderPublicKey != "string" || typeof k.payload != "string") return;
              const E = JSON.parse(t.nip44Decrypt(k.senderPublicKey, k.payload));
              typeof E.phrase == "string" && v(E.phrase);
            } catch {
            }
        }).then((g) => {
          if (h = g, p) return g();
          a(l, t.nip44Encrypt(l.key, JSON.stringify({ pick: c }))).catch(() => v(null));
        });
      });
    }
  };
}
const Li = (e) => e.then(
  () => {
  },
  () => {
  }
);
class pp {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, o) {
    if (t === null) {
      const i = Promise.all([this.alone, ...this.lanes.values()]).then(o, o);
      return this.alone = Li(i), this.lanes.clear(), i;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(o, o);
    return this.lanes.set(t, Li(r)), r;
  }
}
const wp = 3 * 6e4;
class gp {
  constructor(t, o = Date.now, n = (r, s) => new Mt(r, { connectTimeoutMs: s })) {
    this.connectTimeoutMs = t, this.now = o, this.open = n;
  }
  connections = /* @__PURE__ */ new Map();
  failedAt = /* @__PURE__ */ new Map();
  /** The kept connection to a relay, opened the first time it is wanted. */
  connectionFor = (t) => {
    let o = this.connections.get(t);
    return o || (o = this.open(t, this.connectTimeoutMs), this.connections.set(t, o)), o;
  };
  /** Whether this relay failed within the memory's time. */
  notWaitedFor = (t) => {
    const o = this.failedAt.get(t);
    return o === void 0 ? !1 : this.now() - o < wp ? !0 : (this.failedAt.delete(t), !1);
  };
  /**
   * What a relay did when it was tried. A failure is remembered, and its connection dropped, so the next try after the
   * memory's time starts afresh. An answer clears what was remembered.
   */
  heard = (t, o) => {
    if (o) {
      this.failedAt.delete(t);
      return;
    }
    this.failedAt.set(t, this.now()), this.connections.get(t)?.close(), this.connections.delete(t);
  };
  /** The session is gone: every connection is closed, and nothing is remembered. */
  closeAll() {
    for (const t of this.connections.values()) t.close();
    this.connections.clear(), this.failedAt.clear();
  }
}
function vp(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const mp = {
  ecashLoad: "ecash",
  ecashSetMints: "ecash",
  ecashRoll: "ecash",
  ecashKeepTrial: "ecash",
  // The seed's outputs and this browser's lanes (docs/ecash-seed-counter.md): no relay, no wait behind a wallet read.
  ecashLaneGet: "seed",
  ecashDraw: "seed",
  ecashReserve: "seed",
  ecashForward: "seed",
  ecashBlinded: "seed",
  ecashUnblind: "seed",
  ecashTrialOutput: "seed",
  ecashRepin: "seed",
  driveLoad: "drive",
  driveSave: "drive",
  blossomServers: "drive",
  blossomSetServers: "drive",
  blossomAuth: "drive",
  receiptsLoad: "receipts",
  receiptsKeep: "receipts",
  paySettingsLoad: "paySettings",
  paySettingsSave: "paySettings",
  // Signing and the key's own sums (2026-12-08): a line of their own, so a world's sign request doesn't wait behind
  // a wallet, drive or receipts read of relays. They still wait for signing in and out, the lock and switching
  // accounts, which run alone, so nothing is signed with a key that is being put away.
  getPublicKey: "sign",
  signEvent: "sign",
  nip44Encrypt: "sign",
  nip44Decrypt: "sign",
  nip04Encrypt: "sign",
  nip04Decrypt: "sign"
}, bp = /* @__PURE__ */ new Set(["loadProfile", "profileContent", "ecashMints"]);
function kp(e) {
  return e.startsWith("nip46") || e === "ecashPeek" || e === "drivePeek" || e === "receiptsPeek" || bp.has(e);
}
function Ep(e) {
  return mp[e] ?? null;
}
const _p = 24 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = ed(globalThis.fetch.bind(globalThis), Z()));
const u = {
  signer: null,
  everydayPrivateKey: null,
  accountId: null,
  recoveryPublicKey: null,
  activeCredentialEvent: null,
  activeRecoveryEvent: null,
  pendingRecovery: null,
  everydayKeyDerived: !1,
  connectionVaultRoot: null,
  vaultKnown: !1,
  vault: null,
  signerOnly: !1,
  app: null,
  site: null,
  profile: null,
  remember: !1,
  grantAt: null,
  relays: [],
  family: null,
  memberOf: null,
  guest: null,
  device: null,
  deviceGrant: null,
  vr: !1,
  more: []
};
let Ye = null, ke = null, xi = Xu, Kn = td, ie = null, Hr = null, Rn = null, x = null, K = [...pa], B = [...wa];
const w = new Ef();
w.onClosedUnder = () => Rp();
let Po = !1, Ao = !1;
function Ui(e) {
  Po || (K = e.vaultRelays), Ao || (B = e.discoveryRelays);
}
const Sp = 1500, Rs = new pp();
let D = null, Yr = Date.now();
const Pp = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), tl = "bitlogin:taken-back:v1:";
async function Ap(e) {
  try {
    const t = await w.get(tl + e);
    return (t ? la(JSON.parse(t)) : null) ?? ro;
  } catch {
    return ro;
  }
}
function $i(e, t) {
  try {
    return la(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function wt() {
  X(), D && P(D), D = null;
}
let Xt = !1, Zt = null;
async function Tn() {
  u.signerOnly && u.site && await w.set(fc(u.site), "1").catch(() => {
  });
}
let $n = "";
function Ae() {
  return Zt !== null && u.signer === Zt;
}
const Kp = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Rp() {
  Xt || (Xt = !0, Tp().finally(() => Xt = !1));
}
async function Tp() {
  if (!u.signer || !u.everydayPrivateKey || Ae()) return;
  const e = u.signer, t = e.getPublicKey(), o = u.signerOnly, n = u.site;
  await Tf(
    () => Af(w, { pubkey: t, signerOnly: o, site: n, keptSlot: ue(t) }),
    () => u.signer === e
  ) !== !1 || u.signer !== e || !u.everydayPrivateKey || (Zt = e, $n = t, Cp(u.everydayPrivateKey.slice(), [...u.relays]), self.postMessage({ notify: "signed-out", why: "storage-cleared" }), Rs.run(null, async () => {
    u.signer === e && wt();
  }).catch(() => {
  }).finally(() => {
    Zt === e && (Zt = null);
  }));
}
async function Np(e) {
  const t = ve, o = Cf(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...K])].slice(0, 16), r = Fn(n);
  try {
    const s = await Qc({ signer: t.signer, store: new ss(), relays: r }, o);
    if (s.unsaved) throw new Error(Mf(Of(o.keep)));
    return { ...s, mints: [...new Set(s.tokens.map((i) => i.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function Bi() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const nl = 60 * 6e4;
let rl = nl, ve = null;
function Cp(e, t) {
  Fi(), ve = { signer: new j(e), relays: t, timer: setTimeout(Fi, rl) };
}
function Fi() {
  ve && (clearTimeout(ve.timer), ve.signer.destroy(), ve = null);
}
async function ft() {
  const e = await We(w);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !D && (await Ln(w) === "locked" || (await we(w)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, me.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function T() {
  if (Ae()) throw new Error(Kp);
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function pe() {
  const e = T();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const Ko = "bitlogin:world-counts:v1:", Op = "bitlogin:follows-seen:v1:", Mp = "bitlogin:bag-kept:v1:", Ip = "bitlogin:bag-day:v1:", Ro = /* @__PURE__ */ new Map();
async function Ee(e, t, o, n = !0) {
  const r = `${Ko}${e}:${t}`;
  let s = Ro.get(r);
  if (!s)
    try {
      const c = n ? JSON.parse(await w.get(r) ?? "[]") : [];
      s = Array.isArray(c) ? c.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-o.hourly) : [];
    } catch {
      s = [];
    }
  const i = wu(o, s), a = Date.now(), l = i.take(a);
  return Ro.set(r, i.times()), l && n && await w.set(r, JSON.stringify(i.times())).catch(() => {
  }), l;
}
function zr() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function X() {
  Bn.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function Gi(e) {
  return X(), u.pendingRecovery = e, u.signer = new j(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, To(
    e.currentRecoveryPayload.connection_vault_root ? J(e.currentRecoveryPayload.connection_vault_root) : void 0
  ), {
    everydayPublicKey: e.everydayPublicKey,
    accountId: e.accountId,
    generalRelays: e.generalRelays,
    dmRelays: e.dmRelays,
    chainWarning: e.chainWarning,
    everydayKeyDerived: e.everydayKeyDerived
  };
}
function To(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && P(t);
}
async function ze() {
  if (Xt || Ae() || !u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await We(w);
  e && !D && (await zt(w), await No());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, o = e && D ? D : null;
  await uo(w, t, o);
  const n = S(u.everydayPrivateKey);
  await uo(w, t, o, ue(n));
  const r = qf(await we(w), n, Date.now() / 1e3);
  for (const s of r.dropped) await Se(w, ue(s));
  await tt(w, r.list), await ol();
}
async function No() {
  for (const e of await we(w)) await Se(w, ue(e.pubkey));
  await tt(w, []);
}
async function qi(e, t) {
  const o = u.everydayPrivateKey ? S(u.everydayPrivateKey) : "";
  let n = await we(w);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await gc(w, e, ue(r.pubkey));
    s ? (await uo(w, s, t, ue(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await Se(w, ue(r.pubkey)), n = xn(n, r.pubkey));
  }
  await tt(w, n);
}
async function Nn(e) {
  let t = "";
  const o = await gc(w, D, e, (n) => t = n);
  return o ? (X(), u.signer = new j(o.everydayPrivateKey), u.everydayPrivateKey = o.everydayPrivateKey, u.accountId = o.accountId, u.recoveryPublicKey = o.recoveryPublicKey, u.activeCredentialEvent = o.activeCredentialEvent, u.activeRecoveryEvent = o.activeRecoveryEvent, u.everydayKeyDerived = o.everydayKeyDerived ?? !1, u.connectionVaultRoot = o.connectionVaultRoot ?? null, u.vaultKnown = o.vaultEnabled !== void 0, await ol(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: o.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function ol() {
  if (!u.signer || Xt || Ae()) return;
  const e = u.signer.getPublicKey();
  await _f(w, { pubkey: e, npub: Wt(e) });
}
function Z() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const Qr = "bitlogin:held:v1:", Ts = 3e3, Vi = 2500, Bn = new gp(Ts), F = (e) => {
  const t = new L(e, {
    connectTimeoutMs: Ts,
    connectionFor: Bn.connectionFor,
    notWaitedFor: Bn.notWaitedFor,
    heard: Bn.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = Vi) => o(n, Math.min(r, Vi)), t;
}, Dp = 1500, Fn = (e) => {
  const t = F(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, Dp), t;
}, ht = (e) => _h(e, (t) => F([t]));
function Qe() {
  if (!ca(Z())) throw new Error("That is done at BitLogin's own address.");
}
function Xr(e) {
  if (e === void 0) return Z();
  const t = Re(e);
  if (!t || !ca(Z())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function Co() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new vf(u.connectionVaultRoot.slice()), u.vault;
}
function Ft(e) {
  const { record: t } = e, o = {
    connectionId: t.connection_id,
    connectionType: t.connection_type,
    label: t.label,
    state: t.state,
    origin: t.application_binding.origin,
    createdAt: t.created_at,
    updatedAt: t.updated_at
  };
  if (t.connection_type === "nwc" && t.state !== "deleted") {
    const n = t.credential;
    o.walletPubkey = n.wallet_pubkey, o.relayCount = n.relays?.length;
  }
  return o;
}
async function Gn() {
  const e = Co(), t = await e.listConnections({ relayUrls: K, store: w });
  return {
    vault: e,
    connections: t.connections.filter((o) => o.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function Zr(e) {
  const { vault: t, connections: o } = await Gn(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let ot = null, Ke = null;
function Wi(e) {
  self.postMessage({ notify: "nip46-auth-url", url: e });
}
function Gt() {
  if (!ot) throw new Error("No remote signer is connected.");
  return ot;
}
function Cn() {
  Ke && (Ke.abort.abort(), P(Ke.clientSecretKey), Ke = null);
}
function sl(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function ji(e, t) {
  ot && sl(ot.client), ot = { client: e, userPubkey: t };
}
async function On(e) {
  const { signer: t } = T();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const o = t.getPublicKey(), n = F([.../* @__PURE__ */ new Set([...u.relays, ...K])].slice(0, 12));
  let r = [];
  try {
    const l = (await n.queryQuorum({ kinds: [zs], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events).filter((c) => c.kind === zs && c.pubkey === o && I(c)).sort((c, d) => d.created_at - c.created_at)[0];
    r = [...new Set((l?.tags ?? []).filter((c) => c[0] === "relay").map((c) => gu(c[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = fh(t, yh(e, u.site), Date.now() / 1e3), i = F(r);
  try {
    return (await i.publishAll(s, 6e3)).filter((a) => a.result.ok).length;
  } finally {
    i.closeAll();
  }
}
async function Ji(e) {
  const { signer: t } = T(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(fe);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...B, ...K])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${fe}`);
  const r = F(n);
  let s, i = !1;
  try {
    const a = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    i = a.respondedCount > 0, s = a.outcomes.flatMap((l) => l.events).filter((l) => l.kind === e.kind && l.pubkey === o && I(l)).sort((l, c) => c.created_at - l.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!i) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${fe[0].toLowerCase()}${fe.slice(1)}`);
  if (e.kind === 0 && !zu(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${fe}`);
  if (e.kind === 10002 && !Qu(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${fe}`);
}
let en = null;
const eo = () => {
  const e = en;
  if (en = null, !!e) {
    e.wait();
    for (const t of e.closers)
      try {
        t();
      } catch {
      }
  }
}, oe = (e) => Object.assign(new Error(`carry: ${e}`), { code: `carry-${e}` });
async function il(e, t, o = "") {
  if (u.signerOnly && !_i.has(e) && !(u.vr && ih.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !_i.has(e) && !ah(e, t, (n) => $s.some((r) => r.pubkey === n) || be(Z())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !rh.has(e)) throw Object.assign(new Error(qu), { code: "from-phone" });
  switch (D && e !== "configure" && Date.now() - Yr > me.idleSec * 1e3 && wt(), Pp.has(e) || (Yr = Date.now()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return ft();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (T(), await We(w) && !D) throw new Error("Unlock first.");
      const n = await Jf(w, t.pin, D ?? void 0);
      return await qi(D, n), D && P(D), D = n, await ze(), ft();
    }
    case "lockSetDevice": {
      if (T(), !D) throw new Error("Turn the lock on first.");
      const n = t, r = J(String(n.prfOutput));
      try {
        await Hf(w, D, String(n.credentialId), r);
      } finally {
        P(r);
      }
      return ft();
    }
    case "lockRemoveDevice": {
      if (T(), !D) throw new Error("Turn the lock on first.");
      return await Yf(w), ft();
    }
    case "lockDisable": {
      if (T(), await We(w) && !D) throw new Error("Unlock first.");
      return await qi(D, null), await zt(w), D && P(D), D = null, await ze(), ft();
    }
    case "lockNow": {
      if (!D) throw new Error("The lock is not on.");
      return wt(), ft();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = J(n.prfOutput);
        try {
          r = await Qf(w, s);
        } finally {
          P(s);
        }
      } else
        r = await zf(w, n.pin);
      if (r.ok) {
        D && P(D), D = r.lockKey, Yr = Date.now();
        const s = await Nn();
        if (s.restored) return { ok: !0, left: me.tries, removed: !1, ...s };
        if (await Ln(w) === "none" && (await we(w)).length > 0) return { ok: !0, left: me.tries, removed: !1, restored: !1 };
        await zt(w), wt(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (wt(), await No(), await pi(w), await $t(w)), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return Ye && P(Ye), Ye = ae(), { recipientPublicKey: S(Ye) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = T(), r = ae(), s = t;
      try {
        return Si(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...u.profile ? { profile: u.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...D ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: u.relays
        });
      } finally {
        P(r);
      }
    }
    // The receiving side, last: open it with the throwaway key, which is
    // then gone. What results is a signer-only session, in memory. It is
    // never written to the session cache or the public record.
    // ---- What the embedded signer remembers for a site (signerGrant.ts) ----
    // Keep this hand-off for the site that asked, so the user is not asked again on its next page load. Only a
    // session that arrived by a hand-off is ever kept this way: a full session is never written as a grant.
    case "signerKeep": {
      const { everydayPrivateKey: n } = T();
      if (!u.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, s = Date.now() / 1e3;
      if (!u.remember) return { kept: !1 };
      if (u.app && u.app.site !== r.site || u.site && u.site !== r.site) throw new Error("This hand-off was for another site.");
      const i = u.family ?? u.memberOf;
      if (i && !_e(r.site, i)) throw new Error("This hand-off was for another site.");
      u.family && !(await re(w, r.site, s))?.permissions && await Bt(w, r.site);
      const a = th({ site: r.site, app: u.app, family: i, more: he(u.more) });
      let l = !0;
      for (const c of a) {
        if (u.app && i && c.site === i) {
          const d = await re(w, i, s);
          if (d && S(d.everydayPrivateKey) === S(n)) continue;
        }
        l = await De(
          w,
          {
            site: c.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && i && c.site === i ? fo(s) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
            ...r.name ? { name: r.name } : {},
            ...u.profile ? { profile: u.profile } : {},
            at: u.grantAt ?? Math.floor(s),
            ...u.relays.length ? { relays: u.relays } : {},
            signed: [],
            ...c.more ? { more: c.more } : {},
            ...c.memberOf ? { memberOf: c.memberOf } : {},
            ...u.device ? { device: u.device } : {},
            ...u.deviceGrant ? { deviceGrant: u.deviceGrant } : {},
            ...u.vr ? { vr: !0 } : {},
            ...c.permissions ? { permissions: c.permissions, signedSensitive: [] } : {}
          },
          s
        ) && l;
      }
      return { kept: l };
    }
    // The site's page was loaded again: what was kept for that site, if it is still in date, becomes a
    // signer-only session. It touches nothing a full session uses.
    // Whether a guest is kept here for a family: its public key, and nothing else of it. For BitLogin's own panel,
    // which says so and offers to secure it (docs/guest-accounts.md G3, G8).
    case "guestStatus": {
      const n = t.family, r = typeof n == "string" && U(n) ? await ce(w, n) : null;
      return r ? { pubkey: S(r.key) } : {};
    }
    case "signerRestore": {
      const n = t, r = nh(await re(w, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && U(n.family) && _e(n.site, n.family) ? n.family : null, i = r ?? (s ? await re(w, s, Date.now() / 1e3) : null);
      if (!i || s && i.site !== s) {
        const a = n.family !== void 0 && U(n.family) && _e(n.site, n.family) && Xe(n.family) ? n.family : null, l = a ? n.guest === !0 ? await Zh(w, a).catch(() => null) : await ce(w, a) : null;
        return l ? (X(), u.signer = new j(l.key), u.everydayPrivateKey = l.key, u.signerOnly = !0, u.app = null, u.site = n.site, await Tn(), u.guest = a, u.remember = !1, u.profile = null, u.relays = [], u.more = [], { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + _p, signed: [], guest: !0 }) : { restored: !1 };
      }
      return X(), u.signer = new j(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.signerOnly = !0, u.app = i.permissions ? { site: i.site, permissions: i.permissions } : null, u.site = s ? n.site : i.site, await Tn(), u.family = s, u.memberOf = !s && i.memberOf ? i.memberOf : null, u.device = i.device ?? null, u.deviceGrant = i.deviceGrant ?? null, u.vr = i.vr === !0, u.profile = i.profile ?? null, u.remember = !0, u.grantAt = Wr(i), u.relays = i.relays ?? [], u.more = s ? [] : i.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...i.deviceGrant ? { deviceGrant: i.deviceGrant, identity: i.deviceGrant.pubkey } : {},
        ...i.vr ? { vr: !0 } : {},
        until: i.until,
        ...i.name ? { name: i.name } : {},
        ...i.profile ? { profile: i.profile } : {},
        signed: i.signed,
        ...i.signedPass ? { signedPass: i.signedPass } : {},
        check: Ys(Date.now() / 1e3, Wr(i), i.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...u.more.length ? { more: he(u.more) } : {},
        ...i.permissions ? { permissions: i.permissions, signedSensitive: i.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = T();
      if (!u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, s = Date.now() / 1e3, i = await re(w, u.family && _e(r.site, u.family) ? u.family : r.site, s);
      return i && S(i.everydayPrivateKey) === S(n) && await De(
        w,
        { ...i, signed: Array.isArray(r.signed) ? r.signed : [], ...Array.isArray(r.signedPass) ? { signedPass: r.signedPass } : {}, ...i.permissions ? { signedSensitive: Array.isArray(r.signedSensitive) ? r.signedSensitive : [] } : {} },
        s
      ), {};
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await Bt(w, n);
      const r = t.family, s = r && U(r) && _e(n, r) ? await re(w, r, Date.now() / 1e3) : null, i = s && u.everydayPrivateKey && S(s.everydayPrivateKey) === S(u.everydayPrivateKey), a = u.family ?? u.memberOf ?? (i ? r : null);
      a && _e(n, a) && await Bt(w, a), await w.delete(Qr + n).catch(() => {
      });
      for (const l of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        Ro.delete(`${Ko}${l}:${n}`), await w.delete(`${Ko}${l}:${n}`).catch(() => {
        });
      return {};
    }
    // The receipts BitLogin's own page handed a site's signer (docs/paying.md): the person's, for that site's own
    // listings. Kept beside the site's grant, so a page loaded again still knows what its visitor holds (owner,
    // 2026-11-21). They are signed notes and no secret; each is checked again where it is used. A signer-only
    // session only, and only for the site its hand-off was sealed for.
    case "signerHold":
    case "signerHeld": {
      const { signer: n } = T();
      if (!u.signerOnly) throw new Error("Only a site's signer holds receipts for it.");
      const r = Re(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const i = t.receipts, a = (Array.isArray(i) ? i.slice(0, Hs) : []).filter((l) => !!l && typeof l == "object" && l.kind === 30078 && typeof l.content == "string" && l.content.length <= 8e3 && I(l));
        return await w.set(Qr + r, JSON.stringify({ pubkey: s, receipts: a })), {};
      }
      try {
        const i = JSON.parse(await w.get(Qr + r) ?? "null");
        return { receipts: i?.pubkey === s && Array.isArray(i.receipts) ? i.receipts.slice(0, Hs) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      ti();
      const n = t, r = Re(n.site);
      if (!r) throw new Error("That is not a site.");
      return ke?.cancel(), ke = await Di({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: ke.code, expires: ke.expires };
    }
    case "pairPoll": {
      if (!ke) return { status: "ended" };
      const n = ke.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      ke = null;
      const r = n.opened;
      return X(), u.signer = new j(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, await Tn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return ke?.cancel(), ke = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !Kn) throw new Error("That isn't offered yet.");
      const r = Re(n.site);
      if (!r) throw new Error("That is not a site.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("That is not a signer's key.");
      ie?.cancel();
      const s = n.wants === void 0 || n.create === !0 ? null : fr(n.wants), i = s && hr(r, s) ? s : void 0;
      return ie = await Di({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", to: n.to, ...n.create === !0 ? { create: !0 } : {}, ...i ? { wants: i } : {} }), { code: ie.code, expires: ie.expires };
    }
    case "headsetPoll": {
      if (!ie) return { status: "ended" };
      const n = ie.state();
      return n.status === "paired" && (Hr = ie, ie = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // Way 1, after the hand-off: whether the world took the grant, told to the phone that sent it, so the phone says
    // "Signed in on the headset" rather than "Sent." (2026-12-07). Once; the key is wiped after.
    case "headsetTell": {
      const n = Hr;
      return Hr = null, n && await n.tell(t.signedIn === !0), {};
    }
    // The guest's phrase, sealed by the world's signer to the phone that typed this page's number: passed on, unread.
    case "headsetSend": {
      const n = t.sealed;
      if (!ie || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await ie.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts, docs/site-family.md). The site is
    // the signer page's, which the browser vouches for; only the exact addresses there are answered.
    case "carryReady": {
      const n = String(t.site ?? "");
      if (!Js.includes(n)) throw oe("address");
      if (u.signer || await ce(w, Ut) || await w.get("bitlogin:session:v1") !== void 0 || await re(w, n, Date.now() / 1e3) || await re(w, Ut, Date.now() / 1e3)) throw oe("taken");
      return { to: await ap(w, Date.now() / 1e3) };
    }
    case "carrySeal": {
      const n = t, r = String(n.site ?? "");
      if (!pu.includes(r)) throw oe("address");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw oe("box");
      const s = await ce(w, vu);
      if (!s) throw oe("none");
      try {
        if (!await lp(w, Date.now() / 1e3)) throw oe("slow");
        const i = ae();
        try {
          const a = new j(i.slice());
          return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n.to, JSON.stringify({ phrase: s.phrase })) } };
        } finally {
          P(i);
        }
      } finally {
        P(s.key);
      }
    }
    case "carryOpen": {
      const n = t, r = String(n.site ?? "");
      if (!Js.includes(r)) throw oe("address");
      const s = hu(n.sealed), i = await cp(w, Date.now() / 1e3);
      if (!i) throw oe("expired");
      try {
        if (!s) throw oe("box");
        if (u.signer || await ce(w, Ut) || await w.get("bitlogin:session:v1") !== void 0 || await re(w, r, Date.now() / 1e3) || await re(w, Ut, Date.now() / 1e3)) throw oe("taken");
        let a;
        try {
          a = JSON.parse(new j(i.slice()).nip44Decrypt(s.senderPublicKey, s.payload)).phrase;
        } catch {
          throw oe("box");
        }
        if (typeof a != "string") throw oe("box");
        return { pubkey: await up(w, Ut, a).catch(() => Promise.reject(oe("box"))) };
      } finally {
        P(i);
      }
    }
    case "guestSeal": {
      const n = t.to;
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await ce(w, u.guest);
      if (!r || S(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = ae();
      try {
        const i = new j(s.slice());
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        P(s), P(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = x?.offers.get(String(n.offer ?? ""));
      if (!Kn) throw new Error("That isn't offered yet.");
      if (!x || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || x.picked) throw new Error("Not the number the headset shows.");
      const s = await x.phone.pick(r, n.number);
      if (!s)
        throw x = null, new Error("Not the number the headset shows.");
      return x.picked = { offer: r.id, pubkey: await tp(w, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return ie?.cancel(), ie = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      x?.phone.stop(), x = { phone: hp({ relayUrls: K }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
      const n = await x.phone.find(String(t.code ?? ""));
      for (const r of n) x.offers.set(r.id, r);
      return { offers: n };
    }
    case "pairFound":
    case "pairEnd": {
      const n = x?.offers.get(String(t.offer ?? ""));
      if (!x || !n) throw new Error("That headset isn't being paired here.");
      if (e === "pairEnd")
        return await x.phone.end(n), x = null, {};
      const r = x.numbers.get(n.id);
      if (r !== void 0) return { number: r };
      const s = await x.phone.found(n);
      return x.numbers.set(n.id, s), { number: s };
    }
    case "pairAnswer": {
      const { everydayPrivateKey: n } = T();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = x?.offers.get(String(r.offer ?? ""));
      if (!x || !s) throw new Error("That headset isn't being paired here.");
      if (s.to || ti(), s.create && (x.picked?.offer !== s.id || x.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = x.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: h } = x;
        throw x = null, await h.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !U(r.family) || !_e(s.site, r.family) || !Xe(r.family))) throw new Error("Not that site's family.");
      const a = nt(z(16)), l = ae(), c = r.vr === !0;
      if (c && !Kn) throw new Error("VR way isn't offered yet.");
      const d = xi && !c ? ae() : null;
      let y = null;
      if (d) {
        const h = typeof r.family == "string" ? r.family : null, p = h ? Xe(h) : ea(s.site) !== null, v = D ? 86400 : p ? Zu : 7 * 86400;
        y = u.signer.signEvent(Yu({ device: S(d), origin: h ?? s.site, expires: Math.floor(Date.now() / 1e3) + v, label: s.device }));
      }
      try {
        const h = s.wants && s.to && !d ? { site: s.site, permissions: s.wants } : void 0, p = Si(d ?? n, s.to ?? s.key, l, h, {
          site: s.site,
          ...u.profile ? { profile: u.profile } : {},
          remember: !0,
          ...typeof r.family == "string" ? { family: r.family } : {},
          ...D ? { visitOnly: !0 } : {},
          at: Date.now() / 1e3,
          relays: u.relays,
          device: a,
          ...y ? { deviceGrant: y } : {},
          ...c ? { vr: !0 } : {}
        });
        await x.phone.answer(s, p);
      } finally {
        P(l);
      }
      Rn = { phone: x.phone, offer: s }, x = null;
      const f = d ? S(d) : null;
      return d && P(d), { device: a, ...f ? { deviceKey: f } : {} };
    }
    // Way 1 on the phone, after "Sent.": what the headset said of it. true: the world took it; false: it didn't; null:
    // no word within the wait (the headset page closed, or its relays went quiet).
    case "pairOutcome": {
      const n = Rn;
      if (!n) return { signedIn: null };
      const r = await n.phone.outcome(n.offer);
      return Rn === n && (Rn = null), { signedIn: r };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await On({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await On({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (T(), !u.signerOnly || !u.vr || !u.site) throw new Error(fe);
      const n = Qs(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(fe);
      return await Ji(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = T();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(fe);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((p) => typeof p == "string" && /^[0-9a-f]{64}$/u.test(p)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > Wu) throw new Error(fe);
      const i = n.getPublicKey(), a = [.../* @__PURE__ */ new Set([...u.relays, ...K, ...B])].slice(0, 12);
      if (a.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const l = F(a);
      let c = [];
      try {
        c = (await l.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((p) => p.events);
      } finally {
        l.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = s.map((p) => c.find((v) => v.id === p && ju(v, { me: i, site: u.site, family: d })) ?? null);
      if (y.some((p) => !p)) throw new Error(`Only notes you posted through this world can be deleted from here. ${fe}`);
      const f = y.map(Ju);
      if (r.dry === !0) return { lines: f };
      const h = n.signEvent(Hu(y, r.reason, u.site, Date.now() / 1e3));
      return On({ deleted: s.length }).catch(() => 0), { lines: f, event: h };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    case "vrPayments": {
      const { signer: n } = T();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = F([.../* @__PURE__ */ new Set([...u.relays, ...K, ...B])].slice(0, 12));
      try {
        const i = await s.queryQuorum({ kinds: [Hn], authors: [r], limit: 200 }, 5e3), a = /* @__PURE__ */ new Set(), l = [];
        for (const c of i.outcomes.flatMap((d) => d.events)) {
          if (c.kind !== Hn || c.pubkey !== r || a.has(c.id) || !I(c)) continue;
          a.add(c.id);
          let d = null;
          try {
            d = fu(n.nip44Decrypt(r, c.content));
          } catch {
            d = null;
          }
          d?.vr && d.direction === "out" && l.push({ sats: d.amount, site: d.vr, at: c.created_at });
        }
        return { payments: l.sort((c, d) => d.at - c.at).slice(0, 50) };
      } finally {
        s.closeAll();
      }
    }
    // VR way turned off in the world itself (the safe direction, so a press in VR may do it): at once, and kept.
    case "vrOff": {
      if (T(), !u.signerOnly || !u.vr) return {};
      u.vr = !1;
      const n = u.family ?? u.site, r = n ? await re(w, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: s, ...i } = r;
        await De(w, i, Date.now() / 1e3);
      }
      return {};
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = T();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), i = F([.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8));
      let a;
      try {
        a = Me((await i.queryQuorum({ kinds: [Oe], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        i.closeAll();
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), c = F(l);
      try {
        const d = await c.queryQuorum({ kinds: [Sn], authors: [s], "#d": [Xs], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: l.length };
        const y = d.outcomes.flatMap((m) => m.events).filter((m) => m.kind === Sn && m.pubkey === s).sort((m, g) => g.created_at - m.created_at)[0], f = Math.floor(Date.now() / 1e3), h = n.signEvent({ ...Gu(y ? $r(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), v = (await c.publishAll(h, 6e3)).filter((m) => m.result.ok).length;
        return { ok: v >= Math.min(2, l.length), accepted: v, of: l.length };
      } finally {
        c.closeAll();
      }
    }
    case "handoffAccept": {
      if (!Ye) throw new Error("No hand-off was begun here.");
      const n = Ye;
      Ye = null;
      let r;
      try {
        r = Ac(t, n);
      } finally {
        P(n);
      }
      const s = u.guest, i = s ? await ce(w, s).catch(() => null) : null;
      return s && i && S(i.key) === S(r.key) && await Mi(w, s), X(), u.signer = new j(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, await Tn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.deviceGrant ? { deviceGrant: r.deviceGrant, identity: r.deviceGrant.pubkey } : {},
        ...r.vr ? { vr: !0 } : {},
        ...r.app ? { app: r.app } : {},
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {},
        ...r.more.length ? { more: r.more } : {}
      };
    }
    // ---- Who someone is, to a world they allowed (§SW16).
    // A full session, at the sign-in address: the person's own profile, asked of relays and believed only as
    // far as its signature goes. It is sealed into the next hand-off. A session that arrived by a hand-off
    // never asks a relay anything: this action is not on its list.
    case "loadProfile": {
      const { signer: n } = T(), r = n.getPublicKey(), s = t.profile !== !1, i = [.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8);
      if (i.length === 0) return {};
      const a = F(i);
      try {
        const [l, c] = await Promise.all([
          s ? a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          a.queryQuorum({ kinds: [Oe], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = l ? gi(l.outcomes.flatMap((y) => y.events), r) : null, u.relays = Me(c.outcomes.flatMap((y) => y.events), r);
        const d = u.profile;
        d && !u.signerOnly && await Rs.run("profile", async () => {
          u.signer === n && await tt(w, Vf(await we(w), r, d));
        });
      } finally {
        a.closeAll();
      }
      return { ...u.profile ? { profile: u.profile } : {}, relays: u.relays };
    }
    // ---- Taking a site back (docs/take-back.md) ----
    // At the sign-in address, with a full session: publish the record that says a site, or every site, is taken
    // back as of now. It carries everything an earlier record said, from the relays and from this browser's own
    // copy, so a record built here can never give a site back.
    case "takeBack": {
      const { signer: n } = T(), r = t, s = n.getPublicKey(), i = Date.now() / 1e3, a = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, l = F([.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8));
      let c;
      try {
        c = Me((await l.queryQuorum({ kinds: [Oe], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        l.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...c, ...K])].slice(0, 16), y = F(d);
      try {
        const f = await y.queryQuorum({ kinds: [_n], authors: [s], "#d": [xr], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const h = Ws(f.outcomes.flatMap((b) => b.events), s, i), p = h ? $i(n, h.content) : null, v = await Ap(s), m = du(yu(p ?? ro, v, i), a, i), g = n.signEvent({
          kind: _n,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(i), (h?.created_at ?? 0) + 1),
          tags: [["d", xr]],
          content: n.nip44Encrypt(s, js(m))
        }), k = se(await y.publishAll(g, 6e3)), E = k >= Math.min(2, d.length);
        return E && await w.set(tl + s, js(m)).catch(() => {
        }), { ok: E, accepted: k, of: d.length };
      } finally {
        y.closeAll();
      }
    }
    // In the embedded signer, for a kept grant: ask the user's relays whether this site was taken back. Asked on
    // every load, and hourly while a page stays open. It can end the grant or leave it be, and nothing else.
    // While a signer frame's page is visible (2026-12-04, the owner: "Yes to all"): listen on its grant's relays (their
    // own write relays, at most 4; BitLogin's own where the grant knows none) for a new take-back record by the
    // account. On one, check afresh, at most once in ten seconds, and where that ends the grant tell the page. What a
    // relay sends is only a nudge: the check fetches, verifies and opens the record itself.
    case "signerWatch": {
      eo();
      const n = t.on === !0, { signer: r } = T();
      if (!n || !u.signerOnly || !u.site || u.deviceGrant) return {};
      const s = u.family ?? u.site, i = await re(w, s, Date.now() / 1e3);
      if (!i) return {};
      const a = r.getPublicKey(), l = (ee(i.relays).length ? ee(i.relays) : K).slice(0, Ur.relays), c = u.signer;
      let d = 0, y;
      const f = () => {
        clearTimeout(y), y = setTimeout(async () => {
          if (d = Date.now(), u.signer !== c) return eo();
          (await il("signerCheck", { site: s, fresh: !0 }).catch(() => ({ state: "ok" }))).state === "ended" && (eo(), self.postMessage({ notify: "taken-back" }));
        }, Math.max(500, d + Ur.checkEverySec * 1e3 - Date.now()));
      }, h = xu(a, Math.floor(Date.now() / 1e3) - Ur.skewSec);
      en = { closers: [], wait: () => clearTimeout(y) };
      for (const p of l) {
        const v = new Mt(p, { connectTimeoutMs: Ts }), m = en;
        v.subscribeLive(h, (g) => {
          g.kind === _n && g.pubkey === a && f();
        }).then((g) => {
          if (en !== m) return g.close(), void v.close();
          m.closers.push(() => (g.close(), v.close()));
        }).catch(() => v.close());
      }
      return {};
    }
    case "signerCheck": {
      const { signer: n } = T();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, s = Date.now() / 1e3, i = await re(w, r, s);
      if (!i) return { state: "ok" };
      const a = n.getPublicKey(), l = Wr(i), c = Ys(s, l, i.checkedAt ?? 0), d = t.fresh === !0;
      if (c === "fresh" && !d) return { state: "ok" };
      if (i.deviceGrant) {
        const k = i.deviceGrant.pubkey, E = F([.../* @__PURE__ */ new Set([...ee(i.relays), ...K])].slice(0, 12));
        let b;
        try {
          b = await E.queryQuorum({ kinds: [Sn], authors: [k], "#d": [Xs], limit: 2 }, 5e3);
        } finally {
          E.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const A = b.outcomes.flatMap((N) => N.events).filter((N) => $r(N, k).length || N.kind === Sn).sort((N, C) => C.created_at - N.created_at)[0];
        return A && Vu($r(A, k), a, l) ? (await Bt(w, r), X(), { state: "ended" }) : b.respondedCount === 0 ? { state: c === "overdue" ? "stale" : "ok" } : (await De(w, { ...i, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const y = Lu(a), f = async () => Du(await w.get(y).catch(() => {
      }), Date.now() / 1e3);
      let h = d ? null : await f();
      for (let k = 0; h?.pending && k < 6e3; k += 300)
        await new Promise((E) => setTimeout(E, 300)), h = await f();
      if (h?.pending) return { state: c === "overdue" ? "stale" : "ok" };
      if (!h) {
        const k = [.../* @__PURE__ */ new Set([...ee(i.relays), ...K])].slice(0, 12);
        await w.set(y, JSON.stringify({ at: Math.floor(s), pending: !0 })).catch(() => {
        });
        const E = F(k);
        let b, A;
        try {
          [b, A] = await Promise.all([
            E.queryQuorum({ kinds: [_n], authors: [a], "#d": [xr], limit: 2 }, 5e3),
            E.queryQuorum({ kinds: [Oe], authors: [a], limit: 2 }, 5e3)
          ]);
        } catch (N) {
          throw await w.delete(y).catch(() => {
          }), N;
        } finally {
          E.closeAll();
        }
        h = { at: Math.floor(s), asked: k.length, answered: b.respondedCount, records: b.outcomes.flatMap((N) => N.events).slice(0, 24), lists: A.outcomes.flatMap((N) => N.events).slice(0, 24) }, await w.set(y, JSON.stringify(h)).catch(() => {
        });
      }
      if (u.signer !== n) return { state: "ok" };
      const p = Ws(h.records, a, s), v = p ? $i(n, p.content) : null;
      if (v && Ou(v, r, l, i.device))
        return await Bt(w, r), X(), { state: "ended" };
      if (v && i.vr && Mu(v, r, l)) {
        u.vr = !1;
        const { vr: k, ...E } = i;
        return await De(w, { ...E, checkedAt: h.at }, s), { state: "vr-off" };
      }
      if (!Iu({
        asked: h.asked,
        answered: h.answered,
        seenAt: i.seenAt ?? 0,
        newestAt: p ? p.created_at : null,
        readable: v !== null
      })) return { state: c === "overdue" ? "stale" : "ok" };
      const g = Me(h.lists, a);
      return await De(
        w,
        {
          ...i,
          checkedAt: h.at,
          seenAt: Math.max(i.seenAt ?? 0, v && p ? p.created_at : 0),
          ...g.length ? { relays: g } : {}
        },
        s
      ), g.length && (u.relays = g), { state: "ok" };
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = T();
      if (!u.signerOnly || !Cu(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = Bf({
        session: t.session,
        site: u.site,
        identity: n.getPublicKey(),
        nowSeconds: Date.now() / 1e3,
        profile: u.profile,
        guest: !!u.guest
      });
      if (!r) throw new Error("refused");
      return n.signEvent(r);
    }
    // ---- What a world keeps for its visitor (NSWP-12; embedded/saves.ts). The world is never taken from what is
    // asked: it is the site this session serves, as the browser gave it to the signer's page.
    case "worldSave": {
      const { signer: n, everydayPrivateKey: r, site: s } = pe(), i = t, a = rt(r, n.getPublicKey());
      try {
        const l = lu({ conversationKey: a, world: s, slot: i.slot, data: i.data, nowSeconds: Date.now() / 1e3 });
        if (!l || !await Ee("save", s, uu)) throw new Error("refused");
        return n.signEvent(l);
      } finally {
        P(a);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = pe(), i = rt(r, n.getPublicKey());
      try {
        const a = cu(i, s, t.slot);
        if (!a) throw new Error("refused");
        return { d: a };
      } finally {
        P(i);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = pe(), i = t.event;
      if (!I(i)) throw new Error("refused");
      const a = rt(r, n.getPublicKey());
      try {
        const l = au(i, { conversationKey: a, pubkey: n.getPublicKey(), world: s });
        if (!l) throw new Error("refused");
        return l;
      } finally {
        P(a);
      }
    }
    // ---- Following from inside a world (NSWP-14; embedded/follows.ts). Only for a world the user let do this, by
    // name, in the window. The world hands over their newest follow list and one change; what is signed is that
    // list with that change and nothing else. A follow list replaces the last, so before a world's word is
    // believed this worker looks at the user's own relays itself: a world that is behind, or that says there is
    // no list where one merely couldn't be reached, is refused.
    case "worldFollow": {
      const { signer: n, site: r } = pe();
      if (!u.more.includes("follows")) throw new Error("refused");
      const s = t, i = n.getPublicKey(), a = s.list === null ? null : Vs(s.list, i);
      if (s.list !== null && !a) throw new Error("refused");
      const l = Op + i;
      let c = 0;
      try {
        const v = Number(await w.get(l));
        Number.isSafeInteger(v) && v > 0 && (c = v);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...ee(u.relays), ...B, ...K])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const v = F(d);
        try {
          const m = await v.queryQuorum({ kinds: [xt], authors: [i], limit: 2 }, 3500);
          y = m.respondedCount;
          for (const g of m.outcomes.flatMap((k) => k.events))
            g.created_at > f && Vs(g, i) && (f = g.created_at);
        } catch {
        } finally {
          v.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (c = Math.max(c, f), c && await w.set(l, String(c)).catch(() => {
      }), !su(a, { answered: y, newestAt: f })) throw new Error("refused");
      const h = iu({ list: a, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: i, nowSeconds: Date.now() / 1e3, seen: c });
      if (!h || !await Ee("follow", r, Nu)) throw new Error("refused");
      const p = n.signEvent(h);
      return await w.set(l, String(Math.max(c, p.created_at))).catch(() => {
      }), p;
    }
    // ---- One thing a world offers, put in its visitor's bag (docs/bag-add.md; embedded/bag.ts). For a guest,
    // unasked; for an account, only for a world the user let do this, by name, in the window. The world names one
    // item. The bag it is put in is this worker's own finding: the newest of what the person's relays hold, what
    // this signer last signed or found, and what the world handed over, each believed only by its signature. A bag
    // replaces the last, so nothing is signed unless enough relays answered. Never a removal, never a reorder.
    case "worldBagAdd": {
      const { signer: n, site: r } = pe(), s = () => u.signer === n && (!!u.guest || u.more.includes("items"));
      if (!s()) throw new Error("refused");
      const i = t, a = (ne) => ({ why: ne }), l = Xl(i.item);
      if (!l) return a("item");
      const [, c, d] = l.split(":");
      if (!await Ee("bag-look", r, Ku, !1)) return a("slow");
      const y = n.getPublicKey(), f = ee(u.relays), h = [.../* @__PURE__ */ new Set([...f, ...B, ...K])].slice(0, 12);
      if (h.length === 0) return a("unread");
      const p = (Array.isArray(i.hints) ? i.hints : []).filter((ne) => typeof ne == "string" && ne.length <= Lr.hintChars), v = be(Z()), m = [.../* @__PURE__ */ new Set([...ee(p, Lr.hints), ...v ? p.filter((ne) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(ne)) : []])].filter((ne) => !h.includes(ne)).slice(0, Lr.hints);
      let g = null, k = !1, E = null;
      const b = F(h), A = m.length ? F(m) : null;
      try {
        const [ne, mn, Nr] = await Promise.all([
          b.queryQuorum({ kinds: [eu], authors: [y], "#d": [Zl], limit: 2 }, 4e3),
          b.queryQuorum({ kinds: [Fs], authors: [c], "#d": [d], limit: 2 }, 4e3),
          A ? A.queryQuorum({ kinds: [Fs], authors: [c], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        k = tu(ne.outcomes, f), g = Gs(ne.outcomes.flatMap((ut) => ut.events), y), E = nu([...mn.outcomes, ...Nr?.outcomes ?? []].flatMap((ut) => ut.events), l);
      } catch {
      } finally {
        b.closeAll(), A?.closeAll();
      }
      if (!s()) throw new Error("refused");
      if (!k) return a("unread");
      if (!E || u.guest && Ru(E)) return a("item");
      const N = Mp + y;
      let C = null;
      try {
        C = JSON.parse(await w.get(N) ?? "null");
      } catch {
      }
      const O = Gs([g, C, i.bag], y);
      O && O !== ru(C, y) && await w.set(N, JSON.stringify(O)).catch(() => {
      });
      const M = ou(O, l, Date.now() / 1e3);
      if (!M) return a("item");
      if ("had" in M) return { event: O, had: !0 };
      if ("full" in M) return a("full");
      const $ = Ip + r;
      let W = qs(null, Date.now());
      try {
        W = qs(JSON.parse(await w.get($) ?? "[]"), Date.now());
      } catch {
      }
      if (!W.ok || !await Ee("bag-add", r, Tu)) return a("slow");
      await w.set($, JSON.stringify([...W.times, Date.now()])).catch(() => {
      });
      const Ne = n.signEvent(M.next);
      return await w.set(N, JSON.stringify(Ne)).catch(() => {
      }), { event: Ne };
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = pe(), s = t, i = Ql({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ee("score", r, Au)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = pe(), s = t, i = zl({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ee("achieve", r, Pu)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = pe();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = t, i = Yl(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ee("seal", r, Su)) throw new Error("refused");
      return i;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = pe();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await Ee("unwrap", r, _u, !1)) throw new Error("refused");
      const s = Hl(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = pe();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = Jl(t.relays, Date.now() / 1e3);
      if (!s || !await Ee("reach", r, Eu)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = T(), r = zr(), s = t, i = n.getPublicKey(), a = r.permissions.sign.some((l) => Wl.includes(l));
      if (!jl(r.permissions, i, s.peerPublicKey) && !(a && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = T(), r = zr(), s = t;
      if (!Vl(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = T(), r = zr(), s = t.event;
      if (!I(s)) throw new Error("refused");
      const i = ql(r.permissions, n.getPublicKey(), s), a = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const l of i)
        try {
          return { text: a ? n.nip04Decrypt(l, s.content) : n.nip44Decrypt(l, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = xd(t.uri), s = new si({
        clientSecretKey: ae(),
        pointer: r,
        onAuthUrl: Wi
      });
      try {
        await s.connect();
        const i = await s.getUserPublicKey();
        return ji(s, i), Cn(), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = K.slice(0, 2);
      Cn();
      const s = ae(), i = nt(z(16));
      return Ke = { clientSecretKey: s, relayUrls: r, secret: i, abort: new AbortController() }, { uri: Ud({
        clientPubkey: S(s),
        relayUrls: r,
        secret: i,
        name: n.appName?.trim() || "BitLogin",
        perms: ["sign_event", "nip44_encrypt", "nip44_decrypt", "nip04_encrypt", "nip04_decrypt"]
      }) };
    }
    case "nip46NostrconnectAwait": {
      const n = Ke;
      if (!n) throw new Error("No signer-connection attempt is in progress.");
      let r;
      try {
        ({ signerPubkey: r } = await Bd({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (i) {
        throw Ke === n && Cn(), i;
      }
      if (Ke !== n) throw new Error("This signer-connection attempt was superseded.");
      Ke = null;
      const s = new si({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: Wi
      });
      try {
        const i = await s.getUserPublicKey();
        return ji(s, i), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46SignEvent": {
      const n = t;
      return Gt().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await Gt().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await Gt().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await Gt().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await Gt().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = ot;
      return ot = null, Cn(), n && sl(n.client), {};
    }
    case "configure": {
      const n = t;
      return Po = !!n.vaultRelayUrls?.length, Ao = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (K = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (B = n.discoveryRelayUrls), n.deviceKeys === !0 && be(Z()) && (xi = !0), n.vrWay === !0 && be(Z()) && (Kn = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < nl && be(Z()) && (rl = n.keepOnlyMs), Ui(In(await va(w))), (!Po || !Ao) && Rd(w).then(Ui, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && U(n.fromGuest) && Xe(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await ce(w, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const i = n.fromPaired === !0 && !n.importKey && !r ? await np(w, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !i) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const a = n.importKey ? await qy({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: K }) : await Ja({ loginName: n.loginName, password: n.password, vaultRelayUrls: K, ...s ? { recoveryPhrase: s.phrase } : i ? { recoveryPhrase: i } : {} });
      if (i && await rp(w), r) {
        const l = Date.now() / 1e3;
        await De(w, { site: r, everydayPrivateKey: a.everydayPrivateKey, until: fo(l), at: Math.floor(l), signed: [] }, l), await Mi(w, r);
      }
      return X(), u.signer = new j(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.credentialEvent, u.activeRecoveryEvent = a.recoveryEvent, u.everydayKeyDerived = a.everydayKeyDerived, To(a.connectionVaultRoot, a.vaultSudoKey), await ze(), {
        recoveryPhrase: a.recoveryPhrase,
        everydayPublicKey: a.everydayPublicKey,
        recoveryPublicKey: a.recoveryPublicKey,
        accountId: a.accountId,
        imported: a.imported,
        everydayKeyDerived: a.everydayKeyDerived,
        credentialEventId: a.credentialEvent.id,
        recoveryEventId: a.recoveryEvent.id
      };
    }
    case "previewImportKey": {
      const r = Ha(t.nsecOrHex), s = S(r), i = { everydayPublicKey: s, npub: Wt(s) };
      return r.fill(0), i;
    }
    case "login": {
      const n = t, r = await Vy({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: K,
        store: w,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return X(), u.signer = new j(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, To(r.connectionVaultRoot, r.vaultSudoKey), await ze(), !r.rollbackWarning && !r.relayDisagreementWarning && ci({
        relayUrls: K,
        credentialEvent: r.credentialEvent,
        recoveryEvent: r.recoveryCapsuleEvent
      }).catch(() => {
      }), {
        everydayPublicKey: r.everydayPublicKey,
        accountId: r.accountId,
        generation: r.generation,
        everydayKeyDerived: r.everydayKeyDerived,
        rollbackWarning: r.rollbackWarning,
        relayDisagreementWarning: r.relayDisagreementWarning
      };
    }
    case "recover": {
      const n = t, r = await Wy({
        phrase: n.phrase,
        vaultRelayUrls: K,
        discoveryRelayUrls: B,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return Gi(r);
    }
    case "previewPhraseRebuild": {
      const r = await jy({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: B });
      return { ...r, npub: Wt(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await Jy({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: B });
      return Gi(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await Hy({
        recovered: u.pendingRecovery,
        newLoginName: n.newLoginName,
        newPassword: n.newPassword,
        vaultRelayUrls: K,
        store: w
      });
      return u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.refreshedRecoveryEvent, u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery = null, await ze(), {
        locatorPublicKey: r.locatorPublicKey,
        credentialEventId: r.credentialEvent.id,
        refreshedRecoveryEventId: r.refreshedRecoveryEvent.id
      };
    }
    case "changePassword": {
      const n = t, r = await Yy({
        loginName: n.loginName,
        oldPassword: n.oldPassword,
        newPassword: n.newPassword,
        vaultRelayUrls: K,
        store: w,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return u.activeCredentialEvent = r.newCredentialEvent, u.recoveryPublicKey = r.recoveryPublicKey, u.activeRecoveryEvent = r.recoveryCapsuleEvent, await ze(), {
        newLocatorPublicKey: r.newLocatorPublicKey,
        newGeneration: r.newGeneration,
        tombstoneAcknowledgedCount: r.tombstoneAcknowledgedCount,
        deletionAcknowledgedCount: r.deletionAcknowledgedCount
      };
    }
    case "publishProfileAndRelayLists": {
      const n = t, { everydayPrivateKey: r } = T();
      return _y({
        everydayPrivateKey: r,
        name: n.name,
        about: n.about,
        picture: n.picture,
        generalRelays: n.generalRelays,
        dmRelays: n.dmRelays,
        discoveryRelays: B
      });
    }
    case "getPublicKey": {
      const { signer: n } = T();
      return { publicKey: n.getPublicKey() };
    }
    case "signEvent": {
      const { signer: n } = T(), r = t;
      if (u.signerOnly) {
        if (u.app) {
          const i = mu(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        if (u.guest) {
          const i = u.site ? bu(r, u.site, Date.now() / 1e3) : null;
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        const s = u.vr && u.site ? Qs(r, u.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await Ji(s);
          const i = n.signEvent(s);
          return On({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), i;
        }
        if (ku(r.kind) !== "ordinary") throw new Error("refused");
      }
      return n.signEvent({ kind: r.kind, tags: r.tags, content: r.content, created_at: r.created_at });
    }
    case "nip44Encrypt": {
      const { signer: n } = T(), r = t;
      return { ciphertext: n.nip44Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip44Decrypt": {
      const { signer: n } = T(), r = t;
      return { plaintext: n.nip44Decrypt(r.peerPublicKey, r.payload) };
    }
    case "nip04Encrypt": {
      const { signer: n } = T(), r = t;
      return { ciphertext: n.nip04Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip04Decrypt": {
      const { signer: n } = T(), r = t;
      return { plaintext: n.nip04Decrypt(r.peerPublicKey, r.payload) };
    }
    case "exportIdentity": {
      const { everydayPrivateKey: n, signer: r } = T();
      return { nsec: _l(n), npub: Wt(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (T(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return Al({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: K,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return ci({
        relayUrls: K,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return $y({
        relayUrls: K,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "getSessionStatus":
      return Ae() ? { unlocked: !1, signerOnly: !1 } : { unlocked: !!u.signer, everydayPublicKey: u.signer?.getPublicKey(), signerOnly: u.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession":
      return !D && await Ln(w) === "locked" ? { restored: !1, locked: !0 } : Nn();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = u.everydayPrivateKey && !u.signerOnly ? S(u.everydayPrivateKey) : "", r = xn(await we(w), n);
      return n && await Se(w, ue(n)), r.length > 0 && n ? (await tt(w, r), X(), await Se(w), await $t(w), {}) : (wt(), await zt(w), await No(), await pi(w), await $t(w), {});
    }
    // ---- Several accounts on one device (docs/account-switching.md) ----
    // Who is kept here, and which of them is signed in. Public keys and what their own profiles call them.
    case "accountsList": {
      const n = u.everydayPrivateKey && !u.signerOnly ? S(u.everydayPrivateKey) : "";
      return { accounts: (await we(w)).map((r) => ({ ...r, active: r.pubkey === n })) };
    }
    // Switch to a kept account: its own slot is opened, on this device, with no password and no relay. With the
    // lock on and locked, it says so, and nothing changes.
    case "accountsSwitch": {
      if (u.signerOnly) throw new Error("A signer-only session cannot switch accounts.");
      const n = String(t.pubkey ?? ""), r = await we(w);
      if (!r.some((i) => i.pubkey === n)) return { restored: !1 };
      if (!D && await Ln(w, ue(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await Nn(ue(n));
      return !s.restored || s.everydayPublicKey !== n ? (X(), await Se(w, ue(n)), await tt(w, xn(r, n)), await Se(w), await $t(w), { restored: !1 }) : (await ze(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return X(), await Se(w), await $t(w), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? S(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await Se(w, ue(n)), await tt(w, xn(await we(w), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = T();
      return { token: Th(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = T(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const l = F(s);
        try {
          i = Me((await l.queryQuorum({ kinds: [Oe], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          l.closeAll();
        }
      }
      const a = Fn([.../* @__PURE__ */ new Set([...i, ...K, ...e.startsWith("blossom") ? B : []])].slice(0, 16));
      try {
        const l = { signer: n, store: w, relays: a };
        if (e === "driveLoad") return await Kh(l);
        if (e === "driveSave") return await Rh(l, t);
        const c = async () => {
          const g = await a.queryQuorum({ kinds: [Vt], authors: [r], limit: 2 }, 4e3);
          if (g.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const k = g.outcomes.flatMap((E) => E.events).filter((E) => E.kind === Vt && E.pubkey === r && I(E)).sort((E, b) => b.created_at - E.created_at)[0];
          return k ? Lc(k) : [];
        };
        if (e === "blossomSetServers") {
          const g = [...new Set((t.servers ?? []).map(qo).filter(Boolean))].slice(0, Go.servers);
          if (g.length === 0) throw new Error("Name at least one file server, by its https address.");
          const k = n.signEvent({ kind: Vt, created_at: Math.floor(Date.now() / 1e3), tags: g.map((E) => ["server", E]), content: "" });
          if (se(await a.publishAll(k, 6e3)) < Math.min(2, a.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: g };
        }
        if (t.ranked !== !0) return { mine: await c(), ranked: [] };
        const d = ht(a.relayUrls), [y, f, h] = await Promise.all([
          c(),
          d.queryQuorum({ kinds: [Vt], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [xt], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), p = h.outcomes.flatMap((g) => g.events).filter((g) => g.pubkey === r && g.kind === xt && I(g)).sort((g, k) => k.created_at - g.created_at)[0], v = new Set((p?.tags ?? []).filter((g) => g[0] === "p" && typeof g[1] == "string").map((g) => g[1])), m = new Map(f.outcomes.flatMap((g) => g.events).filter((g) => g.pubkey !== r && I(g)).map((g) => [g.id, g]));
        return { mine: y, ranked: Nh([...m.values()], v) };
      } finally {
        a.closeAll();
      }
    }
    // ---- Paying, and buying (docs/paying.md). A full session at one of BitLogin's own sign-in addresses only: none
    // of these is on the list a handed-over session may ask, so no embedded signer, and so no site, can have a
    // buyer's permission note signed or read what a person bought. The one other asker is a world's signer frame where
    // the person chose BitLogin inside VR at the pairing (VR_BUY_ACTIONS, handoff.ts): BitLogin's own code in that
    // frame runs the purchase, and hands the world only the receipt.
    // Whom a tip is for: the name and the lightning address in that person's own signed profile. Read-only.
    case "payProfile": {
      T(), Qe();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...B, ...K])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const s = ht(r);
      try {
        const i = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), a = i.outcomes.flatMap((c) => c.events), l = a.filter((c) => c.kind === 0 && c.pubkey === n && I(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { name: gi(a, n)?.name ?? "", address: l ? Gl(l.content, { local: be(Z()) }) : "", answered: i.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      T(), Qe();
      const n = t, r = na(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = be(Z()), i = (Array.isArray(n.relays) ? n.relays : []).filter((c) => typeof c == "string" && c.length <= 200 && (/^wss:\/\//u.test(c) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(c))).slice(0, 6), a = [.../* @__PURE__ */ new Set([...i, ...u.relays, ...B])].slice(0, 12);
      if (a.length === 0) return { event: null, answered: !1 };
      const l = ht(a);
      try {
        const c = await l.queryQuorum({ kinds: [30078], authors: [Bs(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: c.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === Bs(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && I(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: c.respondedCount > 0 };
      } finally {
        l.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = T();
      Qe();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const i = $s.some((y) => y.endpoint === s.origin) || be(Z()) && be(s.origin);
      if (typeof r.url != "string" || r.url.length > 1e3 || s.toString() !== r.url || s.username || s.password || !i) throw new Error("That is not a service BitLogin buys from.");
      if (r.method !== "GET" && r.method !== "POST") throw new Error("That is not something a selling service is asked.");
      const a = typeof r.payload == "string" && /^[0-9a-f]{64}$/u.test(r.payload) ? r.payload : "";
      if (r.method === "POST" && !a) throw new Error("A permission note names what is sent with it.");
      const l = n.signEvent({ kind: 27235, created_at: Math.floor(Date.now() / 1e3), tags: [["u", r.url], ["method", r.method], ["bitunlock:nonce", crypto.randomUUID()], ...a ? [["payload", a]] : []], content: "" }), c = new TextEncoder().encode(JSON.stringify(l));
      let d = "";
      for (const y of c) d += String.fromCharCode(y);
      return { token: `Nostr ${btoa(d)}` };
    }
    // ---- A world owner's lists (embedded/guests.ts). A full session at one of BitLogin's own sign-in addresses
    // only: the page asks the owner every time, and these build nothing a world wrote but the people. Kind 30078 stays
    // on the never list for every site's `sign` and `propose`.
    // The newest of this account's own lists for a world, as relays hold it: so a world can't hand over an old one.
    case "guestListFind": {
      const { signer: n } = T();
      Qe();
      const r = t;
      if (!xs(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), i = F([.../* @__PURE__ */ new Set([...u.relays, ...K, ...B])].slice(0, 12));
      try {
        const a = await i.queryQuorum({ kinds: [30078], authors: [s], "#d": [Us(r.scope, r.subject)], limit: 4 }, 5e3), l = a.outcomes.flatMap((f) => f.events), c = Us(r.scope, r.subject), d = Fl(l, { scope: r.scope, subject: r.subject, root: [s] }), y = l.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((h) => h[0] === "d" && h[1] === c) && f.created_at <= Date.now() / 1e3 + 600).sort((f, h) => h.created_at - f.created_at || (f.id < h.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = T();
      Qe();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, i = r.scope === "user-allow" || r.scope === "user-deny" ? Bl({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!i || !xs(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(i) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = T();
      Qe();
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const c = ht(s);
        try {
          i = Me((await c.queryQuorum({ kinds: [Oe], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          c.closeAll();
        }
      }
      const a = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), l = e === "receiptsLoad" || e === "receiptsKeep" ? ht(a) : Fn(a);
      try {
        const c = { signer: n, store: w, relays: l };
        return e === "paySettingsLoad" ? await bh(c) : e === "paySettingsSave" ? await kh(c, t) : e === "receiptsLoad" ? await vh(c) : await mh(c, t.receipts);
      } finally {
        l.closeAll();
      }
    }
    // The words of their newest profile note, to show what a proposed one would change. Read-only, and theirs.
    // A look signed once (docs/look-signed-once.md). Both for BitLogin's own page session only: a signer's session
    // (any world's frame) is refused these by the floor above, as it is not on SIGNER_ONLY_ACTIONS.
    case "lookCurrent": {
      const { signer: n } = T();
      if (u.signerOnly) throw new Error("refused");
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...B, ...K])].slice(0, 10);
      if (s.length === 0) return { event: null, answered: !1 };
      const i = F(s);
      try {
        const a = await i.queryQuorum({ kinds: [Ls], authors: [r], "#d": [$l], limit: 2 }, 3500);
        return { event: a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === Ls && c.pubkey === r && I(c)).sort((c, d) => d.created_at - c.created_at)[0] ?? null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    case "lookSave": {
      const { signer: n } = T();
      if (u.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || typeof r.content != "string" || typeof r.kind != "number" || typeof r.created_at != "number") throw new Error("refused");
      const s = { kind: r.kind, tags: r.tags, content: r.content, created_at: Math.floor(r.created_at) };
      if (!Ul(s) || Math.abs(s.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      const i = n.signEvent(s), a = n.getPublicKey();
      let l = [];
      const c = F([.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8));
      try {
        l = Me((await c.queryQuorum({ kinds: [Oe], authors: [a], limit: 2 }, 4e3)).outcomes.flatMap((y) => y.events), a);
      } finally {
        c.closeAll();
      }
      const d = F([.../* @__PURE__ */ new Set([...l, ...u.relays, ...K])].slice(0, 16));
      try {
        return { event: i, accepted: se(await d.publishAll(i, 6e3)) };
      } finally {
        d.closeAll();
      }
    }
    case "profileContent": {
      const { signer: n } = T(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...B, ...K])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const i = F(s);
      try {
        const a = await i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), l = a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === 0 && c.pubkey === r && I(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { content: l ? l.content : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = T(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const i = ht(s);
      try {
        const [a, l] = await Promise.all([
          i.queryQuorum({ kinds: [Kc], "#k": [Rc], limit: 500 }, 5e3),
          i.queryQuorum({ kinds: [xt], authors: [r], limit: 2 }, 4e3)
        ]), c = l.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === xt && I(f)).sort((f, h) => h.created_at - f.created_at)[0], d = new Set((c?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(a.outcomes.flatMap((f) => f.events).filter((f) => I(f)).map((f) => [f.id, f]));
        return { mints: wh([...y.values()], d) };
      } finally {
        i.closeAll();
      }
    }
    // The browser's own copies, asked of no relay and writing nothing: shown at once, marked as being checked, while
    // the careful read above runs behind them (docs/panel-speed-2026-11-23.md). A full session only, as the loads are.
    // ---- The wallet's seed (docs/ecash-seed-counter.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can have an output made or a lane read.
    // The seed is made here from the account's key and never leaves: the page is handed the outputs alone.
    // The worker keeps the counters too (2026-11-25, the review's finding 3): an output's secret and blinding factor are
    // handed over only for counters it reserves itself, for one operation, under the lock every tab shares. Anything
    // else is a blinded message, or a finished proof for a signature the mint already made.
    case "ecashLaneGet":
    case "ecashDraw":
    case "ecashReserve":
    case "ecashForward":
    case "ecashTrialOutput":
    case "ecashRepin": {
      if ((!u.signer || Ae()) && ve) throw Bi();
      const { signer: n, everydayPrivateKey: r } = T(), s = { signer: n, store: w, seed: () => Pi(r), lock: ln() }, i = t;
      return e === "ecashRepin" ? await Bh(s, i.keysetId, i.keyset) : e === "ecashLaneGet" ? { state: await Lh(s, i.keysetId) } : e === "ecashDraw" ? { state: await qh(s, i.keysetId, i.lane) } : e === "ecashReserve" ? await Vh(s, i.keysetId, i.amounts, i.keyset) : e === "ecashForward" ? { state: await Wh(s, i.keysetId, i.next) } : { output: await jh(s, i.keysetId, i.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!u.signer || Ae()) && ve) throw Bi();
      const { signer: n, everydayPrivateKey: r } = T(), s = { signer: n, store: w, seed: () => Pi(r), lock: ln() }, i = t;
      return e === "ecashBlinded" ? { blinded: await xh(s, i.keysetId, i.from, i.count) } : { proofs: (await Uh(s, i.keysetId, i.keyset, i.found)).map((a) => ({ id: a.id, amount: Number(a.amount), secret: a.secret, C: a.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (u.signer && !Ae() || ve) return { keep: !0 };
      if (!u.signer && $n && yc(await w.get(br).catch(() => {
      }))?.pubkey === $n) {
        const n = await Nn();
        if (n.restored && n.everydayPublicKey === $n) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = T();
      e === "receiptsPeek" && Qe();
      const r = { signer: n, store: w };
      return e === "ecashPeek" ? await Yh(r) : e === "drivePeek" ? await Ah(r) : await gh(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!u.signer || Ae()) && ve && e === "ecashRoll") return Np(t);
      const { signer: n } = T(), r = n.getPublicKey(), s = F([.../* @__PURE__ */ new Set([...B, ...K])].slice(0, 8)), i = s.queryQuorum({ kinds: [Oe], authors: [r], limit: 2 }, 4e3).then((d) => Me(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => s.closeAll());
      let a = u.relays;
      if (a.length === 0) a = await i;
      else {
        const d = await Promise.race([i, new Promise((y) => setTimeout(() => y([]), Sp))]);
        d.length && (a = d);
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), c = Fn(l);
      try {
        const d = { signer: n, store: w, relays: c };
        if (e === "ecashLoad") return await zh(d);
        if (e === "ecashSetMints") return await Qh({ ...d, newKey: () => nt(ae()) }, t.mints);
        if (e === "ecashKeepTrial") return await Xh(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await Qc(d, y, () => self.postMessage({ notify: "ecash-sealed", id: o }));
      } finally {
        c.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: Co().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a } = await Gn();
      return { connections: n.map(Ft), rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a };
    }
    case "vaultSaveNwc": {
      const n = t, r = Xr(n.site), s = Co(), i = yi(n.uri), a = n.label.trim().slice(0, 120) || "Wallet connection", { record: l, event: c } = await s.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: a,
        credential: i,
        application_binding: { origin: r, app_pubkey: null }
      });
      if (!(await s.publish({
        event: c,
        connectionId: l.connection_id,
        relayUrls: K,
        store: w
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await s.decryptEvent(c);
      return Ft(y);
    }
    case "vaultFindForOrigin": {
      const n = Xr(t.site), { connections: r } = await Gn(), s = r.find(
        (i) => i.record.connection_type === "nwc" && i.record.state === "active" && i.record.application_binding.origin === n
      );
      return { connection: s ? Ft(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = Xr(n.site), { connection: s } = await Zr(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const i = s.record.application_binding.origin;
      if (i !== null && i !== r)
        throw new Error("That connection belongs to a different site.");
      const a = s.record.credential;
      return ic(a), { uri: cf(a) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await Zr(n.connectionId), i = n.origin === null ? null : Z(), { record: a, event: l } = await r.updateConnection(s, {
        application_binding: { origin: i, app_pubkey: null }
      });
      if (!(await r.publish({
        event: l,
        connectionId: a.connection_id,
        relayUrls: K,
        store: w
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(l);
      return Ft(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: s } = await Zr(n.connectionId), { record: i, event: a } = await r.deleteConnection(s);
      if (!(await r.publish({
        event: a,
        connectionId: i.connection_id,
        relayUrls: K,
        store: w
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const c = r.buildDeletionRequest(s.event.id), d = new L(K);
        await d.publishAll(c), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = Z(), s = yi(n.uri), { connections: i } = await Gn(), a = i.find(
        (l) => l.record.connection_type === "nwc" && lf(l.record.credential, s)
      );
      return a ? a.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: Ft(a) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const Lp = /* @__PURE__ */ new Set([
  "configure",
  "register",
  "previewImportKey",
  "login",
  "recover",
  "previewPhraseRebuild",
  "rebuildFromPhrase",
  "completeRecovery",
  "changePassword",
  "publishProfileAndRelayLists",
  "getPublicKey",
  "signEvent",
  "nip44Encrypt",
  "nip44Decrypt",
  "nip04Encrypt",
  "nip04Decrypt",
  "exportIdentity",
  "buildRecoveryExport",
  "repairReplicas",
  "checkReplicaHealth",
  "getSessionStatus",
  "restoreSession",
  "logout",
  "handoffBegin",
  "handoffExport",
  "handoffAccept",
  "pairBegin",
  "pairPoll",
  "pairCancel",
  "headsetBegin",
  "headsetPoll",
  "headsetCancel",
  "devicesOut",
  "vrOff",
  "vrNotice",
  "vrPayments",
  "pairFind",
  "pairFound",
  "pairEnd",
  "pairAnswer",
  "pairOutcome",
  "headsetSend",
  "headsetTell",
  "guestSeal",
  "pairPick",
  "vrProposeCheck",
  "vrDelete",
  "signerKeep",
  "signerRestore",
  "guestStatus",
  "signerTouch",
  "signerForget",
  "signerHold",
  "signerHeld",
  "appEncrypt",
  "appDecrypt",
  "appDecryptEvent",
  "loadProfile",
  "roomPass",
  "worldSave",
  "worldFind",
  "worldOpen",
  "worldFollow",
  "worldBagAdd",
  "worldScore",
  "worldAchieve",
  "worldSeal",
  "worldUnwrap",
  "worldReach",
  "takeBack",
  "signerCheck",
  "signerWatch",
  "carryReady",
  "carrySeal",
  "carryOpen",
  "accountsList",
  "accountsSwitch",
  "accountsAdd",
  "accountsRemove",
  "lockStatus",
  "lockEnable",
  "lockSetDevice",
  "lockRemoveDevice",
  "lockDisable",
  "lockNow",
  "lockOpen",
  "ecashLoad",
  "ecashSetMints",
  "ecashRoll",
  "ecashMints",
  "profileContent",
  "lookCurrent",
  "lookSave",
  "ecashLaneGet",
  "ecashDraw",
  "ecashReserve",
  "ecashForward",
  "ecashBlinded",
  "ecashUnblind",
  "ecashTrialOutput",
  "ecashRepin",
  "ecashKeepTrial",
  "ecashPeek",
  "ecashCanKeep",
  "drivePeek",
  "receiptsPeek",
  "payProfile",
  "payListing",
  "unlockAuth",
  "guestListFind",
  "guestListSign",
  "receiptsLoad",
  "receiptsKeep",
  "paySettingsLoad",
  "paySettingsSave",
  "driveLoad",
  "driveSave",
  "blossomAuth",
  "blossomServers",
  "blossomSetServers",
  "vaultStatus",
  "vaultList",
  "vaultSaveNwc",
  "vaultFindForOrigin",
  "vaultRevealNwc",
  "vaultSetBinding",
  "vaultDelete",
  "vaultOfferCheck",
  "nip46Connect",
  "nip46NostrconnectStart",
  "nip46NostrconnectAwait",
  "nip46SignEvent",
  "nip46Nip44Encrypt",
  "nip46Nip44Decrypt",
  "nip46Nip04Encrypt",
  "nip46Nip04Decrypt",
  "nip46Disconnect"
]);
self.addEventListener("message", (e) => {
  const t = e.data;
  if (!t || typeof t != "object" || typeof t.id != "string") return;
  if (typeof t.action != "string" || !Lp.has(t.action)) {
    const i = {
      id: t.id,
      ok: !1,
      error: `Unknown worker action: ${String(t.action)}`,
      errorName: "Error"
    };
    self.postMessage(i);
    return;
  }
  const { id: o, action: n, payload: r } = e.data;
  (kp(n) ? (i) => i() : (i) => Rs.run(Ep(n), i))(() => il(n, r, o)).then(
    (i) => {
      const a = { id: o, ok: !0, result: i };
      self.postMessage(a);
    },
    (i) => {
      self.postMessage(vp(o, i));
    }
  );
});
