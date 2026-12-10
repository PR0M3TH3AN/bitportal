import "./bitlogin-shared-zfPpCngK.js";
import { a as pe, b as Vl, c as Oa, d as Na } from "./bitlogin-shared-PTIqjWaJ.js";
import { aS as P, aT as we, aU as Pn, aV as si, aH as at, z as D, aW as Qe, aX as ct, aY as cs, aZ as So, a_ as ql, a$ as Wl, b0 as Jl, b1 as jl, b2 as Xr, b3 as ii, b4 as Ca, b5 as Hl, b6 as Yl, b7 as Ql, b8 as Ln, b9 as ls, aF as ge, ba as zl, bb as Xl, bc as en, bd as tn, be as nn, bf as Ge, bg as Fe, bh as Ma, bi as Da, bj as un, bk as us, bl as ur, bm as ds, bn as Rr, bo as dr, bp as Zl, aG as $t, V as yt, bq as Tr, aI as ft, aJ as z, aK as ce, br as ys, bs as eu, bt as Po, aC as dn, w as yn, ai as rn, ac as ai, M as x, bu as te, az as yr, bv as Y, x as fn, W as hn, O as ke, Q as Ko, J as ne, bw as tu, bx as re, f as Tt, g as fs, P as Ia, c as La, by as xa, bz as Ua, $ as nu, _ as $a, a0 as ci, a1 as ru, bA as pn, bB as ot, bC as Pt, bD as hs, bE as ou, bF as su, bG as Ba, bH as fr, bI as iu, bJ as au, bK as cu, bL as lu, bM as Fa, bN as uu, bO as du, bP as $e, bQ as xe, bR as Wt, C as yu, bS as fu, bT as li, bU as hu, bV as ui, bW as di, aR as pu, U as yi, y as ve, s as fi, bX as wu, bY as gu, bZ as vu, b_ as mu, b$ as bu, c0 as ku, c1 as Eu, c2 as _u, c3 as Su, c4 as Pu, c5 as Ku, c6 as Au, c7 as Zr, c8 as Ru, c9 as Tu, ca as hi, cb as Ou, cc as pi, cd as Nu, ce as Cu, cf as Mu, cg as wi, ch as gi, ci as Du, cj as Iu, ck as Lu, cl as xu, cm as Uu, cn as $u, co as Bu, cp as zt, cq as Fu, cr as Jt, cs as Ao, ct as Gu, cu as xn, cv as Vu, cw as st, cx as zn, cy as qu, cz as Ro, cA as To, cB as Oo, cC as Wu, cD as Kt, cE as Ga, cF as No, ag as vi, cG as Ju, cH as jt, af as ju, cI as mi, cJ as bi, aL as Va, ab as Hu, cK as Yu, cL as qa, cM as Qu, cN as ki, cO as zu, cP as Ei, cQ as Xu, cR as Zu, cS as _i, cT as Si, cU as Pi, cV as eo, cW as ed, cX as td, ap as nd, aq as rd, am as Ki, aB as od, cY as sd, cZ as id, c_ as ad, c$ as cd, d0 as ld, d1 as ud, d2 as dd, d3 as yd, d4 as fd, ao as hd, d5 as pd, d6 as wd, d7 as gd, ax as to, ah as vd } from "./bitlogin-shared-CsT30SkX.js";
import { K as md, a as bd, b as ie, D as Wa, c as Xn, d as hr, e as wn, f as ps, S as Or, g as Nr, h as Bt, j as Kn, n as Cr, k as kd } from "./bitlogin-shared-Bkgdy__2.js";
import { n as Ed, a as _d, B as Sd, d as Pd } from "./bitlogin-shared-CXbqrlGD.js";
import { f as Kd, b as Ad, w as Rd, t as He, k as Td, r as be, a as Od, c as Zn, d as Nd, e as er, g as Cd, h as Un, s as Ue, o as Md, i as Dd, j as no, l as Id, m as Ld, n as xd } from "./bitlogin-shared-D6r-Vt12.js";
import { t as Ai, b as Ri, l as Ud, s as Ti, c as gt, m as $d, d as Oi, e as Bd } from "./bitlogin-shared-C5A1keQZ.js";
import { a as Fd, c as Ja, D as Ni, b as $n, e as Gd, r as ro, V as G, F as Vd, i as qd, f as Wd, g as Jd, h as jd, j as Hd, l as Yd, p as Qd, m as zd, n as Xd, o as Zd } from "./bitlogin-shared-DQXw3y2z.js";
import { v as ja, h as ey, f as ty } from "./bitlogin-shared-D8P5ARUb.js";
import { a as ws, D as gs, b as vs } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as ny, pointFromHex as oo, OutputData as ry, Amount as Ci, deriveKeysetId as Mi, deriveBlindingFactor as oy, deriveSecret as sy, blindMessage as iy, createSecretAndBlindingFactorDeriver as ay } from "./bitlogin-shared-BooorIKj.js";
import { e as Ha, n as Co, f as cy, m as ly, g as uy, h as Ya, i as Mo, j as Ve, k as dy, P as yy, l as fy, A as Do, C as hy, r as py, o as Di } from "./bitlogin-shared-CZB8sVaI.js";
function Qa(e) {
  const t = P(e.privateKey);
  return we({
    pubkey: t,
    created_at: e.createdAt,
    kind: md,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function wy() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const pr = 1e3, gy = 262144;
function vy(e) {
  const t = Math.min(e.limit ?? pr, pr);
  return Math.max(50, t * 3);
}
const my = 2048, by = 1e4, ky = 100;
function Ey(e, t) {
  if (e.size >= my) {
    const s = e.values().next().value;
    s !== void 0 && e.delete(s);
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
  constructor(t, s = {}) {
    if (!Pn(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = s.authPrivateKey, this.connectTimeoutMs = s.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, s) => {
      const n = wy(), r = new n(this.url);
      this.ws = r;
      const o = setTimeout(() => {
        s(new Error(`Timed out connecting to relay ${this.url}`));
      }, this.connectTimeoutMs);
      r.addEventListener("open", () => {
        clearTimeout(o);
        for (const [i, a] of this.subs)
          r.send(JSON.stringify(["REQ", i, a.filter]));
        t();
      }), r.addEventListener("error", () => {
        clearTimeout(o), s(new Error(`WebSocket error connecting to relay ${this.url}`));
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
    if (t.length > gy)
      return;
    let s;
    try {
      s = JSON.parse(t);
    } catch {
      return;
    }
    if (!Array.isArray(s) || typeof s[0] != "string")
      return;
    const [n, ...r] = s;
    if (n === "EVENT") {
      const [o, i] = r;
      if (typeof o != "string")
        return;
      const a = this.subs.get(o);
      if (!a)
        return;
      const l = i?.id;
      if (typeof l != "string" || a.seenIds.has(l))
        return;
      if (a.onEvent) {
        const y = Date.now();
        if (y - a.liveWindowStart >= by && (a.liveWindowStart = y, a.liveVerifies = 0), a.liveVerifies >= ky)
          return;
        a.liveVerifies++;
        const f = si.check(i);
        if (!f || !Ii(f, a.filter))
          return;
        Ey(a.seenIds, f.id), a.onEvent(f);
        return;
      }
      const c = Math.min(a.filter.limit ?? pr, pr);
      if (a.events.length >= c || a.verifyBudget <= 0)
        return;
      a.verifyBudget--;
      const d = si.check(i);
      if (!d || !Ii(d, a.filter))
        return;
      a.seenIds.add(d.id), a.events.push(d);
      return;
    }
    if (n === "EOSE") {
      const [o] = r;
      if (typeof o != "string")
        return;
      this.subs.get(o)?.onEose();
      return;
    }
    if (n === "OK") {
      const [o, i, a] = r;
      if (typeof o != "string" || typeof i != "boolean" || a !== void 0 && typeof a != "string")
        return;
      this.pendingPublishes.get(o)?.({ ok: i, message: a ?? "" }), this.pendingPublishes.delete(o);
      return;
    }
    if (n === "AUTH") {
      const [o] = r;
      if (typeof o != "string")
        return;
      this.respondToAuthChallenge(o);
      return;
    }
  }
  async respondToAuthChallenge(t) {
    if (!this.authPrivateKey)
      return;
    const s = P(this.authPrivateKey), n = we({
      pubkey: s,
      created_at: Math.floor(Date.now() / 1e3),
      kind: bd,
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
  async publish(t, s = 8e3) {
    return await this.connect(), new Promise((n) => {
      const r = setTimeout(() => {
        this.pendingPublishes.delete(t.id), n({ ok: !1, message: "timeout: no OK received from relay" });
      }, s);
      this.pendingPublishes.set(t.id, (o) => {
        clearTimeout(r), n(o);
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
  async subscribeLive(t, s) {
    await this.connect();
    const n = at(pe(8));
    return this.subs.set(n, {
      events: [],
      seenIds: /* @__PURE__ */ new Set(),
      verifyBudget: Number.POSITIVE_INFINITY,
      liveWindowStart: Date.now(),
      liveVerifies: 0,
      filter: t,
      onEose: () => {
      },
      onEvent: s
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
  async queryOnce(t, s = 8e3) {
    await this.connect();
    const n = at(pe(8));
    return new Promise((r, o) => {
      const i = [], a = (c) => {
        clearTimeout(l), this.subs.delete(n);
        try {
          this.send(["CLOSE", n]);
        } catch {
        }
        c ? o(c) : r(i);
      }, l = setTimeout(() => a(new Error("relay did not answer the subscription before the timeout")), s);
      this.subs.set(n, {
        events: i,
        seenIds: /* @__PURE__ */ new Set(),
        verifyBudget: vy(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => a()
      }), this.send(["REQ", n, t]);
    });
  }
}
function Ii(e, t) {
  if (t.ids && !t.ids.some((s) => e.id.startsWith(s)) || t.authors && !t.authors.some((s) => e.pubkey.startsWith(s)) || t.kinds && !t.kinds.includes(e.kind) || t.since !== void 0 && e.created_at < t.since || t.until !== void 0 && e.created_at > t.until)
    return !1;
  for (const [s, n] of Object.entries(t)) {
    if (!s.startsWith("#") || !Array.isArray(n))
      continue;
    const r = s.slice(1), o = n;
    if (!e.tags.some((i) => i[0] === r && o.some((a) => a === (i[1] ?? ""))))
      return !1;
  }
  return !0;
}
const Li = "Not waited for: it didn't answer a moment ago.";
class L {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, s = {}) {
    this.kept = !!s.connectionFor, this.notWaitedFor = s.notWaitedFor ?? (() => !1), this.heard = s.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, s.connectionFor ? s.connectionFor(n) : new Ft(n, s));
  }
  /** The relays waited for this time, and the ones not: those that failed a moment ago, unless that is every one. */
  split() {
    const t = [...this.connections.entries()], s = t.filter(([n]) => this.notWaitedFor(n));
    return s.length === t.length ? { waited: t, skipped: [] } : { waited: t.filter(([n]) => !this.notWaitedFor(n)), skipped: s };
  }
  /** A record sent to a relay not waited for: it has the copy when it comes back, and nothing waits on it. */
  sendUnwaited(t, s, n) {
    for (const [r, o] of t)
      o.publish(s, n).then((i) => this.heard(r, !0), () => this.heard(r, !1));
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: Li } }));
  }
  get relayUrls() {
    return [...this.connections.keys()];
  }
  /** Queries every configured relay and waits for a quorum of responses (or all timeouts) before returning (§16.2). */
  async queryQuorum(t, s = 8e3) {
    const { waited: n, skipped: r } = this.split(), i = [...await Promise.all(n.map(async ([c, d]) => {
      try {
        const y = await d.queryOnce(t, s);
        return this.heard(c, !0), { relayUrl: c, events: y, responded: !0 };
      } catch (y) {
        return this.heard(c, !1), { relayUrl: c, events: [], responded: !1, error: y.message };
      }
    })), ...r.map(([c]) => ({ relayUrl: c, events: [], responded: !1, error: Li }))], a = i.filter((c) => c.responded).length, l = i.length;
    return {
      outcomes: i,
      quorumMet: a >= Math.ceil(l / 2),
      respondedCount: a,
      totalCount: l
    };
  }
  /** Publishes an event to every configured relay, best-effort (§15.6, §24.4). */
  async publishAll(t, s = 8e3) {
    const { waited: n, skipped: r } = this.split(), o = this.sendUnwaited(r, t, s);
    return [...await Promise.all(n.map(async ([a, l]) => {
      try {
        const c = await l.publish(t, s);
        return this.heard(a, !c.message.startsWith("timeout")), { relayUrl: a, result: c };
      } catch (c) {
        return this.heard(a, !1), { relayUrl: a, result: { ok: !1, message: c.message } };
      }
    })), ...o];
  }
  /**
   * Sent to every relay, as `publishAll`; but finished once every relay has answered, or `graceMs` after `enough` of
   * them have taken it. A relay that connects and never answers then costs the grace, not the whole timeout. With
   * fewer than `enough` taking it, the whole timeout is waited, so nothing is called taken out of impatience. A relay
   * not waited for is reported as not having taken it.
   */
  publishEnough(t, s = 8e3, n = 2, r = 1500) {
    const { waited: o, skipped: i } = this.split(), a = this.sendUnwaited(i, t, s);
    return new Promise((l) => {
      const c = /* @__PURE__ */ new Map();
      let d = 0, y = null, f = !1;
      const p = () => {
        f || (f = !0, y && clearTimeout(y), l([...o.map(([w]) => c.get(w) ?? { relayUrl: w, result: { ok: !1, message: "Not waited for." } }), ...a]));
      };
      if (o.length === 0)
        return p();
      for (const [w, g] of o)
        g.publish(t, s).then((m) => (this.heard(w, !m.message.startsWith("timeout")), { relayUrl: w, result: m }), (m) => (this.heard(w, !1), { relayUrl: w, result: { ok: !1, message: m.message } })).then((m) => {
          if (!f) {
            if (c.set(w, m), m.result.ok && d++, c.size === o.length)
              return p();
            d >= Math.min(n, o.length) && !y && (y = setTimeout(p, r));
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
function ae(e) {
  return e.filter((t) => t.result.ok).length;
}
const An = null, za = [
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
], Xa = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], _y = [], Sy = /^[0-9a-f]{64}$/u, Py = 64;
function so(e) {
  return Array.isArray(e) && e.length <= Py && e.every((t) => typeof t == "string" && Pn(t)) && new Set(e).size === e.length;
}
function Mr(e, t = An, s = -1) {
  if (!t || !Sy.test(t) || /^0{64}$/u.test(t) || !D(e) || e.pubkey !== t || e.kind !== ie || Qe(e, "d") !== Wa)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= s || !so(r.vaultRelays) || !so(r.discoveryRelays) || r.deprecated !== void 0 && !so(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function Ky(e) {
  return Math.max(0, e - 1);
}
function xi(e, t, s) {
  const n = t ? s === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), o = new Set(e), i = [...new Set(n)].filter((a) => !r.has(a) && !o.has(a)).slice(0, Ky(e.length));
  return [...e, ...i];
}
async function Ay(e, t = An, s = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new L([...e]);
  let o;
  try {
    o = (await r.queryQuorum({ kinds: [ie], authors: [t], "#d": [Wa], limit: 3 }, n)).outcomes.flatMap((l) => l.events);
  } finally {
    r.closeAll();
  }
  let i = null;
  for (const a of o) {
    const l = Mr(a, t, s);
    l && (!i || l.version > i.list.version) && (i = { event: a, list: l });
  }
  return i;
}
const Za = "bitlogin:bootstrap-relays:v1";
async function ec(e, t = An) {
  if (!t)
    return null;
  try {
    const s = await e.get(Za);
    return s ? Mr(JSON.parse(s), t) : null;
  } catch {
    return null;
  }
}
function tr(e) {
  return {
    vaultRelays: xi(za, e, "vault"),
    discoveryRelays: xi(Xa, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function Ry(e, t = {}) {
  const s = t.maintainerPubkeyHex === void 0 ? An : t.maintainerPubkeyHex, n = await ec(e, s);
  if (!s)
    return tr(null);
  const r = tr(n), o = n?.version ?? -1;
  try {
    let i = await Ay(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], s, o, t.timeoutMs);
    if (!i) {
      const a = await Ty(t.httpsFallbackUrls ?? _y, s, o), l = a ? Mr(a, s, o) : null;
      a && l && (i = { event: a, list: l });
    }
    return i ? (await e.set(Za, JSON.stringify(i.event)), tr(i.list)) : r;
  } catch {
    return r;
  }
}
async function Ty(e, t = An, s = -1) {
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
      if (D(a) && Mr(a, t, s))
        return a;
    } catch {
    }
  return null;
}
function k(...e) {
  for (const t of e)
    t && t.fill(0);
}
const ms = /^[0-9a-f]{64}$/u, Oy = 8, Ny = 4096, Cy = 256, My = 512;
class vt extends Error {
  name = "BunkerUriParseError";
}
class Dy extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, s) {
    super(`The remote signer did not answer ${t} within ${Math.round(s / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class Iy extends Error {
  name = "Nip46ErrorResponse";
}
function Ly(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const s = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && s ? t.toString() : null;
}
function xy(e) {
  if (e.length > Ny)
    throw new vt("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new vt("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new vt("A remote-signer URI must start with bunker://");
  const s = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!ms.test(s))
    throw new vt("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((o) => o.trim()).filter((o) => o.length > 0 && o.length <= My))
  ].slice(0, Oy);
  if (n.length === 0)
    throw new vt("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > Cy)
    throw new vt("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: s, relayUrls: n, secret: r || void 0 };
}
function Uy(e) {
  if (!ms.test(e.clientPubkey))
    throw new Error("Client public key must be 64 hex characters.");
  if (e.relayUrls.length === 0)
    throw new Error("At least one relay is required.");
  if (!e.secret)
    throw new Error("A nostrconnect secret is required.");
  const t = new URLSearchParams();
  for (const s of e.relayUrls)
    t.append("relay", s);
  return t.set("secret", e.secret), e.name && t.set("name", e.name), e.perms?.length && t.set("perms", e.perms.join(",")), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
}
const $y = 12e4;
class Ui {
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
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = P(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = ct(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? $y, this.conns = t.pointer.relayUrls.map((s) => new Ft(s, { authPrivateKey: t.clientSecretKey }));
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
        kinds: [Xn],
        authors: [this.pointer.signerPubkey],
        "#p": [this.clientPubkey]
      }, s = await Promise.allSettled(this.conns.map((n) => n.subscribeLive(t, (r) => this.handleResponse(r))));
      if (this.subs = s.filter((n) => n.status === "fulfilled").map((n) => n.value), this.subs.length === 0)
        throw this.startPromise = null, new Error("Could not reach any of the signer's relays.");
    })()), this.startPromise;
  }
  handleResponse(t) {
    if (t.pubkey !== this.pointer.signerPubkey)
      return;
    let s;
    try {
      s = JSON.parse(cs(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof s.id != "string")
      return;
    const n = this.pending.get(s.id);
    if (n) {
      if (s.result === "auth_url") {
        if (!n.authUrlSeen && typeof s.error == "string" && s.error) {
          const r = Ly(s.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(s.id), clearTimeout(n.timer), typeof s.error == "string" && s.error) {
        n.reject(new Iy(s.error));
        return;
      }
      if (typeof s.result != "string") {
        n.reject(new Error("The signer returned a malformed response."));
        return;
      }
      n.resolve(s.result);
    }
  }
  async rpc(t, s) {
    await this.start();
    const n = at(pe(8)), r = So(this.conversationKey, JSON.stringify({ id: n, method: t, params: s })), o = [["p", this.pointer.signerPubkey]], i = we({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: Xn,
      tags: o,
      content: r
    }, this.clientSecretKey), a = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new Dy(t, this.requestTimeoutMs));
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
    if (!ms.test(t))
      throw new Error("The signer returned an invalid public key.");
    return this.userPubkeyKnown = t, t;
  }
  async signEvent(t) {
    const s = this.userPubkeyKnown ? { ...t, pubkey: this.userPubkeyKnown } : t, n = await this.rpc("sign_event", [JSON.stringify(s)]);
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
  async nip44Encrypt(t, s) {
    return this.rpc("nip44_encrypt", [t, s]);
  }
  async nip44Decrypt(t, s) {
    return this.rpc("nip44_decrypt", [t, s]);
  }
  async nip04Encrypt(t, s) {
    return this.rpc("nip04_encrypt", [t, s]);
  }
  async nip04Decrypt(t, s) {
    return this.rpc("nip04_decrypt", [t, s]);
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
      const t = at(pe(8)), s = So(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return we({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: Xn,
        tags: [["p", this.pointer.signerPubkey]],
        content: s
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
  async publishCourtesy(t, s = 2e3) {
    try {
      await Promise.race([
        Promise.allSettled(this.conns.map((n) => n.publish(t))),
        new Promise((n) => setTimeout(n, s))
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
async function By(e) {
  const t = P(e.clientSecretKey), s = e.timeoutMs, n = e.relayUrls.map((o) => new Ft(o, { authPrivateKey: e.clientSecretKey })), r = () => {
    for (const o of n)
      o.close();
  };
  return new Promise((o, i) => {
    let a = !1;
    const l = () => c(new Error("The signer-connection attempt was cancelled.")), c = (p) => {
      a || (a = !0, clearTimeout(d), e.signal?.removeEventListener("abort", l), r(), p instanceof Error ? i(p) : o(p));
    }, d = setTimeout(() => c(new Error(`No signer connected within ${Math.round(s / 1e3)}s. Scan or paste the connection code in your signer app, then try again.`)), s);
    if (e.signal?.aborted) {
      l();
      return;
    }
    e.signal?.addEventListener("abort", l, { once: !0 });
    const y = { kinds: [Xn], "#p": [t] }, f = (p) => {
      let w, g = null;
      try {
        g = ct(e.clientSecretKey, p.pubkey), w = JSON.parse(cs(g, p.content));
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
function bs() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function tc(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return bs().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function nc(e, t, s) {
  const n = Vl(), r = await tc(e), o = await bs().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: s, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(o) };
}
async function rc(e, t, s, n) {
  const r = await tc(e);
  try {
    const o = await bs().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, s);
    return new Uint8Array(o);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const oc = `abandon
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
function Fy(e, t, s, n) {
  Jl(e);
  const r = jl({ dkLen: 32, asyncTick: 10 }, n), { c: o, dkLen: i, asyncTick: a } = r;
  if (Xr(o), Xr(i), Xr(a), o < 1)
    throw new Error("iterations (c) should be >= 1");
  const l = ii(t), c = ii(s), d = new Uint8Array(i), y = Ca.create(e, l), f = y._cloneInto().update(c);
  return { c: o, dkLen: i, asyncTick: a, DK: d, PRF: y, PRFSalt: f };
}
function Gy(e, t, s, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), Hl(r), s;
}
async function Vy(e, t, s, n) {
  const { c: r, dkLen: o, asyncTick: i, DK: a, PRF: l, PRFSalt: c } = Fy(e, t, s, n);
  let d;
  const y = new Uint8Array(4), f = ql(y), p = new Uint8Array(l.outputLen);
  for (let w = 1, g = 0; g < o; w++, g += l.outputLen) {
    const m = a.subarray(g, g + l.outputLen);
    f.setInt32(0, w, !1), (d = c._cloneInto(d)).update(y).digestInto(p), m.set(p.subarray(0, m.length)), await Wl(r - 1, i, () => {
      l._cloneInto(d).update(p).digestInto(p);
      for (let v = 0; v < m.length; v++)
        m[v] ^= p[v];
    });
  }
  return Gy(l, c, a, d, p);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const qy = (e) => e[0] === "あいこくしん";
function sc(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function ic(e) {
  const t = sc(e), s = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(s.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: s };
}
function ac(e) {
  Ql(e, 16, 20, 24, 28, 32);
}
const Wy = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([ls(e)[0] >> t << t]);
};
function cc(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), Ln.chain(Ln.checksum(1, Wy), Ln.radix2(11, !0), Ln.alphabet(e));
}
function Jy(e, t) {
  const { words: s } = ic(e), n = cc(t).decode(s);
  return ac(n), n;
}
function jy(e, t) {
  return ac(e), cc(t).encode(e).join(qy(t) ? "　" : " ");
}
function Hy(e, t) {
  try {
    Jy(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const Yy = (e) => sc("mnemonic" + e);
function Qy(e, t = "") {
  return Vy(Yl, ic(e).nfkd, Yy(t), { c: 2048, dkLen: 64 });
}
function lc(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return jy(e, oc);
}
function Rn(e) {
  try {
    return Hy(wr(e), oc);
  } catch {
    return !1;
  }
}
function wr(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function Dr(e) {
  return Qy(wr(e), "");
}
const nr = [1024, 2048, 4096], it = 4;
function zy(e) {
  const t = it + e.length, s = nr.find((o) => o >= t);
  if (s === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${nr[nr.length - 1]} bytes minus ${it}-byte length prefix).`);
  const n = new Uint8Array(s);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, it), n;
}
function Xy(e) {
  if (!nr.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const s = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (s > e.length - it)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(it, it + s), r = e.slice(it + s);
  for (const o of r)
    if (o !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function Zy(e) {
  const t = zl(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function ef(e) {
  return ge(Zy(e));
}
const Ye = 16, tf = 283;
function nf(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function ks(e) {
  return e << 1 ^ tf & -(e >> 7);
}
function At(e, t) {
  let s = 0;
  for (; t > 0; t >>= 1)
    s ^= e & -(t & 1), e = ks(e);
  return s;
}
const Io = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let s = 0, n = 1; s < 256; s++, n ^= ks(n))
    e[s] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let s = 0; s < 255; s++) {
    let n = e[255 - s];
    n |= n << 8, t[e[s]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return un(e), t;
})(), rf = /* @__PURE__ */ Io.map((e, t) => Io.indexOf(t)), of = (e) => e << 24 | e >>> 8, io = (e) => e << 8 | e >>> 24;
function uc(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const s = new Uint32Array(256).map((c, d) => t(e[d])), n = s.map(io), r = n.map(io), o = r.map(io), i = new Uint32Array(256 * 256), a = new Uint32Array(256 * 256), l = new Uint16Array(256 * 256);
  for (let c = 0; c < 256; c++)
    for (let d = 0; d < 256; d++) {
      const y = c * 256 + d;
      i[y] = s[c] ^ n[d], a[y] = r[c] ^ o[d], l[y] = e[c] << 8 | e[d];
    }
  return { sbox: e, sbox2: l, T0: s, T1: n, T2: r, T3: o, T01: i, T23: a };
}
const Es = /* @__PURE__ */ uc(Io, (e) => At(e, 3) << 24 | e << 16 | e << 8 | At(e, 2)), dc = /* @__PURE__ */ uc(rf, (e) => At(e, 11) << 24 | At(e, 13) << 16 | At(e, 9) << 8 | At(e, 14)), sf = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, s = 1; t < 16; t++, s = ks(s))
    e[t] = s;
  return e;
})();
function yc(e) {
  us(e);
  const t = e.length;
  nf(e);
  const { sbox2: s } = Es, n = [];
  (!en || !tn(e)) && n.push(e = nn(e));
  const r = Fe(Ge(e)), o = r.length, i = (l) => Se(s, l, l, l, l), a = new Uint32Array(t + 28);
  a.set(r);
  for (let l = o; l < a.length; l++) {
    let c = a[l - 1];
    l % o === 0 ? c = i(of(c)) ^ sf[l / o - 1] : o > 6 && l % o === 4 && (c = i(c)), a[l] = a[l - o] ^ c;
  }
  return un(...n), a;
}
function af(e) {
  const t = yc(e), s = t.slice(), n = t.length, { sbox2: r } = Es, { T0: o, T1: i, T2: a, T3: l } = dc;
  for (let c = 0; c < n; c += 4)
    for (let d = 0; d < 4; d++)
      s[c + d] = t[n - c - 4 + d];
  un(t);
  for (let c = 4; c < n - 4; c++) {
    const d = s[c], y = Se(r, d, d, d, d);
    s[c] = o[y & 255] ^ i[y >>> 8 & 255] ^ a[y >>> 16 & 255] ^ l[y >>> 24];
  }
  return s;
}
function qe(e, t, s, n, r, o) {
  return e[s << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | o >>> 24 & 255];
}
function Se(e, t, s, n, r) {
  return e[t & 255 | s & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function $i(e, t, s, n, r) {
  const { sbox2: o, T01: i, T23: a } = Es;
  let l = 0;
  t ^= e[l++], s ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ qe(i, a, t, s, n, r), m = e[l++] ^ qe(i, a, s, n, r, t), v = e[l++] ^ qe(i, a, n, r, t, s), E = e[l++] ^ qe(i, a, r, t, s, n);
    t = g, s = m, n = v, r = E;
  }
  const d = e[l++] ^ Se(o, t, s, n, r), y = e[l++] ^ Se(o, s, n, r, t), f = e[l++] ^ Se(o, n, r, t, s), p = e[l++] ^ Se(o, r, t, s, n);
  return { s0: d, s1: y, s2: f, s3: p };
}
function cf(e, t, s, n, r) {
  const { sbox2: o, T01: i, T23: a } = dc;
  let l = 0;
  t ^= e[l++], s ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let w = 0; w < c; w++) {
    const g = e[l++] ^ qe(i, a, t, r, n, s), m = e[l++] ^ qe(i, a, s, t, r, n), v = e[l++] ^ qe(i, a, n, s, t, r), E = e[l++] ^ qe(i, a, r, n, s, t);
    t = g, s = m, n = v, r = E;
  }
  const d = e[l++] ^ Se(o, t, r, n, s), y = e[l++] ^ Se(o, s, t, r, n), f = e[l++] ^ Se(o, n, s, t, r), p = e[l++] ^ Se(o, r, n, s, t);
  return { s0: d, s1: y, s2: f, s3: p };
}
function lf(e) {
  if (us(e), e.length % Ye !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + Ye);
}
function uf(e, t, s) {
  us(e);
  let n = e.length;
  const r = n % Ye;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let a = Ye - r;
    a || (a = Ye), n = n + a;
  }
  s = Ma(n, s), Da(e, s), (!en || !tn(e)) && (e = nn(e));
  const o = Ge(e);
  Fe(o);
  const i = Ge(s);
  return { b: o, o: i, out: s };
}
function df(e, t) {
  if (!t)
    return e;
  const s = e.length;
  if (s === 0)
    throw new Error("aes/pkcs7: empty ciphertext not allowed");
  const n = e[s - 1];
  let r = 1;
  r &= n - 1 >>> 31 ^ 1, r &= 16 - n >>> 31 ^ 1;
  for (let o = 0; o < 16; o++) {
    const i = o - n >>> 31, a = (e[s - 1 - o] ^ n) === 0 ? 1 : 0;
    r &= a | i ^ 1;
  }
  if (!r)
    throw new Error("aes/pkcs7: wrong padding");
  return e.subarray(0, s - n);
}
function yf(e) {
  const t = new Uint8Array(16), s = Ge(t);
  t.set(e);
  const n = Ye - e.length;
  for (let r = Ye - n; r < Ye; r++)
    t[r] = n;
  return s;
}
const fc = /* @__PURE__ */ Xl({ blockSize: 16, nonceLength: 16 }, function(t, s, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(o, i) {
      const a = yc(t), { b: l, o: c, out: d } = uf(o, r, i);
      let y = s;
      const f = [a];
      (!en || !tn(y)) && f.push(y = nn(y));
      const p = Ge(y);
      Fe(p);
      let w = p[0], g = p[1], m = p[2], v = p[3], E = 0;
      for (; E + 4 <= l.length; )
        w ^= l[E + 0], g ^= l[E + 1], m ^= l[E + 2], v ^= l[E + 3], { s0: w, s1: g, s2: m, s3: v } = $i(a, w, g, m, v), c[E++] = w, c[E++] = g, c[E++] = m, c[E++] = v;
      if (r) {
        const S = yf(o.subarray(E * 4));
        Fe(S), w ^= S[0], g ^= S[1], m ^= S[2], v ^= S[3], { s0: w, s1: g, s2: m, s3: v } = $i(a, w, g, m, v), c[E++] = w, c[E++] = g, c[E++] = m, c[E++] = v;
      }
      return Fe(c), un(...f), d;
    },
    decrypt(o, i) {
      lf(o);
      const a = af(t);
      let l = s;
      const c = [a];
      (!en || !tn(l)) && c.push(l = nn(l));
      const d = Ge(l);
      Fe(d), i = Ma(o.length, i), Da(o, i), (!en || !tn(o)) && c.push(o = nn(o));
      const y = Ge(o), f = Ge(i);
      Fe(y);
      let p = d[0], w = d[1], g = d[2], m = d[3];
      for (let v = 0; v + 4 <= y.length; ) {
        const E = p, S = w, b = g, A = m;
        p = y[v + 0], w = y[v + 1], g = y[v + 2], m = y[v + 3];
        const { s0: I, s1: N, s2: C, s3: M } = cf(a, p, w, g, m);
        f[v++] = I ^ E, f[v++] = N ^ S, f[v++] = C ^ b, f[v++] = M ^ A;
      }
      return Fe(f), un(...c), df(i, r);
    }
  };
});
function hc(e, t) {
  const s = Rr(new Uint8Array([2]), dr(t));
  return Zl.getSharedSecret(e, s, !0).slice(1, 33);
}
function ff(e, t, s) {
  return hf(e, t, s, pe(16));
}
function hf(e, t, s, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = hc(e, t), o = fc(r, n).encrypt(ge(s));
  return `${ur.encode(o)}?iv=${ur.encode(n)}`;
}
function pf(e, t, s) {
  const n = s.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = ur.decode(s.slice(0, n)), o = ur.decode(s.slice(n + 4)), i = hc(e, t), a = fc(i, o).decrypt(r);
  return ds(a);
}
class ut extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class Bi extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, s = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${s} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = s;
  }
}
class Oe extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class pc extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class We extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class wc extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, s) {
    super(`This credential capsule reports generation ${s}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = s;
  }
}
function wf(e) {
  return ls(Rr(ge("bitlogin/password-salt/v1"), new Uint8Array([0]), ge(e))).slice(0, 16);
}
async function gn(e, t) {
  const s = wf(t), n = Ed(e), r = await _d(n, s), o = $t(yt("bitlogin/password-root/v1"), r), i = Tr(o, "bitlogin/password-locator-signing/v1"), a = ft(o, "bitlogin/password-capsule-encryption/v1", 32);
  return k(n, r, o), { locatorPrivateKey: i.scalar, capsuleKey: a };
}
function Ir(e) {
  const t = $t(yt("bitlogin/recovery-root/v1"), e), s = Tr(t, "bitlogin/everyday-identity/v1");
  return k(t), s.scalar;
}
function _s(e) {
  const t = $t(yt("bitlogin/recovery-root/v1"), e), s = Tr(t, "bitlogin/recovery-signing/v1"), n = ft(t, "bitlogin/recovery-capsule-encryption/v1", 32);
  return k(t), { recoveryPrivateKey: s.scalar, capsuleKey: n };
}
function vn(e, t) {
  const s = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? s : Math.max(s, e + 1);
}
const gf = { generation: -1, recoveryGeneration: -1 };
function Ss(e) {
  return `bitlogin:hwm:${e}`;
}
async function Ps(e, t) {
  const s = await e.get(Ss(t));
  return s ? JSON.parse(s) : gf;
}
async function gc(e, t, s) {
  const n = await Ps(e, t), r = {
    generation: Math.max(n.generation, s.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, s.recoveryGeneration ?? -1)
  };
  return await e.set(Ss(t), JSON.stringify(r)), r;
}
async function vf(e, t, s = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(Ss(t), JSON.stringify(s));
}
function mf(e, t, s) {
  return we({ pubkey: P(e), created_at: s, kind: hr, tags: [], content: JSON.stringify(t) }, e);
}
function bf(e, t, s) {
  const n = t.map((r) => {
    const o = ["r", r.url];
    return r.read && !r.write && o.push("read"), r.write && !r.read && o.push("write"), o;
  });
  return we({ pubkey: P(e), created_at: s, kind: wn, tags: n, content: "" }, e);
}
function kf(e, t, s) {
  return we({
    pubkey: P(e),
    created_at: s,
    kind: ps,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function Ef(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function _f(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function Sf(e) {
  const t = P(e.everydayPrivateKey), s = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new L(n), [o, i, a] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [hr] }),
    r.queryQuorum({ authors: [t], kinds: [wn] }),
    r.queryQuorum({ authors: [t], kinds: [ps] })
  ]);
  r.closeAll();
  const l = o.outcomes.some((m) => m.events.length > 0), c = i.outcomes.some((m) => m.events.length > 0), d = a.outcomes.some((m) => m.events.length > 0), y = new L(n);
  let f = null, p = null, w = null;
  const g = [];
  if (!l && (e.name || e.about || e.picture)) {
    const m = mf(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, s);
    g.push(y.publishAll(m).then((v) => void (f = v)));
  }
  if (!c) {
    const m = bf(e.everydayPrivateKey, e.generalRelays.map((v) => ({ url: v, read: !0, write: !0 })), s);
    g.push(y.publishAll(m).then((v) => void (p = v)));
  }
  if (!d) {
    const m = kf(e.everydayPrivateKey, e.dmRelays, s);
    g.push(y.publishAll(m).then((v) => void (w = v)));
  }
  return await Promise.all(g), y.closeAll(), {
    profilePublished: f !== null && ae(f) > 0,
    relayListAcknowledgedCount: p !== null ? ae(p) : 0,
    dmRelayListAcknowledgedCount: w !== null ? ae(w) : 0,
    profileSkippedExisting: l,
    relayListSkippedExisting: c,
    dmRelayListSkippedExisting: d
  };
}
async function dt(e, t, s) {
  const n = s.minAcks ?? 2, r = s.minReadbacks ?? 2, o = await e.publishAll(t, s.timeoutMs), i = ae(o), l = (await e.queryQuorum({ kinds: [ie], authors: [t.pubkey], "#d": [s.dTag], limit: 5 }, s.timeoutMs)).outcomes.filter((c) => c.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: i,
    readbackVerifiedCount: l,
    success: i >= n && l >= r
  };
}
function vc(e) {
  return ge(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function mc(e) {
  return ge(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function Ks(e, t, s) {
  const n = ef(e), r = zy(n), o = await nc(t, r, s);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: z(o.nonce),
    ciphertext: z(o.ciphertext)
  };
}
async function As(e, t, s) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = ce(e.nonce), r = ce(e.ciphertext), o = await rc(t, n, r, s), i = Xy(o);
  return JSON.parse(ds(i));
}
class Rs extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const Pf = 1e6, Kf = /^[0-9a-f]{64}$/u;
function J(e, t) {
  if (!e)
    throw new Rs(t);
}
function gr(e) {
  return typeof e == "string" && Kf.test(e);
}
function bc(e) {
  J(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    J(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), J(Pn(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function kc(e) {
  J(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = ce(e);
  } catch {
    throw new Rs("account_id is not valid base64url (§12.4.2).");
  }
  J(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function Ec(e, t) {
  J(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const s = ce(e);
  J(s.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), J(ys(s), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), J(gr(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = P(s);
  J(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function vr(e, t) {
  J(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let s;
  try {
    s = ce(t);
  } catch {
    throw new Rs(`${e} is not valid base64url (§CV5.2).`);
  }
  J(s.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function Af(e) {
  const t = e.connection_vault_root, s = e.vault_sudo_key;
  t === void 0 && s === void 0 || (J(t !== void 0 && s !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), vr("connection_vault_root", t), vr("vault_sudo_key", s));
}
function Rf(e) {
  const t = e.connection_vault_root, s = e.vault_sudo_key;
  t === void 0 && s === void 0 || (J(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), vr("connection_vault_root", t), s !== void 0 && vr("vault_sudo_key", s));
}
function _c(e, t) {
  J(Number.isInteger(e) && e >= 0 && e <= Pf, `${t} is out of supported bounds (§12.4.8).`);
}
function Tf(e) {
  J(e.schema === Nr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), kc(e.account_id), _c(e.generation, "generation"), Ec(e.operational_private_key, e.operational_public_key), J(gr(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), bc(e.vault_relay_hints), Rf(e);
  const t = e.recovery_capsule_event;
  J(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), J(D(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), J(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function Of(e) {
  J(e.schema === Or, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), kc(e.account_id), _c(e.recovery_generation, "recovery_generation"), J(e.previous_recovery_event_id === null || gr(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), Ec(e.operational_private_key, e.operational_public_key), J(gr(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), bc(e.vault_relay_hints), Af(e);
}
function Nf(e) {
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
  const s = [...e].sort((n, r) => n.recoveryGeneration - r.recoveryGeneration);
  for (let n = 1; n < s.length; n++) {
    const r = s[n];
    if (r.previousRecoveryEventId === null)
      return {
        consistent: !1,
        warning: `Generation ${r.recoveryGeneration} has a null previous-event link but is not the first generation.`
      };
    const o = t.get(r.recoveryGeneration - 1);
    if (!o)
      return {
        consistent: !1,
        warning: `Recovery generation ${r.recoveryGeneration - 1} is missing, so the chain up to generation ${r.recoveryGeneration} cannot be verified.`
      };
    if (r.previousRecoveryEventId !== o.eventId)
      return {
        consistent: !1,
        warning: `Recovery generation chain is broken between generation ${r.recoveryGeneration - 1} and ${r.recoveryGeneration}: possible replay or relay misbehavior.`
      };
  }
  return { consistent: !0 };
}
async function Ts(e) {
  const t = P(e.locatorPrivateKey), s = await Ks(e.payload, e.capsuleKey, vc(t));
  return we({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ie,
    tags: [["d", Bt]],
    content: JSON.stringify(s)
  }, e.locatorPrivateKey);
}
function Cf(e) {
  const t = P(e.oldLocatorPrivateKey);
  return we({
    pubkey: t,
    created_at: e.createdAt,
    kind: ie,
    tags: [["d", Bt]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function Mf(e, t) {
  if (!D(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const s = JSON.parse(e.content), n = await As(s, t, vc(e.pubkey));
  return Tf(n), n;
}
async function Os(e) {
  const t = P(e.recoveryPrivateKey), s = await Ks(e.payload, e.capsuleKey, mc(t));
  return we({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ie,
    tags: [["d", Kn]],
    content: JSON.stringify(s)
  }, e.recoveryPrivateKey);
}
async function Sc(e, t) {
  if (!D(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const s = JSON.parse(e.content), n = await As(s, t, mc(e.pubkey));
  return Of(n), n;
}
function Df(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function ao(e, t, s) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === ie && Qe(r, "d") === s && D(r) && n.set(r.id, r);
  return [...n.values()].sort((r, o) => o.created_at - r.created_at);
}
async function Pc(e, t, s, n, r) {
  const o = await e.queryQuorum({ kinds: [ie], authors: [t], "#d": [s], limit: 5 }, r), i = o.outcomes.flatMap((f) => f.events), a = ao(i, t, s), l = [];
  for (const f of a)
    try {
      const p = await n(f);
      l.push({ event: f, payload: p });
    } catch (p) {
      l.push({ event: f, payload: null, error: p.message });
    }
  const c = l.find((f) => f.payload !== null) ?? null, d = o.outcomes.map((f) => ({
    responded: f.responded,
    events: ao(f.events, t, s)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: o.quorumMet,
    respondedCount: o.respondedCount,
    totalCount: o.totalCount,
    candidates: l,
    best: c,
    relayDisagreement: y,
    relays: o.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: Df(f), held: ao(f.events, t, s).length }))
  };
}
async function Ot(e, t, s, n = 8e3) {
  return Pc(e, t, Bt, (r) => Mf(r, s), n);
}
async function Lo(e, t, s, n = 8e3) {
  return Pc(e, t, Kn, (r) => Sc(r, s), n);
}
function If(e) {
  const t = e.filter((s) => s.payload !== null);
  return t.length < 2 ? { consistent: !0 } : Nf(t.map((s) => ({
    eventId: s.event.id,
    recoveryGeneration: s.payload.recovery_generation,
    previousRecoveryEventId: s.payload.previous_recovery_event_id
  })));
}
const Lf = 5e3;
async function Kc(e, t, s, n = Lf) {
  const r = [...new Set(t)], o = await e(r, s);
  if (o.best || o.candidates.length > 0)
    return o;
  const i = o.relays.filter((d) => d.state === "slow").map((d) => d.relayUrl);
  let a = o, l = 0;
  if (i.length > 0) {
    const d = await e(i, n);
    if (d.best || d.candidates.length > 0)
      return { ...d, quorumMet: !0, respondedCount: o.respondedCount + d.respondedCount, totalCount: o.totalCount, relays: [...o.relays.filter((y) => y.state !== "slow"), ...d.relays] };
    l = d.relays.filter((y) => y.state !== "answered").length, a = { ...o, respondedCount: o.respondedCount + d.respondedCount, relays: [...o.relays.filter((y) => y.state !== "slow"), ...d.relays] };
  }
  if (l > 0)
    throw new Bi("slow");
  const c = a.relays.filter((d) => d.state !== "answered").length;
  if (c > 0)
    throw new Bi("unreached", c);
  return { ...a, quorumMet: !0 };
}
async function xf(e, t, s) {
  const n = Qe(t, "d") ?? "", r = new L(e);
  try {
    const o = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, s), i = [], a = /* @__PURE__ */ new Map();
    for (const l of o.outcomes) {
      const c = l.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && Qe(d, "d") === n);
      l.responded ? c.some((d) => d.id !== t.id) ? a.set(l.relayUrl, "held back: it holds another record at this address") : i.push(l.relayUrl) : a.set(l.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: i, heldBack: a };
  } finally {
    r.closeAll();
  }
}
async function Fi(e) {
  const t = [...new Set(e.relayUrls)], s = async (c, d = t) => {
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
  }, n = await xf(t, e.credentialEvent, e.timeoutMs), [r, o] = await Promise.all([
    s(e.credentialEvent, n.ok),
    s(e.recoveryEvent)
  ]), i = new Map(r);
  for (const [c, d] of n.heldBack)
    i.set(c, { ok: !1, message: d });
  const a = { ok: !1, message: "no reply" }, l = t.map((c) => ({
    relayUrl: c,
    credential: i.get(c) ?? a,
    recovery: o.get(c) ?? a
  }));
  return {
    credentialAcknowledgedCount: l.filter((c) => c.credential.ok).length,
    recoveryAcknowledgedCount: l.filter((c) => c.recovery.ok).length,
    relaysTried: l.length,
    relays: l
  };
}
function Uf(e) {
  const t = Qe(e, "d");
  if (e.kind !== ie || t === void 0 || !D(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function $f(e, t, s) {
  const n = e.filter((o) => o.pubkey === s.pubkey && o.kind === ie && Qe(o, "d") === s.dTag && D(o));
  return n.some((o) => o.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((o) => o.created_at)) >= t.created_at ? "newer" : "older";
}
async function Gi(e, t, s) {
  const n = Uf(t), r = new L(e);
  try {
    const o = await r.queryQuorum({
      kinds: [ie],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, s);
    return new Map(o.outcomes.map((i) => [
      i.relayUrl,
      i.responded ? { status: $f(i.events, t, n) } : { status: "unreachable", error: i.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function Bf(e) {
  const t = [...new Set(e.relayUrls)], [s, n] = await Promise.all([
    Gi(t, e.credentialEvent, e.timeoutMs),
    Gi(t, e.recoveryEvent, e.timeoutMs)
  ]), r = t.map((o) => {
    const i = s.get(o) ?? { status: "unreachable" }, a = n.get(o) ?? { status: "unreachable" }, l = i.error ?? a.error;
    return {
      relayUrl: o,
      credential: i.status,
      recovery: a.status,
      ...l ? { error: l } : {}
    };
  });
  return {
    relays: r,
    totalCount: r.length,
    reachableCount: r.filter((o) => o.credential !== "unreachable" && o.recovery !== "unreachable").length,
    credentialCurrentCount: r.filter((o) => o.credential === "current").length,
    recoveryCurrentCount: r.filter((o) => o.recovery === "current").length,
    checkedAt: e.now ?? Math.floor(Date.now() / 1e3)
  };
}
const Ns = Sd.id, Nt = "aes-256-gcm-v1", Ct = "bitlogin-bip39-hkdf-v1", Ac = "bitlogin-recovery-hkdf-v1", Ff = 4, Gf = 64;
function Mt(e) {
  return [...new Set(e)].filter((t) => t.length <= Gf).slice(0, Ff);
}
function Dt(e) {
  return e ? { everyday_derivation: Ac } : {};
}
function Rc(e) {
  return e.protocol?.everyday_derivation === Ac;
}
const Vf = 5e3;
async function Cs(e) {
  const t = [...new Set(e.urls)], s = await e.read(t, e.timeoutMs), n = s.relays.filter((o) => o.state === "answered").map((o) => o.relayUrl);
  if (s.candidates.length > 0)
    return { state: "taken", result: s, answeredUrls: n };
  const r = s.relays.filter((o) => o.state === "slow").map((o) => o.relayUrl);
  if (r.length > 0) {
    const o = await e.read(r, e.slowWaitMs ?? Vf);
    if (o.candidates.length > 0)
      return { state: "taken", result: o, answeredUrls: [...n, ...o.relays.filter((i) => i.state === "answered").map((i) => i.relayUrl)] };
    if (o.relays.some((i) => i.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const Ms = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function Tc(e) {
  const t = Cr(e.loginName), s = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await gn(e.password, t);
  try {
    const o = P(n), i = await Cs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (E, S) => {
        const b = new L(E, { authPrivateKey: n });
        try {
          return await Ot(b, o, r, S);
        } finally {
          b.closeAll();
        }
      }
    });
    if (i.state === "taken")
      throw new pc();
    if (i.state === "unchecked")
      throw new Oe(`Couldn't check that this login name and password are free: ${Ms[i.why]}. Nothing was registered. Try again in a moment.`);
    const a = i.writeUrls, l = e.everydayPrivateKey !== void 0;
    if (l && !ys(e.everydayPrivateKey))
      throw new Oe("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (l || !Rn(wr(e.recoveryPhrase))))
      throw new Oe("That recovery phrase can't make this account.");
    const c = e.recoveryPhrase !== void 0 ? wr(e.recoveryPhrase) : lc(Oa()), d = await Dr(c);
    let y, f, p;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = _s(d)), p = l ? e.everydayPrivateKey : Ir(d);
    } finally {
      k(d);
    }
    const w = !l, g = pe(32), m = pe(32);
    let v = !1;
    try {
      const E = P(y), S = P(p), b = z(Na()), A = {
        schema: Or,
        account_id: b,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: z(p),
        operational_public_key: S,
        recovery_public_key: E,
        connection_vault_root: z(g),
        vault_sudo_key: z(m),
        created_at: s,
        vault_relay_hints: Mt(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: Nt,
          recovery_derivation: Ct,
          ...Dt(w)
        }
      }, I = await Os({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: A
      }), N = new L(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let C;
      try {
        C = await dt(N, I, {
          dTag: Kn,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        N.closeAll();
      }
      if (!C.success)
        throw new Oe("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const M = {
        schema: Nr,
        account_id: b,
        generation: 0,
        operational_private_key: z(p),
        operational_public_key: S,
        recovery_public_key: E,
        recovery_capsule_event: I,
        connection_vault_root: z(g),
        created_at: s,
        vault_relay_hints: Mt(e.vaultRelayUrls),
        protocol: {
          password_kdf: Ns,
          capsule_encryption: Nt,
          recovery_derivation: Ct,
          ...Dt(w)
        }
      }, B = await Ts({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: M
      }), H = new L(a, {
        authPrivateKey: n
      });
      let Ie;
      try {
        Ie = await dt(H, B, {
          dTag: Bt,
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
        everydayPublicKey: S,
        recoveryPublicKey: E,
        locatorPublicKey: o,
        accountId: b,
        imported: l,
        everydayKeyDerived: w,
        connectionVaultRoot: g,
        vaultSudoKey: m,
        credentialEvent: B,
        recoveryEvent: I,
        credentialPublish: Ie,
        recoveryPublish: C
      };
    } finally {
      k(y, f), v || (l || k(p), k(g, m));
    }
  } finally {
    k(n, r);
  }
}
async function qf(e) {
  const { nsecOrHex: t, ...s } = e, n = Oc(t);
  return Tc({ ...s, everydayPrivateKey: n });
}
function Oc(e) {
  const t = e.trim();
  let s;
  if (t.startsWith("nsec1"))
    s = eu(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    s = dr(t.toLowerCase());
  else
    throw new Oe("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!ys(s))
    throw new Oe("The provided key is not a valid secp256k1 private key.");
  return s;
}
class Ds {
  map = /* @__PURE__ */ new Map();
  async get(t) {
    return this.map.get(t);
  }
  async set(t, s) {
    this.map.set(t, s);
  }
  async delete(t) {
    this.map.delete(t);
  }
}
async function Wf(e) {
  const t = Cr(e.loginName), { locatorPrivateKey: s, capsuleKey: n } = await gn(e.password, t), r = P(s), o = new L(e.vaultRelayUrls, {
    authPrivateKey: s
  });
  try {
    const i = await Kc(async (p, w) => {
      if (p.length === e.vaultRelayUrls.length)
        return Ot(o, r, n, w);
      const g = new L(p, { authPrivateKey: s });
      try {
        return await Ot(g, r, n, w);
      } finally {
        g.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!i.quorumMet)
      throw new ut("quorum-not-met");
    if (!i.best)
      throw new ut(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const a = i.best.payload, l = e.store ?? new Ds(), c = await Ps(l, a.operational_public_key), d = a.generation < c.generation;
    if (d && !e.acknowledgeRollback)
      throw new wc(c.generation, a.generation);
    const y = d ? `This device previously saw credential generation ${c.generation}, but the accepted capsule is generation ${a.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await gc(l, a.operational_public_key, {
      generation: a.generation
    });
    const f = i.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: ce(a.operational_private_key),
      everydayPublicKey: a.operational_public_key,
      recoveryPublicKey: a.recovery_public_key,
      accountId: a.account_id,
      generation: a.generation,
      everydayKeyDerived: Rc(a),
      credentialEvent: i.best.event,
      recoveryCapsuleEvent: a.recovery_capsule_event,
      connectionVaultRoot: a.connection_vault_root ? ce(a.connection_vault_root) : void 0,
      rollbackWarning: y,
      relayDisagreementWarning: f
    };
  } finally {
    o.closeAll();
  }
}
function Vi(e) {
  return e.filter((t) => D(t)).sort((t, s) => s.created_at - t.created_at)[0];
}
async function Jf(e) {
  if (!Rn(e.phrase))
    throw new We("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Dr(e.phrase), { recoveryPrivateKey: s, capsuleKey: n } = _s(t), r = Ir(t), o = P(r);
  k(t, r);
  const i = P(s), a = new L(e.vaultRelayUrls, {
    authPrivateKey: s
  });
  let l;
  try {
    const g = async (m, v) => {
      if (m.length === e.vaultRelayUrls.length)
        return Lo(a, i, n, v);
      const E = new L(m, { authPrivateKey: s });
      try {
        return await Lo(E, i, n, v);
      } finally {
        E.closeAll();
      }
    };
    l = e.offlineRecoveryCapsuleEvents?.length ? await g(e.vaultRelayUrls, e.timeoutMs) : await Kc(g, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    a.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const g = [];
    for (const S of e.offlineRecoveryCapsuleEvents)
      if (D(S))
        try {
          g.push({
            event: S,
            payload: await Sc(S, n)
          });
        } catch (b) {
          g.push({
            event: S,
            payload: null,
            error: b.message
          });
        }
    const m = /* @__PURE__ */ new Map();
    for (const S of [...l.candidates, ...g])
      m.set(S.event.id, S);
    const v = [...m.values()].sort((S, b) => b.event.created_at - S.event.created_at), E = v.find((S) => S.payload !== null) ?? null;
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
  const c = l.best.payload, d = If(l.candidates), y = ce(c.operational_private_key), f = c.operational_public_key, { generalRelays: p, dmRelays: w } = await Nc(f, [...e.discoveryRelayUrls, ...c.vault_relay_hints], e.timeoutMs);
  return {
    everydayPrivateKey: y,
    everydayPublicKey: f,
    recoveryPrivateKey: s,
    recoveryPublicKey: i,
    recoveryCapsuleKey: n,
    accountId: c.account_id,
    currentRecoveryEvent: l.best.event,
    currentRecoveryPayload: c,
    generalRelays: p,
    dmRelays: w,
    chainWarning: d.consistent ? void 0 : d.warning,
    everydayKeyDerived: f === o
  };
}
async function Nc(e, t, s) {
  const n = new L([...new Set(t)]);
  let r = [], o = [];
  try {
    const i = await n.queryQuorum({ kinds: [wn], authors: [e], limit: 5 }, s), a = Vi(i.outcomes.flatMap((d) => d.events));
    a && (r = Ef(a));
    const l = await n.queryQuorum({ kinds: [ps], authors: [e], limit: 5 }, s), c = Vi(l.outcomes.flatMap((d) => d.events));
    c && (o = _f(c));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: o };
}
async function Cc(e) {
  if (!Rn(e))
    throw new We("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Dr(e);
  try {
    const { recoveryPrivateKey: s, capsuleKey: n } = _s(t), r = Ir(t);
    return {
      recoveryPrivateKey: s,
      recoveryPublicKey: P(s),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: P(r)
    };
  } finally {
    k(t);
  }
}
async function Mc(e, t, s) {
  const n = new L(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await Lo(n, e.recoveryPublicKey, e.capsuleKey, s);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new ut("quorum-not-met");
  if (r.best)
    throw new We("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((o) => o.event.created_at)) : null;
}
async function jf(e) {
  const t = await Cc(e.phrase);
  try {
    await Mc(t, e.vaultRelayUrls, e.timeoutMs);
    const s = new L([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await s.queryQuorum({
        kinds: [hr, wn],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((o) => o.events).filter((o) => o.pubkey === t.everydayPublicKey && D(o));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((o) => o.kind === hr),
        relayListFound: r.some((o) => o.kind === wn)
      };
    } finally {
      s.closeAll();
    }
  } finally {
    k(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function Hf(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), s = await Cc(e.phrase);
  let n = !1;
  try {
    const r = await Mc(s, e.vaultRelayUrls, e.timeoutMs), o = {
      schema: Or,
      account_id: z(Na()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: z(s.everydayPrivateKey),
      operational_public_key: s.everydayPublicKey,
      recovery_public_key: s.recoveryPublicKey,
      connection_vault_root: z(pe(32)),
      vault_sudo_key: z(pe(32)),
      created_at: r === null ? t : vn(r, t),
      vault_relay_hints: Mt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Nt,
        recovery_derivation: Ct,
        ...Dt(!0)
      }
    }, i = await Os({
      recoveryPrivateKey: s.recoveryPrivateKey,
      capsuleKey: s.capsuleKey,
      payload: o
    }), a = new L(e.vaultRelayUrls, {
      authPrivateKey: s.recoveryPrivateKey
    });
    let l;
    try {
      l = await dt(a, i, {
        dTag: Kn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      a.closeAll();
    }
    if (!l.success)
      throw new We("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: c, dmRelays: d } = await Nc(s.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
    return n = !0, {
      everydayPrivateKey: s.everydayPrivateKey,
      everydayPublicKey: s.everydayPublicKey,
      recoveryPrivateKey: s.recoveryPrivateKey,
      recoveryPublicKey: s.recoveryPublicKey,
      recoveryCapsuleKey: s.capsuleKey,
      accountId: o.account_id,
      currentRecoveryEvent: i,
      currentRecoveryPayload: o,
      generalRelays: c,
      dmRelays: d,
      everydayKeyDerived: !0
    };
  } finally {
    n || k(s.recoveryPrivateKey, s.capsuleKey, s.everydayPrivateKey);
  }
}
async function Yf(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), s = Cr(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, o = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: i, capsuleKey: a } = await gn(e.newPassword, s);
  try {
    const l = P(i), c = await Cs({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (b, A) => {
        const I = new L(b, { authPrivateKey: i });
        try {
          return await Ot(I, l, a, A);
        } finally {
          I.closeAll();
        }
      }
    });
    if (c.state === "unchecked")
      throw new We(`Couldn't check that this login name and password are free: ${Ms[c.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (c.state === "taken") {
      const b = c.result.best?.payload ?? null;
      if (!(b !== null && b.account_id === n.accountId && b.operational_public_key === n.everydayPublicKey && b.recovery_public_key === n.recoveryPublicKey && b.generation === 0 && b.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new We("Another account is already registered with that login name and password. Pick a different one.");
      d = c.answeredUrls;
    } else
      d = c.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: Or,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: z(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: vn(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: Mt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Nt,
        recovery_derivation: Ct,
        ...Dt(n.everydayKeyDerived)
      }
    }, p = await Os({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), w = new L(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let g;
    try {
      g = await dt(w, p, {
        dTag: Kn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      w.closeAll();
    }
    if (!g.success)
      throw new We("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = p, n.currentRecoveryPayload = f;
    const m = {
      schema: Nr,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: z(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: p,
      ...o,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: c.state === "taken" && c.result.best ? vn(c.result.best.event.created_at, t) : t,
      vault_relay_hints: Mt(e.vaultRelayUrls),
      protocol: {
        password_kdf: Ns,
        capsule_encryption: Nt,
        recovery_derivation: Ct,
        ...Dt(n.everydayKeyDerived)
      }
    }, v = await Ts({
      locatorPrivateKey: i,
      capsuleKey: a,
      payload: m
    }), E = new L(d, {
      authPrivateKey: i
    });
    let S;
    try {
      S = await dt(E, v, {
        dTag: Bt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      E.closeAll();
    }
    if (!S.success)
      throw new We("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await vf(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: s,
      locatorPublicKey: l,
      credentialEvent: v,
      refreshedRecoveryEvent: p,
      credentialPublish: S,
      recoveryPublish: g
    };
  } finally {
    k(i, a);
  }
}
async function Qf(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), s = Cr(e.loginName), n = await gn(e.oldPassword, s), r = P(n.locatorPrivateKey), o = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let i;
  try {
    i = await Ot(o, r, n.capsuleKey, e.timeoutMs);
  } finally {
    o.closeAll();
  }
  if (!i.quorumMet)
    throw new ut("quorum-not-met");
  if (!i.best)
    throw new ut(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const a = i.best.payload, l = i.best.event, c = e.store ?? new Ds(), d = await Ps(c, a.operational_public_key);
  if (a.generation < d.generation && !e.acknowledgeRollback)
    throw new wc(d.generation, a.generation);
  const y = await gn(e.newPassword, s), f = P(y.locatorPrivateKey), p = await Cs({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async (M, B) => {
      const H = new L(M, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await Ot(H, f, y.capsuleKey, B);
      } finally {
        H.closeAll();
      }
    }
  });
  if (p.state === "taken")
    throw new pc("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (p.state === "unchecked")
    throw new Oe(`Couldn't check that the new password is free under this login name: ${Ms[p.why]}. Your password wasn't changed. Try again in a moment.`);
  const w = p.writeUrls, g = a.generation + 1, m = {
    schema: Nr,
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
    vault_relay_hints: Mt(e.vaultRelayUrls),
    protocol: {
      password_kdf: Ns,
      capsule_encryption: Nt,
      recovery_derivation: Ct,
      ...Dt(Rc(a))
    }
  }, v = await Ts({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: m
  }), E = new L(w, {
    authPrivateKey: y.locatorPrivateKey
  }), S = await dt(E, v, {
    dTag: Bt,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (E.closeAll(), !S.success)
    throw new Oe("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const b = Cf({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: vn(l.created_at, t)
  }), A = Qa({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: l.id,
    deletedEventKind: ie,
    createdAt: t
  }), I = new L(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [N, C] = await Promise.all([
    I.publishAll(b, e.timeoutMs),
    I.publishAll(A, e.timeoutMs)
  ]);
  return I.closeAll(), await gc(c, a.operational_public_key, {
    generation: g
  }), {
    normalizedLoginName: s,
    oldLocatorPublicKey: r,
    newLocatorPublicKey: f,
    newGeneration: g,
    recoveryPublicKey: a.recovery_public_key,
    recoveryCapsuleEvent: a.recovery_capsule_event,
    newCredentialEvent: v,
    tombstoneEvent: b,
    deletionRequestEvent: A,
    newCredentialPublish: S,
    tombstoneAcknowledgedCount: ae(N),
    deletionAcknowledgedCount: ae(C)
  };
}
const zf = "bitlogin/connection-vault-root/v1", Xf = "bitlogin/connection-vault-signing/v1", Zf = "bitlogin/connection-record-encryption/v1", eh = "bitlogin/connection-vault-personal/v1", xo = "bitlogin:connection:";
function th(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return $t(yt(zf), e);
}
function Gt(e) {
  return Tr(e, Xf).scalar;
}
function Dc(e) {
  const t = Gt(e);
  try {
    return P(t);
  } finally {
    k(t);
  }
}
function nh(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return $t(yt(eh), Rr(e, t));
}
function Ic(e, t) {
  const s = Lr(t);
  return ft(e, Rr(ge(Zf), new Uint8Array([0]), s), 32);
}
function rh() {
  return z(pe(16));
}
function Lr(e) {
  const t = ce(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function Lc(e) {
  return Lr(e), `${xo}${e}`;
}
function xc(e) {
  if (!e.startsWith(xo))
    return null;
  const t = e.slice(xo.length);
  try {
    return Lr(t), t;
  } catch {
    return null;
  }
}
class V {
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
    return this.assertAlive(), we({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, s) {
    return this.assertAlive(), So(ct(this.privateKey, t), s);
  }
  nip44Decrypt(t, s) {
    return this.assertAlive(), cs(ct(this.privateKey, t), s);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, s) {
    return this.assertAlive(), ff(this.privateKey, t, s);
  }
  nip04Decrypt(t, s) {
    return this.assertAlive(), pf(this.privateKey, t, s);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    k(this.privateKey), this.destroyed = !0;
  }
}
const Uc = "bitlogin.connection.v1", $c = "bitlogin.connection.nwc.v1", qi = 120, oh = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), sh = /* @__PURE__ */ new Set(["connectable", "personal"]);
class _t extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function Bc(e, t) {
  return ge(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function Fc(e) {
  const t = e, s = (o) => {
    throw new _t(o);
  };
  (!t || typeof t != "object") && s("Connection record must be an object."), t.schema !== Uc && s("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && s("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && s("connection_type must be a non-empty string (§CV8.3)."), sh.has(t.tier) || s("tier must be connectable or personal."), oh.has(t.state) || s("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > qi) && s(`label must be a string of at most ${qi} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && s("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && s("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && s("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && s("notes must be a string or null.");
}
async function co(e) {
  Fc(e.record);
  const t = Gt(e.vaultPrk), s = P(t), n = Lc(e.record.connection_id), r = Ic(e.recordPrk, e.record.connection_id), o = await Ks(e.record, r, Bc(s, n));
  return we({
    pubkey: s,
    created_at: vn(e.previousCreatedAt, e.now),
    kind: ie,
    tags: [["d", n]],
    content: JSON.stringify(o)
  }, t);
}
async function ih(e, t, s) {
  if (!D(e))
    throw new _t("Connection record event has an invalid id or signature.");
  const n = P(Gt(t));
  if (e.pubkey !== n)
    throw new _t("Connection record event is not signed by this vault's identity.");
  const r = Qe(e, "d") ?? "", o = xc(r);
  if (o === null)
    throw new _t("Connection record event has a malformed d tag.");
  const i = JSON.parse(e.content), a = Bc(e.pubkey, r), l = [
    { prk: t, tier: "connectable" },
    ...s ? [{ prk: s, tier: "personal" }] : []
  ];
  for (const c of l) {
    let d;
    try {
      d = await As(i, Ic(c.prk, o), a);
    } catch {
      continue;
    }
    if (Fc(d), d.connection_id !== o)
      throw new _t("Connection record id does not match its d tag.");
    if (d.tier !== c.tier)
      throw new _t("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: c.tier, event: e };
  }
  return null;
}
function ah(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const mr = /^[0-9a-f]{64}$/u;
class Be extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function Wi(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new Be("Not an NWC URI: it must start with nostr+walletconnect://");
  let s;
  try {
    s = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new Be("The NWC URI is malformed.");
  }
  const n = s.hostname.toLowerCase();
  if (!mr.test(n))
    throw new Be("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], o = [];
  let i = null, a = null;
  for (const [l, c] of s.searchParams.entries())
    if (l === "relay") {
      if (!Pn(c))
        throw new Be("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(c);
    } else if (l === "secret") {
      const d = c.toLowerCase();
      if (!mr.test(d))
        throw new Be("The NWC URI's secret is not a 64-char hex client key.");
      i = d;
    } else l === "lud16" ? a = c : o.push([l, c]);
  if (r.length === 0)
    throw new Be("The NWC URI names no relay.");
  if (i === null)
    throw new Be("The NWC URI carries no secret.");
  return {
    schema: $c,
    wallet_pubkey: n,
    relays: r,
    secret: i,
    lud16: a,
    extra_params: o
  };
}
function ch(e) {
  Gc(e);
  const t = new URLSearchParams();
  for (const s of e.relays)
    t.append("relay", s);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [s, n] of e.extra_params)
    t.append(s, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function lh(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function Gc(e) {
  const t = e, s = (n) => {
    throw new Be(n);
  };
  (!t || typeof t != "object") && s("NWC credential must be an object."), t.schema !== $c && s("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !mr.test(t.wallet_pubkey)) && s("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && s("NWC credential must name at least one relay."), t.relays.some((n) => !Pn(n)) && s("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !mr.test(t.secret)) && s("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && s("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && s("NWC credential extra_params must be [key, value] string pairs.");
}
const uh = "bitlogin:vault-hwm:v2:", dh = "bitlogin/vault-hwm-index/v2", Vc = "bitlogin/vault-hwm-encryption/v2", yh = /^[0-9a-f]{64}$/u;
class Je extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function Is(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && yh.test(t.eventId);
}
function qc(e, t) {
  Lr(t);
  const s = ft(e, dh, 32), n = ge(t);
  try {
    return `${uh}${z(Ca(ls, s, n))}`;
  } finally {
    k(s, n);
  }
}
function fh(e, t) {
  return `bitlogin:vault-hwm:${Dc(e)}:${t}`;
}
async function hh(e, t, s) {
  const n = ft(e, Vc, 32), r = ge(JSON.stringify(s)), o = ge(t);
  try {
    const i = await nc(n, r, o), a = {
      v: 2,
      nonce: z(i.nonce),
      ciphertext: z(i.ciphertext)
    };
    return JSON.stringify(a);
  } finally {
    k(n, r, o);
  }
}
async function ph(e, t, s) {
  const n = ft(e, Vc, 32), r = ge(t);
  let o;
  try {
    const i = JSON.parse(s);
    if (i.v !== 2 || typeof i.nonce != "string" || typeof i.ciphertext != "string")
      throw new Je();
    o = await rc(n, ce(i.nonce), ce(i.ciphertext), r);
    const a = JSON.parse(ds(o));
    if (!Is(a))
      throw new Je();
    return a;
  } catch (i) {
    throw i instanceof Je ? i : new Je();
  } finally {
    k(n, r), o && k(o);
  }
}
async function Wc(e, t, s, n) {
  const r = qc(t, s);
  await e.set(r, await hh(t, r, n));
}
async function Jc(e, t, s) {
  const n = qc(t, s), r = await e.get(n);
  if (r !== void 0)
    return ph(t, n, r);
  const o = fh(t, s), i = await e.get(o);
  if (i === void 0)
    return null;
  try {
    const a = JSON.parse(i);
    if (!Is(a))
      throw new Je();
    return await Wc(e, t, s, a), await e.delete(o), a;
  } catch (a) {
    throw a instanceof Je ? a : new Je();
  }
}
async function jc(e, t, s, n) {
  if (!Is(n))
    throw new Je();
  const r = await Jc(e, t, s);
  r && Po({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await Wc(e, t, s, n);
}
async function wh(e) {
  const t = Gt(e.vaultPrk), s = new L(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await dt(s, e.event, {
      dTag: Lc(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    s.closeAll(), k(t);
  }
  return n.success && await jc(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const Ji = 500;
async function gh(e) {
  const t = Gt(e.vaultPrk), s = P(t), n = new L(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [ie], authors: [s], limit: Ji }, e.timeoutMs);
  } finally {
    n.closeAll(), k(t);
  }
  const o = r.outcomes.some((c) => c.events.length >= Ji), i = /* @__PURE__ */ new Map();
  for (const c of r.outcomes.flatMap((d) => d.events)) {
    if (!D(c) || c.pubkey !== s)
      continue;
    const d = xc(Qe(c, "d") ?? "");
    if (d === null)
      continue;
    const y = i.get(d);
    (!y || Po(c, y) > 0) && i.set(d, c);
  }
  const a = /* @__PURE__ */ new Map(), l = [];
  for (const [c, d] of i) {
    const y = await Jc(e.store, e.vaultPrk, c);
    if (y !== null && Po(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      l.push(c);
      continue;
    }
    a.set(c, d), await jc(e.store, e.vaultPrk, c, {
      createdAt: d.created_at,
      eventId: d.id
    });
  }
  return {
    events: a,
    rollbackWarnings: l,
    quorumMet: r.quorumMet,
    respondedCount: r.respondedCount,
    truncated: o
  };
}
class vh {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = th(this.connectionVaultRoot), this.vaultPublicKey = Dc(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = nh(this.connectionVaultRoot, t), k(t);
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
    const s = t.now ?? Math.floor(Date.now() / 1e3), n = {
      schema: Uc,
      connection_id: rh(),
      connection_type: t.connection_type,
      tier: t.tier,
      state: "active",
      label: t.label,
      created_at: s,
      updated_at: s,
      credential: t.credential,
      application_binding: t.application_binding ?? {
        origin: null,
        app_pubkey: null
      },
      notes: t.notes ?? null
    }, r = await co({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(t.tier),
      record: n,
      now: s
    });
    return { record: n, event: r };
  }
  /** Replaces a record's content. The tier is immutable — moving a secret
   *  between tiers is a delete-and-recreate, never a silent re-encryption. */
  async updateConnection(t, s, n) {
    const r = n ?? Math.floor(Date.now() / 1e3), o = {
      ...t.record,
      ...s,
      tier: t.record.tier,
      connection_id: t.record.connection_id,
      created_at: t.record.created_at,
      updated_at: r
    }, i = await co({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(o.tier),
      record: o,
      previousCreatedAt: t.event.created_at,
      now: r
    });
    return { record: o, event: i };
  }
  /** §CV11 step 2: the encrypted tombstone replacement. */
  async deleteConnection(t, s) {
    const n = s ?? Math.floor(Date.now() / 1e3), r = ah(t.record, n), o = await co({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(r.tier),
      record: r,
      previousCreatedAt: t.event.created_at,
      now: n
    });
    return { record: r, event: o };
  }
  /** Trial-decrypts one event; personal-tier records resolve only inside a sudo window. */
  decryptEvent(t) {
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : ih(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, s) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return Qa({
      privateKey: Gt(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: ie,
      createdAt: s ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return wh({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return gh({ vaultPrk: this.vaultPrk, ...t });
  }
  /**
   * Fetches and decrypts everything decryptable right now. Outside a sudo
   * window the personal tier is simply absent from the result — invisible,
   * not erroring, exactly like the app-facing API contract.
   */
  async listConnections(t) {
    const s = await this.fetchEvents(t);
    if (!s.quorumMet && !t.acknowledgeIncompleteQuorum)
      throw new Error("Not enough vault relays answered to list your connections reliably. Check your connection and retry.");
    const n = [], r = [];
    for (const o of s.events.values())
      try {
        const i = await this.decryptEvent(o);
        i && n.push(i);
      } catch {
        r.push(o.id);
      }
    return n.sort((o, i) => i.record.updated_at - o.record.updated_at), {
      connections: n,
      rollbackWarnings: s.rollbackWarnings,
      unreadable: r,
      truncated: s.truncated,
      quorumMet: s.quorumMet
    };
  }
}
const mh = "bitlogin", rt = "kv", Rt = "device-keys", bh = 2;
function kh() {
  return new Promise((e, t) => {
    const s = indexedDB.open(mh, bh);
    s.onupgradeneeded = () => {
      const n = s.result;
      n.objectStoreNames.contains(rt) || n.createObjectStore(rt), n.objectStoreNames.contains(Rt) || n.createObjectStore(Rt);
    }, s.onsuccess = () => e(s.result), s.onerror = () => t(s.error);
  });
}
class Eh {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const t = kh().then(
        (s) => (s.onclose = () => {
          this.forget(t), this.onClosedUnder?.();
        }, s.onversionchange = () => {
          s.close(), this.forget(t);
        }, s),
        (s) => {
          throw this.forget(t), s;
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
  async transaction(t, s) {
    for (let n = 0; ; n++) {
      const r = this.db();
      let o;
      try {
        o = await r;
      } catch (i) {
        if (n > 0) throw i;
        continue;
      }
      try {
        return o.transaction(t, s);
      } catch (i) {
        this.forget(r);
        const a = i instanceof DOMException && i.name === "InvalidStateError";
        if (a && n === 0 && this.onClosedUnder?.(), n > 0 || !a) throw i;
      }
    }
  }
  async read(t, s) {
    const n = await this.transaction(t, "readonly");
    return new Promise((r, o) => {
      const i = n.objectStore(t).get(s);
      i.onsuccess = () => r(i.result), i.onerror = () => o(i.error), n.onabort = () => o(n.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async write(t, s) {
    const n = await this.transaction(t, "readwrite");
    return new Promise((r, o) => {
      s(n.objectStore(t)), n.oncomplete = () => r(), n.onerror = () => o(n.error), n.onabort = () => o(n.error ?? new DOMException("The write was stopped.", "AbortError"));
    });
  }
  async get(t) {
    return this.read(rt, t);
  }
  async set(t, s) {
    return this.write(rt, (n) => n.put(s, t));
  }
  /** The keys kept under a prefix (docs/one-site-login.md: which sites' grants are kept here). */
  async keys(t) {
    const s = await this.transaction(rt, "readonly");
    return new Promise((n, r) => {
      const o = s.objectStore(rt).getAllKeys(IDBKeyRange.bound(t, `${t}￿`));
      o.onsuccess = () => n(o.result.filter((i) => typeof i == "string")), o.onerror = () => r(o.error), s.onabort = () => r(s.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async delete(t) {
    return this.write(rt, (s) => s.delete(t));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const s = await this.read(Rt, t);
    if (s) return s;
    const n = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(Rt, (r) => r.add(n, t)), n;
    } catch {
      const r = await this.read(Rt, t);
      if (r) return r;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    return this.write(Rt, (s) => s.delete(t));
  }
}
const mn = "bitlogin:session-public:v1";
function Uo(e) {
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
async function _h(e, t) {
  try {
    const s = {
      pubkey: t.pubkey,
      npub: t.npub,
      ...t.name ? { name: t.name } : {}
    };
    await e.set(mn, JSON.stringify(s));
  } catch {
  }
}
async function Ht(e) {
  try {
    await e.delete(mn);
  } catch {
  }
}
const Sh = "bitlogin:here:v1:", Hc = (e) => Sh + e, Ph = "bitlogin:session:v1";
async function Kh(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get(Hc(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(Ph) === void 0 ? !1 : Uo(await e.get(mn))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const Ah = 400, Rh = 1e4;
async function Th(e, t, s = (n) => new Promise((r) => setTimeout(r, n))) {
  let n = Ah;
  for (; ; ) {
    const r = await e();
    if (r !== null) return r;
    if (!t() || (await s(n), n = Math.min(n * 2, Rh), !t())) return null;
  }
}
const Oh = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Nh(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((s) => Array.isArray(s?.proofs) && s.proofs.length > 0)) throw new Error(Oh);
  return { keep: t, destroy: [] };
}
function Ch(e) {
  let t = 0;
  for (const s of e) for (const n of Array.isArray(s?.proofs) ? s.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function Mh(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const Tn = "bitlogin:session:v1", Ls = "bitlogin:session-device-key:v1";
function Yc(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Qc(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", Xt(e), "AES-GCM", !1, [t]);
}
async function nt(e, t = Tn) {
  try {
    const s = await e.get(t);
    if (!s) return "none";
    const n = JSON.parse(s);
    return Yc(n) ? "locked" : zc(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function Bn(e) {
  let t = "";
  for (const s of e) t += String.fromCharCode(s);
  return btoa(t);
}
function Fn(e) {
  const t = atob(e);
  return Uint8Array.from(t, (s) => s.charCodeAt(0));
}
function Xt(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function zc(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function bn(e, t, s, n = Tn) {
  const r = {
    everydayPrivateKeyHex: Array.from(t.everydayPrivateKey, (o) => o.toString(16).padStart(2, "0")).join(""),
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...t.connectionVaultRoot ? {
      connectionVaultRootHex: Array.from(
        t.connectionVaultRoot,
        (o) => o.toString(16).padStart(2, "0")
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
    const o = await e.getOrCreateDeviceKey(Ls), i = crypto.getRandomValues(new Uint8Array(12)), a = new TextEncoder().encode(JSON.stringify(r)), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, o, a), c = {
      v: 2,
      iv: Bn(i),
      ciphertext: Bn(new Uint8Array(l))
    };
    if (!s) {
      await e.set(n, JSON.stringify(c));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await Qc(s, "encrypt"), new TextEncoder().encode(JSON.stringify(c))), f = { v: 3, iv: Bn(d), ciphertext: Bn(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    s && await e.delete(n).catch(() => {
    });
  }
}
async function on(e, t, s = Tn, n) {
  let r;
  try {
    r = await e.get(s);
  } catch (o) {
    return n?.(ji(o)), null;
  }
  if (!r) return null;
  try {
    let o = JSON.parse(r);
    if (Yc(o)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Xt(Fn(o.iv)) }, await Qc(t, "decrypt"), Xt(Fn(o.ciphertext)));
      o = JSON.parse(new TextDecoder().decode(c));
    }
    if (!zc(o) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(s), null;
    const i = await e.getOrCreateDeviceKey(Ls), a = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: Xt(Fn(o.iv)) },
      i,
      Xt(Fn(o.ciphertext))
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
  } catch (o) {
    return n?.(ji(o)), null;
  }
}
function ji(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const Dh = "bitlogin:kept-session:v1:", ee = (e) => Dh + e;
async function Ee(e, t = Tn) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function Hi(e) {
  try {
    await e.delete(Tn), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(Ls);
  } catch {
  }
}
const Ih = 27300, It = {
  /** The longest address a picture, or a banner, may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function Yi(e) {
  if (typeof e != "string" || e.length > It.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= It.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const Lh = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function xh(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const s of e.slice(0, It.aboutChars * 8).normalize("NFC")) t += Lh(s.codePointAt(0)) ? " " : s;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, It.aboutChars).join("").trim();
}
function ze(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, s = dn(t.name), n = Yi(t.picture), r = Yi(t.banner), o = xh(t.about);
  return !s && !n && !r && !o ? null : { ...s ? { name: s } : {}, ...n ? { picture: n } : {}, ...r ? { banner: r } : {}, ...o ? { about: o } : {} };
}
function Uh(e, t) {
  if (!D(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > It.contentChars) return null;
  let s;
  try {
    s = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || Array.isArray(s)) return null;
  const n = s;
  return ze({ name: dn(n.display_name) || dn(n.displayName) || n.name, picture: n.picture, banner: n.banner, about: n.about });
}
function Qi(e, t) {
  let s = null;
  for (const n of e)
    !D(n) || n.kind !== 0 || n.pubkey !== t || s && n.created_at <= s.at || (s = { at: n.created_at, profile: Uh(n, t) });
  return s?.profile ?? null;
}
const $h = /^[0-9a-f]{64}$/u;
function Bh(e) {
  const t = yn(e.site);
  if (!t || typeof e.session != "string" || !$h.test(e.session) || e.session === e.identity) return null;
  const s = Math.floor(e.nowSeconds), n = ze(e.profile) ?? {}, r = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(s + It.passSec)]
  ];
  return n.name && r.push(["name", n.name]), n.picture && r.push(["picture", n.picture]), n.banner && !e.guest && r.push(["banner", n.banner]), n.about && r.push(["about", n.about]), { kind: Ih, created_at: s, tags: r, content: "" };
}
const $o = "bitlogin:kept-accounts:v1", br = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, Fh = /^[0-9a-f]{64}$/u;
function xs(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !Fh.test(t.pubkey)) return null;
  const s = ze({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = rn(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...s, at: n };
}
function Xc(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const s = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, br.accounts * 2)) {
    const o = xs(r);
    !o || s.has(o.pubkey) || (s.add(o.pubkey), n.push(o));
  }
  return n.sort((r, o) => o.at - r.at).slice(0, br.accounts);
}
function Zc(e, t, s, n = {}) {
  const r = e.find((a) => a.pubkey === t), o = xs({
    pubkey: t,
    at: s,
    name: dn(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!o) return { list: [...e], dropped: [] };
  const i = [o, ...e.filter((a) => a.pubkey !== t)];
  return { list: i.slice(0, br.accounts), dropped: i.slice(br.accounts).map((a) => a.pubkey) };
}
function Gh(e, t, s) {
  return e.map((n) => n.pubkey === t ? xs({ ...n, name: dn(s.name) || n.name, picture: s.picture ?? n.picture, about: s.about ?? n.about }) ?? n : n);
}
const rr = (e, t) => e.filter((s) => s.pubkey !== t);
async function oe(e) {
  try {
    return Xc(await e.get($o));
  } catch {
    return [];
  }
}
async function Te(e, t) {
  try {
    t.length === 0 ? await e.delete($o) : await e.set($o, JSON.stringify(t));
  } catch {
  }
}
const je = "bitlogin:signer-grant:v1:", el = "bitlogin:signer-grant-device-key:v1", fe = {
  /**
   * A remembered grant's end: none, held as a date far ahead (2026-12-04, the owner: a site stays allowed until the
   * user takes it back). A grant that lets a site read private messages, or a headset's own key (Way 2), keeps the
   * end it was given.
   */
  openUntil: ai.openUntil,
  /** A grant that lets a site read private messages: seven days from Allow (the owner, 2026-11-20). */
  messagesSec: ai.messagesSec,
  /** What a site BitLogin knew was kept for before 2026-12-04, read only to date a grant kept then with no `at`. */
  oldKeepSec: 720 * 3600,
  /** The same for a site it did not know. */
  oldUnknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, lo = (e) => e.at ?? e.until - ((x(e.site) ? ke(e.site) : Ko(e.site) !== null) ? fe.oldKeepSec : fe.oldUnknownKeepSec), St = (e, t) => t?.includes("messages") ? Math.floor(e) + fe.messagesSec : fe.openUntil, Vh = /^[0-9a-f]{64}$/u;
function Me(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const On = (e) => x(e) || Me(e), zi = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), Xi = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Zi = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, tl = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function ye(e, t, s) {
  const n = On(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || x(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), St(s, !t.permissions && !x(n) ? te(t.more) : []));
  if (!(r > s)) return !1;
  const o = crypto.getRandomValues(new Uint8Array(12));
  try {
    const i = await e.getOrCreateDeviceKey(el), a = JSON.stringify({
      site: n,
      key: tl(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...ze(t.profile) ? { profile: ze(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? yr.public.hourly : fe.signedKept)),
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
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-fe.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-yr.sensitive.hourly) } : {}
    }), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: o }, i, new TextEncoder().encode(a)), c = { v: 1, iv: zi(o), ciphertext: zi(new Uint8Array(l)) };
    return await e.set(je + n, JSON.stringify(c)), !0;
  } catch {
    return !1;
  }
}
const ea = "bitlogin:signer-grants-open-since:v1";
async function qh(e, t) {
  const s = await e.get(ea), n = Number(s);
  if (s !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(ea, String(r)), r;
}
async function q(e, t, s) {
  const n = On(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await qh(e, s), o = await e.get(je + n);
    if (!o) return null;
    const i = JSON.parse(o);
    if (i.v !== 1 || typeof i.iv != "string" || typeof i.ciphertext != "string") return null;
    const a = await e.getOrCreateDeviceKey(el), l = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Zi(Xi(i.iv)) }, a, Zi(Xi(i.ciphertext))), c = JSON.parse(new TextDecoder().decode(l)), d = (A) => typeof A == "number" && Number.isFinite(A) && A > 0 ? Math.floor(A) : void 0, y = ze(c.profile), f = c.permissions === void 0 ? void 0 : fn(c.permissions);
    if (f === null || f && (x(n) || !hn(n, f)))
      return await e.delete(je + n), null;
    const p = (A, I) => Array.isArray(A) ? A.filter((N) => typeof N == "number" && Number.isFinite(N)).slice(-I) : [];
    if (c.site !== n || typeof c.key != "string" || !Vh.test(c.key) || typeof c.until != "number") return null;
    const g = !f && !x(n) && te(c.more).includes("messages") || c.deviceGrant !== void 0;
    if (!(g ? c.until > s : c.until >= fe.openUntil || c.until > r) || c.until > fe.openUntil)
      return await e.delete(je + n), null;
    const v = g ? c.until : fe.openUntil, E = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (A) => Number.parseInt(A, 16));
    let S;
    if (c.deviceGrant !== void 0) {
      if (!Fd(c.deviceGrant, P(E), n, s))
        return E.fill(0), await e.delete(je + n), null;
      S = c.deviceGrant;
    }
    const b = {
      site: n,
      ...S ? { deviceGrant: S } : {},
      ...c.vr === !0 && !S && c.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (A) => Number.parseInt(A, 16)),
      until: v,
      ...typeof c.name == "string" && c.name ? { name: c.name.slice(0, 48) } : {},
      ...y ? { profile: y } : {},
      signed: p(c.signed, f ? yr.public.hourly : fe.signedKept),
      ...p(c.signedPass, fe.passKept).length ? { signedPass: p(c.signedPass, fe.passKept) } : {},
      ...!f && !x(n) && te(c.more).length ? { more: te(c.more) } : {},
      ...d(c.at) ? { at: d(c.at) } : {},
      ...!x(n) && x(c.memberOf) ? { memberOf: x(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...Y(c.relays).length ? { relays: Y(c.relays) } : {},
      ...d(c.checkedAt) ? { checkedAt: d(c.checkedAt) } : {},
      ...d(c.seenAt) ? { seenAt: d(c.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: p(c.signedSensitive, yr.sensitive.hourly) } : {}
    };
    return v !== c.until && await ye(e, b, s), b;
  } catch {
    return null;
  }
}
function Wh(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: te(e.more) } : {} }];
}
function Jh(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function mt(e, t) {
  const s = On(t);
  if (s)
    try {
      await e.delete(je + s);
    } catch {
    }
}
async function jh(e) {
  return typeof e.keys != "function" ? [] : (await e.keys(je)).map((t) => t.slice(je.length)).filter((t) => !!On(t));
}
function ta(e) {
  return { ...e, everydayPrivateKey: tl(e.everydayPrivateKey) };
}
function na(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.site != "string" || !On(t.site) || typeof t.everydayPrivateKey != "string" || !/^[0-9a-f]{64}$/u.test(t.everydayPrivateKey) || typeof t.until != "number" || !Number.isFinite(t.until)) return null;
  const s = Array.isArray(t.signed) ? t.signed.filter((n) => typeof n == "number" && Number.isFinite(n)) : [];
  return { ...t, site: t.site, until: t.until, signed: s, everydayPrivateKey: Uint8Array.from(t.everydayPrivateKey.match(/.{2}/gu), (n) => Number.parseInt(n, 16)) };
}
const nl = "bitlogin:signer-handoff:v1", Hh = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), Yh = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], Qh = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], zh = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...Yh, ...Qh]);
function Xh(e, t, s) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && "addOrder" in n != "removeOrder" in n : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && s(n.peerPublicKey) : !0;
}
const ra = /* @__PURE__ */ new Set([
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
  // Allow in VR (docs/vr-way.md): held whole in the worker: a family whose code is ours, and either the pairing's own
  // grant with the VR way chosen, or the family's own guest. Not on VR_ACTIONS, as a guest has no VR way.
  "vrAllowMore",
  "vrAllowApp",
  "signerTouch",
  "signerForget"
]), Bo = /^[0-9a-f]{64}$/;
function Zh(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function ep(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const rl = /^[0-9a-f]{32}$/u;
function oa(e, t, s, n, r = {}) {
  if (!Bo.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let o = null;
  if (n !== void 0) {
    const f = Me(n.site), p = fn(n.permissions);
    if (!f || !p || !hn(f, p)) throw new Error("That is not a permission set an application may be given.");
    o = { site: f, permissions: p };
  }
  const i = r.site === void 0 ? "" : Me(r.site);
  if (r.site !== void 0 && (!i || o && o.site !== i)) throw new Error("The hand-off names no usable site.");
  const a = ze(r.profile), l = !!i && r.visitOnly !== !0 && r.remember === !0, c = r.family === void 0 ? "" : x(r.family);
  if (r.family !== void 0 && (!c || o && !ke(c) || !l || !ne(i, c))) throw new Error("That is not a family this site may be allowed as.");
  const d = te(r.more);
  if (r.more !== void 0 && (d.length === 0 || !i || o || c)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || o || !i || !ja(i, c || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !Ja(r.deviceGrant, { device: P(e), site: i, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new V(s.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: nl, key: Zh(e), ...o ? { app: o } : {}, ...i ? { site: i } : {}, ...a ? { profile: a } : {}, ...l ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...Y(r.relays).length ? { relays: Y(r.relays) } : {}, ...c ? { family: c } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && rl.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function ol(e, t) {
  if (!e || !Bo.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const s = new V(t.slice());
  let n;
  try {
    n = s.nip44Decrypt(e.senderPublicKey, e.payload);
  } catch {
    throw new Error("The hand-off could not be opened.");
  } finally {
    s.destroy();
  }
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("The hand-off could not be read.");
  }
  if (r.v !== 1 || r.purpose !== nl || typeof r.key != "string" || !Bo.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const o = ep(r.key);
  try {
    P(o);
  } catch {
    throw o.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const i = r.site === void 0 ? null : Me(r.site);
  if (i === "")
    throw o.fill(0), new Error("The hand-off names no usable site.");
  const a = ze(r.profile), l = r.remember === !0 && !!i, c = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = Y(r.relays), y = r.family === void 0 ? null : x(r.family);
  if (y === "" || y && (r.app !== void 0 && !ke(y) || !l || !ne(i, y)))
    throw o.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = te(r.more);
  if (r.more !== void 0 && (f.length === 0 || !i || y || r.app !== void 0))
    throw o.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const p = typeof r.device == "string" && rl.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const v = i ? Ja(r.deviceGrant, { device: P(o), site: i, now: Date.now() / 1e3 }) : null;
    if (!v?.ok || r.app !== void 0 || v.origin !== (y || i))
      throw o.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    p.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !i || !ja(i, y || void 0))
      throw o.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    p.vr = !0;
  }
  if (r.app === void 0) return { key: o, app: null, site: i, profile: a, remember: l, at: c, relays: d, family: y, more: f, ...p };
  const w = r.app, g = w && typeof w == "object" ? Me(w.site) : "", m = w && typeof w == "object" ? fn(w.permissions) : null;
  if (!g || !m || !hn(g, m) || i && i !== g)
    throw o.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: o, app: { site: g, permissions: m }, site: g, profile: a, remember: l, at: c, relays: d, family: y, more: [], ...p };
}
const uo = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", tp = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
}, np = { follows: "change who you follow", messages: "send and read your private messages", items: "put things it offers in your bag" }, sa = "To take it back: https://bitlogin.network/sites/";
function rp(e, t) {
  const s = tp(t);
  if ("app" in e) {
    const r = e.as.replace(/\s+/gu, " ").trim().slice(0, 80), o = e.app.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${o ? `${o} at ${s}` : s} in VR${r ? `, as ${r},` : ""} to act as you, as it asked. ${sa} ${uo}`;
  }
  if ("allowed" in e) {
    const r = e.allowed.map((i) => np[i]).filter(Boolean), o = e.as.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${s} in VR${o ? `, as ${o},` : ""} to ${r.join(" and ") || "do more"}. ${sa} ${uo}`;
  }
  return `${"shown" in e ? `${s} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${s}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${s}.` : "paid" in e ? `You paid ${e.paid} sats in ${s}.` : "token" in e ? `You sent ${e.token} sats as a token in ${s}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${s}.`} ${uo}`;
}
function op(e, t, s) {
  const n = e.getPublicKey(), r = Math.floor(s), o = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, i = { ...o, id: tu(o) }, a = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(i)) }), l = new V(re());
  try {
    const c = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return l.signEvent({ kind: 1059, created_at: r - c, tags: [["p", n]], content: l.nip44Encrypt(n, JSON.stringify(a)) });
  } finally {
    l.destroy?.();
  }
}
const sl = 38e3, il = "38172", sp = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], ip = 8;
function ap(e, t, s = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const o of e)
    if (!(o.kind !== sl || !o.tags.some((i) => i[0] === "k" && i[1] === il)))
      for (const i of o.tags) {
        if (i[0] !== "u" || i[2] !== void 0 && i[2] !== "cashu") continue;
        const a = Tt(i[1]);
        if (!a || !a.startsWith("https://") || sp.includes(a)) continue;
        const l = r.get(o.pubkey) ?? /* @__PURE__ */ new Set();
        !l.has(a) && l.size >= ip || (l.add(a), r.set(o.pubkey, l), (n.get(a) ?? n.set(a, /* @__PURE__ */ new Set()).get(a)).add(o.pubkey));
      }
  return [...n].map(([o, i]) => ({ mint: o, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((o) => o.by >= 2 || o.byFollowed >= 1).sort((o, i) => i.byFollowed - o.byFollowed || i.by - o.by || o.mint.localeCompare(i.mint)).slice(0, s);
}
const Fo = 30078, Go = "bitlogin-receipt:", kr = 300, Er = "bitlogin:receipts:v1:";
function Us(e, t) {
  const s = e, n = s?.event;
  if (!n || typeof n != "object" || n.kind !== 30078 || typeof n.content != "string" || n.content.length > 8e3 || !Array.isArray(n.tags) || !D(n)) return null;
  try {
    if (JSON.parse(n.content).buyerPubkey !== t) return null;
  } catch {
    return null;
  }
  return {
    event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((r) => r.map(String)), content: n.content, sig: n.sig },
    title: typeof s?.title == "string" ? s.title.slice(0, 80) : "",
    via: yn(s?.via) || ""
  };
}
async function $s(e, t) {
  const s = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (i) => {
    try {
      const a = await e.get(i);
      return a ? JSON.parse(t.nip44Decrypt(s, a)) : null;
    } catch {
      return null;
    }
  }, o = await r(Er + s);
  for (const i of Array.isArray(o?.ids) ? o.ids.slice(0, kr) : []) {
    if (typeof i != "string") continue;
    const a = await r(`${Er}${s}:${i}`), l = Us(a, s);
    l && l.event.id === i && n.set(i, { ...l, saved: a?.saved === !0 });
  }
  return n;
}
async function Bs(e, t, s, n) {
  const r = t.getPublicKey(), o = (i) => t.nip44Encrypt(r, JSON.stringify(i));
  for (const i of n) {
    const a = s.get(i);
    a && await e.set(`${Er}${r}:${i}`, o(a));
  }
  await e.set(Er + r, o({ ids: [...s.keys()] }));
}
const _r = (e, t) => ({
  receipts: [...e.values()].map(({ event: s, title: n, via: r }) => ({ event: s, title: n, via: r })).sort((s, n) => n.event.created_at - s.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((s) => !s.saved)
});
async function al(e, t) {
  const { signer: s, store: n, relays: r } = e, o = s.getPublicKey(), i = Math.floor(e.now ?? Date.now() / 1e3), a = [];
  for (const [l, c] of t) {
    if (c.saved) continue;
    const d = s.signEvent({ kind: Fo, created_at: i, tags: [["d", Go + l]], content: s.nip44Encrypt(o, JSON.stringify({ v: 1, event: c.event, title: c.title, via: c.via })) });
    ae(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (c.saved = !0, a.push(l));
  }
  a.length && await Bs(n, s, t, a);
}
async function cp(e) {
  return _r(await $s(e.store, e.signer), !0);
}
async function lp(e) {
  const { signer: t, store: s, relays: n } = e, r = t.getPublicKey(), o = await $s(s, t), i = await n.queryQuorum({ kinds: [Fo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return _r(o, !0);
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const c of i.outcomes.flatMap((d) => d.events)) {
    if (c.kind !== Fo || c.pubkey !== r || !D(c)) continue;
    const d = c.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(Go)) continue;
    let y;
    try {
      y = Us(JSON.parse(t.nip44Decrypt(r, c.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(Go.length) || (a.add(y.event.id), !(o.has(y.event.id) || o.size >= kr) && (o.set(y.event.id, { ...y, saved: !0 }), l.push(y.event.id)));
  }
  for (const [c, d] of o)
    a.has(c) !== d.saved && (d.saved = a.has(c), l.push(c));
  return await Bs(s, t, o, l), await al(e, o), _r(o, !1);
}
async function up(e, t) {
  const { signer: s, store: n } = e, r = s.getPublicKey(), o = Array.isArray(t) ? t.slice(0, kr).map((l) => Us(l, r)) : [];
  if (o.length === 0 || o.some((l) => !l)) throw new Error("That is not a receipt of this account's.");
  const i = await $s(n, s), a = [];
  for (const l of o)
    if (!i.has(l.event.id)) {
      if (i.size >= kr) throw new Error("This account keeps as many receipts as it can.");
      i.set(l.event.id, { ...l, saved: !1 }), a.push(l.event.id);
    }
  return await Bs(n, s, i, a), await al(e, i).catch(() => {
  }), _r(i, !1);
}
function cl(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const s = La(t.listing);
  if (!s || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = yn(t.service);
  return n ? { listing: s, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: yn(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const ll = (e) => Array.isArray(e) ? e.map(cl).filter((t) => !!t).slice(-20) : [], Vo = 30078, qo = "bitlogin-pay-settings", ul = "bitlogin:pay-settings:v1:";
async function dl({ signer: e, store: t }) {
  const s = e.getPublicKey();
  try {
    const n = await t.get(ul + s), r = n ? JSON.parse(e.nip44Decrypt(s, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: fs(r.limitSats), orders: ll(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const Sr = ({ signer: e, store: t }, s) => t.set(ul + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(s)));
async function yl(e, t) {
  const { signer: s, relays: n } = e, r = s.getPublicKey(), o = s.signEvent({ kind: Vo, created_at: Math.floor(t.at), tags: [["d", qo]], content: s.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return ae(await n.publishAll(o, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function dp(e) {
  const { signer: t, relays: s } = e, n = t.getPublicKey();
  let r = await dl(e);
  const o = await s.queryQuorum({ kinds: [Vo], authors: [n], "#d": [qo], limit: 2 }, 3e3).catch(() => null);
  if (o && o.respondedCount > 0) {
    const i = o.outcomes.flatMap((l) => l.events).filter((l) => l.kind === Vo && l.pubkey === n && l.tags.some((c) => c[0] === "d" && c[1] === qo) && D(l)).sort((l, c) => c.created_at - l.created_at)[0];
    let a = null;
    try {
      const l = i ? JSON.parse(t.nip44Decrypt(n, i.content)) : null;
      l && (a = { limitSats: fs(l.limitSats), orders: ll(l.orders), at: typeof l.at == "number" ? l.at : i.created_at, saved: !0 });
    } catch {
      a = null;
    }
    a && (!r || a.at > r.at) ? (r = a, await Sr(e, r)) : r && (!r.saved || !a) && (r.saved = await yl(e, r), await Sr(e, r));
  }
  return { limitSats: r?.limitSats ?? Ia.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function yp(e, t) {
  const s = t ?? {}, n = await dl(e), r = { limitSats: n?.limitSats ?? Ia.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (s.limitSats !== void 0) {
    if (fs(s.limitSats) !== s.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = s.limitSats;
  } else if (s.addOrder !== void 0) {
    const o = cl({ ...s.addOrder, at: r.at });
    if (!o) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((i) => !(i.listing === o.listing && i.service === o.service)), o].slice(-20);
  } else if (typeof s.removeOrder == "string")
    r.orders = r.orders.filter((o) => o.order !== s.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await Sr(e, r), r.saved = await yl(e, r).catch(() => !1), r.saved && await Sr(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const fp = { enough: 2, graceMs: 700 };
function hp(e, t, s = fp) {
  const n = e.map((o) => t(o)), r = (o, i) => new Promise((a) => {
    const l = [];
    let c = n.length, d = 0, y = null, f = !1;
    const p = () => {
      f || (f = !0, y && clearTimeout(y), a(l));
    };
    if (c === 0) return p();
    for (const w of n)
      o(w).then((g) => {
        f || (l.push(g), i(g) && d++);
      }).catch(() => {
      }).finally(() => {
        if (c--, c === 0) return p();
        d >= Math.min(s.enough, n.length) && !y && (y = setTimeout(p, s.graceMs));
      });
  });
  return {
    relayUrls: [...e],
    async queryQuorum(o, i) {
      const a = await r((l) => l.queryQuorum(o, i), (l) => l.respondedCount > 0);
      return { outcomes: a.flatMap((l) => l.outcomes), respondedCount: a.reduce((l, c) => l + c.respondedCount, 0) };
    },
    async publishAll(o, i) {
      return (await r((a) => a.publishAll(o, i), (a) => a.some((l) => l.result.ok))).flat();
    },
    closeAll() {
      for (const o of n) o.closeAll();
    }
  };
}
const Wo = 30078, Jo = "bitlogin-drive:", Zt = 10063, pp = 24242, sn = "bitlogin:drive:v1:", wp = { autoPaySats: 0, at: 0, saved: !0 }, Fs = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function Gs(e, t) {
  const s = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...wp } }, r = async (a) => {
    try {
      const l = await e.get(a);
      return l ? JSON.parse(t.nip44Decrypt(s, l)) : null;
    } catch {
      return null;
    }
  }, o = await r(sn + s);
  if (!o) return n;
  for (const a of Array.isArray(o.folders) ? o.folders.slice(0, gs.folders + 1) : []) {
    if (typeof a != "string") continue;
    const l = await r(`${sn}${s}:${a}`), c = ws(l?.folder);
    c && n.folders.set(c.id, { folder: c, saved: l?.saved === !0 });
  }
  for (const a of Array.isArray(o.removed) ? o.removed : [])
    Array.isArray(a) && typeof a[0] == "string" && typeof a[1] == "number" && n.removed.set(a[0], a[1]);
  const i = o.settings;
  return n.settings = { ...Fs(i), at: typeof i?.at == "number" ? i.at : 0, saved: i?.saved !== !1 }, n;
}
async function Vs(e, t, s, n, r = []) {
  const o = t.getPublicKey(), i = (a) => t.nip44Encrypt(o, JSON.stringify(a));
  for (const a of n) {
    const l = s.folders.get(a);
    l && await e.set(`${sn}${o}:${a}`, i(l));
  }
  for (const a of r) await e.delete(`${sn}${o}:${a}`).catch(() => {
  });
  await e.set(sn + o, i({ folders: [...s.folders.keys()], removed: [...s.removed], settings: s.settings }));
}
const yo = (e, t) => ae(e) >= Math.min(2, t);
function fo(e, t, s, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: Wo, created_at: Math.floor(n), tags: [["d", Jo + t]], content: e.nip44Encrypt(r, JSON.stringify(s)) });
}
const Pr = (e, t) => ({
  folders: [...e.folders.values()].map((s) => s.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((s) => !s.saved) || e.removed.size > 0 || !e.settings.saved
});
async function fl(e, t) {
  const { signer: s, store: n, relays: r } = e, o = e.now ?? Date.now() / 1e3, i = [];
  for (const [a, l] of t.folders)
    l.saved || !yo(await r.publishAll(fo(s, a, { v: 1, folder: l.folder }, Math.max(o, l.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (l.saved = !0, i.push(a));
  for (const [a, l] of [...t.removed])
    yo(await r.publishAll(fo(s, a, { v: 1, deleted: !0, at: l }, Math.max(o, l)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(a);
  t.settings.saved || yo(await r.publishAll(fo(s, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(o, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await Vs(n, s, t, i);
}
async function gp(e) {
  return Pr(await Gs(e.store, e.signer), !0);
}
async function vp(e) {
  const { signer: t, store: s, relays: n } = e, r = t.getPublicKey(), o = await Gs(s, t), i = await n.queryQuorum({ kinds: [Wo], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return Pr(o, !0);
  const a = /* @__PURE__ */ new Map();
  for (const d of i.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== Wo || d.pubkey !== r || !D(d)) continue;
    const y = d.tags.find((p) => p[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith(Jo)) continue;
    const f = y.slice(Jo.length);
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
      (o.settings.saved || g > o.settings.at) && (o.settings = { ...Fs(f.settings), at: g, saved: !0 });
      continue;
    }
    const p = o.folders.get(d);
    if (f.deleted === !0) {
      const g = typeof f.at == "number" ? f.at : y.created_at;
      p && (p.saved || p.folder.at <= g) && (o.folders.delete(d), c.push(d)), o.removed.delete(d);
      continue;
    }
    const w = ws(f.folder);
    !w || w.id !== d || o.removed.has(d) || p && !p.saved && p.folder.at >= w.at || p && p.saved && p.folder.at >= w.at || (o.folders.set(d, { folder: w, saved: !0 }), l.push(d));
  }
  for (const [d, y] of o.folders) a.has(d) || (y.saved = !1);
  return await Vs(s, t, o, l, c), await fl(e, o), Pr(o, !1);
}
async function mp(e, t) {
  const { signer: s, store: n } = e, r = e.now ?? Date.now() / 1e3, o = (t.save ?? []).map(ws);
  if (o.some((c) => !c)) throw new Error("That is not a folder this drive can keep.");
  const i = await Gs(n, s), a = [], l = [];
  for (const c of o)
    i.folders.set(c.id, { folder: c, saved: !1 }), i.removed.delete(c.id), a.push(c.id);
  for (const c of t.remove ?? [])
    typeof c != "string" || !/^[0-9a-f]{16}$/u.test(c) || (i.folders.delete(c), i.removed.set(c, Math.floor(r)), l.push(c));
  if (i.folders.size > gs.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (i.settings = { ...Fs(t.settings), at: Math.floor(r), saved: !1 }), await Vs(n, s, i, a, l), await fl(e, i), Pr(i, !1);
}
function bp(e, t, s = Date.now() / 1e3) {
  const n = vs(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const o = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!o) throw new Error("A permission note names the one file it is for.");
  const i = e.signEvent({
    kind: pp,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(s) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(s) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", o]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), a = new TextEncoder().encode(JSON.stringify(i));
  let l = "";
  for (const c of a) l += String.fromCharCode(c);
  return btoa(l).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const hl = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => vs(t[1])).filter(Boolean))];
function kp(e, t, s = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const o of e) o.kind === Zt && (!n.has(o.pubkey) || n.get(o.pubkey).created_at < o.created_at) && n.set(o.pubkey, o);
  const r = /* @__PURE__ */ new Map();
  for (const o of n.values()) for (const i of hl(o).filter((a) => a.startsWith("https://")).slice(0, 6)) (r.get(i) ?? r.set(i, /* @__PURE__ */ new Set()).get(i)).add(o.pubkey);
  return [...r].map(([o, i]) => ({ server: o, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((o) => o.by >= 2 || o.byFollowed >= 1).sort((o, i) => i.byFollowed - o.byFollowed || i.by - o.by || o.server.localeCompare(i.server)).slice(0, s);
}
const Ep = "bitlogin/ecash-seed/v1", _p = "nut13";
function ia(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return ft($t(yt(Ep), e), _p, 64);
}
const jo = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), pl = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, qs = 2 ** 31 - 1, aa = ay;
function Ws(e, t) {
  return typeof aa == "function" ? aa(e, t) : (s) => ({ secret: sy(e, t, s), blindingFactor: oy(e, t, s) });
}
function Js(e, t) {
  const s = e(t), n = new TextEncoder().encode(jo(s.secret)), { r, B_: o } = iy(n, BigInt(`0x${jo(s.blindingFactor)}`));
  return { secret: n, r, B_: o.toHex(!0) };
}
const wl = (e) => {
  if (typeof e != "string" || !pl.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function Sp(e, t, s, n) {
  const r = wl(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(s) || s < 1 || s + n > qs) throw new Error("That counter is out of range.");
  const o = Ws(e, r), i = [];
  for (let a = s; a < s + n; a++)
    try {
      i.push({ counter: a, id: r, B_: Js(o, a).B_ });
    } catch {
    }
  return i;
}
const ca = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function js(e, t) {
  const s = t?.keys;
  if (!s || typeof s != "object" || Object.keys(s).length === 0 || Object.keys(s).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? Mi(s, { versionByte: 0 }) : Mi(s, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return s;
}
function Pp(e, t, s, n) {
  const r = wl(t), o = js(r, s);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const i = n.map((c) => c?.counter);
  if (new Set(i).size !== i.length) throw new Error("Each counter is finished once.");
  const a = Ws(e, r), l = { id: r, keys: o };
  return n.map((c) => {
    if (!Number.isSafeInteger(c?.counter) || c.counter < 1 || c.counter >= qs || !Number.isSafeInteger(c.amount) || c.amount < 1 || typeof c.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = o[String(c.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = Js(a, c.counter);
    if (!(typeof c.dleq?.e == "string" && typeof c.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!ny({ e: ca(c.dleq.e), s: ca(c.dleq.s) }, oo(y.B_), oo(c.C_), oo(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new ry({ amount: Ci.from(c.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: Ci.from(c.amount), C_: c.C_ }, l);
  });
}
function gl(e, t, s, n) {
  if (typeof t != "string" || !pl.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(s) || s.length === 0 || s.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!s.every((a) => Number.isSafeInteger(a) && a > 0 && a <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + s.length * 2 > qs) throw new Error("That counter is out of range.");
  const r = [], o = Ws(e, t);
  let i = n;
  for (const a of s)
    for (; ; ) {
      const l = i++;
      try {
        const c = Js(o, l);
        r.push({ amount: a, id: t, B_: c.B_, blindingFactor: c.r.toString(16).padStart(64, "0"), secret: jo(c.secret), counter: l });
        break;
      } catch (c) {
        if (i - n > s.length * 2) throw c;
      }
    }
  return { outputs: r, next: i };
}
const xr = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, ht = (e) => {
  if (typeof e != "string" || !xr.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, Ur = (e, t) => `bitlogin:ecash-lane:v1:${e}:${ht(t)}`, Kp = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, vl = (e) => `bitlogin:ecash-counters:v1:${e}`, kn = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, s) => e.request(t, s)) : null;
}, ml = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", $r = (e, t, s) => e.lock ? e.lock(t, s) : Promise.reject(Object.assign(new Error(ml), { code: "no-seed-here" })), Hs = (e) => `bitlogin:ecash-seed:${e}`;
async function Br(e, t) {
  const s = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(s, n));
  } catch {
    return null;
  }
}
async function Vt(e, t, s) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(s)));
}
async function Nn(e, t) {
  return Ua(await Br(e, Ur(e.signer.getPublicKey(), t)));
}
const Cn = (e) => {
  if (!e.lock) throw Object.assign(new Error(ml), { code: "no-seed-here" });
};
async function Ap(e, t) {
  return Cn(e), Nn(e, t);
}
async function Rp(e, t, s, n) {
  Cn(e);
  const r = e.seed();
  try {
    return Sp(r, t, s, n);
  } finally {
    r.fill(0);
  }
}
async function Tp(e, t, s, n) {
  Cn(e);
  const r = ht(t);
  await zs(e, r, s);
  const o = e.seed();
  try {
    return Pp(o, r, s, n);
  } finally {
    o.fill(0);
  }
}
const bl = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), kl = (e) => `bitlogin:ecash-keypins:v1:${e}`, Ho = /^[0-9a-f]{64}$/u, El = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([s], [n]) => Number(s) - Number(n) || s.localeCompare(n));
  return Array.from(yt(JSON.stringify(t)), (s) => s.toString(16).padStart(2, "0")).join("");
};
async function Fr(e) {
  const t = await Br(e, kl(e.signer.getPublicKey())), s = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!xr.test(n)) continue;
    typeof r == "string" && Ho.test(r) && (s[n] = { hash: r, at: 0 });
    const o = r;
    o && typeof o == "object" && typeof o.hash == "string" && Ho.test(o.hash) && Number.isSafeInteger(o.at) && o.at >= 0 && (s[n] = { hash: o.hash, at: o.at });
  }
  return s;
}
const Ys = (e, t) => Vt(e, kl(e.signer.getPublicKey()), t), Op = "These aren't the keys this mint's keyset was first used with here.", la = /* @__PURE__ */ new Map();
function Qs(e, t) {
  const s = e.signer.getPublicKey(), n = kn();
  if (n) return n(`bitlogin:ecash-keypins:${s}`, t);
  const r = (la.get(s) ?? Promise.resolve()).then(t, t);
  return la.set(s, r.catch(() => {
  })), r;
}
async function zs(e, t, s) {
  js(t, s);
  const n = El(s);
  return Qs(e, async () => {
    const r = await Fr(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(Op), { code: "pin-mismatch" });
    r[t] || await Ys(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function Np(e, t, s) {
  const n = ht(t);
  js(n, s);
  const r = { hash: El(s), at: Math.floor(Date.now() / 1e3) };
  return Qs(e, async () => {
    const o = await Fr(e), i = Math.max(r.at, (o[n]?.at ?? 0) + 1);
    return await Ys(e, { ...o, [n]: { hash: r.hash, at: i } }), { hash: r.hash, at: i };
  });
}
function Cp(e, t) {
  return Qs(e, async () => {
    const s = await Fr(e), n = t.filter((r) => xr.test(r.keysetId) && Ho.test(r.hash) && (!s[r.keysetId] || (r.at ?? 0) > s[r.keysetId].at));
    n.length && await Ys(e, { ...s, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function Mp(e, t, s) {
  const n = Ur(e.signer.getPublicKey(), t), r = Ua(s);
  if (!r) throw new Error("That is not a lane.");
  const o = await Nn(e, t);
  return o && (o.lane !== r.lane || r.next <= o.next) ? o : (await Vt(e, n, r), await Xs(e, t, r), r);
}
async function _l(e) {
  const t = await Br(e, vl(e.signer.getPublicKey())), s = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!xr.test(n) || !r || typeof r != "object"))
      for (const [o, i] of Object.entries(r)) xa(Number(o)) && Number.isSafeInteger(i) && ((s[n] ??= {})[o] = i);
  return s;
}
const ua = /* @__PURE__ */ new Map();
async function Xs(e, t, s) {
  const n = e.signer.getPublicKey(), r = async () => {
    const a = await _l(e), l = a[t] ??= {};
    (l[String(s.lane)] ?? 0) >= s.next || (l[String(s.lane)] = s.next, await Vt(e, vl(n), a));
  }, o = kn();
  if (o) return o(`bitlogin:ecash-counters:${n}`, r);
  const i = (ua.get(n) ?? Promise.resolve()).then(r, r);
  return ua.set(n, i.catch(() => {
  })), i;
}
function Dp(e, t, s) {
  const n = ht(t);
  return xa(s) ? $r(e, Hs(n), async () => {
    const r = await Nn(e, n);
    if (r) return r;
    const o = { lane: s, next: nu(s) };
    return await Vt(e, Ur(e.signer.getPublicKey(), n), o), await Xs(e, n, o), o;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function Ip(e, t, s, n) {
  Cn(e);
  const r = ht(t);
  return await zs(e, r, n), $r(e, Hs(r), async () => {
    const o = await Nn(e, r);
    if (!o) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const i = e.seed();
    let a;
    try {
      a = gl(i, r, s, o.next);
    } finally {
      i.fill(0);
    }
    if (a.next - 1 > $a(o.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const l = { lane: o.lane, next: a.next };
    return await Vt(e, Ur(e.signer.getPublicKey(), r), l), await Xs(e, r, l), { outputs: a.outputs.map(bl), from: o.next, next: a.next };
  });
}
function Lp(e, t, s) {
  const n = ht(t);
  return Number.isSafeInteger(s) ? $r(e, Hs(n), async () => {
    const r = await Nn(e, n);
    return !r || s <= r.next ? r : Mp(e, n, { lane: r.lane, next: Math.min(s, $a(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function xp(e, t, s) {
  Cn(e);
  const n = ht(t);
  return await zs(e, n, s), $r(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = Kp(e.signer.getPublicKey(), n), o = await Br(e, r), i = Number.isSafeInteger(o?.next) && o.next >= ci ? o.next : ci;
    if (i > ru) throw new Error("Every trial counter of this keyset has been used.");
    const a = e.seed();
    let l;
    try {
      l = gl(a, n, [1], i);
    } finally {
      a.fill(0);
    }
    return await Vt(e, r, { next: l.next }), bl(l.outputs[0]);
  });
}
const da = /* @__PURE__ */ new Map();
function De(e, t) {
  const s = e.getPublicKey(), n = kn();
  if (n) return n(`bitlogin:ecash-local:${s}`, t);
  const r = (da.get(s) ?? Promise.resolve()).then(t, t);
  return da.set(s, r.catch(() => {
  })), r;
}
const Sl = "bitlogin:ecash:v1:", En = (e) => e.startsWith("local:"), Pl = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`, Zs = 5e3, ya = 86400;
function fa(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of e) {
    const n = s?.id;
    typeof n == "string" && !t.has(n) && t.set(n, s);
  }
  return [...t.values()];
}
async function he(e, t) {
  const s = t.getPublicKey();
  try {
    const n = await e.get(Sl + s);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(s, n)), o = typeof r.wallet == "string" ? hs(r.wallet) : null, i = [];
    for (const l of Array.isArray(r.tokens) ? r.tokens : []) {
      const c = l, d = Ba(c.proofs);
      typeof c.event == "string" && c.event.length <= 80 && Tt(c.mint) && d?.length && i.push({ event: c.event, mint: Tt(c.mint), proofs: d });
    }
    const a = Array.isArray(r.gone) ? r.gone.filter((l) => typeof l == "string" && /^[0-9a-f]{64}$/u.test(l)).slice(-Zs) : [];
    return {
      wallet: o,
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
async function Xe(e, t, s) {
  const n = t.getPublicKey(), r = {
    wallet: s.wallet ? Fa(s.wallet) : null,
    tokens: s.tokens,
    ...s.walletAt ? { walletAt: s.walletAt } : {},
    ...s.walletUnsent ? { walletUnsent: !0 } : {},
    ...s.gone?.length ? { gone: s.gone.slice(-Zs) } : {},
    ...s.readAt ? { readAt: s.readAt } : {}
  };
  await e.set(Sl + n, t.nip44Encrypt(n, JSON.stringify(r)));
}
const Kr = (e, t) => ae(e) >= Math.min(2, t);
function Kl(e, t, s) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: Pt, created_at: Math.floor(s), tags: [], content: e.nip44Encrypt(n, uu(t)) });
}
function Up(e) {
  const t = /* @__PURE__ */ new Set(), s = [];
  for (const n of e) {
    const r = n.proofs.filter((o) => !t.has(o.secret));
    for (const o of r) t.add(o.secret);
    r.length && s.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return s;
}
const Ze = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: Up(e.tokens),
  offline: t,
  unsaved: e.tokens.some((s) => En(s.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function _n(e) {
  return Object.entries(await Fr(e).catch(() => ({}))).map(([t, s]) => ({ keysetId: t, hash: s.hash, ...s.at ? { at: s.at } : {} }));
}
async function Gr(e) {
  const t = await _l(e).catch(() => ({}));
  return Object.entries(t).flatMap(([s, n]) => Object.entries(n).map(([r, o]) => ({ keysetId: s, lane: Number(r), next: o })));
}
function Al(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((s) => (e.trials ?? []).some((n) => n.mint === s.mint && n.keysetId === s.keysetId && n.at >= s.at)) || !(t.pins ?? []).every((s) => (e.pins ?? []).some((n) => n.keysetId === s.keysetId && (n.at ?? 0) >= (s.at ?? 0))) ? !1 : (t.counters ?? []).every((s) => (e.counters ?? []).some((n) => n.keysetId === s.keysetId && n.lane === s.lane && n.next >= s.next)) : !0;
}
function Sn(e, t, s = [], n = []) {
  const r = au(e.trials, ...t.map((y) => y?.trials)), o = cu(e.counters, ...t.map((y) => y?.counters), s), i = lu(n, e.pins, ...t.map((y) => y?.pins)), { trials: a, counters: l, pins: c, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...o.length ? { counters: o } : {}, ...i.length ? { pins: i } : {} };
}
async function $p(e, t) {
  const { signer: s, store: n, relays: r } = e, o = s.getPublicKey(), i = await Gr(e), a = await he(n, s);
  if (!a.wallet || Al(a.wallet, Sn(a.wallet, [], i, await _n(e)))) return null;
  const c = ((await r.queryQuorum({ kinds: [pn], authors: [o], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((w) => w.events).filter((w) => w.kind === pn && w.pubkey === o && D(w)).sort((w, g) => g.created_at - w.created_at || w.id.localeCompare(g.id))[0];
  let d = null;
  try {
    d = c ? hs(s.nip44Decrypt(o, c.content)) : null;
  } catch {
    d = null;
  }
  const y = await _n(e), f = await De(s, async () => {
    const w = await he(n, s);
    if (!w.wallet) return null;
    const g = !!d && !!c && c.created_at >= (w.walletAt ?? 0), m = Sn(g ? d : w.wallet, [w.wallet, d], i, y), v = qr(t, Math.max(w.walletAt ?? 0, c?.created_at ?? 0));
    return await Xe(n, s, { ...w, wallet: m, walletAt: v, walletUnsent: !0 }), { wallet: m, at: v };
  });
  if (!f) return null;
  const p = await Vr(e, f.wallet, f.at);
  return De(s, async () => {
    const w = await he(n, s);
    return p && w.walletAt === f.at && (delete w.walletUnsent, await Xe(n, s, w)), w;
  });
}
async function Vr(e, t, s) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: pn, created_at: s, tags: [], content: e.signer.nip44Encrypt(n, Fa(t)) });
  return Kr(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function Bp(e) {
  return Ze(await he(e.store, e.signer), !0);
}
async function Fp(e) {
  const { signer: t, store: s, relays: n } = e, r = t.getPublicKey(), o = await he(s, t), i = Math.floor(e.now ?? Date.now() / 1e3), a = !o.readAt || i - o.readAt >= ya || i < o.readAt, [l, c, d] = await Promise.all([
    n.queryQuorum({ kinds: [pn], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [Pt], authors: [r], limit: ot.tokens }, 6e3),
    // Deletions since a day before the last full read, which is at most a day old: older ones were seen then, and their
    // records are in `gone`. One missed (another device's clock off) is read at the next full read, and until then its
    // record's proofs are left to the mint's word at the check.
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(Pt)], limit: ot.tokens, ...a ? {} : { since: Math.max(0, o.readAt - ya) } }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!c || !l || !d || c.respondedCount === 0) return Ze(o, !0);
  const y = (_, O) => _.filter((j) => j.kind === O && j.pubkey === r && D(j)), f = (_) => {
    try {
      return t.nip44Decrypt(r, _.content);
    } catch {
      return null;
    }
  }, p = y(l.outcomes.flatMap((_) => _.events), pn).sort((_, O) => O.created_at - _.created_at || _.id.localeCompare(O.id))[0], w = p && hs(f(p) ?? "") || null, m = !!o.wallet && (!p || (o.walletAt ?? 0) > p.created_at) ? o.wallet : w ?? o.wallet;
  w?.pins?.length && await Cp(e, w.pins).catch(() => {
  });
  const v = m ? Sn(m, [w, o.wallet], await Gr(e), await _n(e)) : null, E = fa(c.outcomes.flatMap((_) => _.events)), S = new Set(o.gone ?? []), b = new Set(E.map((_) => _?.id).filter((_) => typeof _ == "string" && !S.has(_))), A = fa(d.outcomes.flatMap((_) => _.events)).filter((_) => Array.isArray(_?.tags) && _.tags.some((O) => O[0] === "e" && typeof O[1] == "string" && b.has(O[1]))), I = y(A, 5).flatMap((_) => _.tags.filter((O) => O[0] === "e" && typeof O[1] == "string" && /^[0-9a-f]{64}$/u.test(O[1])).map((O) => O[1])), N = /* @__PURE__ */ new Set([...S, ...I]), C = /* @__PURE__ */ new Map();
  for (const _ of y(E.filter((O) => !N.has(O.id)), Pt)) C.set(_.id, _);
  const M = [...C.values()].flatMap((_) => {
    const O = ou(f(_) ?? "");
    return O ? [{ event: _.id, created_at: _.created_at, ...O }] : [];
  }), B = su(M, N), H = new Set(B.map((_) => _.event)), Ie = new Set(B.flatMap((_) => _.proofs.map((O) => O.secret))), le = new Set(M.flatMap((_) => _.del)), Mn = new Map(M.map((_) => [_.event, _.proofs.map((O) => O.secret)])), jr = (_) => c.outcomes.every((O) => {
    const j = new Set(O.events.map((X) => X.id));
    if (!j.has(_)) return !0;
    const Le = new Set([...j].filter((X) => X !== _ && H.has(X)).flatMap((X) => Mn.get(X) ?? []));
    return (Mn.get(_) ?? []).every((X) => Le.has(X));
  }), pt = M.filter((_) => !H.has(_.event) && !N.has(_.event) && !le.has(_.event) && _.proofs.length > 0 && _.proofs.every((O) => Ie.has(O.secret)) && jr(_.event));
  if (pt.length) {
    const _ = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...pt.map((O) => ["e", O.event]), ["k", String(Pt)]], content: "" });
    await n.publishAll(_, 6e3).catch(() => []);
  }
  const Dn = new Set(B.flatMap((_) => _.proofs.map((O) => O.secret)));
  let In = Math.max(p?.created_at ?? 0, o.walletAt ?? 0) || void 0, Hr = !1;
  if (v && !Al(w, v)) {
    const _ = qr(e.now ?? Date.now() / 1e3, In);
    await Vr(e, v, _) ? In = _ : Hr = !0;
  }
  const ri = [.../* @__PURE__ */ new Set([...o.gone ?? [], ...I])].slice(-Zs), wt = {
    wallet: v,
    tokens: [...B],
    ...In ? { walletAt: In } : {},
    ...Hr ? { walletUnsent: Hr } : {},
    ...ri.length ? { gone: ri } : {},
    ...a ? { readAt: i } : o.readAt ? { readAt: o.readAt } : {}
  }, $l = new Set(M.flatMap((_) => _.del));
  for (const _ of o.tokens.filter((O) => !En(O.event))) {
    if (C.has(_.event) || N.has(_.event) || $l.has(_.event)) continue;
    const O = _.proofs.filter((j) => !Dn.has(j.secret));
    if (O.length !== 0) {
      for (const j of O) Dn.add(j.secret);
      wt.tokens.push({ event: _.event, mint: _.mint, proofs: O });
    }
  }
  const Yr = /* @__PURE__ */ new Map();
  for (const _ of o.tokens.filter((O) => En(O.event))) {
    const O = _.proofs.filter((j) => !Dn.has(j.secret));
    for (const j of O) Dn.add(j.secret);
    O.length && Yr.set(_.mint, [...Yr.get(_.mint) ?? [], ...O]);
  }
  const Qr = [];
  for (const [_, O] of Yr) for (let j = 0; j < O.length; j += ot.proofsWritten) Qr.push({ mint: _, proofs: O.slice(j, j + ot.proofsWritten) });
  const Bl = e.now ?? Date.now() / 1e3, oi = Qr.map((_) => Kl(t, _, Bl)), Fl = await Promise.all(oi.map(async (_) => Kr(await n.publishAll(_, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [_, O] of Qr.entries()) wt.tokens.push({ event: Fl[_] ? oi[_].id : Pl(), ...O });
  const Gl = await De(t, async () => {
    const _ = await he(s, t), O = new Set(o.tokens.map((Le) => Le.event)), j = new Set(wt.tokens.flatMap((Le) => Le.proofs.map((X) => X.secret)));
    for (const Le of _.tokens.filter((X) => !O.has(X.event))) {
      const X = Le.proofs.filter((zr) => !j.has(zr.secret));
      X.length && wt.tokens.push({ ...Le, proofs: X });
      for (const zr of X) j.add(zr.secret);
    }
    return await Xe(s, t, wt), wt;
  });
  return Ze(Gl, !1);
}
const qr = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function Rl(e, t) {
  return De(e.signer, async () => {
    const s = await he(e.store, e.signer);
    if (s.walletAt !== t || !s.walletUnsent) return s;
    const n = { ...s };
    return delete n.walletUnsent, await Xe(e.store, e.signer, n), n;
  });
}
async function Gp(e, t) {
  const { signer: s, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(Tt).filter(Boolean))];
  if (r.length === 0 || r.length > ot.mints) throw new Error("Name between one and five mints, each an https address.");
  const o = await Gr(e), i = await _n(e), { wallet: a, at: l } = await De(s, async () => {
    const d = await he(n, s), y = (d.wallet?.trials ?? []).filter((w) => r.includes(w.mint)), f = Sn({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], o, i), p = qr(e.now ?? Date.now() / 1e3, d.walletAt);
    return await Xe(n, s, { ...d, wallet: f, walletAt: p, walletUnsent: !0 }), { wallet: f, at: p };
  });
  if (!await Vr(e, a, l)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return Ze(await Rl(e, l), !1);
}
async function Tl(e, t, s) {
  const { signer: n, store: r, relays: o } = e, i = e.now ?? Date.now() / 1e3, a = new Set(t.destroy.filter((b) => typeof b == "string" && b.length <= 80)), l = t.keep.map((b) => ({ mint: Tt(b.mint), proofs: Ba(b.proofs, 5e3) }));
  if (l.some((b) => !b.mint || !b.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const c = await De(n, async () => {
    const b = await he(r, n);
    {
      const C = /* @__PURE__ */ new Set();
      for (const M of b.tokens.filter((B) => !a.has(B.event))) {
        En(M.event) && M.proofs.length && M.proofs.every((B) => C.has(B.secret)) && a.add(M.event);
        for (const B of M.proofs) C.add(B.secret);
      }
    }
    const A = new Set(b.tokens.filter((C) => !a.has(C.event)).flatMap((C) => C.proofs.map((M) => M.secret))), I = l.flatMap((C) => {
      const M = [], B = C.proofs.filter((H) => !A.has(H.secret));
      for (let H = 0; H < B.length; H += ot.proofsWritten) M.push({ event: Pl(), mint: C.mint, proofs: B.slice(H, H + ot.proofsWritten) });
      return M;
    }), N = {
      wallet: b.wallet,
      tokens: [...b.tokens.filter((C) => !a.has(C.event)), ...I],
      ...b.walletAt ? { walletAt: b.walletAt } : {},
      ...b.walletUnsent ? { walletUnsent: !0 } : {},
      ...b.gone?.length ? { gone: b.gone } : {},
      ...b.readAt ? { readAt: b.readAt } : {}
    };
    return await Xe(r, n, N), { added: I, next: N };
  }), { added: d } = c;
  s?.(Ze(c.next, !1));
  const y = [...a].filter((b) => !En(b)), f = d.map((b, A) => Kl(n, { mint: b.mint, proofs: b.proofs, ...y.length && A === 0 ? { del: y } : {} }, i)), p = n.getPublicKey(), w = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: fr, created_at: Math.floor(i), tags: [], content: n.nip44Encrypt(p, iu({ ...t.history, created: f.map((b) => b.id), destroyed: y })) }) : null, [g, m] = await Promise.all([
    Promise.all(f.map(async (b) => Kr(await o.publishAll(b, 6e3).catch(() => []), o.relayUrls.length))),
    w ? o.publishAll(w, 6e3).then((b) => Kr(b, o.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), v = await De(n, async () => {
    const b = await he(r, n), A = new Map(d.flatMap((I, N) => g[N] ? [[I.event, f[N].id]] : []));
    for (const I of b.tokens) A.has(I.event) && (I.event = A.get(I.event));
    return await Xe(r, n, b), b;
  }), E = g.every(Boolean);
  if (w && m && !E) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [["e", w.id], ["k", String(fr)]], content: "" });
    await o.publishAll(b, 6e3).catch(() => []);
  }
  if (y.length && E) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [...y.map((A) => ["e", A]), ["k", String(Pt)]], content: "" });
    await o.publishAll(b, 6e3).catch(() => []);
  }
  const S = await $p(e, i);
  return Ze(S ? { ...v, wallet: S.wallet, ...S.walletAt ? { walletAt: S.walletAt } : {}, walletUnsent: !!S.walletUnsent } : v, !1);
}
async function Vp(e, t) {
  const { signer: s, store: n } = e, r = t, o = Tt(r?.mint);
  if (!o || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const i = r.keysetId, a = r.outcome, l = await Gr(e), c = await _n(e), { wallet: d, at: y } = await De(s, async () => {
    const f = await he(n, s);
    if (!f.wallet || !f.wallet.mints.includes(o)) throw new Error("That mint is not in this wallet.");
    const p = qr(e.now ?? Date.now() / 1e3, f.walletAt), w = Sn({ ...f.wallet, trials: du(f.wallet.trials, { mint: o, keysetId: i, outcome: a, at: p }) }, [], l, c);
    return await Xe(n, s, { ...f, wallet: w, walletAt: p, walletUnsent: !0 }), { wallet: w, at: p };
  });
  return await Vr(e, d, y) ? Ze(await Rl(e, y), !1) : Ze(await De(s, () => he(n, s)), !1);
}
const Wr = "bitlogin:signer-guest:v1:", qt = "bitlogin:signer-grant-device-key:v1", Lt = (e) => btoa(String.fromCharCode(...e)), xt = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Ut = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function Jr(e) {
  const t = await Dr(e);
  try {
    return Ir(t);
  } finally {
    k(t);
  }
}
async function Q(e, t) {
  const s = x(t);
  if (!s || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(Wr + s);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const o = await e.getOrCreateDeviceKey(qt), i = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ut(xt(r.iv)) }, o, Ut(xt(r.ciphertext))), a = JSON.parse(new TextDecoder().decode(i));
    return a.family !== s || typeof a.phrase != "string" ? null : { key: await Jr(a.phrase), phrase: a.phrase };
  } catch {
    return null;
  }
}
const qp = [["https://*.bitblocks.network", "https://*.bitportal.network"]], Wp = (e) => qp.find((t) => t.includes(e))?.filter((t) => t !== e) ?? [];
async function Jp(e, t) {
  const s = x(t);
  if (!s) throw new Error("A guest is made only for a family.");
  const n = await Q(e, s);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  for (const c of Wp(s)) {
    const d = await Q(e, c);
    if (!d) continue;
    try {
      await or(e, s, d.phrase);
    } finally {
      k(d.key);
    }
    const y = await Q(e, s);
    if (!y) throw new Error("The guest could not be kept here.");
    return y;
  }
  const r = lc(Oa()), o = await e.getOrCreateDeviceKey(qt), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, o, new TextEncoder().encode(JSON.stringify({ family: s, phrase: r })));
  await e.set(Wr + s, JSON.stringify({ v: 1, iv: Lt(i), ciphertext: Lt(new Uint8Array(a)) }));
  const l = await Q(e, s);
  if (!l) throw new Error("The guest could not be kept here.");
  return l;
}
async function ho(e, t) {
  const s = x(t);
  s && await e.delete(Wr + s);
}
const Ar = "bitlogin:paired-guest:v1", jp = 1200;
async function Hp(e, t, s) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await Jr(t);
  let r;
  try {
    r = P(n);
  } finally {
    k(n);
  }
  const o = await e.getOrCreateDeviceKey(qt), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, o, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(s) })));
  return await e.set(Ar, JSON.stringify({ v: 1, iv: Lt(i), ciphertext: Lt(new Uint8Array(a)) })), r;
}
async function Yp(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const s = await e.get(Ar);
    if (!s) return null;
    const n = JSON.parse(s);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(qt), o = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ut(xt(n.iv)) }, r, Ut(xt(n.ciphertext))), i = JSON.parse(new TextDecoder().decode(o));
    return typeof i.phrase != "string" || typeof i.at != "number" || t - i.at > jp || t < i.at - 60 ? (await e.delete(Ar), null) : i.phrase;
  } catch {
    return null;
  }
}
async function Qp(e) {
  await e.delete(Ar);
}
const Yo = "bitlogin:carry-key:v1", ha = "bitlogin:carry-sealed:v1", zp = 600, Xp = 60;
async function ei(e, t) {
  const s = await e.getOrCreateDeviceKey(qt), n = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: n }, s, new TextEncoder().encode(JSON.stringify(t)));
  return JSON.stringify({ v: 1, iv: Lt(n), ciphertext: Lt(new Uint8Array(r)) });
}
async function Zp(e, t) {
  if (!t || typeof e.getOrCreateDeviceKey != "function") return null;
  const s = JSON.parse(t);
  if (s.v !== 1 || typeof s.iv != "string" || typeof s.ciphertext != "string") return null;
  const n = await e.getOrCreateDeviceKey(qt), r = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ut(xt(s.iv)) }, n, Ut(xt(s.ciphertext)));
  return JSON.parse(new TextDecoder().decode(r));
}
async function Gn(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const s = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(s, (o) => o.toString(16).padStart(2, "0")).join(""), r = P(s);
    return await e.set(Yo, await ei(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    k(s);
  }
}
async function Vn(e, t) {
  try {
    const s = await Zp(e, await e.get(Yo));
    return !s || typeof s.key != "string" || !/^[0-9a-f]{64}$/u.test(s.key) || typeof s.at != "number" || t - s.at > zp || t < s.at - 60 ? null : Uint8Array.from(s.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(Yo).catch(() => {
    });
  }
}
async function ew(e, t) {
  const s = Number(await e.get(ha).catch(() => {
  }));
  return Number.isFinite(s) && t - s < Xp && t >= s ? !1 : (await e.set(ha, String(Math.floor(t))), !0);
}
async function or(e, t, s) {
  const n = x(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (await Q(e, n)) throw new Error("A guest is kept here already.");
  if (typeof s != "string" || !Rn(s)) throw new Error("That isn't a guest's phrase.");
  const r = await Jr(s);
  let o;
  try {
    o = P(r);
  } finally {
    k(r);
  }
  await e.set(Wr + n, await ei(e, { family: n, phrase: s }));
  const i = await Q(e, n);
  if (!i || P(i.key) !== o) throw new Error("The guest could not be kept here.");
  return k(i.key), o;
}
const tw = "bitlogin:signer-guest-apart:v1:";
async function nw(e, t, s) {
  const n = x(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (typeof s != "string" || !Rn(s)) throw new Error("That isn't a guest's phrase.");
  const r = await Jr(s);
  let o;
  try {
    o = P(r);
  } finally {
    k(r);
  }
  return await e.set(`${tw}${n}:${o}`, await ei(e, { family: n, phrase: s })), o;
}
async function Ol(e, t, s) {
  const n = dy(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(s)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...dr(t), ...dr(s)])));
  return Array.from(await Pd(n, r, yy), (o) => o.toString(16).padStart(2, "0")).join("");
}
const se = () => Math.floor(Date.now() / 1e3), Nl = 2e3, rw = 9e4, ow = 3e4;
async function sr(e, t, s, n = Nl) {
  const r = /* @__PURE__ */ new Set(), o = [], i = [], a = setInterval(() => {
    for (const l of o) l.connect().catch(() => {
    });
  }, n);
  return await Promise.all(
    e.map(async (l) => {
      try {
        const c = new Ft(l);
        o.push(c), i.push(
          await c.subscribeLive(t, (d) => {
            r.has(d.id) || (r.add(d.id), s(d));
          })
        );
      } catch {
      }
    })
  ), () => {
    clearInterval(a);
    for (const l of i) l.close();
    for (const l of o) l.close();
  };
}
const Qo = (e) => {
  const t = Number(e.tags.find((s) => s[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= se();
}, sw = 9e4;
async function pa(e) {
  const t = re(), s = P(t), n = new V(t.slice()), r = Co(e.code) || ly(), o = uy(), i = await Ol(r, o, s), a = Ya(r, o, s), l = se() + Math.min(e.ttlSec ?? Mo, Mo), c = new L([...e.relayUrls]);
  let d = "waiting", y, f, p, w = null, g = () => {
  }, m = null, v = null, E = !1, S = null;
  const b = () => {
    E || (E = !0, S && clearTimeout(S), c.closeAll(), n.destroy?.(), k(t));
  }, A = (N) => {
    d === "paired" || d === "ended" || d === "expired" || (d = N, m && clearInterval(m), v && clearTimeout(v), g(), N === "paired" && e.to && w ? S = setTimeout(b, sw) : b());
  }, I = () => {
    if (d !== "waiting" && d !== "found") return;
    const N = n.signEvent({
      kind: Ve,
      created_at: se(),
      tags: [[fy, i], ["nswp:origin", e.site], ["expiration", String(l)]],
      content: JSON.stringify({ device: e.device, salt: o, hint: a, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {}, ...e.wants && e.to && !e.create ? { wants: e.wants } : {} })
    });
    c.publishAll(N, 4e3).catch(() => []);
  };
  return g = await sr(e.relayUrls, { kinds: [Ve], "#p": [s], since: se() - 10 }, (N) => {
    if (d !== "waiting" && d !== "found" && d !== "picked" || Qo(N)) return;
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
        p = C, A("paired");
        return;
      }
      try {
        f = ol(C, t);
      } catch {
        return;
      }
      A("paired");
      return;
    }
    let M;
    try {
      M = JSON.parse(n.nip44Decrypt(N.pubkey, N.content));
    } catch {
      return;
    }
    if (d === "waiting" && Number.isSafeInteger(M.found) && M.found >= 10 && M.found <= 99) {
      if (Co(M.code) !== r) return;
      w = N.pubkey, y = e.create ? Ha() : M.found, d = "found";
      return;
    }
    if (e.create && d === "found" && N.pubkey === w && M.pick !== void 0) {
      if (M.pick !== y) return A("ended");
      d = "picked", v && clearTimeout(v), v = setTimeout(() => A("expired"), hy * 1e3);
      return;
    }
    M.end === !0 && N.pubkey === w && A("ended");
  }), I(), m = setInterval(I, e.republishMs ?? 2e3), v = setTimeout(() => A("expired"), Math.max(0, l - se()) * 1e3), {
    code: r,
    expires: l,
    state: () => ({ status: d, ...y !== void 0 ? { number: y } : {}, ...f ? { opened: f } : {}, ...p ? { sealed: p } : {}, ...d === "picked" && w ? { phone: w } : {} }),
    async send(N) {
      if (d !== "picked" || !w) throw new Error("No phone typed this headset's number.");
      const C = n.signEvent({ kind: Ve, created_at: se(), tags: [["p", w], ["expiration", String(se() + Do)]], content: N });
      await c.publishAll(C, 6e3);
    },
    cancel: () => {
      A("ended"), b();
    },
    async tell(N) {
      if (!(d !== "paired" || E || !w))
        try {
          const C = n.nip44Encrypt(w, JSON.stringify({ signedIn: N }));
          await c.publishAll(n.signEvent({ kind: Ve, created_at: se(), tags: [["p", w], ["expiration", String(se() + Do)]], content: C }), 6e3);
        } finally {
          b();
        }
    }
  };
}
function iw(e) {
  const t = new V(re()), s = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = async (l) => {
    if (n.has(l.id)) return;
    let c = () => {
    };
    const d = { said: null, heard: new Promise((y) => c = y), close: () => {
    }, hear: () => c() };
    n.set(l.id, d), d.close = await sr(e.relayUrls, { kinds: [Ve], "#p": [t.getPublicKey()], since: se() - 10 }, (y) => {
      if (!(y.pubkey !== l.key || Qo(y)))
        try {
          const f = JSON.parse(t.nip44Decrypt(l.key, y.content));
          if (typeof f.signedIn != "boolean") return;
          d.said = f.signedIn, d.hear();
        } catch {
        }
    });
  };
  let o = null;
  const i = () => {
    o?.(), o = null;
  }, a = async (l, c, d = 0) => {
    i();
    const y = new L([...e.relayUrls]), f = () => y.publishAll(t.signEvent({ kind: Ve, created_at: se(), tags: [["p", l.key], ["e", l.id], ["expiration", String(se() + Do)]], content: c }), 6e3);
    try {
      await f();
    } catch (g) {
      throw y.closeAll(), g;
    }
    if (d <= 0) return y.closeAll();
    const p = setInterval(() => void f().catch(() => []), Nl), w = setTimeout(i, d);
    o = () => {
      clearInterval(p), clearTimeout(w), y.closeAll();
    };
  };
  return {
    async find(l, { waitMs: c = 6e3, settleMs: d = 2e3 } = {}) {
      const y = Co(l);
      if (!y) return [];
      const f = /* @__PURE__ */ new Map();
      await new Promise((w) => {
        let g = null, m = () => {
        };
        const v = () => {
          m(), w();
        }, E = setTimeout(v, c);
        sr(e.relayUrls, { kinds: [Ve], since: se() - Mo }, (S) => {
          const b = py(S, se());
          if (!b || b.hint !== Ya(y, b.salt, b.key)) return;
          const A = f.get(b.key);
          (!A || A.at <= b.at) && f.set(b.key, b), g || (g = setTimeout(() => {
            clearTimeout(E), v();
          }, d));
        }).then((S) => m = S);
      });
      const p = [];
      for (const w of [...f.values()].sort((g, m) => m.at - g.at).slice(0, cy))
        await Ol(y, w.salt, w.key) === w.hash && (s.set(w.key, y), p.push(w));
      return p;
    },
    async found(l) {
      const c = s.get(l.key);
      if (!c) throw new Error("That headset wasn't found by its code here.");
      const d = Ha();
      return await a(l, t.nip44Encrypt(l.key, JSON.stringify({ found: d, code: c })), rw), d;
    },
    async end(l) {
      await a(l, t.nip44Encrypt(l.key, JSON.stringify({ end: !0 })));
    },
    async answer(l, c) {
      await r(l).catch(() => {
      }), await a(l, JSON.stringify(c), ow);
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
        sr(e.relayUrls, { kinds: [Ve], "#p": [y], since: se() - 10 }, (v) => {
          if (!(v.pubkey !== l.key || Qo(v)))
            try {
              const E = JSON.parse(v.content).phrase;
              if (!E || typeof E.senderPublicKey != "string" || typeof E.payload != "string") return;
              const S = JSON.parse(t.nip44Decrypt(E.senderPublicKey, E.payload));
              typeof S.phrase == "string" && g(S.phrase);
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
const wa = (e) => e.then(
  () => {
  },
  () => {
  }
);
class aw {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, s) {
    if (t === null) {
      const i = Promise.all([this.alone, ...this.lanes.values()]).then(s, s);
      return this.alone = wa(i), this.lanes.clear(), i;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(s, s);
    return this.lanes.set(t, wa(r)), r;
  }
}
const cw = 3 * 6e4;
class lw {
  constructor(t, s = Date.now, n = (r, o) => new Ft(r, { connectTimeoutMs: o })) {
    this.connectTimeoutMs = t, this.now = s, this.open = n;
  }
  connections = /* @__PURE__ */ new Map();
  failedAt = /* @__PURE__ */ new Map();
  /** The kept connection to a relay, opened the first time it is wanted. */
  connectionFor = (t) => {
    let s = this.connections.get(t);
    return s || (s = this.open(t, this.connectTimeoutMs), this.connections.set(t, s)), s;
  };
  /** Whether this relay failed within the memory's time. */
  notWaitedFor = (t) => {
    const s = this.failedAt.get(t);
    return s === void 0 ? !1 : this.now() - s < cw ? !0 : (this.failedAt.delete(t), !1);
  };
  /**
   * What a relay did when it was tried. A failure is remembered, and its connection dropped, so the next try after the
   * memory's time starts afresh. An answer clears what was remembered.
   */
  heard = (t, s) => {
    if (s) {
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
function uw(e, t) {
  const s = t instanceof Error ? t : new Error(String(t)), n = s.code;
  return { id: e, ok: !1, error: s.message, errorName: s.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const dw = {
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
}, yw = /* @__PURE__ */ new Set(["loadProfile", "profileContent", "ecashMints"]);
function fw(e) {
  return e.startsWith("nip46") || e === "ecashPeek" || e === "drivePeek" || e === "receiptsPeek" || yw.has(e);
}
function hw(e) {
  return dw[e] ?? null;
}
const pw = 24 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = ey(globalThis.fetch.bind(globalThis), W()));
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
let et = null, Ke = null, ga = Xd, qn = ty, de = null, po = null, Wn = null, U = null, K = [...za], F = [...Xa];
const h = new Eh();
h.onClosedUnder = () => mw();
let zo = !1, Xo = !1;
function va(e) {
  zo || (K = e.vaultRelays), Xo || (F = e.discoveryRelays);
}
const ww = 1500, ti = new aw();
let T = null, wo = Date.now();
const gw = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), Cl = "bitlogin:taken-back:v1:";
async function ma(e) {
  try {
    const t = await h.get(Cl + e);
    return (t ? qa(JSON.parse(t)) : null) ?? To;
  } catch {
    return To;
  }
}
function Jn(e, t) {
  try {
    return qa(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function _e() {
  Z(), T && k(T), T = null;
}
Ad(_e);
Rd((e) => {
  if (T) {
    if (e === "off") {
      k(T), T = null;
      return;
    }
    _e(), He({ notify: "locked" });
  }
});
let an = !1, cn = null;
async function jn() {
  u.signerOnly && u.site && await h.set(Hc(u.site), "1").catch(() => {
  });
}
let ir = "";
function Ne() {
  return cn !== null && u.signer === cn;
}
const vw = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function mw() {
  an || (an = !0, bw().finally(() => an = !1));
}
async function bw() {
  if (!u.signer || !u.everydayPrivateKey || Ne()) return;
  const e = u.signer, t = e.getPublicKey(), s = u.signerOnly, n = u.site;
  await Th(
    () => Kh(h, { pubkey: t, signerOnly: s, site: n, keptSlot: ee(t) }),
    () => u.signer === e
  ) !== !1 || u.signer !== e || !u.everydayPrivateKey || (cn = e, ir = t, Ew(u.everydayPrivateKey.slice(), [...u.relays]), He({ notify: "signed-out", why: "storage-cleared" }), ti.run(null, async () => {
    u.signer === e && _e();
  }).catch(() => {
  }).finally(() => {
    cn === e && (cn = null);
  }));
}
async function kw(e) {
  const t = Pe, s = Nh(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...K])].slice(0, 16), r = cr(n);
  try {
    const o = await Tl({ signer: t.signer, store: new Ds(), relays: r }, s);
    if (o.unsaved) throw new Error(Mh(Ch(s.keep)));
    return { ...o, mints: [...new Set(o.tokens.map((i) => i.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function ba() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const Ml = 60 * 6e4;
let Dl = Ml, Pe = null;
function Ew(e, t) {
  ka(), Pe = { signer: new V(e), relays: t, timer: setTimeout(ka, Dl) };
}
function ka() {
  Pe && (clearTimeout(Pe.timer), Pe.signer.destroy(), Pe = null);
}
async function bt() {
  const e = await be(h);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !T && (await nt(h) === "locked" || (await oe(h)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, Zn.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function R() {
  if (Ne()) throw new Error(vw);
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function me() {
  const e = R();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const Zo = "bitlogin:world-counts:v1:", _w = "bitlogin:follows-seen:v1:", Sw = "bitlogin:bag-kept:v1:", Pw = "bitlogin:bag-day:v1:", es = /* @__PURE__ */ new Map();
async function Ae(e, t, s, n = !0) {
  const r = `${Zo}${e}:${t}`;
  let o = es.get(r);
  if (!o)
    try {
      const c = n ? JSON.parse(await h.get(r) ?? "[]") : [];
      o = Array.isArray(c) ? c.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-s.hourly) : [];
    } catch {
      o = [];
    }
  const i = Hu(s, o), a = Date.now(), l = i.take(a);
  return es.set(r, i.times()), l && n && await h.set(r, JSON.stringify(i.times())).catch(() => {
  }), l;
}
function go() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function Z() {
  ar.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function Ea(e) {
  return Z(), u.pendingRecovery = e, u.signer = new V(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, ts(
    e.currentRecoveryPayload.connection_vault_root ? ce(e.currentRecoveryPayload.connection_vault_root) : void 0
  ), os(), {
    everydayPublicKey: e.everydayPublicKey,
    accountId: e.accountId,
    generalRelays: e.generalRelays,
    dmRelays: e.dmRelays,
    chainWarning: e.chainWarning,
    everydayKeyDerived: e.everydayKeyDerived
  };
}
function ts(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && k(t);
}
async function Re() {
  if (an || Ne() || !u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await be(h);
  e && !T && (await er(h), await ns());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, s = e && T ? T : null;
  await bn(h, t, s);
  const n = P(u.everydayPrivateKey);
  await bn(h, t, s, ee(n));
  const r = Zc(await oe(h), n, Date.now() / 1e3);
  for (const o of r.dropped) await Ee(h, ee(o));
  await Te(h, r.list), await Il();
}
async function ns() {
  for (const e of await oe(h)) await Ee(h, ee(e.pubkey));
  await Te(h, []);
}
async function _a(e, t) {
  const s = u.everydayPrivateKey ? P(u.everydayPrivateKey) : "";
  let n = await oe(h);
  for (const r of n) {
    if (r.pubkey === s) continue;
    const o = await on(h, e, ee(r.pubkey));
    o ? (await bn(h, o, t, ee(r.pubkey)), o.everydayPrivateKey.fill(0), o.connectionVaultRoot?.fill(0)) : (await Ee(h, ee(r.pubkey)), n = rr(n, r.pubkey));
  }
  await Te(h, n);
}
async function Hn(e) {
  let t = "";
  const s = await on(h, T, e, (n) => t = n);
  return s ? (Z(), u.signer = new V(s.everydayPrivateKey), u.everydayPrivateKey = s.everydayPrivateKey, u.accountId = s.accountId, u.recoveryPublicKey = s.recoveryPublicKey, u.activeCredentialEvent = s.activeCredentialEvent, u.activeRecoveryEvent = s.activeRecoveryEvent, u.everydayKeyDerived = s.everydayKeyDerived ?? !1, u.connectionVaultRoot = s.connectionVaultRoot ?? null, u.vaultKnown = s.vaultEnabled !== void 0, await Il(), xl(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: s.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function Il() {
  if (!u.signer || an || Ne()) return;
  const e = u.signer.getPublicKey();
  await _h(h, { pubkey: e, npub: rn(e) });
}
function W() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const vo = "bitlogin:held:v1:", ni = 3e3, Sa = 2500, ar = new lw(ni), $ = (e) => {
  const t = new L(e, {
    connectTimeoutMs: ni,
    connectionFor: ar.connectionFor,
    notWaitedFor: ar.notWaitedFor,
    heard: ar.heard
  }), s = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = Sa) => s(n, Math.min(r, Sa)), t;
}, Kw = 1500, cr = (e) => {
  const t = $(e);
  return t.publishAll = (s, n) => t.publishEnough(s, n, 2, Kw), t;
}, kt = (e) => hp(e, (t) => $([t]));
function tt() {
  if (!Va(W())) throw new Error("That is done at BitLogin's own address.");
}
function mo(e) {
  if (e === void 0) return W();
  const t = Me(e);
  if (!t || !Va(W())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function rs() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new vh(u.connectionVaultRoot.slice()), u.vault;
}
function Yt(e) {
  const { record: t } = e, s = {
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
    s.walletPubkey = n.wallet_pubkey, s.relayCount = n.relays?.length;
  }
  return s;
}
async function lr() {
  const e = rs(), t = await e.listConnections({ relayUrls: K, store: h });
  return {
    vault: e,
    connections: t.connections.filter((s) => s.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function bo(e) {
  const { vault: t, connections: s } = await lr(), n = s.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let lt = null, Ce = null;
function Pa(e) {
  He({ notify: "nip46-auth-url", url: e });
}
function Qt() {
  if (!lt) throw new Error("No remote signer is connected.");
  return lt;
}
function Yn() {
  Ce && (Ce.abort.abort(), k(Ce.clientSecretKey), Ce = null);
}
function Ll(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function Ka(e, t) {
  lt && Ll(lt.client), lt = { client: e, userPubkey: t };
}
async function Et(e) {
  const { signer: t } = R();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const s = t.getPublicKey(), n = $([.../* @__PURE__ */ new Set([...u.relays, ...K])].slice(0, 12));
  let r = [];
  try {
    const l = (await n.queryQuorum({ kinds: [Ei], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events).filter((c) => c.kind === Ei && c.pubkey === s && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
    r = [...new Set((l?.tags ?? []).filter((c) => c[0] === "relay").map((c) => Xu(c[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const o = op(t, rp(e, u.site), Date.now() / 1e3), i = $(r);
  try {
    return (await i.publishAll(o, 6e3)).filter((a) => a.result.ok).length;
  } finally {
    i.closeAll();
  }
}
async function Aa(e) {
  const { signer: t } = R(), s = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(G);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${G}`);
  const r = $(n);
  let o, i = !1;
  try {
    const a = await r.queryQuorum({ kinds: [e.kind], authors: [s], limit: 2 }, 4e3);
    i = a.respondedCount > 0, o = a.outcomes.flatMap((l) => l.events).filter((l) => l.kind === e.kind && l.pubkey === s && D(l)).sort((l, c) => c.created_at - l.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!i) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${G[0].toLowerCase()}${G.slice(1)}`);
  if (e.kind === 0 && !Qd(e.content, o?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${G}`);
  if (e.kind === 10002 && !zd(e.tags, o?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${G}`);
}
let ln = null;
const ko = () => {
  const e = ln;
  if (ln = null, !!e) {
    e.wait();
    for (const t of e.closers)
      try {
        t();
      } catch {
      }
  }
};
async function os() {
  if (!u.everydayPrivateKey || u.signerOnly) return;
  const e = Math.floor(Date.now() / 1e3);
  await h.set(zt(P(u.everydayPrivateKey)), Ao({ at: e, checkedAt: e, seenAt: 0 })).catch(() => {
  }), xl();
}
async function xl() {
  if (!u.signer || !ss()) return;
  const e = u.signer, t = W(), s = e.getPublicKey(), n = `${Kt}:${s}`, o = ((l) => {
    try {
      return typeof l == "string" ? No(JSON.parse(l)) : null;
    } catch {
      return null;
    }
  })(await h.get(n).catch(() => {
  })) ?? _i;
  if (!Si(o, t)) return;
  const i = [.../* @__PURE__ */ new Set([...Y(u.relays), ...K])].slice(0, 12), a = $(i);
  try {
    const l = await a.queryQuorum({ kinds: [st], authors: [s], "#d": [Kt], limit: 2 }, 5e3);
    if (l.respondedCount < Math.min(2, i.length) || u.signer !== e) return;
    const c = Date.now() / 1e3, d = Ga(l.outcomes.flatMap((m) => m.events), s, Kt, c);
    let y = null;
    if (d) {
      try {
        y = No(JSON.parse(e.nip44Decrypt(s, d.content)));
      } catch {
        y = null;
      }
      if (!y) return;
    }
    const f = Pi(y ?? _i, o);
    if (!Si(f, t)) return void await h.set(n, eo(f)).catch(() => {
    });
    const p = Pi(f, { apps: [{ site: t, at: Math.floor(c) }] }), w = e.signEvent({
      kind: st,
      created_at: Math.max(Math.floor(c), (d?.created_at ?? 0) + 1),
      tags: [["d", Kt]],
      content: e.nip44Encrypt(s, eo(p))
    });
    ae(await a.publishAll(w, 6e3)) >= Math.min(2, i.length) && await h.set(n, eo(p)).catch(() => {
    });
  } catch {
  } finally {
    a.closeAll();
  }
}
async function Ra(e, t, s) {
  const n = td(e), r = async () => ed(await h.get(n).catch(() => {
  }), Date.now() / 1e3);
  let o = s ? null : await r();
  for (let y = 0; o?.pending && y < 6e3; y += 300)
    await new Promise((f) => setTimeout(f, 300)), o = await r();
  if (o?.pending) return null;
  if (o) return o;
  const i = Date.now() / 1e3;
  await h.set(n, JSON.stringify({ at: Math.floor(i), pending: !0 })).catch(() => {
  });
  const a = $(t);
  let l, c;
  try {
    [l, c] = await Promise.all([
      a.queryQuorum({ kinds: [st], authors: [e], "#d": [zn], limit: 2 }, 5e3),
      a.queryQuorum({ kinds: [$e], authors: [e], limit: 2 }, 5e3)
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
async function Eo(e, t, s) {
  const n = Qu(await h.get(ki(e)).catch(() => {
  }));
  if (!t) return n;
  const r = n ? Ro(n, t, s) : t;
  return await h.set(ki(e), Oo(r)).catch(() => {
  }), r;
}
let Ul = !1;
const ss = () => !u.signerOnly && !u.deviceGrant && !Ul && !!W() && !Yu.includes(W()), Aw = "bitlogin:lifted:v1:", is = "bitlogin:guest-more:v1:";
async function Ta(e, t, s) {
  try {
    const n = JSON.parse(await h.get(is + e) ?? "null");
    return !n || n.v !== 1 || n.pubkey !== t || typeof n.until != "number" || s >= n.until ? [] : te(n.more);
  } catch {
    return [];
  }
}
function Qn(e) {
  const t = e, s = yn(t.site);
  if (!s) throw new Error("Not a site.");
  const n = typeof t.family == "string" && x(t.family) && ne(s, t.family) ? t.family : null;
  return { site: s, family: n };
}
function _o(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 2e5 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const ue = (e) => Object.assign(new Error(`carry: ${e}`), { code: `carry-${e}` });
async function as(e, t, s = "") {
  if (u.signerOnly && !ra.has(e) && !(u.vr && zh.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !ra.has(e) && !Xh(e, t, (n) => yi.some((r) => r.pubkey === n) || ve(W())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !Hh.has(e)) throw Object.assign(new Error(Vd), { code: "from-phone" });
  if (!T) {
    const n = Td();
    n && await be(h) ? T = n : n && k(n);
  }
  switch (T && e !== "configure" && !Od() && Date.now() - wo > Zn.idleSec * 1e3 && _e(), gw.has(e) || (wo = Date.now(), Nd()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return bt();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (R(), await be(h) && !T) throw new Error("Unlock first.");
      const n = await xd(h, t.pin, T ?? void 0);
      return await _a(T, n), T && k(T), T = n, await Re(), Un(n), bt();
    }
    case "lockSetDevice": {
      if (R(), !T) throw new Error("Turn the lock on first.");
      const n = t, r = ce(String(n.prfOutput));
      try {
        await Ld(h, T, String(n.credentialId), r);
      } finally {
        k(r);
      }
      return bt();
    }
    case "lockRemoveDevice": {
      if (R(), !T) throw new Error("Turn the lock on first.");
      return await Id(h), bt();
    }
    case "lockDisable": {
      if (R(), await be(h) && !T) throw new Error("Unlock first.");
      return await _a(T, null), await er(h), T && k(T), T = null, await Re(), no("off"), bt();
    }
    case "lockNow": {
      if (!T) throw new Error("The lock is not on.");
      return _e(), no("locked"), bt();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const o = ce(n.prfOutput);
        try {
          r = await Md(h, o);
        } finally {
          k(o);
        }
      } else
        r = await Dd(h, n.pin);
      if (r.ok) {
        T && k(T), T = r.lockKey, wo = Date.now();
        const o = await Hn();
        if (o.restored && T && Un(T), o.restored) return { ok: !0, left: Zn.tries, removed: !1, ...o };
        if (await nt(h) === "none" && (await oe(h)).length > 0)
          return T && Un(T), { ok: !0, left: Zn.tries, removed: !1, restored: !1 };
        await er(h), _e(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (_e(), no("locked"), await ns(), await Hi(h), await Ht(h)), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return et && k(et), et = re(), { recipientPublicKey: P(et) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = R(), r = re(), o = t;
      try {
        return oa(n, o.recipientPublicKey, r, o.app, {
          ...o.site !== void 0 ? { site: o.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...u.profile ? { profile: u.profile } : {},
          ...o.remember === !0 ? { remember: !0 } : {},
          ...o.family !== void 0 ? { family: o.family } : {},
          ...o.more !== void 0 ? { more: o.more } : {},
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
      const { everydayPrivateKey: n } = R();
      if (!u.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, o = Date.now() / 1e3;
      if (!u.remember) return { kept: !1 };
      if (u.app && u.app.site !== r.site || u.site && u.site !== r.site) throw new Error("This hand-off was for another site.");
      const i = u.family ?? u.memberOf;
      if (i && !ne(r.site, i)) throw new Error("This hand-off was for another site.");
      u.family && !(await q(h, r.site, o))?.permissions && await mt(h, r.site);
      const a = Wh({ site: r.site, app: u.app, family: i, more: te(u.more) });
      let l = !0;
      for (const c of a) {
        if (u.app && i && c.site === i) {
          const d = await q(h, i, o);
          if (d && P(d.everydayPrivateKey) === P(n)) continue;
        }
        l = await ye(
          h,
          {
            site: c.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && i && c.site === i ? St(o) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
            ...r.name ? { name: r.name } : {},
            ...u.profile ? { profile: u.profile } : {},
            at: u.grantAt ?? Math.floor(o),
            ...u.relays.length ? { relays: u.relays } : {},
            signed: [],
            ...c.more ? { more: c.more } : {},
            ...c.memberOf ? { memberOf: c.memberOf } : {},
            ...u.device ? { device: u.device } : {},
            ...u.deviceGrant ? { deviceGrant: u.deviceGrant } : {},
            ...u.vr ? { vr: !0 } : {},
            ...c.permissions ? { permissions: c.permissions, signedSensitive: [] } : {}
          },
          o
        ) && l;
      }
      return { kept: l };
    }
    // The site's page was loaded again: what was kept for that site, if it is still in date, becomes a
    // signer-only session. It touches nothing a full session uses.
    // Whether a guest is kept here for a family: its public key, and nothing else of it. For BitLogin's own panel,
    // which says so and offers to secure it (docs/guest-accounts.md G3, G8).
    case "guestStatus": {
      const n = t.family, r = typeof n == "string" && x(n) ? await Q(h, n) : null;
      return r ? { pubkey: P(r.key) } : {};
    }
    // Who is signed in to BitLogin, for a world's frame on BitLogin's own storage (docs/storage-access.md SA8, decided
    // 2026-12-09: being known needs no ask, acting does). Only the public key, name and picture.
    // A frame on its own store (a world's partition) is told nothing, as before.
    case "knownVisitor": {
      if (!Ue) return {};
      const n = Uo(await h.get(mn).catch(() => {
      }));
      if (!n) return {};
      const r = (await oe(h).catch(() => [])).find((i) => i.pubkey === n.pubkey), o = r?.name || n.name;
      return { pubkey: n.pubkey, ...o ? { name: o } : {}, ...r?.picture ? { picture: r.picture } : {} };
    }
    // ---- Carrying a world's own store into BitLogin's own, once (docs/storage-access.md SA6) ----
    // Asked by BitLogin's own signer frame in a world, the first time it runs on BitLogin's own storage, of two workers
    // of its own: this one on BitLogin's own storage, and one on the world's own store, started for this alone. Only
    // that world's site and its family, as the browser reported them. Sealed from one to the other: the page that
    // passes it sees nothing but the sealed box. Nothing is ever written the other way.
    case "liftReady": {
      if (!Ue) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = Qn(t), o = Date.now() / 1e3, i = `${Aw}${n}`;
      if (await h.get(i)) return { to: null, grant: !1, familyGrant: !1, guest: !1 };
      await h.set(i, String(Math.floor(o)));
      const a = !await q(h, n, o), l = !!r && !await q(h, r, o), c = !!r && ke(r);
      return !a && !l && !c ? { to: null, grant: a, familyGrant: l, guest: c } : { to: await Gn(h, o), grant: a, familyGrant: l, guest: c };
    }
    case "liftSeal": {
      if (Ue) throw new Error("Only a world's own store gives what it kept.");
      const { site: n, family: r } = Qn(t), o = t;
      if (typeof o.to != "string" || !/^[0-9a-f]{64}$/u.test(o.to)) throw new Error("No box to seal to.");
      const i = Date.now() / 1e3, a = [o.grant === !0 ? await q(h, n, i) : null, o.familyGrant === !0 && r ? await q(h, r, i) : null].filter((c) => c !== null), l = o.guest === !0 && r && ke(r) ? await Q(h, r) : null;
      try {
        if (!a.length && !l) return { sealed: null };
        const c = re();
        try {
          const d = new V(c.slice()), y = JSON.stringify({ grants: a.map(ta), ...l ? { guest: l.phrase } : {} });
          return { sealed: { senderPublicKey: d.getPublicKey(), payload: d.nip44Encrypt(o.to, y) } };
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
      const { site: n, family: r } = Qn(t), o = _o(t.sealed), i = await Vn(h, Date.now() / 1e3);
      if (!i || !o)
        throw i && k(i), new Error("Nothing to open.");
      let a;
      try {
        a = JSON.parse(new V(i.slice()).nip44Decrypt(o.senderPublicKey, o.payload));
      } finally {
        k(i);
      }
      const l = Date.now() / 1e3, c = [];
      for (const y of Array.isArray(a.grants) ? a.grants.slice(0, 2) : []) {
        const f = na(y);
        if (f)
          try {
            if (f.site !== n && f.site !== r || await q(h, f.site, l)) continue;
            await ye(h, f, l) && c.push(f.site);
          } finally {
            k(f.everydayPrivateKey);
          }
      }
      let d = null;
      if (typeof a.guest == "string" && r && ke(r)) {
        const y = await Q(h, r);
        y ? (d = await nw(h, r, a.guest).catch(() => null) === P(y.key) ? "same" : "apart", k(y.key)) : d = await or(h, r, a.guest).then(() => "kept").catch(() => null);
      }
      return { kept: c, guest: d };
    }
    // The panel's own sign-in, carried at the press of "Stay signed in across worlds" (SA6): the panel's worker, on its
    // own store, seals the account it is signed in as to a one-time key on BitLogin's own storage. The same account,
    // signed in there once, and from then on in every world. Never where BitLogin's own storage has its lock on: a
    // sign-in there turns the lock off, and that is the person's to do.
    case "liftSessionReady": {
      if (!Ue) throw new Error("Only BitLogin's own storage takes a sign-in.");
      return await be(h) ? { to: null, why: "locked" } : { to: await Gn(h, Date.now() / 1e3) };
    }
    case "liftSessionSeal": {
      if (Ue) throw new Error("Only a world's own store gives its sign-in.");
      const n = t.to;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No box to seal to.");
      const o = u.signer && !u.signerOnly && u.everydayPrivateKey && u.accountId && u.recoveryPublicKey && u.activeCredentialEvent && u.activeRecoveryEvent ? {
        everydayPrivateKey: u.everydayPrivateKey.slice(),
        accountId: u.accountId,
        recoveryPublicKey: u.recoveryPublicKey,
        activeCredentialEvent: u.activeCredentialEvent,
        activeRecoveryEvent: u.activeRecoveryEvent,
        ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot.slice() } : {},
        ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
        everydayKeyDerived: u.everydayKeyDerived
      } : await on(h, T).catch(() => null);
      if (!o) return { sealed: null };
      const i = re();
      try {
        const a = new V(i.slice()), l = JSON.stringify({
          key: Array.from(o.everydayPrivateKey, (c) => c.toString(16).padStart(2, "0")).join(""),
          accountId: o.accountId,
          recoveryPublicKey: o.recoveryPublicKey,
          activeCredentialEvent: o.activeCredentialEvent,
          activeRecoveryEvent: o.activeRecoveryEvent,
          ...o.connectionVaultRoot ? { vaultRoot: Array.from(o.connectionVaultRoot, (c) => c.toString(16).padStart(2, "0")).join("") } : {},
          ...typeof o.vaultEnabled == "boolean" ? { vaultEnabled: o.vaultEnabled } : {},
          ...typeof o.everydayKeyDerived == "boolean" ? { everydayKeyDerived: o.everydayKeyDerived } : {}
        });
        return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n, l) } };
      } finally {
        k(i), k(o.everydayPrivateKey), o.connectionVaultRoot && k(o.connectionVaultRoot);
      }
    }
    case "liftSessionOpen": {
      if (!Ue) throw new Error("Only BitLogin's own storage takes a sign-in.");
      const n = _o(t.sealed), r = await Vn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && k(r), new Error("Nothing to open.");
      let o;
      try {
        o = JSON.parse(new V(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        k(r);
      }
      const i = (c) => typeof c == "string" && /^[0-9a-f]{64}$/u.test(c) ? Uint8Array.from(c.match(/.{2}/gu), (d) => Number.parseInt(d, 16)) : null, a = i(o.key), l = (c) => !!c && typeof c == "object" && typeof c.id == "string";
      if (!a || typeof o.accountId != "string" || typeof o.recoveryPublicKey != "string" || !l(o.activeCredentialEvent) || !l(o.activeRecoveryEvent))
        throw a && k(a), new Error("That isn't a sign-in.");
      if (await be(h))
        return k(a), { session: "locked" };
      if (await nt(h) !== "none") {
        const c = P(a), d = {
          everydayPrivateKey: a,
          accountId: o.accountId,
          recoveryPublicKey: o.recoveryPublicKey,
          activeCredentialEvent: o.activeCredentialEvent,
          activeRecoveryEvent: o.activeRecoveryEvent,
          ...i(o.vaultRoot) ? { connectionVaultRoot: i(o.vaultRoot) } : {},
          ...typeof o.vaultEnabled == "boolean" ? { vaultEnabled: o.vaultEnabled } : {},
          everydayKeyDerived: o.everydayKeyDerived === !0
        };
        try {
          await bn(h, d, null, ee(c));
          const y = Zc(await oe(h), c, Date.now() / 1e3);
          for (const f of y.dropped) await Ee(h, ee(f));
          await Te(h, y.list);
        } finally {
          k(a), d.connectionVaultRoot && k(d.connectionVaultRoot);
        }
        return { session: "beside" };
      }
      Z(), u.signer = new V(a.slice()), u.everydayPrivateKey = a, u.accountId = o.accountId, u.recoveryPublicKey = o.recoveryPublicKey, u.activeCredentialEvent = o.activeCredentialEvent, u.activeRecoveryEvent = o.activeRecoveryEvent, u.connectionVaultRoot = i(o.vaultRoot), u.vaultKnown = typeof o.vaultEnabled == "boolean", u.everydayKeyDerived = o.everydayKeyDerived === !0, u.signerOnly = !1;
      try {
        await Re();
      } finally {
        _e();
      }
      return { session: "kept" };
    }
    case "liftDone": {
      if (Ue) throw new Error("Only a world's own store lets go what it kept.");
      const { site: n, family: r } = Qn(t), o = t;
      for (const i of Array.isArray(o.kept) ? o.kept : []) (i === n || r && i === r) && await mt(h, i);
      return o.guest === !0 && r && await ho(h, r).catch(() => {
      }), { done: !0 };
    }
    // ---- Bringing BitLogin's sign-ins to login.bitportal.network, once (docs/one-site-login.md) ----
    // The new address's worker makes a one-time key, only while it keeps nothing; bitlogin.network's worker, in the
    // window opened from it, seals what it keeps to that key, for that address only; the new address opens and keeps
    // it. The pages pass only the sealed box. Nothing at bitlogin.network is removed.
    case "moveReady": {
      if (!Ai(W())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      return !(await nt(h) === "none" && (await oe(h)).length === 0 && !await be(h)) || await h.get(Ri) ? { to: null } : { to: await Gn(h, Date.now() / 1e3) };
    }
    case "moveSeal": {
      const n = t;
      if (!$d(W(), n.for)) throw new Error("Sign-ins kept here go only to BitLogin's own other address.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("No box to seal to.");
      const r = await be(h);
      if (r && !T) return { sealed: null, locked: !0 };
      const o = Date.now() / 1e3, i = [];
      try {
        const a = await on(h, T).catch(() => null);
        a && i.push(a);
        const l = [];
        for (const y of await oe(h)) {
          const f = await on(h, T, ee(y.pubkey)).catch(() => null);
          f && (i.push(f), l.push({ entry: y, session: Oi(f) }));
        }
        const c = await Q(h, gt).catch(() => null), d = [];
        for (const y of await jh(h).catch(() => [])) {
          if (y !== gt && !ne(y, gt)) continue;
          const f = await q(h, y, o).catch(() => null);
          f && d.push(f);
        }
        try {
          if (!a && !l.length && !c && !d.length) return { sealed: null };
          const y = JSON.stringify({
            v: 1,
            ...r && T ? { lock: { record: r, key: Bd(T) } } : {},
            ...a ? { active: Oi(a) } : {},
            kept: l,
            ...c ? { guest: c.phrase } : {},
            grants: d.map(ta)
          }), f = re();
          try {
            const p = new V(f.slice());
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
      if (!Ai(W())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      const n = _o(t.sealed), r = await Vn(h, Date.now() / 1e3);
      if (!r || !n)
        throw r && k(r), new Error("Nothing to open.");
      let o;
      try {
        o = JSON.parse(new V(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        k(r);
      }
      if (await nt(h) !== "none" || (await oe(h)).length || await be(h)) throw new Error("Something is kept here already.");
      const i = Date.now() / 1e3;
      await h.set(Ri, String(Math.floor(i)));
      const a = o.lock && typeof o.lock == "object" ? o.lock : null, l = a ? Ud(a.key) : null;
      if (a && (!l || !await Cd(h, a.record)))
        throw l && k(l), new Error("The lock didn't come with it.");
      T && k(T), T = l;
      let c = 0;
      const d = [];
      for (const w of Array.isArray(o.kept) ? o.kept.slice(0, 20) : []) {
        const g = Xc(JSON.stringify([w?.entry]))[0], m = Ti(w?.session);
        if (!g || !m) {
          m && k(m.everydayPrivateKey);
          continue;
        }
        try {
          if (P(m.everydayPrivateKey) !== g.pubkey) continue;
          await bn(h, m, T, ee(g.pubkey)), d.push(g), c++;
        } finally {
          k(m.everydayPrivateKey), m.connectionVaultRoot && k(m.connectionVaultRoot);
        }
      }
      d.length && await Te(h, d);
      const y = typeof o.guest == "string" ? await or(h, gt, o.guest).then(() => !0, () => !1) : !1;
      let f = 0;
      for (const w of Array.isArray(o.grants) ? o.grants.slice(0, 200) : []) {
        const g = na(w);
        if (g)
          try {
            if (g.site !== gt && !ne(g.site, gt)) continue;
            await ye(h, g, i) && f++;
          } finally {
            k(g.everydayPrivateKey);
          }
      }
      const p = Ti(o.active);
      if (p) {
        Z(), u.signer = new V(p.everydayPrivateKey.slice()), u.everydayPrivateKey = p.everydayPrivateKey, u.accountId = p.accountId, u.recoveryPublicKey = p.recoveryPublicKey, u.activeCredentialEvent = p.activeCredentialEvent, u.activeRecoveryEvent = p.activeRecoveryEvent, u.connectionVaultRoot = p.connectionVaultRoot ?? null, u.vaultKnown = typeof p.vaultEnabled == "boolean", u.everydayKeyDerived = p.everydayKeyDerived === !0, u.signerOnly = !1;
        const w = P(p.everydayPrivateKey);
        await Re(), d.some((g) => g.pubkey === w) || c++;
      }
      return T && Un(T), _e(), { accounts: c, guest: y, grants: f, locked: !!a };
    }
    case "signerRestore": {
      const n = t, r = Jh(await q(h, n.site, Date.now() / 1e3), n.asApplication === !0), o = !r && n.family !== void 0 && x(n.family) && ne(n.site, n.family) ? n.family : null, i = r ?? (o ? await q(h, o, Date.now() / 1e3) : null);
      if (!i || o && i.site !== o) {
        const a = n.family !== void 0 && x(n.family) && ne(n.site, n.family) && ke(n.family) ? n.family : null, l = a ? n.guest === !0 ? await Jp(h, a).catch(() => null) : await Q(h, a) : null;
        return l ? (Z(), u.signer = new V(l.key), u.everydayPrivateKey = l.key, u.signerOnly = !0, u.app = null, u.site = n.site, await jn(), u.guest = a, u.remember = !1, u.profile = null, u.relays = [], u.more = await Ta(n.site, u.signer.getPublicKey(), Date.now() / 1e3), { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + pw, signed: [], guest: !0, ...u.more.length ? { more: u.more } : {} }) : { restored: !1 };
      }
      return Z(), u.signer = new V(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.signerOnly = !0, u.app = i.permissions ? { site: i.site, permissions: i.permissions } : null, u.site = o ? n.site : i.site, await jn(), u.family = o, u.memberOf = !o && i.memberOf ? i.memberOf : null, u.device = i.device ?? null, u.deviceGrant = i.deviceGrant ?? null, u.vr = i.vr === !0, u.profile = i.profile ?? null, u.remember = !0, u.grantAt = lo(i), u.relays = i.relays ?? [], u.more = o ? [] : i.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...i.deviceGrant ? { deviceGrant: i.deviceGrant, identity: i.deviceGrant.pubkey } : {},
        ...i.vr ? { vr: !0 } : {},
        until: i.until,
        ...i.name ? { name: i.name } : {},
        ...i.profile ? { profile: i.profile } : {},
        signed: i.signed,
        ...i.signedPass ? { signedPass: i.signedPass } : {},
        check: bi(Date.now() / 1e3, lo(i), i.checkedAt ?? 0),
        ...o ? { family: o } : {},
        ...u.memberOf ? { memberOf: u.memberOf } : {},
        ...u.more.length ? { more: te(u.more) } : {},
        ...i.permissions ? { permissions: i.permissions, signedSensitive: i.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = R();
      if (!u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, o = Date.now() / 1e3, i = await q(h, u.family && ne(r.site, u.family) ? u.family : r.site, o);
      return i && P(i.everydayPrivateKey) === P(n) && await ye(
        h,
        { ...i, signed: Array.isArray(r.signed) ? r.signed : [], ...Array.isArray(r.signedPass) ? { signedPass: r.signedPass } : {}, ...i.permissions ? { signedSensitive: Array.isArray(r.signedSensitive) ? r.signedSensitive : [] } : {} },
        o
      ), {};
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await mt(h, n);
      const r = t.family, o = r && x(r) && ne(n, r) ? await q(h, r, Date.now() / 1e3) : null, i = o && u.everydayPrivateKey && P(o.everydayPrivateKey) === P(u.everydayPrivateKey), a = u.family ?? u.memberOf ?? (i ? r : null);
      a && ne(n, a) && await mt(h, a), await h.delete(vo + n).catch(() => {
      }), await h.delete(is + n).catch(() => {
      });
      for (const l of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        es.delete(`${Zo}${l}:${n}`), await h.delete(`${Zo}${l}:${n}`).catch(() => {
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
      const r = Me(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const o = n.getPublicKey();
      if (e === "signerHold") {
        const i = t.receipts, a = (Array.isArray(i) ? i.slice(0, mi) : []).filter((l) => !!l && typeof l == "object" && l.kind === 30078 && typeof l.content == "string" && l.content.length <= 8e3 && D(l));
        return await h.set(vo + r, JSON.stringify({ pubkey: o, receipts: a })), {};
      }
      try {
        const i = JSON.parse(await h.get(vo + r) ?? "null");
        return { receipts: i?.pubkey === o && Array.isArray(i.receipts) ? i.receipts.slice(0, mi) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      Di();
      const n = t, r = Me(n.site);
      if (!r) throw new Error("That is not a site.");
      return Ke?.cancel(), Ke = await pa({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: Ke.code, expires: Ke.expires };
    }
    case "pairPoll": {
      if (!Ke) return { status: "ended" };
      const n = Ke.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      Ke = null;
      const r = n.opened;
      return Z(), u.signer = new V(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, await jn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return Ke?.cancel(), Ke = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !qn) throw new Error("That isn't offered yet.");
      const r = Me(n.site);
      if (!r) throw new Error("That is not a site.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("That is not a signer's key.");
      de?.cancel();
      const o = n.wants === void 0 || n.create === !0 ? null : fn(n.wants), i = o && hn(r, o) ? o : void 0;
      return de = await pa({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", to: n.to, ...n.create === !0 ? { create: !0 } : {}, ...i ? { wants: i } : {} }), { code: de.code, expires: de.expires };
    }
    case "headsetPoll": {
      if (!de) return { status: "ended" };
      const n = de.state();
      return n.status === "paired" && (po = de, de = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // Way 1, after the hand-off: whether the world took the grant, told to the phone that sent it, so the phone says
    // "Signed in on the headset" rather than "Sent." (2026-12-07). Once; the key is wiped after.
    case "headsetTell": {
      const n = po;
      return po = null, n && await n.tell(t.signedIn === !0), {};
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
      if (!vi.includes(n)) throw ue("address");
      if (u.signer || await Q(h, jt) || await h.get("bitlogin:session:v1") !== void 0 || await q(h, n, Date.now() / 1e3) || await q(h, jt, Date.now() / 1e3)) throw ue("taken");
      return { to: await Gn(h, Date.now() / 1e3) };
    }
    case "carrySeal": {
      const n = t, r = String(n.site ?? "");
      if (!ju.includes(r)) throw ue("address");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw ue("box");
      const o = await Q(h, Zu);
      if (!o) throw ue("none");
      try {
        if (!await ew(h, Date.now() / 1e3)) throw ue("slow");
        const i = re();
        try {
          const a = new V(i.slice());
          return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n.to, JSON.stringify({ phrase: o.phrase })) } };
        } finally {
          k(i);
        }
      } finally {
        k(o.key);
      }
    }
    case "carryOpen": {
      const n = t, r = String(n.site ?? "");
      if (!vi.includes(r)) throw ue("address");
      const o = Ju(n.sealed), i = await Vn(h, Date.now() / 1e3);
      if (!i) throw ue("expired");
      try {
        if (!o) throw ue("box");
        if (u.signer || await Q(h, jt) || await h.get("bitlogin:session:v1") !== void 0 || await q(h, r, Date.now() / 1e3) || await q(h, jt, Date.now() / 1e3)) throw ue("taken");
        let a;
        try {
          a = JSON.parse(new V(i.slice()).nip44Decrypt(o.senderPublicKey, o.payload)).phrase;
        } catch {
          throw ue("box");
        }
        if (typeof a != "string") throw ue("box");
        return { pubkey: await or(h, jt, a).catch(() => Promise.reject(ue("box"))) };
      } finally {
        k(i);
      }
    }
    case "guestSeal": {
      const n = t.to;
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await Q(h, u.guest);
      if (!r || P(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const o = re();
      try {
        const i = new V(o.slice());
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        k(o), k(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = U?.offers.get(String(n.offer ?? ""));
      if (!qn) throw new Error("That isn't offered yet.");
      if (!U || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || U.picked) throw new Error("Not the number the headset shows.");
      const o = await U.phone.pick(r, n.number);
      if (!o)
        throw U = null, new Error("Not the number the headset shows.");
      return U.picked = { offer: r.id, pubkey: await Hp(h, o, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return de?.cancel(), de = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      U?.phone.stop(), U = { phone: iw({ relayUrls: K }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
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
      const o = await U.phone.found(n);
      return U.numbers.set(n.id, o), { number: o };
    }
    case "pairAnswer": {
      const { everydayPrivateKey: n } = R();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, o = U?.offers.get(String(r.offer ?? ""));
      if (!U || !o) throw new Error("That headset isn't being paired here.");
      if (o.to || Di(), o.create && (U.picked?.offer !== o.id || U.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = U.numbers.get(o.id);
      if (i === void 0 || r.number !== i) {
        const { phone: p } = U;
        throw U = null, await p.end(o).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !x(r.family) || !ne(o.site, r.family) || !ke(r.family))) throw new Error("Not that site's family.");
      const a = at(pe(16)), l = re(), c = r.vr === !0;
      if (c && !qn) throw new Error("VR way isn't offered yet.");
      const d = ga && !c ? re() : null;
      let y = null;
      if (d) {
        const p = typeof r.family == "string" ? r.family : null, w = p ? ke(p) : Ko(o.site) !== null, g = T ? 86400 : w ? Zd : 7 * 86400;
        y = u.signer.signEvent(Yd({ device: P(d), origin: p ?? o.site, expires: Math.floor(Date.now() / 1e3) + g, label: o.device }));
      }
      try {
        const p = o.wants && o.to && !d ? { site: o.site, permissions: o.wants } : void 0, w = oa(d ?? n, o.to ?? o.key, l, p, {
          site: o.site,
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
        await U.phone.answer(o, w);
      } finally {
        k(l);
      }
      Wn = { phone: U.phone, offer: o }, U = null;
      const f = d ? P(d) : null;
      return d && k(d), { device: a, ...f ? { deviceKey: f } : {} };
    }
    // Way 1 on the phone, after "Sent.": what the headset said of it. true: the world took it; false: it didn't; null:
    // no word within the wait (the headset page closed, or its relays went quiet).
    case "pairOutcome": {
      const n = Wn;
      if (!n) return { signedIn: null };
      const r = await n.phone.outcome(n.offer);
      return Wn === n && (Wn = null), { signedIn: r };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await Et({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await Et({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (R(), !u.signerOnly || !u.vr || !u.site) throw new Error(G);
      const n = Ki(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(G);
      return await Aa(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = R();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(G);
      const r = t, o = Array.isArray(r.ids) ? [...new Set(r.ids.filter((w) => typeof w == "string" && /^[0-9a-f]{64}$/u.test(w)))] : [];
      if (!Array.isArray(r.ids) || o.length !== r.ids.length || o.length === 0 || o.length > Wd) throw new Error(G);
      const i = n.getPublicKey(), a = [.../* @__PURE__ */ new Set([...u.relays, ...K, ...F])].slice(0, 12);
      if (a.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const l = $(a);
      let c = [];
      try {
        c = (await l.queryQuorum({ ids: o, limit: o.length * 2 }, 5e3)).outcomes.flatMap((w) => w.events);
      } finally {
        l.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = o.map((w) => c.find((g) => g.id === w && Jd(g, { me: i, site: u.site, family: d })) ?? null);
      if (y.some((w) => !w)) throw new Error(`Only notes you posted through this world can be deleted from here. ${G}`);
      const f = y.map(jd);
      if (r.dry === !0) return { lines: f };
      const p = n.signEvent(Hd(y, r.reason, u.site, Date.now() / 1e3));
      return Et({ deleted: o.length }).catch(() => 0), { lines: f, event: p };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    // The apps the person signed in to with the widget inside them (TB11.2): for /sites/, on BitLogin's own page. Each
    // with when it was first signed in at, and when it was last taken back, if it was.
    case "signedInList": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), o = Date.now() / 1e3, i = $([.../* @__PURE__ */ new Set([...Y(u.relays), ...K])].slice(0, 12));
      let a;
      try {
        a = (await i.queryQuorum({ kinds: [st], authors: [r], "#d": [Kt, zn], limit: 4 }, 5e3)).outcomes.flatMap((g) => g.events);
      } finally {
        i.closeAll();
      }
      const l = Ga(a, r, Kt, o);
      let c = null;
      try {
        c = l ? No(JSON.parse(n.nip44Decrypt(r, l.content))) : null;
      } catch {
        c = null;
      }
      const d = xn(a, r, o), y = await Eo(r, d ? Jn(n, d.content) : null, o), f = await ma(r), p = y ? Ro(y, f, o) : f, w = (g) => {
        const m = p.sites.find((v) => v.site === g)?.before ?? 0;
        return Math.max(m, p.allBefore);
      };
      return { apps: (c?.apps ?? []).map((g) => ({ ...g, ...w(g.site) >= g.at ? { takenBackAt: w(g.site) } : {} })) };
    }
    case "vrPayments": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), o = $([.../* @__PURE__ */ new Set([...u.relays, ...K, ...F])].slice(0, 12));
      try {
        const i = await o.queryQuorum({ kinds: [fr], authors: [r], limit: 200 }, 5e3), a = /* @__PURE__ */ new Set(), l = [];
        for (const c of i.outcomes.flatMap((d) => d.events)) {
          if (c.kind !== fr || c.pubkey !== r || a.has(c.id) || !D(c)) continue;
          a.add(c.id);
          let d = null;
          try {
            d = Wu(n.nip44Decrypt(r, c.content));
          } catch {
            d = null;
          }
          d?.vr && d.direction === "out" && l.push({ sats: d.amount, site: d.vr, at: c.created_at });
        }
        return { payments: l.sort((c, d) => d.at - c.at).slice(0, 50) };
      } finally {
        o.closeAll();
      }
    }
    // VR way turned off in the world itself (the safe direction, so a press in VR may do it): at once, and kept.
    case "vrOff": {
      if (R(), !u.signerOnly || !u.vr) return {};
      u.vr = !1;
      const n = u.family ?? u.site, r = n ? await q(h, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: o, ...i } = r;
        await ye(h, i, Date.now() / 1e3);
      }
      return {};
    }
    // Allow in VR (docs/vr-way.md): a world of a family whose code is ours, signed in by the family's grant the phone
    // pairing made with the VR way chosen, let do more than the family's set at the person's press on BitLogin's card.
    // No key is handed over: the site's own grant is written beside the family's, with the same key, exactly the parts
    // the card showed added, as the window's "Allow, and let it…" writes it. Never money (VS3a): `more` names none.
    case "vrAllowMore": {
      const { everydayPrivateKey: n } = R();
      if (u.guest) {
        const y = u.guest;
        if (!u.signerOnly || !u.site || u.app || u.deviceGrant || !to(y) || !ne(u.site, y)) throw new Error(G);
        const f = te(t.more), p = await Q(h, y), w = p ? P(p.key) === P(n) : !1;
        if (p && k(p.key), !f.length || !w) throw new Error(G);
        const g = Date.now() / 1e3, m = P(n), v = te([...await Ta(u.site, m, g), ...u.more, ...f]);
        return await h.set(is + u.site, JSON.stringify({ v: 1, pubkey: m, more: v, until: St(g, v) })), u.more = v, { more: v };
      }
      const r = u.family ?? u.memberOf;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant) throw new Error(G);
      if (!to(r) || !ne(u.site, r)) throw new Error(G);
      const o = te(t.more);
      if (!o.length) throw new Error(G);
      const i = Date.now() / 1e3, a = await q(h, r, i);
      if (!a || !a.vr || P(a.everydayPrivateKey) !== P(n)) throw new Error(G);
      const l = await q(h, u.site, i);
      if (l?.permissions || l && P(l.everydayPrivateKey) !== P(n)) throw new Error(G);
      const c = te([...l?.more ?? [], ...u.more, ...o]);
      if (!await ye(
        h,
        {
          site: u.site,
          everydayPrivateKey: n,
          // Never past the family's, and a site let read private messages for seven days at most.
          until: Math.min(a.until, St(i, c)),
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
      )) throw new Error(G);
      return u.more = c, Et({ allowed: o, as: a.name ?? "" }).catch(() => 0), { more: c };
    }
    // Allow in VR for an application's own client (docs/vr-way.md): its set, as its page declared it, at the press on
    // BitLogin's card. As the window writes an application allowed with its family (SF5a): its own grant at its own
    // address, with its set and the family named, the family's grant left as it is. Same key; nothing handed over.
    // Never a guest's, never a set that touches money (VS3a), never one this address may not hold.
    case "vrAllowApp": {
      const { everydayPrivateKey: n } = R(), r = u.family;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant || u.guest) throw new Error(G);
      if (!to(r) || !ne(u.site, r)) throw new Error(G);
      const o = fn(t.permissions);
      if (!o || !hn(u.site, o) || vd(o)) throw new Error(G);
      const i = Date.now() / 1e3, a = await q(h, r, i);
      if (!a || !a.vr || P(a.everydayPrivateKey) !== P(n)) throw new Error(G);
      const l = await q(h, u.site, i);
      if (l && P(l.everydayPrivateKey) !== P(n)) throw new Error(G);
      if (!await ye(
        h,
        {
          site: u.site,
          everydayPrivateKey: n,
          until: Math.min(a.until, St(i)),
          ...a.name ? { name: a.name } : {},
          ...u.profile ? { profile: u.profile } : {},
          at: Math.floor(i),
          ...u.relays.length ? { relays: u.relays } : {},
          signed: [],
          memberOf: r,
          ...u.device ? { device: u.device } : {},
          permissions: o,
          signedSensitive: []
        },
        i
      )) throw new Error(G);
      return Et({ app: Ko(u.site) ?? "", as: a.name ?? "" }).catch(() => 0), { kept: !0 };
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const o = n.getPublicKey(), i = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8));
      let a;
      try {
        a = xe((await i.queryQuorum({ kinds: [$e], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), o);
      } finally {
        i.closeAll();
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), c = $(l);
      try {
        const d = await c.queryQuorum({ kinds: [$n], authors: [o], "#d": [Ni], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: l.length };
        const y = d.outcomes.flatMap((m) => m.events).filter((m) => m.kind === $n && m.pubkey === o).sort((m, v) => v.created_at - m.created_at)[0], f = Math.floor(Date.now() / 1e3), p = n.signEvent({ ...Gd(y ? ro(y, o) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), g = (await c.publishAll(p, 6e3)).filter((m) => m.result.ok).length;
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
        r = ol(t, n);
      } finally {
        k(n);
      }
      const o = u.guest, i = o ? await Q(h, o).catch(() => null) : null;
      return o && i && P(i.key) === P(r.key) && await ho(h, o), Z(), u.signer = new V(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, await jn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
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
      const { signer: n } = R(), r = n.getPublicKey(), o = t.profile !== !1, i = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      if (i.length === 0) return {};
      const a = $(i);
      try {
        const [l, c] = await Promise.all([
          o ? a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          a.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = l ? Qi(l.outcomes.flatMap((y) => y.events), r) : null, u.relays = xe(c.outcomes.flatMap((y) => y.events), r);
        const d = u.profile;
        d && !u.signerOnly && await ti.run("profile", async () => {
          u.signer === n && await Te(h, Gh(await oe(h), r, d));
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
      const { signer: n } = R(), r = t, o = n.getPublicKey(), i = Date.now() / 1e3, a = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, l = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8));
      let c;
      try {
        c = xe((await l.queryQuorum({ kinds: [$e], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), o);
      } finally {
        l.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...c, ...K])].slice(0, 16), y = $(d);
      try {
        const f = await y.queryQuorum({ kinds: [st], authors: [o], "#d": [zn], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const p = xn(f.outcomes.flatMap((b) => b.events), o, i), w = p ? Jn(n, p.content) : null, g = await ma(o), m = qu(Ro(w ?? To, g, i), a, i), v = n.signEvent({
          kind: st,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(i), (p?.created_at ?? 0) + 1),
          tags: [["d", zn]],
          content: n.nip44Encrypt(o, Oo(m))
        }), E = ae(await y.publishAll(v, 6e3)), S = E >= Math.min(2, d.length);
        return S && await h.set(Cl + o, Oo(m)).catch(() => {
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
      ko();
      const n = t.on === !0, r = t.widget === !0, { signer: o } = R();
      if (!n) return {};
      let i = "", a = "signerCheck", l;
      if (r) {
        if (!ss()) return {};
        i = W(), a = "widgetCheck", l = (Y(u.relays).length ? Y(u.relays) : K).slice(0, Jt.relays);
      } else {
        if (!u.signerOnly || !u.site || u.deviceGrant) return {};
        i = u.family ?? u.site;
        const g = await q(h, i, Date.now() / 1e3);
        if (!g) return {};
        l = (Y(g.relays).length ? Y(g.relays) : K).slice(0, Jt.relays);
      }
      const c = o.getPublicKey(), d = u.signer;
      let y = 0, f;
      const p = () => {
        clearTimeout(f), f = setTimeout(async () => {
          if (y = Date.now(), u.signer !== d) return ko();
          (await as(a, { site: i, fresh: !0 }).catch(() => ({ state: "ok" }))).state === "ended" && (ko(), He({ notify: "taken-back" }));
        }, Math.max(500, y + Jt.checkEverySec * 1e3 - Date.now()));
      }, w = zu(c, Math.floor(Date.now() / 1e3) - Jt.skewSec);
      ln = { closers: [], wait: () => clearTimeout(f) };
      for (const g of l) {
        const m = new Ft(g, { connectTimeoutMs: ni }), v = ln;
        m.subscribeLive(w, (E) => {
          E.kind === st && E.pubkey === c && p();
        }).then((E) => {
          if (ln !== v) return E.close(), void m.close();
          v.closers.push(() => (E.close(), m.close()));
        }).catch(() => m.close());
      }
      return {};
    }
    case "signerCheck": {
      const { signer: n } = R();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, o = Date.now() / 1e3, i = await q(h, r, o);
      if (!i) return { state: "ok" };
      const a = n.getPublicKey(), l = lo(i), c = bi(o, l, i.checkedAt ?? 0), d = t.fresh === !0;
      if (c === "fresh" && !d) return { state: "ok" };
      if (i.deviceGrant) {
        const v = i.deviceGrant.pubkey, E = $([.../* @__PURE__ */ new Set([...Y(i.relays), ...K])].slice(0, 12));
        let S;
        try {
          S = await E.queryQuorum({ kinds: [$n], authors: [v], "#d": [Ni], limit: 2 }, 5e3);
        } finally {
          E.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const b = S.outcomes.flatMap((A) => A.events).filter((A) => ro(A, v).length || A.kind === $n).sort((A, I) => I.created_at - A.created_at)[0];
        return b && qd(ro(b, v), a, l) ? (await mt(h, r), Z(), { state: "ended" }) : S.respondedCount === 0 ? { state: c === "overdue" ? "stale" : "ok" } : (await ye(h, { ...i, checkedAt: Math.floor(o) }, o), { state: "ok" });
      }
      const y = await Ra(a, [.../* @__PURE__ */ new Set([...Y(i.relays), ...K])].slice(0, 12), d);
      if (!y) return { state: c === "overdue" ? "stale" : "ok" };
      if (u.signer !== n) return { state: "ok" };
      const f = xn(y.records, a, o), p = f ? Jn(n, f.content) : null, w = await Eo(a, p, o);
      if (w && pd(w, r, l, i.device))
        return await mt(h, r), Z(), { state: "ended" };
      if (w && i.vr && wd(w, r, l)) {
        u.vr = !1;
        const { vr: v, ...E } = i;
        return await ye(h, { ...E, checkedAt: y.at }, o), { state: "vr-off" };
      }
      if (!gd({
        asked: y.asked,
        answered: y.answered,
        seenAt: i.seenAt ?? 0,
        newestAt: f ? f.created_at : null,
        readable: p !== null
      })) return { state: c === "overdue" ? "stale" : "ok" };
      const m = xe(y.lists, a);
      return await ye(
        h,
        {
          ...i,
          checkedAt: y.at,
          seenAt: Math.max(i.seenAt ?? 0, p && f ? f.created_at : 0),
          ...m.length ? { relays: m } : {}
        },
        o
      ), m.length && (u.relays = m), { state: "ok" };
    }
    // The widget inside an application (2026-12-09, docs/take-back.md TB11): its own full session, at the address it is
    // on, checked against the take-back record as a signer's grant is, by TB3's rule and TB5's clocks. Ended, the
    // session is signed out here, as its own Sign out does. Stale (three days with no check that learned anything):
    // said, and the widget asks the person to sign in again.
    case "widgetCheck": {
      const { signer: n } = R();
      if (!ss()) return { state: "ok" };
      const r = W(), o = n.getPublicKey(), i = Date.now() / 1e3;
      let a = Bu(await h.get(zt(o)).catch(() => {
      }));
      a || (a = { at: Fu, checkedAt: Math.floor(i) - Jt.checkEverySec, seenAt: 0 }, await h.set(zt(o), Ao(a)).catch(() => {
      }));
      const l = Gu(i, a), c = t.fresh === !0;
      if (l === "fresh" && !c) return { state: "ok" };
      const d = await Ra(o, [.../* @__PURE__ */ new Set([...Y(u.relays), ...K])].slice(0, 12), c);
      if (u.signer !== n || !d) return { state: "ok" };
      const y = xn(d.records, o, i), f = y ? Jn(n, y.content) : null, p = await Eo(o, f, i), w = Vu({ site: r, check: a, due: l, round: d, known: p, newestAt: y ? y.created_at : null, readable: f !== null });
      return w.state !== "ok" ? (await h.delete(zt(o)).catch(() => {
      }), await as("logout", {}), { state: w.state }) : (w.check && await h.set(zt(o), Ao(w.check)).catch(() => {
      }), { state: "ok" });
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = R();
      if (!u.signerOnly || !hd(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = Bh({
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
      const { signer: n, everydayPrivateKey: r, site: o } = me(), i = t, a = ct(r, n.getPublicKey());
      try {
        const l = Uu({ conversationKey: a, world: o, slot: i.slot, data: i.data, nowSeconds: Date.now() / 1e3 });
        if (!l || !await Ae("save", o, $u)) throw new Error("refused");
        return n.signEvent(l);
      } finally {
        k(a);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: o } = me(), i = ct(r, n.getPublicKey());
      try {
        const a = xu(i, o, t.slot);
        if (!a) throw new Error("refused");
        return { d: a };
      } finally {
        k(i);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: o } = me(), i = t.event;
      if (!D(i)) throw new Error("refused");
      const a = ct(r, n.getPublicKey());
      try {
        const l = Lu(i, { conversationKey: a, pubkey: n.getPublicKey(), world: o });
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
      const o = t, i = n.getPublicKey(), a = o.list === null ? null : gi(o.list, i);
      if (o.list !== null && !a) throw new Error("refused");
      const l = _w + i;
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
          const m = await g.queryQuorum({ kinds: [Wt], authors: [i], limit: 2 }, 3500);
          y = m.respondedCount;
          for (const v of m.outcomes.flatMap((E) => E.events))
            v.created_at > f && gi(v, i) && (f = v.created_at);
        } catch {
        } finally {
          g.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (c = Math.max(c, f), c && await h.set(l, String(c)).catch(() => {
      }), !Du(a, { answered: y, newestAt: f })) throw new Error("refused");
      const p = Iu({ list: a, ...o.add !== void 0 ? { add: o.add } : {}, ...o.remove !== void 0 ? { remove: o.remove } : {}, pubkey: i, nowSeconds: Date.now() / 1e3, seen: c });
      if (!p || !await Ae("follow", r, fd)) throw new Error("refused");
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
      const { signer: n, site: r } = me(), o = () => u.signer === n && (!!u.guest || u.more.includes("items"));
      if (!o()) throw new Error("refused");
      const i = t, a = (le) => ({ why: le }), l = Au(i.item);
      if (!l) return a("item");
      const [, c, d] = l.split(":");
      if (!await Ae("bag-look", r, ud, !1)) return a("slow");
      const y = n.getPublicKey(), f = Y(u.relays), p = [.../* @__PURE__ */ new Set([...f, ...F, ...K])].slice(0, 12);
      if (p.length === 0) return a("unread");
      const w = (Array.isArray(i.hints) ? i.hints : []).filter((le) => typeof le == "string" && le.length <= Zr.hintChars), g = ve(W()), m = [.../* @__PURE__ */ new Set([...Y(w, Zr.hints), ...g ? w.filter((le) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(le)) : []])].filter((le) => !p.includes(le)).slice(0, Zr.hints);
      let v = null, E = !1, S = null;
      const b = $(p), A = m.length ? $(m) : null;
      try {
        const [le, Mn, jr] = await Promise.all([
          b.queryQuorum({ kinds: [Tu], authors: [y], "#d": [Ru], limit: 2 }, 4e3),
          b.queryQuorum({ kinds: [hi], authors: [c], "#d": [d], limit: 2 }, 4e3),
          A ? A.queryQuorum({ kinds: [hi], authors: [c], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        E = Ou(le.outcomes, f), v = pi(le.outcomes.flatMap((pt) => pt.events), y), S = Nu([...Mn.outcomes, ...jr?.outcomes ?? []].flatMap((pt) => pt.events), l);
      } catch {
      } finally {
        b.closeAll(), A?.closeAll();
      }
      if (!o()) throw new Error("refused");
      if (!E) return a("unread");
      if (!S || u.guest && dd(S)) return a("item");
      const I = Sw + y;
      let N = null;
      try {
        N = JSON.parse(await h.get(I) ?? "null");
      } catch {
      }
      const C = pi([v, N, i.bag], y);
      C && C !== Cu(N, y) && await h.set(I, JSON.stringify(C)).catch(() => {
      });
      const M = Mu(C, l, Date.now() / 1e3);
      if (!M) return a("item");
      if ("had" in M) return { event: C, had: !0 };
      if ("full" in M) return a("full");
      const B = Pw + r;
      let H = wi(null, Date.now());
      try {
        H = wi(JSON.parse(await h.get(B) ?? "[]"), Date.now());
      } catch {
      }
      if (!H.ok || !await Ae("bag-add", r, yd)) return a("slow");
      await h.set(B, JSON.stringify([...H.times, Date.now()])).catch(() => {
      });
      const Ie = n.signEvent(M.next);
      return await h.set(I, JSON.stringify(Ie)).catch(() => {
      }), { event: Ie };
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = me(), o = t, i = Ku({ world: o.world, board: o.board, score: o.score, title: o.title, format: o.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ae("score", r, ld)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = me(), o = t, i = Pu({ world: o.world, id: o.achievement, title: o.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ae("achieve", r, cd)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      const o = t, i = Su(n, { to: o.to, text: o.text, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ae("seal", r, ad)) throw new Error("refused");
      return i;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await Ae("unwrap", r, id, !1)) throw new Error("refused");
      const o = _u(n, t.event);
      if (!o) throw new Error("refused");
      return { message: o };
    }
    case "worldReach": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      const o = Eu(t.relays, Date.now() / 1e3);
      if (!o || !await Ae("reach", r, sd)) throw new Error("refused");
      return n.signEvent(o);
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = R(), r = go(), o = t, i = n.getPublicKey(), a = r.permissions.sign.some((l) => bu.includes(l));
      if (!ku(r.permissions, i, o.peerPublicKey) && !(a && /^[0-9a-f]{64}$/u.test(String(o.peerPublicKey))))
        throw new Error("refused");
      if (typeof o.text != "string" || o.text.length > 1e5) throw new Error("refused");
      return { text: o.scheme === "nip04" ? n.nip04Encrypt(o.peerPublicKey, o.text) : n.nip44Encrypt(o.peerPublicKey, o.text) };
    }
    case "appDecrypt": {
      const { signer: n } = R(), r = go(), o = t;
      if (!mu(r.permissions, o.peerPublicKey) || typeof o.text != "string") throw new Error("refused");
      return { text: o.scheme === "nip04" ? n.nip04Decrypt(o.peerPublicKey, o.text) : n.nip44Decrypt(o.peerPublicKey, o.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = R(), r = go(), o = t.event;
      if (!D(o)) throw new Error("refused");
      const i = vu(r.permissions, n.getPublicKey(), o), a = o.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(o.content);
      for (const l of i)
        try {
          return { text: a ? n.nip04Decrypt(l, o.content) : n.nip44Decrypt(l, o.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = xy(t.uri), o = new Ui({
        clientSecretKey: re(),
        pointer: r,
        onAuthUrl: Pa
      });
      try {
        await o.connect();
        const i = await o.getUserPublicKey();
        return Ka(o, i), Yn(), { userPubkey: i };
      } catch (i) {
        throw o.close(), i;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = K.slice(0, 2);
      Yn();
      const o = re(), i = at(pe(16));
      return Ce = { clientSecretKey: o, relayUrls: r, secret: i, abort: new AbortController() }, { uri: Uy({
        clientPubkey: P(o),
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
        ({ signerPubkey: r } = await By({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (i) {
        throw Ce === n && Yn(), i;
      }
      if (Ce !== n) throw new Error("This signer-connection attempt was superseded.");
      Ce = null;
      const o = new Ui({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: Pa
      });
      try {
        const i = await o.getUserPublicKey();
        return Ka(o, i), { userPubkey: i };
      } catch (i) {
        throw o.close(), i;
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
      return lt = null, Yn(), n && Ll(n.client), {};
    }
    case "configure": {
      const n = t;
      return zo = !!n.vaultRelayUrls?.length, Xo = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (K = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (F = n.discoveryRelayUrls), n.deviceKeys === !0 && ve(W()) && (ga = !0), n.vrWay === !0 && ve(W()) && (qn = !0), n.ownPage === !0 && ve(W()) && (Ul = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < Ml && ve(W()) && (Dl = n.keepOnlyMs), va(tr(await ec(h))), (!zo || !Xo) && Ry(h).then(va, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && x(n.fromGuest) && ke(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const o = r ? await Q(h, r) : null;
      if (r && !o) throw new Error("No guest account is kept here to secure.");
      const i = n.fromPaired === !0 && !n.importKey && !r ? await Yp(h, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !i) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const a = n.importKey ? await qf({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: K }) : await Tc({ loginName: n.loginName, password: n.password, vaultRelayUrls: K, ...o ? { recoveryPhrase: o.phrase } : i ? { recoveryPhrase: i } : {} });
      if (i && await Qp(h), r) {
        const l = Date.now() / 1e3;
        await ye(h, { site: r, everydayPrivateKey: a.everydayPrivateKey, until: St(l), at: Math.floor(l), signed: [] }, l), await ho(h, r);
      }
      return Z(), u.signer = new V(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.credentialEvent, u.activeRecoveryEvent = a.recoveryEvent, u.everydayKeyDerived = a.everydayKeyDerived, ts(a.connectionVaultRoot, a.vaultSudoKey), await Re(), await os(), {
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
      const r = Oc(t.nsecOrHex), o = P(r), i = { everydayPublicKey: o, npub: rn(o) };
      return r.fill(0), i;
    }
    case "login": {
      const n = t, r = await Wf({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: K,
        store: h,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return Z(), u.signer = new V(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, ts(r.connectionVaultRoot, r.vaultSudoKey), await Re(), await os(), !r.rollbackWarning && !r.relayDisagreementWarning && Fi({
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
      const n = t, r = await Jf({
        phrase: n.phrase,
        vaultRelayUrls: K,
        discoveryRelayUrls: F,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return Ea(r);
    }
    case "previewPhraseRebuild": {
      const r = await jf({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: F });
      return { ...r, npub: rn(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await Hf({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: F });
      return Ea(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await Yf({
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
      const n = t, r = await Qf({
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
      const n = t, { everydayPrivateKey: r } = R();
      return Sf({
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
          const i = nd(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        if (u.guest) {
          const i = u.site ? rd(r, u.site, Date.now() / 1e3) : null;
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        const o = u.vr && u.site ? Ki(r, u.site, Date.now() / 1e3) : null;
        if (o) {
          if (o.kind === 5) throw new Error("refused");
          await Aa(o);
          const i = n.signEvent(o);
          return Et({ changed: o.kind === 0 ? "profile" : "relays" }).catch(() => 0), i;
        }
        if (od(r.kind) !== "ordinary") throw new Error("refused");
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
      return { nsec: gu(n), npub: rn(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (R(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return kd({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: K,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Fi({
        relayUrls: K,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Bf({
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
      return !T && await nt(h) === "locked" ? { restored: !1, locked: !0 } : Hn();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "", r = rr(await oe(h), n);
      return n && await Ee(h, ee(n)), r.length > 0 && n ? (await Te(h, r), Z(), await Ee(h), await Ht(h), {}) : (_e(), await er(h), await ns(), await Hi(h), await Ht(h), {});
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
      const o = await Hn(ee(n));
      return !o.restored || o.everydayPublicKey !== n ? (Z(), await Ee(h, ee(n)), await Te(h, rr(r, n)), await Ee(h), await Ht(h), { restored: !1 }) : (await Re(), o);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return Z(), await Ee(h), await Ht(h), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await Ee(h, ee(n)), await Te(h, rr(await oe(h), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = R();
      return { token: bp(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = R(), r = n.getPublicKey(), o = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && o.length) {
        const l = $(o);
        try {
          i = xe((await l.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          l.closeAll();
        }
      }
      const a = cr([.../* @__PURE__ */ new Set([...i, ...K, ...e.startsWith("blossom") ? F : []])].slice(0, 16));
      try {
        const l = { signer: n, store: h, relays: a };
        if (e === "driveLoad") return await vp(l);
        if (e === "driveSave") return await mp(l, t);
        const c = async () => {
          const v = await a.queryQuorum({ kinds: [Zt], authors: [r], limit: 2 }, 4e3);
          if (v.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const E = v.outcomes.flatMap((S) => S.events).filter((S) => S.kind === Zt && S.pubkey === r && D(S)).sort((S, b) => b.created_at - S.created_at)[0];
          return E ? hl(E) : [];
        };
        if (e === "blossomSetServers") {
          const v = [...new Set((t.servers ?? []).map(vs).filter(Boolean))].slice(0, gs.servers);
          if (v.length === 0) throw new Error("Name at least one file server, by its https address.");
          const E = n.signEvent({ kind: Zt, created_at: Math.floor(Date.now() / 1e3), tags: v.map((S) => ["server", S]), content: "" });
          if (ae(await a.publishAll(E, 6e3)) < Math.min(2, a.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: v };
        }
        if (t.ranked !== !0) return { mine: await c(), ranked: [] };
        const d = kt(a.relayUrls), [y, f, p] = await Promise.all([
          c(),
          d.queryQuorum({ kinds: [Zt], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [Wt], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), w = p.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey === r && v.kind === Wt && D(v)).sort((v, E) => E.created_at - v.created_at)[0], g = new Set((w?.tags ?? []).filter((v) => v[0] === "p" && typeof v[1] == "string").map((v) => v[1])), m = new Map(f.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey !== r && D(v)).map((v) => [v.id, v]));
        return { mine: y, ranked: kp([...m.values()], g) };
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
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const o = kt(r);
      try {
        const i = await o.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), a = i.outcomes.flatMap((c) => c.events), l = a.filter((c) => c.kind === 0 && c.pubkey === n && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { name: Qi(a, n)?.name ?? "", address: l ? wu(l.content, { local: ve(W()) }) : "", answered: i.respondedCount > 0 };
      } finally {
        o.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      R(), tt();
      const n = t, r = La(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const o = ve(W()), i = (Array.isArray(n.relays) ? n.relays : []).filter((c) => typeof c == "string" && c.length <= 200 && (/^wss:\/\//u.test(c) || o && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(c))).slice(0, 6), a = [.../* @__PURE__ */ new Set([...i, ...u.relays, ...F])].slice(0, 12);
      if (a.length === 0) return { event: null, answered: !1 };
      const l = kt(a);
      try {
        const c = await l.queryQuorum({ kinds: [30078], authors: [fi(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: c.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === fi(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && D(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: c.respondedCount > 0 };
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
      let o;
      try {
        o = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const i = yi.some((y) => y.endpoint === o.origin) || ve(W()) && ve(o.origin);
      if (typeof r.url != "string" || r.url.length > 1e3 || o.toString() !== r.url || o.username || o.password || !i) throw new Error("That is not a service BitLogin buys from.");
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
      if (!ui(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const o = n.getPublicKey(), i = $([.../* @__PURE__ */ new Set([...u.relays, ...K, ...F])].slice(0, 12));
      try {
        const a = await i.queryQuorum({ kinds: [30078], authors: [o], "#d": [di(r.scope, r.subject)], limit: 4 }, 5e3), l = a.outcomes.flatMap((f) => f.events), c = di(r.scope, r.subject), d = pu(l, { scope: r.scope, subject: r.subject, root: [o] }), y = l.filter((f) => f.pubkey === o && f.kind === 30078 && f.tags.some((p) => p[0] === "d" && p[1] === c) && f.created_at <= Date.now() / 1e3 + 600).sort((f, p) => p.created_at - f.created_at || (f.id < p.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = R();
      tt();
      const r = t, o = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, i = r.scope === "user-allow" || r.scope === "user-deny" ? hu({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...o !== void 0 ? { notBefore: o } : {} }) : null;
      if (!i || !ui(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(i) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = R();
      tt();
      const r = n.getPublicKey(), o = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && o.length) {
        const c = kt(o);
        try {
          i = xe((await c.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          c.closeAll();
        }
      }
      const a = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), l = e === "receiptsLoad" || e === "receiptsKeep" ? kt(a) : cr(a);
      try {
        const c = { signer: n, store: h, relays: l };
        return e === "paySettingsLoad" ? await dp(c) : e === "paySettingsSave" ? await yp(c, t) : e === "receiptsLoad" ? await lp(c) : await up(c, t.receipts);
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
      const r = n.getPublicKey(), o = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 10);
      if (o.length === 0) return { event: null, answered: !1 };
      const i = $(o);
      try {
        const a = await i.queryQuorum({ kinds: [li], authors: [r], "#d": [fu], limit: 2 }, 3500);
        return { event: a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === li && c.pubkey === r && D(c)).sort((c, d) => d.created_at - c.created_at)[0] ?? null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    case "lookSave": {
      const { signer: n } = R();
      if (u.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || typeof r.content != "string" || typeof r.kind != "number" || typeof r.created_at != "number") throw new Error("refused");
      const o = { kind: r.kind, tags: r.tags, content: r.content, created_at: Math.floor(r.created_at) };
      if (!yu(o) || Math.abs(o.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      const i = n.signEvent(o), a = n.getPublicKey();
      let l = [];
      const c = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8));
      try {
        l = xe((await c.queryQuorum({ kinds: [$e], authors: [a], limit: 2 }, 4e3)).outcomes.flatMap((y) => y.events), a);
      } finally {
        c.closeAll();
      }
      const d = $([.../* @__PURE__ */ new Set([...l, ...u.relays, ...K])].slice(0, 16));
      try {
        return { event: i, accepted: ae(await d.publishAll(i, 6e3)) };
      } finally {
        d.closeAll();
      }
    }
    case "profileContent": {
      const { signer: n } = R(), r = n.getPublicKey(), o = [.../* @__PURE__ */ new Set([...u.relays, ...F, ...K])].slice(0, 10);
      if (o.length === 0) return { content: null, answered: !1 };
      const i = $(o);
      try {
        const a = await i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), l = a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === 0 && c.pubkey === r && D(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { content: l ? l.content : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = R(), r = n.getPublicKey(), o = [.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8);
      if (o.length === 0) return { mints: [] };
      const i = kt(o);
      try {
        const [a, l] = await Promise.all([
          i.queryQuorum({ kinds: [sl], "#k": [il], limit: 500 }, 5e3),
          i.queryQuorum({ kinds: [Wt], authors: [r], limit: 2 }, 4e3)
        ]), c = l.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === Wt && D(f)).sort((f, p) => p.created_at - f.created_at)[0], d = new Set((c?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(a.outcomes.flatMap((f) => f.events).filter((f) => D(f)).map((f) => [f.id, f]));
        return { mints: ap([...y.values()], d) };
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
      if ((!u.signer || Ne()) && Pe) throw ba();
      const { signer: n, everydayPrivateKey: r } = R(), o = { signer: n, store: h, seed: () => ia(r), lock: kn() }, i = t;
      return e === "ecashRepin" ? await Np(o, i.keysetId, i.keyset) : e === "ecashLaneGet" ? { state: await Ap(o, i.keysetId) } : e === "ecashDraw" ? { state: await Dp(o, i.keysetId, i.lane) } : e === "ecashReserve" ? await Ip(o, i.keysetId, i.amounts, i.keyset) : e === "ecashForward" ? { state: await Lp(o, i.keysetId, i.next) } : { output: await xp(o, i.keysetId, i.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!u.signer || Ne()) && Pe) throw ba();
      const { signer: n, everydayPrivateKey: r } = R(), o = { signer: n, store: h, seed: () => ia(r), lock: kn() }, i = t;
      return e === "ecashBlinded" ? { blinded: await Rp(o, i.keysetId, i.from, i.count) } : { proofs: (await Tp(o, i.keysetId, i.keyset, i.found)).map((a) => ({ id: a.id, amount: Number(a.amount), secret: a.secret, C: a.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (u.signer && !Ne() || Pe) return { keep: !0 };
      if (!u.signer && ir && Uo(await h.get(mn).catch(() => {
      }))?.pubkey === ir) {
        const n = await Hn();
        if (n.restored && n.everydayPublicKey === ir) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = R();
      e === "receiptsPeek" && tt();
      const r = { signer: n, store: h };
      return e === "ecashPeek" ? await Bp(r) : e === "drivePeek" ? await gp(r) : await cp(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!u.signer || Ne()) && Pe && e === "ecashRoll") return kw(t);
      const { signer: n } = R(), r = n.getPublicKey(), o = $([.../* @__PURE__ */ new Set([...F, ...K])].slice(0, 8)), i = o.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3).then((d) => xe(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => o.closeAll());
      let a = u.relays;
      if (a.length === 0) a = await i;
      else {
        const d = await Promise.race([i, new Promise((y) => setTimeout(() => y([]), ww))]);
        d.length && (a = d);
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...K])].slice(0, 16), c = cr(l);
      try {
        const d = { signer: n, store: h, relays: c };
        if (e === "ecashLoad") return await Fp(d);
        if (e === "ecashSetMints") return await Gp({ ...d, newKey: () => at(re()) }, t.mints);
        if (e === "ecashKeepTrial") return await Vp(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await Tl(d, y, () => He({ notify: "ecash-sealed", id: s }));
      } finally {
        c.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: rs().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: o, truncated: i, quorumMet: a } = await lr();
      return { connections: n.map(Yt), rollbackWarnings: r, unreadable: o, truncated: i, quorumMet: a };
    }
    case "vaultSaveNwc": {
      const n = t, r = mo(n.site), o = rs(), i = Wi(n.uri), a = n.label.trim().slice(0, 120) || "Wallet connection", { record: l, event: c } = await o.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: a,
        credential: i,
        application_binding: { origin: r, app_pubkey: null }
      });
      if (!(await o.publish({
        event: c,
        connectionId: l.connection_id,
        relayUrls: K,
        store: h
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await o.decryptEvent(c);
      return Yt(y);
    }
    case "vaultFindForOrigin": {
      const n = mo(t.site), { connections: r } = await lr(), o = r.find(
        (i) => i.record.connection_type === "nwc" && i.record.state === "active" && i.record.application_binding.origin === n
      );
      return { connection: o ? Yt(o) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = mo(n.site), { connection: o } = await bo(n.connectionId);
      if (o.record.connection_type !== "nwc" || o.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const i = o.record.application_binding.origin;
      if (i !== null && i !== r)
        throw new Error("That connection belongs to a different site.");
      const a = o.record.credential;
      return Gc(a), { uri: ch(a) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: o } = await bo(n.connectionId), i = n.origin === null ? null : W(), { record: a, event: l } = await r.updateConnection(o, {
        application_binding: { origin: i, app_pubkey: null }
      });
      if (!(await r.publish({
        event: l,
        connectionId: a.connection_id,
        relayUrls: K,
        store: h
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(l);
      return Yt(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: o } = await bo(n.connectionId), { record: i, event: a } = await r.deleteConnection(o);
      if (!(await r.publish({
        event: a,
        connectionId: i.connection_id,
        relayUrls: K,
        store: h
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const c = r.buildDeletionRequest(o.event.id), d = new L(K);
        await d.publishAll(c), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = W(), o = Wi(n.uri), { connections: i } = await lr(), a = i.find(
        (l) => l.record.connection_type === "nwc" && lh(l.record.credential, o)
      );
      return a ? a.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: Yt(a) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const Rw = /* @__PURE__ */ new Set([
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
Kd((e) => {
  const t = e.data;
  if (!t || typeof t != "object" || typeof t.id != "string") return;
  if (typeof t.action != "string" || !Rw.has(t.action)) {
    const i = {
      id: t.id,
      ok: !1,
      error: `Unknown worker action: ${String(t.action)}`,
      errorName: "Error"
    };
    He(i);
    return;
  }
  const { id: s, action: n, payload: r } = e.data;
  (fw(n) ? (i) => i() : (i) => ti.run(hw(n), i))(() => as(n, r, s)).then(
    (i) => {
      He({ id: s, ok: !0, result: i });
    },
    (i) => {
      He(uw(s, i));
    }
  );
});
