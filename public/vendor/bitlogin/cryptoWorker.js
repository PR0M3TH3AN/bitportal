import "./bitlogin-shared-zfPpCngK.js";
import { a as be, b as bu, c as zi, d as Xi } from "./bitlogin-shared-PTIqjWaJ.js";
import { aT as P, aU as ke, aV as Cn, aW as va, aJ as dt, z as D, aX as rt, aY as yt, aZ as bs, a_ as Oo, a$ as ku, b0 as Eu, b1 as Su, b2 as _u, b3 as so, b4 as ma, b5 as Zi, b6 as Pu, b7 as Ku, b8 as Au, b9 as Vn, ba as ks, aH as Ee, bb as Ru, bc as Tu, bd as ln, be as un, bf as dn, bg as Qe, bh as He, bi as ec, bj as tc, bk as vn, bl as Es, bm as wr, bn as Ss, bo as Ir, bp as gr, bq as Ou, aI as Wt, aE as wt, br as Lr, aK as gt, aL as ee, aM as ue, bs as _s, bt as Nu, bu as No, aA as mn, w as Mt, ah as yn, aa as ba, M as V, bv as se, ay as vr, bw as z, x as bn, ad as kn, O as Te, Q as Co, J as ae, bx as Ps, by as re, f as It, g as Ks, P as nc, c as rc, bz as oc, bA as sc, X as Cu, W as ac, Y as ka, Z as Du, bB as En, bC as ct, bD as Tt, bE as As, bF as Mu, bG as Iu, bH as ic, bI as mr, bJ as Lu, bK as xu, bL as Uu, bM as $u, bN as cc, bO as Bu, bP as Gu, bQ as We, bR as Ve, bS as zt, C as Vu, bT as Fu, bU as Ea, bV as qu, bW as Sa, bX as _a, aS as Wu, U as Pa, y as Ae, s as Ka, bY as Ju, bZ as ju, b_ as Hu, b$ as Yu, c0 as Qu, c1 as zu, c2 as Xu, c3 as Zu, c4 as ed, c5 as td, c6 as nd, c7 as rd, c8 as od, c9 as ao, ca as sd, cb as ad, cc as Aa, cd as id, ce as Ra, cf as cd, cg as ld, ch as ud, ci as Ta, cj as Oa, ck as dd, cl as yd, cm as fd, cn as hd, co as pd, cp as wd, cq as gd, cr as rn, cs as vd, ct as Xt, cu as Do, cv as md, cw as Fn, cx as bd, cy as lt, cz as or, cA as kd, cB as Mo, cC as Io, cD as Lo, aD as Ye, cE as Ed, cF as Ot, cG as lc, cH as xo, cI as Na, af as Ca, cJ as Zt, ae as Sd, cK as Da, cL as Ma, a9 as _d, cM as Pd, cN as uc, cO as Kd, cP as Ia, cQ as Ad, cR as La, cS as Rd, cT as Td, cU as xa, cV as Ua, cW as $a, cX as io, cY as Od, cZ as Nd, ao as Cd, ap as Dd, al as Ba, a3 as Md, c_ as Id, c$ as Ld, d0 as xd, d1 as Ud, d2 as $d, d3 as Bd, d4 as Gd, d5 as Vd, d6 as Fd, d7 as qd, an as Wd, d8 as Jd, d9 as jd, da as Hd, aw as co, ag as Yd } from "./bitlogin-shared-CjnXlfWT.js";
import { K as Qd, a as zd, b as ce, D as dc, c as sr, d as br, e as Sn, f as Rs, S as xr, g as Ur, h as Jt, j as Dn, n as $r, k as Xd } from "./bitlogin-shared-HfR4p15U.js";
import { n as Zd, a as ey, B as ty, d as ny } from "./bitlogin-shared-CXbqrlGD.js";
import { f as ry, c as oy, w as sy, t as tt, k as ay, r as Pe, d as iy, e as ar, g as cy, h as ir, i as ly, j as qn, s as Fe, o as uy, l as dy, m as lo, n as yy, p as fy, q as hy } from "./bitlogin-shared-y5roEam0.js";
import { l as py, o as yc, t as wy, u as fc, v as hc, n as Uo, x as gy, y as vy, z as my, A as pc, Q as $o, B as Bo, C as wc, D as by, E as ky, F as Ce, G as Ey, P as Sy, H as _y, I as Go, J as Py, K as Ky, k as Ay, L as Ga, N as Va, O as Fa, R as Ry, U as qa, V as bt, m as Ty, W as Wa, X as Oy } from "./bitlogin-shared-BvD8HCGj.js";
import { a as Ny, c as gc, D as Ja, b as Wn, e as Cy, r as uo, V as J, F as Dy, i as My, f as Iy, g as Ly, h as xy, j as Uy, l as $y, p as By, m as Gy, n as Vy, o as Fy } from "./bitlogin-shared-C5TGRzNq.js";
import { v as vc, h as qy, f as Wy } from "./bitlogin-shared-WpQJ5PXo.js";
import { a as Ts, D as Os, b as Ns } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as Jy, pointFromHex as yo, OutputData as jy, Amount as ja, deriveKeysetId as Ha, deriveBlindingFactor as Hy, deriveSecret as Yy, blindMessage as Qy, createSecretAndBlindingFactorDeriver as zy } from "./bitlogin-shared-BooorIKj.js";
function mc(e) {
  const t = P(e.privateKey);
  return ke({
    pubkey: t,
    created_at: e.createdAt,
    kind: Qd,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function Xy() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const kr = 1e3, Zy = 262144;
function ef(e) {
  const t = Math.min(e.limit ?? kr, kr);
  return Math.max(50, t * 3);
}
const tf = 2048, nf = 1e4, rf = 100;
function of(e, t) {
  if (e.size >= tf) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
class jt {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  constructor(t, o = {}) {
    if (!Cn(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, o) => {
      const n = Xy(), r = new n(this.url);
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
    if (t.length > Zy)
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
      const l = a?.id;
      if (typeof l != "string" || i.seenIds.has(l))
        return;
      if (i.onEvent) {
        const y = Date.now();
        if (y - i.liveWindowStart >= nf && (i.liveWindowStart = y, i.liveVerifies = 0), i.liveVerifies >= rf)
          return;
        i.liveVerifies++;
        const f = va.check(a);
        if (!f || !Ya(f, i.filter))
          return;
        of(i.seenIds, f.id), i.onEvent(f);
        return;
      }
      const c = Math.min(i.filter.limit ?? kr, kr);
      if (i.events.length >= c || i.verifyBudget <= 0)
        return;
      i.verifyBudget--;
      const d = va.check(a);
      if (!d || !Ya(d, i.filter))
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
      kind: zd,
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
    const n = dt(be(8));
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
    const n = dt(be(8));
    return new Promise((r, s) => {
      const a = [], i = (c) => {
        clearTimeout(l), this.subs.delete(n);
        try {
          this.send(["CLOSE", n]);
        } catch {
        }
        c ? s(c) : r(a);
      }, l = setTimeout(() => i(new Error("relay did not answer the subscription before the timeout")), o);
      this.subs.set(n, {
        events: a,
        seenIds: /* @__PURE__ */ new Set(),
        verifyBudget: ef(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => i()
      }), this.send(["REQ", n, t]);
    });
  }
}
function Ya(e, t) {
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
const Qa = "Not waited for: it didn't answer a moment ago.";
class B {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new jt(n, o));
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
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: Qa } }));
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
    })), ...r.map(([c]) => ({ relayUrl: c, events: [], responded: !1, error: Qa }))], i = a.filter((c) => c.responded).length, l = a.length;
    return {
      outcomes: a,
      quorumMet: i >= Math.ceil(l / 2),
      respondedCount: i,
      totalCount: l
    };
  }
  /** Publishes an event to every configured relay, best-effort (§15.6, §24.4). */
  async publishAll(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), s = this.sendUnwaited(r, t, o);
    return [...await Promise.all(n.map(async ([i, l]) => {
      try {
        const c = await l.publish(t, o);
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
    return new Promise((l) => {
      const c = /* @__PURE__ */ new Map();
      let d = 0, y = null, f = !1;
      const p = () => {
        f || (f = !0, y && clearTimeout(y), l([...s.map(([w]) => c.get(w) ?? { relayUrl: w, result: { ok: !1, message: "Not waited for." } }), ...i]));
      };
      if (s.length === 0)
        return p();
      for (const [w, g] of s)
        g.publish(t, o).then((v) => (this.heard(w, !v.message.startsWith("timeout")), { relayUrl: w, result: v }), (v) => (this.heard(w, !1), { relayUrl: w, result: { ok: !1, message: v.message } })).then((v) => {
          if (!f) {
            if (c.set(w, v), v.result.ok && d++, c.size === s.length)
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
const Mn = null, bc = [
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
], kc = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], sf = [], af = /^[0-9a-f]{64}$/u, cf = 64;
function fo(e) {
  return Array.isArray(e) && e.length <= cf && e.every((t) => typeof t == "string" && Cn(t)) && new Set(e).size === e.length;
}
function Br(e, t = Mn, o = -1) {
  if (!t || !af.test(t) || /^0{64}$/u.test(t) || !D(e) || e.pubkey !== t || e.kind !== ce || rt(e, "d") !== dc)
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
function lf(e) {
  return Math.max(0, e - 1);
}
function za(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), a = [...new Set(n)].filter((i) => !r.has(i) && !s.has(i)).slice(0, lf(e.length));
  return [...e, ...a];
}
async function uf(e, t = Mn, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new B([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [ce], authors: [t], "#d": [dc], limit: 3 }, n)).outcomes.flatMap((l) => l.events);
  } finally {
    r.closeAll();
  }
  let a = null;
  for (const i of s) {
    const l = Br(i, t, o);
    l && (!a || l.version > a.list.version) && (a = { event: i, list: l });
  }
  return a;
}
const Ec = "bitlogin:bootstrap-relays:v1";
async function Sc(e, t = Mn) {
  if (!t)
    return null;
  try {
    const o = await e.get(Ec);
    return o ? Br(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function cr(e) {
  return {
    vaultRelays: za(bc, e, "vault"),
    discoveryRelays: za(kc, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function df(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? Mn : t.maintainerPubkeyHex, n = await Sc(e, o);
  if (!o)
    return cr(null);
  const r = cr(n), s = n?.version ?? -1;
  try {
    let a = await uf(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!a) {
      const i = await yf(t.httpsFallbackUrls ?? sf, o, s), l = i ? Br(i, o, s) : null;
      i && l && (a = { event: i, list: l });
    }
    return a ? (await e.set(Ec, JSON.stringify(a.event)), cr(a.list)) : r;
  } catch {
    return r;
  }
}
async function yf(e, t = Mn, o = -1) {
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
      if (D(i) && Br(i, t, o))
        return i;
    } catch {
    }
  return null;
}
function b(...e) {
  for (const t of e)
    t && t.fill(0);
}
const Cs = /^[0-9a-f]{64}$/u, ff = 8, hf = 4096, pf = 256, wf = 512;
class kt extends Error {
  name = "BunkerUriParseError";
}
class gf extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class vf extends Error {
  name = "Nip46ErrorResponse";
}
function mf(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function bf(e) {
  if (e.length > hf)
    throw new kt("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new kt("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new kt("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!Cs.test(o))
    throw new kt("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= wf))
  ].slice(0, ff);
  if (n.length === 0)
    throw new kt("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > pf)
    throw new kt("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function kf(e) {
  if (!Cs.test(e.clientPubkey))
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
const Ef = 12e4;
class Xa {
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
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = P(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = yt(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? Ef, this.conns = t.pointer.relayUrls.map((o) => new jt(o, { authPrivateKey: t.clientSecretKey }));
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
        kinds: [sr],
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
      o = JSON.parse(bs(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = mf(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new vf(o.error));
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
    const n = dt(be(8)), r = Oo(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], a = ke({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: sr,
      tags: s,
      content: r
    }, this.clientSecretKey), i = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new gf(t, this.requestTimeoutMs));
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
    if (!Cs.test(t))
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
      const t = dt(be(8)), o = Oo(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return ke({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: sr,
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
async function Sf(e) {
  const t = P(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new jt(s, { authPrivateKey: e.clientSecretKey })), r = () => {
    for (const s of n)
      s.close();
  };
  return new Promise((s, a) => {
    let i = !1;
    const l = () => c(new Error("The signer-connection attempt was cancelled.")), c = (p) => {
      i || (i = !0, clearTimeout(d), e.signal?.removeEventListener("abort", l), r(), p instanceof Error ? a(p) : s(p));
    }, d = setTimeout(() => c(new Error(`No signer connected within ${Math.round(o / 1e3)}s. Scan or paste the connection code in your signer app, then try again.`)), o);
    if (e.signal?.aborted) {
      l();
      return;
    }
    e.signal?.addEventListener("abort", l, { once: !0 });
    const y = { kinds: [sr], "#p": [t] }, f = (p) => {
      let w, g = null;
      try {
        g = yt(e.clientSecretKey, p.pubkey), w = JSON.parse(bs(g, p.content));
      } catch {
        return;
      } finally {
        g && b(g);
      }
      w.result === e.secret && c({ signerPubkey: p.pubkey });
    };
    Promise.allSettled(n.map((p) => p.subscribeLive(y, f))).then((p) => {
      p.some((w) => w.status === "fulfilled") || c(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
function Ds() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function _c(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return Ds().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function Pc(e, t, o) {
  const n = bu(), r = await _c(e), s = await Ds().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function Kc(e, t, o, n) {
  const r = await _c(e);
  try {
    const s = await Ds().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const Ac = `abandon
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
function _f(e, t, o, n) {
  Su(e);
  const r = _u({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: a, asyncTick: i } = r;
  if (so(s), so(a), so(i), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const l = ma(t), c = ma(o), d = new Uint8Array(a), y = Zi.create(e, l), f = y._cloneInto().update(c);
  return { c: s, dkLen: a, asyncTick: i, DK: d, PRF: y, PRFSalt: f };
}
function Pf(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), Pu(r), o;
}
async function Kf(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: a, DK: i, PRF: l, PRFSalt: c } = _f(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = ku(y), p = new Uint8Array(l.outputLen);
  for (let w = 1, g = 0; g < s; w++, g += l.outputLen) {
    const v = i.subarray(g, g + l.outputLen);
    f.setInt32(0, w, !1), (d = c._cloneInto(d)).update(y).digestInto(p), v.set(p.subarray(0, v.length)), await Eu(r - 1, a, () => {
      l._cloneInto(d).update(p).digestInto(p);
      for (let m = 0; m < v.length; m++)
        v[m] ^= p[m];
    });
  }
  return Pf(l, c, i, d, p);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const Af = (e) => e[0] === "あいこくしん";
function Rc(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function Tc(e) {
  const t = Rc(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function Oc(e) {
  Au(e, 16, 20, 24, 28, 32);
}
const Rf = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([ks(e)[0] >> t << t]);
};
function Nc(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), Vn.chain(Vn.checksum(1, Rf), Vn.radix2(11, !0), Vn.alphabet(e));
}
function Tf(e, t) {
  const { words: o } = Tc(e), n = Nc(t).decode(o);
  return Oc(n), n;
}
function Of(e, t) {
  return Oc(e), Nc(t).encode(e).join(Af(t) ? "　" : " ");
}
function Nf(e, t) {
  try {
    Tf(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const Cf = (e) => Rc("mnemonic" + e);
function Df(e, t = "") {
  return Kf(Ku, Tc(e).nfkd, Cf(t), { c: 2048, dkLen: 64 });
}
function Cc(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return Of(e, Ac);
}
function In(e) {
  try {
    return Nf(Er(e), Ac);
  } catch {
    return !1;
  }
}
function Er(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function Gr(e) {
  return Df(Er(e), "");
}
const lr = [1024, 2048, 4096], ut = 4;
function Mf(e) {
  const t = ut + e.length, o = lr.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${lr[lr.length - 1]} bytes minus ${ut}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, ut), n;
}
function If(e) {
  if (!lr.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - ut)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(ut, ut + o), r = e.slice(ut + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function Lf(e) {
  const t = Ru(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function xf(e) {
  return Ee(Lf(e));
}
const nt = 16, Uf = 283;
function $f(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function Ms(e) {
  return e << 1 ^ Uf & -(e >> 7);
}
function Nt(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = Ms(e);
  return o;
}
const Vo = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= Ms(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return vn(e), t;
})(), Bf = /* @__PURE__ */ Vo.map((e, t) => Vo.indexOf(t)), Gf = (e) => e << 24 | e >>> 8, ho = (e) => e << 8 | e >>> 24;
function Dc(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((c, d) => t(e[d])), n = o.map(ho), r = n.map(ho), s = r.map(ho), a = new Uint32Array(256 * 256), i = new Uint32Array(256 * 256), l = new Uint16Array(256 * 256);
  for (let c = 0; c < 256; c++)
    for (let d = 0; d < 256; d++) {
      const y = c * 256 + d;
      a[y] = o[c] ^ n[d], i[y] = r[c] ^ s[d], l[y] = e[c] << 8 | e[d];
    }
  return { sbox: e, sbox2: l, T0: o, T1: n, T2: r, T3: s, T01: a, T23: i };
}
const Is = /* @__PURE__ */ Dc(Vo, (e) => Nt(e, 3) << 24 | e << 16 | e << 8 | Nt(e, 2)), Mc = /* @__PURE__ */ Dc(Bf, (e) => Nt(e, 11) << 24 | Nt(e, 13) << 16 | Nt(e, 9) << 8 | Nt(e, 14)), Vf = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = Ms(o))
    e[t] = o;
  return e;
})();
function Ic(e) {
  Es(e);
  const t = e.length;
  $f(e);
  const { sbox2: o } = Is, n = [];
  (!ln || !un(e)) && n.push(e = dn(e));
  const r = He(Qe(e)), s = r.length, a = (l) => De(o, l, l, l, l), i = new Uint32Array(t + 28);
  i.set(r);
  for (let l = s; l < i.length; l++) {
    let c = i[l - 1];
    l % s === 0 ? c = a(Gf(c)) ^ Vf[l / s - 1] : s > 6 && l % s === 4 && (c = a(c)), i[l] = i[l - s] ^ c;
  }
  return vn(...n), i;
}
function Ff(e) {
  const t = Ic(e), o = t.slice(), n = t.length, { sbox2: r } = Is, { T0: s, T1: a, T2: i, T3: l } = Mc;
  for (let c = 0; c < n; c += 4)
    for (let d = 0; d < 4; d++)
      o[c + d] = t[n - c - 4 + d];
  vn(t);
  for (let c = 4; c < n - 4; c++) {
    const d = o[c], y = De(r, d, d, d, d);
    o[c] = s[y & 255] ^ a[y >>> 8 & 255] ^ i[y >>> 16 & 255] ^ l[y >>> 24];
  }
  return o;
}
function ze(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function De(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function Za(e, t, o, n, r) {
  const { sbox2: s, T01: a, T23: i } = Is;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ ze(a, i, t, o, n, r), v = e[l++] ^ ze(a, i, o, n, r, t), m = e[l++] ^ ze(a, i, n, r, t, o), E = e[l++] ^ ze(a, i, r, t, o, n);
    t = g, o = v, n = m, r = E;
  }
  const d = e[l++] ^ De(s, t, o, n, r), y = e[l++] ^ De(s, o, n, r, t), f = e[l++] ^ De(s, n, r, t, o), p = e[l++] ^ De(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: p };
}
function qf(e, t, o, n, r) {
  const { sbox2: s, T01: a, T23: i } = Mc;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ ze(a, i, t, r, n, o), v = e[l++] ^ ze(a, i, o, t, r, n), m = e[l++] ^ ze(a, i, n, o, t, r), E = e[l++] ^ ze(a, i, r, n, o, t);
    t = g, o = v, n = m, r = E;
  }
  const d = e[l++] ^ De(s, t, r, n, o), y = e[l++] ^ De(s, o, t, r, n), f = e[l++] ^ De(s, n, o, t, r), p = e[l++] ^ De(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: p };
}
function Wf(e) {
  if (Es(e), e.length % nt !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + nt);
}
function Jf(e, t, o) {
  Es(e);
  let n = e.length;
  const r = n % nt;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let i = nt - r;
    i || (i = nt), n = n + i;
  }
  o = ec(n, o), tc(e, o), (!ln || !un(e)) && (e = dn(e));
  const s = Qe(e);
  He(s);
  const a = Qe(o);
  return { b: s, o: a, out: o };
}
function jf(e, t) {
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
function Hf(e) {
  const t = new Uint8Array(16), o = Qe(t);
  t.set(e);
  const n = nt - e.length;
  for (let r = nt - n; r < nt; r++)
    t[r] = n;
  return o;
}
const Lc = /* @__PURE__ */ Tu({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, a) {
      const i = Ic(t), { b: l, o: c, out: d } = Jf(s, r, a);
      let y = o;
      const f = [i];
      (!ln || !un(y)) && f.push(y = dn(y));
      const p = Qe(y);
      He(p);
      let w = p[0], g = p[1], v = p[2], m = p[3], E = 0;
      for (; E + 4 <= l.length; )
        w ^= l[E + 0], g ^= l[E + 1], v ^= l[E + 2], m ^= l[E + 3], { s0: w, s1: g, s2: v, s3: m } = Za(i, w, g, v, m), c[E++] = w, c[E++] = g, c[E++] = v, c[E++] = m;
      if (r) {
        const S = Hf(s.subarray(E * 4));
        He(S), w ^= S[0], g ^= S[1], v ^= S[2], m ^= S[3], { s0: w, s1: g, s2: v, s3: m } = Za(i, w, g, v, m), c[E++] = w, c[E++] = g, c[E++] = v, c[E++] = m;
      }
      return He(c), vn(...f), d;
    },
    decrypt(s, a) {
      Wf(s);
      const i = Ff(t);
      let l = o;
      const c = [i];
      (!ln || !un(l)) && c.push(l = dn(l));
      const d = Qe(l);
      He(d), a = ec(s.length, a), tc(s, a), (!ln || !un(s)) && c.push(s = dn(s));
      const y = Qe(s), f = Qe(a);
      He(y);
      let p = d[0], w = d[1], g = d[2], v = d[3];
      for (let m = 0; m + 4 <= y.length; ) {
        const E = p, S = w, k = g, T = v;
        p = y[m + 0], w = y[m + 1], g = y[m + 2], v = y[m + 3];
        const { s0: N, s1: M, s2: L, s3: $ } = qf(i, p, w, g, v);
        f[m++] = N ^ E, f[m++] = M ^ S, f[m++] = L ^ k, f[m++] = $ ^ T;
      }
      return He(f), vn(...c), jf(a, r);
    }
  };
});
function xc(e, t) {
  const o = Ir(new Uint8Array([2]), gr(t));
  return Ou.getSharedSecret(e, o, !0).slice(1, 33);
}
function Yf(e, t, o) {
  return Qf(e, t, o, be(16));
}
function Qf(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = xc(e, t), s = Lc(r, n).encrypt(Ee(o));
  return `${wr.encode(s)}?iv=${wr.encode(n)}`;
}
function zf(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = wr.decode(o.slice(0, n)), s = wr.decode(o.slice(n + 4)), a = xc(e, t), i = Lc(a, s).decrypt(r);
  return Ss(i);
}
class ht extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class ei extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class Le extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class Uc extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class Xe extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class $c extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function Xf(e) {
  return ks(Ir(Ee("bitlogin/password-salt/v1"), new Uint8Array([0]), Ee(e))).slice(0, 16);
}
async function _n(e, t) {
  const o = Xf(t), n = Zd(e), r = await ey(n, o), s = Wt(wt("bitlogin/password-root/v1"), r), a = Lr(s, "bitlogin/password-locator-signing/v1"), i = gt(s, "bitlogin/password-capsule-encryption/v1", 32);
  return b(n, r, s), { locatorPrivateKey: a.scalar, capsuleKey: i };
}
function Vr(e) {
  const t = Wt(wt("bitlogin/recovery-root/v1"), e), o = Lr(t, "bitlogin/everyday-identity/v1");
  return b(t), o.scalar;
}
function Ls(e) {
  const t = Wt(wt("bitlogin/recovery-root/v1"), e), o = Lr(t, "bitlogin/recovery-signing/v1"), n = gt(t, "bitlogin/recovery-capsule-encryption/v1", 32);
  return b(t), { recoveryPrivateKey: o.scalar, capsuleKey: n };
}
function Pn(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const Zf = { generation: -1, recoveryGeneration: -1 };
function xs(e) {
  return `bitlogin:hwm:${e}`;
}
async function Us(e, t) {
  const o = await e.get(xs(t));
  return o ? JSON.parse(o) : Zf;
}
async function Bc(e, t, o) {
  const n = await Us(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(xs(t), JSON.stringify(r)), r;
}
async function eh(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(xs(t), JSON.stringify(o));
}
function th(e, t, o) {
  return ke({ pubkey: P(e), created_at: o, kind: br, tags: [], content: JSON.stringify(t) }, e);
}
function nh(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return ke({ pubkey: P(e), created_at: o, kind: Sn, tags: n, content: "" }, e);
}
function rh(e, t, o) {
  return ke({
    pubkey: P(e),
    created_at: o,
    kind: Rs,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function oh(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function sh(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function ah(e) {
  const t = P(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new B(n), [s, a, i] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [br] }),
    r.queryQuorum({ authors: [t], kinds: [Sn] }),
    r.queryQuorum({ authors: [t], kinds: [Rs] })
  ]);
  r.closeAll();
  const l = s.outcomes.some((v) => v.events.length > 0), c = a.outcomes.some((v) => v.events.length > 0), d = i.outcomes.some((v) => v.events.length > 0), y = new B(n);
  let f = null, p = null, w = null;
  const g = [];
  if (!l && (e.name || e.about || e.picture)) {
    const v = th(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    g.push(y.publishAll(v).then((m) => void (f = m)));
  }
  if (!c) {
    const v = nh(e.everydayPrivateKey, e.generalRelays.map((m) => ({ url: m, read: !0, write: !0 })), o);
    g.push(y.publishAll(v).then((m) => void (p = m)));
  }
  if (!d) {
    const v = rh(e.everydayPrivateKey, e.dmRelays, o);
    g.push(y.publishAll(v).then((m) => void (w = m)));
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
async function pt(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = await e.publishAll(t, o.timeoutMs), a = ie(s), l = (await e.queryQuorum({ kinds: [ce], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((c) => c.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: a,
    readbackVerifiedCount: l,
    success: a >= n && l >= r
  };
}
function Gc(e) {
  return Ee(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function Vc(e) {
  return Ee(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function $s(e, t, o) {
  const n = xf(e), r = Mf(n), s = await Pc(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: ee(s.nonce),
    ciphertext: ee(s.ciphertext)
  };
}
async function Bs(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = ue(e.nonce), r = ue(e.ciphertext), s = await Kc(t, n, r, o), a = If(s);
  return JSON.parse(Ss(a));
}
class Gs extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const ih = 1e6, ch = /^[0-9a-f]{64}$/u;
function H(e, t) {
  if (!e)
    throw new Gs(t);
}
function Sr(e) {
  return typeof e == "string" && ch.test(e);
}
function Fc(e) {
  H(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    H(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), H(Cn(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function qc(e) {
  H(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = ue(e);
  } catch {
    throw new Gs("account_id is not valid base64url (§12.4.2).");
  }
  H(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function Wc(e, t) {
  H(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = ue(e);
  H(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), H(_s(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), H(Sr(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = P(o);
  H(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function _r(e, t) {
  H(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = ue(t);
  } catch {
    throw new Gs(`${e} is not valid base64url (§CV5.2).`);
  }
  H(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function lh(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (H(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), _r("connection_vault_root", t), _r("vault_sudo_key", o));
}
function uh(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (H(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), _r("connection_vault_root", t), o !== void 0 && _r("vault_sudo_key", o));
}
function Jc(e, t) {
  H(Number.isInteger(e) && e >= 0 && e <= ih, `${t} is out of supported bounds (§12.4.8).`);
}
function dh(e) {
  H(e.schema === Ur, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), qc(e.account_id), Jc(e.generation, "generation"), Wc(e.operational_private_key, e.operational_public_key), H(Sr(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), Fc(e.vault_relay_hints), uh(e);
  const t = e.recovery_capsule_event;
  H(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), H(D(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), H(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function yh(e) {
  H(e.schema === xr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), qc(e.account_id), Jc(e.recovery_generation, "recovery_generation"), H(e.previous_recovery_event_id === null || Sr(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), Wc(e.operational_private_key, e.operational_public_key), H(Sr(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), Fc(e.vault_relay_hints), lh(e);
}
function fh(e) {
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
async function Vs(e) {
  const t = P(e.locatorPrivateKey), o = await $s(e.payload, e.capsuleKey, Gc(t));
  return ke({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ce,
    tags: [["d", Jt]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function hh(e) {
  const t = P(e.oldLocatorPrivateKey);
  return ke({
    pubkey: t,
    created_at: e.createdAt,
    kind: ce,
    tags: [["d", Jt]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function ph(e, t) {
  if (!D(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Bs(o, t, Gc(e.pubkey));
  return dh(n), n;
}
async function Fs(e) {
  const t = P(e.recoveryPrivateKey), o = await $s(e.payload, e.capsuleKey, Vc(t));
  return ke({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ce,
    tags: [["d", Dn]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function jc(e, t) {
  if (!D(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Bs(o, t, Vc(e.pubkey));
  return yh(n), n;
}
function wh(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function po(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === ce && rt(r, "d") === o && D(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function Hc(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [ce], authors: [t], "#d": [o], limit: 5 }, r), a = s.outcomes.flatMap((f) => f.events), i = po(a, t, o), l = [];
  for (const f of i)
    try {
      const p = await n(f);
      l.push({ event: f, payload: p });
    } catch (p) {
      l.push({ event: f, payload: null, error: p.message });
    }
  const c = l.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: po(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: l,
    best: c,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: wh(f), held: po(f.events, t, o).length }))
  };
}
async function Lt(e, t, o, n = 8e3) {
  return Hc(e, t, Jt, (r) => ph(r, o), n);
}
async function Fo(e, t, o, n = 8e3) {
  return Hc(e, t, Dn, (r) => jc(r, o), n);
}
function gh(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : fh(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const vh = 5e3;
async function Yc(e, t, o, n = vh) {
  const r = [...new Set(t)], s = await e(r, o);
  if (s.best || s.candidates.length > 0)
    return s;
  const a = s.relays.filter((d) => d.state === "slow").map((d) => d.relayUrl);
  let i = s, l = 0;
  if (a.length > 0) {
    const d = await e(a, n);
    if (d.best || d.candidates.length > 0)
      return { ...d, quorumMet: !0, respondedCount: s.respondedCount + d.respondedCount, totalCount: s.totalCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
    l = d.relays.filter((y) => y.state !== "answered").length, i = { ...s, respondedCount: s.respondedCount + d.respondedCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
  }
  if (l > 0)
    throw new ei("slow");
  const c = i.relays.filter((d) => d.state !== "answered").length;
  if (c > 0)
    throw new ei("unreached", c);
  return { ...i, quorumMet: !0 };
}
async function mh(e, t, o) {
  const n = rt(t, "d") ?? "", r = new B(e);
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), a = [], i = /* @__PURE__ */ new Map();
    for (const l of s.outcomes) {
      const c = l.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && rt(d, "d") === n);
      l.responded ? c.some((d) => d.id !== t.id) ? i.set(l.relayUrl, "held back: it holds another record at this address") : a.push(l.relayUrl) : i.set(l.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: a, heldBack: i };
  } finally {
    r.closeAll();
  }
}
async function ti(e) {
  const t = [...new Set(e.relayUrls)], o = async (c, d = t) => {
    if (d.length === 0)
      return /* @__PURE__ */ new Map();
    const y = new B(d);
    try {
      const f = await y.publishAll(c, e.timeoutMs);
      return new Map(f.map((p) => [
        p.relayUrl,
        { ok: p.result.ok, message: p.result.message ?? "" }
      ]));
    } finally {
      y.closeAll();
    }
  }, n = await mh(t, e.credentialEvent, e.timeoutMs), [r, s] = await Promise.all([
    o(e.credentialEvent, n.ok),
    o(e.recoveryEvent)
  ]), a = new Map(r);
  for (const [c, d] of n.heldBack)
    a.set(c, { ok: !1, message: d });
  const i = { ok: !1, message: "no reply" }, l = t.map((c) => ({
    relayUrl: c,
    credential: a.get(c) ?? i,
    recovery: s.get(c) ?? i
  }));
  return {
    credentialAcknowledgedCount: l.filter((c) => c.credential.ok).length,
    recoveryAcknowledgedCount: l.filter((c) => c.recovery.ok).length,
    relaysTried: l.length,
    relays: l
  };
}
function bh(e) {
  const t = rt(e, "d");
  if (e.kind !== ce || t === void 0 || !D(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function kh(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === ce && rt(s, "d") === o.dTag && D(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function ni(e, t, o) {
  const n = bh(t), r = new B(e);
  try {
    const s = await r.queryQuorum({
      kinds: [ce],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((a) => [
      a.relayUrl,
      a.responded ? { status: kh(a.events, t, n) } : { status: "unreachable", error: a.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function Eh(e) {
  const t = [...new Set(e.relayUrls)], [o, n] = await Promise.all([
    ni(t, e.credentialEvent, e.timeoutMs),
    ni(t, e.recoveryEvent, e.timeoutMs)
  ]), r = t.map((s) => {
    const a = o.get(s) ?? { status: "unreachable" }, i = n.get(s) ?? { status: "unreachable" }, l = a.error ?? i.error;
    return {
      relayUrl: s,
      credential: a.status,
      recovery: i.status,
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
const qs = ty.id, xt = "aes-256-gcm-v1", Ut = "bitlogin-bip39-hkdf-v1", Qc = "bitlogin-recovery-hkdf-v1", Sh = 4, _h = 64;
function $t(e) {
  return [...new Set(e)].filter((t) => t.length <= _h).slice(0, Sh);
}
function Bt(e) {
  return e ? { everyday_derivation: Qc } : {};
}
function zc(e) {
  return e.protocol?.everyday_derivation === Qc;
}
const Ph = 5e3;
async function Ws(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((s) => s.state === "answered").map((s) => s.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = o.relays.filter((s) => s.state === "slow").map((s) => s.relayUrl);
  if (r.length > 0) {
    const s = await e.read(r, e.slowWaitMs ?? Ph);
    if (s.candidates.length > 0)
      return { state: "taken", result: s, answeredUrls: [...n, ...s.relays.filter((a) => a.state === "answered").map((a) => a.relayUrl)] };
    if (s.relays.some((a) => a.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const Js = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function Xc(e) {
  const t = $r(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await _n(e.password, t);
  try {
    const s = P(n), a = await Ws({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (E, S) => {
        const k = new B(E, { authPrivateKey: n });
        try {
          return await Lt(k, s, r, S);
        } finally {
          k.closeAll();
        }
      }
    });
    if (a.state === "taken")
      throw new Uc();
    if (a.state === "unchecked")
      throw new Le(`Couldn't check that this login name and password are free: ${Js[a.why]}. Nothing was registered. Try again in a moment.`);
    const i = a.writeUrls, l = e.everydayPrivateKey !== void 0;
    if (l && !_s(e.everydayPrivateKey))
      throw new Le("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (l || !In(Er(e.recoveryPhrase))))
      throw new Le("That recovery phrase can't make this account.");
    const c = e.recoveryPhrase !== void 0 ? Er(e.recoveryPhrase) : Cc(zi()), d = await Gr(c);
    let y, f, p;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = Ls(d)), p = l ? e.everydayPrivateKey : Vr(d);
    } finally {
      b(d);
    }
    const w = !l, g = be(32), v = be(32);
    let m = !1;
    try {
      const E = P(y), S = P(p), k = ee(Xi()), T = {
        schema: xr,
        account_id: k,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: ee(p),
        operational_public_key: S,
        recovery_public_key: E,
        connection_vault_root: ee(g),
        vault_sudo_key: ee(v),
        created_at: o,
        vault_relay_hints: $t(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: xt,
          recovery_derivation: Ut,
          ...Bt(w)
        }
      }, N = await Fs({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: T
      }), M = new B(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let L;
      try {
        L = await pt(M, N, {
          dTag: Dn,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        M.closeAll();
      }
      if (!L.success)
        throw new Le("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const $ = {
        schema: Ur,
        account_id: k,
        generation: 0,
        operational_private_key: ee(p),
        operational_public_key: S,
        recovery_public_key: E,
        recovery_capsule_event: N,
        connection_vault_root: ee(g),
        created_at: o,
        vault_relay_hints: $t(e.vaultRelayUrls),
        protocol: {
          password_kdf: qs,
          capsule_encryption: xt,
          recovery_derivation: Ut,
          ...Bt(w)
        }
      }, C = await Vs({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: $
      }), x = new B(i, {
        authPrivateKey: n
      });
      let le;
      try {
        le = await pt(x, C, {
          dTag: Jt,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        x.closeAll();
      }
      if (!le.success)
        throw new Le("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return m = !0, {
        normalizedLoginName: t,
        recoveryPhrase: c,
        everydayPrivateKey: p,
        everydayPublicKey: S,
        recoveryPublicKey: E,
        locatorPublicKey: s,
        accountId: k,
        imported: l,
        everydayKeyDerived: w,
        connectionVaultRoot: g,
        vaultSudoKey: v,
        credentialEvent: C,
        recoveryEvent: N,
        credentialPublish: le,
        recoveryPublish: L
      };
    } finally {
      b(y, f), m || (l || b(p), b(g, v));
    }
  } finally {
    b(n, r);
  }
}
async function Kh(e) {
  const { nsecOrHex: t, ...o } = e, n = Zc(t);
  return Xc({ ...o, everydayPrivateKey: n });
}
function Zc(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = Nu(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = gr(t.toLowerCase());
  else
    throw new Le("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!_s(o))
    throw new Le("The provided key is not a valid secp256k1 private key.");
  return o;
}
class js {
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
async function Ah(e) {
  const t = $r(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await _n(e.password, t), r = P(o), s = new B(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const a = await Yc(async (p, w) => {
      if (p.length === e.vaultRelayUrls.length)
        return Lt(s, r, n, w);
      const g = new B(p, { authPrivateKey: o });
      try {
        return await Lt(g, r, n, w);
      } finally {
        g.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!a.quorumMet)
      throw new ht("quorum-not-met");
    if (!a.best)
      throw new ht(a.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const i = a.best.payload, l = e.store ?? new js(), c = await Us(l, i.operational_public_key), d = i.generation < c.generation;
    if (d && !e.acknowledgeRollback)
      throw new $c(c.generation, i.generation);
    const y = d ? `This device previously saw credential generation ${c.generation}, but the accepted capsule is generation ${i.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await Bc(l, i.operational_public_key, {
      generation: i.generation
    });
    const f = a.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: ue(i.operational_private_key),
      everydayPublicKey: i.operational_public_key,
      recoveryPublicKey: i.recovery_public_key,
      accountId: i.account_id,
      generation: i.generation,
      everydayKeyDerived: zc(i),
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
function ri(e) {
  return e.filter((t) => D(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function Rh(e) {
  if (!In(e.phrase))
    throw new Xe("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Gr(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = Ls(t), r = Vr(t), s = P(r);
  b(t, r);
  const a = P(o), i = new B(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let l;
  try {
    const g = async (v, m) => {
      if (v.length === e.vaultRelayUrls.length)
        return Fo(i, a, n, m);
      const E = new B(v, { authPrivateKey: o });
      try {
        return await Fo(E, a, n, m);
      } finally {
        E.closeAll();
      }
    };
    l = e.offlineRecoveryCapsuleEvents?.length ? await g(e.vaultRelayUrls, e.timeoutMs) : await Yc(g, e.vaultRelayUrls, e.timeoutMs);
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
            payload: await jc(S, n)
          });
        } catch (k) {
          g.push({
            event: S,
            payload: null,
            error: k.message
          });
        }
    const v = /* @__PURE__ */ new Map();
    for (const S of [...l.candidates, ...g])
      v.set(S.event.id, S);
    const m = [...v.values()].sort((S, k) => k.event.created_at - S.event.created_at), E = m.find((S) => S.payload !== null) ?? null;
    l = {
      ...l,
      candidates: m,
      best: E,
      quorumMet: l.quorumMet || E !== null
    };
  }
  if (!l.quorumMet)
    throw new ht("quorum-not-met");
  if (!l.best)
    throw new ht(l.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const c = l.best.payload, d = gh(l.candidates), y = ue(c.operational_private_key), f = c.operational_public_key, { generalRelays: p, dmRelays: w } = await el(f, [...e.discoveryRelayUrls, ...c.vault_relay_hints], e.timeoutMs);
  return {
    everydayPrivateKey: y,
    everydayPublicKey: f,
    recoveryPrivateKey: o,
    recoveryPublicKey: a,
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
async function el(e, t, o) {
  const n = new B([...new Set(t)]);
  let r = [], s = [];
  try {
    const a = await n.queryQuorum({ kinds: [Sn], authors: [e], limit: 5 }, o), i = ri(a.outcomes.flatMap((d) => d.events));
    i && (r = oh(i));
    const l = await n.queryQuorum({ kinds: [Rs], authors: [e], limit: 5 }, o), c = ri(l.outcomes.flatMap((d) => d.events));
    c && (s = sh(c));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function tl(e) {
  if (!In(e))
    throw new Xe("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Gr(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = Ls(t), r = Vr(t);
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
async function nl(e, t, o) {
  const n = new B(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await Fo(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new ht("quorum-not-met");
  if (r.best)
    throw new Xe("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function Th(e) {
  const t = await tl(e.phrase);
  try {
    await nl(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new B([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [br, Sn],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && D(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === br),
        relayListFound: r.some((s) => s.kind === Sn)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    b(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function Oh(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await tl(e.phrase);
  let n = !1;
  try {
    const r = await nl(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: xr,
      account_id: ee(Xi()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: ee(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: ee(be(32)),
      vault_sudo_key: ee(be(32)),
      created_at: r === null ? t : Pn(r, t),
      vault_relay_hints: $t(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: xt,
        recovery_derivation: Ut,
        ...Bt(!0)
      }
    }, a = await Fs({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), i = new B(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let l;
    try {
      l = await pt(i, a, {
        dTag: Dn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      i.closeAll();
    }
    if (!l.success)
      throw new Xe("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: c, dmRelays: d } = await el(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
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
async function Nh(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = $r(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: a, capsuleKey: i } = await _n(e.newPassword, o);
  try {
    const l = P(a), c = await Ws({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (k, T) => {
        const N = new B(k, { authPrivateKey: a });
        try {
          return await Lt(N, l, i, T);
        } finally {
          N.closeAll();
        }
      }
    });
    if (c.state === "unchecked")
      throw new Xe(`Couldn't check that this login name and password are free: ${Js[c.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (c.state === "taken") {
      const k = c.result.best?.payload ?? null;
      if (!(k !== null && k.account_id === n.accountId && k.operational_public_key === n.everydayPublicKey && k.recovery_public_key === n.recoveryPublicKey && k.generation === 0 && k.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new Xe("Another account is already registered with that login name and password. Pick a different one.");
      d = c.answeredUrls;
    } else
      d = c.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: xr,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: ee(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: Pn(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: $t(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: xt,
        recovery_derivation: Ut,
        ...Bt(n.everydayKeyDerived)
      }
    }, p = await Fs({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), w = new B(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let g;
    try {
      g = await pt(w, p, {
        dTag: Dn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      w.closeAll();
    }
    if (!g.success)
      throw new Xe("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = p, n.currentRecoveryPayload = f;
    const v = {
      schema: Ur,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: ee(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: p,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: c.state === "taken" && c.result.best ? Pn(c.result.best.event.created_at, t) : t,
      vault_relay_hints: $t(e.vaultRelayUrls),
      protocol: {
        password_kdf: qs,
        capsule_encryption: xt,
        recovery_derivation: Ut,
        ...Bt(n.everydayKeyDerived)
      }
    }, m = await Vs({
      locatorPrivateKey: a,
      capsuleKey: i,
      payload: v
    }), E = new B(d, {
      authPrivateKey: a
    });
    let S;
    try {
      S = await pt(E, m, {
        dTag: Jt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      E.closeAll();
    }
    if (!S.success)
      throw new Xe("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await eh(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: o,
      locatorPublicKey: l,
      credentialEvent: m,
      refreshedRecoveryEvent: p,
      credentialPublish: S,
      recoveryPublish: g
    };
  } finally {
    b(a, i);
  }
}
async function Ch(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = $r(e.loginName), n = await _n(e.oldPassword, o), r = P(n.locatorPrivateKey), s = new B(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let a;
  try {
    a = await Lt(s, r, n.capsuleKey, e.timeoutMs);
  } finally {
    s.closeAll();
  }
  if (!a.quorumMet)
    throw new ht("quorum-not-met");
  if (!a.best)
    throw new ht(a.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const i = a.best.payload, l = a.best.event, c = e.store ?? new js(), d = await Us(c, i.operational_public_key);
  if (i.generation < d.generation && !e.acknowledgeRollback)
    throw new $c(d.generation, i.generation);
  const y = await _n(e.newPassword, o), f = P(y.locatorPrivateKey), p = await Ws({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async ($, C) => {
      const x = new B($, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await Lt(x, f, y.capsuleKey, C);
      } finally {
        x.closeAll();
      }
    }
  });
  if (p.state === "taken")
    throw new Uc("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (p.state === "unchecked")
    throw new Le(`Couldn't check that the new password is free under this login name: ${Js[p.why]}. Your password wasn't changed. Try again in a moment.`);
  const w = p.writeUrls, g = i.generation + 1, v = {
    schema: Ur,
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
    vault_relay_hints: $t(e.vaultRelayUrls),
    protocol: {
      password_kdf: qs,
      capsule_encryption: xt,
      recovery_derivation: Ut,
      ...Bt(zc(i))
    }
  }, m = await Vs({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: v
  }), E = new B(w, {
    authPrivateKey: y.locatorPrivateKey
  }), S = await pt(E, m, {
    dTag: Jt,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (E.closeAll(), !S.success)
    throw new Le("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const k = hh({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: Pn(l.created_at, t)
  }), T = mc({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: l.id,
    deletedEventKind: ce,
    createdAt: t
  }), N = new B(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [M, L] = await Promise.all([
    N.publishAll(k, e.timeoutMs),
    N.publishAll(T, e.timeoutMs)
  ]);
  return N.closeAll(), await Bc(c, i.operational_public_key, {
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
const Dh = "bitlogin/connection-vault-root/v1", Mh = "bitlogin/connection-vault-signing/v1", Ih = "bitlogin/connection-record-encryption/v1", Lh = "bitlogin/connection-vault-personal/v1", qo = "bitlogin:connection:";
function xh(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Wt(wt(Dh), e);
}
function Ht(e) {
  return Lr(e, Mh).scalar;
}
function rl(e) {
  const t = Ht(e);
  try {
    return P(t);
  } finally {
    b(t);
  }
}
function Uh(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Wt(wt(Lh), Ir(e, t));
}
function ol(e, t) {
  const o = Fr(t);
  return gt(e, Ir(Ee(Ih), new Uint8Array([0]), o), 32);
}
function $h() {
  return ee(be(16));
}
function Fr(e) {
  const t = ue(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function sl(e) {
  return Fr(e), `${qo}${e}`;
}
function al(e) {
  if (!e.startsWith(qo))
    return null;
  const t = e.slice(qo.length);
  try {
    return Fr(t), t;
  } catch {
    return null;
  }
}
class G {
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
    return this.assertAlive(), Oo(yt(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), bs(yt(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), Yf(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), zf(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    b(this.privateKey), this.destroyed = !0;
  }
}
const il = "bitlogin.connection.v1", cl = "bitlogin.connection.nwc.v1", oi = 120, Bh = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), Gh = /* @__PURE__ */ new Set(["connectable", "personal"]);
class At extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function ll(e, t) {
  return Ee(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function ul(e) {
  const t = e, o = (s) => {
    throw new At(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== il && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), Gh.has(t.tier) || o("tier must be connectable or personal."), Bh.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > oi) && o(`label must be a string of at most ${oi} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function wo(e) {
  ul(e.record);
  const t = Ht(e.vaultPrk), o = P(t), n = sl(e.record.connection_id), r = ol(e.recordPrk, e.record.connection_id), s = await $s(e.record, r, ll(o, n));
  return ke({
    pubkey: o,
    created_at: Pn(e.previousCreatedAt, e.now),
    kind: ce,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function Vh(e, t, o) {
  if (!D(e))
    throw new At("Connection record event has an invalid id or signature.");
  const n = P(Ht(t));
  if (e.pubkey !== n)
    throw new At("Connection record event is not signed by this vault's identity.");
  const r = rt(e, "d") ?? "", s = al(r);
  if (s === null)
    throw new At("Connection record event has a malformed d tag.");
  const a = JSON.parse(e.content), i = ll(e.pubkey, r), l = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const c of l) {
    let d;
    try {
      d = await Bs(a, ol(c.prk, s), i);
    } catch {
      continue;
    }
    if (ul(d), d.connection_id !== s)
      throw new At("Connection record id does not match its d tag.");
    if (d.tier !== c.tier)
      throw new At("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: c.tier, event: e };
  }
  return null;
}
function Fh(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const Pr = /^[0-9a-f]{64}$/u;
class Je extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function si(e) {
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
  if (!Pr.test(n))
    throw new Je("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let a = null, i = null;
  for (const [l, c] of o.searchParams.entries())
    if (l === "relay") {
      if (!Cn(c))
        throw new Je("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(c);
    } else if (l === "secret") {
      const d = c.toLowerCase();
      if (!Pr.test(d))
        throw new Je("The NWC URI's secret is not a 64-char hex client key.");
      a = d;
    } else l === "lud16" ? i = c : s.push([l, c]);
  if (r.length === 0)
    throw new Je("The NWC URI names no relay.");
  if (a === null)
    throw new Je("The NWC URI carries no secret.");
  return {
    schema: cl,
    wallet_pubkey: n,
    relays: r,
    secret: a,
    lud16: i,
    extra_params: s
  };
}
function qh(e) {
  dl(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function Wh(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function dl(e) {
  const t = e, o = (n) => {
    throw new Je(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== cl && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !Pr.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !Cn(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !Pr.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const Jh = "bitlogin:vault-hwm:v2:", jh = "bitlogin/vault-hwm-index/v2", yl = "bitlogin/vault-hwm-encryption/v2", Hh = /^[0-9a-f]{64}$/u;
class Ze extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function Hs(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && Hh.test(t.eventId);
}
function fl(e, t) {
  Fr(t);
  const o = gt(e, jh, 32), n = Ee(t);
  try {
    return `${Jh}${ee(Zi(ks, o, n))}`;
  } finally {
    b(o, n);
  }
}
function Yh(e, t) {
  return `bitlogin:vault-hwm:${rl(e)}:${t}`;
}
async function Qh(e, t, o) {
  const n = gt(e, yl, 32), r = Ee(JSON.stringify(o)), s = Ee(t);
  try {
    const a = await Pc(n, r, s), i = {
      v: 2,
      nonce: ee(a.nonce),
      ciphertext: ee(a.ciphertext)
    };
    return JSON.stringify(i);
  } finally {
    b(n, r, s);
  }
}
async function zh(e, t, o) {
  const n = gt(e, yl, 32), r = Ee(t);
  let s;
  try {
    const a = JSON.parse(o);
    if (a.v !== 2 || typeof a.nonce != "string" || typeof a.ciphertext != "string")
      throw new Ze();
    s = await Kc(n, ue(a.nonce), ue(a.ciphertext), r);
    const i = JSON.parse(Ss(s));
    if (!Hs(i))
      throw new Ze();
    return i;
  } catch (a) {
    throw a instanceof Ze ? a : new Ze();
  } finally {
    b(n, r), s && b(s);
  }
}
async function hl(e, t, o, n) {
  const r = fl(t, o);
  await e.set(r, await Qh(t, r, n));
}
async function pl(e, t, o) {
  const n = fl(t, o), r = await e.get(n);
  if (r !== void 0)
    return zh(t, n, r);
  const s = Yh(t, o), a = await e.get(s);
  if (a === void 0)
    return null;
  try {
    const i = JSON.parse(a);
    if (!Hs(i))
      throw new Ze();
    return await hl(e, t, o, i), await e.delete(s), i;
  } catch (i) {
    throw i instanceof Ze ? i : new Ze();
  }
}
async function wl(e, t, o, n) {
  if (!Hs(n))
    throw new Ze();
  const r = await pl(e, t, o);
  r && No({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await hl(e, t, o, n);
}
async function Xh(e) {
  const t = Ht(e.vaultPrk), o = new B(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await pt(o, e.event, {
      dTag: sl(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), b(t);
  }
  return n.success && await wl(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const ai = 500;
async function Zh(e) {
  const t = Ht(e.vaultPrk), o = P(t), n = new B(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [ce], authors: [o], limit: ai }, e.timeoutMs);
  } finally {
    n.closeAll(), b(t);
  }
  const s = r.outcomes.some((c) => c.events.length >= ai), a = /* @__PURE__ */ new Map();
  for (const c of r.outcomes.flatMap((d) => d.events)) {
    if (!D(c) || c.pubkey !== o)
      continue;
    const d = al(rt(c, "d") ?? "");
    if (d === null)
      continue;
    const y = a.get(d);
    (!y || No(c, y) > 0) && a.set(d, c);
  }
  const i = /* @__PURE__ */ new Map(), l = [];
  for (const [c, d] of a) {
    const y = await pl(e.store, e.vaultPrk, c);
    if (y !== null && No(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      l.push(c);
      continue;
    }
    i.set(c, d), await wl(e.store, e.vaultPrk, c, {
      createdAt: d.created_at,
      eventId: d.id
    });
  }
  return {
    events: i,
    rollbackWarnings: l,
    quorumMet: r.quorumMet,
    respondedCount: r.respondedCount,
    truncated: s
  };
}
class ep {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = xh(this.connectionVaultRoot), this.vaultPublicKey = rl(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = Uh(this.connectionVaultRoot, t), b(t);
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
      schema: il,
      connection_id: $h(),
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
    }, r = await wo({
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
    }, a = await wo({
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
    const n = o ?? Math.floor(Date.now() / 1e3), r = Fh(t.record, n), s = await wo({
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
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : Vh(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return mc({
      privateKey: Ht(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: ce,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return Xh({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return Zh({ vaultPrk: this.vaultPrk, ...t });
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
const tp = "bitlogin", it = "kv", Ct = "device-keys", np = 2;
function rp() {
  return new Promise((e, t) => {
    const o = indexedDB.open(tp, np);
    o.onupgradeneeded = () => {
      const n = o.result;
      n.objectStoreNames.contains(it) || n.createObjectStore(it), n.objectStoreNames.contains(Ct) || n.createObjectStore(Ct);
    }, o.onsuccess = () => e(o.result), o.onerror = () => t(o.error);
  });
}
class op {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const t = rp().then(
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
    return this.read(it, t);
  }
  async set(t, o) {
    return this.write(it, (n) => n.put(o, t));
  }
  /** The keys kept under a prefix (docs/one-site-login.md: which sites' grants are kept here). */
  async keys(t) {
    const o = await this.transaction(it, "readonly");
    return new Promise((n, r) => {
      const s = o.objectStore(it).getAllKeys(IDBKeyRange.bound(t, `${t}￿`));
      s.onsuccess = () => n(s.result.filter((a) => typeof a == "string")), s.onerror = () => r(s.error), o.onabort = () => r(o.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async delete(t) {
    return this.write(it, (o) => o.delete(t));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const o = await this.read(Ct, t);
    if (o) return o;
    const n = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(Ct, (r) => r.add(n, t)), n;
    } catch {
      const r = await this.read(Ct, t);
      if (r) return r;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    return this.write(Ct, (o) => o.delete(t));
  }
}
const Kn = "bitlogin:session-public:v1";
function Wo(e) {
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
async function sp(e, t) {
  try {
    const o = {
      pubkey: t.pubkey,
      npub: t.npub,
      ...t.name ? { name: t.name } : {}
    };
    await e.set(Kn, JSON.stringify(o));
  } catch {
  }
}
async function en(e) {
  try {
    await e.delete(Kn);
  } catch {
  }
}
const ap = "bitlogin:here:v1:", gl = (e) => ap + e, ip = "bitlogin:session:v1";
async function cp(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get(gl(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(ip) === void 0 ? !1 : Wo(await e.get(Kn))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const lp = 400, up = 1e4;
async function dp(e, t, o = (n) => new Promise((r) => setTimeout(r, n))) {
  let n = lp;
  for (; ; ) {
    const r = await e();
    if (r !== null) return r;
    if (!t() || (await o(n), n = Math.min(n * 2, up), !t())) return null;
  }
}
const yp = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function fp(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((o) => Array.isArray(o?.proofs) && o.proofs.length > 0)) throw new Error(yp);
  return { keep: t, destroy: [] };
}
function hp(e) {
  let t = 0;
  for (const o of e) for (const n of Array.isArray(o?.proofs) ? o.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function pp(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const Ln = "bitlogin:session:v1", Ys = "bitlogin:session-device-key:v1";
function vl(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function ml(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", on(e), "AES-GCM", !1, [t]);
}
async function je(e, t = Ln) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return vl(n) ? "locked" : bl(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function Jn(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function jn(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function on(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function bl(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Dt(e, t, o, n = Ln) {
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
    const s = await e.getOrCreateDeviceKey(Ys), a = crypto.getRandomValues(new Uint8Array(12)), i = new TextEncoder().encode(JSON.stringify(r)), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, i), c = {
      v: 2,
      iv: Jn(a),
      ciphertext: Jn(new Uint8Array(l))
    };
    if (!o) {
      await e.set(n, JSON.stringify(c));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await ml(o, "encrypt"), new TextEncoder().encode(JSON.stringify(c))), f = { v: 3, iv: Jn(d), ciphertext: Jn(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function fn(e, t, o = Ln, n) {
  let r;
  try {
    r = await e.get(o);
  } catch (s) {
    return n?.(ii(s)), null;
  }
  if (!r) return null;
  try {
    let s = JSON.parse(r);
    if (vl(s)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: on(jn(s.iv)) }, await ml(t, "decrypt"), on(jn(s.ciphertext)));
      s = JSON.parse(new TextDecoder().decode(c));
    }
    if (!bl(s) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const a = await e.getOrCreateDeviceKey(Ys), i = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: on(jn(s.iv)) },
      a,
      on(jn(s.ciphertext))
    ), l = JSON.parse(new TextDecoder().decode(i));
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
    return n?.(ii(s)), null;
  }
}
function ii(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const wp = "bitlogin:kept-session:v1:", Z = (e) => wp + e;
async function Ke(e, t = Ln) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function ci(e) {
  try {
    await e.delete(Ln), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(Ys);
  } catch {
  }
}
const gp = 27300, Gt = {
  /** The longest address a picture, or a banner, may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function li(e) {
  if (typeof e != "string" || e.length > Gt.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= Gt.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const vp = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function mp(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const o of e.slice(0, Gt.aboutChars * 8).normalize("NFC")) t += vp(o.codePointAt(0)) ? " " : o;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, Gt.aboutChars).join("").trim();
}
function ot(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, o = mn(t.name), n = li(t.picture), r = li(t.banner), s = mp(t.about);
  return !o && !n && !r && !s ? null : { ...o ? { name: o } : {}, ...n ? { picture: n } : {}, ...r ? { banner: r } : {}, ...s ? { about: s } : {} };
}
function bp(e, t) {
  if (!D(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > Gt.contentChars) return null;
  let o;
  try {
    o = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o)) return null;
  const n = o;
  return ot({ name: mn(n.display_name) || mn(n.displayName) || n.name, picture: n.picture, banner: n.banner, about: n.about });
}
function ui(e, t) {
  let o = null;
  for (const n of e)
    !D(n) || n.kind !== 0 || n.pubkey !== t || o && n.created_at <= o.at || (o = { at: n.created_at, profile: bp(n, t) });
  return o?.profile ?? null;
}
const kp = /^[0-9a-f]{64}$/u;
function Ep(e) {
  const t = Mt(e.site);
  if (!t || typeof e.session != "string" || !kp.test(e.session) || e.session === e.identity) return null;
  const o = Math.floor(e.nowSeconds), n = ot(e.profile) ?? {}, r = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(o + Gt.passSec)]
  ];
  return n.name && r.push(["name", n.name]), n.picture && r.push(["picture", n.picture]), n.banner && !e.guest && r.push(["banner", n.banner]), n.about && r.push(["about", n.about]), { kind: gp, created_at: o, tags: r, content: "" };
}
const Jo = "bitlogin:kept-accounts:v1", Kr = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, Sp = /^[0-9a-f]{64}$/u;
function Qs(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !Sp.test(t.pubkey)) return null;
  const o = ot({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = yn(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function kl(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, Kr.accounts * 2)) {
    const s = Qs(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, Kr.accounts);
}
function jo(e, t, o, n = {}) {
  const r = e.find((i) => i.pubkey === t), s = Qs({
    pubkey: t,
    at: o,
    name: mn(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const a = [s, ...e.filter((i) => i.pubkey !== t)];
  return { list: a.slice(0, Kr.accounts), dropped: a.slice(Kr.accounts).map((i) => i.pubkey) };
}
function _p(e, t, o) {
  return e.map((n) => n.pubkey === t ? Qs({ ...n, name: mn(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const ur = (e, t) => e.filter((o) => o.pubkey !== t);
async function oe(e) {
  try {
    return kl(await e.get(Jo));
  } catch {
    return [];
  }
}
async function Oe(e, t) {
  try {
    t.length === 0 ? await e.delete(Jo) : await e.set(Jo, JSON.stringify(t));
  } catch {
  }
}
const et = "bitlogin:signer-grant:v1:", El = "bitlogin:signer-grant-device-key:v1", ve = {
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
}, go = (e) => e.at ?? e.until - ((V(e.site) ? Te(e.site) : Co(e.site) !== null) ? ve.oldKeepSec : ve.oldUnknownKeepSec), Rt = (e, t) => t?.includes("messages") ? Math.floor(e) + ve.messagesSec : ve.openUntil, Pp = /^[0-9a-f]{64}$/u;
function $e(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const xn = (e) => V(e) || $e(e), di = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), yi = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), fi = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, Sl = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function ge(e, t, o) {
  const n = xn(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || V(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), Rt(o, !t.permissions && !V(n) ? se(t.more) : []));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const a = await e.getOrCreateDeviceKey(El), i = JSON.stringify({
      site: n,
      key: Sl(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...ot(t.profile) ? { profile: ot(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? vr.public.hourly : ve.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !V(n) && se(t.more).length ? { more: se(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!V(n) && V(t.memberOf) ? { memberOf: V(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...z(t.relays).length ? { relays: z(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-ve.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-vr.sensitive.hourly) } : {}
    }), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, a, new TextEncoder().encode(i)), c = { v: 1, iv: di(s), ciphertext: di(new Uint8Array(l)) };
    return await e.set(et + n, JSON.stringify(c)), !0;
  } catch {
    return !1;
  }
}
const hi = "bitlogin:signer-grants-open-since:v1";
async function Kp(e, t) {
  const o = await e.get(hi), n = Number(o);
  if (o !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(hi, String(r)), r;
}
async function j(e, t, o) {
  const n = xn(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await Kp(e, o), s = await e.get(et + n);
    if (!s) return null;
    const a = JSON.parse(s);
    if (a.v !== 1 || typeof a.iv != "string" || typeof a.ciphertext != "string") return null;
    const i = await e.getOrCreateDeviceKey(El), l = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fi(yi(a.iv)) }, i, fi(yi(a.ciphertext))), c = JSON.parse(new TextDecoder().decode(l)), d = (T) => typeof T == "number" && Number.isFinite(T) && T > 0 ? Math.floor(T) : void 0, y = ot(c.profile), f = c.permissions === void 0 ? void 0 : bn(c.permissions);
    if (f === null || f && (V(n) || !kn(n, f)))
      return await e.delete(et + n), null;
    const p = (T, N) => Array.isArray(T) ? T.filter((M) => typeof M == "number" && Number.isFinite(M)).slice(-N) : [];
    if (c.site !== n || typeof c.key != "string" || !Pp.test(c.key) || typeof c.until != "number") return null;
    const g = !f && !V(n) && se(c.more).includes("messages") || c.deviceGrant !== void 0;
    if (!(g ? c.until > o : c.until >= ve.openUntil || c.until > r) || c.until > ve.openUntil)
      return await e.delete(et + n), null;
    const m = g ? c.until : ve.openUntil, E = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (T) => Number.parseInt(T, 16));
    let S;
    if (c.deviceGrant !== void 0) {
      if (!Ny(c.deviceGrant, P(E), n, o))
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
      signed: p(c.signed, f ? vr.public.hourly : ve.signedKept),
      ...p(c.signedPass, ve.passKept).length ? { signedPass: p(c.signedPass, ve.passKept) } : {},
      ...!f && !V(n) && se(c.more).length ? { more: se(c.more) } : {},
      ...d(c.at) ? { at: d(c.at) } : {},
      ...!V(n) && V(c.memberOf) ? { memberOf: V(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...z(c.relays).length ? { relays: z(c.relays) } : {},
      ...d(c.checkedAt) ? { checkedAt: d(c.checkedAt) } : {},
      ...d(c.seenAt) ? { seenAt: d(c.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: p(c.signedSensitive, vr.sensitive.hourly) } : {}
    };
    return m !== c.until && await ge(e, k, o), k;
  } catch {
    return null;
  }
}
function Ap(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: se(e.more) } : {} }];
}
function Rp(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function Et(e, t) {
  const o = xn(t);
  if (o)
    try {
      await e.delete(et + o);
    } catch {
    }
}
async function Tp(e) {
  return typeof e.keys != "function" ? [] : (await e.keys(et)).map((t) => t.slice(et.length)).filter((t) => !!xn(t));
}
function pi(e) {
  return { ...e, everydayPrivateKey: Sl(e.everydayPrivateKey) };
}
function wi(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.site != "string" || !xn(t.site) || typeof t.everydayPrivateKey != "string" || !/^[0-9a-f]{64}$/u.test(t.everydayPrivateKey) || typeof t.until != "number" || !Number.isFinite(t.until)) return null;
  const o = Array.isArray(t.signed) ? t.signed.filter((n) => typeof n == "number" && Number.isFinite(n)) : [];
  return { ...t, site: t.site, until: t.until, signed: o, everydayPrivateKey: Uint8Array.from(t.everydayPrivateKey.match(/.{2}/gu), (n) => Number.parseInt(n, 16)) };
}
const _l = "bitlogin:signer-handoff:v1", Op = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), Np = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], Cp = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], Dp = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...Np, ...Cp]);
function Mp(e, t, o) {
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
  "signerForget"
]), Ho = /^[0-9a-f]{64}$/;
function Ip(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function Lp(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const Pl = /^[0-9a-f]{32}$/u;
function vi(e, t, o, n, r = {}) {
  if (!Ho.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = $e(n.site), p = bn(n.permissions);
    if (!f || !p || !kn(f, p)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: p };
  }
  const a = r.site === void 0 ? "" : $e(r.site);
  if (r.site !== void 0 && (!a || s && s.site !== a)) throw new Error("The hand-off names no usable site.");
  const i = ot(r.profile), l = !!a && r.visitOnly !== !0 && r.remember === !0, c = r.family === void 0 ? "" : V(r.family);
  if (r.family !== void 0 && (!c || s && !Te(c) || !l || !ae(a, c))) throw new Error("That is not a family this site may be allowed as.");
  const d = se(r.more);
  if (r.more !== void 0 && (d.length === 0 || !a || s || c)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !a || !vc(a, c || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !gc(r.deviceGrant, { device: P(e), site: a, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new G(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: _l, key: Ip(e), ...s ? { app: s } : {}, ...a ? { site: a } : {}, ...i ? { profile: i } : {}, ...l ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...z(r.relays).length ? { relays: z(r.relays) } : {}, ...c ? { family: c } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && Pl.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function Kl(e, t) {
  if (!e || !Ho.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const o = new G(t.slice());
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
  if (r.v !== 1 || r.purpose !== _l || typeof r.key != "string" || !Ho.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = Lp(r.key);
  try {
    P(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const a = r.site === void 0 ? null : $e(r.site);
  if (a === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const i = ot(r.profile), l = r.remember === !0 && !!a, c = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = z(r.relays), y = r.family === void 0 ? null : V(r.family);
  if (y === "" || y && (r.app !== void 0 && !Te(y) || !l || !ae(a, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = se(r.more);
  if (r.more !== void 0 && (f.length === 0 || !a || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const p = typeof r.device == "string" && Pl.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const m = a ? gc(r.deviceGrant, { device: P(s), site: a, now: Date.now() / 1e3 }) : null;
    if (!m?.ok || r.app !== void 0 || m.origin !== (y || a))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    p.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !a || !vc(a, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    p.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: a, profile: i, remember: l, at: c, relays: d, family: y, more: f, ...p };
  const w = r.app, g = w && typeof w == "object" ? $e(w.site) : "", v = w && typeof w == "object" ? bn(w.permissions) : null;
  if (!g || !v || !kn(g, v) || a && a !== g)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: g, permissions: v }, site: g, profile: i, remember: l, at: c, relays: d, family: y, more: [], ...p };
}
const vo = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", xp = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
}, Up = { follows: "change who you follow", messages: "send and read your private messages", items: "put things it offers in your bag" }, mi = "To take it back: https://bitlogin.network/sites/";
function $p(e, t) {
  const o = xp(t);
  if ("app" in e) {
    const r = e.as.replace(/\s+/gu, " ").trim().slice(0, 80), s = e.app.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${s ? `${s} at ${o}` : o} in VR${r ? `, as ${r},` : ""} to act as you, as it asked. ${mi} ${vo}`;
  }
  if ("allowed" in e) {
    const r = e.allowed.map((a) => Up[a]).filter(Boolean), s = e.as.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${o} in VR${s ? `, as ${s},` : ""} to ${r.join(" and ") || "do more"}. ${mi} ${vo}`;
  }
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${vo}`;
}
function Bp(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, a = { ...s, id: Ps(s) }, i = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(a)) }), l = new G(re());
  try {
    const c = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return l.signEvent({ kind: 1059, created_at: r - c, tags: [["p", n]], content: l.nip44Encrypt(n, JSON.stringify(i)) });
  } finally {
    l.destroy?.();
  }
}
const Gp = 22242, Yo = 30078, Qo = "bitlogin-sessions-relay", zo = 14, Al = 13, Vp = 1059, bi = /^[0-9a-f]{64}$/u, Ar = {
  /** The most characters in one message either way: a session's replies can be long. */
  chars: 64e3,
  /** A wrap handed over to be opened is not read past this many characters (the relay closes past 256 KB). */
  wrapChars: 262144,
  /** A challenge's length, at most. */
  challengeChars: 256
}, Fp = { burst: 10, perMs: 6e4, hourly: 60 }, qp = { burst: 20, perMs: 6e4, hourly: 120 }, Wp = { burst: 600, perMs: 6e4, hourly: 12e3 };
function Jp(e) {
  if (e === "localhost" || e.endsWith(".localhost") || e === "[::1]" || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(local|lan|home\.arpa)$/u.test(e)) return !0;
  const t = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(e)?.slice(1).map(Number);
  if (!t || t.some((r) => r > 255)) return !1;
  const [o, n] = t;
  return o === 127 || o === 10 || o === 192 && n === 168 || o === 172 && n >= 16 && n <= 31;
}
function An(e) {
  if (typeof e != "string" || e.length > 300) return "";
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return "";
  }
  if (t.protocol !== "wss:" || t.username || t.password || t.search || t.hash || e.includes("?") || e.includes("#")) return "";
  const o = t.hostname.toLowerCase();
  if (!Jp(o)) return "";
  const n = t.pathname.replace(/\/+$/u, "");
  return `wss://${o}${t.port ? `:${t.port}` : ""}${n}`;
}
function jp(e) {
  const t = An(e);
  if (!t) return "";
  const o = new URL(t);
  return `https://${o.hostname}${o.port ? `:${o.port}` : ""}`;
}
function Hp(e) {
  return typeof e != "string" || e.length < 1 || e.length > Ar.challengeChars ? "" : /^[\x21-\x7e]+$/u.test(e) ? e : "";
}
function Yp(e, t, o) {
  const n = An(e), r = Hp(t.challenge);
  return !n || !r || An(t.relay) !== n ? null : { kind: Gp, created_at: Math.floor(o), tags: [["relay", n], ["challenge", r]], content: "" };
}
const Qp = (e) => e.tags.some((t) => t[0] === "nswp-session" && t[1] === "start");
class zp {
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
function Xp(e, t, o) {
  const n = e.getPublicKey();
  if (typeof o.to != "string" || !bi.test(o.to) || o.to === n || !t.has(o.to) || typeof o.text != "string" || o.text.trim() === "" || o.text.length > Ar.chars || o.replyTo !== void 0 && (typeof o.replyTo != "string" || !bi.test(o.replyTo))) return null;
  const r = [["p", o.to], ...typeof o.replyTo == "string" ? [["e", o.replyTo, "", "reply"]] : []], s = { kind: zo, pubkey: n, created_at: Math.floor(o.nowSeconds), tags: r, content: o.text }, a = { ...s, id: Ps(s) }, i = JSON.stringify(a), l = (c) => e.signEvent({ kind: Al, created_at: Math.floor(o.nowSeconds), tags: [], content: e.nip44Encrypt(c, i) });
  return { message: a, seals: [l(o.to), l(n)] };
}
function Zp(e, t, o) {
  const n = e.getPublicKey();
  if (!o || typeof o != "object") return { refused: "not-a-wrap" };
  const r = o;
  if (r.kind !== Vp || typeof r.content != "string" || r.content.length > Ar.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20) return { refused: "not-a-wrap" };
  if (!D(o) || !o.tags.some((d) => d[0] === "p" && d[1] === n)) return { refused: "not-a-wrap" };
  let s, a;
  try {
    if (s = JSON.parse(e.nip44Decrypt(o.pubkey, o.content)), !D(s) || s.kind !== Al || s.tags.length !== 0) return { refused: "not-a-wrap" };
    a = JSON.parse(e.nip44Decrypt(s.pubkey, s.content));
  } catch {
    return { refused: "not-a-wrap" };
  }
  const i = a;
  if (!i || typeof i != "object" || i.kind !== zo || i.pubkey !== s.pubkey || typeof i.pubkey != "string") return { refused: "not-a-wrap" };
  if (typeof i.content != "string" || i.content.length > Ar.chars || typeof i.created_at != "number" || !Number.isInteger(i.created_at) || !Array.isArray(i.tags) || i.tags.length > 50) return { refused: "not-a-wrap" };
  if (!i.tags.every((d) => Array.isArray(d) && d.length <= 8 && d.every((y) => typeof y == "string" && y.length <= 1e3))) return { refused: "not-a-wrap" };
  const l = { kind: zo, pubkey: i.pubkey, created_at: i.created_at, tags: i.tags, content: i.content, id: "" };
  l.id = Ps({ kind: l.kind, pubkey: l.pubkey, created_at: l.created_at, tags: l.tags, content: l.content });
  const c = i.tags.filter((d) => d[0] === "p").map((d) => d[1]);
  return i.pubkey === n ? c.length > 0 && c.every((d) => typeof d == "string" && t.has(d)) ? { message: l } : { refused: "not-sessions" } : c.includes(n) ? t.has(i.pubkey) ? { message: l } : Qp(l) ? (t.add(i.pubkey), { message: l }) : { refused: "not-sessions" } : { refused: "not-a-wrap" };
}
const Rl = "bitlogin:sessions-relay:v1:", ew = { relay: "", on: !1, at: 0 };
function Tl(e, t) {
  if (!e || typeof e != "object") return null;
  const o = e, n = o.relay === "" ? "" : An(o.relay);
  return o.relay !== "" && !n ? null : { relay: n, on: o.on === !0 && n !== "", at: typeof o.at == "number" && Number.isFinite(o.at) ? o.at : t };
}
async function Ol({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Rl + o);
    return n ? Tl(JSON.parse(e.nip44Decrypt(o, n)), 0) : null;
  } catch {
    return null;
  }
}
const Nl = ({ signer: e, store: t }, o) => t.set(Rl + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Cl(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Ol(e);
  const a = (await o.queryQuorum({ kinds: [Yo], authors: [n], "#d": [Qo], limit: 2 }, 3e3).catch(() => null))?.outcomes.flatMap((i) => i.events).filter((i) => i.kind === Yo && i.pubkey === n && i.tags.some((l) => l[0] === "d" && l[1] === Qo) && D(i)).sort((i, l) => l.created_at - i.created_at)[0];
  if (a) {
    let i = null;
    try {
      i = Tl(JSON.parse(t.nip44Decrypt(n, a.content)), a.created_at);
    } catch {
      i = null;
    }
    i && (!r || i.at > r.at) && (r = i, await Nl(e, r).catch(() => {
    }));
  }
  return r ?? ew;
}
async function tw(e, t) {
  const o = await Ol(e), n = Math.max(e.now ?? Date.now() / 1e3, (o?.at ?? 0) + 1);
  let r;
  if (t.on === !1) r = { relay: o?.relay ?? "", on: !1, at: n };
  else {
    const d = An(t.relay);
    if (!d) throw new Error("BitLogin keeps this to a wss:// relay on your own network.");
    r = { relay: d, on: !0, at: n };
  }
  await Nl(e, r);
  const { signer: s, relays: a } = e, i = s.getPublicKey(), l = s.signEvent({ kind: Yo, created_at: Math.floor(n), tags: [["d", Qo]], content: s.nip44Encrypt(i, JSON.stringify({ v: 1, ...r })) }), c = ie(await a.publishAll(l, 5e3).catch(() => [])) >= Math.min(2, a.relayUrls.length);
  return { ...r, saved: c };
}
const Dl = 38e3, Ml = "38172", nw = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], rw = 8;
function ow(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== Dl || !s.tags.some((a) => a[0] === "k" && a[1] === Ml)))
      for (const a of s.tags) {
        if (a[0] !== "u" || a[2] !== void 0 && a[2] !== "cashu") continue;
        const i = It(a[1]);
        if (!i || !i.startsWith("https://") || nw.includes(i)) continue;
        const l = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !l.has(i) && l.size >= rw || (l.add(i), r.set(s.pubkey, l), (n.get(i) ?? n.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey));
      }
  return [...n].map(([s, a]) => ({ mint: s, by: a.size, byFollowed: [...a].filter((i) => t.has(i)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, a) => a.byFollowed - s.byFollowed || a.by - s.by || s.mint.localeCompare(a.mint)).slice(0, o);
}
const Xo = 30078, Zo = "bitlogin-receipt:", Rr = 300, Tr = "bitlogin:receipts:v1:";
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
    via: Mt(o?.via) || ""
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
  }, s = await r(Tr + o);
  for (const a of Array.isArray(s?.ids) ? s.ids.slice(0, Rr) : []) {
    if (typeof a != "string") continue;
    const i = await r(`${Tr}${o}:${a}`), l = zs(i, o);
    l && l.event.id === a && n.set(a, { ...l, saved: i?.saved === !0 });
  }
  return n;
}
async function Zs(e, t, o, n) {
  const r = t.getPublicKey(), s = (a) => t.nip44Encrypt(r, JSON.stringify(a));
  for (const a of n) {
    const i = o.get(a);
    i && await e.set(`${Tr}${r}:${a}`, s(i));
  }
  await e.set(Tr + r, s({ ids: [...o.keys()] }));
}
const Or = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function Il(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), a = Math.floor(e.now ?? Date.now() / 1e3), i = [];
  for (const [l, c] of t) {
    if (c.saved) continue;
    const d = o.signEvent({ kind: Xo, created_at: a, tags: [["d", Zo + l]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: c.event, title: c.title, via: c.via })) });
    ie(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (c.saved = !0, i.push(l));
  }
  i.length && await Zs(n, o, t, i);
}
async function sw(e) {
  return Or(await Xs(e.store, e.signer), !0);
}
async function aw(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Xs(o, t), a = await n.queryQuorum({ kinds: [Xo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!a || a.respondedCount === 0) return Or(s, !0);
  const i = /* @__PURE__ */ new Set(), l = [];
  for (const c of a.outcomes.flatMap((d) => d.events)) {
    if (c.kind !== Xo || c.pubkey !== r || !D(c)) continue;
    const d = c.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(Zo)) continue;
    let y;
    try {
      y = zs(JSON.parse(t.nip44Decrypt(r, c.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(Zo.length) || (i.add(y.event.id), !(s.has(y.event.id) || s.size >= Rr) && (s.set(y.event.id, { ...y, saved: !0 }), l.push(y.event.id)));
  }
  for (const [c, d] of s)
    i.has(c) !== d.saved && (d.saved = i.has(c), l.push(c));
  return await Zs(o, t, s, l), await Il(e, s), Or(s, !1);
}
async function iw(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, Rr).map((l) => zs(l, r)) : [];
  if (s.length === 0 || s.some((l) => !l)) throw new Error("That is not a receipt of this account's.");
  const a = await Xs(n, o), i = [];
  for (const l of s)
    if (!a.has(l.event.id)) {
      if (a.size >= Rr) throw new Error("This account keeps as many receipts as it can.");
      a.set(l.event.id, { ...l, saved: !1 }), i.push(l.event.id);
    }
  return await Zs(n, o, a, i), await Il(e, a).catch(() => {
  }), Or(a, !1);
}
function Ll(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = rc(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = Mt(t.service);
  return n ? { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: Mt(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const xl = (e) => Array.isArray(e) ? e.map(Ll).filter((t) => !!t).slice(-20) : [], es = 30078, ts = "bitlogin-pay-settings", Ul = "bitlogin:pay-settings:v1:";
async function $l({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Ul + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: Ks(r.limitSats), orders: xl(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const Nr = ({ signer: e, store: t }, o) => t.set(Ul + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Bl(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: es, created_at: Math.floor(t.at), tags: [["d", ts]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return ie(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function cw(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await $l(e);
  const s = await o.queryQuorum({ kinds: [es], authors: [n], "#d": [ts], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const a = s.outcomes.flatMap((l) => l.events).filter((l) => l.kind === es && l.pubkey === n && l.tags.some((c) => c[0] === "d" && c[1] === ts) && D(l)).sort((l, c) => c.created_at - l.created_at)[0];
    let i = null;
    try {
      const l = a ? JSON.parse(t.nip44Decrypt(n, a.content)) : null;
      l && (i = { limitSats: Ks(l.limitSats), orders: xl(l.orders), at: typeof l.at == "number" ? l.at : a.created_at, saved: !0 });
    } catch {
      i = null;
    }
    i && (!r || i.at > r.at) ? (r = i, await Nr(e, r)) : r && (!r.saved || !i) && (r.saved = await Bl(e, r), await Nr(e, r));
  }
  return { limitSats: r?.limitSats ?? nc.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function lw(e, t) {
  const o = t ?? {}, n = await $l(e), r = { limitSats: n?.limitSats ?? nc.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (Ks(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = Ll({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((a) => !(a.listing === s.listing && a.service === s.service)), s].slice(-20);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await Nr(e, r), r.saved = await Bl(e, r).catch(() => !1), r.saved && await Nr(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const uw = { enough: 2, graceMs: 700 };
function dw(e, t, o = uw) {
  const n = e.map((s) => t(s)), r = (s, a) => new Promise((i) => {
    const l = [];
    let c = n.length, d = 0, y = null, f = !1;
    const p = () => {
      f || (f = !0, y && clearTimeout(y), i(l));
    };
    if (c === 0) return p();
    for (const w of n)
      s(w).then((g) => {
        f || (l.push(g), a(g) && d++);
      }).catch(() => {
      }).finally(() => {
        if (c--, c === 0) return p();
        d >= Math.min(o.enough, n.length) && !y && (y = setTimeout(p, o.graceMs));
      });
  });
  return {
    relayUrls: [...e],
    async queryQuorum(s, a) {
      const i = await r((l) => l.queryQuorum(s, a), (l) => l.respondedCount > 0);
      return { outcomes: i.flatMap((l) => l.outcomes), respondedCount: i.reduce((l, c) => l + c.respondedCount, 0) };
    },
    async publishAll(s, a) {
      return (await r((i) => i.publishAll(s, a), (i) => i.some((l) => l.result.ok))).flat();
    },
    closeAll() {
      for (const s of n) s.closeAll();
    }
  };
}
const ns = 30078, rs = "bitlogin-drive:", sn = 10063, yw = 24242, hn = "bitlogin:drive:v1:", fw = { autoPaySats: 0, at: 0, saved: !0 }, ea = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function ta(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...fw } }, r = async (i) => {
    try {
      const l = await e.get(i);
      return l ? JSON.parse(t.nip44Decrypt(o, l)) : null;
    } catch {
      return null;
    }
  }, s = await r(hn + o);
  if (!s) return n;
  for (const i of Array.isArray(s.folders) ? s.folders.slice(0, Os.folders + 1) : []) {
    if (typeof i != "string") continue;
    const l = await r(`${hn}${o}:${i}`), c = Ts(l?.folder);
    c && n.folders.set(c.id, { folder: c, saved: l?.saved === !0 });
  }
  for (const i of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(i) && typeof i[0] == "string" && typeof i[1] == "number" && n.removed.set(i[0], i[1]);
  const a = s.settings;
  return n.settings = { ...ea(a), at: typeof a?.at == "number" ? a.at : 0, saved: a?.saved !== !1 }, n;
}
async function na(e, t, o, n, r = []) {
  const s = t.getPublicKey(), a = (i) => t.nip44Encrypt(s, JSON.stringify(i));
  for (const i of n) {
    const l = o.folders.get(i);
    l && await e.set(`${hn}${s}:${i}`, a(l));
  }
  for (const i of r) await e.delete(`${hn}${s}:${i}`).catch(() => {
  });
  await e.set(hn + s, a({ folders: [...o.folders.keys()], removed: [...o.removed], settings: o.settings }));
}
const mo = (e, t) => ie(e) >= Math.min(2, t);
function bo(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: ns, created_at: Math.floor(n), tags: [["d", rs + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const Cr = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function Gl(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, a = [];
  for (const [i, l] of t.folders)
    l.saved || !mo(await r.publishAll(bo(o, i, { v: 1, folder: l.folder }, Math.max(s, l.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (l.saved = !0, a.push(i));
  for (const [i, l] of [...t.removed])
    mo(await r.publishAll(bo(o, i, { v: 1, deleted: !0, at: l }, Math.max(s, l)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(i);
  t.settings.saved || mo(await r.publishAll(bo(o, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(s, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await na(n, o, t, a);
}
async function hw(e) {
  return Cr(await ta(e.store, e.signer), !0);
}
async function pw(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await ta(o, t), a = await n.queryQuorum({ kinds: [ns], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!a || a.respondedCount === 0) return Cr(s, !0);
  const i = /* @__PURE__ */ new Map();
  for (const d of a.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== ns || d.pubkey !== r || !D(d)) continue;
    const y = d.tags.find((p) => p[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith(rs)) continue;
    const f = y.slice(rs.length);
    (!i.has(f) || i.get(f).created_at < d.created_at) && i.set(f, d);
  }
  const l = [], c = [];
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
    const p = s.folders.get(d);
    if (f.deleted === !0) {
      const g = typeof f.at == "number" ? f.at : y.created_at;
      p && (p.saved || p.folder.at <= g) && (s.folders.delete(d), c.push(d)), s.removed.delete(d);
      continue;
    }
    const w = Ts(f.folder);
    !w || w.id !== d || s.removed.has(d) || p && !p.saved && p.folder.at >= w.at || p && p.saved && p.folder.at >= w.at || (s.folders.set(d, { folder: w, saved: !0 }), l.push(d));
  }
  for (const [d, y] of s.folders) i.has(d) || (y.saved = !1);
  return await na(o, t, s, l, c), await Gl(e, s), Cr(s, !1);
}
async function ww(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(Ts);
  if (s.some((c) => !c)) throw new Error("That is not a folder this drive can keep.");
  const a = await ta(n, o), i = [], l = [];
  for (const c of s)
    a.folders.set(c.id, { folder: c, saved: !1 }), a.removed.delete(c.id), i.push(c.id);
  for (const c of t.remove ?? [])
    typeof c != "string" || !/^[0-9a-f]{16}$/u.test(c) || (a.folders.delete(c), a.removed.set(c, Math.floor(r)), l.push(c));
  if (a.folders.size > Os.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (a.settings = { ...ea(t.settings), at: Math.floor(r), saved: !1 }), await na(n, o, a, i, l), await Gl(e, a), Cr(a, !1);
}
function gw(e, t, o = Date.now() / 1e3) {
  const n = Ns(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const a = e.signEvent({
    kind: yw,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), i = new TextEncoder().encode(JSON.stringify(a));
  let l = "";
  for (const c of i) l += String.fromCharCode(c);
  return btoa(l).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const Vl = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => Ns(t[1])).filter(Boolean))];
function vw(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === sn && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const a of Vl(s).filter((i) => i.startsWith("https://")).slice(0, 6)) (r.get(a) ?? r.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey);
  return [...r].map(([s, a]) => ({ server: s, by: a.size, byFollowed: [...a].filter((i) => t.has(i)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, a) => a.byFollowed - s.byFollowed || a.by - s.by || s.server.localeCompare(a.server)).slice(0, o);
}
const mw = "bitlogin/ecash-seed/v1", bw = "nut13";
function ki(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return gt(Wt(wt(mw), e), bw, 64);
}
const os = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Fl = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, ra = 2 ** 31 - 1, Ei = zy;
function oa(e, t) {
  return typeof Ei == "function" ? Ei(e, t) : (o) => ({ secret: Yy(e, t, o), blindingFactor: Hy(e, t, o) });
}
function sa(e, t) {
  const o = e(t), n = new TextEncoder().encode(os(o.secret)), { r, B_: s } = Qy(n, BigInt(`0x${os(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const ql = (e) => {
  if (typeof e != "string" || !Fl.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function kw(e, t, o, n) {
  const r = ql(t);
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
  if ((e.startsWith("00") ? Ha(o, { versionByte: 0 }) : Ha(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function Ew(e, t, o, n) {
  const r = ql(t), s = aa(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const a = n.map((c) => c?.counter);
  if (new Set(a).size !== a.length) throw new Error("Each counter is finished once.");
  const i = oa(e, r), l = { id: r, keys: s };
  return n.map((c) => {
    if (!Number.isSafeInteger(c?.counter) || c.counter < 1 || c.counter >= ra || !Number.isSafeInteger(c.amount) || c.amount < 1 || typeof c.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(c.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = sa(i, c.counter);
    if (!(typeof c.dleq?.e == "string" && typeof c.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!Jy({ e: Si(c.dleq.e), s: Si(c.dleq.s) }, yo(y.B_), yo(c.C_), yo(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new jy({ amount: ja.from(c.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: ja.from(c.amount), C_: c.C_ }, l);
  });
}
function Wl(e, t, o, n) {
  if (typeof t != "string" || !Fl.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((i) => Number.isSafeInteger(i) && i > 0 && i <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > ra) throw new Error("That counter is out of range.");
  const r = [], s = oa(e, t);
  let a = n;
  for (const i of o)
    for (; ; ) {
      const l = a++;
      try {
        const c = sa(s, l);
        r.push({ amount: i, id: t, B_: c.B_, blindingFactor: c.r.toString(16).padStart(64, "0"), secret: os(c.secret), counter: l });
        break;
      } catch (c) {
        if (a - n > o.length * 2) throw c;
      }
    }
  return { outputs: r, next: a };
}
const qr = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, vt = (e) => {
  if (typeof e != "string" || !qr.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, Wr = (e, t) => `bitlogin:ecash-lane:v1:${e}:${vt(t)}`, Sw = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, Jl = (e) => `bitlogin:ecash-counters:v1:${e}`, Rn = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, jl = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", Jr = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(jl), { code: "no-seed-here" })), ia = (e) => `bitlogin:ecash-seed:${e}`;
async function jr(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function Yt(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function Un(e, t) {
  return sc(await jr(e, Wr(e.signer.getPublicKey(), t)));
}
const $n = (e) => {
  if (!e.lock) throw Object.assign(new Error(jl), { code: "no-seed-here" });
};
async function _w(e, t) {
  return $n(e), Un(e, t);
}
async function Pw(e, t, o, n) {
  $n(e);
  const r = e.seed();
  try {
    return kw(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function Kw(e, t, o, n) {
  $n(e);
  const r = vt(t);
  await ua(e, r, o);
  const s = e.seed();
  try {
    return Ew(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const Hl = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), Yl = (e) => `bitlogin:ecash-keypins:v1:${e}`, ss = /^[0-9a-f]{64}$/u, Ql = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(wt(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function Hr(e) {
  const t = await jr(e, Yl(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!qr.test(n)) continue;
    typeof r == "string" && ss.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && ss.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const ca = (e, t) => Yt(e, Yl(e.signer.getPublicKey()), t), Aw = "These aren't the keys this mint's keyset was first used with here.", _i = /* @__PURE__ */ new Map();
function la(e, t) {
  const o = e.signer.getPublicKey(), n = Rn();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (_i.get(o) ?? Promise.resolve()).then(t, t);
  return _i.set(o, r.catch(() => {
  })), r;
}
async function ua(e, t, o) {
  aa(t, o);
  const n = Ql(o);
  return la(e, async () => {
    const r = await Hr(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(Aw), { code: "pin-mismatch" });
    r[t] || await ca(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function Rw(e, t, o) {
  const n = vt(t);
  aa(n, o);
  const r = { hash: Ql(o), at: Math.floor(Date.now() / 1e3) };
  return la(e, async () => {
    const s = await Hr(e), a = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await ca(e, { ...s, [n]: { hash: r.hash, at: a } }), { hash: r.hash, at: a };
  });
}
function Tw(e, t) {
  return la(e, async () => {
    const o = await Hr(e), n = t.filter((r) => qr.test(r.keysetId) && ss.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await ca(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function Ow(e, t, o) {
  const n = Wr(e.signer.getPublicKey(), t), r = sc(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await Un(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await Yt(e, n, r), await da(e, t, r), r);
}
async function zl(e) {
  const t = await jr(e, Jl(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!qr.test(n) || !r || typeof r != "object"))
      for (const [s, a] of Object.entries(r)) oc(Number(s)) && Number.isSafeInteger(a) && ((o[n] ??= {})[s] = a);
  return o;
}
const Pi = /* @__PURE__ */ new Map();
async function da(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const i = await zl(e), l = i[t] ??= {};
    (l[String(o.lane)] ?? 0) >= o.next || (l[String(o.lane)] = o.next, await Yt(e, Jl(n), i));
  }, s = Rn();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const a = (Pi.get(n) ?? Promise.resolve()).then(r, r);
  return Pi.set(n, a.catch(() => {
  })), a;
}
function Nw(e, t, o) {
  const n = vt(t);
  return oc(o) ? Jr(e, ia(n), async () => {
    const r = await Un(e, n);
    if (r) return r;
    const s = { lane: o, next: Cu(o) };
    return await Yt(e, Wr(e.signer.getPublicKey(), n), s), await da(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function Cw(e, t, o, n) {
  $n(e);
  const r = vt(t);
  return await ua(e, r, n), Jr(e, ia(r), async () => {
    const s = await Un(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const a = e.seed();
    let i;
    try {
      i = Wl(a, r, o, s.next);
    } finally {
      a.fill(0);
    }
    if (i.next - 1 > ac(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const l = { lane: s.lane, next: i.next };
    return await Yt(e, Wr(e.signer.getPublicKey(), r), l), await da(e, r, l), { outputs: i.outputs.map(Hl), from: s.next, next: i.next };
  });
}
function Dw(e, t, o) {
  const n = vt(t);
  return Number.isSafeInteger(o) ? Jr(e, ia(n), async () => {
    const r = await Un(e, n);
    return !r || o <= r.next ? r : Ow(e, n, { lane: r.lane, next: Math.min(o, ac(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function Mw(e, t, o) {
  $n(e);
  const n = vt(t);
  return await ua(e, n, o), Jr(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = Sw(e.signer.getPublicKey(), n), s = await jr(e, r), a = Number.isSafeInteger(s?.next) && s.next >= ka ? s.next : ka;
    if (a > Du) throw new Error("Every trial counter of this keyset has been used.");
    const i = e.seed();
    let l;
    try {
      l = Wl(i, n, [1], a);
    } finally {
      i.fill(0);
    }
    return await Yt(e, r, { next: l.next }), Hl(l.outputs[0]);
  });
}
const Ki = /* @__PURE__ */ new Map();
function Be(e, t) {
  const o = e.getPublicKey(), n = Rn();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (Ki.get(o) ?? Promise.resolve()).then(t, t);
  return Ki.set(o, r.catch(() => {
  })), r;
}
const Xl = "bitlogin:ecash:v1:", Tn = (e) => e.startsWith("local:"), Zl = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`, ya = 5e3, Ai = 86400;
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
    const n = await e.get(Xl + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? As(r.wallet) : null, a = [];
    for (const l of Array.isArray(r.tokens) ? r.tokens : []) {
      const c = l, d = ic(c.proofs);
      typeof c.event == "string" && c.event.length <= 80 && It(c.mint) && d?.length && a.push({ event: c.event, mint: It(c.mint), proofs: d });
    }
    const i = Array.isArray(r.gone) ? r.gone.filter((l) => typeof l == "string" && /^[0-9a-f]{64}$/u.test(l)).slice(-ya) : [];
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
async function st(e, t, o) {
  const n = t.getPublicKey(), r = {
    wallet: o.wallet ? cc(o.wallet) : null,
    tokens: o.tokens,
    ...o.walletAt ? { walletAt: o.walletAt } : {},
    ...o.walletUnsent ? { walletUnsent: !0 } : {},
    ...o.gone?.length ? { gone: o.gone.slice(-ya) } : {},
    ...o.readAt ? { readAt: o.readAt } : {}
  };
  await e.set(Xl + n, t.nip44Encrypt(n, JSON.stringify(r)));
}
const Dr = (e, t) => ie(e) >= Math.min(2, t);
function eu(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: Tt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, Bu(t)) });
}
function Iw(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const at = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: Iw(e.tokens),
  offline: t,
  unsaved: e.tokens.some((o) => Tn(o.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function On(e) {
  return Object.entries(await Hr(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function Yr(e) {
  const t = await zl(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function tu(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function Nn(e, t, o = [], n = []) {
  const r = xu(e.trials, ...t.map((y) => y?.trials)), s = Uu(e.counters, ...t.map((y) => y?.counters), o), a = $u(n, e.pins, ...t.map((y) => y?.pins)), { trials: i, counters: l, pins: c, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...a.length ? { pins: a } : {} };
}
async function Lw(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), a = await Yr(e), i = await me(n, o);
  if (!i.wallet || tu(i.wallet, Nn(i.wallet, [], a, await On(e)))) return null;
  const c = ((await r.queryQuorum({ kinds: [En], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((w) => w.events).filter((w) => w.kind === En && w.pubkey === s && D(w)).sort((w, g) => g.created_at - w.created_at || w.id.localeCompare(g.id))[0];
  let d = null;
  try {
    d = c ? As(o.nip44Decrypt(s, c.content)) : null;
  } catch {
    d = null;
  }
  const y = await On(e), f = await Be(o, async () => {
    const w = await me(n, o);
    if (!w.wallet) return null;
    const g = !!d && !!c && c.created_at >= (w.walletAt ?? 0), v = Nn(g ? d : w.wallet, [w.wallet, d], a, y), m = zr(t, Math.max(w.walletAt ?? 0, c?.created_at ?? 0));
    return await st(n, o, { ...w, wallet: v, walletAt: m, walletUnsent: !0 }), { wallet: v, at: m };
  });
  if (!f) return null;
  const p = await Qr(e, f.wallet, f.at);
  return Be(o, async () => {
    const w = await me(n, o);
    return p && w.walletAt === f.at && (delete w.walletUnsent, await st(n, o, w)), w;
  });
}
async function Qr(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: En, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, cc(t)) });
  return Dr(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function xw(e) {
  return at(await me(e.store, e.signer), !0);
}
async function Uw(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await me(o, t), a = Math.floor(e.now ?? Date.now() / 1e3), i = !s.readAt || a - s.readAt >= Ai || a < s.readAt, [l, c, d] = await Promise.all([
    n.queryQuorum({ kinds: [En], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [Tt], authors: [r], limit: ct.tokens }, 6e3),
    // Deletions since a day before the last full read, which is at most a day old: older ones were seen then, and their
    // records are in `gone`. One missed (another device's clock off) is read at the next full read, and until then its
    // record's proofs are left to the mint's word at the check.
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(Tt)], limit: ct.tokens, ...i ? {} : { since: Math.max(0, s.readAt - Ai) } }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!c || !l || !d || c.respondedCount === 0) return at(s, !0);
  const y = (_, O) => _.filter((Y) => Y.kind === O && Y.pubkey === r && D(Y)), f = (_) => {
    try {
      return t.nip44Decrypt(r, _.content);
    } catch {
      return null;
    }
  }, p = y(l.outcomes.flatMap((_) => _.events), En).sort((_, O) => O.created_at - _.created_at || _.id.localeCompare(O.id))[0], w = p && As(f(p) ?? "") || null, v = !!s.wallet && (!p || (s.walletAt ?? 0) > p.created_at) ? s.wallet : w ?? s.wallet;
  w?.pins?.length && await Tw(e, w.pins).catch(() => {
  });
  const m = v ? Nn(v, [w, s.wallet], await Yr(e), await On(e)) : null, E = Ri(c.outcomes.flatMap((_) => _.events)), S = new Set(s.gone ?? []), k = new Set(E.map((_) => _?.id).filter((_) => typeof _ == "string" && !S.has(_))), T = Ri(d.outcomes.flatMap((_) => _.events)).filter((_) => Array.isArray(_?.tags) && _.tags.some((O) => O[0] === "e" && typeof O[1] == "string" && k.has(O[1]))), N = y(T, 5).flatMap((_) => _.tags.filter((O) => O[0] === "e" && typeof O[1] == "string" && /^[0-9a-f]{64}$/u.test(O[1])).map((O) => O[1])), M = /* @__PURE__ */ new Set([...S, ...N]), L = /* @__PURE__ */ new Map();
  for (const _ of y(E.filter((O) => !M.has(O.id)), Tt)) L.set(_.id, _);
  const $ = [...L.values()].flatMap((_) => {
    const O = Mu(f(_) ?? "");
    return O ? [{ event: _.id, created_at: _.created_at, ...O }] : [];
  }), C = Iu($, M), x = new Set(C.map((_) => _.event)), le = new Set(C.flatMap((_) => _.proofs.map((O) => O.secret))), F = new Set($.flatMap((_) => _.del)), Se = new Map($.map((_) => [_.event, _.proofs.map((O) => O.secret)])), _e = (_) => c.outcomes.every((O) => {
    const Y = new Set(O.events.map((ne) => ne.id));
    if (!Y.has(_)) return !0;
    const Ge = new Set([...Y].filter((ne) => ne !== _ && x.has(ne)).flatMap((ne) => Se.get(ne) ?? []));
    return (Se.get(_) ?? []).every((ne) => Ge.has(ne));
  }), de = $.filter((_) => !x.has(_.event) && !M.has(_.event) && !F.has(_.event) && _.proofs.length > 0 && _.proofs.every((O) => le.has(O.secret)) && _e(_.event));
  if (de.length) {
    const _ = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...de.map((O) => ["e", O.event]), ["k", String(Tt)]], content: "" });
    await n.publishAll(_, 6e3).catch(() => []);
  }
  const Bn = new Set(C.flatMap((_) => _.proofs.map((O) => O.secret)));
  let Gn = Math.max(p?.created_at ?? 0, s.walletAt ?? 0) || void 0, to = !1;
  if (m && !tu(w, m)) {
    const _ = zr(e.now ?? Date.now() / 1e3, Gn);
    await Qr(e, m, _) ? Gn = _ : to = !0;
  }
  const wa = [.../* @__PURE__ */ new Set([...s.gone ?? [], ...N])].slice(-ya), mt = {
    wallet: m,
    tokens: [...C],
    ...Gn ? { walletAt: Gn } : {},
    ...to ? { walletUnsent: to } : {},
    ...wa.length ? { gone: wa } : {},
    ...i ? { readAt: a } : s.readAt ? { readAt: s.readAt } : {}
  }, wu = new Set($.flatMap((_) => _.del));
  for (const _ of s.tokens.filter((O) => !Tn(O.event))) {
    if (L.has(_.event) || M.has(_.event) || wu.has(_.event)) continue;
    const O = _.proofs.filter((Y) => !Bn.has(Y.secret));
    if (O.length !== 0) {
      for (const Y of O) Bn.add(Y.secret);
      mt.tokens.push({ event: _.event, mint: _.mint, proofs: O });
    }
  }
  const no = /* @__PURE__ */ new Map();
  for (const _ of s.tokens.filter((O) => Tn(O.event))) {
    const O = _.proofs.filter((Y) => !Bn.has(Y.secret));
    for (const Y of O) Bn.add(Y.secret);
    O.length && no.set(_.mint, [...no.get(_.mint) ?? [], ...O]);
  }
  const ro = [];
  for (const [_, O] of no) for (let Y = 0; Y < O.length; Y += ct.proofsWritten) ro.push({ mint: _, proofs: O.slice(Y, Y + ct.proofsWritten) });
  const gu = e.now ?? Date.now() / 1e3, ga = ro.map((_) => eu(t, _, gu)), vu = await Promise.all(ga.map(async (_) => Dr(await n.publishAll(_, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [_, O] of ro.entries()) mt.tokens.push({ event: vu[_] ? ga[_].id : Zl(), ...O });
  const mu = await Be(t, async () => {
    const _ = await me(o, t), O = new Set(s.tokens.map((Ge) => Ge.event)), Y = new Set(mt.tokens.flatMap((Ge) => Ge.proofs.map((ne) => ne.secret)));
    for (const Ge of _.tokens.filter((ne) => !O.has(ne.event))) {
      const ne = Ge.proofs.filter((oo) => !Y.has(oo.secret));
      ne.length && mt.tokens.push({ ...Ge, proofs: ne });
      for (const oo of ne) Y.add(oo.secret);
    }
    return await st(o, t, mt), mt;
  });
  return at(mu, !1);
}
const zr = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function nu(e, t) {
  return Be(e.signer, async () => {
    const o = await me(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await st(e.store, e.signer, n), n;
  });
}
async function $w(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(It).filter(Boolean))];
  if (r.length === 0 || r.length > ct.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await Yr(e), a = await On(e), { wallet: i, at: l } = await Be(o, async () => {
    const d = await me(n, o), y = (d.wallet?.trials ?? []).filter((w) => r.includes(w.mint)), f = Nn({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, a), p = zr(e.now ?? Date.now() / 1e3, d.walletAt);
    return await st(n, o, { ...d, wallet: f, walletAt: p, walletUnsent: !0 }), { wallet: f, at: p };
  });
  if (!await Qr(e, i, l)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return at(await nu(e, l), !1);
}
async function ru(e, t, o) {
  const { signer: n, store: r, relays: s } = e, a = e.now ?? Date.now() / 1e3, i = new Set(t.destroy.filter((k) => typeof k == "string" && k.length <= 80)), l = t.keep.map((k) => ({ mint: It(k.mint), proofs: ic(k.proofs, 5e3) }));
  if (l.some((k) => !k.mint || !k.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const c = await Be(n, async () => {
    const k = await me(r, n);
    {
      const L = /* @__PURE__ */ new Set();
      for (const $ of k.tokens.filter((C) => !i.has(C.event))) {
        Tn($.event) && $.proofs.length && $.proofs.every((C) => L.has(C.secret)) && i.add($.event);
        for (const C of $.proofs) L.add(C.secret);
      }
    }
    const T = new Set(k.tokens.filter((L) => !i.has(L.event)).flatMap((L) => L.proofs.map(($) => $.secret))), N = l.flatMap((L) => {
      const $ = [], C = L.proofs.filter((x) => !T.has(x.secret));
      for (let x = 0; x < C.length; x += ct.proofsWritten) $.push({ event: Zl(), mint: L.mint, proofs: C.slice(x, x + ct.proofsWritten) });
      return $;
    }), M = {
      wallet: k.wallet,
      tokens: [...k.tokens.filter((L) => !i.has(L.event)), ...N],
      ...k.walletAt ? { walletAt: k.walletAt } : {},
      ...k.walletUnsent ? { walletUnsent: !0 } : {},
      ...k.gone?.length ? { gone: k.gone } : {},
      ...k.readAt ? { readAt: k.readAt } : {}
    };
    return await st(r, n, M), { added: N, next: M };
  }), { added: d } = c;
  o?.(at(c.next, !1));
  const y = [...i].filter((k) => !Tn(k)), f = d.map((k, T) => eu(n, { mint: k.mint, proofs: k.proofs, ...y.length && T === 0 ? { del: y } : {} }, a)), p = n.getPublicKey(), w = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: mr, created_at: Math.floor(a), tags: [], content: n.nip44Encrypt(p, Lu({ ...t.history, created: f.map((k) => k.id), destroyed: y })) }) : null, [g, v] = await Promise.all([
    Promise.all(f.map(async (k) => Dr(await s.publishAll(k, 6e3).catch(() => []), s.relayUrls.length))),
    w ? s.publishAll(w, 6e3).then((k) => Dr(k, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), m = await Be(n, async () => {
    const k = await me(r, n), T = new Map(d.flatMap((N, M) => g[M] ? [[N.event, f[M].id]] : []));
    for (const N of k.tokens) T.has(N.event) && (N.event = T.get(N.event));
    return await st(r, n, k), k;
  }), E = g.every(Boolean);
  if (w && v && !E) {
    const k = n.signEvent({ kind: 5, created_at: Math.floor(a), tags: [["e", w.id], ["k", String(mr)]], content: "" });
    await s.publishAll(k, 6e3).catch(() => []);
  }
  if (y.length && E) {
    const k = n.signEvent({ kind: 5, created_at: Math.floor(a), tags: [...y.map((T) => ["e", T]), ["k", String(Tt)]], content: "" });
    await s.publishAll(k, 6e3).catch(() => []);
  }
  const S = await Lw(e, a);
  return at(S ? { ...m, wallet: S.wallet, ...S.walletAt ? { walletAt: S.walletAt } : {}, walletUnsent: !!S.walletUnsent } : m, !1);
}
async function Bw(e, t) {
  const { signer: o, store: n } = e, r = t, s = It(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const a = r.keysetId, i = r.outcome, l = await Yr(e), c = await On(e), { wallet: d, at: y } = await Be(o, async () => {
    const f = await me(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const p = zr(e.now ?? Date.now() / 1e3, f.walletAt), w = Nn({ ...f.wallet, trials: Gu(f.wallet.trials, { mint: s, keysetId: a, outcome: i, at: p }) }, [], l, c);
    return await st(n, o, { ...f, wallet: w, walletAt: p, walletUnsent: !0 }), { wallet: w, at: p };
  });
  return await Qr(e, d, y) ? at(await nu(e, y), !1) : at(await Be(o, () => me(n, o)), !1);
}
const Xr = "bitlogin:signer-guest:v1:", Qt = "bitlogin:signer-grant-device-key:v1", Vt = (e) => btoa(String.fromCharCode(...e)), Ft = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), qt = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function Zr(e) {
  const t = await Gr(e);
  try {
    return Vr(t);
  } finally {
    b(t);
  }
}
async function X(e, t) {
  const o = V(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(Xr + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(Qt), a = await crypto.subtle.decrypt({ name: "AES-GCM", iv: qt(Ft(r.iv)) }, s, qt(Ft(r.ciphertext))), i = JSON.parse(new TextDecoder().decode(a));
    return i.family !== o || typeof i.phrase != "string" ? null : { key: await Zr(i.phrase), phrase: i.phrase };
  } catch {
    return null;
  }
}
const Gw = [["https://*.bitblocks.network", "https://*.bitportal.network"]], Vw = (e) => Gw.find((t) => t.includes(e))?.filter((t) => t !== e) ?? [];
async function Fw(e, t) {
  const o = V(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await X(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  for (const c of Vw(o)) {
    const d = await X(e, c);
    if (!d) continue;
    try {
      await dr(e, o, d.phrase);
    } finally {
      b(d.key);
    }
    const y = await X(e, o);
    if (!y) throw new Error("The guest could not be kept here.");
    return y;
  }
  const r = Cc(zi()), s = await e.getOrCreateDeviceKey(Qt), a = crypto.getRandomValues(new Uint8Array(12)), i = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(Xr + o, JSON.stringify({ v: 1, iv: Vt(a), ciphertext: Vt(new Uint8Array(i)) }));
  const l = await X(e, o);
  if (!l) throw new Error("The guest could not be kept here.");
  return l;
}
async function ko(e, t) {
  const o = V(t);
  o && await e.delete(Xr + o);
}
const Mr = "bitlogin:paired-guest:v1", qw = 1200;
async function Ti(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await Zr(t);
  let r;
  try {
    r = P(n);
  } finally {
    b(n);
  }
  const s = await e.getOrCreateDeviceKey(Qt), a = crypto.getRandomValues(new Uint8Array(12)), i = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(Mr, JSON.stringify({ v: 1, iv: Vt(a), ciphertext: Vt(new Uint8Array(i)) })), r;
}
async function Ww(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(Mr);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(Qt), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: qt(Ft(n.iv)) }, r, qt(Ft(n.ciphertext))), a = JSON.parse(new TextDecoder().decode(s));
    return typeof a.phrase != "string" || typeof a.at != "number" || t - a.at > qw || t < a.at - 60 ? (await e.delete(Mr), null) : a.phrase;
  } catch {
    return null;
  }
}
async function Jw(e) {
  await e.delete(Mr);
}
const as = "bitlogin:carry-key:v1", Oi = "bitlogin:carry-sealed:v1", ou = 600, jw = 60;
async function eo(e, t) {
  const o = await e.getOrCreateDeviceKey(Qt), n = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: n }, o, new TextEncoder().encode(JSON.stringify(t)));
  return JSON.stringify({ v: 1, iv: Vt(n), ciphertext: Vt(new Uint8Array(r)) });
}
async function su(e, t) {
  if (!t || typeof e.getOrCreateDeviceKey != "function") return null;
  const o = JSON.parse(t);
  if (o.v !== 1 || typeof o.iv != "string" || typeof o.ciphertext != "string") return null;
  const n = await e.getOrCreateDeviceKey(Qt), r = await crypto.subtle.decrypt({ name: "AES-GCM", iv: qt(Ft(o.iv)) }, n, qt(Ft(o.ciphertext)));
  return JSON.parse(new TextDecoder().decode(r));
}
async function Hn(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = P(o);
    return await e.set(as, await eo(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    b(o);
  }
}
async function Yn(e, t) {
  try {
    const o = await su(e, await e.get(as));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > ou || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(as).catch(() => {
    });
  }
}
async function Hw(e, t) {
  const o = Number(await e.get(Oi).catch(() => {
  }));
  return Number.isFinite(o) && t - o < jw && t >= o ? !1 : (await e.set(Oi, String(Math.floor(t))), !0);
}
async function dr(e, t, o) {
  const n = V(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (await X(e, n)) throw new Error("A guest is kept here already.");
  if (typeof o != "string" || !In(o)) throw new Error("That isn't a guest's phrase.");
  const r = await Zr(o);
  let s;
  try {
    s = P(r);
  } finally {
    b(r);
  }
  await e.set(Xr + n, await eo(e, { family: n, phrase: o }));
  const a = await X(e, n);
  if (!a || P(a.key) !== s) throw new Error("The guest could not be kept here.");
  return b(a.key), s;
}
const Yw = "bitlogin:signer-guest-apart:v1:";
async function Qw(e, t, o) {
  const n = V(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (typeof o != "string" || !In(o)) throw new Error("That isn't a guest's phrase.");
  const r = await Zr(o);
  let s;
  try {
    s = P(r);
  } finally {
    b(r);
  }
  return await e.set(`${Yw}${n}:${s}`, await eo(e, { family: n, phrase: o })), s;
}
const is = "bitlogin:window-guest-key:v1";
async function zw(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = P(o);
    return await e.set(is, await eo(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    b(o);
  }
}
async function Xw(e, t) {
  try {
    const o = await su(e, await e.get(is));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > ou || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(is).catch(() => {
    });
  }
}
async function au(e, t, o) {
  const n = Ey(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...gr(t), ...gr(o)])));
  return Array.from(await ny(n, r, Sy), (s) => s.toString(16).padStart(2, "0")).join("");
}
const Q = () => Math.floor(Date.now() / 1e3), iu = 2e3, Ni = 9e4, Zw = 3e4;
async function an(e, t, o, n = iu) {
  const r = /* @__PURE__ */ new Set(), s = [], a = [], i = setInterval(() => {
    for (const c of s) c.connect().catch(() => {
    });
  }, n);
  return await Promise.all(
    e.map(async (c) => {
      try {
        const d = new jt(c);
        s.push(d), a.push(
          await d.subscribeLive(t, (y) => {
            r.has(y.id) || (r.add(y.id), o(y));
          })
        );
      } catch {
      }
    })
  ), Object.assign(() => {
    clearInterval(i);
    for (const c of a) c.close();
    for (const c of s) c.close();
  }, { reached: a.length });
}
const yr = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= Q();
}, eg = 9e4;
async function Ci(e) {
  if (e.qr && e.create) throw new Error("An account is made from a typed code only.");
  const t = re(), o = P(t), n = new G(t.slice()), r = e.qr ? "" : Uo(e.code) || vy(), s = my(), a = e.qr ? "" : await au(r, s, o), i = e.qr ? "" : pc(r, s, o), l = e.qr ? await yc(e.qr.secret) : "", c = Q() + Math.min(e.ttlSec ?? (e.qr ? $o : Bo), e.qr ? $o : Bo), d = new B([...e.relayUrls]);
  let y = "waiting", f, p, w, g, v = null, m = () => {
  }, E = null, S = null, k = !1, T = null;
  const N = () => {
    k || (k = !0, T && clearTimeout(T), d.closeAll(), n.destroy?.(), b(t));
  }, M = (C) => {
    y === "paired" || y === "ended" || y === "expired" || (y = C, E && clearInterval(E), S && clearTimeout(S), m(), C === "paired" && (e.to || e.account) && v ? T = setTimeout(N, eg) : N());
  }, L = () => {
    if (y !== "waiting" && y !== "found") return;
    if (e.qr) {
      if (y !== "waiting") return;
      const x = n.nip44Encrypt(
        e.qr.phoneKey,
        JSON.stringify({ s: e.qr.secret, site: e.site, device: e.device, ...e.to ? { to: e.to } : {}, ...e.wants && e.to ? { wants: e.wants } : {}, ...e.account ? { account: e.account.key, page: e.account.page } : {} })
      );
      d.publishAll(n.signEvent({ kind: Ce, created_at: Q(), tags: [[wc, l], ["expiration", String(c)]], content: x }), 4e3).catch(() => []);
      return;
    }
    const C = n.signEvent({
      kind: Ce,
      created_at: Q(),
      tags: [[_y, a], ["nswp:origin", e.site], ["expiration", String(c)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: i, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {}, ...e.wants && e.to ? { wants: e.wants } : {}, ...e.account && !e.create ? { account: e.account.key, page: e.account.page } : {} })
    });
    d.publishAll(C, 4e3).catch(() => []);
  };
  let $ = !1;
  return m = await an(e.relayUrls, { kinds: [Ce], "#p": [o], since: Q() - 10 }, (C) => {
    if (y !== "waiting" && y !== "found" && y !== "picked" || yr(C) || e.qr && C.pubkey !== e.qr.phoneKey) return;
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
        w = x, le && (g = le), M("paired");
        return;
      }
      try {
        p = Kl(x, t);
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
      $ = !0, fc(Se.secret, Se.phoneKey, o, e.to ?? e.account?.key ?? "", F.n).then((_e) => {
        y === "waiting" && (v = Se.phoneKey, f = _e, y = "found");
      });
      return;
    }
    if (Se && F.end === !0 && y === "waiting") return M("ended");
    if (!Se && y === "waiting" && Number.isSafeInteger(F.found) && F.found >= 10 && F.found <= 99) {
      if (Uo(F.code) !== r) return;
      v = C.pubkey, f = e.create ? hc() : F.found, y = "found";
      return;
    }
    if (e.create && y === "found" && C.pubkey === v && F.pick !== void 0) {
      if (F.pick !== f) return M("ended");
      y = "picked", S && clearTimeout(S), S = setTimeout(() => M("expired"), Py * 1e3);
      return;
    }
    F.end === !0 && C.pubkey === v && M("ended");
  }), L(), E = setInterval(L, e.republishMs ?? 2e3), S = setTimeout(() => M("expired"), Math.max(0, c - Q()) * 1e3), {
    code: r,
    expires: c,
    state: () => ({ status: y, ...f !== void 0 ? { number: f } : {}, ...p ? { opened: p } : {}, ...w ? { sealed: w } : {}, ...g ? { account: g } : {}, ...y === "picked" && v ? { phone: v } : {} }),
    async send(C) {
      if (y !== "picked" || !v) throw new Error("No phone typed this headset's number.");
      const x = n.signEvent({ kind: Ce, created_at: Q(), tags: [["p", v], ["expiration", String(Q() + Go)]], content: C });
      await d.publishAll(x, 6e3);
    },
    cancel: () => {
      M("ended"), N();
    },
    async tell(C) {
      if (!(y !== "paired" || k || !v))
        try {
          const x = n.nip44Encrypt(v, JSON.stringify({ signedIn: C }));
          await d.publishAll(n.signEvent({ kind: Ce, created_at: Q(), tags: [["p", v], ["expiration", String(Q() + Go)]], content: x }), 6e3);
        } finally {
          N();
        }
    }
  };
}
function Di(e) {
  const t = new G(re()), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = async (d) => {
    if (n.has(d.id)) return;
    let y = () => {
    };
    const f = { said: null, heard: new Promise((p) => y = p), close: () => {
    }, hear: () => y() };
    n.set(d.id, f), f.close = await an(e.relayUrls, { kinds: [Ce], "#p": [t.getPublicKey()], since: Q() - 10 }, (p) => {
      if (!(p.pubkey !== d.key || yr(p)))
        try {
          const w = JSON.parse(t.nip44Decrypt(d.key, p.content));
          if (typeof w.signedIn != "boolean") return;
          f.said = w.signedIn, f.hear();
        } catch {
        }
    });
  };
  let s = null;
  const a = () => {
    s && (s.close(), s.settle && clearTimeout(s.settle));
  };
  let i = null;
  const l = () => {
    i?.(), i = null;
  }, c = async (d, y, f = 0) => {
    l();
    const p = new B([...e.relayUrls]), w = () => p.publishAll(t.signEvent({ kind: Ce, created_at: Q(), tags: [["p", d.key], ["e", d.id], ["expiration", String(Q() + Go)]], content: y }), 6e3);
    try {
      await w();
    } catch (m) {
      throw p.closeAll(), m;
    }
    if (f <= 0) return p.closeAll();
    const g = setInterval(() => void w().catch(() => []), iu), v = setTimeout(l, f);
    i = () => {
      clearInterval(g), clearTimeout(v), p.closeAll();
    };
  };
  return {
    async find(d, { waitMs: y = 6e3, settleMs: f = 2e3 } = {}) {
      const p = Uo(d);
      if (!p) return [];
      const w = /* @__PURE__ */ new Map();
      await new Promise((v) => {
        let m = null, E = () => {
        };
        const S = () => {
          E(), v();
        }, k = setTimeout(S, y);
        an(e.relayUrls, { kinds: [Ce], since: Q() - Bo }, (T) => {
          const N = Ky(T, Q());
          if (!N || N.hint !== pc(p, N.salt, N.key)) return;
          const M = w.get(N.key);
          (!M || M.at <= N.at) && w.set(N.key, N), m || (m = setTimeout(() => {
            clearTimeout(k), S();
          }, f));
        }).then((T) => E = T);
      });
      const g = [];
      for (const v of [...w.values()].sort((m, E) => E.at - m.at).slice(0, gy))
        await au(p, v.salt, v.key) === v.hash && (o.set(v.key, p), g.push(v));
      return g;
    },
    async found(d) {
      if (d.qr) {
        if (!s || !s.heard.has(d.id)) throw new Error("That device didn't answer this phone's code.");
        const p = Array.from(crypto.getRandomValues(new Uint8Array(16)), (g) => g.toString(16).padStart(2, "0")).join(""), w = await fc(s.secret, t.getPublicKey(), d.key, d.to ?? d.account ?? "", p);
        return await c(d, t.nip44Encrypt(d.key, JSON.stringify({ n: p })), Ni), w;
      }
      const y = o.get(d.key);
      if (!y) throw new Error("That headset wasn't found by its code here.");
      const f = hc();
      return await c(d, t.nip44Encrypt(d.key, JSON.stringify({ found: f, code: y })), Ni), f;
    },
    async end(d) {
      await c(d, t.nip44Encrypt(d.key, JSON.stringify({ end: !0 })));
    },
    async answer(d, y, f) {
      await r(d).catch(() => {
      }), await c(d, JSON.stringify({ ...y ?? {}, ...f ? { account: f } : {} }), Zw);
    },
    async outcome(d, { waitMs: y = 45e3 } = {}) {
      const f = n.get(d.id);
      return f ? (await Promise.race([f.heard, new Promise((p) => setTimeout(p, y))]), f.close(), n.delete(d.id), f.said !== null && l(), f.said) : null;
    },
    stop: () => {
      l(), a();
    },
    async qrShow(d) {
      a();
      const y = py(), f = await yc(y), p = Q() + $o, w = { secret: y, expires: p, heard: /* @__PURE__ */ new Map(), settled: !1, close: () => {
      }, settle: null };
      s = w;
      const g = await an(e.relayUrls, { kinds: [Ce], since: Q() - 10 }, (v) => {
        if (s !== w || w.settled || yr(v) || v.tags.find((S) => S[0] === wc)?.[1] !== f) return;
        let m;
        try {
          m = t.nip44Decrypt(v.pubkey, v.content);
        } catch {
          return;
        }
        const E = by(v, m, y, Q());
        E && (w.heard.set(E.id, E), w.settle ??= setTimeout(() => {
          w.settled = !0, w.close();
        }, ky));
      });
      return s !== w ? g() : w.close = g, g.reached === 0 ? (s === w && (a(), s = null), { unreachable: !0 }) : { text: wy(d, t.getPublicKey(), y), expires: p };
    },
    qrPoll() {
      if (!s) return { status: "expired" };
      const d = /* @__PURE__ */ new Map();
      for (const y of s.heard.values()) d.set(y.key, y);
      return s.settled ? d.size === 1 ? { status: "found", offers: [...d.values()] } : { status: "two", offers: [...d.values()] } : Q() >= s.expires ? (a(), { status: "expired" }) : { status: "waiting" };
    },
    async pick(d, y, { waitMs: f = 25e3 } = {}) {
      const p = t.getPublicKey();
      return new Promise((w) => {
        let g = () => {
        }, v = !1;
        const m = (S) => {
          v || (v = !0, clearTimeout(E), g(), w(S));
        }, E = setTimeout(() => m(null), f);
        an(e.relayUrls, { kinds: [Ce], "#p": [p], since: Q() - 10 }, (S) => {
          if (!(S.pubkey !== d.key || yr(S)))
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
class tg {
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
const ng = 3 * 6e4;
class rg {
  constructor(t, o = Date.now, n = (r, s) => new jt(r, { connectTimeoutMs: s })) {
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
    return o === void 0 ? !1 : this.now() - o < ng ? !0 : (this.failedAt.delete(t), !1);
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
function og(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const sg = {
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
}, ag = /* @__PURE__ */ new Set(["loadProfile", "profileContent", "ecashMints"]);
function ig(e) {
  return e.startsWith("nip46") || e === "ecashPeek" || e === "drivePeek" || e === "receiptsPeek" || ag.has(e);
}
function cg(e) {
  return sg[e] ?? null;
}
const cu = "bitlogin:account-handoff:v1", fa = /^[0-9a-f]{64}$/u, Ii = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Li = (e) => typeof e == "string" && fa.test(e) ? Uint8Array.from(e.match(/.{2}/gu), (t) => Number.parseInt(t, 16)) : null, xi = (e) => !!e && typeof e == "object" && typeof e.id == "string" && typeof e.pubkey == "string";
function lg(e, t, o, n) {
  if (!fa.test(t)) throw new Error("No key to seal to.");
  if (Mt(o) !== o) throw new Error("That is not a page's address.");
  const r = re();
  try {
    const s = new G(r.slice()), a = JSON.stringify({
      purpose: cu,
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
function ug(e, t) {
  let o;
  try {
    o = JSON.parse(e);
  } catch {
    throw new Error("That isn't a sign-in.");
  }
  if (o.purpose !== cu) throw new Error("That isn't a sign-in for this page.");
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
const dg = 24 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = qy(globalThis.fetch.bind(globalThis), U()));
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
let he = null, Ie = null, Ui = Vy, Qn = Wy, pe = null, Eo = null, zn = null, I = null, K = [...bc], W = [...kc];
const h = new op();
h.onClosedUnder = () => pg();
let cs = !1, ls = !1;
function $i(e) {
  cs || (K = e.vaultRelays), ls || (W = e.discoveryRelays);
}
const yg = 1500, ha = new tg();
let R = null, So = Date.now();
const fg = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), lu = "bitlogin:taken-back:v1:";
async function Bi(e) {
  try {
    const t = await h.get(lu + e);
    return (t ? uc(JSON.parse(t)) : null) ?? Io;
  } catch {
    return Io;
  }
}
function Xn(e, t) {
  try {
    return uc(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function Ne() {
  te(), R && b(R), R = null;
}
oy(Ne);
sy((e) => {
  if (R) {
    if (e === "off") {
      b(R), R = null;
      return;
    }
    Ne(), tt({ notify: "locked" });
  }
});
let pn = !1, wn = null;
async function Zn() {
  u.signerOnly && u.site && await h.set(gl(u.site), "1").catch(() => {
  });
}
let fr = "";
function xe() {
  return wn !== null && u.signer === wn;
}
const hg = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function pg() {
  pn || (pn = !0, wg().finally(() => pn = !1));
}
async function wg() {
  if (!u.signer || !u.everydayPrivateKey || xe()) return;
  const e = u.signer, t = e.getPublicKey(), o = u.signerOnly, n = u.site;
  await dp(
    () => cp(h, { pubkey: t, signerOnly: o, site: n, keptSlot: Z(t) }),
    () => u.signer === e
  ) !== !1 || u.signer !== e || !u.everydayPrivateKey || (wn = e, fr = t, vg(u.everydayPrivateKey.slice(), [...u.relays]), tt({ notify: "signed-out", why: "storage-cleared" }), ha.run(null, async () => {
    u.signer === e && Ne();
  }).catch(() => {
  }).finally(() => {
    wn === e && (wn = null);
  }));
}
async function gg(e) {
  const t = Me, o = fp(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...K])].slice(0, 16), r = cn(n);
  try {
    const s = await ru({ signer: t.signer, store: new js(), relays: r }, o);
    if (s.unsaved) throw new Error(pp(hp(o.keep)));
    return { ...s, mints: [...new Set(s.tokens.map((a) => a.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function Gi() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const uu = 60 * 6e4;
let du = uu, Me = null;
function vg(e, t) {
  Vi(), Me = { signer: new G(e), relays: t, timer: setTimeout(Vi, du) };
}
function Vi() {
  Me && (clearTimeout(Me.timer), Me.signer.destroy(), Me = null);
}
async function St() {
  const e = await Pe(h);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !R && (await je(h) === "locked" || (await oe(h)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, ar.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function A() {
  if (xe()) throw new Error(hg);
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function we() {
  const e = A();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const us = "bitlogin:world-counts:v1:", mg = "bitlogin:follows-seen:v1:", bg = "bitlogin:bag-kept:v1:", kg = "bitlogin:bag-day:v1:", ds = /* @__PURE__ */ new Map(), ys = new zp();
let _t = null;
async function Eg(e, t) {
  const o = e.getPublicKey();
  if (!t && _t && _t.of === o && Date.now() - _t.at < 6e5) return _t.setting;
  const n = q([...K].slice(0, 8));
  try {
    const r = await Cl({ signer: e, store: h, relays: n }).catch(() => ({ relay: "", on: !1, at: 0 }));
    return _t?.of !== o && ys.clear(), _t = { of: o, setting: r, at: Date.now() }, r;
  } finally {
    n.closeAll();
  }
}
async function ye(e, t, o, n = !0) {
  const r = `${us}${e}:${t}`;
  let s = ds.get(r);
  if (!s)
    try {
      const c = n ? JSON.parse(await h.get(r) ?? "[]") : [];
      s = Array.isArray(c) ? c.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-o.hourly) : [];
    } catch {
      s = [];
    }
  const a = _d(o, s), i = Date.now(), l = a.take(i);
  return ds.set(r, a.times()), l && n && await h.set(r, JSON.stringify(a.times())).catch(() => {
  }), l;
}
function _o() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function te() {
  hr.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function Fi(e) {
  return te(), u.pendingRecovery = e, u.signer = new G(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, fs(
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
function fs(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && b(t);
}
async function Re() {
  if (pn || xe() || !u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await Pe(h);
  e && !R && (await ir(h), await hs());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, o = e && R ? R : null;
  await Dt(h, t, o);
  const n = P(u.everydayPrivateKey);
  await Dt(h, t, o, Z(n));
  const r = jo(await oe(h), n, Date.now() / 1e3);
  for (const s of r.dropped) await Ke(h, Z(s));
  await Oe(h, r.list), await yu();
}
async function hs() {
  for (const e of await oe(h)) await Ke(h, Z(e.pubkey));
  await Oe(h, []);
}
async function qi(e, t) {
  const o = u.everydayPrivateKey ? P(u.everydayPrivateKey) : "";
  let n = await oe(h);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await fn(h, e, Z(r.pubkey));
    s ? (await Dt(h, s, t, Z(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await Ke(h, Z(r.pubkey)), n = ur(n, r.pubkey));
  }
  await Oe(h, n);
}
async function er(e) {
  let t = "";
  const o = await fn(h, R, e, (n) => t = n);
  return o ? (te(), u.signer = new G(o.everydayPrivateKey), u.everydayPrivateKey = o.everydayPrivateKey, u.accountId = o.accountId, u.recoveryPublicKey = o.recoveryPublicKey, u.activeCredentialEvent = o.activeCredentialEvent, u.activeRecoveryEvent = o.activeRecoveryEvent, u.everydayKeyDerived = o.everydayKeyDerived ?? !1, u.connectionVaultRoot = o.connectionVaultRoot ?? null, u.vaultKnown = o.vaultEnabled !== void 0, await yu(), hu(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: o.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function yu() {
  if (!u.signer || pn || xe()) return;
  const e = u.signer.getPublicKey();
  await sp(h, { pubkey: e, npub: yn(e) });
}
function U() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const Po = "bitlogin:held:v1:", pa = 3e3, Wi = 2500, hr = new rg(pa), q = (e) => {
  const t = new B(e, {
    connectTimeoutMs: pa,
    connectionFor: hr.connectionFor,
    notWaitedFor: hr.notWaitedFor,
    heard: hr.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = Wi) => o(n, Math.min(r, Wi)), t;
}, Sg = 1500, cn = (e) => {
  const t = q(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, Sg), t;
}, Pt = (e) => dw(e, (t) => q([t]));
function qe() {
  if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
}
function Ko(e) {
  if (e === void 0) return U();
  const t = $e(e);
  if (!t || !Ye(U())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function ps() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new ep(u.connectionVaultRoot.slice()), u.vault;
}
function tn(e) {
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
async function pr() {
  const e = ps(), t = await e.listConnections({ relayUrls: K, store: h });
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
  const { vault: t, connections: o } = await pr(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let ft = null, Ue = null;
function Ji(e) {
  tt({ notify: "nip46-auth-url", url: e });
}
function nn() {
  if (!ft) throw new Error("No remote signer is connected.");
  return ft;
}
function tr() {
  Ue && (Ue.abort.abort(), b(Ue.clientSecretKey), Ue = null);
}
function fu(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function ji(e, t) {
  ft && fu(ft.client), ft = { client: e, userPubkey: t };
}
async function Kt(e) {
  const { signer: t } = A();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const o = t.getPublicKey(), n = q([.../* @__PURE__ */ new Set([...u.relays, ...K])].slice(0, 12));
  let r = [];
  try {
    const l = (await n.queryQuorum({ kinds: [La], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events).filter((c) => c.kind === La && c.pubkey === o && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
    r = [...new Set((l?.tags ?? []).filter((c) => c[0] === "relay").map((c) => Rd(c[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = Bp(t, $p(e, u.site), Date.now() / 1e3), a = q(r);
  try {
    return (await a.publishAll(s, 6e3)).filter((i) => i.result.ok).length;
  } finally {
    a.closeAll();
  }
}
async function Hi(e) {
  const { signer: t } = A(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(J);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...W, ...K])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${J}`);
  const r = q(n);
  let s, a = !1;
  try {
    const i = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    a = i.respondedCount > 0, s = i.outcomes.flatMap((l) => l.events).filter((l) => l.kind === e.kind && l.pubkey === o && D(l)).sort((l, c) => c.created_at - l.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!a) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${J[0].toLowerCase()}${J.slice(1)}`);
  if (e.kind === 0 && !By(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${J}`);
  if (e.kind === 10002 && !Gy(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${J}`);
}
let gn = null;
const Ro = () => {
  const e = gn;
  if (gn = null, !!e) {
    e.wait();
    for (const t of e.closers)
      try {
        t();
      } catch {
      }
  }
};
async function ws() {
  if (!u.everydayPrivateKey || u.signerOnly) return;
  const e = Math.floor(Date.now() / 1e3);
  await h.set(rn(P(u.everydayPrivateKey)), Do({ at: e, checkedAt: e, seenAt: 0 })).catch(() => {
  }), hu();
}
async function hu() {
  if (!u.signer || !gs()) return;
  const e = u.signer, t = U(), o = e.getPublicKey(), n = `${Ot}:${o}`, s = ((l) => {
    try {
      return typeof l == "string" ? xo(JSON.parse(l)) : null;
    } catch {
      return null;
    }
  })(await h.get(n).catch(() => {
  })) ?? xa;
  if (!Ua(s, t)) return;
  const a = [.../* @__PURE__ */ new Set([...z(u.relays), ...K])].slice(0, 12), i = q(a);
  try {
    const l = await i.queryQuorum({ kinds: [lt], authors: [o], "#d": [Ot], limit: 2 }, 5e3);
    if (l.respondedCount < Math.min(2, a.length) || u.signer !== e) return;
    const c = Date.now() / 1e3, d = lc(l.outcomes.flatMap((v) => v.events), o, Ot, c);
    let y = null;
    if (d) {
      try {
        y = xo(JSON.parse(e.nip44Decrypt(o, d.content)));
      } catch {
        y = null;
      }
      if (!y) return;
    }
    const f = $a(y ?? xa, s);
    if (!Ua(f, t)) return void await h.set(n, io(f)).catch(() => {
    });
    const p = $a(f, { apps: [{ site: t, at: Math.floor(c) }] }), w = e.signEvent({
      kind: lt,
      created_at: Math.max(Math.floor(c), (d?.created_at ?? 0) + 1),
      tags: [["d", Ot]],
      content: e.nip44Encrypt(o, io(p))
    });
    ie(await i.publishAll(w, 6e3)) >= Math.min(2, a.length) && await h.set(n, io(p)).catch(() => {
    });
  } catch {
  } finally {
    i.closeAll();
  }
}
async function Yi(e, t, o) {
  const n = Nd(e), r = async () => Od(await h.get(n).catch(() => {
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
  let l, c;
  try {
    [l, c] = await Promise.all([
      i.queryQuorum({ kinds: [lt], authors: [e], "#d": [or], limit: 2 }, 5e3),
      i.queryQuorum({ kinds: [We], authors: [e], limit: 2 }, 5e3)
    ]);
  } catch (y) {
    throw await h.delete(n).catch(() => {
    }), y;
  } finally {
    i.closeAll();
  }
  const d = { at: Math.floor(a), asked: t.length, answered: l.respondedCount, records: l.outcomes.flatMap((y) => y.events).slice(0, 24), lists: c.outcomes.flatMap((y) => y.events).slice(0, 24) };
  return await h.set(n, JSON.stringify(d)).catch(() => {
  }), d;
}
async function To(e, t, o) {
  const n = Kd(await h.get(Ia(e)).catch(() => {
  }));
  if (!t) return n;
  const r = n ? Mo(n, t, o) : t;
  return await h.set(Ia(e), Lo(r)).catch(() => {
  }), r;
}
let pu = !1;
const gs = () => !u.signerOnly && !u.deviceGrant && !pu && !!U() && !Pd.includes(U()), _g = "bitlogin:lifted:v1:", vs = "bitlogin:guest-more:v1:";
async function Qi(e, t, o) {
  try {
    const n = JSON.parse(await h.get(vs + e) ?? "null");
    return !n || n.v !== 1 || n.pubkey !== t || typeof n.until != "number" || o >= n.until ? [] : se(n.more);
  } catch {
    return [];
  }
}
function nr(e) {
  const t = e, o = Mt(t.site);
  if (!o) throw new Error("Not a site.");
  const n = typeof t.family == "string" && V(t.family) && ae(o, t.family) ? t.family : null;
  return { site: o, family: n };
}
function rr(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 2e5 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const fe = (e) => Object.assign(new Error(`carry: ${e}`), { code: `carry-${e}` });
async function ms(e, t, o = "") {
  if (u.signerOnly && !gi.has(e) && !(u.vr && Dp.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !gi.has(e) && !Mp(e, t, (n) => Pa.some((r) => r.pubkey === n) || Ae(U())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !Op.has(e)) throw Object.assign(new Error(Dy), { code: "from-phone" });
  if (!R) {
    const n = ay();
    n && await Pe(h) ? R = n : n && b(n);
  }
  switch (R && e !== "configure" && !iy() && Date.now() - So > ar.idleSec * 1e3 && Ne(), fg.has(e) || (So = Date.now(), cy()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return St();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (A(), await Pe(h) && !R) throw new Error("Unlock first.");
      const n = await hy(h, t.pin, R ?? void 0);
      return await qi(R, n), R && b(R), R = n, await Re(), qn(n), St();
    }
    case "lockSetDevice": {
      if (A(), !R) throw new Error("Turn the lock on first.");
      const n = t, r = ue(String(n.prfOutput));
      try {
        await fy(h, R, String(n.credentialId), r);
      } finally {
        b(r);
      }
      return St();
    }
    case "lockRemoveDevice": {
      if (A(), !R) throw new Error("Turn the lock on first.");
      return await yy(h), St();
    }
    case "lockDisable": {
      if (A(), await Pe(h) && !R) throw new Error("Unlock first.");
      return await qi(R, null), await ir(h), R && b(R), R = null, await Re(), lo("off"), St();
    }
    case "lockNow": {
      if (!R) throw new Error("The lock is not on.");
      return Ne(), lo("locked"), St();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = ue(n.prfOutput);
        try {
          r = await uy(h, s);
        } finally {
          b(s);
        }
      } else
        r = await dy(h, n.pin);
      if (r.ok) {
        R && b(R), R = r.lockKey, So = Date.now();
        const s = await er();
        if (s.restored && R && qn(R), s.restored) return { ok: !0, left: ar.tries, removed: !1, ...s };
        if (await je(h) === "none" && (await oe(h)).length > 0)
          return R && qn(R), { ok: !0, left: ar.tries, removed: !1, restored: !1 };
        await ir(h), Ne(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (Ne(), lo("locked"), await hs(), await ci(h), await en(h)), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return he && b(he), he = re(), { recipientPublicKey: P(he) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = A(), r = re(), s = t;
      try {
        return vi(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...u.profile ? { profile: u.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...R ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: u.relays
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
      const { everydayPrivateKey: n } = A();
      if (!u.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, s = Date.now() / 1e3;
      if (!u.remember) return { kept: !1 };
      if (u.app && u.app.site !== r.site || u.site && u.site !== r.site) throw new Error("This hand-off was for another site.");
      const a = u.family ?? u.memberOf;
      if (a && !ae(r.site, a)) throw new Error("This hand-off was for another site.");
      u.family && !(await j(h, r.site, s))?.permissions && await Et(h, r.site);
      const i = Ap({ site: r.site, app: u.app, family: a, more: se(u.more) });
      let l = !0;
      for (const c of i) {
        if (u.app && a && c.site === a) {
          const d = await j(h, a, s);
          if (d && P(d.everydayPrivateKey) === P(n)) continue;
        }
        l = await ge(
          h,
          {
            site: c.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && a && c.site === a ? Rt(s) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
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
      const n = t.family, r = typeof n == "string" && V(n) ? await X(h, n) : null;
      return r ? { pubkey: P(r.key) } : {};
    }
    // Who is signed in to BitLogin, for a world's frame on BitLogin's own storage (docs/storage-access.md SA8, decided
    // 2026-12-09: being known needs no ask, acting does). Only the public key, name and picture.
    // A frame on its own store (a world's partition) is told nothing, as before.
    case "knownVisitor": {
      if (!Fe) return {};
      const n = Wo(await h.get(Kn).catch(() => {
      }));
      if (!n) return {};
      const r = (await oe(h).catch(() => [])).find((a) => a.pubkey === n.pubkey), s = r?.name || n.name;
      return { pubkey: n.pubkey, ...s ? { name: s } : {}, ...r?.picture ? { picture: r.picture } : {} };
    }
    // ---- Carrying a world's own store into BitLogin's own, once (docs/storage-access.md SA6) ----
    // Asked by BitLogin's own signer frame in a world, the first time it runs on BitLogin's own storage, of two workers
    // of its own: this one on BitLogin's own storage, and one on the world's own store, started for this alone. Only
    // that world's site and its family, as the browser reported them. Sealed from one to the other: the page that
    // passes it sees nothing but the sealed box. Nothing is ever written the other way.
    case "liftReady": {
      if (!Fe) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = nr(t), s = Date.now() / 1e3, a = `${_g}${n}`;
      if (await h.get(a)) return { to: null, grant: !1, familyGrant: !1, guest: !1 };
      await h.set(a, String(Math.floor(s)));
      const i = !await j(h, n, s), l = !!r && !await j(h, r, s), c = !!r && Te(r);
      return !i && !l && !c ? { to: null, grant: i, familyGrant: l, guest: c } : { to: await Hn(h, s), grant: i, familyGrant: l, guest: c };
    }
    case "liftSeal": {
      if (Fe) throw new Error("Only a world's own store gives what it kept.");
      const { site: n, family: r } = nr(t), s = t;
      if (typeof s.to != "string" || !/^[0-9a-f]{64}$/u.test(s.to)) throw new Error("No box to seal to.");
      const a = Date.now() / 1e3, i = [s.grant === !0 ? await j(h, n, a) : null, s.familyGrant === !0 && r ? await j(h, r, a) : null].filter((c) => c !== null), l = s.guest === !0 && r && Te(r) ? await X(h, r) : null;
      try {
        if (!i.length && !l) return { sealed: null };
        const c = re();
        try {
          const d = new G(c.slice()), y = JSON.stringify({ grants: i.map(pi), ...l ? { guest: l.phrase } : {} });
          return { sealed: { senderPublicKey: d.getPublicKey(), payload: d.nip44Encrypt(s.to, y) } };
        } finally {
          b(c);
        }
      } finally {
        for (const c of i) b(c.everydayPrivateKey);
        l && b(l.key);
      }
    }
    case "liftOpen": {
      if (!Fe) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = nr(t), s = rr(t.sealed), a = await Yn(h, Date.now() / 1e3);
      if (!a || !s)
        throw a && b(a), new Error("Nothing to open.");
      let i;
      try {
        i = JSON.parse(new G(a.slice()).nip44Decrypt(s.senderPublicKey, s.payload));
      } finally {
        b(a);
      }
      const l = Date.now() / 1e3, c = [];
      for (const y of Array.isArray(i.grants) ? i.grants.slice(0, 2) : []) {
        const f = wi(y);
        if (f)
          try {
            if (f.site !== n && f.site !== r || await j(h, f.site, l)) continue;
            await ge(h, f, l) && c.push(f.site);
          } finally {
            b(f.everydayPrivateKey);
          }
      }
      let d = null;
      if (typeof i.guest == "string" && r && Te(r)) {
        const y = await X(h, r);
        y ? (d = await Qw(h, r, i.guest).catch(() => null) === P(y.key) ? "same" : "apart", b(y.key)) : d = await dr(h, r, i.guest).then(() => "kept").catch(() => null);
      }
      return { kept: c, guest: d };
    }
    // The panel's own sign-in, carried at the press of "Stay signed in across worlds" (SA6): the panel's worker, on its
    // own store, seals the account it is signed in as to a one-time key on BitLogin's own storage. The same account,
    // signed in there once, and from then on in every world. Never where BitLogin's own storage has its lock on: a
    // sign-in there turns the lock off, and that is the person's to do.
    case "liftSessionReady": {
      if (!Fe) throw new Error("Only BitLogin's own storage takes a sign-in.");
      return await Pe(h) ? { to: null, why: "locked" } : { to: await Hn(h, Date.now() / 1e3) };
    }
    case "liftSessionSeal": {
      if (Fe) throw new Error("Only a world's own store gives its sign-in.");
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
      } : await fn(h, R).catch(() => null);
      if (!s) return { sealed: null };
      const a = re();
      try {
        const i = new G(a.slice()), l = JSON.stringify({
          key: Array.from(s.everydayPrivateKey, (c) => c.toString(16).padStart(2, "0")).join(""),
          accountId: s.accountId,
          recoveryPublicKey: s.recoveryPublicKey,
          activeCredentialEvent: s.activeCredentialEvent,
          activeRecoveryEvent: s.activeRecoveryEvent,
          ...s.connectionVaultRoot ? { vaultRoot: Array.from(s.connectionVaultRoot, (c) => c.toString(16).padStart(2, "0")).join("") } : {},
          ...typeof s.vaultEnabled == "boolean" ? { vaultEnabled: s.vaultEnabled } : {},
          ...typeof s.everydayKeyDerived == "boolean" ? { everydayKeyDerived: s.everydayKeyDerived } : {}
        });
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, l) } };
      } finally {
        b(a), b(s.everydayPrivateKey), s.connectionVaultRoot && b(s.connectionVaultRoot);
      }
    }
    case "liftSessionOpen": {
      if (!Fe) throw new Error("Only BitLogin's own storage takes a sign-in.");
      const n = rr(t.sealed), r = await Yn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && b(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new G(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        b(r);
      }
      const a = (c) => typeof c == "string" && /^[0-9a-f]{64}$/u.test(c) ? Uint8Array.from(c.match(/.{2}/gu), (d) => Number.parseInt(d, 16)) : null, i = a(s.key), l = (c) => !!c && typeof c == "object" && typeof c.id == "string";
      if (!i || typeof s.accountId != "string" || typeof s.recoveryPublicKey != "string" || !l(s.activeCredentialEvent) || !l(s.activeRecoveryEvent))
        throw i && b(i), new Error("That isn't a sign-in.");
      if (await Pe(h))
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
          await Dt(h, d, null, Z(c));
          const y = jo(await oe(h), c, Date.now() / 1e3);
          for (const f of y.dropped) await Ke(h, Z(f));
          await Oe(h, y.list);
        } finally {
          b(i), d.connectionVaultRoot && b(d.connectionVaultRoot);
        }
        return { session: "beside" };
      }
      te(), u.signer = new G(i.slice()), u.everydayPrivateKey = i, u.accountId = s.accountId, u.recoveryPublicKey = s.recoveryPublicKey, u.activeCredentialEvent = s.activeCredentialEvent, u.activeRecoveryEvent = s.activeRecoveryEvent, u.connectionVaultRoot = a(s.vaultRoot), u.vaultKnown = typeof s.vaultEnabled == "boolean", u.everydayKeyDerived = s.everydayKeyDerived === !0, u.signerOnly = !1;
      try {
        await Re();
      } finally {
        Ne();
      }
      return { session: "kept" };
    }
    case "liftDone": {
      if (Fe) throw new Error("Only a world's own store lets go what it kept.");
      const { site: n, family: r } = nr(t), s = t;
      for (const a of Array.isArray(s.kept) ? s.kept : []) (a === n || r && a === r) && await Et(h, a);
      return s.guest === !0 && r && await ko(h, r).catch(() => {
      }), { done: !0 };
    }
    // ---- Bringing BitLogin's sign-ins to login.bitportal.network, once (docs/one-site-login.md) ----
    // The new address's worker makes a one-time key, only while it keeps nothing; bitlogin.network's worker, in the
    // window opened from it, seals what it keeps to that key, for that address only; the new address opens and keeps
    // it. The pages pass only the sealed box. Nothing at bitlogin.network is removed.
    case "moveReady": {
      if (!Va(U())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      return !(await je(h) === "none" && (await oe(h)).length === 0 && !await Pe(h)) || await h.get(Fa) ? { to: null } : { to: await Hn(h, Date.now() / 1e3) };
    }
    case "moveSeal": {
      const n = t;
      if (!Ty(U(), n.for)) throw new Error("Sign-ins kept here go only to BitLogin's own other address.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("No box to seal to.");
      const r = await Pe(h);
      if (r && !R) return { sealed: null, locked: !0 };
      const s = Date.now() / 1e3, a = [];
      try {
        const i = await fn(h, R).catch(() => null);
        i && a.push(i);
        const l = [];
        for (const y of await oe(h)) {
          const f = await fn(h, R, Z(y.pubkey)).catch(() => null);
          f && (a.push(f), l.push({ entry: y, session: Wa(f) }));
        }
        const c = await X(h, bt).catch(() => null), d = [];
        for (const y of await Tp(h).catch(() => [])) {
          if (y !== bt && !ae(y, bt)) continue;
          const f = await j(h, y, s).catch(() => null);
          f && d.push(f);
        }
        try {
          if (!i && !l.length && !c && !d.length) return { sealed: null };
          const y = JSON.stringify({
            v: 1,
            ...r && R ? { lock: { record: r, key: Oy(R) } } : {},
            ...i ? { active: Wa(i) } : {},
            kept: l,
            ...c ? { guest: c.phrase } : {},
            grants: d.map(pi)
          }), f = re();
          try {
            const p = new G(f.slice());
            return { sealed: { senderPublicKey: p.getPublicKey(), payload: p.nip44Encrypt(n.to, y) } };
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
      if (!Va(U())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      const n = rr(t.sealed), r = await Yn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && b(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new G(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        b(r);
      }
      if (await je(h) !== "none" || (await oe(h)).length || await Pe(h)) throw new Error("Something is kept here already.");
      const a = Date.now() / 1e3;
      await h.set(Fa, String(Math.floor(a)));
      const i = s.lock && typeof s.lock == "object" ? s.lock : null, l = i ? Ry(i.key) : null;
      if (i && (!l || !await ly(h, i.record)))
        throw l && b(l), new Error("The lock didn't come with it.");
      R && b(R), R = l;
      let c = 0;
      const d = [];
      for (const w of Array.isArray(s.kept) ? s.kept.slice(0, 20) : []) {
        const g = kl(JSON.stringify([w?.entry]))[0], v = qa(w?.session);
        if (!g || !v) {
          v && b(v.everydayPrivateKey);
          continue;
        }
        try {
          if (P(v.everydayPrivateKey) !== g.pubkey) continue;
          await Dt(h, v, R, Z(g.pubkey)), d.push(g), c++;
        } finally {
          b(v.everydayPrivateKey), v.connectionVaultRoot && b(v.connectionVaultRoot);
        }
      }
      d.length && await Oe(h, d);
      const y = typeof s.guest == "string" ? await dr(h, bt, s.guest).then(() => !0, () => !1) : !1;
      let f = 0;
      for (const w of Array.isArray(s.grants) ? s.grants.slice(0, 200) : []) {
        const g = wi(w);
        if (g)
          try {
            if (g.site !== bt && !ae(g.site, bt)) continue;
            await ge(h, g, a) && f++;
          } finally {
            b(g.everydayPrivateKey);
          }
      }
      const p = qa(s.active);
      if (p) {
        te(), u.signer = new G(p.everydayPrivateKey.slice()), u.everydayPrivateKey = p.everydayPrivateKey, u.accountId = p.accountId, u.recoveryPublicKey = p.recoveryPublicKey, u.activeCredentialEvent = p.activeCredentialEvent, u.activeRecoveryEvent = p.activeRecoveryEvent, u.connectionVaultRoot = p.connectionVaultRoot ?? null, u.vaultKnown = typeof p.vaultEnabled == "boolean", u.everydayKeyDerived = p.everydayKeyDerived === !0, u.signerOnly = !1;
        const w = P(p.everydayPrivateKey);
        await Re(), d.some((g) => g.pubkey === w) || c++;
      }
      return R && qn(R), Ne(), { accounts: c, guest: y, grants: f, locked: !!i };
    }
    case "signerRestore": {
      const n = t, r = Rp(await j(h, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && V(n.family) && ae(n.site, n.family) ? n.family : null, a = r ?? (s ? await j(h, s, Date.now() / 1e3) : null);
      if (!a || s && a.site !== s) {
        const i = n.family !== void 0 && V(n.family) && ae(n.site, n.family) && Te(n.family) ? n.family : null, l = i ? n.guest === !0 ? await Fw(h, i).catch(() => null) : await X(h, i) : null;
        return l ? (te(), u.signer = new G(l.key), u.everydayPrivateKey = l.key, u.signerOnly = !0, u.app = null, u.site = n.site, await Zn(), u.guest = i, u.remember = !1, u.profile = null, u.relays = [], u.more = await Qi(n.site, u.signer.getPublicKey(), Date.now() / 1e3), { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + dg, signed: [], guest: !0, ...u.more.length ? { more: u.more } : {} }) : { restored: !1 };
      }
      return te(), u.signer = new G(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.signerOnly = !0, u.app = a.permissions ? { site: a.site, permissions: a.permissions } : null, u.site = s ? n.site : a.site, await Zn(), u.family = s, u.memberOf = !s && a.memberOf ? a.memberOf : null, u.device = a.device ?? null, u.deviceGrant = a.deviceGrant ?? null, u.vr = a.vr === !0, u.profile = a.profile ?? null, u.remember = !0, u.grantAt = go(a), u.relays = a.relays ?? [], u.more = s ? [] : a.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...a.deviceGrant ? { deviceGrant: a.deviceGrant, identity: a.deviceGrant.pubkey } : {},
        ...a.vr ? { vr: !0 } : {},
        until: a.until,
        ...a.name ? { name: a.name } : {},
        ...a.profile ? { profile: a.profile } : {},
        signed: a.signed,
        ...a.signedPass ? { signedPass: a.signedPass } : {},
        check: Ma(Date.now() / 1e3, go(a), a.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...u.memberOf ? { memberOf: u.memberOf } : {},
        ...u.more.length ? { more: se(u.more) } : {},
        ...a.permissions ? { permissions: a.permissions, signedSensitive: a.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = A();
      if (!u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, s = Date.now() / 1e3, a = await j(h, u.family && ae(r.site, u.family) ? u.family : r.site, s);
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
      await Et(h, n);
      const r = t.family, s = r && V(r) && ae(n, r) ? await j(h, r, Date.now() / 1e3) : null, a = s && u.everydayPrivateKey && P(s.everydayPrivateKey) === P(u.everydayPrivateKey), i = u.family ?? u.memberOf ?? (a ? r : null);
      i && ae(n, i) && await Et(h, i), await h.delete(Po + n).catch(() => {
      }), await h.delete(vs + n).catch(() => {
      });
      for (const l of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        ds.delete(`${us}${l}:${n}`), await h.delete(`${us}${l}:${n}`).catch(() => {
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
      const r = $e(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const a = t.receipts, i = (Array.isArray(a) ? a.slice(0, Da) : []).filter((l) => !!l && typeof l == "object" && l.kind === 30078 && typeof l.content == "string" && l.content.length <= 8e3 && D(l));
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
      Ga();
      const n = t, r = $e(n.site);
      if (!r) throw new Error("That is not a site.");
      return Ie?.cancel(), Ie = await Ci({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: Ie.code, expires: Ie.expires };
    }
    case "pairPoll": {
      if (!Ie) return { status: "ended" };
      const n = Ie.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      Ie = null;
      const r = n.opened;
      return te(), u.signer = new G(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, await Zn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return Ie?.cancel(), Ie = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !Qn) throw new Error("That isn't offered yet.");
      let r;
      if (n.scanned !== void 0) {
        if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
        if (n.create === !0) throw new Error("An account is made from a typed code only.");
        const c = Ay(n.scanned);
        if (!c) throw new Error("That isn't a BitLogin code.");
        r = { phoneKey: c.phoneKey, secret: c.secret };
      }
      const s = $e(n.site);
      if (!s) throw new Error("That is not a site.");
      let a;
      if (n.account !== void 0) {
        if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
        if (u.signerOnly || u.deviceGrant) throw new Error("That is done at BitLogin's own address.");
        if (!he || n.account !== P(he)) throw new Error("That is not this page's key.");
        if (n.create === !0) throw new Error("That isn't offered with an account made on the phone.");
        a = { key: n.account, page: U() };
      }
      if (n.to === void 0 && !(a && s === U())) throw new Error("That is not a signer's key.");
      if (n.to !== void 0 && (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to))) throw new Error("That is not a signer's key.");
      pe?.cancel();
      const i = n.wants === void 0 ? null : bn(n.wants), l = i && kn(s, i) ? i : void 0;
      return pe = await Ci({ relayUrls: K, site: s, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", ...typeof n.to == "string" ? { to: n.to } : {}, ...n.create === !0 ? { create: !0 } : {}, ...l && typeof n.to == "string" ? { wants: l } : {}, ...a ? { account: a } : {}, ...r ? { qr: r } : {} }), { code: pe.code, expires: pe.expires };
    }
    case "headsetPoll": {
      if (!pe) return { status: "ended" };
      const n = pe.state();
      return n.status === "paired" && (Eo = pe, pe = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.account ? { account: n.account } : {}, ...n.phone ? { phone: n.phone } : {} };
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
      if (!pe || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await pe.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts, docs/site-family.md). The site is
    // the signer page's, which the browser vouches for; only the exact addresses there are answered.
    case "carryReady": {
      const n = String(t.site ?? "");
      if (!Ca.includes(n)) throw fe("address");
      if (u.signer || await X(h, Zt) || await h.get("bitlogin:session:v1") !== void 0 || await j(h, n, Date.now() / 1e3) || await j(h, Zt, Date.now() / 1e3)) throw fe("taken");
      return { to: await Hn(h, Date.now() / 1e3) };
    }
    case "carrySeal": {
      const n = t, r = String(n.site ?? "");
      if (!Sd.includes(r)) throw fe("address");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw fe("box");
      const s = await X(h, Td);
      if (!s) throw fe("none");
      try {
        if (!await Hw(h, Date.now() / 1e3)) throw fe("slow");
        const a = re();
        try {
          const i = new G(a.slice());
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
      const s = Na(n.sealed), a = await Yn(h, Date.now() / 1e3);
      if (!a) throw fe("expired");
      try {
        if (!s) throw fe("box");
        if (u.signer || await X(h, Zt) || await h.get("bitlogin:session:v1") !== void 0 || await j(h, r, Date.now() / 1e3) || await j(h, Zt, Date.now() / 1e3)) throw fe("taken");
        let i;
        try {
          i = JSON.parse(new G(a.slice()).nip44Decrypt(s.senderPublicKey, s.payload)).phrase;
        } catch {
          throw fe("box");
        }
        if (typeof i != "string") throw fe("box");
        return { pubkey: await dr(h, Zt, i).catch(() => Promise.reject(fe("box"))) };
      } finally {
        b(a);
      }
    }
    // BitLogin's own sign-in window, opened by a world whose visitor is its family's guest (2026-12-10, docs/guest-accounts.md
    // G6a): a one-time key for the world's BitLogin frame to seal the guest's phrase to, then the phrase opened and kept
    // as a phone keeps a headset's, for the sign-up here ("fromPaired"). Only at BitLogin's own sign-in addresses.
    case "windowGuestReady": {
      if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
      return { to: await zw(h, Date.now() / 1e3) };
    }
    case "windowGuestOpen": {
      if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
      const n = Na(t.sealed), r = await Xw(h, Date.now() / 1e3);
      if (!r) throw new Error("That took too long. Press it again.");
      try {
        if (!n) throw new Error("The guest account didn't arrive.");
        let s;
        try {
          s = JSON.parse(new G(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload)).phrase;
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
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await X(h, u.guest);
      if (!r || P(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = re();
      try {
        const a = new G(s.slice());
        return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        b(s), b(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = I?.offers.get(String(n.offer ?? ""));
      if (!Qn) throw new Error("That isn't offered yet.");
      if (!I || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || I.picked) throw new Error("Not the number the headset shows.");
      const s = await I.phone.pick(r, n.number);
      if (!s)
        throw I = null, new Error("Not the number the headset shows.");
      return I.picked = { offer: r.id, pubkey: await Ti(h, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return pe?.cancel(), pe = null, {};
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
      const { everydayPrivateKey: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = I?.offers.get(String(r.offer ?? ""));
      if (!I || !s) throw new Error("That headset isn't being paired here.");
      if (!s.to && !s.account && Ga(), s.account && (!s.page || !Ye(s.page))) {
        const { phone: g } = I;
        throw I = null, await g.end(s).catch(() => {
        }), new Error("That isn't BitLogin's own page, so nothing was sent.");
      }
      const a = !u.deviceGrant && u.accountId && u.recoveryPublicKey && u.activeCredentialEvent && u.activeRecoveryEvent;
      if (s.account && !s.to && !a) throw new Error("Sign in to BitLogin on this phone with your password first.");
      if (s.create && (I.picked?.offer !== s.id || I.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = I.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: g } = I;
        throw I = null, await g.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !V(r.family) || !ae(s.site, r.family) || !Te(r.family))) throw new Error("Not that site's family.");
      const l = dt(be(16)), c = re();
      let d = !1;
      const y = r.vr === !0;
      if (y && !Qn) throw new Error("VR way isn't offered yet.");
      const f = Ui && !y ? re() : null;
      let p = null;
      if (f) {
        const g = typeof r.family == "string" ? r.family : null, v = g ? Te(g) : Co(s.site) !== null, m = R ? 86400 : v ? Fy : 7 * 86400;
        p = u.signer.signEvent($y({ device: P(f), origin: g ?? s.site, expires: Math.floor(Date.now() / 1e3) + m, label: s.device }));
      }
      try {
        const g = s.wants && s.to && !f ? { site: s.site, permissions: s.wants } : void 0, v = s.account && s.page && a ? lg(
          {
            everydayPrivateKey: n,
            accountId: u.accountId,
            recoveryPublicKey: u.recoveryPublicKey,
            activeCredentialEvent: u.activeCredentialEvent,
            activeRecoveryEvent: u.activeRecoveryEvent,
            connectionVaultRoot: u.connectionVaultRoot,
            ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
            everydayKeyDerived: u.everydayKeyDerived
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
            ...u.profile ? { profile: u.profile } : {},
            remember: !0,
            ...typeof r.family == "string" ? { family: r.family } : {},
            ...R ? { visitOnly: !0 } : {},
            at: Date.now() / 1e3,
            relays: u.relays,
            device: l,
            ...p ? { deviceGrant: p } : {},
            ...y ? { vr: !0 } : {}
          });
          await I.phone.answer(s, m, v);
        }
      } finally {
        b(c);
      }
      zn = { phone: I.phone, offer: s }, I = null;
      const w = f ? P(f) : null;
      return f && b(f), { device: l, ...w ? { deviceKey: w } : {}, ...s.account ? { account: d } : {} };
    }
    // Way 1 on the phone, after "Sent.": what the headset said of it. true: the world took it; false: it didn't; null:
    // no word within the wait (the headset page closed, or its relays went quiet).
    case "pairOutcome": {
      const n = zn;
      if (!n) return { signedIn: null };
      const r = await n.phone.outcome(n.offer);
      return zn === n && (zn = null), { signedIn: r };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await Kt({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await Kt({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (A(), !u.signerOnly || !u.vr || !u.site) throw new Error(J);
      const n = Ba(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(J);
      return await Hi(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(J);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((w) => typeof w == "string" && /^[0-9a-f]{64}$/u.test(w)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > Iy) throw new Error(J);
      const a = n.getPublicKey(), i = [.../* @__PURE__ */ new Set([...u.relays, ...K, ...W])].slice(0, 12);
      if (i.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const l = q(i);
      let c = [];
      try {
        c = (await l.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((w) => w.events);
      } finally {
        l.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = s.map((w) => c.find((g) => g.id === w && Ly(g, { me: a, site: u.site, family: d })) ?? null);
      if (y.some((w) => !w)) throw new Error(`Only notes you posted through this world can be deleted from here. ${J}`);
      const f = y.map(xy);
      if (r.dry === !0) return { lines: f };
      const p = n.signEvent(Uy(y, r.reason, u.site, Date.now() / 1e3));
      return Kt({ deleted: s.length }).catch(() => 0), { lines: f, event: p };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    // The apps the person signed in to with the widget inside them (TB11.2): for /sites/, on BitLogin's own page. Each
    // with when it was first signed in at, and when it was last taken back, if it was.
    case "signedInList": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = Date.now() / 1e3, a = q([.../* @__PURE__ */ new Set([...z(u.relays), ...K])].slice(0, 12));
      let i;
      try {
        i = (await a.queryQuorum({ kinds: [lt], authors: [r], "#d": [Ot, or], limit: 4 }, 5e3)).outcomes.flatMap((g) => g.events);
      } finally {
        a.closeAll();
      }
      const l = lc(i, r, Ot, s);
      let c = null;
      try {
        c = l ? xo(JSON.parse(n.nip44Decrypt(r, l.content))) : null;
      } catch {
        c = null;
      }
      const d = Fn(i, r, s), y = await To(r, d ? Xn(n, d.content) : null, s), f = await Bi(r), p = y ? Mo(y, f, s) : f, w = (g) => {
        const v = p.sites.find((m) => m.site === g)?.before ?? 0;
        return Math.max(v, p.allBefore);
      };
      return { apps: (c?.apps ?? []).map((g) => ({ ...g, ...w(g.site) >= g.at ? { takenBackAt: w(g.site) } : {} })) };
    }
    case "vrPayments": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = q([.../* @__PURE__ */ new Set([...u.relays, ...K, ...W])].slice(0, 12));
      try {
        const a = await s.queryQuorum({ kinds: [mr], authors: [r], limit: 200 }, 5e3), i = /* @__PURE__ */ new Set(), l = [];
        for (const c of a.outcomes.flatMap((d) => d.events)) {
          if (c.kind !== mr || c.pubkey !== r || i.has(c.id) || !D(c)) continue;
          i.add(c.id);
          let d = null;
          try {
            d = Ed(n.nip44Decrypt(r, c.content));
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
      const n = u.family ?? u.site, r = n ? await j(h, n, Date.now() / 1e3) : null;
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
      const { everydayPrivateKey: n } = A();
      if (u.guest) {
        const y = u.guest;
        if (!u.signerOnly || !u.site || u.app || u.deviceGrant || !co(y) || !ae(u.site, y)) throw new Error(J);
        const f = se(t.more), p = await X(h, y), w = p ? P(p.key) === P(n) : !1;
        if (p && b(p.key), !f.length || !w) throw new Error(J);
        const g = Date.now() / 1e3, v = P(n), m = se([...await Qi(u.site, v, g), ...u.more, ...f]);
        return await h.set(vs + u.site, JSON.stringify({ v: 1, pubkey: v, more: m, until: Rt(g, m) })), u.more = m, { more: m };
      }
      const r = u.family ?? u.memberOf;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant) throw new Error(J);
      if (!co(r) || !ae(u.site, r)) throw new Error(J);
      const s = se(t.more);
      if (!s.length) throw new Error(J);
      const a = Date.now() / 1e3, i = await j(h, r, a);
      if (!i || !i.vr || P(i.everydayPrivateKey) !== P(n)) throw new Error(J);
      const l = await j(h, u.site, a);
      if (l?.permissions || l && P(l.everydayPrivateKey) !== P(n)) throw new Error(J);
      const c = se([...l?.more ?? [], ...u.more, ...s]);
      if (!await ge(
        h,
        {
          site: u.site,
          everydayPrivateKey: n,
          // Never past the family's, and a site let read private messages for seven days at most.
          until: Math.min(i.until, Rt(a, c)),
          ...i.name ? { name: i.name } : {},
          ...u.profile ? { profile: u.profile } : {},
          at: Math.floor(a),
          ...u.relays.length ? { relays: u.relays } : {},
          signed: [],
          more: c,
          memberOf: r,
          ...u.device ? { device: u.device } : {},
          vr: !0
        },
        a
      )) throw new Error(J);
      return u.more = c, Kt({ allowed: s, as: i.name ?? "" }).catch(() => 0), { more: c };
    }
    // Allow in VR for an application's own client (docs/vr-way.md): its set, as its page declared it, at the press on
    // BitLogin's card. As the window writes an application allowed with its family (SF5a): its own grant at its own
    // address, with its set and the family named, the family's grant left as it is. Same key; nothing handed over.
    // Never a guest's, never a set that touches money (VS3a), never one this address may not hold.
    case "vrAllowApp": {
      const { everydayPrivateKey: n } = A(), r = u.family;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant || u.guest) throw new Error(J);
      if (!co(r) || !ae(u.site, r)) throw new Error(J);
      const s = bn(t.permissions);
      if (!s || !kn(u.site, s) || Yd(s)) throw new Error(J);
      const a = Date.now() / 1e3, i = await j(h, r, a);
      if (!i || !i.vr || P(i.everydayPrivateKey) !== P(n)) throw new Error(J);
      const l = await j(h, u.site, a);
      if (l && P(l.everydayPrivateKey) !== P(n)) throw new Error(J);
      if (!await ge(
        h,
        {
          site: u.site,
          everydayPrivateKey: n,
          until: Math.min(i.until, Rt(a)),
          ...i.name ? { name: i.name } : {},
          ...u.profile ? { profile: u.profile } : {},
          at: Math.floor(a),
          ...u.relays.length ? { relays: u.relays } : {},
          signed: [],
          memberOf: r,
          ...u.device ? { device: u.device } : {},
          permissions: s,
          signedSensitive: []
        },
        a
      )) throw new Error(J);
      return Kt({ app: Co(u.site) ?? "", as: i.name ?? "" }).catch(() => 0), { kept: !0 };
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), a = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8));
      let i;
      try {
        i = Ve((await a.queryQuorum({ kinds: [We], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        a.closeAll();
      }
      const l = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), c = q(l);
      try {
        const d = await c.queryQuorum({ kinds: [Wn], authors: [s], "#d": [Ja], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: l.length };
        const y = d.outcomes.flatMap((v) => v.events).filter((v) => v.kind === Wn && v.pubkey === s).sort((v, m) => m.created_at - v.created_at)[0], f = Math.floor(Date.now() / 1e3), p = n.signEvent({ ...Cy(y ? uo(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), g = (await c.publishAll(p, 6e3)).filter((v) => v.result.ok).length;
        return { ok: g >= Math.min(2, l.length), accepted: g, of: l.length };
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
        r = Kl(t, n);
      } finally {
        b(n);
      }
      const s = u.guest, a = s ? await X(h, s).catch(() => null) : null;
      return s && a && P(a.key) === P(r.key) && await ko(h, s), te(), u.signer = new G(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, await Zn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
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
    // The whole account, from a phone (docs/phone-shows-the-code.md W5): opened with this page's one-time key, only for
    // this page's own address, at one of BitLogin's sign-in addresses, and kept as a password sign-in here is. Anyone
    // already signed in here stays so: the account is kept beside them. A device whose lock is shut is not opened
    // past: its PIN opens it first.
    case "accountAccept": {
      if (!Ye(U())) throw new Error("That is done at BitLogin's own address.");
      if (u.signerOnly || u.deviceGrant) throw new Error("That is done at BitLogin's own address.");
      const n = rr(t.sealed);
      if (!he || !n) throw new Error("No sign-in was begun here.");
      const r = he;
      he = null;
      let s;
      try {
        s = new G(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload);
      } catch {
        throw new Error("That sign-in wasn't for this page.");
      } finally {
        b(r);
      }
      const a = ug(s, U()), i = P(a.everydayPrivateKey);
      if (await Pe(h) && !R)
        return b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot), { session: "locked" };
      if (u.signer || await je(h) !== "none") {
        if (u.signer?.getPublicKey() === i)
          return b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot), { session: "here", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
        try {
          await Dt(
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
            R,
            Z(i)
          );
          const l = jo(await oe(h), i, Date.now() / 1e3);
          for (const c of l.dropped) await Ke(h, Z(c));
          await Oe(h, l.list);
        } finally {
          b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot);
        }
        return { session: "beside", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
      }
      return te(), u.signer = new G(a.everydayPrivateKey.slice()), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.activeCredentialEvent, u.activeRecoveryEvent = a.activeRecoveryEvent, u.connectionVaultRoot = a.connectionVaultRoot ?? null, u.vaultKnown = typeof a.vaultEnabled == "boolean", u.everydayKeyDerived = a.everydayKeyDerived === !0, u.signerOnly = !1, await Re(), { session: "kept", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
    }
    // ---- Who someone is, to a world they allowed (§SW16).
    // A full session, at the sign-in address: the person's own profile, asked of relays and believed only as
    // far as its signature goes. It is sealed into the next hand-off. A session that arrived by a hand-off
    // never asks a relay anything: this action is not on its list.
    case "loadProfile": {
      const { signer: n } = A(), r = n.getPublicKey(), s = t.profile !== !1, a = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      if (a.length === 0) return {};
      const i = q(a);
      try {
        const [l, c] = await Promise.all([
          s ? i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          i.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = l ? ui(l.outcomes.flatMap((y) => y.events), r) : null, u.relays = Ve(c.outcomes.flatMap((y) => y.events), r);
        const d = u.profile;
        d && !u.signerOnly && await ha.run("profile", async () => {
          u.signer === n && await Oe(h, _p(await oe(h), r, d));
        });
      } finally {
        i.closeAll();
      }
      return { ...u.profile ? { profile: u.profile } : {}, relays: u.relays };
    }
    // ---- Taking a site back (docs/take-back.md) ----
    // At the sign-in address, with a full session: publish the record that says a site, or every site, is taken
    // back as of now. It carries everything an earlier record said, from the relays and from this browser's own
    // copy, so a record built here can never give a site back.
    case "takeBack": {
      const { signer: n } = A(), r = t, s = n.getPublicKey(), a = Date.now() / 1e3, i = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, l = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8));
      let c;
      try {
        c = Ve((await l.queryQuorum({ kinds: [We], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        l.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...c, ...K])].slice(0, 16), y = q(d);
      try {
        const f = await y.queryQuorum({ kinds: [lt], authors: [s], "#d": [or], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const p = Fn(f.outcomes.flatMap((k) => k.events), s, a), w = p ? Xn(n, p.content) : null, g = await Bi(s), v = kd(Mo(w ?? Io, g, a), i, a), m = n.signEvent({
          kind: lt,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(a), (p?.created_at ?? 0) + 1),
          tags: [["d", or]],
          content: n.nip44Encrypt(s, Lo(v))
        }), E = ie(await y.publishAll(m, 6e3)), S = E >= Math.min(2, d.length);
        return S && await h.set(lu + s, Lo(v)).catch(() => {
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
      const n = t.on === !0, r = t.widget === !0, { signer: s } = A();
      if (!n) return {};
      let a = "", i = "signerCheck", l;
      if (r) {
        if (!gs()) return {};
        a = U(), i = "widgetCheck", l = (z(u.relays).length ? z(u.relays) : K).slice(0, Xt.relays);
      } else {
        if (!u.signerOnly || !u.site || u.deviceGrant) return {};
        a = u.family ?? u.site;
        const g = await j(h, a, Date.now() / 1e3);
        if (!g) return {};
        l = (z(g.relays).length ? z(g.relays) : K).slice(0, Xt.relays);
      }
      const c = s.getPublicKey(), d = u.signer;
      let y = 0, f;
      const p = () => {
        clearTimeout(f), f = setTimeout(async () => {
          if (y = Date.now(), u.signer !== d) return Ro();
          (await ms(i, { site: a, fresh: !0 }).catch(() => ({ state: "ok" }))).state === "ended" && (Ro(), tt({ notify: "taken-back" }));
        }, Math.max(500, y + Xt.checkEverySec * 1e3 - Date.now()));
      }, w = Ad(c, Math.floor(Date.now() / 1e3) - Xt.skewSec);
      gn = { closers: [], wait: () => clearTimeout(f) };
      for (const g of l) {
        const v = new jt(g, { connectTimeoutMs: pa }), m = gn;
        v.subscribeLive(w, (E) => {
          E.kind === lt && E.pubkey === c && p();
        }).then((E) => {
          if (gn !== m) return E.close(), void v.close();
          m.closers.push(() => (E.close(), v.close()));
        }).catch(() => v.close());
      }
      return {};
    }
    case "signerCheck": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, s = Date.now() / 1e3, a = await j(h, r, s);
      if (!a) return { state: "ok" };
      const i = n.getPublicKey(), l = go(a), c = Ma(s, l, a.checkedAt ?? 0), d = t.fresh === !0;
      if (c === "fresh" && !d) return { state: "ok" };
      if (a.deviceGrant) {
        const m = a.deviceGrant.pubkey, E = q([.../* @__PURE__ */ new Set([...z(a.relays), ...K])].slice(0, 12));
        let S;
        try {
          S = await E.queryQuorum({ kinds: [Wn], authors: [m], "#d": [Ja], limit: 2 }, 5e3);
        } finally {
          E.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const k = S.outcomes.flatMap((T) => T.events).filter((T) => uo(T, m).length || T.kind === Wn).sort((T, N) => N.created_at - T.created_at)[0];
        return k && My(uo(k, m), i, l) ? (await Et(h, r), te(), { state: "ended" }) : S.respondedCount === 0 ? { state: c === "overdue" ? "stale" : "ok" } : (await ge(h, { ...a, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const y = await Yi(i, [.../* @__PURE__ */ new Set([...z(a.relays), ...K])].slice(0, 12), d);
      if (!y) return { state: c === "overdue" ? "stale" : "ok" };
      if (u.signer !== n) return { state: "ok" };
      const f = Fn(y.records, i, s), p = f ? Xn(n, f.content) : null, w = await To(i, p, s);
      if (w && Jd(w, r, l, a.device))
        return await Et(h, r), te(), { state: "ended" };
      if (w && a.vr && jd(w, r, l)) {
        u.vr = !1;
        const { vr: m, ...E } = a;
        return await ge(h, { ...E, checkedAt: y.at }, s), { state: "vr-off" };
      }
      if (!Hd({
        asked: y.asked,
        answered: y.answered,
        seenAt: a.seenAt ?? 0,
        newestAt: f ? f.created_at : null,
        readable: p !== null
      })) return { state: c === "overdue" ? "stale" : "ok" };
      const v = Ve(y.lists, i);
      return await ge(
        h,
        {
          ...a,
          checkedAt: y.at,
          seenAt: Math.max(a.seenAt ?? 0, p && f ? f.created_at : 0),
          ...v.length ? { relays: v } : {}
        },
        s
      ), v.length && (u.relays = v), { state: "ok" };
    }
    // The widget inside an application (2026-12-09, docs/take-back.md TB11): its own full session, at the address it is
    // on, checked against the take-back record as a signer's grant is, by TB3's rule and TB5's clocks. Ended, the
    // session is signed out here, as its own Sign out does. Stale (three days with no check that learned anything):
    // said, and the widget asks the person to sign in again.
    case "widgetCheck": {
      const { signer: n } = A();
      if (!gs()) return { state: "ok" };
      const r = U(), s = n.getPublicKey(), a = Date.now() / 1e3;
      let i = gd(await h.get(rn(s)).catch(() => {
      }));
      i || (i = { at: vd, checkedAt: Math.floor(a) - Xt.checkEverySec, seenAt: 0 }, await h.set(rn(s), Do(i)).catch(() => {
      }));
      const l = md(a, i), c = t.fresh === !0;
      if (l === "fresh" && !c) return { state: "ok" };
      const d = await Yi(s, [.../* @__PURE__ */ new Set([...z(u.relays), ...K])].slice(0, 12), c);
      if (u.signer !== n || !d) return { state: "ok" };
      const y = Fn(d.records, s, a), f = y ? Xn(n, y.content) : null, p = await To(s, f, a), w = bd({ site: r, check: i, due: l, round: d, known: p, newestAt: y ? y.created_at : null, readable: f !== null });
      return w.state !== "ok" ? (await h.delete(rn(s)).catch(() => {
      }), await ms("logout", {}), { state: w.state }) : (w.check && await h.set(rn(s), Do(w.check)).catch(() => {
      }), { state: "ok" });
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = A();
      if (!u.signerOnly || !Wd(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = Ep({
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
      const { signer: n, everydayPrivateKey: r, site: s } = we(), a = t, i = yt(r, n.getPublicKey());
      try {
        const l = pd({ conversationKey: i, world: s, slot: a.slot, data: a.data, nowSeconds: Date.now() / 1e3 });
        if (!l || !await ye("save", s, wd)) throw new Error("refused");
        return n.signEvent(l);
      } finally {
        b(i);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = we(), a = yt(r, n.getPublicKey());
      try {
        const i = hd(a, s, t.slot);
        if (!i) throw new Error("refused");
        return { d: i };
      } finally {
        b(a);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = we(), a = t.event;
      if (!D(a)) throw new Error("refused");
      const i = yt(r, n.getPublicKey());
      try {
        const l = fd(a, { conversationKey: i, pubkey: n.getPublicKey(), world: s });
        if (!l) throw new Error("refused");
        return l;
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
      const { signer: n, site: r } = we();
      if (!u.more.includes("follows")) throw new Error("refused");
      const s = t, a = n.getPublicKey(), i = s.list === null ? null : Oa(s.list, a);
      if (s.list !== null && !i) throw new Error("refused");
      const l = mg + a;
      let c = 0;
      try {
        const g = Number(await h.get(l));
        Number.isSafeInteger(g) && g > 0 && (c = g);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...z(u.relays), ...W, ...K])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const g = q(d);
        try {
          const v = await g.queryQuorum({ kinds: [zt], authors: [a], limit: 2 }, 3500);
          y = v.respondedCount;
          for (const m of v.outcomes.flatMap((E) => E.events))
            m.created_at > f && Oa(m, a) && (f = m.created_at);
        } catch {
        } finally {
          g.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (c = Math.max(c, f), c && await h.set(l, String(c)).catch(() => {
      }), !dd(i, { answered: y, newestAt: f })) throw new Error("refused");
      const p = yd({ list: i, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: a, nowSeconds: Date.now() / 1e3, seen: c });
      if (!p || !await ye("follow", r, qd)) throw new Error("refused");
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
      const { signer: n, site: r } = we(), s = () => u.signer === n && (!!u.guest || u.more.includes("items"));
      if (!s()) throw new Error("refused");
      const a = t, i = (F) => ({ why: F }), l = od(a.item);
      if (!l) return i("item");
      const [, c, d] = l.split(":");
      if (!await ye("bag-look", r, Gd, !1)) return i("slow");
      const y = n.getPublicKey(), f = z(u.relays), p = [.../* @__PURE__ */ new Set([...f, ...W, ...K])].slice(0, 12);
      if (p.length === 0) return i("unread");
      const w = (Array.isArray(a.hints) ? a.hints : []).filter((F) => typeof F == "string" && F.length <= ao.hintChars), g = Ae(U()), v = [.../* @__PURE__ */ new Set([...z(w, ao.hints), ...g ? w.filter((F) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(F)) : []])].filter((F) => !p.includes(F)).slice(0, ao.hints);
      let m = null, E = !1, S = null;
      const k = q(p), T = v.length ? q(v) : null;
      try {
        const [F, Se, _e] = await Promise.all([
          k.queryQuorum({ kinds: [ad], authors: [y], "#d": [sd], limit: 2 }, 4e3),
          k.queryQuorum({ kinds: [Aa], authors: [c], "#d": [d], limit: 2 }, 4e3),
          T ? T.queryQuorum({ kinds: [Aa], authors: [c], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        E = id(F.outcomes, f), m = Ra(F.outcomes.flatMap((de) => de.events), y), S = cd([...Se.outcomes, ..._e?.outcomes ?? []].flatMap((de) => de.events), l);
      } catch {
      } finally {
        k.closeAll(), T?.closeAll();
      }
      if (!s()) throw new Error("refused");
      if (!E) return i("unread");
      if (!S || u.guest && Vd(S)) return i("item");
      const N = bg + y;
      let M = null;
      try {
        M = JSON.parse(await h.get(N) ?? "null");
      } catch {
      }
      const L = Ra([m, M, a.bag], y);
      L && L !== ld(M, y) && await h.set(N, JSON.stringify(L)).catch(() => {
      });
      const $ = ud(L, l, Date.now() / 1e3);
      if (!$) return i("item");
      if ("had" in $) return { event: L, had: !0 };
      if ("full" in $) return i("full");
      const C = kg + r;
      let x = Ta(null, Date.now());
      try {
        x = Ta(JSON.parse(await h.get(C) ?? "[]"), Date.now());
      } catch {
      }
      if (!x.ok || !await ye("bag-add", r, Fd)) return i("slow");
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
      const { signer: n, site: r } = we(), s = t, a = rd({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!a || !await ye("score", r, Bd)) throw new Error("refused");
      return n.signEvent(a);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = we(), s = t, a = nd({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!a || !await ye("achieve", r, $d)) throw new Error("refused");
      return n.signEvent(a);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = we();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = t, a = td(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!a || !await ye("seal", r, Ud)) throw new Error("refused");
      return a;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = we();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await ye("unwrap", r, xd, !1)) throw new Error("refused");
      const s = ed(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = we();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = Zu(t.relays, Date.now() / 1e3);
      if (!s || !await ye("reach", r, Ld)) throw new Error("refused");
      return n.signEvent(s);
    }
    // A relay that asked Messages to sign in (docs/message-relay-sign-in.md MR1): for a world given Messages, never a
    // guest, built whole here, the relay exactly as asked, and counted.
    case "messagesAuth": {
      const { signer: n, site: r } = we();
      if (!u.more.includes("messages") || u.guest) throw new Error("refused");
      const s = Xu(t, Date.now() / 1e3);
      if (!s || !await ye("messages-auth", r, Id)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- Your sessions relay (docs/sessions-relay.md). For a world served from the relay's own address only: the
    // setting is the account's, read from the vault relays (again before each sign-in), and an application's set is
    // refused, as requireWorld refuses it.
    case "sessionsAuth":
    case "sessionsSeal":
    case "sessionsOpen": {
      const { signer: n, site: r } = we(), s = await Eg(n, e === "sessionsAuth");
      if (!s.on || jp(s.relay) !== r) throw new Error("refused");
      if (e === "sessionsAuth") {
        const a = Yp(s.relay, t, Date.now() / 1e3);
        if (!a || !await ye("sessions-auth", r, Fp)) throw new Error("refused");
        return n.signEvent(a);
      }
      if (e === "sessionsSeal") {
        const a = t, i = Xp(n, ys, { to: a.to, text: a.text, ...a.replyTo !== void 0 ? { replyTo: a.replyTo } : {}, nowSeconds: Date.now() / 1e3 });
        if (!i || !await ye("sessions-seal", r, qp)) throw new Error("refused");
        return i;
      }
      if (!await ye("sessions-open", r, Wp, !1)) throw new Error("refused");
      return Zp(n, ys, t.event);
    }
    case "sessionsRelayLoad":
    case "sessionsRelaySave": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is set on BitLogin's own page.");
      qe();
      const r = cn([...K].slice(0, 8));
      try {
        const s = { signer: n, store: h, relays: r };
        return e === "sessionsRelayLoad" ? await Cl(s) : await tw(s, t ?? {});
      } finally {
        r.closeAll();
      }
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = A(), r = _o(), s = t, a = n.getPublicKey(), i = r.permissions.sign.some((l) => Qu.includes(l));
      if (!zu(r.permissions, a, s.peerPublicKey) && !(i && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = A(), r = _o(), s = t;
      if (!Yu(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = A(), r = _o(), s = t.event;
      if (!D(s)) throw new Error("refused");
      const a = Hu(r.permissions, n.getPublicKey(), s), i = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const l of a)
        try {
          return { text: i ? n.nip04Decrypt(l, s.content) : n.nip44Decrypt(l, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = bf(t.uri), s = new Xa({
        clientSecretKey: re(),
        pointer: r,
        onAuthUrl: Ji
      });
      try {
        await s.connect();
        const a = await s.getUserPublicKey();
        return ji(s, a), tr(), { userPubkey: a };
      } catch (a) {
        throw s.close(), a;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = K.slice(0, 2);
      tr();
      const s = re(), a = dt(be(16));
      return Ue = { clientSecretKey: s, relayUrls: r, secret: a, abort: new AbortController() }, { uri: kf({
        clientPubkey: P(s),
        relayUrls: r,
        secret: a,
        name: n.appName?.trim() || "BitLogin",
        perms: ["sign_event", "nip44_encrypt", "nip44_decrypt", "nip04_encrypt", "nip04_decrypt"]
      }) };
    }
    case "nip46NostrconnectAwait": {
      const n = Ue;
      if (!n) throw new Error("No signer-connection attempt is in progress.");
      let r;
      try {
        ({ signerPubkey: r } = await Sf({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (a) {
        throw Ue === n && tr(), a;
      }
      if (Ue !== n) throw new Error("This signer-connection attempt was superseded.");
      Ue = null;
      const s = new Xa({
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
      return nn().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await nn().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await nn().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await nn().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await nn().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = ft;
      return ft = null, tr(), n && fu(n.client), {};
    }
    case "configure": {
      const n = t;
      return cs = !!n.vaultRelayUrls?.length, ls = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (K = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (W = n.discoveryRelayUrls), n.deviceKeys === !0 && Ae(U()) && (Ui = !0), n.vrWay === !0 && Ae(U()) && (Qn = !0), n.ownPage === !0 && Ae(U()) && (pu = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < uu && Ae(U()) && (du = n.keepOnlyMs), $i(cr(await Sc(h))), (!cs || !ls) && df(h).then($i, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && V(n.fromGuest) && Te(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await X(h, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const a = n.fromPaired === !0 && !n.importKey && !r ? await Ww(h, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !a) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const i = n.importKey ? await Kh({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: K }) : await Xc({ loginName: n.loginName, password: n.password, vaultRelayUrls: K, ...s ? { recoveryPhrase: s.phrase } : a ? { recoveryPhrase: a } : {} });
      if (a && await Jw(h), r) {
        const l = Date.now() / 1e3;
        await ge(h, { site: r, everydayPrivateKey: i.everydayPrivateKey, until: Rt(l), at: Math.floor(l), signed: [] }, l), await ko(h, r);
      }
      return te(), u.signer = new G(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.accountId = i.accountId, u.recoveryPublicKey = i.recoveryPublicKey, u.activeCredentialEvent = i.credentialEvent, u.activeRecoveryEvent = i.recoveryEvent, u.everydayKeyDerived = i.everydayKeyDerived, fs(i.connectionVaultRoot, i.vaultSudoKey), await Re(), await ws(), {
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
      const r = Zc(t.nsecOrHex), s = P(r), a = { everydayPublicKey: s, npub: yn(s) };
      return r.fill(0), a;
    }
    case "login": {
      const n = t, r = await Ah({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: K,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return te(), u.signer = new G(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, fs(r.connectionVaultRoot, r.vaultSudoKey), await Re(), await ws(), !r.rollbackWarning && !r.relayDisagreementWarning && ti({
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
      const n = t, r = await Rh({
        phrase: n.phrase,
        vaultRelayUrls: K,
        discoveryRelayUrls: W,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return Fi(r);
    }
    case "previewPhraseRebuild": {
      const r = await Th({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: W });
      return { ...r, npub: yn(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await Oh({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: W });
      return Fi(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await Nh({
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
      const n = t, r = await Ch({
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
      return ah({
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
      const { signer: n } = A();
      return { publicKey: n.getPublicKey() };
    }
    case "signEvent": {
      const { signer: n } = A(), r = t;
      if (u.signerOnly) {
        if (u.app) {
          const a = Cd(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!a) throw new Error("refused");
          return n.signEvent(a);
        }
        if (u.guest) {
          const a = u.site ? Dd(r, u.site, Date.now() / 1e3) : null;
          if (!a) throw new Error("refused");
          return n.signEvent(a);
        }
        const s = u.vr && u.site ? Ba(r, u.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await Hi(s);
          const a = n.signEvent(s);
          return Kt({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), a;
        }
        if (Md(r.kind) !== "ordinary") throw new Error("refused");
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
      return { nsec: ju(n), npub: yn(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (A(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return Xd({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: K,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return ti({
        relayUrls: K,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Eh({
        relayUrls: K,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "getSessionStatus":
      return xe() ? { unlocked: !1, signerOnly: !1 } : { unlocked: !!u.signer, everydayPublicKey: u.signer?.getPublicKey(), signerOnly: u.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession":
      return !R && await je(h) === "locked" ? { restored: !1, locked: !0 } : er();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "", r = ur(await oe(h), n);
      return n && await Ke(h, Z(n)), r.length > 0 && n ? (await Oe(h, r), te(), await Ke(h), await en(h), {}) : (Ne(), await ir(h), await hs(), await ci(h), await en(h), {});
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
      if (!r.some((a) => a.pubkey === n)) return { restored: !1 };
      if (!R && await je(h, Z(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await er(Z(n));
      return !s.restored || s.everydayPublicKey !== n ? (te(), await Ke(h, Z(n)), await Oe(h, ur(r, n)), await Ke(h), await en(h), { restored: !1 }) : (await Re(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return te(), await Ke(h), await en(h), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await Ke(h, Z(n)), await Oe(h, ur(await oe(h), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = A();
      return { token: gw(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      let a = u.relays;
      if (a.length === 0 && s.length) {
        const l = q(s);
        try {
          a = Ve((await l.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events), r), a.length && (u.relays = a);
        } catch {
          a = [];
        } finally {
          l.closeAll();
        }
      }
      const i = cn([.../* @__PURE__ */ new Set([...a, ...K, ...e.startsWith("blossom") ? W : []])].slice(0, 16));
      try {
        const l = { signer: n, store: h, relays: i };
        if (e === "driveLoad") return await pw(l);
        if (e === "driveSave") return await ww(l, t);
        const c = async () => {
          const m = await i.queryQuorum({ kinds: [sn], authors: [r], limit: 2 }, 4e3);
          if (m.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const E = m.outcomes.flatMap((S) => S.events).filter((S) => S.kind === sn && S.pubkey === r && D(S)).sort((S, k) => k.created_at - S.created_at)[0];
          return E ? Vl(E) : [];
        };
        if (e === "blossomSetServers") {
          const m = [...new Set((t.servers ?? []).map(Ns).filter(Boolean))].slice(0, Os.servers);
          if (m.length === 0) throw new Error("Name at least one file server, by its https address.");
          const E = n.signEvent({ kind: sn, created_at: Math.floor(Date.now() / 1e3), tags: m.map((S) => ["server", S]), content: "" });
          if (ie(await i.publishAll(E, 6e3)) < Math.min(2, i.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: m };
        }
        if (t.ranked !== !0) return { mine: await c(), ranked: [] };
        const d = Pt(i.relayUrls), [y, f, p] = await Promise.all([
          c(),
          d.queryQuorum({ kinds: [sn], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [zt], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), w = p.outcomes.flatMap((m) => m.events).filter((m) => m.pubkey === r && m.kind === zt && D(m)).sort((m, E) => E.created_at - m.created_at)[0], g = new Set((w?.tags ?? []).filter((m) => m[0] === "p" && typeof m[1] == "string").map((m) => m[1])), v = new Map(f.outcomes.flatMap((m) => m.events).filter((m) => m.pubkey !== r && D(m)).map((m) => [m.id, m]));
        return { mine: y, ranked: vw([...v.values()], g) };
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
      A(), qe();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...W, ...K])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const s = Pt(r);
      try {
        const a = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), i = a.outcomes.flatMap((c) => c.events), l = i.filter((c) => c.kind === 0 && c.pubkey === n && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { name: ui(i, n)?.name ?? "", address: l ? Ju(l.content, { local: Ae(U()) }) : "", answered: a.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      A(), qe();
      const n = t, r = rc(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = Ae(U()), a = (Array.isArray(n.relays) ? n.relays : []).filter((c) => typeof c == "string" && c.length <= 200 && (/^wss:\/\//u.test(c) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(c))).slice(0, 6), i = [.../* @__PURE__ */ new Set([...a, ...u.relays, ...W])].slice(0, 12);
      if (i.length === 0) return { event: null, answered: !1 };
      const l = Pt(i);
      try {
        const c = await l.queryQuorum({ kinds: [30078], authors: [Ka(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: c.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === Ka(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && D(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: c.respondedCount > 0 };
      } finally {
        l.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = A();
      qe();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const a = Pa.some((y) => y.endpoint === s.origin) || Ae(U()) && Ae(s.origin);
      if (typeof r.url != "string" || r.url.length > 1e3 || s.toString() !== r.url || s.username || s.password || !a) throw new Error("That is not a service BitLogin buys from.");
      if (r.method !== "GET" && r.method !== "POST") throw new Error("That is not something a selling service is asked.");
      const i = typeof r.payload == "string" && /^[0-9a-f]{64}$/u.test(r.payload) ? r.payload : "";
      if (r.method === "POST" && !i) throw new Error("A permission note names what is sent with it.");
      const l = n.signEvent({ kind: 27235, created_at: Math.floor(Date.now() / 1e3), tags: [["u", r.url], ["method", r.method], ["bitunlock:nonce", crypto.randomUUID()], ...i ? [["payload", i]] : []], content: "" }), c = new TextEncoder().encode(JSON.stringify(l));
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
      qe();
      const r = t;
      if (!Sa(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), a = q([.../* @__PURE__ */ new Set([...u.relays, ...K, ...W])].slice(0, 12));
      try {
        const i = await a.queryQuorum({ kinds: [30078], authors: [s], "#d": [_a(r.scope, r.subject)], limit: 4 }, 5e3), l = i.outcomes.flatMap((f) => f.events), c = _a(r.scope, r.subject), d = Wu(l, { scope: r.scope, subject: r.subject, root: [s] }), y = l.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((p) => p[0] === "d" && p[1] === c) && f.created_at <= Date.now() / 1e3 + 600).sort((f, p) => p.created_at - f.created_at || (f.id < p.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = A();
      qe();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, a = r.scope === "user-allow" || r.scope === "user-deny" ? qu({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!a || !Sa(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(a) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = A();
      qe();
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      let a = u.relays;
      if (a.length === 0 && s.length) {
        const c = Pt(s);
        try {
          a = Ve((await c.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), a.length && (u.relays = a);
        } catch {
          a = [];
        } finally {
          c.closeAll();
        }
      }
      const i = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), l = e === "receiptsLoad" || e === "receiptsKeep" ? Pt(i) : cn(i);
      try {
        const c = { signer: n, store: h, relays: l };
        return e === "paySettingsLoad" ? await cw(c) : e === "paySettingsSave" ? await lw(c, t) : e === "receiptsLoad" ? await aw(c) : await iw(c, t.receipts);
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
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...W, ...K])].slice(0, 10);
      if (s.length === 0) return { event: null, answered: !1 };
      const a = q(s);
      try {
        const i = await a.queryQuorum({ kinds: [Ea], authors: [r], "#d": [Fu], limit: 2 }, 3500);
        return { event: i.outcomes.flatMap((c) => c.events).filter((c) => c.kind === Ea && c.pubkey === r && D(c)).sort((c, d) => d.created_at - c.created_at)[0] ?? null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    case "lookSave": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || typeof r.content != "string" || typeof r.kind != "number" || typeof r.created_at != "number") throw new Error("refused");
      const s = { kind: r.kind, tags: r.tags, content: r.content, created_at: Math.floor(r.created_at) };
      if (!Vu(s) || Math.abs(s.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      const a = n.signEvent(s), i = n.getPublicKey();
      let l = [];
      const c = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8));
      try {
        l = Ve((await c.queryQuorum({ kinds: [We], authors: [i], limit: 2 }, 4e3)).outcomes.flatMap((y) => y.events), i);
      } finally {
        c.closeAll();
      }
      const d = q([.../* @__PURE__ */ new Set([...l, ...u.relays, ...K])].slice(0, 16));
      try {
        return { event: a, accepted: ie(await d.publishAll(a, 6e3)) };
      } finally {
        d.closeAll();
      }
    }
    case "profileContent": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...W, ...K])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const a = q(s);
      try {
        const i = await a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), l = i.outcomes.flatMap((c) => c.events).filter((c) => c.kind === 0 && c.pubkey === r && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { content: l ? l.content : null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const a = Pt(s);
      try {
        const [i, l] = await Promise.all([
          a.queryQuorum({ kinds: [Dl], "#k": [Ml], limit: 500 }, 5e3),
          a.queryQuorum({ kinds: [zt], authors: [r], limit: 2 }, 4e3)
        ]), c = l.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === zt && D(f)).sort((f, p) => p.created_at - f.created_at)[0], d = new Set((c?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(i.outcomes.flatMap((f) => f.events).filter((f) => D(f)).map((f) => [f.id, f]));
        return { mints: ow([...y.values()], d) };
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
      if ((!u.signer || xe()) && Me) throw Gi();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: h, seed: () => ki(r), lock: Rn() }, a = t;
      return e === "ecashRepin" ? await Rw(s, a.keysetId, a.keyset) : e === "ecashLaneGet" ? { state: await _w(s, a.keysetId) } : e === "ecashDraw" ? { state: await Nw(s, a.keysetId, a.lane) } : e === "ecashReserve" ? await Cw(s, a.keysetId, a.amounts, a.keyset) : e === "ecashForward" ? { state: await Dw(s, a.keysetId, a.next) } : { output: await Mw(s, a.keysetId, a.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!u.signer || xe()) && Me) throw Gi();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: h, seed: () => ki(r), lock: Rn() }, a = t;
      return e === "ecashBlinded" ? { blinded: await Pw(s, a.keysetId, a.from, a.count) } : { proofs: (await Kw(s, a.keysetId, a.keyset, a.found)).map((i) => ({ id: i.id, amount: Number(i.amount), secret: i.secret, C: i.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (u.signer && !xe() || Me) return { keep: !0 };
      if (!u.signer && fr && Wo(await h.get(Kn).catch(() => {
      }))?.pubkey === fr) {
        const n = await er();
        if (n.restored && n.everydayPublicKey === fr) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = A();
      e === "receiptsPeek" && qe();
      const r = { signer: n, store: h };
      return e === "ecashPeek" ? await xw(r) : e === "drivePeek" ? await hw(r) : await sw(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!u.signer || xe()) && Me && e === "ecashRoll") return gg(t);
      const { signer: n } = A(), r = n.getPublicKey(), s = q([.../* @__PURE__ */ new Set([...W, ...K])].slice(0, 8)), a = s.queryQuorum({ kinds: [We], authors: [r], limit: 2 }, 4e3).then((d) => Ve(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => s.closeAll());
      let i = u.relays;
      if (i.length === 0) i = await a;
      else {
        const d = await Promise.race([a, new Promise((y) => setTimeout(() => y([]), yg))]);
        d.length && (i = d);
      }
      const l = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), c = cn(l);
      try {
        const d = { signer: n, store: h, relays: c };
        if (e === "ecashLoad") return await Uw(d);
        if (e === "ecashSetMints") return await $w({ ...d, newKey: () => dt(re()) }, t.mints);
        if (e === "ecashKeepTrial") return await Bw(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await ru(d, y, () => tt({ notify: "ecash-sealed", id: o }));
      } finally {
        c.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: ps().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: a, quorumMet: i } = await pr();
      return { connections: n.map(tn), rollbackWarnings: r, unreadable: s, truncated: a, quorumMet: i };
    }
    case "vaultSaveNwc": {
      const n = t, r = Ko(n.site), s = ps(), a = si(n.uri), i = n.label.trim().slice(0, 120) || "Wallet connection", { record: l, event: c } = await s.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: i,
        credential: a,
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
      return tn(y);
    }
    case "vaultFindForOrigin": {
      const n = Ko(t.site), { connections: r } = await pr(), s = r.find(
        (a) => a.record.connection_type === "nwc" && a.record.state === "active" && a.record.application_binding.origin === n
      );
      return { connection: s ? tn(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = Ko(n.site), { connection: s } = await Ao(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const a = s.record.application_binding.origin;
      if (a !== null && a !== r)
        throw new Error("That connection belongs to a different site.");
      const i = s.record.credential;
      return dl(i), { uri: qh(i) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await Ao(n.connectionId), a = n.origin === null ? null : U(), { record: i, event: l } = await r.updateConnection(s, {
        application_binding: { origin: a, app_pubkey: null }
      });
      if (!(await r.publish({
        event: l,
        connectionId: i.connection_id,
        relayUrls: K,
        store: h
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(l);
      return tn(d);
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
        const c = r.buildDeletionRequest(s.event.id), d = new B(K);
        await d.publishAll(c), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = U(), s = si(n.uri), { connections: a } = await pr(), i = a.find(
        (l) => l.record.connection_type === "nwc" && Wh(l.record.credential, s)
      );
      return i ? i.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: tn(i) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const Pg = /* @__PURE__ */ new Set([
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
ry((e) => {
  const t = e.data;
  if (!t || typeof t != "object" || typeof t.id != "string") return;
  if (typeof t.action != "string" || !Pg.has(t.action)) {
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
  (ig(n) ? (a) => a() : (a) => ha.run(cg(n), a))(() => ms(n, r, o)).then(
    (a) => {
      tt({ id: o, ok: !0, result: a });
    },
    (a) => {
      tt(og(o, a));
    }
  );
});
