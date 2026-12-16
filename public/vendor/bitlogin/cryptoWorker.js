import "./bitlogin-shared-zfPpCngK.js";
import { a as be, b as _u, c as zi, d as Xi } from "./bitlogin-shared-PTIqjWaJ.js";
import { aU as P, aV as ke, aW as Dn, aX as va, aT as ut, z as D, aY as rt, aZ as dt, a_ as ms, a$ as Oo, b0 as Pu, b1 as Ku, b2 as Au, b3 as Ru, b4 as so, b5 as ma, b6 as Zi, b7 as Tu, b8 as Ou, b9 as Nu, ba as Fn, bb as bs, aI as Ee, bc as Cu, bd as Du, be as yn, bf as fn, bg as hn, bh as Qe, bi as He, bj as ec, bk as tc, bl as bn, bm as ks, bn as wr, bo as Es, bp as Mr, bq as pr, br as Mu, aL as Jt, aF as wt, bs as Ir, aK as pt, aJ as te, aM as ue, bt as Ss, bu as Iu, bv as No, V as nc, ah as wn, aa as ba, M as V, bw as se, az as gr, bx as X, x as kn, ad as En, O as Oe, Q as Co, J as ae, by as _s, bz as oe, f as Mt, w as Sn, g as Ps, P as rc, c as oc, bA as sc, bB as ac, Y as Lu, X as ic, Z as ka, _ as xu, bC as _n, bD as it, bE as Rt, bF as Ks, bG as Uu, bH as $u, bI as cc, bJ as vr, bK as Bu, bL as Gu, bM as Vu, bN as Fu, bO as lc, bP as qu, bQ as Wu, bR as We, bS as Fe, bT as Xt, C as Ju, bU as ju, bV as Ea, bW as Hu, bX as Sa, bY as _a, aS as Yu, U as Pa, y as Te, s as Ka, bZ as Qu, b_ as zu, b$ as Xu, c0 as Zu, c1 as ed, c2 as td, c3 as nd, c4 as rd, c5 as od, c6 as sd, c7 as ad, c8 as id, c9 as cd, ca as ao, cb as ld, cc as ud, cd as Aa, ce as dd, cf as Ra, cg as yd, ch as fd, ci as hd, cj as Ta, ck as Oa, cl as wd, cm as pd, cn as gd, co as vd, cp as md, cq as bd, cr as kd, cs as sn, ct as Ed, cu as Zt, cv as Do, cw as Sd, cx as qn, cy as _d, cz as ct, cA as rr, cB as Pd, cC as Mo, cD as Io, cE as Lo, aD as Ye, cF as Kd, cG as Tt, cH as uc, cI as xo, cJ as Na, af as Ca, cK as en, ae as Ad, cL as Da, cM as Ma, a9 as Rd, cN as Td, cO as dc, cP as Od, cQ as Ia, cR as Nd, cS as La, cT as Cd, cU as Dd, aw as xa, cV as Ua, cW as $a, cX as Ba, cY as io, cZ as Md, c_ as Id, ao as Ld, ap as xd, al as Ga, aE as Ud, c$ as $d, d0 as Bd, d1 as Gd, d2 as Vd, d3 as Fd, d4 as qd, d5 as Wd, d6 as Jd, d7 as jd, d8 as Hd, an as Yd, d9 as Qd, da as zd, db as Xd, ax as co, ag as Zd } from "./bitlogin-shared-BbUOttxC.js";
import { K as ey, a as ty, b as ce, D as yc, c as or, d as mr, e as Pn, f as As, S as Lr, g as xr, h as jt, j as Mn, n as Ur, k as ny } from "./bitlogin-shared-B4iCPh5a.js";
import { n as ry, a as oy, B as sy, d as ay } from "./bitlogin-shared-CXbqrlGD.js";
import { f as iy, c as cy, w as ly, t as tt, k as uy, r as Ke, d as dy, e as sr, g as yy, h as ar, s as Le, i as fy, j as Wn, o as hy, l as wy, m as lo, n as py, p as gy, q as vy } from "./bitlogin-shared-XFPXGcI0.js";
import { o as my, t as fc, u as by, v as hc, x as wc, n as Uo, y as ky, z as Ey, A as Sy, B as pc, Q as $o, C as Bo, D as gc, E as _y, F as Py, G as De, H as Ky, P as Ay, I as Ry, J as Go, K as Ty, L as Oy, l as Ny, N as Va, O as Fa, R as qa, U as Cy, V as Wa, W as mt, m as Dy, X as Ja, Y as My } from "./bitlogin-shared-BA68jmaX.js";
import { p as It, P as Lt, a as Iy, c as vc, D as ja, b as Jn, e as Ly, r as uo, V as J, f as xy, S as Uy, s as $y, F as By, i as Gy, g as Vy, h as Fy, j as qy, l as Wy, m as Jy, n as jy, o as Hy, q as Yy, t as Qy } from "./bitlogin-shared-DJvYI0CN.js";
import { r as xt, n as Ha, b as zy } from "./bitlogin-shared-D0r-GaoS.js";
import { v as mc, h as Xy, f as Zy } from "./bitlogin-shared-Da2ck5dr.js";
import { a as Rs, D as Ts, b as Os } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as ef, pointFromHex as yo, OutputData as tf, Amount as Ya, deriveKeysetId as Qa, deriveBlindingFactor as nf, deriveSecret as rf, blindMessage as of, createSecretAndBlindingFactorDeriver as sf } from "./bitlogin-shared-BooorIKj.js";
function bc(e) {
  const t = P(e.privateKey);
  return ke({
    pubkey: t,
    created_at: e.createdAt,
    kind: ey,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function af() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const br = 1e3, cf = 262144;
function lf(e) {
  const t = Math.min(e.limit ?? br, br);
  return Math.max(50, t * 3);
}
const uf = 2048, df = 1e4, yf = 100;
function ff(e, t) {
  if (e.size >= uf) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
class Ht {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  constructor(t, o = {}) {
    if (!Dn(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, o) => {
      const n = af(), r = new n(this.url);
      this.ws = r;
      const s = setTimeout(() => {
        o(new Error(`Timed out connecting to relay ${this.url}`));
      }, this.connectTimeoutMs);
      r.addEventListener("open", () => {
        clearTimeout(s);
        for (const [a, i] of this.subs)
          r.send(JSON.stringify(["REQ", a, i.filter]));
        t();
      }), r.addEventListener("error", () => {
        clearTimeout(s), o(new Error(`WebSocket error connecting to relay ${this.url}`));
      }), r.addEventListener("close", () => {
        this.connectPromise = null;
      }), r.addEventListener("message", (a) => {
        this.handleMessage(String(a.data));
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
    if (t.length > cf)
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
      const [s, a] = r;
      if (typeof s != "string")
        return;
      const i = this.subs.get(s);
      if (!i)
        return;
      const u = a?.id;
      if (typeof u != "string" || i.seenIds.has(u))
        return;
      if (i.onEvent) {
        const y = Date.now();
        if (y - i.liveWindowStart >= df && (i.liveWindowStart = y, i.liveVerifies = 0), i.liveVerifies >= yf)
          return;
        i.liveVerifies++;
        const f = va.check(a);
        if (!f || !za(f, i.filter))
          return;
        ff(i.seenIds, f.id), i.onEvent(f);
        return;
      }
      const c = Math.min(i.filter.limit ?? br, br);
      if (i.events.length >= c || i.verifyBudget <= 0)
        return;
      i.verifyBudget--;
      const d = va.check(a);
      if (!d || !za(d, i.filter))
        return;
      i.seenIds.add(d.id), i.events.push(d);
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
      const [s, a, i] = r;
      if (typeof s != "string" || typeof a != "boolean" || i !== void 0 && typeof i != "string")
        return;
      this.pendingPublishes.get(s)?.({ ok: a, message: i ?? "" }), this.pendingPublishes.delete(s);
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
    const o = P(this.authPrivateKey), n = ke({
      pubkey: o,
      created_at: Math.floor(Date.now() / 1e3),
      kind: ty,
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
    const n = ut(be(8));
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
    const n = ut(be(8));
    return new Promise((r, s) => {
      const a = [], i = (c) => {
        clearTimeout(u), this.subs.delete(n);
        try {
          this.send(["CLOSE", n]);
        } catch {
        }
        c ? s(c) : r(a);
      }, u = setTimeout(() => i(new Error("relay did not answer the subscription before the timeout")), o);
      this.subs.set(n, {
        events: a,
        seenIds: /* @__PURE__ */ new Set(),
        verifyBudget: lf(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => i()
      }), this.send(["REQ", n, t]);
    });
  }
}
function za(e, t) {
  if (t.ids && !t.ids.some((o) => e.id.startsWith(o)) || t.authors && !t.authors.some((o) => e.pubkey.startsWith(o)) || t.kinds && !t.kinds.includes(e.kind) || t.since !== void 0 && e.created_at < t.since || t.until !== void 0 && e.created_at > t.until)
    return !1;
  for (const [o, n] of Object.entries(t)) {
    if (!o.startsWith("#") || !Array.isArray(n))
      continue;
    const r = o.slice(1), s = n;
    if (!e.tags.some((a) => a[0] === r && s.some((i) => i === (a[1] ?? ""))))
      return !1;
  }
  return !0;
}
const Xa = "Not waited for: it didn't answer a moment ago.";
class G {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new Ht(n, o));
  }
  /** The relays waited for this time, and the ones not: those that failed a moment ago, unless that is every one. */
  split() {
    const t = [...this.connections.entries()], o = t.filter(([n]) => this.notWaitedFor(n));
    return o.length === t.length ? { waited: t, skipped: [] } : { waited: t.filter(([n]) => !this.notWaitedFor(n)), skipped: o };
  }
  /** A record sent to a relay not waited for: it has the copy when it comes back, and nothing waits on it. */
  sendUnwaited(t, o, n) {
    for (const [r, s] of t)
      s.publish(o, n).then((a) => this.heard(r, !0), () => this.heard(r, !1));
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: Xa } }));
  }
  get relayUrls() {
    return [...this.connections.keys()];
  }
  /** Queries every configured relay and waits for a quorum of responses (or all timeouts) before returning (§16.2). */
  async queryQuorum(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), a = [...await Promise.all(n.map(async ([c, d]) => {
      try {
        const y = await d.queryOnce(t, o);
        return this.heard(c, !0), { relayUrl: c, events: y, responded: !0 };
      } catch (y) {
        return this.heard(c, !1), { relayUrl: c, events: [], responded: !1, error: y.message };
      }
    })), ...r.map(([c]) => ({ relayUrl: c, events: [], responded: !1, error: Xa }))], i = a.filter((c) => c.responded).length, u = a.length;
    return {
      outcomes: a,
      quorumMet: i >= Math.ceil(u / 2),
      respondedCount: i,
      totalCount: u
    };
  }
  /** Publishes an event to every configured relay, best-effort (§15.6, §24.4). */
  async publishAll(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), s = this.sendUnwaited(r, t, o);
    return [...await Promise.all(n.map(async ([i, u]) => {
      try {
        const c = await u.publish(t, o);
        return this.heard(i, !c.message.startsWith("timeout")), { relayUrl: i, result: c };
      } catch (c) {
        return this.heard(i, !1), { relayUrl: i, result: { ok: !1, message: c.message } };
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
    const { waited: s, skipped: a } = this.split(), i = this.sendUnwaited(a, t, o);
    return new Promise((u) => {
      const c = /* @__PURE__ */ new Map();
      let d = 0, y = null, f = !1;
      const w = () => {
        f || (f = !0, y && clearTimeout(y), u([...s.map(([p]) => c.get(p) ?? { relayUrl: p, result: { ok: !1, message: "Not waited for." } }), ...i]));
      };
      if (s.length === 0)
        return w();
      for (const [p, g] of s)
        g.publish(t, o).then((v) => (this.heard(p, !v.message.startsWith("timeout")), { relayUrl: p, result: v }), (v) => (this.heard(p, !1), { relayUrl: p, result: { ok: !1, message: v.message } })).then((v) => {
          if (!f) {
            if (c.set(p, v), v.result.ok && d++, c.size === s.length)
              return w();
            d >= Math.min(n, s.length) && !y && (y = setTimeout(w, r));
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
const In = null, kc = [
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
], Ec = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], hf = [], wf = /^[0-9a-f]{64}$/u, pf = 64;
function fo(e) {
  return Array.isArray(e) && e.length <= pf && e.every((t) => typeof t == "string" && Dn(t)) && new Set(e).size === e.length;
}
function $r(e, t = In, o = -1) {
  if (!t || !wf.test(t) || /^0{64}$/u.test(t) || !D(e) || e.pubkey !== t || e.kind !== ce || rt(e, "d") !== yc)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= o || !fo(r.vaultRelays) || !fo(r.discoveryRelays) || r.deprecated !== void 0 && !fo(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function gf(e) {
  return Math.max(0, e - 1);
}
function Za(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), a = [...new Set(n)].filter((i) => !r.has(i) && !s.has(i)).slice(0, gf(e.length));
  return [...e, ...a];
}
async function vf(e, t = In, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new G([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [ce], authors: [t], "#d": [yc], limit: 3 }, n)).outcomes.flatMap((u) => u.events);
  } finally {
    r.closeAll();
  }
  let a = null;
  for (const i of s) {
    const u = $r(i, t, o);
    u && (!a || u.version > a.list.version) && (a = { event: i, list: u });
  }
  return a;
}
const Sc = "bitlogin:bootstrap-relays:v1";
async function _c(e, t = In) {
  if (!t)
    return null;
  try {
    const o = await e.get(Sc);
    return o ? $r(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function ir(e) {
  return {
    vaultRelays: Za(kc, e, "vault"),
    discoveryRelays: Za(Ec, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function mf(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? In : t.maintainerPubkeyHex, n = await _c(e, o);
  if (!o)
    return ir(null);
  const r = ir(n), s = n?.version ?? -1;
  try {
    let a = await vf(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!a) {
      const i = await bf(t.httpsFallbackUrls ?? hf, o, s), u = i ? $r(i, o, s) : null;
      i && u && (a = { event: i, list: u });
    }
    return a ? (await e.set(Sc, JSON.stringify(a.event)), ir(a.list)) : r;
  } catch {
    return r;
  }
}
async function bf(e, t = In, o = -1) {
  if (!t)
    return null;
  for (const n of e)
    try {
      if (new URL(n).protocol !== "https:")
        continue;
      const r = await fetch(n);
      if (!r.ok || Number(r.headers.get("content-length") ?? 0) > 1e6)
        continue;
      const a = await r.text();
      if (a.length > 1e6)
        continue;
      const i = JSON.parse(a);
      if (D(i) && $r(i, t, o))
        return i;
    } catch {
    }
  return null;
}
function b(...e) {
  for (const t of e)
    t && t.fill(0);
}
const Ns = /^[0-9a-f]{64}$/u, kf = 8, Ef = 4096, Sf = 256, _f = 512;
class bt extends Error {
  name = "BunkerUriParseError";
}
class Pf extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class Kf extends Error {
  name = "Nip46ErrorResponse";
}
function Af(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function Rf(e) {
  if (e.length > Ef)
    throw new bt("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new bt("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new bt("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!Ns.test(o))
    throw new bt("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= _f))
  ].slice(0, kf);
  if (n.length === 0)
    throw new bt("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > Sf)
    throw new bt("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function Tf(e) {
  if (!Ns.test(e.clientPubkey))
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
const Of = 12e4;
class ei {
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
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = P(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = dt(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? Of, this.conns = t.pointer.relayUrls.map((o) => new Ht(o, { authPrivateKey: t.clientSecretKey }));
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
        kinds: [or],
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
      o = JSON.parse(ms(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = Af(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new Kf(o.error));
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
    const n = ut(be(8)), r = Oo(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], a = ke({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: or,
      tags: s,
      content: r
    }, this.clientSecretKey), i = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new Pf(t, this.requestTimeoutMs));
      }, this.requestTimeoutMs);
      this.pending.set(n, { resolve: d, reject: y, timer: f, authUrlSeen: !1 });
    });
    if (i.catch(() => {
    }), !(await Promise.allSettled(this.conns.map((d) => d.publish(a)))).some((d) => d.status === "fulfilled" && d.value.ok)) {
      const d = this.pending.get(n);
      throw d && (this.pending.delete(n), clearTimeout(d.timer)), new Error("No relay accepted the request to the signer.");
    }
    return i;
  }
  /** bunker:// flow: announce ourselves; any non-error answer is acceptance. */
  async connect() {
    await this.rpc("connect", [this.pointer.signerPubkey, this.pointer.secret ?? ""]);
  }
  async getUserPublicKey() {
    const t = (await this.rpc("get_public_key", [])).trim().toLowerCase();
    if (!Ns.test(t))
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
    if (!D(r))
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
      const t = ut(be(8)), o = Oo(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return ke({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: or,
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
    this.pending.clear(), b(this.clientSecretKey), b(this.conversationKey);
  }
}
async function Nf(e) {
  const t = P(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new Ht(s, { authPrivateKey: e.clientSecretKey })), r = () => {
    for (const s of n)
      s.close();
  };
  return new Promise((s, a) => {
    let i = !1;
    const u = () => c(new Error("The signer-connection attempt was cancelled.")), c = (w) => {
      i || (i = !0, clearTimeout(d), e.signal?.removeEventListener("abort", u), r(), w instanceof Error ? a(w) : s(w));
    }, d = setTimeout(() => c(new Error(`No signer connected within ${Math.round(o / 1e3)}s. Scan or paste the connection code in your signer app, then try again.`)), o);
    if (e.signal?.aborted) {
      u();
      return;
    }
    e.signal?.addEventListener("abort", u, { once: !0 });
    const y = { kinds: [or], "#p": [t] }, f = (w) => {
      let p, g = null;
      try {
        g = dt(e.clientSecretKey, w.pubkey), p = JSON.parse(ms(g, w.content));
      } catch {
        return;
      } finally {
        g && b(g);
      }
      p.result === e.secret && c({ signerPubkey: w.pubkey });
    };
    Promise.allSettled(n.map((w) => w.subscribeLive(y, f))).then((w) => {
      w.some((p) => p.status === "fulfilled") || c(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
function Cs() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function Pc(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return Cs().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function Kc(e, t, o) {
  const n = _u(), r = await Pc(e), s = await Cs().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function Ac(e, t, o, n) {
  const r = await Pc(e);
  try {
    const s = await Cs().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const Rc = `abandon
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
function Cf(e, t, o, n) {
  Au(e);
  const r = Ru({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: a, asyncTick: i } = r;
  if (so(s), so(a), so(i), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const u = ma(t), c = ma(o), d = new Uint8Array(a), y = Zi.create(e, u), f = y._cloneInto().update(c);
  return { c: s, dkLen: a, asyncTick: i, DK: d, PRF: y, PRFSalt: f };
}
function Df(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), Tu(r), o;
}
async function Mf(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: a, DK: i, PRF: u, PRFSalt: c } = Cf(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = Pu(y), w = new Uint8Array(u.outputLen);
  for (let p = 1, g = 0; g < s; p++, g += u.outputLen) {
    const v = i.subarray(g, g + u.outputLen);
    f.setInt32(0, p, !1), (d = c._cloneInto(d)).update(y).digestInto(w), v.set(w.subarray(0, v.length)), await Ku(r - 1, a, () => {
      u._cloneInto(d).update(w).digestInto(w);
      for (let m = 0; m < v.length; m++)
        v[m] ^= w[m];
    });
  }
  return Df(u, c, i, d, w);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const If = (e) => e[0] === "あいこくしん";
function Tc(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function Oc(e) {
  const t = Tc(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function Nc(e) {
  Nu(e, 16, 20, 24, 28, 32);
}
const Lf = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([bs(e)[0] >> t << t]);
};
function Cc(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), Fn.chain(Fn.checksum(1, Lf), Fn.radix2(11, !0), Fn.alphabet(e));
}
function xf(e, t) {
  const { words: o } = Oc(e), n = Cc(t).decode(o);
  return Nc(n), n;
}
function Uf(e, t) {
  return Nc(e), Cc(t).encode(e).join(If(t) ? "　" : " ");
}
function $f(e, t) {
  try {
    xf(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const Bf = (e) => Tc("mnemonic" + e);
function Gf(e, t = "") {
  return Mf(Ou, Oc(e).nfkd, Bf(t), { c: 2048, dkLen: 64 });
}
function Dc(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return Uf(e, Rc);
}
function Ln(e) {
  try {
    return $f(kr(e), Rc);
  } catch {
    return !1;
  }
}
function kr(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function Br(e) {
  return Gf(kr(e), "");
}
const cr = [1024, 2048, 4096], lt = 4;
function Vf(e) {
  const t = lt + e.length, o = cr.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${cr[cr.length - 1]} bytes minus ${lt}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, lt), n;
}
function Ff(e) {
  if (!cr.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - lt)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(lt, lt + o), r = e.slice(lt + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function qf(e) {
  const t = Cu(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function Wf(e) {
  return Ee(qf(e));
}
const nt = 16, Jf = 283;
function jf(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function Ds(e) {
  return e << 1 ^ Jf & -(e >> 7);
}
function Ot(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = Ds(e);
  return o;
}
const Vo = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= Ds(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return bn(e), t;
})(), Hf = /* @__PURE__ */ Vo.map((e, t) => Vo.indexOf(t)), Yf = (e) => e << 24 | e >>> 8, ho = (e) => e << 8 | e >>> 24;
function Mc(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((c, d) => t(e[d])), n = o.map(ho), r = n.map(ho), s = r.map(ho), a = new Uint32Array(256 * 256), i = new Uint32Array(256 * 256), u = new Uint16Array(256 * 256);
  for (let c = 0; c < 256; c++)
    for (let d = 0; d < 256; d++) {
      const y = c * 256 + d;
      a[y] = o[c] ^ n[d], i[y] = r[c] ^ s[d], u[y] = e[c] << 8 | e[d];
    }
  return { sbox: e, sbox2: u, T0: o, T1: n, T2: r, T3: s, T01: a, T23: i };
}
const Ms = /* @__PURE__ */ Mc(Vo, (e) => Ot(e, 3) << 24 | e << 16 | e << 8 | Ot(e, 2)), Ic = /* @__PURE__ */ Mc(Hf, (e) => Ot(e, 11) << 24 | Ot(e, 13) << 16 | Ot(e, 9) << 8 | Ot(e, 14)), Qf = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = Ds(o))
    e[t] = o;
  return e;
})();
function Lc(e) {
  ks(e);
  const t = e.length;
  jf(e);
  const { sbox2: o } = Ms, n = [];
  (!yn || !fn(e)) && n.push(e = hn(e));
  const r = He(Qe(e)), s = r.length, a = (u) => Me(o, u, u, u, u), i = new Uint32Array(t + 28);
  i.set(r);
  for (let u = s; u < i.length; u++) {
    let c = i[u - 1];
    u % s === 0 ? c = a(Yf(c)) ^ Qf[u / s - 1] : s > 6 && u % s === 4 && (c = a(c)), i[u] = i[u - s] ^ c;
  }
  return bn(...n), i;
}
function zf(e) {
  const t = Lc(e), o = t.slice(), n = t.length, { sbox2: r } = Ms, { T0: s, T1: a, T2: i, T3: u } = Ic;
  for (let c = 0; c < n; c += 4)
    for (let d = 0; d < 4; d++)
      o[c + d] = t[n - c - 4 + d];
  bn(t);
  for (let c = 4; c < n - 4; c++) {
    const d = o[c], y = Me(r, d, d, d, d);
    o[c] = s[y & 255] ^ a[y >>> 8 & 255] ^ i[y >>> 16 & 255] ^ u[y >>> 24];
  }
  return o;
}
function ze(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function Me(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function ti(e, t, o, n, r) {
  const { sbox2: s, T01: a, T23: i } = Ms;
  let u = 0;
  t ^= e[u++], o ^= e[u++], n ^= e[u++], r ^= e[u++];
  const c = e.length / 4 - 2;
  for (let p = 0; p < c; p++) {
    const g = e[u++] ^ ze(a, i, t, o, n, r), v = e[u++] ^ ze(a, i, o, n, r, t), m = e[u++] ^ ze(a, i, n, r, t, o), E = e[u++] ^ ze(a, i, r, t, o, n);
    t = g, o = v, n = m, r = E;
  }
  const d = e[u++] ^ Me(s, t, o, n, r), y = e[u++] ^ Me(s, o, n, r, t), f = e[u++] ^ Me(s, n, r, t, o), w = e[u++] ^ Me(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: w };
}
function Xf(e, t, o, n, r) {
  const { sbox2: s, T01: a, T23: i } = Ic;
  let u = 0;
  t ^= e[u++], o ^= e[u++], n ^= e[u++], r ^= e[u++];
  const c = e.length / 4 - 2;
  for (let p = 0; p < c; p++) {
    const g = e[u++] ^ ze(a, i, t, r, n, o), v = e[u++] ^ ze(a, i, o, t, r, n), m = e[u++] ^ ze(a, i, n, o, t, r), E = e[u++] ^ ze(a, i, r, n, o, t);
    t = g, o = v, n = m, r = E;
  }
  const d = e[u++] ^ Me(s, t, r, n, o), y = e[u++] ^ Me(s, o, t, r, n), f = e[u++] ^ Me(s, n, o, t, r), w = e[u++] ^ Me(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: w };
}
function Zf(e) {
  if (ks(e), e.length % nt !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + nt);
}
function eh(e, t, o) {
  ks(e);
  let n = e.length;
  const r = n % nt;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let i = nt - r;
    i || (i = nt), n = n + i;
  }
  o = ec(n, o), tc(e, o), (!yn || !fn(e)) && (e = hn(e));
  const s = Qe(e);
  He(s);
  const a = Qe(o);
  return { b: s, o: a, out: o };
}
function th(e, t) {
  if (!t)
    return e;
  const o = e.length;
  if (o === 0)
    throw new Error("aes/pkcs7: empty ciphertext not allowed");
  const n = e[o - 1];
  let r = 1;
  r &= n - 1 >>> 31 ^ 1, r &= 16 - n >>> 31 ^ 1;
  for (let s = 0; s < 16; s++) {
    const a = s - n >>> 31, i = (e[o - 1 - s] ^ n) === 0 ? 1 : 0;
    r &= i | a ^ 1;
  }
  if (!r)
    throw new Error("aes/pkcs7: wrong padding");
  return e.subarray(0, o - n);
}
function nh(e) {
  const t = new Uint8Array(16), o = Qe(t);
  t.set(e);
  const n = nt - e.length;
  for (let r = nt - n; r < nt; r++)
    t[r] = n;
  return o;
}
const xc = /* @__PURE__ */ Du({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, a) {
      const i = Lc(t), { b: u, o: c, out: d } = eh(s, r, a);
      let y = o;
      const f = [i];
      (!yn || !fn(y)) && f.push(y = hn(y));
      const w = Qe(y);
      He(w);
      let p = w[0], g = w[1], v = w[2], m = w[3], E = 0;
      for (; E + 4 <= u.length; )
        p ^= u[E + 0], g ^= u[E + 1], v ^= u[E + 2], m ^= u[E + 3], { s0: p, s1: g, s2: v, s3: m } = ti(i, p, g, v, m), c[E++] = p, c[E++] = g, c[E++] = v, c[E++] = m;
      if (r) {
        const S = nh(s.subarray(E * 4));
        He(S), p ^= S[0], g ^= S[1], v ^= S[2], m ^= S[3], { s0: p, s1: g, s2: v, s3: m } = ti(i, p, g, v, m), c[E++] = p, c[E++] = g, c[E++] = v, c[E++] = m;
      }
      return He(c), bn(...f), d;
    },
    decrypt(s, a) {
      Zf(s);
      const i = zf(t);
      let u = o;
      const c = [i];
      (!yn || !fn(u)) && c.push(u = hn(u));
      const d = Qe(u);
      He(d), a = ec(s.length, a), tc(s, a), (!yn || !fn(s)) && c.push(s = hn(s));
      const y = Qe(s), f = Qe(a);
      He(y);
      let w = d[0], p = d[1], g = d[2], v = d[3];
      for (let m = 0; m + 4 <= y.length; ) {
        const E = w, S = p, k = g, T = v;
        w = y[m + 0], p = y[m + 1], g = y[m + 2], v = y[m + 3];
        const { s0: N, s1: M, s2: L, s3: $ } = Xf(i, w, p, g, v);
        f[m++] = N ^ E, f[m++] = M ^ S, f[m++] = L ^ k, f[m++] = $ ^ T;
      }
      return He(f), bn(...c), th(a, r);
    }
  };
});
function Uc(e, t) {
  const o = Mr(new Uint8Array([2]), pr(t));
  return Mu.getSharedSecret(e, o, !0).slice(1, 33);
}
function rh(e, t, o) {
  return oh(e, t, o, be(16));
}
function oh(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = Uc(e, t), s = xc(r, n).encrypt(Ee(o));
  return `${wr.encode(s)}?iv=${wr.encode(n)}`;
}
function sh(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = wr.decode(o.slice(0, n)), s = wr.decode(o.slice(n + 4)), a = Uc(e, t), i = xc(a, s).decrypt(r);
  return Es(i);
}
class ft extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class ni extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class Ue extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class $c extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class Xe extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class Bc extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function ah(e) {
  return bs(Mr(Ee("bitlogin/password-salt/v1"), new Uint8Array([0]), Ee(e))).slice(0, 16);
}
async function Kn(e, t) {
  const o = ah(t), n = ry(e), r = await oy(n, o), s = Jt(wt("bitlogin/password-root/v1"), r), a = Ir(s, "bitlogin/password-locator-signing/v1"), i = pt(s, "bitlogin/password-capsule-encryption/v1", 32);
  return b(n, r, s), { locatorPrivateKey: a.scalar, capsuleKey: i };
}
function Gr(e) {
  const t = Jt(wt("bitlogin/recovery-root/v1"), e), o = Ir(t, "bitlogin/everyday-identity/v1");
  return b(t), o.scalar;
}
function Is(e) {
  const t = Jt(wt("bitlogin/recovery-root/v1"), e), o = Ir(t, "bitlogin/recovery-signing/v1"), n = pt(t, "bitlogin/recovery-capsule-encryption/v1", 32);
  return b(t), { recoveryPrivateKey: o.scalar, capsuleKey: n };
}
function An(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const ih = { generation: -1, recoveryGeneration: -1 };
function Ls(e) {
  return `bitlogin:hwm:${e}`;
}
async function xs(e, t) {
  const o = await e.get(Ls(t));
  return o ? JSON.parse(o) : ih;
}
async function Gc(e, t, o) {
  const n = await xs(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(Ls(t), JSON.stringify(r)), r;
}
async function ch(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(Ls(t), JSON.stringify(o));
}
function lh(e, t, o) {
  return ke({ pubkey: P(e), created_at: o, kind: mr, tags: [], content: JSON.stringify(t) }, e);
}
function uh(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return ke({ pubkey: P(e), created_at: o, kind: Pn, tags: n, content: "" }, e);
}
function dh(e, t, o) {
  return ke({
    pubkey: P(e),
    created_at: o,
    kind: As,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function yh(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function fh(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function hh(e) {
  const t = P(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new G(n), [s, a, i] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [mr] }),
    r.queryQuorum({ authors: [t], kinds: [Pn] }),
    r.queryQuorum({ authors: [t], kinds: [As] })
  ]);
  r.closeAll();
  const u = s.outcomes.some((v) => v.events.length > 0), c = a.outcomes.some((v) => v.events.length > 0), d = i.outcomes.some((v) => v.events.length > 0), y = new G(n);
  let f = null, w = null, p = null;
  const g = [];
  if (!u && (e.name || e.about || e.picture)) {
    const v = lh(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    g.push(y.publishAll(v).then((m) => void (f = m)));
  }
  if (!c) {
    const v = uh(e.everydayPrivateKey, e.generalRelays.map((m) => ({ url: m, read: !0, write: !0 })), o);
    g.push(y.publishAll(v).then((m) => void (w = m)));
  }
  if (!d) {
    const v = dh(e.everydayPrivateKey, e.dmRelays, o);
    g.push(y.publishAll(v).then((m) => void (p = m)));
  }
  return await Promise.all(g), y.closeAll(), {
    profilePublished: f !== null && ie(f) > 0,
    relayListAcknowledgedCount: w !== null ? ie(w) : 0,
    dmRelayListAcknowledgedCount: p !== null ? ie(p) : 0,
    profileSkippedExisting: u,
    relayListSkippedExisting: c,
    dmRelayListSkippedExisting: d
  };
}
async function ht(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = await e.publishAll(t, o.timeoutMs), a = ie(s), u = (await e.queryQuorum({ kinds: [ce], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((c) => c.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: a,
    readbackVerifiedCount: u,
    success: a >= n && u >= r
  };
}
function Vc(e) {
  return Ee(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function Fc(e) {
  return Ee(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function Us(e, t, o) {
  const n = Wf(e), r = Vf(n), s = await Kc(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: te(s.nonce),
    ciphertext: te(s.ciphertext)
  };
}
async function $s(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = ue(e.nonce), r = ue(e.ciphertext), s = await Ac(t, n, r, o), a = Ff(s);
  return JSON.parse(Es(a));
}
class Bs extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const wh = 1e6, ph = /^[0-9a-f]{64}$/u;
function H(e, t) {
  if (!e)
    throw new Bs(t);
}
function Er(e) {
  return typeof e == "string" && ph.test(e);
}
function qc(e) {
  H(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    H(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), H(Dn(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function Wc(e) {
  H(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = ue(e);
  } catch {
    throw new Bs("account_id is not valid base64url (§12.4.2).");
  }
  H(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function Jc(e, t) {
  H(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = ue(e);
  H(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), H(Ss(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), H(Er(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = P(o);
  H(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function Sr(e, t) {
  H(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = ue(t);
  } catch {
    throw new Bs(`${e} is not valid base64url (§CV5.2).`);
  }
  H(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function gh(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (H(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), Sr("connection_vault_root", t), Sr("vault_sudo_key", o));
}
function vh(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (H(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), Sr("connection_vault_root", t), o !== void 0 && Sr("vault_sudo_key", o));
}
function jc(e, t) {
  H(Number.isInteger(e) && e >= 0 && e <= wh, `${t} is out of supported bounds (§12.4.8).`);
}
function mh(e) {
  H(e.schema === xr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Wc(e.account_id), jc(e.generation, "generation"), Jc(e.operational_private_key, e.operational_public_key), H(Er(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), qc(e.vault_relay_hints), vh(e);
  const t = e.recovery_capsule_event;
  H(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), H(D(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), H(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function bh(e) {
  H(e.schema === Lr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Wc(e.account_id), jc(e.recovery_generation, "recovery_generation"), H(e.previous_recovery_event_id === null || Er(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), Jc(e.operational_private_key, e.operational_public_key), H(Er(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), qc(e.vault_relay_hints), gh(e);
}
function kh(e) {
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
async function Gs(e) {
  const t = P(e.locatorPrivateKey), o = await Us(e.payload, e.capsuleKey, Vc(t));
  return ke({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ce,
    tags: [["d", jt]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function Eh(e) {
  const t = P(e.oldLocatorPrivateKey);
  return ke({
    pubkey: t,
    created_at: e.createdAt,
    kind: ce,
    tags: [["d", jt]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function Sh(e, t) {
  if (!D(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await $s(o, t, Vc(e.pubkey));
  return mh(n), n;
}
async function Vs(e) {
  const t = P(e.recoveryPrivateKey), o = await Us(e.payload, e.capsuleKey, Fc(t));
  return ke({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ce,
    tags: [["d", Mn]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function Hc(e, t) {
  if (!D(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await $s(o, t, Fc(e.pubkey));
  return bh(n), n;
}
function _h(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function wo(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === ce && rt(r, "d") === o && D(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function Yc(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [ce], authors: [t], "#d": [o], limit: 5 }, r), a = s.outcomes.flatMap((f) => f.events), i = wo(a, t, o), u = [];
  for (const f of i)
    try {
      const w = await n(f);
      u.push({ event: f, payload: w });
    } catch (w) {
      u.push({ event: f, payload: null, error: w.message });
    }
  const c = u.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: wo(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: u,
    best: c,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: _h(f), held: wo(f.events, t, o).length }))
  };
}
async function Ut(e, t, o, n = 8e3) {
  return Yc(e, t, jt, (r) => Sh(r, o), n);
}
async function Fo(e, t, o, n = 8e3) {
  return Yc(e, t, Mn, (r) => Hc(r, o), n);
}
function Ph(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : kh(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const Kh = 5e3;
async function Qc(e, t, o, n = Kh) {
  const r = [...new Set(t)], s = await e(r, o);
  if (s.best || s.candidates.length > 0)
    return s;
  const a = s.relays.filter((d) => d.state === "slow").map((d) => d.relayUrl);
  let i = s, u = 0;
  if (a.length > 0) {
    const d = await e(a, n);
    if (d.best || d.candidates.length > 0)
      return { ...d, quorumMet: !0, respondedCount: s.respondedCount + d.respondedCount, totalCount: s.totalCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
    u = d.relays.filter((y) => y.state !== "answered").length, i = { ...s, respondedCount: s.respondedCount + d.respondedCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
  }
  if (u > 0)
    throw new ni("slow");
  const c = i.relays.filter((d) => d.state !== "answered").length;
  if (c > 0)
    throw new ni("unreached", c);
  return { ...i, quorumMet: !0 };
}
async function Ah(e, t, o) {
  const n = rt(t, "d") ?? "", r = new G(e);
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), a = [], i = /* @__PURE__ */ new Map();
    for (const u of s.outcomes) {
      const c = u.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && rt(d, "d") === n);
      u.responded ? c.some((d) => d.id !== t.id) ? i.set(u.relayUrl, "held back: it holds another record at this address") : a.push(u.relayUrl) : i.set(u.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: a, heldBack: i };
  } finally {
    r.closeAll();
  }
}
async function ri(e) {
  const t = [...new Set(e.relayUrls)], o = async (c, d = t) => {
    if (d.length === 0)
      return /* @__PURE__ */ new Map();
    const y = new G(d);
    try {
      const f = await y.publishAll(c, e.timeoutMs);
      return new Map(f.map((w) => [
        w.relayUrl,
        { ok: w.result.ok, message: w.result.message ?? "" }
      ]));
    } finally {
      y.closeAll();
    }
  }, n = await Ah(t, e.credentialEvent, e.timeoutMs), [r, s] = await Promise.all([
    o(e.credentialEvent, n.ok),
    o(e.recoveryEvent)
  ]), a = new Map(r);
  for (const [c, d] of n.heldBack)
    a.set(c, { ok: !1, message: d });
  const i = { ok: !1, message: "no reply" }, u = t.map((c) => ({
    relayUrl: c,
    credential: a.get(c) ?? i,
    recovery: s.get(c) ?? i
  }));
  return {
    credentialAcknowledgedCount: u.filter((c) => c.credential.ok).length,
    recoveryAcknowledgedCount: u.filter((c) => c.recovery.ok).length,
    relaysTried: u.length,
    relays: u
  };
}
function Rh(e) {
  const t = rt(e, "d");
  if (e.kind !== ce || t === void 0 || !D(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function Th(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === ce && rt(s, "d") === o.dTag && D(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function oi(e, t, o) {
  const n = Rh(t), r = new G(e);
  try {
    const s = await r.queryQuorum({
      kinds: [ce],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((a) => [
      a.relayUrl,
      a.responded ? { status: Th(a.events, t, n) } : { status: "unreachable", error: a.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function Oh(e) {
  const t = [...new Set(e.relayUrls)], [o, n] = await Promise.all([
    oi(t, e.credentialEvent, e.timeoutMs),
    oi(t, e.recoveryEvent, e.timeoutMs)
  ]), r = t.map((s) => {
    const a = o.get(s) ?? { status: "unreachable" }, i = n.get(s) ?? { status: "unreachable" }, u = a.error ?? i.error;
    return {
      relayUrl: s,
      credential: a.status,
      recovery: i.status,
      ...u ? { error: u } : {}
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
const Fs = sy.id, $t = "aes-256-gcm-v1", Bt = "bitlogin-bip39-hkdf-v1", zc = "bitlogin-recovery-hkdf-v1", Nh = 4, Ch = 64;
function Gt(e) {
  return [...new Set(e)].filter((t) => t.length <= Ch).slice(0, Nh);
}
function Vt(e) {
  return e ? { everyday_derivation: zc } : {};
}
function Xc(e) {
  return e.protocol?.everyday_derivation === zc;
}
const Dh = 5e3;
async function qs(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((s) => s.state === "answered").map((s) => s.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = o.relays.filter((s) => s.state === "slow").map((s) => s.relayUrl);
  if (r.length > 0) {
    const s = await e.read(r, e.slowWaitMs ?? Dh);
    if (s.candidates.length > 0)
      return { state: "taken", result: s, answeredUrls: [...n, ...s.relays.filter((a) => a.state === "answered").map((a) => a.relayUrl)] };
    if (s.relays.some((a) => a.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const Ws = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function Zc(e) {
  const t = Ur(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await Kn(e.password, t);
  try {
    const s = P(n), a = await qs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (E, S) => {
        const k = new G(E, { authPrivateKey: n });
        try {
          return await Ut(k, s, r, S);
        } finally {
          k.closeAll();
        }
      }
    });
    if (a.state === "taken")
      throw new $c();
    if (a.state === "unchecked")
      throw new Ue(`Couldn't check that this login name and password are free: ${Ws[a.why]}. Nothing was registered. Try again in a moment.`);
    const i = a.writeUrls, u = e.everydayPrivateKey !== void 0;
    if (u && !Ss(e.everydayPrivateKey))
      throw new Ue("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (u || !Ln(kr(e.recoveryPhrase))))
      throw new Ue("That recovery phrase can't make this account.");
    const c = e.recoveryPhrase !== void 0 ? kr(e.recoveryPhrase) : Dc(zi()), d = await Br(c);
    let y, f, w;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = Is(d)), w = u ? e.everydayPrivateKey : Gr(d);
    } finally {
      b(d);
    }
    const p = !u, g = be(32), v = be(32);
    let m = !1;
    try {
      const E = P(y), S = P(w), k = te(Xi()), T = {
        schema: Lr,
        account_id: k,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: te(w),
        operational_public_key: S,
        recovery_public_key: E,
        connection_vault_root: te(g),
        vault_sudo_key: te(v),
        created_at: o,
        vault_relay_hints: Gt(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: $t,
          recovery_derivation: Bt,
          ...Vt(p)
        }
      }, N = await Vs({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: T
      }), M = new G(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let L;
      try {
        L = await ht(M, N, {
          dTag: Mn,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        M.closeAll();
      }
      if (!L.success)
        throw new Ue("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const $ = {
        schema: xr,
        account_id: k,
        generation: 0,
        operational_private_key: te(w),
        operational_public_key: S,
        recovery_public_key: E,
        recovery_capsule_event: N,
        connection_vault_root: te(g),
        created_at: o,
        vault_relay_hints: Gt(e.vaultRelayUrls),
        protocol: {
          password_kdf: Fs,
          capsule_encryption: $t,
          recovery_derivation: Bt,
          ...Vt(p)
        }
      }, C = await Gs({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: $
      }), x = new G(i, {
        authPrivateKey: n
      });
      let le;
      try {
        le = await ht(x, C, {
          dTag: jt,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        x.closeAll();
      }
      if (!le.success)
        throw new Ue("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return m = !0, {
        normalizedLoginName: t,
        recoveryPhrase: c,
        everydayPrivateKey: w,
        everydayPublicKey: S,
        recoveryPublicKey: E,
        locatorPublicKey: s,
        accountId: k,
        imported: u,
        everydayKeyDerived: p,
        connectionVaultRoot: g,
        vaultSudoKey: v,
        credentialEvent: C,
        recoveryEvent: N,
        credentialPublish: le,
        recoveryPublish: L
      };
    } finally {
      b(y, f), m || (u || b(w), b(g, v));
    }
  } finally {
    b(n, r);
  }
}
async function Mh(e) {
  const { nsecOrHex: t, ...o } = e, n = el(t);
  return Zc({ ...o, everydayPrivateKey: n });
}
function el(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = Iu(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = pr(t.toLowerCase());
  else
    throw new Ue("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!Ss(o))
    throw new Ue("The provided key is not a valid secp256k1 private key.");
  return o;
}
class Js {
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
async function Ih(e) {
  const t = Ur(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await Kn(e.password, t), r = P(o), s = new G(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const a = await Qc(async (w, p) => {
      if (w.length === e.vaultRelayUrls.length)
        return Ut(s, r, n, p);
      const g = new G(w, { authPrivateKey: o });
      try {
        return await Ut(g, r, n, p);
      } finally {
        g.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!a.quorumMet)
      throw new ft("quorum-not-met");
    if (!a.best)
      throw new ft(a.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const i = a.best.payload, u = e.store ?? new Js(), c = await xs(u, i.operational_public_key), d = i.generation < c.generation;
    if (d && !e.acknowledgeRollback)
      throw new Bc(c.generation, i.generation);
    const y = d ? `This device previously saw credential generation ${c.generation}, but the accepted capsule is generation ${i.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await Gc(u, i.operational_public_key, {
      generation: i.generation
    });
    const f = a.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: ue(i.operational_private_key),
      everydayPublicKey: i.operational_public_key,
      recoveryPublicKey: i.recovery_public_key,
      accountId: i.account_id,
      generation: i.generation,
      everydayKeyDerived: Xc(i),
      credentialEvent: a.best.event,
      recoveryCapsuleEvent: i.recovery_capsule_event,
      connectionVaultRoot: i.connection_vault_root ? ue(i.connection_vault_root) : void 0,
      rollbackWarning: y,
      relayDisagreementWarning: f
    };
  } finally {
    s.closeAll();
  }
}
function si(e) {
  return e.filter((t) => D(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function Lh(e) {
  if (!Ln(e.phrase))
    throw new Xe("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Br(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = Is(t), r = Gr(t), s = P(r);
  b(t, r);
  const a = P(o), i = new G(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let u;
  try {
    const g = async (v, m) => {
      if (v.length === e.vaultRelayUrls.length)
        return Fo(i, a, n, m);
      const E = new G(v, { authPrivateKey: o });
      try {
        return await Fo(E, a, n, m);
      } finally {
        E.closeAll();
      }
    };
    u = e.offlineRecoveryCapsuleEvents?.length ? await g(e.vaultRelayUrls, e.timeoutMs) : await Qc(g, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    i.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const g = [];
    for (const S of e.offlineRecoveryCapsuleEvents)
      if (D(S))
        try {
          g.push({
            event: S,
            payload: await Hc(S, n)
          });
        } catch (k) {
          g.push({
            event: S,
            payload: null,
            error: k.message
          });
        }
    const v = /* @__PURE__ */ new Map();
    for (const S of [...u.candidates, ...g])
      v.set(S.event.id, S);
    const m = [...v.values()].sort((S, k) => k.event.created_at - S.event.created_at), E = m.find((S) => S.payload !== null) ?? null;
    u = {
      ...u,
      candidates: m,
      best: E,
      quorumMet: u.quorumMet || E !== null
    };
  }
  if (!u.quorumMet)
    throw new ft("quorum-not-met");
  if (!u.best)
    throw new ft(u.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const c = u.best.payload, d = Ph(u.candidates), y = ue(c.operational_private_key), f = c.operational_public_key, { generalRelays: w, dmRelays: p } = await tl(f, [...e.discoveryRelayUrls, ...c.vault_relay_hints], e.timeoutMs);
  return {
    everydayPrivateKey: y,
    everydayPublicKey: f,
    recoveryPrivateKey: o,
    recoveryPublicKey: a,
    recoveryCapsuleKey: n,
    accountId: c.account_id,
    currentRecoveryEvent: u.best.event,
    currentRecoveryPayload: c,
    generalRelays: w,
    dmRelays: p,
    chainWarning: d.consistent ? void 0 : d.warning,
    everydayKeyDerived: f === s
  };
}
async function tl(e, t, o) {
  const n = new G([...new Set(t)]);
  let r = [], s = [];
  try {
    const a = await n.queryQuorum({ kinds: [Pn], authors: [e], limit: 5 }, o), i = si(a.outcomes.flatMap((d) => d.events));
    i && (r = yh(i));
    const u = await n.queryQuorum({ kinds: [As], authors: [e], limit: 5 }, o), c = si(u.outcomes.flatMap((d) => d.events));
    c && (s = fh(c));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function nl(e) {
  if (!Ln(e))
    throw new Xe("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Br(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = Is(t), r = Gr(t);
    return {
      recoveryPrivateKey: o,
      recoveryPublicKey: P(o),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: P(r)
    };
  } finally {
    b(t);
  }
}
async function rl(e, t, o) {
  const n = new G(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await Fo(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new ft("quorum-not-met");
  if (r.best)
    throw new Xe("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function xh(e) {
  const t = await nl(e.phrase);
  try {
    await rl(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new G([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [mr, Pn],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && D(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === mr),
        relayListFound: r.some((s) => s.kind === Pn)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    b(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function Uh(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await nl(e.phrase);
  let n = !1;
  try {
    const r = await rl(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: Lr,
      account_id: te(Xi()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: te(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: te(be(32)),
      vault_sudo_key: te(be(32)),
      created_at: r === null ? t : An(r, t),
      vault_relay_hints: Gt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: $t,
        recovery_derivation: Bt,
        ...Vt(!0)
      }
    }, a = await Vs({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), i = new G(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let u;
    try {
      u = await ht(i, a, {
        dTag: Mn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      i.closeAll();
    }
    if (!u.success)
      throw new Xe("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: c, dmRelays: d } = await tl(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
    return n = !0, {
      everydayPrivateKey: o.everydayPrivateKey,
      everydayPublicKey: o.everydayPublicKey,
      recoveryPrivateKey: o.recoveryPrivateKey,
      recoveryPublicKey: o.recoveryPublicKey,
      recoveryCapsuleKey: o.capsuleKey,
      accountId: s.account_id,
      currentRecoveryEvent: a,
      currentRecoveryPayload: s,
      generalRelays: c,
      dmRelays: d,
      everydayKeyDerived: !0
    };
  } finally {
    n || b(o.recoveryPrivateKey, o.capsuleKey, o.everydayPrivateKey);
  }
}
async function $h(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Ur(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: a, capsuleKey: i } = await Kn(e.newPassword, o);
  try {
    const u = P(a), c = await qs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (k, T) => {
        const N = new G(k, { authPrivateKey: a });
        try {
          return await Ut(N, u, i, T);
        } finally {
          N.closeAll();
        }
      }
    });
    if (c.state === "unchecked")
      throw new Xe(`Couldn't check that this login name and password are free: ${Ws[c.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (c.state === "taken") {
      const k = c.result.best?.payload ?? null;
      if (!(k !== null && k.account_id === n.accountId && k.operational_public_key === n.everydayPublicKey && k.recovery_public_key === n.recoveryPublicKey && k.generation === 0 && k.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new Xe("Another account is already registered with that login name and password. Pick a different one.");
      d = c.answeredUrls;
    } else
      d = c.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: Lr,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: te(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: An(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: Gt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: $t,
        recovery_derivation: Bt,
        ...Vt(n.everydayKeyDerived)
      }
    }, w = await Vs({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), p = new G(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let g;
    try {
      g = await ht(p, w, {
        dTag: Mn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      p.closeAll();
    }
    if (!g.success)
      throw new Xe("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = w, n.currentRecoveryPayload = f;
    const v = {
      schema: xr,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: te(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: w,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: c.state === "taken" && c.result.best ? An(c.result.best.event.created_at, t) : t,
      vault_relay_hints: Gt(e.vaultRelayUrls),
      protocol: {
        password_kdf: Fs,
        capsule_encryption: $t,
        recovery_derivation: Bt,
        ...Vt(n.everydayKeyDerived)
      }
    }, m = await Gs({
      locatorPrivateKey: a,
      capsuleKey: i,
      payload: v
    }), E = new G(d, {
      authPrivateKey: a
    });
    let S;
    try {
      S = await ht(E, m, {
        dTag: jt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      E.closeAll();
    }
    if (!S.success)
      throw new Xe("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await ch(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: o,
      locatorPublicKey: u,
      credentialEvent: m,
      refreshedRecoveryEvent: w,
      credentialPublish: S,
      recoveryPublish: g
    };
  } finally {
    b(a, i);
  }
}
async function Bh(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Ur(e.loginName), n = await Kn(e.oldPassword, o), r = P(n.locatorPrivateKey), s = new G(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let a;
  try {
    a = await Ut(s, r, n.capsuleKey, e.timeoutMs);
  } finally {
    s.closeAll();
  }
  if (!a.quorumMet)
    throw new ft("quorum-not-met");
  if (!a.best)
    throw new ft(a.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const i = a.best.payload, u = a.best.event, c = e.store ?? new Js(), d = await xs(c, i.operational_public_key);
  if (i.generation < d.generation && !e.acknowledgeRollback)
    throw new Bc(d.generation, i.generation);
  const y = await Kn(e.newPassword, o), f = P(y.locatorPrivateKey), w = await qs({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async ($, C) => {
      const x = new G($, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await Ut(x, f, y.capsuleKey, C);
      } finally {
        x.closeAll();
      }
    }
  });
  if (w.state === "taken")
    throw new $c("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (w.state === "unchecked")
    throw new Ue(`Couldn't check that the new password is free under this login name: ${Ws[w.why]}. Your password wasn't changed. Try again in a moment.`);
  const p = w.writeUrls, g = i.generation + 1, v = {
    schema: xr,
    account_id: i.account_id,
    generation: g,
    operational_private_key: i.operational_private_key,
    operational_public_key: i.operational_public_key,
    recovery_public_key: i.recovery_public_key,
    recovery_capsule_event: i.recovery_capsule_event,
    // Carry only the session root. A legacy credential may contain the sudo
    // key, but rotation deliberately scrubs it; personal-tier access remains
    // phrase-gated through the recovery capsule.
    ...i.connection_vault_root !== void 0 ? { connection_vault_root: i.connection_vault_root } : {},
    created_at: t,
    vault_relay_hints: Gt(e.vaultRelayUrls),
    protocol: {
      password_kdf: Fs,
      capsule_encryption: $t,
      recovery_derivation: Bt,
      ...Vt(Xc(i))
    }
  }, m = await Gs({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: v
  }), E = new G(p, {
    authPrivateKey: y.locatorPrivateKey
  }), S = await ht(E, m, {
    dTag: jt,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (E.closeAll(), !S.success)
    throw new Ue("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const k = Eh({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: An(u.created_at, t)
  }), T = bc({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: u.id,
    deletedEventKind: ce,
    createdAt: t
  }), N = new G(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [M, L] = await Promise.all([
    N.publishAll(k, e.timeoutMs),
    N.publishAll(T, e.timeoutMs)
  ]);
  return N.closeAll(), await Gc(c, i.operational_public_key, {
    generation: g
  }), {
    normalizedLoginName: o,
    oldLocatorPublicKey: r,
    newLocatorPublicKey: f,
    newGeneration: g,
    recoveryPublicKey: i.recovery_public_key,
    recoveryCapsuleEvent: i.recovery_capsule_event,
    newCredentialEvent: m,
    tombstoneEvent: k,
    deletionRequestEvent: T,
    newCredentialPublish: S,
    tombstoneAcknowledgedCount: ie(M),
    deletionAcknowledgedCount: ie(L)
  };
}
const Gh = "bitlogin/connection-vault-root/v1", Vh = "bitlogin/connection-vault-signing/v1", Fh = "bitlogin/connection-record-encryption/v1", qh = "bitlogin/connection-vault-personal/v1", qo = "bitlogin:connection:";
function Wh(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Jt(wt(Gh), e);
}
function Yt(e) {
  return Ir(e, Vh).scalar;
}
function ol(e) {
  const t = Yt(e);
  try {
    return P(t);
  } finally {
    b(t);
  }
}
function Jh(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Jt(wt(qh), Mr(e, t));
}
function sl(e, t) {
  const o = Vr(t);
  return pt(e, Mr(Ee(Fh), new Uint8Array([0]), o), 32);
}
function jh() {
  return te(be(16));
}
function Vr(e) {
  const t = ue(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function al(e) {
  return Vr(e), `${qo}${e}`;
}
function il(e) {
  if (!e.startsWith(qo))
    return null;
  const t = e.slice(qo.length);
  try {
    return Vr(t), t;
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
    return this.assertAlive(), ke({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, o) {
    return this.assertAlive(), Oo(dt(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), ms(dt(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), rh(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), sh(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    b(this.privateKey), this.destroyed = !0;
  }
}
const cl = "bitlogin.connection.v1", ll = "bitlogin.connection.nwc.v1", ai = 120, Hh = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), Yh = /* @__PURE__ */ new Set(["connectable", "personal"]);
class Kt extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function ul(e, t) {
  return Ee(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function dl(e) {
  const t = e, o = (s) => {
    throw new Kt(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== cl && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), Yh.has(t.tier) || o("tier must be connectable or personal."), Hh.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > ai) && o(`label must be a string of at most ${ai} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function po(e) {
  dl(e.record);
  const t = Yt(e.vaultPrk), o = P(t), n = al(e.record.connection_id), r = sl(e.recordPrk, e.record.connection_id), s = await Us(e.record, r, ul(o, n));
  return ke({
    pubkey: o,
    created_at: An(e.previousCreatedAt, e.now),
    kind: ce,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function Qh(e, t, o) {
  if (!D(e))
    throw new Kt("Connection record event has an invalid id or signature.");
  const n = P(Yt(t));
  if (e.pubkey !== n)
    throw new Kt("Connection record event is not signed by this vault's identity.");
  const r = rt(e, "d") ?? "", s = il(r);
  if (s === null)
    throw new Kt("Connection record event has a malformed d tag.");
  const a = JSON.parse(e.content), i = ul(e.pubkey, r), u = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const c of u) {
    let d;
    try {
      d = await $s(a, sl(c.prk, s), i);
    } catch {
      continue;
    }
    if (dl(d), d.connection_id !== s)
      throw new Kt("Connection record id does not match its d tag.");
    if (d.tier !== c.tier)
      throw new Kt("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: c.tier, event: e };
  }
  return null;
}
function zh(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const _r = /^[0-9a-f]{64}$/u;
class Je extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function ii(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new Je("Not an NWC URI: it must start with nostr+walletconnect://");
  let o;
  try {
    o = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new Je("The NWC URI is malformed.");
  }
  const n = o.hostname.toLowerCase();
  if (!_r.test(n))
    throw new Je("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let a = null, i = null;
  for (const [u, c] of o.searchParams.entries())
    if (u === "relay") {
      if (!Dn(c))
        throw new Je("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(c);
    } else if (u === "secret") {
      const d = c.toLowerCase();
      if (!_r.test(d))
        throw new Je("The NWC URI's secret is not a 64-char hex client key.");
      a = d;
    } else u === "lud16" ? i = c : s.push([u, c]);
  if (r.length === 0)
    throw new Je("The NWC URI names no relay.");
  if (a === null)
    throw new Je("The NWC URI carries no secret.");
  return {
    schema: ll,
    wallet_pubkey: n,
    relays: r,
    secret: a,
    lud16: i,
    extra_params: s
  };
}
function Xh(e) {
  yl(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function Zh(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function yl(e) {
  const t = e, o = (n) => {
    throw new Je(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== ll && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !_r.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !Dn(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !_r.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const ew = "bitlogin:vault-hwm:v2:", tw = "bitlogin/vault-hwm-index/v2", fl = "bitlogin/vault-hwm-encryption/v2", nw = /^[0-9a-f]{64}$/u;
class Ze extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function js(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && nw.test(t.eventId);
}
function hl(e, t) {
  Vr(t);
  const o = pt(e, tw, 32), n = Ee(t);
  try {
    return `${ew}${te(Zi(bs, o, n))}`;
  } finally {
    b(o, n);
  }
}
function rw(e, t) {
  return `bitlogin:vault-hwm:${ol(e)}:${t}`;
}
async function ow(e, t, o) {
  const n = pt(e, fl, 32), r = Ee(JSON.stringify(o)), s = Ee(t);
  try {
    const a = await Kc(n, r, s), i = {
      v: 2,
      nonce: te(a.nonce),
      ciphertext: te(a.ciphertext)
    };
    return JSON.stringify(i);
  } finally {
    b(n, r, s);
  }
}
async function sw(e, t, o) {
  const n = pt(e, fl, 32), r = Ee(t);
  let s;
  try {
    const a = JSON.parse(o);
    if (a.v !== 2 || typeof a.nonce != "string" || typeof a.ciphertext != "string")
      throw new Ze();
    s = await Ac(n, ue(a.nonce), ue(a.ciphertext), r);
    const i = JSON.parse(Es(s));
    if (!js(i))
      throw new Ze();
    return i;
  } catch (a) {
    throw a instanceof Ze ? a : new Ze();
  } finally {
    b(n, r), s && b(s);
  }
}
async function wl(e, t, o, n) {
  const r = hl(t, o);
  await e.set(r, await ow(t, r, n));
}
async function pl(e, t, o) {
  const n = hl(t, o), r = await e.get(n);
  if (r !== void 0)
    return sw(t, n, r);
  const s = rw(t, o), a = await e.get(s);
  if (a === void 0)
    return null;
  try {
    const i = JSON.parse(a);
    if (!js(i))
      throw new Ze();
    return await wl(e, t, o, i), await e.delete(s), i;
  } catch (i) {
    throw i instanceof Ze ? i : new Ze();
  }
}
async function gl(e, t, o, n) {
  if (!js(n))
    throw new Ze();
  const r = await pl(e, t, o);
  r && No({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await wl(e, t, o, n);
}
async function aw(e) {
  const t = Yt(e.vaultPrk), o = new G(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await ht(o, e.event, {
      dTag: al(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), b(t);
  }
  return n.success && await gl(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const ci = 500;
async function iw(e) {
  const t = Yt(e.vaultPrk), o = P(t), n = new G(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [ce], authors: [o], limit: ci }, e.timeoutMs);
  } finally {
    n.closeAll(), b(t);
  }
  const s = r.outcomes.some((c) => c.events.length >= ci), a = /* @__PURE__ */ new Map();
  for (const c of r.outcomes.flatMap((d) => d.events)) {
    if (!D(c) || c.pubkey !== o)
      continue;
    const d = il(rt(c, "d") ?? "");
    if (d === null)
      continue;
    const y = a.get(d);
    (!y || No(c, y) > 0) && a.set(d, c);
  }
  const i = /* @__PURE__ */ new Map(), u = [];
  for (const [c, d] of a) {
    const y = await pl(e.store, e.vaultPrk, c);
    if (y !== null && No(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      u.push(c);
      continue;
    }
    i.set(c, d), await gl(e.store, e.vaultPrk, c, {
      createdAt: d.created_at,
      eventId: d.id
    });
  }
  return {
    events: i,
    rollbackWarnings: u,
    quorumMet: r.quorumMet,
    respondedCount: r.respondedCount,
    truncated: s
  };
}
class cw {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = Wh(this.connectionVaultRoot), this.vaultPublicKey = ol(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = Jh(this.connectionVaultRoot, t), b(t);
  }
  /** Closes the sudo window and wipes the personal-tier key material. */
  endSudo() {
    this.personalPrk && b(this.personalPrk), this.personalPrk = null;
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
    this.endSudo(), b(this.vaultPrk, this.connectionVaultRoot), this.destroyed = !0;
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
      schema: cl,
      connection_id: jh(),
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
    }, r = await po({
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
    }, a = await po({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(s.tier),
      record: s,
      previousCreatedAt: t.event.created_at,
      now: r
    });
    return { record: s, event: a };
  }
  /** §CV11 step 2: the encrypted tombstone replacement. */
  async deleteConnection(t, o) {
    const n = o ?? Math.floor(Date.now() / 1e3), r = zh(t.record, n), s = await po({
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
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : Qh(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return bc({
      privateKey: Yt(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: ce,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return aw({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return iw({ vaultPrk: this.vaultPrk, ...t });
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
        const a = await this.decryptEvent(s);
        a && n.push(a);
      } catch {
        r.push(s.id);
      }
    return n.sort((s, a) => a.record.updated_at - s.record.updated_at), {
      connections: n,
      rollbackWarnings: o.rollbackWarnings,
      unreadable: r,
      truncated: o.truncated,
      quorumMet: o.quorumMet
    };
  }
}
const lw = "bitlogin", at = "kv", Nt = "device-keys", uw = 2;
function dw() {
  return new Promise((e, t) => {
    const o = indexedDB.open(lw, uw);
    o.onupgradeneeded = () => {
      const n = o.result;
      n.objectStoreNames.contains(at) || n.createObjectStore(at), n.objectStoreNames.contains(Nt) || n.createObjectStore(Nt);
    }, o.onsuccess = () => e(o.result), o.onerror = () => t(o.error);
  });
}
class yw {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const t = dw().then(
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
      } catch (a) {
        if (n > 0) throw a;
        continue;
      }
      try {
        return s.transaction(t, o);
      } catch (a) {
        this.forget(r);
        const i = a instanceof DOMException && a.name === "InvalidStateError";
        if (i && n === 0 && this.onClosedUnder?.(), n > 0 || !i) throw a;
      }
    }
  }
  async read(t, o) {
    const n = await this.transaction(t, "readonly");
    return new Promise((r, s) => {
      const a = n.objectStore(t).get(o);
      a.onsuccess = () => r(a.result), a.onerror = () => s(a.error), n.onabort = () => s(n.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async write(t, o) {
    const n = await this.transaction(t, "readwrite");
    return new Promise((r, s) => {
      o(n.objectStore(t)), n.oncomplete = () => r(), n.onerror = () => s(n.error), n.onabort = () => s(n.error ?? new DOMException("The write was stopped.", "AbortError"));
    });
  }
  async get(t) {
    return this.read(at, t);
  }
  async set(t, o) {
    return this.write(at, (n) => n.put(o, t));
  }
  /** The keys kept under a prefix (docs/one-site-login.md: which sites' grants are kept here). */
  async keys(t) {
    const o = await this.transaction(at, "readonly");
    return new Promise((n, r) => {
      const s = o.objectStore(at).getAllKeys(IDBKeyRange.bound(t, `${t}￿`));
      s.onsuccess = () => n(s.result.filter((a) => typeof a == "string")), s.onerror = () => r(s.error), o.onabort = () => r(o.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async delete(t) {
    return this.write(at, (o) => o.delete(t));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const o = await this.read(Nt, t);
    if (o) return o;
    const n = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(Nt, (r) => r.add(n, t)), n;
    } catch {
      const r = await this.read(Nt, t);
      if (r) return r;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    return this.write(Nt, (o) => o.delete(t));
  }
}
const fw = "bitlogin:here:v1:", vl = (e) => fw + e, hw = "bitlogin:session:v1";
async function ww(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get(vl(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(hw) === void 0 ? !1 : It(await e.get(Lt))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const pw = 400, gw = 1e4;
async function vw(e, t, o = (n) => new Promise((r) => setTimeout(r, n))) {
  let n = pw;
  for (; ; ) {
    const r = await e();
    if (r !== null) return r;
    if (!t() || (await o(n), n = Math.min(n * 2, gw), !t())) return null;
  }
}
const mw = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function bw(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((o) => Array.isArray(o?.proofs) && o.proofs.length > 0)) throw new Error(mw);
  return { keep: t, destroy: [] };
}
function kw(e) {
  let t = 0;
  for (const o of e) for (const n of Array.isArray(o?.proofs) ? o.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function Ew(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const xn = "bitlogin:session:v1", Hs = "bitlogin:session-device-key:v1";
function ml(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function bl(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", an(e), "AES-GCM", !1, [t]);
}
async function je(e, t = xn) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return ml(n) ? "locked" : kl(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function jn(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function Hn(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function an(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function kl(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Ct(e, t, o, n = xn) {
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
    const s = await e.getOrCreateDeviceKey(Hs), a = crypto.getRandomValues(new Uint8Array(12)), i = new TextEncoder().encode(JSON.stringify(r)), u = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, i), c = {
      v: 2,
      iv: jn(a),
      ciphertext: jn(new Uint8Array(u))
    };
    if (!o) {
      await e.set(n, JSON.stringify(c));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await bl(o, "encrypt"), new TextEncoder().encode(JSON.stringify(c))), f = { v: 3, iv: jn(d), ciphertext: jn(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function Dt(e, t, o = xn, n) {
  let r;
  try {
    r = await e.get(o);
  } catch (s) {
    return n?.(li(s)), null;
  }
  if (!r) return null;
  try {
    let s = JSON.parse(r);
    if (ml(s)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: an(Hn(s.iv)) }, await bl(t, "decrypt"), an(Hn(s.ciphertext)));
      s = JSON.parse(new TextDecoder().decode(c));
    }
    if (!kl(s) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const a = await e.getOrCreateDeviceKey(Hs), i = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: an(Hn(s.iv)) },
      a,
      an(Hn(s.ciphertext))
    ), u = JSON.parse(new TextDecoder().decode(i));
    return typeof u.everydayPrivateKeyHex != "string" || typeof u.accountId != "string" || typeof u.recoveryPublicKey != "string" || !u.activeCredentialEvent || !u.activeRecoveryEvent ? null : {
      everydayPrivateKey: Uint8Array.from(
        u.everydayPrivateKeyHex.match(/.{1,2}/g) || [],
        (c) => Number.parseInt(c, 16)
      ),
      accountId: u.accountId,
      recoveryPublicKey: u.recoveryPublicKey,
      activeCredentialEvent: u.activeCredentialEvent,
      activeRecoveryEvent: u.activeRecoveryEvent,
      ...typeof u.connectionVaultRootHex == "string" ? {
        connectionVaultRoot: Uint8Array.from(
          u.connectionVaultRootHex.match(/.{1,2}/g) || [],
          (c) => Number.parseInt(c, 16)
        )
      } : {},
      ...typeof u.vaultEnabled == "boolean" ? { vaultEnabled: u.vaultEnabled } : {},
      ...typeof u.everydayKeyDerived == "boolean" ? { everydayKeyDerived: u.everydayKeyDerived } : {}
    };
  } catch (s) {
    return n?.(li(s)), null;
  }
}
function li(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const Sw = "bitlogin:kept-session:v1:", z = (e) => Sw + e;
async function Ae(e, t = xn) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function ui(e) {
  try {
    await e.delete(xn), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(Hs);
  } catch {
  }
}
const Wo = "bitlogin:kept-accounts:v1", Pr = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, _w = /^[0-9a-f]{64}$/u;
function Ys(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !_w.test(t.pubkey)) return null;
  const o = xt({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = wn(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function El(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, Pr.accounts * 2)) {
    const s = Ys(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, Pr.accounts);
}
function Jo(e, t, o, n = {}) {
  const r = e.find((i) => i.pubkey === t), s = Ys({
    pubkey: t,
    at: o,
    name: nc(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const a = [s, ...e.filter((i) => i.pubkey !== t)];
  return { list: a.slice(0, Pr.accounts), dropped: a.slice(Pr.accounts).map((i) => i.pubkey) };
}
function Pw(e, t, o) {
  return e.map((n) => n.pubkey === t ? Ys({ ...n, name: nc(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const lr = (e, t) => e.filter((o) => o.pubkey !== t);
async function ne(e) {
  try {
    return El(await e.get(Wo));
  } catch {
    return [];
  }
}
async function Ne(e, t) {
  try {
    t.length === 0 ? await e.delete(Wo) : await e.set(Wo, JSON.stringify(t));
  } catch {
  }
}
const et = "bitlogin:signer-grant:v1:", Sl = "bitlogin:signer-grant-device-key:v1", ve = {
  /**
   * A remembered grant's end: none, held as a date far ahead (2026-12-04, the owner: a site stays allowed until the
   * user takes it back). A grant that lets a site read private messages, or a headset's own key (Way 2), keeps the
   * end it was given.
   */
  openUntil: ba.openUntil,
  /** A grant that lets a site read private messages: seven days from Allow (the owner, 2026-11-20). */
  messagesSec: ba.messagesSec,
  /** What a site BitLogin knew was kept for before 2026-12-04, read only to date a grant kept then with no `at`. */
  oldKeepSec: 720 * 3600,
  /** The same for a site it did not know. */
  oldUnknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, go = (e) => e.at ?? e.until - ((V(e.site) ? Oe(e.site) : Co(e.site) !== null) ? ve.oldKeepSec : ve.oldUnknownKeepSec), At = (e, t) => t?.includes("messages") ? Math.floor(e) + ve.messagesSec : ve.openUntil, Kw = /^[0-9a-f]{64}$/u;
function Re(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const Un = (e) => V(e) || Re(e), di = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), yi = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), fi = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, _l = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function ge(e, t, o) {
  const n = Un(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || V(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), At(o, !t.permissions && !V(n) ? se(t.more) : []));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const a = await e.getOrCreateDeviceKey(Sl), i = JSON.stringify({
      site: n,
      key: _l(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...xt(t.profile) ? { profile: xt(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? gr.public.hourly : ve.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !V(n) && se(t.more).length ? { more: se(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!V(n) && V(t.memberOf) ? { memberOf: V(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...X(t.relays).length ? { relays: X(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-ve.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-gr.sensitive.hourly) } : {}
    }), u = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, a, new TextEncoder().encode(i)), c = { v: 1, iv: di(s), ciphertext: di(new Uint8Array(u)) };
    return await e.set(et + n, JSON.stringify(c)), !0;
  } catch {
    return !1;
  }
}
const hi = "bitlogin:signer-grants-open-since:v1";
async function Aw(e, t) {
  const o = await e.get(hi), n = Number(o);
  if (o !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(hi, String(r)), r;
}
async function j(e, t, o) {
  const n = Un(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await Aw(e, o), s = await e.get(et + n);
    if (!s) return null;
    const a = JSON.parse(s);
    if (a.v !== 1 || typeof a.iv != "string" || typeof a.ciphertext != "string") return null;
    const i = await e.getOrCreateDeviceKey(Sl), u = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fi(yi(a.iv)) }, i, fi(yi(a.ciphertext))), c = JSON.parse(new TextDecoder().decode(u)), d = (T) => typeof T == "number" && Number.isFinite(T) && T > 0 ? Math.floor(T) : void 0, y = xt(c.profile), f = c.permissions === void 0 ? void 0 : kn(c.permissions);
    if (f === null || f && (V(n) || !En(n, f)))
      return await e.delete(et + n), null;
    const w = (T, N) => Array.isArray(T) ? T.filter((M) => typeof M == "number" && Number.isFinite(M)).slice(-N) : [];
    if (c.site !== n || typeof c.key != "string" || !Kw.test(c.key) || typeof c.until != "number") return null;
    const g = !f && !V(n) && se(c.more).includes("messages") || c.deviceGrant !== void 0;
    if (!(g ? c.until > o : c.until >= ve.openUntil || c.until > r) || c.until > ve.openUntil)
      return await e.delete(et + n), null;
    const m = g ? c.until : ve.openUntil, E = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (T) => Number.parseInt(T, 16));
    let S;
    if (c.deviceGrant !== void 0) {
      if (!Iy(c.deviceGrant, P(E), n, o))
        return E.fill(0), await e.delete(et + n), null;
      S = c.deviceGrant;
    }
    const k = {
      site: n,
      ...S ? { deviceGrant: S } : {},
      ...c.vr === !0 && !S && c.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (T) => Number.parseInt(T, 16)),
      until: m,
      ...typeof c.name == "string" && c.name ? { name: c.name.slice(0, 48) } : {},
      ...y ? { profile: y } : {},
      signed: w(c.signed, f ? gr.public.hourly : ve.signedKept),
      ...w(c.signedPass, ve.passKept).length ? { signedPass: w(c.signedPass, ve.passKept) } : {},
      ...!f && !V(n) && se(c.more).length ? { more: se(c.more) } : {},
      ...d(c.at) ? { at: d(c.at) } : {},
      ...!V(n) && V(c.memberOf) ? { memberOf: V(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...X(c.relays).length ? { relays: X(c.relays) } : {},
      ...d(c.checkedAt) ? { checkedAt: d(c.checkedAt) } : {},
      ...d(c.seenAt) ? { seenAt: d(c.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: w(c.signedSensitive, gr.sensitive.hourly) } : {}
    };
    return m !== c.until && await ge(e, k, o), k;
  } catch {
    return null;
  }
}
function Rw(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: se(e.more) } : {} }];
}
function Tw(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function kt(e, t) {
  const o = Un(t);
  if (o)
    try {
      await e.delete(et + o);
    } catch {
    }
}
async function Ow(e) {
  return typeof e.keys != "function" ? [] : (await e.keys(et)).map((t) => t.slice(et.length)).filter((t) => !!Un(t));
}
function wi(e) {
  return { ...e, everydayPrivateKey: _l(e.everydayPrivateKey) };
}
function pi(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.site != "string" || !Un(t.site) || typeof t.everydayPrivateKey != "string" || !/^[0-9a-f]{64}$/u.test(t.everydayPrivateKey) || typeof t.until != "number" || !Number.isFinite(t.until)) return null;
  const o = Array.isArray(t.signed) ? t.signed.filter((n) => typeof n == "number" && Number.isFinite(n)) : [];
  return { ...t, site: t.site, until: t.until, signed: o, everydayPrivateKey: Uint8Array.from(t.everydayPrivateKey.match(/.{2}/gu), (n) => Number.parseInt(n, 16)) };
}
const Pl = "bitlogin:signer-handoff:v1", Nw = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), Cw = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], Dw = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], Mw = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...Cw, ...Dw]);
function Iw(e, t, o) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && "addOrder" in n != "removeOrder" in n : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && o(n.peerPublicKey) : !0;
}
const gi = /* @__PURE__ */ new Set([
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
  // A relay that asked Messages to sign in (docs/message-relay-sign-in.md): built whole, for a world let do messages.
  "messagesAuth",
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
  "signerForget",
  // "Don't ask again in this world" (docs/no-allow.md NA2), for the world's own site and account only.
  "noAskSet"
]), jo = /^[0-9a-f]{64}$/;
function Lw(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function xw(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const Kl = /^[0-9a-f]{32}$/u;
function vi(e, t, o, n, r = {}) {
  if (!jo.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = Re(n.site), w = kn(n.permissions);
    if (!f || !w || !En(f, w)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: w };
  }
  const a = r.site === void 0 ? "" : Re(r.site);
  if (r.site !== void 0 && (!a || s && s.site !== a)) throw new Error("The hand-off names no usable site.");
  const i = xt(r.profile), u = !!a && r.visitOnly !== !0 && r.remember === !0, c = r.family === void 0 ? "" : V(r.family);
  if (r.family !== void 0 && (!c || s && !Oe(c) || !u || !ae(a, c))) throw new Error("That is not a family this site may be allowed as.");
  const d = se(r.more);
  if (r.more !== void 0 && (d.length === 0 || !a || s || c)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !a || !mc(a, c || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !vc(r.deviceGrant, { device: P(e), site: a, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new B(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: Pl, key: Lw(e), ...s ? { app: s } : {}, ...a ? { site: a } : {}, ...i ? { profile: i } : {}, ...u ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...X(r.relays).length ? { relays: X(r.relays) } : {}, ...c ? { family: c } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && Kl.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function Al(e, t) {
  if (!e || !jo.test(e.senderPublicKey) || typeof e.payload != "string")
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
  if (r.v !== 1 || r.purpose !== Pl || typeof r.key != "string" || !jo.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = xw(r.key);
  try {
    P(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const a = r.site === void 0 ? null : Re(r.site);
  if (a === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const i = xt(r.profile), u = r.remember === !0 && !!a, c = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = X(r.relays), y = r.family === void 0 ? null : V(r.family);
  if (y === "" || y && (r.app !== void 0 && !Oe(y) || !u || !ae(a, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = se(r.more);
  if (r.more !== void 0 && (f.length === 0 || !a || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const w = typeof r.device == "string" && Kl.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const m = a ? vc(r.deviceGrant, { device: P(s), site: a, now: Date.now() / 1e3 }) : null;
    if (!m?.ok || r.app !== void 0 || m.origin !== (y || a))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    w.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !a || !mc(a, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    w.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: a, profile: i, remember: u, at: c, relays: d, family: y, more: f, ...w };
  const p = r.app, g = p && typeof p == "object" ? Re(p.site) : "", v = p && typeof p == "object" ? kn(p.permissions) : null;
  if (!g || !v || !En(g, v) || a && a !== g)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: g, permissions: v }, site: g, profile: i, remember: u, at: c, relays: d, family: y, more: [], ...w };
}
const vo = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", Uw = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
}, $w = { follows: "change who you follow", messages: "send and read your private messages", items: "put things it offers in your bag" }, mi = "To take it back: https://bitlogin.network/sites/";
function Bw(e, t) {
  const o = Uw(t);
  if ("app" in e) {
    const r = e.as.replace(/\s+/gu, " ").trim().slice(0, 80), s = e.app.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${s ? `${s} at ${o}` : o} in VR${r ? `, as ${r},` : ""} to act as you, as it asked. ${mi} ${vo}`;
  }
  if ("allowed" in e) {
    const r = e.allowed.map((a) => $w[a]).filter(Boolean), s = e.as.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${o} in VR${s ? `, as ${s},` : ""} to ${r.join(" and ") || "do more"}. ${mi} ${vo}`;
  }
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${vo}`;
}
function Gw(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, a = { ...s, id: _s(s) }, i = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(a)) }), u = new B(oe());
  try {
    const c = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return u.signEvent({ kind: 1059, created_at: r - c, tags: [["p", n]], content: u.nip44Encrypt(n, JSON.stringify(i)) });
  } finally {
    u.destroy?.();
  }
}
const Vw = 22242, Ho = 30078, Yo = "bitlogin-sessions-relay", Qo = 14, Rl = 13, Fw = 1059, bi = /^[0-9a-f]{64}$/u, Kr = {
  /** The most characters in one message either way: a session's replies can be long. */
  chars: 64e3,
  /** A wrap handed over to be opened is not read past this many characters (the relay closes past 256 KB). */
  wrapChars: 262144,
  /** A challenge's length, at most. */
  challengeChars: 256
}, qw = { burst: 10, perMs: 6e4, hourly: 60 }, Ww = { burst: 20, perMs: 6e4, hourly: 120 }, Jw = { burst: 600, perMs: 6e4, hourly: 12e3 };
function jw(e) {
  if (e === "localhost" || e.endsWith(".localhost") || e === "[::1]" || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(local|lan|home\.arpa)$/u.test(e)) return !0;
  const t = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(e)?.slice(1).map(Number);
  if (!t || t.some((r) => r > 255)) return !1;
  const [o, n] = t;
  return o === 127 || o === 10 || o === 192 && n === 168 || o === 172 && n >= 16 && n <= 31;
}
function Rn(e) {
  if (typeof e != "string" || e.length > 300) return "";
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return "";
  }
  if (t.protocol !== "wss:" || t.username || t.password || t.search || t.hash || e.includes("?") || e.includes("#")) return "";
  const o = t.hostname.toLowerCase();
  if (!jw(o)) return "";
  const n = t.pathname.replace(/\/+$/u, "");
  return `wss://${o}${t.port ? `:${t.port}` : ""}${n}`;
}
function Hw(e) {
  const t = Rn(e);
  if (!t) return "";
  const o = new URL(t);
  return `https://${o.hostname}${o.port ? `:${o.port}` : ""}`;
}
function Yw(e) {
  return typeof e != "string" || e.length < 1 || e.length > Kr.challengeChars ? "" : /^[\x21-\x7e]+$/u.test(e) ? e : "";
}
function Qw(e, t, o) {
  const n = Rn(e), r = Yw(t.challenge);
  return !n || !r || Rn(t.relay) !== n ? null : { kind: Vw, created_at: Math.floor(o), tags: [["relay", n], ["challenge", r]], content: "" };
}
const zw = (e) => e.tags.some((t) => t[0] === "nswp-session" && t[1] === "start");
class Xw {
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
function Zw(e, t, o) {
  const n = e.getPublicKey();
  if (typeof o.to != "string" || !bi.test(o.to) || o.to === n || !t.has(o.to) || typeof o.text != "string" || o.text.trim() === "" || o.text.length > Kr.chars || o.replyTo !== void 0 && (typeof o.replyTo != "string" || !bi.test(o.replyTo))) return null;
  const r = [["p", o.to], ...typeof o.replyTo == "string" ? [["e", o.replyTo, "", "reply"]] : []], s = { kind: Qo, pubkey: n, created_at: Math.floor(o.nowSeconds), tags: r, content: o.text }, a = { ...s, id: _s(s) }, i = JSON.stringify(a), u = (c) => e.signEvent({ kind: Rl, created_at: Math.floor(o.nowSeconds), tags: [], content: e.nip44Encrypt(c, i) });
  return { message: a, seals: [u(o.to), u(n)] };
}
function ep(e, t, o) {
  const n = e.getPublicKey();
  if (!o || typeof o != "object") return { refused: "not-a-wrap" };
  const r = o;
  if (r.kind !== Fw || typeof r.content != "string" || r.content.length > Kr.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20) return { refused: "not-a-wrap" };
  if (!D(o) || !o.tags.some((d) => d[0] === "p" && d[1] === n)) return { refused: "not-a-wrap" };
  let s, a;
  try {
    if (s = JSON.parse(e.nip44Decrypt(o.pubkey, o.content)), !D(s) || s.kind !== Rl || s.tags.length !== 0) return { refused: "not-a-wrap" };
    a = JSON.parse(e.nip44Decrypt(s.pubkey, s.content));
  } catch {
    return { refused: "not-a-wrap" };
  }
  const i = a;
  if (!i || typeof i != "object" || i.kind !== Qo || i.pubkey !== s.pubkey || typeof i.pubkey != "string") return { refused: "not-a-wrap" };
  if (typeof i.content != "string" || i.content.length > Kr.chars || typeof i.created_at != "number" || !Number.isInteger(i.created_at) || !Array.isArray(i.tags) || i.tags.length > 50) return { refused: "not-a-wrap" };
  if (!i.tags.every((d) => Array.isArray(d) && d.length <= 8 && d.every((y) => typeof y == "string" && y.length <= 1e3))) return { refused: "not-a-wrap" };
  const u = { kind: Qo, pubkey: i.pubkey, created_at: i.created_at, tags: i.tags, content: i.content, id: "" };
  u.id = _s({ kind: u.kind, pubkey: u.pubkey, created_at: u.created_at, tags: u.tags, content: u.content });
  const c = i.tags.filter((d) => d[0] === "p").map((d) => d[1]);
  return i.pubkey === n ? c.length > 0 && c.every((d) => typeof d == "string" && t.has(d)) ? { message: u } : { refused: "not-sessions" } : c.includes(n) ? t.has(i.pubkey) ? { message: u } : zw(u) ? (t.add(i.pubkey), { message: u }) : { refused: "not-sessions" } : { refused: "not-a-wrap" };
}
const Tl = "bitlogin:sessions-relay:v1:", tp = { relay: "", on: !1, at: 0 };
function Ol(e, t) {
  if (!e || typeof e != "object") return null;
  const o = e, n = o.relay === "" ? "" : Rn(o.relay);
  return o.relay !== "" && !n ? null : { relay: n, on: o.on === !0 && n !== "", at: typeof o.at == "number" && Number.isFinite(o.at) ? o.at : t };
}
async function Nl({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Tl + o);
    return n ? Ol(JSON.parse(e.nip44Decrypt(o, n)), 0) : null;
  } catch {
    return null;
  }
}
const Cl = ({ signer: e, store: t }, o) => t.set(Tl + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Dl(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Nl(e);
  const a = (await o.queryQuorum({ kinds: [Ho], authors: [n], "#d": [Yo], limit: 2 }, 3e3).catch(() => null))?.outcomes.flatMap((i) => i.events).filter((i) => i.kind === Ho && i.pubkey === n && i.tags.some((u) => u[0] === "d" && u[1] === Yo) && D(i)).sort((i, u) => u.created_at - i.created_at)[0];
  if (a) {
    let i = null;
    try {
      i = Ol(JSON.parse(t.nip44Decrypt(n, a.content)), a.created_at);
    } catch {
      i = null;
    }
    i && (!r || i.at > r.at) && (r = i, await Cl(e, r).catch(() => {
    }));
  }
  return r ?? tp;
}
async function np(e, t) {
  const o = await Nl(e), n = Math.max(e.now ?? Date.now() / 1e3, (o?.at ?? 0) + 1);
  let r;
  if (t.on === !1) r = { relay: o?.relay ?? "", on: !1, at: n };
  else {
    const d = Rn(t.relay);
    if (!d) throw new Error("BitLogin keeps this to a wss:// relay on your own network.");
    r = { relay: d, on: !0, at: n };
  }
  await Cl(e, r);
  const { signer: s, relays: a } = e, i = s.getPublicKey(), u = s.signEvent({ kind: Ho, created_at: Math.floor(n), tags: [["d", Yo]], content: s.nip44Encrypt(i, JSON.stringify({ v: 1, ...r })) }), c = ie(await a.publishAll(u, 5e3).catch(() => [])) >= Math.min(2, a.relayUrls.length);
  return { ...r, saved: c };
}
const Qs = "bitlogin:no-ask:v1", Ml = 500, Il = /^[0-9a-f]{64}$/u;
function rp(e) {
  let t;
  try {
    t = typeof e == "string" ? JSON.parse(e) : null;
  } catch {
    return [];
  }
  return Array.isArray(t) ? t.filter((o) => !!o && typeof o == "object" && Re(o.site) === o.site && Il.test(String(o.pubkey)) && Number.isFinite(o.at)).map((o) => ({ site: o.site, pubkey: o.pubkey, at: Math.floor(o.at) })).slice(0, Ml) : [];
}
async function Fr(e) {
  return rp(await e.get(Qs).catch(() => {
  }));
}
const op = (e, t, o) => e.some((n) => n.site === t && n.pubkey === o);
async function sp(e, t, o, n) {
  if (Re(t) !== t || !Il.test(o)) return !1;
  const r = (await Fr(e)).filter((s) => !(s.site === t && s.pubkey === o));
  return await e.set(Qs, JSON.stringify([{ site: t, pubkey: o, at: Math.floor(n) }, ...r].slice(0, Ml))), !0;
}
async function ap(e, t, o) {
  const n = await Fr(e);
  await e.set(Qs, JSON.stringify(n.filter((r) => !(r.site === t && (o === void 0 || r.pubkey === o)))));
}
const Ll = 38e3, xl = "38172", ip = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], cp = 8;
function lp(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== Ll || !s.tags.some((a) => a[0] === "k" && a[1] === xl)))
      for (const a of s.tags) {
        if (a[0] !== "u" || a[2] !== void 0 && a[2] !== "cashu") continue;
        const i = Mt(a[1]);
        if (!i || !i.startsWith("https://") || ip.includes(i)) continue;
        const u = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !u.has(i) && u.size >= cp || (u.add(i), r.set(s.pubkey, u), (n.get(i) ?? n.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey));
      }
  return [...n].map(([s, a]) => ({ mint: s, by: a.size, byFollowed: [...a].filter((i) => t.has(i)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, a) => a.byFollowed - s.byFollowed || a.by - s.by || s.mint.localeCompare(a.mint)).slice(0, o);
}
const zo = 30078, Xo = "bitlogin-receipt:", Ar = 300, Rr = "bitlogin:receipts:v1:";
function zs(e, t) {
  const o = e, n = o?.event;
  if (!n || typeof n != "object" || n.kind !== 30078 || typeof n.content != "string" || n.content.length > 8e3 || !Array.isArray(n.tags) || !D(n)) return null;
  try {
    if (JSON.parse(n.content).buyerPubkey !== t) return null;
  } catch {
    return null;
  }
  return {
    event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((r) => r.map(String)), content: n.content, sig: n.sig },
    title: typeof o?.title == "string" ? o.title.slice(0, 80) : "",
    via: Sn(o?.via) || ""
  };
}
async function Xs(e, t) {
  const o = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (a) => {
    try {
      const i = await e.get(a);
      return i ? JSON.parse(t.nip44Decrypt(o, i)) : null;
    } catch {
      return null;
    }
  }, s = await r(Rr + o);
  for (const a of Array.isArray(s?.ids) ? s.ids.slice(0, Ar) : []) {
    if (typeof a != "string") continue;
    const i = await r(`${Rr}${o}:${a}`), u = zs(i, o);
    u && u.event.id === a && n.set(a, { ...u, saved: i?.saved === !0 });
  }
  return n;
}
async function Zs(e, t, o, n) {
  const r = t.getPublicKey(), s = (a) => t.nip44Encrypt(r, JSON.stringify(a));
  for (const a of n) {
    const i = o.get(a);
    i && await e.set(`${Rr}${r}:${a}`, s(i));
  }
  await e.set(Rr + r, s({ ids: [...o.keys()] }));
}
const Tr = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function Ul(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), a = Math.floor(e.now ?? Date.now() / 1e3), i = [];
  for (const [u, c] of t) {
    if (c.saved) continue;
    const d = o.signEvent({ kind: zo, created_at: a, tags: [["d", Xo + u]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: c.event, title: c.title, via: c.via })) });
    ie(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (c.saved = !0, i.push(u));
  }
  i.length && await Zs(n, o, t, i);
}
async function up(e) {
  return Tr(await Xs(e.store, e.signer), !0);
}
async function dp(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Xs(o, t), a = await n.queryQuorum({ kinds: [zo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!a || a.respondedCount === 0) return Tr(s, !0);
  const i = /* @__PURE__ */ new Set(), u = [];
  for (const c of a.outcomes.flatMap((d) => d.events)) {
    if (c.kind !== zo || c.pubkey !== r || !D(c)) continue;
    const d = c.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(Xo)) continue;
    let y;
    try {
      y = zs(JSON.parse(t.nip44Decrypt(r, c.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(Xo.length) || (i.add(y.event.id), !(s.has(y.event.id) || s.size >= Ar) && (s.set(y.event.id, { ...y, saved: !0 }), u.push(y.event.id)));
  }
  for (const [c, d] of s)
    i.has(c) !== d.saved && (d.saved = i.has(c), u.push(c));
  return await Zs(o, t, s, u), await Ul(e, s), Tr(s, !1);
}
async function yp(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, Ar).map((u) => zs(u, r)) : [];
  if (s.length === 0 || s.some((u) => !u)) throw new Error("That is not a receipt of this account's.");
  const a = await Xs(n, o), i = [];
  for (const u of s)
    if (!a.has(u.event.id)) {
      if (a.size >= Ar) throw new Error("This account keeps as many receipts as it can.");
      a.set(u.event.id, { ...u, saved: !1 }), i.push(u.event.id);
    }
  return await Zs(n, o, a, i), await Ul(e, a).catch(() => {
  }), Tr(a, !1);
}
function $l(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = oc(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = Sn(t.service);
  return n ? { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: Sn(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const Bl = (e) => Array.isArray(e) ? e.map($l).filter((t) => !!t).slice(-20) : [], Zo = 30078, es = "bitlogin-pay-settings", Gl = "bitlogin:pay-settings:v1:";
async function Vl({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Gl + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: Ps(r.limitSats), orders: Bl(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const Or = ({ signer: e, store: t }, o) => t.set(Gl + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Fl(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: Zo, created_at: Math.floor(t.at), tags: [["d", es]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return ie(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function fp(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Vl(e);
  const s = await o.queryQuorum({ kinds: [Zo], authors: [n], "#d": [es], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const a = s.outcomes.flatMap((u) => u.events).filter((u) => u.kind === Zo && u.pubkey === n && u.tags.some((c) => c[0] === "d" && c[1] === es) && D(u)).sort((u, c) => c.created_at - u.created_at)[0];
    let i = null;
    try {
      const u = a ? JSON.parse(t.nip44Decrypt(n, a.content)) : null;
      u && (i = { limitSats: Ps(u.limitSats), orders: Bl(u.orders), at: typeof u.at == "number" ? u.at : a.created_at, saved: !0 });
    } catch {
      i = null;
    }
    i && (!r || i.at > r.at) ? (r = i, await Or(e, r)) : r && (!r.saved || !i) && (r.saved = await Fl(e, r), await Or(e, r));
  }
  return { limitSats: r?.limitSats ?? rc.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function hp(e, t) {
  const o = t ?? {}, n = await Vl(e), r = { limitSats: n?.limitSats ?? rc.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (Ps(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = $l({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((a) => !(a.listing === s.listing && a.service === s.service)), s].slice(-20);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await Or(e, r), r.saved = await Fl(e, r).catch(() => !1), r.saved && await Or(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const wp = { enough: 2, graceMs: 700 };
function pp(e, t, o = wp) {
  const n = e.map((s) => t(s)), r = (s, a) => new Promise((i) => {
    const u = [];
    let c = n.length, d = 0, y = null, f = !1;
    const w = () => {
      f || (f = !0, y && clearTimeout(y), i(u));
    };
    if (c === 0) return w();
    for (const p of n)
      s(p).then((g) => {
        f || (u.push(g), a(g) && d++);
      }).catch(() => {
      }).finally(() => {
        if (c--, c === 0) return w();
        d >= Math.min(o.enough, n.length) && !y && (y = setTimeout(w, o.graceMs));
      });
  });
  return {
    relayUrls: [...e],
    async queryQuorum(s, a) {
      const i = await r((u) => u.queryQuorum(s, a), (u) => u.respondedCount > 0);
      return { outcomes: i.flatMap((u) => u.outcomes), respondedCount: i.reduce((u, c) => u + c.respondedCount, 0) };
    },
    async publishAll(s, a) {
      return (await r((i) => i.publishAll(s, a), (i) => i.some((u) => u.result.ok))).flat();
    },
    closeAll() {
      for (const s of n) s.closeAll();
    }
  };
}
const ts = 30078, ns = "bitlogin-drive:", cn = 10063, gp = 24242, pn = "bitlogin:drive:v1:", vp = { autoPaySats: 0, at: 0, saved: !0 }, ea = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function ta(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...vp } }, r = async (i) => {
    try {
      const u = await e.get(i);
      return u ? JSON.parse(t.nip44Decrypt(o, u)) : null;
    } catch {
      return null;
    }
  }, s = await r(pn + o);
  if (!s) return n;
  for (const i of Array.isArray(s.folders) ? s.folders.slice(0, Ts.folders + 1) : []) {
    if (typeof i != "string") continue;
    const u = await r(`${pn}${o}:${i}`), c = Rs(u?.folder);
    c && n.folders.set(c.id, { folder: c, saved: u?.saved === !0 });
  }
  for (const i of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(i) && typeof i[0] == "string" && typeof i[1] == "number" && n.removed.set(i[0], i[1]);
  const a = s.settings;
  return n.settings = { ...ea(a), at: typeof a?.at == "number" ? a.at : 0, saved: a?.saved !== !1 }, n;
}
async function na(e, t, o, n, r = []) {
  const s = t.getPublicKey(), a = (i) => t.nip44Encrypt(s, JSON.stringify(i));
  for (const i of n) {
    const u = o.folders.get(i);
    u && await e.set(`${pn}${s}:${i}`, a(u));
  }
  for (const i of r) await e.delete(`${pn}${s}:${i}`).catch(() => {
  });
  await e.set(pn + s, a({ folders: [...o.folders.keys()], removed: [...o.removed], settings: o.settings }));
}
const mo = (e, t) => ie(e) >= Math.min(2, t);
function bo(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: ts, created_at: Math.floor(n), tags: [["d", ns + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const Nr = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function ql(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, a = [];
  for (const [i, u] of t.folders)
    u.saved || !mo(await r.publishAll(bo(o, i, { v: 1, folder: u.folder }, Math.max(s, u.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (u.saved = !0, a.push(i));
  for (const [i, u] of [...t.removed])
    mo(await r.publishAll(bo(o, i, { v: 1, deleted: !0, at: u }, Math.max(s, u)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(i);
  t.settings.saved || mo(await r.publishAll(bo(o, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(s, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await na(n, o, t, a);
}
async function mp(e) {
  return Nr(await ta(e.store, e.signer), !0);
}
async function bp(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await ta(o, t), a = await n.queryQuorum({ kinds: [ts], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!a || a.respondedCount === 0) return Nr(s, !0);
  const i = /* @__PURE__ */ new Map();
  for (const d of a.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== ts || d.pubkey !== r || !D(d)) continue;
    const y = d.tags.find((w) => w[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith(ns)) continue;
    const f = y.slice(ns.length);
    (!i.has(f) || i.get(f).created_at < d.created_at) && i.set(f, d);
  }
  const u = [], c = [];
  for (const [d, y] of i) {
    let f;
    try {
      f = JSON.parse(t.nip44Decrypt(r, y.content));
    } catch {
      continue;
    }
    if (d === "settings") {
      const g = typeof f.at == "number" ? f.at : y.created_at;
      (s.settings.saved || g > s.settings.at) && (s.settings = { ...ea(f.settings), at: g, saved: !0 });
      continue;
    }
    const w = s.folders.get(d);
    if (f.deleted === !0) {
      const g = typeof f.at == "number" ? f.at : y.created_at;
      w && (w.saved || w.folder.at <= g) && (s.folders.delete(d), c.push(d)), s.removed.delete(d);
      continue;
    }
    const p = Rs(f.folder);
    !p || p.id !== d || s.removed.has(d) || w && !w.saved && w.folder.at >= p.at || w && w.saved && w.folder.at >= p.at || (s.folders.set(d, { folder: p, saved: !0 }), u.push(d));
  }
  for (const [d, y] of s.folders) i.has(d) || (y.saved = !1);
  return await na(o, t, s, u, c), await ql(e, s), Nr(s, !1);
}
async function kp(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(Rs);
  if (s.some((c) => !c)) throw new Error("That is not a folder this drive can keep.");
  const a = await ta(n, o), i = [], u = [];
  for (const c of s)
    a.folders.set(c.id, { folder: c, saved: !1 }), a.removed.delete(c.id), i.push(c.id);
  for (const c of t.remove ?? [])
    typeof c != "string" || !/^[0-9a-f]{16}$/u.test(c) || (a.folders.delete(c), a.removed.set(c, Math.floor(r)), u.push(c));
  if (a.folders.size > Ts.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (a.settings = { ...ea(t.settings), at: Math.floor(r), saved: !1 }), await na(n, o, a, i, u), await ql(e, a), Nr(a, !1);
}
function Ep(e, t, o = Date.now() / 1e3) {
  const n = Os(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const a = e.signEvent({
    kind: gp,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), i = new TextEncoder().encode(JSON.stringify(a));
  let u = "";
  for (const c of i) u += String.fromCharCode(c);
  return btoa(u).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const Wl = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => Os(t[1])).filter(Boolean))];
function Sp(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === cn && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const a of Wl(s).filter((i) => i.startsWith("https://")).slice(0, 6)) (r.get(a) ?? r.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey);
  return [...r].map(([s, a]) => ({ server: s, by: a.size, byFollowed: [...a].filter((i) => t.has(i)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, a) => a.byFollowed - s.byFollowed || a.by - s.by || s.server.localeCompare(a.server)).slice(0, o);
}
const _p = "bitlogin/ecash-seed/v1", Pp = "nut13";
function ki(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return pt(Jt(wt(_p), e), Pp, 64);
}
const rs = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Jl = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, ra = 2 ** 31 - 1, Ei = sf;
function oa(e, t) {
  return typeof Ei == "function" ? Ei(e, t) : (o) => ({ secret: rf(e, t, o), blindingFactor: nf(e, t, o) });
}
function sa(e, t) {
  const o = e(t), n = new TextEncoder().encode(rs(o.secret)), { r, B_: s } = of(n, BigInt(`0x${rs(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const jl = (e) => {
  if (typeof e != "string" || !Jl.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function Kp(e, t, o, n) {
  const r = jl(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(o) || o < 1 || o + n > ra) throw new Error("That counter is out of range.");
  const s = oa(e, r), a = [];
  for (let i = o; i < o + n; i++)
    try {
      a.push({ counter: i, id: r, B_: sa(s, i).B_ });
    } catch {
    }
  return a;
}
const Si = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function aa(e, t) {
  const o = t?.keys;
  if (!o || typeof o != "object" || Object.keys(o).length === 0 || Object.keys(o).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? Qa(o, { versionByte: 0 }) : Qa(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function Ap(e, t, o, n) {
  const r = jl(t), s = aa(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const a = n.map((c) => c?.counter);
  if (new Set(a).size !== a.length) throw new Error("Each counter is finished once.");
  const i = oa(e, r), u = { id: r, keys: s };
  return n.map((c) => {
    if (!Number.isSafeInteger(c?.counter) || c.counter < 1 || c.counter >= ra || !Number.isSafeInteger(c.amount) || c.amount < 1 || typeof c.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(c.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = sa(i, c.counter);
    if (!(typeof c.dleq?.e == "string" && typeof c.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!ef({ e: Si(c.dleq.e), s: Si(c.dleq.s) }, yo(y.B_), yo(c.C_), yo(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new tf({ amount: Ya.from(c.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: Ya.from(c.amount), C_: c.C_ }, u);
  });
}
function Hl(e, t, o, n) {
  if (typeof t != "string" || !Jl.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((i) => Number.isSafeInteger(i) && i > 0 && i <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > ra) throw new Error("That counter is out of range.");
  const r = [], s = oa(e, t);
  let a = n;
  for (const i of o)
    for (; ; ) {
      const u = a++;
      try {
        const c = sa(s, u);
        r.push({ amount: i, id: t, B_: c.B_, blindingFactor: c.r.toString(16).padStart(64, "0"), secret: rs(c.secret), counter: u });
        break;
      } catch (c) {
        if (a - n > o.length * 2) throw c;
      }
    }
  return { outputs: r, next: a };
}
const qr = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, gt = (e) => {
  if (typeof e != "string" || !qr.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, Wr = (e, t) => `bitlogin:ecash-lane:v1:${e}:${gt(t)}`, Rp = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, Yl = (e) => `bitlogin:ecash-counters:v1:${e}`, Tn = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, Ql = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", Jr = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(Ql), { code: "no-seed-here" })), ia = (e) => `bitlogin:ecash-seed:${e}`;
async function jr(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function Qt(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function $n(e, t) {
  return ac(await jr(e, Wr(e.signer.getPublicKey(), t)));
}
const Bn = (e) => {
  if (!e.lock) throw Object.assign(new Error(Ql), { code: "no-seed-here" });
};
async function Tp(e, t) {
  return Bn(e), $n(e, t);
}
async function Op(e, t, o, n) {
  Bn(e);
  const r = e.seed();
  try {
    return Kp(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function Np(e, t, o, n) {
  Bn(e);
  const r = gt(t);
  await ua(e, r, o);
  const s = e.seed();
  try {
    return Ap(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const zl = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), Xl = (e) => `bitlogin:ecash-keypins:v1:${e}`, os = /^[0-9a-f]{64}$/u, Zl = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(wt(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function Hr(e) {
  const t = await jr(e, Xl(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!qr.test(n)) continue;
    typeof r == "string" && os.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && os.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const ca = (e, t) => Qt(e, Xl(e.signer.getPublicKey()), t), Cp = "These aren't the keys this mint's keyset was first used with here.", _i = /* @__PURE__ */ new Map();
function la(e, t) {
  const o = e.signer.getPublicKey(), n = Tn();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (_i.get(o) ?? Promise.resolve()).then(t, t);
  return _i.set(o, r.catch(() => {
  })), r;
}
async function ua(e, t, o) {
  aa(t, o);
  const n = Zl(o);
  return la(e, async () => {
    const r = await Hr(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(Cp), { code: "pin-mismatch" });
    r[t] || await ca(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function Dp(e, t, o) {
  const n = gt(t);
  aa(n, o);
  const r = { hash: Zl(o), at: Math.floor(Date.now() / 1e3) };
  return la(e, async () => {
    const s = await Hr(e), a = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await ca(e, { ...s, [n]: { hash: r.hash, at: a } }), { hash: r.hash, at: a };
  });
}
function Mp(e, t) {
  return la(e, async () => {
    const o = await Hr(e), n = t.filter((r) => qr.test(r.keysetId) && os.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await ca(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function Ip(e, t, o) {
  const n = Wr(e.signer.getPublicKey(), t), r = ac(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await $n(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await Qt(e, n, r), await da(e, t, r), r);
}
async function eu(e) {
  const t = await jr(e, Yl(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!qr.test(n) || !r || typeof r != "object"))
      for (const [s, a] of Object.entries(r)) sc(Number(s)) && Number.isSafeInteger(a) && ((o[n] ??= {})[s] = a);
  return o;
}
const Pi = /* @__PURE__ */ new Map();
async function da(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const i = await eu(e), u = i[t] ??= {};
    (u[String(o.lane)] ?? 0) >= o.next || (u[String(o.lane)] = o.next, await Qt(e, Yl(n), i));
  }, s = Tn();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const a = (Pi.get(n) ?? Promise.resolve()).then(r, r);
  return Pi.set(n, a.catch(() => {
  })), a;
}
function Lp(e, t, o) {
  const n = gt(t);
  return sc(o) ? Jr(e, ia(n), async () => {
    const r = await $n(e, n);
    if (r) return r;
    const s = { lane: o, next: Lu(o) };
    return await Qt(e, Wr(e.signer.getPublicKey(), n), s), await da(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function xp(e, t, o, n) {
  Bn(e);
  const r = gt(t);
  return await ua(e, r, n), Jr(e, ia(r), async () => {
    const s = await $n(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const a = e.seed();
    let i;
    try {
      i = Hl(a, r, o, s.next);
    } finally {
      a.fill(0);
    }
    if (i.next - 1 > ic(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const u = { lane: s.lane, next: i.next };
    return await Qt(e, Wr(e.signer.getPublicKey(), r), u), await da(e, r, u), { outputs: i.outputs.map(zl), from: s.next, next: i.next };
  });
}
function Up(e, t, o) {
  const n = gt(t);
  return Number.isSafeInteger(o) ? Jr(e, ia(n), async () => {
    const r = await $n(e, n);
    return !r || o <= r.next ? r : Ip(e, n, { lane: r.lane, next: Math.min(o, ic(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function $p(e, t, o) {
  Bn(e);
  const n = gt(t);
  return await ua(e, n, o), Jr(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = Rp(e.signer.getPublicKey(), n), s = await jr(e, r), a = Number.isSafeInteger(s?.next) && s.next >= ka ? s.next : ka;
    if (a > xu) throw new Error("Every trial counter of this keyset has been used.");
    const i = e.seed();
    let u;
    try {
      u = Hl(i, n, [1], a);
    } finally {
      i.fill(0);
    }
    return await Qt(e, r, { next: u.next }), zl(u.outputs[0]);
  });
}
const Ki = /* @__PURE__ */ new Map();
function Ge(e, t) {
  const o = e.getPublicKey(), n = Tn();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (Ki.get(o) ?? Promise.resolve()).then(t, t);
  return Ki.set(o, r.catch(() => {
  })), r;
}
const tu = "bitlogin:ecash:v1:", On = (e) => e.startsWith("local:"), nu = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`, ya = 5e3, Ai = 86400;
function Ri(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e) {
    const n = o?.id;
    typeof n == "string" && !t.has(n) && t.set(n, o);
  }
  return [...t.values()];
}
async function me(e, t) {
  const o = t.getPublicKey();
  try {
    const n = await e.get(tu + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? Ks(r.wallet) : null, a = [];
    for (const u of Array.isArray(r.tokens) ? r.tokens : []) {
      const c = u, d = cc(c.proofs);
      typeof c.event == "string" && c.event.length <= 80 && Mt(c.mint) && d?.length && a.push({ event: c.event, mint: Mt(c.mint), proofs: d });
    }
    const i = Array.isArray(r.gone) ? r.gone.filter((u) => typeof u == "string" && /^[0-9a-f]{64}$/u.test(u)).slice(-ya) : [];
    return {
      wallet: s,
      tokens: a,
      ...Number.isSafeInteger(r.walletAt) ? { walletAt: r.walletAt } : {},
      ...r.walletUnsent === !0 ? { walletUnsent: !0 } : {},
      ...i.length ? { gone: i } : {},
      ...Number.isSafeInteger(r.readAt) && r.readAt > 0 ? { readAt: r.readAt } : {}
    };
  } catch {
    return { wallet: null, tokens: [] };
  }
}
async function ot(e, t, o) {
  const n = t.getPublicKey(), r = {
    wallet: o.wallet ? lc(o.wallet) : null,
    tokens: o.tokens,
    ...o.walletAt ? { walletAt: o.walletAt } : {},
    ...o.walletUnsent ? { walletUnsent: !0 } : {},
    ...o.gone?.length ? { gone: o.gone.slice(-ya) } : {},
    ...o.readAt ? { readAt: o.readAt } : {}
  };
  await e.set(tu + n, t.nip44Encrypt(n, JSON.stringify(r)));
}
const Cr = (e, t) => ie(e) >= Math.min(2, t);
function ru(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: Rt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, qu(t)) });
}
function Bp(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const st = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: Bp(e.tokens),
  offline: t,
  unsaved: e.tokens.some((o) => On(o.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function Nn(e) {
  return Object.entries(await Hr(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function Yr(e) {
  const t = await eu(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function ou(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function Cn(e, t, o = [], n = []) {
  const r = Gu(e.trials, ...t.map((y) => y?.trials)), s = Vu(e.counters, ...t.map((y) => y?.counters), o), a = Fu(n, e.pins, ...t.map((y) => y?.pins)), { trials: i, counters: u, pins: c, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...a.length ? { pins: a } : {} };
}
async function Gp(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), a = await Yr(e), i = await me(n, o);
  if (!i.wallet || ou(i.wallet, Cn(i.wallet, [], a, await Nn(e)))) return null;
  const c = ((await r.queryQuorum({ kinds: [_n], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((p) => p.events).filter((p) => p.kind === _n && p.pubkey === s && D(p)).sort((p, g) => g.created_at - p.created_at || p.id.localeCompare(g.id))[0];
  let d = null;
  try {
    d = c ? Ks(o.nip44Decrypt(s, c.content)) : null;
  } catch {
    d = null;
  }
  const y = await Nn(e), f = await Ge(o, async () => {
    const p = await me(n, o);
    if (!p.wallet) return null;
    const g = !!d && !!c && c.created_at >= (p.walletAt ?? 0), v = Cn(g ? d : p.wallet, [p.wallet, d], a, y), m = zr(t, Math.max(p.walletAt ?? 0, c?.created_at ?? 0));
    return await ot(n, o, { ...p, wallet: v, walletAt: m, walletUnsent: !0 }), { wallet: v, at: m };
  });
  if (!f) return null;
  const w = await Qr(e, f.wallet, f.at);
  return Ge(o, async () => {
    const p = await me(n, o);
    return w && p.walletAt === f.at && (delete p.walletUnsent, await ot(n, o, p)), p;
  });
}
async function Qr(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: _n, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, lc(t)) });
  return Cr(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function Vp(e) {
  return st(await me(e.store, e.signer), !0);
}
async function Fp(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await me(o, t), a = Math.floor(e.now ?? Date.now() / 1e3), i = !s.readAt || a - s.readAt >= Ai || a < s.readAt, [u, c, d] = await Promise.all([
    n.queryQuorum({ kinds: [_n], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [Rt], authors: [r], limit: it.tokens }, 6e3),
    // Deletions since a day before the last full read, which is at most a day old: older ones were seen then, and their
    // records are in `gone`. One missed (another device's clock off) is read at the next full read, and until then its
    // record's proofs are left to the mint's word at the check.
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(Rt)], limit: it.tokens, ...i ? {} : { since: Math.max(0, s.readAt - Ai) } }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!c || !u || !d || c.respondedCount === 0) return st(s, !0);
  const y = (_, O) => _.filter((Y) => Y.kind === O && Y.pubkey === r && D(Y)), f = (_) => {
    try {
      return t.nip44Decrypt(r, _.content);
    } catch {
      return null;
    }
  }, w = y(u.outcomes.flatMap((_) => _.events), _n).sort((_, O) => O.created_at - _.created_at || _.id.localeCompare(O.id))[0], p = w && Ks(f(w) ?? "") || null, v = !!s.wallet && (!w || (s.walletAt ?? 0) > w.created_at) ? s.wallet : p ?? s.wallet;
  p?.pins?.length && await Mp(e, p.pins).catch(() => {
  });
  const m = v ? Cn(v, [p, s.wallet], await Yr(e), await Nn(e)) : null, E = Ri(c.outcomes.flatMap((_) => _.events)), S = new Set(s.gone ?? []), k = new Set(E.map((_) => _?.id).filter((_) => typeof _ == "string" && !S.has(_))), T = Ri(d.outcomes.flatMap((_) => _.events)).filter((_) => Array.isArray(_?.tags) && _.tags.some((O) => O[0] === "e" && typeof O[1] == "string" && k.has(O[1]))), N = y(T, 5).flatMap((_) => _.tags.filter((O) => O[0] === "e" && typeof O[1] == "string" && /^[0-9a-f]{64}$/u.test(O[1])).map((O) => O[1])), M = /* @__PURE__ */ new Set([...S, ...N]), L = /* @__PURE__ */ new Map();
  for (const _ of y(E.filter((O) => !M.has(O.id)), Rt)) L.set(_.id, _);
  const $ = [...L.values()].flatMap((_) => {
    const O = Uu(f(_) ?? "");
    return O ? [{ event: _.id, created_at: _.created_at, ...O }] : [];
  }), C = $u($, M), x = new Set(C.map((_) => _.event)), le = new Set(C.flatMap((_) => _.proofs.map((O) => O.secret))), F = new Set($.flatMap((_) => _.del)), Se = new Map($.map((_) => [_.event, _.proofs.map((O) => O.secret)])), _e = (_) => c.outcomes.every((O) => {
    const Y = new Set(O.events.map((re) => re.id));
    if (!Y.has(_)) return !0;
    const Ve = new Set([...Y].filter((re) => re !== _ && x.has(re)).flatMap((re) => Se.get(re) ?? []));
    return (Se.get(_) ?? []).every((re) => Ve.has(re));
  }), de = $.filter((_) => !x.has(_.event) && !M.has(_.event) && !F.has(_.event) && _.proofs.length > 0 && _.proofs.every((O) => le.has(O.secret)) && _e(_.event));
  if (de.length) {
    const _ = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...de.map((O) => ["e", O.event]), ["k", String(Rt)]], content: "" });
    await n.publishAll(_, 6e3).catch(() => []);
  }
  const Gn = new Set(C.flatMap((_) => _.proofs.map((O) => O.secret)));
  let Vn = Math.max(w?.created_at ?? 0, s.walletAt ?? 0) || void 0, to = !1;
  if (m && !ou(p, m)) {
    const _ = zr(e.now ?? Date.now() / 1e3, Vn);
    await Qr(e, m, _) ? Vn = _ : to = !0;
  }
  const pa = [.../* @__PURE__ */ new Set([...s.gone ?? [], ...N])].slice(-ya), vt = {
    wallet: m,
    tokens: [...C],
    ...Vn ? { walletAt: Vn } : {},
    ...to ? { walletUnsent: to } : {},
    ...pa.length ? { gone: pa } : {},
    ...i ? { readAt: a } : s.readAt ? { readAt: s.readAt } : {}
  }, bu = new Set($.flatMap((_) => _.del));
  for (const _ of s.tokens.filter((O) => !On(O.event))) {
    if (L.has(_.event) || M.has(_.event) || bu.has(_.event)) continue;
    const O = _.proofs.filter((Y) => !Gn.has(Y.secret));
    if (O.length !== 0) {
      for (const Y of O) Gn.add(Y.secret);
      vt.tokens.push({ event: _.event, mint: _.mint, proofs: O });
    }
  }
  const no = /* @__PURE__ */ new Map();
  for (const _ of s.tokens.filter((O) => On(O.event))) {
    const O = _.proofs.filter((Y) => !Gn.has(Y.secret));
    for (const Y of O) Gn.add(Y.secret);
    O.length && no.set(_.mint, [...no.get(_.mint) ?? [], ...O]);
  }
  const ro = [];
  for (const [_, O] of no) for (let Y = 0; Y < O.length; Y += it.proofsWritten) ro.push({ mint: _, proofs: O.slice(Y, Y + it.proofsWritten) });
  const ku = e.now ?? Date.now() / 1e3, ga = ro.map((_) => ru(t, _, ku)), Eu = await Promise.all(ga.map(async (_) => Cr(await n.publishAll(_, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [_, O] of ro.entries()) vt.tokens.push({ event: Eu[_] ? ga[_].id : nu(), ...O });
  const Su = await Ge(t, async () => {
    const _ = await me(o, t), O = new Set(s.tokens.map((Ve) => Ve.event)), Y = new Set(vt.tokens.flatMap((Ve) => Ve.proofs.map((re) => re.secret)));
    for (const Ve of _.tokens.filter((re) => !O.has(re.event))) {
      const re = Ve.proofs.filter((oo) => !Y.has(oo.secret));
      re.length && vt.tokens.push({ ...Ve, proofs: re });
      for (const oo of re) Y.add(oo.secret);
    }
    return await ot(o, t, vt), vt;
  });
  return st(Su, !1);
}
const zr = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function su(e, t) {
  return Ge(e.signer, async () => {
    const o = await me(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await ot(e.store, e.signer, n), n;
  });
}
async function qp(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(Mt).filter(Boolean))];
  if (r.length === 0 || r.length > it.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await Yr(e), a = await Nn(e), { wallet: i, at: u } = await Ge(o, async () => {
    const d = await me(n, o), y = (d.wallet?.trials ?? []).filter((p) => r.includes(p.mint)), f = Cn({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, a), w = zr(e.now ?? Date.now() / 1e3, d.walletAt);
    return await ot(n, o, { ...d, wallet: f, walletAt: w, walletUnsent: !0 }), { wallet: f, at: w };
  });
  if (!await Qr(e, i, u)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return st(await su(e, u), !1);
}
async function au(e, t, o) {
  const { signer: n, store: r, relays: s } = e, a = e.now ?? Date.now() / 1e3, i = new Set(t.destroy.filter((k) => typeof k == "string" && k.length <= 80)), u = t.keep.map((k) => ({ mint: Mt(k.mint), proofs: cc(k.proofs, 5e3) }));
  if (u.some((k) => !k.mint || !k.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const c = await Ge(n, async () => {
    const k = await me(r, n);
    {
      const L = /* @__PURE__ */ new Set();
      for (const $ of k.tokens.filter((C) => !i.has(C.event))) {
        On($.event) && $.proofs.length && $.proofs.every((C) => L.has(C.secret)) && i.add($.event);
        for (const C of $.proofs) L.add(C.secret);
      }
    }
    const T = new Set(k.tokens.filter((L) => !i.has(L.event)).flatMap((L) => L.proofs.map(($) => $.secret))), N = u.flatMap((L) => {
      const $ = [], C = L.proofs.filter((x) => !T.has(x.secret));
      for (let x = 0; x < C.length; x += it.proofsWritten) $.push({ event: nu(), mint: L.mint, proofs: C.slice(x, x + it.proofsWritten) });
      return $;
    }), M = {
      wallet: k.wallet,
      tokens: [...k.tokens.filter((L) => !i.has(L.event)), ...N],
      ...k.walletAt ? { walletAt: k.walletAt } : {},
      ...k.walletUnsent ? { walletUnsent: !0 } : {},
      ...k.gone?.length ? { gone: k.gone } : {},
      ...k.readAt ? { readAt: k.readAt } : {}
    };
    return await ot(r, n, M), { added: N, next: M };
  }), { added: d } = c;
  o?.(st(c.next, !1));
  const y = [...i].filter((k) => !On(k)), f = d.map((k, T) => ru(n, { mint: k.mint, proofs: k.proofs, ...y.length && T === 0 ? { del: y } : {} }, a)), w = n.getPublicKey(), p = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: vr, created_at: Math.floor(a), tags: [], content: n.nip44Encrypt(w, Bu({ ...t.history, created: f.map((k) => k.id), destroyed: y })) }) : null, [g, v] = await Promise.all([
    Promise.all(f.map(async (k) => Cr(await s.publishAll(k, 6e3).catch(() => []), s.relayUrls.length))),
    p ? s.publishAll(p, 6e3).then((k) => Cr(k, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), m = await Ge(n, async () => {
    const k = await me(r, n), T = new Map(d.flatMap((N, M) => g[M] ? [[N.event, f[M].id]] : []));
    for (const N of k.tokens) T.has(N.event) && (N.event = T.get(N.event));
    return await ot(r, n, k), k;
  }), E = g.every(Boolean);
  if (p && v && !E) {
    const k = n.signEvent({ kind: 5, created_at: Math.floor(a), tags: [["e", p.id], ["k", String(vr)]], content: "" });
    await s.publishAll(k, 6e3).catch(() => []);
  }
  if (y.length && E) {
    const k = n.signEvent({ kind: 5, created_at: Math.floor(a), tags: [...y.map((T) => ["e", T]), ["k", String(Rt)]], content: "" });
    await s.publishAll(k, 6e3).catch(() => []);
  }
  const S = await Gp(e, a);
  return st(S ? { ...m, wallet: S.wallet, ...S.walletAt ? { walletAt: S.walletAt } : {}, walletUnsent: !!S.walletUnsent } : m, !1);
}
async function Wp(e, t) {
  const { signer: o, store: n } = e, r = t, s = Mt(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const a = r.keysetId, i = r.outcome, u = await Yr(e), c = await Nn(e), { wallet: d, at: y } = await Ge(o, async () => {
    const f = await me(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const w = zr(e.now ?? Date.now() / 1e3, f.walletAt), p = Cn({ ...f.wallet, trials: Wu(f.wallet.trials, { mint: s, keysetId: a, outcome: i, at: w }) }, [], u, c);
    return await ot(n, o, { ...f, wallet: p, walletAt: w, walletUnsent: !0 }), { wallet: p, at: w };
  });
  return await Qr(e, d, y) ? st(await su(e, y), !1) : st(await Ge(o, () => me(n, o)), !1);
}
const Xr = "bitlogin:signer-guest:v1:", zt = "bitlogin:signer-grant-device-key:v1", Ft = (e) => btoa(String.fromCharCode(...e)), qt = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Wt = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function Zr(e) {
  const t = await Br(e);
  try {
    return Gr(t);
  } finally {
    b(t);
  }
}
async function ee(e, t) {
  const o = V(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(Xr + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(zt), a = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Wt(qt(r.iv)) }, s, Wt(qt(r.ciphertext))), i = JSON.parse(new TextDecoder().decode(a));
    return i.family !== o || typeof i.phrase != "string" ? null : { key: await Zr(i.phrase), phrase: i.phrase };
  } catch {
    return null;
  }
}
const Jp = [["https://*.bitblocks.network", "https://*.bitportal.network"]], jp = (e) => Jp.find((t) => t.includes(e))?.filter((t) => t !== e) ?? [];
async function Hp(e, t) {
  const o = V(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await ee(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  for (const c of jp(o)) {
    const d = await ee(e, c);
    if (!d) continue;
    try {
      await ur(e, o, d.phrase);
    } finally {
      b(d.key);
    }
    const y = await ee(e, o);
    if (!y) throw new Error("The guest could not be kept here.");
    return y;
  }
  const r = Dc(zi()), s = await e.getOrCreateDeviceKey(zt), a = crypto.getRandomValues(new Uint8Array(12)), i = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(Xr + o, JSON.stringify({ v: 1, iv: Ft(a), ciphertext: Ft(new Uint8Array(i)) }));
  const u = await ee(e, o);
  if (!u) throw new Error("The guest could not be kept here.");
  return u;
}
async function ko(e, t) {
  const o = V(t);
  o && await e.delete(Xr + o);
}
const Dr = "bitlogin:paired-guest:v1", Yp = 1200;
async function Ti(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await Zr(t);
  let r;
  try {
    r = P(n);
  } finally {
    b(n);
  }
  const s = await e.getOrCreateDeviceKey(zt), a = crypto.getRandomValues(new Uint8Array(12)), i = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(Dr, JSON.stringify({ v: 1, iv: Ft(a), ciphertext: Ft(new Uint8Array(i)) })), r;
}
async function Qp(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(Dr);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(zt), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Wt(qt(n.iv)) }, r, Wt(qt(n.ciphertext))), a = JSON.parse(new TextDecoder().decode(s));
    return typeof a.phrase != "string" || typeof a.at != "number" || t - a.at > Yp || t < a.at - 60 ? (await e.delete(Dr), null) : a.phrase;
  } catch {
    return null;
  }
}
async function zp(e) {
  await e.delete(Dr);
}
const ss = "bitlogin:carry-key:v1", Oi = "bitlogin:carry-sealed:v1", iu = 600, Xp = 60;
async function eo(e, t) {
  const o = await e.getOrCreateDeviceKey(zt), n = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: n }, o, new TextEncoder().encode(JSON.stringify(t)));
  return JSON.stringify({ v: 1, iv: Ft(n), ciphertext: Ft(new Uint8Array(r)) });
}
async function cu(e, t) {
  if (!t || typeof e.getOrCreateDeviceKey != "function") return null;
  const o = JSON.parse(t);
  if (o.v !== 1 || typeof o.iv != "string" || typeof o.ciphertext != "string") return null;
  const n = await e.getOrCreateDeviceKey(zt), r = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Wt(qt(o.iv)) }, n, Wt(qt(o.ciphertext)));
  return JSON.parse(new TextDecoder().decode(r));
}
async function Yn(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = P(o);
    return await e.set(ss, await eo(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    b(o);
  }
}
async function Qn(e, t) {
  try {
    const o = await cu(e, await e.get(ss));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > iu || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(ss).catch(() => {
    });
  }
}
async function Zp(e, t) {
  const o = Number(await e.get(Oi).catch(() => {
  }));
  return Number.isFinite(o) && t - o < Xp && t >= o ? !1 : (await e.set(Oi, String(Math.floor(t))), !0);
}
async function ur(e, t, o) {
  const n = V(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (await ee(e, n)) throw new Error("A guest is kept here already.");
  if (typeof o != "string" || !Ln(o)) throw new Error("That isn't a guest's phrase.");
  const r = await Zr(o);
  let s;
  try {
    s = P(r);
  } finally {
    b(r);
  }
  await e.set(Xr + n, await eo(e, { family: n, phrase: o }));
  const a = await ee(e, n);
  if (!a || P(a.key) !== s) throw new Error("The guest could not be kept here.");
  return b(a.key), s;
}
const eg = "bitlogin:signer-guest-apart:v1:";
async function tg(e, t, o) {
  const n = V(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (typeof o != "string" || !Ln(o)) throw new Error("That isn't a guest's phrase.");
  const r = await Zr(o);
  let s;
  try {
    s = P(r);
  } finally {
    b(r);
  }
  return await e.set(`${eg}${n}:${s}`, await eo(e, { family: n, phrase: o })), s;
}
const as = "bitlogin:window-guest-key:v1";
async function ng(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = P(o);
    return await e.set(as, await eo(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    b(o);
  }
}
async function rg(e, t) {
  try {
    const o = await cu(e, await e.get(as));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > iu || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(as).catch(() => {
    });
  }
}
async function lu(e, t, o) {
  const n = Ky(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...pr(t), ...pr(o)])));
  return Array.from(await ay(n, r, Ay), (s) => s.toString(16).padStart(2, "0")).join("");
}
const Q = () => Math.floor(Date.now() / 1e3), uu = 2e3, Ni = 9e4, og = 3e4, sg = 6e4, ag = 1500;
async function ln(e, t, o, n = uu, r = sg) {
  const s = /* @__PURE__ */ new Set(), a = [], i = [];
  let u = !1;
  const c = /* @__PURE__ */ new Map(), d = (p) => {
    const g = Math.min((c.get(p)?.wait ?? n) * 2, r);
    c.set(p, { at: Date.now() + g, wait: g });
  }, y = setInterval(() => {
    const p = Date.now();
    for (const g of a) {
      const v = c.get(g);
      v && p < v.at || g.connect().then(
        () => c.delete(g),
        () => d(g)
      );
    }
  }, n), f = e.map(async (p) => {
    const g = new Ht(p);
    a.push(g);
    try {
      const v = await g.subscribeLive(t, (m) => {
        s.has(m.id) || (s.add(m.id), o(m));
      });
      if (u) return void v.close();
      i.push(v);
    } catch {
      d(g);
    }
  });
  return await new Promise((p) => {
    let g = null;
    const v = () => {
      g && clearTimeout(g), p();
    };
    Promise.all(f).then(v);
    for (const m of f)
      m.then(() => {
        i.length && !g && (g = setTimeout(v, ag));
      });
  }), Object.assign(() => {
    u = !0, clearInterval(y);
    for (const p of i) p.close();
    for (const p of a) p.close();
  }, { reached: i.length });
}
const dr = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= Q();
}, ig = 9e4;
async function Ci(e) {
  if (e.qr && e.create) throw new Error("An account is made from a typed code only.");
  const t = oe(), o = P(t), n = new B(t.slice()), r = e.qr ? "" : Uo(e.code) || Ey(), s = Sy(), a = e.qr ? "" : await lu(r, s, o), i = e.qr ? "" : pc(r, s, o), u = e.qr ? await fc(e.qr.secret) : "", c = Q() + Math.min(e.ttlSec ?? (e.qr ? $o : Bo), e.qr ? $o : Bo), d = new G([...e.relayUrls]);
  let y = "waiting", f, w, p, g, v = null, m = () => {
  }, E = null, S = null, k = !1, T = null;
  const N = () => {
    k || (k = !0, T && clearTimeout(T), d.closeAll(), n.destroy?.(), b(t));
  }, M = (C) => {
    y === "paired" || y === "ended" || y === "expired" || (y = C, E && clearInterval(E), S && clearTimeout(S), m(), C === "paired" && (e.to || e.account) && v ? T = setTimeout(N, ig) : N());
  }, L = () => {
    if (y !== "waiting" && y !== "found") return;
    if (e.qr) {
      if (y !== "waiting") return;
      const x = n.nip44Encrypt(
        e.qr.phoneKey,
        JSON.stringify({ s: e.qr.secret, site: e.site, device: e.device, ...e.to ? { to: e.to } : {}, ...e.wants && e.to ? { wants: e.wants } : {}, ...e.account ? { account: e.account.key, page: e.account.page } : {} })
      );
      d.publishAll(n.signEvent({ kind: De, created_at: Q(), tags: [[gc, u], ["expiration", String(c)]], content: x }), 4e3).catch(() => []);
      return;
    }
    const C = n.signEvent({
      kind: De,
      created_at: Q(),
      tags: [[Ry, a], ["nswp:origin", e.site], ["expiration", String(c)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: i, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {}, ...e.wants && e.to ? { wants: e.wants } : {}, ...e.account && !e.create ? { account: e.account.key, page: e.account.page } : {} })
    });
    d.publishAll(C, 4e3).catch(() => []);
  };
  let $ = !1;
  return m = await ln(e.relayUrls, { kinds: [De], "#p": [o], since: Q() - 10 }, (C) => {
    if (y !== "waiting" && y !== "found" && y !== "picked" || dr(C) || e.qr && C.pubkey !== e.qr.phoneKey) return;
    let x = null, le = null;
    try {
      const _e = JSON.parse(C.content);
      typeof _e.senderPublicKey == "string" && typeof _e.payload == "string" && (x = { senderPublicKey: _e.senderPublicKey, payload: _e.payload });
      const de = _e.account;
      e.account && de && typeof de == "object" && typeof de.senderPublicKey == "string" && typeof de.payload == "string" && (le = { senderPublicKey: de.senderPublicKey, payload: de.payload });
    } catch {
      x = null;
    }
    if (!x && le && !e.to) {
      if (y !== "found" || C.pubkey !== v) return;
      g = le, M("paired");
      return;
    }
    if (x) {
      if (y !== (e.create ? "picked" : "found") || C.pubkey !== v) return;
      if (e.to) {
        p = x, le && (g = le), M("paired");
        return;
      }
      try {
        w = Al(x, t);
      } catch {
        return;
      }
      M("paired");
      return;
    }
    let F;
    try {
      F = JSON.parse(n.nip44Decrypt(C.pubkey, C.content));
    } catch {
      return;
    }
    const Se = e.qr;
    if (Se && y === "waiting" && !$ && typeof F.n == "string" && /^[0-9a-f]{32}$/u.test(F.n)) {
      $ = !0, hc(Se.secret, Se.phoneKey, o, e.to ?? e.account?.key ?? "", F.n).then((_e) => {
        y === "waiting" && (v = Se.phoneKey, f = _e, y = "found");
      });
      return;
    }
    if (Se && F.end === !0 && y === "waiting") return M("ended");
    if (!Se && y === "waiting" && Number.isSafeInteger(F.found) && F.found >= 10 && F.found <= 99) {
      if (Uo(F.code) !== r) return;
      v = C.pubkey, f = e.create ? wc() : F.found, y = "found";
      return;
    }
    if (e.create && y === "found" && C.pubkey === v && F.pick !== void 0) {
      if (F.pick !== f) return M("ended");
      y = "picked", S && clearTimeout(S), S = setTimeout(() => M("expired"), Ty * 1e3);
      return;
    }
    F.end === !0 && C.pubkey === v && M("ended");
  }), L(), E = setInterval(L, e.republishMs ?? 2e3), S = setTimeout(() => M("expired"), Math.max(0, c - Q()) * 1e3), {
    code: r,
    expires: c,
    state: () => ({ status: y, ...f !== void 0 ? { number: f } : {}, ...w ? { opened: w } : {}, ...p ? { sealed: p } : {}, ...g ? { account: g } : {}, ...y === "picked" && v ? { phone: v } : {} }),
    async send(C) {
      if (y !== "picked" || !v) throw new Error("No phone typed this headset's number.");
      const x = n.signEvent({ kind: De, created_at: Q(), tags: [["p", v], ["expiration", String(Q() + Go)]], content: C });
      await d.publishAll(x, 6e3);
    },
    cancel: () => {
      M("ended"), N();
    },
    async tell(C) {
      if (!(y !== "paired" || k || !v))
        try {
          const x = n.nip44Encrypt(v, JSON.stringify({ signedIn: C }));
          await d.publishAll(n.signEvent({ kind: De, created_at: Q(), tags: [["p", v], ["expiration", String(Q() + Go)]], content: x }), 6e3);
        } finally {
          N();
        }
    }
  };
}
function Di(e) {
  const t = new B(oe()), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = async (d) => {
    if (n.has(d.id)) return;
    let y = () => {
    };
    const f = { said: null, heard: new Promise((w) => y = w), close: () => {
    }, hear: () => y() };
    n.set(d.id, f), f.close = await ln(e.relayUrls, { kinds: [De], "#p": [t.getPublicKey()], since: Q() - 10 }, (w) => {
      if (!(w.pubkey !== d.key || dr(w)))
        try {
          const p = JSON.parse(t.nip44Decrypt(d.key, w.content));
          if (typeof p.signedIn != "boolean") return;
          f.said = p.signedIn, f.hear();
        } catch {
        }
    });
  };
  let s = null;
  const a = () => {
    s && (s.close(), s.settle && clearTimeout(s.settle));
  };
  let i = null;
  const u = () => {
    i?.(), i = null;
  }, c = async (d, y, f = 0) => {
    u();
    const w = new G([...e.relayUrls]), p = () => w.publishAll(t.signEvent({ kind: De, created_at: Q(), tags: [["p", d.key], ["e", d.id], ["expiration", String(Q() + Go)]], content: y }), 6e3);
    try {
      await p();
    } catch (m) {
      throw w.closeAll(), m;
    }
    if (f <= 0) return w.closeAll();
    const g = setInterval(() => void p().catch(() => []), uu), v = setTimeout(u, f);
    i = () => {
      clearInterval(g), clearTimeout(v), w.closeAll();
    };
  };
  return {
    async find(d, { waitMs: y = 6e3, settleMs: f = 2e3 } = {}) {
      const w = Uo(d);
      if (!w) return [];
      const p = /* @__PURE__ */ new Map();
      await new Promise((v) => {
        let m = null, E = () => {
        };
        const S = () => {
          E(), v();
        }, k = setTimeout(S, y);
        ln(e.relayUrls, { kinds: [De], since: Q() - Bo }, (T) => {
          const N = Oy(T, Q());
          if (!N || N.hint !== pc(w, N.salt, N.key)) return;
          const M = p.get(N.key);
          (!M || M.at <= N.at) && p.set(N.key, N), m || (m = setTimeout(() => {
            clearTimeout(k), S();
          }, f));
        }).then((T) => E = T);
      });
      const g = [];
      for (const v of [...p.values()].sort((m, E) => E.at - m.at).slice(0, ky))
        await lu(w, v.salt, v.key) === v.hash && (o.set(v.key, w), g.push(v));
      return g;
    },
    async found(d) {
      if (d.qr) {
        if (!s || !s.heard.has(d.id)) throw new Error("That device didn't answer this phone's code.");
        const w = Array.from(crypto.getRandomValues(new Uint8Array(16)), (g) => g.toString(16).padStart(2, "0")).join(""), p = await hc(s.secret, t.getPublicKey(), d.key, d.to ?? d.account ?? "", w);
        return await c(d, t.nip44Encrypt(d.key, JSON.stringify({ n: w })), Ni), p;
      }
      const y = o.get(d.key);
      if (!y) throw new Error("That headset wasn't found by its code here.");
      const f = wc();
      return await c(d, t.nip44Encrypt(d.key, JSON.stringify({ found: f, code: y })), Ni), f;
    },
    async end(d) {
      await c(d, t.nip44Encrypt(d.key, JSON.stringify({ end: !0 })));
    },
    async answer(d, y, f) {
      await r(d).catch(() => {
      }), await c(d, JSON.stringify({ ...y ?? {}, ...f ? { account: f } : {} }), og);
    },
    async outcome(d, { waitMs: y = 45e3 } = {}) {
      const f = n.get(d.id);
      return f ? (await Promise.race([f.heard, new Promise((w) => setTimeout(w, y))]), f.close(), n.delete(d.id), f.said !== null && u(), f.said) : null;
    },
    stop: () => {
      u(), a();
    },
    async qrShow(d) {
      a();
      const y = my(), f = await fc(y), w = Q() + $o, p = { secret: y, expires: w, heard: /* @__PURE__ */ new Map(), settled: !1, close: () => {
      }, settle: null };
      s = p;
      const g = await ln(e.relayUrls, { kinds: [De], since: Q() - 10 }, (v) => {
        if (s !== p || p.settled || dr(v) || v.tags.find((S) => S[0] === gc)?.[1] !== f) return;
        let m;
        try {
          m = t.nip44Decrypt(v.pubkey, v.content);
        } catch {
          return;
        }
        const E = _y(v, m, y, Q());
        E && (p.heard.set(E.id, E), p.settle ??= setTimeout(() => {
          p.settled = !0, p.close();
        }, Py));
      });
      return s !== p ? g() : p.close = g, g.reached === 0 ? (s === p && (a(), s = null), { unreachable: !0 }) : { text: by(d, t.getPublicKey(), y), expires: w };
    },
    qrPoll() {
      if (!s) return { status: "expired" };
      const d = /* @__PURE__ */ new Map();
      for (const y of s.heard.values()) d.set(y.key, y);
      return s.settled ? d.size === 1 ? { status: "found", offers: [...d.values()] } : { status: "two", offers: [...d.values()] } : Q() >= s.expires ? (a(), { status: "expired" }) : { status: "waiting" };
    },
    async pick(d, y, { waitMs: f = 25e3 } = {}) {
      const w = t.getPublicKey();
      return new Promise((p) => {
        let g = () => {
        }, v = !1;
        const m = (S) => {
          v || (v = !0, clearTimeout(E), g(), p(S));
        }, E = setTimeout(() => m(null), f);
        ln(e.relayUrls, { kinds: [De], "#p": [w], since: Q() - 10 }, (S) => {
          if (!(S.pubkey !== d.key || dr(S)))
            try {
              const k = JSON.parse(S.content).phrase;
              if (!k || typeof k.senderPublicKey != "string" || typeof k.payload != "string") return;
              const T = JSON.parse(t.nip44Decrypt(k.senderPublicKey, k.payload));
              typeof T.phrase == "string" && m(T.phrase);
            } catch {
            }
        }).then((S) => {
          if (g = S, v) return S();
          c(d, t.nip44Encrypt(d.key, JSON.stringify({ pick: y }))).catch(() => m(null));
        });
      });
    }
  };
}
const Mi = (e) => e.then(
  () => {
  },
  () => {
  }
);
class cg {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, o) {
    if (t === null) {
      const a = Promise.all([this.alone, ...this.lanes.values()]).then(o, o);
      return this.alone = Mi(a), this.lanes.clear(), a;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(o, o);
    return this.lanes.set(t, Mi(r)), r;
  }
}
const lg = 3 * 6e4;
class ug {
  constructor(t, o = Date.now, n = (r, s) => new Ht(r, { connectTimeoutMs: s })) {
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
    return o === void 0 ? !1 : this.now() - o < lg ? !0 : (this.failedAt.delete(t), !1);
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
function dg(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const yg = {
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
}, fg = /* @__PURE__ */ new Set(["loadProfile", "profileContent", "ecashMints"]);
function hg(e) {
  return e.startsWith("nip46") || e === "ecashPeek" || e === "drivePeek" || e === "receiptsPeek" || fg.has(e);
}
function wg(e) {
  return yg[e] ?? null;
}
const du = "bitlogin:account-handoff:v1", fa = /^[0-9a-f]{64}$/u, Ii = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Li = (e) => typeof e == "string" && fa.test(e) ? Uint8Array.from(e.match(/.{2}/gu), (t) => Number.parseInt(t, 16)) : null, xi = (e) => !!e && typeof e == "object" && typeof e.id == "string" && typeof e.pubkey == "string";
function pg(e, t, o, n) {
  if (!fa.test(t)) throw new Error("No key to seal to.");
  if (Sn(o) !== o) throw new Error("That is not a page's address.");
  const r = oe();
  try {
    const s = new B(r.slice()), a = JSON.stringify({
      purpose: du,
      site: o,
      at: Math.floor(n),
      key: Ii(e.everydayPrivateKey),
      accountId: e.accountId,
      recoveryPublicKey: e.recoveryPublicKey,
      activeCredentialEvent: e.activeCredentialEvent,
      activeRecoveryEvent: e.activeRecoveryEvent,
      ...e.connectionVaultRoot ? { vaultRoot: Ii(e.connectionVaultRoot) } : {},
      ...typeof e.vaultEnabled == "boolean" ? { vaultEnabled: e.vaultEnabled } : {},
      ...typeof e.everydayKeyDerived == "boolean" ? { everydayKeyDerived: e.everydayKeyDerived } : {}
    });
    return { senderPublicKey: s.getPublicKey(), payload: s.nip44Encrypt(t, a) };
  } finally {
    r.fill(0);
  }
}
function gg(e, t) {
  let o;
  try {
    o = JSON.parse(e);
  } catch {
    throw new Error("That isn't a sign-in.");
  }
  if (o.purpose !== du) throw new Error("That isn't a sign-in for this page.");
  if (o.site !== t) throw new Error("That sign-in is for another address.");
  const n = Li(o.key);
  if (!n || typeof o.accountId != "string" || typeof o.recoveryPublicKey != "string" || !fa.test(o.recoveryPublicKey) || !xi(o.activeCredentialEvent) || !xi(o.activeRecoveryEvent))
    throw n && n.fill(0), new Error("That isn't a sign-in.");
  const r = Li(o.vaultRoot);
  return {
    everydayPrivateKey: n,
    accountId: o.accountId,
    recoveryPublicKey: o.recoveryPublicKey,
    activeCredentialEvent: o.activeCredentialEvent,
    activeRecoveryEvent: o.activeRecoveryEvent,
    ...r ? { connectionVaultRoot: r } : {},
    ...typeof o.vaultEnabled == "boolean" ? { vaultEnabled: o.vaultEnabled } : {},
    everydayKeyDerived: o.everydayKeyDerived === !0
  };
}
const vg = 24 * 3600, mg = 12 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = Xy(globalThis.fetch.bind(globalThis), U()));
const l = {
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
let he = null, xe = null, Ui = Yy, zn = Zy, we = null, Eo = null, Xn = null, I = null, K = [...kc], W = [...Ec];
const h = new yw();
h.onClosedUnder = () => Sg();
let is = !1, cs = !1;
function $i(e) {
  is || (K = e.vaultRelays), cs || (W = e.discoveryRelays);
}
const bg = 1500, ha = new cg();
let A = null, So = Date.now();
const kg = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), yu = "bitlogin:taken-back:v1:";
async function Bi(e) {
  try {
    const t = await h.get(yu + e);
    return (t ? dc(JSON.parse(t)) : null) ?? Io;
  } catch {
    return Io;
  }
}
function Zn(e, t) {
  try {
    return dc(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function Ce() {
  Z(), A && b(A), A = null;
}
cy(Ce);
ly((e) => {
  if (A) {
    if (e === "off") {
      b(A), A = null;
      return;
    }
    Ce(), tt({ notify: "locked" });
  }
});
let gn = !1, vn = null;
async function un() {
  l.signerOnly && l.site && await h.set(vl(l.site), "1").catch(() => {
  });
}
let yr = "";
function $e() {
  return vn !== null && l.signer === vn;
}
const Eg = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Sg() {
  gn || (gn = !0, _g().finally(() => gn = !1));
}
async function _g() {
  if (!l.signer || !l.everydayPrivateKey || $e()) return;
  const e = l.signer, t = e.getPublicKey(), o = l.signerOnly, n = l.site;
  await vw(
    () => ww(h, { pubkey: t, signerOnly: o, site: n, keptSlot: z(t) }),
    () => l.signer === e
  ) !== !1 || l.signer !== e || !l.everydayPrivateKey || (vn = e, yr = t, Kg(l.everydayPrivateKey.slice(), [...l.relays]), tt({ notify: "signed-out", why: "storage-cleared" }), ha.run(null, async () => {
    l.signer === e && Ce();
  }).catch(() => {
  }).finally(() => {
    vn === e && (vn = null);
  }));
}
async function Pg(e) {
  const t = Ie, o = bw(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...K])].slice(0, 16), r = dn(n);
  try {
    const s = await au({ signer: t.signer, store: new Js(), relays: r }, o);
    if (s.unsaved) throw new Error(Ew(kw(o.keep)));
    return { ...s, mints: [...new Set(s.tokens.map((a) => a.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function Gi() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const fu = 60 * 6e4;
let hu = fu, Ie = null;
function Kg(e, t) {
  Vi(), Ie = { signer: new B(e), relays: t, timer: setTimeout(Vi, hu) };
}
function Vi() {
  Ie && (clearTimeout(Ie.timer), Ie.signer.destroy(), Ie = null);
}
async function Et() {
  const e = await Ke(h);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !A && (await je(h) === "locked" || (await ne(h)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, sr.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function R() {
  if ($e()) throw new Error(Eg);
  if (!l.signer || !l.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: l.signer, everydayPrivateKey: l.everydayPrivateKey };
}
function pe() {
  const e = R();
  if (!l.signerOnly || l.app || !l.site) throw new Error("refused");
  return { ...e, site: l.site };
}
const ls = "bitlogin:world-counts:v1:", Ag = "bitlogin:follows-seen:v1:", Rg = "bitlogin:bag-kept:v1:", Tg = "bitlogin:bag-day:v1:", us = /* @__PURE__ */ new Map(), ds = new Xw();
let St = null;
async function Og(e, t) {
  const o = e.getPublicKey();
  if (!t && St && St.of === o && Date.now() - St.at < 6e5) return St.setting;
  const n = q([...K].slice(0, 8));
  try {
    const r = await Dl({ signer: e, store: h, relays: n }).catch(() => ({ relay: "", on: !1, at: 0 }));
    return St?.of !== o && ds.clear(), St = { of: o, setting: r, at: Date.now() }, r;
  } finally {
    n.closeAll();
  }
}
async function ye(e, t, o, n = !0) {
  const r = `${ls}${e}:${t}`;
  let s = us.get(r);
  if (!s)
    try {
      const c = n ? JSON.parse(await h.get(r) ?? "[]") : [];
      s = Array.isArray(c) ? c.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-o.hourly) : [];
    } catch {
      s = [];
    }
  const a = Rd(o, s), i = Date.now(), u = a.take(i);
  return us.set(r, a.times()), u && n && await h.set(r, JSON.stringify(a.times())).catch(() => {
  }), u;
}
function _o() {
  if (!l.signerOnly || !l.app) throw new Error("refused");
  return l.app;
}
function Z() {
  fr.closeAll(), l.signer?.destroy(), l.everydayPrivateKey && l.everydayPrivateKey.fill(0), l.signer = null, l.everydayPrivateKey = null, l.accountId = null, l.recoveryPublicKey = null, l.activeCredentialEvent = null, l.activeRecoveryEvent = null, l.everydayKeyDerived = !1, l.vault?.destroy(), l.vault = null, l.connectionVaultRoot && l.connectionVaultRoot.fill(0), l.connectionVaultRoot = null, l.vaultKnown = !1, l.signerOnly = !1, l.app = null, l.site = null, l.profile = null, l.remember = !1, l.grantAt = null, l.relays = [], l.family = null, l.memberOf = null, l.guest = null, l.device = null, l.deviceGrant = null, l.vr = !1, l.more = [], l.pendingRecovery && (l.pendingRecovery.recoveryPrivateKey.fill(0), l.pendingRecovery.everydayPrivateKey.fill(0), l.pendingRecovery = null);
}
function Fi(e) {
  return Z(), l.pendingRecovery = e, l.signer = new B(e.everydayPrivateKey), l.everydayPrivateKey = e.everydayPrivateKey, l.accountId = e.accountId, l.recoveryPublicKey = e.recoveryPublicKey, l.activeRecoveryEvent = e.currentRecoveryEvent, l.everydayKeyDerived = e.everydayKeyDerived, ys(
    e.currentRecoveryPayload.connection_vault_root ? ue(e.currentRecoveryPayload.connection_vault_root) : void 0
  ), ws(), {
    everydayPublicKey: e.everydayPublicKey,
    accountId: e.accountId,
    generalRelays: e.generalRelays,
    dmRelays: e.dmRelays,
    chainWarning: e.chainWarning,
    everydayKeyDerived: e.everydayKeyDerived
  };
}
function ys(e, t) {
  l.connectionVaultRoot = e ?? null, l.vaultKnown = !0, l.vault = null, t && b(t);
}
async function Pe() {
  if (gn || $e() || !l.everydayPrivateKey || !l.accountId || !l.recoveryPublicKey || !l.activeCredentialEvent || !l.activeRecoveryEvent)
    return;
  const e = await Ke(h);
  e && !A && (await ar(h), await fs());
  const t = {
    everydayPrivateKey: l.everydayPrivateKey,
    accountId: l.accountId,
    recoveryPublicKey: l.recoveryPublicKey,
    activeCredentialEvent: l.activeCredentialEvent,
    activeRecoveryEvent: l.activeRecoveryEvent,
    ...l.connectionVaultRoot ? { connectionVaultRoot: l.connectionVaultRoot } : {},
    ...l.vaultKnown ? { vaultEnabled: l.connectionVaultRoot !== null } : {},
    everydayKeyDerived: l.everydayKeyDerived
  }, o = e && A ? A : null;
  await Ct(h, t, o);
  const n = P(l.everydayPrivateKey);
  await Ct(h, t, o, z(n));
  const r = Jo(await ne(h), n, Date.now() / 1e3);
  for (const s of r.dropped) await Ae(h, z(s));
  await Ne(h, r.list), await wu();
}
async function fs() {
  for (const e of await ne(h)) await Ae(h, z(e.pubkey));
  await Ne(h, []);
}
async function qi(e, t) {
  const o = l.everydayPrivateKey ? P(l.everydayPrivateKey) : "";
  let n = await ne(h);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await Dt(h, e, z(r.pubkey));
    s ? (await Ct(h, s, t, z(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await Ae(h, z(r.pubkey)), n = lr(n, r.pubkey));
  }
  await Ne(h, n);
}
async function Ng(e) {
  const t = It(await h.get(Lt).catch(() => {
  }));
  if (!t) return null;
  const o = await Dt(h, A).catch(() => null);
  if (!o || P(o.everydayPrivateKey) !== t.pubkey) return null;
  Z(), l.signer = new B(o.everydayPrivateKey), l.everydayPrivateKey = o.everydayPrivateKey, l.signerOnly = !0, l.app = null, l.site = e, await un(), l.remember = !1, l.profile = null, l.relays = [], l.more = [...xa];
  const n = (await ne(h).catch(() => [])).find((a) => a.pubkey === t.pubkey), r = n?.name || t.name, s = op(await Fr(h), e, t.pubkey);
  return {
    restored: !0,
    everydayPublicKey: t.pubkey,
    until: Math.floor(Date.now() / 1e3) + mg,
    ...r ? { name: r } : {},
    ...n?.picture ? { profile: { picture: n.picture } } : {},
    signed: [],
    more: [...xa],
    visitor: !0,
    ...s ? { noAsk: !0 } : {}
  };
}
async function tn(e) {
  let t = "";
  const o = await Dt(h, A, e, (n) => t = n);
  return o ? (Z(), l.signer = new B(o.everydayPrivateKey), l.everydayPrivateKey = o.everydayPrivateKey, l.accountId = o.accountId, l.recoveryPublicKey = o.recoveryPublicKey, l.activeCredentialEvent = o.activeCredentialEvent, l.activeRecoveryEvent = o.activeRecoveryEvent, l.everydayKeyDerived = o.everydayKeyDerived ?? !1, l.connectionVaultRoot = o.connectionVaultRoot ?? null, l.vaultKnown = o.vaultEnabled !== void 0, await wu(), vu(), {
    restored: !0,
    everydayPublicKey: l.signer.getPublicKey(),
    accountId: o.accountId,
    everydayKeyDerived: l.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function wu() {
  if (!l.signer || gn || $e()) return;
  const e = l.signer.getPublicKey(), t = It(await h.get(Lt).catch(() => {
  }))?.pubkey ?? "";
  await $y(h, { pubkey: e, npub: wn(e) }), t !== e && pu();
}
async function nn() {
  const e = It(await h.get(Lt).catch(() => {
  }));
  await xy(h), e && pu();
}
function pu() {
  try {
    if (typeof BroadcastChannel > "u") return;
    const e = new BroadcastChannel(Uy);
    e.postMessage({ account: !0 }), e.close();
  } catch {
  }
}
function U() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const Po = "bitlogin:held:v1:", wa = 3e3, Wi = 2500, fr = new ug(wa), q = (e) => {
  const t = new G(e, {
    connectTimeoutMs: wa,
    connectionFor: fr.connectionFor,
    notWaitedFor: fr.notWaitedFor,
    heard: fr.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = Wi) => o(n, Math.min(r, Wi)), t;
}, Cg = 1500, dn = (e) => {
  const t = q(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, Cg), t;
}, _t = (e) => pp(e, (t) => q([t]));
function qe() {
  if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
}
function Ko(e) {
  if (e === void 0) return U();
  const t = Re(e);
  if (!t || !Ye(U())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function hs() {
  if (!l.signer) throw new Error("No identity is unlocked in this session.");
  if (!l.connectionVaultRoot)
    throw new Error(
      l.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return l.vault ??= new cw(l.connectionVaultRoot.slice()), l.vault;
}
function rn(e) {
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
async function hr() {
  const e = hs(), t = await e.listConnections({ relayUrls: K, store: h });
  return {
    vault: e,
    connections: t.connections.filter((o) => o.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function Ao(e) {
  const { vault: t, connections: o } = await hr(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let yt = null, Be = null;
function Ji(e) {
  tt({ notify: "nip46-auth-url", url: e });
}
function on() {
  if (!yt) throw new Error("No remote signer is connected.");
  return yt;
}
function er() {
  Be && (Be.abort.abort(), b(Be.clientSecretKey), Be = null);
}
function gu(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function ji(e, t) {
  yt && gu(yt.client), yt = { client: e, userPubkey: t };
}
async function Pt(e) {
  const { signer: t } = R();
  if (!l.signerOnly || !l.vr || !l.site) throw new Error("refused");
  const o = t.getPublicKey(), n = q([.../* @__PURE__ */ new Set([...l.relays, ...K])].slice(0, 12));
  let r = [];
  try {
    const u = (await n.queryQuorum({ kinds: [La], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events).filter((c) => c.kind === La && c.pubkey === o && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
    r = [...new Set((u?.tags ?? []).filter((c) => c[0] === "relay").map((c) => Cd(c[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = Gw(t, Bw(e, l.site), Date.now() / 1e3), a = q(r);
  try {
    return (await a.publishAll(s, 6e3)).filter((i) => i.result.ok).length;
  } finally {
    a.closeAll();
  }
}
async function Hi(e) {
  const { signer: t } = R(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(J);
  const n = [.../* @__PURE__ */ new Set([...l.relays, ...W, ...K])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${J}`);
  const r = q(n);
  let s, a = !1;
  try {
    const i = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    a = i.respondedCount > 0, s = i.outcomes.flatMap((u) => u.events).filter((u) => u.kind === e.kind && u.pubkey === o && D(u)).sort((u, c) => c.created_at - u.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!a) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${J[0].toLowerCase()}${J.slice(1)}`);
  if (e.kind === 0 && !jy(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${J}`);
  if (e.kind === 10002 && !Hy(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${J}`);
}
let mn = null;
const Ro = () => {
  const e = mn;
  if (mn = null, !!e) {
    e.wait();
    for (const t of e.closers)
      try {
        t();
      } catch {
      }
  }
};
async function ws() {
  if (!l.everydayPrivateKey || l.signerOnly) return;
  const e = Math.floor(Date.now() / 1e3);
  await h.set(sn(P(l.everydayPrivateKey)), Do({ at: e, checkedAt: e, seenAt: 0 })).catch(() => {
  }), vu();
}
async function vu() {
  if (!l.signer || !ps()) return;
  const e = l.signer, t = U(), o = e.getPublicKey(), n = `${Tt}:${o}`, s = ((u) => {
    try {
      return typeof u == "string" ? xo(JSON.parse(u)) : null;
    } catch {
      return null;
    }
  })(await h.get(n).catch(() => {
  })) ?? Ua;
  if (!$a(s, t)) return;
  const a = [.../* @__PURE__ */ new Set([...X(l.relays), ...K])].slice(0, 12), i = q(a);
  try {
    const u = await i.queryQuorum({ kinds: [ct], authors: [o], "#d": [Tt], limit: 2 }, 5e3);
    if (u.respondedCount < Math.min(2, a.length) || l.signer !== e) return;
    const c = Date.now() / 1e3, d = uc(u.outcomes.flatMap((v) => v.events), o, Tt, c);
    let y = null;
    if (d) {
      try {
        y = xo(JSON.parse(e.nip44Decrypt(o, d.content)));
      } catch {
        y = null;
      }
      if (!y) return;
    }
    const f = Ba(y ?? Ua, s);
    if (!$a(f, t)) return void await h.set(n, io(f)).catch(() => {
    });
    const w = Ba(f, { apps: [{ site: t, at: Math.floor(c) }] }), p = e.signEvent({
      kind: ct,
      created_at: Math.max(Math.floor(c), (d?.created_at ?? 0) + 1),
      tags: [["d", Tt]],
      content: e.nip44Encrypt(o, io(w))
    });
    ie(await i.publishAll(p, 6e3)) >= Math.min(2, a.length) && await h.set(n, io(w)).catch(() => {
    });
  } catch {
  } finally {
    i.closeAll();
  }
}
async function Yi(e, t, o) {
  const n = Id(e), r = async () => Md(await h.get(n).catch(() => {
  }), Date.now() / 1e3);
  let s = o ? null : await r();
  for (let y = 0; s?.pending && y < 6e3; y += 300)
    await new Promise((f) => setTimeout(f, 300)), s = await r();
  if (s?.pending) return null;
  if (s) return s;
  const a = Date.now() / 1e3;
  await h.set(n, JSON.stringify({ at: Math.floor(a), pending: !0 })).catch(() => {
  });
  const i = q(t);
  let u, c;
  try {
    [u, c] = await Promise.all([
      i.queryQuorum({ kinds: [ct], authors: [e], "#d": [rr], limit: 2 }, 5e3),
      i.queryQuorum({ kinds: [We], authors: [e], limit: 2 }, 5e3)
    ]);
  } catch (y) {
    throw await h.delete(n).catch(() => {
    }), y;
  } finally {
    i.closeAll();
  }
  const d = { at: Math.floor(a), asked: t.length, answered: u.respondedCount, records: u.outcomes.flatMap((y) => y.events).slice(0, 24), lists: c.outcomes.flatMap((y) => y.events).slice(0, 24) };
  return await h.set(n, JSON.stringify(d)).catch(() => {
  }), d;
}
async function To(e, t, o) {
  const n = Od(await h.get(Ia(e)).catch(() => {
  }));
  if (!t) return n;
  const r = n ? Mo(n, t, o) : t;
  return await h.set(Ia(e), Lo(r)).catch(() => {
  }), r;
}
let mu = !1;
const ps = () => !l.signerOnly && !l.deviceGrant && !mu && !!U() && !Td.includes(U()), Dg = "bitlogin:lifted:v1:", gs = "bitlogin:guest-more:v1:";
async function Qi(e, t, o) {
  try {
    const n = JSON.parse(await h.get(gs + e) ?? "null");
    return !n || n.v !== 1 || n.pubkey !== t || typeof n.until != "number" || o >= n.until ? [] : se(n.more);
  } catch {
    return [];
  }
}
function tr(e) {
  const t = e, o = Sn(t.site);
  if (!o) throw new Error("Not a site.");
  const n = typeof t.family == "string" && V(t.family) && ae(o, t.family) ? t.family : null;
  return { site: o, family: n };
}
function nr(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 2e5 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const fe = (e) => Object.assign(new Error(`carry: ${e}`), { code: `carry-${e}` });
async function vs(e, t, o = "") {
  if (l.signerOnly && !gi.has(e) && !(l.vr && Mw.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (l.signerOnly && !gi.has(e) && !Iw(e, t, (n) => Pa.some((r) => r.pubkey === n) || Te(U())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (l.deviceGrant && !Nw.has(e)) throw Object.assign(new Error(By), { code: "from-phone" });
  if (!A) {
    const n = uy();
    n && await Ke(h) ? A = n : n && b(n);
  }
  switch (A && e !== "configure" && !dy() && Date.now() - So > sr.idleSec * 1e3 && Ce(), kg.has(e) || (So = Date.now(), yy()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return Et();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (R(), await Ke(h) && !A) throw new Error("Unlock first.");
      const n = await vy(h, t.pin, A ?? void 0);
      return await qi(A, n), A && b(A), A = n, await Pe(), Wn(n), Et();
    }
    case "lockSetDevice": {
      if (R(), !A) throw new Error("Turn the lock on first.");
      const n = t, r = ue(String(n.prfOutput));
      try {
        await gy(h, A, String(n.credentialId), r);
      } finally {
        b(r);
      }
      return Et();
    }
    case "lockRemoveDevice": {
      if (R(), !A) throw new Error("Turn the lock on first.");
      return await py(h), Et();
    }
    case "lockDisable": {
      if (R(), await Ke(h) && !A) throw new Error("Unlock first.");
      return await qi(A, null), await ar(h), A && b(A), A = null, await Pe(), lo("off"), Et();
    }
    case "lockNow": {
      if (!A) throw new Error("The lock is not on.");
      return Ce(), lo("locked"), Et();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = ue(n.prfOutput);
        try {
          r = await hy(h, s);
        } finally {
          b(s);
        }
      } else
        r = await wy(h, n.pin);
      if (r.ok) {
        A && b(A), A = r.lockKey, So = Date.now();
        const s = await tn();
        if (s.restored && A && Wn(A), s.restored) return { ok: !0, left: sr.tries, removed: !1, ...s };
        if (await je(h) === "none" && (await ne(h)).length > 0)
          return A && Wn(A), { ok: !0, left: sr.tries, removed: !1, restored: !1 };
        await ar(h), Ce(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (Ce(), lo("locked"), await fs(), await ui(h), await nn()), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return he && b(he), he = oe(), { recipientPublicKey: P(he) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = R(), r = oe(), s = t;
      try {
        return vi(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...l.profile ? { profile: l.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...A ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: l.relays
        });
      } finally {
        b(r);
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
      if (!l.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, s = Date.now() / 1e3;
      if (!l.remember) return { kept: !1 };
      if (l.app && l.app.site !== r.site || l.site && l.site !== r.site) throw new Error("This hand-off was for another site.");
      const a = l.family ?? l.memberOf;
      if (a && !ae(r.site, a)) throw new Error("This hand-off was for another site.");
      l.family && !(await j(h, r.site, s))?.permissions && await kt(h, r.site);
      const i = Rw({ site: r.site, app: l.app, family: a, more: se(l.more) });
      let u = !0;
      for (const c of i) {
        if (l.app && a && c.site === a) {
          const d = await j(h, a, s);
          if (d && P(d.everydayPrivateKey) === P(n)) continue;
        }
        u = await ge(
          h,
          {
            site: c.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(l.app && a && c.site === a ? At(s) : r.until, l.deviceGrant ? Number(l.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
            ...r.name ? { name: r.name } : {},
            ...l.profile ? { profile: l.profile } : {},
            at: l.grantAt ?? Math.floor(s),
            ...l.relays.length ? { relays: l.relays } : {},
            signed: [],
            ...c.more ? { more: c.more } : {},
            ...c.memberOf ? { memberOf: c.memberOf } : {},
            ...l.device ? { device: l.device } : {},
            ...l.deviceGrant ? { deviceGrant: l.deviceGrant } : {},
            ...l.vr ? { vr: !0 } : {},
            ...c.permissions ? { permissions: c.permissions, signedSensitive: [] } : {}
          },
          s
        ) && u;
      }
      return { kept: u };
    }
    // The site's page was loaded again: what was kept for that site, if it is still in date, becomes a
    // signer-only session. It touches nothing a full session uses.
    // Whether a guest is kept here for a family: its public key, and nothing else of it. For BitLogin's own panel,
    // which says so and offers to secure it (docs/guest-accounts.md G3, G8).
    case "guestStatus": {
      const n = t.family, r = typeof n == "string" && V(n) ? await ee(h, n) : null;
      return r ? { pubkey: P(r.key) } : {};
    }
    // "Don't ask again in this world" (docs/no-allow.md NA2): only a world's own signer, for the account it holds
    // there, and only that world. Said by the person on BitLogin's page; the frame passes it on.
    case "noAskSet": {
      if (!l.signerOnly || !l.signer || !l.site || l.app) throw new Error("refused");
      return { kept: await sp(h, l.site, l.signer.getPublicKey(), Date.now() / 1e3) };
    }
    // For BitLogin's own /sites/ page: never a world's signer.
    case "noAskList": {
      if (l.signerOnly) throw new Error("refused");
      return { list: await Fr(h) };
    }
    case "noAskForget": {
      if (l.signerOnly) throw new Error("refused");
      const n = t;
      if (typeof n.site != "string") throw new Error("No world named.");
      return await ap(h, n.site, typeof n.pubkey == "string" ? n.pubkey : void 0), {};
    }
    // Who is signed in to BitLogin, for a world's frame on BitLogin's own storage (docs/storage-access.md SA8, decided
    // 2026-12-09: being known needs no ask, acting does). Only the public key, name and picture.
    // A frame on its own store (a world's partition) is told nothing, as before.
    case "knownVisitor": {
      if (!Le) return {};
      const n = It(await h.get(Lt).catch(() => {
      }));
      if (!n) return {};
      const r = (await ne(h).catch(() => [])).find((a) => a.pubkey === n.pubkey), s = r?.name || n.name;
      return { pubkey: n.pubkey, ...s ? { name: s } : {}, ...r?.picture ? { picture: r.picture } : {} };
    }
    // ---- Carrying a world's own store into BitLogin's own, once (docs/storage-access.md SA6) ----
    // Asked by BitLogin's own signer frame in a world, the first time it runs on BitLogin's own storage, of two workers
    // of its own: this one on BitLogin's own storage, and one on the world's own store, started for this alone. Only
    // that world's site and its family, as the browser reported them. Sealed from one to the other: the page that
    // passes it sees nothing but the sealed box. Nothing is ever written the other way.
    case "liftReady": {
      if (!Le) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = tr(t), s = Date.now() / 1e3, a = `${Dg}${n}`;
      if (await h.get(a)) return { to: null, grant: !1, familyGrant: !1, guest: !1 };
      await h.set(a, String(Math.floor(s)));
      const i = !await j(h, n, s), u = !!r && !await j(h, r, s), c = !!r && Oe(r);
      return !i && !u && !c ? { to: null, grant: i, familyGrant: u, guest: c } : { to: await Yn(h, s), grant: i, familyGrant: u, guest: c };
    }
    case "liftSeal": {
      if (Le) throw new Error("Only a world's own store gives what it kept.");
      const { site: n, family: r } = tr(t), s = t;
      if (typeof s.to != "string" || !/^[0-9a-f]{64}$/u.test(s.to)) throw new Error("No box to seal to.");
      const a = Date.now() / 1e3, i = [s.grant === !0 ? await j(h, n, a) : null, s.familyGrant === !0 && r ? await j(h, r, a) : null].filter((c) => c !== null), u = s.guest === !0 && r && Oe(r) ? await ee(h, r) : null;
      try {
        if (!i.length && !u) return { sealed: null };
        const c = oe();
        try {
          const d = new B(c.slice()), y = JSON.stringify({ grants: i.map(wi), ...u ? { guest: u.phrase } : {} });
          return { sealed: { senderPublicKey: d.getPublicKey(), payload: d.nip44Encrypt(s.to, y) } };
        } finally {
          b(c);
        }
      } finally {
        for (const c of i) b(c.everydayPrivateKey);
        u && b(u.key);
      }
    }
    case "liftOpen": {
      if (!Le) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = tr(t), s = nr(t.sealed), a = await Qn(h, Date.now() / 1e3);
      if (!a || !s)
        throw a && b(a), new Error("Nothing to open.");
      let i;
      try {
        i = JSON.parse(new B(a.slice()).nip44Decrypt(s.senderPublicKey, s.payload));
      } finally {
        b(a);
      }
      const u = Date.now() / 1e3, c = [];
      for (const y of Array.isArray(i.grants) ? i.grants.slice(0, 2) : []) {
        const f = pi(y);
        if (f)
          try {
            if (f.site !== n && f.site !== r || await j(h, f.site, u)) continue;
            await ge(h, f, u) && c.push(f.site);
          } finally {
            b(f.everydayPrivateKey);
          }
      }
      let d = null;
      if (typeof i.guest == "string" && r && Oe(r)) {
        const y = await ee(h, r);
        y ? (d = await tg(h, r, i.guest).catch(() => null) === P(y.key) ? "same" : "apart", b(y.key)) : d = await ur(h, r, i.guest).then(() => "kept").catch(() => null);
      }
      return { kept: c, guest: d };
    }
    // The panel's own sign-in, carried at the press of "Stay signed in across worlds" (SA6): the panel's worker, on its
    // own store, seals the account it is signed in as to a one-time key on BitLogin's own storage. The same account,
    // signed in there once, and from then on in every world. Never where BitLogin's own storage has its lock on: a
    // sign-in there turns the lock off, and that is the person's to do.
    case "liftSessionReady": {
      if (!Le) throw new Error("Only BitLogin's own storage takes a sign-in.");
      return await Ke(h) ? { to: null, why: "locked" } : { to: await Yn(h, Date.now() / 1e3) };
    }
    case "liftSessionSeal": {
      if (Le) throw new Error("Only a world's own store gives its sign-in.");
      const n = t.to;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No box to seal to.");
      const s = l.signer && !l.signerOnly && l.everydayPrivateKey && l.accountId && l.recoveryPublicKey && l.activeCredentialEvent && l.activeRecoveryEvent ? {
        everydayPrivateKey: l.everydayPrivateKey.slice(),
        accountId: l.accountId,
        recoveryPublicKey: l.recoveryPublicKey,
        activeCredentialEvent: l.activeCredentialEvent,
        activeRecoveryEvent: l.activeRecoveryEvent,
        ...l.connectionVaultRoot ? { connectionVaultRoot: l.connectionVaultRoot.slice() } : {},
        ...l.vaultKnown ? { vaultEnabled: l.connectionVaultRoot !== null } : {},
        everydayKeyDerived: l.everydayKeyDerived
      } : await Dt(h, A).catch(() => null);
      if (!s) return { sealed: null };
      const a = oe();
      try {
        const i = new B(a.slice()), u = JSON.stringify({
          key: Array.from(s.everydayPrivateKey, (c) => c.toString(16).padStart(2, "0")).join(""),
          accountId: s.accountId,
          recoveryPublicKey: s.recoveryPublicKey,
          activeCredentialEvent: s.activeCredentialEvent,
          activeRecoveryEvent: s.activeRecoveryEvent,
          ...s.connectionVaultRoot ? { vaultRoot: Array.from(s.connectionVaultRoot, (c) => c.toString(16).padStart(2, "0")).join("") } : {},
          ...typeof s.vaultEnabled == "boolean" ? { vaultEnabled: s.vaultEnabled } : {},
          ...typeof s.everydayKeyDerived == "boolean" ? { everydayKeyDerived: s.everydayKeyDerived } : {}
        });
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, u) } };
      } finally {
        b(a), b(s.everydayPrivateKey), s.connectionVaultRoot && b(s.connectionVaultRoot);
      }
    }
    case "liftSessionOpen": {
      if (!Le) throw new Error("Only BitLogin's own storage takes a sign-in.");
      const n = nr(t.sealed), r = await Qn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && b(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        b(r);
      }
      const a = (c) => typeof c == "string" && /^[0-9a-f]{64}$/u.test(c) ? Uint8Array.from(c.match(/.{2}/gu), (d) => Number.parseInt(d, 16)) : null, i = a(s.key), u = (c) => !!c && typeof c == "object" && typeof c.id == "string";
      if (!i || typeof s.accountId != "string" || typeof s.recoveryPublicKey != "string" || !u(s.activeCredentialEvent) || !u(s.activeRecoveryEvent))
        throw i && b(i), new Error("That isn't a sign-in.");
      if (await Ke(h))
        return b(i), { session: "locked" };
      if (await je(h) !== "none") {
        const c = P(i), d = {
          everydayPrivateKey: i,
          accountId: s.accountId,
          recoveryPublicKey: s.recoveryPublicKey,
          activeCredentialEvent: s.activeCredentialEvent,
          activeRecoveryEvent: s.activeRecoveryEvent,
          ...a(s.vaultRoot) ? { connectionVaultRoot: a(s.vaultRoot) } : {},
          ...typeof s.vaultEnabled == "boolean" ? { vaultEnabled: s.vaultEnabled } : {},
          everydayKeyDerived: s.everydayKeyDerived === !0
        };
        try {
          await Ct(h, d, null, z(c));
          const y = Jo(await ne(h), c, Date.now() / 1e3);
          for (const f of y.dropped) await Ae(h, z(f));
          await Ne(h, y.list);
        } finally {
          b(i), d.connectionVaultRoot && b(d.connectionVaultRoot);
        }
        return { session: "beside" };
      }
      Z(), l.signer = new B(i.slice()), l.everydayPrivateKey = i, l.accountId = s.accountId, l.recoveryPublicKey = s.recoveryPublicKey, l.activeCredentialEvent = s.activeCredentialEvent, l.activeRecoveryEvent = s.activeRecoveryEvent, l.connectionVaultRoot = a(s.vaultRoot), l.vaultKnown = typeof s.vaultEnabled == "boolean", l.everydayKeyDerived = s.everydayKeyDerived === !0, l.signerOnly = !1;
      try {
        await Pe();
      } finally {
        Ce();
      }
      return { session: "kept" };
    }
    case "liftDone": {
      if (Le) throw new Error("Only a world's own store lets go what it kept.");
      const { site: n, family: r } = tr(t), s = t;
      for (const a of Array.isArray(s.kept) ? s.kept : []) (a === n || r && a === r) && await kt(h, a);
      return s.guest === !0 && r && await ko(h, r).catch(() => {
      }), { done: !0 };
    }
    // ---- Bringing BitLogin's sign-ins to login.bitportal.network, once (docs/one-site-login.md) ----
    // The new address's worker makes a one-time key, only while it keeps nothing; bitlogin.network's worker, in the
    // window opened from it, seals what it keeps to that key, for that address only; the new address opens and keeps
    // it. The pages pass only the sealed box. Nothing at bitlogin.network is removed.
    case "moveReady": {
      if (!Fa(U())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      return !(await je(h) === "none" && (await ne(h)).length === 0 && !await Ke(h)) || await h.get(qa) ? { to: null } : { to: await Yn(h, Date.now() / 1e3) };
    }
    case "moveSeal": {
      const n = t;
      if (!Dy(U(), n.for)) throw new Error("Sign-ins kept here go only to BitLogin's own other address.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("No box to seal to.");
      const r = await Ke(h);
      if (r && !A) return { sealed: null, locked: !0 };
      const s = Date.now() / 1e3, a = [];
      try {
        const i = await Dt(h, A).catch(() => null);
        i && a.push(i);
        const u = [];
        for (const y of await ne(h)) {
          const f = await Dt(h, A, z(y.pubkey)).catch(() => null);
          f && (a.push(f), u.push({ entry: y, session: Ja(f) }));
        }
        const c = await ee(h, mt).catch(() => null), d = [];
        for (const y of await Ow(h).catch(() => [])) {
          if (y !== mt && !ae(y, mt)) continue;
          const f = await j(h, y, s).catch(() => null);
          f && d.push(f);
        }
        try {
          if (!i && !u.length && !c && !d.length) return { sealed: null };
          const y = JSON.stringify({
            v: 1,
            ...r && A ? { lock: { record: r, key: My(A) } } : {},
            ...i ? { active: Ja(i) } : {},
            kept: u,
            ...c ? { guest: c.phrase } : {},
            grants: d.map(wi)
          }), f = oe();
          try {
            const w = new B(f.slice());
            return { sealed: { senderPublicKey: w.getPublicKey(), payload: w.nip44Encrypt(n.to, y) } };
          } finally {
            b(f);
          }
        } finally {
          c && b(c.key);
          for (const y of d) b(y.everydayPrivateKey);
        }
      } finally {
        for (const i of a)
          b(i.everydayPrivateKey), i.connectionVaultRoot && b(i.connectionVaultRoot);
      }
    }
    case "moveOpen": {
      if (!Fa(U())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      const n = nr(t.sealed), r = await Qn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && b(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        b(r);
      }
      if (await je(h) !== "none" || (await ne(h)).length || await Ke(h)) throw new Error("Something is kept here already.");
      const a = Date.now() / 1e3;
      await h.set(qa, String(Math.floor(a)));
      const i = s.lock && typeof s.lock == "object" ? s.lock : null, u = i ? Cy(i.key) : null;
      if (i && (!u || !await fy(h, i.record)))
        throw u && b(u), new Error("The lock didn't come with it.");
      A && b(A), A = u;
      let c = 0;
      const d = [];
      for (const p of Array.isArray(s.kept) ? s.kept.slice(0, 20) : []) {
        const g = El(JSON.stringify([p?.entry]))[0], v = Wa(p?.session);
        if (!g || !v) {
          v && b(v.everydayPrivateKey);
          continue;
        }
        try {
          if (P(v.everydayPrivateKey) !== g.pubkey) continue;
          await Ct(h, v, A, z(g.pubkey)), d.push(g), c++;
        } finally {
          b(v.everydayPrivateKey), v.connectionVaultRoot && b(v.connectionVaultRoot);
        }
      }
      d.length && await Ne(h, d);
      const y = typeof s.guest == "string" ? await ur(h, mt, s.guest).then(() => !0, () => !1) : !1;
      let f = 0;
      for (const p of Array.isArray(s.grants) ? s.grants.slice(0, 200) : []) {
        const g = pi(p);
        if (g)
          try {
            if (g.site !== mt && !ae(g.site, mt)) continue;
            await ge(h, g, a) && f++;
          } finally {
            b(g.everydayPrivateKey);
          }
      }
      const w = Wa(s.active);
      if (w) {
        Z(), l.signer = new B(w.everydayPrivateKey.slice()), l.everydayPrivateKey = w.everydayPrivateKey, l.accountId = w.accountId, l.recoveryPublicKey = w.recoveryPublicKey, l.activeCredentialEvent = w.activeCredentialEvent, l.activeRecoveryEvent = w.activeRecoveryEvent, l.connectionVaultRoot = w.connectionVaultRoot ?? null, l.vaultKnown = typeof w.vaultEnabled == "boolean", l.everydayKeyDerived = w.everydayKeyDerived === !0, l.signerOnly = !1;
        const p = P(w.everydayPrivateKey);
        await Pe(), d.some((g) => g.pubkey === p) || c++;
      }
      return A && Wn(A), Ce(), { accounts: c, guest: y, grants: f, locked: !!i };
    }
    case "signerRestore": {
      const n = t, r = Tw(await j(h, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && V(n.family) && ae(n.site, n.family) ? n.family : null, a = r ?? (s ? await j(h, s, Date.now() / 1e3) : null);
      if (!a && n.visitor === !0 && n.asApplication !== !0 && Le) {
        const i = await Ng(n.site);
        if (i) return i;
      }
      if (!a || s && a.site !== s) {
        const i = n.family !== void 0 && V(n.family) && ae(n.site, n.family) && Oe(n.family) ? n.family : null, u = i ? n.guest === !0 ? await Hp(h, i).catch(() => null) : await ee(h, i) : null;
        return u ? (Z(), l.signer = new B(u.key), l.everydayPrivateKey = u.key, l.signerOnly = !0, l.app = null, l.site = n.site, await un(), l.guest = i, l.remember = !1, l.profile = null, l.relays = [], l.more = await Qi(n.site, l.signer.getPublicKey(), Date.now() / 1e3), { restored: !0, everydayPublicKey: l.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + vg, signed: [], guest: !0, ...l.more.length ? { more: l.more } : {} }) : { restored: !1 };
      }
      return Z(), l.signer = new B(a.everydayPrivateKey), l.everydayPrivateKey = a.everydayPrivateKey, l.signerOnly = !0, l.app = a.permissions ? { site: a.site, permissions: a.permissions } : null, l.site = s ? n.site : a.site, await un(), l.family = s, l.memberOf = !s && a.memberOf ? a.memberOf : null, l.device = a.device ?? null, l.deviceGrant = a.deviceGrant ?? null, l.vr = a.vr === !0, l.profile = a.profile ?? null, l.remember = !0, l.grantAt = go(a), l.relays = a.relays ?? [], l.more = s ? [] : a.more ?? [], {
        restored: !0,
        everydayPublicKey: l.signer.getPublicKey(),
        ...a.deviceGrant ? { deviceGrant: a.deviceGrant, identity: a.deviceGrant.pubkey } : {},
        ...a.vr ? { vr: !0 } : {},
        until: a.until,
        ...a.name ? { name: a.name } : {},
        ...a.profile ? { profile: a.profile } : {},
        signed: a.signed,
        ...a.signedPass ? { signedPass: a.signedPass } : {},
        check: Ma(Date.now() / 1e3, go(a), a.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...l.memberOf ? { memberOf: l.memberOf } : {},
        ...l.more.length ? { more: se(l.more) } : {},
        ...a.permissions ? { permissions: a.permissions, signedSensitive: a.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = R();
      if (!l.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, s = Date.now() / 1e3, a = await j(h, l.family && ae(r.site, l.family) ? l.family : r.site, s);
      return a && P(a.everydayPrivateKey) === P(n) && await ge(
        h,
        { ...a, signed: Array.isArray(r.signed) ? r.signed : [], ...Array.isArray(r.signedPass) ? { signedPass: r.signedPass } : {}, ...a.permissions ? { signedSensitive: Array.isArray(r.signedSensitive) ? r.signedSensitive : [] } : {} },
        s
      ), {};
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await kt(h, n);
      const r = t.family, s = r && V(r) && ae(n, r) ? await j(h, r, Date.now() / 1e3) : null, a = s && l.everydayPrivateKey && P(s.everydayPrivateKey) === P(l.everydayPrivateKey), i = l.family ?? l.memberOf ?? (a ? r : null);
      i && ae(n, i) && await kt(h, i), await h.delete(Po + n).catch(() => {
      }), await h.delete(gs + n).catch(() => {
      });
      for (const u of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        us.delete(`${ls}${u}:${n}`), await h.delete(`${ls}${u}:${n}`).catch(() => {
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
      if (!l.signerOnly) throw new Error("Only a site's signer holds receipts for it.");
      const r = Re(t.site);
      if (!r) throw new Error("That is not a site.");
      if (l.app && l.app.site !== r || l.site && l.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const a = t.receipts, i = (Array.isArray(a) ? a.slice(0, Da) : []).filter((u) => !!u && typeof u == "object" && u.kind === 30078 && typeof u.content == "string" && u.content.length <= 8e3 && D(u));
        return await h.set(Po + r, JSON.stringify({ pubkey: s, receipts: i })), {};
      }
      try {
        const a = JSON.parse(await h.get(Po + r) ?? "null");
        return { receipts: a?.pubkey === s && Array.isArray(a.receipts) ? a.receipts.slice(0, Da) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      Va();
      const n = t, r = Re(n.site);
      if (!r) throw new Error("That is not a site.");
      return xe?.cancel(), xe = await Ci({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: xe.code, expires: xe.expires };
    }
    case "pairPoll": {
      if (!xe) return { status: "ended" };
      const n = xe.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      xe = null;
      const r = n.opened;
      return Z(), l.signer = new B(r.key), l.everydayPrivateKey = r.key, l.signerOnly = !0, l.app = null, l.site = r.site, await un(), l.profile = r.profile, l.remember = r.remember, l.grantAt = r.at, l.relays = r.relays, l.family = r.family, l.more = [], l.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: l.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return xe?.cancel(), xe = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !zn) throw new Error("That isn't offered yet.");
      let r;
      if (n.scanned !== void 0) {
        if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
        if (n.create === !0) throw new Error("An account is made from a typed code only.");
        const c = Ny(n.scanned);
        if (!c) throw new Error("That isn't a BitLogin code.");
        r = { phoneKey: c.phoneKey, secret: c.secret };
      }
      const s = Re(n.site);
      if (!s) throw new Error("That is not a site.");
      let a;
      if (n.account !== void 0) {
        if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
        if (l.signerOnly || l.deviceGrant) throw new Error("That is done at BitLogin's own address.");
        if (!he || n.account !== P(he)) throw new Error("That is not this page's key.");
        if (n.create === !0) throw new Error("That isn't offered with an account made on the phone.");
        a = { key: n.account, page: U() };
      }
      if (n.to === void 0 && !(a && s === U())) throw new Error("That is not a signer's key.");
      if (n.to !== void 0 && (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to))) throw new Error("That is not a signer's key.");
      we?.cancel();
      const i = n.wants === void 0 ? null : kn(n.wants), u = i && En(s, i) ? i : void 0;
      return we = await Ci({ relayUrls: K, site: s, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", ...typeof n.to == "string" ? { to: n.to } : {}, ...n.create === !0 ? { create: !0 } : {}, ...u && typeof n.to == "string" ? { wants: u } : {}, ...a ? { account: a } : {}, ...r ? { qr: r } : {} }), { code: we.code, expires: we.expires };
    }
    case "headsetPoll": {
      if (!we) return { status: "ended" };
      const n = we.state();
      return n.status === "paired" && (Eo = we, we = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.account ? { account: n.account } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // Way 1, after the hand-off: whether the world took the grant, told to the phone that sent it, so the phone says
    // "Signed in on the headset" rather than "Sent." (2026-12-07). Once; the key is wiped after.
    case "headsetTell": {
      const n = Eo;
      return Eo = null, n && await n.tell(t.signedIn === !0), {};
    }
    // The guest's phrase, sealed by the world's signer to the phone that typed this page's number: passed on, unread.
    case "headsetSend": {
      const n = t.sealed;
      if (!we || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await we.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts, docs/site-family.md). The site is
    // the signer page's, which the browser vouches for; only the exact addresses there are answered.
    case "carryReady": {
      const n = String(t.site ?? "");
      if (!Ca.includes(n)) throw fe("address");
      if (l.signer || await ee(h, en) || await h.get("bitlogin:session:v1") !== void 0 || await j(h, n, Date.now() / 1e3) || await j(h, en, Date.now() / 1e3)) throw fe("taken");
      return { to: await Yn(h, Date.now() / 1e3) };
    }
    case "carrySeal": {
      const n = t, r = String(n.site ?? "");
      if (!Ad.includes(r)) throw fe("address");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw fe("box");
      const s = await ee(h, Dd);
      if (!s) throw fe("none");
      try {
        if (!await Zp(h, Date.now() / 1e3)) throw fe("slow");
        const a = oe();
        try {
          const i = new B(a.slice());
          return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n.to, JSON.stringify({ phrase: s.phrase })) } };
        } finally {
          b(a);
        }
      } finally {
        b(s.key);
      }
    }
    case "carryOpen": {
      const n = t, r = String(n.site ?? "");
      if (!Ca.includes(r)) throw fe("address");
      const s = Na(n.sealed), a = await Qn(h, Date.now() / 1e3);
      if (!a) throw fe("expired");
      try {
        if (!s) throw fe("box");
        if (l.signer || await ee(h, en) || await h.get("bitlogin:session:v1") !== void 0 || await j(h, r, Date.now() / 1e3) || await j(h, en, Date.now() / 1e3)) throw fe("taken");
        let i;
        try {
          i = JSON.parse(new B(a.slice()).nip44Decrypt(s.senderPublicKey, s.payload)).phrase;
        } catch {
          throw fe("box");
        }
        if (typeof i != "string") throw fe("box");
        return { pubkey: await ur(h, en, i).catch(() => Promise.reject(fe("box"))) };
      } finally {
        b(a);
      }
    }
    // BitLogin's own sign-in window, opened by a world whose visitor is its family's guest (2026-12-10, docs/guest-accounts.md
    // G6a): a one-time key for the world's BitLogin frame to seal the guest's phrase to, then the phrase opened and kept
    // as a phone keeps a headset's, for the sign-up here ("fromPaired"). Only at BitLogin's own sign-in addresses.
    case "windowGuestReady": {
      if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
      return { to: await ng(h, Date.now() / 1e3) };
    }
    case "windowGuestOpen": {
      if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
      const n = Na(t.sealed), r = await rg(h, Date.now() / 1e3);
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
        return { pubkey: await Ti(h, s, Date.now() / 1e3) };
      } finally {
        b(r);
      }
    }
    case "guestSeal": {
      const n = t.to;
      if (!l.signerOnly || !l.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await ee(h, l.guest);
      if (!r || P(r.key) !== l.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = oe();
      try {
        const a = new B(s.slice());
        return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        b(s), b(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = I?.offers.get(String(n.offer ?? ""));
      if (!zn) throw new Error("That isn't offered yet.");
      if (!I || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || I.picked) throw new Error("Not the number the headset shows.");
      const s = await I.phone.pick(r, n.number);
      if (!s)
        throw I = null, new Error("Not the number the headset shows.");
      return I.picked = { offer: r.id, pubkey: await Ti(h, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return we?.cancel(), we = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      I?.phone.stop(), I = { phone: Di({ relayUrls: K }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
      const n = await I.phone.find(String(t.code ?? ""));
      for (const r of n) I.offers.set(r.id, r);
      return { offers: n };
    }
    // The phone shows the code (docs/phone-shows-the-code.md Q1, Q3): a QR for this phone's own address, and what
    // answered it. One device answering is found as a typed code's offer is, and goes on the same way: its number
    // (four digits, Q4), the question, the answer. Two or more are all refused, and told so.
    case "pairQrShow":
      return I?.phone.stop(), I = { phone: Di({ relayUrls: K }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() }, I.phone.qrShow(U());
    case "pairQrPoll": {
      if (!I) return { status: "expired" };
      const { phone: n, offers: r } = I, s = n.qrPoll();
      if (s.status === "found" && s.offers?.[0])
        return r.set(s.offers[0].id, s.offers[0]), { status: "found", offers: s.offers };
      if (s.status === "two") {
        I = null;
        for (const a of s.offers ?? []) await n.end(a).catch(() => {
        });
        n.stop();
      }
      return { status: s.status };
    }
    case "pairFound":
    case "pairEnd": {
      const n = I?.offers.get(String(t.offer ?? ""));
      if (!I || !n) throw new Error("That headset isn't being paired here.");
      if (e === "pairEnd")
        return await I.phone.end(n), I = null, {};
      const r = I.numbers.get(n.id);
      if (r !== void 0) return { number: r };
      const s = await I.phone.found(n);
      return I.numbers.set(n.id, s), { number: s };
    }
    case "pairAnswer": {
      const { everydayPrivateKey: n } = R();
      if (l.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = I?.offers.get(String(r.offer ?? ""));
      if (!I || !s) throw new Error("That headset isn't being paired here.");
      if (!s.to && !s.account && Va(), s.account && (!s.page || !Ye(s.page))) {
        const { phone: g } = I;
        throw I = null, await g.end(s).catch(() => {
        }), new Error("That isn't BitLogin's own page, so nothing was sent.");
      }
      const a = !l.deviceGrant && l.accountId && l.recoveryPublicKey && l.activeCredentialEvent && l.activeRecoveryEvent;
      if (s.account && !s.to && !a) throw new Error("Sign in to BitLogin on this phone with your password first.");
      if (s.create && (I.picked?.offer !== s.id || I.picked.pubkey !== l.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = I.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: g } = I;
        throw I = null, await g.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !V(r.family) || !ae(s.site, r.family) || !Oe(r.family))) throw new Error("Not that site's family.");
      const u = ut(be(16)), c = oe();
      let d = !1;
      const y = r.vr === !0;
      if (y && !zn) throw new Error("VR way isn't offered yet.");
      const f = Ui && !y ? oe() : null;
      let w = null;
      if (f) {
        const g = typeof r.family == "string" ? r.family : null, v = g ? Oe(g) : Co(s.site) !== null, m = A ? 86400 : v ? Qy : 7 * 86400;
        w = l.signer.signEvent(Jy({ device: P(f), origin: g ?? s.site, expires: Math.floor(Date.now() / 1e3) + m, label: s.device }));
      }
      try {
        const g = s.wants && s.to && !f ? { site: s.site, permissions: s.wants } : void 0, v = s.account && s.page && a ? pg(
          {
            everydayPrivateKey: n,
            accountId: l.accountId,
            recoveryPublicKey: l.recoveryPublicKey,
            activeCredentialEvent: l.activeCredentialEvent,
            activeRecoveryEvent: l.activeRecoveryEvent,
            connectionVaultRoot: l.connectionVaultRoot,
            ...l.vaultKnown ? { vaultEnabled: l.connectionVaultRoot !== null } : {},
            everydayKeyDerived: l.everydayKeyDerived
          },
          s.account,
          s.page,
          Date.now() / 1e3
        ) : void 0;
        if (d = !!v, !s.to)
          await I.phone.answer(s, null, v);
        else {
          const m = vi(f ?? n, s.to ?? s.key, c, g, {
            site: s.site,
            ...l.profile ? { profile: l.profile } : {},
            remember: !0,
            ...typeof r.family == "string" ? { family: r.family } : {},
            ...A ? { visitOnly: !0 } : {},
            at: Date.now() / 1e3,
            relays: l.relays,
            device: u,
            ...w ? { deviceGrant: w } : {},
            ...y ? { vr: !0 } : {}
          });
          await I.phone.answer(s, m, v);
        }
      } finally {
        b(c);
      }
      Xn = { phone: I.phone, offer: s }, I = null;
      const p = f ? P(f) : null;
      return f && b(f), { device: u, ...p ? { deviceKey: p } : {}, ...s.account ? { account: d } : {} };
    }
    // Way 1 on the phone, after "Sent.": what the headset said of it. true: the world took it; false: it didn't; null:
    // no word within the wait (the headset page closed, or its relays went quiet).
    case "pairOutcome": {
      const n = Xn;
      if (!n) return { signedIn: null };
      const r = await n.phone.outcome(n.offer);
      return Xn === n && (Xn = null), { signedIn: r };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await Pt({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await Pt({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (R(), !l.signerOnly || !l.vr || !l.site) throw new Error(J);
      const n = Ga(t.event, l.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(J);
      return await Hi(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = R();
      if (!l.signerOnly || !l.vr || !l.site) throw new Error(J);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((p) => typeof p == "string" && /^[0-9a-f]{64}$/u.test(p)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > Vy) throw new Error(J);
      const a = n.getPublicKey(), i = [.../* @__PURE__ */ new Set([...l.relays, ...K, ...W])].slice(0, 12);
      if (i.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const u = q(i);
      let c = [];
      try {
        c = (await u.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((p) => p.events);
      } finally {
        u.closeAll();
      }
      const d = l.family ?? l.guest ?? null, y = s.map((p) => c.find((g) => g.id === p && Fy(g, { me: a, site: l.site, family: d })) ?? null);
      if (y.some((p) => !p)) throw new Error(`Only notes you posted through this world can be deleted from here. ${J}`);
      const f = y.map(qy);
      if (r.dry === !0) return { lines: f };
      const w = n.signEvent(Wy(y, r.reason, l.site, Date.now() / 1e3));
      return Pt({ deleted: s.length }).catch(() => 0), { lines: f, event: w };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    // The apps the person signed in to with the widget inside them (TB11.2): for /sites/, on BitLogin's own page. Each
    // with when it was first signed in at, and when it was last taken back, if it was.
    case "signedInList": {
      const { signer: n } = R();
      if (l.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = Date.now() / 1e3, a = q([.../* @__PURE__ */ new Set([...X(l.relays), ...K])].slice(0, 12));
      let i;
      try {
        i = (await a.queryQuorum({ kinds: [ct], authors: [r], "#d": [Tt, rr], limit: 4 }, 5e3)).outcomes.flatMap((g) => g.events);
      } finally {
        a.closeAll();
      }
      const u = uc(i, r, Tt, s);
      let c = null;
      try {
        c = u ? xo(JSON.parse(n.nip44Decrypt(r, u.content))) : null;
      } catch {
        c = null;
      }
      const d = qn(i, r, s), y = await To(r, d ? Zn(n, d.content) : null, s), f = await Bi(r), w = y ? Mo(y, f, s) : f, p = (g) => {
        const v = w.sites.find((m) => m.site === g)?.before ?? 0;
        return Math.max(v, w.allBefore);
      };
      return { apps: (c?.apps ?? []).map((g) => ({ ...g, ...p(g.site) >= g.at ? { takenBackAt: p(g.site) } : {} })) };
    }
    case "vrPayments": {
      const { signer: n } = R();
      if (l.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = q([.../* @__PURE__ */ new Set([...l.relays, ...K, ...W])].slice(0, 12));
      try {
        const a = await s.queryQuorum({ kinds: [vr], authors: [r], limit: 200 }, 5e3), i = /* @__PURE__ */ new Set(), u = [];
        for (const c of a.outcomes.flatMap((d) => d.events)) {
          if (c.kind !== vr || c.pubkey !== r || i.has(c.id) || !D(c)) continue;
          i.add(c.id);
          let d = null;
          try {
            d = Kd(n.nip44Decrypt(r, c.content));
          } catch {
            d = null;
          }
          d?.vr && d.direction === "out" && u.push({ sats: d.amount, site: d.vr, at: c.created_at });
        }
        return { payments: u.sort((c, d) => d.at - c.at).slice(0, 50) };
      } finally {
        s.closeAll();
      }
    }
    // VR way turned off in the world itself (the safe direction, so a press in VR may do it): at once, and kept.
    case "vrOff": {
      if (R(), !l.signerOnly || !l.vr) return {};
      l.vr = !1;
      const n = l.family ?? l.site, r = n ? await j(h, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: s, ...a } = r;
        await ge(h, a, Date.now() / 1e3);
      }
      return {};
    }
    // Allow in VR (docs/vr-way.md): a world of a family whose code is ours, signed in by the family's grant the phone
    // pairing made with the VR way chosen, let do more than the family's set at the person's press on BitLogin's card.
    // No key is handed over: the site's own grant is written beside the family's, with the same key, exactly the parts
    // the card showed added, as the window's "Allow, and let it…" writes it. Never money (VS3a): `more` names none.
    case "vrAllowMore": {
      const { everydayPrivateKey: n } = R();
      if (l.guest) {
        const y = l.guest;
        if (!l.signerOnly || !l.site || l.app || l.deviceGrant || !co(y) || !ae(l.site, y)) throw new Error(J);
        const f = se(t.more), w = await ee(h, y), p = w ? P(w.key) === P(n) : !1;
        if (w && b(w.key), !f.length || !p) throw new Error(J);
        const g = Date.now() / 1e3, v = P(n), m = se([...await Qi(l.site, v, g), ...l.more, ...f]);
        return await h.set(gs + l.site, JSON.stringify({ v: 1, pubkey: v, more: m, until: At(g, m) })), l.more = m, { more: m };
      }
      const r = l.family ?? l.memberOf;
      if (!l.signerOnly || !l.vr || !l.site || !r || l.app || l.deviceGrant) throw new Error(J);
      if (!co(r) || !ae(l.site, r)) throw new Error(J);
      const s = se(t.more);
      if (!s.length) throw new Error(J);
      const a = Date.now() / 1e3, i = await j(h, r, a);
      if (!i || !i.vr || P(i.everydayPrivateKey) !== P(n)) throw new Error(J);
      const u = await j(h, l.site, a);
      if (u?.permissions || u && P(u.everydayPrivateKey) !== P(n)) throw new Error(J);
      const c = se([...u?.more ?? [], ...l.more, ...s]);
      if (!await ge(
        h,
        {
          site: l.site,
          everydayPrivateKey: n,
          // Never past the family's, and a site let read private messages for seven days at most.
          until: Math.min(i.until, At(a, c)),
          ...i.name ? { name: i.name } : {},
          ...l.profile ? { profile: l.profile } : {},
          at: Math.floor(a),
          ...l.relays.length ? { relays: l.relays } : {},
          signed: [],
          more: c,
          memberOf: r,
          ...l.device ? { device: l.device } : {},
          vr: !0
        },
        a
      )) throw new Error(J);
      return l.more = c, Pt({ allowed: s, as: i.name ?? "" }).catch(() => 0), { more: c };
    }
    // Allow in VR for an application's own client (docs/vr-way.md): its set, as its page declared it, at the press on
    // BitLogin's card. As the window writes an application allowed with its family (SF5a): its own grant at its own
    // address, with its set and the family named, the family's grant left as it is. Same key; nothing handed over.
    // Never a guest's, never a set that touches money (VS3a), never one this address may not hold.
    case "vrAllowApp": {
      const { everydayPrivateKey: n } = R(), r = l.family;
      if (!l.signerOnly || !l.vr || !l.site || !r || l.app || l.deviceGrant || l.guest) throw new Error(J);
      if (!co(r) || !ae(l.site, r)) throw new Error(J);
      const s = kn(t.permissions);
      if (!s || !En(l.site, s) || Zd(s)) throw new Error(J);
      const a = Date.now() / 1e3, i = await j(h, r, a);
      if (!i || !i.vr || P(i.everydayPrivateKey) !== P(n)) throw new Error(J);
      const u = await j(h, l.site, a);
      if (u && P(u.everydayPrivateKey) !== P(n)) throw new Error(J);
      if (!await ge(
        h,
        {
          site: l.site,
          everydayPrivateKey: n,
          until: Math.min(i.until, At(a)),
          ...i.name ? { name: i.name } : {},
          ...l.profile ? { profile: l.profile } : {},
          at: Math.floor(a),
          ...l.relays.length ? { relays: l.relays } : {},
          signed: [],
          memberOf: r,
          ...l.device ? { device: l.device } : {},
          permissions: s,
          signedSensitive: []
        },
        a
      )) throw new Error(J);
      return Pt({ app: Co(l.site) ?? "", as: i.name ?? "" }).catch(() => 0), { kept: !0 };
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = R();
      if (l.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), a = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8));
      let i;
      try {
        i = Fe((await a.queryQuorum({ kinds: [We], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        a.closeAll();
      }
      const u = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), c = q(u);
      try {
        const d = await c.queryQuorum({ kinds: [Jn], authors: [s], "#d": [ja], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: u.length };
        const y = d.outcomes.flatMap((v) => v.events).filter((v) => v.kind === Jn && v.pubkey === s).sort((v, m) => m.created_at - v.created_at)[0], f = Math.floor(Date.now() / 1e3), w = n.signEvent({ ...Ly(y ? uo(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), g = (await c.publishAll(w, 6e3)).filter((v) => v.result.ok).length;
        return { ok: g >= Math.min(2, u.length), accepted: g, of: u.length };
      } finally {
        c.closeAll();
      }
    }
    case "handoffAccept": {
      if (!he) throw new Error("No hand-off was begun here.");
      const n = he;
      he = null;
      let r;
      try {
        r = Al(t, n);
      } finally {
        b(n);
      }
      const s = l.guest, a = s ? await ee(h, s).catch(() => null) : null;
      return s && a && P(a.key) === P(r.key) && await ko(h, s), Z(), l.signer = new B(r.key), l.everydayPrivateKey = r.key, l.signerOnly = !0, l.app = r.app, l.site = r.site, await un(), l.profile = r.profile, l.remember = r.remember, l.grantAt = r.at, l.relays = r.relays, l.family = r.app ? null : r.family, l.memberOf = r.app ? r.family : null, l.device = r.device ?? null, l.deviceGrant = r.deviceGrant ?? null, l.vr = r.vr === !0, l.more = r.deviceGrant ? [] : r.more, {
        everydayPublicKey: l.signer.getPublicKey(),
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
    // The whole account, from a phone (docs/phone-shows-the-code.md W5): opened with this page's one-time key, only for
    // this page's own address, at one of BitLogin's sign-in addresses, and kept as a password sign-in here is. Anyone
    // already signed in here stays so: the account is kept beside them. A device whose lock is shut is not opened
    // past: its PIN opens it first.
    case "accountAccept": {
      if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
      if (l.signerOnly || l.deviceGrant) throw new Error("That is done at BitLogin's own address.");
      const n = nr(t.sealed);
      if (!he || !n) throw new Error("No sign-in was begun here.");
      const r = he;
      he = null;
      let s;
      try {
        s = new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload);
      } catch {
        throw new Error("That sign-in wasn't for this page.");
      } finally {
        b(r);
      }
      const a = gg(s, U()), i = P(a.everydayPrivateKey);
      if (await Ke(h) && !A)
        return b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot), { session: "locked" };
      if (l.signer || await je(h) !== "none") {
        if (l.signer?.getPublicKey() === i)
          return b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot), { session: "here", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
        try {
          await Ct(
            h,
            {
              everydayPrivateKey: a.everydayPrivateKey,
              accountId: a.accountId,
              recoveryPublicKey: a.recoveryPublicKey,
              activeCredentialEvent: a.activeCredentialEvent,
              activeRecoveryEvent: a.activeRecoveryEvent,
              ...a.connectionVaultRoot ? { connectionVaultRoot: a.connectionVaultRoot } : {},
              ...typeof a.vaultEnabled == "boolean" ? { vaultEnabled: a.vaultEnabled } : {},
              everydayKeyDerived: a.everydayKeyDerived === !0
            },
            A,
            z(i)
          );
          const c = Jo(await ne(h), i, Date.now() / 1e3);
          for (const d of c.dropped) await Ae(h, z(d));
          await Ne(h, c.list);
        } finally {
          b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot);
        }
        const u = await tn(z(i)).catch(() => null);
        return u?.restored && u.everydayPublicKey === i ? (await Pe(), { session: "kept", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 }) : { session: "beside", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
      }
      return Z(), l.signer = new B(a.everydayPrivateKey.slice()), l.everydayPrivateKey = a.everydayPrivateKey, l.accountId = a.accountId, l.recoveryPublicKey = a.recoveryPublicKey, l.activeCredentialEvent = a.activeCredentialEvent, l.activeRecoveryEvent = a.activeRecoveryEvent, l.connectionVaultRoot = a.connectionVaultRoot ?? null, l.vaultKnown = typeof a.vaultEnabled == "boolean", l.everydayKeyDerived = a.everydayKeyDerived === !0, l.signerOnly = !1, await Pe(), { session: "kept", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
    }
    // ---- Who someone is, to a world they allowed (§SW16).
    // A full session, at the sign-in address: the person's own profile, asked of relays and believed only as
    // far as its signature goes. It is sealed into the next hand-off. A session that arrived by a hand-off
    // never asks a relay anything: this action is not on its list.
    case "loadProfile": {
      const { signer: n } = R(), r = n.getPublicKey(), s = t.profile !== !1, a = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      if (a.length === 0) return {};
      const i = q(a);
      try {
        const [u, c] = await Promise.all([
          s ? i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          i.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3)
        ]);
        if (l.signer !== n) return {};
        l.profile = u ? Ha(u.outcomes.flatMap((y) => y.events), r) : null, l.relays = Fe(c.outcomes.flatMap((y) => y.events), r);
        const d = l.profile;
        d && !l.signerOnly && await ha.run("profile", async () => {
          l.signer === n && await Ne(h, Pw(await ne(h), r, d));
        });
      } finally {
        i.closeAll();
      }
      return { ...l.profile ? { profile: l.profile } : {}, relays: l.relays };
    }
    // ---- Taking a site back (docs/take-back.md) ----
    // At the sign-in address, with a full session: publish the record that says a site, or every site, is taken
    // back as of now. It carries everything an earlier record said, from the relays and from this browser's own
    // copy, so a record built here can never give a site back.
    case "takeBack": {
      const { signer: n } = R(), r = t, s = n.getPublicKey(), a = Date.now() / 1e3, i = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, u = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8));
      let c;
      try {
        c = Fe((await u.queryQuorum({ kinds: [We], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        u.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...c, ...K])].slice(0, 16), y = q(d);
      try {
        const f = await y.queryQuorum({ kinds: [ct], authors: [s], "#d": [rr], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const w = qn(f.outcomes.flatMap((k) => k.events), s, a), p = w ? Zn(n, w.content) : null, g = await Bi(s), v = Pd(Mo(p ?? Io, g, a), i, a), m = n.signEvent({
          kind: ct,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(a), (w?.created_at ?? 0) + 1),
          tags: [["d", rr]],
          content: n.nip44Encrypt(s, Lo(v))
        }), E = ie(await y.publishAll(m, 6e3)), S = E >= Math.min(2, d.length);
        return S && await h.set(yu + s, Lo(v)).catch(() => {
        }), { ok: S, accepted: E, of: d.length };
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
      Ro();
      const n = t.on === !0, r = t.widget === !0, { signer: s } = R();
      if (!n) return {};
      let a = "", i = "signerCheck", u;
      if (r) {
        if (!ps()) return {};
        a = U(), i = "widgetCheck", u = (X(l.relays).length ? X(l.relays) : K).slice(0, Zt.relays);
      } else {
        if (!l.signerOnly || !l.site || l.deviceGrant) return {};
        a = l.family ?? l.site;
        const g = await j(h, a, Date.now() / 1e3);
        if (!g) return {};
        u = (X(g.relays).length ? X(g.relays) : K).slice(0, Zt.relays);
      }
      const c = s.getPublicKey(), d = l.signer;
      let y = 0, f;
      const w = () => {
        clearTimeout(f), f = setTimeout(async () => {
          if (y = Date.now(), l.signer !== d) return Ro();
          (await vs(i, { site: a, fresh: !0 }).catch(() => ({ state: "ok" }))).state === "ended" && (Ro(), tt({ notify: "taken-back" }));
        }, Math.max(500, y + Zt.checkEverySec * 1e3 - Date.now()));
      }, p = Nd(c, Math.floor(Date.now() / 1e3) - Zt.skewSec);
      mn = { closers: [], wait: () => clearTimeout(f) };
      for (const g of u) {
        const v = new Ht(g, { connectTimeoutMs: wa }), m = mn;
        v.subscribeLive(p, (E) => {
          E.kind === ct && E.pubkey === c && w();
        }).then((E) => {
          if (mn !== m) return E.close(), void v.close();
          m.closers.push(() => (E.close(), v.close()));
        }).catch(() => v.close());
      }
      return {};
    }
    case "signerCheck": {
      const { signer: n } = R();
      if (!l.signerOnly || !l.site) return { state: "ok" };
      const r = l.family ?? l.site, s = Date.now() / 1e3, a = await j(h, r, s);
      if (!a) return { state: "ok" };
      const i = n.getPublicKey(), u = go(a), c = Ma(s, u, a.checkedAt ?? 0), d = t.fresh === !0;
      if (c === "fresh" && !d) return { state: "ok" };
      if (a.deviceGrant) {
        const m = a.deviceGrant.pubkey, E = q([.../* @__PURE__ */ new Set([...X(a.relays), ...K])].slice(0, 12));
        let S;
        try {
          S = await E.queryQuorum({ kinds: [Jn], authors: [m], "#d": [ja], limit: 2 }, 5e3);
        } finally {
          E.closeAll();
        }
        if (l.signer !== n) return { state: "ok" };
        const k = S.outcomes.flatMap((T) => T.events).filter((T) => uo(T, m).length || T.kind === Jn).sort((T, N) => N.created_at - T.created_at)[0];
        return k && Gy(uo(k, m), i, u) ? (await kt(h, r), Z(), { state: "ended" }) : S.respondedCount === 0 ? { state: c === "overdue" ? "stale" : "ok" } : (await ge(h, { ...a, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const y = await Yi(i, [.../* @__PURE__ */ new Set([...X(a.relays), ...K])].slice(0, 12), d);
      if (!y) return { state: c === "overdue" ? "stale" : "ok" };
      if (l.signer !== n) return { state: "ok" };
      const f = qn(y.records, i, s), w = f ? Zn(n, f.content) : null, p = await To(i, w, s);
      if (p && Qd(p, r, u, a.device))
        return await kt(h, r), Z(), { state: "ended" };
      if (p && a.vr && zd(p, r, u)) {
        l.vr = !1;
        const { vr: m, ...E } = a;
        return await ge(h, { ...E, checkedAt: y.at }, s), { state: "vr-off" };
      }
      if (!Xd({
        asked: y.asked,
        answered: y.answered,
        seenAt: a.seenAt ?? 0,
        newestAt: f ? f.created_at : null,
        readable: w !== null
      })) return { state: c === "overdue" ? "stale" : "ok" };
      const v = Fe(y.lists, i);
      return await ge(
        h,
        {
          ...a,
          checkedAt: y.at,
          seenAt: Math.max(a.seenAt ?? 0, w && f ? f.created_at : 0),
          ...v.length ? { relays: v } : {}
        },
        s
      ), v.length && (l.relays = v), { state: "ok" };
    }
    // The widget inside an application (2026-12-09, docs/take-back.md TB11): its own full session, at the address it is
    // on, checked against the take-back record as a signer's grant is, by TB3's rule and TB5's clocks. Ended, the
    // session is signed out here, as its own Sign out does. Stale (three days with no check that learned anything):
    // said, and the widget asks the person to sign in again.
    case "widgetCheck": {
      const { signer: n } = R();
      if (!ps()) return { state: "ok" };
      const r = U(), s = n.getPublicKey(), a = Date.now() / 1e3;
      let i = kd(await h.get(sn(s)).catch(() => {
      }));
      i || (i = { at: Ed, checkedAt: Math.floor(a) - Zt.checkEverySec, seenAt: 0 }, await h.set(sn(s), Do(i)).catch(() => {
      }));
      const u = Sd(a, i), c = t.fresh === !0;
      if (u === "fresh" && !c) return { state: "ok" };
      const d = await Yi(s, [.../* @__PURE__ */ new Set([...X(l.relays), ...K])].slice(0, 12), c);
      if (l.signer !== n || !d) return { state: "ok" };
      const y = qn(d.records, s, a), f = y ? Zn(n, y.content) : null, w = await To(s, f, a), p = _d({ site: r, check: i, due: u, round: d, known: w, newestAt: y ? y.created_at : null, readable: f !== null });
      return p.state !== "ok" ? (await h.delete(sn(s)).catch(() => {
      }), await vs("logout", {}), { state: p.state }) : (p.check && await h.set(sn(s), Do(p.check)).catch(() => {
      }), { state: "ok" });
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = R();
      if (!l.signerOnly || !Yd(l.app ? l.app.permissions : null) || !l.site) throw new Error("refused");
      const r = zy({
        session: t.session,
        site: l.site,
        identity: n.getPublicKey(),
        nowSeconds: Date.now() / 1e3,
        profile: l.profile,
        guest: !!l.guest
      });
      if (!r) throw new Error("refused");
      return n.signEvent(r);
    }
    // ---- What a world keeps for its visitor (NSWP-12; embedded/saves.ts). The world is never taken from what is
    // asked: it is the site this session serves, as the browser gave it to the signer's page.
    case "worldSave": {
      const { signer: n, everydayPrivateKey: r, site: s } = pe(), a = t, i = dt(r, n.getPublicKey());
      try {
        const u = md({ conversationKey: i, world: s, slot: a.slot, data: a.data, nowSeconds: Date.now() / 1e3 });
        if (!u || !await ye("save", s, bd)) throw new Error("refused");
        return n.signEvent(u);
      } finally {
        b(i);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = pe(), a = dt(r, n.getPublicKey());
      try {
        const i = vd(a, s, t.slot);
        if (!i) throw new Error("refused");
        return { d: i };
      } finally {
        b(a);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = pe(), a = t.event;
      if (!D(a)) throw new Error("refused");
      const i = dt(r, n.getPublicKey());
      try {
        const u = gd(a, { conversationKey: i, pubkey: n.getPublicKey(), world: s });
        if (!u) throw new Error("refused");
        return u;
      } finally {
        b(i);
      }
    }
    // ---- Following from inside a world (NSWP-14; embedded/follows.ts). Only for a world the user let do this, by
    // name, in the window. The world hands over their newest follow list and one change; what is signed is that
    // list with that change and nothing else. A follow list replaces the last, so before a world's word is
    // believed this worker looks at the user's own relays itself: a world that is behind, or that says there is
    // no list where one merely couldn't be reached, is refused.
    case "worldFollow": {
      const { signer: n, site: r } = pe();
      if (!l.more.includes("follows")) throw new Error("refused");
      const s = t, a = n.getPublicKey(), i = s.list === null ? null : Oa(s.list, a);
      if (s.list !== null && !i) throw new Error("refused");
      const u = Ag + a;
      let c = 0;
      try {
        const g = Number(await h.get(u));
        Number.isSafeInteger(g) && g > 0 && (c = g);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...X(l.relays), ...W, ...K])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const g = q(d);
        try {
          const v = await g.queryQuorum({ kinds: [Xt], authors: [a], limit: 2 }, 3500);
          y = v.respondedCount;
          for (const m of v.outcomes.flatMap((E) => E.events))
            m.created_at > f && Oa(m, a) && (f = m.created_at);
        } catch {
        } finally {
          g.closeAll();
        }
      }
      if (l.signer !== n || !l.more.includes("follows")) throw new Error("refused");
      if (c = Math.max(c, f), c && await h.set(u, String(c)).catch(() => {
      }), !wd(i, { answered: y, newestAt: f })) throw new Error("refused");
      const w = pd({ list: i, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: a, nowSeconds: Date.now() / 1e3, seen: c });
      if (!w || !await ye("follow", r, Hd)) throw new Error("refused");
      const p = n.signEvent(w);
      return await h.set(u, String(Math.max(c, p.created_at))).catch(() => {
      }), p;
    }
    // ---- One thing a world offers, put in its visitor's bag (docs/bag-add.md; embedded/bag.ts). For a guest,
    // unasked; for an account, only for a world the user let do this, by name, in the window. The world names one
    // item. The bag it is put in is this worker's own finding: the newest of what the person's relays hold, what
    // this signer last signed or found, and what the world handed over, each believed only by its signature. A bag
    // replaces the last, so nothing is signed unless enough relays answered. Never a removal, never a reorder.
    case "worldBagAdd": {
      const { signer: n, site: r } = pe(), s = () => l.signer === n && (!!l.guest || l.more.includes("items"));
      if (!s()) throw new Error("refused");
      const a = t, i = (F) => ({ why: F }), u = cd(a.item);
      if (!u) return i("item");
      const [, c, d] = u.split(":");
      if (!await ye("bag-look", r, Wd, !1)) return i("slow");
      const y = n.getPublicKey(), f = X(l.relays), w = [.../* @__PURE__ */ new Set([...f, ...W, ...K])].slice(0, 12);
      if (w.length === 0) return i("unread");
      const p = (Array.isArray(a.hints) ? a.hints : []).filter((F) => typeof F == "string" && F.length <= ao.hintChars), g = Te(U()), v = [.../* @__PURE__ */ new Set([...X(p, ao.hints), ...g ? p.filter((F) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(F)) : []])].filter((F) => !w.includes(F)).slice(0, ao.hints);
      let m = null, E = !1, S = null;
      const k = q(w), T = v.length ? q(v) : null;
      try {
        const [F, Se, _e] = await Promise.all([
          k.queryQuorum({ kinds: [ud], authors: [y], "#d": [ld], limit: 2 }, 4e3),
          k.queryQuorum({ kinds: [Aa], authors: [c], "#d": [d], limit: 2 }, 4e3),
          T ? T.queryQuorum({ kinds: [Aa], authors: [c], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        E = dd(F.outcomes, f), m = Ra(F.outcomes.flatMap((de) => de.events), y), S = yd([...Se.outcomes, ..._e?.outcomes ?? []].flatMap((de) => de.events), u);
      } catch {
      } finally {
        k.closeAll(), T?.closeAll();
      }
      if (!s()) throw new Error("refused");
      if (!E) return i("unread");
      if (!S || l.guest && Jd(S)) return i("item");
      const N = Rg + y;
      let M = null;
      try {
        M = JSON.parse(await h.get(N) ?? "null");
      } catch {
      }
      const L = Ra([m, M, a.bag], y);
      L && L !== fd(M, y) && await h.set(N, JSON.stringify(L)).catch(() => {
      });
      const $ = hd(L, u, Date.now() / 1e3);
      if (!$) return i("item");
      if ("had" in $) return { event: L, had: !0 };
      if ("full" in $) return i("full");
      const C = Tg + r;
      let x = Ta(null, Date.now());
      try {
        x = Ta(JSON.parse(await h.get(C) ?? "[]"), Date.now());
      } catch {
      }
      if (!x.ok || !await ye("bag-add", r, jd)) return i("slow");
      await h.set(C, JSON.stringify([...x.times, Date.now()])).catch(() => {
      });
      const le = n.signEvent($.next);
      return await h.set(N, JSON.stringify(le)).catch(() => {
      }), { event: le };
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = pe(), s = t, a = id({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!a || !await ye("score", r, qd)) throw new Error("refused");
      return n.signEvent(a);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = pe(), s = t, a = ad({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!a || !await ye("achieve", r, Fd)) throw new Error("refused");
      return n.signEvent(a);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = pe();
      if (!l.more.includes("messages")) throw new Error("refused");
      const s = t, a = sd(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!a || !await ye("seal", r, Vd)) throw new Error("refused");
      return a;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = pe();
      if (!l.more.includes("messages")) throw new Error("refused");
      if (!await ye("unwrap", r, Gd, !1)) throw new Error("refused");
      const s = od(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = pe();
      if (!l.more.includes("messages")) throw new Error("refused");
      const s = rd(t.relays, Date.now() / 1e3);
      if (!s || !await ye("reach", r, Bd)) throw new Error("refused");
      return n.signEvent(s);
    }
    // A relay that asked Messages to sign in (docs/message-relay-sign-in.md MR1): for a world given Messages, never a
    // guest, built whole here, the relay exactly as asked, and counted.
    case "messagesAuth": {
      const { signer: n, site: r } = pe();
      if (!l.more.includes("messages") || l.guest) throw new Error("refused");
      const s = nd(t, Date.now() / 1e3);
      if (!s || !await ye("messages-auth", r, $d)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- Your sessions relay (docs/sessions-relay.md). For a world served from the relay's own address only: the
    // setting is the account's, read from the vault relays (again before each sign-in), and an application's set is
    // refused, as requireWorld refuses it.
    case "sessionsAuth":
    case "sessionsSeal":
    case "sessionsOpen": {
      const { signer: n, site: r } = pe(), s = await Og(n, e === "sessionsAuth");
      if (!s.on || Hw(s.relay) !== r) throw new Error("refused");
      if (e === "sessionsAuth") {
        const a = Qw(s.relay, t, Date.now() / 1e3);
        if (!a || !await ye("sessions-auth", r, qw)) throw new Error("refused");
        return n.signEvent(a);
      }
      if (e === "sessionsSeal") {
        const a = t, i = Zw(n, ds, { to: a.to, text: a.text, ...a.replyTo !== void 0 ? { replyTo: a.replyTo } : {}, nowSeconds: Date.now() / 1e3 });
        if (!i || !await ye("sessions-seal", r, Ww)) throw new Error("refused");
        return i;
      }
      if (!await ye("sessions-open", r, Jw, !1)) throw new Error("refused");
      return ep(n, ds, t.event);
    }
    case "sessionsRelayLoad":
    case "sessionsRelaySave": {
      const { signer: n } = R();
      if (l.signerOnly) throw new Error("This is set on BitLogin's own page.");
      qe();
      const r = dn([...K].slice(0, 8));
      try {
        const s = { signer: n, store: h, relays: r };
        return e === "sessionsRelayLoad" ? await Dl(s) : await np(s, t ?? {});
      } finally {
        r.closeAll();
      }
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = R(), r = _o(), s = t, a = n.getPublicKey(), i = r.permissions.sign.some((u) => ed.includes(u));
      if (!td(r.permissions, a, s.peerPublicKey) && !(i && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = R(), r = _o(), s = t;
      if (!Zu(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = R(), r = _o(), s = t.event;
      if (!D(s)) throw new Error("refused");
      const a = Xu(r.permissions, n.getPublicKey(), s), i = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const u of a)
        try {
          return { text: i ? n.nip04Decrypt(u, s.content) : n.nip44Decrypt(u, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = Rf(t.uri), s = new ei({
        clientSecretKey: oe(),
        pointer: r,
        onAuthUrl: Ji
      });
      try {
        await s.connect();
        const a = await s.getUserPublicKey();
        return ji(s, a), er(), { userPubkey: a };
      } catch (a) {
        throw s.close(), a;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = K.slice(0, 2);
      er();
      const s = oe(), a = ut(be(16));
      return Be = { clientSecretKey: s, relayUrls: r, secret: a, abort: new AbortController() }, { uri: Tf({
        clientPubkey: P(s),
        relayUrls: r,
        secret: a,
        name: n.appName?.trim() || "BitLogin",
        perms: ["sign_event", "nip44_encrypt", "nip44_decrypt", "nip04_encrypt", "nip04_decrypt"]
      }) };
    }
    case "nip46NostrconnectAwait": {
      const n = Be;
      if (!n) throw new Error("No signer-connection attempt is in progress.");
      let r;
      try {
        ({ signerPubkey: r } = await Nf({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (a) {
        throw Be === n && er(), a;
      }
      if (Be !== n) throw new Error("This signer-connection attempt was superseded.");
      Be = null;
      const s = new ei({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: Ji
      });
      try {
        const a = await s.getUserPublicKey();
        return ji(s, a), { userPubkey: a };
      } catch (a) {
        throw s.close(), a;
      }
    }
    case "nip46SignEvent": {
      const n = t;
      return on().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await on().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await on().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await on().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await on().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = yt;
      return yt = null, er(), n && gu(n.client), {};
    }
    case "configure": {
      const n = t;
      return is = !!n.vaultRelayUrls?.length, cs = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (K = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (W = n.discoveryRelayUrls), n.deviceKeys === !0 && Te(U()) && (Ui = !0), n.vrWay === !0 && Te(U()) && (zn = !0), n.ownPage === !0 && Te(U()) && (mu = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < fu && Te(U()) && (hu = n.keepOnlyMs), $i(ir(await _c(h))), (!is || !cs) && mf(h).then($i, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && V(n.fromGuest) && Oe(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await ee(h, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const a = n.fromPaired === !0 && !n.importKey && !r ? await Qp(h, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !a) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const i = n.importKey ? await Mh({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: K }) : await Zc({ loginName: n.loginName, password: n.password, vaultRelayUrls: K, ...s ? { recoveryPhrase: s.phrase } : a ? { recoveryPhrase: a } : {} });
      if (a && await zp(h), r) {
        const u = Date.now() / 1e3;
        await ge(h, { site: r, everydayPrivateKey: i.everydayPrivateKey, until: At(u), at: Math.floor(u), signed: [] }, u), await ko(h, r);
      }
      return Z(), l.signer = new B(i.everydayPrivateKey), l.everydayPrivateKey = i.everydayPrivateKey, l.accountId = i.accountId, l.recoveryPublicKey = i.recoveryPublicKey, l.activeCredentialEvent = i.credentialEvent, l.activeRecoveryEvent = i.recoveryEvent, l.everydayKeyDerived = i.everydayKeyDerived, ys(i.connectionVaultRoot, i.vaultSudoKey), await Pe(), await ws(), {
        recoveryPhrase: i.recoveryPhrase,
        everydayPublicKey: i.everydayPublicKey,
        recoveryPublicKey: i.recoveryPublicKey,
        accountId: i.accountId,
        imported: i.imported,
        everydayKeyDerived: i.everydayKeyDerived,
        credentialEventId: i.credentialEvent.id,
        recoveryEventId: i.recoveryEvent.id
      };
    }
    case "previewImportKey": {
      const r = el(t.nsecOrHex), s = P(r), a = { everydayPublicKey: s, npub: wn(s) };
      return r.fill(0), a;
    }
    case "login": {
      const n = t, r = await Ih({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: K,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return Z(), l.signer = new B(r.everydayPrivateKey), l.everydayPrivateKey = r.everydayPrivateKey, l.accountId = r.accountId, l.recoveryPublicKey = r.recoveryPublicKey, l.activeCredentialEvent = r.credentialEvent, l.activeRecoveryEvent = r.recoveryCapsuleEvent, l.everydayKeyDerived = r.everydayKeyDerived, ys(r.connectionVaultRoot, r.vaultSudoKey), await Pe(), await ws(), !r.rollbackWarning && !r.relayDisagreementWarning && ri({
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
      const n = t, r = await Lh({
        phrase: n.phrase,
        vaultRelayUrls: K,
        discoveryRelayUrls: W,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return Fi(r);
    }
    case "previewPhraseRebuild": {
      const r = await xh({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: W });
      return { ...r, npub: wn(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await Uh({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: W });
      return Fi(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!l.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await $h({
        recovered: l.pendingRecovery,
        newLoginName: n.newLoginName,
        newPassword: n.newPassword,
        vaultRelayUrls: K,
        store: h
      });
      return l.activeCredentialEvent = r.credentialEvent, l.activeRecoveryEvent = r.refreshedRecoveryEvent, l.pendingRecovery.recoveryPrivateKey.fill(0), l.pendingRecovery = null, await Pe(), {
        locatorPublicKey: r.locatorPublicKey,
        credentialEventId: r.credentialEvent.id,
        refreshedRecoveryEventId: r.refreshedRecoveryEvent.id
      };
    }
    case "changePassword": {
      const n = t, r = await Bh({
        loginName: n.loginName,
        oldPassword: n.oldPassword,
        newPassword: n.newPassword,
        vaultRelayUrls: K,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return l.activeCredentialEvent = r.newCredentialEvent, l.recoveryPublicKey = r.recoveryPublicKey, l.activeRecoveryEvent = r.recoveryCapsuleEvent, await Pe(), {
        newLocatorPublicKey: r.newLocatorPublicKey,
        newGeneration: r.newGeneration,
        tombstoneAcknowledgedCount: r.tombstoneAcknowledgedCount,
        deletionAcknowledgedCount: r.deletionAcknowledgedCount
      };
    }
    case "publishProfileAndRelayLists": {
      const n = t, { everydayPrivateKey: r } = R();
      return hh({
        everydayPrivateKey: r,
        name: n.name,
        about: n.about,
        picture: n.picture,
        generalRelays: n.generalRelays,
        dmRelays: n.dmRelays,
        discoveryRelays: W
      });
    }
    case "getPublicKey": {
      const { signer: n } = R();
      return { publicKey: n.getPublicKey() };
    }
    case "signEvent": {
      const { signer: n } = R(), r = t;
      if (l.signerOnly) {
        if (l.app) {
          const a = Ld(l.app.permissions, r, l.app.site, Date.now() / 1e3);
          if (!a) throw new Error("refused");
          return n.signEvent(a);
        }
        if (l.guest) {
          const a = l.site ? xd(r, l.site, Date.now() / 1e3) : null;
          if (!a) throw new Error("refused");
          return n.signEvent(a);
        }
        const s = l.vr && l.site ? Ga(r, l.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await Hi(s);
          const a = n.signEvent(s);
          return Pt({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), a;
        }
        if (Ud(r.kind) !== "ordinary") throw new Error("refused");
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
      return { nsec: zu(n), npub: wn(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (R(), !l.recoveryPublicKey || !l.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return ny({
        recoveryPublicKeyHex: l.recoveryPublicKey,
        vaultRelayUrls: K,
        recoveryCapsuleEvents: [l.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!l.activeCredentialEvent || !l.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return ri({
        relayUrls: K,
        credentialEvent: l.activeCredentialEvent,
        recoveryEvent: l.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!l.activeCredentialEvent || !l.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Oh({
        relayUrls: K,
        credentialEvent: l.activeCredentialEvent,
        recoveryEvent: l.activeRecoveryEvent
      });
    }
    case "getSessionStatus":
      return $e() ? { unlocked: !1, signerOnly: !1 } : { unlocked: !!l.signer, everydayPublicKey: l.signer?.getPublicKey(), signerOnly: l.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession":
      return !A && await je(h) === "locked" ? { restored: !1, locked: !0 } : tn();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = l.everydayPrivateKey && !l.signerOnly ? P(l.everydayPrivateKey) : "", r = lr(await ne(h), n);
      return n && await Ae(h, z(n)), r.length > 0 && n ? (await Ne(h, r), Z(), await Ae(h), await nn(), {}) : (Ce(), await ar(h), await fs(), await ui(h), await nn(), {});
    }
    // ---- Several accounts on one device (docs/account-switching.md) ----
    // Who is kept here, and which of them is signed in. Public keys and what their own profiles call them.
    case "accountsList": {
      const n = l.everydayPrivateKey && !l.signerOnly ? P(l.everydayPrivateKey) : "";
      return { accounts: (await ne(h)).map((r) => ({ ...r, active: r.pubkey === n })) };
    }
    // Switch to a kept account: its own slot is opened, on this device, with no password and no relay. With the
    // lock on and locked, it says so, and nothing changes.
    case "accountsSwitch": {
      if (l.signerOnly) throw new Error("A signer-only session cannot switch accounts.");
      const n = String(t.pubkey ?? ""), r = await ne(h);
      if (!r.some((a) => a.pubkey === n)) return { restored: !1 };
      if (!A && await je(h, z(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await tn(z(n));
      return !s.restored || s.everydayPublicKey !== n ? (Z(), await Ae(h, z(n)), await Ne(h, lr(r, n)), await Ae(h), await nn(), { restored: !1 }) : (await Pe(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (l.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return Z(), await Ae(h), await nn(), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = l.everydayPrivateKey && !l.signerOnly ? P(l.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await Ae(h, z(n)), await Ne(h, lr(await ne(h), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = R();
      return { token: Ep(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = R(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      let a = l.relays;
      if (a.length === 0 && s.length) {
        const u = q(s);
        try {
          a = Fe((await u.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events), r), a.length && (l.relays = a);
        } catch {
          a = [];
        } finally {
          u.closeAll();
        }
      }
      const i = dn([.../* @__PURE__ */ new Set([...a, ...K, ...e.startsWith("blossom") ? W : []])].slice(0, 16));
      try {
        const u = { signer: n, store: h, relays: i };
        if (e === "driveLoad") return await bp(u);
        if (e === "driveSave") return await kp(u, t);
        const c = async () => {
          const m = await i.queryQuorum({ kinds: [cn], authors: [r], limit: 2 }, 4e3);
          if (m.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const E = m.outcomes.flatMap((S) => S.events).filter((S) => S.kind === cn && S.pubkey === r && D(S)).sort((S, k) => k.created_at - S.created_at)[0];
          return E ? Wl(E) : [];
        };
        if (e === "blossomSetServers") {
          const m = [...new Set((t.servers ?? []).map(Os).filter(Boolean))].slice(0, Ts.servers);
          if (m.length === 0) throw new Error("Name at least one file server, by its https address.");
          const E = n.signEvent({ kind: cn, created_at: Math.floor(Date.now() / 1e3), tags: m.map((S) => ["server", S]), content: "" });
          if (ie(await i.publishAll(E, 6e3)) < Math.min(2, i.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: m };
        }
        if (t.ranked !== !0) return { mine: await c(), ranked: [] };
        const d = _t(i.relayUrls), [y, f, w] = await Promise.all([
          c(),
          d.queryQuorum({ kinds: [cn], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [Xt], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), p = w.outcomes.flatMap((m) => m.events).filter((m) => m.pubkey === r && m.kind === Xt && D(m)).sort((m, E) => E.created_at - m.created_at)[0], g = new Set((p?.tags ?? []).filter((m) => m[0] === "p" && typeof m[1] == "string").map((m) => m[1])), v = new Map(f.outcomes.flatMap((m) => m.events).filter((m) => m.pubkey !== r && D(m)).map((m) => [m.id, m]));
        return { mine: y, ranked: Sp([...v.values()], g) };
      } finally {
        i.closeAll();
      }
    }
    // ---- Paying, and buying (docs/paying.md). A full session at one of BitLogin's own sign-in addresses only: none
    // of these is on the list a handed-over session may ask, so no embedded signer, and so no site, can have a
    // buyer's permission note signed or read what a person bought. The one other asker is a world's signer frame where
    // the person chose BitLogin inside VR at the pairing (VR_BUY_ACTIONS, handoff.ts): BitLogin's own code in that
    // frame runs the purchase, and hands the world only the receipt.
    // Whom a tip is for: the name and the lightning address in that person's own signed profile. Read-only.
    case "payProfile": {
      R(), qe();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...l.relays, ...W, ...K])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const s = _t(r);
      try {
        const a = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), i = a.outcomes.flatMap((c) => c.events), u = i.filter((c) => c.kind === 0 && c.pubkey === n && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { name: Ha(i, n)?.name ?? "", address: u ? Qu(u.content, { local: Te(U()) }) : "", answered: a.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      R(), qe();
      const n = t, r = oc(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = Te(U()), a = (Array.isArray(n.relays) ? n.relays : []).filter((c) => typeof c == "string" && c.length <= 200 && (/^wss:\/\//u.test(c) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(c))).slice(0, 6), i = [.../* @__PURE__ */ new Set([...a, ...l.relays, ...W])].slice(0, 12);
      if (i.length === 0) return { event: null, answered: !1 };
      const u = _t(i);
      try {
        const c = await u.queryQuorum({ kinds: [30078], authors: [Ka(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: c.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === Ka(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && D(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: c.respondedCount > 0 };
      } finally {
        u.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = R();
      qe();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const a = Pa.some((y) => y.endpoint === s.origin) || Te(U()) && Te(s.origin);
      if (typeof r.url != "string" || r.url.length > 1e3 || s.toString() !== r.url || s.username || s.password || !a) throw new Error("That is not a service BitLogin buys from.");
      if (r.method !== "GET" && r.method !== "POST") throw new Error("That is not something a selling service is asked.");
      const i = typeof r.payload == "string" && /^[0-9a-f]{64}$/u.test(r.payload) ? r.payload : "";
      if (r.method === "POST" && !i) throw new Error("A permission note names what is sent with it.");
      const u = n.signEvent({ kind: 27235, created_at: Math.floor(Date.now() / 1e3), tags: [["u", r.url], ["method", r.method], ["bitunlock:nonce", crypto.randomUUID()], ...i ? [["payload", i]] : []], content: "" }), c = new TextEncoder().encode(JSON.stringify(u));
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
      qe();
      const r = t;
      if (!Sa(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), a = q([.../* @__PURE__ */ new Set([...l.relays, ...K, ...W])].slice(0, 12));
      try {
        const i = await a.queryQuorum({ kinds: [30078], authors: [s], "#d": [_a(r.scope, r.subject)], limit: 4 }, 5e3), u = i.outcomes.flatMap((f) => f.events), c = _a(r.scope, r.subject), d = Yu(u, { scope: r.scope, subject: r.subject, root: [s] }), y = u.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((w) => w[0] === "d" && w[1] === c) && f.created_at <= Date.now() / 1e3 + 600).sort((f, w) => w.created_at - f.created_at || (f.id < w.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = R();
      qe();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, a = r.scope === "user-allow" || r.scope === "user-deny" ? Hu({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!a || !Sa(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(a) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = R();
      qe();
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      let a = l.relays;
      if (a.length === 0 && s.length) {
        const c = _t(s);
        try {
          a = Fe((await c.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), a.length && (l.relays = a);
        } catch {
          a = [];
        } finally {
          c.closeAll();
        }
      }
      const i = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), u = e === "receiptsLoad" || e === "receiptsKeep" ? _t(i) : dn(i);
      try {
        const c = { signer: n, store: h, relays: u };
        return e === "paySettingsLoad" ? await fp(c) : e === "paySettingsSave" ? await hp(c, t) : e === "receiptsLoad" ? await dp(c) : await yp(c, t.receipts);
      } finally {
        u.closeAll();
      }
    }
    // The words of their newest profile note, to show what a proposed one would change. Read-only, and theirs.
    // A look signed once (docs/look-signed-once.md). Both for BitLogin's own page session only: a signer's session
    // (any world's frame) is refused these by the floor above, as it is not on SIGNER_ONLY_ACTIONS.
    case "lookCurrent": {
      const { signer: n } = R();
      if (l.signerOnly) throw new Error("refused");
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...l.relays, ...W, ...K])].slice(0, 10);
      if (s.length === 0) return { event: null, answered: !1 };
      const a = q(s);
      try {
        const i = await a.queryQuorum({ kinds: [Ea], authors: [r], "#d": [ju], limit: 2 }, 3500);
        return { event: i.outcomes.flatMap((c) => c.events).filter((c) => c.kind === Ea && c.pubkey === r && D(c)).sort((c, d) => d.created_at - c.created_at)[0] ?? null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    case "lookSave": {
      const { signer: n } = R();
      if (l.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || typeof r.content != "string" || typeof r.kind != "number" || typeof r.created_at != "number") throw new Error("refused");
      const s = { kind: r.kind, tags: r.tags, content: r.content, created_at: Math.floor(r.created_at) };
      if (!Ju(s) || Math.abs(s.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      const a = n.signEvent(s), i = n.getPublicKey();
      let u = [];
      const c = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8));
      try {
        u = Fe((await c.queryQuorum({ kinds: [We], authors: [i], limit: 2 }, 4e3)).outcomes.flatMap((y) => y.events), i);
      } finally {
        c.closeAll();
      }
      const d = q([.../* @__PURE__ */ new Set([...u, ...l.relays, ...K])].slice(0, 16));
      try {
        return { event: a, accepted: ie(await d.publishAll(a, 6e3)) };
      } finally {
        d.closeAll();
      }
    }
    case "profileContent": {
      const { signer: n } = R(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...l.relays, ...W, ...K])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const a = q(s);
      try {
        const i = await a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), u = i.outcomes.flatMap((c) => c.events).filter((c) => c.kind === 0 && c.pubkey === r && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { content: u ? u.content : null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = R(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const a = _t(s);
      try {
        const [i, u] = await Promise.all([
          a.queryQuorum({ kinds: [Ll], "#k": [xl], limit: 500 }, 5e3),
          a.queryQuorum({ kinds: [Xt], authors: [r], limit: 2 }, 4e3)
        ]), c = u.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === Xt && D(f)).sort((f, w) => w.created_at - f.created_at)[0], d = new Set((c?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(i.outcomes.flatMap((f) => f.events).filter((f) => D(f)).map((f) => [f.id, f]));
        return { mints: lp([...y.values()], d) };
      } finally {
        a.closeAll();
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
      if ((!l.signer || $e()) && Ie) throw Gi();
      const { signer: n, everydayPrivateKey: r } = R(), s = { signer: n, store: h, seed: () => ki(r), lock: Tn() }, a = t;
      return e === "ecashRepin" ? await Dp(s, a.keysetId, a.keyset) : e === "ecashLaneGet" ? { state: await Tp(s, a.keysetId) } : e === "ecashDraw" ? { state: await Lp(s, a.keysetId, a.lane) } : e === "ecashReserve" ? await xp(s, a.keysetId, a.amounts, a.keyset) : e === "ecashForward" ? { state: await Up(s, a.keysetId, a.next) } : { output: await $p(s, a.keysetId, a.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!l.signer || $e()) && Ie) throw Gi();
      const { signer: n, everydayPrivateKey: r } = R(), s = { signer: n, store: h, seed: () => ki(r), lock: Tn() }, a = t;
      return e === "ecashBlinded" ? { blinded: await Op(s, a.keysetId, a.from, a.count) } : { proofs: (await Np(s, a.keysetId, a.keyset, a.found)).map((i) => ({ id: i.id, amount: Number(i.amount), secret: i.secret, C: i.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (l.signer && !$e() || Ie) return { keep: !0 };
      if (!l.signer && yr && It(await h.get(Lt).catch(() => {
      }))?.pubkey === yr) {
        const n = await tn();
        if (n.restored && n.everydayPublicKey === yr) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = R();
      e === "receiptsPeek" && qe();
      const r = { signer: n, store: h };
      return e === "ecashPeek" ? await Vp(r) : e === "drivePeek" ? await mp(r) : await up(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!l.signer || $e()) && Ie && e === "ecashRoll") return Pg(t);
      const { signer: n } = R(), r = n.getPublicKey(), s = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8)), a = s.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3).then((d) => Fe(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && l.signer === n && (l.relays = d), d)).finally(() => s.closeAll());
      let i = l.relays;
      if (i.length === 0) i = await a;
      else {
        const d = await Promise.race([a, new Promise((y) => setTimeout(() => y([]), bg))]);
        d.length && (i = d);
      }
      const u = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), c = dn(u);
      try {
        const d = { signer: n, store: h, relays: c };
        if (e === "ecashLoad") return await Fp(d);
        if (e === "ecashSetMints") return await qp({ ...d, newKey: () => ut(oe()) }, t.mints);
        if (e === "ecashKeepTrial") return await Wp(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...l.signerOnly && l.vr && l.site && y.history.direction === "out" ? { vr: l.site } : {} }), await au(d, y, () => tt({ notify: "ecash-sealed", id: o }));
      } finally {
        c.closeAll();
      }
    }
    case "vaultStatus":
      return l.signer ? l.connectionVaultRoot ? { enabled: !0, vaultPublicKey: hs().vaultPublicKey } : { enabled: !1, reason: l.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: a, quorumMet: i } = await hr();
      return { connections: n.map(rn), rollbackWarnings: r, unreadable: s, truncated: a, quorumMet: i };
    }
    case "vaultSaveNwc": {
      const n = t, r = Ko(n.site), s = hs(), a = ii(n.uri), i = n.label.trim().slice(0, 120) || "Wallet connection", { record: u, event: c } = await s.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: i,
        credential: a,
        application_binding: { origin: r, app_pubkey: null }
      });
      if (!(await s.publish({
        event: c,
        connectionId: u.connection_id,
        relayUrls: K,
        store: h
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await s.decryptEvent(c);
      return rn(y);
    }
    case "vaultFindForOrigin": {
      const n = Ko(t.site), { connections: r } = await hr(), s = r.find(
        (a) => a.record.connection_type === "nwc" && a.record.state === "active" && a.record.application_binding.origin === n
      );
      return { connection: s ? rn(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = Ko(n.site), { connection: s } = await Ao(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const a = s.record.application_binding.origin;
      if (a !== null && a !== r)
        throw new Error("That connection belongs to a different site.");
      const i = s.record.credential;
      return yl(i), { uri: Xh(i) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await Ao(n.connectionId), a = n.origin === null ? null : U(), { record: i, event: u } = await r.updateConnection(s, {
        application_binding: { origin: a, app_pubkey: null }
      });
      if (!(await r.publish({
        event: u,
        connectionId: i.connection_id,
        relayUrls: K,
        store: h
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(u);
      return rn(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: s } = await Ao(n.connectionId), { record: a, event: i } = await r.deleteConnection(s);
      if (!(await r.publish({
        event: i,
        connectionId: a.connection_id,
        relayUrls: K,
        store: h
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const c = r.buildDeletionRequest(s.event.id), d = new G(K);
        await d.publishAll(c), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = U(), s = ii(n.uri), { connections: a } = await hr(), i = a.find(
        (u) => u.record.connection_type === "nwc" && Zh(u.record.credential, s)
      );
      return i ? i.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: rn(i) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const Mg = /* @__PURE__ */ new Set([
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
  "accountAccept",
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
  "messagesAuth",
  "pairFind",
  "pairQrShow",
  "pairQrPoll",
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
  "noAskSet",
  "noAskList",
  "noAskForget",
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
iy((e) => {
  const t = e.data;
  if (!t || typeof t != "object" || typeof t.id != "string") return;
  if (typeof t.action != "string" || !Mg.has(t.action)) {
    const a = {
      id: t.id,
      ok: !1,
      error: `Unknown worker action: ${String(t.action)}`,
      errorName: "Error"
    };
    tt(a);
    return;
  }
  const { id: o, action: n, payload: r } = e.data;
  (hg(n) ? (a) => a() : (a) => ha.run(wg(n), a))(() => vs(n, r, o)).then(
    (a) => {
      tt({ id: o, ok: !0, result: a });
    },
    (a) => {
      tt(dg(o, a));
    }
  );
});
