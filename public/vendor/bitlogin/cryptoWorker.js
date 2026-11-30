import { K as wc, b as vc, c as z, D as Zs, d as dn, w as R, f as gn, g as $t, h as eo, S as Gn, j as Bn, k as kt, l as Qt, B as gc, m as mc, n as qn, o as Ft, q as to, r as Vn, a as Mt, s as ei, t as bc, u as kc, v as Ec } from "./bitlogin-shared-BdhMVOH7.js";
import { x as P, y as ne, v as N, b as Xe, r as H, z as Me, A as _c, B as Pc, C as Sc, D as Kc, E as Ac, F as cr, G as Xo, q as ti, H as Rc, I as Tc, J as Nc, K as rn, i as ni, u as re, L as Cc, n as mn, p as no, j as ro, f as bn, m as Oc, c as G, d as j, M as oo, N as ri, O as oi, h as Wn, l as jn, s as Mc, a as Et, P as Ar, w as Ic, Q as se } from "./bitlogin-shared-DRleEHG1.js";
import { au as Yt, av as Ze, aw as so, ax as Rr, ay as Dc, az as It, aA as Dt, aB as Lt, aC as Ae, aD as Se, aE as si, aF as ii, aG as Gt, aH as io, an as Bt, w as kn, F as D, a5 as En, aI as de, aJ as be, G as He, H as ai, x as ao, a9 as co, I as pe, f as ht, g as lo, P as ci, c as li, aK as ui, aL as di, O as Lc, M as yi, Q as Zo, V as xc, aM as qt, aN as ze, aO as lt, aP as uo, aQ as Uc, aR as $c, aS as fi, aT as _n, aU as Fc, aV as Gc, aW as Bc, aX as qc, aY as hi, aZ as Vc, a_ as Wc, a$ as $e, b0 as Fe, b1 as St, b2 as jc, b3 as es, b4 as ts, ar as Jc, U as ns, y as Ge, s as rs, b5 as Hc, b6 as zc, b7 as Qc, b8 as Yc, b9 as Xc, ba as Zc, bb as el, bc as tl, bd as nl, be as rl, bf as os, bg as ol, bh as sl, bi as il, bj as al, bk as cl, bl as ll, bm as lr, bn as ur, bo as ss, bp as ul, bq as dl, br as Tr, bs as is, bt as yl, bu as as, bv as cs, bw as pi, a3 as fl, bx as wi, by as ls, bz as hl, ac as pl, ad as wl, aa as us, al as vl, bA as gl, bB as ml, bC as bl, bD as kl, bE as El, bF as _l, ab as Pl, bG as Sl, bH as Kl, bI as Al } from "./bitlogin-shared-C1J4SFeT.js";
import { a as Rl, c as vi, D as ds, b as on, e as Tl, r as dr, V as ie, F as Nl, i as Cl, f as Ol, g as Ml, h as Il, j as Dl, l as Ll, p as xl, m as Ul, n as $l, o as Fl } from "./bitlogin-shared-BBRo95DM.js";
import { v as gi, i as Gl, g as Bl } from "./bitlogin-shared-DGXHWB3M.js";
import { a as yo, D as fo, b as ho } from "./bitlogin-shared-Dk94j-Nc.js";
import { verifyDLEQProof as ql, pointFromHex as yr, OutputData as Vl, Amount as ys, deriveKeysetId as fs, deriveBlindingFactor as Wl, deriveSecret as jl, blindMessage as Jl, createSecretAndBlindingFactorDeriver as Hl } from "./bitlogin-shared-BooorIKj.js";
import { c as mi, n as Nr, e as zl, m as Ql, f as Yl, g as bi, h as Cr, A as ki, i as yt, j as Xl, k as Zl, l as eu, C as tu, r as nu, o as hs } from "./bitlogin-shared-CaURfl8Y.js";
function Ei(e) {
  const t = P(e.privateKey);
  return ne({
    pubkey: t,
    created_at: e.createdAt,
    kind: wc,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function ru() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const Pn = 1e3, ou = 262144;
function su(e) {
  const t = Math.min(e.limit ?? Pn, Pn);
  return Math.max(50, t * 3);
}
const iu = 2048, au = 1e4, cu = 100;
function lu(e, t) {
  if (e.size >= iu) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
class Xt {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  constructor(t, o = {}) {
    if (!Yt(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    return this.connectPromise ? this.connectPromise : (this.connectPromise = new Promise((t, o) => {
      const n = ru(), r = new n(this.url);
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
    if (t.length > ou)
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
      const c = i?.id;
      if (typeof c != "string" || a.seenIds.has(c))
        return;
      if (a.onEvent) {
        const d = Date.now();
        if (d - a.liveWindowStart >= au && (a.liveWindowStart = d, a.liveVerifies = 0), a.liveVerifies >= cu || (a.liveVerifies++, !N(i) || !ps(i, a.filter)))
          return;
        lu(a.seenIds, i.id), a.onEvent(i);
        return;
      }
      const l = Math.min(a.filter.limit ?? Pn, Pn);
      if (a.events.length >= l || a.verifyBudget <= 0 || (a.verifyBudget--, !N(i) || !ps(i, a.filter)))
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
    const o = P(this.authPrivateKey), n = ne({
      pubkey: o,
      created_at: Math.floor(Date.now() / 1e3),
      kind: vc,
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
    const n = Xe(H(8));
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
    const n = Xe(H(8));
    return new Promise((r, s) => {
      const i = [], a = (l) => {
        clearTimeout(c), this.subs.delete(n);
        try {
          this.send(["CLOSE", n]);
        } catch {
        }
        l ? s(l) : r(i);
      }, c = setTimeout(() => a(new Error("relay did not answer the subscription before the timeout")), o);
      this.subs.set(n, {
        events: i,
        seenIds: /* @__PURE__ */ new Set(),
        verifyBudget: su(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => a()
      }), this.send(["REQ", n, t]);
    });
  }
}
function ps(e, t) {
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
const ws = "Not waited for: it didn't answer a moment ago.";
class M {
  connections = /* @__PURE__ */ new Map();
  kept;
  notWaitedFor;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    });
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new Xt(n, o));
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
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: ws } }));
  }
  get relayUrls() {
    return [...this.connections.keys()];
  }
  /** Queries every configured relay and waits for a quorum of responses (or all timeouts) before returning (§16.2). */
  async queryQuorum(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), i = [...await Promise.all(n.map(async ([l, d]) => {
      try {
        const y = await d.queryOnce(t, o);
        return this.heard(l, !0), { relayUrl: l, events: y, responded: !0 };
      } catch (y) {
        return this.heard(l, !1), { relayUrl: l, events: [], responded: !1, error: y.message };
      }
    })), ...r.map(([l]) => ({ relayUrl: l, events: [], responded: !1, error: ws }))], a = i.filter((l) => l.responded).length, c = i.length;
    return {
      outcomes: i,
      quorumMet: a >= Math.ceil(c / 2),
      respondedCount: a,
      totalCount: c
    };
  }
  /** Publishes an event to every configured relay, best-effort (§15.6, §24.4). */
  async publishAll(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), s = this.sendUnwaited(r, t, o);
    return [...await Promise.all(n.map(async ([a, c]) => {
      try {
        const l = await c.publish(t, o);
        return this.heard(a, !l.message.startsWith("timeout")), { relayUrl: a, result: l };
      } catch (l) {
        return this.heard(a, !1), { relayUrl: a, result: { ok: !1, message: l.message } };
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
    return new Promise((c) => {
      const l = /* @__PURE__ */ new Map();
      let d = 0, y = null, f = !1;
      const h = () => {
        f || (f = !0, y && clearTimeout(y), c([...s.map(([p]) => l.get(p) ?? { relayUrl: p, result: { ok: !1, message: "Not waited for." } }), ...a]));
      };
      if (s.length === 0)
        return h();
      for (const [p, w] of s)
        w.publish(t, o).then((m) => (this.heard(p, !m.message.startsWith("timeout")), { relayUrl: p, result: m }), (m) => (this.heard(p, !1), { relayUrl: p, result: { ok: !1, message: m.message } })).then((m) => {
          if (!f) {
            if (l.set(p, m), m.result.ok && d++, l.size === s.length)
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
function ee(e) {
  return e.filter((t) => t.result.ok).length;
}
const Zt = null, _i = [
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
], Pi = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], uu = [], du = /^[0-9a-f]{64}$/u, yu = 64;
function fr(e) {
  return Array.isArray(e) && e.length <= yu && e.every((t) => typeof t == "string" && Yt(t)) && new Set(e).size === e.length;
}
function Jn(e, t = Zt, o = -1) {
  if (!t || !du.test(t) || /^0{64}$/u.test(t) || !N(e) || e.pubkey !== t || e.kind !== z || Me(e, "d") !== Zs)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= o || !fr(r.vaultRelays) || !fr(r.discoveryRelays) || r.deprecated !== void 0 && !fr(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function fu(e) {
  return Math.max(0, e - 1);
}
function vs(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), i = [...new Set(n)].filter((a) => !r.has(a) && !s.has(a)).slice(0, fu(e.length));
  return [...e, ...i];
}
async function hu(e, t = Zt, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new M([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [z], authors: [t], "#d": [Zs], limit: 3 }, n)).outcomes.flatMap((c) => c.events);
  } finally {
    r.closeAll();
  }
  let i = null;
  for (const a of s) {
    const c = Jn(a, t, o);
    c && (!i || c.version > i.list.version) && (i = { event: a, list: c });
  }
  return i;
}
const Si = "bitlogin:bootstrap-relays:v1";
async function Ki(e, t = Zt) {
  if (!t)
    return null;
  try {
    const o = await e.get(Si);
    return o ? Jn(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function yn(e) {
  return {
    vaultRelays: vs(_i, e, "vault"),
    discoveryRelays: vs(Pi, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function pu(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? Zt : t.maintainerPubkeyHex, n = await Ki(e, o);
  if (!o)
    return yn(null);
  const r = yn(n), s = n?.version ?? -1;
  try {
    let i = await hu(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!i) {
      const a = await wu(t.httpsFallbackUrls ?? uu, o, s), c = a ? Jn(a, o, s) : null;
      a && c && (i = { event: a, list: c });
    }
    return i ? (await e.set(Si, JSON.stringify(i.event)), yn(i.list)) : r;
  } catch {
    return r;
  }
}
async function wu(e, t = Zt, o = -1) {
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
      if (N(a) && Jn(a, t, o))
        return a;
    } catch {
    }
  return null;
}
const po = /^[0-9a-f]{64}$/u, vu = 8, gu = 4096, mu = 256, bu = 512;
class st extends Error {
  name = "BunkerUriParseError";
}
class ku extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class Eu extends Error {
  name = "Nip46ErrorResponse";
}
function _u(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function Pu(e) {
  if (e.length > gu)
    throw new st("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new st("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new st("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!po.test(o))
    throw new st("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= bu))
  ].slice(0, vu);
  if (n.length === 0)
    throw new st("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > mu)
    throw new st("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function Su(e) {
  if (!po.test(e.clientPubkey))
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
const Ku = 12e4;
class gs {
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
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = P(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = Ze(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? Ku, this.conns = t.pointer.relayUrls.map((o) => new Xt(o, { authPrivateKey: t.clientSecretKey }));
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
        kinds: [dn],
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
      o = JSON.parse(so(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = _u(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new Eu(o.error));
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
    const n = Xe(H(8)), r = Rr(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], i = ne({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: dn,
      tags: s,
      content: r
    }, this.clientSecretKey), a = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new ku(t, this.requestTimeoutMs));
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
    if (!po.test(t))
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
    if (!N(r))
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
      const t = Xe(H(8)), o = Rr(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return ne({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: dn,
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
    this.pending.clear(), R(this.clientSecretKey), R(this.conversationKey);
  }
}
async function Au(e) {
  const t = P(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new Xt(s, { authPrivateKey: e.clientSecretKey })), r = () => {
    for (const s of n)
      s.close();
  };
  return new Promise((s, i) => {
    let a = !1;
    const c = () => l(new Error("The signer-connection attempt was cancelled.")), l = (h) => {
      a || (a = !0, clearTimeout(d), e.signal?.removeEventListener("abort", c), r(), h instanceof Error ? i(h) : s(h));
    }, d = setTimeout(() => l(new Error(`No signer connected within ${Math.round(o / 1e3)}s. Scan or paste the connection code in your signer app, then try again.`)), o);
    if (e.signal?.aborted) {
      c();
      return;
    }
    e.signal?.addEventListener("abort", c, { once: !0 });
    const y = { kinds: [dn], "#p": [t] }, f = (h) => {
      let p, w = null;
      try {
        w = Ze(e.clientSecretKey, h.pubkey), p = JSON.parse(so(w, h.content));
      } catch {
        return;
      } finally {
        w && R(w);
      }
      p.result === e.secret && l({ signerPubkey: h.pubkey });
    };
    Promise.allSettled(n.map((h) => h.subscribeLive(y, f))).then((h) => {
      h.some((p) => p.status === "fulfilled") || l(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
function wo() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function Ai(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return wo().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function Ri(e, t, o) {
  const n = _c(), r = await Ai(e), s = await wo().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function Ti(e, t, o, n) {
  const r = await Ai(e);
  try {
    const s = await wo().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const Ni = `abandon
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
function Ru(e, t, o, n) {
  Kc(e);
  const r = Ac({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: i, asyncTick: a } = r;
  if (cr(s), cr(i), cr(a), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const c = Xo(t), l = Xo(o), d = new Uint8Array(i), y = ti.create(e, c), f = y._cloneInto().update(l);
  return { c: s, dkLen: i, asyncTick: a, DK: d, PRF: y, PRFSalt: f };
}
function Tu(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), Rc(r), o;
}
async function Nu(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: i, DK: a, PRF: c, PRFSalt: l } = Ru(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = Pc(y), h = new Uint8Array(c.outputLen);
  for (let p = 1, w = 0; w < s; p++, w += c.outputLen) {
    const m = a.subarray(w, w + c.outputLen);
    f.setInt32(0, p, !1), (d = l._cloneInto(d)).update(y).digestInto(h), m.set(h.subarray(0, m.length)), await Sc(r - 1, i, () => {
      c._cloneInto(d).update(h).digestInto(h);
      for (let v = 0; v < m.length; v++)
        m[v] ^= h[v];
    });
  }
  return Tu(c, l, a, d, h);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const Cu = (e) => e[0] === "あいこくしん";
function Ci(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function Oi(e) {
  const t = Ci(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function Mi(e) {
  Nc(e, 16, 20, 24, 28, 32);
}
const Ou = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([ni(e)[0] >> t << t]);
};
function Ii(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), rn.chain(rn.checksum(1, Ou), rn.radix2(11, !0), rn.alphabet(e));
}
function Mu(e, t) {
  const { words: o } = Oi(e), n = Ii(t).decode(o);
  return Mi(n), n;
}
function Iu(e, t) {
  return Mi(e), Ii(t).encode(e).join(Cu(t) ? "　" : " ");
}
function Du(e, t) {
  try {
    Mu(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const Lu = (e) => Ci("mnemonic" + e);
function xu(e, t = "") {
  return Nu(Tc, Oi(e).nfkd, Lu(t), { c: 2048, dkLen: 64 });
}
function Di(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return Iu(e, Ni);
}
function vo(e) {
  try {
    return Du(Sn(e), Ni);
  } catch {
    return !1;
  }
}
function Sn(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function Hn(e) {
  return xu(Sn(e), "");
}
const fn = [1024, 2048, 4096], Qe = 4;
function Uu(e) {
  const t = Qe + e.length, o = fn.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${fn[fn.length - 1]} bytes minus ${Qe}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, Qe), n;
}
function $u(e) {
  if (!fn.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - Qe)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(Qe, Qe + o), r = e.slice(Qe + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function Fu(e) {
  const t = Cc(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function Gu(e) {
  return re(Fu(e));
}
const Oe = 16, Bu = 283;
function qu(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function go(e) {
  return e << 1 ^ Bu & -(e >> 7);
}
function ut(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = go(e);
  return o;
}
const Or = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= go(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return Gt(e), t;
})(), Vu = /* @__PURE__ */ Or.map((e, t) => Or.indexOf(t)), Wu = (e) => e << 24 | e >>> 8, hr = (e) => e << 8 | e >>> 24;
function Li(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((l, d) => t(e[d])), n = o.map(hr), r = n.map(hr), s = r.map(hr), i = new Uint32Array(256 * 256), a = new Uint32Array(256 * 256), c = new Uint16Array(256 * 256);
  for (let l = 0; l < 256; l++)
    for (let d = 0; d < 256; d++) {
      const y = l * 256 + d;
      i[y] = o[l] ^ n[d], a[y] = r[l] ^ s[d], c[y] = e[l] << 8 | e[d];
    }
  return { sbox: e, sbox2: c, T0: o, T1: n, T2: r, T3: s, T01: i, T23: a };
}
const mo = /* @__PURE__ */ Li(Or, (e) => ut(e, 3) << 24 | e << 16 | e << 8 | ut(e, 2)), xi = /* @__PURE__ */ Li(Vu, (e) => ut(e, 11) << 24 | ut(e, 13) << 16 | ut(e, 9) << 8 | ut(e, 14)), ju = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = go(o))
    e[t] = o;
  return e;
})();
function Ui(e) {
  io(e);
  const t = e.length;
  qu(e);
  const { sbox2: o } = mo, n = [];
  (!It || !Dt(e)) && n.push(e = Lt(e));
  const r = Se(Ae(e)), s = r.length, i = (c) => ue(o, c, c, c, c), a = new Uint32Array(t + 28);
  a.set(r);
  for (let c = s; c < a.length; c++) {
    let l = a[c - 1];
    c % s === 0 ? l = i(Wu(l)) ^ ju[c / s - 1] : s > 6 && c % s === 4 && (l = i(l)), a[c] = a[c - s] ^ l;
  }
  return Gt(...n), a;
}
function Ju(e) {
  const t = Ui(e), o = t.slice(), n = t.length, { sbox2: r } = mo, { T0: s, T1: i, T2: a, T3: c } = xi;
  for (let l = 0; l < n; l += 4)
    for (let d = 0; d < 4; d++)
      o[l + d] = t[n - l - 4 + d];
  Gt(t);
  for (let l = 4; l < n - 4; l++) {
    const d = o[l], y = ue(r, d, d, d, d);
    o[l] = s[y & 255] ^ i[y >>> 8 & 255] ^ a[y >>> 16 & 255] ^ c[y >>> 24];
  }
  return o;
}
function Re(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function ue(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function ms(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = mo;
  let c = 0;
  t ^= e[c++], o ^= e[c++], n ^= e[c++], r ^= e[c++];
  const l = e.length / 4 - 2;
  for (let p = 0; p < l; p++) {
    const w = e[c++] ^ Re(i, a, t, o, n, r), m = e[c++] ^ Re(i, a, o, n, r, t), v = e[c++] ^ Re(i, a, n, r, t, o), k = e[c++] ^ Re(i, a, r, t, o, n);
    t = w, o = m, n = v, r = k;
  }
  const d = e[c++] ^ ue(s, t, o, n, r), y = e[c++] ^ ue(s, o, n, r, t), f = e[c++] ^ ue(s, n, r, t, o), h = e[c++] ^ ue(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: h };
}
function Hu(e, t, o, n, r) {
  const { sbox2: s, T01: i, T23: a } = xi;
  let c = 0;
  t ^= e[c++], o ^= e[c++], n ^= e[c++], r ^= e[c++];
  const l = e.length / 4 - 2;
  for (let p = 0; p < l; p++) {
    const w = e[c++] ^ Re(i, a, t, r, n, o), m = e[c++] ^ Re(i, a, o, t, r, n), v = e[c++] ^ Re(i, a, n, o, t, r), k = e[c++] ^ Re(i, a, r, n, o, t);
    t = w, o = m, n = v, r = k;
  }
  const d = e[c++] ^ ue(s, t, r, n, o), y = e[c++] ^ ue(s, o, t, r, n), f = e[c++] ^ ue(s, n, o, t, r), h = e[c++] ^ ue(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: h };
}
function zu(e) {
  if (io(e), e.length % Oe !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + Oe);
}
function Qu(e, t, o) {
  io(e);
  let n = e.length;
  const r = n % Oe;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let a = Oe - r;
    a || (a = Oe), n = n + a;
  }
  o = si(n, o), ii(e, o), (!It || !Dt(e)) && (e = Lt(e));
  const s = Ae(e);
  Se(s);
  const i = Ae(o);
  return { b: s, o: i, out: o };
}
function Yu(e, t) {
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
function Xu(e) {
  const t = new Uint8Array(16), o = Ae(t);
  t.set(e);
  const n = Oe - e.length;
  for (let r = Oe - n; r < Oe; r++)
    t[r] = n;
  return o;
}
const $i = /* @__PURE__ */ Dc({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, i) {
      const a = Ui(t), { b: c, o: l, out: d } = Qu(s, r, i);
      let y = o;
      const f = [a];
      (!It || !Dt(y)) && f.push(y = Lt(y));
      const h = Ae(y);
      Se(h);
      let p = h[0], w = h[1], m = h[2], v = h[3], k = 0;
      for (; k + 4 <= c.length; )
        p ^= c[k + 0], w ^= c[k + 1], m ^= c[k + 2], v ^= c[k + 3], { s0: p, s1: w, s2: m, s3: v } = ms(a, p, w, m, v), l[k++] = p, l[k++] = w, l[k++] = m, l[k++] = v;
      if (r) {
        const _ = Xu(s.subarray(k * 4));
        Se(_), p ^= _[0], w ^= _[1], m ^= _[2], v ^= _[3], { s0: p, s1: w, s2: m, s3: v } = ms(a, p, w, m, v), l[k++] = p, l[k++] = w, l[k++] = m, l[k++] = v;
      }
      return Se(l), Gt(...f), d;
    },
    decrypt(s, i) {
      zu(s);
      const a = Ju(t);
      let c = o;
      const l = [a];
      (!It || !Dt(c)) && l.push(c = Lt(c));
      const d = Ae(c);
      Se(d), i = si(s.length, i), ii(s, i), (!It || !Dt(s)) && l.push(s = Lt(s));
      const y = Ae(s), f = Ae(i);
      Se(y);
      let h = d[0], p = d[1], w = d[2], m = d[3];
      for (let v = 0; v + 4 <= y.length; ) {
        const k = h, _ = p, b = w, O = m;
        h = y[v + 0], p = y[v + 1], w = y[v + 2], m = y[v + 3];
        const { s0: T, s1: $, s2: F, s3: B } = Hu(a, h, p, w, m);
        f[v++] = T ^ k, f[v++] = $ ^ _, f[v++] = F ^ b, f[v++] = B ^ O;
      }
      return Se(f), Gt(...l), Yu(i, r);
    }
  };
});
function Fi(e, t) {
  const o = ro(new Uint8Array([2]), bn(t));
  return Oc.getSharedSecret(e, o, !0).slice(1, 33);
}
function Zu(e, t, o) {
  return ed(e, t, o, H(16));
}
function ed(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = Fi(e, t), s = $i(r, n).encrypt(re(o));
  return `${mn.encode(s)}?iv=${mn.encode(n)}`;
}
function td(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = mn.decode(o.slice(0, n)), s = mn.decode(o.slice(n + 4)), i = Fi(e, t), a = $i(i, s).decrypt(r);
  return no(a);
}
class tt extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class bs extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class ve extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class Gi extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class Te extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class Bi extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function Vt(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const nd = { generation: -1, recoveryGeneration: -1 };
function bo(e) {
  return `bitlogin:hwm:${e}`;
}
async function ko(e, t) {
  const o = await e.get(bo(t));
  return o ? JSON.parse(o) : nd;
}
async function qi(e, t, o) {
  const n = await ko(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(bo(t), JSON.stringify(r)), r;
}
async function rd(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(bo(t), JSON.stringify(o));
}
function od(e, t, o) {
  return ne({ pubkey: P(e), created_at: o, kind: gn, tags: [], content: JSON.stringify(t) }, e);
}
function sd(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return ne({ pubkey: P(e), created_at: o, kind: $t, tags: n, content: "" }, e);
}
function id(e, t, o) {
  return ne({
    pubkey: P(e),
    created_at: o,
    kind: eo,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function ad(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function cd(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function ld(e) {
  const t = P(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new M(n), [s, i, a] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [gn] }),
    r.queryQuorum({ authors: [t], kinds: [$t] }),
    r.queryQuorum({ authors: [t], kinds: [eo] })
  ]);
  r.closeAll();
  const c = s.outcomes.some((m) => m.events.length > 0), l = i.outcomes.some((m) => m.events.length > 0), d = a.outcomes.some((m) => m.events.length > 0), y = new M(n);
  let f = null, h = null, p = null;
  const w = [];
  if (!c && (e.name || e.about || e.picture)) {
    const m = od(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    w.push(y.publishAll(m).then((v) => void (f = v)));
  }
  if (!l) {
    const m = sd(e.everydayPrivateKey, e.generalRelays.map((v) => ({ url: v, read: !0, write: !0 })), o);
    w.push(y.publishAll(m).then((v) => void (h = v)));
  }
  if (!d) {
    const m = id(e.everydayPrivateKey, e.dmRelays, o);
    w.push(y.publishAll(m).then((v) => void (p = v)));
  }
  return await Promise.all(w), y.closeAll(), {
    profilePublished: f !== null && ee(f) > 0,
    relayListAcknowledgedCount: h !== null ? ee(h) : 0,
    dmRelayListAcknowledgedCount: p !== null ? ee(p) : 0,
    profileSkippedExisting: c,
    relayListSkippedExisting: l,
    dmRelayListSkippedExisting: d
  };
}
async function nt(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = await e.publishAll(t, o.timeoutMs), i = ee(s), c = (await e.queryQuorum({ kinds: [z], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((l) => l.events.some((d) => d.id === t.id)).length;
  return {
    acknowledgedCount: i,
    readbackVerifiedCount: c,
    success: i >= n && c >= r
  };
}
function Vi(e) {
  return re(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function Wi(e) {
  return re(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function Eo(e, t, o) {
  const n = Gu(e), r = Uu(n), s = await Ri(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: G(s.nonce),
    ciphertext: G(s.ciphertext)
  };
}
async function _o(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = j(e.nonce), r = j(e.ciphertext), s = await Ti(t, n, r, o), i = $u(s);
  return JSON.parse(no(i));
}
class Po extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const ud = 1e6, dd = /^[0-9a-f]{64}$/u;
function L(e, t) {
  if (!e)
    throw new Po(t);
}
function Kn(e) {
  return typeof e == "string" && dd.test(e);
}
function ji(e) {
  L(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    L(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), L(Yt(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function Ji(e) {
  L(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = j(e);
  } catch {
    throw new Po("account_id is not valid base64url (§12.4.2).");
  }
  L(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function Hi(e, t) {
  L(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = j(e);
  L(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), L(oo(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), L(Kn(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = P(o);
  L(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function An(e, t) {
  L(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = j(t);
  } catch {
    throw new Po(`${e} is not valid base64url (§CV5.2).`);
  }
  L(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function yd(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (L(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), An("connection_vault_root", t), An("vault_sudo_key", o));
}
function fd(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (L(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), An("connection_vault_root", t), o !== void 0 && An("vault_sudo_key", o));
}
function zi(e, t) {
  L(Number.isInteger(e) && e >= 0 && e <= ud, `${t} is out of supported bounds (§12.4.8).`);
}
function hd(e) {
  L(e.schema === Bn, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Ji(e.account_id), zi(e.generation, "generation"), Hi(e.operational_private_key, e.operational_public_key), L(Kn(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), ji(e.vault_relay_hints), fd(e);
  const t = e.recovery_capsule_event;
  L(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), L(N(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), L(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function pd(e) {
  L(e.schema === Gn, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Ji(e.account_id), zi(e.recovery_generation, "recovery_generation"), L(e.previous_recovery_event_id === null || Kn(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), Hi(e.operational_private_key, e.operational_public_key), L(Kn(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), ji(e.vault_relay_hints), yd(e);
}
function wd(e) {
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
async function So(e) {
  const t = P(e.locatorPrivateKey), o = await Eo(e.payload, e.capsuleKey, Vi(t));
  return ne({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: z,
    tags: [["d", kt]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function vd(e) {
  const t = P(e.oldLocatorPrivateKey);
  return ne({
    pubkey: t,
    created_at: e.createdAt,
    kind: z,
    tags: [["d", kt]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function gd(e, t) {
  if (!N(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await _o(o, t, Vi(e.pubkey));
  return hd(n), n;
}
async function Ko(e) {
  const t = P(e.recoveryPrivateKey), o = await Eo(e.payload, e.capsuleKey, Wi(t));
  return ne({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: z,
    tags: [["d", Qt]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function Qi(e, t) {
  if (!N(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await _o(o, t, Wi(e.pubkey));
  return pd(n), n;
}
function md(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function pr(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === z && Me(r, "d") === o && N(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function Yi(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [z], authors: [t], "#d": [o], limit: 5 }, r), i = s.outcomes.flatMap((f) => f.events), a = pr(i, t, o), c = [];
  for (const f of a)
    try {
      const h = await n(f);
      c.push({ event: f, payload: h });
    } catch (h) {
      c.push({ event: f, payload: null, error: h.message });
    }
  const l = c.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: pr(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: c,
    best: l,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: md(f), held: pr(f.events, t, o).length }))
  };
}
async function pt(e, t, o, n = 8e3) {
  return Yi(e, t, kt, (r) => gd(r, o), n);
}
async function Mr(e, t, o, n = 8e3) {
  return Yi(e, t, Qt, (r) => Qi(r, o), n);
}
function bd(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : wd(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const kd = 5e3;
async function Xi(e, t, o, n = kd) {
  const r = [...new Set(t)], s = await e(r, o);
  if (s.best || s.candidates.length > 0)
    return s;
  const i = s.relays.filter((d) => d.state === "slow").map((d) => d.relayUrl);
  let a = s, c = 0;
  if (i.length > 0) {
    const d = await e(i, n);
    if (d.best || d.candidates.length > 0)
      return { ...d, quorumMet: !0, respondedCount: s.respondedCount + d.respondedCount, totalCount: s.totalCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
    c = d.relays.filter((y) => y.state !== "answered").length, a = { ...s, respondedCount: s.respondedCount + d.respondedCount, relays: [...s.relays.filter((y) => y.state !== "slow"), ...d.relays] };
  }
  if (c > 0)
    throw new bs("slow");
  const l = a.relays.filter((d) => d.state !== "answered").length;
  if (l > 0)
    throw new bs("unreached", l);
  return { ...a, quorumMet: !0 };
}
async function Ed(e, t, o) {
  const n = Me(t, "d") ?? "", r = new M(e);
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), i = [], a = /* @__PURE__ */ new Map();
    for (const c of s.outcomes) {
      const l = c.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && Me(d, "d") === n);
      c.responded ? l.some((d) => d.id !== t.id) ? a.set(c.relayUrl, "held back: it holds another record at this address") : i.push(c.relayUrl) : a.set(c.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: i, heldBack: a };
  } finally {
    r.closeAll();
  }
}
async function ks(e) {
  const t = [...new Set(e.relayUrls)], o = async (l, d = t) => {
    if (d.length === 0)
      return /* @__PURE__ */ new Map();
    const y = new M(d);
    try {
      const f = await y.publishAll(l, e.timeoutMs);
      return new Map(f.map((h) => [
        h.relayUrl,
        { ok: h.result.ok, message: h.result.message ?? "" }
      ]));
    } finally {
      y.closeAll();
    }
  }, n = await Ed(t, e.credentialEvent, e.timeoutMs), [r, s] = await Promise.all([
    o(e.credentialEvent, n.ok),
    o(e.recoveryEvent)
  ]), i = new Map(r);
  for (const [l, d] of n.heldBack)
    i.set(l, { ok: !1, message: d });
  const a = { ok: !1, message: "no reply" }, c = t.map((l) => ({
    relayUrl: l,
    credential: i.get(l) ?? a,
    recovery: s.get(l) ?? a
  }));
  return {
    credentialAcknowledgedCount: c.filter((l) => l.credential.ok).length,
    recoveryAcknowledgedCount: c.filter((l) => l.recovery.ok).length,
    relaysTried: c.length,
    relays: c
  };
}
function _d(e) {
  const t = Me(e, "d");
  if (e.kind !== z || t === void 0 || !N(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function Pd(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === z && Me(s, "d") === o.dTag && N(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function Es(e, t, o) {
  const n = _d(t), r = new M(e);
  try {
    const s = await r.queryQuorum({
      kinds: [z],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((i) => [
      i.relayUrl,
      i.responded ? { status: Pd(i.events, t, n) } : { status: "unreachable", error: i.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function Sd(e) {
  const t = [...new Set(e.relayUrls)], [o, n] = await Promise.all([
    Es(t, e.credentialEvent, e.timeoutMs),
    Es(t, e.recoveryEvent, e.timeoutMs)
  ]), r = t.map((s) => {
    const i = o.get(s) ?? { status: "unreachable" }, a = n.get(s) ?? { status: "unreachable" }, c = i.error ?? a.error;
    return {
      relayUrl: s,
      credential: i.status,
      recovery: a.status,
      ...c ? { error: c } : {}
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
const Ao = gc.id, wt = "aes-256-gcm-v1", vt = "bitlogin-bip39-hkdf-v1", Zi = "bitlogin-recovery-hkdf-v1", Kd = 4, Ad = 64;
function gt(e) {
  return [...new Set(e)].filter((t) => t.length <= Ad).slice(0, Kd);
}
function mt(e) {
  return e ? { everyday_derivation: Zi } : {};
}
function ea(e) {
  return e.protocol?.everyday_derivation === Zi;
}
const Rd = 5e3;
async function Ro(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((s) => s.state === "answered").map((s) => s.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = o.relays.filter((s) => s.state === "slow").map((s) => s.relayUrl);
  if (r.length > 0) {
    const s = await e.read(r, e.slowWaitMs ?? Rd);
    if (s.candidates.length > 0)
      return { state: "taken", result: s, answeredUrls: [...n, ...s.relays.filter((i) => i.state === "answered").map((i) => i.relayUrl)] };
    if (s.relays.some((i) => i.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...r);
  }
  return n.length < Math.ceil(t.length / 2) ? { state: "unchecked", why: "too-few", answered: n.length, of: t.length } : { state: "free", writeUrls: n };
}
const To = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function ta(e) {
  const t = qn(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await Ft(e.password, t);
  try {
    const s = P(n), i = await Ro({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (k, _) => {
        const b = new M(k, { authPrivateKey: n });
        try {
          return await pt(b, s, r, _);
        } finally {
          b.closeAll();
        }
      }
    });
    if (i.state === "taken")
      throw new Gi();
    if (i.state === "unchecked")
      throw new ve(`Couldn't check that this login name and password are free: ${To[i.why]}. Nothing was registered. Try again in a moment.`);
    const a = i.writeUrls, c = e.everydayPrivateKey !== void 0;
    if (c && !oo(e.everydayPrivateKey))
      throw new ve("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (c || !vo(Sn(e.recoveryPhrase))))
      throw new ve("That recovery phrase can't make this account.");
    const l = e.recoveryPhrase !== void 0 ? Sn(e.recoveryPhrase) : Di(ri()), d = await Hn(l);
    let y, f, h;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = to(d)), h = c ? e.everydayPrivateKey : Vn(d);
    } finally {
      R(d);
    }
    const p = !c, w = H(32), m = H(32);
    let v = !1;
    try {
      const k = P(y), _ = P(h), b = G(oi()), O = {
        schema: Gn,
        account_id: b,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: G(h),
        operational_public_key: _,
        recovery_public_key: k,
        connection_vault_root: G(w),
        vault_sudo_key: G(m),
        created_at: o,
        vault_relay_hints: gt(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: wt,
          recovery_derivation: vt,
          ...mt(p)
        }
      }, T = await Ko({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: O
      }), $ = new M(e.vaultRelayUrls, {
        authPrivateKey: y
      });
      let F;
      try {
        F = await nt($, T, {
          dTag: Qt,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        $.closeAll();
      }
      if (!F.success)
        throw new ve("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const B = {
        schema: Bn,
        account_id: b,
        generation: 0,
        operational_private_key: G(h),
        operational_public_key: _,
        recovery_public_key: k,
        recovery_capsule_event: T,
        connection_vault_root: G(w),
        created_at: o,
        vault_relay_hints: gt(e.vaultRelayUrls),
        protocol: {
          password_kdf: Ao,
          capsule_encryption: wt,
          recovery_derivation: vt,
          ...mt(p)
        }
      }, V = await So({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: B
      }), W = new M(a, {
        authPrivateKey: n
      });
      let Ue;
      try {
        Ue = await nt(W, V, {
          dTag: kt,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        W.closeAll();
      }
      if (!Ue.success)
        throw new ve("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return v = !0, {
        normalizedLoginName: t,
        recoveryPhrase: l,
        everydayPrivateKey: h,
        everydayPublicKey: _,
        recoveryPublicKey: k,
        locatorPublicKey: s,
        accountId: b,
        imported: c,
        everydayKeyDerived: p,
        connectionVaultRoot: w,
        vaultSudoKey: m,
        credentialEvent: V,
        recoveryEvent: T,
        credentialPublish: Ue,
        recoveryPublish: F
      };
    } finally {
      R(y, f), v || (c || R(h), R(w, m));
    }
  } finally {
    R(n, r);
  }
}
async function Td(e) {
  const { nsecOrHex: t, ...o } = e, n = na(t);
  return ta({ ...o, everydayPrivateKey: n });
}
function na(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = mc(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = bn(t.toLowerCase());
  else
    throw new ve("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!oo(o))
    throw new ve("The provided key is not a valid secp256k1 private key.");
  return o;
}
class ra {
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
async function Nd(e) {
  const t = qn(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await Ft(e.password, t), r = P(o), s = new M(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const i = await Xi(async (h, p) => {
      if (h.length === e.vaultRelayUrls.length)
        return pt(s, r, n, p);
      const w = new M(h, { authPrivateKey: o });
      try {
        return await pt(w, r, n, p);
      } finally {
        w.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!i.quorumMet)
      throw new tt("quorum-not-met");
    if (!i.best)
      throw new tt(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const a = i.best.payload, c = e.store ?? new ra(), l = await ko(c, a.operational_public_key), d = a.generation < l.generation;
    if (d && !e.acknowledgeRollback)
      throw new Bi(l.generation, a.generation);
    const y = d ? `This device previously saw credential generation ${l.generation}, but the accepted capsule is generation ${a.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await qi(c, a.operational_public_key, {
      generation: a.generation
    });
    const f = i.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: j(a.operational_private_key),
      everydayPublicKey: a.operational_public_key,
      recoveryPublicKey: a.recovery_public_key,
      accountId: a.account_id,
      generation: a.generation,
      everydayKeyDerived: ea(a),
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
function _s(e) {
  return e.filter((t) => N(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function Cd(e) {
  if (!vo(e.phrase))
    throw new Te("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Hn(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = to(t), r = Vn(t), s = P(r);
  R(t, r);
  const i = P(o), a = new M(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let c;
  try {
    const w = async (m, v) => {
      if (m.length === e.vaultRelayUrls.length)
        return Mr(a, i, n, v);
      const k = new M(m, { authPrivateKey: o });
      try {
        return await Mr(k, i, n, v);
      } finally {
        k.closeAll();
      }
    };
    c = e.offlineRecoveryCapsuleEvents?.length ? await w(e.vaultRelayUrls, e.timeoutMs) : await Xi(w, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    a.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const w = [];
    for (const _ of e.offlineRecoveryCapsuleEvents)
      if (N(_))
        try {
          w.push({
            event: _,
            payload: await Qi(_, n)
          });
        } catch (b) {
          w.push({
            event: _,
            payload: null,
            error: b.message
          });
        }
    const m = /* @__PURE__ */ new Map();
    for (const _ of [...c.candidates, ...w])
      m.set(_.event.id, _);
    const v = [...m.values()].sort((_, b) => b.event.created_at - _.event.created_at), k = v.find((_) => _.payload !== null) ?? null;
    c = {
      ...c,
      candidates: v,
      best: k,
      quorumMet: c.quorumMet || k !== null
    };
  }
  if (!c.quorumMet)
    throw new tt("quorum-not-met");
  if (!c.best)
    throw new tt(c.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const l = c.best.payload, d = bd(c.candidates), y = j(l.operational_private_key), f = l.operational_public_key, { generalRelays: h, dmRelays: p } = await oa(f, [...e.discoveryRelayUrls, ...l.vault_relay_hints], e.timeoutMs);
  return {
    everydayPrivateKey: y,
    everydayPublicKey: f,
    recoveryPrivateKey: o,
    recoveryPublicKey: i,
    recoveryCapsuleKey: n,
    accountId: l.account_id,
    currentRecoveryEvent: c.best.event,
    currentRecoveryPayload: l,
    generalRelays: h,
    dmRelays: p,
    chainWarning: d.consistent ? void 0 : d.warning,
    everydayKeyDerived: f === s
  };
}
async function oa(e, t, o) {
  const n = new M([...new Set(t)]);
  let r = [], s = [];
  try {
    const i = await n.queryQuorum({ kinds: [$t], authors: [e], limit: 5 }, o), a = _s(i.outcomes.flatMap((d) => d.events));
    a && (r = ad(a));
    const c = await n.queryQuorum({ kinds: [eo], authors: [e], limit: 5 }, o), l = _s(c.outcomes.flatMap((d) => d.events));
    l && (s = cd(l));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function sa(e) {
  if (!vo(e))
    throw new Te("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await Hn(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = to(t), r = Vn(t);
    return {
      recoveryPrivateKey: o,
      recoveryPublicKey: P(o),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: P(r)
    };
  } finally {
    R(t);
  }
}
async function ia(e, t, o) {
  const n = new M(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await Mr(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new tt("quorum-not-met");
  if (r.best)
    throw new Te("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function Od(e) {
  const t = await sa(e.phrase);
  try {
    await ia(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new M([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [gn, $t],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && N(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === gn),
        relayListFound: r.some((s) => s.kind === $t)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    R(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function Md(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await sa(e.phrase);
  let n = !1;
  try {
    const r = await ia(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: Gn,
      account_id: G(oi()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: G(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: G(H(32)),
      vault_sudo_key: G(H(32)),
      created_at: r === null ? t : Vt(r, t),
      vault_relay_hints: gt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: wt,
        recovery_derivation: vt,
        ...mt(!0)
      }
    }, i = await Ko({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), a = new M(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let c;
    try {
      c = await nt(a, i, {
        dTag: Qt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      a.closeAll();
    }
    if (!c.success)
      throw new Te("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: l, dmRelays: d } = await oa(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
    return n = !0, {
      everydayPrivateKey: o.everydayPrivateKey,
      everydayPublicKey: o.everydayPublicKey,
      recoveryPrivateKey: o.recoveryPrivateKey,
      recoveryPublicKey: o.recoveryPublicKey,
      recoveryCapsuleKey: o.capsuleKey,
      accountId: s.account_id,
      currentRecoveryEvent: i,
      currentRecoveryPayload: s,
      generalRelays: l,
      dmRelays: d,
      everydayKeyDerived: !0
    };
  } finally {
    n || R(o.recoveryPrivateKey, o.capsuleKey, o.everydayPrivateKey);
  }
}
async function Id(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = qn(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: i, capsuleKey: a } = await Ft(e.newPassword, o);
  try {
    const c = P(i), l = await Ro({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (b, O) => {
        const T = new M(b, { authPrivateKey: i });
        try {
          return await pt(T, c, a, O);
        } finally {
          T.closeAll();
        }
      }
    });
    if (l.state === "unchecked")
      throw new Te(`Couldn't check that this login name and password are free: ${To[l.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (l.state === "taken") {
      const b = l.result.best?.payload ?? null;
      if (!(b !== null && b.account_id === n.accountId && b.operational_public_key === n.everydayPublicKey && b.recovery_public_key === n.recoveryPublicKey && b.generation === 0 && b.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new Te("Another account is already registered with that login name and password. Pick a different one.");
      d = l.answeredUrls;
    } else
      d = l.writeUrls;
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: Gn,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: G(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: Vt(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: gt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: wt,
        recovery_derivation: vt,
        ...mt(n.everydayKeyDerived)
      }
    }, h = await Ko({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), p = new M(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let w;
    try {
      w = await nt(p, h, {
        dTag: Qt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      p.closeAll();
    }
    if (!w.success)
      throw new Te("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = h, n.currentRecoveryPayload = f;
    const m = {
      schema: Bn,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: G(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: h,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: l.state === "taken" && l.result.best ? Vt(l.result.best.event.created_at, t) : t,
      vault_relay_hints: gt(e.vaultRelayUrls),
      protocol: {
        password_kdf: Ao,
        capsule_encryption: wt,
        recovery_derivation: vt,
        ...mt(n.everydayKeyDerived)
      }
    }, v = await So({
      locatorPrivateKey: i,
      capsuleKey: a,
      payload: m
    }), k = new M(d, {
      authPrivateKey: i
    });
    let _;
    try {
      _ = await nt(k, v, {
        dTag: kt,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      k.closeAll();
    }
    if (!_.success)
      throw new Te("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await rd(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: o,
      locatorPublicKey: c,
      credentialEvent: v,
      refreshedRecoveryEvent: h,
      credentialPublish: _,
      recoveryPublish: w
    };
  } finally {
    R(i, a);
  }
}
async function Dd(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = qn(e.loginName), n = await Ft(e.oldPassword, o), r = P(n.locatorPrivateKey), s = new M(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  });
  let i;
  try {
    i = await pt(s, r, n.capsuleKey, e.timeoutMs);
  } finally {
    s.closeAll();
  }
  if (!i.quorumMet)
    throw new tt("quorum-not-met");
  if (!i.best)
    throw new tt(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const a = i.best.payload, c = i.best.event, l = e.store ?? new ra(), d = await ko(l, a.operational_public_key);
  if (a.generation < d.generation && !e.acknowledgeRollback)
    throw new Bi(d.generation, a.generation);
  const y = await Ft(e.newPassword, o), f = P(y.locatorPrivateKey), h = await Ro({
    urls: e.vaultRelayUrls,
    timeoutMs: e.timeoutMs,
    read: async (B, V) => {
      const W = new M(B, { authPrivateKey: y.locatorPrivateKey });
      try {
        return await pt(W, f, y.capsuleKey, V);
      } finally {
        W.closeAll();
      }
    }
  });
  if (h.state === "taken")
    throw new Gi("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (h.state === "unchecked")
    throw new ve(`Couldn't check that the new password is free under this login name: ${To[h.why]}. Your password wasn't changed. Try again in a moment.`);
  const p = h.writeUrls, w = a.generation + 1, m = {
    schema: Bn,
    account_id: a.account_id,
    generation: w,
    operational_private_key: a.operational_private_key,
    operational_public_key: a.operational_public_key,
    recovery_public_key: a.recovery_public_key,
    recovery_capsule_event: a.recovery_capsule_event,
    // Carry only the session root. A legacy credential may contain the sudo
    // key, but rotation deliberately scrubs it; personal-tier access remains
    // phrase-gated through the recovery capsule.
    ...a.connection_vault_root !== void 0 ? { connection_vault_root: a.connection_vault_root } : {},
    created_at: t,
    vault_relay_hints: gt(e.vaultRelayUrls),
    protocol: {
      password_kdf: Ao,
      capsule_encryption: wt,
      recovery_derivation: vt,
      ...mt(ea(a))
    }
  }, v = await So({
    locatorPrivateKey: y.locatorPrivateKey,
    capsuleKey: y.capsuleKey,
    payload: m
  }), k = new M(p, {
    authPrivateKey: y.locatorPrivateKey
  }), _ = await nt(k, v, {
    dTag: kt,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs
  });
  if (k.closeAll(), !_.success)
    throw new ve("The new credential capsule did not reach the required relay acknowledgement and readback quorum. Your existing password still works; nothing was changed. Please retry.");
  const b = vd({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: Vt(c.created_at, t)
  }), O = Ei({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: c.id,
    deletedEventKind: z,
    createdAt: t
  }), T = new M(e.vaultRelayUrls, {
    authPrivateKey: n.locatorPrivateKey
  }), [$, F] = await Promise.all([
    T.publishAll(b, e.timeoutMs),
    T.publishAll(O, e.timeoutMs)
  ]);
  return T.closeAll(), await qi(l, a.operational_public_key, {
    generation: w
  }), {
    normalizedLoginName: o,
    oldLocatorPublicKey: r,
    newLocatorPublicKey: f,
    newGeneration: w,
    recoveryPublicKey: a.recovery_public_key,
    recoveryCapsuleEvent: a.recovery_capsule_event,
    newCredentialEvent: v,
    tombstoneEvent: b,
    deletionRequestEvent: O,
    newCredentialPublish: _,
    tombstoneAcknowledgedCount: ee($),
    deletionAcknowledgedCount: ee(F)
  };
}
const Ld = "bitlogin/connection-vault-root/v1", xd = "bitlogin/connection-vault-signing/v1", Ud = "bitlogin/connection-record-encryption/v1", $d = "bitlogin/connection-vault-personal/v1", Ir = "bitlogin:connection:";
function Fd(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Wn(jn(Ld), e);
}
function _t(e) {
  return Mc(e, xd).scalar;
}
function aa(e) {
  const t = _t(e);
  try {
    return P(t);
  } finally {
    R(t);
  }
}
function Gd(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return Wn(jn($d), ro(e, t));
}
function ca(e, t) {
  const o = zn(t);
  return Et(e, ro(re(Ud), new Uint8Array([0]), o), 32);
}
function Bd() {
  return G(H(16));
}
function zn(e) {
  const t = j(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function la(e) {
  return zn(e), `${Ir}${e}`;
}
function ua(e) {
  if (!e.startsWith(Ir))
    return null;
  const t = e.slice(Ir.length);
  try {
    return zn(t), t;
  } catch {
    return null;
  }
}
class Y {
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
    return this.assertAlive(), ne({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, o) {
    return this.assertAlive(), Rr(Ze(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), so(Ze(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), Zu(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), td(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    R(this.privateKey), this.destroyed = !0;
  }
}
const da = "bitlogin.connection.v1", ya = "bitlogin.connection.nwc.v1", Ps = 120, qd = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), Vd = /* @__PURE__ */ new Set(["connectable", "personal"]);
class ct extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function fa(e, t) {
  return re(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function ha(e) {
  const t = e, o = (s) => {
    throw new ct(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== da && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), Vd.has(t.tier) || o("tier must be connectable or personal."), qd.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > Ps) && o(`label must be a string of at most ${Ps} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function wr(e) {
  ha(e.record);
  const t = _t(e.vaultPrk), o = P(t), n = la(e.record.connection_id), r = ca(e.recordPrk, e.record.connection_id), s = await Eo(e.record, r, fa(o, n));
  return ne({
    pubkey: o,
    created_at: Vt(e.previousCreatedAt, e.now),
    kind: z,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function Wd(e, t, o) {
  if (!N(e))
    throw new ct("Connection record event has an invalid id or signature.");
  const n = P(_t(t));
  if (e.pubkey !== n)
    throw new ct("Connection record event is not signed by this vault's identity.");
  const r = Me(e, "d") ?? "", s = ua(r);
  if (s === null)
    throw new ct("Connection record event has a malformed d tag.");
  const i = JSON.parse(e.content), a = fa(e.pubkey, r), c = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const l of c) {
    let d;
    try {
      d = await _o(i, ca(l.prk, s), a);
    } catch {
      continue;
    }
    if (ha(d), d.connection_id !== s)
      throw new ct("Connection record id does not match its d tag.");
    if (d.tier !== l.tier)
      throw new ct("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: l.tier, event: e };
  }
  return null;
}
function jd(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const Rn = /^[0-9a-f]{64}$/u;
class Pe extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function Ss(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new Pe("Not an NWC URI: it must start with nostr+walletconnect://");
  let o;
  try {
    o = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new Pe("The NWC URI is malformed.");
  }
  const n = o.hostname.toLowerCase();
  if (!Rn.test(n))
    throw new Pe("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let i = null, a = null;
  for (const [c, l] of o.searchParams.entries())
    if (c === "relay") {
      if (!Yt(l))
        throw new Pe("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(l);
    } else if (c === "secret") {
      const d = l.toLowerCase();
      if (!Rn.test(d))
        throw new Pe("The NWC URI's secret is not a 64-char hex client key.");
      i = d;
    } else c === "lud16" ? a = l : s.push([c, l]);
  if (r.length === 0)
    throw new Pe("The NWC URI names no relay.");
  if (i === null)
    throw new Pe("The NWC URI carries no secret.");
  return {
    schema: ya,
    wallet_pubkey: n,
    relays: r,
    secret: i,
    lud16: a,
    extra_params: s
  };
}
function Jd(e) {
  pa(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function Hd(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function pa(e) {
  const t = e, o = (n) => {
    throw new Pe(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== ya && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !Rn.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !Yt(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !Rn.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const zd = "bitlogin:vault-hwm:v2:", Qd = "bitlogin/vault-hwm-index/v2", wa = "bitlogin/vault-hwm-encryption/v2", Yd = /^[0-9a-f]{64}$/u;
class Ne extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function No(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && Yd.test(t.eventId);
}
function va(e, t) {
  zn(t);
  const o = Et(e, Qd, 32), n = re(t);
  try {
    return `${zd}${G(ti(ni, o, n))}`;
  } finally {
    R(o, n);
  }
}
function Xd(e, t) {
  return `bitlogin:vault-hwm:${aa(e)}:${t}`;
}
async function Zd(e, t, o) {
  const n = Et(e, wa, 32), r = re(JSON.stringify(o)), s = re(t);
  try {
    const i = await Ri(n, r, s), a = {
      v: 2,
      nonce: G(i.nonce),
      ciphertext: G(i.ciphertext)
    };
    return JSON.stringify(a);
  } finally {
    R(n, r, s);
  }
}
async function ey(e, t, o) {
  const n = Et(e, wa, 32), r = re(t);
  let s;
  try {
    const i = JSON.parse(o);
    if (i.v !== 2 || typeof i.nonce != "string" || typeof i.ciphertext != "string")
      throw new Ne();
    s = await Ti(n, j(i.nonce), j(i.ciphertext), r);
    const a = JSON.parse(no(s));
    if (!No(a))
      throw new Ne();
    return a;
  } catch (i) {
    throw i instanceof Ne ? i : new Ne();
  } finally {
    R(n, r), s && R(s);
  }
}
async function ga(e, t, o, n) {
  const r = va(t, o);
  await e.set(r, await Zd(t, r, n));
}
async function ma(e, t, o) {
  const n = va(t, o), r = await e.get(n);
  if (r !== void 0)
    return ey(t, n, r);
  const s = Xd(t, o), i = await e.get(s);
  if (i === void 0)
    return null;
  try {
    const a = JSON.parse(i);
    if (!No(a))
      throw new Ne();
    return await ga(e, t, o, a), await e.delete(s), a;
  } catch (a) {
    throw a instanceof Ne ? a : new Ne();
  }
}
async function ba(e, t, o, n) {
  if (!No(n))
    throw new Ne();
  const r = await ma(e, t, o);
  r && Ar({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await ga(e, t, o, n);
}
async function ty(e) {
  const t = _t(e.vaultPrk), o = new M(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await nt(o, e.event, {
      dTag: la(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), R(t);
  }
  return n.success && await ba(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const Ks = 500;
async function ny(e) {
  const t = _t(e.vaultPrk), o = P(t), n = new M(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [z], authors: [o], limit: Ks }, e.timeoutMs);
  } finally {
    n.closeAll(), R(t);
  }
  const s = r.outcomes.some((l) => l.events.length >= Ks), i = /* @__PURE__ */ new Map();
  for (const l of r.outcomes.flatMap((d) => d.events)) {
    if (!N(l) || l.pubkey !== o)
      continue;
    const d = ua(Me(l, "d") ?? "");
    if (d === null)
      continue;
    const y = i.get(d);
    (!y || Ar(l, y) > 0) && i.set(d, l);
  }
  const a = /* @__PURE__ */ new Map(), c = [];
  for (const [l, d] of i) {
    const y = await ma(e.store, e.vaultPrk, l);
    if (y !== null && Ar(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      c.push(l);
      continue;
    }
    a.set(l, d), await ba(e.store, e.vaultPrk, l, {
      createdAt: d.created_at,
      eventId: d.id
    });
  }
  return {
    events: a,
    rollbackWarnings: c,
    quorumMet: r.quorumMet,
    respondedCount: r.respondedCount,
    truncated: s
  };
}
class ry {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = Fd(this.connectionVaultRoot), this.vaultPublicKey = aa(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = Gd(this.connectionVaultRoot, t), R(t);
  }
  /** Closes the sudo window and wipes the personal-tier key material. */
  endSudo() {
    this.personalPrk && R(this.personalPrk), this.personalPrk = null;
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
    this.endSudo(), R(this.vaultPrk, this.connectionVaultRoot), this.destroyed = !0;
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
      schema: da,
      connection_id: Bd(),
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
    }, r = await wr({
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
    }, i = await wr({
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
    const n = o ?? Math.floor(Date.now() / 1e3), r = jd(t.record, n), s = await wr({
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
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : Wd(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return Ei({
      privateKey: _t(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: z,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return ty({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return ny({ vaultPrk: this.vaultPrk, ...t });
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
const oy = "bitlogin", Ke = "kv", ce = "device-keys", sy = 2;
function iy() {
  return new Promise((e, t) => {
    const o = indexedDB.open(oy, sy);
    o.onupgradeneeded = () => {
      const n = o.result;
      n.objectStoreNames.contains(Ke) || n.createObjectStore(Ke), n.objectStoreNames.contains(ce) || n.createObjectStore(ce);
    }, o.onsuccess = () => e(o.result), o.onerror = () => t(o.error);
  });
}
class ay {
  dbPromise = null;
  db() {
    return this.dbPromise || (this.dbPromise = iy()), this.dbPromise;
  }
  async get(t) {
    const o = await this.db();
    return new Promise((n, r) => {
      const i = o.transaction(Ke, "readonly").objectStore(Ke).get(t);
      i.onsuccess = () => n(i.result), i.onerror = () => r(i.error);
    });
  }
  async set(t, o) {
    const n = await this.db();
    return new Promise((r, s) => {
      const i = n.transaction(Ke, "readwrite");
      i.objectStore(Ke).put(o, t), i.oncomplete = () => r(), i.onerror = () => s(i.error);
    });
  }
  async delete(t) {
    const o = await this.db();
    return new Promise((n, r) => {
      const s = o.transaction(Ke, "readwrite");
      s.objectStore(Ke).delete(t), s.oncomplete = () => n(), s.onerror = () => r(s.error);
    });
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(t) {
    const o = await this.db(), n = await new Promise((s, i) => {
      const a = o.transaction(ce, "readonly").objectStore(ce).get(t);
      a.onsuccess = () => s(a.result), a.onerror = () => i(a.error);
    });
    if (n) return n;
    const r = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await new Promise((s, i) => {
        const a = o.transaction(ce, "readwrite");
        a.objectStore(ce).add(r, t), a.oncomplete = () => s(), a.onerror = () => i(a.error);
      }), r;
    } catch {
      const s = await new Promise((i, a) => {
        const c = o.transaction(ce, "readonly").objectStore(ce).get(t);
        c.onsuccess = () => i(c.result), c.onerror = () => a(c.error);
      });
      if (s) return s;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(t) {
    const o = await this.db();
    return new Promise((n, r) => {
      const s = o.transaction(ce, "readwrite");
      s.objectStore(ce).delete(t), s.oncomplete = () => n(), s.onerror = () => r(s.error);
    });
  }
}
const en = "bitlogin:session:v1", Co = "bitlogin:session-device-key:v1";
function ka(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Ea(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", Ct(e), "AES-GCM", !1, [t]);
}
async function hn(e, t = en) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return ka(n) ? "locked" : _a(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function sn(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function an(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function Ct(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function _a(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Dr(e, t, o, n = en) {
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
    const s = await e.getOrCreateDeviceKey(Co), i = crypto.getRandomValues(new Uint8Array(12)), a = new TextEncoder().encode(JSON.stringify(r)), c = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, a), l = {
      v: 2,
      iv: sn(i),
      ciphertext: sn(new Uint8Array(c))
    };
    if (!o) {
      await e.set(n, JSON.stringify(l));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await Ea(o, "encrypt"), new TextEncoder().encode(JSON.stringify(l))), f = { v: 3, iv: sn(d), ciphertext: sn(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function Pa(e, t, o = en) {
  let n;
  try {
    n = await e.get(o);
  } catch {
    return null;
  }
  if (!n) return null;
  try {
    let r = JSON.parse(n);
    if (ka(r)) {
      if (!t) return null;
      const c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ct(an(r.iv)) }, await Ea(t, "decrypt"), Ct(an(r.ciphertext)));
      r = JSON.parse(new TextDecoder().decode(c));
    }
    if (!_a(r) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const s = await e.getOrCreateDeviceKey(Co), i = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: Ct(an(r.iv)) },
      s,
      Ct(an(r.ciphertext))
    ), a = JSON.parse(new TextDecoder().decode(i));
    return typeof a.everydayPrivateKeyHex != "string" || typeof a.accountId != "string" || typeof a.recoveryPublicKey != "string" || !a.activeCredentialEvent || !a.activeRecoveryEvent ? null : {
      everydayPrivateKey: Uint8Array.from(
        a.everydayPrivateKeyHex.match(/.{1,2}/g) || [],
        (c) => Number.parseInt(c, 16)
      ),
      accountId: a.accountId,
      recoveryPublicKey: a.recoveryPublicKey,
      activeCredentialEvent: a.activeCredentialEvent,
      activeRecoveryEvent: a.activeRecoveryEvent,
      ...typeof a.connectionVaultRootHex == "string" ? {
        connectionVaultRoot: Uint8Array.from(
          a.connectionVaultRootHex.match(/.{1,2}/g) || [],
          (c) => Number.parseInt(c, 16)
        )
      } : {},
      ...typeof a.vaultEnabled == "boolean" ? { vaultEnabled: a.vaultEnabled } : {},
      ...typeof a.everydayKeyDerived == "boolean" ? { everydayKeyDerived: a.everydayKeyDerived } : {}
    };
  } catch {
    return null;
  }
}
const cy = "bitlogin:kept-session:v1:", ae = (e) => cy + e;
async function we(e, t = en) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function As(e) {
  try {
    await e.delete(en), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(Co);
  } catch {
  }
}
const ly = 27300, bt = {
  /** The longest address a picture may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function uy(e) {
  if (typeof e != "string" || e.length > bt.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= bt.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const dy = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function yy(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const o of e.slice(0, bt.aboutChars * 8).normalize("NFC")) t += dy(o.codePointAt(0)) ? " " : o;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, bt.aboutChars).join("").trim();
}
function Ie(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, o = Bt(t.name), n = uy(t.picture), r = yy(t.about);
  return !o && !n && !r ? null : { ...o ? { name: o } : {}, ...n ? { picture: n } : {}, ...r ? { about: r } : {} };
}
function fy(e, t) {
  if (!N(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > bt.contentChars) return null;
  let o;
  try {
    o = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o)) return null;
  const n = o;
  return Ie({ name: Bt(n.display_name) || Bt(n.displayName) || n.name, picture: n.picture, about: n.about });
}
function Rs(e, t) {
  let o = null;
  for (const n of e)
    !N(n) || n.kind !== 0 || n.pubkey !== t || o && n.created_at <= o.at || (o = { at: n.created_at, profile: fy(n, t) });
  return o?.profile ?? null;
}
const hy = /^[0-9a-f]{64}$/u;
function py(e) {
  const t = kn(e.site);
  if (!t || typeof e.session != "string" || !hy.test(e.session) || e.session === e.identity) return null;
  const o = Math.floor(e.nowSeconds), n = Ie(e.profile) ?? {}, r = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(o + bt.passSec)]
  ];
  return n.name && r.push(["name", n.name]), n.picture && r.push(["picture", n.picture]), n.about && r.push(["about", n.about]), { kind: ly, created_at: o, tags: r, content: "" };
}
const Lr = "bitlogin:kept-accounts:v1", Tn = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, wy = /^[0-9a-f]{64}$/u;
function Oo(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !wy.test(t.pubkey)) return null;
  const o = Ie({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = Mt(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function vy(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, Tn.accounts * 2)) {
    const s = Oo(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, Tn.accounts);
}
function gy(e, t, o, n = {}) {
  const r = e.find((a) => a.pubkey === t), s = Oo({
    pubkey: t,
    at: o,
    name: Bt(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const i = [s, ...e.filter((a) => a.pubkey !== t)];
  return { list: i.slice(0, Tn.accounts), dropped: i.slice(Tn.accounts).map((a) => a.pubkey) };
}
function my(e, t, o) {
  return e.map((n) => n.pubkey === t ? Oo({ ...n, name: Bt(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const pn = (e, t) => e.filter((o) => o.pubkey !== t);
async function le(e) {
  try {
    return vy(await e.get(Lr));
  } catch {
    return [];
  }
}
async function Ye(e, t) {
  try {
    t.length === 0 ? await e.delete(Lr) : await e.set(Lr, JSON.stringify(t));
  } catch {
  }
}
const Mo = "bitlogin:lock:v1", by = "bitlogin/lock/device/v1", ky = re("bitlogin:lock:device-wrap:v1"), ye = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: 900
}, ft = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
};
function Sa(e) {
  if (typeof e != "string") return null;
  const t = e.normalize("NFKC"), o = [...t].length;
  return o >= ye.pinMin && o <= ye.pinMax ? re(t) : null;
}
async function Ka(e, t) {
  const o = H(12), n = await crypto.subtle.importKey("raw", ft(e), "AES-GCM", !1, ["encrypt"]), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: ft(o) }, n, ft(t));
  return { iv: G(o), wrapped: G(new Uint8Array(r)) };
}
async function Aa(e, t) {
  try {
    const o = await crypto.subtle.importKey("raw", ft(e), "AES-GCM", !1, ["decrypt"]), n = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: ft(j(t.iv)) }, o, ft(j(t.wrapped))));
    return n.length === 32 ? n : null;
  } catch {
    return null;
  }
}
const Ra = (e) => Et(Wn(ky, e), by, 32), Ts = (e) => !!e && typeof e == "object" && typeof e.iv == "string" && typeof e.wrapped == "string";
async function De(e) {
  let t;
  try {
    t = await e.get(Mo);
  } catch {
    return null;
  }
  if (!t) return null;
  try {
    const o = JSON.parse(t);
    return o.v !== 1 || typeof o.tries != "number" || !Number.isInteger(o.tries) || o.tries < 0 || !Ts(o.pin) || typeof o.pin.salt != "string" || o.device !== void 0 && (!Ts(o.device) || typeof o.device.credentialId != "string") ? null : { v: 1, tries: o.tries, pin: o.pin, ...o.device ? { device: o.device } : {} };
  } catch {
    return null;
  }
}
const Wt = (e, t) => e.set(Mo, JSON.stringify(t));
async function xt(e) {
  try {
    await e.delete(Mo);
  } catch {
  }
}
async function Ey(e, t, o) {
  const n = Sa(t);
  if (!n) throw new Error(`A PIN is ${ye.pinMin} to ${ye.pinMax} characters.`);
  const r = o ? o.slice() : H(32), s = H(16), i = await ei(n, s);
  try {
    const a = o ? await De(e) : null;
    await Wt(e, { v: 1, tries: 0, pin: { salt: G(s), ...await Ka(i, r) }, ...a?.device ? { device: a.device } : {} });
  } finally {
    i.fill(0), n.fill(0);
  }
  return r;
}
async function _y(e, t, o, n) {
  const r = await De(e);
  if (!r) throw new Error("The lock is not on.");
  if (n.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(o)) throw new Error("That is not a device unlock.");
  const s = Ra(n);
  try {
    await Wt(e, { ...r, device: { credentialId: o, ...await Ka(s, t) } });
  } finally {
    s.fill(0);
  }
}
async function Py(e) {
  const t = await De(e);
  t?.device && await Wt(e, { v: 1, tries: t.tries, pin: t.pin });
}
async function Ta(e, t) {
  const o = await De(e);
  if (!o) return { ok: !1, left: 0, removed: !0 };
  const n = o.tries + 1;
  await Wt(e, { ...o, tries: n });
  const r = await t(o);
  return r ? (await Wt(e, { ...o, tries: 0 }), { ok: !0, lockKey: r }) : n >= ye.tries ? (await xt(e), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: ye.tries - n, removed: !1 };
}
function Sy(e, t) {
  return Ta(e, async (o) => {
    const n = Sa(t);
    if (!n) return null;
    const r = await ei(n, j(o.pin.salt));
    try {
      return await Aa(r, o.pin);
    } finally {
      r.fill(0), n.fill(0);
    }
  });
}
function Ky(e, t) {
  return Ta(e, async (o) => {
    if (!o.device || t.length !== 32) return null;
    const n = Ra(t);
    try {
      return await Aa(n, o.device);
    } finally {
      n.fill(0);
    }
  });
}
const dt = "bitlogin:signer-grant:v1:", Na = "bitlogin:signer-grant-device-key:v1", Ce = {
  /** The longest a site BitLogin knows is remembered, in seconds: thirty days from Allow. */
  keepSec: 720 * 3600,
  /** The longest for a site it does not know: seven days. */
  unknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, vr = (e) => e.at ?? e.until - Nn(e.site), Nn = (e) => (D(e) ? He(e) : ai(e) !== null) ? Ce.keepSec : Ce.unknownKeepSec, Ay = /^[0-9a-f]{64}$/u;
function me(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const Io = (e) => D(e) || me(e), Ns = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), Cs = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), Os = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, Ry = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function Be(e, t, o) {
  const n = Io(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || D(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), Math.floor(o) + Nn(n));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const i = await e.getOrCreateDeviceKey(Na), a = JSON.stringify({
      site: n,
      key: Ry(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...Ie(t.profile) ? { profile: Ie(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? En.public.hourly : Ce.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !D(n) && be(t.more).length ? { more: be(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!D(n) && D(t.memberOf) ? { memberOf: D(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...de(t.relays).length ? { relays: de(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-Ce.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-En.sensitive.hourly) } : {}
    }), c = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, i, new TextEncoder().encode(a)), l = { v: 1, iv: Ns(s), ciphertext: Ns(new Uint8Array(c)) };
    return await e.set(dt + n, JSON.stringify(l)), !0;
  } catch {
    return !1;
  }
}
async function _e(e, t, o) {
  const n = Io(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await e.get(dt + n);
    if (!r) return null;
    const s = JSON.parse(r);
    if (s.v !== 1 || typeof s.iv != "string" || typeof s.ciphertext != "string") return null;
    const i = await e.getOrCreateDeviceKey(Na), a = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Os(Cs(s.iv)) }, i, Os(Cs(s.ciphertext))), c = JSON.parse(new TextDecoder().decode(a)), l = (w) => typeof w == "number" && Number.isFinite(w) && w > 0 ? Math.floor(w) : void 0, d = Ie(c.profile), y = c.permissions === void 0 ? void 0 : ao(c.permissions);
    if (y === null || y && (D(n) || !co(n, y)))
      return await e.delete(dt + n), null;
    const f = (w, m) => Array.isArray(w) ? w.filter((v) => typeof v == "number" && Number.isFinite(v)).slice(-m) : [];
    if (c.site !== n || typeof c.key != "string" || !Ay.test(c.key) || typeof c.until != "number") return null;
    if (!(c.until > o) || c.until > o + Ce.keepSec)
      return await e.delete(dt + n), null;
    const h = Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (w) => Number.parseInt(w, 16));
    let p;
    if (c.deviceGrant !== void 0) {
      if (!Rl(c.deviceGrant, P(h), n, o))
        return h.fill(0), await e.delete(dt + n), null;
      p = c.deviceGrant;
    }
    return {
      site: n,
      ...p ? { deviceGrant: p } : {},
      ...c.vr === !0 && !p && c.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(c.key.match(/.{2}/gu) ?? [], (w) => Number.parseInt(w, 16)),
      until: c.until,
      ...typeof c.name == "string" && c.name ? { name: c.name.slice(0, 48) } : {},
      ...d ? { profile: d } : {},
      signed: f(c.signed, y ? En.public.hourly : Ce.signedKept),
      ...f(c.signedPass, Ce.passKept).length ? { signedPass: f(c.signedPass, Ce.passKept) } : {},
      ...!y && !D(n) && be(c.more).length ? { more: be(c.more) } : {},
      ...l(c.at) ? { at: l(c.at) } : {},
      ...!D(n) && D(c.memberOf) ? { memberOf: D(c.memberOf) } : {},
      ...typeof c.device == "string" && /^[0-9a-f]{32}$/u.test(c.device) ? { device: c.device } : {},
      ...de(c.relays).length ? { relays: de(c.relays) } : {},
      ...l(c.checkedAt) ? { checkedAt: l(c.checkedAt) } : {},
      ...l(c.seenAt) ? { seenAt: l(c.seenAt) } : {},
      ...y ? { permissions: y, signedSensitive: f(c.signedSensitive, En.sensitive.hourly) } : {}
    };
  } catch {
    return null;
  }
}
function Ty(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: be(e.more) } : {} }];
}
function Ny(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function Kt(e, t) {
  const o = Io(t);
  if (o)
    try {
      await e.delete(dt + o);
    } catch {
    }
}
const Ca = "bitlogin:signer-handoff:v1", Cy = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerTouch"]), Oy = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], My = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], Iy = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...Oy, ...My]);
function Dy(e, t, o) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && "addOrder" in n != "removeOrder" in n : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && o(n.peerPublicKey) : !0;
}
const Ms = /* @__PURE__ */ new Set([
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
]), xr = /^[0-9a-f]{64}$/;
function Ly(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function xy(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const Oa = /^[0-9a-f]{32}$/u;
function Is(e, t, o, n, r = {}) {
  if (!xr.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = me(n.site), h = ao(n.permissions);
    if (!f || !h || !co(f, h)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: h };
  }
  const i = r.site === void 0 ? "" : me(r.site);
  if (r.site !== void 0 && (!i || s && s.site !== i)) throw new Error("The hand-off names no usable site.");
  const a = Ie(r.profile), c = !!i && r.visitOnly !== !0 && r.remember === !0, l = r.family === void 0 ? "" : D(r.family);
  if (r.family !== void 0 && (!l || s && !He(l) || !c || !pe(i, l))) throw new Error("That is not a family this site may be allowed as.");
  const d = be(r.more);
  if (r.more !== void 0 && (d.length === 0 || !i || s || l)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !i || !gi(i, l || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !vi(r.deviceGrant, { device: P(e), site: i, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new Y(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: Ca, key: Ly(e), ...s ? { app: s } : {}, ...i ? { site: i } : {}, ...a ? { profile: a } : {}, ...c ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...de(r.relays).length ? { relays: de(r.relays) } : {}, ...l ? { family: l } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && Oa.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function Ma(e, t) {
  if (!e || !xr.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const o = new Y(t.slice());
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
  if (r.v !== 1 || r.purpose !== Ca || typeof r.key != "string" || !xr.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = xy(r.key);
  try {
    P(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const i = r.site === void 0 ? null : me(r.site);
  if (i === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const a = Ie(r.profile), c = r.remember === !0 && !!i, l = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = de(r.relays), y = r.family === void 0 ? null : D(r.family);
  if (y === "" || y && (r.app !== void 0 && !He(y) || !c || !pe(i, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = be(r.more);
  if (r.more !== void 0 && (f.length === 0 || !i || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const h = typeof r.device == "string" && Oa.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const v = i ? vi(r.deviceGrant, { device: P(s), site: i, now: Date.now() / 1e3 }) : null;
    if (!v?.ok || r.app !== void 0 || v.origin !== (y || i))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    h.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !i || !gi(i, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    h.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: i, profile: a, remember: c, at: l, relays: d, family: y, more: f, ...h };
  const p = r.app, w = p && typeof p == "object" ? me(p.site) : "", m = p && typeof p == "object" ? ao(p.permissions) : null;
  if (!w || !m || !co(w, m) || i && i !== w)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: w, permissions: m }, site: w, profile: a, remember: c, at: l, relays: d, family: y, more: [], ...h };
}
const Uy = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", $y = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function Fy(e, t) {
  const o = $y(t);
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${Uy}`;
}
function Gy(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, i = { ...s, id: Ic(s) }, a = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(i)) }), c = new Y(se());
  try {
    const l = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return c.signEvent({ kind: 1059, created_at: r - l, tags: [["p", n]], content: c.nip44Encrypt(n, JSON.stringify(a)) });
  } finally {
    c.destroy?.();
  }
}
const Ia = 38e3, Da = "38172", By = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], qy = 8;
function Vy(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== Ia || !s.tags.some((i) => i[0] === "k" && i[1] === Da)))
      for (const i of s.tags) {
        if (i[0] !== "u" || i[2] !== void 0 && i[2] !== "cashu") continue;
        const a = ht(i[1]);
        if (!a || !a.startsWith("https://") || By.includes(a)) continue;
        const c = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !c.has(a) && c.size >= qy || (c.add(a), r.set(s.pubkey, c), (n.get(a) ?? n.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey));
      }
  return [...n].map(([s, i]) => ({ mint: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.mint.localeCompare(i.mint)).slice(0, o);
}
const Ur = 30078, $r = "bitlogin-receipt:", Cn = 300, On = "bitlogin:receipts:v1:";
function Do(e, t) {
  const o = e, n = o?.event;
  if (!n || typeof n != "object" || n.kind !== 30078 || typeof n.content != "string" || n.content.length > 8e3 || !Array.isArray(n.tags) || !N(n)) return null;
  try {
    if (JSON.parse(n.content).buyerPubkey !== t) return null;
  } catch {
    return null;
  }
  return {
    event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((r) => r.map(String)), content: n.content, sig: n.sig },
    title: typeof o?.title == "string" ? o.title.slice(0, 80) : "",
    via: kn(o?.via) || ""
  };
}
async function Lo(e, t) {
  const o = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (i) => {
    try {
      const a = await e.get(i);
      return a ? JSON.parse(t.nip44Decrypt(o, a)) : null;
    } catch {
      return null;
    }
  }, s = await r(On + o);
  for (const i of Array.isArray(s?.ids) ? s.ids.slice(0, Cn) : []) {
    if (typeof i != "string") continue;
    const a = await r(`${On}${o}:${i}`), c = Do(a, o);
    c && c.event.id === i && n.set(i, { ...c, saved: a?.saved === !0 });
  }
  return n;
}
async function xo(e, t, o, n) {
  const r = t.getPublicKey(), s = (i) => t.nip44Encrypt(r, JSON.stringify(i));
  for (const i of n) {
    const a = o.get(i);
    a && await e.set(`${On}${r}:${i}`, s(a));
  }
  await e.set(On + r, s({ ids: [...o.keys()] }));
}
const Mn = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function La(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = Math.floor(e.now ?? Date.now() / 1e3), a = [];
  for (const [c, l] of t) {
    if (l.saved) continue;
    const d = o.signEvent({ kind: Ur, created_at: i, tags: [["d", $r + c]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: l.event, title: l.title, via: l.via })) });
    ee(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (l.saved = !0, a.push(c));
  }
  a.length && await xo(n, o, t, a);
}
async function Wy(e) {
  return Mn(await Lo(e.store, e.signer), !0);
}
async function jy(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Lo(o, t), i = await n.queryQuorum({ kinds: [Ur], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return Mn(s, !0);
  const a = /* @__PURE__ */ new Set(), c = [];
  for (const l of i.outcomes.flatMap((d) => d.events)) {
    if (l.kind !== Ur || l.pubkey !== r || !N(l)) continue;
    const d = l.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith($r)) continue;
    let y;
    try {
      y = Do(JSON.parse(t.nip44Decrypt(r, l.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice($r.length) || (a.add(y.event.id), !(s.has(y.event.id) || s.size >= Cn) && (s.set(y.event.id, { ...y, saved: !0 }), c.push(y.event.id)));
  }
  for (const [l, d] of s)
    a.has(l) !== d.saved && (d.saved = a.has(l), c.push(l));
  return await xo(o, t, s, c), await La(e, s), Mn(s, !1);
}
async function Jy(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, Cn).map((c) => Do(c, r)) : [];
  if (s.length === 0 || s.some((c) => !c)) throw new Error("That is not a receipt of this account's.");
  const i = await Lo(n, o), a = [];
  for (const c of s)
    if (!i.has(c.event.id)) {
      if (i.size >= Cn) throw new Error("This account keeps as many receipts as it can.");
      i.set(c.event.id, { ...c, saved: !1 }), a.push(c.event.id);
    }
  return await xo(n, o, i, a), await La(e, i).catch(() => {
  }), Mn(i, !1);
}
function xa(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = li(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = kn(t.service);
  return n ? { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: kn(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0 } : null;
}
const Ua = (e) => Array.isArray(e) ? e.map(xa).filter((t) => !!t).slice(-20) : [], Fr = 30078, Gr = "bitlogin-pay-settings", $a = "bitlogin:pay-settings:v1:";
async function Fa({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get($a + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: lo(r.limitSats), orders: Ua(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const In = ({ signer: e, store: t }, o) => t.set($a + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Ga(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: Fr, created_at: Math.floor(t.at), tags: [["d", Gr]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return ee(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
async function Hy(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Fa(e);
  const s = await o.queryQuorum({ kinds: [Fr], authors: [n], "#d": [Gr], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const i = s.outcomes.flatMap((c) => c.events).filter((c) => c.kind === Fr && c.pubkey === n && c.tags.some((l) => l[0] === "d" && l[1] === Gr) && N(c)).sort((c, l) => l.created_at - c.created_at)[0];
    let a = null;
    try {
      const c = i ? JSON.parse(t.nip44Decrypt(n, i.content)) : null;
      c && (a = { limitSats: lo(c.limitSats), orders: Ua(c.orders), at: typeof c.at == "number" ? c.at : i.created_at, saved: !0 });
    } catch {
      a = null;
    }
    a && (!r || a.at > r.at) ? (r = a, await In(e, r)) : r && (!r.saved || !a) && (r.saved = await Ga(e, r), await In(e, r));
  }
  return { limitSats: r?.limitSats ?? ci.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function zy(e, t) {
  const o = t ?? {}, n = await Fa(e), r = { limitSats: n?.limitSats ?? ci.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (lo(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = xa({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    r.orders = [...r.orders.filter((i) => !(i.listing === s.listing && i.service === s.service)), s].slice(-20);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else throw new Error("That is not a change this wallet keeps.");
  return await In(e, r), r.saved = await Ga(e, r).catch(() => !1), r.saved && await In(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const Qy = { enough: 2, graceMs: 700 };
function Yy(e, t, o = Qy) {
  const n = e.map((s) => t(s)), r = (s, i) => new Promise((a) => {
    const c = [];
    let l = n.length, d = 0, y = null, f = !1;
    const h = () => {
      f || (f = !0, y && clearTimeout(y), a(c));
    };
    if (l === 0) return h();
    for (const p of n)
      s(p).then((w) => {
        f || (c.push(w), i(w) && d++);
      }).catch(() => {
      }).finally(() => {
        if (l--, l === 0) return h();
        d >= Math.min(o.enough, n.length) && !y && (y = setTimeout(h, o.graceMs));
      });
  });
  return {
    relayUrls: [...e],
    async queryQuorum(s, i) {
      const a = await r((c) => c.queryQuorum(s, i), (c) => c.respondedCount > 0);
      return { outcomes: a.flatMap((c) => c.outcomes), respondedCount: a.reduce((c, l) => c + l.respondedCount, 0) };
    },
    async publishAll(s, i) {
      return (await r((a) => a.publishAll(s, i), (a) => a.some((c) => c.result.ok))).flat();
    },
    closeAll() {
      for (const s of n) s.closeAll();
    }
  };
}
const Br = 30078, qr = "bitlogin-drive:", Ot = 10063, Xy = 24242, Ut = "bitlogin:drive:v1:", Zy = { autoPaySats: 0, at: 0, saved: !0 }, Uo = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function $o(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...Zy } }, r = async (a) => {
    try {
      const c = await e.get(a);
      return c ? JSON.parse(t.nip44Decrypt(o, c)) : null;
    } catch {
      return null;
    }
  }, s = await r(Ut + o);
  if (!s) return n;
  for (const a of Array.isArray(s.folders) ? s.folders.slice(0, fo.folders + 1) : []) {
    if (typeof a != "string") continue;
    const c = await r(`${Ut}${o}:${a}`), l = yo(c?.folder);
    l && n.folders.set(l.id, { folder: l, saved: c?.saved === !0 });
  }
  for (const a of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(a) && typeof a[0] == "string" && typeof a[1] == "number" && n.removed.set(a[0], a[1]);
  const i = s.settings;
  return n.settings = { ...Uo(i), at: typeof i?.at == "number" ? i.at : 0, saved: i?.saved !== !1 }, n;
}
async function Fo(e, t, o, n, r = []) {
  const s = t.getPublicKey(), i = (a) => t.nip44Encrypt(s, JSON.stringify(a));
  for (const a of n) {
    const c = o.folders.get(a);
    c && await e.set(`${Ut}${s}:${a}`, i(c));
  }
  for (const a of r) await e.delete(`${Ut}${s}:${a}`).catch(() => {
  });
  await e.set(Ut + s, i({ folders: [...o.folders.keys()], removed: [...o.removed], settings: o.settings }));
}
const gr = (e, t) => ee(e) >= Math.min(2, t);
function mr(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: Br, created_at: Math.floor(n), tags: [["d", qr + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const Dn = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function Ba(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, i = [];
  for (const [a, c] of t.folders)
    c.saved || !gr(await r.publishAll(mr(o, a, { v: 1, folder: c.folder }, Math.max(s, c.folder.at)), 6e3).catch(() => []), r.relayUrls.length) || (c.saved = !0, i.push(a));
  for (const [a, c] of [...t.removed])
    gr(await r.publishAll(mr(o, a, { v: 1, deleted: !0, at: c }, Math.max(s, c)), 6e3).catch(() => []), r.relayUrls.length) && t.removed.delete(a);
  t.settings.saved || gr(await r.publishAll(mr(o, "settings", { v: 1, settings: { autoPaySats: t.settings.autoPaySats }, at: t.settings.at }, Math.max(s, t.settings.at)), 6e3).catch(() => []), r.relayUrls.length) && (t.settings.saved = !0), await Fo(n, o, t, i);
}
async function ef(e) {
  return Dn(await $o(e.store, e.signer), !0);
}
async function tf(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await $o(o, t), i = await n.queryQuorum({ kinds: [Br], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!i || i.respondedCount === 0) return Dn(s, !0);
  const a = /* @__PURE__ */ new Map();
  for (const d of i.outcomes.flatMap((y) => y.events)) {
    if (d.kind !== Br || d.pubkey !== r || !N(d)) continue;
    const y = d.tags.find((h) => h[0] === "d")?.[1];
    if (typeof y != "string" || !y.startsWith(qr)) continue;
    const f = y.slice(qr.length);
    (!a.has(f) || a.get(f).created_at < d.created_at) && a.set(f, d);
  }
  const c = [], l = [];
  for (const [d, y] of a) {
    let f;
    try {
      f = JSON.parse(t.nip44Decrypt(r, y.content));
    } catch {
      continue;
    }
    if (d === "settings") {
      const w = typeof f.at == "number" ? f.at : y.created_at;
      (s.settings.saved || w > s.settings.at) && (s.settings = { ...Uo(f.settings), at: w, saved: !0 });
      continue;
    }
    const h = s.folders.get(d);
    if (f.deleted === !0) {
      const w = typeof f.at == "number" ? f.at : y.created_at;
      h && (h.saved || h.folder.at <= w) && (s.folders.delete(d), l.push(d)), s.removed.delete(d);
      continue;
    }
    const p = yo(f.folder);
    !p || p.id !== d || s.removed.has(d) || h && !h.saved && h.folder.at >= p.at || h && h.saved && h.folder.at >= p.at || (s.folders.set(d, { folder: p, saved: !0 }), c.push(d));
  }
  for (const [d, y] of s.folders) a.has(d) || (y.saved = !1);
  return await Fo(o, t, s, c, l), await Ba(e, s), Dn(s, !1);
}
async function nf(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(yo);
  if (s.some((l) => !l)) throw new Error("That is not a folder this drive can keep.");
  const i = await $o(n, o), a = [], c = [];
  for (const l of s)
    i.folders.set(l.id, { folder: l, saved: !1 }), i.removed.delete(l.id), a.push(l.id);
  for (const l of t.remove ?? [])
    typeof l != "string" || !/^[0-9a-f]{16}$/u.test(l) || (i.folders.delete(l), i.removed.set(l, Math.floor(r)), c.push(l));
  if (i.folders.size > fo.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (i.settings = { ...Uo(t.settings), at: Math.floor(r), saved: !1 }), await Fo(n, o, i, a, c), await Ba(e, i), Dn(i, !1);
}
function rf(e, t, o = Date.now() / 1e3) {
  const n = ho(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const i = e.signEvent({
    kind: Xy,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), a = new TextEncoder().encode(JSON.stringify(i));
  let c = "";
  for (const l of a) c += String.fromCharCode(l);
  return btoa(c).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const qa = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => ho(t[1])).filter(Boolean))];
function of(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === Ot && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const i of qa(s).filter((a) => a.startsWith("https://")).slice(0, 6)) (r.get(i) ?? r.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey);
  return [...r].map(([s, i]) => ({ server: s, by: i.size, byFollowed: [...i].filter((a) => t.has(a)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, i) => i.byFollowed - s.byFollowed || i.by - s.by || s.server.localeCompare(i.server)).slice(0, o);
}
const sf = "bitlogin/ecash-seed/v1", af = "nut13";
function Ds(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return Et(Wn(jn(sf), e), af, 64);
}
const Vr = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Va = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, Go = 2 ** 31 - 1, Ls = Hl;
function Bo(e, t) {
  return typeof Ls == "function" ? Ls(e, t) : (o) => ({ secret: jl(e, t, o), blindingFactor: Wl(e, t, o) });
}
function qo(e, t) {
  const o = e(t), n = new TextEncoder().encode(Vr(o.secret)), { r, B_: s } = Jl(n, BigInt(`0x${Vr(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const Wa = (e) => {
  if (typeof e != "string" || !Va.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function cf(e, t, o, n) {
  const r = Wa(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(o) || o < 1 || o + n > Go) throw new Error("That counter is out of range.");
  const s = Bo(e, r), i = [];
  for (let a = o; a < o + n; a++)
    try {
      i.push({ counter: a, id: r, B_: qo(s, a).B_ });
    } catch {
    }
  return i;
}
const xs = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function Vo(e, t) {
  const o = t?.keys;
  if (!o || typeof o != "object" || Object.keys(o).length === 0 || Object.keys(o).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? fs(o, { versionByte: 0 }) : fs(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function lf(e, t, o, n) {
  const r = Wa(t), s = Vo(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const i = n.map((l) => l?.counter);
  if (new Set(i).size !== i.length) throw new Error("Each counter is finished once.");
  const a = Bo(e, r), c = { id: r, keys: s };
  return n.map((l) => {
    if (!Number.isSafeInteger(l?.counter) || l.counter < 1 || l.counter >= Go || !Number.isSafeInteger(l.amount) || l.amount < 1 || typeof l.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(l.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = qo(a, l.counter);
    if (!(typeof l.dleq?.e == "string" && typeof l.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!ql({ e: xs(l.dleq.e), s: xs(l.dleq.s) }, yr(y.B_), yr(l.C_), yr(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new Vl({ amount: ys.from(l.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: ys.from(l.amount), C_: l.C_ }, c);
  });
}
function ja(e, t, o, n) {
  if (typeof t != "string" || !Va.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((a) => Number.isSafeInteger(a) && a > 0 && a <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > Go) throw new Error("That counter is out of range.");
  const r = [], s = Bo(e, t);
  let i = n;
  for (const a of o)
    for (; ; ) {
      const c = i++;
      try {
        const l = qo(s, c);
        r.push({ amount: a, id: t, B_: l.B_, blindingFactor: l.r.toString(16).padStart(64, "0"), secret: Vr(l.secret), counter: c });
        break;
      } catch (l) {
        if (i - n > o.length * 2) throw l;
      }
    }
  return { outputs: r, next: i };
}
const Qn = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, rt = (e) => {
  if (typeof e != "string" || !Qn.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, Yn = (e, t) => `bitlogin:ecash-lane:v1:${e}:${rt(t)}`, uf = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, Ja = (e) => `bitlogin:ecash-counters:v1:${e}`, jt = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, Ha = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", Xn = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(Ha), { code: "no-seed-here" })), Wo = (e) => `bitlogin:ecash-seed:${e}`;
async function Zn(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function Pt(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function tn(e, t) {
  return di(await Zn(e, Yn(e.signer.getPublicKey(), t)));
}
const nn = (e) => {
  if (!e.lock) throw Object.assign(new Error(Ha), { code: "no-seed-here" });
};
async function df(e, t) {
  return nn(e), tn(e, t);
}
async function yf(e, t, o, n) {
  nn(e);
  const r = e.seed();
  try {
    return cf(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function ff(e, t, o, n) {
  nn(e);
  const r = rt(t);
  await Ho(e, r, o);
  const s = e.seed();
  try {
    return lf(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const za = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), Qa = (e) => `bitlogin:ecash-keypins:v1:${e}`, Wr = /^[0-9a-f]{64}$/u, Ya = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(jn(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function er(e) {
  const t = await Zn(e, Qa(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!Qn.test(n)) continue;
    typeof r == "string" && Wr.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && Wr.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const jo = (e, t) => Pt(e, Qa(e.signer.getPublicKey()), t), hf = "These aren't the keys this mint's keyset was first used with here.", Us = /* @__PURE__ */ new Map();
function Jo(e, t) {
  const o = e.signer.getPublicKey(), n = jt();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (Us.get(o) ?? Promise.resolve()).then(t, t);
  return Us.set(o, r.catch(() => {
  })), r;
}
async function Ho(e, t, o) {
  Vo(t, o);
  const n = Ya(o);
  return Jo(e, async () => {
    const r = await er(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(hf), { code: "pin-mismatch" });
    r[t] || await jo(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function pf(e, t, o) {
  const n = rt(t);
  Vo(n, o);
  const r = { hash: Ya(o), at: Math.floor(Date.now() / 1e3) };
  return Jo(e, async () => {
    const s = await er(e), i = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await jo(e, { ...s, [n]: { hash: r.hash, at: i } }), { hash: r.hash, at: i };
  });
}
function wf(e, t) {
  return Jo(e, async () => {
    const o = await er(e), n = t.filter((r) => Qn.test(r.keysetId) && Wr.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await jo(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function vf(e, t, o) {
  const n = Yn(e.signer.getPublicKey(), t), r = di(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await tn(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await Pt(e, n, r), await zo(e, t, r), r);
}
async function Xa(e) {
  const t = await Zn(e, Ja(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!Qn.test(n) || !r || typeof r != "object"))
      for (const [s, i] of Object.entries(r)) ui(Number(s)) && Number.isSafeInteger(i) && ((o[n] ??= {})[s] = i);
  return o;
}
const $s = /* @__PURE__ */ new Map();
async function zo(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const a = await Xa(e), c = a[t] ??= {};
    (c[String(o.lane)] ?? 0) >= o.next || (c[String(o.lane)] = o.next, await Pt(e, Ja(n), a));
  }, s = jt();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const i = ($s.get(n) ?? Promise.resolve()).then(r, r);
  return $s.set(n, i.catch(() => {
  })), i;
}
function gf(e, t, o) {
  const n = rt(t);
  return ui(o) ? Xn(e, Wo(n), async () => {
    const r = await tn(e, n);
    if (r) return r;
    const s = { lane: o, next: Lc(o) };
    return await Pt(e, Yn(e.signer.getPublicKey(), n), s), await zo(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function mf(e, t, o, n) {
  nn(e);
  const r = rt(t);
  return await Ho(e, r, n), Xn(e, Wo(r), async () => {
    const s = await tn(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const i = e.seed();
    let a;
    try {
      a = ja(i, r, o, s.next);
    } finally {
      i.fill(0);
    }
    if (a.next - 1 > yi(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const c = { lane: s.lane, next: a.next };
    return await Pt(e, Yn(e.signer.getPublicKey(), r), c), await zo(e, r, c), { outputs: a.outputs.map(za), from: s.next, next: a.next };
  });
}
function bf(e, t, o) {
  const n = rt(t);
  return Number.isSafeInteger(o) ? Xn(e, Wo(n), async () => {
    const r = await tn(e, n);
    return !r || o <= r.next ? r : vf(e, n, { lane: r.lane, next: Math.min(o, yi(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function kf(e, t, o) {
  nn(e);
  const n = rt(t);
  return await Ho(e, n, o), Xn(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = uf(e.signer.getPublicKey(), n), s = await Zn(e, r), i = Number.isSafeInteger(s?.next) && s.next >= Zo ? s.next : Zo;
    if (i > xc) throw new Error("Every trial counter of this keyset has been used.");
    const a = e.seed();
    let c;
    try {
      c = ja(a, n, [1], i);
    } finally {
      a.fill(0);
    }
    return await Pt(e, r, { next: c.next }), za(c.outputs[0]);
  });
}
const Fs = /* @__PURE__ */ new Map();
function ke(e, t) {
  const o = e.getPublicKey(), n = jt();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (Fs.get(o) ?? Promise.resolve()).then(t, t);
  return Fs.set(o, r.catch(() => {
  })), r;
}
const Za = "bitlogin:ecash:v1:", Jt = (e) => e.startsWith("local:"), ec = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`;
async function te(e, t) {
  const o = t.getPublicKey();
  try {
    const n = await e.get(Za + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? uo(r.wallet) : null, i = [];
    for (const a of Array.isArray(r.tokens) ? r.tokens : []) {
      const c = a, l = fi(c.proofs);
      typeof c.event == "string" && c.event.length <= 80 && ht(c.mint) && l?.length && i.push({ event: c.event, mint: ht(c.mint), proofs: l });
    }
    return { wallet: s, tokens: i, ...Number.isSafeInteger(r.walletAt) ? { walletAt: r.walletAt } : {}, ...r.walletUnsent === !0 ? { walletUnsent: !0 } : {} };
  } catch {
    return { wallet: null, tokens: [] };
  }
}
async function Le(e, t, o) {
  const n = t.getPublicKey();
  await e.set(Za + n, t.nip44Encrypt(n, JSON.stringify({ wallet: o.wallet ? hi(o.wallet) : null, tokens: o.tokens, ...o.walletAt ? { walletAt: o.walletAt } : {}, ...o.walletUnsent ? { walletUnsent: !0 } : {} })));
}
const Ln = (e, t) => ee(e) >= Math.min(2, t);
function tc(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: lt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, Vc(t)) });
}
function Ef(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const xe = (e, t) => ({
  mints: e.wallet?.mints ?? [],
  tokens: Ef(e.tokens),
  offline: t,
  unsaved: e.tokens.some((o) => Jt(o.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function Ht(e) {
  return Object.entries(await er(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function tr(e) {
  const t = await Xa(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function nc(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function zt(e, t, o = [], n = []) {
  const r = Gc(e.trials, ...t.map((y) => y?.trials)), s = Bc(e.counters, ...t.map((y) => y?.counters), o), i = qc(n, e.pins, ...t.map((y) => y?.pins)), { trials: a, counters: c, pins: l, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...i.length ? { pins: i } : {} };
}
async function _f(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), i = await tr(e), a = await te(n, o);
  if (!a.wallet || nc(a.wallet, zt(a.wallet, [], i, await Ht(e)))) return null;
  const l = ((await r.queryQuorum({ kinds: [qt], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((p) => p.events).filter((p) => p.kind === qt && p.pubkey === s && N(p)).sort((p, w) => w.created_at - p.created_at || p.id.localeCompare(w.id))[0];
  let d = null;
  try {
    d = l ? uo(o.nip44Decrypt(s, l.content)) : null;
  } catch {
    d = null;
  }
  const y = await Ht(e), f = await ke(o, async () => {
    const p = await te(n, o);
    if (!p.wallet) return null;
    const w = !!d && !!l && l.created_at >= (p.walletAt ?? 0), m = zt(w ? d : p.wallet, [p.wallet, d], i, y), v = rr(t, Math.max(p.walletAt ?? 0, l?.created_at ?? 0));
    return await Le(n, o, { ...p, wallet: m, walletAt: v, walletUnsent: !0 }), { wallet: m, at: v };
  });
  if (!f) return null;
  const h = await nr(e, f.wallet, f.at);
  return ke(o, async () => {
    const p = await te(n, o);
    return h && p.walletAt === f.at && (delete p.walletUnsent, await Le(n, o, p)), p;
  });
}
async function nr(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: qt, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, hi(t)) });
  return Ln(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function Pf(e) {
  return xe(await te(e.store, e.signer), !0);
}
async function Sf(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await te(o, t), [i, a, c] = await Promise.all([
    n.queryQuorum({ kinds: [qt], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [lt], authors: [r], limit: ze.tokens }, 6e3),
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(lt)], limit: ze.tokens }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!a || !i || !c || a.respondedCount === 0) return xe(s, !0);
  const l = (E, K) => E.filter((x) => x.kind === K && x.pubkey === r && N(x)), d = (E) => {
    try {
      return t.nip44Decrypt(r, E.content);
    } catch {
      return null;
    }
  }, y = l(i.outcomes.flatMap((E) => E.events), qt).sort((E, K) => K.created_at - E.created_at || E.id.localeCompare(K.id))[0], f = y && uo(d(y) ?? "") || null, p = !!s.wallet && (!y || (s.walletAt ?? 0) > y.created_at) ? s.wallet : f ?? s.wallet;
  f?.pins?.length && await wf(e, f.pins).catch(() => {
  });
  const w = p ? zt(p, [f, s.wallet], await tr(e), await Ht(e)) : null, m = new Set(l(c.outcomes.flatMap((E) => E.events), 5).flatMap((E) => E.tags.filter((K) => K[0] === "e" && typeof K[1] == "string").map((K) => K[1]))), v = /* @__PURE__ */ new Map();
  for (const E of l(a.outcomes.flatMap((K) => K.events), lt)) v.set(E.id, E);
  const k = [...v.values()].flatMap((E) => {
    const K = Uc(d(E) ?? "");
    return K ? [{ event: E.id, created_at: E.created_at, ...K }] : [];
  }), _ = $c(k, m), b = new Set(_.map((E) => E.event)), O = new Set(_.flatMap((E) => E.proofs.map((K) => K.secret))), T = new Set(k.flatMap((E) => E.del)), $ = new Map(k.map((E) => [E.event, E.proofs.map((K) => K.secret)])), F = (E) => a.outcomes.every((K) => {
    const x = new Set(K.events.map((J) => J.id));
    if (!x.has(E)) return !0;
    const Ee = new Set([...x].filter((J) => J !== E && b.has(J)).flatMap((J) => $.get(J) ?? []));
    return ($.get(E) ?? []).every((J) => Ee.has(J));
  }), B = k.filter((E) => !b.has(E.event) && !m.has(E.event) && !T.has(E.event) && E.proofs.length > 0 && E.proofs.every((K) => O.has(K.secret)) && F(E.event));
  if (B.length) {
    const E = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...B.map((K) => ["e", K.event]), ["k", String(lt)]], content: "" });
    await n.publishAll(E, 6e3).catch(() => []);
  }
  const V = new Set(_.flatMap((E) => E.proofs.map((K) => K.secret)));
  let W = Math.max(y?.created_at ?? 0, s.walletAt ?? 0) || void 0, Ue = !1;
  if (w && !nc(f, w)) {
    const E = rr(e.now ?? Date.now() / 1e3, W);
    await nr(e, w, E) ? W = E : Ue = !0;
  }
  const ot = { wallet: w, tokens: [..._], ...W ? { walletAt: W } : {}, ...Ue ? { walletUnsent: Ue } : {} }, yc = new Set(k.flatMap((E) => E.del));
  for (const E of s.tokens.filter((K) => !Jt(K.event))) {
    if (v.has(E.event) || m.has(E.event) || yc.has(E.event)) continue;
    const K = E.proofs.filter((x) => !V.has(x.secret));
    if (K.length !== 0) {
      for (const x of K) V.add(x.secret);
      ot.tokens.push({ event: E.event, mint: E.mint, proofs: K });
    }
  }
  const sr = /* @__PURE__ */ new Map();
  for (const E of s.tokens.filter((K) => Jt(K.event))) {
    const K = E.proofs.filter((x) => !V.has(x.secret));
    for (const x of K) V.add(x.secret);
    K.length && sr.set(E.mint, [...sr.get(E.mint) ?? [], ...K]);
  }
  const ir = [];
  for (const [E, K] of sr) for (let x = 0; x < K.length; x += ze.proofsWritten) ir.push({ mint: E, proofs: K.slice(x, x + ze.proofsWritten) });
  const fc = e.now ?? Date.now() / 1e3, Yo = ir.map((E) => tc(t, E, fc)), hc = await Promise.all(Yo.map(async (E) => Ln(await n.publishAll(E, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [E, K] of ir.entries()) ot.tokens.push({ event: hc[E] ? Yo[E].id : ec(), ...K });
  const pc = await ke(t, async () => {
    const E = await te(o, t), K = new Set(s.tokens.map((Ee) => Ee.event)), x = new Set(ot.tokens.flatMap((Ee) => Ee.proofs.map((J) => J.secret)));
    for (const Ee of E.tokens.filter((J) => !K.has(J.event))) {
      const J = Ee.proofs.filter((ar) => !x.has(ar.secret));
      J.length && ot.tokens.push({ ...Ee, proofs: J });
      for (const ar of J) x.add(ar.secret);
    }
    return await Le(o, t, ot), ot;
  });
  return xe(pc, !1);
}
const rr = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function rc(e, t) {
  return ke(e.signer, async () => {
    const o = await te(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await Le(e.store, e.signer, n), n;
  });
}
async function Kf(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(ht).filter(Boolean))];
  if (r.length === 0 || r.length > ze.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await tr(e), i = await Ht(e), { wallet: a, at: c } = await ke(o, async () => {
    const d = await te(n, o), y = (d.wallet?.trials ?? []).filter((p) => r.includes(p.mint)), f = zt({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, i), h = rr(e.now ?? Date.now() / 1e3, d.walletAt);
    return await Le(n, o, { ...d, wallet: f, walletAt: h, walletUnsent: !0 }), { wallet: f, at: h };
  });
  if (!await nr(e, a, c)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return xe(await rc(e, c), !1);
}
async function Af(e, t, o) {
  const { signer: n, store: r, relays: s } = e, i = e.now ?? Date.now() / 1e3, a = new Set(t.destroy.filter((b) => typeof b == "string" && b.length <= 80)), c = t.keep.map((b) => ({ mint: ht(b.mint), proofs: fi(b.proofs, 5e3) }));
  if (c.some((b) => !b.mint || !b.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const l = await ke(n, async () => {
    const b = await te(r, n);
    {
      const F = /* @__PURE__ */ new Set();
      for (const B of b.tokens.filter((V) => !a.has(V.event))) {
        Jt(B.event) && B.proofs.length && B.proofs.every((V) => F.has(V.secret)) && a.add(B.event);
        for (const V of B.proofs) F.add(V.secret);
      }
    }
    const O = new Set(b.tokens.filter((F) => !a.has(F.event)).flatMap((F) => F.proofs.map((B) => B.secret))), T = c.flatMap((F) => {
      const B = [], V = F.proofs.filter((W) => !O.has(W.secret));
      for (let W = 0; W < V.length; W += ze.proofsWritten) B.push({ event: ec(), mint: F.mint, proofs: V.slice(W, W + ze.proofsWritten) });
      return B;
    }), $ = { wallet: b.wallet, tokens: [...b.tokens.filter((F) => !a.has(F.event)), ...T], ...b.walletAt ? { walletAt: b.walletAt } : {}, ...b.walletUnsent ? { walletUnsent: !0 } : {} };
    return await Le(r, n, $), { added: T, next: $ };
  }), { added: d } = l;
  o?.(xe(l.next, !1));
  const y = [...a].filter((b) => !Jt(b)), f = d.map((b, O) => tc(n, { mint: b.mint, proofs: b.proofs, ...y.length && O === 0 ? { del: y } : {} }, i)), h = n.getPublicKey(), p = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: _n, created_at: Math.floor(i), tags: [], content: n.nip44Encrypt(h, Fc({ ...t.history, created: f.map((b) => b.id), destroyed: y })) }) : null, [w, m] = await Promise.all([
    Promise.all(f.map(async (b) => Ln(await s.publishAll(b, 6e3).catch(() => []), s.relayUrls.length))),
    p ? s.publishAll(p, 6e3).then((b) => Ln(b, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), v = await ke(n, async () => {
    const b = await te(r, n), O = new Map(d.flatMap((T, $) => w[$] ? [[T.event, f[$].id]] : []));
    for (const T of b.tokens) O.has(T.event) && (T.event = O.get(T.event));
    return await Le(r, n, b), b;
  }), k = w.every(Boolean);
  if (p && m && !k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [["e", p.id], ["k", String(_n)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  if (y.length && k) {
    const b = n.signEvent({ kind: 5, created_at: Math.floor(i), tags: [...y.map((O) => ["e", O]), ["k", String(lt)]], content: "" });
    await s.publishAll(b, 6e3).catch(() => []);
  }
  const _ = await _f(e, i);
  return xe(_ ? { ...v, wallet: _.wallet, ..._.walletAt ? { walletAt: _.walletAt } : {}, walletUnsent: !!_.walletUnsent } : v, !1);
}
async function Rf(e, t) {
  const { signer: o, store: n } = e, r = t, s = ht(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const i = r.keysetId, a = r.outcome, c = await tr(e), l = await Ht(e), { wallet: d, at: y } = await ke(o, async () => {
    const f = await te(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const h = rr(e.now ?? Date.now() / 1e3, f.walletAt), p = zt({ ...f.wallet, trials: Wc(f.wallet.trials, { mint: s, keysetId: i, outcome: a, at: h }) }, [], c, l);
    return await Le(n, o, { ...f, wallet: p, walletAt: h, walletUnsent: !0 }), { wallet: p, at: h };
  });
  return await nr(e, d, y) ? xe(await rc(e, y), !1) : xe(await ke(o, () => te(n, o)), !1);
}
const Qo = "bitlogin:signer-guest:v1:", or = "bitlogin:signer-grant-device-key:v1", xn = (e) => btoa(String.fromCharCode(...e)), Un = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), $n = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function oc(e) {
  const t = await Hn(e);
  try {
    return Vn(t);
  } finally {
    R(t);
  }
}
async function Je(e, t) {
  const o = D(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(Qo + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(or), i = await crypto.subtle.decrypt({ name: "AES-GCM", iv: $n(Un(r.iv)) }, s, $n(Un(r.ciphertext))), a = JSON.parse(new TextDecoder().decode(i));
    return a.family !== o || typeof a.phrase != "string" ? null : { key: await oc(a.phrase), phrase: a.phrase };
  } catch {
    return null;
  }
}
async function Tf(e, t) {
  const o = D(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await Je(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const r = Di(ri()), s = await e.getOrCreateDeviceKey(or), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(Qo + o, JSON.stringify({ v: 1, iv: xn(i), ciphertext: xn(new Uint8Array(a)) }));
  const c = await Je(e, o);
  if (!c) throw new Error("The guest could not be kept here.");
  return c;
}
async function Gs(e, t) {
  const o = D(t);
  o && await e.delete(Qo + o);
}
const Fn = "bitlogin:paired-guest:v1", Nf = 1200;
async function Cf(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await oc(t);
  let r;
  try {
    r = P(n);
  } finally {
    R(n);
  }
  const s = await e.getOrCreateDeviceKey(or), i = crypto.getRandomValues(new Uint8Array(12)), a = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(Fn, JSON.stringify({ v: 1, iv: xn(i), ciphertext: xn(new Uint8Array(a)) })), r;
}
async function Of(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(Fn);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(or), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: $n(Un(n.iv)) }, r, $n(Un(n.ciphertext))), i = JSON.parse(new TextDecoder().decode(s));
    return typeof i.phrase != "string" || typeof i.at != "number" || t - i.at > Nf || t < i.at - 60 ? (await e.delete(Fn), null) : i.phrase;
  } catch {
    return null;
  }
}
async function Mf(e) {
  await e.delete(Fn);
}
async function sc(e, t, o) {
  const n = Xl(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...bn(t), ...bn(o)])));
  return Array.from(await bc(n, r, eu), (s) => s.toString(16).padStart(2, "0")).join("");
}
const Z = () => Math.floor(Date.now() / 1e3);
async function jr(e, t, o) {
  const n = /* @__PURE__ */ new Set(), r = [], s = [];
  return await Promise.all(
    e.map(async (i) => {
      try {
        const a = new Xt(i);
        r.push(a), s.push(
          await a.subscribeLive(t, (c) => {
            n.has(c.id) || (n.add(c.id), o(c));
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
const ic = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= Z();
};
async function Bs(e) {
  const t = se(), o = P(t), n = new Y(t.slice()), r = Nr(e.code) || Ql(), s = Yl(), i = await sc(r, s, o), a = bi(r, s, o), c = Z() + Math.min(e.ttlSec ?? Cr, Cr), l = new M([...e.relayUrls]);
  let d = "waiting", y, f, h, p = null, w = () => {
  }, m = null, v = null;
  const k = (b) => {
    d === "paired" || d === "ended" || d === "expired" || (d = b, m && clearInterval(m), v && clearTimeout(v), w(), l.closeAll(), n.destroy?.(), R(t));
  }, _ = () => {
    if (d !== "waiting" && d !== "found") return;
    const b = n.signEvent({
      kind: yt,
      created_at: Z(),
      tags: [[Zl, i], ["nswp:origin", e.site], ["expiration", String(c)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: a, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {} })
    });
    l.publishAll(b, 4e3).catch(() => []);
  };
  return w = await jr(e.relayUrls, { kinds: [yt], "#p": [o], since: Z() - 10 }, (b) => {
    if (d !== "waiting" && d !== "found" && d !== "picked" || ic(b)) return;
    let O = null;
    try {
      const $ = JSON.parse(b.content);
      typeof $.senderPublicKey == "string" && typeof $.payload == "string" && (O = $);
    } catch {
      O = null;
    }
    if (O) {
      if (d !== (e.create ? "picked" : "found") || b.pubkey !== p) return;
      if (e.to) {
        h = O, k("paired");
        return;
      }
      try {
        f = Ma(O, t);
      } catch {
        return;
      }
      k("paired");
      return;
    }
    let T;
    try {
      T = JSON.parse(n.nip44Decrypt(b.pubkey, b.content));
    } catch {
      return;
    }
    if (d === "waiting" && Number.isSafeInteger(T.found) && T.found >= 10 && T.found <= 99) {
      if (Nr(T.code) !== r) return;
      p = b.pubkey, y = e.create ? mi() : T.found, d = "found";
      return;
    }
    if (e.create && d === "found" && b.pubkey === p && T.pick !== void 0) {
      if (T.pick !== y) return k("ended");
      d = "picked", v && clearTimeout(v), v = setTimeout(() => k("expired"), tu * 1e3);
      return;
    }
    T.end === !0 && b.pubkey === p && k("ended");
  }), _(), m = setInterval(_, e.republishMs ?? 2e3), v = setTimeout(() => k("expired"), Math.max(0, c - Z()) * 1e3), {
    code: r,
    expires: c,
    state: () => ({ status: d, ...y !== void 0 ? { number: y } : {}, ...f ? { opened: f } : {}, ...h ? { sealed: h } : {}, ...d === "picked" && p ? { phone: p } : {} }),
    async send(b) {
      if (d !== "picked" || !p) throw new Error("No phone typed this headset's number.");
      const O = n.signEvent({ kind: yt, created_at: Z(), tags: [["p", p], ["expiration", String(Z() + ki)]], content: b });
      await l.publishAll(O, 6e3);
    },
    cancel: () => k("ended")
  };
}
function If(e) {
  const t = new Y(se()), o = /* @__PURE__ */ new Map(), n = async (r, s) => {
    const i = new M([...e.relayUrls]);
    try {
      const a = t.signEvent({ kind: yt, created_at: Z(), tags: [["p", r.key], ["e", r.id], ["expiration", String(Z() + ki)]], content: s });
      await i.publishAll(a, 6e3);
    } finally {
      i.closeAll();
    }
  };
  return {
    async find(r, { waitMs: s = 6e3, settleMs: i = 2e3 } = {}) {
      const a = Nr(r);
      if (!a) return [];
      const c = /* @__PURE__ */ new Map();
      await new Promise((d) => {
        let y = null, f = () => {
        };
        const h = () => {
          f(), d();
        }, p = setTimeout(h, s);
        jr(e.relayUrls, { kinds: [yt], since: Z() - Cr }, (w) => {
          const m = nu(w, Z());
          if (!m || m.hint !== bi(a, m.salt, m.key)) return;
          const v = c.get(m.key);
          (!v || v.at <= m.at) && c.set(m.key, m), y || (y = setTimeout(() => {
            clearTimeout(p), h();
          }, i));
        }).then((w) => f = w);
      });
      const l = [];
      for (const d of [...c.values()].sort((y, f) => f.at - y.at).slice(0, zl))
        await sc(a, d.salt, d.key) === d.hash && (o.set(d.key, a), l.push(d));
      return l;
    },
    async found(r) {
      const s = o.get(r.key);
      if (!s) throw new Error("That headset wasn't found by its code here.");
      const i = mi();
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
      return new Promise((c) => {
        let l = () => {
        }, d = !1;
        const y = (h) => {
          d || (d = !0, clearTimeout(f), l(), c(h));
        }, f = setTimeout(() => y(null), i);
        jr(e.relayUrls, { kinds: [yt], "#p": [a], since: Z() - 10 }, (h) => {
          if (!(h.pubkey !== r.key || ic(h)))
            try {
              const p = JSON.parse(h.content).phrase;
              if (!p || typeof p.senderPublicKey != "string" || typeof p.payload != "string") return;
              const w = JSON.parse(t.nip44Decrypt(p.senderPublicKey, p.payload));
              typeof w.phrase == "string" && y(w.phrase);
            } catch {
            }
        }).then((h) => {
          if (l = h, d) return h();
          n(r, t.nip44Encrypt(r.key, JSON.stringify({ pick: s }))).catch(() => y(null));
        });
      });
    }
  };
}
const ac = "bitlogin:session-public:v1";
async function Df(e, t) {
  try {
    const o = {
      pubkey: t.pubkey,
      npub: t.npub,
      ...t.name ? { name: t.name } : {}
    };
    await e.set(ac, JSON.stringify(o));
  } catch {
  }
}
async function At(e) {
  try {
    await e.delete(ac);
  } catch {
  }
}
const qs = (e) => e.then(
  () => {
  },
  () => {
  }
);
class Lf {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, o) {
    if (t === null) {
      const i = Promise.all([this.alone, ...this.lanes.values()]).then(o, o);
      return this.alone = qs(i), this.lanes.clear(), i;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(o, o);
    return this.lanes.set(t, qs(r)), r;
  }
}
const xf = 3 * 6e4;
class Uf {
  constructor(t, o = Date.now, n = (r, s) => new Xt(r, { connectTimeoutMs: s })) {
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
    return o === void 0 ? !1 : this.now() - o < xf ? !0 : (this.failedAt.delete(t), !1);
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
function $f(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const Ff = 24 * 3600;
typeof globalThis.fetch == "function" && (globalThis.fetch = Gl(globalThis.fetch.bind(globalThis), X()));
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
let qe = null, fe = null, Vs = $l, cn = Bl, oe = null, I = null, A = [..._i], U = [...Pi];
const g = new ay();
let Jr = !1, Hr = !1;
function Ws(e) {
  Jr || (A = e.vaultRelays), Hr || (U = e.discoveryRelays);
}
const Gf = 1500, Bf = new Lf(), qf = {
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
let C = null, br = Date.now();
const Vf = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), cc = "bitlogin:taken-back:v1:";
async function Wf(e) {
  try {
    const t = await g.get(cc + e);
    return (t ? wi(JSON.parse(t)) : null) ?? Tr;
  } catch {
    return Tr;
  }
}
function js(e, t) {
  try {
    return wi(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function Rt() {
  Q(), C && R(C), C = null;
}
async function it() {
  const e = await De(g);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !C && (await hn(g) === "locked" || (await le(g)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, ye.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function S() {
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function he() {
  const e = S();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const zr = "bitlogin:world-counts:v1:", jf = "bitlogin:follows-seen:v1:", Qr = /* @__PURE__ */ new Map();
async function Ve(e, t, o, n = !0) {
  const r = `${zr}${e}:${t}`;
  let s = Qr.get(r);
  if (!s)
    try {
      const l = n ? JSON.parse(await g.get(r) ?? "[]") : [];
      s = Array.isArray(l) ? l.filter((d) => typeof d == "number" && Number.isFinite(d)).slice(-o.hourly) : [];
    } catch {
      s = [];
    }
  const i = fl(o, s), a = Date.now(), c = i.take(a);
  return Qr.set(r, i.times()), c && n && await g.set(r, JSON.stringify(i.times())).catch(() => {
  }), c;
}
function kr() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function Q() {
  wn.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function Js(e) {
  return Q(), u.pendingRecovery = e, u.signer = new Y(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, Yr(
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
function Yr(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && R(t);
}
async function We() {
  if (!u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await De(g);
  e && !C && (await xt(g), await Xr());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, o = e && C ? C : null;
  await Dr(g, t, o);
  const n = P(u.everydayPrivateKey);
  await Dr(g, t, o, ae(n));
  const r = gy(await le(g), n, Date.now() / 1e3);
  for (const s of r.dropped) await we(g, ae(s));
  await Ye(g, r.list), await lc();
}
async function Xr() {
  for (const e of await le(g)) await we(g, ae(e.pubkey));
  await Ye(g, []);
}
async function Hs(e, t) {
  const o = u.everydayPrivateKey ? P(u.everydayPrivateKey) : "";
  let n = await le(g);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await Pa(g, e, ae(r.pubkey));
    s ? (await Dr(g, s, t, ae(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await we(g, ae(r.pubkey)), n = pn(n, r.pubkey));
  }
  await Ye(g, n);
}
async function Er(e) {
  const t = await Pa(g, C, e);
  return t ? (Q(), u.signer = new Y(t.everydayPrivateKey), u.everydayPrivateKey = t.everydayPrivateKey, u.accountId = t.accountId, u.recoveryPublicKey = t.recoveryPublicKey, u.activeCredentialEvent = t.activeCredentialEvent, u.activeRecoveryEvent = t.activeRecoveryEvent, u.everydayKeyDerived = t.everydayKeyDerived ?? !1, u.connectionVaultRoot = t.connectionVaultRoot ?? null, u.vaultKnown = t.vaultEnabled !== void 0, await lc(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: t.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1 };
}
async function lc() {
  if (!u.signer) return;
  const e = u.signer.getPublicKey();
  await Df(g, { pubkey: e, npub: Mt(e) });
}
function X() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const _r = "bitlogin:held:v1:", uc = 3e3, zs = 2500, wn = new Uf(uc), q = (e) => {
  const t = new M(e, {
    connectTimeoutMs: uc,
    connectionFor: wn.connectionFor,
    notWaitedFor: wn.notWaitedFor,
    heard: wn.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = zs) => o(n, Math.min(r, zs)), t;
}, Jf = 1500, Pr = (e) => {
  const t = q(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, Jf), t;
}, at = (e) => Yy(e, (t) => q([t]));
function je() {
  if (!pi(X())) throw new Error("That is done at BitLogin's own address.");
}
function Sr(e) {
  if (e === void 0) return X();
  const t = me(e);
  if (!t || !pi(X())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function Zr() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new ry(u.connectionVaultRoot.slice()), u.vault;
}
function Tt(e) {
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
async function vn() {
  const e = Zr(), t = await e.listConnections({ relayUrls: A, store: g });
  return {
    vault: e,
    connections: t.connections.filter((o) => o.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function Kr(e) {
  const { vault: t, connections: o } = await vn(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let et = null, ge = null;
function Qs(e) {
  self.postMessage({ notify: "nip46-auth-url", url: e });
}
function Nt() {
  if (!et) throw new Error("No remote signer is connected.");
  return et;
}
function ln() {
  ge && (ge.abort.abort(), R(ge.clientSecretKey), ge = null);
}
function dc(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function Ys(e, t) {
  et && dc(et.client), et = { client: e, userPubkey: t };
}
async function un(e) {
  const { signer: t } = S();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const o = t.getPublicKey(), n = q([.../* @__PURE__ */ new Set([...u.relays, ...A])].slice(0, 12));
  let r = [];
  try {
    const c = (await n.queryQuorum({ kinds: [ls], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((l) => l.events).filter((l) => l.kind === ls && l.pubkey === o && N(l)).sort((l, d) => d.created_at - l.created_at)[0];
    r = [...new Set((c?.tags ?? []).filter((l) => l[0] === "relay").map((l) => hl(l[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = Gy(t, Fy(e, u.site), Date.now() / 1e3), i = q(r);
  try {
    return (await i.publishAll(s, 6e3)).filter((a) => a.result.ok).length;
  } finally {
    i.closeAll();
  }
}
async function Xs(e) {
  const { signer: t } = S(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(ie);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...U, ...A])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${ie}`);
  const r = q(n);
  let s, i = !1;
  try {
    const a = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    i = a.respondedCount > 0, s = a.outcomes.flatMap((c) => c.events).filter((c) => c.kind === e.kind && c.pubkey === o && N(c)).sort((c, l) => l.created_at - c.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!i) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${ie[0].toLowerCase()}${ie.slice(1)}`);
  if (e.kind === 0 && !xl(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${ie}`);
  if (e.kind === 10002 && !Ul(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${ie}`);
}
async function Hf(e, t, o = "") {
  if (u.signerOnly && !Ms.has(e) && !(u.vr && Iy.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !Ms.has(e) && !Dy(e, t, (n) => ns.some((r) => r.pubkey === n) || Ge(X())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !Cy.has(e)) throw Object.assign(new Error(Nl), { code: "from-phone" });
  switch (C && e !== "configure" && Date.now() - br > ye.idleSec * 1e3 && Rt(), Vf.has(e) || (br = Date.now()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return it();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (S(), await De(g) && !C) throw new Error("Unlock first.");
      const n = await Ey(g, t.pin, C ?? void 0);
      return await Hs(C, n), C && R(C), C = n, await We(), it();
    }
    case "lockSetDevice": {
      if (S(), !C) throw new Error("Turn the lock on first.");
      const n = t, r = j(String(n.prfOutput));
      try {
        await _y(g, C, String(n.credentialId), r);
      } finally {
        R(r);
      }
      return it();
    }
    case "lockRemoveDevice": {
      if (S(), !C) throw new Error("Turn the lock on first.");
      return await Py(g), it();
    }
    case "lockDisable": {
      if (S(), await De(g) && !C) throw new Error("Unlock first.");
      return await Hs(C, null), await xt(g), C && R(C), C = null, await We(), it();
    }
    case "lockNow": {
      if (!C) throw new Error("The lock is not on.");
      return Rt(), it();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = j(n.prfOutput);
        try {
          r = await Ky(g, s);
        } finally {
          R(s);
        }
      } else
        r = await Sy(g, n.pin);
      if (r.ok) {
        C && R(C), C = r.lockKey, br = Date.now();
        const s = await Er();
        if (s.restored) return { ok: !0, left: ye.tries, removed: !1, ...s };
        if (await hn(g) === "none" && (await le(g)).length > 0) return { ok: !0, left: ye.tries, removed: !1, restored: !1 };
        await xt(g), Rt(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (Rt(), await Xr(), await As(g), await At(g)), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return qe && R(qe), qe = se(), { recipientPublicKey: P(qe) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = S(), r = se(), s = t;
      try {
        return Is(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Only a site that declared nothing is told who they are. An application is held to what it asked,
          // though the window may have read the profile to show the user which account this is.
          ...u.profile && !s.app ? { profile: u.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...C ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: u.relays
        });
      } finally {
        R(r);
      }
    }
    // The receiving side, last: open it with the throwaway key, which is
    // then gone. What results is a signer-only session, in memory. It is
    // never written to the session cache or the public record.
    // ---- What the embedded signer remembers for a site (signerGrant.ts) ----
    // Keep this hand-off for the site that asked, so the user is not asked again on its next page load. Only a
    // session that arrived by a hand-off is ever kept this way: a full session is never written as a grant.
    case "signerKeep": {
      const { everydayPrivateKey: n } = S();
      if (!u.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, s = Date.now() / 1e3;
      if (!u.remember) return { kept: !1 };
      if (u.app && u.app.site !== r.site || u.site && u.site !== r.site) throw new Error("This hand-off was for another site.");
      const i = u.family ?? u.memberOf;
      if (i && !pe(r.site, i)) throw new Error("This hand-off was for another site.");
      u.family && !(await _e(g, r.site, s))?.permissions && await Kt(g, r.site);
      const a = Ty({ site: r.site, app: u.app, family: i, more: be(u.more) });
      let c = !0;
      for (const l of a) {
        if (u.app && i && l.site === i) {
          const d = await _e(g, i, s);
          if (d && P(d.everydayPrivateKey) === P(n)) continue;
        }
        c = await Be(
          g,
          {
            site: l.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && i && l.site === i ? Math.floor(s) + Nn(i) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
            ...r.name ? { name: r.name } : {},
            ...u.profile && !u.app ? { profile: u.profile } : {},
            at: u.grantAt ?? Math.floor(s),
            ...u.relays.length ? { relays: u.relays } : {},
            signed: [],
            ...l.more ? { more: l.more } : {},
            ...l.memberOf ? { memberOf: l.memberOf } : {},
            ...u.device ? { device: u.device } : {},
            ...u.deviceGrant ? { deviceGrant: u.deviceGrant } : {},
            ...u.vr ? { vr: !0 } : {},
            ...l.permissions ? { permissions: l.permissions, signedSensitive: [] } : {}
          },
          s
        ) && c;
      }
      return { kept: c };
    }
    // The site's page was loaded again: what was kept for that site, if it is still in date, becomes a
    // signer-only session. It touches nothing a full session uses.
    // Whether a guest is kept here for a family: its public key, and nothing else of it. For BitLogin's own panel,
    // which says so and offers to secure it (docs/guest-accounts.md G3, G8).
    case "guestStatus": {
      const n = t.family, r = typeof n == "string" && D(n) ? await Je(g, n) : null;
      return r ? { pubkey: P(r.key) } : {};
    }
    case "signerRestore": {
      const n = t, r = Ny(await _e(g, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && D(n.family) && pe(n.site, n.family) ? n.family : null, i = r ?? (s ? await _e(g, s, Date.now() / 1e3) : null);
      if (!i || s && i.site !== s) {
        const a = n.family !== void 0 && D(n.family) && pe(n.site, n.family) && He(n.family) ? n.family : null, c = a ? n.guest === !0 ? await Tf(g, a).catch(() => null) : await Je(g, a) : null;
        return c ? (Q(), u.signer = new Y(c.key), u.everydayPrivateKey = c.key, u.signerOnly = !0, u.app = null, u.site = n.site, u.guest = a, u.remember = !1, u.profile = null, u.relays = [], u.more = [], { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + Ff, signed: [], guest: !0 }) : { restored: !1 };
      }
      return Q(), u.signer = new Y(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.signerOnly = !0, u.app = i.permissions ? { site: i.site, permissions: i.permissions } : null, u.site = s ? n.site : i.site, u.family = s, u.memberOf = !s && i.memberOf ? i.memberOf : null, u.device = i.device ?? null, u.deviceGrant = i.deviceGrant ?? null, u.vr = i.vr === !0, u.profile = i.profile ?? null, u.remember = !0, u.grantAt = vr(i), u.relays = i.relays ?? [], u.more = s ? [] : i.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...i.deviceGrant ? { deviceGrant: i.deviceGrant, identity: i.deviceGrant.pubkey } : {},
        ...i.vr ? { vr: !0 } : {},
        until: i.until,
        ...i.name ? { name: i.name } : {},
        ...i.profile ? { profile: i.profile } : {},
        signed: i.signed,
        ...i.signedPass ? { signedPass: i.signedPass } : {},
        check: cs(Date.now() / 1e3, vr(i), i.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...u.more.length ? { more: be(u.more) } : {},
        ...i.permissions ? { permissions: i.permissions, signedSensitive: i.signedSensitive ?? [] } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    case "signerTouch": {
      const { everydayPrivateKey: n } = S();
      if (!u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const r = t, s = Date.now() / 1e3, i = await _e(g, u.family && pe(r.site, u.family) ? u.family : r.site, s);
      return i && P(i.everydayPrivateKey) === P(n) && await Be(
        g,
        { ...i, signed: Array.isArray(r.signed) ? r.signed : [], ...Array.isArray(r.signedPass) ? { signedPass: r.signedPass } : {}, ...i.permissions ? { signedSensitive: Array.isArray(r.signedSensitive) ? r.signedSensitive : [] } : {} },
        s
      ), {};
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await Kt(g, n);
      const r = t.family, s = r && D(r) && pe(n, r) ? await _e(g, r, Date.now() / 1e3) : null, i = s && u.everydayPrivateKey && P(s.everydayPrivateKey) === P(u.everydayPrivateKey), a = u.family ?? u.memberOf ?? (i ? r : null);
      a && pe(n, a) && await Kt(g, a), await g.delete(_r + n).catch(() => {
      });
      for (const c of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve"])
        Qr.delete(`${zr}${c}:${n}`), await g.delete(`${zr}${c}:${n}`).catch(() => {
        });
      return {};
    }
    // The receipts BitLogin's own page handed a site's signer (docs/paying.md): the person's, for that site's own
    // listings. Kept beside the site's grant, so a page loaded again still knows what its visitor holds (owner,
    // 2026-11-21). They are signed notes and no secret; each is checked again where it is used. A signer-only
    // session only, and only for the site its hand-off was sealed for.
    case "signerHold":
    case "signerHeld": {
      const { signer: n } = S();
      if (!u.signerOnly) throw new Error("Only a site's signer holds receipts for it.");
      const r = me(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const i = t.receipts, a = (Array.isArray(i) ? i.slice(0, as) : []).filter((c) => !!c && typeof c == "object" && c.kind === 30078 && typeof c.content == "string" && c.content.length <= 8e3 && N(c));
        return await g.set(_r + r, JSON.stringify({ pubkey: s, receipts: a })), {};
      }
      try {
        const i = JSON.parse(await g.get(_r + r) ?? "null");
        return { receipts: i?.pubkey === s && Array.isArray(i.receipts) ? i.receipts.slice(0, as) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      hs();
      const n = t, r = me(n.site);
      if (!r) throw new Error("That is not a site.");
      return fe?.cancel(), fe = await Bs({ relayUrls: A, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: fe.code, expires: fe.expires };
    }
    case "pairPoll": {
      if (!fe) return { status: "ended" };
      const n = fe.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      fe = null;
      const r = n.opened;
      return Q(), u.signer = new Y(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return fe?.cancel(), fe = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !cn) throw new Error("That isn't offered yet.");
      const r = me(n.site);
      if (!r) throw new Error("That is not a site.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("That is not a signer's key.");
      return oe?.cancel(), oe = await Bs({ relayUrls: A, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", to: n.to, ...n.create === !0 ? { create: !0 } : {} }), { code: oe.code, expires: oe.expires };
    }
    case "headsetPoll": {
      if (!oe) return { status: "ended" };
      const n = oe.state();
      return n.status === "paired" && (oe = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // The guest's phrase, sealed by the world's signer to the phone that typed this page's number: passed on, unread.
    case "headsetSend": {
      const n = t.sealed;
      if (!oe || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await oe.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    case "guestSeal": {
      const n = t.to;
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await Je(g, u.guest);
      if (!r || P(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = se();
      try {
        const i = new Y(s.slice());
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        R(s), R(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = I?.offers.get(String(n.offer ?? ""));
      if (!cn) throw new Error("That isn't offered yet.");
      if (!I || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || I.picked) throw new Error("Not the number the headset shows.");
      const s = await I.phone.pick(r, n.number);
      if (!s)
        throw I = null, new Error("Not the number the headset shows.");
      return I.picked = { offer: r.id, pubkey: await Cf(g, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return oe?.cancel(), oe = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      I = { phone: If({ relayUrls: A }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
      const n = await I.phone.find(String(t.code ?? ""));
      for (const r of n) I.offers.set(r.id, r);
      return { offers: n };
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
      const { everydayPrivateKey: n } = S();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = I?.offers.get(String(r.offer ?? ""));
      if (!I || !s) throw new Error("That headset isn't being paired here.");
      if (s.to || hs(), s.create && (I.picked?.offer !== s.id || I.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = I.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: h } = I;
        throw I = null, await h.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !D(r.family) || !pe(s.site, r.family) || !He(r.family))) throw new Error("Not that site's family.");
      const a = Xe(H(16)), c = se(), l = r.vr === !0;
      if (l && !cn) throw new Error("VR way isn't offered yet.");
      const d = Vs && !l ? se() : null;
      let y = null;
      if (d) {
        const h = typeof r.family == "string" ? r.family : null, p = h ? He(h) : ai(s.site) !== null, w = C ? 86400 : p ? Fl : 7 * 86400;
        y = u.signer.signEvent(Ll({ device: P(d), origin: h ?? s.site, expires: Math.floor(Date.now() / 1e3) + w, label: s.device }));
      }
      try {
        const h = Is(d ?? n, s.to ?? s.key, c, void 0, {
          site: s.site,
          ...u.profile ? { profile: u.profile } : {},
          remember: !0,
          ...typeof r.family == "string" ? { family: r.family } : {},
          ...C ? { visitOnly: !0 } : {},
          at: Date.now() / 1e3,
          relays: u.relays,
          device: a,
          ...y ? { deviceGrant: y } : {},
          ...l ? { vr: !0 } : {}
        });
        await I.phone.answer(s, h);
      } finally {
        R(c);
      }
      I = null;
      const f = d ? P(d) : null;
      return d && R(d), { device: a, ...f ? { deviceKey: f } : {} };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await un({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await un({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (S(), !u.signerOnly || !u.vr || !u.site) throw new Error(ie);
      const n = us(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(ie);
      return await Xs(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = S();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(ie);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((p) => typeof p == "string" && /^[0-9a-f]{64}$/u.test(p)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > Ol) throw new Error(ie);
      const i = n.getPublicKey(), a = [.../* @__PURE__ */ new Set([...u.relays, ...A, ...U])].slice(0, 12);
      if (a.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const c = q(a);
      let l = [];
      try {
        l = (await c.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((p) => p.events);
      } finally {
        c.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = s.map((p) => l.find((w) => w.id === p && Ml(w, { me: i, site: u.site, family: d })) ?? null);
      if (y.some((p) => !p)) throw new Error(`Only notes you posted through this world can be deleted from here. ${ie}`);
      const f = y.map(Il);
      if (r.dry === !0) return { lines: f };
      const h = n.signEvent(Dl(y, r.reason, u.site, Date.now() / 1e3));
      return un({ deleted: s.length }).catch(() => 0), { lines: f, event: h };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    case "vrPayments": {
      const { signer: n } = S();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = q([.../* @__PURE__ */ new Set([...u.relays, ...A, ...U])].slice(0, 12));
      try {
        const i = await s.queryQuorum({ kinds: [_n], authors: [r], limit: 200 }, 5e3), a = /* @__PURE__ */ new Set(), c = [];
        for (const l of i.outcomes.flatMap((d) => d.events)) {
          if (l.kind !== _n || l.pubkey !== r || a.has(l.id) || !N(l)) continue;
          a.add(l.id);
          let d = null;
          try {
            d = yl(n.nip44Decrypt(r, l.content));
          } catch {
            d = null;
          }
          d?.vr && d.direction === "out" && c.push({ sats: d.amount, site: d.vr, at: l.created_at });
        }
        return { payments: c.sort((l, d) => d.at - l.at).slice(0, 50) };
      } finally {
        s.closeAll();
      }
    }
    // VR way turned off in the world itself (the safe direction, so a press in VR may do it): at once, and kept.
    case "vrOff": {
      if (S(), !u.signerOnly || !u.vr) return {};
      u.vr = !1;
      const n = u.family ?? u.site, r = n ? await _e(g, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: s, ...i } = r;
        await Be(g, i, Date.now() / 1e3);
      }
      return {};
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = S();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), i = q([.../* @__PURE__ */ new Set([...U, ...A])].slice(0, 8));
      let a;
      try {
        a = Fe((await i.queryQuorum({ kinds: [$e], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        i.closeAll();
      }
      const c = [.../* @__PURE__ */ new Set([...a, ...A])].slice(0, 16), l = q(c);
      try {
        const d = await l.queryQuorum({ kinds: [on], authors: [s], "#d": [ds], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: c.length };
        const y = d.outcomes.flatMap((m) => m.events).filter((m) => m.kind === on && m.pubkey === s).sort((m, v) => v.created_at - m.created_at)[0], f = Math.floor(Date.now() / 1e3), h = n.signEvent({ ...Tl(y ? dr(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), w = (await l.publishAll(h, 6e3)).filter((m) => m.result.ok).length;
        return { ok: w >= Math.min(2, c.length), accepted: w, of: c.length };
      } finally {
        l.closeAll();
      }
    }
    case "handoffAccept": {
      if (!qe) throw new Error("No hand-off was begun here.");
      const n = qe;
      qe = null;
      let r;
      try {
        r = Ma(t, n);
      } finally {
        R(n);
      }
      const s = u.guest, i = s ? await Je(g, s).catch(() => null) : null;
      return s && i && P(i.key) === P(r.key) && await Gs(g, s), Q(), u.signer = new Y(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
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
      const { signer: n } = S(), r = n.getPublicKey(), s = t.profile !== !1, i = [.../* @__PURE__ */ new Set([...U, ...A])].slice(0, 8);
      if (i.length === 0) return {};
      const a = q(i);
      try {
        const [c, l] = await Promise.all([
          s ? a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          a.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = c ? Rs(c.outcomes.flatMap((d) => d.events), r) : null, u.profile && !u.signerOnly && await Ye(g, my(await le(g), r, u.profile)), u.relays = Fe(l.outcomes.flatMap((d) => d.events), r);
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
      const { signer: n } = S(), r = t, s = n.getPublicKey(), i = Date.now() / 1e3, a = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, c = q([.../* @__PURE__ */ new Set([...U, ...A])].slice(0, 8));
      let l;
      try {
        l = Fe((await c.queryQuorum({ kinds: [$e], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        c.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...l, ...A])].slice(0, 16), y = q(d);
      try {
        const f = await y.queryQuorum({ kinds: [ur], authors: [s], "#d": [lr], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const h = ss(f.outcomes.flatMap((b) => b.events), s, i), p = h ? js(n, h.content) : null, w = await Wf(s), m = ul(dl(p ?? Tr, w, i), a, i), v = n.signEvent({
          kind: ur,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(i), (h?.created_at ?? 0) + 1),
          tags: [["d", lr]],
          content: n.nip44Encrypt(s, is(m))
        }), k = ee(await y.publishAll(v, 6e3)), _ = k >= Math.min(2, d.length);
        return _ && await g.set(cc + s, is(m)).catch(() => {
        }), { ok: _, accepted: k, of: d.length };
      } finally {
        y.closeAll();
      }
    }
    // In the embedded signer, for a kept grant: ask the user's relays whether this site was taken back. Asked at
    // most once a day. It can end the grant or leave it be, and nothing else.
    case "signerCheck": {
      const { signer: n } = S();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, s = Date.now() / 1e3, i = await _e(g, r, s);
      if (!i) return { state: "ok" };
      const a = n.getPublicKey(), c = vr(i), l = cs(s, c, i.checkedAt ?? 0);
      if (l === "fresh") return { state: "ok" };
      if (i.deviceGrant) {
        const k = i.deviceGrant.pubkey, _ = q([.../* @__PURE__ */ new Set([...de(i.relays), ...A])].slice(0, 12));
        let b;
        try {
          b = await _.queryQuorum({ kinds: [on], authors: [k], "#d": [ds], limit: 2 }, 5e3);
        } finally {
          _.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const O = b.outcomes.flatMap((T) => T.events).filter((T) => dr(T, k).length || T.kind === on).sort((T, $) => $.created_at - T.created_at)[0];
        return O && Cl(dr(O, k), a, c) ? (await Kt(g, r), Q(), { state: "ended" }) : b.respondedCount === 0 ? { state: l === "overdue" ? "stale" : "ok" } : (await Be(g, { ...i, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const d = [.../* @__PURE__ */ new Set([...de(i.relays), ...A])].slice(0, 12), y = q(d);
      let f, h;
      try {
        [f, h] = await Promise.all([
          y.queryQuorum({ kinds: [ur], authors: [a], "#d": [lr], limit: 2 }, 5e3),
          y.queryQuorum({ kinds: [$e], authors: [a], limit: 2 }, 5e3)
        ]);
      } finally {
        y.closeAll();
      }
      if (u.signer !== n) return { state: "ok" };
      const p = ss(f.outcomes.flatMap((k) => k.events), a, s), w = p ? js(n, p.content) : null;
      if (w && Sl(w, r, c, i.device))
        return await Kt(g, r), Q(), { state: "ended" };
      if (w && i.vr && Kl(w, r, c)) {
        u.vr = !1;
        const { vr: k, ..._ } = i;
        return await Be(g, { ..._, checkedAt: Math.floor(s) }, s), { state: "vr-off" };
      }
      if (!Al({
        asked: d.length,
        answered: f.respondedCount,
        seenAt: i.seenAt ?? 0,
        newestAt: p ? p.created_at : null,
        readable: w !== null
      })) return { state: l === "overdue" ? "stale" : "ok" };
      const v = Fe(h.outcomes.flatMap((k) => k.events), a);
      return await Be(
        g,
        {
          ...i,
          checkedAt: Math.floor(s),
          seenAt: Math.max(i.seenAt ?? 0, w && p ? p.created_at : 0),
          ...v.length ? { relays: v } : {}
        },
        s
      ), v.length && (u.relays = v), { state: "ok" };
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = S();
      if (!u.signerOnly || !Pl(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = py({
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
      const { signer: n, everydayPrivateKey: r, site: s } = he(), i = t, a = Ze(r, n.getPublicKey());
      try {
        const c = cl({ conversationKey: a, world: s, slot: i.slot, data: i.data, nowSeconds: Date.now() / 1e3 });
        if (!c || !await Ve("save", s, ll)) throw new Error("refused");
        return n.signEvent(c);
      } finally {
        R(a);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = he(), i = Ze(r, n.getPublicKey());
      try {
        const a = al(i, s, t.slot);
        if (!a) throw new Error("refused");
        return { d: a };
      } finally {
        R(i);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = he(), i = t.event;
      if (!N(i)) throw new Error("refused");
      const a = Ze(r, n.getPublicKey());
      try {
        const c = il(i, { conversationKey: a, pubkey: n.getPublicKey(), world: s });
        if (!c) throw new Error("refused");
        return c;
      } finally {
        R(a);
      }
    }
    // ---- Following from inside a world (NSWP-14; embedded/follows.ts). Only for a world the user let do this, by
    // name, in the window. The world hands over their newest follow list and one change; what is signed is that
    // list with that change and nothing else. A follow list replaces the last, so before a world's word is
    // believed this worker looks at the user's own relays itself: a world that is behind, or that says there is
    // no list where one merely couldn't be reached, is refused.
    case "worldFollow": {
      const { signer: n, site: r } = he();
      if (!u.more.includes("follows")) throw new Error("refused");
      const s = t, i = n.getPublicKey(), a = s.list === null ? null : os(s.list, i);
      if (s.list !== null && !a) throw new Error("refused");
      const c = jf + i;
      let l = 0;
      try {
        const w = Number(await g.get(c));
        Number.isSafeInteger(w) && w > 0 && (l = w);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...de(u.relays), ...U, ...A])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const w = q(d);
        try {
          const m = await w.queryQuorum({ kinds: [St], authors: [i], limit: 2 }, 3500);
          y = m.respondedCount;
          for (const v of m.outcomes.flatMap((k) => k.events))
            v.created_at > f && os(v, i) && (f = v.created_at);
        } catch {
        } finally {
          w.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (l = Math.max(l, f), l && await g.set(c, String(l)).catch(() => {
      }), !ol(a, { answered: y, newestAt: f })) throw new Error("refused");
      const h = sl({ list: a, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: i, nowSeconds: Date.now() / 1e3, seen: l });
      if (!h || !await Ve("follow", r, _l)) throw new Error("refused");
      const p = n.signEvent(h);
      return await g.set(c, String(Math.max(l, p.created_at))).catch(() => {
      }), p;
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = he(), s = t, i = rl({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ve("score", r, El)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = he(), s = t, i = nl({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ve("achieve", r, kl)) throw new Error("refused");
      return n.signEvent(i);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = he();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = t, i = tl(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!i || !await Ve("seal", r, bl)) throw new Error("refused");
      return i;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = he();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await Ve("unwrap", r, ml, !1)) throw new Error("refused");
      const s = el(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = he();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = Zc(t.relays, Date.now() / 1e3);
      if (!s || !await Ve("reach", r, gl)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = S(), r = kr(), s = t, i = n.getPublicKey(), a = r.permissions.sign.some((c) => Yc.includes(c));
      if (!Xc(r.permissions, i, s.peerPublicKey) && !(a && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = S(), r = kr(), s = t;
      if (!Qc(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = S(), r = kr(), s = t.event;
      if (!N(s)) throw new Error("refused");
      const i = zc(r.permissions, n.getPublicKey(), s), a = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const c of i)
        try {
          return { text: a ? n.nip04Decrypt(c, s.content) : n.nip44Decrypt(c, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = Pu(t.uri), s = new gs({
        clientSecretKey: se(),
        pointer: r,
        onAuthUrl: Qs
      });
      try {
        await s.connect();
        const i = await s.getUserPublicKey();
        return Ys(s, i), ln(), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = A.slice(0, 2);
      ln();
      const s = se(), i = Xe(H(16));
      return ge = { clientSecretKey: s, relayUrls: r, secret: i, abort: new AbortController() }, { uri: Su({
        clientPubkey: P(s),
        relayUrls: r,
        secret: i,
        name: n.appName?.trim() || "BitLogin",
        perms: ["sign_event", "nip44_encrypt", "nip44_decrypt", "nip04_encrypt", "nip04_decrypt"]
      }) };
    }
    case "nip46NostrconnectAwait": {
      const n = ge;
      if (!n) throw new Error("No signer-connection attempt is in progress.");
      let r;
      try {
        ({ signerPubkey: r } = await Au({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (i) {
        throw ge === n && ln(), i;
      }
      if (ge !== n) throw new Error("This signer-connection attempt was superseded.");
      ge = null;
      const s = new gs({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: Qs
      });
      try {
        const i = await s.getUserPublicKey();
        return Ys(s, i), { userPubkey: i };
      } catch (i) {
        throw s.close(), i;
      }
    }
    case "nip46SignEvent": {
      const n = t;
      return Nt().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await Nt().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await Nt().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await Nt().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await Nt().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = et;
      return et = null, ln(), n && dc(n.client), {};
    }
    case "configure": {
      const n = t;
      return Jr = !!n.vaultRelayUrls?.length, Hr = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (A = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (U = n.discoveryRelayUrls), n.deviceKeys === !0 && Ge(X()) && (Vs = !0), n.vrWay === !0 && Ge(X()) && (cn = !0), Ws(yn(await Ki(g))), (!Jr || !Hr) && pu(g).then(Ws, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && D(n.fromGuest) && He(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await Je(g, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const i = n.fromPaired === !0 && !n.importKey && !r ? await Of(g, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !i) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const a = n.importKey ? await Td({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: A }) : await ta({ loginName: n.loginName, password: n.password, vaultRelayUrls: A, ...s ? { recoveryPhrase: s.phrase } : i ? { recoveryPhrase: i } : {} });
      if (i && await Mf(g), r) {
        const c = Date.now() / 1e3;
        await Be(g, { site: r, everydayPrivateKey: a.everydayPrivateKey, until: Math.floor(c) + Nn(r), at: Math.floor(c), signed: [] }, c), await Gs(g, r);
      }
      return Q(), u.signer = new Y(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.credentialEvent, u.activeRecoveryEvent = a.recoveryEvent, u.everydayKeyDerived = a.everydayKeyDerived, Yr(a.connectionVaultRoot, a.vaultSudoKey), await We(), {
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
      const r = na(t.nsecOrHex), s = P(r), i = { everydayPublicKey: s, npub: Mt(s) };
      return r.fill(0), i;
    }
    case "login": {
      const n = t, r = await Nd({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: A,
        store: g,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return Q(), u.signer = new Y(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, Yr(r.connectionVaultRoot, r.vaultSudoKey), await We(), !r.rollbackWarning && !r.relayDisagreementWarning && ks({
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
      const n = t, r = await Cd({
        phrase: n.phrase,
        vaultRelayUrls: A,
        discoveryRelayUrls: U,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return Js(r);
    }
    case "previewPhraseRebuild": {
      const r = await Od({ phrase: t.phrase, vaultRelayUrls: A, discoveryRelayUrls: U });
      return { ...r, npub: Mt(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await Md({ phrase: t.phrase, vaultRelayUrls: A, discoveryRelayUrls: U });
      return Js(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await Id({
        recovered: u.pendingRecovery,
        newLoginName: n.newLoginName,
        newPassword: n.newPassword,
        vaultRelayUrls: A,
        store: g
      });
      return u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.refreshedRecoveryEvent, u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery = null, await We(), {
        locatorPublicKey: r.locatorPublicKey,
        credentialEventId: r.credentialEvent.id,
        refreshedRecoveryEventId: r.refreshedRecoveryEvent.id
      };
    }
    case "changePassword": {
      const n = t, r = await Dd({
        loginName: n.loginName,
        oldPassword: n.oldPassword,
        newPassword: n.newPassword,
        vaultRelayUrls: A,
        store: g,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return u.activeCredentialEvent = r.newCredentialEvent, u.recoveryPublicKey = r.recoveryPublicKey, u.activeRecoveryEvent = r.recoveryCapsuleEvent, await We(), {
        newLocatorPublicKey: r.newLocatorPublicKey,
        newGeneration: r.newGeneration,
        tombstoneAcknowledgedCount: r.tombstoneAcknowledgedCount,
        deletionAcknowledgedCount: r.deletionAcknowledgedCount
      };
    }
    case "publishProfileAndRelayLists": {
      const n = t, { everydayPrivateKey: r } = S();
      return ld({
        everydayPrivateKey: r,
        name: n.name,
        about: n.about,
        picture: n.picture,
        generalRelays: n.generalRelays,
        dmRelays: n.dmRelays,
        discoveryRelays: U
      });
    }
    case "getPublicKey": {
      const { signer: n } = S();
      return { publicKey: n.getPublicKey() };
    }
    case "signEvent": {
      const { signer: n } = S(), r = t;
      if (u.signerOnly) {
        if (u.app) {
          const i = pl(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        if (u.guest) {
          const i = u.site ? wl(r, u.site, Date.now() / 1e3) : null;
          if (!i) throw new Error("refused");
          return n.signEvent(i);
        }
        const s = u.vr && u.site ? us(r, u.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await Xs(s);
          const i = n.signEvent(s);
          return un({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), i;
        }
        if (vl(r.kind) !== "ordinary") throw new Error("refused");
      }
      return n.signEvent({ kind: r.kind, tags: r.tags, content: r.content, created_at: r.created_at });
    }
    case "nip44Encrypt": {
      const { signer: n } = S(), r = t;
      return { ciphertext: n.nip44Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip44Decrypt": {
      const { signer: n } = S(), r = t;
      return { plaintext: n.nip44Decrypt(r.peerPublicKey, r.payload) };
    }
    case "nip04Encrypt": {
      const { signer: n } = S(), r = t;
      return { ciphertext: n.nip04Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip04Decrypt": {
      const { signer: n } = S(), r = t;
      return { plaintext: n.nip04Decrypt(r.peerPublicKey, r.payload) };
    }
    case "exportIdentity": {
      const { everydayPrivateKey: n, signer: r } = S();
      return { nsec: kc(n), npub: Mt(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (S(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return Ec({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: A,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    case "repairReplicas": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return ks({
        relayUrls: A,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "checkReplicaHealth": {
      if (!u.activeCredentialEvent || !u.activeRecoveryEvent)
        throw new Error("No active capsule events are known in this session yet.");
      return Sd({
        relayUrls: A,
        credentialEvent: u.activeCredentialEvent,
        recoveryEvent: u.activeRecoveryEvent
      });
    }
    case "getSessionStatus":
      return { unlocked: !!u.signer, everydayPublicKey: u.signer?.getPublicKey(), signerOnly: u.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession":
      return !C && await hn(g) === "locked" ? { restored: !1, locked: !0 } : Er();
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "", r = pn(await le(g), n);
      return n && await we(g, ae(n)), r.length > 0 && n ? (await Ye(g, r), Q(), await we(g), await At(g), {}) : (Rt(), await xt(g), await Xr(), await As(g), await At(g), {});
    }
    // ---- Several accounts on one device (docs/account-switching.md) ----
    // Who is kept here, and which of them is signed in. Public keys and what their own profiles call them.
    case "accountsList": {
      const n = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      return { accounts: (await le(g)).map((r) => ({ ...r, active: r.pubkey === n })) };
    }
    // Switch to a kept account: its own slot is opened, on this device, with no password and no relay. With the
    // lock on and locked, it says so, and nothing changes.
    case "accountsSwitch": {
      if (u.signerOnly) throw new Error("A signer-only session cannot switch accounts.");
      const n = String(t.pubkey ?? ""), r = await le(g);
      if (!r.some((i) => i.pubkey === n)) return { restored: !1 };
      if (!C && await hn(g, ae(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await Er(ae(n));
      return !s.restored || s.everydayPublicKey !== n ? (Q(), await we(g, ae(n)), await Ye(g, pn(r, n)), await we(g), await At(g), { restored: !1 }) : (await We(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return Q(), await we(g), await At(g), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? P(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await we(g, ae(n)), await Ye(g, pn(await le(g), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    case "blossomAuth": {
      const { signer: n } = S();
      return { token: rf(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = S(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...U, ...A])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const c = q(s);
        try {
          i = Fe((await c.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((l) => l.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          c.closeAll();
        }
      }
      const a = Pr([.../* @__PURE__ */ new Set([...i, ...A, ...e.startsWith("blossom") ? U : []])].slice(0, 16));
      try {
        const c = { signer: n, store: g, relays: a };
        if (e === "driveLoad") return await tf(c);
        if (e === "driveSave") return await nf(c, t);
        const l = async () => {
          const v = await a.queryQuorum({ kinds: [Ot], authors: [r], limit: 2 }, 4e3);
          if (v.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const k = v.outcomes.flatMap((_) => _.events).filter((_) => _.kind === Ot && _.pubkey === r && N(_)).sort((_, b) => b.created_at - _.created_at)[0];
          return k ? qa(k) : [];
        };
        if (e === "blossomSetServers") {
          const v = [...new Set((t.servers ?? []).map(ho).filter(Boolean))].slice(0, fo.servers);
          if (v.length === 0) throw new Error("Name at least one file server, by its https address.");
          const k = n.signEvent({ kind: Ot, created_at: Math.floor(Date.now() / 1e3), tags: v.map((_) => ["server", _]), content: "" });
          if (ee(await a.publishAll(k, 6e3)) < Math.min(2, a.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: v };
        }
        if (t.ranked !== !0) return { mine: await l(), ranked: [] };
        const d = at(a.relayUrls), [y, f, h] = await Promise.all([
          l(),
          d.queryQuorum({ kinds: [Ot], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [St], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), p = h.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey === r && v.kind === St && N(v)).sort((v, k) => k.created_at - v.created_at)[0], w = new Set((p?.tags ?? []).filter((v) => v[0] === "p" && typeof v[1] == "string").map((v) => v[1])), m = new Map(f.outcomes.flatMap((v) => v.events).filter((v) => v.pubkey !== r && N(v)).map((v) => [v.id, v]));
        return { mine: y, ranked: of([...m.values()], w) };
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
      S(), je();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...U, ...A])].slice(0, 10);
      if (r.length === 0) return { name: "", address: "", answered: !1 };
      const s = at(r);
      try {
        const i = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), a = i.outcomes.flatMap((l) => l.events), c = a.filter((l) => l.kind === 0 && l.pubkey === n && N(l)).sort((l, d) => d.created_at - l.created_at)[0];
        return { name: Rs(a, n)?.name ?? "", address: c ? Hc(c.content, { local: Ge(X()) }) : "", answered: i.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      S(), je();
      const n = t, r = li(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = Ge(X()), i = (Array.isArray(n.relays) ? n.relays : []).filter((l) => typeof l == "string" && l.length <= 200 && (/^wss:\/\//u.test(l) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(l))).slice(0, 6), a = [.../* @__PURE__ */ new Set([...i, ...u.relays, ...U])].slice(0, 12);
      if (a.length === 0) return { event: null, answered: !1 };
      const c = at(a);
      try {
        const l = await c.queryQuorum({ kinds: [30078], authors: [rs(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: l.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === rs(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && N(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: l.respondedCount > 0 };
      } finally {
        c.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = S();
      je();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const i = ns.some((y) => y.endpoint === s.origin) || Ge(X()) && Ge(s.origin);
      if (typeof r.url != "string" || r.url.length > 1e3 || s.toString() !== r.url || s.username || s.password || !i) throw new Error("That is not a service BitLogin buys from.");
      if (r.method !== "GET" && r.method !== "POST") throw new Error("That is not something a selling service is asked.");
      const a = typeof r.payload == "string" && /^[0-9a-f]{64}$/u.test(r.payload) ? r.payload : "";
      if (r.method === "POST" && !a) throw new Error("A permission note names what is sent with it.");
      const c = n.signEvent({ kind: 27235, created_at: Math.floor(Date.now() / 1e3), tags: [["u", r.url], ["method", r.method], ["bitunlock:nonce", crypto.randomUUID()], ...a ? [["payload", a]] : []], content: "" }), l = new TextEncoder().encode(JSON.stringify(c));
      let d = "";
      for (const y of l) d += String.fromCharCode(y);
      return { token: `Nostr ${btoa(d)}` };
    }
    // ---- A world owner's lists (embedded/guests.ts). A full session at one of BitLogin's own sign-in addresses
    // only: the page asks the owner every time, and these build nothing a world wrote but the people. Kind 30078 stays
    // on the never list for every site's `sign` and `propose`.
    // The newest of this account's own lists for a world, as relays hold it: so a world can't hand over an old one.
    case "guestListFind": {
      const { signer: n } = S();
      je();
      const r = t;
      if (!es(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), i = q([.../* @__PURE__ */ new Set([...u.relays, ...A, ...U])].slice(0, 12));
      try {
        const a = await i.queryQuorum({ kinds: [30078], authors: [s], "#d": [ts(r.scope, r.subject)], limit: 4 }, 5e3), c = a.outcomes.flatMap((f) => f.events), l = ts(r.scope, r.subject), d = Jc(c, { scope: r.scope, subject: r.subject, root: [s] }), y = c.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((h) => h[0] === "d" && h[1] === l) && f.created_at <= Date.now() / 1e3 + 600).sort((f, h) => h.created_at - f.created_at || (f.id < h.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = S();
      je();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, i = r.scope === "user-allow" || r.scope === "user-deny" ? jc({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!i || !es(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(i) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = S();
      je();
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...U, ...A])].slice(0, 8);
      let i = u.relays;
      if (i.length === 0 && s.length) {
        const l = at(s);
        try {
          i = Fe((await l.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), r), i.length && (u.relays = i);
        } catch {
          i = [];
        } finally {
          l.closeAll();
        }
      }
      const a = [.../* @__PURE__ */ new Set([...i, ...A])].slice(0, 16), c = e === "receiptsLoad" || e === "receiptsKeep" ? at(a) : Pr(a);
      try {
        const l = { signer: n, store: g, relays: c };
        return e === "paySettingsLoad" ? await Hy(l) : e === "paySettingsSave" ? await zy(l, t) : e === "receiptsLoad" ? await jy(l) : await Jy(l, t.receipts);
      } finally {
        c.closeAll();
      }
    }
    // The words of their newest profile note, to show what a proposed one would change. Read-only, and theirs.
    case "profileContent": {
      const { signer: n } = S(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...U, ...A])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const i = q(s);
      try {
        const a = await i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), c = a.outcomes.flatMap((l) => l.events).filter((l) => l.kind === 0 && l.pubkey === r && N(l)).sort((l, d) => d.created_at - l.created_at)[0];
        return { content: c ? c.content : null, answered: a.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = S(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...U, ...A])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const i = at(s);
      try {
        const [a, c] = await Promise.all([
          i.queryQuorum({ kinds: [Ia], "#k": [Da], limit: 500 }, 5e3),
          i.queryQuorum({ kinds: [St], authors: [r], limit: 2 }, 4e3)
        ]), l = c.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === St && N(f)).sort((f, h) => h.created_at - f.created_at)[0], d = new Set((l?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(a.outcomes.flatMap((f) => f.events).filter((f) => N(f)).map((f) => [f.id, f]));
        return { mints: Vy([...y.values()], d) };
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
      const { signer: n, everydayPrivateKey: r } = S(), s = { signer: n, store: g, seed: () => Ds(r), lock: jt() }, i = t;
      return e === "ecashRepin" ? await pf(s, i.keysetId, i.keyset) : e === "ecashLaneGet" ? { state: await df(s, i.keysetId) } : e === "ecashDraw" ? { state: await gf(s, i.keysetId, i.lane) } : e === "ecashReserve" ? await mf(s, i.keysetId, i.amounts, i.keyset) : e === "ecashForward" ? { state: await bf(s, i.keysetId, i.next) } : { output: await kf(s, i.keysetId, i.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      const { signer: n, everydayPrivateKey: r } = S(), s = { signer: n, store: g, seed: () => Ds(r), lock: jt() }, i = t;
      return e === "ecashBlinded" ? { blinded: await yf(s, i.keysetId, i.from, i.count) } : { proofs: (await ff(s, i.keysetId, i.keyset, i.found)).map((a) => ({ id: a.id, amount: Number(a.amount), secret: a.secret, C: a.C })) };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = S();
      e === "receiptsPeek" && je();
      const r = { signer: n, store: g };
      return e === "ecashPeek" ? await Pf(r) : e === "drivePeek" ? await ef(r) : await Wy(r);
    }
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      const { signer: n } = S(), r = n.getPublicKey(), s = q([.../* @__PURE__ */ new Set([...U, ...A])].slice(0, 8)), i = s.queryQuorum({ kinds: [$e], authors: [r], limit: 2 }, 4e3).then((d) => Fe(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => s.closeAll());
      let a = u.relays;
      if (a.length === 0) a = await i;
      else {
        const d = await Promise.race([i, new Promise((y) => setTimeout(() => y([]), Gf))]);
        d.length && (a = d);
      }
      const c = [.../* @__PURE__ */ new Set([...a, ...A])].slice(0, 16), l = Pr(c);
      try {
        const d = { signer: n, store: g, relays: l };
        if (e === "ecashLoad") return await Sf(d);
        if (e === "ecashSetMints") return await Kf({ ...d, newKey: () => Xe(se()) }, t.mints);
        if (e === "ecashKeepTrial") return await Rf(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await Af(d, y, () => self.postMessage({ notify: "ecash-sealed", id: o }));
      } finally {
        l.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: Zr().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a } = await vn();
      return { connections: n.map(Tt), rollbackWarnings: r, unreadable: s, truncated: i, quorumMet: a };
    }
    case "vaultSaveNwc": {
      const n = t, r = Sr(n.site), s = Zr(), i = Ss(n.uri), a = n.label.trim().slice(0, 120) || "Wallet connection", { record: c, event: l } = await s.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: a,
        credential: i,
        application_binding: { origin: r, app_pubkey: null }
      });
      if (!(await s.publish({
        event: l,
        connectionId: c.connection_id,
        relayUrls: A,
        store: g
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await s.decryptEvent(l);
      return Tt(y);
    }
    case "vaultFindForOrigin": {
      const n = Sr(t.site), { connections: r } = await vn(), s = r.find(
        (i) => i.record.connection_type === "nwc" && i.record.state === "active" && i.record.application_binding.origin === n
      );
      return { connection: s ? Tt(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = Sr(n.site), { connection: s } = await Kr(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const i = s.record.application_binding.origin;
      if (i !== null && i !== r)
        throw new Error("That connection belongs to a different site.");
      const a = s.record.credential;
      return pa(a), { uri: Jd(a) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await Kr(n.connectionId), i = n.origin === null ? null : X(), { record: a, event: c } = await r.updateConnection(s, {
        application_binding: { origin: i, app_pubkey: null }
      });
      if (!(await r.publish({
        event: c,
        connectionId: a.connection_id,
        relayUrls: A,
        store: g
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(c);
      return Tt(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: s } = await Kr(n.connectionId), { record: i, event: a } = await r.deleteConnection(s);
      if (!(await r.publish({
        event: a,
        connectionId: i.connection_id,
        relayUrls: A,
        store: g
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const l = r.buildDeletionRequest(s.event.id), d = new M(A);
        await d.publishAll(l), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = X(), s = Ss(n.uri), { connections: i } = await vn(), a = i.find(
        (c) => c.record.connection_type === "nwc" && Hd(c.record.credential, s)
      );
      return a ? a.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: Tt(a) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const zf = /* @__PURE__ */ new Set([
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
  if (typeof t.action != "string" || !zf.has(t.action)) {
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
  (n.startsWith("nip46") || n === "ecashPeek" || n === "drivePeek" || n === "receiptsPeek" ? (i) => i() : (i) => Bf.run(qf[n] ?? null, i))(() => Hf(n, r, o)).then(
    (i) => {
      const a = { id: o, ok: !0, result: i };
      self.postMessage(a);
    },
    (i) => {
      self.postMessage($f(o, i));
    }
  );
});
