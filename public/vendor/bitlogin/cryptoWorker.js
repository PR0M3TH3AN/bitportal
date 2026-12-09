import "./bitlogin-shared-zfPpCngK.js";
import { a as ee, b as Ul, c as ba, d as ka } from "./bitlogin-shared-PTIqjWaJ.js";
import { aP as P, aQ as fe, aR as En, aS as ei, ay as st, z as M, aT as Ye, aU as it, aV as es, aW as go, aX as $l, aY as Bl, aZ as Fl, a_ as Gl, a$ as Jr, b0 as ti, b1 as Ea, b2 as Vl, b3 as ql, b4 as Wl, b5 as On, b6 as ts, ax as ie, b7 as jl, b8 as Jl, b9 as Xt, ba as Zt, bb as en, bc as Ve, bd as Be, be as _a, bf as Sa, bg as ln, bh as ns, bi as tr, bj as rs, bk as br, bl as nr, bm as Hl, az as dt, V as yt, bn as kr, aA as Ze, aB as W, aC as z, bo as os, bp as Yl, bq as vo, aF as un, w as dn, aO as tn, ac as ni, M as x, br as pe, av as rr, bs as H, x as Er, W as _r, O as ve, Q as Pa, J as me, bt as zl, bu as ne, f as Kt, g as ss, P as Aa, c as Ka, bv as Ra, bw as Ta, $ as Ql, _ as Na, a0 as ri, a1 as Xl, bx as yn, by as nt, bz as kt, bA as is, bB as Zl, bC as eu, bD as Ca, bE as or, bF as tu, bG as nu, bH as ru, bI as ou, bJ as Oa, bK as su, bL as iu, bM as Ue, bN as Ie, bO as Gt, C as au, bP as cu, bQ as oi, bR as lu, bS as si, bT as ii, aL as uu, U as ai, y as we, s as ci, bU as du, bV as yu, bW as fu, bX as hu, bY as pu, bZ as wu, b_ as gu, b$ as vu, c0 as mu, c1 as bu, c2 as ku, c3 as Eu, c4 as Hr, c5 as _u, c6 as Su, c7 as li, c8 as Pu, c9 as ui, ca as Au, cb as Ku, cc as Ru, cd as di, ce as yi, cf as Tu, cg as Nu, ch as Cu, ci as Ou, cj as Mu, ck as Du, cl as Iu, cm as Ht, cn as Lu, co as Vt, cp as mo, cq as xu, cr as Mn, cs as Uu, ct as rt, cu as Wn, cv as $u, cw as bo, cx as ko, cy as Eo, cz as Bu, cA as Et, cB as Ma, cC as _o, ag as fi, cD as Fu, cE as qt, af as Gu, cF as hi, cG as pi, cH as Da, ab as Vu, cI as qu, cJ as Ia, cK as Wu, cL as wi, cM as ju, cN as gi, cO as Ju, cP as Hu, cQ as vi, cR as mi, cS as bi, cT as Yr, cU as Yu, cV as zu, am as Qu, an as Xu, aj as ki, aD as Zu, cW as ed, cX as td, cY as nd, cZ as rd, c_ as od, c$ as sd, d0 as id, d1 as ad, d2 as cd, al as ld, d3 as ud, d4 as dd, d5 as yd } from "./bitlogin-shared-B8YGawD_.js";
import { K as fd, a as hd, b as te, D as La, c as jn, d as sr, e as fn, f as as, S as Sr, g as Pr, h as xt, j as _n, n as Ar, k as pd } from "./bitlogin-shared-DfxbDodq.js";
import { n as wd, a as cs, B as gd, d as vd } from "./bitlogin-shared-CXbqrlGD.js";
import { a as md, c as xa, D as Ei, b as Dn, e as bd, r as zr, V as he, F as kd, i as Ed, f as _d, g as Sd, h as Pd, j as Ad, l as Kd, p as Rd, m as Td, n as Nd, o as Cd } from "./bitlogin-shared-By7RenvC.js";
import { v as Ua, h as Od, f as Md } from "./bitlogin-shared-lzEZNit_.js";
import { a as ls, D as us, b as ds } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as Dd, pointFromHex as Qr, OutputData as Id, Amount as _i, deriveKeysetId as Si, deriveBlindingFactor as Ld, deriveSecret as xd, blindMessage as Ud, createSecretAndBlindingFactorDeriver as $d } from "./bitlogin-shared-BooorIKj.js";
import { e as $a, n as So, f as Bd, m as Fd, g as Gd, h as Ba, i as Po, j as qe, k as Vd, P as qd, l as Wd, A as Ao, C as jd, r as Jd, o as Pi } from "./bitlogin-shared-ocKLywae.js";
import { f as Hd, b as Yd, t as at, s as Le } from "./bitlogin-shared-CuZh0vL5.js";
function Fa(e) {
  const t = P(e.privateKey);
  return fe({
    pubkey: t,
    created_at: e.createdAt,
    kind: fd,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function zd() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const ir = 1e3, Qd = 262144;
function Xd(e) {
  const t = Math.min(e.limit ?? ir, ir);
  return Math.max(50, t * 3);
}
const Zd = 2048, ey = 1e4, ty = 100;
function ny(e, t) {
  if (e.size >= Zd) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
class Ut {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  constructor(t, o = {}) {
    if (!En(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, o) => {
      const n = zd(), r = new n(this.url);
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
    if (t.length > Qd)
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
        if (y - a.liveWindowStart >= ey && (a.liveWindowStart = y, a.liveVerifies = 0), a.liveVerifies >= ty)
          return;
        a.liveVerifies++;
        const f = ei.check(i);
        if (!f || !Ai(f, a.filter))
          return;
        ny(a.seenIds, f.id), a.onEvent(f);
        return;
      }
      const c = Math.min(a.filter.limit ?? ir, ir);
      if (a.events.length >= c || a.verifyBudget <= 0)
        return;
      a.verifyBudget--;
      const d = ei.check(i);
      if (!d || !Ai(d, a.filter))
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
    const o = P(this.authPrivateKey), n = fe({
      pubkey: o,
      created_at: Math.floor(Date.now() / 1e3),
      kind: hd,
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
    const n = st(ee(8));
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
    const n = st(ee(8));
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
        verifyBudget: Xd(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => a()
      }), this.send(["REQ", n, t]);
    });
  }
}
function Ai(e, t) {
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
const Ki = "Not waited for: it didn't answer a moment ago.";
class L {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new Ut(n, o));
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
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: Ki } }));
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
    })), ...r.map(([c]) => ({ relayUrl: c, events: [], responded: !1, error: Ki }))], a = i.filter((c) => c.responded).length, l = i.length;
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
      const p = () => {
        f || (f = !0, y && clearTimeout(y), l([...s.map(([w]) => c.get(w) ?? { relayUrl: w, result: { ok: !1, message: "Not waited for." } }), ...a]));
      };
      if (s.length === 0)
        return p();
      for (const [w, g] of s)
        g.publish(t, o).then((m) => (this.heard(w, !m.message.startsWith("timeout")), { relayUrl: w, result: m }), (m) => (this.heard(w, !1), { relayUrl: w, result: { ok: !1, message: m.message } })).then((m) => {
          if (!f) {
            if (c.set(w, m), m.result.ok && d++, c.size === s.length)
              return p();
            d >= Math.min(n, s.length) && !y && (y = setTimeout(p, r));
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
const Sn = null, Ga = [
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
], Va = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], ry = [], oy = /^[0-9a-f]{64}$/u, sy = 64;
function Xr(e) {
  return Array.isArray(e) && e.length <= sy && e.every((t) => typeof t == "string" && En(t)) && new Set(e).size === e.length;
}
function Kr(e, t = Sn, o = -1) {
  if (!t || !oy.test(t) || /^0{64}$/u.test(t) || !M(e) || e.pubkey !== t || e.kind !== te || Ye(e, "d") !== La)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= o || !Xr(r.vaultRelays) || !Xr(r.discoveryRelays) || r.deprecated !== void 0 && !Xr(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function iy(e) {
  return Math.max(0, e - 1);
}
function Ri(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), i = [...new Set(n)].filter((a) => !r.has(a) && !s.has(a)).slice(0, iy(e.length));
  return [...e, ...i];
}
async function ay(e, t = Sn, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new L([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [te], authors: [t], "#d": [La], limit: 3 }, n)).outcomes.flatMap((l) => l.events);
  } finally {
    r.closeAll();
  }
  let i = null;
  for (const a of s) {
    const l = Kr(a, t, o);
    l && (!i || l.version > i.list.version) && (i = { event: a, list: l });
  }
  return i;
}
const qa = "bitlogin:bootstrap-relays:v1";
async function Wa(e, t = Sn) {
  if (!t)
    return null;
  try {
    const o = await e.get(qa);
    return o ? Kr(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function Jn(e) {
  return {
    vaultRelays: Ri(Ga, e, "vault"),
    discoveryRelays: Ri(Va, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function cy(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? Sn : t.maintainerPubkeyHex, n = await Wa(e, o);
  if (!o)
    return Jn(null);
  const r = Jn(n), s = n?.version ?? -1;
  try {
    let i = await ay(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!i) {
      const a = await ly(t.httpsFallbackUrls ?? ry, o, s), l = a ? Kr(a, o, s) : null;
      a && l && (i = { event: a, list: l });
    }
    return i ? (await e.set(qa, JSON.stringify(i.event)), Jn(i.list)) : r;
  } catch {
    return r;
  }
}
async function ly(e, t = Sn, o = -1) {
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
      if (M(a) && Kr(a, t, o))
        return a;
    } catch {
    }
  return null;
}
function S(...e) {
  for (const t of e)
    t && t.fill(0);
}
const ys = /^[0-9a-f]{64}$/u, uy = 8, dy = 4096, yy = 256, fy = 512;
class wt extends Error {
  name = "BunkerUriParseError";
}
class hy extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class py extends Error {
  name = "Nip46ErrorResponse";
}
function wy(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function gy(e) {
  if (e.length > dy)
    throw new wt("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new wt("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new wt("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!ys.test(o))
    throw new wt("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= fy))
  ].slice(0, uy);
  if (n.length === 0)
    throw new wt("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > yy)
    throw new wt("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function vy(e) {
  if (!ys.test(e.clientPubkey))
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
const my = 12e4;
class Ti {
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
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = P(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = it(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? my, this.conns = t.pointer.relayUrls.map((o) => new Ut(o, { authPrivateKey: t.clientSecretKey }));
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
        kinds: [jn],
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
      o = JSON.parse(es(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = wy(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new py(o.error));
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
    const n = st(ee(8)), r = go(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], i = fe({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: jn,
      tags: s,
      content: r
    }, this.clientSecretKey), a = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new hy(t, this.requestTimeoutMs));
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
    if (!ys.test(t))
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
    if (!M(r))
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
      const t = st(ee(8)), o = go(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return fe({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: jn,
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
    this.pending.clear(), S(this.clientSecretKey), S(this.conversationKey);
  }
}
async function by(e) {
  const t = P(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new Ut(s, { authPrivateKey: e.clientSecretKey })), r = () => {
    for (const s of n)
      s.close();
  };
  return new Promise((s, i) => {
    let a = !1;
    const l = () => c(new Error("The signer-connection attempt was cancelled.")), c = (p) => {
      a || (a = !0, clearTimeout(d), e.signal?.removeEventListener("abort", l), r(), p instanceof Error ? i(p) : s(p));
    }, d = setTimeout(() => c(new Error(`No signer connected within ${Math.round(o / 1e3)}s. Scan or paste the connection code in your signer app, then try again.`)), o);
    if (e.signal?.aborted) {
      l();
      return;
    }
    e.signal?.addEventListener("abort", l, { once: !0 });
    const y = { kinds: [jn], "#p": [t] }, f = (p) => {
      let w, g = null;
      try {
        g = it(e.clientSecretKey, p.pubkey), w = JSON.parse(es(g, p.content));
      } catch {
        return;
      } finally {
        g && S(g);
      }
      w.result === e.secret && c({ signerPubkey: p.pubkey });
    };
    Promise.allSettled(n.map((p) => p.subscribeLive(y, f))).then((p) => {
      p.some((w) => w.status === "fulfilled") || c(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
function fs() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function ja(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return fs().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function Ja(e, t, o) {
  const n = Ul(), r = await ja(e), s = await fs().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function Ha(e, t, o, n) {
  const r = await ja(e);
  try {
    const s = await fs().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const Ya = `abandon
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
function ky(e, t, o, n) {
  Fl(e);
  const r = Gl({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: i, asyncTick: a } = r;
  if (Jr(s), Jr(i), Jr(a), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const l = ti(t), c = ti(o), d = new Uint8Array(i), y = Ea.create(e, l), f = y._cloneInto().update(c);
  return { c: s, dkLen: i, asyncTick: a, DK: d, PRF: y, PRFSalt: f };
}
function Ey(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), Vl(r), o;
}
async function _y(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: i, DK: a, PRF: l, PRFSalt: c } = ky(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = $l(y), p = new Uint8Array(l.outputLen);
  for (let w = 1, g = 0; g < s; w++, g += l.outputLen) {
    const m = a.subarray(g, g + l.outputLen);
    f.setInt32(0, w, !1), (d = c._cloneInto(d)).update(y).digestInto(p), m.set(p.subarray(0, m.length)), await Bl(r - 1, i, () => {
      l._cloneInto(d).update(p).digestInto(p);
      for (let v = 0; v < m.length; v++)
        m[v] ^= p[v];
    });
  }
  return Ey(l, c, a, d, p);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const Sy = (e) => e[0] === "あいこくしん";
function za(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function Qa(e) {
  const t = za(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function Xa(e) {
  Wl(e, 16, 20, 24, 28, 32);
}
const Py = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([ts(e)[0] >> t << t]);
};
function Za(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), On.chain(On.checksum(1, Py), On.radix2(11, !0), On.alphabet(e));
}
function Ay(e, t) {
  const { words: o } = Qa(e), n = Za(t).decode(o);
  return Xa(n), n;
}
function Ky(e, t) {
  return Xa(e), Za(t).encode(e).join(Sy(t) ? "　" : " ");
}
function Ry(e, t) {
  try {
    Ay(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const Ty = (e) => za("mnemonic" + e);
function Ny(e, t = "") {
  return _y(ql, Qa(e).nfkd, Ty(t), { c: 2048, dkLen: 64 });
}
function ec(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return Ky(e, Ya);
}
function Pn(e) {
  try {
    return Ry(ar(e), Ya);
  } catch {
    return !1;
  }
}
function ar(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function Rr(e) {
  return Ny(ar(e), "");
}
const Hn = [1024, 2048, 4096], ot = 4;
function Cy(e) {
  const t = ot + e.length, o = Hn.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${Hn[Hn.length - 1]} bytes minus ${ot}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, ot), n;
}
function Oy(e) {
  if (!Hn.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - ot)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(ot, ot + o), r = e.slice(ot + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function My(e) {
  const t = jl(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function Dy(e) {
  return ie(My(e));
}
const He = 16, Iy = 283;
function Ly(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function hs(e) {
  return e << 1 ^ Iy & -(e >> 7);
}
function _t(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = hs(e);
  return o;
}
const Ko = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= hs(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return ln(e), t;
})(), xy = /* @__PURE__ */ Ko.map((e, t) => Ko.indexOf(t)), Uy = (e) => e << 24 | e >>> 8, Zr = (e) => e << 8 | e >>> 24;
function tc(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((c, d) => t(e[d])), n = o.map(Zr), r = n.map(Zr), s = r.map(Zr), i = new Uint32Array(256 * 256), a = new Uint32Array(256 * 256), l = new Uint16Array(256 * 256);
  for (let c = 0; c < 256; c++)
    for (let d = 0; d < 256; d++) {
      const y = c * 256 + d;
      i[y] = o[c] ^ n[d], a[y] = r[c] ^ s[d], l[y] = e[c] << 8 | e[d];
    }
  return { sbox: e, sbox2: l, T0: o, T1: n, T2: r, T3: s, T01: i, T23: a };
}
const ps = /* @__PURE__ */ tc(Ko, (e) => _t(e, 3) << 24 | e << 16 | e << 8 | _t(e, 2)), nc = /* @__PURE__ */ tc(xy, (e) => _t(e, 11) << 24 | _t(e, 13) << 16 | _t(e, 9) << 8 | _t(e, 14)), $y = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = hs(o))
    e[t] = o;
  return e;
})();
function rc(e) {
  ns(e);
  const t = e.length;
  Ly(e);
  const { sbox2: o } = ps, n = [];
  (!Xt || !Zt(e)) && n.push(e = en(e));
  const r = Be(Ve(e)), s = r.length, i = (l) => ke(o, l, l, l, l), a = new Uint32Array(t + 28);
  a.set(r);
  for (let l = s; l < a.length; l++) {
    let c = a[l - 1];
    l % s === 0 ? c = i(Uy(c)) ^ $y[l / s - 1] : s > 6 && l % s === 4 && (c = i(c)), a[l] = a[l - s] ^ c;
  }
  return ln(...n), a;
}
function By(e) {
  const t = rc(e), o = t.slice(), n = t.length, { sbox2: r } = ps, { T0: s, T1: i, T2: a, T3: l } = nc;
  for (let c = 0; c < n; c += 4)
    for (let d = 0; d < 4; d++)
      o[c + d] = t[n - c - 4 + d];
  ln(t);
  for (let c = 4; c < n - 4; c++) {
    const d = o[c], y = ke(r, d, d, d, d);
    o[c] = s[y & 255] ^ i[y >>> 8 & 255] ^ a[y >>> 16 & 255] ^ l[y >>> 24];
  }
  return o;
}
function We(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function ke(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function Ni(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = ps;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ We(i, a, t, o, n, r), m = e[l++] ^ We(i, a, o, n, r, t), v = e[l++] ^ We(i, a, n, r, t, o), k = e[l++] ^ We(i, a, r, t, o, n);
    t = g, o = m, n = v, r = k;
  }
  const d = e[l++] ^ ke(s, t, o, n, r), y = e[l++] ^ ke(s, o, n, r, t), f = e[l++] ^ ke(s, n, r, t, o), p = e[l++] ^ ke(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: p };
}
function Fy(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = nc;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ We(i, a, t, r, n, o), m = e[l++] ^ We(i, a, o, t, r, n), v = e[l++] ^ We(i, a, n, o, t, r), k = e[l++] ^ We(i, a, r, n, o, t);
    t = g, o = m, n = v, r = k;
  }
  const d = e[l++] ^ ke(s, t, r, n, o), y = e[l++] ^ ke(s, o, t, r, n), f = e[l++] ^ ke(s, n, o, t, r), p = e[l++] ^ ke(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: p };
}
function Gy(e) {
  if (ns(e), e.length % He !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + He);
}
function Vy(e, t, o) {
  ns(e);
  let n = e.length;
  const r = n % He;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let a = He - r;
    a || (a = He), n = n + a;
  }
  o = _a(n, o), Sa(e, o), (!Xt || !Zt(e)) && (e = en(e));
  const s = Ve(e);
  Be(s);
  const i = Ve(o);
  return { b: s, o: i, out: o };
}
function qy(e, t) {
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
function Wy(e) {
  const t = new Uint8Array(16), o = Ve(t);
  t.set(e);
  const n = He - e.length;
  for (let r = He - n; r < He; r++)
    t[r] = n;
  return o;
}
const oc = /* @__PURE__ */ Jl({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, i) {
      const a = rc(t), { b: l, o: c, out: d } = Vy(s, r, i);
      let y = o;
      const f = [a];
      (!Xt || !Zt(y)) && f.push(y = en(y));
      const p = Ve(y);
      Be(p);
      let w = p[0], g = p[1], m = p[2], v = p[3], k = 0;
      for (; k + 4 <= l.length; )
        w ^= l[k + 0], g ^= l[k + 1], m ^= l[k + 2], v ^= l[k + 3], { s0: w, s1: g, s2: m, s3: v } = Ni(a, w, g, m, v), c[k++] = w, c[k++] = g, c[k++] = m, c[k++] = v;
      if (r) {
        const _ = Wy(s.subarray(k * 4));
        Be(_), w ^= _[0], g ^= _[1], m ^= _[2], v ^= _[3], { s0: w, s1: g, s2: m, s3: v } = Ni(a, w, g, m, v), c[k++] = w, c[k++] = g, c[k++] = m, c[k++] = v;
      }
      return Be(c), ln(...f), d;
    },
    decrypt(s, i) {
      Gy(s);
      const a = By(t);
      let l = o;
      const c = [a];
      (!Xt || !Zt(l)) && c.push(l = en(l));
      const d = Ve(l);
      Be(d), i = _a(s.length, i), Sa(s, i), (!Xt || !Zt(s)) && c.push(s = en(s));
      const y = Ve(s), f = Ve(i);
      Be(y);
      let p = d[0], w = d[1], g = d[2], m = d[3];
      for (let v = 0; v + 4 <= y.length; ) {
        const k = p, _ = w, b = g, K = m;
        p = y[v + 0], w = y[v + 1], g = y[v + 2], m = y[v + 3];
        const { s0: D, s1: N, s2: C, s3: O } = Fy(a, p, w, g, m);
        f[v++] = D ^ k, f[v++] = N ^ _, f[v++] = C ^ b, f[v++] = O ^ K;
      }
      return Be(f), ln(...c), qy(i, r);
    }
  };
});
function sc(e, t) {
  const o = br(new Uint8Array([2]), nr(t));
  return Hl.getSharedSecret(e, o, !0).slice(1, 33);
}
function jy(e, t, o) {
  return Jy(e, t, o, ee(16));
}
function Jy(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = sc(e, t), s = oc(r, n).encrypt(ie(o));
  return `${tr.encode(s)}?iv=${tr.encode(n)}`;
}
function Hy(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = tr.decode(o.slice(0, n)), s = tr.decode(o.slice(n + 4)), i = sc(e, t), a = oc(i, s).decrypt(r);
  return rs(a);
}
class lt extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class Ci extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class Re extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class ic extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class je extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class ac extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function Yy(e) {
  return ts(br(ie("bitlogin/password-salt/v1"), new Uint8Array([0]), ie(e))).slice(0, 16);
}
async function hn(e, t) {
  const o = Yy(t), n = wd(e), r = await cs(n, o), s = dt(yt("bitlogin/password-root/v1"), r), i = kr(s, "bitlogin/password-locator-signing/v1"), a = Ze(s, "bitlogin/password-capsule-encryption/v1", 32);
  return S(n, r, s), { locatorPrivateKey: i.scalar, capsuleKey: a };
}
function Tr(e) {
  const t = dt(yt("bitlogin/recovery-root/v1"), e), o = kr(t, "bitlogin/everyday-identity/v1");
  return S(t), o.scalar;
}
function ws(e) {
  const t = dt(yt("bitlogin/recovery-root/v1"), e), o = kr(t, "bitlogin/recovery-signing/v1"), n = Ze(t, "bitlogin/recovery-capsule-encryption/v1", 32);
  return S(t), { recoveryPrivateKey: o.scalar, capsuleKey: n };
}
function pn(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const zy = { generation: -1, recoveryGeneration: -1 };
function gs(e) {
  return `bitlogin:hwm:${e}`;
}
async function vs(e, t) {
  const o = await e.get(gs(t));
  return o ? JSON.parse(o) : zy;
}
async function cc(e, t, o) {
  const n = await vs(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(gs(t), JSON.stringify(r)), r;
}
async function Qy(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(gs(t), JSON.stringify(o));
}
function Xy(e, t, o) {
  return fe({ pubkey: P(e), created_at: o, kind: sr, tags: [], content: JSON.stringify(t) }, e);
}
function Zy(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return fe({ pubkey: P(e), created_at: o, kind: fn, tags: n, content: "" }, e);
}
function ef(e, t, o) {
  return fe({
    pubkey: P(e),
    created_at: o,
    kind: as,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function tf(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function nf(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function rf(e) {
  const t = P(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new L(n), [s, i, a] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [sr] }),
    r.queryQuorum({ authors: [t], kinds: [fn] }),
    r.queryQuorum({ authors: [t], kinds: [as] })
  ]);
  r.closeAll();
  const l = s.outcomes.some((m) => m.events.length > 0), c = i.outcomes.some((m) => m.events.length > 0), d = a.outcomes.some((m) => m.events.length > 0), y = new L(n);
  let f = null, p = null, w = null;
  const g = [];
  if (!l && (e.name || e.about || e.picture)) {
    const m = Xy(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    g.push(y.publishAll(m).then((v) => void (f = v)));
  }
  if (!c) {
    const m = Zy(e.everydayPrivateKey, e.generalRelays.map((v) => ({ url: v, read: !0, write: !0 })), o);
    g.push(y.publishAll(m).then((v) => void (p = v)));
  }
  if (!d) {
    const m = ef(e.everydayPrivateKey, e.dmRelays, o);
    g.push(y.publishAll(m).then((v) => void (w = v)));
  }
  return await Promise.all(g), y.closeAll(), {
    profilePublished: f !== null && se(f) > 0,
    relayListAcknowledgedCount: p !== null ? se(p) : 0,
    dmRelayListAcknowledgedCount: w !== null ? se(w) : 0,
    profileSkippedExisting: l,
    relayListSkippedExisting: c,
    dmRelayListSkippedExisting: d
  };
}
async function ut(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = await e.publishAll(t, o.timeoutMs), i = se(s), l = (await e.queryQuorum({ kinds: [te], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((c) => c.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: i,
    readbackVerifiedCount: l,
    success: i >= n && l >= r
  };
}
function lc(e) {
  return ie(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function uc(e) {
  return ie(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function ms(e, t, o) {
  const n = Dy(e), r = Cy(n), s = await Ja(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: W(s.nonce),
    ciphertext: W(s.ciphertext)
  };
}
async function bs(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = z(e.nonce), r = z(e.ciphertext), s = await Ha(t, n, r, o), i = Oy(s);
  return JSON.parse(rs(i));
}
class ks extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const of = 1e6, sf = /^[0-9a-f]{64}$/u;
function G(e, t) {
  if (!e)
    throw new ks(t);
}
function cr(e) {
  return typeof e == "string" && sf.test(e);
}
function dc(e) {
  G(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    G(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), G(En(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function yc(e) {
  G(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = z(e);
  } catch {
    throw new ks("account_id is not valid base64url (§12.4.2).");
  }
  G(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function fc(e, t) {
  G(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = z(e);
  G(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), G(os(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), G(cr(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = P(o);
  G(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function lr(e, t) {
  G(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = z(t);
  } catch {
    throw new ks(`${e} is not valid base64url (§CV5.2).`);
  }
  G(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function af(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (G(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), lr("connection_vault_root", t), lr("vault_sudo_key", o));
}
function cf(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (G(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), lr("connection_vault_root", t), o !== void 0 && lr("vault_sudo_key", o));
}
function hc(e, t) {
  G(Number.isInteger(e) && e >= 0 && e <= of, `${t} is out of supported bounds (§12.4.8).`);
}
function lf(e) {
  G(e.schema === Pr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), yc(e.account_id), hc(e.generation, "generation"), fc(e.operational_private_key, e.operational_public_key), G(cr(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), dc(e.vault_relay_hints), cf(e);
  const t = e.recovery_capsule_event;
  G(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), G(M(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), G(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function uf(e) {
  G(e.schema === Sr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), yc(e.account_id), hc(e.recovery_generation, "recovery_generation"), G(e.previous_recovery_event_id === null || cr(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), fc(e.operational_private_key, e.operational_public_key), G(cr(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), dc(e.vault_relay_hints), af(e);
}
function df(e) {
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
async function Es(e) {
  const t = P(e.locatorPrivateKey), o = await ms(e.payload, e.capsuleKey, lc(t));
  return fe({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: te,
    tags: [["d", xt]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function yf(e) {
  const t = P(e.oldLocatorPrivateKey);
  return fe({
    pubkey: t,
    created_at: e.createdAt,
    kind: te,
    tags: [["d", xt]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function ff(e, t) {
  if (!M(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await bs(o, t, lc(e.pubkey));
  return lf(n), n;
}
async function _s(e) {
  const t = P(e.recoveryPrivateKey), o = await ms(e.payload, e.capsuleKey, uc(t));
  return fe({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: te,
    tags: [["d", _n]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function pc(e, t) {
  if (!M(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await bs(o, t, uc(e.pubkey));
  return uf(n), n;
}
function hf(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function eo(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === te && Ye(r, "d") === o && M(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function wc(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [te], authors: [t], "#d": [o], limit: 5 }, r), i = s.outcomes.flatMap((f) => f.events), a = eo(i, t, o), l = [];
  for (const f of a)
    try {
      const p = await n(f);
      l.push({ event: f, payload: p });
    } catch (p) {
      l.push({ event: f, payload: null, error: p.message });
    }
  const c = l.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: eo(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: l,
    best: c,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: hf(f), held: eo(f.events, t, o).length }))
  };
}
async function Rt(e, t, o, n = 8e3) {
  return wc(e, t, xt, (r) => ff(r, o), n);
}
async function Ro(e, t, o, n = 8e3) {
  return wc(e, t, _n, (r) => pc(r, o), n);
}
function pf(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : df(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const wf = 5e3;
async function gc(e, t, o, n = wf) {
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
    throw new Ci("slow");
  const c = a.relays.filter((d) => d.state !== "answered").length;
  if (c > 0)
    throw new Ci("unreached", c);
  return { ...a, quorumMet: !0 };
}
async function gf(e, t, o) {
  const n = Ye(t, "d") ?? "", r = new L(e);
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), i = [], a = /* @__PURE__ */ new Map();
    for (const l of s.outcomes) {
      const c = l.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && Ye(d, "d") === n);
      l.responded ? c.some((d) => d.id !== t.id) ? a.set(l.relayUrl, "held back: it holds another record at this address") : i.push(l.relayUrl) : a.set(l.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: i, heldBack: a };
  } finally {
    r.closeAll();
  }
}
async function Oi(e) {
  const t = [...new Set(e.relayUrls)], o = async (c, d = t) => {
    if (d.length === 0)
      return /* @__PURE__ */ new Map();
    const y = new L(d);
    try {
      const f = await y.publishAll(c, e.timeoutMs);
      return new Map(f.map((p) => [
        p.relayUrl,
        { ok: p.result.ok, message: p.result.message ?? "" }
      ]));
    } finally {
      y.closeAll();
    }
  }, n = await gf(t, e.credentialEvent, e.timeoutMs), [r, s] = await Promise.all([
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
function vf(e) {
  const t = Ye(e, "d");
  if (e.kind !== te || t === void 0 || !M(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function mf(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === te && Ye(s, "d") === o.dTag && M(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function Mi(e, t, o) {
  const n = vf(t), r = new L(e);
  try {
    const s = await r.queryQuorum({
      kinds: [te],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((i) => [
      i.relayUrl,
      i.responded ? { status: mf(i.events, t, n) } : { status: "unreachable", error: i.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function bf(e) {
  const t = [...new Set(e.relayUrls)], [o, n] = await Promise.all([
    Mi(t, e.credentialEvent, e.timeoutMs),
    Mi(t, e.recoveryEvent, e.timeoutMs)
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
const Ss = gd.id, Tt = "aes-256-gcm-v1", Nt = "bitlogin-bip39-hkdf-v1", vc = "bitlogin-recovery-hkdf-v1", kf = 4, Ef = 64;
function Ct(e) {
  return [...new Set(e)].filter((t) => t.length <= Ef).slice(0, kf);
}
function Ot(e) {
  return e ? { everyday_derivation: vc } : {};
}
function mc(e) {
  return e.protocol?.everyday_derivation === vc;
}
const _f = 5e3;
async function Ps(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((s) => s.state === "answered").map((s) => s.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = o.relays.filter((s) => s.state === "slow").map((s) => s.relayUrl);
  if (r.length > 0) {
    const s = await e.read(r, e.slowWaitMs ?? _f);
    if (s.candidates.length > 0)
      return { state: "taken", result: s, answeredUrls: [...n, ...s.relays.filter((i) => i.state === "answered").map((i) => i.relayUrl)] };
    if (s.relays.some((i) => i.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const As = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function bc(e) {
  const t = Ar(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await hn(e.password, t);
  try {
    const s = P(n), i = await Ps({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (k, _) => {
        const b = new L(k, { authPrivateKey: n });
        try {
          return await Rt(b, s, r, _);
        } finally {
          b.closeAll();
        }
      }
    });
    if (i.state === "taken")
      throw new ic();
    if (i.state === "unchecked")
      throw new Re(`Couldn't check that this login name and password are free: ${As[i.why]}. Nothing was registered. Try again in a moment.`);
    const a = i.writeUrls, l = e.everydayPrivateKey !== void 0;
    if (l && !os(e.everydayPrivateKey))
      throw new Re("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (l || !Pn(ar(e.recoveryPhrase))))
      throw new Re("That recovery phrase can't make this account.");
    const c = e.recoveryPhrase !== void 0 ? ar(e.recoveryPhrase) : ec(ba()), d = await Rr(c);
    let y, f, p;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = ws(d)), p = l ? e.everydayPrivateKey : Tr(d);
    } finally {
      S(d);
    }
    const w = !l, g = ee(32), m = ee(32);
    let v = !1;
    try {
      const k = P(y), _ = P(p), b = W(ka()), K = {
        schema: Sr,
        account_id: b,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: W(p),
        operational_public_key: _,
        recovery_public_key: k,
        connection_vault_root: W(g),
        vault_sudo_key: W(m),
        created_at: o,
        vault_relay_hints: Ct(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: Tt,
          recovery_derivation: Nt,
          ...Ot(w)
        }
      }, D = await _s({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: K
      }), N = new L(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let C;
      try {
        C = await ut(N, D, {
          dTag: _n,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        N.closeAll();
      }
      if (!C.success)
        throw new Re("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const O = {
        schema: Pr,
        account_id: b,
        generation: 0,
        operational_private_key: W(p),
        operational_public_key: _,
        recovery_public_key: k,
        recovery_capsule_event: D,
        connection_vault_root: W(g),
        created_at: o,
        vault_relay_hints: Ct(e.vaultRelayUrls),
        protocol: {
          password_kdf: Ss,
          capsule_encryption: Tt,
          recovery_derivation: Nt,
          ...Ot(w)
        }
      }, B = await Es({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: O
      }), J = new L(a, {
        authPrivateKey: n
      });
      let Me;
      try {
        Me = await ut(J, B, {
          dTag: xt,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        J.closeAll();
      }
      if (!Me.success)
        throw new Re("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return v = !0, {
        normalizedLoginName: t,
        recoveryPhrase: c,
        everydayPrivateKey: p,
        everydayPublicKey: _,
        recoveryPublicKey: k,
        locatorPublicKey: s,
        accountId: b,
        imported: l,
        everydayKeyDerived: w,
        connectionVaultRoot: g,
        vaultSudoKey: m,
        credentialEvent: B,
        recoveryEvent: D,
        credentialPublish: Me,
        recoveryPublish: C
      };
    } finally {
      S(y, f), v || (l || S(p), S(g, m));
    }
  } finally {
    S(n, r);
  }
}
async function Sf(e) {
  const { nsecOrHex: t, ...o } = e, n = kc(t);
  return bc({ ...o, everydayPrivateKey: n });
}
function kc(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = Yl(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = nr(t.toLowerCase());
  else
    throw new Re("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!os(o))
    throw new Re("The provided key is not a valid secp256k1 private key.");
  return o;
}
class Ks {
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
async function Pf(e) {
  const t = Ar(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await hn(e.password, t), r = P(o), s = new L(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const i = await gc(async (p, w) => {
      if (p.length === e.vaultRelayUrls.length)
        return Rt(s, r, n, w);
      const g = new L(p, { authPrivateKey: o });
      try {
        return await Rt(g, r, n, w);
      } finally {
        g.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!i.quorumMet)
      throw new lt("quorum-not-met");
    if (!i.best)
      throw new lt(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const a = i.best.payload, l = e.store ?? new Ks(), c = await vs(l, a.operational_public_key), d = a.generation < c.generation;
    if (d && !e.acknowledgeRollback)
      throw new ac(c.generation, a.generation);
    const y = d ? `This device previously saw credential generation ${c.generation}, but the accepted capsule is generation ${a.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await cc(l, a.operational_public_key, {
      generation: a.generation
    });
    const f = i.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: z(a.operational_private_key),
      everydayPublicKey: a.operational_public_key,
      recoveryPublicKey: a.recovery_public_key,
      accountId: a.account_id,
      generation: a.generation,
      everydayKeyDerived: mc(a),
      credentialEvent: i.best.event,
      recoveryCapsuleEvent: a.recovery_capsule_event,
      connectionVaultRoot: a.connection_vault_root ? z(a.connection_vault_root) : void 0,
      rollbackWarning: y,
      relayDisagreementWarning: f
    };
  } finally {
    s.closeAll();
  }
}
function Di(e) {
  return e.filter((t) => M(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function Af(e) {
  if (!Pn(e.phrase))
    throw new je("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Rr(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = ws(t), r = Tr(t), s = P(r);
  S(t, r);
  const i = P(o), a = new L(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let l;
  try {
    const g = async (m, v) => {
      if (m.length === e.vaultRelayUrls.length)
        return Ro(a, i, n, v);
      const k = new L(m, { authPrivateKey: o });
      try {
        return await Ro(k, i, n, v);
      } finally {
        k.closeAll();
      }
    };
    l = e.offlineRecoveryCapsuleEvents?.length ? await g(e.vaultRelayUrls, e.timeoutMs) : await gc(g, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    a.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const g = [];
    for (const _ of e.offlineRecoveryCapsuleEvents)
      if (M(_))
        try {
          g.push({
            event: _,
            payload: await pc(_, n)
          });
        } catch (b) {
          g.push({
            event: _,
            payload: null,
            error: b.message
          });
        }
    const m = /* @__PURE__ */ new Map();
    for (const _ of [...l.candidates, ...g])
      m.set(_.event.id, _);
    const v = [...m.values()].sort((_, b) => b.event.created_at - _.event.created_at), k = v.find((_) => _.payload !== null) ?? null;
    l = {
      ...l,
      candidates: v,
      best: k,
      quorumMet: l.quorumMet || k !== null
    };
  }
  if (!l.quorumMet)
    throw new lt("quorum-not-met");
  if (!l.best)
    throw new lt(l.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const c = l.best.payload, d = pf(l.candidates), y = z(c.operational_private_key), f = c.operational_public_key, { generalRelays: p, dmRelays: w } = await Ec(f, [...e.discoveryRelayUrls, ...c.vault_relay_hints], e.timeoutMs);
  return {
    everydayPrivateKey: y,
    everydayPublicKey: f,
    recoveryPrivateKey: o,
    recoveryPublicKey: i,
    recoveryCapsuleKey: n,
    accountId: c.account_id,
    currentRecoveryEvent: l.best.event,
    currentRecoveryPayload: c,
    generalRelays: p,
    dmRelays: w,
    chainWarning: d.consistent ? void 0 : d.warning,
    everydayKeyDerived: f === s
  };
}
async function Ec(e, t, o) {
  const n = new L([...new Set(t)]);
  let r = [], s = [];
  try {
    const i = await n.queryQuorum({ kinds: [fn], authors: [e], limit: 5 }, o), a = Di(i.outcomes.flatMap((d) => d.events));
    a && (r = tf(a));
    const l = await n.queryQuorum({ kinds: [as], authors: [e], limit: 5 }, o), c = Di(l.outcomes.flatMap((d) => d.events));
    c && (s = nf(c));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function _c(e) {
  if (!Pn(e))
    throw new je("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Rr(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = ws(t), r = Tr(t);
    return {
      recoveryPrivateKey: o,
      recoveryPublicKey: P(o),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: P(r)
    };
  } finally {
    S(t);
  }
}
async function Sc(e, t, o) {
  const n = new L(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await Ro(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new lt("quorum-not-met");
  if (r.best)
    throw new je("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function Kf(e) {
  const t = await _c(e.phrase);
  try {
    await Sc(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new L([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [sr, fn],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && M(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === sr),
        relayListFound: r.some((s) => s.kind === fn)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    S(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function Rf(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await _c(e.phrase);
  let n = !1;
  try {
    const r = await Sc(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: Sr,
      account_id: W(ka()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: W(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: W(ee(32)),
      vault_sudo_key: W(ee(32)),
      created_at: r === null ? t : pn(r, t),
      vault_relay_hints: Ct(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Tt,
        recovery_derivation: Nt,
        ...Ot(!0)
      }
    }, i = await _s({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), a = new L(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let l;
    try {
      l = await ut(a, i, {
        dTag: _n,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      a.closeAll();
    }
    if (!l.success)
      throw new je("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: c, dmRelays: d } = await Ec(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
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
    n || S(o.recoveryPrivateKey, o.capsuleKey, o.everydayPrivateKey);
  }
}
async function Tf(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Ar(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: i, capsuleKey: a } = await hn(e.newPassword, o);
  try {
    const l = P(i), c = await Ps({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (b, K) => {
        const D = new L(b, { authPrivateKey: i });
        try {
          return await Rt(D, l, a, K);
        } finally {
          D.closeAll();
        }
      }
    });
    if (c.state === "unchecked")
      throw new je(`Couldn't check that this login name and password are free: ${As[c.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (c.state === "taken") {
      const b = c.result.best?.payload ?? null;
      if (!(b !== null && b.account_id === n.accountId && b.operational_public_key === n.everydayPublicKey && b.recovery_public_key === n.recoveryPublicKey && b.generation === 0 && b.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new je("Another account is already registered with that login name and password. Pick a different one.");
      d = c.answeredUrls;
    } else
      d = c.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: Sr,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: W(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: pn(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: Ct(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Tt,
        recovery_derivation: Nt,
        ...Ot(n.everydayKeyDerived)
      }
    }, p = await _s({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), w = new L(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let g;
    try {
      g = await ut(w, p, {
        dTag: _n,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      w.closeAll();
    }
    if (!g.success)
      throw new je("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = p, n.currentRecoveryPayload = f;
    const m = {
      schema: Pr,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: W(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: p,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: c.state === "taken" && c.result.best ? pn(c.result.best.event.created_at, t) : t,
      vault_relay_hints: Ct(e.vaultRelayUrls),
      protocol: {
        password_kdf: Ss,
        capsule_encryption: Tt,
        recovery_derivation: Nt,
        ...Ot(n.everydayKeyDerived)
      }
    }, v = await Es({
      locatorPrivateKey: i,
      capsuleKey: a,
      payload: m
    }), k = new L(d, {
      authPrivateKey: i
    });
    let _;
    try {
      _ = await ut(k, v, {
        dTag: xt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      k.closeAll();
    }
    if (!_.success)
      throw new je("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await Qy(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: o,
      locatorPublicKey: l,
      credentialEvent: v,
      refreshedRecoveryEvent: p,
      credentialPublish: _,
      recoveryPublish: g
    };
  } finally {
    S(i, a);
  }
}
async function Nf(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Ar(e.loginName), n = await hn(e.oldPassword, o), r = P(n.locatorPrivateKey), s = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let i;
  try {
    i = await Rt(s, r, n.capsuleKey, e.timeoutMs);
  } finally {
    s.closeAll();
  }
  if (!i.quorumMet)
    throw new lt("quorum-not-met");
  if (!i.best)
    throw new lt(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const a = i.best.payload, l = i.best.event, c = e.store ?? new Ks(), d = await vs(c, a.operational_public_key);
  if (a.generation < d.generation && !e.acknowledgeRollback)
    throw new ac(d.generation, a.generation);
  const y = await hn(e.newPassword, o), f = P(y.locatorPrivateKey), p = await Ps({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async (O, B) => {
      const J = new L(O, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await Rt(J, f, y.capsuleKey, B);
      } finally {
        J.closeAll();
      }
    }
  });
  if (p.state === "taken")
    throw new ic("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (p.state === "unchecked")
    throw new Re(`Couldn't check that the new password is free under this login name: ${As[p.why]}. Your password wasn't changed. Try again in a moment.`);
  const w = p.writeUrls, g = a.generation + 1, m = {
    schema: Pr,
    account_id: a.account_id,
    generation: g,
    operational_private_key: a.operational_private_key,
    operational_public_key: a.operational_public_key,
    recovery_public_key: a.recovery_public_key,
    recovery_capsule_event: a.recovery_capsule_event,
    // Carry only the session root. A legacy credential may contain the sudo
    // key, but rotation deliberately scrubs it; personal-tier access remains
    // phrase-gated through the recovery capsule.
    ...a.connection_vault_root !== void 0 ? { connection_vault_root: a.connection_vault_root } : {},
    created_at: t,
    vault_relay_hints: Ct(e.vaultRelayUrls),
    protocol: {
      password_kdf: Ss,
      capsule_encryption: Tt,
      recovery_derivation: Nt,
      ...Ot(mc(a))
    }
  }, v = await Es({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: m
  }), k = new L(w, {
    authPrivateKey: y.locatorPrivateKey
  }), _ = await ut(k, v, {
    dTag: xt,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (k.closeAll(), !_.success)
    throw new Re("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const b = yf({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: pn(l.created_at, t)
  }), K = Fa({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: l.id,
    deletedEventKind: te,
    createdAt: t
  }), D = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [N, C] = await Promise.all([
    D.publishAll(b, e.timeoutMs),
    D.publishAll(K, e.timeoutMs)
  ]);
  return D.closeAll(), await cc(c, a.operational_public_key, {
    generation: g
  }), {
    normalizedLoginName: o,
    oldLocatorPublicKey: r,
    newLocatorPublicKey: f,
    newGeneration: g,
    recoveryPublicKey: a.recovery_public_key,
    recoveryCapsuleEvent: a.recovery_capsule_event,
    newCredentialEvent: v,
    tombstoneEvent: b,
    deletionRequestEvent: K,
    newCredentialPublish: _,
    tombstoneAcknowledgedCount: se(N),
    deletionAcknowledgedCount: se(C)
  };
}
const Cf = "bitlogin/connection-vault-root/v1", Of = "bitlogin/connection-vault-signing/v1", Mf = "bitlogin/connection-record-encryption/v1", Df = "bitlogin/connection-vault-personal/v1", To = "bitlogin:connection:";
function If(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return dt(yt(Cf), e);
}
function $t(e) {
  return kr(e, Of).scalar;
}
function Pc(e) {
  const t = $t(e);
  try {
    return P(t);
  } finally {
    S(t);
  }
}
function Lf(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return dt(yt(Df), br(e, t));
}
function Ac(e, t) {
  const o = Nr(t);
  return Ze(e, br(ie(Mf), new Uint8Array([0]), o), 32);
}
function xf() {
  return W(ee(16));
}
function Nr(e) {
  const t = z(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function Kc(e) {
  return Nr(e), `${To}${e}`;
}
function Rc(e) {
  if (!e.startsWith(To))
    return null;
  const t = e.slice(To.length);
  try {
    return Nr(t), t;
  } catch {
    return null;
  }
}
class q {
  privateKey;
  publicKeyHex;
  destroyed = !1;
  constructor(t) {
    this.privateKey = t, this.publicKeyHex = P(t);
  }
  assertAlive() {
    if (this.destroyed)
      throw new Error("This signer has been destroyed (session locked or logged out).");
  }
  getPublicKey() {
    return this.assertAlive(), this.publicKeyHex;
  }
  signEvent(t) {
    return this.assertAlive(), fe({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, o) {
    return this.assertAlive(), go(it(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), es(it(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), jy(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), Hy(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    S(this.privateKey), this.destroyed = !0;
  }
}
const Tc = "bitlogin.connection.v1", Nc = "bitlogin.connection.nwc.v1", Ii = 120, Uf = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), $f = /* @__PURE__ */ new Set(["connectable", "personal"]);
class bt extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function Cc(e, t) {
  return ie(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function Oc(e) {
  const t = e, o = (s) => {
    throw new bt(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== Tc && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), $f.has(t.tier) || o("tier must be connectable or personal."), Uf.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > Ii) && o(`label must be a string of at most ${Ii} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function to(e) {
  Oc(e.record);
  const t = $t(e.vaultPrk), o = P(t), n = Kc(e.record.connection_id), r = Ac(e.recordPrk, e.record.connection_id), s = await ms(e.record, r, Cc(o, n));
  return fe({
    pubkey: o,
    created_at: pn(e.previousCreatedAt, e.now),
    kind: te,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function Bf(e, t, o) {
  if (!M(e))
    throw new bt("Connection record event has an invalid id or signature.");
  const n = P($t(t));
  if (e.pubkey !== n)
    throw new bt("Connection record event is not signed by this vault's identity.");
  const r = Ye(e, "d") ?? "", s = Rc(r);
  if (s === null)
    throw new bt("Connection record event has a malformed d tag.");
  const i = JSON.parse(e.content), a = Cc(e.pubkey, r), l = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const c of l) {
    let d;
    try {
      d = await bs(i, Ac(c.prk, s), a);
    } catch {
      continue;
    }
    if (Oc(d), d.connection_id !== s)
      throw new bt("Connection record id does not match its d tag.");
    if (d.tier !== c.tier)
      throw new bt("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: c.tier, event: e };
  }
  return null;
}
function Ff(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const ur = /^[0-9a-f]{64}$/u;
class $e extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function Li(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new $e("Not an NWC URI: it must start with nostr+walletconnect://");
  let o;
  try {
    o = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new $e("The NWC URI is malformed.");
  }
  const n = o.hostname.toLowerCase();
  if (!ur.test(n))
    throw new $e("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let i = null, a = null;
  for (const [l, c] of o.searchParams.entries())
    if (l === "relay") {
      if (!En(c))
        throw new $e("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(c);
    } else if (l === "secret") {
      const d = c.toLowerCase();
      if (!ur.test(d))
        throw new $e("The NWC URI's secret is not a 64-char hex client key.");
      i = d;
    } else l === "lud16" ? a = c : s.push([l, c]);
  if (r.length === 0)
    throw new $e("The NWC URI names no relay.");
  if (i === null)
    throw new $e("The NWC URI carries no secret.");
  return {
    schema: Nc,
    wallet_pubkey: n,
    relays: r,
    secret: i,
    lud16: a,
    extra_params: s
  };
}
function Gf(e) {
  Mc(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function Vf(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function Mc(e) {
  const t = e, o = (n) => {
    throw new $e(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== Nc && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !ur.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !En(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !ur.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const qf = "bitlogin:vault-hwm:v2:", Wf = "bitlogin/vault-hwm-index/v2", Dc = "bitlogin/vault-hwm-encryption/v2", jf = /^[0-9a-f]{64}$/u;
class Je extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function Rs(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && jf.test(t.eventId);
}
function Ic(e, t) {
  Nr(t);
  const o = Ze(e, Wf, 32), n = ie(t);
  try {
    return `${qf}${W(Ea(ts, o, n))}`;
  } finally {
    S(o, n);
  }
}
function Jf(e, t) {
  return `bitlogin:vault-hwm:${Pc(e)}:${t}`;
}
async function Hf(e, t, o) {
  const n = Ze(e, Dc, 32), r = ie(JSON.stringify(o)), s = ie(t);
  try {
    const i = await Ja(n, r, s), a = {
      v: 2,
      nonce: W(i.nonce),
      ciphertext: W(i.ciphertext)
    };
    return JSON.stringify(a);
  } finally {
    S(n, r, s);
  }
}
async function Yf(e, t, o) {
  const n = Ze(e, Dc, 32), r = ie(t);
  let s;
  try {
    const i = JSON.parse(o);
    if (i.v !== 2 || typeof i.nonce != "string" || typeof i.ciphertext != "string")
      throw new Je();
    s = await Ha(n, z(i.nonce), z(i.ciphertext), r);
    const a = JSON.parse(rs(s));
    if (!Rs(a))
      throw new Je();
    return a;
  } catch (i) {
    throw i instanceof Je ? i : new Je();
  } finally {
    S(n, r), s && S(s);
  }
}
async function Lc(e, t, o, n) {
  const r = Ic(t, o);
  await e.set(r, await Hf(t, r, n));
}
async function xc(e, t, o) {
  const n = Ic(t, o), r = await e.get(n);
  if (r !== void 0)
    return Yf(t, n, r);
  const s = Jf(t, o), i = await e.get(s);
  if (i === void 0)
    return null;
  try {
    const a = JSON.parse(i);
    if (!Rs(a))
      throw new Je();
    return await Lc(e, t, o, a), await e.delete(s), a;
  } catch (a) {
    throw a instanceof Je ? a : new Je();
  }
}
async function Uc(e, t, o, n) {
  if (!Rs(n))
    throw new Je();
  const r = await xc(e, t, o);
  r && vo({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await Lc(e, t, o, n);
}
async function zf(e) {
  const t = $t(e.vaultPrk), o = new L(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await ut(o, e.event, {
      dTag: Kc(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), S(t);
  }
  return n.success && await Uc(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const xi = 500;
async function Qf(e) {
  const t = $t(e.vaultPrk), o = P(t), n = new L(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [te], authors: [o], limit: xi }, e.timeoutMs);
  } finally {
    n.closeAll(), S(t);
  }
  const s = r.outcomes.some((c) => c.events.length >= xi), i = /* @__PURE__ */ new Map();
  for (const c of r.outcomes.flatMap((d) => d.events)) {
    if (!M(c) || c.pubkey !== o)
      continue;
    const d = Rc(Ye(c, "d") ?? "");
    if (d === null)
      continue;
    const y = i.get(d);
    (!y || vo(c, y) > 0) && i.set(d, c);
  }
  const a = /* @__PURE__ */ new Map(), l = [];
  for (const [c, d] of i) {
    const y = await xc(e.store, e.vaultPrk, c);
    if (y !== null && vo(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      l.push(c);
      continue;
    }
    a.set(c, d), await Uc(e.store, e.vaultPrk, c, {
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
class Xf {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = If(this.connectionVaultRoot), this.vaultPublicKey = Pc(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = Lf(this.connectionVaultRoot, t), S(t);
  }
  /** Closes the sudo window and wipes the personal-tier key material. */
  endSudo() {
    this.personalPrk && S(this.personalPrk), this.personalPrk = null;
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
    this.endSudo(), S(this.vaultPrk, this.connectionVaultRoot), this.destroyed = !0;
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
      schema: Tc,
      connection_id: xf(),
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
    }, r = await to({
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
    }, i = await to({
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
    const n = o ?? Math.floor(Date.now() / 1e3), r = Ff(t.record, n), s = await to({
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
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : Bf(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return Fa({
      privateKey: $t(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: te,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return zf({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return Qf({ vaultPrk: this.vaultPrk, ...t });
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
const Zf = "bitlogin", nn = "kv", St = "device-keys", eh = 2;
function th() {
  return new Promise((e, t) => {
    const o = indexedDB.open(Zf, eh);
    o.onupgradeneeded = () => {
      const n = o.result;
      n.objectStoreNames.contains(nn) || n.createObjectStore(nn), n.objectStoreNames.contains(St) || n.createObjectStore(St);
    }, o.onsuccess = () => e(o.result), o.onerror = () => t(o.error);
  });
}
class nh {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const t = th().then(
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
    return this.read(nn, t);
  }
  async set(t, o) {
    return this.write(nn, (n) => n.put(o, t));
  }
  async delete(t) {
    return this.write(nn, (o) => o.delete(t));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const o = await this.read(St, t);
    if (o) return o;
    const n = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(St, (r) => r.add(n, t)), n;
    } catch {
      const r = await this.read(St, t);
      if (r) return r;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    return this.write(St, (o) => o.delete(t));
  }
}
const wn = "bitlogin:session-public:v1";
function No(e) {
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
async function rh(e, t) {
  try {
    const o = {
      pubkey: t.pubkey,
      npub: t.npub,
      ...t.name ? { name: t.name } : {}
    };
    await e.set(wn, JSON.stringify(o));
  } catch {
  }
}
async function Wt(e) {
  try {
    await e.delete(wn);
  } catch {
  }
}
const oh = "bitlogin:here:v1:", $c = (e) => oh + e, sh = "bitlogin:session:v1";
async function ih(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get($c(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(sh) === void 0 ? !1 : No(await e.get(wn))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const ah = 400, ch = 1e4;
async function lh(e, t, o = (n) => new Promise((r) => setTimeout(r, n))) {
  let n = ah;
  for (; ; ) {
    const r = await e();
    if (r !== null) return r;
    if (!t() || (await o(n), n = Math.min(n * 2, ch), !t())) return null;
  }
}
const uh = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function dh(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((o) => Array.isArray(o?.proofs) && o.proofs.length > 0)) throw new Error(uh);
  return { keep: t, destroy: [] };
}
function yh(e) {
  let t = 0;
  for (const o of e) for (const n of Array.isArray(o?.proofs) ? o.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function fh(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const An = "bitlogin:session:v1", Ts = "bitlogin:session-device-key:v1";
function Bc(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Fc(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", zt(e), "AES-GCM", !1, [t]);
}
async function Yt(e, t = An) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return Bc(n) ? "locked" : Gc(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function In(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function Ln(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function zt(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function Gc(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function dr(e, t, o, n = An) {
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
    const s = await e.getOrCreateDeviceKey(Ts), i = crypto.getRandomValues(new Uint8Array(12)), a = new TextEncoder().encode(JSON.stringify(r)), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, a), c = {
      v: 2,
      iv: In(i),
      ciphertext: In(new Uint8Array(l))
    };
    if (!o) {
      await e.set(n, JSON.stringify(c));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await Fc(o, "encrypt"), new TextEncoder().encode(JSON.stringify(c))), f = { v: 3, iv: In(d), ciphertext: In(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function Ns(e, t, o = An, n) {
  let r;
  try {
    r = await e.get(o);
  } catch (s) {
    return n?.(Ui(s)), null;
  }
  if (!r) return null;
  try {
    let s = JSON.parse(r);
    if (Bc(s)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: zt(Ln(s.iv)) }, await Fc(t, "decrypt"), zt(Ln(s.ciphertext)));
      s = JSON.parse(new TextDecoder().decode(c));
    }
    if (!Gc(s) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const i = await e.getOrCreateDeviceKey(Ts), a = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: zt(Ln(s.iv)) },
      i,
      zt(Ln(s.ciphertext))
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
    return n?.(Ui(s)), null;
  }
}
function Ui(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const hh = "bitlogin:kept-session:v1:", oe = (e) => hh + e;
async function be(e, t = An) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function $i(e) {
  try {
    await e.delete(An), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(Ts);
  } catch {
  }
}
const ph = 27300, Mt = {
  /** The longest address a picture, or a banner, may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function Bi(e) {
  if (typeof e != "string" || e.length > Mt.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= Mt.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const wh = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function gh(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const o of e.slice(0, Mt.aboutChars * 8).normalize("NFC")) t += wh(o.codePointAt(0)) ? " " : o;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, Mt.aboutChars).join("").trim();
}
function ze(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, o = un(t.name), n = Bi(t.picture), r = Bi(t.banner), s = gh(t.about);
  return !o && !n && !r && !s ? null : { ...o ? { name: o } : {}, ...n ? { picture: n } : {}, ...r ? { banner: r } : {}, ...s ? { about: s } : {} };
}
function vh(e, t) {
  if (!M(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > Mt.contentChars) return null;
  let o;
  try {
    o = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o)) return null;
  const n = o;
  return ze({ name: un(n.display_name) || un(n.displayName) || n.name, picture: n.picture, banner: n.banner, about: n.about });
}
function Fi(e, t) {
  let o = null;
  for (const n of e)
    !M(n) || n.kind !== 0 || n.pubkey !== t || o && n.created_at <= o.at || (o = { at: n.created_at, profile: vh(n, t) });
  return o?.profile ?? null;
}
const mh = /^[0-9a-f]{64}$/u;
function bh(e) {
  const t = dn(e.site);
  if (!t || typeof e.session != "string" || !mh.test(e.session) || e.session === e.identity) return null;
  const o = Math.floor(e.nowSeconds), n = ze(e.profile) ?? {}, r = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(o + Mt.passSec)]
  ];
  return n.name && r.push(["name", n.name]), n.picture && r.push(["picture", n.picture]), n.banner && !e.guest && r.push(["banner", n.banner]), n.about && r.push(["about", n.about]), { kind: ph, created_at: o, tags: r, content: "" };
}
const Co = "bitlogin:kept-accounts:v1", yr = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, kh = /^[0-9a-f]{64}$/u;
function Cs(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !kh.test(t.pubkey)) return null;
  const o = ze({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = tn(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function Eh(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, yr.accounts * 2)) {
    const s = Cs(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, yr.accounts);
}
function Vc(e, t, o, n = {}) {
  const r = e.find((a) => a.pubkey === t), s = Cs({
    pubkey: t,
    at: o,
    name: un(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const i = [s, ...e.filter((a) => a.pubkey !== t)];
  return { list: i.slice(0, yr.accounts), dropped: i.slice(yr.accounts).map((a) => a.pubkey) };
}
function _h(e, t, o) {
  return e.map((n) => n.pubkey === t ? Cs({ ...n, name: un(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const Yn = (e, t) => e.filter((o) => o.pubkey !== t);
async function ue(e) {
  try {
    return Eh(await e.get(Co));
  } catch {
    return [];
  }
}
async function Ge(e, t) {
  try {
    t.length === 0 ? await e.delete(Co) : await e.set(Co, JSON.stringify(t));
  } catch {
  }
}
const Os = "bitlogin:lock:v1", Sh = "bitlogin/lock/device/v1", Ph = ie("bitlogin:lock:device-wrap:v1"), Se = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: 900
}, At = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
};
function qc(e) {
  if (typeof e != "string") return null;
  const t = e.normalize("NFKC"), o = [...t].length;
  return o >= Se.pinMin && o <= Se.pinMax ? ie(t) : null;
}
async function Wc(e, t) {
  const o = ee(12), n = await crypto.subtle.importKey("raw", At(e), "AES-GCM", !1, ["encrypt"]), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: At(o) }, n, At(t));
  return { iv: W(o), wrapped: W(new Uint8Array(r)) };
}
async function jc(e, t) {
  try {
    const o = await crypto.subtle.importKey("raw", At(e), "AES-GCM", !1, ["decrypt"]), n = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: At(z(t.iv)) }, o, At(z(t.wrapped))));
    return n.length === 32 ? n : null;
  } catch {
    return null;
  }
}
const Jc = (e) => Ze(dt(Ph, e), Sh, 32), Gi = (e) => !!e && typeof e == "object" && typeof e.iv == "string" && typeof e.wrapped == "string";
async function Ee(e) {
  let t;
  try {
    t = await e.get(Os);
  } catch {
    return null;
  }
  if (!t) return null;
  try {
    const o = JSON.parse(t);
    return o.v !== 1 || typeof o.tries != "number" || !Number.isInteger(o.tries) || o.tries < 0 || !Gi(o.pin) || typeof o.pin.salt != "string" || o.device !== void 0 && (!Gi(o.device) || typeof o.device.credentialId != "string") ? null : { v: 1, tries: o.tries, pin: o.pin, ...o.device ? { device: o.device } : {} };
  } catch {
    return null;
  }
}
const gn = (e, t) => e.set(Os, JSON.stringify(t));
async function rn(e) {
  try {
    await e.delete(Os);
  } catch {
  }
}
async function Ah(e, t, o) {
  const n = qc(t);
  if (!n) throw new Error(`A PIN is ${Se.pinMin} to ${Se.pinMax} characters.`);
  const r = o ? o.slice() : ee(32), s = ee(16), i = await cs(n, s);
  try {
    const a = o ? await Ee(e) : null;
    await gn(e, { v: 1, tries: 0, pin: { salt: W(s), ...await Wc(i, r) }, ...a?.device ? { device: a.device } : {} });
  } finally {
    i.fill(0), n.fill(0);
  }
  return r;
}
async function Kh(e, t, o, n) {
  const r = await Ee(e);
  if (!r) throw new Error("The lock is not on.");
  if (n.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(o)) throw new Error("That is not a device unlock.");
  const s = Jc(n);
  try {
    await gn(e, { ...r, device: { credentialId: o, ...await Wc(s, t) } });
  } finally {
    s.fill(0);
  }
}
async function Rh(e) {
  const t = await Ee(e);
  t?.device && await gn(e, { v: 1, tries: t.tries, pin: t.pin });
}
async function Hc(e, t) {
  const o = await Ee(e);
  if (!o) return { ok: !1, left: 0, removed: !0 };
  const n = o.tries + 1;
  await gn(e, { ...o, tries: n });
  const r = await t(o);
  return r ? (await gn(e, { ...o, tries: 0 }), { ok: !0, lockKey: r }) : n >= Se.tries ? (await rn(e), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: Se.tries - n, removed: !1 };
}
function Th(e, t) {
  return Hc(e, async (o) => {
    const n = qc(t);
    if (!n) return null;
    const r = await cs(n, z(o.pin.salt));
    try {
      return await jc(r, o.pin);
    } finally {
      r.fill(0), n.fill(0);
    }
  });
}
function Nh(e, t) {
  return Hc(e, async (o) => {
    if (!o.device || t.length !== 32) return null;
    const n = Jc(t);
    try {
      return await jc(n, o.device);
    } finally {
      n.fill(0);
    }
  });
}
const Pt = "bitlogin:signer-grant:v1:", Yc = "bitlogin:signer-grant-device-key:v1", de = {
  /**
   * A remembered grant's end: none, held as a date far ahead (2026-12-04, the owner: a site stays allowed until the
   * user takes it back). A grant that lets a site read private messages, or a headset's own key (Way 2), keeps the
   * end it was given.
   */
  openUntil: ni.openUntil,
  /** A grant that lets a site read private messages: seven days from Allow (the owner, 2026-11-20). */
  messagesSec: ni.messagesSec,
  /** What a site BitLogin knew was kept for before 2026-12-04, read only to date a grant kept then with no `at`. */
  oldKeepSec: 720 * 3600,
  /** The same for a site it did not know. */
  oldUnknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, no = (e) => e.at ?? e.until - ((x(e.site) ? ve(e.site) : Pa(e.site) !== null) ? de.oldKeepSec : de.oldUnknownKeepSec), Oo = (e, t) => t?.includes("messages") ? Math.floor(e) + de.messagesSec : de.openUntil, Ch = /^[0-9a-f]{64}$/u;
function Ce(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const Cr = (e) => x(e) || Ce(e), Vi = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), qi = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Wi = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, zc = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function Ke(e, t, o) {
  const n = Cr(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || x(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), Oo(o, !t.permissions && !x(n) ? pe(t.more) : []));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const i = await e.getOrCreateDeviceKey(Yc), a = JSON.stringify({
      site: n,
      key: zc(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...ze(t.profile) ? { profile: ze(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? rr.public.hourly : de.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !x(n) && pe(t.more).length ? { more: pe(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!x(n) && x(t.memberOf) ? { memberOf: x(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...H(t.relays).length ? { relays: H(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-de.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-rr.sensitive.hourly) } : {}
    }), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, i, new TextEncoder().encode(a)), c = { v: 1, iv: Vi(s), ciphertext: Vi(new Uint8Array(l)) };
    return await e.set(Pt + n, JSON.stringify(c)), !0;
  } catch {
    return !1;
  }
}
const ji = "bitlogin:signer-grants-open-since:v1";
async function Oh(e, t) {
  const o = await e.get(ji), n = Number(o);
  if (o !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(ji, String(r)), r;
}
async function Y(e, t, o) {
  const n = Cr(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await Oh(e, o), s = await e.get(Pt + n);
    if (!s) return null;
    const i = JSON.parse(s);
    if (i.v !== 1 || typeof i.iv != "string" || typeof i.ciphertext != "string") return null;
    const a = await e.getOrCreateDeviceKey(Yc), l = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Wi(qi(i.iv)) }, a, Wi(qi(i.ciphertext))), c = JSON.parse(new TextDecoder().decode(l)), d = (K) => typeof K == "number" && Number.isFinite(K) && K > 0 ? Math.floor(K) : void 0, y = ze(c.profile), f = c.permissions === void 0 ? void 0 : Er(c.permissions);
    if (f === null || f && (x(n) || !_r(n, f)))
      return await e.delete(Pt + n), null;
    const p = (K, D) => Array.isArray(K) ? K.filter((N) => typeof N == "number" && Number.isFinite(N)).slice(-D) : [];
    if (c.site !== n || typeof c.key != "string" || !Ch.test(c.key) || typeof c.until != "number") return null;
    const g = !f && !x(n) && pe(c.more).includes("messages") || c.deviceGrant !== void 0;
    if (!(g ? c.until > o : c.until >= de.openUntil || c.until > r) || c.until > de.openUntil)
      return await e.delete(Pt + n), null;
    const v = g ? c.until : de.openUntil, k = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (K) => Number.parseInt(K, 16));
    let _;
    if (c.deviceGrant !== void 0) {
      if (!md(c.deviceGrant, P(k), n, o))
        return k.fill(0), await e.delete(Pt + n), null;
      _ = c.deviceGrant;
    }
    const b = {
      site: n,
      ..._ ? { deviceGrant: _ } : {},
      ...c.vr === !0 && !_ && c.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (K) => Number.parseInt(K, 16)),
      until: v,
      ...typeof c.name == "string" && c.name ? { name: c.name.slice(0, 48) } : {},
      ...y ? { profile: y } : {},
      signed: p(c.signed, f ? rr.public.hourly : de.signedKept),
      ...p(c.signedPass, de.passKept).length ? { signedPass: p(c.signedPass, de.passKept) } : {},
      ...!f && !x(n) && pe(c.more).length ? { more: pe(c.more) } : {},
      ...d(c.at) ? { at: d(c.at) } : {},
      ...!x(n) && x(c.memberOf) ? { memberOf: x(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...H(c.relays).length ? { relays: H(c.relays) } : {},
      ...d(c.checkedAt) ? { checkedAt: d(c.checkedAt) } : {},
      ...d(c.seenAt) ? { seenAt: d(c.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: p(c.signedSensitive, rr.sensitive.hourly) } : {}
    };
    return v !== c.until && await Ke(e, b, o), b;
  } catch {
    return null;
  }
}
function Mh(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: pe(e.more) } : {} }];
}
function Dh(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function gt(e, t) {
  const o = Cr(t);
  if (o)
    try {
      await e.delete(Pt + o);
    } catch {
    }
}
function Ih(e) {
  return { ...e, everydayPrivateKey: zc(e.everydayPrivateKey) };
}
function Lh(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.site != "string" || !Cr(t.site) || typeof t.everydayPrivateKey != "string" || !/^[0-9a-f]{64}$/u.test(t.everydayPrivateKey) || typeof t.until != "number" || !Number.isFinite(t.until)) return null;
  const o = Array.isArray(t.signed) ? t.signed.filter((n) => typeof n == "number" && Number.isFinite(n)) : [];
  return { ...t, site: t.site, until: t.until, signed: o, everydayPrivateKey: Uint8Array.from(t.everydayPrivateKey.match(/.{2}/gu), (n) => Number.parseInt(n, 16)) };
}
const Qc = "bitlogin:signer-handoff:v1", xh = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), Uh = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], $h = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], Bh = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...Uh, ...$h]);
function Fh(e, t, o) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && "addOrder" in n != "removeOrder" in n : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && o(n.peerPublicKey) : !0;
}
const Ji = /* @__PURE__ */ new Set([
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
]), Mo = /^[0-9a-f]{64}$/;
function Gh(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function Vh(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const Xc = /^[0-9a-f]{32}$/u;
function Hi(e, t, o, n, r = {}) {
  if (!Mo.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = Ce(n.site), p = Er(n.permissions);
    if (!f || !p || !_r(f, p)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: p };
  }
  const i = r.site === void 0 ? "" : Ce(r.site);
  if (r.site !== void 0 && (!i || s && s.site !== i)) throw new Error("The hand-off names no usable site.");
  const a = ze(r.profile), l = !!i && r.visitOnly !== !0 && r.remember === !0, c = r.family === void 0 ? "" : x(r.family);
  if (r.family !== void 0 && (!c || s && !ve(c) || !l || !me(i, c))) throw new Error("That is not a family this site may be allowed as.");
  const d = pe(r.more);
  if (r.more !== void 0 && (d.length === 0 || !i || s || c)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !i || !Ua(i, c || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !xa(r.deviceGrant, { device: P(e), site: i, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new q(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: Qc, key: Gh(e), ...s ? { app: s } : {}, ...i ? { site: i } : {}, ...a ? { profile: a } : {}, ...l ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...H(r.relays).length ? { relays: H(r.relays) } : {}, ...c ? { family: c } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && Xc.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function Zc(e, t) {
  if (!e || !Mo.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const o = new q(t.slice());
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
  if (r.v !== 1 || r.purpose !== Qc || typeof r.key != "string" || !Mo.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = Vh(r.key);
  try {
    P(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const i = r.site === void 0 ? null : Ce(r.site);
  if (i === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const a = ze(r.profile), l = r.remember === !0 && !!i, c = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = H(r.relays), y = r.family === void 0 ? null : x(r.family);
  if (y === "" || y && (r.app !== void 0 && !ve(y) || !l || !me(i, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = pe(r.more);
  if (r.more !== void 0 && (f.length === 0 || !i || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const p = typeof r.device == "string" && Xc.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const v = i ? xa(r.deviceGrant, { device: P(s), site: i, now: Date.now() / 1e3 }) : null;
    if (!v?.ok || r.app !== void 0 || v.origin !== (y || i))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    p.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !i || !Ua(i, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    p.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: i, profile: a, remember: l, at: c, relays: d, family: y, more: f, ...p };
  const w = r.app, g = w && typeof w == "object" ? Ce(w.site) : "", m = w && typeof w == "object" ? Er(w.permissions) : null;
  if (!g || !m || !_r(g, m) || i && i !== g)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: g, permissions: m }, site: g, profile: a, remember: l, at: c, relays: d, family: y, more: [], ...p };
}
const qh = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", Wh = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function jh(e, t) {
  const o = Wh(t);
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${qh}`;
}
function Jh(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, i = { ...s, id: zl(s) }, a = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(i)) }), l = new q(ne());
  try {
    const c = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return l.signEvent({ kind: 1059, created_at: r - c, tags: [["p", n]], content: l.nip44Encrypt(n, JSON.stringify(a)) });
  } finally {
    l.destroy?.();
  }
}
const el = 38e3, tl = "38172", Hh = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], Yh = 8;
function zh(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== el || !s.tags.some((i) => i[0] === "k" && i[1] === tl)))
      for (const i of s.tags) {
        if (i[0] !== "u" || i[2] !== void 0 && i[2] !== "cashu") continue;
        const a = Kt(i[1]);
        if (!a || !a.startsWith("https://") || Hh.includes(a)) continue;
        const l = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !l.has(a) && l.size >= Yh || (l.add(a), r.set(s.pubkey, l), (n.get(a) ?? n.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey));
      }
  return [...n].map(([s, i]) => ({ mint: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.mint.localeCompare(i.mint)).slice(0, o);
}
const Do = 30078, Io = "bitlogin-receipt:", fr = 300, hr = "bitlogin:receipts:v1:";
function Ms(e, t) {
  const o = e, n = o?.event;
  if (!n || typeof n != "object" || n.kind !== 30078 || typeof n.content != "string" || n.content.length > 8e3 || !Array.isArray(n.tags) || !M(n)) return null;
  try {
    if (JSON.parse(n.content).buyerPubkey !== t) return null;
  } catch {
    return null;
  }
  return {
    event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((r) => r.map(String)), content: n.content, sig: n.sig },
    title: typeof o?.title == "string" ? o.title.slice(0, 80) : "",
    via: dn(o?.via) || ""
  };
}
async function Ds(e, t) {
  const o = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (i) => {
    try {
      const a = await e.get(i);
      return a ? JSON.parse(t.nip44Decrypt(o, a)) : null;
    } catch {
      return null;
    }
  }, s = await r(hr + o);
  for (const i of Array.isArray(s?.ids) ? s.ids.slice(0, fr) : []) {
    if (typeof i != "string") continue;
    const a = await r(`${hr}${o}:${i}`), l = Ms(a, o);
    l && l.event.id === i && n.set(i, { ...l, saved: a?.saved === !0 });
  }
  return n;
}
async function Is(e, t, o, n) {
  const r = t.getPublicKey(), s = (i) => t.nip44Encrypt(r, JSON.stringify(i));
  for (const i of n) {
    const a = o.get(i);
    a && await e.set(`${hr}${r}:${i}`, s(a));
  }
  await e.set(hr + r, s({ ids: [...o.keys()] }));
}
const pr = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function nl(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = Math.floor(e.now ?? Date.now() / 1e3), a = [];
  for (const [l, c] of t) {
    if (c.saved) continue;
    const d = o.signEvent({ kind: Do, created_at: i, tags: [["d", Io + l]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: c.event, title: c.title, via: c.via })) });
    se(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (c.saved = !0, a.push(l));
  }
  a.length && await Is(n, o, t, a);
}
async function Qh(e) {
  return pr(await Ds(e.store, e.signer), !0);
}
async function Xh(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Ds(o, t), i = await n.queryQuorum({ kinds: [Do], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return pr(s, !0);
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const c of i.outcomes.flatMap((d) => d.events)) {
    if (c.kind !== Do || c.pubkey !== r || !M(c)) continue;
    const d = c.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(Io)) continue;
    let y;
    try {
      y = Ms(JSON.parse(t.nip44Decrypt(r, c.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(Io.length) || (a.add(y.event.id), !(s.has(y.event.id) || s.size >= fr) && (s.set(y.event.id, { ...y, saved: !0 }), l.push(y.event.id)));
  }
  for (const [c, d] of s)
    a.has(c) !== d.saved && (d.saved = a.has(c), l.push(c));
  return await Is(o, t, s, l), await nl(e, s), pr(s, !1);
}
async function Zh(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, fr).map((l) => Ms(l, r)) : [];
  if (s.length === 0 || s.some((l) => !l)) throw new Error("That is not a receipt of this account's.");
  const i = await Ds(n, o), a = [];
  for (const l of s)
    if (!i.has(l.event.id)) {
      if (i.size >= fr) throw new Error("This account keeps as many receipts as it can.");
      i.set(l.event.id, { ...l, saved: !1 }), a.push(l.event.id);
    }
  return await Is(n, o, i, a), await nl(e, i).catch(() => {
  }), pr(i, !1);
}
function rl(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = Ka(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = dn(t.service);
  return n ? { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: dn(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const ol = (e) => Array.isArray(e) ? e.map(rl).filter((t) => !!t).slice(-20) : [], Lo = 30078, xo = "bitlogin-pay-settings", sl = "bitlogin:pay-settings:v1:";
async function il({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(sl + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: ss(r.limitSats), orders: ol(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const wr = ({ signer: e, store: t }, o) => t.set(sl + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function al(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: Lo, created_at: Math.floor(t.at), tags: [["d", xo]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return se(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function ep(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await il(e);
  const s = await o.queryQuorum({ kinds: [Lo], authors: [n], "#d": [xo], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const i = s.outcomes.flatMap((l) => l.events).filter((l) => l.kind === Lo && l.pubkey === n && l.tags.some((c) => c[0] === "d" && c[1] === xo) && M(l)).sort((l, c) => c.created_at - l.created_at)[0];
    let a = null;
    try {
      const l = i ? JSON.parse(t.nip44Decrypt(n, i.content)) : null;
      l && (a = { limitSats: ss(l.limitSats), orders: ol(l.orders), at: typeof l.at == "number" ? l.at : i.created_at, saved: !0 });
    } catch {
      a = null;
    }
    a && (!r || a.at > r.at) ? (r = a, await wr(e, r)) : r && (!r.saved || !a) && (r.saved = await al(e, r), await wr(e, r));
  }
  return { limitSats: r?.limitSats ?? Aa.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function tp(e, t) {
  const o = t ?? {}, n = await il(e), r = { limitSats: n?.limitSats ?? Aa.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (ss(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = rl({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((i) => !(i.listing === s.listing && i.service === s.service)), s].slice(-20);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await wr(e, r), r.saved = await al(e, r).catch(() => !1), r.saved && await wr(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const np = { enough: 2, graceMs: 700 };
function rp(e, t, o = np) {
  const n = e.map((s) => t(s)), r = (s, i) => new Promise((a) => {
    const l = [];
    let c = n.length, d = 0, y = null, f = !1;
    const p = () => {
      f || (f = !0, y && clearTimeout(y), a(l));
    };
    if (c === 0) return p();
    for (const w of n)
      s(w).then((g) => {
        f || (l.push(g), i(g) && d++);
      }).catch(() => {
      }).finally(() => {
        if (c--, c === 0) return p();
        d >= Math.min(o.enough, n.length) && !y && (y = setTimeout(p, o.graceMs));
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
const Uo = 30078, $o = "bitlogin-drive:", Qt = 10063, op = 24242, on = "bitlogin:drive:v1:", sp = { autoPaySats: 0, at: 0, saved: !0 }, Ls = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function xs(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...sp } }, r = async (a) => {
    try {
      const l = await e.get(a);
      return l ? JSON.parse(t.nip44Decrypt(o, l)) : null;
    } catch {
      return null;
    }
  }, s = await r(on + o);
  if (!s) return n;
  for (const a of Array.isArray(s.folders) ? s.folders.slice(0, us.folders + 1) : []) {
    if (typeof a != "string") continue;
    const l = await r(`${on}${o}:${a}`), c = ls(l?.folder);
    c && n.folders.set(c.id, { folder: c, saved: l?.saved === !0 });
  }
  for (const a of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(a) && typeof a[0] == "string" && typeof a[1] == "number" && n.removed.set(a[0], a[1]);
  const i = s.settings;
  return n.settings = { ...Ls(i), at: typeof i?.at == "number" ? i.at : 0, saved: i?.saved !== !1 }, n;
}
async function Us(e, t, o, n, r = []) {
  const s = t.getPublicKey(), i = (a) => t.nip44Encrypt(s, JSON.stringify(a));
  for (const a of n) {
    const l = o.folders.get(a);
    l && await e.set(`${on}${s}:${a}`, i(l));
  }
  for (const a of r) await e.delete(`${on}${s}:${a}`).catch(() => {
  });
  await e.set(on + s, i({ folders: [...o.folders.keys()], removed: [...o.removed], settings: o.settings }));
}
const ro = (e, t) => se(e) >= Math.min(2, t);
function oo(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: Uo, created_at: Math.floor(n), tags: [["d", $o + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const gr = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function cl(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, i = [];
  for (const [a, l] of t.folders)
    l.saved || !ro(await r.publishAll(oo(o, a, { v: 1, folder: l.folder }, Math.max(s, l.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (l.saved = !0, i.push(a));
  for (const [a, l] of [...t.removed])
    ro(await r.publishAll(oo(o, a, { v: 1, deleted: !0, at: l }, Math.max(s, l)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(a);
  t.settings.saved || ro(await r.publishAll(oo(o, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(s, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await Us(n, o, t, i);
}
async function ip(e) {
  return gr(await xs(e.store, e.signer), !0);
}
async function ap(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await xs(o, t), i = await n.queryQuorum({ kinds: [Uo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return gr(s, !0);
  const a = /* @__PURE__ */ new Map();
  for (const d of i.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== Uo || d.pubkey !== r || !M(d)) continue;
    const y = d.tags.find((p) => p[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith($o)) continue;
    const f = y.slice($o.length);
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
      const g = typeof f.at == "number" ? f.at : y.created_at;
      (s.settings.saved || g > s.settings.at) && (s.settings = { ...Ls(f.settings), at: g, saved: !0 });
      continue;
    }
    const p = s.folders.get(d);
    if (f.deleted === !0) {
      const g = typeof f.at == "number" ? f.at : y.created_at;
      p && (p.saved || p.folder.at <= g) && (s.folders.delete(d), c.push(d)), s.removed.delete(d);
      continue;
    }
    const w = ls(f.folder);
    !w || w.id !== d || s.removed.has(d) || p && !p.saved && p.folder.at >= w.at || p && p.saved && p.folder.at >= w.at || (s.folders.set(d, { folder: w, saved: !0 }), l.push(d));
  }
  for (const [d, y] of s.folders) a.has(d) || (y.saved = !1);
  return await Us(o, t, s, l, c), await cl(e, s), gr(s, !1);
}
async function cp(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(ls);
  if (s.some((c) => !c)) throw new Error("That is not a folder this drive can keep.");
  const i = await xs(n, o), a = [], l = [];
  for (const c of s)
    i.folders.set(c.id, { folder: c, saved: !1 }), i.removed.delete(c.id), a.push(c.id);
  for (const c of t.remove ?? [])
    typeof c != "string" || !/^[0-9a-f]{16}$/u.test(c) || (i.folders.delete(c), i.removed.set(c, Math.floor(r)), l.push(c));
  if (i.folders.size > us.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (i.settings = { ...Ls(t.settings), at: Math.floor(r), saved: !1 }), await Us(n, o, i, a, l), await cl(e, i), gr(i, !1);
}
function lp(e, t, o = Date.now() / 1e3) {
  const n = ds(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const i = e.signEvent({
    kind: op,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), a = new TextEncoder().encode(JSON.stringify(i));
  let l = "";
  for (const c of a) l += String.fromCharCode(c);
  return btoa(l).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const ll = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => ds(t[1])).filter(Boolean))];
function up(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === Qt && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const i of ll(s).filter((a) => a.startsWith("https://")).slice(0, 6)) (r.get(i) ?? r.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey);
  return [...r].map(([s, i]) => ({ server: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.server.localeCompare(i.server)).slice(0, o);
}
const dp = "bitlogin/ecash-seed/v1", yp = "nut13";
function Yi(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return Ze(dt(yt(dp), e), yp, 64);
}
const Bo = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), ul = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, $s = 2 ** 31 - 1, zi = $d;
function Bs(e, t) {
  return typeof zi == "function" ? zi(e, t) : (o) => ({ secret: xd(e, t, o), blindingFactor: Ld(e, t, o) });
}
function Fs(e, t) {
  const o = e(t), n = new TextEncoder().encode(Bo(o.secret)), { r, B_: s } = Ud(n, BigInt(`0x${Bo(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const dl = (e) => {
  if (typeof e != "string" || !ul.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function fp(e, t, o, n) {
  const r = dl(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(o) || o < 1 || o + n > $s) throw new Error("That counter is out of range.");
  const s = Bs(e, r), i = [];
  for (let a = o; a < o + n; a++)
    try {
      i.push({ counter: a, id: r, B_: Fs(s, a).B_ });
    } catch {
    }
  return i;
}
const Qi = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function Gs(e, t) {
  const o = t?.keys;
  if (!o || typeof o != "object" || Object.keys(o).length === 0 || Object.keys(o).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? Si(o, { versionByte: 0 }) : Si(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function hp(e, t, o, n) {
  const r = dl(t), s = Gs(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const i = n.map((c) => c?.counter);
  if (new Set(i).size !== i.length) throw new Error("Each counter is finished once.");
  const a = Bs(e, r), l = { id: r, keys: s };
  return n.map((c) => {
    if (!Number.isSafeInteger(c?.counter) || c.counter < 1 || c.counter >= $s || !Number.isSafeInteger(c.amount) || c.amount < 1 || typeof c.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(c.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = Fs(a, c.counter);
    if (!(typeof c.dleq?.e == "string" && typeof c.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!Dd({ e: Qi(c.dleq.e), s: Qi(c.dleq.s) }, Qr(y.B_), Qr(c.C_), Qr(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new Id({ amount: _i.from(c.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: _i.from(c.amount), C_: c.C_ }, l);
  });
}
function yl(e, t, o, n) {
  if (typeof t != "string" || !ul.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((a) => Number.isSafeInteger(a) && a > 0 && a <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > $s) throw new Error("That counter is out of range.");
  const r = [], s = Bs(e, t);
  let i = n;
  for (const a of o)
    for (; ; ) {
      const l = i++;
      try {
        const c = Fs(s, l);
        r.push({ amount: a, id: t, B_: c.B_, blindingFactor: c.r.toString(16).padStart(64, "0"), secret: Bo(c.secret), counter: l });
        break;
      } catch (c) {
        if (i - n > o.length * 2) throw c;
      }
    }
  return { outputs: r, next: i };
}
const Or = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, ft = (e) => {
  if (typeof e != "string" || !Or.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, Mr = (e, t) => `bitlogin:ecash-lane:v1:${e}:${ft(t)}`, pp = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, fl = (e) => `bitlogin:ecash-counters:v1:${e}`, vn = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, hl = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", Dr = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(hl), { code: "no-seed-here" })), Vs = (e) => `bitlogin:ecash-seed:${e}`;
async function Ir(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function Bt(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function Kn(e, t) {
  return Ta(await Ir(e, Mr(e.signer.getPublicKey(), t)));
}
const Rn = (e) => {
  if (!e.lock) throw Object.assign(new Error(hl), { code: "no-seed-here" });
};
async function wp(e, t) {
  return Rn(e), Kn(e, t);
}
async function gp(e, t, o, n) {
  Rn(e);
  const r = e.seed();
  try {
    return fp(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function vp(e, t, o, n) {
  Rn(e);
  const r = ft(t);
  await js(e, r, o);
  const s = e.seed();
  try {
    return hp(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const pl = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), wl = (e) => `bitlogin:ecash-keypins:v1:${e}`, Fo = /^[0-9a-f]{64}$/u, gl = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(yt(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function Lr(e) {
  const t = await Ir(e, wl(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!Or.test(n)) continue;
    typeof r == "string" && Fo.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && Fo.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const qs = (e, t) => Bt(e, wl(e.signer.getPublicKey()), t), mp = "These aren't the keys this mint's keyset was first used with here.", Xi = /* @__PURE__ */ new Map();
function Ws(e, t) {
  const o = e.signer.getPublicKey(), n = vn();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (Xi.get(o) ?? Promise.resolve()).then(t, t);
  return Xi.set(o, r.catch(() => {
  })), r;
}
async function js(e, t, o) {
  Gs(t, o);
  const n = gl(o);
  return Ws(e, async () => {
    const r = await Lr(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(mp), { code: "pin-mismatch" });
    r[t] || await qs(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function bp(e, t, o) {
  const n = ft(t);
  Gs(n, o);
  const r = { hash: gl(o), at: Math.floor(Date.now() / 1e3) };
  return Ws(e, async () => {
    const s = await Lr(e), i = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await qs(e, { ...s, [n]: { hash: r.hash, at: i } }), { hash: r.hash, at: i };
  });
}
function kp(e, t) {
  return Ws(e, async () => {
    const o = await Lr(e), n = t.filter((r) => Or.test(r.keysetId) && Fo.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await qs(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function Ep(e, t, o) {
  const n = Mr(e.signer.getPublicKey(), t), r = Ta(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await Kn(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await Bt(e, n, r), await Js(e, t, r), r);
}
async function vl(e) {
  const t = await Ir(e, fl(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!Or.test(n) || !r || typeof r != "object"))
      for (const [s, i] of Object.entries(r)) Ra(Number(s)) && Number.isSafeInteger(i) && ((o[n] ??= {})[s] = i);
  return o;
}
const Zi = /* @__PURE__ */ new Map();
async function Js(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const a = await vl(e), l = a[t] ??= {};
    (l[String(o.lane)] ?? 0) >= o.next || (l[String(o.lane)] = o.next, await Bt(e, fl(n), a));
  }, s = vn();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const i = (Zi.get(n) ?? Promise.resolve()).then(r, r);
  return Zi.set(n, i.catch(() => {
  })), i;
}
function _p(e, t, o) {
  const n = ft(t);
  return Ra(o) ? Dr(e, Vs(n), async () => {
    const r = await Kn(e, n);
    if (r) return r;
    const s = { lane: o, next: Ql(o) };
    return await Bt(e, Mr(e.signer.getPublicKey(), n), s), await Js(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function Sp(e, t, o, n) {
  Rn(e);
  const r = ft(t);
  return await js(e, r, n), Dr(e, Vs(r), async () => {
    const s = await Kn(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const i = e.seed();
    let a;
    try {
      a = yl(i, r, o, s.next);
    } finally {
      i.fill(0);
    }
    if (a.next - 1 > Na(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const l = { lane: s.lane, next: a.next };
    return await Bt(e, Mr(e.signer.getPublicKey(), r), l), await Js(e, r, l), { outputs: a.outputs.map(pl), from: s.next, next: a.next };
  });
}
function Pp(e, t, o) {
  const n = ft(t);
  return Number.isSafeInteger(o) ? Dr(e, Vs(n), async () => {
    const r = await Kn(e, n);
    return !r || o <= r.next ? r : Ep(e, n, { lane: r.lane, next: Math.min(o, Na(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function Ap(e, t, o) {
  Rn(e);
  const n = ft(t);
  return await js(e, n, o), Dr(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = pp(e.signer.getPublicKey(), n), s = await Ir(e, r), i = Number.isSafeInteger(s?.next) && s.next >= ri ? s.next : ri;
    if (i > Xl) throw new Error("Every trial counter of this keyset has been used.");
    const a = e.seed();
    let l;
    try {
      l = yl(a, n, [1], i);
    } finally {
      a.fill(0);
    }
    return await Bt(e, r, { next: l.next }), pl(l.outputs[0]);
  });
}
const ea = /* @__PURE__ */ new Map();
function Oe(e, t) {
  const o = e.getPublicKey(), n = vn();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (ea.get(o) ?? Promise.resolve()).then(t, t);
  return ea.set(o, r.catch(() => {
  })), r;
}
const ml = "bitlogin:ecash:v1:", mn = (e) => e.startsWith("local:"), bl = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`, Hs = 5e3, ta = 86400;
function na(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e) {
    const n = o?.id;
    typeof n == "string" && !t.has(n) && t.set(n, o);
  }
  return [...t.values()];
}
async function ye(e, t) {
  const o = t.getPublicKey();
  try {
    const n = await e.get(ml + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? is(r.wallet) : null, i = [];
    for (const l of Array.isArray(r.tokens) ? r.tokens : []) {
      const c = l, d = Ca(c.proofs);
      typeof c.event == "string" && c.event.length <= 80 && Kt(c.mint) && d?.length && i.push({ event: c.event, mint: Kt(c.mint), proofs: d });
    }
    const a = Array.isArray(r.gone) ? r.gone.filter((l) => typeof l == "string" && /^[0-9a-f]{64}$/u.test(l)).slice(-Hs) : [];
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
async function Qe(e, t, o) {
  const n = t.getPublicKey(), r = {
    wallet: o.wallet ? Oa(o.wallet) : null,
    tokens: o.tokens,
    ...o.walletAt ? { walletAt: o.walletAt } : {},
    ...o.walletUnsent ? { walletUnsent: !0 } : {},
    ...o.gone?.length ? { gone: o.gone.slice(-Hs) } : {},
    ...o.readAt ? { readAt: o.readAt } : {}
  };
  await e.set(ml + n, t.nip44Encrypt(n, JSON.stringify(r)));
}
const vr = (e, t) => se(e) >= Math.min(2, t);
function kl(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: kt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, su(t)) });
}
function Kp(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const Xe = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: Kp(e.tokens),
  offline: t,
  unsaved: e.tokens.some((o) => mn(o.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function bn(e) {
  return Object.entries(await Lr(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function xr(e) {
  const t = await vl(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function El(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function kn(e, t, o = [], n = []) {
  const r = nu(e.trials, ...t.map((y) => y?.trials)), s = ru(e.counters, ...t.map((y) => y?.counters), o), i = ou(n, e.pins, ...t.map((y) => y?.pins)), { trials: a, counters: l, pins: c, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...i.length ? { pins: i } : {} };
}
async function Rp(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = await xr(e), a = await ye(n, o);
  if (!a.wallet || El(a.wallet, kn(a.wallet, [], i, await bn(e)))) return null;
  const c = ((await r.queryQuorum({ kinds: [yn], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((w) => w.events).filter((w) => w.kind === yn && w.pubkey === s && M(w)).sort((w, g) => g.created_at - w.created_at || w.id.localeCompare(g.id))[0];
  let d = null;
  try {
    d = c ? is(o.nip44Decrypt(s, c.content)) : null;
  } catch {
    d = null;
  }
  const y = await bn(e), f = await Oe(o, async () => {
    const w = await ye(n, o);
    if (!w.wallet) return null;
    const g = !!d && !!c && c.created_at >= (w.walletAt ?? 0), m = kn(g ? d : w.wallet, [w.wallet, d], i, y), v = $r(t, Math.max(w.walletAt ?? 0, c?.created_at ?? 0));
    return await Qe(n, o, { ...w, wallet: m, walletAt: v, walletUnsent: !0 }), { wallet: m, at: v };
  });
  if (!f) return null;
  const p = await Ur(e, f.wallet, f.at);
  return Oe(o, async () => {
    const w = await ye(n, o);
    return p && w.walletAt === f.at && (delete w.walletUnsent, await Qe(n, o, w)), w;
  });
}
async function Ur(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: yn, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, Oa(t)) });
  return vr(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function Tp(e) {
  return Xe(await ye(e.store, e.signer), !0);
}
async function Np(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await ye(o, t), i = Math.floor(e.now ?? Date.now() / 1e3), a = !s.readAt || i - s.readAt >= ta || i < s.readAt, [l, c, d] = await Promise.all([
    n.queryQuorum({ kinds: [yn], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [kt], authors: [r], limit: nt.tokens }, 6e3),
    // Deletions since a day before the last full read, which is at most a day old: older ones were seen then, and their
    // records are in `gone`. One missed (another device's clock off) is read at the next full read, and until then its
    // record's proofs are left to the mint's word at the check.
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(kt)], limit: nt.tokens, ...a ? {} : { since: Math.max(0, s.readAt - ta) } }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!c || !l || !d || c.respondedCount === 0) return Xe(s, !0);
  const y = (E, T) => E.filter((V) => V.kind === T && V.pubkey === r && M(V)), f = (E) => {
    try {
      return t.nip44Decrypt(r, E.content);
    } catch {
      return null;
    }
  }, p = y(l.outcomes.flatMap((E) => E.events), yn).sort((E, T) => T.created_at - E.created_at || E.id.localeCompare(T.id))[0], w = p && is(f(p) ?? "") || null, m = !!s.wallet && (!p || (s.walletAt ?? 0) > p.created_at) ? s.wallet : w ?? s.wallet;
  w?.pins?.length && await kp(e, w.pins).catch(() => {
  });
  const v = m ? kn(m, [w, s.wallet], await xr(e), await bn(e)) : null, k = na(c.outcomes.flatMap((E) => E.events)), _ = new Set(s.gone ?? []), b = new Set(k.map((E) => E?.id).filter((E) => typeof E == "string" && !_.has(E))), K = na(d.outcomes.flatMap((E) => E.events)).filter((E) => Array.isArray(E?.tags) && E.tags.some((T) => T[0] === "e" && typeof T[1] == "string" && b.has(T[1]))), D = y(K, 5).flatMap((E) => E.tags.filter((T) => T[0] === "e" && typeof T[1] == "string" && /^[0-9a-f]{64}$/u.test(T[1])).map((T) => T[1])), N = /* @__PURE__ */ new Set([..._, ...D]), C = /* @__PURE__ */ new Map();
  for (const E of y(k.filter((T) => !N.has(T.id)), kt)) C.set(E.id, E);
  const O = [...C.values()].flatMap((E) => {
    const T = Zl(f(E) ?? "");
    return T ? [{ event: E.id, created_at: E.created_at, ...T }] : [];
  }), B = eu(O, N), J = new Set(B.map((E) => E.event)), Me = new Set(B.flatMap((E) => E.proofs.map((T) => T.secret))), ae = new Set(O.flatMap((E) => E.del)), Tn = new Map(O.map((E) => [E.event, E.proofs.map((T) => T.secret)])), Gr = (E) => c.outcomes.every((T) => {
    const V = new Set(T.events.map((Q) => Q.id));
    if (!V.has(E)) return !0;
    const De = new Set([...V].filter((Q) => Q !== E && J.has(Q)).flatMap((Q) => Tn.get(Q) ?? []));
    return (Tn.get(E) ?? []).every((Q) => De.has(Q));
  }), ht = O.filter((E) => !J.has(E.event) && !N.has(E.event) && !ae.has(E.event) && E.proofs.length > 0 && E.proofs.every((T) => Me.has(T.secret)) && Gr(E.event));
  if (ht.length) {
    const E = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...ht.map((T) => ["e", T.event]), ["k", String(kt)]], content: "" });
    await n.publishAll(E, 6e3).catch(() => []);
  }
  const Nn = new Set(B.flatMap((E) => E.proofs.map((T) => T.secret)));
  let Cn = Math.max(p?.created_at ?? 0, s.walletAt ?? 0) || void 0, Vr = !1;
  if (v && !El(w, v)) {
    const E = $r(e.now ?? Date.now() / 1e3, Cn);
    await Ur(e, v, E) ? Cn = E : Vr = !0;
  }
  const Xs = [.../* @__PURE__ */ new Set([...s.gone ?? [], ...D])].slice(-Hs), pt = {
    wallet: v,
    tokens: [...B],
    ...Cn ? { walletAt: Cn } : {},
    ...Vr ? { walletUnsent: Vr } : {},
    ...Xs.length ? { gone: Xs } : {},
    ...a ? { readAt: i } : s.readAt ? { readAt: s.readAt } : {}
  }, Dl = new Set(O.flatMap((E) => E.del));
  for (const E of s.tokens.filter((T) => !mn(T.event))) {
    if (C.has(E.event) || N.has(E.event) || Dl.has(E.event)) continue;
    const T = E.proofs.filter((V) => !Nn.has(V.secret));
    if (T.length !== 0) {
      for (const V of T) Nn.add(V.secret);
      pt.tokens.push({ event: E.event, mint: E.mint, proofs: T });
    }
  }
  const qr = /* @__PURE__ */ new Map();
  for (const E of s.tokens.filter((T) => mn(T.event))) {
    const T = E.proofs.filter((V) => !Nn.has(V.secret));
    for (const V of T) Nn.add(V.secret);
    T.length && qr.set(E.mint, [...qr.get(E.mint) ?? [], ...T]);
  }
  const Wr = [];
  for (const [E, T] of qr) for (let V = 0; V < T.length; V += nt.proofsWritten) Wr.push({ mint: E, proofs: T.slice(V, V + nt.proofsWritten) });
  const Il = e.now ?? Date.now() / 1e3, Zs = Wr.map((E) => kl(t, E, Il)), Ll = await Promise.all(Zs.map(async (E) => vr(await n.publishAll(E, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [E, T] of Wr.entries()) pt.tokens.push({ event: Ll[E] ? Zs[E].id : bl(), ...T });
  const xl = await Oe(t, async () => {
    const E = await ye(o, t), T = new Set(s.tokens.map((De) => De.event)), V = new Set(pt.tokens.flatMap((De) => De.proofs.map((Q) => Q.secret)));
    for (const De of E.tokens.filter((Q) => !T.has(Q.event))) {
      const Q = De.proofs.filter((jr) => !V.has(jr.secret));
      Q.length && pt.tokens.push({ ...De, proofs: Q });
      for (const jr of Q) V.add(jr.secret);
    }
    return await Qe(o, t, pt), pt;
  });
  return Xe(xl, !1);
}
const $r = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function _l(e, t) {
  return Oe(e.signer, async () => {
    const o = await ye(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await Qe(e.store, e.signer, n), n;
  });
}
async function Cp(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(Kt).filter(Boolean))];
  if (r.length === 0 || r.length > nt.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await xr(e), i = await bn(e), { wallet: a, at: l } = await Oe(o, async () => {
    const d = await ye(n, o), y = (d.wallet?.trials ?? []).filter((w) => r.includes(w.mint)), f = kn({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, i), p = $r(e.now ?? Date.now() / 1e3, d.walletAt);
    return await Qe(n, o, { ...d, wallet: f, walletAt: p, walletUnsent: !0 }), { wallet: f, at: p };
  });
  if (!await Ur(e, a, l)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return Xe(await _l(e, l), !1);
}
async function Sl(e, t, o) {
  const { signer: n, store: r, relays: s } = e, i = e.now ?? Date.now() / 1e3, a = new Set(t.destroy.filter((b) => typeof b == "string" && b.length <= 80)), l = t.keep.map((b) => ({ mint: Kt(b.mint), proofs: Ca(b.proofs, 5e3) }));
  if (l.some((b) => !b.mint || !b.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const c = await Oe(n, async () => {
    const b = await ye(r, n);
    {
      const C = /* @__PURE__ */ new Set();
      for (const O of b.tokens.filter((B) => !a.has(B.event))) {
        mn(O.event) && O.proofs.length && O.proofs.every((B) => C.has(B.secret)) && a.add(O.event);
        for (const B of O.proofs) C.add(B.secret);
      }
    }
    const K = new Set(b.tokens.filter((C) => !a.has(C.event)).flatMap((C) => C.proofs.map((O) => O.secret))), D = l.flatMap((C) => {
      const O = [], B = C.proofs.filter((J) => !K.has(J.secret));
      for (let J = 0; J < B.length; J += nt.proofsWritten) O.push({ event: bl(), mint: C.mint, proofs: B.slice(J, J + nt.proofsWritten) });
      return O;
    }), N = {
      wallet: b.wallet,
      tokens: [...b.tokens.filter((C) => !a.has(C.event)), ...D],
      ...b.walletAt ? { walletAt: b.walletAt } : {},
      ...b.walletUnsent ? { walletUnsent: !0 } : {},
      ...b.gone?.length ? { gone: b.gone } : {},
      ...b.readAt ? { readAt: b.readAt } : {}
    };
    return await Qe(r, n, N), { added: D, next: N };
  }), { added: d } = c;
  o?.(Xe(c.next, !1));
  const y = [...a].filter((b) => !mn(b)), f = d.map((b, K) => kl(n, { mint: b.mint, proofs: b.proofs, ...y.length && K === 0 ? { del: y } : {} }, i)), p = n.getPublicKey(), w = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: or, created_at: Math.floor(i), tags: [], content: n.nip44Encrypt(p, tu({ ...t.history, created: f.map((b) => b.id), destroyed: y })) }) : null, [g, m] = await Promise.all([
    Promise.all(f.map(async (b) => vr(await s.publishAll(b, 6e3).catch(() => []), s.relayUrls.length))),
    w ? s.publishAll(w, 6e3).then((b) => vr(b, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), v = await Oe(n, async () => {
    const b = await ye(r, n), K = new Map(d.flatMap((D, N) => g[N] ? [[D.event, f[N].id]] : []));
    for (const D of b.tokens) K.has(D.event) && (D.event = K.get(D.event));
    return await Qe(r, n, b), b;
  }), k = g.every(Boolean);
  if (w && m && !k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [["e", w.id], ["k", String(or)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  if (y.length && k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [...y.map((K) => ["e", K]), ["k", String(kt)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  const _ = await Rp(e, i);
  return Xe(_ ? { ...v, wallet: _.wallet, ..._.walletAt ? { walletAt: _.walletAt } : {}, walletUnsent: !!_.walletUnsent } : v, !1);
}
async function Op(e, t) {
  const { signer: o, store: n } = e, r = t, s = Kt(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const i = r.keysetId, a = r.outcome, l = await xr(e), c = await bn(e), { wallet: d, at: y } = await Oe(o, async () => {
    const f = await ye(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const p = $r(e.now ?? Date.now() / 1e3, f.walletAt), w = kn({ ...f.wallet, trials: iu(f.wallet.trials, { mint: s, keysetId: i, outcome: a, at: p }) }, [], l, c);
    return await Qe(n, o, { ...f, wallet: w, walletAt: p, walletUnsent: !0 }), { wallet: w, at: p };
  });
  return await Ur(e, d, y) ? Xe(await _l(e, y), !1) : Xe(await Oe(o, () => ye(n, o)), !1);
}
const Br = "bitlogin:signer-guest:v1:", Ft = "bitlogin:signer-grant-device-key:v1", Dt = (e) => btoa(String.fromCharCode(...e)), It = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Lt = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function Fr(e) {
  const t = await Rr(e);
  try {
    return Tr(t);
  } finally {
    S(t);
  }
}
async function re(e, t) {
  const o = x(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(Br + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(Ft), i = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Lt(It(r.iv)) }, s, Lt(It(r.ciphertext))), a = JSON.parse(new TextDecoder().decode(i));
    return a.family !== o || typeof a.phrase != "string" ? null : { key: await Fr(a.phrase), phrase: a.phrase };
  } catch {
    return null;
  }
}
async function Mp(e, t) {
  const o = x(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await re(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const r = ec(ba()), s = await e.getOrCreateDeviceKey(Ft), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(Br + o, JSON.stringify({ v: 1, iv: Dt(i), ciphertext: Dt(new Uint8Array(a)) }));
  const l = await re(e, o);
  if (!l) throw new Error("The guest could not be kept here.");
  return l;
}
async function so(e, t) {
  const o = x(t);
  o && await e.delete(Br + o);
}
const mr = "bitlogin:paired-guest:v1", Dp = 1200;
async function Ip(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await Fr(t);
  let r;
  try {
    r = P(n);
  } finally {
    S(n);
  }
  const s = await e.getOrCreateDeviceKey(Ft), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(mr, JSON.stringify({ v: 1, iv: Dt(i), ciphertext: Dt(new Uint8Array(a)) })), r;
}
async function Lp(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(mr);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(Ft), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Lt(It(n.iv)) }, r, Lt(It(n.ciphertext))), i = JSON.parse(new TextDecoder().decode(s));
    return typeof i.phrase != "string" || typeof i.at != "number" || t - i.at > Dp || t < i.at - 60 ? (await e.delete(mr), null) : i.phrase;
  } catch {
    return null;
  }
}
async function xp(e) {
  await e.delete(mr);
}
const Go = "bitlogin:carry-key:v1", ra = "bitlogin:carry-sealed:v1", Up = 600, $p = 60;
async function Ys(e, t) {
  const o = await e.getOrCreateDeviceKey(Ft), n = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: n }, o, new TextEncoder().encode(JSON.stringify(t)));
  return JSON.stringify({ v: 1, iv: Dt(n), ciphertext: Dt(new Uint8Array(r)) });
}
async function Bp(e, t) {
  if (!t || typeof e.getOrCreateDeviceKey != "function") return null;
  const o = JSON.parse(t);
  if (o.v !== 1 || typeof o.iv != "string" || typeof o.ciphertext != "string") return null;
  const n = await e.getOrCreateDeviceKey(Ft), r = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Lt(It(o.iv)) }, n, Lt(It(o.ciphertext)));
  return JSON.parse(new TextDecoder().decode(r));
}
async function io(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = P(o);
    return await e.set(Go, await Ys(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    S(o);
  }
}
async function ao(e, t) {
  try {
    const o = await Bp(e, await e.get(Go));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > Up || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(Go).catch(() => {
    });
  }
}
async function Fp(e, t) {
  const o = Number(await e.get(ra).catch(() => {
  }));
  return Number.isFinite(o) && t - o < $p && t >= o ? !1 : (await e.set(ra, String(Math.floor(t))), !0);
}
async function oa(e, t, o) {
  const n = x(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (await re(e, n)) throw new Error("A guest is kept here already.");
  if (typeof o != "string" || !Pn(o)) throw new Error("That isn't a guest's phrase.");
  const r = await Fr(o);
  let s;
  try {
    s = P(r);
  } finally {
    S(r);
  }
  await e.set(Br + n, await Ys(e, { family: n, phrase: o }));
  const i = await re(e, n);
  if (!i || P(i.key) !== s) throw new Error("The guest could not be kept here.");
  return S(i.key), s;
}
const Gp = "bitlogin:signer-guest-apart:v1:";
async function Vp(e, t, o) {
  const n = x(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (typeof o != "string" || !Pn(o)) throw new Error("That isn't a guest's phrase.");
  const r = await Fr(o);
  let s;
  try {
    s = P(r);
  } finally {
    S(r);
  }
  return await e.set(`${Gp}${n}:${s}`, await Ys(e, { family: n, phrase: o })), s;
}
async function Pl(e, t, o) {
  const n = Vd(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...nr(t), ...nr(o)])));
  return Array.from(await vd(n, r, qd), (s) => s.toString(16).padStart(2, "0")).join("");
}
const Z = () => Math.floor(Date.now() / 1e3), Al = 2e3, qp = 9e4, Wp = 3e4;
async function zn(e, t, o, n = Al) {
  const r = /* @__PURE__ */ new Set(), s = [], i = [], a = setInterval(() => {
    for (const l of s) l.connect().catch(() => {
    });
  }, n);
  return await Promise.all(
    e.map(async (l) => {
      try {
        const c = new Ut(l);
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
const Vo = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= Z();
}, jp = 9e4;
async function sa(e) {
  const t = ne(), o = P(t), n = new q(t.slice()), r = So(e.code) || Fd(), s = Gd(), i = await Pl(r, s, o), a = Ba(r, s, o), l = Z() + Math.min(e.ttlSec ?? Po, Po), c = new L([...e.relayUrls]);
  let d = "waiting", y, f, p, w = null, g = () => {
  }, m = null, v = null, k = !1, _ = null;
  const b = () => {
    k || (k = !0, _ && clearTimeout(_), c.closeAll(), n.destroy?.(), S(t));
  }, K = (N) => {
    d === "paired" || d === "ended" || d === "expired" || (d = N, m && clearInterval(m), v && clearTimeout(v), g(), N === "paired" && e.to && w ? _ = setTimeout(b, jp) : b());
  }, D = () => {
    if (d !== "waiting" && d !== "found") return;
    const N = n.signEvent({
      kind: qe,
      created_at: Z(),
      tags: [[Wd, i], ["nswp:origin", e.site], ["expiration", String(l)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: a, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {}, ...e.wants && e.to && !e.create ? { wants: e.wants } : {} })
    });
    c.publishAll(N, 4e3).catch(() => []);
  };
  return g = await zn(e.relayUrls, { kinds: [qe], "#p": [o], since: Z() - 10 }, (N) => {
    if (d !== "waiting" && d !== "found" && d !== "picked" || Vo(N)) return;
    let C = null;
    try {
      const B = JSON.parse(N.content);
      typeof B.senderPublicKey == "string" && typeof B.payload == "string" && (C = B);
    } catch {
      C = null;
    }
    if (C) {
      if (d !== (e.create ? "picked" : "found") || N.pubkey !== w) return;
      if (e.to) {
        p = C, K("paired");
        return;
      }
      try {
        f = Zc(C, t);
      } catch {
        return;
      }
      K("paired");
      return;
    }
    let O;
    try {
      O = JSON.parse(n.nip44Decrypt(N.pubkey, N.content));
    } catch {
      return;
    }
    if (d === "waiting" && Number.isSafeInteger(O.found) && O.found >= 10 && O.found <= 99) {
      if (So(O.code) !== r) return;
      w = N.pubkey, y = e.create ? $a() : O.found, d = "found";
      return;
    }
    if (e.create && d === "found" && N.pubkey === w && O.pick !== void 0) {
      if (O.pick !== y) return K("ended");
      d = "picked", v && clearTimeout(v), v = setTimeout(() => K("expired"), jd * 1e3);
      return;
    }
    O.end === !0 && N.pubkey === w && K("ended");
  }), D(), m = setInterval(D, e.republishMs ?? 2e3), v = setTimeout(() => K("expired"), Math.max(0, l - Z()) * 1e3), {
    code: r,
    expires: l,
    state: () => ({ status: d, ...y !== void 0 ? { number: y } : {}, ...f ? { opened: f } : {}, ...p ? { sealed: p } : {}, ...d === "picked" && w ? { phone: w } : {} }),
    async send(N) {
      if (d !== "picked" || !w) throw new Error("No phone typed this headset's number.");
      const C = n.signEvent({ kind: qe, created_at: Z(), tags: [["p", w], ["expiration", String(Z() + Ao)]], content: N });
      await c.publishAll(C, 6e3);
    },
    cancel: () => {
      K("ended"), b();
    },
    async tell(N) {
      if (!(d !== "paired" || k || !w))
        try {
          const C = n.nip44Encrypt(w, JSON.stringify({ signedIn: N }));
          await c.publishAll(n.signEvent({ kind: qe, created_at: Z(), tags: [["p", w], ["expiration", String(Z() + Ao)]], content: C }), 6e3);
        } finally {
          b();
        }
    }
  };
}
function Jp(e) {
  const t = new q(ne()), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = async (l) => {
    if (n.has(l.id)) return;
    let c = () => {
    };
    const d = { said: null, heard: new Promise((y) => c = y), close: () => {
    }, hear: () => c() };
    n.set(l.id, d), d.close = await zn(e.relayUrls, { kinds: [qe], "#p": [t.getPublicKey()], since: Z() - 10 }, (y) => {
      if (!(y.pubkey !== l.key || Vo(y)))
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
    const y = new L([...e.relayUrls]), f = () => y.publishAll(t.signEvent({ kind: qe, created_at: Z(), tags: [["p", l.key], ["e", l.id], ["expiration", String(Z() + Ao)]], content: c }), 6e3);
    try {
      await f();
    } catch (g) {
      throw y.closeAll(), g;
    }
    if (d <= 0) return y.closeAll();
    const p = setInterval(() => void f().catch(() => []), Al), w = setTimeout(i, d);
    s = () => {
      clearInterval(p), clearTimeout(w), y.closeAll();
    };
  };
  return {
    async find(l, { waitMs: c = 6e3, settleMs: d = 2e3 } = {}) {
      const y = So(l);
      if (!y) return [];
      const f = /* @__PURE__ */ new Map();
      await new Promise((w) => {
        let g = null, m = () => {
        };
        const v = () => {
          m(), w();
        }, k = setTimeout(v, c);
        zn(e.relayUrls, { kinds: [qe], since: Z() - Po }, (_) => {
          const b = Jd(_, Z());
          if (!b || b.hint !== Ba(y, b.salt, b.key)) return;
          const K = f.get(b.key);
          (!K || K.at <= b.at) && f.set(b.key, b), g || (g = setTimeout(() => {
            clearTimeout(k), v();
          }, d));
        }).then((_) => m = _);
      });
      const p = [];
      for (const w of [...f.values()].sort((g, m) => m.at - g.at).slice(0, Bd))
        await Pl(y, w.salt, w.key) === w.hash && (o.set(w.key, y), p.push(w));
      return p;
    },
    async found(l) {
      const c = o.get(l.key);
      if (!c) throw new Error("That headset wasn't found by its code here.");
      const d = $a();
      return await a(l, t.nip44Encrypt(l.key, JSON.stringify({ found: d, code: c })), qp), d;
    },
    async end(l) {
      await a(l, t.nip44Encrypt(l.key, JSON.stringify({ end: !0 })));
    },
    async answer(l, c) {
      await r(l).catch(() => {
      }), await a(l, JSON.stringify(c), Wp);
    },
    async outcome(l, { waitMs: c = 45e3 } = {}) {
      const d = n.get(l.id);
      return d ? (await Promise.race([d.heard, new Promise((y) => setTimeout(y, c))]), d.close(), n.delete(l.id), d.said !== null && i(), d.said) : null;
    },
    stop: i,
    async pick(l, c, { waitMs: d = 25e3 } = {}) {
      const y = t.getPublicKey();
      return new Promise((f) => {
        let p = () => {
        }, w = !1;
        const g = (v) => {
          w || (w = !0, clearTimeout(m), p(), f(v));
        }, m = setTimeout(() => g(null), d);
        zn(e.relayUrls, { kinds: [qe], "#p": [y], since: Z() - 10 }, (v) => {
          if (!(v.pubkey !== l.key || Vo(v)))
            try {
              const k = JSON.parse(v.content).phrase;
              if (!k || typeof k.senderPublicKey != "string" || typeof k.payload != "string") return;
              const _ = JSON.parse(t.nip44Decrypt(k.senderPublicKey, k.payload));
              typeof _.phrase == "string" && g(_.phrase);
            } catch {
            }
        }).then((v) => {
          if (p = v, w) return v();
          a(l, t.nip44Encrypt(l.key, JSON.stringify({ pick: c }))).catch(() => g(null));
        });
      });
    }
  };
}
const ia = (e) => e.then(
  () => {
  },
  () => {
  }
);
class Hp {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, o) {
    if (t === null) {
      const i = Promise.all([this.alone, ...this.lanes.values()]).then(o, o);
      return this.alone = ia(i), this.lanes.clear(), i;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(o, o);
    return this.lanes.set(t, ia(r)), r;
  }
}
const Yp = 3 * 6e4;
class zp {
  constructor(t, o = Date.now, n = (r, s) => new Ut(r, { connectTimeoutMs: s })) {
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
    return o === void 0 ? !1 : this.now() - o < Yp ? !0 : (this.failedAt.delete(t), !1);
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
function Qp(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const Xp = {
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
}, Zp = /* @__PURE__ */ new Set(["loadProfile", "profileContent", "ecashMints"]);
function ew(e) {
  return e.startsWith("nip46") || e === "ecashPeek" || e === "drivePeek" || e === "receiptsPeek" || Zp.has(e);
}
function tw(e) {
  return Xp[e] ?? null;
}
const nw = 24 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = Od(globalThis.fetch.bind(globalThis), j()));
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
let et = null, Pe = null, aa = Nd, xn = Md, le = null, co = null, Un = null, U = null, A = [...Ga], F = [...Va];
const h = new nh();
h.onClosedUnder = () => iw();
let qo = !1, Wo = !1;
function ca(e) {
  qo || (A = e.vaultRelays), Wo || (F = e.discoveryRelays);
}
const rw = 1500, zs = new Hp();
let I = null, lo = Date.now();
const ow = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), Kl = "bitlogin:taken-back:v1:";
async function la(e) {
  try {
    const t = await h.get(Kl + e);
    return (t ? Ia(JSON.parse(t)) : null) ?? ko;
  } catch {
    return ko;
  }
}
function $n(e, t) {
  try {
    return Ia(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function Fe() {
  X(), I && S(I), I = null;
}
Yd(Fe);
let sn = !1, an = null;
async function Bn() {
  u.signerOnly && u.site && await h.set($c(u.site), "1").catch(() => {
  });
}
let Qn = "";
function Te() {
  return an !== null && u.signer === an;
}
const sw = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function iw() {
  sn || (sn = !0, aw().finally(() => sn = !1));
}
async function aw() {
  if (!u.signer || !u.everydayPrivateKey || Te()) return;
  const e = u.signer, t = e.getPublicKey(), o = u.signerOnly, n = u.site;
  await lh(
    () => ih(h, { pubkey: t, signerOnly: o, site: n, keptSlot: oe(t) }),
    () => u.signer === e
  ) !== !1 || u.signer !== e || !u.everydayPrivateKey || (an = e, Qn = t, lw(u.everydayPrivateKey.slice(), [...u.relays]), at({ notify: "signed-out", why: "storage-cleared" }), zs.run(null, async () => {
    u.signer === e && Fe();
  }).catch(() => {
  }).finally(() => {
    an === e && (an = null);
  }));
}
async function cw(e) {
  const t = _e, o = dh(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...A])].slice(0, 16), r = Zn(n);
  try {
    const s = await Sl({ signer: t.signer, store: new Ks(), relays: r }, o);
    if (s.unsaved) throw new Error(fh(yh(o.keep)));
    return { ...s, mints: [...new Set(s.tokens.map((i) => i.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function ua() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const Rl = 60 * 6e4;
let Tl = Rl, _e = null;
function lw(e, t) {
  da(), _e = { signer: new q(e), relays: t, timer: setTimeout(da, Tl) };
}
function da() {
  _e && (clearTimeout(_e.timer), _e.signer.destroy(), _e = null);
}
async function vt() {
  const e = await Ee(h);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !I && (await Yt(h) === "locked" || (await ue(h)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, Se.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function R() {
  if (Te()) throw new Error(sw);
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function ge() {
  const e = R();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const jo = "bitlogin:world-counts:v1:", uw = "bitlogin:follows-seen:v1:", dw = "bitlogin:bag-kept:v1:", yw = "bitlogin:bag-day:v1:", Jo = /* @__PURE__ */ new Map();
async function Ae(e, t, o, n = !0) {
  const r = `${jo}${e}:${t}`;
  let s = Jo.get(r);
  if (!s)
    try {
      const c = n ? JSON.parse(await h.get(r) ?? "[]") : [];
      s = Array.isArray(c) ? c.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-o.hourly) : [];
    } catch {
      s = [];
    }
  const i = Vu(o, s), a = Date.now(), l = i.take(a);
  return Jo.set(r, i.times()), l && n && await h.set(r, JSON.stringify(i.times())).catch(() => {
  }), l;
}
function uo() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function X() {
  Xn.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function ya(e) {
  return X(), u.pendingRecovery = e, u.signer = new q(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, Ho(
    e.currentRecoveryPayload.connection_vault_root ? z(e.currentRecoveryPayload.connection_vault_root) : void 0
  ), Qo(), {
    everydayPublicKey: e.everydayPublicKey,
    accountId: e.accountId,
    generalRelays: e.generalRelays,
    dmRelays: e.dmRelays,
    chainWarning: e.chainWarning,
    everydayKeyDerived: e.everydayKeyDerived
  };
}
function Ho(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && S(t);
}
async function xe() {
  if (sn || Te() || !u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await Ee(h);
  e && !I && (await rn(h), await Yo());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, o = e && I ? I : null;
  await dr(h, t, o);
  const n = P(u.everydayPrivateKey);
  await dr(h, t, o, oe(n));
  const r = Vc(await ue(h), n, Date.now() / 1e3);
  for (const s of r.dropped) await be(h, oe(s));
  await Ge(h, r.list), await Nl();
}
async function Yo() {
  for (const e of await ue(h)) await be(h, oe(e.pubkey));
  await Ge(h, []);
}
async function fa(e, t) {
  const o = u.everydayPrivateKey ? P(u.everydayPrivateKey) : "";
  let n = await ue(h);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await Ns(h, e, oe(r.pubkey));
    s ? (await dr(h, s, t, oe(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await be(h, oe(r.pubkey)), n = Yn(n, r.pubkey));
  }
  await Ge(h, n);
}
async function Fn(e) {
  let t = "";
  const o = await Ns(h, I, e, (n) => t = n);
  return o ? (X(), u.signer = new q(o.everydayPrivateKey), u.everydayPrivateKey = o.everydayPrivateKey, u.accountId = o.accountId, u.recoveryPublicKey = o.recoveryPublicKey, u.activeCredentialEvent = o.activeCredentialEvent, u.activeRecoveryEvent = o.activeRecoveryEvent, u.everydayKeyDerived = o.everydayKeyDerived ?? !1, u.connectionVaultRoot = o.connectionVaultRoot ?? null, u.vaultKnown = o.vaultEnabled !== void 0, await Nl(), Ol(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: o.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function Nl() {
  if (!u.signer || sn || Te()) return;
  const e = u.signer.getPublicKey();
  await rh(h, { pubkey: e, npub: tn(e) });
}
function j() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const yo = "bitlogin:held:v1:", Qs = 3e3, ha = 2500, Xn = new zp(Qs), $ = (e) => {
  const t = new L(e, {
    connectTimeoutMs: Qs,
    connectionFor: Xn.connectionFor,
    notWaitedFor: Xn.notWaitedFor,
    heard: Xn.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = ha) => o(n, Math.min(r, ha)), t;
}, fw = 1500, Zn = (e) => {
  const t = $(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, fw), t;
}, mt = (e) => rp(e, (t) => $([t]));
function tt() {
  if (!Da(j())) throw new Error("That is done at BitLogin's own address.");
}
function fo(e) {
  if (e === void 0) return j();
  const t = Ce(e);
  if (!t || !Da(j())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function zo() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new Xf(u.connectionVaultRoot.slice()), u.vault;
}
function jt(e) {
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
async function er() {
  const e = zo(), t = await e.listConnections({ relayUrls: A, store: h });
  return {
    vault: e,
    connections: t.connections.filter((o) => o.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function ho(e) {
  const { vault: t, connections: o } = await er(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let ct = null, Ne = null;
function pa(e) {
  at({ notify: "nip46-auth-url", url: e });
}
function Jt() {
  if (!ct) throw new Error("No remote signer is connected.");
  return ct;
}
function Gn() {
  Ne && (Ne.abort.abort(), S(Ne.clientSecretKey), Ne = null);
}
function Cl(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function wa(e, t) {
  ct && Cl(ct.client), ct = { client: e, userPubkey: t };
}
async function Vn(e) {
  const { signer: t } = R();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const o = t.getPublicKey(), n = $([.../* @__PURE__ */ new Set([...u.relays, ...A])].slice(0, 12));
  let r = [];
  try {
    const l = (await n.queryQuorum({ kinds: [gi], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events).filter((c) => c.kind === gi && c.pubkey === o && M(c)).sort((c, d) => d.created_at - c.created_at)[0];
    r = [...new Set((l?.tags ?? []).filter((c) => c[0] === "relay").map((c) => Ju(c[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = Jh(t, jh(e, u.site), Date.now() / 1e3), i = $(r);
  try {
    return (await i.publishAll(s, 6e3)).filter((a) => a.result.ok).length;
  } finally {
    i.closeAll();
  }
}
async function ga(e) {
  const { signer: t } = R(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(he);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...A])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${he}`);
  const r = $(n);
  let s, i = !1;
  try {
    const a = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    i = a.respondedCount > 0, s = a.outcomes.flatMap((l) => l.events).filter((l) => l.kind === e.kind && l.pubkey === o && M(l)).sort((l, c) => c.created_at - l.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!i) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${he[0].toLowerCase()}${he.slice(1)}`);
  if (e.kind === 0 && !Rd(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${he}`);
  if (e.kind === 10002 && !Td(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${he}`);
}
let cn = null;
const po = () => {
  const e = cn;
  if (cn = null, !!e) {
    e.wait();
    for (const t of e.closers)
      try {
        t();
      } catch {
      }
  }
};
async function Qo() {
  if (!u.everydayPrivateKey || u.signerOnly) return;
  const e = Math.floor(Date.now() / 1e3);
  await h.set(Ht(P(u.everydayPrivateKey)), mo({ at: e, checkedAt: e, seenAt: 0 })).catch(() => {
  }), Ol();
}
async function Ol() {
  if (!u.signer || !Xo()) return;
  const e = u.signer, t = j(), o = e.getPublicKey(), n = `${Et}:${o}`, s = ((l) => {
    try {
      return typeof l == "string" ? _o(JSON.parse(l)) : null;
    } catch {
      return null;
    }
  })(await h.get(n).catch(() => {
  })) ?? vi;
  if (!mi(s, t)) return;
  const i = [.../* @__PURE__ */ new Set([...H(u.relays), ...A])].slice(0, 12), a = $(i);
  try {
    const l = await a.queryQuorum({ kinds: [rt], authors: [o], "#d": [Et], limit: 2 }, 5e3);
    if (l.respondedCount < Math.min(2, i.length) || u.signer !== e) return;
    const c = Date.now() / 1e3, d = Ma(l.outcomes.flatMap((m) => m.events), o, Et, c);
    let y = null;
    if (d) {
      try {
        y = _o(JSON.parse(e.nip44Decrypt(o, d.content)));
      } catch {
        y = null;
      }
      if (!y) return;
    }
    const f = bi(y ?? vi, s);
    if (!mi(f, t)) return void await h.set(n, Yr(f)).catch(() => {
    });
    const p = bi(f, { apps: [{ site: t, at: Math.floor(c) }] }), w = e.signEvent({
      kind: rt,
      created_at: Math.max(Math.floor(c), (d?.created_at ?? 0) + 1),
      tags: [["d", Et]],
      content: e.nip44Encrypt(o, Yr(p))
    });
    se(await a.publishAll(w, 6e3)) >= Math.min(2, i.length) && await h.set(n, Yr(p)).catch(() => {
    });
  } catch {
  } finally {
    a.closeAll();
  }
}
async function va(e, t, o) {
  const n = zu(e), r = async () => Yu(await h.get(n).catch(() => {
  }), Date.now() / 1e3);
  let s = o ? null : await r();
  for (let y = 0; s?.pending && y < 6e3; y += 300)
    await new Promise((f) => setTimeout(f, 300)), s = await r();
  if (s?.pending) return null;
  if (s) return s;
  const i = Date.now() / 1e3;
  await h.set(n, JSON.stringify({ at: Math.floor(i), pending: !0 })).catch(() => {
  });
  const a = $(t);
  let l, c;
  try {
    [l, c] = await Promise.all([
      a.queryQuorum({ kinds: [rt], authors: [e], "#d": [Wn], limit: 2 }, 5e3),
      a.queryQuorum({ kinds: [Ue], authors: [e], limit: 2 }, 5e3)
    ]);
  } catch (y) {
    throw await h.delete(n).catch(() => {
    }), y;
  } finally {
    a.closeAll();
  }
  const d = { at: Math.floor(i), asked: t.length, answered: l.respondedCount, records: l.outcomes.flatMap((y) => y.events).slice(0, 24), lists: c.outcomes.flatMap((y) => y.events).slice(0, 24) };
  return await h.set(n, JSON.stringify(d)).catch(() => {
  }), d;
}
async function wo(e, t, o) {
  const n = Wu(await h.get(wi(e)).catch(() => {
  }));
  if (!t) return n;
  const r = n ? bo(n, t, o) : t;
  return await h.set(wi(e), Eo(r)).catch(() => {
  }), r;
}
let Ml = !1;
const Xo = () => !u.signerOnly && !u.deviceGrant && !Ml && !!j() && !qu.includes(j()), hw = "bitlogin:lifted:v1:";
function qn(e) {
  const t = e, o = dn(t.site);
  if (!o) throw new Error("Not a site.");
  const n = typeof t.family == "string" && x(t.family) && me(o, t.family) ? t.family : null;
  return { site: o, family: n };
}
function ma(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 2e5 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const ce = (e) => Object.assign(new Error(`carry: ${e}`), { code: `carry-${e}` });
async function Zo(e, t, o = "") {
  if (u.signerOnly && !Ji.has(e) && !(u.vr && Bh.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !Ji.has(e) && !Fh(e, t, (n) => ai.some((r) => r.pubkey === n) || we(j())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !xh.has(e)) throw Object.assign(new Error(kd), { code: "from-phone" });
  switch (I && e !== "configure" && Date.now() - lo > Se.idleSec * 1e3 && Fe(), ow.has(e) || (lo = Date.now()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return vt();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (R(), await Ee(h) && !I) throw new Error("Unlock first.");
      const n = await Ah(h, t.pin, I ?? void 0);
      return await fa(I, n), I && S(I), I = n, await xe(), vt();
    }
    case "lockSetDevice": {
      if (R(), !I) throw new Error("Turn the lock on first.");
      const n = t, r = z(String(n.prfOutput));
      try {
        await Kh(h, I, String(n.credentialId), r);
      } finally {
        S(r);
      }
      return vt();
    }
    case "lockRemoveDevice": {
      if (R(), !I) throw new Error("Turn the lock on first.");
      return await Rh(h), vt();
    }
    case "lockDisable": {
      if (R(), await Ee(h) && !I) throw new Error("Unlock first.");
      return await fa(I, null), await rn(h), I && S(I), I = null, await xe(), vt();
    }
    case "lockNow": {
      if (!I) throw new Error("The lock is not on.");
      return Fe(), vt();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = z(n.prfOutput);
        try {
          r = await Nh(h, s);
        } finally {
          S(s);
        }
      } else
        r = await Th(h, n.pin);
      if (r.ok) {
        I && S(I), I = r.lockKey, lo = Date.now();
        const s = await Fn();
        if (s.restored) return { ok: !0, left: Se.tries, removed: !1, ...s };
        if (await Yt(h) === "none" && (await ue(h)).length > 0) return { ok: !0, left: Se.tries, removed: !1, restored: !1 };
        await rn(h), Fe(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (Fe(), await Yo(), await $i(h), await Wt(h)), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return et && S(et), et = ne(), { recipientPublicKey: P(et) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = R(), r = ne(), s = t;
      try {
        return Hi(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...u.profile ? { profile: u.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...I ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: u.relays
        });
      } finally {
        S(r);
      }
    }
    // The receiving side, last: open it with the throwaway key, which is
    // then gone. What results is a signer-only session, in memory. It is
    // never written to the session cache or the public record.
    // ---- What the embedded signer remembers for a site (signerGrant.ts) ----
    // Keep this hand-off for the site that asked, so the user is not asked again on its next page load. Only a
    // session that arrived by a hand-off is ever kept this way: a full session is never written as a grant.
    case "signerKeep": {
      const { everydayPrivateKey: n } = R();
      if (!u.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, s = Date.now() / 1e3;
      if (!u.remember) return { kept: !1 };
      if (u.app && u.app.site !== r.site || u.site && u.site !== r.site) throw new Error("This hand-off was for another site.");
      const i = u.family ?? u.memberOf;
      if (i && !me(r.site, i)) throw new Error("This hand-off was for another site.");
      u.family && !(await Y(h, r.site, s))?.permissions && await gt(h, r.site);
      const a = Mh({ site: r.site, app: u.app, family: i, more: pe(u.more) });
      let l = !0;
      for (const c of a) {
        if (u.app && i && c.site === i) {
          const d = await Y(h, i, s);
          if (d && P(d.everydayPrivateKey) === P(n)) continue;
        }
        l = await Ke(
          h,
          {
            site: c.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && i && c.site === i ? Oo(s) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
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
      const n = t.family, r = typeof n == "string" && x(n) ? await re(h, n) : null;
      return r ? { pubkey: P(r.key) } : {};
    }
    // Who is signed in to BitLogin, for a world's frame on BitLogin's own storage (docs/storage-access.md SA8, decided
    // 2026-12-09: being known needs no ask, acting does). Only the public key, name and picture.
    // A frame on its own store (a world's partition) is told nothing, as before.
    case "knownVisitor": {
      if (!Le) return {};
      const n = No(await h.get(wn).catch(() => {
      }));
      if (!n) return {};
      const r = (await ue(h).catch(() => [])).find((i) => i.pubkey === n.pubkey), s = r?.name || n.name;
      return { pubkey: n.pubkey, ...s ? { name: s } : {}, ...r?.picture ? { picture: r.picture } : {} };
    }
    // ---- Carrying a world's own store into BitLogin's own, once (docs/storage-access.md SA6) ----
    // Asked by BitLogin's own signer frame in a world, the first time it runs on BitLogin's own storage, of two workers
    // of its own: this one on BitLogin's own storage, and one on the world's own store, started for this alone. Only
    // that world's site and its family, as the browser reported them. Sealed from one to the other: the page that
    // passes it sees nothing but the sealed box. Nothing is ever written the other way.
    case "liftReady": {
      if (!Le) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = qn(t), s = Date.now() / 1e3, i = `${hw}${n}`;
      if (await h.get(i)) return { to: null, grant: !1, familyGrant: !1, guest: !1 };
      await h.set(i, String(Math.floor(s)));
      const a = !await Y(h, n, s), l = !!r && !await Y(h, r, s), c = !!r && ve(r);
      return !a && !l && !c ? { to: null, grant: a, familyGrant: l, guest: c } : { to: await io(h, s), grant: a, familyGrant: l, guest: c };
    }
    case "liftSeal": {
      if (Le) throw new Error("Only a world's own store gives what it kept.");
      const { site: n, family: r } = qn(t), s = t;
      if (typeof s.to != "string" || !/^[0-9a-f]{64}$/u.test(s.to)) throw new Error("No box to seal to.");
      const i = Date.now() / 1e3, a = [s.grant === !0 ? await Y(h, n, i) : null, s.familyGrant === !0 && r ? await Y(h, r, i) : null].filter((c) => c !== null), l = s.guest === !0 && r && ve(r) ? await re(h, r) : null;
      try {
        if (!a.length && !l) return { sealed: null };
        const c = ne();
        try {
          const d = new q(c.slice()), y = JSON.stringify({ grants: a.map(Ih), ...l ? { guest: l.phrase } : {} });
          return { sealed: { senderPublicKey: d.getPublicKey(), payload: d.nip44Encrypt(s.to, y) } };
        } finally {
          S(c);
        }
      } finally {
        for (const c of a) S(c.everydayPrivateKey);
        l && S(l.key);
      }
    }
    case "liftOpen": {
      if (!Le) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = qn(t), s = ma(t.sealed), i = await ao(h, Date.now() / 1e3);
      if (!i || !s)
        throw i && S(i), new Error("Nothing to open.");
      let a;
      try {
        a = JSON.parse(new q(i.slice()).nip44Decrypt(s.senderPublicKey, s.payload));
      } finally {
        S(i);
      }
      const l = Date.now() / 1e3, c = [];
      for (const y of Array.isArray(a.grants) ? a.grants.slice(0, 2) : []) {
        const f = Lh(y);
        if (f)
          try {
            if (f.site !== n && f.site !== r || await Y(h, f.site, l)) continue;
            await Ke(h, f, l) && c.push(f.site);
          } finally {
            S(f.everydayPrivateKey);
          }
      }
      let d = null;
      if (typeof a.guest == "string" && r && ve(r)) {
        const y = await re(h, r);
        y ? (d = await Vp(h, r, a.guest).catch(() => null) === P(y.key) ? "same" : "apart", S(y.key)) : d = await oa(h, r, a.guest).then(() => "kept").catch(() => null);
      }
      return { kept: c, guest: d };
    }
    // The panel's own sign-in, carried at the press of "Stay signed in across worlds" (SA6): the panel's worker, on its
    // own store, seals the account it is signed in as to a one-time key on BitLogin's own storage. The same account,
    // signed in there once, and from then on in every world. Never where BitLogin's own storage has its lock on: a
    // sign-in there turns the lock off, and that is the person's to do.
    case "liftSessionReady": {
      if (!Le) throw new Error("Only BitLogin's own storage takes a sign-in.");
      return await Ee(h) ? { to: null, why: "locked" } : { to: await io(h, Date.now() / 1e3) };
    }
    case "liftSessionSeal": {
      if (Le) throw new Error("Only a world's own store gives its sign-in.");
      const n = t.to;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No box to seal to.");
      const s = u.signer && !u.signerOnly && u.everydayPrivateKey && u.accountId && u.recoveryPublicKey && u.activeCredentialEvent && u.activeRecoveryEvent ? {
        everydayPrivateKey: u.everydayPrivateKey.slice(),
        accountId: u.accountId,
        recoveryPublicKey: u.recoveryPublicKey,
        activeCredentialEvent: u.activeCredentialEvent,
        activeRecoveryEvent: u.activeRecoveryEvent,
        ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot.slice() } : {},
        ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
        everydayKeyDerived: u.everydayKeyDerived
      } : await Ns(h, I).catch(() => null);
      if (!s) return { sealed: null };
      const i = ne();
      try {
        const a = new q(i.slice()), l = JSON.stringify({
          key: Array.from(s.everydayPrivateKey, (c) => c.toString(16).padStart(2, "0")).join(""),
          accountId: s.accountId,
          recoveryPublicKey: s.recoveryPublicKey,
          activeCredentialEvent: s.activeCredentialEvent,
          activeRecoveryEvent: s.activeRecoveryEvent,
          ...s.connectionVaultRoot ? { vaultRoot: Array.from(s.connectionVaultRoot, (c) => c.toString(16).padStart(2, "0")).join("") } : {},
          ...typeof s.vaultEnabled == "boolean" ? { vaultEnabled: s.vaultEnabled } : {},
          ...typeof s.everydayKeyDerived == "boolean" ? { everydayKeyDerived: s.everydayKeyDerived } : {}
        });
        return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n, l) } };
      } finally {
        S(i), S(s.everydayPrivateKey), s.connectionVaultRoot && S(s.connectionVaultRoot);
      }
    }
    case "liftSessionOpen": {
      if (!Le) throw new Error("Only BitLogin's own storage takes a sign-in.");
      const n = ma(t.sealed), r = await ao(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && S(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new q(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        S(r);
      }
      const i = (c) => typeof c == "string" && /^[0-9a-f]{64}$/u.test(c) ? Uint8Array.from(c.match(/.{2}/gu), (d) => Number.parseInt(d, 16)) : null, a = i(s.key), l = (c) => !!c && typeof c == "object" && typeof c.id == "string";
      if (!a || typeof s.accountId != "string" || typeof s.recoveryPublicKey != "string" || !l(s.activeCredentialEvent) || !l(s.activeRecoveryEvent))
        throw a && S(a), new Error("That isn't a sign-in.");
      if (await Ee(h))
        return S(a), { session: "locked" };
      if (await Yt(h) !== "none") {
        const c = P(a), d = {
          everydayPrivateKey: a,
          accountId: s.accountId,
          recoveryPublicKey: s.recoveryPublicKey,
          activeCredentialEvent: s.activeCredentialEvent,
          activeRecoveryEvent: s.activeRecoveryEvent,
          ...i(s.vaultRoot) ? { connectionVaultRoot: i(s.vaultRoot) } : {},
          ...typeof s.vaultEnabled == "boolean" ? { vaultEnabled: s.vaultEnabled } : {},
          everydayKeyDerived: s.everydayKeyDerived === !0
        };
        try {
          await dr(h, d, null, oe(c));
          const y = Vc(await ue(h), c, Date.now() / 1e3);
          for (const f of y.dropped) await be(h, oe(f));
          await Ge(h, y.list);
        } finally {
          S(a), d.connectionVaultRoot && S(d.connectionVaultRoot);
        }
        return { session: "beside" };
      }
      X(), u.signer = new q(a.slice()), u.everydayPrivateKey = a, u.accountId = s.accountId, u.recoveryPublicKey = s.recoveryPublicKey, u.activeCredentialEvent = s.activeCredentialEvent, u.activeRecoveryEvent = s.activeRecoveryEvent, u.connectionVaultRoot = i(s.vaultRoot), u.vaultKnown = typeof s.vaultEnabled == "boolean", u.everydayKeyDerived = s.everydayKeyDerived === !0, u.signerOnly = !1;
      try {
        await xe();
      } finally {
        Fe();
      }
      return { session: "kept" };
    }
    case "liftDone": {
      if (Le) throw new Error("Only a world's own store lets go what it kept.");
      const { site: n, family: r } = qn(t), s = t;
      for (const i of Array.isArray(s.kept) ? s.kept : []) (i === n || r && i === r) && await gt(h, i);
      return s.guest === !0 && r && await so(h, r).catch(() => {
      }), { done: !0 };
    }
    case "signerRestore": {
      const n = t, r = Dh(await Y(h, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && x(n.family) && me(n.site, n.family) ? n.family : null, i = r ?? (s ? await Y(h, s, Date.now() / 1e3) : null);
      if (!i || s && i.site !== s) {
        const a = n.family !== void 0 && x(n.family) && me(n.site, n.family) && ve(n.family) ? n.family : null, l = a ? n.guest === !0 ? await Mp(h, a).catch(() => null) : await re(h, a) : null;
        return l ? (X(), u.signer = new q(l.key), u.everydayPrivateKey = l.key, u.signerOnly = !0, u.app = null, u.site = n.site, await Bn(), u.guest = a, u.remember = !1, u.profile = null, u.relays = [], u.more = [], { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + nw, signed: [], guest: !0 }) : { restored: !1 };
      }
      return X(), u.signer = new q(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.signerOnly = !0, u.app = i.permissions ? { site: i.site, permissions: i.permissions } : null, u.site = s ? n.site : i.site, await Bn(), u.family = s, u.memberOf = !s && i.memberOf ? i.memberOf : null, u.device = i.device ?? null, u.deviceGrant = i.deviceGrant ?? null, u.vr = i.vr === !0, u.profile = i.profile ?? null, u.remember = !0, u.grantAt = no(i), u.relays = i.relays ?? [], u.more = s ? [] : i.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...i.deviceGrant ? { deviceGrant: i.deviceGrant, identity: i.deviceGrant.pubkey } : {},
        ...i.vr ? { vr: !0 } : {},
        until: i.until,
        ...i.name ? { name: i.name } : {},
        ...i.profile ? { profile: i.profile } : {},
        signed: i.signed,
        ...i.signedPass ? { signedPass: i.signedPass } : {},
        check: pi(Date.now() / 1e3, no(i), i.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...u.more.length ? { more: pe(u.more) } : {},
        ...i.permissions ? { permissions: i.permissions, signedSensitive: i.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = R();
      if (!u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, s = Date.now() / 1e3, i = await Y(h, u.family && me(r.site, u.family) ? u.family : r.site, s);
      return i && P(i.everydayPrivateKey) === P(n) && await Ke(
        h,
        { ...i, signed: Array.isArray(r.signed) ? r.signed : [], ...Array.isArray(r.signedPass) ? { signedPass: r.signedPass } : {}, ...i.permissions ? { signedSensitive: Array.isArray(r.signedSensitive) ? r.signedSensitive : [] } : {} },
        s
      ), {};
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await gt(h, n);
      const r = t.family, s = r && x(r) && me(n, r) ? await Y(h, r, Date.now() / 1e3) : null, i = s && u.everydayPrivateKey && P(s.everydayPrivateKey) === P(u.everydayPrivateKey), a = u.family ?? u.memberOf ?? (i ? r : null);
      a && me(n, a) && await gt(h, a), await h.delete(yo + n).catch(() => {
      });
      for (const l of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        Jo.delete(`${jo}${l}:${n}`), await h.delete(`${jo}${l}:${n}`).catch(() => {
        });
      return {};
    }
    // The receipts BitLogin's own page handed a site's signer (docs/paying.md): the person's, for that site's own
    // listings. Kept beside the site's grant, so a page loaded again still knows what its visitor holds (owner,
    // 2026-11-21). They are signed notes and no secret; each is checked again where it is used. A signer-only
    // session only, and only for the site its hand-off was sealed for.
    case "signerHold":
    case "signerHeld": {
      const { signer: n } = R();
      if (!u.signerOnly) throw new Error("Only a site's signer holds receipts for it.");
      const r = Ce(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const i = t.receipts, a = (Array.isArray(i) ? i.slice(0, hi) : []).filter((l) => !!l && typeof l == "object" && l.kind === 30078 && typeof l.content == "string" && l.content.length <= 8e3 && M(l));
        return await h.set(yo + r, JSON.stringify({ pubkey: s, receipts: a })), {};
      }
      try {
        const i = JSON.parse(await h.get(yo + r) ?? "null");
        return { receipts: i?.pubkey === s && Array.isArray(i.receipts) ? i.receipts.slice(0, hi) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      Pi();
      const n = t, r = Ce(n.site);
      if (!r) throw new Error("That is not a site.");
      return Pe?.cancel(), Pe = await sa({ relayUrls: A, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: Pe.code, expires: Pe.expires };
    }
    case "pairPoll": {
      if (!Pe) return { status: "ended" };
      const n = Pe.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      Pe = null;
      const r = n.opened;
      return X(), u.signer = new q(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, await Bn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return Pe?.cancel(), Pe = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !xn) throw new Error("That isn't offered yet.");
      const r = Ce(n.site);
      if (!r) throw new Error("That is not a site.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("That is not a signer's key.");
      le?.cancel();
      const s = n.wants === void 0 || n.create === !0 ? null : Er(n.wants), i = s && _r(r, s) ? s : void 0;
      return le = await sa({ relayUrls: A, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", to: n.to, ...n.create === !0 ? { create: !0 } : {}, ...i ? { wants: i } : {} }), { code: le.code, expires: le.expires };
    }
    case "headsetPoll": {
      if (!le) return { status: "ended" };
      const n = le.state();
      return n.status === "paired" && (co = le, le = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // Way 1, after the hand-off: whether the world took the grant, told to the phone that sent it, so the phone says
    // "Signed in on the headset" rather than "Sent." (2026-12-07). Once; the key is wiped after.
    case "headsetTell": {
      const n = co;
      return co = null, n && await n.tell(t.signedIn === !0), {};
    }
    // The guest's phrase, sealed by the world's signer to the phone that typed this page's number: passed on, unread.
    case "headsetSend": {
      const n = t.sealed;
      if (!le || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await le.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts, docs/site-family.md). The site is
    // the signer page's, which the browser vouches for; only the exact addresses there are answered.
    case "carryReady": {
      const n = String(t.site ?? "");
      if (!fi.includes(n)) throw ce("address");
      if (u.signer || await re(h, qt) || await h.get("bitlogin:session:v1") !== void 0 || await Y(h, n, Date.now() / 1e3) || await Y(h, qt, Date.now() / 1e3)) throw ce("taken");
      return { to: await io(h, Date.now() / 1e3) };
    }
    case "carrySeal": {
      const n = t, r = String(n.site ?? "");
      if (!Gu.includes(r)) throw ce("address");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw ce("box");
      const s = await re(h, Hu);
      if (!s) throw ce("none");
      try {
        if (!await Fp(h, Date.now() / 1e3)) throw ce("slow");
        const i = ne();
        try {
          const a = new q(i.slice());
          return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n.to, JSON.stringify({ phrase: s.phrase })) } };
        } finally {
          S(i);
        }
      } finally {
        S(s.key);
      }
    }
    case "carryOpen": {
      const n = t, r = String(n.site ?? "");
      if (!fi.includes(r)) throw ce("address");
      const s = Fu(n.sealed), i = await ao(h, Date.now() / 1e3);
      if (!i) throw ce("expired");
      try {
        if (!s) throw ce("box");
        if (u.signer || await re(h, qt) || await h.get("bitlogin:session:v1") !== void 0 || await Y(h, r, Date.now() / 1e3) || await Y(h, qt, Date.now() / 1e3)) throw ce("taken");
        let a;
        try {
          a = JSON.parse(new q(i.slice()).nip44Decrypt(s.senderPublicKey, s.payload)).phrase;
        } catch {
          throw ce("box");
        }
        if (typeof a != "string") throw ce("box");
        return { pubkey: await oa(h, qt, a).catch(() => Promise.reject(ce("box"))) };
      } finally {
        S(i);
      }
    }
    case "guestSeal": {
      const n = t.to;
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await re(h, u.guest);
      if (!r || P(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = ne();
      try {
        const i = new q(s.slice());
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        S(s), S(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = U?.offers.get(String(n.offer ?? ""));
      if (!xn) throw new Error("That isn't offered yet.");
      if (!U || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || U.picked) throw new Error("Not the number the headset shows.");
      const s = await U.phone.pick(r, n.number);
      if (!s)
        throw U = null, new Error("Not the number the headset shows.");
      return U.picked = { offer: r.id, pubkey: await Ip(h, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return le?.cancel(), le = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      U?.phone.stop(), U = { phone: Jp({ relayUrls: A }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
      const n = await U.phone.find(String(t.code ?? ""));
      for (const r of n) U.offers.set(r.id, r);
      return { offers: n };
    }
    case "pairFound":
    case "pairEnd": {
      const n = U?.offers.get(String(t.offer ?? ""));
      if (!U || !n) throw new Error("That headset isn't being paired here.");
      if (e === "pairEnd")
        return await U.phone.end(n), U = null, {};
      const r = U.numbers.get(n.id);
      if (r !== void 0) return { number: r };
      const s = await U.phone.found(n);
      return U.numbers.set(n.id, s), { number: s };
    }
    case "pairAnswer": {
      const { everydayPrivateKey: n } = R();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = U?.offers.get(String(r.offer ?? ""));
      if (!U || !s) throw new Error("That headset isn't being paired here.");
      if (s.to || Pi(), s.create && (U.picked?.offer !== s.id || U.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = U.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: p } = U;
        throw U = null, await p.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !x(r.family) || !me(s.site, r.family) || !ve(r.family))) throw new Error("Not that site's family.");
      const a = st(ee(16)), l = ne(), c = r.vr === !0;
      if (c && !xn) throw new Error("VR way isn't offered yet.");
      const d = aa && !c ? ne() : null;
      let y = null;
      if (d) {
        const p = typeof r.family == "string" ? r.family : null, w = p ? ve(p) : Pa(s.site) !== null, g = I ? 86400 : w ? Cd : 7 * 86400;
        y = u.signer.signEvent(Kd({ device: P(d), origin: p ?? s.site, expires: Math.floor(Date.now() / 1e3) + g, label: s.device }));
      }
      try {
        const p = s.wants && s.to && !d ? { site: s.site, permissions: s.wants } : void 0, w = Hi(d ?? n, s.to ?? s.key, l, p, {
          site: s.site,
          ...u.profile ? { profile: u.profile } : {},
          remember: !0,
          ...typeof r.family == "string" ? { family: r.family } : {},
          ...I ? { visitOnly: !0 } : {},
          at: Date.now() / 1e3,
          relays: u.relays,
          device: a,
          ...y ? { deviceGrant: y } : {},
          ...c ? { vr: !0 } : {}
        });
        await U.phone.answer(s, w);
      } finally {
        S(l);
      }
      Un = { phone: U.phone, offer: s }, U = null;
      const f = d ? P(d) : null;
      return d && S(d), { device: a, ...f ? { deviceKey: f } : {} };
    }
    // Way 1 on the phone, after "Sent.": what the headset said of it. true: the world took it; false: it didn't; null:
    // no word within the wait (the headset page closed, or its relays went quiet).
    case "pairOutcome": {
      const n = Un;
      if (!n) return { signedIn: null };
      const r = await n.phone.outcome(n.offer);
      return Un === n && (Un = null), { signedIn: r };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await Vn({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await Vn({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (R(), !u.signerOnly || !u.vr || !u.site) throw new Error(he);
      const n = ki(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(he);
      return await ga(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = R();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(he);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((w) => typeof w == "string" && /^[0-9a-f]{64}$/u.test(w)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > _d) throw new Error(he);
      const i = n.getPublicKey(), a = [.../* @__PURE__ */ new Set([...u.relays, ...A, ...F])].slice(0, 12);
      if (a.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const l = $(a);
      let c = [];
      try {
        c = (await l.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((w) => w.events);
      } finally {
        l.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = s.map((w) => c.find((g) => g.id === w && Sd(g, { me: i, site: u.site, family: d })) ?? null);
      if (y.some((w) => !w)) throw new Error(`Only notes you posted through this world can be deleted from here. ${he}`);
      const f = y.map(Pd);
      if (r.dry === !0) return { lines: f };
      const p = n.signEvent(Ad(y, r.reason, u.site, Date.now() / 1e3));
      return Vn({ deleted: s.length }).catch(() => 0), { lines: f, event: p };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    // The apps the person signed in to with the widget inside them (TB11.2): for /sites/, on BitLogin's own page. Each
    // with when it was first signed in at, and when it was last taken back, if it was.
    case "signedInList": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = Date.now() / 1e3, i = $([.../* @__PURE__ */ new Set([...H(u.relays), ...A])].slice(0, 12));
      let a;
      try {
        a = (await i.queryQuorum({ kinds: [rt], authors: [r], "#d": [Et, Wn], limit: 4 }, 5e3)).outcomes.flatMap((g) => g.events);
      } finally {
        i.closeAll();
      }
      const l = Ma(a, r, Et, s);
      let c = null;
      try {
        c = l ? _o(JSON.parse(n.nip44Decrypt(r, l.content))) : null;
      } catch {
        c = null;
      }
      const d = Mn(a, r, s), y = await wo(r, d ? $n(n, d.content) : null, s), f = await la(r), p = y ? bo(y, f, s) : f, w = (g) => {
        const m = p.sites.find((v) => v.site === g)?.before ?? 0;
        return Math.max(m, p.allBefore);
      };
      return { apps: (c?.apps ?? []).map((g) => ({ ...g, ...w(g.site) >= g.at ? { takenBackAt: w(g.site) } : {} })) };
    }
    case "vrPayments": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = $([.../* @__PURE__ */ new Set([...u.relays, ...A, ...F])].slice(0, 12));
      try {
        const i = await s.queryQuorum({ kinds: [or], authors: [r], limit: 200 }, 5e3), a = /* @__PURE__ */ new Set(), l = [];
        for (const c of i.outcomes.flatMap((d) => d.events)) {
          if (c.kind !== or || c.pubkey !== r || a.has(c.id) || !M(c)) continue;
          a.add(c.id);
          let d = null;
          try {
            d = Bu(n.nip44Decrypt(r, c.content));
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
      if (R(), !u.signerOnly || !u.vr) return {};
      u.vr = !1;
      const n = u.family ?? u.site, r = n ? await Y(h, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: s, ...i } = r;
        await Ke(h, i, Date.now() / 1e3);
      }
      return {};
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), i = $([.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8));
      let a;
      try {
        a = Ie((await i.queryQuorum({ kinds: [Ue], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        i.closeAll();
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...A])].slice(0, 16), c = $(l);
      try {
        const d = await c.queryQuorum({ kinds: [Dn], authors: [s], "#d": [Ei], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: l.length };
        const y = d.outcomes.flatMap((m) => m.events).filter((m) => m.kind === Dn && m.pubkey === s).sort((m, v) => v.created_at - m.created_at)[0], f = Math.floor(Date.now() / 1e3), p = n.signEvent({ ...bd(y ? zr(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), g = (await c.publishAll(p, 6e3)).filter((m) => m.result.ok).length;
        return { ok: g >= Math.min(2, l.length), accepted: g, of: l.length };
      } finally {
        c.closeAll();
      }
    }
    case "handoffAccept": {
      if (!et) throw new Error("No hand-off was begun here.");
      const n = et;
      et = null;
      let r;
      try {
        r = Zc(t, n);
      } finally {
        S(n);
      }
      const s = u.guest, i = s ? await re(h, s).catch(() => null) : null;
      return s && i && P(i.key) === P(r.key) && await so(h, s), X(), u.signer = new q(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, await Bn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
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
      const { signer: n } = R(), r = n.getPublicKey(), s = t.profile !== !1, i = [.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8);
      if (i.length === 0) return {};
      const a = $(i);
      try {
        const [l, c] = await Promise.all([
          s ? a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          a.queryQuorum({ kinds: [Ue], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = l ? Fi(l.outcomes.flatMap((y) => y.events), r) : null, u.relays = Ie(c.outcomes.flatMap((y) => y.events), r);
        const d = u.profile;
        d && !u.signerOnly && await zs.run("profile", async () => {
          u.signer === n && await Ge(h, _h(await ue(h), r, d));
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
      const { signer: n } = R(), r = t, s = n.getPublicKey(), i = Date.now() / 1e3, a = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, l = $([.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8));
      let c;
      try {
        c = Ie((await l.queryQuorum({ kinds: [Ue], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        l.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...c, ...A])].slice(0, 16), y = $(d);
      try {
        const f = await y.queryQuorum({ kinds: [rt], authors: [s], "#d": [Wn], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const p = Mn(f.outcomes.flatMap((b) => b.events), s, i), w = p ? $n(n, p.content) : null, g = await la(s), m = $u(bo(w ?? ko, g, i), a, i), v = n.signEvent({
          kind: rt,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(i), (p?.created_at ?? 0) + 1),
          tags: [["d", Wn]],
          content: n.nip44Encrypt(s, Eo(m))
        }), k = se(await y.publishAll(v, 6e3)), _ = k >= Math.min(2, d.length);
        return _ && await h.set(Kl + s, Eo(m)).catch(() => {
        }), { ok: _, accepted: k, of: d.length };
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
      po();
      const n = t.on === !0, r = t.widget === !0, { signer: s } = R();
      if (!n) return {};
      let i = "", a = "signerCheck", l;
      if (r) {
        if (!Xo()) return {};
        i = j(), a = "widgetCheck", l = (H(u.relays).length ? H(u.relays) : A).slice(0, Vt.relays);
      } else {
        if (!u.signerOnly || !u.site || u.deviceGrant) return {};
        i = u.family ?? u.site;
        const g = await Y(h, i, Date.now() / 1e3);
        if (!g) return {};
        l = (H(g.relays).length ? H(g.relays) : A).slice(0, Vt.relays);
      }
      const c = s.getPublicKey(), d = u.signer;
      let y = 0, f;
      const p = () => {
        clearTimeout(f), f = setTimeout(async () => {
          if (y = Date.now(), u.signer !== d) return po();
          (await Zo(a, { site: i, fresh: !0 }).catch(() => ({ state: "ok" }))).state === "ended" && (po(), at({ notify: "taken-back" }));
        }, Math.max(500, y + Vt.checkEverySec * 1e3 - Date.now()));
      }, w = ju(c, Math.floor(Date.now() / 1e3) - Vt.skewSec);
      cn = { closers: [], wait: () => clearTimeout(f) };
      for (const g of l) {
        const m = new Ut(g, { connectTimeoutMs: Qs }), v = cn;
        m.subscribeLive(w, (k) => {
          k.kind === rt && k.pubkey === c && p();
        }).then((k) => {
          if (cn !== v) return k.close(), void m.close();
          v.closers.push(() => (k.close(), m.close()));
        }).catch(() => m.close());
      }
      return {};
    }
    case "signerCheck": {
      const { signer: n } = R();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, s = Date.now() / 1e3, i = await Y(h, r, s);
      if (!i) return { state: "ok" };
      const a = n.getPublicKey(), l = no(i), c = pi(s, l, i.checkedAt ?? 0), d = t.fresh === !0;
      if (c === "fresh" && !d) return { state: "ok" };
      if (i.deviceGrant) {
        const v = i.deviceGrant.pubkey, k = $([.../* @__PURE__ */ new Set([...H(i.relays), ...A])].slice(0, 12));
        let _;
        try {
          _ = await k.queryQuorum({ kinds: [Dn], authors: [v], "#d": [Ei], limit: 2 }, 5e3);
        } finally {
          k.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const b = _.outcomes.flatMap((K) => K.events).filter((K) => zr(K, v).length || K.kind === Dn).sort((K, D) => D.created_at - K.created_at)[0];
        return b && Ed(zr(b, v), a, l) ? (await gt(h, r), X(), { state: "ended" }) : _.respondedCount === 0 ? { state: c === "overdue" ? "stale" : "ok" } : (await Ke(h, { ...i, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const y = await va(a, [.../* @__PURE__ */ new Set([...H(i.relays), ...A])].slice(0, 12), d);
      if (!y) return { state: c === "overdue" ? "stale" : "ok" };
      if (u.signer !== n) return { state: "ok" };
      const f = Mn(y.records, a, s), p = f ? $n(n, f.content) : null, w = await wo(a, p, s);
      if (w && ud(w, r, l, i.device))
        return await gt(h, r), X(), { state: "ended" };
      if (w && i.vr && dd(w, r, l)) {
        u.vr = !1;
        const { vr: v, ...k } = i;
        return await Ke(h, { ...k, checkedAt: y.at }, s), { state: "vr-off" };
      }
      if (!yd({
        asked: y.asked,
        answered: y.answered,
        seenAt: i.seenAt ?? 0,
        newestAt: f ? f.created_at : null,
        readable: p !== null
      })) return { state: c === "overdue" ? "stale" : "ok" };
      const m = Ie(y.lists, a);
      return await Ke(
        h,
        {
          ...i,
          checkedAt: y.at,
          seenAt: Math.max(i.seenAt ?? 0, p && f ? f.created_at : 0),
          ...m.length ? { relays: m } : {}
        },
        s
      ), m.length && (u.relays = m), { state: "ok" };
    }
    // The widget inside an application (2026-12-09, docs/take-back.md TB11): its own full session, at the address it is
    // on, checked against the take-back record as a signer's grant is, by TB3's rule and TB5's clocks. Ended, the
    // session is signed out here, as its own Sign out does. Stale (three days with no check that learned anything):
    // said, and the widget asks the person to sign in again.
    case "widgetCheck": {
      const { signer: n } = R();
      if (!Xo()) return { state: "ok" };
      const r = j(), s = n.getPublicKey(), i = Date.now() / 1e3;
      let a = Iu(await h.get(Ht(s)).catch(() => {
      }));
      a || (a = { at: Lu, checkedAt: Math.floor(i) - Vt.checkEverySec, seenAt: 0 }, await h.set(Ht(s), mo(a)).catch(() => {
      }));
      const l = xu(i, a), c = t.fresh === !0;
      if (l === "fresh" && !c) return { state: "ok" };
      const d = await va(s, [.../* @__PURE__ */ new Set([...H(u.relays), ...A])].slice(0, 12), c);
      if (u.signer !== n || !d) return { state: "ok" };
      const y = Mn(d.records, s, i), f = y ? $n(n, y.content) : null, p = await wo(s, f, i), w = Uu({ site: r, check: a, due: l, round: d, known: p, newestAt: y ? y.created_at : null, readable: f !== null });
      return w.state !== "ok" ? (await h.delete(Ht(s)).catch(() => {
      }), await Zo("logout", {}), { state: w.state }) : (w.check && await h.set(Ht(s), mo(w.check)).catch(() => {
      }), { state: "ok" });
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = R();
      if (!u.signerOnly || !ld(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = bh({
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
      const { signer: n, everydayPrivateKey: r, site: s } = ge(), i = t, a = it(r, n.getPublicKey());
      try {
        const l = Mu({ conversationKey: a, world: s, slot: i.slot, data: i.data, nowSeconds: Date.now() / 1e3 });
        if (!l || !await Ae("save", s, Du)) throw new Error("refused");
        return n.signEvent(l);
      } finally {
        S(a);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = ge(), i = it(r, n.getPublicKey());
      try {
        const a = Ou(i, s, t.slot);
        if (!a) throw new Error("refused");
        return { d: a };
      } finally {
        S(i);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = ge(), i = t.event;
      if (!M(i)) throw new Error("refused");
      const a = it(r, n.getPublicKey());
      try {
        const l = Cu(i, { conversationKey: a, pubkey: n.getPublicKey(), world: s });
        if (!l) throw new Error("refused");
        return l;
      } finally {
        S(a);
      }
    }
    // ---- Following from inside a world (NSWP-14; embedded/follows.ts). Only for a world the user let do this, by
    // name, in the window. The world hands over their newest follow list and one change; what is signed is that
    // list with that change and nothing else. A follow list replaces the last, so before a world's word is
    // believed this worker looks at the user's own relays itself: a world that is behind, or that says there is
    // no list where one merely couldn't be reached, is refused.
    case "worldFollow": {
      const { signer: n, site: r } = ge();
      if (!u.more.includes("follows")) throw new Error("refused");
      const s = t, i = n.getPublicKey(), a = s.list === null ? null : yi(s.list, i);
      if (s.list !== null && !a) throw new Error("refused");
      const l = uw + i;
      let c = 0;
      try {
        const g = Number(await h.get(l));
        Number.isSafeInteger(g) && g > 0 && (c = g);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...H(u.relays), ...F, ...A])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const g = $(d);
        try {
          const m = await g.queryQuorum({ kinds: [Gt], authors: [i], limit: 2 }, 3500);
          y = m.respondedCount;
          for (const v of m.outcomes.flatMap((k) => k.events))
            v.created_at > f && yi(v, i) && (f = v.created_at);
        } catch {
        } finally {
          g.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (c = Math.max(c, f), c && await h.set(l, String(c)).catch(() => {
      }), !Tu(a, { answered: y, newestAt: f })) throw new Error("refused");
      const p = Nu({ list: a, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: i, nowSeconds: Date.now() / 1e3, seen: c });
      if (!p || !await Ae("follow", r, cd)) throw new Error("refused");
      const w = n.signEvent(p);
      return await h.set(l, String(Math.max(c, w.created_at))).catch(() => {
      }), w;
    }
    // ---- One thing a world offers, put in its visitor's bag (docs/bag-add.md; embedded/bag.ts). For a guest,
    // unasked; for an account, only for a world the user let do this, by name, in the window. The world names one
    // item. The bag it is put in is this worker's own finding: the newest of what the person's relays hold, what
    // this signer last signed or found, and what the world handed over, each believed only by its signature. A bag
    // replaces the last, so nothing is signed unless enough relays answered. Never a removal, never a reorder.
    case "worldBagAdd": {
      const { signer: n, site: r } = ge(), s = () => u.signer === n && (!!u.guest || u.more.includes("items"));
      if (!s()) throw new Error("refused");
      const i = t, a = (ae) => ({ why: ae }), l = Eu(i.item);
      if (!l) return a("item");
      const [, c, d] = l.split(":");
      if (!await Ae("bag-look", r, sd, !1)) return a("slow");
      const y = n.getPublicKey(), f = H(u.relays), p = [.../* @__PURE__ */ new Set([...f, ...F, ...A])].slice(0, 12);
      if (p.length === 0) return a("unread");
      const w = (Array.isArray(i.hints) ? i.hints : []).filter((ae) => typeof ae == "string" && ae.length <= Hr.hintChars), g = we(j()), m = [.../* @__PURE__ */ new Set([...H(w, Hr.hints), ...g ? w.filter((ae) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(ae)) : []])].filter((ae) => !p.includes(ae)).slice(0, Hr.hints);
      let v = null, k = !1, _ = null;
      const b = $(p), K = m.length ? $(m) : null;
      try {
        const [ae, Tn, Gr] = await Promise.all([
          b.queryQuorum({ kinds: [Su], authors: [y], "#d": [_u], limit: 2 }, 4e3),
          b.queryQuorum({ kinds: [li], authors: [c], "#d": [d], limit: 2 }, 4e3),
          K ? K.queryQuorum({ kinds: [li], authors: [c], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        k = Pu(ae.outcomes, f), v = ui(ae.outcomes.flatMap((ht) => ht.events), y), _ = Au([...Tn.outcomes, ...Gr?.outcomes ?? []].flatMap((ht) => ht.events), l);
      } catch {
      } finally {
        b.closeAll(), K?.closeAll();
      }
      if (!s()) throw new Error("refused");
      if (!k) return a("unread");
      if (!_ || u.guest && id(_)) return a("item");
      const D = dw + y;
      let N = null;
      try {
        N = JSON.parse(await h.get(D) ?? "null");
      } catch {
      }
      const C = ui([v, N, i.bag], y);
      C && C !== Ku(N, y) && await h.set(D, JSON.stringify(C)).catch(() => {
      });
      const O = Ru(C, l, Date.now() / 1e3);
      if (!O) return a("item");
      if ("had" in O) return { event: C, had: !0 };
      if ("full" in O) return a("full");
      const B = yw + r;
      let J = di(null, Date.now());
      try {
        J = di(JSON.parse(await h.get(B) ?? "[]"), Date.now());
      } catch {
      }
      if (!J.ok || !await Ae("bag-add", r, ad)) return a("slow");
      await h.set(B, JSON.stringify([...J.times, Date.now()])).catch(() => {
      });
      const Me = n.signEvent(O.next);
      return await h.set(D, JSON.stringify(Me)).catch(() => {
      }), { event: Me };
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = ge(), s = t, i = ku({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ae("score", r, od)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = ge(), s = t, i = bu({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ae("achieve", r, rd)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = ge();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = t, i = mu(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ae("seal", r, nd)) throw new Error("refused");
      return i;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = ge();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await Ae("unwrap", r, td, !1)) throw new Error("refused");
      const s = vu(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = ge();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = gu(t.relays, Date.now() / 1e3);
      if (!s || !await Ae("reach", r, ed)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = R(), r = uo(), s = t, i = n.getPublicKey(), a = r.permissions.sign.some((l) => pu.includes(l));
      if (!wu(r.permissions, i, s.peerPublicKey) && !(a && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = R(), r = uo(), s = t;
      if (!hu(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = R(), r = uo(), s = t.event;
      if (!M(s)) throw new Error("refused");
      const i = fu(r.permissions, n.getPublicKey(), s), a = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const l of i)
        try {
          return { text: a ? n.nip04Decrypt(l, s.content) : n.nip44Decrypt(l, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = gy(t.uri), s = new Ti({
        clientSecretKey: ne(),
        pointer: r,
        onAuthUrl: pa
      });
      try {
        await s.connect();
        const i = await s.getUserPublicKey();
        return wa(s, i), Gn(), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = A.slice(0, 2);
      Gn();
      const s = ne(), i = st(ee(16));
      return Ne = { clientSecretKey: s, relayUrls: r, secret: i, abort: new AbortController() }, { uri: vy({
        clientPubkey: P(s),
        relayUrls: r,
        secret: i,
        name: n.appName?.trim() || "BitLogin",
        perms: ["sign_event", "nip44_encrypt", "nip44_decrypt", "nip04_encrypt", "nip04_decrypt"]
      }) };
    }
    case "nip46NostrconnectAwait": {
      const n = Ne;
      if (!n) throw new Error("No signer-connection attempt is in progress.");
      let r;
      try {
        ({ signerPubkey: r } = await by({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (i) {
        throw Ne === n && Gn(), i;
      }
      if (Ne !== n) throw new Error("This signer-connection attempt was superseded.");
      Ne = null;
      const s = new Ti({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: pa
      });
      try {
        const i = await s.getUserPublicKey();
        return wa(s, i), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46SignEvent": {
      const n = t;
      return Jt().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await Jt().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await Jt().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await Jt().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await Jt().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = ct;
      return ct = null, Gn(), n && Cl(n.client), {};
    }
    case "configure": {
      const n = t;
      return qo = !!n.vaultRelayUrls?.length, Wo = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (A = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (F = n.discoveryRelayUrls), n.deviceKeys === !0 && we(j()) && (aa = !0), n.vrWay === !0 && we(j()) && (xn = !0), n.ownPage === !0 && we(j()) && (Ml = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < Rl && we(j()) && (Tl = n.keepOnlyMs), ca(Jn(await Wa(h))), (!qo || !Wo) && cy(h).then(ca, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && x(n.fromGuest) && ve(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await re(h, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const i = n.fromPaired === !0 && !n.importKey && !r ? await Lp(h, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !i) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const a = n.importKey ? await Sf({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: A }) : await bc({ loginName: n.loginName, password: n.password, vaultRelayUrls: A, ...s ? { recoveryPhrase: s.phrase } : i ? { recoveryPhrase: i } : {} });
      if (i && await xp(h), r) {
        const l = Date.now() / 1e3;
        await Ke(h, { site: r, everydayPrivateKey: a.everydayPrivateKey, until: Oo(l), at: Math.floor(l), signed: [] }, l), await so(h, r);
      }
      return X(), u.signer = new q(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.credentialEvent, u.activeRecoveryEvent = a.recoveryEvent, u.everydayKeyDerived = a.everydayKeyDerived, Ho(a.connectionVaultRoot, a.vaultSudoKey), await xe(), await Qo(), {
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
      const r = kc(t.nsecOrHex), s = P(r), i = { everydayPublicKey: s, npub: tn(s) };
      return r.fill(0), i;
    }
    case "login": {
      const n = t, r = await Pf({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: A,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return X(), u.signer = new q(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, Ho(r.connectionVaultRoot, r.vaultSudoKey), await xe(), await Qo(), !r.rollbackWarning && !r.relayDisagreementWarning && Oi({
        relayUrls: A,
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
      const n = t, r = await Af({
        phrase: n.phrase,
        vaultRelayUrls: A,
        discoveryRelayUrls: F,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return ya(r);
    }
    case "previewPhraseRebuild": {
      const r = await Kf({ phrase: t.phrase, vaultRelayUrls: A, discoveryRelayUrls: F });
      return { ...r, npub: tn(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await Rf({ phrase: t.phrase, vaultRelayUrls: A, discoveryRelayUrls: F });
      return ya(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await Tf({
        recovered: u.pendingRecovery,
        newLoginName: n.newLoginName,
        newPassword: n.newPassword,
        vaultRelayUrls: A,
        store: h
      });
      return u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.refreshedRecoveryEvent, u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery = null, await xe(), {
        locatorPublicKey: r.locatorPublicKey,
        credentialEventId: r.credentialEvent.id,
        refreshedRecoveryEventId: r.refreshedRecoveryEvent.id
      };
    }
    case "changePassword": {
      const n = t, r = await Nf({
        loginName: n.loginName,
        oldPassword: n.oldPassword,
        newPassword: n.newPassword,
        vaultRelayUrls: A,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return u.activeCredentialEvent = r.newCredentialEvent, u.recoveryPublicKey = r.recoveryPublicKey, u.activeRecoveryEvent = r.recoveryCapsuleEvent, await xe(), {
        newLocatorPublicKey: r.newLocatorPublicKey,
        newGeneration: r.newGeneration,
        tombstoneAcknowledgedCount: r.tombstoneAcknowledgedCount,
        deletionAcknowledgedCount: r.deletionAcknowledgedCount
      };
    }
    case "publishProfileAndRelayLists": {
      const n = t, { everydayPrivateKey: r } = R();
      return rf({
        everydayPrivateKey: r,
        name: n.name,
        about: n.about,
        picture: n.picture,
        generalRelays: n.generalRelays,
        dmRelays: n.dmRelays,
        discoveryRelays: F
      });
    }
    case "getPublicKey": {
      const { signer: n } = R();
      return { publicKey: n.getPublicKey() };
    }
    case "signEvent": {
      const { signer: n } = R(), r = t;
      if (u.signerOnly) {
        if (u.app) {
          const i = Qu(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        if (u.guest) {
          const i = u.site ? Xu(r, u.site, Date.now() / 1e3) : null;
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        const s = u.vr && u.site ? ki(r, u.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await ga(s);
          const i = n.signEvent(s);
          return Vn({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), i;
        }
        if (Zu(r.kind) !== "ordinary") throw new Error("refused");
      }
      return n.signEvent({ kind: r.kind, tags: r.tags, content: r.content, created_at: r.created_at });
    }
    case "nip44Encrypt": {
      const { signer: n } = R(), r = t;
      return { ciphertext: n.nip44Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip44Decrypt": {
      const { signer: n } = R(), r = t;
      return { plaintext: n.nip44Decrypt(r.peerPublicKey, r.payload) };
    }
    case "nip04Encrypt": {
      const { signer: n } = R(), r = t;
      return { ciphertext: n.nip04Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip04Decrypt": {
      const { signer: n } = R(), r = t;
      return { plaintext: n.nip04Decrypt(r.peerPublicKey, r.payload) };
    }
    case "exportIdentity": {
      const { everydayPrivateKey: n, signer: r } = R();
      return { nsec: yu(n), npub: tn(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (R(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return pd({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: A,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Oi({
        relayUrls: A,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return bf({
        relayUrls: A,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "getSessionStatus":
      return Te() ? { unlocked: !1, signerOnly: !1 } : { unlocked: !!u.signer, everydayPublicKey: u.signer?.getPublicKey(), signerOnly: u.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession":
      return !I && await Yt(h) === "locked" ? { restored: !1, locked: !0 } : Fn();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "", r = Yn(await ue(h), n);
      return n && await be(h, oe(n)), r.length > 0 && n ? (await Ge(h, r), X(), await be(h), await Wt(h), {}) : (Fe(), await rn(h), await Yo(), await $i(h), await Wt(h), {});
    }
    // ---- Several accounts on one device (docs/account-switching.md) ----
    // Who is kept here, and which of them is signed in. Public keys and what their own profiles call them.
    case "accountsList": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      return { accounts: (await ue(h)).map((r) => ({ ...r, active: r.pubkey === n })) };
    }
    // Switch to a kept account: its own slot is opened, on this device, with no password and no relay. With the
    // lock on and locked, it says so, and nothing changes.
    case "accountsSwitch": {
      if (u.signerOnly) throw new Error("A signer-only session cannot switch accounts.");
      const n = String(t.pubkey ?? ""), r = await ue(h);
      if (!r.some((i) => i.pubkey === n)) return { restored: !1 };
      if (!I && await Yt(h, oe(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await Fn(oe(n));
      return !s.restored || s.everydayPublicKey !== n ? (X(), await be(h, oe(n)), await Ge(h, Yn(r, n)), await be(h), await Wt(h), { restored: !1 }) : (await xe(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return X(), await be(h), await Wt(h), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await be(h, oe(n)), await Ge(h, Yn(await ue(h), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = R();
      return { token: lp(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = R(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const l = $(s);
        try {
          i = Ie((await l.queryQuorum({ kinds: [Ue], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          l.closeAll();
        }
      }
      const a = Zn([.../* @__PURE__ */ new Set([...i, ...A, ...e.startsWith("blossom") ? F : []])].slice(0, 16));
      try {
        const l = { signer: n, store: h, relays: a };
        if (e === "driveLoad") return await ap(l);
        if (e === "driveSave") return await cp(l, t);
        const c = async () => {
          const v = await a.queryQuorum({ kinds: [Qt], authors: [r], limit: 2 }, 4e3);
          if (v.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const k = v.outcomes.flatMap((_) => _.events).filter((_) => _.kind === Qt && _.pubkey === r && M(_)).sort((_, b) => b.created_at - _.created_at)[0];
          return k ? ll(k) : [];
        };
        if (e === "blossomSetServers") {
          const v = [...new Set((t.servers ?? []).map(ds).filter(Boolean))].slice(0, us.servers);
          if (v.length === 0) throw new Error("Name at least one file server, by its https address.");
          const k = n.signEvent({ kind: Qt, created_at: Math.floor(Date.now() / 1e3), tags: v.map((_) => ["server", _]), content: "" });
          if (se(await a.publishAll(k, 6e3)) < Math.min(2, a.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: v };
        }
        if (t.ranked !== !0) return { mine: await c(), ranked: [] };
        const d = mt(a.relayUrls), [y, f, p] = await Promise.all([
          c(),
          d.queryQuorum({ kinds: [Qt], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [Gt], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), w = p.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey === r && v.kind === Gt && M(v)).sort((v, k) => k.created_at - v.created_at)[0], g = new Set((w?.tags ?? []).filter((v) => v[0] === "p" && typeof v[1] == "string").map((v) => v[1])), m = new Map(f.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey !== r && M(v)).map((v) => [v.id, v]));
        return { mine: y, ranked: up([...m.values()], g) };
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
      R(), tt();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...A])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const s = mt(r);
      try {
        const i = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), a = i.outcomes.flatMap((c) => c.events), l = a.filter((c) => c.kind === 0 && c.pubkey === n && M(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { name: Fi(a, n)?.name ?? "", address: l ? du(l.content, { local: we(j()) }) : "", answered: i.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      R(), tt();
      const n = t, r = Ka(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = we(j()), i = (Array.isArray(n.relays) ? n.relays : []).filter((c) => typeof c == "string" && c.length <= 200 && (/^wss:\/\//u.test(c) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(c))).slice(0, 6), a = [.../* @__PURE__ */ new Set([...i, ...u.relays, ...F])].slice(0, 12);
      if (a.length === 0) return { event: null, answered: !1 };
      const l = mt(a);
      try {
        const c = await l.queryQuorum({ kinds: [30078], authors: [ci(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: c.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === ci(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && M(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: c.respondedCount > 0 };
      } finally {
        l.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = R();
      tt();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const i = ai.some((y) => y.endpoint === s.origin) || we(j()) && we(s.origin);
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
      const { signer: n } = R();
      tt();
      const r = t;
      if (!si(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), i = $([.../* @__PURE__ */ new Set([...u.relays, ...A, ...F])].slice(0, 12));
      try {
        const a = await i.queryQuorum({ kinds: [30078], authors: [s], "#d": [ii(r.scope, r.subject)], limit: 4 }, 5e3), l = a.outcomes.flatMap((f) => f.events), c = ii(r.scope, r.subject), d = uu(l, { scope: r.scope, subject: r.subject, root: [s] }), y = l.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((p) => p[0] === "d" && p[1] === c) && f.created_at <= Date.now() / 1e3 + 600).sort((f, p) => p.created_at - f.created_at || (f.id < p.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = R();
      tt();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, i = r.scope === "user-allow" || r.scope === "user-deny" ? lu({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!i || !si(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(i) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = R();
      tt();
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const c = mt(s);
        try {
          i = Ie((await c.queryQuorum({ kinds: [Ue], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          c.closeAll();
        }
      }
      const a = [.../* @__PURE__ */ new Set([...i, ...A])].slice(0, 16), l = e === "receiptsLoad" || e === "receiptsKeep" ? mt(a) : Zn(a);
      try {
        const c = { signer: n, store: h, relays: l };
        return e === "paySettingsLoad" ? await ep(c) : e === "paySettingsSave" ? await tp(c, t) : e === "receiptsLoad" ? await Xh(c) : await Zh(c, t.receipts);
      } finally {
        l.closeAll();
      }
    }
    // The words of their newest profile note, to show what a proposed one would change. Read-only, and theirs.
    // A look signed once (docs/look-signed-once.md). Both for BitLogin's own page session only: a signer's session
    // (any world's frame) is refused these by the floor above, as it is not on SIGNER_ONLY_ACTIONS.
    case "lookCurrent": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("refused");
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...A])].slice(0, 10);
      if (s.length === 0) return { event: null, answered: !1 };
      const i = $(s);
      try {
        const a = await i.queryQuorum({ kinds: [oi], authors: [r], "#d": [cu], limit: 2 }, 3500);
        return { event: a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === oi && c.pubkey === r && M(c)).sort((c, d) => d.created_at - c.created_at)[0] ?? null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    case "lookSave": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || typeof r.content != "string" || typeof r.kind != "number" || typeof r.created_at != "number") throw new Error("refused");
      const s = { kind: r.kind, tags: r.tags, content: r.content, created_at: Math.floor(r.created_at) };
      if (!au(s) || Math.abs(s.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      const i = n.signEvent(s), a = n.getPublicKey();
      let l = [];
      const c = $([.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8));
      try {
        l = Ie((await c.queryQuorum({ kinds: [Ue], authors: [a], limit: 2 }, 4e3)).outcomes.flatMap((y) => y.events), a);
      } finally {
        c.closeAll();
      }
      const d = $([.../* @__PURE__ */ new Set([...l, ...u.relays, ...A])].slice(0, 16));
      try {
        return { event: i, accepted: se(await d.publishAll(i, 6e3)) };
      } finally {
        d.closeAll();
      }
    }
    case "profileContent": {
      const { signer: n } = R(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...A])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const i = $(s);
      try {
        const a = await i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), l = a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === 0 && c.pubkey === r && M(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { content: l ? l.content : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = R(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const i = mt(s);
      try {
        const [a, l] = await Promise.all([
          i.queryQuorum({ kinds: [el], "#k": [tl], limit: 500 }, 5e3),
          i.queryQuorum({ kinds: [Gt], authors: [r], limit: 2 }, 4e3)
        ]), c = l.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === Gt && M(f)).sort((f, p) => p.created_at - f.created_at)[0], d = new Set((c?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(a.outcomes.flatMap((f) => f.events).filter((f) => M(f)).map((f) => [f.id, f]));
        return { mints: zh([...y.values()], d) };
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
      if ((!u.signer || Te()) && _e) throw ua();
      const { signer: n, everydayPrivateKey: r } = R(), s = { signer: n, store: h, seed: () => Yi(r), lock: vn() }, i = t;
      return e === "ecashRepin" ? await bp(s, i.keysetId, i.keyset) : e === "ecashLaneGet" ? { state: await wp(s, i.keysetId) } : e === "ecashDraw" ? { state: await _p(s, i.keysetId, i.lane) } : e === "ecashReserve" ? await Sp(s, i.keysetId, i.amounts, i.keyset) : e === "ecashForward" ? { state: await Pp(s, i.keysetId, i.next) } : { output: await Ap(s, i.keysetId, i.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!u.signer || Te()) && _e) throw ua();
      const { signer: n, everydayPrivateKey: r } = R(), s = { signer: n, store: h, seed: () => Yi(r), lock: vn() }, i = t;
      return e === "ecashBlinded" ? { blinded: await gp(s, i.keysetId, i.from, i.count) } : { proofs: (await vp(s, i.keysetId, i.keyset, i.found)).map((a) => ({ id: a.id, amount: Number(a.amount), secret: a.secret, C: a.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (u.signer && !Te() || _e) return { keep: !0 };
      if (!u.signer && Qn && No(await h.get(wn).catch(() => {
      }))?.pubkey === Qn) {
        const n = await Fn();
        if (n.restored && n.everydayPublicKey === Qn) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = R();
      e === "receiptsPeek" && tt();
      const r = { signer: n, store: h };
      return e === "ecashPeek" ? await Tp(r) : e === "drivePeek" ? await ip(r) : await Qh(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!u.signer || Te()) && _e && e === "ecashRoll") return cw(t);
      const { signer: n } = R(), r = n.getPublicKey(), s = $([.../* @__PURE__ */ new Set([...F, ...A])].slice(0, 8)), i = s.queryQuorum({ kinds: [Ue], authors: [r], limit: 2 }, 4e3).then((d) => Ie(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => s.closeAll());
      let a = u.relays;
      if (a.length === 0) a = await i;
      else {
        const d = await Promise.race([i, new Promise((y) => setTimeout(() => y([]), rw))]);
        d.length && (a = d);
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...A])].slice(0, 16), c = Zn(l);
      try {
        const d = { signer: n, store: h, relays: c };
        if (e === "ecashLoad") return await Np(d);
        if (e === "ecashSetMints") return await Cp({ ...d, newKey: () => st(ne()) }, t.mints);
        if (e === "ecashKeepTrial") return await Op(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await Sl(d, y, () => at({ notify: "ecash-sealed", id: o }));
      } finally {
        c.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: zo().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a } = await er();
      return { connections: n.map(jt), rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a };
    }
    case "vaultSaveNwc": {
      const n = t, r = fo(n.site), s = zo(), i = Li(n.uri), a = n.label.trim().slice(0, 120) || "Wallet connection", { record: l, event: c } = await s.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: a,
        credential: i,
        application_binding: { origin: r, app_pubkey: null }
      });
      if (!(await s.publish({
        event: c,
        connectionId: l.connection_id,
        relayUrls: A,
        store: h
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await s.decryptEvent(c);
      return jt(y);
    }
    case "vaultFindForOrigin": {
      const n = fo(t.site), { connections: r } = await er(), s = r.find(
        (i) => i.record.connection_type === "nwc" && i.record.state === "active" && i.record.application_binding.origin === n
      );
      return { connection: s ? jt(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = fo(n.site), { connection: s } = await ho(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const i = s.record.application_binding.origin;
      if (i !== null && i !== r)
        throw new Error("That connection belongs to a different site.");
      const a = s.record.credential;
      return Mc(a), { uri: Gf(a) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await ho(n.connectionId), i = n.origin === null ? null : j(), { record: a, event: l } = await r.updateConnection(s, {
        application_binding: { origin: i, app_pubkey: null }
      });
      if (!(await r.publish({
        event: l,
        connectionId: a.connection_id,
        relayUrls: A,
        store: h
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(l);
      return jt(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: s } = await ho(n.connectionId), { record: i, event: a } = await r.deleteConnection(s);
      if (!(await r.publish({
        event: a,
        connectionId: i.connection_id,
        relayUrls: A,
        store: h
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const c = r.buildDeletionRequest(s.event.id), d = new L(A);
        await d.publishAll(c), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = j(), s = Li(n.uri), { connections: i } = await er(), a = i.find(
        (l) => l.record.connection_type === "nwc" && Vf(l.record.credential, s)
      );
      return a ? a.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: jt(a) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const pw = /* @__PURE__ */ new Set([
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
  "signedInList",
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
  "knownVisitor",
  "liftReady",
  "liftSeal",
  "liftOpen",
  "liftDone",
  "liftSessionReady",
  "liftSessionSeal",
  "liftSessionOpen",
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
  "widgetCheck",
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
Hd((e) => {
  const t = e.data;
  if (!t || typeof t != "object" || typeof t.id != "string") return;
  if (typeof t.action != "string" || !pw.has(t.action)) {
    const i = {
      id: t.id,
      ok: !1,
      error: `Unknown worker action: ${String(t.action)}`,
      errorName: "Error"
    };
    at(i);
    return;
  }
  const { id: o, action: n, payload: r } = e.data;
  (ew(n) ? (i) => i() : (i) => zs.run(tw(n), i))(() => Zo(n, r, o)).then(
    (i) => {
      at({ id: o, ok: !0, result: i });
    },
    (i) => {
      at(Qp(o, i));
    }
  );
});
