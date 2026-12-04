import { K as Fc, a as Gc, b as Y, D as bi, c as bn, w as T, d as Tn, f as jt, g as yo, S as Yn, h as Xn, j as Pt, k as rn, B as qc, n as Zn, l as Jt, m as fo, o as er, q as ki, r as Vc, s as Wc } from "./bitlogin-shared-DvLrlzrW.js";
import { y as P, z as ie, v as C, b as et, r as Q, A as $e, B as jc, C as Jc, D as Hc, E as zc, F as Qc, G as mr, H as us, q as Ei, I as Yc, J as Xc, K as Zc, L as dn, e as _i, u as ae, M as el, n as Nn, p as ho, f as po, k as Cn, m as tl, c as q, d as j, N as wo, O as nl, P as Si, Q as Pi, h as tr, l as nr, s as rl, a as Kt, R as Ur, j as Ut, x as ol, S as le, T as sl } from "./bitlogin-shared-DlPbKeeD.js";
import { av as on, aw as tt, ax as go, ay as xr, az as il, aA as xt, aB as $t, aC as Bt, aD as Ie, aE as Me, aF as Ki, aG as Ai, aH as Ht, aI as vo, ao as zt, w as On, F as U, aJ as de, a5 as Mn, a4 as ds, aK as ne, x as mo, a9 as bo, G as Qe, H as Ri, I as Ee, f as vt, g as ko, P as Ti, c as Ni, aL as Ci, aM as Oi, O as al, M as Mi, Q as ys, V as cl, aN as Qt, aO as Ye, aP as yt, aQ as Eo, aR as ll, aS as ul, aT as Ii, aU as In, aV as dl, aW as yl, aX as fl, aY as hl, aZ as Di, a_ as pl, a$ as wl, b0 as Ve, b1 as We, b2 as Nt, b3 as gl, b4 as fs, b5 as hs, as as vl, U as ps, y as me, s as ws, b6 as ml, b7 as bl, b8 as kl, b9 as El, ba as _l, bb as Sl, bc as Pl, bd as Kl, be as Al, bf as Rl, bg as Tl, bh as br, bi as Nl, bj as Cl, bk as gs, bl as Ol, bm as vs, bn as Ml, bo as Il, bp as Dl, bq as ms, br as bs, bs as Ll, bt as Ul, bu as xl, bv as $l, bw as Bl, bx as Fl, by as kr, bz as Er, bA as ks, bB as Gl, bC as ql, bD as $r, bE as Es, bF as Vl, bG as _s, bH as Ss, bI as Li, a3 as Wl, bJ as Ui, bK as Ps, bL as jl, ad as Jl, ae as Hl, aa as Ks, am as zl, bM as Ql, bN as Yl, bO as Xl, bP as Zl, bQ as eu, bR as tu, bS as nu, bT as ru, bU as ou, ac as su, bV as iu, bW as au, bX as cu, bY as lu, bZ as uu } from "./bitlogin-shared-BekQ06yv.js";
import { a as du, c as xi, D as As, b as yn, e as yu, r as _r, V as ue, F as fu, i as hu, f as pu, g as wu, h as gu, j as vu, l as mu, p as bu, m as ku, n as Eu, o as _u } from "./bitlogin-shared-BNX_6GBd.js";
import { v as $i, i as Su, g as Pu } from "./bitlogin-shared-LsVhQZpq.js";
import { a as _o, D as So, b as Po } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as Ku, pointFromHex as Sr, OutputData as Au, Amount as Rs, deriveKeysetId as Ts, deriveBlindingFactor as Ru, deriveSecret as Tu, blindMessage as Nu, createSecretAndBlindingFactorDeriver as Cu } from "./bitlogin-shared-BooorIKj.js";
import { c as Bi, n as Br, e as Ou, m as Mu, f as Iu, g as Fi, h as Fr, A as Gi, i as wt, j as Du, k as Lu, l as Uu, C as xu, r as $u, o as Ns } from "./bitlogin-shared-CRc8ZNh2.js";
function qi(e) {
  const t = P(e.privateKey);
  return ie({
    pubkey: t,
    created_at: e.createdAt,
    kind: Fc,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function Bu() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const Dn = 1e3, Fu = 262144;
function Gu(e) {
  const t = Math.min(e.limit ?? Dn, Dn);
  return Math.max(50, t * 3);
}
const qu = 2048, Vu = 1e4, Wu = 100;
function ju(e, t) {
  if (e.size >= qu) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
class sn {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  constructor(t, o = {}) {
    if (!on(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, o) => {
      const n = Bu(), r = new n(this.url);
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
    if (t.length > Fu)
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
        const d = Date.now();
        if (d - a.liveWindowStart >= Vu && (a.liveWindowStart = d, a.liveVerifies = 0), a.liveVerifies >= Wu || (a.liveVerifies++, !C(i) || !Cs(i, a.filter)))
          return;
        ju(a.seenIds, i.id), a.onEvent(i);
        return;
      }
      const c = Math.min(a.filter.limit ?? Dn, Dn);
      if (a.events.length >= c || a.verifyBudget <= 0 || (a.verifyBudget--, !C(i) || !Cs(i, a.filter)))
        return;
      a.seenIds.add(i.id), a.events.push(i);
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
    const o = P(this.authPrivateKey), n = ie({
      pubkey: o,
      created_at: Math.floor(Date.now() / 1e3),
      kind: Gc,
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
    const n = et(Q(8));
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
    const n = et(Q(8));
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
        verifyBudget: Gu(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => a()
      }), this.send(["REQ", n, t]);
    });
  }
}
function Cs(e, t) {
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
const Os = "Not waited for: it didn't answer a moment ago.";
class M {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new sn(n, o));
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
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: Os } }));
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
    })), ...r.map(([c]) => ({ relayUrl: c, events: [], responded: !1, error: Os }))], a = i.filter((c) => c.responded).length, l = i.length;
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
function oe(e) {
  return e.filter((t) => t.result.ok).length;
}
const an = null, Vi = [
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
], Wi = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], Ju = [], Hu = /^[0-9a-f]{64}$/u, zu = 64;
function Pr(e) {
  return Array.isArray(e) && e.length <= zu && e.every((t) => typeof t == "string" && on(t)) && new Set(e).size === e.length;
}
function rr(e, t = an, o = -1) {
  if (!t || !Hu.test(t) || /^0{64}$/u.test(t) || !C(e) || e.pubkey !== t || e.kind !== Y || $e(e, "d") !== bi)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= o || !Pr(r.vaultRelays) || !Pr(r.discoveryRelays) || r.deprecated !== void 0 && !Pr(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function Qu(e) {
  return Math.max(0, e - 1);
}
function Ms(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), i = [...new Set(n)].filter((a) => !r.has(a) && !s.has(a)).slice(0, Qu(e.length));
  return [...e, ...i];
}
async function Yu(e, t = an, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new M([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [Y], authors: [t], "#d": [bi], limit: 3 }, n)).outcomes.flatMap((l) => l.events);
  } finally {
    r.closeAll();
  }
  let i = null;
  for (const a of s) {
    const l = rr(a, t, o);
    l && (!i || l.version > i.list.version) && (i = { event: a, list: l });
  }
  return i;
}
const ji = "bitlogin:bootstrap-relays:v1";
async function Ji(e, t = an) {
  if (!t)
    return null;
  try {
    const o = await e.get(ji);
    return o ? rr(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function kn(e) {
  return {
    vaultRelays: Ms(Vi, e, "vault"),
    discoveryRelays: Ms(Wi, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function Xu(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? an : t.maintainerPubkeyHex, n = await Ji(e, o);
  if (!o)
    return kn(null);
  const r = kn(n), s = n?.version ?? -1;
  try {
    let i = await Yu(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!i) {
      const a = await Zu(t.httpsFallbackUrls ?? Ju, o, s), l = a ? rr(a, o, s) : null;
      a && l && (i = { event: a, list: l });
    }
    return i ? (await e.set(ji, JSON.stringify(i.event)), kn(i.list)) : r;
  } catch {
    return r;
  }
}
async function Zu(e, t = an, o = -1) {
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
      if (C(a) && rr(a, t, o))
        return a;
    } catch {
    }
  return null;
}
const Ko = /^[0-9a-f]{64}$/u, ed = 8, td = 4096, nd = 256, rd = 512;
class at extends Error {
  name = "BunkerUriParseError";
}
class od extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class sd extends Error {
  name = "Nip46ErrorResponse";
}
function id(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function ad(e) {
  if (e.length > td)
    throw new at("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new at("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new at("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!Ko.test(o))
    throw new at("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= rd))
  ].slice(0, ed);
  if (n.length === 0)
    throw new at("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > nd)
    throw new at("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function cd(e) {
  if (!Ko.test(e.clientPubkey))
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
const ld = 12e4;
class Is {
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
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = P(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = tt(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? ld, this.conns = t.pointer.relayUrls.map((o) => new sn(o, { authPrivateKey: t.clientSecretKey }));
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
        kinds: [bn],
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
      o = JSON.parse(go(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = id(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new sd(o.error));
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
    const n = et(Q(8)), r = xr(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], i = ie({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: bn,
      tags: s,
      content: r
    }, this.clientSecretKey), a = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new od(t, this.requestTimeoutMs));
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
    if (!Ko.test(t))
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
      const t = et(Q(8)), o = xr(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return ie({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: bn,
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
    this.pending.clear(), T(this.clientSecretKey), T(this.conversationKey);
  }
}
async function ud(e) {
  const t = P(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new sn(s, { authPrivateKey: e.clientSecretKey })), r = () => {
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
    const y = { kinds: [bn], "#p": [t] }, f = (h) => {
      let p, v = null;
      try {
        v = tt(e.clientSecretKey, h.pubkey), p = JSON.parse(go(v, h.content));
      } catch {
        return;
      } finally {
        v && T(v);
      }
      p.result === e.secret && c({ signerPubkey: h.pubkey });
    };
    Promise.allSettled(n.map((h) => h.subscribeLive(y, f))).then((h) => {
      h.some((p) => p.status === "fulfilled") || c(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
function Ao() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function Hi(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return Ao().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function zi(e, t, o) {
  const n = jc(), r = await Hi(e), s = await Ao().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function Qi(e, t, o, n) {
  const r = await Hi(e);
  try {
    const s = await Ao().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const Yi = `abandon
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
function dd(e, t, o, n) {
  zc(e);
  const r = Qc({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: i, asyncTick: a } = r;
  if (mr(s), mr(i), mr(a), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const l = us(t), c = us(o), d = new Uint8Array(i), y = Ei.create(e, l), f = y._cloneInto().update(c);
  return { c: s, dkLen: i, asyncTick: a, DK: d, PRF: y, PRFSalt: f };
}
function yd(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), Yc(r), o;
}
async function fd(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: i, DK: a, PRF: l, PRFSalt: c } = dd(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = Jc(y), h = new Uint8Array(l.outputLen);
  for (let p = 1, v = 0; v < s; p++, v += l.outputLen) {
    const m = a.subarray(v, v + l.outputLen);
    f.setInt32(0, p, !1), (d = c._cloneInto(d)).update(y).digestInto(h), m.set(h.subarray(0, m.length)), await Hc(r - 1, i, () => {
      l._cloneInto(d).update(h).digestInto(h);
      for (let g = 0; g < m.length; g++)
        m[g] ^= h[g];
    });
  }
  return yd(l, c, a, d, h);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const hd = (e) => e[0] === "あいこくしん";
function Xi(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function Zi(e) {
  const t = Xi(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function ea(e) {
  Zc(e, 16, 20, 24, 28, 32);
}
const pd = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([_i(e)[0] >> t << t]);
};
function ta(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), dn.chain(dn.checksum(1, pd), dn.radix2(11, !0), dn.alphabet(e));
}
function wd(e, t) {
  const { words: o } = Zi(e), n = ta(t).decode(o);
  return ea(n), n;
}
function gd(e, t) {
  return ea(e), ta(t).encode(e).join(hd(t) ? "　" : " ");
}
function vd(e, t) {
  try {
    wd(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const md = (e) => Xi("mnemonic" + e);
function bd(e, t = "") {
  return fd(Xc, Zi(e).nfkd, md(t), { c: 2048, dkLen: 64 });
}
function na(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return gd(e, Yi);
}
function Ro(e) {
  try {
    return vd(Ln(e), Yi);
  } catch {
    return !1;
  }
}
function Ln(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function or(e) {
  return bd(Ln(e), "");
}
const En = [1024, 2048, 4096], Xe = 4;
function kd(e) {
  const t = Xe + e.length, o = En.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${En[En.length - 1]} bytes minus ${Xe}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, Xe), n;
}
function Ed(e) {
  if (!En.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - Xe)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(Xe, Xe + o), r = e.slice(Xe + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function _d(e) {
  const t = el(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function Sd(e) {
  return ae(_d(e));
}
const xe = 16, Pd = 283;
function Kd(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function To(e) {
  return e << 1 ^ Pd & -(e >> 7);
}
function ft(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = To(e);
  return o;
}
const Gr = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= To(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return Ht(e), t;
})(), Ad = /* @__PURE__ */ Gr.map((e, t) => Gr.indexOf(t)), Rd = (e) => e << 24 | e >>> 8, Kr = (e) => e << 8 | e >>> 24;
function ra(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((c, d) => t(e[d])), n = o.map(Kr), r = n.map(Kr), s = r.map(Kr), i = new Uint32Array(256 * 256), a = new Uint32Array(256 * 256), l = new Uint16Array(256 * 256);
  for (let c = 0; c < 256; c++)
    for (let d = 0; d < 256; d++) {
      const y = c * 256 + d;
      i[y] = o[c] ^ n[d], a[y] = r[c] ^ s[d], l[y] = e[c] << 8 | e[d];
    }
  return { sbox: e, sbox2: l, T0: o, T1: n, T2: r, T3: s, T01: i, T23: a };
}
const No = /* @__PURE__ */ ra(Gr, (e) => ft(e, 3) << 24 | e << 16 | e << 8 | ft(e, 2)), oa = /* @__PURE__ */ ra(Ad, (e) => ft(e, 11) << 24 | ft(e, 13) << 16 | ft(e, 9) << 8 | ft(e, 14)), Td = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = To(o))
    e[t] = o;
  return e;
})();
function sa(e) {
  vo(e);
  const t = e.length;
  Kd(e);
  const { sbox2: o } = No, n = [];
  (!xt || !$t(e)) && n.push(e = Bt(e));
  const r = Me(Ie(e)), s = r.length, i = (l) => pe(o, l, l, l, l), a = new Uint32Array(t + 28);
  a.set(r);
  for (let l = s; l < a.length; l++) {
    let c = a[l - 1];
    l % s === 0 ? c = i(Rd(c)) ^ Td[l / s - 1] : s > 6 && l % s === 4 && (c = i(c)), a[l] = a[l - s] ^ c;
  }
  return Ht(...n), a;
}
function Nd(e) {
  const t = sa(e), o = t.slice(), n = t.length, { sbox2: r } = No, { T0: s, T1: i, T2: a, T3: l } = oa;
  for (let c = 0; c < n; c += 4)
    for (let d = 0; d < 4; d++)
      o[c + d] = t[n - c - 4 + d];
  Ht(t);
  for (let c = 4; c < n - 4; c++) {
    const d = o[c], y = pe(r, d, d, d, d);
    o[c] = s[y & 255] ^ i[y >>> 8 & 255] ^ a[y >>> 16 & 255] ^ l[y >>> 24];
  }
  return o;
}
function De(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function pe(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function Ds(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = No;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let p = 0; p < c; p++) {
    const v = e[l++] ^ De(i, a, t, o, n, r), m = e[l++] ^ De(i, a, o, n, r, t), g = e[l++] ^ De(i, a, n, r, t, o), k = e[l++] ^ De(i, a, r, t, o, n);
    t = v, o = m, n = g, r = k;
  }
  const d = e[l++] ^ pe(s, t, o, n, r), y = e[l++] ^ pe(s, o, n, r, t), f = e[l++] ^ pe(s, n, r, t, o), h = e[l++] ^ pe(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: h };
}
function Cd(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = oa;
  let l = 0;
  t ^= e[l++], o ^= e[l++], n ^= e[l++], r ^= e[l++];
  const c = e.length / 4 - 2;
  for (let p = 0; p < c; p++) {
    const v = e[l++] ^ De(i, a, t, r, n, o), m = e[l++] ^ De(i, a, o, t, r, n), g = e[l++] ^ De(i, a, n, o, t, r), k = e[l++] ^ De(i, a, r, n, o, t);
    t = v, o = m, n = g, r = k;
  }
  const d = e[l++] ^ pe(s, t, r, n, o), y = e[l++] ^ pe(s, o, t, r, n), f = e[l++] ^ pe(s, n, o, t, r), h = e[l++] ^ pe(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: h };
}
function Od(e) {
  if (vo(e), e.length % xe !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + xe);
}
function Md(e, t, o) {
  vo(e);
  let n = e.length;
  const r = n % xe;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let a = xe - r;
    a || (a = xe), n = n + a;
  }
  o = Ki(n, o), Ai(e, o), (!xt || !$t(e)) && (e = Bt(e));
  const s = Ie(e);
  Me(s);
  const i = Ie(o);
  return { b: s, o: i, out: o };
}
function Id(e, t) {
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
function Dd(e) {
  const t = new Uint8Array(16), o = Ie(t);
  t.set(e);
  const n = xe - e.length;
  for (let r = xe - n; r < xe; r++)
    t[r] = n;
  return o;
}
const ia = /* @__PURE__ */ il({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, i) {
      const a = sa(t), { b: l, o: c, out: d } = Md(s, r, i);
      let y = o;
      const f = [a];
      (!xt || !$t(y)) && f.push(y = Bt(y));
      const h = Ie(y);
      Me(h);
      let p = h[0], v = h[1], m = h[2], g = h[3], k = 0;
      for (; k + 4 <= l.length; )
        p ^= l[k + 0], v ^= l[k + 1], m ^= l[k + 2], g ^= l[k + 3], { s0: p, s1: v, s2: m, s3: g } = Ds(a, p, v, m, g), c[k++] = p, c[k++] = v, c[k++] = m, c[k++] = g;
      if (r) {
        const _ = Dd(s.subarray(k * 4));
        Me(_), p ^= _[0], v ^= _[1], m ^= _[2], g ^= _[3], { s0: p, s1: v, s2: m, s3: g } = Ds(a, p, v, m, g), c[k++] = p, c[k++] = v, c[k++] = m, c[k++] = g;
      }
      return Me(c), Ht(...f), d;
    },
    decrypt(s, i) {
      Od(s);
      const a = Nd(t);
      let l = o;
      const c = [a];
      (!xt || !$t(l)) && c.push(l = Bt(l));
      const d = Ie(l);
      Me(d), i = Ki(s.length, i), Ai(s, i), (!xt || !$t(s)) && c.push(s = Bt(s));
      const y = Ie(s), f = Ie(i);
      Me(y);
      let h = d[0], p = d[1], v = d[2], m = d[3];
      for (let g = 0; g + 4 <= y.length; ) {
        const k = h, _ = p, b = v, S = m;
        h = y[g + 0], p = y[g + 1], v = y[g + 2], m = y[g + 3];
        const { s0: N, s1: D, s2: I, s3: x } = Cd(a, h, p, v, m);
        f[g++] = N ^ k, f[g++] = D ^ _, f[g++] = I ^ b, f[g++] = x ^ S;
      }
      return Me(f), Ht(...c), Id(i, r);
    }
  };
});
function aa(e, t) {
  const o = po(new Uint8Array([2]), Cn(t));
  return tl.getSharedSecret(e, o, !0).slice(1, 33);
}
function Ld(e, t, o) {
  return Ud(e, t, o, Q(16));
}
function Ud(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = aa(e, t), s = ia(r, n).encrypt(ae(o));
  return `${Nn.encode(s)}?iv=${Nn.encode(n)}`;
}
function xd(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = Nn.decode(o.slice(0, n)), s = Nn.decode(o.slice(n + 4)), i = aa(e, t), a = ia(i, s).decrypt(r);
  return ho(a);
}
class rt extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class Ls extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class Se extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class ca extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class Le extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class la extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function Yt(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const $d = { generation: -1, recoveryGeneration: -1 };
function Co(e) {
  return `bitlogin:hwm:${e}`;
}
async function Oo(e, t) {
  const o = await e.get(Co(t));
  return o ? JSON.parse(o) : $d;
}
async function ua(e, t, o) {
  const n = await Oo(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(Co(t), JSON.stringify(r)), r;
}
async function Bd(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(Co(t), JSON.stringify(o));
}
function Fd(e, t, o) {
  return ie({ pubkey: P(e), created_at: o, kind: Tn, tags: [], content: JSON.stringify(t) }, e);
}
function Gd(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return ie({ pubkey: P(e), created_at: o, kind: jt, tags: n, content: "" }, e);
}
function qd(e, t, o) {
  return ie({
    pubkey: P(e),
    created_at: o,
    kind: yo,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function Vd(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function Wd(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function jd(e) {
  const t = P(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new M(n), [s, i, a] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [Tn] }),
    r.queryQuorum({ authors: [t], kinds: [jt] }),
    r.queryQuorum({ authors: [t], kinds: [yo] })
  ]);
  r.closeAll();
  const l = s.outcomes.some((m) => m.events.length > 0), c = i.outcomes.some((m) => m.events.length > 0), d = a.outcomes.some((m) => m.events.length > 0), y = new M(n);
  let f = null, h = null, p = null;
  const v = [];
  if (!l && (e.name || e.about || e.picture)) {
    const m = Fd(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    v.push(y.publishAll(m).then((g) => void (f = g)));
  }
  if (!c) {
    const m = Gd(e.everydayPrivateKey, e.generalRelays.map((g) => ({ url: g, read: !0, write: !0 })), o);
    v.push(y.publishAll(m).then((g) => void (h = g)));
  }
  if (!d) {
    const m = qd(e.everydayPrivateKey, e.dmRelays, o);
    v.push(y.publishAll(m).then((g) => void (p = g)));
  }
  return await Promise.all(v), y.closeAll(), {
    profilePublished: f !== null && oe(f) > 0,
    relayListAcknowledgedCount: h !== null ? oe(h) : 0,
    dmRelayListAcknowledgedCount: p !== null ? oe(p) : 0,
    profileSkippedExisting: l,
    relayListSkippedExisting: c,
    dmRelayListSkippedExisting: d
  };
}
async function ot(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = await e.publishAll(t, o.timeoutMs), i = oe(s), l = (await e.queryQuorum({ kinds: [Y], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((c) => c.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: i,
    readbackVerifiedCount: l,
    success: i >= n && l >= r
  };
}
function da(e) {
  return ae(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function ya(e) {
  return ae(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function Mo(e, t, o) {
  const n = Sd(e), r = kd(n), s = await zi(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: q(s.nonce),
    ciphertext: q(s.ciphertext)
  };
}
async function Io(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = j(e.nonce), r = j(e.ciphertext), s = await Qi(t, n, r, o), i = Ed(s);
  return JSON.parse(ho(i));
}
class Do extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const Jd = 1e6, Hd = /^[0-9a-f]{64}$/u;
function B(e, t) {
  if (!e)
    throw new Do(t);
}
function Un(e) {
  return typeof e == "string" && Hd.test(e);
}
function fa(e) {
  B(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    B(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), B(on(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function ha(e) {
  B(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = j(e);
  } catch {
    throw new Do("account_id is not valid base64url (§12.4.2).");
  }
  B(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function pa(e, t) {
  B(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = j(e);
  B(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), B(wo(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), B(Un(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = P(o);
  B(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function xn(e, t) {
  B(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = j(t);
  } catch {
    throw new Do(`${e} is not valid base64url (§CV5.2).`);
  }
  B(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function zd(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (B(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), xn("connection_vault_root", t), xn("vault_sudo_key", o));
}
function Qd(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (B(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), xn("connection_vault_root", t), o !== void 0 && xn("vault_sudo_key", o));
}
function wa(e, t) {
  B(Number.isInteger(e) && e >= 0 && e <= Jd, `${t} is out of supported bounds (§12.4.8).`);
}
function Yd(e) {
  B(e.schema === Xn, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), ha(e.account_id), wa(e.generation, "generation"), pa(e.operational_private_key, e.operational_public_key), B(Un(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), fa(e.vault_relay_hints), Qd(e);
  const t = e.recovery_capsule_event;
  B(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), B(C(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), B(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function Xd(e) {
  B(e.schema === Yn, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), ha(e.account_id), wa(e.recovery_generation, "recovery_generation"), B(e.previous_recovery_event_id === null || Un(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), pa(e.operational_private_key, e.operational_public_key), B(Un(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), fa(e.vault_relay_hints), zd(e);
}
function Zd(e) {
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
async function Lo(e) {
  const t = P(e.locatorPrivateKey), o = await Mo(e.payload, e.capsuleKey, da(t));
  return ie({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: Y,
    tags: [["d", Pt]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function ey(e) {
  const t = P(e.oldLocatorPrivateKey);
  return ie({
    pubkey: t,
    created_at: e.createdAt,
    kind: Y,
    tags: [["d", Pt]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function ty(e, t) {
  if (!C(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Io(o, t, da(e.pubkey));
  return Yd(n), n;
}
async function Uo(e) {
  const t = P(e.recoveryPrivateKey), o = await Mo(e.payload, e.capsuleKey, ya(t));
  return ie({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: Y,
    tags: [["d", rn]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function ga(e, t) {
  if (!C(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await Io(o, t, ya(e.pubkey));
  return Xd(n), n;
}
function ny(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function Ar(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === Y && $e(r, "d") === o && C(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function va(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [Y], authors: [t], "#d": [o], limit: 5 }, r), i = s.outcomes.flatMap((f) => f.events), a = Ar(i, t, o), l = [];
  for (const f of a)
    try {
      const h = await n(f);
      l.push({ event: f, payload: h });
    } catch (h) {
      l.push({ event: f, payload: null, error: h.message });
    }
  const c = l.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: Ar(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: l,
    best: c,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: ny(f), held: Ar(f.events, t, o).length }))
  };
}
async function mt(e, t, o, n = 8e3) {
  return va(e, t, Pt, (r) => ty(r, o), n);
}
async function qr(e, t, o, n = 8e3) {
  return va(e, t, rn, (r) => ga(r, o), n);
}
function ry(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : Zd(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const oy = 5e3;
async function ma(e, t, o, n = oy) {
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
    throw new Ls("slow");
  const c = a.relays.filter((d) => d.state !== "answered").length;
  if (c > 0)
    throw new Ls("unreached", c);
  return { ...a, quorumMet: !0 };
}
async function sy(e, t, o) {
  const n = $e(t, "d") ?? "", r = new M(e);
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), i = [], a = /* @__PURE__ */ new Map();
    for (const l of s.outcomes) {
      const c = l.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && $e(d, "d") === n);
      l.responded ? c.some((d) => d.id !== t.id) ? a.set(l.relayUrl, "held back: it holds another record at this address") : i.push(l.relayUrl) : a.set(l.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: i, heldBack: a };
  } finally {
    r.closeAll();
  }
}
async function Us(e) {
  const t = [...new Set(e.relayUrls)], o = async (c, d = t) => {
    if (d.length === 0)
      return /* @__PURE__ */ new Map();
    const y = new M(d);
    try {
      const f = await y.publishAll(c, e.timeoutMs);
      return new Map(f.map((h) => [
        h.relayUrl,
        { ok: h.result.ok, message: h.result.message ?? "" }
      ]));
    } finally {
      y.closeAll();
    }
  }, n = await sy(t, e.credentialEvent, e.timeoutMs), [r, s] = await Promise.all([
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
function iy(e) {
  const t = $e(e, "d");
  if (e.kind !== Y || t === void 0 || !C(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function ay(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === Y && $e(s, "d") === o.dTag && C(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function xs(e, t, o) {
  const n = iy(t), r = new M(e);
  try {
    const s = await r.queryQuorum({
      kinds: [Y],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((i) => [
      i.relayUrl,
      i.responded ? { status: ay(i.events, t, n) } : { status: "unreachable", error: i.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function cy(e) {
  const t = [...new Set(e.relayUrls)], [o, n] = await Promise.all([
    xs(t, e.credentialEvent, e.timeoutMs),
    xs(t, e.recoveryEvent, e.timeoutMs)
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
const xo = qc.id, bt = "aes-256-gcm-v1", kt = "bitlogin-bip39-hkdf-v1", ba = "bitlogin-recovery-hkdf-v1", ly = 4, uy = 64;
function Et(e) {
  return [...new Set(e)].filter((t) => t.length <= uy).slice(0, ly);
}
function _t(e) {
  return e ? { everyday_derivation: ba } : {};
}
function ka(e) {
  return e.protocol?.everyday_derivation === ba;
}
const dy = 5e3;
async function $o(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((s) => s.state === "answered").map((s) => s.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = o.relays.filter((s) => s.state === "slow").map((s) => s.relayUrl);
  if (r.length > 0) {
    const s = await e.read(r, e.slowWaitMs ?? dy);
    if (s.candidates.length > 0)
      return { state: "taken", result: s, answeredUrls: [...n, ...s.relays.filter((i) => i.state === "answered").map((i) => i.relayUrl)] };
    if (s.relays.some((i) => i.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const Bo = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function Ea(e) {
  const t = Zn(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await Jt(e.password, t);
  try {
    const s = P(n), i = await $o({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (k, _) => {
        const b = new M(k, { authPrivateKey: n });
        try {
          return await mt(b, s, r, _);
        } finally {
          b.closeAll();
        }
      }
    });
    if (i.state === "taken")
      throw new ca();
    if (i.state === "unchecked")
      throw new Se(`Couldn't check that this login name and password are free: ${Bo[i.why]}. Nothing was registered. Try again in a moment.`);
    const a = i.writeUrls, l = e.everydayPrivateKey !== void 0;
    if (l && !wo(e.everydayPrivateKey))
      throw new Se("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (l || !Ro(Ln(e.recoveryPhrase))))
      throw new Se("That recovery phrase can't make this account.");
    const c = e.recoveryPhrase !== void 0 ? Ln(e.recoveryPhrase) : na(Si()), d = await or(c);
    let y, f, h;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = fo(d)), h = l ? e.everydayPrivateKey : er(d);
    } finally {
      T(d);
    }
    const p = !l, v = Q(32), m = Q(32);
    let g = !1;
    try {
      const k = P(y), _ = P(h), b = q(Pi()), S = {
        schema: Yn,
        account_id: b,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: q(h),
        operational_public_key: _,
        recovery_public_key: k,
        connection_vault_root: q(v),
        vault_sudo_key: q(m),
        created_at: o,
        vault_relay_hints: Et(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: bt,
          recovery_derivation: kt,
          ..._t(p)
        }
      }, N = await Uo({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: S
      }), D = new M(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let I;
      try {
        I = await ot(D, N, {
          dTag: rn,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        D.closeAll();
      }
      if (!I.success)
        throw new Se("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const x = {
        schema: Xn,
        account_id: b,
        generation: 0,
        operational_private_key: q(h),
        operational_public_key: _,
        recovery_public_key: k,
        recovery_capsule_event: N,
        connection_vault_root: q(v),
        created_at: o,
        vault_relay_hints: Et(e.vaultRelayUrls),
        protocol: {
          password_kdf: xo,
          capsule_encryption: bt,
          recovery_derivation: kt,
          ..._t(p)
        }
      }, V = await Lo({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: x
      }), W = new M(a, {
        authPrivateKey: n
      });
      let ve;
      try {
        ve = await ot(W, V, {
          dTag: Pt,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        W.closeAll();
      }
      if (!ve.success)
        throw new Se("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return g = !0, {
        normalizedLoginName: t,
        recoveryPhrase: c,
        everydayPrivateKey: h,
        everydayPublicKey: _,
        recoveryPublicKey: k,
        locatorPublicKey: s,
        accountId: b,
        imported: l,
        everydayKeyDerived: p,
        connectionVaultRoot: v,
        vaultSudoKey: m,
        credentialEvent: V,
        recoveryEvent: N,
        credentialPublish: ve,
        recoveryPublish: I
      };
    } finally {
      T(y, f), g || (l || T(h), T(v, m));
    }
  } finally {
    T(n, r);
  }
}
async function yy(e) {
  const { nsecOrHex: t, ...o } = e, n = _a(t);
  return Ea({ ...o, everydayPrivateKey: n });
}
function _a(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = nl(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = Cn(t.toLowerCase());
  else
    throw new Se("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!wo(o))
    throw new Se("The provided key is not a valid secp256k1 private key.");
  return o;
}
class Fo {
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
async function fy(e) {
  const t = Zn(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await Jt(e.password, t), r = P(o), s = new M(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const i = await ma(async (h, p) => {
      if (h.length === e.vaultRelayUrls.length)
        return mt(s, r, n, p);
      const v = new M(h, { authPrivateKey: o });
      try {
        return await mt(v, r, n, p);
      } finally {
        v.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!i.quorumMet)
      throw new rt("quorum-not-met");
    if (!i.best)
      throw new rt(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const a = i.best.payload, l = e.store ?? new Fo(), c = await Oo(l, a.operational_public_key), d = a.generation < c.generation;
    if (d && !e.acknowledgeRollback)
      throw new la(c.generation, a.generation);
    const y = d ? `This device previously saw credential generation ${c.generation}, but the accepted capsule is generation ${a.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await ua(l, a.operational_public_key, {
      generation: a.generation
    });
    const f = i.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: j(a.operational_private_key),
      everydayPublicKey: a.operational_public_key,
      recoveryPublicKey: a.recovery_public_key,
      accountId: a.account_id,
      generation: a.generation,
      everydayKeyDerived: ka(a),
      credentialEvent: i.best.event,
      recoveryCapsuleEvent: a.recovery_capsule_event,
      connectionVaultRoot: a.connection_vault_root ? j(a.connection_vault_root) : void 0,
      rollbackWarning: y,
      relayDisagreementWarning: f
    };
  } finally {
    s.closeAll();
  }
}
function $s(e) {
  return e.filter((t) => C(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function hy(e) {
  if (!Ro(e.phrase))
    throw new Le("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await or(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = fo(t), r = er(t), s = P(r);
  T(t, r);
  const i = P(o), a = new M(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let l;
  try {
    const v = async (m, g) => {
      if (m.length === e.vaultRelayUrls.length)
        return qr(a, i, n, g);
      const k = new M(m, { authPrivateKey: o });
      try {
        return await qr(k, i, n, g);
      } finally {
        k.closeAll();
      }
    };
    l = e.offlineRecoveryCapsuleEvents?.length ? await v(e.vaultRelayUrls, e.timeoutMs) : await ma(v, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    a.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const v = [];
    for (const _ of e.offlineRecoveryCapsuleEvents)
      if (C(_))
        try {
          v.push({
            event: _,
            payload: await ga(_, n)
          });
        } catch (b) {
          v.push({
            event: _,
            payload: null,
            error: b.message
          });
        }
    const m = /* @__PURE__ */ new Map();
    for (const _ of [...l.candidates, ...v])
      m.set(_.event.id, _);
    const g = [...m.values()].sort((_, b) => b.event.created_at - _.event.created_at), k = g.find((_) => _.payload !== null) ?? null;
    l = {
      ...l,
      candidates: g,
      best: k,
      quorumMet: l.quorumMet || k !== null
    };
  }
  if (!l.quorumMet)
    throw new rt("quorum-not-met");
  if (!l.best)
    throw new rt(l.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const c = l.best.payload, d = ry(l.candidates), y = j(c.operational_private_key), f = c.operational_public_key, { generalRelays: h, dmRelays: p } = await Sa(f, [...e.discoveryRelayUrls, ...c.vault_relay_hints], e.timeoutMs);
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
async function Sa(e, t, o) {
  const n = new M([...new Set(t)]);
  let r = [], s = [];
  try {
    const i = await n.queryQuorum({ kinds: [jt], authors: [e], limit: 5 }, o), a = $s(i.outcomes.flatMap((d) => d.events));
    a && (r = Vd(a));
    const l = await n.queryQuorum({ kinds: [yo], authors: [e], limit: 5 }, o), c = $s(l.outcomes.flatMap((d) => d.events));
    c && (s = Wd(c));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function Pa(e) {
  if (!Ro(e))
    throw new Le("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await or(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = fo(t), r = er(t);
    return {
      recoveryPrivateKey: o,
      recoveryPublicKey: P(o),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: P(r)
    };
  } finally {
    T(t);
  }
}
async function Ka(e, t, o) {
  const n = new M(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await qr(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new rt("quorum-not-met");
  if (r.best)
    throw new Le("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function py(e) {
  const t = await Pa(e.phrase);
  try {
    await Ka(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new M([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [Tn, jt],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && C(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === Tn),
        relayListFound: r.some((s) => s.kind === jt)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    T(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function wy(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await Pa(e.phrase);
  let n = !1;
  try {
    const r = await Ka(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: Yn,
      account_id: q(Pi()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: q(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: q(Q(32)),
      vault_sudo_key: q(Q(32)),
      created_at: r === null ? t : Yt(r, t),
      vault_relay_hints: Et(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: bt,
        recovery_derivation: kt,
        ..._t(!0)
      }
    }, i = await Uo({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), a = new M(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let l;
    try {
      l = await ot(a, i, {
        dTag: rn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      a.closeAll();
    }
    if (!l.success)
      throw new Le("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: c, dmRelays: d } = await Sa(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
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
    n || T(o.recoveryPrivateKey, o.capsuleKey, o.everydayPrivateKey);
  }
}
async function gy(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Zn(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: i, capsuleKey: a } = await Jt(e.newPassword, o);
  try {
    const l = P(i), c = await $o({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (b, S) => {
        const N = new M(b, { authPrivateKey: i });
        try {
          return await mt(N, l, a, S);
        } finally {
          N.closeAll();
        }
      }
    });
    if (c.state === "unchecked")
      throw new Le(`Couldn't check that this login name and password are free: ${Bo[c.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (c.state === "taken") {
      const b = c.result.best?.payload ?? null;
      if (!(b !== null && b.account_id === n.accountId && b.operational_public_key === n.everydayPublicKey && b.recovery_public_key === n.recoveryPublicKey && b.generation === 0 && b.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new Le("Another account is already registered with that login name and password. Pick a different one.");
      d = c.answeredUrls;
    } else
      d = c.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: Yn,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: q(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: Yt(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: Et(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: bt,
        recovery_derivation: kt,
        ..._t(n.everydayKeyDerived)
      }
    }, h = await Uo({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), p = new M(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let v;
    try {
      v = await ot(p, h, {
        dTag: rn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      p.closeAll();
    }
    if (!v.success)
      throw new Le("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = h, n.currentRecoveryPayload = f;
    const m = {
      schema: Xn,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: q(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: h,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: c.state === "taken" && c.result.best ? Yt(c.result.best.event.created_at, t) : t,
      vault_relay_hints: Et(e.vaultRelayUrls),
      protocol: {
        password_kdf: xo,
        capsule_encryption: bt,
        recovery_derivation: kt,
        ..._t(n.everydayKeyDerived)
      }
    }, g = await Lo({
      locatorPrivateKey: i,
      capsuleKey: a,
      payload: m
    }), k = new M(d, {
      authPrivateKey: i
    });
    let _;
    try {
      _ = await ot(k, g, {
        dTag: Pt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      k.closeAll();
    }
    if (!_.success)
      throw new Le("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await Bd(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: o,
      locatorPublicKey: l,
      credentialEvent: g,
      refreshedRecoveryEvent: h,
      credentialPublish: _,
      recoveryPublish: v
    };
  } finally {
    T(i, a);
  }
}
async function vy(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = Zn(e.loginName), n = await Jt(e.oldPassword, o), r = P(n.locatorPrivateKey), s = new M(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let i;
  try {
    i = await mt(s, r, n.capsuleKey, e.timeoutMs);
  } finally {
    s.closeAll();
  }
  if (!i.quorumMet)
    throw new rt("quorum-not-met");
  if (!i.best)
    throw new rt(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const a = i.best.payload, l = i.best.event, c = e.store ?? new Fo(), d = await Oo(c, a.operational_public_key);
  if (a.generation < d.generation && !e.acknowledgeRollback)
    throw new la(d.generation, a.generation);
  const y = await Jt(e.newPassword, o), f = P(y.locatorPrivateKey), h = await $o({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async (x, V) => {
      const W = new M(x, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await mt(W, f, y.capsuleKey, V);
      } finally {
        W.closeAll();
      }
    }
  });
  if (h.state === "taken")
    throw new ca("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (h.state === "unchecked")
    throw new Se(`Couldn't check that the new password is free under this login name: ${Bo[h.why]}. Your password wasn't changed. Try again in a moment.`);
  const p = h.writeUrls, v = a.generation + 1, m = {
    schema: Xn,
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
    vault_relay_hints: Et(e.vaultRelayUrls),
    protocol: {
      password_kdf: xo,
      capsule_encryption: bt,
      recovery_derivation: kt,
      ..._t(ka(a))
    }
  }, g = await Lo({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: m
  }), k = new M(p, {
    authPrivateKey: y.locatorPrivateKey
  }), _ = await ot(k, g, {
    dTag: Pt,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (k.closeAll(), !_.success)
    throw new Se("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const b = ey({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: Yt(l.created_at, t)
  }), S = qi({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: l.id,
    deletedEventKind: Y,
    createdAt: t
  }), N = new M(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [D, I] = await Promise.all([
    N.publishAll(b, e.timeoutMs),
    N.publishAll(S, e.timeoutMs)
  ]);
  return N.closeAll(), await ua(c, a.operational_public_key, {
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
    deletionRequestEvent: S,
    newCredentialPublish: _,
    tombstoneAcknowledgedCount: oe(D),
    deletionAcknowledgedCount: oe(I)
  };
}
const my = "bitlogin/connection-vault-root/v1", by = "bitlogin/connection-vault-signing/v1", ky = "bitlogin/connection-record-encryption/v1", Ey = "bitlogin/connection-vault-personal/v1", Vr = "bitlogin:connection:";
function _y(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return tr(nr(my), e);
}
function At(e) {
  return rl(e, by).scalar;
}
function Aa(e) {
  const t = At(e);
  try {
    return P(t);
  } finally {
    T(t);
  }
}
function Sy(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return tr(nr(Ey), po(e, t));
}
function Ra(e, t) {
  const o = sr(t);
  return Kt(e, po(ae(ky), new Uint8Array([0]), o), 32);
}
function Py() {
  return q(Q(16));
}
function sr(e) {
  const t = j(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function Ta(e) {
  return sr(e), `${Vr}${e}`;
}
function Na(e) {
  if (!e.startsWith(Vr))
    return null;
  const t = e.slice(Vr.length);
  try {
    return sr(t), t;
  } catch {
    return null;
  }
}
class z {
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
    return this.assertAlive(), ie({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, o) {
    return this.assertAlive(), xr(tt(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), go(tt(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), Ld(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), xd(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    T(this.privateKey), this.destroyed = !0;
  }
}
const Ca = "bitlogin.connection.v1", Oa = "bitlogin.connection.nwc.v1", Bs = 120, Ky = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), Ay = /* @__PURE__ */ new Set(["connectable", "personal"]);
class ut extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function Ma(e, t) {
  return ae(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function Ia(e) {
  const t = e, o = (s) => {
    throw new ut(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== Ca && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), Ay.has(t.tier) || o("tier must be connectable or personal."), Ky.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > Bs) && o(`label must be a string of at most ${Bs} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function Rr(e) {
  Ia(e.record);
  const t = At(e.vaultPrk), o = P(t), n = Ta(e.record.connection_id), r = Ra(e.recordPrk, e.record.connection_id), s = await Mo(e.record, r, Ma(o, n));
  return ie({
    pubkey: o,
    created_at: Yt(e.previousCreatedAt, e.now),
    kind: Y,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function Ry(e, t, o) {
  if (!C(e))
    throw new ut("Connection record event has an invalid id or signature.");
  const n = P(At(t));
  if (e.pubkey !== n)
    throw new ut("Connection record event is not signed by this vault's identity.");
  const r = $e(e, "d") ?? "", s = Na(r);
  if (s === null)
    throw new ut("Connection record event has a malformed d tag.");
  const i = JSON.parse(e.content), a = Ma(e.pubkey, r), l = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const c of l) {
    let d;
    try {
      d = await Io(i, Ra(c.prk, s), a);
    } catch {
      continue;
    }
    if (Ia(d), d.connection_id !== s)
      throw new ut("Connection record id does not match its d tag.");
    if (d.tier !== c.tier)
      throw new ut("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: c.tier, event: e };
  }
  return null;
}
function Ty(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const $n = /^[0-9a-f]{64}$/u;
class Ce extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function Fs(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new Ce("Not an NWC URI: it must start with nostr+walletconnect://");
  let o;
  try {
    o = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new Ce("The NWC URI is malformed.");
  }
  const n = o.hostname.toLowerCase();
  if (!$n.test(n))
    throw new Ce("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let i = null, a = null;
  for (const [l, c] of o.searchParams.entries())
    if (l === "relay") {
      if (!on(c))
        throw new Ce("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(c);
    } else if (l === "secret") {
      const d = c.toLowerCase();
      if (!$n.test(d))
        throw new Ce("The NWC URI's secret is not a 64-char hex client key.");
      i = d;
    } else l === "lud16" ? a = c : s.push([l, c]);
  if (r.length === 0)
    throw new Ce("The NWC URI names no relay.");
  if (i === null)
    throw new Ce("The NWC URI carries no secret.");
  return {
    schema: Oa,
    wallet_pubkey: n,
    relays: r,
    secret: i,
    lud16: a,
    extra_params: s
  };
}
function Ny(e) {
  Da(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function Cy(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function Da(e) {
  const t = e, o = (n) => {
    throw new Ce(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== Oa && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !$n.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !on(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !$n.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const Oy = "bitlogin:vault-hwm:v2:", My = "bitlogin/vault-hwm-index/v2", La = "bitlogin/vault-hwm-encryption/v2", Iy = /^[0-9a-f]{64}$/u;
class Ue extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function Go(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && Iy.test(t.eventId);
}
function Ua(e, t) {
  sr(t);
  const o = Kt(e, My, 32), n = ae(t);
  try {
    return `${Oy}${q(Ei(_i, o, n))}`;
  } finally {
    T(o, n);
  }
}
function Dy(e, t) {
  return `bitlogin:vault-hwm:${Aa(e)}:${t}`;
}
async function Ly(e, t, o) {
  const n = Kt(e, La, 32), r = ae(JSON.stringify(o)), s = ae(t);
  try {
    const i = await zi(n, r, s), a = {
      v: 2,
      nonce: q(i.nonce),
      ciphertext: q(i.ciphertext)
    };
    return JSON.stringify(a);
  } finally {
    T(n, r, s);
  }
}
async function Uy(e, t, o) {
  const n = Kt(e, La, 32), r = ae(t);
  let s;
  try {
    const i = JSON.parse(o);
    if (i.v !== 2 || typeof i.nonce != "string" || typeof i.ciphertext != "string")
      throw new Ue();
    s = await Qi(n, j(i.nonce), j(i.ciphertext), r);
    const a = JSON.parse(ho(s));
    if (!Go(a))
      throw new Ue();
    return a;
  } catch (i) {
    throw i instanceof Ue ? i : new Ue();
  } finally {
    T(n, r), s && T(s);
  }
}
async function xa(e, t, o, n) {
  const r = Ua(t, o);
  await e.set(r, await Ly(t, r, n));
}
async function $a(e, t, o) {
  const n = Ua(t, o), r = await e.get(n);
  if (r !== void 0)
    return Uy(t, n, r);
  const s = Dy(t, o), i = await e.get(s);
  if (i === void 0)
    return null;
  try {
    const a = JSON.parse(i);
    if (!Go(a))
      throw new Ue();
    return await xa(e, t, o, a), await e.delete(s), a;
  } catch (a) {
    throw a instanceof Ue ? a : new Ue();
  }
}
async function Ba(e, t, o, n) {
  if (!Go(n))
    throw new Ue();
  const r = await $a(e, t, o);
  r && Ur({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await xa(e, t, o, n);
}
async function xy(e) {
  const t = At(e.vaultPrk), o = new M(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await ot(o, e.event, {
      dTag: Ta(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), T(t);
  }
  return n.success && await Ba(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const Gs = 500;
async function $y(e) {
  const t = At(e.vaultPrk), o = P(t), n = new M(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [Y], authors: [o], limit: Gs }, e.timeoutMs);
  } finally {
    n.closeAll(), T(t);
  }
  const s = r.outcomes.some((c) => c.events.length >= Gs), i = /* @__PURE__ */ new Map();
  for (const c of r.outcomes.flatMap((d) => d.events)) {
    if (!C(c) || c.pubkey !== o)
      continue;
    const d = Na($e(c, "d") ?? "");
    if (d === null)
      continue;
    const y = i.get(d);
    (!y || Ur(c, y) > 0) && i.set(d, c);
  }
  const a = /* @__PURE__ */ new Map(), l = [];
  for (const [c, d] of i) {
    const y = await $a(e.store, e.vaultPrk, c);
    if (y !== null && Ur(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      l.push(c);
      continue;
    }
    a.set(c, d), await Ba(e.store, e.vaultPrk, c, {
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
class By {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = _y(this.connectionVaultRoot), this.vaultPublicKey = Aa(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = Sy(this.connectionVaultRoot, t), T(t);
  }
  /** Closes the sudo window and wipes the personal-tier key material. */
  endSudo() {
    this.personalPrk && T(this.personalPrk), this.personalPrk = null;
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
    this.endSudo(), T(this.vaultPrk, this.connectionVaultRoot), this.destroyed = !0;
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
      schema: Ca,
      connection_id: Py(),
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
    }, r = await Rr({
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
    }, i = await Rr({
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
    const n = o ?? Math.floor(Date.now() / 1e3), r = Ty(t.record, n), s = await Rr({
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
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : Ry(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return qi({
      privateKey: At(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: Y,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return xy({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return $y({ vaultPrk: this.vaultPrk, ...t });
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
const Fy = "bitlogin", Ft = "kv", ht = "device-keys", Gy = 2;
function qy() {
  return new Promise((e, t) => {
    const o = indexedDB.open(Fy, Gy);
    o.onupgradeneeded = () => {
      const n = o.result;
      n.objectStoreNames.contains(Ft) || n.createObjectStore(Ft), n.objectStoreNames.contains(ht) || n.createObjectStore(ht);
    }, o.onsuccess = () => e(o.result), o.onerror = () => t(o.error);
  });
}
class Vy {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const t = qy().then(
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
    return this.read(Ft, t);
  }
  async set(t, o) {
    return this.write(Ft, (n) => n.put(o, t));
  }
  async delete(t) {
    return this.write(Ft, (o) => o.delete(t));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const o = await this.read(ht, t);
    if (o) return o;
    const n = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(ht, (r) => r.add(n, t)), n;
    } catch {
      const r = await this.read(ht, t);
      if (r) return r;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    return this.write(ht, (o) => o.delete(t));
  }
}
const ir = "bitlogin:session-public:v1";
function Fa(e) {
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
async function Wy(e, t) {
  try {
    const o = {
      pubkey: t.pubkey,
      npub: t.npub,
      ...t.name ? { name: t.name } : {}
    };
    await e.set(ir, JSON.stringify(o));
  } catch {
  }
}
async function Ct(e) {
  try {
    await e.delete(ir);
  } catch {
  }
}
const jy = "bitlogin:here:v1:", Ga = (e) => jy + e, Jy = "bitlogin:session:v1";
async function Hy(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get(Ga(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(Jy) === void 0 ? !1 : Fa(await e.get(ir))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const zy = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Qy(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((o) => Array.isArray(o?.proofs) && o.proofs.length > 0)) throw new Error(zy);
  return { keep: t, destroy: [] };
}
function Yy(e) {
  let t = 0;
  for (const o of e) for (const n of Array.isArray(o?.proofs) ? o.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function Xy(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const cn = "bitlogin:session:v1", qo = "bitlogin:session-device-key:v1";
function qa(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Va(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", Dt(e), "AES-GCM", !1, [t]);
}
async function _n(e, t = cn) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return qa(n) ? "locked" : Wa(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function fn(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function hn(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function Dt(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function Wa(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Wr(e, t, o, n = cn) {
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
    const s = await e.getOrCreateDeviceKey(qo), i = crypto.getRandomValues(new Uint8Array(12)), a = new TextEncoder().encode(JSON.stringify(r)), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, a), c = {
      v: 2,
      iv: fn(i),
      ciphertext: fn(new Uint8Array(l))
    };
    if (!o) {
      await e.set(n, JSON.stringify(c));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await Va(o, "encrypt"), new TextEncoder().encode(JSON.stringify(c))), f = { v: 3, iv: fn(d), ciphertext: fn(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function ja(e, t, o = cn, n) {
  let r;
  try {
    r = await e.get(o);
  } catch (s) {
    return n?.(qs(s)), null;
  }
  if (!r) return null;
  try {
    let s = JSON.parse(r);
    if (qa(s)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Dt(hn(s.iv)) }, await Va(t, "decrypt"), Dt(hn(s.ciphertext)));
      s = JSON.parse(new TextDecoder().decode(c));
    }
    if (!Wa(s) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const i = await e.getOrCreateDeviceKey(qo), a = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: Dt(hn(s.iv)) },
      i,
      Dt(hn(s.ciphertext))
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
    return n?.(qs(s)), null;
  }
}
function qs(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const Zy = "bitlogin:kept-session:v1:", re = (e) => Zy + e;
async function _e(e, t = cn) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function Vs(e) {
  try {
    await e.delete(cn), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(qo);
  } catch {
  }
}
const ef = 27300, St = {
  /** The longest address a picture, or a banner, may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function Ws(e) {
  if (typeof e != "string" || e.length > St.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= St.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const tf = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function nf(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const o of e.slice(0, St.aboutChars * 8).normalize("NFC")) t += tf(o.codePointAt(0)) ? " " : o;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, St.aboutChars).join("").trim();
}
function Be(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, o = zt(t.name), n = Ws(t.picture), r = Ws(t.banner), s = nf(t.about);
  return !o && !n && !r && !s ? null : { ...o ? { name: o } : {}, ...n ? { picture: n } : {}, ...r ? { banner: r } : {}, ...s ? { about: s } : {} };
}
function rf(e, t) {
  if (!C(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > St.contentChars) return null;
  let o;
  try {
    o = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o)) return null;
  const n = o;
  return Be({ name: zt(n.display_name) || zt(n.displayName) || n.name, picture: n.picture, banner: n.banner, about: n.about });
}
function js(e, t) {
  let o = null;
  for (const n of e)
    !C(n) || n.kind !== 0 || n.pubkey !== t || o && n.created_at <= o.at || (o = { at: n.created_at, profile: rf(n, t) });
  return o?.profile ?? null;
}
const of = /^[0-9a-f]{64}$/u;
function sf(e) {
  const t = On(e.site);
  if (!t || typeof e.session != "string" || !of.test(e.session) || e.session === e.identity) return null;
  const o = Math.floor(e.nowSeconds), n = Be(e.profile) ?? {}, r = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(o + St.passSec)]
  ];
  return n.name && r.push(["name", n.name]), n.picture && r.push(["picture", n.picture]), n.banner && !e.guest && r.push(["banner", n.banner]), n.about && r.push(["about", n.about]), { kind: ef, created_at: o, tags: r, content: "" };
}
const jr = "bitlogin:kept-accounts:v1", Bn = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, af = /^[0-9a-f]{64}$/u;
function Vo(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !af.test(t.pubkey)) return null;
  const o = Be({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = Ut(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function cf(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, Bn.accounts * 2)) {
    const s = Vo(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, Bn.accounts);
}
function lf(e, t, o, n = {}) {
  const r = e.find((a) => a.pubkey === t), s = Vo({
    pubkey: t,
    at: o,
    name: zt(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const i = [s, ...e.filter((a) => a.pubkey !== t)];
  return { list: i.slice(0, Bn.accounts), dropped: i.slice(Bn.accounts).map((a) => a.pubkey) };
}
function uf(e, t, o) {
  return e.map((n) => n.pubkey === t ? Vo({ ...n, name: zt(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const Sn = (e, t) => e.filter((o) => o.pubkey !== t);
async function he(e) {
  try {
    return cf(await e.get(jr));
  } catch {
    return [];
  }
}
async function Ze(e, t) {
  try {
    t.length === 0 ? await e.delete(jr) : await e.set(jr, JSON.stringify(t));
  } catch {
  }
}
const Wo = "bitlogin:lock:v1", df = "bitlogin/lock/device/v1", yf = ae("bitlogin:lock:device-wrap:v1"), ge = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: 900
}, gt = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
};
function Ja(e) {
  if (typeof e != "string") return null;
  const t = e.normalize("NFKC"), o = [...t].length;
  return o >= ge.pinMin && o <= ge.pinMax ? ae(t) : null;
}
async function Ha(e, t) {
  const o = Q(12), n = await crypto.subtle.importKey("raw", gt(e), "AES-GCM", !1, ["encrypt"]), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: gt(o) }, n, gt(t));
  return { iv: q(o), wrapped: q(new Uint8Array(r)) };
}
async function za(e, t) {
  try {
    const o = await crypto.subtle.importKey("raw", gt(e), "AES-GCM", !1, ["decrypt"]), n = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: gt(j(t.iv)) }, o, gt(j(t.wrapped))));
    return n.length === 32 ? n : null;
  } catch {
    return null;
  }
}
const Qa = (e) => Kt(tr(yf, e), df, 32), Js = (e) => !!e && typeof e == "object" && typeof e.iv == "string" && typeof e.wrapped == "string";
async function Fe(e) {
  let t;
  try {
    t = await e.get(Wo);
  } catch {
    return null;
  }
  if (!t) return null;
  try {
    const o = JSON.parse(t);
    return o.v !== 1 || typeof o.tries != "number" || !Number.isInteger(o.tries) || o.tries < 0 || !Js(o.pin) || typeof o.pin.salt != "string" || o.device !== void 0 && (!Js(o.device) || typeof o.device.credentialId != "string") ? null : { v: 1, tries: o.tries, pin: o.pin, ...o.device ? { device: o.device } : {} };
  } catch {
    return null;
  }
}
const Xt = (e, t) => e.set(Wo, JSON.stringify(t));
async function Gt(e) {
  try {
    await e.delete(Wo);
  } catch {
  }
}
async function ff(e, t, o) {
  const n = Ja(t);
  if (!n) throw new Error(`A PIN is ${ge.pinMin} to ${ge.pinMax} characters.`);
  const r = o ? o.slice() : Q(32), s = Q(16), i = await ki(n, s);
  try {
    const a = o ? await Fe(e) : null;
    await Xt(e, { v: 1, tries: 0, pin: { salt: q(s), ...await Ha(i, r) }, ...a?.device ? { device: a.device } : {} });
  } finally {
    i.fill(0), n.fill(0);
  }
  return r;
}
async function hf(e, t, o, n) {
  const r = await Fe(e);
  if (!r) throw new Error("The lock is not on.");
  if (n.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(o)) throw new Error("That is not a device unlock.");
  const s = Qa(n);
  try {
    await Xt(e, { ...r, device: { credentialId: o, ...await Ha(s, t) } });
  } finally {
    s.fill(0);
  }
}
async function pf(e) {
  const t = await Fe(e);
  t?.device && await Xt(e, { v: 1, tries: t.tries, pin: t.pin });
}
async function Ya(e, t) {
  const o = await Fe(e);
  if (!o) return { ok: !1, left: 0, removed: !0 };
  const n = o.tries + 1;
  await Xt(e, { ...o, tries: n });
  const r = await t(o);
  return r ? (await Xt(e, { ...o, tries: 0 }), { ok: !0, lockKey: r }) : n >= ge.tries ? (await Gt(e), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: ge.tries - n, removed: !1 };
}
function wf(e, t) {
  return Ya(e, async (o) => {
    const n = Ja(t);
    if (!n) return null;
    const r = await ki(n, j(o.pin.salt));
    try {
      return await za(r, o.pin);
    } finally {
      r.fill(0), n.fill(0);
    }
  });
}
function gf(e, t) {
  return Ya(e, async (o) => {
    if (!o.device || t.length !== 32) return null;
    const n = Qa(t);
    try {
      return await za(n, o.device);
    } finally {
      n.fill(0);
    }
  });
}
const pt = "bitlogin:signer-grant:v1:", Xa = "bitlogin:signer-grant-device-key:v1", ee = {
  /**
   * A remembered grant's end: none, held as a date far ahead (2026-12-04, the owner: a site stays allowed until the
   * user takes it back). A grant that lets a site read private messages, or a headset's own key (Way 2), keeps the
   * end it was given.
   */
  openUntil: ds.openUntil,
  /** A grant that lets a site read private messages: seven days from Allow (the owner, 2026-11-20). */
  messagesSec: ds.messagesSec,
  /** What a site BitLogin knew was kept for before 2026-12-04, read only to date a grant kept then with no `at`. */
  oldKeepSec: 720 * 3600,
  /** The same for a site it did not know. */
  oldUnknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, Tr = (e) => e.at ?? e.until - ((U(e.site) ? Qe(e.site) : Ri(e.site) !== null) ? ee.oldKeepSec : ee.oldUnknownKeepSec), Jr = (e, t) => t?.includes("messages") ? Math.floor(e) + ee.messagesSec : ee.openUntil, vf = /^[0-9a-f]{64}$/u;
function Ae(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const jo = (e) => U(e) || Ae(e), Hs = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), zs = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Qs = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, mf = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function Oe(e, t, o) {
  const n = jo(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || U(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), Jr(o, !t.permissions && !U(n) ? de(t.more) : []));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const i = await e.getOrCreateDeviceKey(Xa), a = JSON.stringify({
      site: n,
      key: mf(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...Be(t.profile) ? { profile: Be(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? Mn.public.hourly : ee.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !U(n) && de(t.more).length ? { more: de(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!U(n) && U(t.memberOf) ? { memberOf: U(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...ne(t.relays).length ? { relays: ne(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-ee.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-Mn.sensitive.hourly) } : {}
    }), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, i, new TextEncoder().encode(a)), c = { v: 1, iv: Hs(s), ciphertext: Hs(new Uint8Array(l)) };
    return await e.set(pt + n, JSON.stringify(c)), !0;
  } catch {
    return !1;
  }
}
const Ys = "bitlogin:signer-grants-open-since:v1";
async function bf(e, t) {
  const o = await e.get(Ys), n = Number(o);
  if (o !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(Ys, String(r)), r;
}
async function Ne(e, t, o) {
  const n = jo(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await bf(e, o), s = await e.get(pt + n);
    if (!s) return null;
    const i = JSON.parse(s);
    if (i.v !== 1 || typeof i.iv != "string" || typeof i.ciphertext != "string") return null;
    const a = await e.getOrCreateDeviceKey(Xa), l = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Qs(zs(i.iv)) }, a, Qs(zs(i.ciphertext))), c = JSON.parse(new TextDecoder().decode(l)), d = (S) => typeof S == "number" && Number.isFinite(S) && S > 0 ? Math.floor(S) : void 0, y = Be(c.profile), f = c.permissions === void 0 ? void 0 : mo(c.permissions);
    if (f === null || f && (U(n) || !bo(n, f)))
      return await e.delete(pt + n), null;
    const h = (S, N) => Array.isArray(S) ? S.filter((D) => typeof D == "number" && Number.isFinite(D)).slice(-N) : [];
    if (c.site !== n || typeof c.key != "string" || !vf.test(c.key) || typeof c.until != "number") return null;
    const v = !f && !U(n) && de(c.more).includes("messages") || c.deviceGrant !== void 0;
    if (!(v ? c.until > o : c.until >= ee.openUntil || c.until > r) || c.until > ee.openUntil)
      return await e.delete(pt + n), null;
    const g = v ? c.until : ee.openUntil, k = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (S) => Number.parseInt(S, 16));
    let _;
    if (c.deviceGrant !== void 0) {
      if (!du(c.deviceGrant, P(k), n, o))
        return k.fill(0), await e.delete(pt + n), null;
      _ = c.deviceGrant;
    }
    const b = {
      site: n,
      ..._ ? { deviceGrant: _ } : {},
      ...c.vr === !0 && !_ && c.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (S) => Number.parseInt(S, 16)),
      until: g,
      ...typeof c.name == "string" && c.name ? { name: c.name.slice(0, 48) } : {},
      ...y ? { profile: y } : {},
      signed: h(c.signed, f ? Mn.public.hourly : ee.signedKept),
      ...h(c.signedPass, ee.passKept).length ? { signedPass: h(c.signedPass, ee.passKept) } : {},
      ...!f && !U(n) && de(c.more).length ? { more: de(c.more) } : {},
      ...d(c.at) ? { at: d(c.at) } : {},
      ...!U(n) && U(c.memberOf) ? { memberOf: U(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...ne(c.relays).length ? { relays: ne(c.relays) } : {},
      ...d(c.checkedAt) ? { checkedAt: d(c.checkedAt) } : {},
      ...d(c.seenAt) ? { seenAt: d(c.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: h(c.signedSensitive, Mn.sensitive.hourly) } : {}
    };
    return g !== c.until && await Oe(e, b, o), b;
  } catch {
    return null;
  }
}
function kf(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: de(e.more) } : {} }];
}
function Ef(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function Ot(e, t) {
  const o = jo(t);
  if (o)
    try {
      await e.delete(pt + o);
    } catch {
    }
}
const Za = "bitlogin:signer-handoff:v1", _f = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), Sf = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], Pf = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], Kf = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...Sf, ...Pf]);
function Af(e, t, o) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && "addOrder" in n != "removeOrder" in n : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && o(n.peerPublicKey) : !0;
}
const Xs = /* @__PURE__ */ new Set([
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
  // Remembering a site, so the user is not asked on every page load (signerGrant.ts).
  "signerKeep",
  "signerRestore",
  "signerTouch",
  "signerForget"
]), Hr = /^[0-9a-f]{64}$/;
function Rf(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function Tf(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const ec = /^[0-9a-f]{32}$/u;
function Zs(e, t, o, n, r = {}) {
  if (!Hr.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = Ae(n.site), h = mo(n.permissions);
    if (!f || !h || !bo(f, h)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: h };
  }
  const i = r.site === void 0 ? "" : Ae(r.site);
  if (r.site !== void 0 && (!i || s && s.site !== i)) throw new Error("The hand-off names no usable site.");
  const a = Be(r.profile), l = !!i && r.visitOnly !== !0 && r.remember === !0, c = r.family === void 0 ? "" : U(r.family);
  if (r.family !== void 0 && (!c || s && !Qe(c) || !l || !Ee(i, c))) throw new Error("That is not a family this site may be allowed as.");
  const d = de(r.more);
  if (r.more !== void 0 && (d.length === 0 || !i || s || c)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !i || !$i(i, c || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !xi(r.deviceGrant, { device: P(e), site: i, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new z(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: Za, key: Rf(e), ...s ? { app: s } : {}, ...i ? { site: i } : {}, ...a ? { profile: a } : {}, ...l ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...ne(r.relays).length ? { relays: ne(r.relays) } : {}, ...c ? { family: c } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && ec.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function tc(e, t) {
  if (!e || !Hr.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const o = new z(t.slice());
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
  if (r.v !== 1 || r.purpose !== Za || typeof r.key != "string" || !Hr.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = Tf(r.key);
  try {
    P(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const i = r.site === void 0 ? null : Ae(r.site);
  if (i === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const a = Be(r.profile), l = r.remember === !0 && !!i, c = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = ne(r.relays), y = r.family === void 0 ? null : U(r.family);
  if (y === "" || y && (r.app !== void 0 && !Qe(y) || !l || !Ee(i, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = de(r.more);
  if (r.more !== void 0 && (f.length === 0 || !i || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const h = typeof r.device == "string" && ec.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const g = i ? xi(r.deviceGrant, { device: P(s), site: i, now: Date.now() / 1e3 }) : null;
    if (!g?.ok || r.app !== void 0 || g.origin !== (y || i))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    h.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !i || !$i(i, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    h.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: i, profile: a, remember: l, at: c, relays: d, family: y, more: f, ...h };
  const p = r.app, v = p && typeof p == "object" ? Ae(p.site) : "", m = p && typeof p == "object" ? mo(p.permissions) : null;
  if (!v || !m || !bo(v, m) || i && i !== v)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: v, permissions: m }, site: v, profile: a, remember: l, at: c, relays: d, family: y, more: [], ...h };
}
const Nf = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", Cf = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function Of(e, t) {
  const o = Cf(t);
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${Nf}`;
}
function Mf(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, i = { ...s, id: ol(s) }, a = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(i)) }), l = new z(le());
  try {
    const c = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return l.signEvent({ kind: 1059, created_at: r - c, tags: [["p", n]], content: l.nip44Encrypt(n, JSON.stringify(a)) });
  } finally {
    l.destroy?.();
  }
}
const nc = 38e3, rc = "38172", If = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], Df = 8;
function Lf(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== nc || !s.tags.some((i) => i[0] === "k" && i[1] === rc)))
      for (const i of s.tags) {
        if (i[0] !== "u" || i[2] !== void 0 && i[2] !== "cashu") continue;
        const a = vt(i[1]);
        if (!a || !a.startsWith("https://") || If.includes(a)) continue;
        const l = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !l.has(a) && l.size >= Df || (l.add(a), r.set(s.pubkey, l), (n.get(a) ?? n.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey));
      }
  return [...n].map(([s, i]) => ({ mint: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.mint.localeCompare(i.mint)).slice(0, o);
}
const zr = 30078, Qr = "bitlogin-receipt:", Fn = 300, Gn = "bitlogin:receipts:v1:";
function Jo(e, t) {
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
    via: On(o?.via) || ""
  };
}
async function Ho(e, t) {
  const o = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (i) => {
    try {
      const a = await e.get(i);
      return a ? JSON.parse(t.nip44Decrypt(o, a)) : null;
    } catch {
      return null;
    }
  }, s = await r(Gn + o);
  for (const i of Array.isArray(s?.ids) ? s.ids.slice(0, Fn) : []) {
    if (typeof i != "string") continue;
    const a = await r(`${Gn}${o}:${i}`), l = Jo(a, o);
    l && l.event.id === i && n.set(i, { ...l, saved: a?.saved === !0 });
  }
  return n;
}
async function zo(e, t, o, n) {
  const r = t.getPublicKey(), s = (i) => t.nip44Encrypt(r, JSON.stringify(i));
  for (const i of n) {
    const a = o.get(i);
    a && await e.set(`${Gn}${r}:${i}`, s(a));
  }
  await e.set(Gn + r, s({ ids: [...o.keys()] }));
}
const qn = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function oc(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = Math.floor(e.now ?? Date.now() / 1e3), a = [];
  for (const [l, c] of t) {
    if (c.saved) continue;
    const d = o.signEvent({ kind: zr, created_at: i, tags: [["d", Qr + l]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: c.event, title: c.title, via: c.via })) });
    oe(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (c.saved = !0, a.push(l));
  }
  a.length && await zo(n, o, t, a);
}
async function Uf(e) {
  return qn(await Ho(e.store, e.signer), !0);
}
async function xf(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Ho(o, t), i = await n.queryQuorum({ kinds: [zr], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return qn(s, !0);
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const c of i.outcomes.flatMap((d) => d.events)) {
    if (c.kind !== zr || c.pubkey !== r || !C(c)) continue;
    const d = c.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(Qr)) continue;
    let y;
    try {
      y = Jo(JSON.parse(t.nip44Decrypt(r, c.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(Qr.length) || (a.add(y.event.id), !(s.has(y.event.id) || s.size >= Fn) && (s.set(y.event.id, { ...y, saved: !0 }), l.push(y.event.id)));
  }
  for (const [c, d] of s)
    a.has(c) !== d.saved && (d.saved = a.has(c), l.push(c));
  return await zo(o, t, s, l), await oc(e, s), qn(s, !1);
}
async function $f(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, Fn).map((l) => Jo(l, r)) : [];
  if (s.length === 0 || s.some((l) => !l)) throw new Error("That is not a receipt of this account's.");
  const i = await Ho(n, o), a = [];
  for (const l of s)
    if (!i.has(l.event.id)) {
      if (i.size >= Fn) throw new Error("This account keeps as many receipts as it can.");
      i.set(l.event.id, { ...l, saved: !1 }), a.push(l.event.id);
    }
  return await zo(n, o, i, a), await oc(e, i).catch(() => {
  }), qn(i, !1);
}
function sc(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = Ni(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = On(t.service);
  return n ? { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: On(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const ic = (e) => Array.isArray(e) ? e.map(sc).filter((t) => !!t).slice(-20) : [], Yr = 30078, Xr = "bitlogin-pay-settings", ac = "bitlogin:pay-settings:v1:";
async function cc({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(ac + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: ko(r.limitSats), orders: ic(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const Vn = ({ signer: e, store: t }, o) => t.set(ac + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function lc(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: Yr, created_at: Math.floor(t.at), tags: [["d", Xr]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return oe(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function Bf(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await cc(e);
  const s = await o.queryQuorum({ kinds: [Yr], authors: [n], "#d": [Xr], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const i = s.outcomes.flatMap((l) => l.events).filter((l) => l.kind === Yr && l.pubkey === n && l.tags.some((c) => c[0] === "d" && c[1] === Xr) && C(l)).sort((l, c) => c.created_at - l.created_at)[0];
    let a = null;
    try {
      const l = i ? JSON.parse(t.nip44Decrypt(n, i.content)) : null;
      l && (a = { limitSats: ko(l.limitSats), orders: ic(l.orders), at: typeof l.at == "number" ? l.at : i.created_at, saved: !0 });
    } catch {
      a = null;
    }
    a && (!r || a.at > r.at) ? (r = a, await Vn(e, r)) : r && (!r.saved || !a) && (r.saved = await lc(e, r), await Vn(e, r));
  }
  return { limitSats: r?.limitSats ?? Ti.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function Ff(e, t) {
  const o = t ?? {}, n = await cc(e), r = { limitSats: n?.limitSats ?? Ti.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (ko(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = sc({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((i) => !(i.listing === s.listing && i.service === s.service)), s].slice(-20);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await Vn(e, r), r.saved = await lc(e, r).catch(() => !1), r.saved && await Vn(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const Gf = { enough: 2, graceMs: 700 };
function qf(e, t, o = Gf) {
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
const Zr = 30078, eo = "bitlogin-drive:", Lt = 10063, Vf = 24242, qt = "bitlogin:drive:v1:", Wf = { autoPaySats: 0, at: 0, saved: !0 }, Qo = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function Yo(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...Wf } }, r = async (a) => {
    try {
      const l = await e.get(a);
      return l ? JSON.parse(t.nip44Decrypt(o, l)) : null;
    } catch {
      return null;
    }
  }, s = await r(qt + o);
  if (!s) return n;
  for (const a of Array.isArray(s.folders) ? s.folders.slice(0, So.folders + 1) : []) {
    if (typeof a != "string") continue;
    const l = await r(`${qt}${o}:${a}`), c = _o(l?.folder);
    c && n.folders.set(c.id, { folder: c, saved: l?.saved === !0 });
  }
  for (const a of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(a) && typeof a[0] == "string" && typeof a[1] == "number" && n.removed.set(a[0], a[1]);
  const i = s.settings;
  return n.settings = { ...Qo(i), at: typeof i?.at == "number" ? i.at : 0, saved: i?.saved !== !1 }, n;
}
async function Xo(e, t, o, n, r = []) {
  const s = t.getPublicKey(), i = (a) => t.nip44Encrypt(s, JSON.stringify(a));
  for (const a of n) {
    const l = o.folders.get(a);
    l && await e.set(`${qt}${s}:${a}`, i(l));
  }
  for (const a of r) await e.delete(`${qt}${s}:${a}`).catch(() => {
  });
  await e.set(qt + s, i({ folders: [...o.folders.keys()], removed: [...o.removed], settings: o.settings }));
}
const Nr = (e, t) => oe(e) >= Math.min(2, t);
function Cr(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: Zr, created_at: Math.floor(n), tags: [["d", eo + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const Wn = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function uc(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, i = [];
  for (const [a, l] of t.folders)
    l.saved || !Nr(await r.publishAll(Cr(o, a, { v: 1, folder: l.folder }, Math.max(s, l.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (l.saved = !0, i.push(a));
  for (const [a, l] of [...t.removed])
    Nr(await r.publishAll(Cr(o, a, { v: 1, deleted: !0, at: l }, Math.max(s, l)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(a);
  t.settings.saved || Nr(await r.publishAll(Cr(o, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(s, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await Xo(n, o, t, i);
}
async function jf(e) {
  return Wn(await Yo(e.store, e.signer), !0);
}
async function Jf(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Yo(o, t), i = await n.queryQuorum({ kinds: [Zr], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return Wn(s, !0);
  const a = /* @__PURE__ */ new Map();
  for (const d of i.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== Zr || d.pubkey !== r || !C(d)) continue;
    const y = d.tags.find((h) => h[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith(eo)) continue;
    const f = y.slice(eo.length);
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
      (s.settings.saved || v > s.settings.at) && (s.settings = { ...Qo(f.settings), at: v, saved: !0 });
      continue;
    }
    const h = s.folders.get(d);
    if (f.deleted === !0) {
      const v = typeof f.at == "number" ? f.at : y.created_at;
      h && (h.saved || h.folder.at <= v) && (s.folders.delete(d), c.push(d)), s.removed.delete(d);
      continue;
    }
    const p = _o(f.folder);
    !p || p.id !== d || s.removed.has(d) || h && !h.saved && h.folder.at >= p.at || h && h.saved && h.folder.at >= p.at || (s.folders.set(d, { folder: p, saved: !0 }), l.push(d));
  }
  for (const [d, y] of s.folders) a.has(d) || (y.saved = !1);
  return await Xo(o, t, s, l, c), await uc(e, s), Wn(s, !1);
}
async function Hf(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(_o);
  if (s.some((c) => !c)) throw new Error("That is not a folder this drive can keep.");
  const i = await Yo(n, o), a = [], l = [];
  for (const c of s)
    i.folders.set(c.id, { folder: c, saved: !1 }), i.removed.delete(c.id), a.push(c.id);
  for (const c of t.remove ?? [])
    typeof c != "string" || !/^[0-9a-f]{16}$/u.test(c) || (i.folders.delete(c), i.removed.set(c, Math.floor(r)), l.push(c));
  if (i.folders.size > So.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (i.settings = { ...Qo(t.settings), at: Math.floor(r), saved: !1 }), await Xo(n, o, i, a, l), await uc(e, i), Wn(i, !1);
}
function zf(e, t, o = Date.now() / 1e3) {
  const n = Po(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const i = e.signEvent({
    kind: Vf,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), a = new TextEncoder().encode(JSON.stringify(i));
  let l = "";
  for (const c of a) l += String.fromCharCode(c);
  return btoa(l).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const dc = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => Po(t[1])).filter(Boolean))];
function Qf(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === Lt && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const i of dc(s).filter((a) => a.startsWith("https://")).slice(0, 6)) (r.get(i) ?? r.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey);
  return [...r].map(([s, i]) => ({ server: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.server.localeCompare(i.server)).slice(0, o);
}
const Yf = "bitlogin/ecash-seed/v1", Xf = "nut13";
function ei(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return Kt(tr(nr(Yf), e), Xf, 64);
}
const to = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), yc = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, Zo = 2 ** 31 - 1, ti = Cu;
function es(e, t) {
  return typeof ti == "function" ? ti(e, t) : (o) => ({ secret: Tu(e, t, o), blindingFactor: Ru(e, t, o) });
}
function ts(e, t) {
  const o = e(t), n = new TextEncoder().encode(to(o.secret)), { r, B_: s } = Nu(n, BigInt(`0x${to(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const fc = (e) => {
  if (typeof e != "string" || !yc.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function Zf(e, t, o, n) {
  const r = fc(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(o) || o < 1 || o + n > Zo) throw new Error("That counter is out of range.");
  const s = es(e, r), i = [];
  for (let a = o; a < o + n; a++)
    try {
      i.push({ counter: a, id: r, B_: ts(s, a).B_ });
    } catch {
    }
  return i;
}
const ni = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function ns(e, t) {
  const o = t?.keys;
  if (!o || typeof o != "object" || Object.keys(o).length === 0 || Object.keys(o).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? Ts(o, { versionByte: 0 }) : Ts(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function eh(e, t, o, n) {
  const r = fc(t), s = ns(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const i = n.map((c) => c?.counter);
  if (new Set(i).size !== i.length) throw new Error("Each counter is finished once.");
  const a = es(e, r), l = { id: r, keys: s };
  return n.map((c) => {
    if (!Number.isSafeInteger(c?.counter) || c.counter < 1 || c.counter >= Zo || !Number.isSafeInteger(c.amount) || c.amount < 1 || typeof c.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(c.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = ts(a, c.counter);
    if (!(typeof c.dleq?.e == "string" && typeof c.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!Ku({ e: ni(c.dleq.e), s: ni(c.dleq.s) }, Sr(y.B_), Sr(c.C_), Sr(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new Au({ amount: Rs.from(c.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: Rs.from(c.amount), C_: c.C_ }, l);
  });
}
function hc(e, t, o, n) {
  if (typeof t != "string" || !yc.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((a) => Number.isSafeInteger(a) && a > 0 && a <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > Zo) throw new Error("That counter is out of range.");
  const r = [], s = es(e, t);
  let i = n;
  for (const a of o)
    for (; ; ) {
      const l = i++;
      try {
        const c = ts(s, l);
        r.push({ amount: a, id: t, B_: c.B_, blindingFactor: c.r.toString(16).padStart(64, "0"), secret: to(c.secret), counter: l });
        break;
      } catch (c) {
        if (i - n > o.length * 2) throw c;
      }
    }
  return { outputs: r, next: i };
}
const ar = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, st = (e) => {
  if (typeof e != "string" || !ar.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, cr = (e, t) => `bitlogin:ecash-lane:v1:${e}:${st(t)}`, th = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, pc = (e) => `bitlogin:ecash-counters:v1:${e}`, Zt = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, wc = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", lr = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(wc), { code: "no-seed-here" })), rs = (e) => `bitlogin:ecash-seed:${e}`;
async function ur(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function Rt(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function ln(e, t) {
  return Oi(await ur(e, cr(e.signer.getPublicKey(), t)));
}
const un = (e) => {
  if (!e.lock) throw Object.assign(new Error(wc), { code: "no-seed-here" });
};
async function nh(e, t) {
  return un(e), ln(e, t);
}
async function rh(e, t, o, n) {
  un(e);
  const r = e.seed();
  try {
    return Zf(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function oh(e, t, o, n) {
  un(e);
  const r = st(t);
  await is(e, r, o);
  const s = e.seed();
  try {
    return eh(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const gc = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), vc = (e) => `bitlogin:ecash-keypins:v1:${e}`, no = /^[0-9a-f]{64}$/u, mc = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(nr(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function dr(e) {
  const t = await ur(e, vc(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!ar.test(n)) continue;
    typeof r == "string" && no.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && no.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const os = (e, t) => Rt(e, vc(e.signer.getPublicKey()), t), sh = "These aren't the keys this mint's keyset was first used with here.", ri = /* @__PURE__ */ new Map();
function ss(e, t) {
  const o = e.signer.getPublicKey(), n = Zt();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (ri.get(o) ?? Promise.resolve()).then(t, t);
  return ri.set(o, r.catch(() => {
  })), r;
}
async function is(e, t, o) {
  ns(t, o);
  const n = mc(o);
  return ss(e, async () => {
    const r = await dr(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(sh), { code: "pin-mismatch" });
    r[t] || await os(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function ih(e, t, o) {
  const n = st(t);
  ns(n, o);
  const r = { hash: mc(o), at: Math.floor(Date.now() / 1e3) };
  return ss(e, async () => {
    const s = await dr(e), i = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await os(e, { ...s, [n]: { hash: r.hash, at: i } }), { hash: r.hash, at: i };
  });
}
function ah(e, t) {
  return ss(e, async () => {
    const o = await dr(e), n = t.filter((r) => ar.test(r.keysetId) && no.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await os(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function ch(e, t, o) {
  const n = cr(e.signer.getPublicKey(), t), r = Oi(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await ln(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await Rt(e, n, r), await as(e, t, r), r);
}
async function bc(e) {
  const t = await ur(e, pc(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!ar.test(n) || !r || typeof r != "object"))
      for (const [s, i] of Object.entries(r)) Ci(Number(s)) && Number.isSafeInteger(i) && ((o[n] ??= {})[s] = i);
  return o;
}
const oi = /* @__PURE__ */ new Map();
async function as(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const a = await bc(e), l = a[t] ??= {};
    (l[String(o.lane)] ?? 0) >= o.next || (l[String(o.lane)] = o.next, await Rt(e, pc(n), a));
  }, s = Zt();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const i = (oi.get(n) ?? Promise.resolve()).then(r, r);
  return oi.set(n, i.catch(() => {
  })), i;
}
function lh(e, t, o) {
  const n = st(t);
  return Ci(o) ? lr(e, rs(n), async () => {
    const r = await ln(e, n);
    if (r) return r;
    const s = { lane: o, next: al(o) };
    return await Rt(e, cr(e.signer.getPublicKey(), n), s), await as(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function uh(e, t, o, n) {
  un(e);
  const r = st(t);
  return await is(e, r, n), lr(e, rs(r), async () => {
    const s = await ln(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const i = e.seed();
    let a;
    try {
      a = hc(i, r, o, s.next);
    } finally {
      i.fill(0);
    }
    if (a.next - 1 > Mi(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const l = { lane: s.lane, next: a.next };
    return await Rt(e, cr(e.signer.getPublicKey(), r), l), await as(e, r, l), { outputs: a.outputs.map(gc), from: s.next, next: a.next };
  });
}
function dh(e, t, o) {
  const n = st(t);
  return Number.isSafeInteger(o) ? lr(e, rs(n), async () => {
    const r = await ln(e, n);
    return !r || o <= r.next ? r : ch(e, n, { lane: r.lane, next: Math.min(o, Mi(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function yh(e, t, o) {
  un(e);
  const n = st(t);
  return await is(e, n, o), lr(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = th(e.signer.getPublicKey(), n), s = await ur(e, r), i = Number.isSafeInteger(s?.next) && s.next >= ys ? s.next : ys;
    if (i > cl) throw new Error("Every trial counter of this keyset has been used.");
    const a = e.seed();
    let l;
    try {
      l = hc(a, n, [1], i);
    } finally {
      a.fill(0);
    }
    return await Rt(e, r, { next: l.next }), gc(l.outputs[0]);
  });
}
const si = /* @__PURE__ */ new Map();
function Re(e, t) {
  const o = e.getPublicKey(), n = Zt();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (si.get(o) ?? Promise.resolve()).then(t, t);
  return si.set(o, r.catch(() => {
  })), r;
}
const kc = "bitlogin:ecash:v1:", en = (e) => e.startsWith("local:"), Ec = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`;
async function se(e, t) {
  const o = t.getPublicKey();
  try {
    const n = await e.get(kc + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? Eo(r.wallet) : null, i = [];
    for (const a of Array.isArray(r.tokens) ? r.tokens : []) {
      const l = a, c = Ii(l.proofs);
      typeof l.event == "string" && l.event.length <= 80 && vt(l.mint) && c?.length && i.push({ event: l.event, mint: vt(l.mint), proofs: c });
    }
    return { wallet: s, tokens: i, ...Number.isSafeInteger(r.walletAt) ? { walletAt: r.walletAt } : {}, ...r.walletUnsent === !0 ? { walletUnsent: !0 } : {} };
  } catch {
    return { wallet: null, tokens: [] };
  }
}
async function Ge(e, t, o) {
  const n = t.getPublicKey();
  await e.set(kc + n, t.nip44Encrypt(n, JSON.stringify({ wallet: o.wallet ? Di(o.wallet) : null, tokens: o.tokens, ...o.walletAt ? { walletAt: o.walletAt } : {}, ...o.walletUnsent ? { walletUnsent: !0 } : {} })));
}
const jn = (e, t) => oe(e) >= Math.min(2, t);
function _c(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: yt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, pl(t)) });
}
function fh(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const qe = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: fh(e.tokens),
  offline: t,
  unsaved: e.tokens.some((o) => en(o.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function tn(e) {
  return Object.entries(await dr(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function yr(e) {
  const t = await bc(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function Sc(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function nn(e, t, o = [], n = []) {
  const r = yl(e.trials, ...t.map((y) => y?.trials)), s = fl(e.counters, ...t.map((y) => y?.counters), o), i = hl(n, e.pins, ...t.map((y) => y?.pins)), { trials: a, counters: l, pins: c, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...i.length ? { pins: i } : {} };
}
async function hh(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = await yr(e), a = await se(n, o);
  if (!a.wallet || Sc(a.wallet, nn(a.wallet, [], i, await tn(e)))) return null;
  const c = ((await r.queryQuorum({ kinds: [Qt], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((p) => p.events).filter((p) => p.kind === Qt && p.pubkey === s && C(p)).sort((p, v) => v.created_at - p.created_at || p.id.localeCompare(v.id))[0];
  let d = null;
  try {
    d = c ? Eo(o.nip44Decrypt(s, c.content)) : null;
  } catch {
    d = null;
  }
  const y = await tn(e), f = await Re(o, async () => {
    const p = await se(n, o);
    if (!p.wallet) return null;
    const v = !!d && !!c && c.created_at >= (p.walletAt ?? 0), m = nn(v ? d : p.wallet, [p.wallet, d], i, y), g = hr(t, Math.max(p.walletAt ?? 0, c?.created_at ?? 0));
    return await Ge(n, o, { ...p, wallet: m, walletAt: g, walletUnsent: !0 }), { wallet: m, at: g };
  });
  if (!f) return null;
  const h = await fr(e, f.wallet, f.at);
  return Re(o, async () => {
    const p = await se(n, o);
    return h && p.walletAt === f.at && (delete p.walletUnsent, await Ge(n, o, p)), p;
  });
}
async function fr(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: Qt, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, Di(t)) });
  return jn(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function ph(e) {
  return qe(await se(e.store, e.signer), !0);
}
async function wh(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await se(o, t), [i, a, l] = await Promise.all([
    n.queryQuorum({ kinds: [Qt], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [yt], authors: [r], limit: Ye.tokens }, 6e3),
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(yt)], limit: Ye.tokens }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!a || !i || !l || a.respondedCount === 0) return qe(s, !0);
  const c = (E, K) => E.filter((F) => F.kind === K && F.pubkey === r && C(F)), d = (E) => {
    try {
      return t.nip44Decrypt(r, E.content);
    } catch {
      return null;
    }
  }, y = c(i.outcomes.flatMap((E) => E.events), Qt).sort((E, K) => K.created_at - E.created_at || E.id.localeCompare(K.id))[0], f = y && Eo(d(y) ?? "") || null, p = !!s.wallet && (!y || (s.walletAt ?? 0) > y.created_at) ? s.wallet : f ?? s.wallet;
  f?.pins?.length && await ah(e, f.pins).catch(() => {
  });
  const v = p ? nn(p, [f, s.wallet], await yr(e), await tn(e)) : null, m = a.outcomes.flatMap((E) => E.events), g = new Set(m.map((E) => E?.id).filter((E) => typeof E == "string")), k = l.outcomes.flatMap((E) => E.events).filter((E) => Array.isArray(E?.tags) && E.tags.some((K) => K[0] === "e" && typeof K[1] == "string" && g.has(K[1]))), _ = new Set(c(k, 5).flatMap((E) => E.tags.filter((K) => K[0] === "e" && typeof K[1] == "string").map((K) => K[1]))), b = /* @__PURE__ */ new Map();
  for (const E of c(m.filter((K) => !_.has(K.id)), yt)) b.set(E.id, E);
  const S = [...b.values()].flatMap((E) => {
    const K = ll(d(E) ?? "");
    return K ? [{ event: E.id, created_at: E.created_at, ...K }] : [];
  }), N = ul(S, _), D = new Set(N.map((E) => E.event)), I = new Set(N.flatMap((E) => E.proofs.map((K) => K.secret))), x = new Set(S.flatMap((E) => E.del)), V = new Map(S.map((E) => [E.event, E.proofs.map((K) => K.secret)])), W = (E) => a.outcomes.every((K) => {
    const F = new Set(K.events.map((H) => H.id));
    if (!F.has(E)) return !0;
    const Te = new Set([...F].filter((H) => H !== E && D.has(H)).flatMap((H) => V.get(H) ?? []));
    return (V.get(E) ?? []).every((H) => Te.has(H));
  }), ve = S.filter((E) => !D.has(E.event) && !_.has(E.event) && !x.has(E.event) && E.proofs.length > 0 && E.proofs.every((K) => I.has(K.secret)) && W(E.event));
  if (ve.length) {
    const E = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...ve.map((K) => ["e", K.event]), ["k", String(yt)]], content: "" });
    await n.publishAll(E, 6e3).catch(() => []);
  }
  const J = new Set(N.flatMap((E) => E.proofs.map((K) => K.secret)));
  let it = Math.max(y?.created_at ?? 0, s.walletAt ?? 0) || void 0, Tt = !1;
  if (v && !Sc(f, v)) {
    const E = hr(e.now ?? Date.now() / 1e3, it);
    await fr(e, v, E) ? it = E : Tt = !0;
  }
  const ye = { wallet: v, tokens: [...N], ...it ? { walletAt: it } : {}, ...Tt ? { walletUnsent: Tt } : {} }, Uc = new Set(S.flatMap((E) => E.del));
  for (const E of s.tokens.filter((K) => !en(K.event))) {
    if (b.has(E.event) || _.has(E.event) || Uc.has(E.event)) continue;
    const K = E.proofs.filter((F) => !J.has(F.secret));
    if (K.length !== 0) {
      for (const F of K) J.add(F.secret);
      ye.tokens.push({ event: E.event, mint: E.mint, proofs: K });
    }
  }
  const wr = /* @__PURE__ */ new Map();
  for (const E of s.tokens.filter((K) => en(K.event))) {
    const K = E.proofs.filter((F) => !J.has(F.secret));
    for (const F of K) J.add(F.secret);
    K.length && wr.set(E.mint, [...wr.get(E.mint) ?? [], ...K]);
  }
  const gr = [];
  for (const [E, K] of wr) for (let F = 0; F < K.length; F += Ye.proofsWritten) gr.push({ mint: E, proofs: K.slice(F, F + Ye.proofsWritten) });
  const xc = e.now ?? Date.now() / 1e3, ls = gr.map((E) => _c(t, E, xc)), $c = await Promise.all(ls.map(async (E) => jn(await n.publishAll(E, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [E, K] of gr.entries()) ye.tokens.push({ event: $c[E] ? ls[E].id : Ec(), ...K });
  const Bc = await Re(t, async () => {
    const E = await se(o, t), K = new Set(s.tokens.map((Te) => Te.event)), F = new Set(ye.tokens.flatMap((Te) => Te.proofs.map((H) => H.secret)));
    for (const Te of E.tokens.filter((H) => !K.has(H.event))) {
      const H = Te.proofs.filter((vr) => !F.has(vr.secret));
      H.length && ye.tokens.push({ ...Te, proofs: H });
      for (const vr of H) F.add(vr.secret);
    }
    return await Ge(o, t, ye), ye;
  });
  return qe(Bc, !1);
}
const hr = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function Pc(e, t) {
  return Re(e.signer, async () => {
    const o = await se(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await Ge(e.store, e.signer, n), n;
  });
}
async function gh(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(vt).filter(Boolean))];
  if (r.length === 0 || r.length > Ye.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await yr(e), i = await tn(e), { wallet: a, at: l } = await Re(o, async () => {
    const d = await se(n, o), y = (d.wallet?.trials ?? []).filter((p) => r.includes(p.mint)), f = nn({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, i), h = hr(e.now ?? Date.now() / 1e3, d.walletAt);
    return await Ge(n, o, { ...d, wallet: f, walletAt: h, walletUnsent: !0 }), { wallet: f, at: h };
  });
  if (!await fr(e, a, l)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return qe(await Pc(e, l), !1);
}
async function Kc(e, t, o) {
  const { signer: n, store: r, relays: s } = e, i = e.now ?? Date.now() / 1e3, a = new Set(t.destroy.filter((b) => typeof b == "string" && b.length <= 80)), l = t.keep.map((b) => ({ mint: vt(b.mint), proofs: Ii(b.proofs, 5e3) }));
  if (l.some((b) => !b.mint || !b.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const c = await Re(n, async () => {
    const b = await se(r, n);
    {
      const I = /* @__PURE__ */ new Set();
      for (const x of b.tokens.filter((V) => !a.has(V.event))) {
        en(x.event) && x.proofs.length && x.proofs.every((V) => I.has(V.secret)) && a.add(x.event);
        for (const V of x.proofs) I.add(V.secret);
      }
    }
    const S = new Set(b.tokens.filter((I) => !a.has(I.event)).flatMap((I) => I.proofs.map((x) => x.secret))), N = l.flatMap((I) => {
      const x = [], V = I.proofs.filter((W) => !S.has(W.secret));
      for (let W = 0; W < V.length; W += Ye.proofsWritten) x.push({ event: Ec(), mint: I.mint, proofs: V.slice(W, W + Ye.proofsWritten) });
      return x;
    }), D = { wallet: b.wallet, tokens: [...b.tokens.filter((I) => !a.has(I.event)), ...N], ...b.walletAt ? { walletAt: b.walletAt } : {}, ...b.walletUnsent ? { walletUnsent: !0 } : {} };
    return await Ge(r, n, D), { added: N, next: D };
  }), { added: d } = c;
  o?.(qe(c.next, !1));
  const y = [...a].filter((b) => !en(b)), f = d.map((b, S) => _c(n, { mint: b.mint, proofs: b.proofs, ...y.length && S === 0 ? { del: y } : {} }, i)), h = n.getPublicKey(), p = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: In, created_at: Math.floor(i), tags: [], content: n.nip44Encrypt(h, dl({ ...t.history, created: f.map((b) => b.id), destroyed: y })) }) : null, [v, m] = await Promise.all([
    Promise.all(f.map(async (b) => jn(await s.publishAll(b, 6e3).catch(() => []), s.relayUrls.length))),
    p ? s.publishAll(p, 6e3).then((b) => jn(b, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), g = await Re(n, async () => {
    const b = await se(r, n), S = new Map(d.flatMap((N, D) => v[D] ? [[N.event, f[D].id]] : []));
    for (const N of b.tokens) S.has(N.event) && (N.event = S.get(N.event));
    return await Ge(r, n, b), b;
  }), k = v.every(Boolean);
  if (p && m && !k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [["e", p.id], ["k", String(In)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  if (y.length && k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [...y.map((S) => ["e", S]), ["k", String(yt)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  const _ = await hh(e, i);
  return qe(_ ? { ...g, wallet: _.wallet, ..._.walletAt ? { walletAt: _.walletAt } : {}, walletUnsent: !!_.walletUnsent } : g, !1);
}
async function vh(e, t) {
  const { signer: o, store: n } = e, r = t, s = vt(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const i = r.keysetId, a = r.outcome, l = await yr(e), c = await tn(e), { wallet: d, at: y } = await Re(o, async () => {
    const f = await se(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const h = hr(e.now ?? Date.now() / 1e3, f.walletAt), p = nn({ ...f.wallet, trials: wl(f.wallet.trials, { mint: s, keysetId: i, outcome: a, at: h }) }, [], l, c);
    return await Ge(n, o, { ...f, wallet: p, walletAt: h, walletUnsent: !0 }), { wallet: p, at: h };
  });
  return await fr(e, d, y) ? qe(await Pc(e, y), !1) : qe(await Re(o, () => se(n, o)), !1);
}
const cs = "bitlogin:signer-guest:v1:", pr = "bitlogin:signer-grant-device-key:v1", Jn = (e) => btoa(String.fromCharCode(...e)), Hn = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), zn = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function Ac(e) {
  const t = await or(e);
  try {
    return er(t);
  } finally {
    T(t);
  }
}
async function ze(e, t) {
  const o = U(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(cs + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(pr), i = await crypto.subtle.decrypt({ name: "AES-GCM", iv: zn(Hn(r.iv)) }, s, zn(Hn(r.ciphertext))), a = JSON.parse(new TextDecoder().decode(i));
    return a.family !== o || typeof a.phrase != "string" ? null : { key: await Ac(a.phrase), phrase: a.phrase };
  } catch {
    return null;
  }
}
async function mh(e, t) {
  const o = U(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await ze(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const r = na(Si()), s = await e.getOrCreateDeviceKey(pr), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(cs + o, JSON.stringify({ v: 1, iv: Jn(i), ciphertext: Jn(new Uint8Array(a)) }));
  const l = await ze(e, o);
  if (!l) throw new Error("The guest could not be kept here.");
  return l;
}
async function ii(e, t) {
  const o = U(t);
  o && await e.delete(cs + o);
}
const Qn = "bitlogin:paired-guest:v1", bh = 1200;
async function kh(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await Ac(t);
  let r;
  try {
    r = P(n);
  } finally {
    T(n);
  }
  const s = await e.getOrCreateDeviceKey(pr), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(Qn, JSON.stringify({ v: 1, iv: Jn(i), ciphertext: Jn(new Uint8Array(a)) })), r;
}
async function Eh(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(Qn);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(pr), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: zn(Hn(n.iv)) }, r, zn(Hn(n.ciphertext))), i = JSON.parse(new TextDecoder().decode(s));
    return typeof i.phrase != "string" || typeof i.at != "number" || t - i.at > bh || t < i.at - 60 ? (await e.delete(Qn), null) : i.phrase;
  } catch {
    return null;
  }
}
async function _h(e) {
  await e.delete(Qn);
}
async function Rc(e, t, o) {
  const n = Du(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...Cn(t), ...Cn(o)])));
  return Array.from(await Vc(n, r, Uu), (s) => s.toString(16).padStart(2, "0")).join("");
}
const te = () => Math.floor(Date.now() / 1e3);
async function ro(e, t, o) {
  const n = /* @__PURE__ */ new Set(), r = [], s = [];
  return await Promise.all(
    e.map(async (i) => {
      try {
        const a = new sn(i);
        r.push(a), s.push(
          await a.subscribeLive(t, (l) => {
            n.has(l.id) || (n.add(l.id), o(l));
          })
        );
      } catch {
      }
    })
  ), () => {
    for (const i of s) i.close();
    for (const i of r) i.close();
  };
}
const Tc = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= te();
};
async function ai(e) {
  const t = le(), o = P(t), n = new z(t.slice()), r = Br(e.code) || Mu(), s = Iu(), i = await Rc(r, s, o), a = Fi(r, s, o), l = te() + Math.min(e.ttlSec ?? Fr, Fr), c = new M([...e.relayUrls]);
  let d = "waiting", y, f, h, p = null, v = () => {
  }, m = null, g = null;
  const k = (b) => {
    d === "paired" || d === "ended" || d === "expired" || (d = b, m && clearInterval(m), g && clearTimeout(g), v(), c.closeAll(), n.destroy?.(), T(t));
  }, _ = () => {
    if (d !== "waiting" && d !== "found") return;
    const b = n.signEvent({
      kind: wt,
      created_at: te(),
      tags: [[Lu, i], ["nswp:origin", e.site], ["expiration", String(l)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: a, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {} })
    });
    c.publishAll(b, 4e3).catch(() => []);
  };
  return v = await ro(e.relayUrls, { kinds: [wt], "#p": [o], since: te() - 10 }, (b) => {
    if (d !== "waiting" && d !== "found" && d !== "picked" || Tc(b)) return;
    let S = null;
    try {
      const D = JSON.parse(b.content);
      typeof D.senderPublicKey == "string" && typeof D.payload == "string" && (S = D);
    } catch {
      S = null;
    }
    if (S) {
      if (d !== (e.create ? "picked" : "found") || b.pubkey !== p) return;
      if (e.to) {
        h = S, k("paired");
        return;
      }
      try {
        f = tc(S, t);
      } catch {
        return;
      }
      k("paired");
      return;
    }
    let N;
    try {
      N = JSON.parse(n.nip44Decrypt(b.pubkey, b.content));
    } catch {
      return;
    }
    if (d === "waiting" && Number.isSafeInteger(N.found) && N.found >= 10 && N.found <= 99) {
      if (Br(N.code) !== r) return;
      p = b.pubkey, y = e.create ? Bi() : N.found, d = "found";
      return;
    }
    if (e.create && d === "found" && b.pubkey === p && N.pick !== void 0) {
      if (N.pick !== y) return k("ended");
      d = "picked", g && clearTimeout(g), g = setTimeout(() => k("expired"), xu * 1e3);
      return;
    }
    N.end === !0 && b.pubkey === p && k("ended");
  }), _(), m = setInterval(_, e.republishMs ?? 2e3), g = setTimeout(() => k("expired"), Math.max(0, l - te()) * 1e3), {
    code: r,
    expires: l,
    state: () => ({ status: d, ...y !== void 0 ? { number: y } : {}, ...f ? { opened: f } : {}, ...h ? { sealed: h } : {}, ...d === "picked" && p ? { phone: p } : {} }),
    async send(b) {
      if (d !== "picked" || !p) throw new Error("No phone typed this headset's number.");
      const S = n.signEvent({ kind: wt, created_at: te(), tags: [["p", p], ["expiration", String(te() + Gi)]], content: b });
      await c.publishAll(S, 6e3);
    },
    cancel: () => k("ended")
  };
}
function Sh(e) {
  const t = new z(le()), o = /* @__PURE__ */ new Map(), n = async (r, s) => {
    const i = new M([...e.relayUrls]);
    try {
      const a = t.signEvent({ kind: wt, created_at: te(), tags: [["p", r.key], ["e", r.id], ["expiration", String(te() + Gi)]], content: s });
      await i.publishAll(a, 6e3);
    } finally {
      i.closeAll();
    }
  };
  return {
    async find(r, { waitMs: s = 6e3, settleMs: i = 2e3 } = {}) {
      const a = Br(r);
      if (!a) return [];
      const l = /* @__PURE__ */ new Map();
      await new Promise((d) => {
        let y = null, f = () => {
        };
        const h = () => {
          f(), d();
        }, p = setTimeout(h, s);
        ro(e.relayUrls, { kinds: [wt], since: te() - Fr }, (v) => {
          const m = $u(v, te());
          if (!m || m.hint !== Fi(a, m.salt, m.key)) return;
          const g = l.get(m.key);
          (!g || g.at <= m.at) && l.set(m.key, m), y || (y = setTimeout(() => {
            clearTimeout(p), h();
          }, i));
        }).then((v) => f = v);
      });
      const c = [];
      for (const d of [...l.values()].sort((y, f) => f.at - y.at).slice(0, Ou))
        await Rc(a, d.salt, d.key) === d.hash && (o.set(d.key, a), c.push(d));
      return c;
    },
    async found(r) {
      const s = o.get(r.key);
      if (!s) throw new Error("That headset wasn't found by its code here.");
      const i = Bi();
      return await n(r, t.nip44Encrypt(r.key, JSON.stringify({ found: i, code: s }))), i;
    },
    async end(r) {
      await n(r, t.nip44Encrypt(r.key, JSON.stringify({ end: !0 })));
    },
    async answer(r, s) {
      await n(r, JSON.stringify(s));
    },
    async pick(r, s, { waitMs: i = 25e3 } = {}) {
      const a = t.getPublicKey();
      return new Promise((l) => {
        let c = () => {
        }, d = !1;
        const y = (h) => {
          d || (d = !0, clearTimeout(f), c(), l(h));
        }, f = setTimeout(() => y(null), i);
        ro(e.relayUrls, { kinds: [wt], "#p": [a], since: te() - 10 }, (h) => {
          if (!(h.pubkey !== r.key || Tc(h)))
            try {
              const p = JSON.parse(h.content).phrase;
              if (!p || typeof p.senderPublicKey != "string" || typeof p.payload != "string") return;
              const v = JSON.parse(t.nip44Decrypt(p.senderPublicKey, p.payload));
              typeof v.phrase == "string" && y(v.phrase);
            } catch {
            }
        }).then((h) => {
          if (c = h, d) return h();
          n(r, t.nip44Encrypt(r.key, JSON.stringify({ pick: s }))).catch(() => y(null));
        });
      });
    }
  };
}
const ci = (e) => e.then(
  () => {
  },
  () => {
  }
);
class Ph {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, o) {
    if (t === null) {
      const i = Promise.all([this.alone, ...this.lanes.values()]).then(o, o);
      return this.alone = ci(i), this.lanes.clear(), i;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(o, o);
    return this.lanes.set(t, ci(r)), r;
  }
}
const Kh = 3 * 6e4;
class Ah {
  constructor(t, o = Date.now, n = (r, s) => new sn(r, { connectTimeoutMs: s })) {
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
    return o === void 0 ? !1 : this.now() - o < Kh ? !0 : (this.failedAt.delete(t), !1);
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
function Rh(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const Th = 24 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = Su(globalThis.fetch.bind(globalThis), Z()));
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
let je = null, be = null, li = Eu, pn = Pu, ce = null, L = null, R = [...Vi], $ = [...Wi];
const w = new Vy();
w.onClosedUnder = () => Dh();
let oo = !1, so = !1;
function ui(e) {
  oo || (R = e.vaultRelays), so || ($ = e.discoveryRelays);
}
const Nh = 1500, Nc = new Ph(), Ch = {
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
  // Asks relays which mints people recommend, and writes nothing: a line of its own, so it holds up no wallet work.
  ecashMints: "mints",
  driveLoad: "drive",
  driveSave: "drive",
  blossomServers: "drive",
  blossomSetServers: "drive",
  blossomAuth: "drive",
  receiptsLoad: "receipts",
  receiptsKeep: "receipts",
  paySettingsLoad: "paySettings",
  paySettingsSave: "paySettings",
  // Reads the account's profile and relay list, and keeps them only if the session is still the one that asked.
  loadProfile: "profile",
  profileContent: "profile"
};
let O = null, Or = Date.now();
const Oh = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), Cc = "bitlogin:taken-back:v1:";
async function Mh(e) {
  try {
    const t = await w.get(Cc + e);
    return (t ? Ui(JSON.parse(t)) : null) ?? $r;
  } catch {
    return $r;
  }
}
function di(e, t) {
  try {
    return Ui(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function dt() {
  X(), O && T(O), O = null;
}
let Vt = !1, Wt = null;
async function wn() {
  u.signerOnly && u.site && await w.set(Ga(u.site), "1").catch(() => {
  });
}
let Pn = "";
function Pe() {
  return Wt !== null && u.signer === Wt;
}
const Ih = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Dh() {
  Vt || (Vt = !0, Lh().finally(() => Vt = !1));
}
async function Lh() {
  if (!u.signer || !u.everydayPrivateKey || Pe()) return;
  const e = u.signer, t = e.getPublicKey();
  let o = null;
  for (let n = 0; n < 4 && o === null; n++)
    n && await new Promise((r) => setTimeout(r, 400 * n)), o = await Hy(w, { pubkey: t, signerOnly: u.signerOnly, site: u.site, keptSlot: re(t) });
  o !== !1 || u.signer !== e || !u.everydayPrivateKey || (Wt = e, Pn = t, xh(u.everydayPrivateKey.slice(), [...u.relays]), self.postMessage({ notify: "signed-out", why: "storage-cleared" }), Nc.run(null, async () => {
    u.signer === e && dt();
  }).catch(() => {
  }).finally(() => {
    Wt === e && (Wt = null);
  }));
}
async function Uh(e) {
  const t = we, o = Qy(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...R])].slice(0, 16), r = An(n);
  try {
    const s = await Kc({ signer: t.signer, store: new Fo(), relays: r }, o);
    if (s.unsaved) throw new Error(Xy(Yy(o.keep)));
    return { ...s, mints: [...new Set(s.tokens.map((i) => i.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function yi() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const Oc = 60 * 6e4;
let Mc = Oc, we = null;
function xh(e, t) {
  fi(), we = { signer: new z(e), relays: t, timer: setTimeout(fi, Mc) };
}
function fi() {
  we && (clearTimeout(we.timer), we.signer.destroy(), we = null);
}
async function ct() {
  const e = await Fe(w);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !O && (await _n(w) === "locked" || (await he(w)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, ge.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function A() {
  if (Pe()) throw new Error(Ih);
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function fe() {
  const e = A();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const io = "bitlogin:world-counts:v1:", $h = "bitlogin:follows-seen:v1:", Bh = "bitlogin:bag-kept:v1:", Fh = "bitlogin:bag-day:v1:", ao = /* @__PURE__ */ new Map();
async function ke(e, t, o, n = !0) {
  const r = `${io}${e}:${t}`;
  let s = ao.get(r);
  if (!s)
    try {
      const c = n ? JSON.parse(await w.get(r) ?? "[]") : [];
      s = Array.isArray(c) ? c.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-o.hourly) : [];
    } catch {
      s = [];
    }
  const i = Wl(o, s), a = Date.now(), l = i.take(a);
  return ao.set(r, i.times()), l && n && await w.set(r, JSON.stringify(i.times())).catch(() => {
  }), l;
}
function Mr() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function X() {
  Kn.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function hi(e) {
  return X(), u.pendingRecovery = e, u.signer = new z(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, co(
    e.currentRecoveryPayload.connection_vault_root ? j(e.currentRecoveryPayload.connection_vault_root) : void 0
  ), {
    everydayPublicKey: e.everydayPublicKey,
    accountId: e.accountId,
    generalRelays: e.generalRelays,
    dmRelays: e.dmRelays,
    chainWarning: e.chainWarning,
    everydayKeyDerived: e.everydayKeyDerived
  };
}
function co(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && T(t);
}
async function Je() {
  if (Vt || Pe() || !u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await Fe(w);
  e && !O && (await Gt(w), await lo());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, o = e && O ? O : null;
  await Wr(w, t, o);
  const n = P(u.everydayPrivateKey);
  await Wr(w, t, o, re(n));
  const r = lf(await he(w), n, Date.now() / 1e3);
  for (const s of r.dropped) await _e(w, re(s));
  await Ze(w, r.list), await Ic();
}
async function lo() {
  for (const e of await he(w)) await _e(w, re(e.pubkey));
  await Ze(w, []);
}
async function pi(e, t) {
  const o = u.everydayPrivateKey ? P(u.everydayPrivateKey) : "";
  let n = await he(w);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await ja(w, e, re(r.pubkey));
    s ? (await Wr(w, s, t, re(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await _e(w, re(r.pubkey)), n = Sn(n, r.pubkey));
  }
  await Ze(w, n);
}
async function gn(e) {
  let t = "";
  const o = await ja(w, O, e, (n) => t = n);
  return o ? (X(), u.signer = new z(o.everydayPrivateKey), u.everydayPrivateKey = o.everydayPrivateKey, u.accountId = o.accountId, u.recoveryPublicKey = o.recoveryPublicKey, u.activeCredentialEvent = o.activeCredentialEvent, u.activeRecoveryEvent = o.activeRecoveryEvent, u.everydayKeyDerived = o.everydayKeyDerived ?? !1, u.connectionVaultRoot = o.connectionVaultRoot ?? null, u.vaultKnown = o.vaultEnabled !== void 0, await Ic(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: o.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function Ic() {
  if (!u.signer || Vt || Pe()) return;
  const e = u.signer.getPublicKey();
  await Wy(w, { pubkey: e, npub: Ut(e) });
}
function Z() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const Ir = "bitlogin:held:v1:", Dc = 3e3, wi = 2500, Kn = new Ah(Dc), G = (e) => {
  const t = new M(e, {
    connectTimeoutMs: Dc,
    connectionFor: Kn.connectionFor,
    notWaitedFor: Kn.notWaitedFor,
    heard: Kn.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = wi) => o(n, Math.min(r, wi)), t;
}, Gh = 1500, An = (e) => {
  const t = G(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, Gh), t;
}, lt = (e) => qf(e, (t) => G([t]));
function He() {
  if (!Li(Z())) throw new Error("That is done at BitLogin's own address.");
}
function Dr(e) {
  if (e === void 0) return Z();
  const t = Ae(e);
  if (!t || !Li(Z())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function uo() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new By(u.connectionVaultRoot.slice()), u.vault;
}
function Mt(e) {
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
async function Rn() {
  const e = uo(), t = await e.listConnections({ relayUrls: R, store: w });
  return {
    vault: e,
    connections: t.connections.filter((o) => o.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function Lr(e) {
  const { vault: t, connections: o } = await Rn(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let nt = null, Ke = null;
function gi(e) {
  self.postMessage({ notify: "nip46-auth-url", url: e });
}
function It() {
  if (!nt) throw new Error("No remote signer is connected.");
  return nt;
}
function vn() {
  Ke && (Ke.abort.abort(), T(Ke.clientSecretKey), Ke = null);
}
function Lc(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function vi(e, t) {
  nt && Lc(nt.client), nt = { client: e, userPubkey: t };
}
async function mn(e) {
  const { signer: t } = A();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const o = t.getPublicKey(), n = G([.../* @__PURE__ */ new Set([...u.relays, ...R])].slice(0, 12));
  let r = [];
  try {
    const l = (await n.queryQuorum({ kinds: [Ps], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events).filter((c) => c.kind === Ps && c.pubkey === o && C(c)).sort((c, d) => d.created_at - c.created_at)[0];
    r = [...new Set((l?.tags ?? []).filter((c) => c[0] === "relay").map((c) => jl(c[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = Mf(t, Of(e, u.site), Date.now() / 1e3), i = G(r);
  try {
    return (await i.publishAll(s, 6e3)).filter((a) => a.result.ok).length;
  } finally {
    i.closeAll();
  }
}
async function mi(e) {
  const { signer: t } = A(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(ue);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...$, ...R])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${ue}`);
  const r = G(n);
  let s, i = !1;
  try {
    const a = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    i = a.respondedCount > 0, s = a.outcomes.flatMap((l) => l.events).filter((l) => l.kind === e.kind && l.pubkey === o && C(l)).sort((l, c) => c.created_at - l.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!i) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${ue[0].toLowerCase()}${ue.slice(1)}`);
  if (e.kind === 0 && !bu(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${ue}`);
  if (e.kind === 10002 && !ku(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${ue}`);
}
async function qh(e, t, o = "") {
  if (u.signerOnly && !Xs.has(e) && !(u.vr && Kf.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !Xs.has(e) && !Af(e, t, (n) => ps.some((r) => r.pubkey === n) || me(Z())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !_f.has(e)) throw Object.assign(new Error(fu), { code: "from-phone" });
  switch (O && e !== "configure" && Date.now() - Or > ge.idleSec * 1e3 && dt(), Oh.has(e) || (Or = Date.now()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return ct();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (A(), await Fe(w) && !O) throw new Error("Unlock first.");
      const n = await ff(w, t.pin, O ?? void 0);
      return await pi(O, n), O && T(O), O = n, await Je(), ct();
    }
    case "lockSetDevice": {
      if (A(), !O) throw new Error("Turn the lock on first.");
      const n = t, r = j(String(n.prfOutput));
      try {
        await hf(w, O, String(n.credentialId), r);
      } finally {
        T(r);
      }
      return ct();
    }
    case "lockRemoveDevice": {
      if (A(), !O) throw new Error("Turn the lock on first.");
      return await pf(w), ct();
    }
    case "lockDisable": {
      if (A(), await Fe(w) && !O) throw new Error("Unlock first.");
      return await pi(O, null), await Gt(w), O && T(O), O = null, await Je(), ct();
    }
    case "lockNow": {
      if (!O) throw new Error("The lock is not on.");
      return dt(), ct();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = j(n.prfOutput);
        try {
          r = await gf(w, s);
        } finally {
          T(s);
        }
      } else
        r = await wf(w, n.pin);
      if (r.ok) {
        O && T(O), O = r.lockKey, Or = Date.now();
        const s = await gn();
        if (s.restored) return { ok: !0, left: ge.tries, removed: !1, ...s };
        if (await _n(w) === "none" && (await he(w)).length > 0) return { ok: !0, left: ge.tries, removed: !1, restored: !1 };
        await Gt(w), dt(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (dt(), await lo(), await Vs(w), await Ct(w)), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return je && T(je), je = le(), { recipientPublicKey: P(je) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = A(), r = le(), s = t;
      try {
        return Zs(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...u.profile ? { profile: u.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...O ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: u.relays
        });
      } finally {
        T(r);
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
      if (i && !Ee(r.site, i)) throw new Error("This hand-off was for another site.");
      u.family && !(await Ne(w, r.site, s))?.permissions && await Ot(w, r.site);
      const a = kf({ site: r.site, app: u.app, family: i, more: de(u.more) });
      let l = !0;
      for (const c of a) {
        if (u.app && i && c.site === i) {
          const d = await Ne(w, i, s);
          if (d && P(d.everydayPrivateKey) === P(n)) continue;
        }
        l = await Oe(
          w,
          {
            site: c.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && i && c.site === i ? Jr(s) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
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
      const n = t.family, r = typeof n == "string" && U(n) ? await ze(w, n) : null;
      return r ? { pubkey: P(r.key) } : {};
    }
    case "signerRestore": {
      const n = t, r = Ef(await Ne(w, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && U(n.family) && Ee(n.site, n.family) ? n.family : null, i = r ?? (s ? await Ne(w, s, Date.now() / 1e3) : null);
      if (!i || s && i.site !== s) {
        const a = n.family !== void 0 && U(n.family) && Ee(n.site, n.family) && Qe(n.family) ? n.family : null, l = a ? n.guest === !0 ? await mh(w, a).catch(() => null) : await ze(w, a) : null;
        return l ? (X(), u.signer = new z(l.key), u.everydayPrivateKey = l.key, u.signerOnly = !0, u.app = null, u.site = n.site, await wn(), u.guest = a, u.remember = !1, u.profile = null, u.relays = [], u.more = [], { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + Th, signed: [], guest: !0 }) : { restored: !1 };
      }
      return X(), u.signer = new z(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.signerOnly = !0, u.app = i.permissions ? { site: i.site, permissions: i.permissions } : null, u.site = s ? n.site : i.site, await wn(), u.family = s, u.memberOf = !s && i.memberOf ? i.memberOf : null, u.device = i.device ?? null, u.deviceGrant = i.deviceGrant ?? null, u.vr = i.vr === !0, u.profile = i.profile ?? null, u.remember = !0, u.grantAt = Tr(i), u.relays = i.relays ?? [], u.more = s ? [] : i.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...i.deviceGrant ? { deviceGrant: i.deviceGrant, identity: i.deviceGrant.pubkey } : {},
        ...i.vr ? { vr: !0 } : {},
        until: i.until,
        ...i.name ? { name: i.name } : {},
        ...i.profile ? { profile: i.profile } : {},
        signed: i.signed,
        ...i.signedPass ? { signedPass: i.signedPass } : {},
        check: Ss(Date.now() / 1e3, Tr(i), i.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...u.more.length ? { more: de(u.more) } : {},
        ...i.permissions ? { permissions: i.permissions, signedSensitive: i.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = A();
      if (!u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, s = Date.now() / 1e3, i = await Ne(w, u.family && Ee(r.site, u.family) ? u.family : r.site, s);
      return i && P(i.everydayPrivateKey) === P(n) && await Oe(
        w,
        { ...i, signed: Array.isArray(r.signed) ? r.signed : [], ...Array.isArray(r.signedPass) ? { signedPass: r.signedPass } : {}, ...i.permissions ? { signedSensitive: Array.isArray(r.signedSensitive) ? r.signedSensitive : [] } : {} },
        s
      ), {};
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await Ot(w, n);
      const r = t.family, s = r && U(r) && Ee(n, r) ? await Ne(w, r, Date.now() / 1e3) : null, i = s && u.everydayPrivateKey && P(s.everydayPrivateKey) === P(u.everydayPrivateKey), a = u.family ?? u.memberOf ?? (i ? r : null);
      a && Ee(n, a) && await Ot(w, a), await w.delete(Ir + n).catch(() => {
      });
      for (const l of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        ao.delete(`${io}${l}:${n}`), await w.delete(`${io}${l}:${n}`).catch(() => {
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
      const r = Ae(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const i = t.receipts, a = (Array.isArray(i) ? i.slice(0, _s) : []).filter((l) => !!l && typeof l == "object" && l.kind === 30078 && typeof l.content == "string" && l.content.length <= 8e3 && C(l));
        return await w.set(Ir + r, JSON.stringify({ pubkey: s, receipts: a })), {};
      }
      try {
        const i = JSON.parse(await w.get(Ir + r) ?? "null");
        return { receipts: i?.pubkey === s && Array.isArray(i.receipts) ? i.receipts.slice(0, _s) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      Ns();
      const n = t, r = Ae(n.site);
      if (!r) throw new Error("That is not a site.");
      return be?.cancel(), be = await ai({ relayUrls: R, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: be.code, expires: be.expires };
    }
    case "pairPoll": {
      if (!be) return { status: "ended" };
      const n = be.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      be = null;
      const r = n.opened;
      return X(), u.signer = new z(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, await wn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return be?.cancel(), be = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !pn) throw new Error("That isn't offered yet.");
      const r = Ae(n.site);
      if (!r) throw new Error("That is not a site.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("That is not a signer's key.");
      return ce?.cancel(), ce = await ai({ relayUrls: R, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", to: n.to, ...n.create === !0 ? { create: !0 } : {} }), { code: ce.code, expires: ce.expires };
    }
    case "headsetPoll": {
      if (!ce) return { status: "ended" };
      const n = ce.state();
      return n.status === "paired" && (ce = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // The guest's phrase, sealed by the world's signer to the phone that typed this page's number: passed on, unread.
    case "headsetSend": {
      const n = t.sealed;
      if (!ce || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await ce.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    case "guestSeal": {
      const n = t.to;
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await ze(w, u.guest);
      if (!r || P(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = le();
      try {
        const i = new z(s.slice());
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        T(s), T(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = L?.offers.get(String(n.offer ?? ""));
      if (!pn) throw new Error("That isn't offered yet.");
      if (!L || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || L.picked) throw new Error("Not the number the headset shows.");
      const s = await L.phone.pick(r, n.number);
      if (!s)
        throw L = null, new Error("Not the number the headset shows.");
      return L.picked = { offer: r.id, pubkey: await kh(w, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return ce?.cancel(), ce = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      L = { phone: Sh({ relayUrls: R }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
      const n = await L.phone.find(String(t.code ?? ""));
      for (const r of n) L.offers.set(r.id, r);
      return { offers: n };
    }
    case "pairFound":
    case "pairEnd": {
      const n = L?.offers.get(String(t.offer ?? ""));
      if (!L || !n) throw new Error("That headset isn't being paired here.");
      if (e === "pairEnd")
        return await L.phone.end(n), L = null, {};
      const r = L.numbers.get(n.id);
      if (r !== void 0) return { number: r };
      const s = await L.phone.found(n);
      return L.numbers.set(n.id, s), { number: s };
    }
    case "pairAnswer": {
      const { everydayPrivateKey: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = L?.offers.get(String(r.offer ?? ""));
      if (!L || !s) throw new Error("That headset isn't being paired here.");
      if (s.to || Ns(), s.create && (L.picked?.offer !== s.id || L.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = L.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: h } = L;
        throw L = null, await h.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !U(r.family) || !Ee(s.site, r.family) || !Qe(r.family))) throw new Error("Not that site's family.");
      const a = et(Q(16)), l = le(), c = r.vr === !0;
      if (c && !pn) throw new Error("VR way isn't offered yet.");
      const d = li && !c ? le() : null;
      let y = null;
      if (d) {
        const h = typeof r.family == "string" ? r.family : null, p = h ? Qe(h) : Ri(s.site) !== null, v = O ? 86400 : p ? _u : 7 * 86400;
        y = u.signer.signEvent(mu({ device: P(d), origin: h ?? s.site, expires: Math.floor(Date.now() / 1e3) + v, label: s.device }));
      }
      try {
        const h = Zs(d ?? n, s.to ?? s.key, l, void 0, {
          site: s.site,
          ...u.profile ? { profile: u.profile } : {},
          remember: !0,
          ...typeof r.family == "string" ? { family: r.family } : {},
          ...O ? { visitOnly: !0 } : {},
          at: Date.now() / 1e3,
          relays: u.relays,
          device: a,
          ...y ? { deviceGrant: y } : {},
          ...c ? { vr: !0 } : {}
        });
        await L.phone.answer(s, h);
      } finally {
        T(l);
      }
      L = null;
      const f = d ? P(d) : null;
      return d && T(d), { device: a, ...f ? { deviceKey: f } : {} };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await mn({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await mn({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (A(), !u.signerOnly || !u.vr || !u.site) throw new Error(ue);
      const n = Ks(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(ue);
      return await mi(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(ue);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((p) => typeof p == "string" && /^[0-9a-f]{64}$/u.test(p)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > pu) throw new Error(ue);
      const i = n.getPublicKey(), a = [.../* @__PURE__ */ new Set([...u.relays, ...R, ...$])].slice(0, 12);
      if (a.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const l = G(a);
      let c = [];
      try {
        c = (await l.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((p) => p.events);
      } finally {
        l.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = s.map((p) => c.find((v) => v.id === p && wu(v, { me: i, site: u.site, family: d })) ?? null);
      if (y.some((p) => !p)) throw new Error(`Only notes you posted through this world can be deleted from here. ${ue}`);
      const f = y.map(gu);
      if (r.dry === !0) return { lines: f };
      const h = n.signEvent(vu(y, r.reason, u.site, Date.now() / 1e3));
      return mn({ deleted: s.length }).catch(() => 0), { lines: f, event: h };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    case "vrPayments": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = G([.../* @__PURE__ */ new Set([...u.relays, ...R, ...$])].slice(0, 12));
      try {
        const i = await s.queryQuorum({ kinds: [In], authors: [r], limit: 200 }, 5e3), a = /* @__PURE__ */ new Set(), l = [];
        for (const c of i.outcomes.flatMap((d) => d.events)) {
          if (c.kind !== In || c.pubkey !== r || a.has(c.id) || !C(c)) continue;
          a.add(c.id);
          let d = null;
          try {
            d = Vl(n.nip44Decrypt(r, c.content));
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
      const n = u.family ?? u.site, r = n ? await Ne(w, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: s, ...i } = r;
        await Oe(w, i, Date.now() / 1e3);
      }
      return {};
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), i = G([.../* @__PURE__ */ new Set([...$, ...R])].slice(0, 8));
      let a;
      try {
        a = We((await i.queryQuorum({ kinds: [Ve], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        i.closeAll();
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...R])].slice(0, 16), c = G(l);
      try {
        const d = await c.queryQuorum({ kinds: [yn], authors: [s], "#d": [As], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: l.length };
        const y = d.outcomes.flatMap((m) => m.events).filter((m) => m.kind === yn && m.pubkey === s).sort((m, g) => g.created_at - m.created_at)[0], f = Math.floor(Date.now() / 1e3), h = n.signEvent({ ...yu(y ? _r(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), v = (await c.publishAll(h, 6e3)).filter((m) => m.result.ok).length;
        return { ok: v >= Math.min(2, l.length), accepted: v, of: l.length };
      } finally {
        c.closeAll();
      }
    }
    case "handoffAccept": {
      if (!je) throw new Error("No hand-off was begun here.");
      const n = je;
      je = null;
      let r;
      try {
        r = tc(t, n);
      } finally {
        T(n);
      }
      const s = u.guest, i = s ? await ze(w, s).catch(() => null) : null;
      return s && i && P(i.key) === P(r.key) && await ii(w, s), X(), u.signer = new z(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, await wn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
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
      const { signer: n } = A(), r = n.getPublicKey(), s = t.profile !== !1, i = [.../* @__PURE__ */ new Set([...$, ...R])].slice(0, 8);
      if (i.length === 0) return {};
      const a = G(i);
      try {
        const [l, c] = await Promise.all([
          s ? a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          a.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = l ? js(l.outcomes.flatMap((d) => d.events), r) : null, u.profile && !u.signerOnly && await Ze(w, uf(await he(w), r, u.profile)), u.relays = We(c.outcomes.flatMap((d) => d.events), r);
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
      const { signer: n } = A(), r = t, s = n.getPublicKey(), i = Date.now() / 1e3, a = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, l = G([.../* @__PURE__ */ new Set([...$, ...R])].slice(0, 8));
      let c;
      try {
        c = We((await l.queryQuorum({ kinds: [Ve], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        l.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...c, ...R])].slice(0, 16), y = G(d);
      try {
        const f = await y.queryQuorum({ kinds: [Er], authors: [s], "#d": [kr], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const h = ks(f.outcomes.flatMap((b) => b.events), s, i), p = h ? di(n, h.content) : null, v = await Mh(s), m = Gl(ql(p ?? $r, v, i), a, i), g = n.signEvent({
          kind: Er,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(i), (h?.created_at ?? 0) + 1),
          tags: [["d", kr]],
          content: n.nip44Encrypt(s, Es(m))
        }), k = oe(await y.publishAll(g, 6e3)), _ = k >= Math.min(2, d.length);
        return _ && await w.set(Cc + s, Es(m)).catch(() => {
        }), { ok: _, accepted: k, of: d.length };
      } finally {
        y.closeAll();
      }
    }
    // In the embedded signer, for a kept grant: ask the user's relays whether this site was taken back. Asked on
    // every load, and hourly while a page stays open. It can end the grant or leave it be, and nothing else.
    case "signerCheck": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, s = Date.now() / 1e3, i = await Ne(w, r, s);
      if (!i) return { state: "ok" };
      const a = n.getPublicKey(), l = Tr(i), c = Ss(s, l, i.checkedAt ?? 0);
      if (c === "fresh") return { state: "ok" };
      if (i.deviceGrant) {
        const g = i.deviceGrant.pubkey, k = G([.../* @__PURE__ */ new Set([...ne(i.relays), ...R])].slice(0, 12));
        let _;
        try {
          _ = await k.queryQuorum({ kinds: [yn], authors: [g], "#d": [As], limit: 2 }, 5e3);
        } finally {
          k.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const b = _.outcomes.flatMap((S) => S.events).filter((S) => _r(S, g).length || S.kind === yn).sort((S, N) => N.created_at - S.created_at)[0];
        return b && hu(_r(b, g), a, l) ? (await Ot(w, r), X(), { state: "ended" }) : _.respondedCount === 0 ? { state: c === "overdue" ? "stale" : "ok" } : (await Oe(w, { ...i, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const d = uu(a), y = async () => lu(await w.get(d).catch(() => {
      }), Date.now() / 1e3);
      let f = await y();
      for (let g = 0; f?.pending && g < 6e3; g += 300)
        await new Promise((k) => setTimeout(k, 300)), f = await y();
      if (f?.pending) return { state: c === "overdue" ? "stale" : "ok" };
      if (!f) {
        const g = [.../* @__PURE__ */ new Set([...ne(i.relays), ...R])].slice(0, 12);
        await w.set(d, JSON.stringify({ at: Math.floor(s), pending: !0 })).catch(() => {
        });
        const k = G(g);
        let _, b;
        try {
          [_, b] = await Promise.all([
            k.queryQuorum({ kinds: [Er], authors: [a], "#d": [kr], limit: 2 }, 5e3),
            k.queryQuorum({ kinds: [Ve], authors: [a], limit: 2 }, 5e3)
          ]);
        } catch (S) {
          throw await w.delete(d).catch(() => {
          }), S;
        } finally {
          k.closeAll();
        }
        f = { at: Math.floor(s), asked: g.length, answered: _.respondedCount, records: _.outcomes.flatMap((S) => S.events).slice(0, 24), lists: b.outcomes.flatMap((S) => S.events).slice(0, 24) }, await w.set(d, JSON.stringify(f)).catch(() => {
        });
      }
      if (u.signer !== n) return { state: "ok" };
      const h = ks(f.records, a, s), p = h ? di(n, h.content) : null;
      if (p && iu(p, r, l, i.device))
        return await Ot(w, r), X(), { state: "ended" };
      if (p && i.vr && au(p, r, l)) {
        u.vr = !1;
        const { vr: g, ...k } = i;
        return await Oe(w, { ...k, checkedAt: f.at }, s), { state: "vr-off" };
      }
      if (!cu({
        asked: f.asked,
        answered: f.answered,
        seenAt: i.seenAt ?? 0,
        newestAt: h ? h.created_at : null,
        readable: p !== null
      })) return { state: c === "overdue" ? "stale" : "ok" };
      const m = We(f.lists, a);
      return await Oe(
        w,
        {
          ...i,
          checkedAt: f.at,
          seenAt: Math.max(i.seenAt ?? 0, p && h ? h.created_at : 0),
          ...m.length ? { relays: m } : {}
        },
        s
      ), m.length && (u.relays = m), { state: "ok" };
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = A();
      if (!u.signerOnly || !su(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = sf({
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
      const { signer: n, everydayPrivateKey: r, site: s } = fe(), i = t, a = tt(r, n.getPublicKey());
      try {
        const l = Bl({ conversationKey: a, world: s, slot: i.slot, data: i.data, nowSeconds: Date.now() / 1e3 });
        if (!l || !await ke("save", s, Fl)) throw new Error("refused");
        return n.signEvent(l);
      } finally {
        T(a);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = fe(), i = tt(r, n.getPublicKey());
      try {
        const a = $l(i, s, t.slot);
        if (!a) throw new Error("refused");
        return { d: a };
      } finally {
        T(i);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = fe(), i = t.event;
      if (!C(i)) throw new Error("refused");
      const a = tt(r, n.getPublicKey());
      try {
        const l = xl(i, { conversationKey: a, pubkey: n.getPublicKey(), world: s });
        if (!l) throw new Error("refused");
        return l;
      } finally {
        T(a);
      }
    }
    // ---- Following from inside a world (NSWP-14; embedded/follows.ts). Only for a world the user let do this, by
    // name, in the window. The world hands over their newest follow list and one change; what is signed is that
    // list with that change and nothing else. A follow list replaces the last, so before a world's word is
    // believed this worker looks at the user's own relays itself: a world that is behind, or that says there is
    // no list where one merely couldn't be reached, is refused.
    case "worldFollow": {
      const { signer: n, site: r } = fe();
      if (!u.more.includes("follows")) throw new Error("refused");
      const s = t, i = n.getPublicKey(), a = s.list === null ? null : bs(s.list, i);
      if (s.list !== null && !a) throw new Error("refused");
      const l = $h + i;
      let c = 0;
      try {
        const v = Number(await w.get(l));
        Number.isSafeInteger(v) && v > 0 && (c = v);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...ne(u.relays), ...$, ...R])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const v = G(d);
        try {
          const m = await v.queryQuorum({ kinds: [Nt], authors: [i], limit: 2 }, 3500);
          y = m.respondedCount;
          for (const g of m.outcomes.flatMap((k) => k.events))
            g.created_at > f && bs(g, i) && (f = g.created_at);
        } catch {
        } finally {
          v.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (c = Math.max(c, f), c && await w.set(l, String(c)).catch(() => {
      }), !Ll(a, { answered: y, newestAt: f })) throw new Error("refused");
      const h = Ul({ list: a, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: i, nowSeconds: Date.now() / 1e3, seen: c });
      if (!h || !await ke("follow", r, ou)) throw new Error("refused");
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
      const { signer: n, site: r } = fe(), s = () => u.signer === n && (!!u.guest || u.more.includes("items"));
      if (!s()) throw new Error("refused");
      const i = t, a = (J) => ({ why: J }), l = Tl(i.item);
      if (!l) return a("item");
      const [, c, d] = l.split(":");
      if (!await ke("bag-look", r, tu, !1)) return a("slow");
      const y = n.getPublicKey(), f = ne(u.relays), h = [.../* @__PURE__ */ new Set([...f, ...$, ...R])].slice(0, 12);
      if (h.length === 0) return a("unread");
      const p = (Array.isArray(i.hints) ? i.hints : []).filter((J) => typeof J == "string" && J.length <= br.hintChars), v = me(Z()), m = [.../* @__PURE__ */ new Set([...ne(p, br.hints), ...v ? p.filter((J) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(J)) : []])].filter((J) => !h.includes(J)).slice(0, br.hints);
      let g = null, k = !1, _ = null;
      const b = G(h), S = m.length ? G(m) : null;
      try {
        const [J, it, Tt] = await Promise.all([
          b.queryQuorum({ kinds: [Cl], authors: [y], "#d": [Nl], limit: 2 }, 4e3),
          b.queryQuorum({ kinds: [gs], authors: [c], "#d": [d], limit: 2 }, 4e3),
          S ? S.queryQuorum({ kinds: [gs], authors: [c], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        k = Ol(J.outcomes, f), g = vs(J.outcomes.flatMap((ye) => ye.events), y), _ = Ml([...it.outcomes, ...Tt?.outcomes ?? []].flatMap((ye) => ye.events), l);
      } catch {
      } finally {
        b.closeAll(), S?.closeAll();
      }
      if (!s()) throw new Error("refused");
      if (!k) return a("unread");
      if (!_ || u.guest && nu(_)) return a("item");
      const N = Bh + y;
      let D = null;
      try {
        D = JSON.parse(await w.get(N) ?? "null");
      } catch {
      }
      const I = vs([g, D, i.bag], y);
      I && I !== Il(D, y) && await w.set(N, JSON.stringify(I)).catch(() => {
      });
      const x = Dl(I, l, Date.now() / 1e3);
      if (!x) return a("item");
      if ("had" in x) return { event: I, had: !0 };
      if ("full" in x) return a("full");
      const V = Fh + r;
      let W = ms(null, Date.now());
      try {
        W = ms(JSON.parse(await w.get(V) ?? "[]"), Date.now());
      } catch {
      }
      if (!W.ok || !await ke("bag-add", r, ru)) return a("slow");
      await w.set(V, JSON.stringify([...W.times, Date.now()])).catch(() => {
      });
      const ve = n.signEvent(x.next);
      return await w.set(N, JSON.stringify(ve)).catch(() => {
      }), { event: ve };
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = fe(), s = t, i = Rl({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await ke("score", r, eu)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = fe(), s = t, i = Al({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await ke("achieve", r, Zl)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = fe();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = t, i = Kl(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!i || !await ke("seal", r, Xl)) throw new Error("refused");
      return i;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = fe();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await ke("unwrap", r, Yl, !1)) throw new Error("refused");
      const s = Pl(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = fe();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = Sl(t.relays, Date.now() / 1e3);
      if (!s || !await ke("reach", r, Ql)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = A(), r = Mr(), s = t, i = n.getPublicKey(), a = r.permissions.sign.some((l) => El.includes(l));
      if (!_l(r.permissions, i, s.peerPublicKey) && !(a && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = A(), r = Mr(), s = t;
      if (!kl(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = A(), r = Mr(), s = t.event;
      if (!C(s)) throw new Error("refused");
      const i = bl(r.permissions, n.getPublicKey(), s), a = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const l of i)
        try {
          return { text: a ? n.nip04Decrypt(l, s.content) : n.nip44Decrypt(l, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = ad(t.uri), s = new Is({
        clientSecretKey: le(),
        pointer: r,
        onAuthUrl: gi
      });
      try {
        await s.connect();
        const i = await s.getUserPublicKey();
        return vi(s, i), vn(), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = R.slice(0, 2);
      vn();
      const s = le(), i = et(Q(16));
      return Ke = { clientSecretKey: s, relayUrls: r, secret: i, abort: new AbortController() }, { uri: cd({
        clientPubkey: P(s),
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
        ({ signerPubkey: r } = await ud({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (i) {
        throw Ke === n && vn(), i;
      }
      if (Ke !== n) throw new Error("This signer-connection attempt was superseded.");
      Ke = null;
      const s = new Is({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: gi
      });
      try {
        const i = await s.getUserPublicKey();
        return vi(s, i), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46SignEvent": {
      const n = t;
      return It().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await It().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await It().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await It().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await It().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = nt;
      return nt = null, vn(), n && Lc(n.client), {};
    }
    case "configure": {
      const n = t;
      return oo = !!n.vaultRelayUrls?.length, so = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (R = n.vaultRelayUrls), n.discoveryRelayUrls?.length && ($ = n.discoveryRelayUrls), n.deviceKeys === !0 && me(Z()) && (li = !0), n.vrWay === !0 && me(Z()) && (pn = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < Oc && me(Z()) && (Mc = n.keepOnlyMs), ui(kn(await Ji(w))), (!oo || !so) && Xu(w).then(ui, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && U(n.fromGuest) && Qe(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await ze(w, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const i = n.fromPaired === !0 && !n.importKey && !r ? await Eh(w, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !i) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const a = n.importKey ? await yy({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: R }) : await Ea({ loginName: n.loginName, password: n.password, vaultRelayUrls: R, ...s ? { recoveryPhrase: s.phrase } : i ? { recoveryPhrase: i } : {} });
      if (i && await _h(w), r) {
        const l = Date.now() / 1e3;
        await Oe(w, { site: r, everydayPrivateKey: a.everydayPrivateKey, until: Jr(l), at: Math.floor(l), signed: [] }, l), await ii(w, r);
      }
      return X(), u.signer = new z(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.credentialEvent, u.activeRecoveryEvent = a.recoveryEvent, u.everydayKeyDerived = a.everydayKeyDerived, co(a.connectionVaultRoot, a.vaultSudoKey), await Je(), {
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
      const r = _a(t.nsecOrHex), s = P(r), i = { everydayPublicKey: s, npub: Ut(s) };
      return r.fill(0), i;
    }
    case "login": {
      const n = t, r = await fy({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: R,
        store: w,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return X(), u.signer = new z(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, co(r.connectionVaultRoot, r.vaultSudoKey), await Je(), !r.rollbackWarning && !r.relayDisagreementWarning && Us({
        relayUrls: R,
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
      const n = t, r = await hy({
        phrase: n.phrase,
        vaultRelayUrls: R,
        discoveryRelayUrls: $,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return hi(r);
    }
    case "previewPhraseRebuild": {
      const r = await py({ phrase: t.phrase, vaultRelayUrls: R, discoveryRelayUrls: $ });
      return { ...r, npub: Ut(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await wy({ phrase: t.phrase, vaultRelayUrls: R, discoveryRelayUrls: $ });
      return hi(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await gy({
        recovered: u.pendingRecovery,
        newLoginName: n.newLoginName,
        newPassword: n.newPassword,
        vaultRelayUrls: R,
        store: w
      });
      return u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.refreshedRecoveryEvent, u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery = null, await Je(), {
        locatorPublicKey: r.locatorPublicKey,
        credentialEventId: r.credentialEvent.id,
        refreshedRecoveryEventId: r.refreshedRecoveryEvent.id
      };
    }
    case "changePassword": {
      const n = t, r = await vy({
        loginName: n.loginName,
        oldPassword: n.oldPassword,
        newPassword: n.newPassword,
        vaultRelayUrls: R,
        store: w,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return u.activeCredentialEvent = r.newCredentialEvent, u.recoveryPublicKey = r.recoveryPublicKey, u.activeRecoveryEvent = r.recoveryCapsuleEvent, await Je(), {
        newLocatorPublicKey: r.newLocatorPublicKey,
        newGeneration: r.newGeneration,
        tombstoneAcknowledgedCount: r.tombstoneAcknowledgedCount,
        deletionAcknowledgedCount: r.deletionAcknowledgedCount
      };
    }
    case "publishProfileAndRelayLists": {
      const n = t, { everydayPrivateKey: r } = A();
      return jd({
        everydayPrivateKey: r,
        name: n.name,
        about: n.about,
        picture: n.picture,
        generalRelays: n.generalRelays,
        dmRelays: n.dmRelays,
        discoveryRelays: $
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
          const i = Jl(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        if (u.guest) {
          const i = u.site ? Hl(r, u.site, Date.now() / 1e3) : null;
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        const s = u.vr && u.site ? Ks(r, u.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await mi(s);
          const i = n.signEvent(s);
          return mn({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), i;
        }
        if (zl(r.kind) !== "ordinary") throw new Error("refused");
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
      return { nsec: sl(n), npub: Ut(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (A(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return Wc({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: R,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Us({
        relayUrls: R,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return cy({
        relayUrls: R,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "getSessionStatus":
      return Pe() ? { unlocked: !1, signerOnly: !1 } : { unlocked: !!u.signer, everydayPublicKey: u.signer?.getPublicKey(), signerOnly: u.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession":
      return !O && await _n(w) === "locked" ? { restored: !1, locked: !0 } : gn();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "", r = Sn(await he(w), n);
      return n && await _e(w, re(n)), r.length > 0 && n ? (await Ze(w, r), X(), await _e(w), await Ct(w), {}) : (dt(), await Gt(w), await lo(), await Vs(w), await Ct(w), {});
    }
    // ---- Several accounts on one device (docs/account-switching.md) ----
    // Who is kept here, and which of them is signed in. Public keys and what their own profiles call them.
    case "accountsList": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      return { accounts: (await he(w)).map((r) => ({ ...r, active: r.pubkey === n })) };
    }
    // Switch to a kept account: its own slot is opened, on this device, with no password and no relay. With the
    // lock on and locked, it says so, and nothing changes.
    case "accountsSwitch": {
      if (u.signerOnly) throw new Error("A signer-only session cannot switch accounts.");
      const n = String(t.pubkey ?? ""), r = await he(w);
      if (!r.some((i) => i.pubkey === n)) return { restored: !1 };
      if (!O && await _n(w, re(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await gn(re(n));
      return !s.restored || s.everydayPublicKey !== n ? (X(), await _e(w, re(n)), await Ze(w, Sn(r, n)), await _e(w), await Ct(w), { restored: !1 }) : (await Je(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return X(), await _e(w), await Ct(w), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await _e(w, re(n)), await Ze(w, Sn(await he(w), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = A();
      return { token: zf(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...$, ...R])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const l = G(s);
        try {
          i = We((await l.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((c) => c.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          l.closeAll();
        }
      }
      const a = An([.../* @__PURE__ */ new Set([...i, ...R, ...e.startsWith("blossom") ? $ : []])].slice(0, 16));
      try {
        const l = { signer: n, store: w, relays: a };
        if (e === "driveLoad") return await Jf(l);
        if (e === "driveSave") return await Hf(l, t);
        const c = async () => {
          const g = await a.queryQuorum({ kinds: [Lt], authors: [r], limit: 2 }, 4e3);
          if (g.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const k = g.outcomes.flatMap((_) => _.events).filter((_) => _.kind === Lt && _.pubkey === r && C(_)).sort((_, b) => b.created_at - _.created_at)[0];
          return k ? dc(k) : [];
        };
        if (e === "blossomSetServers") {
          const g = [...new Set((t.servers ?? []).map(Po).filter(Boolean))].slice(0, So.servers);
          if (g.length === 0) throw new Error("Name at least one file server, by its https address.");
          const k = n.signEvent({ kind: Lt, created_at: Math.floor(Date.now() / 1e3), tags: g.map((_) => ["server", _]), content: "" });
          if (oe(await a.publishAll(k, 6e3)) < Math.min(2, a.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: g };
        }
        if (t.ranked !== !0) return { mine: await c(), ranked: [] };
        const d = lt(a.relayUrls), [y, f, h] = await Promise.all([
          c(),
          d.queryQuorum({ kinds: [Lt], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [Nt], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), p = h.outcomes.flatMap((g) => g.events).filter((g) => g.pubkey === r && g.kind === Nt && C(g)).sort((g, k) => k.created_at - g.created_at)[0], v = new Set((p?.tags ?? []).filter((g) => g[0] === "p" && typeof g[1] == "string").map((g) => g[1])), m = new Map(f.outcomes.flatMap((g) => g.events).filter((g) => g.pubkey !== r && C(g)).map((g) => [g.id, g]));
        return { mine: y, ranked: Qf([...m.values()], v) };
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
      A(), He();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...$, ...R])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const s = lt(r);
      try {
        const i = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), a = i.outcomes.flatMap((c) => c.events), l = a.filter((c) => c.kind === 0 && c.pubkey === n && C(c)).sort((c, d) => d.created_at - c.created_at)[0];
        return { name: js(a, n)?.name ?? "", address: l ? ml(l.content, { local: me(Z()) }) : "", answered: i.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      A(), He();
      const n = t, r = Ni(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = me(Z()), i = (Array.isArray(n.relays) ? n.relays : []).filter((c) => typeof c == "string" && c.length <= 200 && (/^wss:\/\//u.test(c) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(c))).slice(0, 6), a = [.../* @__PURE__ */ new Set([...i, ...u.relays, ...$])].slice(0, 12);
      if (a.length === 0) return { event: null, answered: !1 };
      const l = lt(a);
      try {
        const c = await l.queryQuorum({ kinds: [30078], authors: [ws(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: c.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === ws(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && C(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: c.respondedCount > 0 };
      } finally {
        l.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = A();
      He();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const i = ps.some((y) => y.endpoint === s.origin) || me(Z()) && me(s.origin);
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
      He();
      const r = t;
      if (!fs(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), i = G([.../* @__PURE__ */ new Set([...u.relays, ...R, ...$])].slice(0, 12));
      try {
        const a = await i.queryQuorum({ kinds: [30078], authors: [s], "#d": [hs(r.scope, r.subject)], limit: 4 }, 5e3), l = a.outcomes.flatMap((f) => f.events), c = hs(r.scope, r.subject), d = vl(l, { scope: r.scope, subject: r.subject, root: [s] }), y = l.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((h) => h[0] === "d" && h[1] === c) && f.created_at <= Date.now() / 1e3 + 600).sort((f, h) => h.created_at - f.created_at || (f.id < h.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = A();
      He();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, i = r.scope === "user-allow" || r.scope === "user-deny" ? gl({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!i || !fs(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(i) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = A();
      He();
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...$, ...R])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const c = lt(s);
        try {
          i = We((await c.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          c.closeAll();
        }
      }
      const a = [.../* @__PURE__ */ new Set([...i, ...R])].slice(0, 16), l = e === "receiptsLoad" || e === "receiptsKeep" ? lt(a) : An(a);
      try {
        const c = { signer: n, store: w, relays: l };
        return e === "paySettingsLoad" ? await Bf(c) : e === "paySettingsSave" ? await Ff(c, t) : e === "receiptsLoad" ? await xf(c) : await $f(c, t.receipts);
      } finally {
        l.closeAll();
      }
    }
    // The words of their newest profile note, to show what a proposed one would change. Read-only, and theirs.
    case "profileContent": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...$, ...R])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const i = G(s);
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
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...$, ...R])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const i = lt(s);
      try {
        const [a, l] = await Promise.all([
          i.queryQuorum({ kinds: [nc], "#k": [rc], limit: 500 }, 5e3),
          i.queryQuorum({ kinds: [Nt], authors: [r], limit: 2 }, 4e3)
        ]), c = l.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === Nt && C(f)).sort((f, h) => h.created_at - f.created_at)[0], d = new Set((c?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(a.outcomes.flatMap((f) => f.events).filter((f) => C(f)).map((f) => [f.id, f]));
        return { mints: Lf([...y.values()], d) };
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
      if ((!u.signer || Pe()) && we) throw yi();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: w, seed: () => ei(r), lock: Zt() }, i = t;
      return e === "ecashRepin" ? await ih(s, i.keysetId, i.keyset) : e === "ecashLaneGet" ? { state: await nh(s, i.keysetId) } : e === "ecashDraw" ? { state: await lh(s, i.keysetId, i.lane) } : e === "ecashReserve" ? await uh(s, i.keysetId, i.amounts, i.keyset) : e === "ecashForward" ? { state: await dh(s, i.keysetId, i.next) } : { output: await yh(s, i.keysetId, i.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!u.signer || Pe()) && we) throw yi();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: w, seed: () => ei(r), lock: Zt() }, i = t;
      return e === "ecashBlinded" ? { blinded: await rh(s, i.keysetId, i.from, i.count) } : { proofs: (await oh(s, i.keysetId, i.keyset, i.found)).map((a) => ({ id: a.id, amount: Number(a.amount), secret: a.secret, C: a.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (u.signer && !Pe() || we) return { keep: !0 };
      if (!u.signer && Pn && Fa(await w.get(ir).catch(() => {
      }))?.pubkey === Pn) {
        const n = await gn();
        if (n.restored && n.everydayPublicKey === Pn) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = A();
      e === "receiptsPeek" && He();
      const r = { signer: n, store: w };
      return e === "ecashPeek" ? await ph(r) : e === "drivePeek" ? await jf(r) : await Uf(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!u.signer || Pe()) && we && e === "ecashRoll") return Uh(t);
      const { signer: n } = A(), r = n.getPublicKey(), s = G([.../* @__PURE__ */ new Set([...$, ...R])].slice(0, 8)), i = s.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 }, 4e3).then((d) => We(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => s.closeAll());
      let a = u.relays;
      if (a.length === 0) a = await i;
      else {
        const d = await Promise.race([i, new Promise((y) => setTimeout(() => y([]), Nh))]);
        d.length && (a = d);
      }
      const l = [.../* @__PURE__ */ new Set([...a, ...R])].slice(0, 16), c = An(l);
      try {
        const d = { signer: n, store: w, relays: c };
        if (e === "ecashLoad") return await wh(d);
        if (e === "ecashSetMints") return await gh({ ...d, newKey: () => et(le()) }, t.mints);
        if (e === "ecashKeepTrial") return await vh(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await Kc(d, y, () => self.postMessage({ notify: "ecash-sealed", id: o }));
      } finally {
        c.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: uo().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a } = await Rn();
      return { connections: n.map(Mt), rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a };
    }
    case "vaultSaveNwc": {
      const n = t, r = Dr(n.site), s = uo(), i = Fs(n.uri), a = n.label.trim().slice(0, 120) || "Wallet connection", { record: l, event: c } = await s.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: a,
        credential: i,
        application_binding: { origin: r, app_pubkey: null }
      });
      if (!(await s.publish({
        event: c,
        connectionId: l.connection_id,
        relayUrls: R,
        store: w
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await s.decryptEvent(c);
      return Mt(y);
    }
    case "vaultFindForOrigin": {
      const n = Dr(t.site), { connections: r } = await Rn(), s = r.find(
        (i) => i.record.connection_type === "nwc" && i.record.state === "active" && i.record.application_binding.origin === n
      );
      return { connection: s ? Mt(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = Dr(n.site), { connection: s } = await Lr(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const i = s.record.application_binding.origin;
      if (i !== null && i !== r)
        throw new Error("That connection belongs to a different site.");
      const a = s.record.credential;
      return Da(a), { uri: Ny(a) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await Lr(n.connectionId), i = n.origin === null ? null : Z(), { record: a, event: l } = await r.updateConnection(s, {
        application_binding: { origin: i, app_pubkey: null }
      });
      if (!(await r.publish({
        event: l,
        connectionId: a.connection_id,
        relayUrls: R,
        store: w
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(l);
      return Mt(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: s } = await Lr(n.connectionId), { record: i, event: a } = await r.deleteConnection(s);
      if (!(await r.publish({
        event: a,
        connectionId: i.connection_id,
        relayUrls: R,
        store: w
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const c = r.buildDeletionRequest(s.event.id), d = new M(R);
        await d.publishAll(c), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = Z(), s = Fs(n.uri), { connections: i } = await Rn(), a = i.find(
        (l) => l.record.connection_type === "nwc" && Cy(l.record.credential, s)
      );
      return a ? a.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: Mt(a) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const Vh = /* @__PURE__ */ new Set([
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
  "headsetSend",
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
  if (typeof t.action != "string" || !Vh.has(t.action)) {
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
  // The peeks too: they read the browser's own sealed copy and change nothing, and they are what is on screen while
  // the queue is busy asking relays (docs/panel-speed-2026-11-23.md).
  (n.startsWith("nip46") || n === "ecashPeek" || n === "drivePeek" || n === "receiptsPeek" ? (i) => i() : (i) => Nc.run(Ch[n] ?? null, i))(() => qh(n, r, o)).then(
    (i) => {
      const a = { id: o, ok: !0, result: i };
      self.postMessage(a);
    },
    (i) => {
      self.postMessage(Rh(o, i));
    }
  );
});
