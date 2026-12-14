import "./bitlogin-shared-zfPpCngK.js";
import { a as we, b as lu, c as Va, d as qa } from "./bitlogin-shared-PTIqjWaJ.js";
import { aS as P, aT as ge, aU as Rn, aV as pi, aH as at, z as C, aW as Qe, aX as ct, aY as vs, aZ as To, a_ as uu, a$ as du, b0 as yu, b1 as fu, b2 as ro, b3 as wi, b4 as Wa, b5 as hu, b6 as pu, b7 as wu, b8 as $n, b9 as ms, aF as ve, ba as gu, bb as vu, bc as nn, bd as rn, be as on, bf as Ve, bg as Fe, bh as Ja, bi as ja, bj as yn, bk as bs, bl as yr, bm as ks, bn as Cr, bo as fr, bp as mu, aG as Bt, V as yt, bq as Mr, aI as ft, aJ as Q, aK as ce, br as Es, bs as bu, bt as Oo, aC as fn, w as hn, ai as sn, ac as gi, M as x, bu as te, az as hr, bv as Y, x as pn, W as wn, O as Ee, Q as No, J as ne, bw as Ss, bx as re, f as Ot, g as _s, P as Ha, c as Ya, by as za, bz as Qa, $ as ku, _ as Xa, a0 as vi, a1 as Eu, bA as gn, bB as ot, bC as Kt, bD as Ps, bE as Su, bF as _u, bG as Za, bH as pr, bI as Pu, bJ as Ku, bK as Au, bL as Ru, bM as ec, bN as Tu, bO as Ou, bP as Be, bQ as xe, bR as Jt, C as Nu, bS as Cu, bT as mi, bU as Mu, bV as bi, bW as ki, aR as Du, U as Ei, y as be, s as Si, bX as Iu, bY as Lu, bZ as xu, b_ as Uu, b$ as $u, c0 as Bu, c1 as Gu, c2 as Fu, c3 as Vu, c4 as qu, c5 as Wu, c6 as Ju, c7 as oo, c8 as ju, c9 as Hu, ca as _i, cb as Yu, cc as Pi, cd as zu, ce as Qu, cf as Xu, cg as Ki, ch as Ai, ci as Zu, cj as ed, ck as td, cl as nd, cm as rd, cn as od, co as sd, cp as Xt, cq as id, cr as jt, cs as Co, ct as ad, cu as Bn, cv as cd, cw as st, cx as er, cy as ld, cz as Mo, cA as Do, cB as Io, cC as ud, cD as At, cE as tc, cF as Lo, aL as wr, cG as Ri, ag as Ti, cH as Ht, af as dd, cI as Oi, cJ as Ni, ab as yd, cK as fd, cL as nc, cM as hd, cN as Ci, cO as pd, cP as Mi, cQ as wd, cR as gd, cS as Di, cT as Ii, cU as Li, cV as so, cW as vd, cX as md, ap as bd, aq as kd, am as xi, aB as Ed, cY as Sd, cZ as _d, c_ as Pd, c$ as Kd, d0 as Ad, d1 as Rd, d2 as Td, d3 as Od, d4 as Nd, ao as Cd, d5 as Md, d6 as Dd, d7 as Id, ax as io, ah as Ld } from "./bitlogin-shared-DnuFy-hy.js";
import { K as xd, a as Ud, b as ae, D as rc, c as tr, d as gr, e as vn, f as Ks, S as Dr, g as Ir, h as Gt, j as Tn, n as Lr, k as $d } from "./bitlogin-shared-BNihKf3G.js";
import { n as Bd, a as Gd, B as Fd, d as Vd } from "./bitlogin-shared-CXbqrlGD.js";
import { f as qd, b as Wd, w as Jd, t as Ye, k as jd, r as ke, a as Hd, c as nr, d as Yd, e as rr, g as zd, h as Gn, s as Ue, o as Qd, i as Xd, j as ao, l as Zd, m as ey, n as ty } from "./bitlogin-shared-B1I8munC.js";
import { t as Ui, b as $i, l as ny, s as Bi, c as gt, m as ry, d as Gi, e as oy } from "./bitlogin-shared-Bz8A88VM.js";
import { a as sy, c as oc, D as Fi, b as Fn, e as iy, r as co, V, F as ay, i as cy, f as ly, g as uy, h as dy, j as yy, l as fy, p as hy, m as py, n as wy, o as gy } from "./bitlogin-shared-BXzo4s1E.js";
import { v as sc, h as vy, f as my } from "./bitlogin-shared-BjsZK6bc.js";
import { a as As, D as Rs, b as Ts } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as by, pointFromHex as lo, OutputData as ky, Amount as Vi, deriveKeysetId as qi, deriveBlindingFactor as Ey, deriveSecret as Sy, blindMessage as _y, createSecretAndBlindingFactorDeriver as Py } from "./bitlogin-shared-BooorIKj.js";
import { g as ic, n as xo, i as Ky, m as Ay, j as Ry, k as ac, l as Uo, o as qe, q as Ty, P as Oy, s as Ny, A as $o, C as Cy, t as My, u as Wi } from "./bitlogin-shared-DZ75MoBR.js";
function cc(e) {
  const t = P(e.privateKey);
  return ge({
    pubkey: t,
    created_at: e.createdAt,
    kind: xd,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function Dy() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const vr = 1e3, Iy = 262144;
function Ly(e) {
  const t = Math.min(e.limit ?? vr, vr);
  return Math.max(50, t * 3);
}
const xy = 2048, Uy = 1e4, $y = 100;
function By(e, t) {
  if (e.size >= xy) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
class Ft {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  constructor(t, o = {}) {
    if (!Rn(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, o) => {
      const n = Dy(), r = new n(this.url);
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
    if (t.length > Iy)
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
        if (y - a.liveWindowStart >= Uy && (a.liveWindowStart = y, a.liveVerifies = 0), a.liveVerifies >= $y)
          return;
        a.liveVerifies++;
        const f = pi.check(i);
        if (!f || !Ji(f, a.filter))
          return;
        By(a.seenIds, f.id), a.onEvent(f);
        return;
      }
      const c = Math.min(a.filter.limit ?? vr, vr);
      if (a.events.length >= c || a.verifyBudget <= 0)
        return;
      a.verifyBudget--;
      const d = pi.check(i);
      if (!d || !Ji(d, a.filter))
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
    const o = P(this.authPrivateKey), n = ge({
      pubkey: o,
      created_at: Math.floor(Date.now() / 1e3),
      kind: Ud,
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
    const n = at(we(8));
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
    const n = at(we(8));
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
        verifyBudget: Ly(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => a()
      }), this.send(["REQ", n, t]);
    });
  }
}
function Ji(e, t) {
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
const ji = "Not waited for: it didn't answer a moment ago.";
class L {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new Ft(n, o));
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
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: ji } }));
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
    })), ...r.map(([c]) => ({ relayUrl: c, events: [], responded: !1, error: ji }))], a = i.filter((c) => c.responded).length, l = i.length;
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
function ie(e) {
  return e.filter((t) => t.result.ok).length;
}
const On = null, lc = [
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
], uc = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], Gy = [], Fy = /^[0-9a-f]{64}$/u, Vy = 64;
function uo(e) {
  return Array.isArray(e) && e.length <= Vy && e.every((t) => typeof t == "string" && Rn(t)) && new Set(e).size === e.length;
}
function xr(e, t = On, o = -1) {
  if (!t || !Fy.test(t) || /^0{64}$/u.test(t) || !C(e) || e.pubkey !== t || e.kind !== ae || Qe(e, "d") !== rc)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= o || !uo(r.vaultRelays) || !uo(r.discoveryRelays) || r.deprecated !== void 0 && !uo(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function qy(e) {
  return Math.max(0, e - 1);
}
function Hi(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), i = [...new Set(n)].filter((a) => !r.has(a) && !s.has(a)).slice(0, qy(e.length));
  return [...e, ...i];
}
async function Wy(e, t = On, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new L([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [ae], authors: [t], "#d": [rc], limit: 3 }, n)).outcomes.flatMap((l) => l.events);
  } finally {
    r.closeAll();
  }
  let i = null;
  for (const a of s) {
    const l = xr(a, t, o);
    l && (!i || l.version > i.list.version) && (i = { event: a, list: l });
  }
  return i;
}
const dc = "bitlogin:bootstrap-relays:v1";
async function yc(e, t = On) {
  if (!t)
    return null;
  try {
    const o = await e.get(dc);
    return o ? xr(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function or(e) {
  return {
    vaultRelays: Hi(lc, e, "vault"),
    discoveryRelays: Hi(uc, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function Jy(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? On : t.maintainerPubkeyHex, n = await yc(e, o);
  if (!o)
    return or(null);
  const r = or(n), s = n?.version ?? -1;
  try {
    let i = await Wy(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!i) {
      const a = await jy(t.httpsFallbackUrls ?? Gy, o, s), l = a ? xr(a, o, s) : null;
      a && l && (i = { event: a, list: l });
    }
    return i ? (await e.set(dc, JSON.stringify(i.event)), or(i.list)) : r;
  } catch {
    return r;
  }
}
async function jy(e, t = On, o = -1) {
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
      if (C(a) && xr(a, t, o))
        return a;
    } catch {
    }
  return null;
}
function k(...e) {
  for (const t of e)
    t && t.fill(0);
}
const Os = /^[0-9a-f]{64}$/u, Hy = 8, Yy = 4096, zy = 256, Qy = 512;
class vt extends Error {
  name = "BunkerUriParseError";
}
class Xy extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class Zy extends Error {
  name = "Nip46ErrorResponse";
}
function ef(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function tf(e) {
  if (e.length > Yy)
    throw new vt("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new vt("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new vt("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!Os.test(o))
    throw new vt("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= Qy))
  ].slice(0, Hy);
  if (n.length === 0)
    throw new vt("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > zy)
    throw new vt("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function nf(e) {
  if (!Os.test(e.clientPubkey))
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
const rf = 12e4;
class Yi {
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
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = P(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = ct(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? rf, this.conns = t.pointer.relayUrls.map((o) => new Ft(o, { authPrivateKey: t.clientSecretKey }));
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
        kinds: [tr],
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
      o = JSON.parse(vs(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = ef(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new Zy(o.error));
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
    const n = at(we(8)), r = To(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], i = ge({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: tr,
      tags: s,
      content: r
    }, this.clientSecretKey), a = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new Xy(t, this.requestTimeoutMs));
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
    if (!Os.test(t))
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
    if (!C(r))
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
      const t = at(we(8)), o = To(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return ge({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: tr,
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
    this.pending.clear(), k(this.clientSecretKey), k(this.conversationKey);
  }
}
async function of(e) {
  const t = P(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new Ft(s, { authPrivateKey: e.clientSecretKey })), r = () => {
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
    const y = { kinds: [tr], "#p": [t] }, f = (p) => {
      let w, g = null;
      try {
        g = ct(e.clientSecretKey, p.pubkey), w = JSON.parse(vs(g, p.content));
      } catch {
        return;
      } finally {
        g && k(g);
      }
      w.result === e.secret && c({ signerPubkey: p.pubkey });
    };
    Promise.allSettled(n.map((p) => p.subscribeLive(y, f))).then((p) => {
      p.some((w) => w.status === "fulfilled") || c(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
function Ns() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function fc(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return Ns().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function hc(e, t, o) {
  const n = lu(), r = await fc(e), s = await Ns().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function pc(e, t, o, n) {
  const r = await fc(e);
  try {
    const s = await Ns().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const wc = `abandon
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
function sf(e, t, o, n) {
  yu(e);
  const r = fu({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: i, asyncTick: a } = r;
  if (ro(s), ro(i), ro(a), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const l = wi(t), c = wi(o), d = new Uint8Array(i), y = Wa.create(e, l), f = y._cloneInto().update(c);
  return { c: s, dkLen: i, asyncTick: a, DK: d, PRF: y, PRFSalt: f };
}
function af(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), hu(r), o;
}
async function cf(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: i, DK: a, PRF: l, PRFSalt: c } = sf(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = uu(y), p = new Uint8Array(l.outputLen);
  for (let w = 1, g = 0; g < s; w++, g += l.outputLen) {
    const m = a.subarray(g, g + l.outputLen);
    f.setInt32(0, w, !1), (d = c._cloneInto(d)).update(y).digestInto(p), m.set(p.subarray(0, m.length)), await du(r - 1, i, () => {
      l._cloneInto(d).update(p).digestInto(p);
      for (let v = 0; v < m.length; v++)
        m[v] ^= p[v];
    });
  }
  return af(l, c, a, d, p);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const lf = (e) => e[0] === "あいこくしん";
function gc(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function vc(e) {
  const t = gc(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function mc(e) {
  wu(e, 16, 20, 24, 28, 32);
}
const uf = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([ms(e)[0] >> t << t]);
};
function bc(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), $n.chain($n.checksum(1, uf), $n.radix2(11, !0), $n.alphabet(e));
}
function df(e, t) {
  const { words: o } = vc(e), n = bc(t).decode(o);
  return mc(n), n;
}
function yf(e, t) {
  return mc(e), bc(t).encode(e).join(lf(t) ? "　" : " ");
}
function ff(e, t) {
  try {
    df(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const hf = (e) => gc("mnemonic" + e);
function pf(e, t = "") {
  return cf(pu, vc(e).nfkd, hf(t), { c: 2048, dkLen: 64 });
}
function kc(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return yf(e, wc);
}
function Nn(e) {
  try {
    return ff(mr(e), wc);
  } catch {
    return !1;
  }
}
function mr(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function Ur(e) {
  return pf(mr(e), "");
}
const sr = [1024, 2048, 4096], it = 4;
function wf(e) {
  const t = it + e.length, o = sr.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${sr[sr.length - 1]} bytes minus ${it}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, it), n;
}
function gf(e) {
  if (!sr.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - it)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(it, it + o), r = e.slice(it + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function vf(e) {
  const t = gu(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function mf(e) {
  return ve(vf(e));
}
const ze = 16, bf = 283;
function kf(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function Cs(e) {
  return e << 1 ^ bf & -(e >> 7);
}
function Rt(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = Cs(e);
  return o;
}
const Bo = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= Cs(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return yn(e), t;
})(), Ef = /* @__PURE__ */ Bo.map((e, t) => Bo.indexOf(t)), Sf = (e) => e << 24 | e >>> 8, yo = (e) => e << 8 | e >>> 24;
function Ec(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((c, d) => t(e[d])), n = o.map(yo), r = n.map(yo), s = r.map(yo), i = new Uint32Array(256 * 256), a = new Uint32Array(256 * 256), l = new Uint16Array(256 * 256);
  for (let c = 0; c < 256; c++)
    for (let d = 0; d < 256; d++) {
      const y = c * 256 + d;
      i[y] = o[c] ^ n[d], a[y] = r[c] ^ s[d], l[y] = e[c] << 8 | e[d];
    }
  return { sbox: e, sbox2: l, T0: o, T1: n, T2: r, T3: s, T01: i, T23: a };
}
const Ms = /* @__PURE__ */ Ec(Bo, (e) => Rt(e, 3) << 24 | e << 16 | e << 8 | Rt(e, 2)), Sc = /* @__PURE__ */ Ec(Ef, (e) => Rt(e, 11) << 24 | Rt(e, 13) << 16 | Rt(e, 9) << 8 | Rt(e, 14)), _f = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = Cs(o))
    e[t] = o;
  return e;
})();
function _c(e) {
  bs(e);
  const t = e.length;
  kf(e);
  const { sbox2: o } = Ms, n = [];
  (!nn || !rn(e)) && n.push(e = on(e));
  const r = Fe(Ve(e)), s = r.length, i = (l) => Pe(o, l, l, l, l), a = new Uint32Array(t + 28);
  a.set(r);
  for (let l = s; l < a.length; l++) {
    let c = a[l - 1];
    l % s === 0 ? c = i(Sf(c)) ^ _f[l / s - 1] : s > 6 && l % s === 4 && (c = i(c)), a[l] = a[l - s] ^ c;
  }
  return yn(...n), a;
}
function Pf(e) {
  const t = _c(e), o = t.slice(), n = t.length, { sbox2: r } = Ms, { T0: s, T1: i, T2: a, T3: l } = Sc;
  for (let c = 0; c < n; c += 4)
    for (let d = 0; d < 4; d++)
      o[c + d] = t[n - c - 4 + d];
  yn(t);
  for (let c = 4; c < n - 4; c++) {
    const d = o[c], y = Pe(r, d, d, d, d);
    o[c] = s[y & 255] ^ i[y >>> 8 & 255] ^ a[y >>> 16 & 255] ^ l[y >>> 24];
  }
  return o;
}
function We(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function Pe(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function zi(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = Ms;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ We(i, a, t, o, n, r), m = e[l++] ^ We(i, a, o, n, r, t), v = e[l++] ^ We(i, a, n, r, t, o), E = e[l++] ^ We(i, a, r, t, o, n);
    t = g, o = m, n = v, r = E;
  }
  const d = e[l++] ^ Pe(s, t, o, n, r), y = e[l++] ^ Pe(s, o, n, r, t), f = e[l++] ^ Pe(s, n, r, t, o), p = e[l++] ^ Pe(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: p };
}
function Kf(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = Sc;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ We(i, a, t, r, n, o), m = e[l++] ^ We(i, a, o, t, r, n), v = e[l++] ^ We(i, a, n, o, t, r), E = e[l++] ^ We(i, a, r, n, o, t);
    t = g, o = m, n = v, r = E;
  }
  const d = e[l++] ^ Pe(s, t, r, n, o), y = e[l++] ^ Pe(s, o, t, r, n), f = e[l++] ^ Pe(s, n, o, t, r), p = e[l++] ^ Pe(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: p };
}
function Af(e) {
  if (bs(e), e.length % ze !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + ze);
}
function Rf(e, t, o) {
  bs(e);
  let n = e.length;
  const r = n % ze;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let a = ze - r;
    a || (a = ze), n = n + a;
  }
  o = Ja(n, o), ja(e, o), (!nn || !rn(e)) && (e = on(e));
  const s = Ve(e);
  Fe(s);
  const i = Ve(o);
  return { b: s, o: i, out: o };
}
function Tf(e, t) {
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
function Of(e) {
  const t = new Uint8Array(16), o = Ve(t);
  t.set(e);
  const n = ze - e.length;
  for (let r = ze - n; r < ze; r++)
    t[r] = n;
  return o;
}
const Pc = /* @__PURE__ */ vu({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, i) {
      const a = _c(t), { b: l, o: c, out: d } = Rf(s, r, i);
      let y = o;
      const f = [a];
      (!nn || !rn(y)) && f.push(y = on(y));
      const p = Ve(y);
      Fe(p);
      let w = p[0], g = p[1], m = p[2], v = p[3], E = 0;
      for (; E + 4 <= l.length; )
        w ^= l[E + 0], g ^= l[E + 1], m ^= l[E + 2], v ^= l[E + 3], { s0: w, s1: g, s2: m, s3: v } = zi(a, w, g, m, v), c[E++] = w, c[E++] = g, c[E++] = m, c[E++] = v;
      if (r) {
        const _ = Of(s.subarray(E * 4));
        Fe(_), w ^= _[0], g ^= _[1], m ^= _[2], v ^= _[3], { s0: w, s1: g, s2: m, s3: v } = zi(a, w, g, m, v), c[E++] = w, c[E++] = g, c[E++] = m, c[E++] = v;
      }
      return Fe(c), yn(...f), d;
    },
    decrypt(s, i) {
      Af(s);
      const a = Pf(t);
      let l = o;
      const c = [a];
      (!nn || !rn(l)) && c.push(l = on(l));
      const d = Ve(l);
      Fe(d), i = Ja(s.length, i), ja(s, i), (!nn || !rn(s)) && c.push(s = on(s));
      const y = Ve(s), f = Ve(i);
      Fe(y);
      let p = d[0], w = d[1], g = d[2], m = d[3];
      for (let v = 0; v + 4 <= y.length; ) {
        const E = p, _ = w, b = g, R = m;
        p = y[v + 0], w = y[v + 1], g = y[v + 2], m = y[v + 3];
        const { s0: I, s1: N, s2: M, s3: D } = Kf(a, p, w, g, m);
        f[v++] = I ^ E, f[v++] = N ^ _, f[v++] = M ^ b, f[v++] = D ^ R;
      }
      return Fe(f), yn(...c), Tf(i, r);
    }
  };
});
function Kc(e, t) {
  const o = Cr(new Uint8Array([2]), fr(t));
  return mu.getSharedSecret(e, o, !0).slice(1, 33);
}
function Nf(e, t, o) {
  return Cf(e, t, o, we(16));
}
function Cf(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = Kc(e, t), s = Pc(r, n).encrypt(ve(o));
  return `${yr.encode(s)}?iv=${yr.encode(n)}`;
}
function Mf(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = yr.decode(o.slice(0, n)), s = yr.decode(o.slice(n + 4)), i = Kc(e, t), a = Pc(i, s).decrypt(r);
  return ks(a);
}
class ut extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class Qi extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class Oe extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class Ac extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class Je extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class Rc extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function Df(e) {
  return ms(Cr(ve("bitlogin/password-salt/v1"), new Uint8Array([0]), ve(e))).slice(0, 16);
}
async function mn(e, t) {
  const o = Df(t), n = Bd(e), r = await Gd(n, o), s = Bt(yt("bitlogin/password-root/v1"), r), i = Mr(s, "bitlogin/password-locator-signing/v1"), a = ft(s, "bitlogin/password-capsule-encryption/v1", 32);
  return k(n, r, s), { locatorPrivateKey: i.scalar, capsuleKey: a };
}
function $r(e) {
  const t = Bt(yt("bitlogin/recovery-root/v1"), e), o = Mr(t, "bitlogin/everyday-identity/v1");
  return k(t), o.scalar;
}
function Ds(e) {
  const t = Bt(yt("bitlogin/recovery-root/v1"), e), o = Mr(t, "bitlogin/recovery-signing/v1"), n = ft(t, "bitlogin/recovery-capsule-encryption/v1", 32);
  return k(t), { recoveryPrivateKey: o.scalar, capsuleKey: n };
}
function bn(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const If = { generation: -1, recoveryGeneration: -1 };
function Is(e) {
  return `bitlogin:hwm:${e}`;
}
async function Ls(e, t) {
  const o = await e.get(Is(t));
  return o ? JSON.parse(o) : If;
}
async function Tc(e, t, o) {
  const n = await Ls(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(Is(t), JSON.stringify(r)), r;
}
async function Lf(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(Is(t), JSON.stringify(o));
}
function xf(e, t, o) {
  return ge({ pubkey: P(e), created_at: o, kind: gr, tags: [], content: JSON.stringify(t) }, e);
}
function Uf(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return ge({ pubkey: P(e), created_at: o, kind: vn, tags: n, content: "" }, e);
}
function $f(e, t, o) {
  return ge({
    pubkey: P(e),
    created_at: o,
    kind: Ks,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function Bf(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function Gf(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function Ff(e) {
  const t = P(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new L(n), [s, i, a] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [gr] }),
    r.queryQuorum({ authors: [t], kinds: [vn] }),
    r.queryQuorum({ authors: [t], kinds: [Ks] })
  ]);
  r.closeAll();
  const l = s.outcomes.some((m) => m.events.length > 0), c = i.outcomes.some((m) => m.events.length > 0), d = a.outcomes.some((m) => m.events.length > 0), y = new L(n);
  let f = null, p = null, w = null;
  const g = [];
  if (!l && (e.name || e.about || e.picture)) {
    const m = xf(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    g.push(y.publishAll(m).then((v) => void (f = v)));
  }
  if (!c) {
    const m = Uf(e.everydayPrivateKey, e.generalRelays.map((v) => ({ url: v, read: !0, write: !0 })), o);
    g.push(y.publishAll(m).then((v) => void (p = v)));
  }
  if (!d) {
    const m = $f(e.everydayPrivateKey, e.dmRelays, o);
    g.push(y.publishAll(m).then((v) => void (w = v)));
  }
  return await Promise.all(g), y.closeAll(), {
    profilePublished: f !== null && ie(f) > 0,
    relayListAcknowledgedCount: p !== null ? ie(p) : 0,
    dmRelayListAcknowledgedCount: w !== null ? ie(w) : 0,
    profileSkippedExisting: l,
    relayListSkippedExisting: c,
    dmRelayListSkippedExisting: d
  };
}
async function dt(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = await e.publishAll(t, o.timeoutMs), i = ie(s), l = (await e.queryQuorum({ kinds: [ae], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((c) => c.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: i,
    readbackVerifiedCount: l,
    success: i >= n && l >= r
  };
}
function Oc(e) {
  return ve(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function Nc(e) {
  return ve(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function xs(e, t, o) {
  const n = mf(e), r = wf(n), s = await hc(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: Q(s.nonce),
    ciphertext: Q(s.ciphertext)
  };
}
async function Us(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = ce(e.nonce), r = ce(e.ciphertext), s = await pc(t, n, r, o), i = gf(s);
  return JSON.parse(ks(i));
}
class $s extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const Vf = 1e6, qf = /^[0-9a-f]{64}$/u;
function J(e, t) {
  if (!e)
    throw new $s(t);
}
function br(e) {
  return typeof e == "string" && qf.test(e);
}
function Cc(e) {
  J(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    J(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), J(Rn(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function Mc(e) {
  J(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = ce(e);
  } catch {
    throw new $s("account_id is not valid base64url (§12.4.2).");
  }
  J(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function Dc(e, t) {
  J(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = ce(e);
  J(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), J(Es(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), J(br(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = P(o);
  J(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function kr(e, t) {
  J(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = ce(t);
  } catch {
    throw new $s(`${e} is not valid base64url (§CV5.2).`);
  }
  J(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function Wf(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (J(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), kr("connection_vault_root", t), kr("vault_sudo_key", o));
}
function Jf(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (J(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), kr("connection_vault_root", t), o !== void 0 && kr("vault_sudo_key", o));
}
function Ic(e, t) {
  J(Number.isInteger(e) && e >= 0 && e <= Vf, `${t} is out of supported bounds (§12.4.8).`);
}
function jf(e) {
  J(e.schema === Ir, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Mc(e.account_id), Ic(e.generation, "generation"), Dc(e.operational_private_key, e.operational_public_key), J(br(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), Cc(e.vault_relay_hints), Jf(e);
  const t = e.recovery_capsule_event;
  J(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), J(C(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), J(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function Hf(e) {
  J(e.schema === Dr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Mc(e.account_id), Ic(e.recovery_generation, "recovery_generation"), J(e.previous_recovery_event_id === null || br(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), Dc(e.operational_private_key, e.operational_public_key), J(br(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), Cc(e.vault_relay_hints), Wf(e);
}
function Yf(e) {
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
async function Bs(e) {
  const t = P(e.locatorPrivateKey), o = await xs(e.payload, e.capsuleKey, Oc(t));
  return ge({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ae,
    tags: [["d", Gt]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function zf(e) {
  const t = P(e.oldLocatorPrivateKey);
  return ge({
    pubkey: t,
    created_at: e.createdAt,
    kind: ae,
    tags: [["d", Gt]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function Qf(e, t) {
  if (!C(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Us(o, t, Oc(e.pubkey));
  return jf(n), n;
}
async function Gs(e) {
  const t = P(e.recoveryPrivateKey), o = await xs(e.payload, e.capsuleKey, Nc(t));
  return ge({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ae,
    tags: [["d", Tn]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function Lc(e, t) {
  if (!C(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Us(o, t, Nc(e.pubkey));
  return Hf(n), n;
}
function Xf(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function fo(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === ae && Qe(r, "d") === o && C(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function xc(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [ae], authors: [t], "#d": [o], limit: 5 }, r), i = s.outcomes.flatMap((f) => f.events), a = fo(i, t, o), l = [];
  for (const f of a)
    try {
      const p = await n(f);
      l.push({ event: f, payload: p });
    } catch (p) {
      l.push({ event: f, payload: null, error: p.message });
    }
  const c = l.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: fo(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: l,
    best: c,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: Xf(f), held: fo(f.events, t, o).length }))
  };
}
async function Nt(e, t, o, n = 8e3) {
  return xc(e, t, Gt, (r) => Qf(r, o), n);
}
async function Go(e, t, o, n = 8e3) {
  return xc(e, t, Tn, (r) => Lc(r, o), n);
}
function Zf(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : Yf(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const eh = 5e3;
async function Uc(e, t, o, n = eh) {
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
    throw new Qi("slow");
  const c = a.relays.filter((d) => d.state !== "answered").length;
  if (c > 0)
    throw new Qi("unreached", c);
  return { ...a, quorumMet: !0 };
}
async function th(e, t, o) {
  const n = Qe(t, "d") ?? "", r = new L(e);
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), i = [], a = /* @__PURE__ */ new Map();
    for (const l of s.outcomes) {
      const c = l.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && Qe(d, "d") === n);
      l.responded ? c.some((d) => d.id !== t.id) ? a.set(l.relayUrl, "held back: it holds another record at this address") : i.push(l.relayUrl) : a.set(l.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: i, heldBack: a };
  } finally {
    r.closeAll();
  }
}
async function Xi(e) {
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
  }, n = await th(t, e.credentialEvent, e.timeoutMs), [r, s] = await Promise.all([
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
function nh(e) {
  const t = Qe(e, "d");
  if (e.kind !== ae || t === void 0 || !C(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function rh(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === ae && Qe(s, "d") === o.dTag && C(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function Zi(e, t, o) {
  const n = nh(t), r = new L(e);
  try {
    const s = await r.queryQuorum({
      kinds: [ae],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((i) => [
      i.relayUrl,
      i.responded ? { status: rh(i.events, t, n) } : { status: "unreachable", error: i.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function oh(e) {
  const t = [...new Set(e.relayUrls)], [o, n] = await Promise.all([
    Zi(t, e.credentialEvent, e.timeoutMs),
    Zi(t, e.recoveryEvent, e.timeoutMs)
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
const Fs = Fd.id, Ct = "aes-256-gcm-v1", Mt = "bitlogin-bip39-hkdf-v1", $c = "bitlogin-recovery-hkdf-v1", sh = 4, ih = 64;
function Dt(e) {
  return [...new Set(e)].filter((t) => t.length <= ih).slice(0, sh);
}
function It(e) {
  return e ? { everyday_derivation: $c } : {};
}
function Bc(e) {
  return e.protocol?.everyday_derivation === $c;
}
const ah = 5e3;
async function Vs(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((s) => s.state === "answered").map((s) => s.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = o.relays.filter((s) => s.state === "slow").map((s) => s.relayUrl);
  if (r.length > 0) {
    const s = await e.read(r, e.slowWaitMs ?? ah);
    if (s.candidates.length > 0)
      return { state: "taken", result: s, answeredUrls: [...n, ...s.relays.filter((i) => i.state === "answered").map((i) => i.relayUrl)] };
    if (s.relays.some((i) => i.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const qs = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function Gc(e) {
  const t = Lr(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await mn(e.password, t);
  try {
    const s = P(n), i = await Vs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (E, _) => {
        const b = new L(E, { authPrivateKey: n });
        try {
          return await Nt(b, s, r, _);
        } finally {
          b.closeAll();
        }
      }
    });
    if (i.state === "taken")
      throw new Ac();
    if (i.state === "unchecked")
      throw new Oe(`Couldn't check that this login name and password are free: ${qs[i.why]}. Nothing was registered. Try again in a moment.`);
    const a = i.writeUrls, l = e.everydayPrivateKey !== void 0;
    if (l && !Es(e.everydayPrivateKey))
      throw new Oe("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (l || !Nn(mr(e.recoveryPhrase))))
      throw new Oe("That recovery phrase can't make this account.");
    const c = e.recoveryPhrase !== void 0 ? mr(e.recoveryPhrase) : kc(Va()), d = await Ur(c);
    let y, f, p;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = Ds(d)), p = l ? e.everydayPrivateKey : $r(d);
    } finally {
      k(d);
    }
    const w = !l, g = we(32), m = we(32);
    let v = !1;
    try {
      const E = P(y), _ = P(p), b = Q(qa()), R = {
        schema: Dr,
        account_id: b,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: Q(p),
        operational_public_key: _,
        recovery_public_key: E,
        connection_vault_root: Q(g),
        vault_sudo_key: Q(m),
        created_at: o,
        vault_relay_hints: Dt(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: Ct,
          recovery_derivation: Mt,
          ...It(w)
        }
      }, I = await Gs({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: R
      }), N = new L(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let M;
      try {
        M = await dt(N, I, {
          dTag: Tn,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        N.closeAll();
      }
      if (!M.success)
        throw new Oe("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const D = {
        schema: Ir,
        account_id: b,
        generation: 0,
        operational_private_key: Q(p),
        operational_public_key: _,
        recovery_public_key: E,
        recovery_capsule_event: I,
        connection_vault_root: Q(g),
        created_at: o,
        vault_relay_hints: Dt(e.vaultRelayUrls),
        protocol: {
          password_kdf: Fs,
          capsule_encryption: Ct,
          recovery_derivation: Mt,
          ...It(w)
        }
      }, G = await Bs({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: D
      }), H = new L(a, {
        authPrivateKey: n
      });
      let Ie;
      try {
        Ie = await dt(H, G, {
          dTag: Gt,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        H.closeAll();
      }
      if (!Ie.success)
        throw new Oe("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return v = !0, {
        normalizedLoginName: t,
        recoveryPhrase: c,
        everydayPrivateKey: p,
        everydayPublicKey: _,
        recoveryPublicKey: E,
        locatorPublicKey: s,
        accountId: b,
        imported: l,
        everydayKeyDerived: w,
        connectionVaultRoot: g,
        vaultSudoKey: m,
        credentialEvent: G,
        recoveryEvent: I,
        credentialPublish: Ie,
        recoveryPublish: M
      };
    } finally {
      k(y, f), v || (l || k(p), k(g, m));
    }
  } finally {
    k(n, r);
  }
}
async function ch(e) {
  const { nsecOrHex: t, ...o } = e, n = Fc(t);
  return Gc({ ...o, everydayPrivateKey: n });
}
function Fc(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = bu(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = fr(t.toLowerCase());
  else
    throw new Oe("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!Es(o))
    throw new Oe("The provided key is not a valid secp256k1 private key.");
  return o;
}
class Ws {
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
async function lh(e) {
  const t = Lr(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await mn(e.password, t), r = P(o), s = new L(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const i = await Uc(async (p, w) => {
      if (p.length === e.vaultRelayUrls.length)
        return Nt(s, r, n, w);
      const g = new L(p, { authPrivateKey: o });
      try {
        return await Nt(g, r, n, w);
      } finally {
        g.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!i.quorumMet)
      throw new ut("quorum-not-met");
    if (!i.best)
      throw new ut(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const a = i.best.payload, l = e.store ?? new Ws(), c = await Ls(l, a.operational_public_key), d = a.generation < c.generation;
    if (d && !e.acknowledgeRollback)
      throw new Rc(c.generation, a.generation);
    const y = d ? `This device previously saw credential generation ${c.generation}, but the accepted capsule is generation ${a.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await Tc(l, a.operational_public_key, {
      generation: a.generation
    });
    const f = i.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: ce(a.operational_private_key),
      everydayPublicKey: a.operational_public_key,
      recoveryPublicKey: a.recovery_public_key,
      accountId: a.account_id,
      generation: a.generation,
      everydayKeyDerived: Bc(a),
      credentialEvent: i.best.event,
      recoveryCapsuleEvent: a.recovery_capsule_event,
      connectionVaultRoot: a.connection_vault_root ? ce(a.connection_vault_root) : void 0,
      rollbackWarning: y,
      relayDisagreementWarning: f
    };
  } finally {
    s.closeAll();
  }
}
function ea(e) {
  return e.filter((t) => C(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function uh(e) {
  if (!Nn(e.phrase))
    throw new Je("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Ur(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = Ds(t), r = $r(t), s = P(r);
  k(t, r);
  const i = P(o), a = new L(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let l;
  try {
    const g = async (m, v) => {
      if (m.length === e.vaultRelayUrls.length)
        return Go(a, i, n, v);
      const E = new L(m, { authPrivateKey: o });
      try {
        return await Go(E, i, n, v);
      } finally {
        E.closeAll();
      }
    };
    l = e.offlineRecoveryCapsuleEvents?.length ? await g(e.vaultRelayUrls, e.timeoutMs) : await Uc(g, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    a.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const g = [];
    for (const _ of e.offlineRecoveryCapsuleEvents)
      if (C(_))
        try {
          g.push({
            event: _,
            payload: await Lc(_, n)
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
    const v = [...m.values()].sort((_, b) => b.event.created_at - _.event.created_at), E = v.find((_) => _.payload !== null) ?? null;
    l = {
      ...l,
      candidates: v,
      best: E,
      quorumMet: l.quorumMet || E !== null
    };
  }
  if (!l.quorumMet)
    throw new ut("quorum-not-met");
  if (!l.best)
    throw new ut(l.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const c = l.best.payload, d = Zf(l.candidates), y = ce(c.operational_private_key), f = c.operational_public_key, { generalRelays: p, dmRelays: w } = await Vc(f, [...e.discoveryRelayUrls, ...c.vault_relay_hints], e.timeoutMs);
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
async function Vc(e, t, o) {
  const n = new L([...new Set(t)]);
  let r = [], s = [];
  try {
    const i = await n.queryQuorum({ kinds: [vn], authors: [e], limit: 5 }, o), a = ea(i.outcomes.flatMap((d) => d.events));
    a && (r = Bf(a));
    const l = await n.queryQuorum({ kinds: [Ks], authors: [e], limit: 5 }, o), c = ea(l.outcomes.flatMap((d) => d.events));
    c && (s = Gf(c));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function qc(e) {
  if (!Nn(e))
    throw new Je("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Ur(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = Ds(t), r = $r(t);
    return {
      recoveryPrivateKey: o,
      recoveryPublicKey: P(o),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: P(r)
    };
  } finally {
    k(t);
  }
}
async function Wc(e, t, o) {
  const n = new L(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await Go(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new ut("quorum-not-met");
  if (r.best)
    throw new Je("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function dh(e) {
  const t = await qc(e.phrase);
  try {
    await Wc(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new L([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [gr, vn],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && C(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === gr),
        relayListFound: r.some((s) => s.kind === vn)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    k(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function yh(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await qc(e.phrase);
  let n = !1;
  try {
    const r = await Wc(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: Dr,
      account_id: Q(qa()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: Q(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: Q(we(32)),
      vault_sudo_key: Q(we(32)),
      created_at: r === null ? t : bn(r, t),
      vault_relay_hints: Dt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Ct,
        recovery_derivation: Mt,
        ...It(!0)
      }
    }, i = await Gs({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), a = new L(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let l;
    try {
      l = await dt(a, i, {
        dTag: Tn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      a.closeAll();
    }
    if (!l.success)
      throw new Je("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: c, dmRelays: d } = await Vc(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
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
    n || k(o.recoveryPrivateKey, o.capsuleKey, o.everydayPrivateKey);
  }
}
async function fh(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Lr(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: i, capsuleKey: a } = await mn(e.newPassword, o);
  try {
    const l = P(i), c = await Vs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (b, R) => {
        const I = new L(b, { authPrivateKey: i });
        try {
          return await Nt(I, l, a, R);
        } finally {
          I.closeAll();
        }
      }
    });
    if (c.state === "unchecked")
      throw new Je(`Couldn't check that this login name and password are free: ${qs[c.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (c.state === "taken") {
      const b = c.result.best?.payload ?? null;
      if (!(b !== null && b.account_id === n.accountId && b.operational_public_key === n.everydayPublicKey && b.recovery_public_key === n.recoveryPublicKey && b.generation === 0 && b.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new Je("Another account is already registered with that login name and password. Pick a different one.");
      d = c.answeredUrls;
    } else
      d = c.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: Dr,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: Q(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: bn(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: Dt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Ct,
        recovery_derivation: Mt,
        ...It(n.everydayKeyDerived)
      }
    }, p = await Gs({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), w = new L(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let g;
    try {
      g = await dt(w, p, {
        dTag: Tn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      w.closeAll();
    }
    if (!g.success)
      throw new Je("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = p, n.currentRecoveryPayload = f;
    const m = {
      schema: Ir,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: Q(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: p,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: c.state === "taken" && c.result.best ? bn(c.result.best.event.created_at, t) : t,
      vault_relay_hints: Dt(e.vaultRelayUrls),
      protocol: {
        password_kdf: Fs,
        capsule_encryption: Ct,
        recovery_derivation: Mt,
        ...It(n.everydayKeyDerived)
      }
    }, v = await Bs({
      locatorPrivateKey: i,
      capsuleKey: a,
      payload: m
    }), E = new L(d, {
      authPrivateKey: i
    });
    let _;
    try {
      _ = await dt(E, v, {
        dTag: Gt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      E.closeAll();
    }
    if (!_.success)
      throw new Je("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await Lf(e.store, n.everydayPublicKey, {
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
    k(i, a);
  }
}
async function hh(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Lr(e.loginName), n = await mn(e.oldPassword, o), r = P(n.locatorPrivateKey), s = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let i;
  try {
    i = await Nt(s, r, n.capsuleKey, e.timeoutMs);
  } finally {
    s.closeAll();
  }
  if (!i.quorumMet)
    throw new ut("quorum-not-met");
  if (!i.best)
    throw new ut(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const a = i.best.payload, l = i.best.event, c = e.store ?? new Ws(), d = await Ls(c, a.operational_public_key);
  if (a.generation < d.generation && !e.acknowledgeRollback)
    throw new Rc(d.generation, a.generation);
  const y = await mn(e.newPassword, o), f = P(y.locatorPrivateKey), p = await Vs({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async (D, G) => {
      const H = new L(D, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await Nt(H, f, y.capsuleKey, G);
      } finally {
        H.closeAll();
      }
    }
  });
  if (p.state === "taken")
    throw new Ac("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (p.state === "unchecked")
    throw new Oe(`Couldn't check that the new password is free under this login name: ${qs[p.why]}. Your password wasn't changed. Try again in a moment.`);
  const w = p.writeUrls, g = a.generation + 1, m = {
    schema: Ir,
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
    vault_relay_hints: Dt(e.vaultRelayUrls),
    protocol: {
      password_kdf: Fs,
      capsule_encryption: Ct,
      recovery_derivation: Mt,
      ...It(Bc(a))
    }
  }, v = await Bs({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: m
  }), E = new L(w, {
    authPrivateKey: y.locatorPrivateKey
  }), _ = await dt(E, v, {
    dTag: Gt,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (E.closeAll(), !_.success)
    throw new Oe("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const b = zf({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: bn(l.created_at, t)
  }), R = cc({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: l.id,
    deletedEventKind: ae,
    createdAt: t
  }), I = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [N, M] = await Promise.all([
    I.publishAll(b, e.timeoutMs),
    I.publishAll(R, e.timeoutMs)
  ]);
  return I.closeAll(), await Tc(c, a.operational_public_key, {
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
    deletionRequestEvent: R,
    newCredentialPublish: _,
    tombstoneAcknowledgedCount: ie(N),
    deletionAcknowledgedCount: ie(M)
  };
}
const ph = "bitlogin/connection-vault-root/v1", wh = "bitlogin/connection-vault-signing/v1", gh = "bitlogin/connection-record-encryption/v1", vh = "bitlogin/connection-vault-personal/v1", Fo = "bitlogin:connection:";
function mh(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Bt(yt(ph), e);
}
function Vt(e) {
  return Mr(e, wh).scalar;
}
function Jc(e) {
  const t = Vt(e);
  try {
    return P(t);
  } finally {
    k(t);
  }
}
function bh(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Bt(yt(vh), Cr(e, t));
}
function jc(e, t) {
  const o = Br(t);
  return ft(e, Cr(ve(gh), new Uint8Array([0]), o), 32);
}
function kh() {
  return Q(we(16));
}
function Br(e) {
  const t = ce(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function Hc(e) {
  return Br(e), `${Fo}${e}`;
}
function Yc(e) {
  if (!e.startsWith(Fo))
    return null;
  const t = e.slice(Fo.length);
  try {
    return Br(t), t;
  } catch {
    return null;
  }
}
class B {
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
    return this.assertAlive(), ge({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, o) {
    return this.assertAlive(), To(ct(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), vs(ct(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), Nf(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), Mf(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    k(this.privateKey), this.destroyed = !0;
  }
}
const zc = "bitlogin.connection.v1", Qc = "bitlogin.connection.nwc.v1", ta = 120, Eh = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), Sh = /* @__PURE__ */ new Set(["connectable", "personal"]);
class _t extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function Xc(e, t) {
  return ve(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function Zc(e) {
  const t = e, o = (s) => {
    throw new _t(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== zc && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), Sh.has(t.tier) || o("tier must be connectable or personal."), Eh.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > ta) && o(`label must be a string of at most ${ta} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function ho(e) {
  Zc(e.record);
  const t = Vt(e.vaultPrk), o = P(t), n = Hc(e.record.connection_id), r = jc(e.recordPrk, e.record.connection_id), s = await xs(e.record, r, Xc(o, n));
  return ge({
    pubkey: o,
    created_at: bn(e.previousCreatedAt, e.now),
    kind: ae,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function _h(e, t, o) {
  if (!C(e))
    throw new _t("Connection record event has an invalid id or signature.");
  const n = P(Vt(t));
  if (e.pubkey !== n)
    throw new _t("Connection record event is not signed by this vault's identity.");
  const r = Qe(e, "d") ?? "", s = Yc(r);
  if (s === null)
    throw new _t("Connection record event has a malformed d tag.");
  const i = JSON.parse(e.content), a = Xc(e.pubkey, r), l = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const c of l) {
    let d;
    try {
      d = await Us(i, jc(c.prk, s), a);
    } catch {
      continue;
    }
    if (Zc(d), d.connection_id !== s)
      throw new _t("Connection record id does not match its d tag.");
    if (d.tier !== c.tier)
      throw new _t("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: c.tier, event: e };
  }
  return null;
}
function Ph(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const Er = /^[0-9a-f]{64}$/u;
class Ge extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function na(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new Ge("Not an NWC URI: it must start with nostr+walletconnect://");
  let o;
  try {
    o = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new Ge("The NWC URI is malformed.");
  }
  const n = o.hostname.toLowerCase();
  if (!Er.test(n))
    throw new Ge("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let i = null, a = null;
  for (const [l, c] of o.searchParams.entries())
    if (l === "relay") {
      if (!Rn(c))
        throw new Ge("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(c);
    } else if (l === "secret") {
      const d = c.toLowerCase();
      if (!Er.test(d))
        throw new Ge("The NWC URI's secret is not a 64-char hex client key.");
      i = d;
    } else l === "lud16" ? a = c : s.push([l, c]);
  if (r.length === 0)
    throw new Ge("The NWC URI names no relay.");
  if (i === null)
    throw new Ge("The NWC URI carries no secret.");
  return {
    schema: Qc,
    wallet_pubkey: n,
    relays: r,
    secret: i,
    lud16: a,
    extra_params: s
  };
}
function Kh(e) {
  el(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function Ah(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function el(e) {
  const t = e, o = (n) => {
    throw new Ge(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== Qc && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !Er.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !Rn(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !Er.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const Rh = "bitlogin:vault-hwm:v2:", Th = "bitlogin/vault-hwm-index/v2", tl = "bitlogin/vault-hwm-encryption/v2", Oh = /^[0-9a-f]{64}$/u;
class je extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function Js(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && Oh.test(t.eventId);
}
function nl(e, t) {
  Br(t);
  const o = ft(e, Th, 32), n = ve(t);
  try {
    return `${Rh}${Q(Wa(ms, o, n))}`;
  } finally {
    k(o, n);
  }
}
function Nh(e, t) {
  return `bitlogin:vault-hwm:${Jc(e)}:${t}`;
}
async function Ch(e, t, o) {
  const n = ft(e, tl, 32), r = ve(JSON.stringify(o)), s = ve(t);
  try {
    const i = await hc(n, r, s), a = {
      v: 2,
      nonce: Q(i.nonce),
      ciphertext: Q(i.ciphertext)
    };
    return JSON.stringify(a);
  } finally {
    k(n, r, s);
  }
}
async function Mh(e, t, o) {
  const n = ft(e, tl, 32), r = ve(t);
  let s;
  try {
    const i = JSON.parse(o);
    if (i.v !== 2 || typeof i.nonce != "string" || typeof i.ciphertext != "string")
      throw new je();
    s = await pc(n, ce(i.nonce), ce(i.ciphertext), r);
    const a = JSON.parse(ks(s));
    if (!Js(a))
      throw new je();
    return a;
  } catch (i) {
    throw i instanceof je ? i : new je();
  } finally {
    k(n, r), s && k(s);
  }
}
async function rl(e, t, o, n) {
  const r = nl(t, o);
  await e.set(r, await Ch(t, r, n));
}
async function ol(e, t, o) {
  const n = nl(t, o), r = await e.get(n);
  if (r !== void 0)
    return Mh(t, n, r);
  const s = Nh(t, o), i = await e.get(s);
  if (i === void 0)
    return null;
  try {
    const a = JSON.parse(i);
    if (!Js(a))
      throw new je();
    return await rl(e, t, o, a), await e.delete(s), a;
  } catch (a) {
    throw a instanceof je ? a : new je();
  }
}
async function sl(e, t, o, n) {
  if (!Js(n))
    throw new je();
  const r = await ol(e, t, o);
  r && Oo({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await rl(e, t, o, n);
}
async function Dh(e) {
  const t = Vt(e.vaultPrk), o = new L(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await dt(o, e.event, {
      dTag: Hc(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), k(t);
  }
  return n.success && await sl(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const ra = 500;
async function Ih(e) {
  const t = Vt(e.vaultPrk), o = P(t), n = new L(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [ae], authors: [o], limit: ra }, e.timeoutMs);
  } finally {
    n.closeAll(), k(t);
  }
  const s = r.outcomes.some((c) => c.events.length >= ra), i = /* @__PURE__ */ new Map();
  for (const c of r.outcomes.flatMap((d) => d.events)) {
    if (!C(c) || c.pubkey !== o)
      continue;
    const d = Yc(Qe(c, "d") ?? "");
    if (d === null)
      continue;
    const y = i.get(d);
    (!y || Oo(c, y) > 0) && i.set(d, c);
  }
  const a = /* @__PURE__ */ new Map(), l = [];
  for (const [c, d] of i) {
    const y = await ol(e.store, e.vaultPrk, c);
    if (y !== null && Oo(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      l.push(c);
      continue;
    }
    a.set(c, d), await sl(e.store, e.vaultPrk, c, {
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
class Lh {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = mh(this.connectionVaultRoot), this.vaultPublicKey = Jc(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = bh(this.connectionVaultRoot, t), k(t);
  }
  /** Closes the sudo window and wipes the personal-tier key material. */
  endSudo() {
    this.personalPrk && k(this.personalPrk), this.personalPrk = null;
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
    this.endSudo(), k(this.vaultPrk, this.connectionVaultRoot), this.destroyed = !0;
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
      schema: zc,
      connection_id: kh(),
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
    }, r = await ho({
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
    }, i = await ho({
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
    const n = o ?? Math.floor(Date.now() / 1e3), r = Ph(t.record, n), s = await ho({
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
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : _h(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return cc({
      privateKey: Vt(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: ae,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return Dh({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return Ih({ vaultPrk: this.vaultPrk, ...t });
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
const xh = "bitlogin", rt = "kv", Tt = "device-keys", Uh = 2;
function $h() {
  return new Promise((e, t) => {
    const o = indexedDB.open(xh, Uh);
    o.onupgradeneeded = () => {
      const n = o.result;
      n.objectStoreNames.contains(rt) || n.createObjectStore(rt), n.objectStoreNames.contains(Tt) || n.createObjectStore(Tt);
    }, o.onsuccess = () => e(o.result), o.onerror = () => t(o.error);
  });
}
class Bh {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const t = $h().then(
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
    return this.read(rt, t);
  }
  async set(t, o) {
    return this.write(rt, (n) => n.put(o, t));
  }
  /** The keys kept under a prefix (docs/one-site-login.md: which sites' grants are kept here). */
  async keys(t) {
    const o = await this.transaction(rt, "readonly");
    return new Promise((n, r) => {
      const s = o.objectStore(rt).getAllKeys(IDBKeyRange.bound(t, `${t}￿`));
      s.onsuccess = () => n(s.result.filter((i) => typeof i == "string")), s.onerror = () => r(s.error), o.onabort = () => r(o.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async delete(t) {
    return this.write(rt, (o) => o.delete(t));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const o = await this.read(Tt, t);
    if (o) return o;
    const n = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(Tt, (r) => r.add(n, t)), n;
    } catch {
      const r = await this.read(Tt, t);
      if (r) return r;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    return this.write(Tt, (o) => o.delete(t));
  }
}
const kn = "bitlogin:session-public:v1";
function Vo(e) {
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
async function Gh(e, t) {
  try {
    const o = {
      pubkey: t.pubkey,
      npub: t.npub,
      ...t.name ? { name: t.name } : {}
    };
    await e.set(kn, JSON.stringify(o));
  } catch {
  }
}
async function Yt(e) {
  try {
    await e.delete(kn);
  } catch {
  }
}
const Fh = "bitlogin:here:v1:", il = (e) => Fh + e, Vh = "bitlogin:session:v1";
async function qh(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get(il(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(Vh) === void 0 ? !1 : Vo(await e.get(kn))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const Wh = 400, Jh = 1e4;
async function jh(e, t, o = (n) => new Promise((r) => setTimeout(r, n))) {
  let n = Wh;
  for (; ; ) {
    const r = await e();
    if (r !== null) return r;
    if (!t() || (await o(n), n = Math.min(n * 2, Jh), !t())) return null;
  }
}
const Hh = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Yh(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((o) => Array.isArray(o?.proofs) && o.proofs.length > 0)) throw new Error(Hh);
  return { keep: t, destroy: [] };
}
function zh(e) {
  let t = 0;
  for (const o of e) for (const n of Array.isArray(o?.proofs) ? o.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function Qh(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const Cn = "bitlogin:session:v1", js = "bitlogin:session-device-key:v1";
function al(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function cl(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", Zt(e), "AES-GCM", !1, [t]);
}
async function nt(e, t = Cn) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return al(n) ? "locked" : ll(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function Vn(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function qn(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function Zt(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function ll(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function En(e, t, o, n = Cn) {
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
    const s = await e.getOrCreateDeviceKey(js), i = crypto.getRandomValues(new Uint8Array(12)), a = new TextEncoder().encode(JSON.stringify(r)), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, a), c = {
      v: 2,
      iv: Vn(i),
      ciphertext: Vn(new Uint8Array(l))
    };
    if (!o) {
      await e.set(n, JSON.stringify(c));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await cl(o, "encrypt"), new TextEncoder().encode(JSON.stringify(c))), f = { v: 3, iv: Vn(d), ciphertext: Vn(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function an(e, t, o = Cn, n) {
  let r;
  try {
    r = await e.get(o);
  } catch (s) {
    return n?.(oa(s)), null;
  }
  if (!r) return null;
  try {
    let s = JSON.parse(r);
    if (al(s)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Zt(qn(s.iv)) }, await cl(t, "decrypt"), Zt(qn(s.ciphertext)));
      s = JSON.parse(new TextDecoder().decode(c));
    }
    if (!ll(s) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const i = await e.getOrCreateDeviceKey(js), a = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: Zt(qn(s.iv)) },
      i,
      Zt(qn(s.ciphertext))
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
    return n?.(oa(s)), null;
  }
}
function oa(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const Xh = "bitlogin:kept-session:v1:", ee = (e) => Xh + e;
async function Se(e, t = Cn) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function sa(e) {
  try {
    await e.delete(Cn), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(js);
  } catch {
  }
}
const Zh = 27300, Lt = {
  /** The longest address a picture, or a banner, may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function ia(e) {
  if (typeof e != "string" || e.length > Lt.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= Lt.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const ep = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function tp(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const o of e.slice(0, Lt.aboutChars * 8).normalize("NFC")) t += ep(o.codePointAt(0)) ? " " : o;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, Lt.aboutChars).join("").trim();
}
function Xe(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, o = fn(t.name), n = ia(t.picture), r = ia(t.banner), s = tp(t.about);
  return !o && !n && !r && !s ? null : { ...o ? { name: o } : {}, ...n ? { picture: n } : {}, ...r ? { banner: r } : {}, ...s ? { about: s } : {} };
}
function np(e, t) {
  if (!C(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > Lt.contentChars) return null;
  let o;
  try {
    o = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o)) return null;
  const n = o;
  return Xe({ name: fn(n.display_name) || fn(n.displayName) || n.name, picture: n.picture, banner: n.banner, about: n.about });
}
function aa(e, t) {
  let o = null;
  for (const n of e)
    !C(n) || n.kind !== 0 || n.pubkey !== t || o && n.created_at <= o.at || (o = { at: n.created_at, profile: np(n, t) });
  return o?.profile ?? null;
}
const rp = /^[0-9a-f]{64}$/u;
function op(e) {
  const t = hn(e.site);
  if (!t || typeof e.session != "string" || !rp.test(e.session) || e.session === e.identity) return null;
  const o = Math.floor(e.nowSeconds), n = Xe(e.profile) ?? {}, r = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(o + Lt.passSec)]
  ];
  return n.name && r.push(["name", n.name]), n.picture && r.push(["picture", n.picture]), n.banner && !e.guest && r.push(["banner", n.banner]), n.about && r.push(["about", n.about]), { kind: Zh, created_at: o, tags: r, content: "" };
}
const qo = "bitlogin:kept-accounts:v1", Sr = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, sp = /^[0-9a-f]{64}$/u;
function Hs(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !sp.test(t.pubkey)) return null;
  const o = Xe({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = sn(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function ul(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, Sr.accounts * 2)) {
    const s = Hs(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, Sr.accounts);
}
function dl(e, t, o, n = {}) {
  const r = e.find((a) => a.pubkey === t), s = Hs({
    pubkey: t,
    at: o,
    name: fn(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const i = [s, ...e.filter((a) => a.pubkey !== t)];
  return { list: i.slice(0, Sr.accounts), dropped: i.slice(Sr.accounts).map((a) => a.pubkey) };
}
function ip(e, t, o) {
  return e.map((n) => n.pubkey === t ? Hs({ ...n, name: fn(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const ir = (e, t) => e.filter((o) => o.pubkey !== t);
async function oe(e) {
  try {
    return ul(await e.get(qo));
  } catch {
    return [];
  }
}
async function Te(e, t) {
  try {
    t.length === 0 ? await e.delete(qo) : await e.set(qo, JSON.stringify(t));
  } catch {
  }
}
const He = "bitlogin:signer-grant:v1:", yl = "bitlogin:signer-grant-device-key:v1", he = {
  /**
   * A remembered grant's end: none, held as a date far ahead (2026-12-04, the owner: a site stays allowed until the
   * user takes it back). A grant that lets a site read private messages, or a headset's own key (Way 2), keeps the
   * end it was given.
   */
  openUntil: gi.openUntil,
  /** A grant that lets a site read private messages: seven days from Allow (the owner, 2026-11-20). */
  messagesSec: gi.messagesSec,
  /** What a site BitLogin knew was kept for before 2026-12-04, read only to date a grant kept then with no `at`. */
  oldKeepSec: 720 * 3600,
  /** The same for a site it did not know. */
  oldUnknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, po = (e) => e.at ?? e.until - ((x(e.site) ? Ee(e.site) : No(e.site) !== null) ? he.oldKeepSec : he.oldUnknownKeepSec), Pt = (e, t) => t?.includes("messages") ? Math.floor(e) + he.messagesSec : he.openUntil, ap = /^[0-9a-f]{64}$/u;
function Me(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const Mn = (e) => x(e) || Me(e), ca = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), la = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), ua = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, fl = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function fe(e, t, o) {
  const n = Mn(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || x(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), Pt(o, !t.permissions && !x(n) ? te(t.more) : []));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const i = await e.getOrCreateDeviceKey(yl), a = JSON.stringify({
      site: n,
      key: fl(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...Xe(t.profile) ? { profile: Xe(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? hr.public.hourly : he.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !x(n) && te(t.more).length ? { more: te(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!x(n) && x(t.memberOf) ? { memberOf: x(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...Y(t.relays).length ? { relays: Y(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-he.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-hr.sensitive.hourly) } : {}
    }), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, i, new TextEncoder().encode(a)), c = { v: 1, iv: ca(s), ciphertext: ca(new Uint8Array(l)) };
    return await e.set(He + n, JSON.stringify(c)), !0;
  } catch {
    return !1;
  }
}
const da = "bitlogin:signer-grants-open-since:v1";
async function cp(e, t) {
  const o = await e.get(da), n = Number(o);
  if (o !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(da, String(r)), r;
}
async function W(e, t, o) {
  const n = Mn(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await cp(e, o), s = await e.get(He + n);
    if (!s) return null;
    const i = JSON.parse(s);
    if (i.v !== 1 || typeof i.iv != "string" || typeof i.ciphertext != "string") return null;
    const a = await e.getOrCreateDeviceKey(yl), l = await crypto.subtle.decrypt({ name: "AES-GCM", iv: ua(la(i.iv)) }, a, ua(la(i.ciphertext))), c = JSON.parse(new TextDecoder().decode(l)), d = (R) => typeof R == "number" && Number.isFinite(R) && R > 0 ? Math.floor(R) : void 0, y = Xe(c.profile), f = c.permissions === void 0 ? void 0 : pn(c.permissions);
    if (f === null || f && (x(n) || !wn(n, f)))
      return await e.delete(He + n), null;
    const p = (R, I) => Array.isArray(R) ? R.filter((N) => typeof N == "number" && Number.isFinite(N)).slice(-I) : [];
    if (c.site !== n || typeof c.key != "string" || !ap.test(c.key) || typeof c.until != "number") return null;
    const g = !f && !x(n) && te(c.more).includes("messages") || c.deviceGrant !== void 0;
    if (!(g ? c.until > o : c.until >= he.openUntil || c.until > r) || c.until > he.openUntil)
      return await e.delete(He + n), null;
    const v = g ? c.until : he.openUntil, E = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (R) => Number.parseInt(R, 16));
    let _;
    if (c.deviceGrant !== void 0) {
      if (!sy(c.deviceGrant, P(E), n, o))
        return E.fill(0), await e.delete(He + n), null;
      _ = c.deviceGrant;
    }
    const b = {
      site: n,
      ..._ ? { deviceGrant: _ } : {},
      ...c.vr === !0 && !_ && c.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (R) => Number.parseInt(R, 16)),
      until: v,
      ...typeof c.name == "string" && c.name ? { name: c.name.slice(0, 48) } : {},
      ...y ? { profile: y } : {},
      signed: p(c.signed, f ? hr.public.hourly : he.signedKept),
      ...p(c.signedPass, he.passKept).length ? { signedPass: p(c.signedPass, he.passKept) } : {},
      ...!f && !x(n) && te(c.more).length ? { more: te(c.more) } : {},
      ...d(c.at) ? { at: d(c.at) } : {},
      ...!x(n) && x(c.memberOf) ? { memberOf: x(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...Y(c.relays).length ? { relays: Y(c.relays) } : {},
      ...d(c.checkedAt) ? { checkedAt: d(c.checkedAt) } : {},
      ...d(c.seenAt) ? { seenAt: d(c.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: p(c.signedSensitive, hr.sensitive.hourly) } : {}
    };
    return v !== c.until && await fe(e, b, o), b;
  } catch {
    return null;
  }
}
function lp(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: te(e.more) } : {} }];
}
function up(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function mt(e, t) {
  const o = Mn(t);
  if (o)
    try {
      await e.delete(He + o);
    } catch {
    }
}
async function dp(e) {
  return typeof e.keys != "function" ? [] : (await e.keys(He)).map((t) => t.slice(He.length)).filter((t) => !!Mn(t));
}
function ya(e) {
  return { ...e, everydayPrivateKey: fl(e.everydayPrivateKey) };
}
function fa(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.site != "string" || !Mn(t.site) || typeof t.everydayPrivateKey != "string" || !/^[0-9a-f]{64}$/u.test(t.everydayPrivateKey) || typeof t.until != "number" || !Number.isFinite(t.until)) return null;
  const o = Array.isArray(t.signed) ? t.signed.filter((n) => typeof n == "number" && Number.isFinite(n)) : [];
  return { ...t, site: t.site, until: t.until, signed: o, everydayPrivateKey: Uint8Array.from(t.everydayPrivateKey.match(/.{2}/gu), (n) => Number.parseInt(n, 16)) };
}
const hl = "bitlogin:signer-handoff:v1", yp = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), fp = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], hp = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], pp = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...fp, ...hp]);
function wp(e, t, o) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && "addOrder" in n != "removeOrder" in n : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && o(n.peerPublicKey) : !0;
}
const ha = /* @__PURE__ */ new Set([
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
  // Your sessions relay (docs/sessions-relay.md): only for a world at the relay's own address, which the worker checks
  // against the setting kept with the account; a message only to a session heard, and only those opened.
  "sessionsAuth",
  "sessionsSeal",
  "sessionsOpen",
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
  // Allow in VR (docs/vr-way.md): held whole in the worker: a family whose code is ours, and either the pairing's own
  // grant with the VR way chosen, or the family's own guest. Not on VR_ACTIONS, as a guest has no VR way.
  "vrAllowMore",
  "vrAllowApp",
  "signerTouch",
  "signerForget"
]), Wo = /^[0-9a-f]{64}$/;
function gp(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function vp(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const pl = /^[0-9a-f]{32}$/u;
function pa(e, t, o, n, r = {}) {
  if (!Wo.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = Me(n.site), p = pn(n.permissions);
    if (!f || !p || !wn(f, p)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: p };
  }
  const i = r.site === void 0 ? "" : Me(r.site);
  if (r.site !== void 0 && (!i || s && s.site !== i)) throw new Error("The hand-off names no usable site.");
  const a = Xe(r.profile), l = !!i && r.visitOnly !== !0 && r.remember === !0, c = r.family === void 0 ? "" : x(r.family);
  if (r.family !== void 0 && (!c || s && !Ee(c) || !l || !ne(i, c))) throw new Error("That is not a family this site may be allowed as.");
  const d = te(r.more);
  if (r.more !== void 0 && (d.length === 0 || !i || s || c)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !i || !sc(i, c || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !oc(r.deviceGrant, { device: P(e), site: i, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new B(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: hl, key: gp(e), ...s ? { app: s } : {}, ...i ? { site: i } : {}, ...a ? { profile: a } : {}, ...l ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...Y(r.relays).length ? { relays: Y(r.relays) } : {}, ...c ? { family: c } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && pl.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function wl(e, t) {
  if (!e || !Wo.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const o = new B(t.slice());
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
  if (r.v !== 1 || r.purpose !== hl || typeof r.key != "string" || !Wo.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = vp(r.key);
  try {
    P(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const i = r.site === void 0 ? null : Me(r.site);
  if (i === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const a = Xe(r.profile), l = r.remember === !0 && !!i, c = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = Y(r.relays), y = r.family === void 0 ? null : x(r.family);
  if (y === "" || y && (r.app !== void 0 && !Ee(y) || !l || !ne(i, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = te(r.more);
  if (r.more !== void 0 && (f.length === 0 || !i || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const p = typeof r.device == "string" && pl.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const v = i ? oc(r.deviceGrant, { device: P(s), site: i, now: Date.now() / 1e3 }) : null;
    if (!v?.ok || r.app !== void 0 || v.origin !== (y || i))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    p.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !i || !sc(i, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    p.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: i, profile: a, remember: l, at: c, relays: d, family: y, more: f, ...p };
  const w = r.app, g = w && typeof w == "object" ? Me(w.site) : "", m = w && typeof w == "object" ? pn(w.permissions) : null;
  if (!g || !m || !wn(g, m) || i && i !== g)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: g, permissions: m }, site: g, profile: a, remember: l, at: c, relays: d, family: y, more: [], ...p };
}
const wo = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", mp = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
}, bp = { follows: "change who you follow", messages: "send and read your private messages", items: "put things it offers in your bag" }, wa = "To take it back: https://bitlogin.network/sites/";
function kp(e, t) {
  const o = mp(t);
  if ("app" in e) {
    const r = e.as.replace(/\s+/gu, " ").trim().slice(0, 80), s = e.app.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${s ? `${s} at ${o}` : o} in VR${r ? `, as ${r},` : ""} to act as you, as it asked. ${wa} ${wo}`;
  }
  if ("allowed" in e) {
    const r = e.allowed.map((i) => bp[i]).filter(Boolean), s = e.as.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${o} in VR${s ? `, as ${s},` : ""} to ${r.join(" and ") || "do more"}. ${wa} ${wo}`;
  }
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${wo}`;
}
function Ep(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, i = { ...s, id: Ss(s) }, a = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(i)) }), l = new B(re());
  try {
    const c = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return l.signEvent({ kind: 1059, created_at: r - c, tags: [["p", n]], content: l.nip44Encrypt(n, JSON.stringify(a)) });
  } finally {
    l.destroy?.();
  }
}
const Sp = 22242, Jo = 30078, jo = "bitlogin-sessions-relay", Ho = 14, gl = 13, _p = 1059, ga = /^[0-9a-f]{64}$/u, _r = {
  /** The most characters in one message either way: a session's replies can be long. */
  chars: 64e3,
  /** A wrap handed over to be opened is not read past this many characters (the relay closes past 256 KB). */
  wrapChars: 262144,
  /** A challenge's length, at most. */
  challengeChars: 256
}, Pp = { burst: 10, perMs: 6e4, hourly: 60 }, Kp = { burst: 20, perMs: 6e4, hourly: 120 }, Ap = { burst: 600, perMs: 6e4, hourly: 12e3 };
function Rp(e) {
  if (e === "localhost" || e.endsWith(".localhost") || e === "[::1]" || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(local|lan|home\.arpa)$/u.test(e)) return !0;
  const t = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(e)?.slice(1).map(Number);
  if (!t || t.some((r) => r > 255)) return !1;
  const [o, n] = t;
  return o === 127 || o === 10 || o === 192 && n === 168 || o === 172 && n >= 16 && n <= 31;
}
function Sn(e) {
  if (typeof e != "string" || e.length > 300) return "";
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return "";
  }
  if (t.protocol !== "wss:" || t.username || t.password || t.search || t.hash || e.includes("?") || e.includes("#")) return "";
  const o = t.hostname.toLowerCase();
  if (!Rp(o)) return "";
  const n = t.pathname.replace(/\/+$/u, "");
  return `wss://${o}${t.port ? `:${t.port}` : ""}${n}`;
}
function Tp(e) {
  const t = Sn(e);
  if (!t) return "";
  const o = new URL(t);
  return `https://${o.hostname}${o.port ? `:${o.port}` : ""}`;
}
function Op(e) {
  return typeof e != "string" || e.length < 1 || e.length > _r.challengeChars ? "" : /^[\x21-\x7e]+$/u.test(e) ? e : "";
}
function Np(e, t, o) {
  const n = Sn(e), r = Op(t.challenge);
  return !n || !r || Sn(t.relay) !== n ? null : { kind: Sp, created_at: Math.floor(o), tags: [["relay", n], ["challenge", r]], content: "" };
}
const Cp = (e) => e.tags.some((t) => t[0] === "nswp-session" && t[1] === "start");
class Mp {
  keys = /* @__PURE__ */ new Set();
  has(t) {
    return this.keys.has(t);
  }
  add(t) {
    this.keys.size < 200 && this.keys.add(t);
  }
  clear() {
    this.keys.clear();
  }
}
function Dp(e, t, o) {
  const n = e.getPublicKey();
  if (typeof o.to != "string" || !ga.test(o.to) || o.to === n || !t.has(o.to) || typeof o.text != "string" || o.text.trim() === "" || o.text.length > _r.chars || o.replyTo !== void 0 && (typeof o.replyTo != "string" || !ga.test(o.replyTo))) return null;
  const r = [["p", o.to], ...typeof o.replyTo == "string" ? [["e", o.replyTo, "", "reply"]] : []], s = { kind: Ho, pubkey: n, created_at: Math.floor(o.nowSeconds), tags: r, content: o.text }, i = { ...s, id: Ss(s) }, a = JSON.stringify(i), l = (c) => e.signEvent({ kind: gl, created_at: Math.floor(o.nowSeconds), tags: [], content: e.nip44Encrypt(c, a) });
  return { message: i, seals: [l(o.to), l(n)] };
}
function Ip(e, t, o) {
  const n = e.getPublicKey();
  if (!o || typeof o != "object") return { refused: "not-a-wrap" };
  const r = o;
  if (r.kind !== _p || typeof r.content != "string" || r.content.length > _r.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20) return { refused: "not-a-wrap" };
  if (!C(o) || !o.tags.some((d) => d[0] === "p" && d[1] === n)) return { refused: "not-a-wrap" };
  let s, i;
  try {
    if (s = JSON.parse(e.nip44Decrypt(o.pubkey, o.content)), !C(s) || s.kind !== gl || s.tags.length !== 0) return { refused: "not-a-wrap" };
    i = JSON.parse(e.nip44Decrypt(s.pubkey, s.content));
  } catch {
    return { refused: "not-a-wrap" };
  }
  const a = i;
  if (!a || typeof a != "object" || a.kind !== Ho || a.pubkey !== s.pubkey || typeof a.pubkey != "string") return { refused: "not-a-wrap" };
  if (typeof a.content != "string" || a.content.length > _r.chars || typeof a.created_at != "number" || !Number.isInteger(a.created_at) || !Array.isArray(a.tags) || a.tags.length > 50) return { refused: "not-a-wrap" };
  if (!a.tags.every((d) => Array.isArray(d) && d.length <= 8 && d.every((y) => typeof y == "string" && y.length <= 1e3))) return { refused: "not-a-wrap" };
  const l = { kind: Ho, pubkey: a.pubkey, created_at: a.created_at, tags: a.tags, content: a.content, id: "" };
  l.id = Ss({ kind: l.kind, pubkey: l.pubkey, created_at: l.created_at, tags: l.tags, content: l.content });
  const c = a.tags.filter((d) => d[0] === "p").map((d) => d[1]);
  return a.pubkey === n ? c.length > 0 && c.every((d) => typeof d == "string" && t.has(d)) ? { message: l } : { refused: "not-sessions" } : c.includes(n) ? t.has(a.pubkey) ? { message: l } : Cp(l) ? (t.add(a.pubkey), { message: l }) : { refused: "not-sessions" } : { refused: "not-a-wrap" };
}
const vl = "bitlogin:sessions-relay:v1:", Lp = { relay: "", on: !1, at: 0 };
function ml(e, t) {
  if (!e || typeof e != "object") return null;
  const o = e, n = o.relay === "" ? "" : Sn(o.relay);
  return o.relay !== "" && !n ? null : { relay: n, on: o.on === !0 && n !== "", at: typeof o.at == "number" && Number.isFinite(o.at) ? o.at : t };
}
async function bl({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(vl + o);
    return n ? ml(JSON.parse(e.nip44Decrypt(o, n)), 0) : null;
  } catch {
    return null;
  }
}
const kl = ({ signer: e, store: t }, o) => t.set(vl + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function El(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await bl(e);
  const i = (await o.queryQuorum({ kinds: [Jo], authors: [n], "#d": [jo], limit: 2 }, 3e3).catch(() => null))?.outcomes.flatMap((a) => a.events).filter((a) => a.kind === Jo && a.pubkey === n && a.tags.some((l) => l[0] === "d" && l[1] === jo) && C(a)).sort((a, l) => l.created_at - a.created_at)[0];
  if (i) {
    let a = null;
    try {
      a = ml(JSON.parse(t.nip44Decrypt(n, i.content)), i.created_at);
    } catch {
      a = null;
    }
    a && (!r || a.at > r.at) && (r = a, await kl(e, r).catch(() => {
    }));
  }
  return r ?? Lp;
}
async function xp(e, t) {
  const o = await bl(e), n = Math.max(e.now ?? Date.now() / 1e3, (o?.at ?? 0) + 1);
  let r;
  if (t.on === !1) r = { relay: o?.relay ?? "", on: !1, at: n };
  else {
    const d = Sn(t.relay);
    if (!d) throw new Error("BitLogin keeps this to a wss:// relay on your own network.");
    r = { relay: d, on: !0, at: n };
  }
  await kl(e, r);
  const { signer: s, relays: i } = e, a = s.getPublicKey(), l = s.signEvent({ kind: Jo, created_at: Math.floor(n), tags: [["d", jo]], content: s.nip44Encrypt(a, JSON.stringify({ v: 1, ...r })) }), c = ie(await i.publishAll(l, 5e3).catch(() => [])) >= Math.min(2, i.relayUrls.length);
  return { ...r, saved: c };
}
const Sl = 38e3, _l = "38172", Up = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], $p = 8;
function Bp(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== Sl || !s.tags.some((i) => i[0] === "k" && i[1] === _l)))
      for (const i of s.tags) {
        if (i[0] !== "u" || i[2] !== void 0 && i[2] !== "cashu") continue;
        const a = Ot(i[1]);
        if (!a || !a.startsWith("https://") || Up.includes(a)) continue;
        const l = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !l.has(a) && l.size >= $p || (l.add(a), r.set(s.pubkey, l), (n.get(a) ?? n.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey));
      }
  return [...n].map(([s, i]) => ({ mint: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.mint.localeCompare(i.mint)).slice(0, o);
}
const Yo = 30078, zo = "bitlogin-receipt:", Pr = 300, Kr = "bitlogin:receipts:v1:";
function Ys(e, t) {
  const o = e, n = o?.event;
  if (!n || typeof n != "object" || n.kind !== 30078 || typeof n.content != "string" || n.content.length > 8e3 || !Array.isArray(n.tags) || !C(n)) return null;
  try {
    if (JSON.parse(n.content).buyerPubkey !== t) return null;
  } catch {
    return null;
  }
  return {
    event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((r) => r.map(String)), content: n.content, sig: n.sig },
    title: typeof o?.title == "string" ? o.title.slice(0, 80) : "",
    via: hn(o?.via) || ""
  };
}
async function zs(e, t) {
  const o = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (i) => {
    try {
      const a = await e.get(i);
      return a ? JSON.parse(t.nip44Decrypt(o, a)) : null;
    } catch {
      return null;
    }
  }, s = await r(Kr + o);
  for (const i of Array.isArray(s?.ids) ? s.ids.slice(0, Pr) : []) {
    if (typeof i != "string") continue;
    const a = await r(`${Kr}${o}:${i}`), l = Ys(a, o);
    l && l.event.id === i && n.set(i, { ...l, saved: a?.saved === !0 });
  }
  return n;
}
async function Qs(e, t, o, n) {
  const r = t.getPublicKey(), s = (i) => t.nip44Encrypt(r, JSON.stringify(i));
  for (const i of n) {
    const a = o.get(i);
    a && await e.set(`${Kr}${r}:${i}`, s(a));
  }
  await e.set(Kr + r, s({ ids: [...o.keys()] }));
}
const Ar = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function Pl(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = Math.floor(e.now ?? Date.now() / 1e3), a = [];
  for (const [l, c] of t) {
    if (c.saved) continue;
    const d = o.signEvent({ kind: Yo, created_at: i, tags: [["d", zo + l]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: c.event, title: c.title, via: c.via })) });
    ie(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (c.saved = !0, a.push(l));
  }
  a.length && await Qs(n, o, t, a);
}
async function Gp(e) {
  return Ar(await zs(e.store, e.signer), !0);
}
async function Fp(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await zs(o, t), i = await n.queryQuorum({ kinds: [Yo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return Ar(s, !0);
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const c of i.outcomes.flatMap((d) => d.events)) {
    if (c.kind !== Yo || c.pubkey !== r || !C(c)) continue;
    const d = c.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(zo)) continue;
    let y;
    try {
      y = Ys(JSON.parse(t.nip44Decrypt(r, c.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(zo.length) || (a.add(y.event.id), !(s.has(y.event.id) || s.size >= Pr) && (s.set(y.event.id, { ...y, saved: !0 }), l.push(y.event.id)));
  }
  for (const [c, d] of s)
    a.has(c) !== d.saved && (d.saved = a.has(c), l.push(c));
  return await Qs(o, t, s, l), await Pl(e, s), Ar(s, !1);
}
async function Vp(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, Pr).map((l) => Ys(l, r)) : [];
  if (s.length === 0 || s.some((l) => !l)) throw new Error("That is not a receipt of this account's.");
  const i = await zs(n, o), a = [];
  for (const l of s)
    if (!i.has(l.event.id)) {
      if (i.size >= Pr) throw new Error("This account keeps as many receipts as it can.");
      i.set(l.event.id, { ...l, saved: !1 }), a.push(l.event.id);
    }
  return await Qs(n, o, i, a), await Pl(e, i).catch(() => {
  }), Ar(i, !1);
}
function Kl(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = Ya(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = hn(t.service);
  return n ? { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: hn(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const Al = (e) => Array.isArray(e) ? e.map(Kl).filter((t) => !!t).slice(-20) : [], Qo = 30078, Xo = "bitlogin-pay-settings", Rl = "bitlogin:pay-settings:v1:";
async function Tl({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Rl + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: _s(r.limitSats), orders: Al(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const Rr = ({ signer: e, store: t }, o) => t.set(Rl + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Ol(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: Qo, created_at: Math.floor(t.at), tags: [["d", Xo]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return ie(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function qp(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Tl(e);
  const s = await o.queryQuorum({ kinds: [Qo], authors: [n], "#d": [Xo], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const i = s.outcomes.flatMap((l) => l.events).filter((l) => l.kind === Qo && l.pubkey === n && l.tags.some((c) => c[0] === "d" && c[1] === Xo) && C(l)).sort((l, c) => c.created_at - l.created_at)[0];
    let a = null;
    try {
      const l = i ? JSON.parse(t.nip44Decrypt(n, i.content)) : null;
      l && (a = { limitSats: _s(l.limitSats), orders: Al(l.orders), at: typeof l.at == "number" ? l.at : i.created_at, saved: !0 });
    } catch {
      a = null;
    }
    a && (!r || a.at > r.at) ? (r = a, await Rr(e, r)) : r && (!r.saved || !a) && (r.saved = await Ol(e, r), await Rr(e, r));
  }
  return { limitSats: r?.limitSats ?? Ha.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function Wp(e, t) {
  const o = t ?? {}, n = await Tl(e), r = { limitSats: n?.limitSats ?? Ha.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (_s(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = Kl({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((i) => !(i.listing === s.listing && i.service === s.service)), s].slice(-20);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await Rr(e, r), r.saved = await Ol(e, r).catch(() => !1), r.saved && await Rr(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const Jp = { enough: 2, graceMs: 700 };
function jp(e, t, o = Jp) {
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
const Zo = 30078, es = "bitlogin-drive:", en = 10063, Hp = 24242, cn = "bitlogin:drive:v1:", Yp = { autoPaySats: 0, at: 0, saved: !0 }, Xs = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function Zs(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...Yp } }, r = async (a) => {
    try {
      const l = await e.get(a);
      return l ? JSON.parse(t.nip44Decrypt(o, l)) : null;
    } catch {
      return null;
    }
  }, s = await r(cn + o);
  if (!s) return n;
  for (const a of Array.isArray(s.folders) ? s.folders.slice(0, Rs.folders + 1) : []) {
    if (typeof a != "string") continue;
    const l = await r(`${cn}${o}:${a}`), c = As(l?.folder);
    c && n.folders.set(c.id, { folder: c, saved: l?.saved === !0 });
  }
  for (const a of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(a) && typeof a[0] == "string" && typeof a[1] == "number" && n.removed.set(a[0], a[1]);
  const i = s.settings;
  return n.settings = { ...Xs(i), at: typeof i?.at == "number" ? i.at : 0, saved: i?.saved !== !1 }, n;
}
async function ei(e, t, o, n, r = []) {
  const s = t.getPublicKey(), i = (a) => t.nip44Encrypt(s, JSON.stringify(a));
  for (const a of n) {
    const l = o.folders.get(a);
    l && await e.set(`${cn}${s}:${a}`, i(l));
  }
  for (const a of r) await e.delete(`${cn}${s}:${a}`).catch(() => {
  });
  await e.set(cn + s, i({ folders: [...o.folders.keys()], removed: [...o.removed], settings: o.settings }));
}
const go = (e, t) => ie(e) >= Math.min(2, t);
function vo(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: Zo, created_at: Math.floor(n), tags: [["d", es + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const Tr = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function Nl(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, i = [];
  for (const [a, l] of t.folders)
    l.saved || !go(await r.publishAll(vo(o, a, { v: 1, folder: l.folder }, Math.max(s, l.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (l.saved = !0, i.push(a));
  for (const [a, l] of [...t.removed])
    go(await r.publishAll(vo(o, a, { v: 1, deleted: !0, at: l }, Math.max(s, l)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(a);
  t.settings.saved || go(await r.publishAll(vo(o, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(s, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await ei(n, o, t, i);
}
async function zp(e) {
  return Tr(await Zs(e.store, e.signer), !0);
}
async function Qp(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Zs(o, t), i = await n.queryQuorum({ kinds: [Zo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return Tr(s, !0);
  const a = /* @__PURE__ */ new Map();
  for (const d of i.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== Zo || d.pubkey !== r || !C(d)) continue;
    const y = d.tags.find((p) => p[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith(es)) continue;
    const f = y.slice(es.length);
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
      (s.settings.saved || g > s.settings.at) && (s.settings = { ...Xs(f.settings), at: g, saved: !0 });
      continue;
    }
    const p = s.folders.get(d);
    if (f.deleted === !0) {
      const g = typeof f.at == "number" ? f.at : y.created_at;
      p && (p.saved || p.folder.at <= g) && (s.folders.delete(d), c.push(d)), s.removed.delete(d);
      continue;
    }
    const w = As(f.folder);
    !w || w.id !== d || s.removed.has(d) || p && !p.saved && p.folder.at >= w.at || p && p.saved && p.folder.at >= w.at || (s.folders.set(d, { folder: w, saved: !0 }), l.push(d));
  }
  for (const [d, y] of s.folders) a.has(d) || (y.saved = !1);
  return await ei(o, t, s, l, c), await Nl(e, s), Tr(s, !1);
}
async function Xp(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(As);
  if (s.some((c) => !c)) throw new Error("That is not a folder this drive can keep.");
  const i = await Zs(n, o), a = [], l = [];
  for (const c of s)
    i.folders.set(c.id, { folder: c, saved: !1 }), i.removed.delete(c.id), a.push(c.id);
  for (const c of t.remove ?? [])
    typeof c != "string" || !/^[0-9a-f]{16}$/u.test(c) || (i.folders.delete(c), i.removed.set(c, Math.floor(r)), l.push(c));
  if (i.folders.size > Rs.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (i.settings = { ...Xs(t.settings), at: Math.floor(r), saved: !1 }), await ei(n, o, i, a, l), await Nl(e, i), Tr(i, !1);
}
function Zp(e, t, o = Date.now() / 1e3) {
  const n = Ts(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const i = e.signEvent({
    kind: Hp,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), a = new TextEncoder().encode(JSON.stringify(i));
  let l = "";
  for (const c of a) l += String.fromCharCode(c);
  return btoa(l).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const Cl = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => Ts(t[1])).filter(Boolean))];
function ew(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === en && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const i of Cl(s).filter((a) => a.startsWith("https://")).slice(0, 6)) (r.get(i) ?? r.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey);
  return [...r].map(([s, i]) => ({ server: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.server.localeCompare(i.server)).slice(0, o);
}
const tw = "bitlogin/ecash-seed/v1", nw = "nut13";
function va(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return ft(Bt(yt(tw), e), nw, 64);
}
const ts = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Ml = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, ti = 2 ** 31 - 1, ma = Py;
function ni(e, t) {
  return typeof ma == "function" ? ma(e, t) : (o) => ({ secret: Sy(e, t, o), blindingFactor: Ey(e, t, o) });
}
function ri(e, t) {
  const o = e(t), n = new TextEncoder().encode(ts(o.secret)), { r, B_: s } = _y(n, BigInt(`0x${ts(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const Dl = (e) => {
  if (typeof e != "string" || !Ml.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function rw(e, t, o, n) {
  const r = Dl(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(o) || o < 1 || o + n > ti) throw new Error("That counter is out of range.");
  const s = ni(e, r), i = [];
  for (let a = o; a < o + n; a++)
    try {
      i.push({ counter: a, id: r, B_: ri(s, a).B_ });
    } catch {
    }
  return i;
}
const ba = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function oi(e, t) {
  const o = t?.keys;
  if (!o || typeof o != "object" || Object.keys(o).length === 0 || Object.keys(o).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? qi(o, { versionByte: 0 }) : qi(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function ow(e, t, o, n) {
  const r = Dl(t), s = oi(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const i = n.map((c) => c?.counter);
  if (new Set(i).size !== i.length) throw new Error("Each counter is finished once.");
  const a = ni(e, r), l = { id: r, keys: s };
  return n.map((c) => {
    if (!Number.isSafeInteger(c?.counter) || c.counter < 1 || c.counter >= ti || !Number.isSafeInteger(c.amount) || c.amount < 1 || typeof c.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(c.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = ri(a, c.counter);
    if (!(typeof c.dleq?.e == "string" && typeof c.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!by({ e: ba(c.dleq.e), s: ba(c.dleq.s) }, lo(y.B_), lo(c.C_), lo(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new ky({ amount: Vi.from(c.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: Vi.from(c.amount), C_: c.C_ }, l);
  });
}
function Il(e, t, o, n) {
  if (typeof t != "string" || !Ml.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((a) => Number.isSafeInteger(a) && a > 0 && a <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > ti) throw new Error("That counter is out of range.");
  const r = [], s = ni(e, t);
  let i = n;
  for (const a of o)
    for (; ; ) {
      const l = i++;
      try {
        const c = ri(s, l);
        r.push({ amount: a, id: t, B_: c.B_, blindingFactor: c.r.toString(16).padStart(64, "0"), secret: ts(c.secret), counter: l });
        break;
      } catch (c) {
        if (i - n > o.length * 2) throw c;
      }
    }
  return { outputs: r, next: i };
}
const Gr = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, ht = (e) => {
  if (typeof e != "string" || !Gr.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, Fr = (e, t) => `bitlogin:ecash-lane:v1:${e}:${ht(t)}`, sw = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, Ll = (e) => `bitlogin:ecash-counters:v1:${e}`, _n = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, xl = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", Vr = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(xl), { code: "no-seed-here" })), si = (e) => `bitlogin:ecash-seed:${e}`;
async function qr(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function qt(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function Dn(e, t) {
  return Qa(await qr(e, Fr(e.signer.getPublicKey(), t)));
}
const In = (e) => {
  if (!e.lock) throw Object.assign(new Error(xl), { code: "no-seed-here" });
};
async function iw(e, t) {
  return In(e), Dn(e, t);
}
async function aw(e, t, o, n) {
  In(e);
  const r = e.seed();
  try {
    return rw(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function cw(e, t, o, n) {
  In(e);
  const r = ht(t);
  await ci(e, r, o);
  const s = e.seed();
  try {
    return ow(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const Ul = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), $l = (e) => `bitlogin:ecash-keypins:v1:${e}`, ns = /^[0-9a-f]{64}$/u, Bl = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(yt(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function Wr(e) {
  const t = await qr(e, $l(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!Gr.test(n)) continue;
    typeof r == "string" && ns.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && ns.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const ii = (e, t) => qt(e, $l(e.signer.getPublicKey()), t), lw = "These aren't the keys this mint's keyset was first used with here.", ka = /* @__PURE__ */ new Map();
function ai(e, t) {
  const o = e.signer.getPublicKey(), n = _n();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (ka.get(o) ?? Promise.resolve()).then(t, t);
  return ka.set(o, r.catch(() => {
  })), r;
}
async function ci(e, t, o) {
  oi(t, o);
  const n = Bl(o);
  return ai(e, async () => {
    const r = await Wr(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(lw), { code: "pin-mismatch" });
    r[t] || await ii(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function uw(e, t, o) {
  const n = ht(t);
  oi(n, o);
  const r = { hash: Bl(o), at: Math.floor(Date.now() / 1e3) };
  return ai(e, async () => {
    const s = await Wr(e), i = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await ii(e, { ...s, [n]: { hash: r.hash, at: i } }), { hash: r.hash, at: i };
  });
}
function dw(e, t) {
  return ai(e, async () => {
    const o = await Wr(e), n = t.filter((r) => Gr.test(r.keysetId) && ns.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await ii(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function yw(e, t, o) {
  const n = Fr(e.signer.getPublicKey(), t), r = Qa(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await Dn(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await qt(e, n, r), await li(e, t, r), r);
}
async function Gl(e) {
  const t = await qr(e, Ll(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!Gr.test(n) || !r || typeof r != "object"))
      for (const [s, i] of Object.entries(r)) za(Number(s)) && Number.isSafeInteger(i) && ((o[n] ??= {})[s] = i);
  return o;
}
const Ea = /* @__PURE__ */ new Map();
async function li(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const a = await Gl(e), l = a[t] ??= {};
    (l[String(o.lane)] ?? 0) >= o.next || (l[String(o.lane)] = o.next, await qt(e, Ll(n), a));
  }, s = _n();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const i = (Ea.get(n) ?? Promise.resolve()).then(r, r);
  return Ea.set(n, i.catch(() => {
  })), i;
}
function fw(e, t, o) {
  const n = ht(t);
  return za(o) ? Vr(e, si(n), async () => {
    const r = await Dn(e, n);
    if (r) return r;
    const s = { lane: o, next: ku(o) };
    return await qt(e, Fr(e.signer.getPublicKey(), n), s), await li(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function hw(e, t, o, n) {
  In(e);
  const r = ht(t);
  return await ci(e, r, n), Vr(e, si(r), async () => {
    const s = await Dn(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const i = e.seed();
    let a;
    try {
      a = Il(i, r, o, s.next);
    } finally {
      i.fill(0);
    }
    if (a.next - 1 > Xa(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const l = { lane: s.lane, next: a.next };
    return await qt(e, Fr(e.signer.getPublicKey(), r), l), await li(e, r, l), { outputs: a.outputs.map(Ul), from: s.next, next: a.next };
  });
}
function pw(e, t, o) {
  const n = ht(t);
  return Number.isSafeInteger(o) ? Vr(e, si(n), async () => {
    const r = await Dn(e, n);
    return !r || o <= r.next ? r : yw(e, n, { lane: r.lane, next: Math.min(o, Xa(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function ww(e, t, o) {
  In(e);
  const n = ht(t);
  return await ci(e, n, o), Vr(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = sw(e.signer.getPublicKey(), n), s = await qr(e, r), i = Number.isSafeInteger(s?.next) && s.next >= vi ? s.next : vi;
    if (i > Eu) throw new Error("Every trial counter of this keyset has been used.");
    const a = e.seed();
    let l;
    try {
      l = Il(a, n, [1], i);
    } finally {
      a.fill(0);
    }
    return await qt(e, r, { next: l.next }), Ul(l.outputs[0]);
  });
}
const Sa = /* @__PURE__ */ new Map();
function De(e, t) {
  const o = e.getPublicKey(), n = _n();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (Sa.get(o) ?? Promise.resolve()).then(t, t);
  return Sa.set(o, r.catch(() => {
  })), r;
}
const Fl = "bitlogin:ecash:v1:", Pn = (e) => e.startsWith("local:"), Vl = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`, ui = 5e3, _a = 86400;
function Pa(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e) {
    const n = o?.id;
    typeof n == "string" && !t.has(n) && t.set(n, o);
  }
  return [...t.values()];
}
async function pe(e, t) {
  const o = t.getPublicKey();
  try {
    const n = await e.get(Fl + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? Ps(r.wallet) : null, i = [];
    for (const l of Array.isArray(r.tokens) ? r.tokens : []) {
      const c = l, d = Za(c.proofs);
      typeof c.event == "string" && c.event.length <= 80 && Ot(c.mint) && d?.length && i.push({ event: c.event, mint: Ot(c.mint), proofs: d });
    }
    const a = Array.isArray(r.gone) ? r.gone.filter((l) => typeof l == "string" && /^[0-9a-f]{64}$/u.test(l)).slice(-ui) : [];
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
async function Ze(e, t, o) {
  const n = t.getPublicKey(), r = {
    wallet: o.wallet ? ec(o.wallet) : null,
    tokens: o.tokens,
    ...o.walletAt ? { walletAt: o.walletAt } : {},
    ...o.walletUnsent ? { walletUnsent: !0 } : {},
    ...o.gone?.length ? { gone: o.gone.slice(-ui) } : {},
    ...o.readAt ? { readAt: o.readAt } : {}
  };
  await e.set(Fl + n, t.nip44Encrypt(n, JSON.stringify(r)));
}
const Or = (e, t) => ie(e) >= Math.min(2, t);
function ql(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: Kt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, Tu(t)) });
}
function gw(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const et = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: gw(e.tokens),
  offline: t,
  unsaved: e.tokens.some((o) => Pn(o.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function Kn(e) {
  return Object.entries(await Wr(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function Jr(e) {
  const t = await Gl(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function Wl(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function An(e, t, o = [], n = []) {
  const r = Ku(e.trials, ...t.map((y) => y?.trials)), s = Au(e.counters, ...t.map((y) => y?.counters), o), i = Ru(n, e.pins, ...t.map((y) => y?.pins)), { trials: a, counters: l, pins: c, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...i.length ? { pins: i } : {} };
}
async function vw(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = await Jr(e), a = await pe(n, o);
  if (!a.wallet || Wl(a.wallet, An(a.wallet, [], i, await Kn(e)))) return null;
  const c = ((await r.queryQuorum({ kinds: [gn], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((w) => w.events).filter((w) => w.kind === gn && w.pubkey === s && C(w)).sort((w, g) => g.created_at - w.created_at || w.id.localeCompare(g.id))[0];
  let d = null;
  try {
    d = c ? Ps(o.nip44Decrypt(s, c.content)) : null;
  } catch {
    d = null;
  }
  const y = await Kn(e), f = await De(o, async () => {
    const w = await pe(n, o);
    if (!w.wallet) return null;
    const g = !!d && !!c && c.created_at >= (w.walletAt ?? 0), m = An(g ? d : w.wallet, [w.wallet, d], i, y), v = Hr(t, Math.max(w.walletAt ?? 0, c?.created_at ?? 0));
    return await Ze(n, o, { ...w, wallet: m, walletAt: v, walletUnsent: !0 }), { wallet: m, at: v };
  });
  if (!f) return null;
  const p = await jr(e, f.wallet, f.at);
  return De(o, async () => {
    const w = await pe(n, o);
    return p && w.walletAt === f.at && (delete w.walletUnsent, await Ze(n, o, w)), w;
  });
}
async function jr(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: gn, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, ec(t)) });
  return Or(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function mw(e) {
  return et(await pe(e.store, e.signer), !0);
}
async function bw(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await pe(o, t), i = Math.floor(e.now ?? Date.now() / 1e3), a = !s.readAt || i - s.readAt >= _a || i < s.readAt, [l, c, d] = await Promise.all([
    n.queryQuorum({ kinds: [gn], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [Kt], authors: [r], limit: ot.tokens }, 6e3),
    // Deletions since a day before the last full read, which is at most a day old: older ones were seen then, and their
    // records are in `gone`. One missed (another device's clock off) is read at the next full read, and until then its
    // record's proofs are left to the mint's word at the check.
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(Kt)], limit: ot.tokens, ...a ? {} : { since: Math.max(0, s.readAt - _a) } }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!c || !l || !d || c.respondedCount === 0) return et(s, !0);
  const y = (S, O) => S.filter((j) => j.kind === O && j.pubkey === r && C(j)), f = (S) => {
    try {
      return t.nip44Decrypt(r, S.content);
    } catch {
      return null;
    }
  }, p = y(l.outcomes.flatMap((S) => S.events), gn).sort((S, O) => O.created_at - S.created_at || S.id.localeCompare(O.id))[0], w = p && Ps(f(p) ?? "") || null, m = !!s.wallet && (!p || (s.walletAt ?? 0) > p.created_at) ? s.wallet : w ?? s.wallet;
  w?.pins?.length && await dw(e, w.pins).catch(() => {
  });
  const v = m ? An(m, [w, s.wallet], await Jr(e), await Kn(e)) : null, E = Pa(c.outcomes.flatMap((S) => S.events)), _ = new Set(s.gone ?? []), b = new Set(E.map((S) => S?.id).filter((S) => typeof S == "string" && !_.has(S))), R = Pa(d.outcomes.flatMap((S) => S.events)).filter((S) => Array.isArray(S?.tags) && S.tags.some((O) => O[0] === "e" && typeof O[1] == "string" && b.has(O[1]))), I = y(R, 5).flatMap((S) => S.tags.filter((O) => O[0] === "e" && typeof O[1] == "string" && /^[0-9a-f]{64}$/u.test(O[1])).map((O) => O[1])), N = /* @__PURE__ */ new Set([..._, ...I]), M = /* @__PURE__ */ new Map();
  for (const S of y(E.filter((O) => !N.has(O.id)), Kt)) M.set(S.id, S);
  const D = [...M.values()].flatMap((S) => {
    const O = Su(f(S) ?? "");
    return O ? [{ event: S.id, created_at: S.created_at, ...O }] : [];
  }), G = _u(D, N), H = new Set(G.map((S) => S.event)), Ie = new Set(G.flatMap((S) => S.proofs.map((O) => O.secret))), le = new Set(D.flatMap((S) => S.del)), Ln = new Map(D.map((S) => [S.event, S.proofs.map((O) => O.secret)])), Xr = (S) => c.outcomes.every((O) => {
    const j = new Set(O.events.map((X) => X.id));
    if (!j.has(S)) return !0;
    const Le = new Set([...j].filter((X) => X !== S && H.has(X)).flatMap((X) => Ln.get(X) ?? []));
    return (Ln.get(S) ?? []).every((X) => Le.has(X));
  }), pt = D.filter((S) => !H.has(S.event) && !N.has(S.event) && !le.has(S.event) && S.proofs.length > 0 && S.proofs.every((O) => Ie.has(O.secret)) && Xr(S.event));
  if (pt.length) {
    const S = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...pt.map((O) => ["e", O.event]), ["k", String(Kt)]], content: "" });
    await n.publishAll(S, 6e3).catch(() => []);
  }
  const xn = new Set(G.flatMap((S) => S.proofs.map((O) => O.secret)));
  let Un = Math.max(p?.created_at ?? 0, s.walletAt ?? 0) || void 0, Zr = !1;
  if (v && !Wl(w, v)) {
    const S = Hr(e.now ?? Date.now() / 1e3, Un);
    await jr(e, v, S) ? Un = S : Zr = !0;
  }
  const fi = [.../* @__PURE__ */ new Set([...s.gone ?? [], ...I])].slice(-ui), wt = {
    wallet: v,
    tokens: [...G],
    ...Un ? { walletAt: Un } : {},
    ...Zr ? { walletUnsent: Zr } : {},
    ...fi.length ? { gone: fi } : {},
    ...a ? { readAt: i } : s.readAt ? { readAt: s.readAt } : {}
  }, su = new Set(D.flatMap((S) => S.del));
  for (const S of s.tokens.filter((O) => !Pn(O.event))) {
    if (M.has(S.event) || N.has(S.event) || su.has(S.event)) continue;
    const O = S.proofs.filter((j) => !xn.has(j.secret));
    if (O.length !== 0) {
      for (const j of O) xn.add(j.secret);
      wt.tokens.push({ event: S.event, mint: S.mint, proofs: O });
    }
  }
  const eo = /* @__PURE__ */ new Map();
  for (const S of s.tokens.filter((O) => Pn(O.event))) {
    const O = S.proofs.filter((j) => !xn.has(j.secret));
    for (const j of O) xn.add(j.secret);
    O.length && eo.set(S.mint, [...eo.get(S.mint) ?? [], ...O]);
  }
  const to = [];
  for (const [S, O] of eo) for (let j = 0; j < O.length; j += ot.proofsWritten) to.push({ mint: S, proofs: O.slice(j, j + ot.proofsWritten) });
  const iu = e.now ?? Date.now() / 1e3, hi = to.map((S) => ql(t, S, iu)), au = await Promise.all(hi.map(async (S) => Or(await n.publishAll(S, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [S, O] of to.entries()) wt.tokens.push({ event: au[S] ? hi[S].id : Vl(), ...O });
  const cu = await De(t, async () => {
    const S = await pe(o, t), O = new Set(s.tokens.map((Le) => Le.event)), j = new Set(wt.tokens.flatMap((Le) => Le.proofs.map((X) => X.secret)));
    for (const Le of S.tokens.filter((X) => !O.has(X.event))) {
      const X = Le.proofs.filter((no) => !j.has(no.secret));
      X.length && wt.tokens.push({ ...Le, proofs: X });
      for (const no of X) j.add(no.secret);
    }
    return await Ze(o, t, wt), wt;
  });
  return et(cu, !1);
}
const Hr = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function Jl(e, t) {
  return De(e.signer, async () => {
    const o = await pe(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await Ze(e.store, e.signer, n), n;
  });
}
async function kw(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(Ot).filter(Boolean))];
  if (r.length === 0 || r.length > ot.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await Jr(e), i = await Kn(e), { wallet: a, at: l } = await De(o, async () => {
    const d = await pe(n, o), y = (d.wallet?.trials ?? []).filter((w) => r.includes(w.mint)), f = An({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, i), p = Hr(e.now ?? Date.now() / 1e3, d.walletAt);
    return await Ze(n, o, { ...d, wallet: f, walletAt: p, walletUnsent: !0 }), { wallet: f, at: p };
  });
  if (!await jr(e, a, l)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return et(await Jl(e, l), !1);
}
async function jl(e, t, o) {
  const { signer: n, store: r, relays: s } = e, i = e.now ?? Date.now() / 1e3, a = new Set(t.destroy.filter((b) => typeof b == "string" && b.length <= 80)), l = t.keep.map((b) => ({ mint: Ot(b.mint), proofs: Za(b.proofs, 5e3) }));
  if (l.some((b) => !b.mint || !b.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const c = await De(n, async () => {
    const b = await pe(r, n);
    {
      const M = /* @__PURE__ */ new Set();
      for (const D of b.tokens.filter((G) => !a.has(G.event))) {
        Pn(D.event) && D.proofs.length && D.proofs.every((G) => M.has(G.secret)) && a.add(D.event);
        for (const G of D.proofs) M.add(G.secret);
      }
    }
    const R = new Set(b.tokens.filter((M) => !a.has(M.event)).flatMap((M) => M.proofs.map((D) => D.secret))), I = l.flatMap((M) => {
      const D = [], G = M.proofs.filter((H) => !R.has(H.secret));
      for (let H = 0; H < G.length; H += ot.proofsWritten) D.push({ event: Vl(), mint: M.mint, proofs: G.slice(H, H + ot.proofsWritten) });
      return D;
    }), N = {
      wallet: b.wallet,
      tokens: [...b.tokens.filter((M) => !a.has(M.event)), ...I],
      ...b.walletAt ? { walletAt: b.walletAt } : {},
      ...b.walletUnsent ? { walletUnsent: !0 } : {},
      ...b.gone?.length ? { gone: b.gone } : {},
      ...b.readAt ? { readAt: b.readAt } : {}
    };
    return await Ze(r, n, N), { added: I, next: N };
  }), { added: d } = c;
  o?.(et(c.next, !1));
  const y = [...a].filter((b) => !Pn(b)), f = d.map((b, R) => ql(n, { mint: b.mint, proofs: b.proofs, ...y.length && R === 0 ? { del: y } : {} }, i)), p = n.getPublicKey(), w = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: pr, created_at: Math.floor(i), tags: [], content: n.nip44Encrypt(p, Pu({ ...t.history, created: f.map((b) => b.id), destroyed: y })) }) : null, [g, m] = await Promise.all([
    Promise.all(f.map(async (b) => Or(await s.publishAll(b, 6e3).catch(() => []), s.relayUrls.length))),
    w ? s.publishAll(w, 6e3).then((b) => Or(b, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), v = await De(n, async () => {
    const b = await pe(r, n), R = new Map(d.flatMap((I, N) => g[N] ? [[I.event, f[N].id]] : []));
    for (const I of b.tokens) R.has(I.event) && (I.event = R.get(I.event));
    return await Ze(r, n, b), b;
  }), E = g.every(Boolean);
  if (w && m && !E) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [["e", w.id], ["k", String(pr)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  if (y.length && E) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [...y.map((R) => ["e", R]), ["k", String(Kt)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  const _ = await vw(e, i);
  return et(_ ? { ...v, wallet: _.wallet, ..._.walletAt ? { walletAt: _.walletAt } : {}, walletUnsent: !!_.walletUnsent } : v, !1);
}
async function Ew(e, t) {
  const { signer: o, store: n } = e, r = t, s = Ot(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const i = r.keysetId, a = r.outcome, l = await Jr(e), c = await Kn(e), { wallet: d, at: y } = await De(o, async () => {
    const f = await pe(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const p = Hr(e.now ?? Date.now() / 1e3, f.walletAt), w = An({ ...f.wallet, trials: Ou(f.wallet.trials, { mint: s, keysetId: i, outcome: a, at: p }) }, [], l, c);
    return await Ze(n, o, { ...f, wallet: w, walletAt: p, walletUnsent: !0 }), { wallet: w, at: p };
  });
  return await jr(e, d, y) ? et(await Jl(e, y), !1) : et(await De(o, () => pe(n, o)), !1);
}
const Yr = "bitlogin:signer-guest:v1:", Wt = "bitlogin:signer-grant-device-key:v1", xt = (e) => btoa(String.fromCharCode(...e)), Ut = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), $t = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function zr(e) {
  const t = await Ur(e);
  try {
    return $r(t);
  } finally {
    k(t);
  }
}
async function z(e, t) {
  const o = x(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(Yr + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(Wt), i = await crypto.subtle.decrypt({ name: "AES-GCM", iv: $t(Ut(r.iv)) }, s, $t(Ut(r.ciphertext))), a = JSON.parse(new TextDecoder().decode(i));
    return a.family !== o || typeof a.phrase != "string" ? null : { key: await zr(a.phrase), phrase: a.phrase };
  } catch {
    return null;
  }
}
const Sw = [["https://*.bitblocks.network", "https://*.bitportal.network"]], _w = (e) => Sw.find((t) => t.includes(e))?.filter((t) => t !== e) ?? [];
async function Pw(e, t) {
  const o = x(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await z(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  for (const c of _w(o)) {
    const d = await z(e, c);
    if (!d) continue;
    try {
      await ar(e, o, d.phrase);
    } finally {
      k(d.key);
    }
    const y = await z(e, o);
    if (!y) throw new Error("The guest could not be kept here.");
    return y;
  }
  const r = kc(Va()), s = await e.getOrCreateDeviceKey(Wt), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(Yr + o, JSON.stringify({ v: 1, iv: xt(i), ciphertext: xt(new Uint8Array(a)) }));
  const l = await z(e, o);
  if (!l) throw new Error("The guest could not be kept here.");
  return l;
}
async function mo(e, t) {
  const o = x(t);
  o && await e.delete(Yr + o);
}
const Nr = "bitlogin:paired-guest:v1", Kw = 1200;
async function Ka(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await zr(t);
  let r;
  try {
    r = P(n);
  } finally {
    k(n);
  }
  const s = await e.getOrCreateDeviceKey(Wt), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(Nr, JSON.stringify({ v: 1, iv: xt(i), ciphertext: xt(new Uint8Array(a)) })), r;
}
async function Aw(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(Nr);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(Wt), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: $t(Ut(n.iv)) }, r, $t(Ut(n.ciphertext))), i = JSON.parse(new TextDecoder().decode(s));
    return typeof i.phrase != "string" || typeof i.at != "number" || t - i.at > Kw || t < i.at - 60 ? (await e.delete(Nr), null) : i.phrase;
  } catch {
    return null;
  }
}
async function Rw(e) {
  await e.delete(Nr);
}
const rs = "bitlogin:carry-key:v1", Aa = "bitlogin:carry-sealed:v1", Hl = 600, Tw = 60;
async function Qr(e, t) {
  const o = await e.getOrCreateDeviceKey(Wt), n = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: n }, o, new TextEncoder().encode(JSON.stringify(t)));
  return JSON.stringify({ v: 1, iv: xt(n), ciphertext: xt(new Uint8Array(r)) });
}
async function Yl(e, t) {
  if (!t || typeof e.getOrCreateDeviceKey != "function") return null;
  const o = JSON.parse(t);
  if (o.v !== 1 || typeof o.iv != "string" || typeof o.ciphertext != "string") return null;
  const n = await e.getOrCreateDeviceKey(Wt), r = await crypto.subtle.decrypt({ name: "AES-GCM", iv: $t(Ut(o.iv)) }, n, $t(Ut(o.ciphertext)));
  return JSON.parse(new TextDecoder().decode(r));
}
async function Wn(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = P(o);
    return await e.set(rs, await Qr(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    k(o);
  }
}
async function Jn(e, t) {
  try {
    const o = await Yl(e, await e.get(rs));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > Hl || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(rs).catch(() => {
    });
  }
}
async function Ow(e, t) {
  const o = Number(await e.get(Aa).catch(() => {
  }));
  return Number.isFinite(o) && t - o < Tw && t >= o ? !1 : (await e.set(Aa, String(Math.floor(t))), !0);
}
async function ar(e, t, o) {
  const n = x(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (await z(e, n)) throw new Error("A guest is kept here already.");
  if (typeof o != "string" || !Nn(o)) throw new Error("That isn't a guest's phrase.");
  const r = await zr(o);
  let s;
  try {
    s = P(r);
  } finally {
    k(r);
  }
  await e.set(Yr + n, await Qr(e, { family: n, phrase: o }));
  const i = await z(e, n);
  if (!i || P(i.key) !== s) throw new Error("The guest could not be kept here.");
  return k(i.key), s;
}
const Nw = "bitlogin:signer-guest-apart:v1:";
async function Cw(e, t, o) {
  const n = x(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (typeof o != "string" || !Nn(o)) throw new Error("That isn't a guest's phrase.");
  const r = await zr(o);
  let s;
  try {
    s = P(r);
  } finally {
    k(r);
  }
  return await e.set(`${Nw}${n}:${s}`, await Qr(e, { family: n, phrase: o })), s;
}
const os = "bitlogin:window-guest-key:v1";
async function Mw(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = P(o);
    return await e.set(os, await Qr(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    k(o);
  }
}
async function Dw(e, t) {
  try {
    const o = await Yl(e, await e.get(os));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > Hl || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(os).catch(() => {
    });
  }
}
async function zl(e, t, o) {
  const n = Ty(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...fr(t), ...fr(o)])));
  return Array.from(await Vd(n, r, Oy), (s) => s.toString(16).padStart(2, "0")).join("");
}
const se = () => Math.floor(Date.now() / 1e3), Ql = 2e3, Iw = 9e4, Lw = 3e4;
async function cr(e, t, o, n = Ql) {
  const r = /* @__PURE__ */ new Set(), s = [], i = [], a = setInterval(() => {
    for (const l of s) l.connect().catch(() => {
    });
  }, n);
  return await Promise.all(
    e.map(async (l) => {
      try {
        const c = new Ft(l);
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
const ss = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= se();
}, xw = 9e4;
async function Ra(e) {
  const t = re(), o = P(t), n = new B(t.slice()), r = xo(e.code) || Ay(), s = Ry(), i = await zl(r, s, o), a = ac(r, s, o), l = se() + Math.min(e.ttlSec ?? Uo, Uo), c = new L([...e.relayUrls]);
  let d = "waiting", y, f, p, w = null, g = () => {
  }, m = null, v = null, E = !1, _ = null;
  const b = () => {
    E || (E = !0, _ && clearTimeout(_), c.closeAll(), n.destroy?.(), k(t));
  }, R = (N) => {
    d === "paired" || d === "ended" || d === "expired" || (d = N, m && clearInterval(m), v && clearTimeout(v), g(), N === "paired" && e.to && w ? _ = setTimeout(b, xw) : b());
  }, I = () => {
    if (d !== "waiting" && d !== "found") return;
    const N = n.signEvent({
      kind: qe,
      created_at: se(),
      tags: [[Ny, i], ["nswp:origin", e.site], ["expiration", String(l)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: a, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {}, ...e.wants && e.to && !e.create ? { wants: e.wants } : {} })
    });
    c.publishAll(N, 4e3).catch(() => []);
  };
  return g = await cr(e.relayUrls, { kinds: [qe], "#p": [o], since: se() - 10 }, (N) => {
    if (d !== "waiting" && d !== "found" && d !== "picked" || ss(N)) return;
    let M = null;
    try {
      const G = JSON.parse(N.content);
      typeof G.senderPublicKey == "string" && typeof G.payload == "string" && (M = G);
    } catch {
      M = null;
    }
    if (M) {
      if (d !== (e.create ? "picked" : "found") || N.pubkey !== w) return;
      if (e.to) {
        p = M, R("paired");
        return;
      }
      try {
        f = wl(M, t);
      } catch {
        return;
      }
      R("paired");
      return;
    }
    let D;
    try {
      D = JSON.parse(n.nip44Decrypt(N.pubkey, N.content));
    } catch {
      return;
    }
    if (d === "waiting" && Number.isSafeInteger(D.found) && D.found >= 10 && D.found <= 99) {
      if (xo(D.code) !== r) return;
      w = N.pubkey, y = e.create ? ic() : D.found, d = "found";
      return;
    }
    if (e.create && d === "found" && N.pubkey === w && D.pick !== void 0) {
      if (D.pick !== y) return R("ended");
      d = "picked", v && clearTimeout(v), v = setTimeout(() => R("expired"), Cy * 1e3);
      return;
    }
    D.end === !0 && N.pubkey === w && R("ended");
  }), I(), m = setInterval(I, e.republishMs ?? 2e3), v = setTimeout(() => R("expired"), Math.max(0, l - se()) * 1e3), {
    code: r,
    expires: l,
    state: () => ({ status: d, ...y !== void 0 ? { number: y } : {}, ...f ? { opened: f } : {}, ...p ? { sealed: p } : {}, ...d === "picked" && w ? { phone: w } : {} }),
    async send(N) {
      if (d !== "picked" || !w) throw new Error("No phone typed this headset's number.");
      const M = n.signEvent({ kind: qe, created_at: se(), tags: [["p", w], ["expiration", String(se() + $o)]], content: N });
      await c.publishAll(M, 6e3);
    },
    cancel: () => {
      R("ended"), b();
    },
    async tell(N) {
      if (!(d !== "paired" || E || !w))
        try {
          const M = n.nip44Encrypt(w, JSON.stringify({ signedIn: N }));
          await c.publishAll(n.signEvent({ kind: qe, created_at: se(), tags: [["p", w], ["expiration", String(se() + $o)]], content: M }), 6e3);
        } finally {
          b();
        }
    }
  };
}
function Uw(e) {
  const t = new B(re()), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = async (l) => {
    if (n.has(l.id)) return;
    let c = () => {
    };
    const d = { said: null, heard: new Promise((y) => c = y), close: () => {
    }, hear: () => c() };
    n.set(l.id, d), d.close = await cr(e.relayUrls, { kinds: [qe], "#p": [t.getPublicKey()], since: se() - 10 }, (y) => {
      if (!(y.pubkey !== l.key || ss(y)))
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
    const y = new L([...e.relayUrls]), f = () => y.publishAll(t.signEvent({ kind: qe, created_at: se(), tags: [["p", l.key], ["e", l.id], ["expiration", String(se() + $o)]], content: c }), 6e3);
    try {
      await f();
    } catch (g) {
      throw y.closeAll(), g;
    }
    if (d <= 0) return y.closeAll();
    const p = setInterval(() => void f().catch(() => []), Ql), w = setTimeout(i, d);
    s = () => {
      clearInterval(p), clearTimeout(w), y.closeAll();
    };
  };
  return {
    async find(l, { waitMs: c = 6e3, settleMs: d = 2e3 } = {}) {
      const y = xo(l);
      if (!y) return [];
      const f = /* @__PURE__ */ new Map();
      await new Promise((w) => {
        let g = null, m = () => {
        };
        const v = () => {
          m(), w();
        }, E = setTimeout(v, c);
        cr(e.relayUrls, { kinds: [qe], since: se() - Uo }, (_) => {
          const b = My(_, se());
          if (!b || b.hint !== ac(y, b.salt, b.key)) return;
          const R = f.get(b.key);
          (!R || R.at <= b.at) && f.set(b.key, b), g || (g = setTimeout(() => {
            clearTimeout(E), v();
          }, d));
        }).then((_) => m = _);
      });
      const p = [];
      for (const w of [...f.values()].sort((g, m) => m.at - g.at).slice(0, Ky))
        await zl(y, w.salt, w.key) === w.hash && (o.set(w.key, y), p.push(w));
      return p;
    },
    async found(l) {
      const c = o.get(l.key);
      if (!c) throw new Error("That headset wasn't found by its code here.");
      const d = ic();
      return await a(l, t.nip44Encrypt(l.key, JSON.stringify({ found: d, code: c })), Iw), d;
    },
    async end(l) {
      await a(l, t.nip44Encrypt(l.key, JSON.stringify({ end: !0 })));
    },
    async answer(l, c) {
      await r(l).catch(() => {
      }), await a(l, JSON.stringify(c), Lw);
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
        cr(e.relayUrls, { kinds: [qe], "#p": [y], since: se() - 10 }, (v) => {
          if (!(v.pubkey !== l.key || ss(v)))
            try {
              const E = JSON.parse(v.content).phrase;
              if (!E || typeof E.senderPublicKey != "string" || typeof E.payload != "string") return;
              const _ = JSON.parse(t.nip44Decrypt(E.senderPublicKey, E.payload));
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
const Ta = (e) => e.then(
  () => {
  },
  () => {
  }
);
class $w {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, o) {
    if (t === null) {
      const i = Promise.all([this.alone, ...this.lanes.values()]).then(o, o);
      return this.alone = Ta(i), this.lanes.clear(), i;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(o, o);
    return this.lanes.set(t, Ta(r)), r;
  }
}
const Bw = 3 * 6e4;
class Gw {
  constructor(t, o = Date.now, n = (r, s) => new Ft(r, { connectTimeoutMs: s })) {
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
    return o === void 0 ? !1 : this.now() - o < Bw ? !0 : (this.failedAt.delete(t), !1);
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
function Fw(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const Vw = {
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
}, qw = /* @__PURE__ */ new Set(["loadProfile", "profileContent", "ecashMints"]);
function Ww(e) {
  return e.startsWith("nip46") || e === "ecashPeek" || e === "drivePeek" || e === "receiptsPeek" || qw.has(e);
}
function Jw(e) {
  return Vw[e] ?? null;
}
const jw = 24 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = vy(globalThis.fetch.bind(globalThis), q()));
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
let tt = null, Ae = null, Oa = wy, jn = my, de = null, bo = null, Hn = null, U = null, K = [...lc], F = [...uc];
const h = new Bh();
h.onClosedUnder = () => Qw();
let is = !1, as = !1;
function Na(e) {
  is || (K = e.vaultRelays), as || (F = e.discoveryRelays);
}
const Hw = 1500, di = new $w();
let T = null, ko = Date.now();
const Yw = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), Xl = "bitlogin:taken-back:v1:";
async function Ca(e) {
  try {
    const t = await h.get(Xl + e);
    return (t ? nc(JSON.parse(t)) : null) ?? Do;
  } catch {
    return Do;
  }
}
function Yn(e, t) {
  try {
    return nc(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function _e() {
  Z(), T && k(T), T = null;
}
Wd(_e);
Jd((e) => {
  if (T) {
    if (e === "off") {
      k(T), T = null;
      return;
    }
    _e(), Ye({ notify: "locked" });
  }
});
let ln = !1, un = null;
async function zn() {
  u.signerOnly && u.site && await h.set(il(u.site), "1").catch(() => {
  });
}
let lr = "";
function Ne() {
  return un !== null && u.signer === un;
}
const zw = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Qw() {
  ln || (ln = !0, Xw().finally(() => ln = !1));
}
async function Xw() {
  if (!u.signer || !u.everydayPrivateKey || Ne()) return;
  const e = u.signer, t = e.getPublicKey(), o = u.signerOnly, n = u.site;
  await jh(
    () => qh(h, { pubkey: t, signerOnly: o, site: n, keptSlot: ee(t) }),
    () => u.signer === e
  ) !== !1 || u.signer !== e || !u.everydayPrivateKey || (un = e, lr = t, eg(u.everydayPrivateKey.slice(), [...u.relays]), Ye({ notify: "signed-out", why: "storage-cleared" }), di.run(null, async () => {
    u.signer === e && _e();
  }).catch(() => {
  }).finally(() => {
    un === e && (un = null);
  }));
}
async function Zw(e) {
  const t = Ke, o = Yh(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...K])].slice(0, 16), r = tn(n);
  try {
    const s = await jl({ signer: t.signer, store: new Ws(), relays: r }, o);
    if (s.unsaved) throw new Error(Qh(zh(o.keep)));
    return { ...s, mints: [...new Set(s.tokens.map((i) => i.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function Ma() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const Zl = 60 * 6e4;
let eu = Zl, Ke = null;
function eg(e, t) {
  Da(), Ke = { signer: new B(e), relays: t, timer: setTimeout(Da, eu) };
}
function Da() {
  Ke && (clearTimeout(Ke.timer), Ke.signer.destroy(), Ke = null);
}
async function bt() {
  const e = await ke(h);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !T && (await nt(h) === "locked" || (await oe(h)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, nr.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function A() {
  if (Ne()) throw new Error(zw);
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function me() {
  const e = A();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const cs = "bitlogin:world-counts:v1:", tg = "bitlogin:follows-seen:v1:", ng = "bitlogin:bag-kept:v1:", rg = "bitlogin:bag-day:v1:", ls = /* @__PURE__ */ new Map(), us = new Mp();
let kt = null;
async function og(e, t) {
  const o = e.getPublicKey();
  if (!t && kt && kt.of === o && Date.now() - kt.at < 6e5) return kt.setting;
  const n = $([...K].slice(0, 8));
  try {
    const r = await El({ signer: e, store: h, relays: n }).catch(() => ({ relay: "", on: !1, at: 0 }));
    return kt?.of !== o && us.clear(), kt = { of: o, setting: r, at: Date.now() }, r;
  } finally {
    n.closeAll();
  }
}
async function ye(e, t, o, n = !0) {
  const r = `${cs}${e}:${t}`;
  let s = ls.get(r);
  if (!s)
    try {
      const c = n ? JSON.parse(await h.get(r) ?? "[]") : [];
      s = Array.isArray(c) ? c.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-o.hourly) : [];
    } catch {
      s = [];
    }
  const i = yd(o, s), a = Date.now(), l = i.take(a);
  return ls.set(r, i.times()), l && n && await h.set(r, JSON.stringify(i.times())).catch(() => {
  }), l;
}
function Eo() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function Z() {
  ur.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function Ia(e) {
  return Z(), u.pendingRecovery = e, u.signer = new B(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, ds(
    e.currentRecoveryPayload.connection_vault_root ? ce(e.currentRecoveryPayload.connection_vault_root) : void 0
  ), hs(), {
    everydayPublicKey: e.everydayPublicKey,
    accountId: e.accountId,
    generalRelays: e.generalRelays,
    dmRelays: e.dmRelays,
    chainWarning: e.chainWarning,
    everydayKeyDerived: e.everydayKeyDerived
  };
}
function ds(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && k(t);
}
async function Re() {
  if (ln || Ne() || !u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await ke(h);
  e && !T && (await rr(h), await ys());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, o = e && T ? T : null;
  await En(h, t, o);
  const n = P(u.everydayPrivateKey);
  await En(h, t, o, ee(n));
  const r = dl(await oe(h), n, Date.now() / 1e3);
  for (const s of r.dropped) await Se(h, ee(s));
  await Te(h, r.list), await tu();
}
async function ys() {
  for (const e of await oe(h)) await Se(h, ee(e.pubkey));
  await Te(h, []);
}
async function La(e, t) {
  const o = u.everydayPrivateKey ? P(u.everydayPrivateKey) : "";
  let n = await oe(h);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await an(h, e, ee(r.pubkey));
    s ? (await En(h, s, t, ee(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await Se(h, ee(r.pubkey)), n = ir(n, r.pubkey));
  }
  await Te(h, n);
}
async function Qn(e) {
  let t = "";
  const o = await an(h, T, e, (n) => t = n);
  return o ? (Z(), u.signer = new B(o.everydayPrivateKey), u.everydayPrivateKey = o.everydayPrivateKey, u.accountId = o.accountId, u.recoveryPublicKey = o.recoveryPublicKey, u.activeCredentialEvent = o.activeCredentialEvent, u.activeRecoveryEvent = o.activeRecoveryEvent, u.everydayKeyDerived = o.everydayKeyDerived ?? !1, u.connectionVaultRoot = o.connectionVaultRoot ?? null, u.vaultKnown = o.vaultEnabled !== void 0, await tu(), ru(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: o.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function tu() {
  if (!u.signer || ln || Ne()) return;
  const e = u.signer.getPublicKey();
  await Gh(h, { pubkey: e, npub: sn(e) });
}
function q() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const So = "bitlogin:held:v1:", yi = 3e3, xa = 2500, ur = new Gw(yi), $ = (e) => {
  const t = new L(e, {
    connectTimeoutMs: yi,
    connectionFor: ur.connectionFor,
    notWaitedFor: ur.notWaitedFor,
    heard: ur.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = xa) => o(n, Math.min(r, xa)), t;
}, sg = 1500, tn = (e) => {
  const t = $(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, sg), t;
}, Et = (e) => jp(e, (t) => $([t]));
function $e() {
  if (!wr(q())) throw new Error("That is done at BitLogin's own address.");
}
function _o(e) {
  if (e === void 0) return q();
  const t = Me(e);
  if (!t || !wr(q())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function fs() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new Lh(u.connectionVaultRoot.slice()), u.vault;
}
function zt(e) {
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
async function dr() {
  const e = fs(), t = await e.listConnections({ relayUrls: K, store: h });
  return {
    vault: e,
    connections: t.connections.filter((o) => o.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function Po(e) {
  const { vault: t, connections: o } = await dr(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let lt = null, Ce = null;
function Ua(e) {
  Ye({ notify: "nip46-auth-url", url: e });
}
function Qt() {
  if (!lt) throw new Error("No remote signer is connected.");
  return lt;
}
function Xn() {
  Ce && (Ce.abort.abort(), k(Ce.clientSecretKey), Ce = null);
}
function nu(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function $a(e, t) {
  lt && nu(lt.client), lt = { client: e, userPubkey: t };
}
async function St(e) {
  const { signer: t } = A();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const o = t.getPublicKey(), n = $([.../* @__PURE__ */ new Set([...u.relays, ...K])].slice(0, 12));
  let r = [];
  try {
    const l = (await n.queryQuorum({ kinds: [Mi], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events).filter((c) => c.kind === Mi && c.pubkey === o && C(c)).sort((c, d) => d.created_at - c.created_at)[0];
    r = [...new Set((l?.tags ?? []).filter((c) => c[0] === "relay").map((c) => wd(c[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = Ep(t, kp(e, u.site), Date.now() / 1e3), i = $(r);
  try {
    return (await i.publishAll(s, 6e3)).filter((a) => a.result.ok).length;
  } finally {
    i.closeAll();
  }
}
async function Ba(e) {
  const { signer: t } = A(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(V);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${V}`);
  const r = $(n);
  let s, i = !1;
  try {
    const a = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    i = a.respondedCount > 0, s = a.outcomes.flatMap((l) => l.events).filter((l) => l.kind === e.kind && l.pubkey === o && C(l)).sort((l, c) => c.created_at - l.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!i) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${V[0].toLowerCase()}${V.slice(1)}`);
  if (e.kind === 0 && !hy(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${V}`);
  if (e.kind === 10002 && !py(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${V}`);
}
let dn = null;
const Ko = () => {
  const e = dn;
  if (dn = null, !!e) {
    e.wait();
    for (const t of e.closers)
      try {
        t();
      } catch {
      }
  }
};
async function hs() {
  if (!u.everydayPrivateKey || u.signerOnly) return;
  const e = Math.floor(Date.now() / 1e3);
  await h.set(Xt(P(u.everydayPrivateKey)), Co({ at: e, checkedAt: e, seenAt: 0 })).catch(() => {
  }), ru();
}
async function ru() {
  if (!u.signer || !ps()) return;
  const e = u.signer, t = q(), o = e.getPublicKey(), n = `${At}:${o}`, s = ((l) => {
    try {
      return typeof l == "string" ? Lo(JSON.parse(l)) : null;
    } catch {
      return null;
    }
  })(await h.get(n).catch(() => {
  })) ?? Di;
  if (!Ii(s, t)) return;
  const i = [.../* @__PURE__ */ new Set([...Y(u.relays), ...K])].slice(0, 12), a = $(i);
  try {
    const l = await a.queryQuorum({ kinds: [st], authors: [o], "#d": [At], limit: 2 }, 5e3);
    if (l.respondedCount < Math.min(2, i.length) || u.signer !== e) return;
    const c = Date.now() / 1e3, d = tc(l.outcomes.flatMap((m) => m.events), o, At, c);
    let y = null;
    if (d) {
      try {
        y = Lo(JSON.parse(e.nip44Decrypt(o, d.content)));
      } catch {
        y = null;
      }
      if (!y) return;
    }
    const f = Li(y ?? Di, s);
    if (!Ii(f, t)) return void await h.set(n, so(f)).catch(() => {
    });
    const p = Li(f, { apps: [{ site: t, at: Math.floor(c) }] }), w = e.signEvent({
      kind: st,
      created_at: Math.max(Math.floor(c), (d?.created_at ?? 0) + 1),
      tags: [["d", At]],
      content: e.nip44Encrypt(o, so(p))
    });
    ie(await a.publishAll(w, 6e3)) >= Math.min(2, i.length) && await h.set(n, so(p)).catch(() => {
    });
  } catch {
  } finally {
    a.closeAll();
  }
}
async function Ga(e, t, o) {
  const n = md(e), r = async () => vd(await h.get(n).catch(() => {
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
      a.queryQuorum({ kinds: [st], authors: [e], "#d": [er], limit: 2 }, 5e3),
      a.queryQuorum({ kinds: [Be], authors: [e], limit: 2 }, 5e3)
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
async function Ao(e, t, o) {
  const n = hd(await h.get(Ci(e)).catch(() => {
  }));
  if (!t) return n;
  const r = n ? Mo(n, t, o) : t;
  return await h.set(Ci(e), Io(r)).catch(() => {
  }), r;
}
let ou = !1;
const ps = () => !u.signerOnly && !u.deviceGrant && !ou && !!q() && !fd.includes(q()), ig = "bitlogin:lifted:v1:", ws = "bitlogin:guest-more:v1:";
async function Fa(e, t, o) {
  try {
    const n = JSON.parse(await h.get(ws + e) ?? "null");
    return !n || n.v !== 1 || n.pubkey !== t || typeof n.until != "number" || o >= n.until ? [] : te(n.more);
  } catch {
    return [];
  }
}
function Zn(e) {
  const t = e, o = hn(t.site);
  if (!o) throw new Error("Not a site.");
  const n = typeof t.family == "string" && x(t.family) && ne(o, t.family) ? t.family : null;
  return { site: o, family: n };
}
function Ro(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 2e5 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const ue = (e) => Object.assign(new Error(`carry: ${e}`), { code: `carry-${e}` });
async function gs(e, t, o = "") {
  if (u.signerOnly && !ha.has(e) && !(u.vr && pp.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !ha.has(e) && !wp(e, t, (n) => Ei.some((r) => r.pubkey === n) || be(q())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !yp.has(e)) throw Object.assign(new Error(ay), { code: "from-phone" });
  if (!T) {
    const n = jd();
    n && await ke(h) ? T = n : n && k(n);
  }
  switch (T && e !== "configure" && !Hd() && Date.now() - ko > nr.idleSec * 1e3 && _e(), Yw.has(e) || (ko = Date.now(), Yd()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return bt();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (A(), await ke(h) && !T) throw new Error("Unlock first.");
      const n = await ty(h, t.pin, T ?? void 0);
      return await La(T, n), T && k(T), T = n, await Re(), Gn(n), bt();
    }
    case "lockSetDevice": {
      if (A(), !T) throw new Error("Turn the lock on first.");
      const n = t, r = ce(String(n.prfOutput));
      try {
        await ey(h, T, String(n.credentialId), r);
      } finally {
        k(r);
      }
      return bt();
    }
    case "lockRemoveDevice": {
      if (A(), !T) throw new Error("Turn the lock on first.");
      return await Zd(h), bt();
    }
    case "lockDisable": {
      if (A(), await ke(h) && !T) throw new Error("Unlock first.");
      return await La(T, null), await rr(h), T && k(T), T = null, await Re(), ao("off"), bt();
    }
    case "lockNow": {
      if (!T) throw new Error("The lock is not on.");
      return _e(), ao("locked"), bt();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = ce(n.prfOutput);
        try {
          r = await Qd(h, s);
        } finally {
          k(s);
        }
      } else
        r = await Xd(h, n.pin);
      if (r.ok) {
        T && k(T), T = r.lockKey, ko = Date.now();
        const s = await Qn();
        if (s.restored && T && Gn(T), s.restored) return { ok: !0, left: nr.tries, removed: !1, ...s };
        if (await nt(h) === "none" && (await oe(h)).length > 0)
          return T && Gn(T), { ok: !0, left: nr.tries, removed: !1, restored: !1 };
        await rr(h), _e(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (_e(), ao("locked"), await ys(), await sa(h), await Yt(h)), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return tt && k(tt), tt = re(), { recipientPublicKey: P(tt) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = A(), r = re(), s = t;
      try {
        return pa(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...u.profile ? { profile: u.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...T ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: u.relays
        });
      } finally {
        k(r);
      }
    }
    // The receiving side, last: open it with the throwaway key, which is
    // then gone. What results is a signer-only session, in memory. It is
    // never written to the session cache or the public record.
    // ---- What the embedded signer remembers for a site (signerGrant.ts) ----
    // Keep this hand-off for the site that asked, so the user is not asked again on its next page load. Only a
    // session that arrived by a hand-off is ever kept this way: a full session is never written as a grant.
    case "signerKeep": {
      const { everydayPrivateKey: n } = A();
      if (!u.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, s = Date.now() / 1e3;
      if (!u.remember) return { kept: !1 };
      if (u.app && u.app.site !== r.site || u.site && u.site !== r.site) throw new Error("This hand-off was for another site.");
      const i = u.family ?? u.memberOf;
      if (i && !ne(r.site, i)) throw new Error("This hand-off was for another site.");
      u.family && !(await W(h, r.site, s))?.permissions && await mt(h, r.site);
      const a = lp({ site: r.site, app: u.app, family: i, more: te(u.more) });
      let l = !0;
      for (const c of a) {
        if (u.app && i && c.site === i) {
          const d = await W(h, i, s);
          if (d && P(d.everydayPrivateKey) === P(n)) continue;
        }
        l = await fe(
          h,
          {
            site: c.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && i && c.site === i ? Pt(s) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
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
      const n = t.family, r = typeof n == "string" && x(n) ? await z(h, n) : null;
      return r ? { pubkey: P(r.key) } : {};
    }
    // Who is signed in to BitLogin, for a world's frame on BitLogin's own storage (docs/storage-access.md SA8, decided
    // 2026-12-09: being known needs no ask, acting does). Only the public key, name and picture.
    // A frame on its own store (a world's partition) is told nothing, as before.
    case "knownVisitor": {
      if (!Ue) return {};
      const n = Vo(await h.get(kn).catch(() => {
      }));
      if (!n) return {};
      const r = (await oe(h).catch(() => [])).find((i) => i.pubkey === n.pubkey), s = r?.name || n.name;
      return { pubkey: n.pubkey, ...s ? { name: s } : {}, ...r?.picture ? { picture: r.picture } : {} };
    }
    // ---- Carrying a world's own store into BitLogin's own, once (docs/storage-access.md SA6) ----
    // Asked by BitLogin's own signer frame in a world, the first time it runs on BitLogin's own storage, of two workers
    // of its own: this one on BitLogin's own storage, and one on the world's own store, started for this alone. Only
    // that world's site and its family, as the browser reported them. Sealed from one to the other: the page that
    // passes it sees nothing but the sealed box. Nothing is ever written the other way.
    case "liftReady": {
      if (!Ue) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = Zn(t), s = Date.now() / 1e3, i = `${ig}${n}`;
      if (await h.get(i)) return { to: null, grant: !1, familyGrant: !1, guest: !1 };
      await h.set(i, String(Math.floor(s)));
      const a = !await W(h, n, s), l = !!r && !await W(h, r, s), c = !!r && Ee(r);
      return !a && !l && !c ? { to: null, grant: a, familyGrant: l, guest: c } : { to: await Wn(h, s), grant: a, familyGrant: l, guest: c };
    }
    case "liftSeal": {
      if (Ue) throw new Error("Only a world's own store gives what it kept.");
      const { site: n, family: r } = Zn(t), s = t;
      if (typeof s.to != "string" || !/^[0-9a-f]{64}$/u.test(s.to)) throw new Error("No box to seal to.");
      const i = Date.now() / 1e3, a = [s.grant === !0 ? await W(h, n, i) : null, s.familyGrant === !0 && r ? await W(h, r, i) : null].filter((c) => c !== null), l = s.guest === !0 && r && Ee(r) ? await z(h, r) : null;
      try {
        if (!a.length && !l) return { sealed: null };
        const c = re();
        try {
          const d = new B(c.slice()), y = JSON.stringify({ grants: a.map(ya), ...l ? { guest: l.phrase } : {} });
          return { sealed: { senderPublicKey: d.getPublicKey(), payload: d.nip44Encrypt(s.to, y) } };
        } finally {
          k(c);
        }
      } finally {
        for (const c of a) k(c.everydayPrivateKey);
        l && k(l.key);
      }
    }
    case "liftOpen": {
      if (!Ue) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = Zn(t), s = Ro(t.sealed), i = await Jn(h, Date.now() / 1e3);
      if (!i || !s)
        throw i && k(i), new Error("Nothing to open.");
      let a;
      try {
        a = JSON.parse(new B(i.slice()).nip44Decrypt(s.senderPublicKey, s.payload));
      } finally {
        k(i);
      }
      const l = Date.now() / 1e3, c = [];
      for (const y of Array.isArray(a.grants) ? a.grants.slice(0, 2) : []) {
        const f = fa(y);
        if (f)
          try {
            if (f.site !== n && f.site !== r || await W(h, f.site, l)) continue;
            await fe(h, f, l) && c.push(f.site);
          } finally {
            k(f.everydayPrivateKey);
          }
      }
      let d = null;
      if (typeof a.guest == "string" && r && Ee(r)) {
        const y = await z(h, r);
        y ? (d = await Cw(h, r, a.guest).catch(() => null) === P(y.key) ? "same" : "apart", k(y.key)) : d = await ar(h, r, a.guest).then(() => "kept").catch(() => null);
      }
      return { kept: c, guest: d };
    }
    // The panel's own sign-in, carried at the press of "Stay signed in across worlds" (SA6): the panel's worker, on its
    // own store, seals the account it is signed in as to a one-time key on BitLogin's own storage. The same account,
    // signed in there once, and from then on in every world. Never where BitLogin's own storage has its lock on: a
    // sign-in there turns the lock off, and that is the person's to do.
    case "liftSessionReady": {
      if (!Ue) throw new Error("Only BitLogin's own storage takes a sign-in.");
      return await ke(h) ? { to: null, why: "locked" } : { to: await Wn(h, Date.now() / 1e3) };
    }
    case "liftSessionSeal": {
      if (Ue) throw new Error("Only a world's own store gives its sign-in.");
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
      } : await an(h, T).catch(() => null);
      if (!s) return { sealed: null };
      const i = re();
      try {
        const a = new B(i.slice()), l = JSON.stringify({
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
        k(i), k(s.everydayPrivateKey), s.connectionVaultRoot && k(s.connectionVaultRoot);
      }
    }
    case "liftSessionOpen": {
      if (!Ue) throw new Error("Only BitLogin's own storage takes a sign-in.");
      const n = Ro(t.sealed), r = await Jn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && k(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        k(r);
      }
      const i = (c) => typeof c == "string" && /^[0-9a-f]{64}$/u.test(c) ? Uint8Array.from(c.match(/.{2}/gu), (d) => Number.parseInt(d, 16)) : null, a = i(s.key), l = (c) => !!c && typeof c == "object" && typeof c.id == "string";
      if (!a || typeof s.accountId != "string" || typeof s.recoveryPublicKey != "string" || !l(s.activeCredentialEvent) || !l(s.activeRecoveryEvent))
        throw a && k(a), new Error("That isn't a sign-in.");
      if (await ke(h))
        return k(a), { session: "locked" };
      if (await nt(h) !== "none") {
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
          await En(h, d, null, ee(c));
          const y = dl(await oe(h), c, Date.now() / 1e3);
          for (const f of y.dropped) await Se(h, ee(f));
          await Te(h, y.list);
        } finally {
          k(a), d.connectionVaultRoot && k(d.connectionVaultRoot);
        }
        return { session: "beside" };
      }
      Z(), u.signer = new B(a.slice()), u.everydayPrivateKey = a, u.accountId = s.accountId, u.recoveryPublicKey = s.recoveryPublicKey, u.activeCredentialEvent = s.activeCredentialEvent, u.activeRecoveryEvent = s.activeRecoveryEvent, u.connectionVaultRoot = i(s.vaultRoot), u.vaultKnown = typeof s.vaultEnabled == "boolean", u.everydayKeyDerived = s.everydayKeyDerived === !0, u.signerOnly = !1;
      try {
        await Re();
      } finally {
        _e();
      }
      return { session: "kept" };
    }
    case "liftDone": {
      if (Ue) throw new Error("Only a world's own store lets go what it kept.");
      const { site: n, family: r } = Zn(t), s = t;
      for (const i of Array.isArray(s.kept) ? s.kept : []) (i === n || r && i === r) && await mt(h, i);
      return s.guest === !0 && r && await mo(h, r).catch(() => {
      }), { done: !0 };
    }
    // ---- Bringing BitLogin's sign-ins to login.bitportal.network, once (docs/one-site-login.md) ----
    // The new address's worker makes a one-time key, only while it keeps nothing; bitlogin.network's worker, in the
    // window opened from it, seals what it keeps to that key, for that address only; the new address opens and keeps
    // it. The pages pass only the sealed box. Nothing at bitlogin.network is removed.
    case "moveReady": {
      if (!Ui(q())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      return !(await nt(h) === "none" && (await oe(h)).length === 0 && !await ke(h)) || await h.get($i) ? { to: null } : { to: await Wn(h, Date.now() / 1e3) };
    }
    case "moveSeal": {
      const n = t;
      if (!ry(q(), n.for)) throw new Error("Sign-ins kept here go only to BitLogin's own other address.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("No box to seal to.");
      const r = await ke(h);
      if (r && !T) return { sealed: null, locked: !0 };
      const s = Date.now() / 1e3, i = [];
      try {
        const a = await an(h, T).catch(() => null);
        a && i.push(a);
        const l = [];
        for (const y of await oe(h)) {
          const f = await an(h, T, ee(y.pubkey)).catch(() => null);
          f && (i.push(f), l.push({ entry: y, session: Gi(f) }));
        }
        const c = await z(h, gt).catch(() => null), d = [];
        for (const y of await dp(h).catch(() => [])) {
          if (y !== gt && !ne(y, gt)) continue;
          const f = await W(h, y, s).catch(() => null);
          f && d.push(f);
        }
        try {
          if (!a && !l.length && !c && !d.length) return { sealed: null };
          const y = JSON.stringify({
            v: 1,
            ...r && T ? { lock: { record: r, key: oy(T) } } : {},
            ...a ? { active: Gi(a) } : {},
            kept: l,
            ...c ? { guest: c.phrase } : {},
            grants: d.map(ya)
          }), f = re();
          try {
            const p = new B(f.slice());
            return { sealed: { senderPublicKey: p.getPublicKey(), payload: p.nip44Encrypt(n.to, y) } };
          } finally {
            k(f);
          }
        } finally {
          c && k(c.key);
          for (const y of d) k(y.everydayPrivateKey);
        }
      } finally {
        for (const a of i)
          k(a.everydayPrivateKey), a.connectionVaultRoot && k(a.connectionVaultRoot);
      }
    }
    case "moveOpen": {
      if (!Ui(q())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      const n = Ro(t.sealed), r = await Jn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && k(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        k(r);
      }
      if (await nt(h) !== "none" || (await oe(h)).length || await ke(h)) throw new Error("Something is kept here already.");
      const i = Date.now() / 1e3;
      await h.set($i, String(Math.floor(i)));
      const a = s.lock && typeof s.lock == "object" ? s.lock : null, l = a ? ny(a.key) : null;
      if (a && (!l || !await zd(h, a.record)))
        throw l && k(l), new Error("The lock didn't come with it.");
      T && k(T), T = l;
      let c = 0;
      const d = [];
      for (const w of Array.isArray(s.kept) ? s.kept.slice(0, 20) : []) {
        const g = ul(JSON.stringify([w?.entry]))[0], m = Bi(w?.session);
        if (!g || !m) {
          m && k(m.everydayPrivateKey);
          continue;
        }
        try {
          if (P(m.everydayPrivateKey) !== g.pubkey) continue;
          await En(h, m, T, ee(g.pubkey)), d.push(g), c++;
        } finally {
          k(m.everydayPrivateKey), m.connectionVaultRoot && k(m.connectionVaultRoot);
        }
      }
      d.length && await Te(h, d);
      const y = typeof s.guest == "string" ? await ar(h, gt, s.guest).then(() => !0, () => !1) : !1;
      let f = 0;
      for (const w of Array.isArray(s.grants) ? s.grants.slice(0, 200) : []) {
        const g = fa(w);
        if (g)
          try {
            if (g.site !== gt && !ne(g.site, gt)) continue;
            await fe(h, g, i) && f++;
          } finally {
            k(g.everydayPrivateKey);
          }
      }
      const p = Bi(s.active);
      if (p) {
        Z(), u.signer = new B(p.everydayPrivateKey.slice()), u.everydayPrivateKey = p.everydayPrivateKey, u.accountId = p.accountId, u.recoveryPublicKey = p.recoveryPublicKey, u.activeCredentialEvent = p.activeCredentialEvent, u.activeRecoveryEvent = p.activeRecoveryEvent, u.connectionVaultRoot = p.connectionVaultRoot ?? null, u.vaultKnown = typeof p.vaultEnabled == "boolean", u.everydayKeyDerived = p.everydayKeyDerived === !0, u.signerOnly = !1;
        const w = P(p.everydayPrivateKey);
        await Re(), d.some((g) => g.pubkey === w) || c++;
      }
      return T && Gn(T), _e(), { accounts: c, guest: y, grants: f, locked: !!a };
    }
    case "signerRestore": {
      const n = t, r = up(await W(h, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && x(n.family) && ne(n.site, n.family) ? n.family : null, i = r ?? (s ? await W(h, s, Date.now() / 1e3) : null);
      if (!i || s && i.site !== s) {
        const a = n.family !== void 0 && x(n.family) && ne(n.site, n.family) && Ee(n.family) ? n.family : null, l = a ? n.guest === !0 ? await Pw(h, a).catch(() => null) : await z(h, a) : null;
        return l ? (Z(), u.signer = new B(l.key), u.everydayPrivateKey = l.key, u.signerOnly = !0, u.app = null, u.site = n.site, await zn(), u.guest = a, u.remember = !1, u.profile = null, u.relays = [], u.more = await Fa(n.site, u.signer.getPublicKey(), Date.now() / 1e3), { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + jw, signed: [], guest: !0, ...u.more.length ? { more: u.more } : {} }) : { restored: !1 };
      }
      return Z(), u.signer = new B(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.signerOnly = !0, u.app = i.permissions ? { site: i.site, permissions: i.permissions } : null, u.site = s ? n.site : i.site, await zn(), u.family = s, u.memberOf = !s && i.memberOf ? i.memberOf : null, u.device = i.device ?? null, u.deviceGrant = i.deviceGrant ?? null, u.vr = i.vr === !0, u.profile = i.profile ?? null, u.remember = !0, u.grantAt = po(i), u.relays = i.relays ?? [], u.more = s ? [] : i.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...i.deviceGrant ? { deviceGrant: i.deviceGrant, identity: i.deviceGrant.pubkey } : {},
        ...i.vr ? { vr: !0 } : {},
        until: i.until,
        ...i.name ? { name: i.name } : {},
        ...i.profile ? { profile: i.profile } : {},
        signed: i.signed,
        ...i.signedPass ? { signedPass: i.signedPass } : {},
        check: Ni(Date.now() / 1e3, po(i), i.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...u.memberOf ? { memberOf: u.memberOf } : {},
        ...u.more.length ? { more: te(u.more) } : {},
        ...i.permissions ? { permissions: i.permissions, signedSensitive: i.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = A();
      if (!u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, s = Date.now() / 1e3, i = await W(h, u.family && ne(r.site, u.family) ? u.family : r.site, s);
      return i && P(i.everydayPrivateKey) === P(n) && await fe(
        h,
        { ...i, signed: Array.isArray(r.signed) ? r.signed : [], ...Array.isArray(r.signedPass) ? { signedPass: r.signedPass } : {}, ...i.permissions ? { signedSensitive: Array.isArray(r.signedSensitive) ? r.signedSensitive : [] } : {} },
        s
      ), {};
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await mt(h, n);
      const r = t.family, s = r && x(r) && ne(n, r) ? await W(h, r, Date.now() / 1e3) : null, i = s && u.everydayPrivateKey && P(s.everydayPrivateKey) === P(u.everydayPrivateKey), a = u.family ?? u.memberOf ?? (i ? r : null);
      a && ne(n, a) && await mt(h, a), await h.delete(So + n).catch(() => {
      }), await h.delete(ws + n).catch(() => {
      });
      for (const l of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        ls.delete(`${cs}${l}:${n}`), await h.delete(`${cs}${l}:${n}`).catch(() => {
        });
      return {};
    }
    // The receipts BitLogin's own page handed a site's signer (docs/paying.md): the person's, for that site's own
    // listings. Kept beside the site's grant, so a page loaded again still knows what its visitor holds (owner,
    // 2026-11-21). They are signed notes and no secret; each is checked again where it is used. A signer-only
    // session only, and only for the site its hand-off was sealed for.
    case "signerHold":
    case "signerHeld": {
      const { signer: n } = A();
      if (!u.signerOnly) throw new Error("Only a site's signer holds receipts for it.");
      const r = Me(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const i = t.receipts, a = (Array.isArray(i) ? i.slice(0, Oi) : []).filter((l) => !!l && typeof l == "object" && l.kind === 30078 && typeof l.content == "string" && l.content.length <= 8e3 && C(l));
        return await h.set(So + r, JSON.stringify({ pubkey: s, receipts: a })), {};
      }
      try {
        const i = JSON.parse(await h.get(So + r) ?? "null");
        return { receipts: i?.pubkey === s && Array.isArray(i.receipts) ? i.receipts.slice(0, Oi) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      Wi();
      const n = t, r = Me(n.site);
      if (!r) throw new Error("That is not a site.");
      return Ae?.cancel(), Ae = await Ra({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: Ae.code, expires: Ae.expires };
    }
    case "pairPoll": {
      if (!Ae) return { status: "ended" };
      const n = Ae.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      Ae = null;
      const r = n.opened;
      return Z(), u.signer = new B(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, await zn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return Ae?.cancel(), Ae = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !jn) throw new Error("That isn't offered yet.");
      const r = Me(n.site);
      if (!r) throw new Error("That is not a site.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("That is not a signer's key.");
      de?.cancel();
      const s = n.wants === void 0 || n.create === !0 ? null : pn(n.wants), i = s && wn(r, s) ? s : void 0;
      return de = await Ra({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", to: n.to, ...n.create === !0 ? { create: !0 } : {}, ...i ? { wants: i } : {} }), { code: de.code, expires: de.expires };
    }
    case "headsetPoll": {
      if (!de) return { status: "ended" };
      const n = de.state();
      return n.status === "paired" && (bo = de, de = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // Way 1, after the hand-off: whether the world took the grant, told to the phone that sent it, so the phone says
    // "Signed in on the headset" rather than "Sent." (2026-12-07). Once; the key is wiped after.
    case "headsetTell": {
      const n = bo;
      return bo = null, n && await n.tell(t.signedIn === !0), {};
    }
    // The guest's phrase, sealed by the world's signer to the phone that typed this page's number: passed on, unread.
    case "headsetSend": {
      const n = t.sealed;
      if (!de || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await de.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts, docs/site-family.md). The site is
    // the signer page's, which the browser vouches for; only the exact addresses there are answered.
    case "carryReady": {
      const n = String(t.site ?? "");
      if (!Ti.includes(n)) throw ue("address");
      if (u.signer || await z(h, Ht) || await h.get("bitlogin:session:v1") !== void 0 || await W(h, n, Date.now() / 1e3) || await W(h, Ht, Date.now() / 1e3)) throw ue("taken");
      return { to: await Wn(h, Date.now() / 1e3) };
    }
    case "carrySeal": {
      const n = t, r = String(n.site ?? "");
      if (!dd.includes(r)) throw ue("address");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw ue("box");
      const s = await z(h, gd);
      if (!s) throw ue("none");
      try {
        if (!await Ow(h, Date.now() / 1e3)) throw ue("slow");
        const i = re();
        try {
          const a = new B(i.slice());
          return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n.to, JSON.stringify({ phrase: s.phrase })) } };
        } finally {
          k(i);
        }
      } finally {
        k(s.key);
      }
    }
    case "carryOpen": {
      const n = t, r = String(n.site ?? "");
      if (!Ti.includes(r)) throw ue("address");
      const s = Ri(n.sealed), i = await Jn(h, Date.now() / 1e3);
      if (!i) throw ue("expired");
      try {
        if (!s) throw ue("box");
        if (u.signer || await z(h, Ht) || await h.get("bitlogin:session:v1") !== void 0 || await W(h, r, Date.now() / 1e3) || await W(h, Ht, Date.now() / 1e3)) throw ue("taken");
        let a;
        try {
          a = JSON.parse(new B(i.slice()).nip44Decrypt(s.senderPublicKey, s.payload)).phrase;
        } catch {
          throw ue("box");
        }
        if (typeof a != "string") throw ue("box");
        return { pubkey: await ar(h, Ht, a).catch(() => Promise.reject(ue("box"))) };
      } finally {
        k(i);
      }
    }
    // BitLogin's own sign-in window, opened by a world whose visitor is its family's guest (2026-12-10, docs/guest-accounts.md
    // G6a): a one-time key for the world's BitLogin frame to seal the guest's phrase to, then the phrase opened and kept
    // as a phone keeps a headset's, for the sign-up here ("fromPaired"). Only at BitLogin's own sign-in addresses.
    case "windowGuestReady": {
      if (!wr(q())) throw new Error("That is done at BitLogin's own address.");
      return { to: await Mw(h, Date.now() / 1e3) };
    }
    case "windowGuestOpen": {
      if (!wr(q())) throw new Error("That is done at BitLogin's own address.");
      const n = Ri(t.sealed), r = await Dw(h, Date.now() / 1e3);
      if (!r) throw new Error("That took too long. Press it again.");
      try {
        if (!n) throw new Error("The guest account didn't arrive.");
        let s;
        try {
          s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload)).phrase;
        } catch {
          throw new Error("The guest account didn't arrive.");
        }
        if (typeof s != "string") throw new Error("The guest account didn't arrive.");
        return { pubkey: await Ka(h, s, Date.now() / 1e3) };
      } finally {
        k(r);
      }
    }
    case "guestSeal": {
      const n = t.to;
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await z(h, u.guest);
      if (!r || P(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = re();
      try {
        const i = new B(s.slice());
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        k(s), k(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = U?.offers.get(String(n.offer ?? ""));
      if (!jn) throw new Error("That isn't offered yet.");
      if (!U || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || U.picked) throw new Error("Not the number the headset shows.");
      const s = await U.phone.pick(r, n.number);
      if (!s)
        throw U = null, new Error("Not the number the headset shows.");
      return U.picked = { offer: r.id, pubkey: await Ka(h, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return de?.cancel(), de = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      U?.phone.stop(), U = { phone: Uw({ relayUrls: K }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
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
      const { everydayPrivateKey: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = U?.offers.get(String(r.offer ?? ""));
      if (!U || !s) throw new Error("That headset isn't being paired here.");
      if (s.to || Wi(), s.create && (U.picked?.offer !== s.id || U.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = U.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: p } = U;
        throw U = null, await p.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !x(r.family) || !ne(s.site, r.family) || !Ee(r.family))) throw new Error("Not that site's family.");
      const a = at(we(16)), l = re(), c = r.vr === !0;
      if (c && !jn) throw new Error("VR way isn't offered yet.");
      const d = Oa && !c ? re() : null;
      let y = null;
      if (d) {
        const p = typeof r.family == "string" ? r.family : null, w = p ? Ee(p) : No(s.site) !== null, g = T ? 86400 : w ? gy : 7 * 86400;
        y = u.signer.signEvent(fy({ device: P(d), origin: p ?? s.site, expires: Math.floor(Date.now() / 1e3) + g, label: s.device }));
      }
      try {
        const p = s.wants && s.to && !d ? { site: s.site, permissions: s.wants } : void 0, w = pa(d ?? n, s.to ?? s.key, l, p, {
          site: s.site,
          ...u.profile ? { profile: u.profile } : {},
          remember: !0,
          ...typeof r.family == "string" ? { family: r.family } : {},
          ...T ? { visitOnly: !0 } : {},
          at: Date.now() / 1e3,
          relays: u.relays,
          device: a,
          ...y ? { deviceGrant: y } : {},
          ...c ? { vr: !0 } : {}
        });
        await U.phone.answer(s, w);
      } finally {
        k(l);
      }
      Hn = { phone: U.phone, offer: s }, U = null;
      const f = d ? P(d) : null;
      return d && k(d), { device: a, ...f ? { deviceKey: f } : {} };
    }
    // Way 1 on the phone, after "Sent.": what the headset said of it. true: the world took it; false: it didn't; null:
    // no word within the wait (the headset page closed, or its relays went quiet).
    case "pairOutcome": {
      const n = Hn;
      if (!n) return { signedIn: null };
      const r = await n.phone.outcome(n.offer);
      return Hn === n && (Hn = null), { signedIn: r };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await St({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await St({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (A(), !u.signerOnly || !u.vr || !u.site) throw new Error(V);
      const n = xi(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(V);
      return await Ba(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(V);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((w) => typeof w == "string" && /^[0-9a-f]{64}$/u.test(w)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > ly) throw new Error(V);
      const i = n.getPublicKey(), a = [.../* @__PURE__ */ new Set([...u.relays, ...K, ...F])].slice(0, 12);
      if (a.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const l = $(a);
      let c = [];
      try {
        c = (await l.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((w) => w.events);
      } finally {
        l.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = s.map((w) => c.find((g) => g.id === w && uy(g, { me: i, site: u.site, family: d })) ?? null);
      if (y.some((w) => !w)) throw new Error(`Only notes you posted through this world can be deleted from here. ${V}`);
      const f = y.map(dy);
      if (r.dry === !0) return { lines: f };
      const p = n.signEvent(yy(y, r.reason, u.site, Date.now() / 1e3));
      return St({ deleted: s.length }).catch(() => 0), { lines: f, event: p };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    // The apps the person signed in to with the widget inside them (TB11.2): for /sites/, on BitLogin's own page. Each
    // with when it was first signed in at, and when it was last taken back, if it was.
    case "signedInList": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = Date.now() / 1e3, i = $([.../* @__PURE__ */ new Set([...Y(u.relays), ...K])].slice(0, 12));
      let a;
      try {
        a = (await i.queryQuorum({ kinds: [st], authors: [r], "#d": [At, er], limit: 4 }, 5e3)).outcomes.flatMap((g) => g.events);
      } finally {
        i.closeAll();
      }
      const l = tc(a, r, At, s);
      let c = null;
      try {
        c = l ? Lo(JSON.parse(n.nip44Decrypt(r, l.content))) : null;
      } catch {
        c = null;
      }
      const d = Bn(a, r, s), y = await Ao(r, d ? Yn(n, d.content) : null, s), f = await Ca(r), p = y ? Mo(y, f, s) : f, w = (g) => {
        const m = p.sites.find((v) => v.site === g)?.before ?? 0;
        return Math.max(m, p.allBefore);
      };
      return { apps: (c?.apps ?? []).map((g) => ({ ...g, ...w(g.site) >= g.at ? { takenBackAt: w(g.site) } : {} })) };
    }
    case "vrPayments": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = $([.../* @__PURE__ */ new Set([...u.relays, ...K, ...F])].slice(0, 12));
      try {
        const i = await s.queryQuorum({ kinds: [pr], authors: [r], limit: 200 }, 5e3), a = /* @__PURE__ */ new Set(), l = [];
        for (const c of i.outcomes.flatMap((d) => d.events)) {
          if (c.kind !== pr || c.pubkey !== r || a.has(c.id) || !C(c)) continue;
          a.add(c.id);
          let d = null;
          try {
            d = ud(n.nip44Decrypt(r, c.content));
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
      if (A(), !u.signerOnly || !u.vr) return {};
      u.vr = !1;
      const n = u.family ?? u.site, r = n ? await W(h, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: s, ...i } = r;
        await fe(h, i, Date.now() / 1e3);
      }
      return {};
    }
    // Allow in VR (docs/vr-way.md): a world of a family whose code is ours, signed in by the family's grant the phone
    // pairing made with the VR way chosen, let do more than the family's set at the person's press on BitLogin's card.
    // No key is handed over: the site's own grant is written beside the family's, with the same key, exactly the parts
    // the card showed added, as the window's "Allow, and let it…" writes it. Never money (VS3a): `more` names none.
    case "vrAllowMore": {
      const { everydayPrivateKey: n } = A();
      if (u.guest) {
        const y = u.guest;
        if (!u.signerOnly || !u.site || u.app || u.deviceGrant || !io(y) || !ne(u.site, y)) throw new Error(V);
        const f = te(t.more), p = await z(h, y), w = p ? P(p.key) === P(n) : !1;
        if (p && k(p.key), !f.length || !w) throw new Error(V);
        const g = Date.now() / 1e3, m = P(n), v = te([...await Fa(u.site, m, g), ...u.more, ...f]);
        return await h.set(ws + u.site, JSON.stringify({ v: 1, pubkey: m, more: v, until: Pt(g, v) })), u.more = v, { more: v };
      }
      const r = u.family ?? u.memberOf;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant) throw new Error(V);
      if (!io(r) || !ne(u.site, r)) throw new Error(V);
      const s = te(t.more);
      if (!s.length) throw new Error(V);
      const i = Date.now() / 1e3, a = await W(h, r, i);
      if (!a || !a.vr || P(a.everydayPrivateKey) !== P(n)) throw new Error(V);
      const l = await W(h, u.site, i);
      if (l?.permissions || l && P(l.everydayPrivateKey) !== P(n)) throw new Error(V);
      const c = te([...l?.more ?? [], ...u.more, ...s]);
      if (!await fe(
        h,
        {
          site: u.site,
          everydayPrivateKey: n,
          // Never past the family's, and a site let read private messages for seven days at most.
          until: Math.min(a.until, Pt(i, c)),
          ...a.name ? { name: a.name } : {},
          ...u.profile ? { profile: u.profile } : {},
          at: Math.floor(i),
          ...u.relays.length ? { relays: u.relays } : {},
          signed: [],
          more: c,
          memberOf: r,
          ...u.device ? { device: u.device } : {},
          vr: !0
        },
        i
      )) throw new Error(V);
      return u.more = c, St({ allowed: s, as: a.name ?? "" }).catch(() => 0), { more: c };
    }
    // Allow in VR for an application's own client (docs/vr-way.md): its set, as its page declared it, at the press on
    // BitLogin's card. As the window writes an application allowed with its family (SF5a): its own grant at its own
    // address, with its set and the family named, the family's grant left as it is. Same key; nothing handed over.
    // Never a guest's, never a set that touches money (VS3a), never one this address may not hold.
    case "vrAllowApp": {
      const { everydayPrivateKey: n } = A(), r = u.family;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant || u.guest) throw new Error(V);
      if (!io(r) || !ne(u.site, r)) throw new Error(V);
      const s = pn(t.permissions);
      if (!s || !wn(u.site, s) || Ld(s)) throw new Error(V);
      const i = Date.now() / 1e3, a = await W(h, r, i);
      if (!a || !a.vr || P(a.everydayPrivateKey) !== P(n)) throw new Error(V);
      const l = await W(h, u.site, i);
      if (l && P(l.everydayPrivateKey) !== P(n)) throw new Error(V);
      if (!await fe(
        h,
        {
          site: u.site,
          everydayPrivateKey: n,
          until: Math.min(a.until, Pt(i)),
          ...a.name ? { name: a.name } : {},
          ...u.profile ? { profile: u.profile } : {},
          at: Math.floor(i),
          ...u.relays.length ? { relays: u.relays } : {},
          signed: [],
          memberOf: r,
          ...u.device ? { device: u.device } : {},
          permissions: s,
          signedSensitive: []
        },
        i
      )) throw new Error(V);
      return St({ app: No(u.site) ?? "", as: a.name ?? "" }).catch(() => 0), { kept: !0 };
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), i = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8));
      let a;
      try {
        a = xe((await i.queryQuorum({ kinds: [Be], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        i.closeAll();
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), c = $(l);
      try {
        const d = await c.queryQuorum({ kinds: [Fn], authors: [s], "#d": [Fi], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: l.length };
        const y = d.outcomes.flatMap((m) => m.events).filter((m) => m.kind === Fn && m.pubkey === s).sort((m, v) => v.created_at - m.created_at)[0], f = Math.floor(Date.now() / 1e3), p = n.signEvent({ ...iy(y ? co(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), g = (await c.publishAll(p, 6e3)).filter((m) => m.result.ok).length;
        return { ok: g >= Math.min(2, l.length), accepted: g, of: l.length };
      } finally {
        c.closeAll();
      }
    }
    case "handoffAccept": {
      if (!tt) throw new Error("No hand-off was begun here.");
      const n = tt;
      tt = null;
      let r;
      try {
        r = wl(t, n);
      } finally {
        k(n);
      }
      const s = u.guest, i = s ? await z(h, s).catch(() => null) : null;
      return s && i && P(i.key) === P(r.key) && await mo(h, s), Z(), u.signer = new B(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, await zn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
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
      const { signer: n } = A(), r = n.getPublicKey(), s = t.profile !== !1, i = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      if (i.length === 0) return {};
      const a = $(i);
      try {
        const [l, c] = await Promise.all([
          s ? a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          a.queryQuorum({ kinds: [Be], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = l ? aa(l.outcomes.flatMap((y) => y.events), r) : null, u.relays = xe(c.outcomes.flatMap((y) => y.events), r);
        const d = u.profile;
        d && !u.signerOnly && await di.run("profile", async () => {
          u.signer === n && await Te(h, ip(await oe(h), r, d));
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
      const { signer: n } = A(), r = t, s = n.getPublicKey(), i = Date.now() / 1e3, a = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, l = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8));
      let c;
      try {
        c = xe((await l.queryQuorum({ kinds: [Be], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        l.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...c, ...K])].slice(0, 16), y = $(d);
      try {
        const f = await y.queryQuorum({ kinds: [st], authors: [s], "#d": [er], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const p = Bn(f.outcomes.flatMap((b) => b.events), s, i), w = p ? Yn(n, p.content) : null, g = await Ca(s), m = ld(Mo(w ?? Do, g, i), a, i), v = n.signEvent({
          kind: st,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(i), (p?.created_at ?? 0) + 1),
          tags: [["d", er]],
          content: n.nip44Encrypt(s, Io(m))
        }), E = ie(await y.publishAll(v, 6e3)), _ = E >= Math.min(2, d.length);
        return _ && await h.set(Xl + s, Io(m)).catch(() => {
        }), { ok: _, accepted: E, of: d.length };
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
      Ko();
      const n = t.on === !0, r = t.widget === !0, { signer: s } = A();
      if (!n) return {};
      let i = "", a = "signerCheck", l;
      if (r) {
        if (!ps()) return {};
        i = q(), a = "widgetCheck", l = (Y(u.relays).length ? Y(u.relays) : K).slice(0, jt.relays);
      } else {
        if (!u.signerOnly || !u.site || u.deviceGrant) return {};
        i = u.family ?? u.site;
        const g = await W(h, i, Date.now() / 1e3);
        if (!g) return {};
        l = (Y(g.relays).length ? Y(g.relays) : K).slice(0, jt.relays);
      }
      const c = s.getPublicKey(), d = u.signer;
      let y = 0, f;
      const p = () => {
        clearTimeout(f), f = setTimeout(async () => {
          if (y = Date.now(), u.signer !== d) return Ko();
          (await gs(a, { site: i, fresh: !0 }).catch(() => ({ state: "ok" }))).state === "ended" && (Ko(), Ye({ notify: "taken-back" }));
        }, Math.max(500, y + jt.checkEverySec * 1e3 - Date.now()));
      }, w = pd(c, Math.floor(Date.now() / 1e3) - jt.skewSec);
      dn = { closers: [], wait: () => clearTimeout(f) };
      for (const g of l) {
        const m = new Ft(g, { connectTimeoutMs: yi }), v = dn;
        m.subscribeLive(w, (E) => {
          E.kind === st && E.pubkey === c && p();
        }).then((E) => {
          if (dn !== v) return E.close(), void m.close();
          v.closers.push(() => (E.close(), m.close()));
        }).catch(() => m.close());
      }
      return {};
    }
    case "signerCheck": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, s = Date.now() / 1e3, i = await W(h, r, s);
      if (!i) return { state: "ok" };
      const a = n.getPublicKey(), l = po(i), c = Ni(s, l, i.checkedAt ?? 0), d = t.fresh === !0;
      if (c === "fresh" && !d) return { state: "ok" };
      if (i.deviceGrant) {
        const v = i.deviceGrant.pubkey, E = $([.../* @__PURE__ */ new Set([...Y(i.relays), ...K])].slice(0, 12));
        let _;
        try {
          _ = await E.queryQuorum({ kinds: [Fn], authors: [v], "#d": [Fi], limit: 2 }, 5e3);
        } finally {
          E.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const b = _.outcomes.flatMap((R) => R.events).filter((R) => co(R, v).length || R.kind === Fn).sort((R, I) => I.created_at - R.created_at)[0];
        return b && cy(co(b, v), a, l) ? (await mt(h, r), Z(), { state: "ended" }) : _.respondedCount === 0 ? { state: c === "overdue" ? "stale" : "ok" } : (await fe(h, { ...i, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const y = await Ga(a, [.../* @__PURE__ */ new Set([...Y(i.relays), ...K])].slice(0, 12), d);
      if (!y) return { state: c === "overdue" ? "stale" : "ok" };
      if (u.signer !== n) return { state: "ok" };
      const f = Bn(y.records, a, s), p = f ? Yn(n, f.content) : null, w = await Ao(a, p, s);
      if (w && Md(w, r, l, i.device))
        return await mt(h, r), Z(), { state: "ended" };
      if (w && i.vr && Dd(w, r, l)) {
        u.vr = !1;
        const { vr: v, ...E } = i;
        return await fe(h, { ...E, checkedAt: y.at }, s), { state: "vr-off" };
      }
      if (!Id({
        asked: y.asked,
        answered: y.answered,
        seenAt: i.seenAt ?? 0,
        newestAt: f ? f.created_at : null,
        readable: p !== null
      })) return { state: c === "overdue" ? "stale" : "ok" };
      const m = xe(y.lists, a);
      return await fe(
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
      const { signer: n } = A();
      if (!ps()) return { state: "ok" };
      const r = q(), s = n.getPublicKey(), i = Date.now() / 1e3;
      let a = sd(await h.get(Xt(s)).catch(() => {
      }));
      a || (a = { at: id, checkedAt: Math.floor(i) - jt.checkEverySec, seenAt: 0 }, await h.set(Xt(s), Co(a)).catch(() => {
      }));
      const l = ad(i, a), c = t.fresh === !0;
      if (l === "fresh" && !c) return { state: "ok" };
      const d = await Ga(s, [.../* @__PURE__ */ new Set([...Y(u.relays), ...K])].slice(0, 12), c);
      if (u.signer !== n || !d) return { state: "ok" };
      const y = Bn(d.records, s, i), f = y ? Yn(n, y.content) : null, p = await Ao(s, f, i), w = cd({ site: r, check: a, due: l, round: d, known: p, newestAt: y ? y.created_at : null, readable: f !== null });
      return w.state !== "ok" ? (await h.delete(Xt(s)).catch(() => {
      }), await gs("logout", {}), { state: w.state }) : (w.check && await h.set(Xt(s), Co(w.check)).catch(() => {
      }), { state: "ok" });
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = A();
      if (!u.signerOnly || !Cd(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = op({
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
      const { signer: n, everydayPrivateKey: r, site: s } = me(), i = t, a = ct(r, n.getPublicKey());
      try {
        const l = rd({ conversationKey: a, world: s, slot: i.slot, data: i.data, nowSeconds: Date.now() / 1e3 });
        if (!l || !await ye("save", s, od)) throw new Error("refused");
        return n.signEvent(l);
      } finally {
        k(a);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = me(), i = ct(r, n.getPublicKey());
      try {
        const a = nd(i, s, t.slot);
        if (!a) throw new Error("refused");
        return { d: a };
      } finally {
        k(i);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = me(), i = t.event;
      if (!C(i)) throw new Error("refused");
      const a = ct(r, n.getPublicKey());
      try {
        const l = td(i, { conversationKey: a, pubkey: n.getPublicKey(), world: s });
        if (!l) throw new Error("refused");
        return l;
      } finally {
        k(a);
      }
    }
    // ---- Following from inside a world (NSWP-14; embedded/follows.ts). Only for a world the user let do this, by
    // name, in the window. The world hands over their newest follow list and one change; what is signed is that
    // list with that change and nothing else. A follow list replaces the last, so before a world's word is
    // believed this worker looks at the user's own relays itself: a world that is behind, or that says there is
    // no list where one merely couldn't be reached, is refused.
    case "worldFollow": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("follows")) throw new Error("refused");
      const s = t, i = n.getPublicKey(), a = s.list === null ? null : Ai(s.list, i);
      if (s.list !== null && !a) throw new Error("refused");
      const l = tg + i;
      let c = 0;
      try {
        const g = Number(await h.get(l));
        Number.isSafeInteger(g) && g > 0 && (c = g);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...Y(u.relays), ...F, ...K])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const g = $(d);
        try {
          const m = await g.queryQuorum({ kinds: [Jt], authors: [i], limit: 2 }, 3500);
          y = m.respondedCount;
          for (const v of m.outcomes.flatMap((E) => E.events))
            v.created_at > f && Ai(v, i) && (f = v.created_at);
        } catch {
        } finally {
          g.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (c = Math.max(c, f), c && await h.set(l, String(c)).catch(() => {
      }), !Zu(a, { answered: y, newestAt: f })) throw new Error("refused");
      const p = ed({ list: a, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: i, nowSeconds: Date.now() / 1e3, seen: c });
      if (!p || !await ye("follow", r, Nd)) throw new Error("refused");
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
      const { signer: n, site: r } = me(), s = () => u.signer === n && (!!u.guest || u.more.includes("items"));
      if (!s()) throw new Error("refused");
      const i = t, a = (le) => ({ why: le }), l = Ju(i.item);
      if (!l) return a("item");
      const [, c, d] = l.split(":");
      if (!await ye("bag-look", r, Rd, !1)) return a("slow");
      const y = n.getPublicKey(), f = Y(u.relays), p = [.../* @__PURE__ */ new Set([...f, ...F, ...K])].slice(0, 12);
      if (p.length === 0) return a("unread");
      const w = (Array.isArray(i.hints) ? i.hints : []).filter((le) => typeof le == "string" && le.length <= oo.hintChars), g = be(q()), m = [.../* @__PURE__ */ new Set([...Y(w, oo.hints), ...g ? w.filter((le) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(le)) : []])].filter((le) => !p.includes(le)).slice(0, oo.hints);
      let v = null, E = !1, _ = null;
      const b = $(p), R = m.length ? $(m) : null;
      try {
        const [le, Ln, Xr] = await Promise.all([
          b.queryQuorum({ kinds: [Hu], authors: [y], "#d": [ju], limit: 2 }, 4e3),
          b.queryQuorum({ kinds: [_i], authors: [c], "#d": [d], limit: 2 }, 4e3),
          R ? R.queryQuorum({ kinds: [_i], authors: [c], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        E = Yu(le.outcomes, f), v = Pi(le.outcomes.flatMap((pt) => pt.events), y), _ = zu([...Ln.outcomes, ...Xr?.outcomes ?? []].flatMap((pt) => pt.events), l);
      } catch {
      } finally {
        b.closeAll(), R?.closeAll();
      }
      if (!s()) throw new Error("refused");
      if (!E) return a("unread");
      if (!_ || u.guest && Td(_)) return a("item");
      const I = ng + y;
      let N = null;
      try {
        N = JSON.parse(await h.get(I) ?? "null");
      } catch {
      }
      const M = Pi([v, N, i.bag], y);
      M && M !== Qu(N, y) && await h.set(I, JSON.stringify(M)).catch(() => {
      });
      const D = Xu(M, l, Date.now() / 1e3);
      if (!D) return a("item");
      if ("had" in D) return { event: M, had: !0 };
      if ("full" in D) return a("full");
      const G = rg + r;
      let H = Ki(null, Date.now());
      try {
        H = Ki(JSON.parse(await h.get(G) ?? "[]"), Date.now());
      } catch {
      }
      if (!H.ok || !await ye("bag-add", r, Od)) return a("slow");
      await h.set(G, JSON.stringify([...H.times, Date.now()])).catch(() => {
      });
      const Ie = n.signEvent(D.next);
      return await h.set(I, JSON.stringify(Ie)).catch(() => {
      }), { event: Ie };
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = me(), s = t, i = Wu({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await ye("score", r, Ad)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = me(), s = t, i = qu({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await ye("achieve", r, Kd)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = t, i = Vu(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!i || !await ye("seal", r, Pd)) throw new Error("refused");
      return i;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await ye("unwrap", r, _d, !1)) throw new Error("refused");
      const s = Fu(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = Gu(t.relays, Date.now() / 1e3);
      if (!s || !await ye("reach", r, Sd)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- Your sessions relay (docs/sessions-relay.md). For a world served from the relay's own address only: the
    // setting is the account's, read from the vault relays (again before each sign-in), and an application's set is
    // refused, as requireWorld refuses it.
    case "sessionsAuth":
    case "sessionsSeal":
    case "sessionsOpen": {
      const { signer: n, site: r } = me(), s = await og(n, e === "sessionsAuth");
      if (!s.on || Tp(s.relay) !== r) throw new Error("refused");
      if (e === "sessionsAuth") {
        const i = Np(s.relay, t, Date.now() / 1e3);
        if (!i || !await ye("sessions-auth", r, Pp)) throw new Error("refused");
        return n.signEvent(i);
      }
      if (e === "sessionsSeal") {
        const i = t, a = Dp(n, us, { to: i.to, text: i.text, ...i.replyTo !== void 0 ? { replyTo: i.replyTo } : {}, nowSeconds: Date.now() / 1e3 });
        if (!a || !await ye("sessions-seal", r, Kp)) throw new Error("refused");
        return a;
      }
      if (!await ye("sessions-open", r, Ap, !1)) throw new Error("refused");
      return Ip(n, us, t.event);
    }
    case "sessionsRelayLoad":
    case "sessionsRelaySave": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is set on BitLogin's own page.");
      $e();
      const r = tn([...K].slice(0, 8));
      try {
        const s = { signer: n, store: h, relays: r };
        return e === "sessionsRelayLoad" ? await El(s) : await xp(s, t ?? {});
      } finally {
        r.closeAll();
      }
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = A(), r = Eo(), s = t, i = n.getPublicKey(), a = r.permissions.sign.some((l) => $u.includes(l));
      if (!Bu(r.permissions, i, s.peerPublicKey) && !(a && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = A(), r = Eo(), s = t;
      if (!Uu(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = A(), r = Eo(), s = t.event;
      if (!C(s)) throw new Error("refused");
      const i = xu(r.permissions, n.getPublicKey(), s), a = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const l of i)
        try {
          return { text: a ? n.nip04Decrypt(l, s.content) : n.nip44Decrypt(l, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = tf(t.uri), s = new Yi({
        clientSecretKey: re(),
        pointer: r,
        onAuthUrl: Ua
      });
      try {
        await s.connect();
        const i = await s.getUserPublicKey();
        return $a(s, i), Xn(), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = K.slice(0, 2);
      Xn();
      const s = re(), i = at(we(16));
      return Ce = { clientSecretKey: s, relayUrls: r, secret: i, abort: new AbortController() }, { uri: nf({
        clientPubkey: P(s),
        relayUrls: r,
        secret: i,
        name: n.appName?.trim() || "BitLogin",
        perms: ["sign_event", "nip44_encrypt", "nip44_decrypt", "nip04_encrypt", "nip04_decrypt"]
      }) };
    }
    case "nip46NostrconnectAwait": {
      const n = Ce;
      if (!n) throw new Error("No signer-connection attempt is in progress.");
      let r;
      try {
        ({ signerPubkey: r } = await of({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (i) {
        throw Ce === n && Xn(), i;
      }
      if (Ce !== n) throw new Error("This signer-connection attempt was superseded.");
      Ce = null;
      const s = new Yi({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: Ua
      });
      try {
        const i = await s.getUserPublicKey();
        return $a(s, i), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46SignEvent": {
      const n = t;
      return Qt().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await Qt().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await Qt().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await Qt().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await Qt().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = lt;
      return lt = null, Xn(), n && nu(n.client), {};
    }
    case "configure": {
      const n = t;
      return is = !!n.vaultRelayUrls?.length, as = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (K = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (F = n.discoveryRelayUrls), n.deviceKeys === !0 && be(q()) && (Oa = !0), n.vrWay === !0 && be(q()) && (jn = !0), n.ownPage === !0 && be(q()) && (ou = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < Zl && be(q()) && (eu = n.keepOnlyMs), Na(or(await yc(h))), (!is || !as) && Jy(h).then(Na, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && x(n.fromGuest) && Ee(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await z(h, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const i = n.fromPaired === !0 && !n.importKey && !r ? await Aw(h, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !i) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const a = n.importKey ? await ch({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: K }) : await Gc({ loginName: n.loginName, password: n.password, vaultRelayUrls: K, ...s ? { recoveryPhrase: s.phrase } : i ? { recoveryPhrase: i } : {} });
      if (i && await Rw(h), r) {
        const l = Date.now() / 1e3;
        await fe(h, { site: r, everydayPrivateKey: a.everydayPrivateKey, until: Pt(l), at: Math.floor(l), signed: [] }, l), await mo(h, r);
      }
      return Z(), u.signer = new B(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.credentialEvent, u.activeRecoveryEvent = a.recoveryEvent, u.everydayKeyDerived = a.everydayKeyDerived, ds(a.connectionVaultRoot, a.vaultSudoKey), await Re(), await hs(), {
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
      const r = Fc(t.nsecOrHex), s = P(r), i = { everydayPublicKey: s, npub: sn(s) };
      return r.fill(0), i;
    }
    case "login": {
      const n = t, r = await lh({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: K,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return Z(), u.signer = new B(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, ds(r.connectionVaultRoot, r.vaultSudoKey), await Re(), await hs(), !r.rollbackWarning && !r.relayDisagreementWarning && Xi({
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
      const n = t, r = await uh({
        phrase: n.phrase,
        vaultRelayUrls: K,
        discoveryRelayUrls: F,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return Ia(r);
    }
    case "previewPhraseRebuild": {
      const r = await dh({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: F });
      return { ...r, npub: sn(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await yh({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: F });
      return Ia(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await fh({
        recovered: u.pendingRecovery,
        newLoginName: n.newLoginName,
        newPassword: n.newPassword,
        vaultRelayUrls: K,
        store: h
      });
      return u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.refreshedRecoveryEvent, u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery = null, await Re(), {
        locatorPublicKey: r.locatorPublicKey,
        credentialEventId: r.credentialEvent.id,
        refreshedRecoveryEventId: r.refreshedRecoveryEvent.id
      };
    }
    case "changePassword": {
      const n = t, r = await hh({
        loginName: n.loginName,
        oldPassword: n.oldPassword,
        newPassword: n.newPassword,
        vaultRelayUrls: K,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return u.activeCredentialEvent = r.newCredentialEvent, u.recoveryPublicKey = r.recoveryPublicKey, u.activeRecoveryEvent = r.recoveryCapsuleEvent, await Re(), {
        newLocatorPublicKey: r.newLocatorPublicKey,
        newGeneration: r.newGeneration,
        tombstoneAcknowledgedCount: r.tombstoneAcknowledgedCount,
        deletionAcknowledgedCount: r.deletionAcknowledgedCount
      };
    }
    case "publishProfileAndRelayLists": {
      const n = t, { everydayPrivateKey: r } = A();
      return Ff({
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
      const { signer: n } = A();
      return { publicKey: n.getPublicKey() };
    }
    case "signEvent": {
      const { signer: n } = A(), r = t;
      if (u.signerOnly) {
        if (u.app) {
          const i = bd(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        if (u.guest) {
          const i = u.site ? kd(r, u.site, Date.now() / 1e3) : null;
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        const s = u.vr && u.site ? xi(r, u.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await Ba(s);
          const i = n.signEvent(s);
          return St({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), i;
        }
        if (Ed(r.kind) !== "ordinary") throw new Error("refused");
      }
      return n.signEvent({ kind: r.kind, tags: r.tags, content: r.content, created_at: r.created_at });
    }
    case "nip44Encrypt": {
      const { signer: n } = A(), r = t;
      return { ciphertext: n.nip44Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip44Decrypt": {
      const { signer: n } = A(), r = t;
      return { plaintext: n.nip44Decrypt(r.peerPublicKey, r.payload) };
    }
    case "nip04Encrypt": {
      const { signer: n } = A(), r = t;
      return { ciphertext: n.nip04Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip04Decrypt": {
      const { signer: n } = A(), r = t;
      return { plaintext: n.nip04Decrypt(r.peerPublicKey, r.payload) };
    }
    case "exportIdentity": {
      const { everydayPrivateKey: n, signer: r } = A();
      return { nsec: Lu(n), npub: sn(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (A(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return $d({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: K,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Xi({
        relayUrls: K,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return oh({
        relayUrls: K,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "getSessionStatus":
      return Ne() ? { unlocked: !1, signerOnly: !1 } : { unlocked: !!u.signer, everydayPublicKey: u.signer?.getPublicKey(), signerOnly: u.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession":
      return !T && await nt(h) === "locked" ? { restored: !1, locked: !0 } : Qn();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "", r = ir(await oe(h), n);
      return n && await Se(h, ee(n)), r.length > 0 && n ? (await Te(h, r), Z(), await Se(h), await Yt(h), {}) : (_e(), await rr(h), await ys(), await sa(h), await Yt(h), {});
    }
    // ---- Several accounts on one device (docs/account-switching.md) ----
    // Who is kept here, and which of them is signed in. Public keys and what their own profiles call them.
    case "accountsList": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      return { accounts: (await oe(h)).map((r) => ({ ...r, active: r.pubkey === n })) };
    }
    // Switch to a kept account: its own slot is opened, on this device, with no password and no relay. With the
    // lock on and locked, it says so, and nothing changes.
    case "accountsSwitch": {
      if (u.signerOnly) throw new Error("A signer-only session cannot switch accounts.");
      const n = String(t.pubkey ?? ""), r = await oe(h);
      if (!r.some((i) => i.pubkey === n)) return { restored: !1 };
      if (!T && await nt(h, ee(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await Qn(ee(n));
      return !s.restored || s.everydayPublicKey !== n ? (Z(), await Se(h, ee(n)), await Te(h, ir(r, n)), await Se(h), await Yt(h), { restored: !1 }) : (await Re(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return Z(), await Se(h), await Yt(h), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await Se(h, ee(n)), await Te(h, ir(await oe(h), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = A();
      return { token: Zp(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const l = $(s);
        try {
          i = xe((await l.queryQuorum({ kinds: [Be], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          l.closeAll();
        }
      }
      const a = tn([.../* @__PURE__ */ new Set([...i, ...K, ...e.startsWith("blossom") ? F : []])].slice(0, 16));
      try {
        const l = { signer: n, store: h, relays: a };
        if (e === "driveLoad") return await Qp(l);
        if (e === "driveSave") return await Xp(l, t);
        const c = async () => {
          const v = await a.queryQuorum({ kinds: [en], authors: [r], limit: 2 }, 4e3);
          if (v.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const E = v.outcomes.flatMap((_) => _.events).filter((_) => _.kind === en && _.pubkey === r && C(_)).sort((_, b) => b.created_at - _.created_at)[0];
          return E ? Cl(E) : [];
        };
        if (e === "blossomSetServers") {
          const v = [...new Set((t.servers ?? []).map(Ts).filter(Boolean))].slice(0, Rs.servers);
          if (v.length === 0) throw new Error("Name at least one file server, by its https address.");
          const E = n.signEvent({ kind: en, created_at: Math.floor(Date.now() / 1e3), tags: v.map((_) => ["server", _]), content: "" });
          if (ie(await a.publishAll(E, 6e3)) < Math.min(2, a.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: v };
        }
        if (t.ranked !== !0) return { mine: await c(), ranked: [] };
        const d = Et(a.relayUrls), [y, f, p] = await Promise.all([
          c(),
          d.queryQuorum({ kinds: [en], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [Jt], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), w = p.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey === r && v.kind === Jt && C(v)).sort((v, E) => E.created_at - v.created_at)[0], g = new Set((w?.tags ?? []).filter((v) => v[0] === "p" && typeof v[1] == "string").map((v) => v[1])), m = new Map(f.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey !== r && C(v)).map((v) => [v.id, v]));
        return { mine: y, ranked: ew([...m.values()], g) };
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
      A(), $e();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const s = Et(r);
      try {
        const i = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), a = i.outcomes.flatMap((c) => c.events), l = a.filter((c) => c.kind === 0 && c.pubkey === n && C(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { name: aa(a, n)?.name ?? "", address: l ? Iu(l.content, { local: be(q()) }) : "", answered: i.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      A(), $e();
      const n = t, r = Ya(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = be(q()), i = (Array.isArray(n.relays) ? n.relays : []).filter((c) => typeof c == "string" && c.length <= 200 && (/^wss:\/\//u.test(c) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(c))).slice(0, 6), a = [.../* @__PURE__ */ new Set([...i, ...u.relays, ...F])].slice(0, 12);
      if (a.length === 0) return { event: null, answered: !1 };
      const l = Et(a);
      try {
        const c = await l.queryQuorum({ kinds: [30078], authors: [Si(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: c.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === Si(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && C(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: c.respondedCount > 0 };
      } finally {
        l.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = A();
      $e();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const i = Ei.some((y) => y.endpoint === s.origin) || be(q()) && be(s.origin);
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
      const { signer: n } = A();
      $e();
      const r = t;
      if (!bi(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), i = $([.../* @__PURE__ */ new Set([...u.relays, ...K, ...F])].slice(0, 12));
      try {
        const a = await i.queryQuorum({ kinds: [30078], authors: [s], "#d": [ki(r.scope, r.subject)], limit: 4 }, 5e3), l = a.outcomes.flatMap((f) => f.events), c = ki(r.scope, r.subject), d = Du(l, { scope: r.scope, subject: r.subject, root: [s] }), y = l.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((p) => p[0] === "d" && p[1] === c) && f.created_at <= Date.now() / 1e3 + 600).sort((f, p) => p.created_at - f.created_at || (f.id < p.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = A();
      $e();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, i = r.scope === "user-allow" || r.scope === "user-deny" ? Mu({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!i || !bi(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(i) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = A();
      $e();
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const c = Et(s);
        try {
          i = xe((await c.queryQuorum({ kinds: [Be], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          c.closeAll();
        }
      }
      const a = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), l = e === "receiptsLoad" || e === "receiptsKeep" ? Et(a) : tn(a);
      try {
        const c = { signer: n, store: h, relays: l };
        return e === "paySettingsLoad" ? await qp(c) : e === "paySettingsSave" ? await Wp(c, t) : e === "receiptsLoad" ? await Fp(c) : await Vp(c, t.receipts);
      } finally {
        l.closeAll();
      }
    }
    // The words of their newest profile note, to show what a proposed one would change. Read-only, and theirs.
    // A look signed once (docs/look-signed-once.md). Both for BitLogin's own page session only: a signer's session
    // (any world's frame) is refused these by the floor above, as it is not on SIGNER_ONLY_ACTIONS.
    case "lookCurrent": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("refused");
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 10);
      if (s.length === 0) return { event: null, answered: !1 };
      const i = $(s);
      try {
        const a = await i.queryQuorum({ kinds: [mi], authors: [r], "#d": [Cu], limit: 2 }, 3500);
        return { event: a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === mi && c.pubkey === r && C(c)).sort((c, d) => d.created_at - c.created_at)[0] ?? null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    case "lookSave": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || typeof r.content != "string" || typeof r.kind != "number" || typeof r.created_at != "number") throw new Error("refused");
      const s = { kind: r.kind, tags: r.tags, content: r.content, created_at: Math.floor(r.created_at) };
      if (!Nu(s) || Math.abs(s.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      const i = n.signEvent(s), a = n.getPublicKey();
      let l = [];
      const c = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8));
      try {
        l = xe((await c.queryQuorum({ kinds: [Be], authors: [a], limit: 2 }, 4e3)).outcomes.flatMap((y) => y.events), a);
      } finally {
        c.closeAll();
      }
      const d = $([.../* @__PURE__ */ new Set([...l, ...u.relays, ...K])].slice(0, 16));
      try {
        return { event: i, accepted: ie(await d.publishAll(i, 6e3)) };
      } finally {
        d.closeAll();
      }
    }
    case "profileContent": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const i = $(s);
      try {
        const a = await i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), l = a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === 0 && c.pubkey === r && C(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { content: l ? l.content : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const i = Et(s);
      try {
        const [a, l] = await Promise.all([
          i.queryQuorum({ kinds: [Sl], "#k": [_l], limit: 500 }, 5e3),
          i.queryQuorum({ kinds: [Jt], authors: [r], limit: 2 }, 4e3)
        ]), c = l.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === Jt && C(f)).sort((f, p) => p.created_at - f.created_at)[0], d = new Set((c?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(a.outcomes.flatMap((f) => f.events).filter((f) => C(f)).map((f) => [f.id, f]));
        return { mints: Bp([...y.values()], d) };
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
      if ((!u.signer || Ne()) && Ke) throw Ma();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: h, seed: () => va(r), lock: _n() }, i = t;
      return e === "ecashRepin" ? await uw(s, i.keysetId, i.keyset) : e === "ecashLaneGet" ? { state: await iw(s, i.keysetId) } : e === "ecashDraw" ? { state: await fw(s, i.keysetId, i.lane) } : e === "ecashReserve" ? await hw(s, i.keysetId, i.amounts, i.keyset) : e === "ecashForward" ? { state: await pw(s, i.keysetId, i.next) } : { output: await ww(s, i.keysetId, i.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!u.signer || Ne()) && Ke) throw Ma();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: h, seed: () => va(r), lock: _n() }, i = t;
      return e === "ecashBlinded" ? { blinded: await aw(s, i.keysetId, i.from, i.count) } : { proofs: (await cw(s, i.keysetId, i.keyset, i.found)).map((a) => ({ id: a.id, amount: Number(a.amount), secret: a.secret, C: a.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (u.signer && !Ne() || Ke) return { keep: !0 };
      if (!u.signer && lr && Vo(await h.get(kn).catch(() => {
      }))?.pubkey === lr) {
        const n = await Qn();
        if (n.restored && n.everydayPublicKey === lr) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = A();
      e === "receiptsPeek" && $e();
      const r = { signer: n, store: h };
      return e === "ecashPeek" ? await mw(r) : e === "drivePeek" ? await zp(r) : await Gp(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!u.signer || Ne()) && Ke && e === "ecashRoll") return Zw(t);
      const { signer: n } = A(), r = n.getPublicKey(), s = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8)), i = s.queryQuorum({ kinds: [Be], authors: [r], limit: 2 }, 4e3).then((d) => xe(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => s.closeAll());
      let a = u.relays;
      if (a.length === 0) a = await i;
      else {
        const d = await Promise.race([i, new Promise((y) => setTimeout(() => y([]), Hw))]);
        d.length && (a = d);
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), c = tn(l);
      try {
        const d = { signer: n, store: h, relays: c };
        if (e === "ecashLoad") return await bw(d);
        if (e === "ecashSetMints") return await kw({ ...d, newKey: () => at(re()) }, t.mints);
        if (e === "ecashKeepTrial") return await Ew(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await jl(d, y, () => Ye({ notify: "ecash-sealed", id: o }));
      } finally {
        c.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: fs().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a } = await dr();
      return { connections: n.map(zt), rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a };
    }
    case "vaultSaveNwc": {
      const n = t, r = _o(n.site), s = fs(), i = na(n.uri), a = n.label.trim().slice(0, 120) || "Wallet connection", { record: l, event: c } = await s.createConnection({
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
        store: h
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await s.decryptEvent(c);
      return zt(y);
    }
    case "vaultFindForOrigin": {
      const n = _o(t.site), { connections: r } = await dr(), s = r.find(
        (i) => i.record.connection_type === "nwc" && i.record.state === "active" && i.record.application_binding.origin === n
      );
      return { connection: s ? zt(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = _o(n.site), { connection: s } = await Po(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const i = s.record.application_binding.origin;
      if (i !== null && i !== r)
        throw new Error("That connection belongs to a different site.");
      const a = s.record.credential;
      return el(a), { uri: Kh(a) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await Po(n.connectionId), i = n.origin === null ? null : q(), { record: a, event: l } = await r.updateConnection(s, {
        application_binding: { origin: i, app_pubkey: null }
      });
      if (!(await r.publish({
        event: l,
        connectionId: a.connection_id,
        relayUrls: K,
        store: h
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(l);
      return zt(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: s } = await Po(n.connectionId), { record: i, event: a } = await r.deleteConnection(s);
      if (!(await r.publish({
        event: a,
        connectionId: i.connection_id,
        relayUrls: K,
        store: h
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const c = r.buildDeletionRequest(s.event.id), d = new L(K);
        await d.publishAll(c), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = q(), s = na(n.uri), { connections: i } = await dr(), a = i.find(
        (l) => l.record.connection_type === "nwc" && Ah(l.record.credential, s)
      );
      return a ? a.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: zt(a) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const ag = /* @__PURE__ */ new Set([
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
  "vrAllowMore",
  "vrAllowApp",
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
  "moveReady",
  "moveSeal",
  "moveOpen",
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
  "sessionsAuth",
  "sessionsSeal",
  "sessionsOpen",
  "sessionsRelayLoad",
  "sessionsRelaySave",
  "takeBack",
  "signerCheck",
  "signerWatch",
  "widgetCheck",
  "carryReady",
  "carrySeal",
  "carryOpen",
  "windowGuestReady",
  "windowGuestOpen",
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
qd((e) => {
  const t = e.data;
  if (!t || typeof t != "object" || typeof t.id != "string") return;
  if (typeof t.action != "string" || !ag.has(t.action)) {
    const i = {
      id: t.id,
      ok: !1,
      error: `Unknown worker action: ${String(t.action)}`,
      errorName: "Error"
    };
    Ye(i);
    return;
  }
  const { id: o, action: n, payload: r } = e.data;
  (Ww(n) ? (i) => i() : (i) => di.run(Jw(n), i))(() => gs(n, r, o)).then(
    (i) => {
      Ye({ id: o, ok: !0, result: i });
    },
    (i) => {
      Ye(Fw(o, i));
    }
  );
});
