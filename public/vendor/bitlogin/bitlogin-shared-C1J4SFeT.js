import { j as at, f as Dn, m as Cn, h as jn, u as $e, r as Kn, n as Ct, o as Bn, p as Un, a as Wn, q as Fn, i as zn, v as G, b as Hn, t as Gn, w as jt } from "./bitlogin-shared-DRleEHG1.js";
import { c as Ke } from "./bitlogin-shared-Dk94j-Nc.js";
const Kt = 32, Bt = 2 ** 26, Cs = 100, Ut = (t) => t === 0 ? 1 : t * Bt, Wt = (t) => (t + 1) * Bt - 1;
function Ft(t) {
  return Number.isSafeInteger(t) && t >= 0 && t < Kt;
}
function js(t) {
  const e = t;
  return !e || !Ft(e.lane) || !Number.isSafeInteger(e.next) || e.next < Ut(e.lane) || e.next > Wt(e.lane) ? null : { lane: e.lane, next: e.next };
}
async function Ks(t, e = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  const n = Array.from({ length: Kt }, (r, s) => s);
  for (; n.length; ) {
    const r = n.splice(Math.min(n.length - 1, Math.floor(e() * n.length)), 1)[0];
    if (!await t(r)) return r;
  }
  return null;
}
const Bs = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it. Your sats are kept on relays as before.", Us = "If a crash left a long gap in a lane and BitLogin's record of the counter is gone from every relay too, restore can miss what came after the gap. Those sats are still at the mint, but this wallet can't find them.", Ws = 2 ** 31 - 1 - 4096, Fs = 2 ** 31 - 2, zs = 17375, Hs = 7375, Gs = 7376, lt = "sat", ct = {
  mints: 5,
  proofsPerToken: 500,
  tokens: 500,
  /**
   * How many proofs this wallet writes into one token record. Kept small so that a record is well under the
   * 64 KB an ordinary NIP-44 message may hold, and under what relays take: another NIP-60 wallet can read it.
   */
  proofsWritten: 100
}, St = /^[0-9a-f]+$/u, zt = /^[0-9a-f]{64}$/u;
function he(t) {
  if (typeof t != "string" || t.length > 200) return "";
  let e;
  try {
    e = new URL(t.trim());
  } catch {
    return "";
  }
  const n = e.hostname === "localhost" || e.hostname === "127.0.0.1";
  return e.protocol !== "https:" && !(e.protocol === "http:" && n) || e.username || e.password || e.search || e.hash ? "" : `${e.origin}${e.pathname.replace(/\/+$/u, "")}`;
}
function Vn(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  return typeof e.id != "string" || e.id.length < 2 || e.id.length > 66 || !St.test(e.id) || typeof e.amount != "number" || !Number.isSafeInteger(e.amount) || e.amount <= 0 || typeof e.secret != "string" || e.secret.length === 0 || e.secret.length > 2048 || typeof e.C != "string" || e.C.length !== 66 || !St.test(e.C) ? null : { id: e.id, amount: e.amount, secret: e.secret, C: e.C };
}
function Xn(t, e = ct.proofsPerToken) {
  if (!Array.isArray(t) || t.length > e) return null;
  const n = [], r = /* @__PURE__ */ new Set();
  for (const s of t) {
    const o = Vn(s);
    if (!o || r.has(o.secret)) return null;
    r.add(o.secret), n.push(o);
  }
  return n;
}
const Vs = (t) => t.reduce((e, n) => e + n.amount, 0), Ht = "bitlogin-trial", Gt = "bitlogin-counter", Vt = "bitlogin-keys";
function Jn(...t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.flatMap((r) => r ?? [])) (!e.has(n.keysetId) || (n.at ?? 0) > (e.get(n.keysetId).at ?? 0)) && e.set(n.keysetId, { keysetId: n.keysetId, hash: n.hash, ...n.at ? { at: n.at } : {} });
  return [...e.values()].slice(0, 200);
}
function Yn(...t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.flatMap((r) => r ?? [])) {
    const r = `${n.keysetId}:${n.lane}`;
    (e.get(r)?.next ?? 0) < n.next && e.set(r, { keysetId: n.keysetId, lane: n.lane, next: n.next });
  }
  return [...e.values()].slice(-200);
}
function Xs(...t) {
  let e = [];
  for (const n of t.flatMap((r) => r ?? [])) {
    const r = e.find((s) => s.mint === n.mint && s.keysetId === n.keysetId);
    (!r || r.at < n.at) && (e = Xt(e, n));
  }
  return e;
}
const Be = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u;
function Js(t) {
  return JSON.stringify([
    ["privkey", t.privkey],
    ...t.mints.map((e) => ["mint", e]),
    ...(t.trials ?? []).map((e) => [Ht, e.mint, e.keysetId, e.outcome, String(e.at)]),
    ...(t.counters ?? []).map((e) => [Gt, e.keysetId, String(e.lane), String(e.next)]),
    ...(t.pins ?? []).map((e) => [Vt, e.keysetId, e.hash, ...e.at ? [String(e.at)] : []])
  ]);
}
function qn(t) {
  const [, e, n, r, s] = t, o = he(e), a = Number(s);
  return !o || typeof n != "string" || !Be.test(n) || r !== "passed" && r !== "failed" || !Number.isSafeInteger(a) || a <= 0 ? null : { mint: o, keysetId: n, outcome: r, at: a };
}
function Xt(t, e) {
  return [...(t ?? []).filter((r) => !(r.mint === e.mint && r.keysetId === e.keysetId)), e].slice(-50);
}
function Ys(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!Array.isArray(e)) return null;
  let n = "";
  const r = [];
  let s = [], o = [], a = [];
  for (const l of e)
    if (l[0] === Vt && typeof l[1] == "string" && Be.test(l[1]) && typeof l[2] == "string" && /^[0-9a-f]{64}$/u.test(l[2]) && (a = Jn(a, [{ keysetId: l[1], hash: l[2], ...Number.isSafeInteger(Number(l[3])) && Number(l[3]) > 0 ? { at: Number(l[3]) } : {} }])), !(!Array.isArray(l) || typeof l[0] != "string")) {
      if (l[0] === "privkey" && typeof l[1] == "string" && zt.test(l[1]) && (n ||= l[1]), l[0] === "mint" && he(l[1]) && !r.includes(he(l[1])) && r.length < ct.mints && r.push(he(l[1])), l[0] === Gt) {
        const [, c, f, i] = l, u = { keysetId: c, lane: Number(f), next: Number(i) };
        typeof c == "string" && Be.test(c) && Ft(u.lane) && Number.isSafeInteger(u.next) && u.next >= Ut(u.lane) && u.next <= Wt(u.lane) + 1 && (o = Yn(o, [u]));
      }
      if (l[0] === Ht) {
        const c = qn(l);
        if (c) {
          const f = s.find((i) => i.mint === c.mint && i.keysetId === c.keysetId);
          (!f || f.at < c.at) && (s = Xt(s, c));
        }
      }
    }
  return n ? { privkey: n, mints: r, ...s.length ? { trials: s } : {}, ...o.length ? { counters: o } : {}, ...a.length ? { pins: a } : {} } : null;
}
function qs(t) {
  return JSON.stringify({ mint: t.mint, unit: lt, proofs: t.proofs.map(({ id: e, amount: n, secret: r, C: s }) => ({ id: e, amount: n, secret: r, C: s })), ...t.del?.length ? { del: [...t.del] } : {} });
}
function Zs(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const n = e, r = he(n.mint), s = Xn(n.proofs);
  if (!r || !s || n.unit !== void 0 && n.unit !== lt) return null;
  const o = Array.isArray(n.del) ? n.del.filter((a) => typeof a == "string" && zt.test(a)).slice(0, 200) : [];
  return { mint: r, proofs: s, del: o };
}
function Qs(t, e) {
  const n = new Set(t.flatMap((o) => o.del)), r = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...t].sort((a, l) => l.created_at - a.created_at || a.event.localeCompare(l.event))) {
    if (n.has(o.event) || e.has(o.event)) continue;
    const a = o.proofs.filter((l) => !r.has(l.secret));
    for (const l of a) r.add(l.secret);
    a.length && s.length < ct.tokens && s.push({ event: o.event, mint: o.mint, proofs: a });
  }
  return s;
}
function eo(t) {
  const e = typeof t.vr == "string" ? Jt(t.vr) : "";
  return JSON.stringify([
    ["direction", t.direction],
    ["amount", String(t.amount)],
    ["unit", lt],
    ...e ? [["nswp:vr", e]] : [],
    ...(t.created ?? []).map((n) => ["e", n, "", "created"]),
    ...(t.destroyed ?? []).map((n) => ["e", n, "", "destroyed"])
  ]);
}
const H = (t) => {
  if (typeof t != "string") return "";
  const e = t.trim().toLowerCase().replace(/^lightning:/u, "");
  return e.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(e) ? e : "";
};
function Jt(t) {
  try {
    const e = new URL(t);
    return e.protocol === "https:" && e.origin === t ? e.origin : "";
  } catch {
    return "";
  }
}
function to(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!Array.isArray(e)) return null;
  const n = (a) => e.find((l) => Array.isArray(l) && l[0] === a && typeof l[1] == "string")?.[1], r = n("direction"), s = Number(n("amount"));
  if (r !== "in" && r !== "out" || !Number.isSafeInteger(s) || s <= 0) return null;
  const o = Jt(n("nswp:vr") ?? "");
  return { direction: r, amount: s, ...o ? { vr: o } : {} };
}
class re extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "TipError";
  }
}
const kt = { min: 1, max: 1e6 }, W = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= kt.min && t <= kt.max ? t : 0, _t = { default: 1e3, steps: [1e3, 1e4, 1e5, 0] }, no = (t) => _t.steps.includes(t) ? t : _t.default, ro = (t, e) => e !== 0 && t > e;
function Zn(t) {
  if (typeof t != "string") return null;
  const e = t.trim().toLowerCase(), n = e.lastIndexOf("1");
  if (n < 4) return null;
  const r = /^ln(?:bcrt|tbs|bc|tb)([1-9][0-9]{0,11})([munp]?)$/u.exec(e.slice(0, n));
  if (!r) return null;
  const s = { "": 100000000000n, m: 100000000n, u: 100000n, n: 100n }, o = r[2] === "p" ? BigInt(r[1]) % 10n === 0n ? BigInt(r[1]) / 10n : -1n : BigInt(r[1]) * s[r[2]];
  if (o <= 0n || o % 1000n !== 0n) return null;
  const a = o / 1000n;
  return a <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(a) : null;
}
const ut = /^(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/u, Qn = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/u;
function ft(t, e = {}) {
  if (typeof t != "string" || t.length > 200) return "";
  const n = t.trim().toLowerCase(), r = n.lastIndexOf("@");
  if (r < 1) return "";
  const s = n.slice(0, r), o = n.slice(r + 1);
  return /^[a-z0-9._+-]{1,64}$/u.test(s) && (Qn.test(o) || e.local && ut.test(o)) ? n : "";
}
function so(t, e = {}) {
  try {
    const n = typeof t == "string" ? JSON.parse(t) : null;
    return n && typeof n == "object" ? ft(n.lud16, e) : "";
  } catch {
    return "";
  }
}
const er = 8e3;
async function Ue(t, e) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), er);
  try {
    const s = await t(e, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json" }, signal: n.signal });
    if (!s.ok) return null;
    const o = await s.text();
    if (o.length > 1e5) return null;
    const a = JSON.parse(o);
    return a && typeof a == "object" && !Array.isArray(a) ? a : null;
  } catch {
    return null;
  } finally {
    clearTimeout(r);
  }
}
const Yt = (t, e) => {
  try {
    const n = new URL(String(t));
    return typeof t != "string" || t.length > 2e3 || n.username || n.password ? null : n.protocol === "https:" || e && n.protocol === "http:" && ut.test(n.host) ? n : null;
  } catch {
    return null;
  }
};
async function oo(t, e = {}) {
  const n = Yt(t, e.local === !0);
  if (!n || n.origin !== t) return { tip: "", publishers: [], share: "" };
  const r = await Ue(e.fetch ?? ((o, a) => fetch(o, a)), `${n.origin}/.well-known/nswp.json`), s = r?.publishers && typeof r.publishers == "object" && !Array.isArray(r.publishers) ? Object.keys(r.publishers) : [];
  return { tip: ft(r?.tip, e), publishers: s.filter((o) => /^[0-9a-f]{64}$/u.test(o)).slice(0, 16), share: typeof r?.share == "string" && /^[0-9a-f]{64}$/u.test(r.share) ? r.share : "" };
}
async function io(t, e, n = {}) {
  const r = n.local === !0, s = ft(t, { local: r }), o = W(e);
  if (!s || !o) throw new re("no-address", "That is not a lightning address and an amount.");
  const a = n.fetch ?? ((ne, F) => fetch(ne, F)), [l, c] = [s.slice(0, s.lastIndexOf("@")), s.slice(s.lastIndexOf("@") + 1)], f = r && ut.test(c) ? "http" : "https", i = await Ue(a, `${f}://${c}/.well-known/lnurlp/${encodeURIComponent(l)}`);
  if (!i) throw new re("unreachable", "That lightning address didn't answer. Nothing was spent.");
  const u = Yt(i.callback, r);
  if (i.tag !== "payRequest" || !u) throw new re("unreachable", "That lightning address didn't answer as one. Nothing was spent.");
  const d = o * 1e3, [h, g] = [Number(i.minSendable), Number(i.maxSendable)];
  if (!(Number.isFinite(h) && Number.isFinite(g) && h <= d && d <= g))
    throw new re("refused-amount", "That lightning address doesn't take a payment of this size. Nothing was spent.");
  u.searchParams.set("amount", String(d));
  const p = typeof i.commentAllowed == "number" && Number.isSafeInteger(i.commentAllowed) ? Math.min(i.commentAllowed, 280) : 0, m = p >= 8 ? We(n.note).slice(0, p) : "";
  m && u.searchParams.set("comment", m);
  const b = await Ue(a, u.href), v = typeof b?.pr == "string" ? b.pr.trim().toLowerCase() : "";
  if (!v || v.length > 2e3 || !/^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(v)) throw new re("unreachable", "That lightning address gave no invoice. Nothing was spent.");
  if (Zn(v) !== o) throw new re("wrong-invoice", "That lightning address answered with an invoice for a different amount. Nothing was spent.");
  return { invoice: v, note: m };
}
function We(t) {
  return typeof t == "string" ? Array.from(t.normalize("NFC")).filter((e) => {
    const n = e.codePointAt(0);
    return n >= 32 && n !== 127 && !(n >= 8203 && n <= 8207) && !(n >= 8234 && n <= 8238) && !(n >= 8294 && n <= 8297);
  }).join("").trim().slice(0, 280) : "";
}
function ao(t, e) {
  let n = "";
  try {
    n = new URL(e).host;
  } catch {
    n = "";
  }
  const r = We(t).slice(0, 60);
  return We(`${r ? `A tip from ${r}` : "A tip"}${n ? `, in ${n}` : ""}`);
}
function tr(t) {
  const e = t.split(".");
  if (e.length !== 4 || e.some((r) => !/^\d{1,3}$/u.test(r)))
    return !1;
  const n = e.map(Number);
  return n.every((r) => r >= 0 && r <= 255) && n[0] === 127;
}
function nr(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return !1;
  }
  return e.username || e.password || e.hash ? !1 : e.protocol === "wss:" ? !0 : e.protocol !== "ws:" ? !1 : e.hostname === "localhost" || e.hostname === "[::1]" || tr(e.hostname);
}
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function rr(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in t && t.BYTES_PER_ELEMENT === 1;
}
function It(t) {
  if (typeof t != "boolean")
    throw new TypeError(`boolean expected, not ${t}`);
}
function Ce(t) {
  if (typeof t != "number")
    throw new TypeError("number expected, got " + typeof t);
  if (!Number.isSafeInteger(t) || t < 0)
    throw new RangeError("positive integer expected, got " + t);
}
function B(t, e, n = "") {
  const r = rr(t), s = t?.length, o = e !== void 0;
  if (!r || o && s !== e) {
    const a = n && `"${n}" `, l = o ? ` of length ${e}` : "", c = r ? `length=${s}` : `type=${typeof t}`, f = a + "expected Uint8Array" + l + ", got " + c;
    throw r ? new RangeError(f) : new TypeError(f);
  }
  return t;
}
function z(t) {
  return new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4));
}
function Et(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
const ae = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, sr = (t) => t << 24 & 4278190080 | t << 8 & 16711680 | t >>> 8 & 65280 | t >>> 24 & 255, or = (t) => {
  for (let e = 0; e < t.length; e++)
    t[e] = sr(t[e]);
  return t;
}, V = ae ? (t) => t : or;
function ir(t, e) {
  return !t.byteLength || !e.byteLength ? !1 : t.buffer === e.buffer && // best we can do, may fail with an obscure Proxy
  t.byteOffset < e.byteOffset + e.byteLength && // a starts before b end
  e.byteOffset < t.byteOffset + t.byteLength;
}
function lo(t, e) {
  if (ir(t, e) && t.byteOffset < e.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
function ar(t, e) {
  if (e == null || typeof e != "object")
    throw new Error("options must be defined");
  return Object.assign(t, e);
}
const co = /* @__NO_SIDE_EFFECTS__ */ (t, e) => {
  function n(r, ...s) {
    if (B(r, void 0, "key"), t.nonceLength !== void 0) {
      const i = s[0];
      B(i, t.varSizeNonce ? void 0 : t.nonceLength, "nonce");
    }
    const o = t.tagLength;
    o && s[1] !== void 0 && B(s[1], void 0, "AAD");
    const a = e(r, ...s), l = (i, u) => {
      if (u !== void 0) {
        if (i !== 2)
          throw new Error("cipher output not supported");
        B(u, void 0, "output");
      }
    };
    let c = !1;
    return {
      encrypt(i, u) {
        if (c)
          throw new Error("cannot encrypt() twice with same key + nonce");
        return c = !0, B(i), l(a.encrypt.length, u), a.encrypt(i, u);
      },
      decrypt(i, u) {
        if (B(i), o && i.length < o)
          throw new Error('"ciphertext" expected length bigger than tagLength=' + o);
        return l(a.decrypt.length, u), a.decrypt(i, u);
      }
    };
  }
  return Object.assign(n, t), n;
};
function lr(t, e, n = !0) {
  if (e === void 0)
    return new Uint8Array(t);
  if (B(e, void 0, "output"), e.length !== t)
    throw new Error('"output" expected Uint8Array of length ' + t + ", got: " + e.length);
  if (n && !ke(e))
    throw new Error("invalid output, must be aligned");
  return e;
}
function ke(t) {
  return t.byteOffset % 4 === 0;
}
function Nt(t) {
  return Uint8Array.from(B(t));
}
const qt = (t) => Uint8Array.from(t.split(""), (e) => e.charCodeAt(0)), cr = V(z(qt("expand 16-byte k"))), ur = V(z(qt("expand 32-byte k")));
function y(t, e) {
  return t << e | t >>> 32 - e;
}
const ue = 64, fr = 16, Fe = 2 ** 32 - 1, Ot = /* @__PURE__ */ Uint32Array.of();
function dr(t, e, n, r, s, o, a, l) {
  const c = s.length, f = new Uint8Array(ue), i = z(f), u = ae && ke(s) && ke(o), d = u ? z(s) : Ot, h = u ? z(o) : Ot;
  if (!ae) {
    for (let g = 0; g < c; a++) {
      if (t(e, n, r, i, a, l), V(i), a >= Fe)
        throw new Error("arx: counter overflow");
      const p = Math.min(ue, c - g);
      for (let m = 0, b; m < p; m++)
        b = g + m, o[b] = s[b] ^ f[m];
      g += p;
    }
    return;
  }
  for (let g = 0; g < c; a++) {
    if (t(e, n, r, i, a, l), a >= Fe)
      throw new Error("arx: counter overflow");
    const p = Math.min(ue, c - g);
    if (u && p === ue) {
      const m = g / 4;
      if (g % 4 !== 0)
        throw new Error("arx: invalid block position");
      for (let b = 0, v; b < fr; b++)
        v = m + b, h[v] = d[v] ^ i[b];
      g += ue;
      continue;
    }
    for (let m = 0, b; m < p; m++)
      b = g + m, o[b] = s[b] ^ f[m];
    g += p;
  }
}
function pr(t, e) {
  const { allowShortKeys: n, extendNonceFn: r, counterLength: s, counterRight: o, rounds: a } = ar({ allowShortKeys: !1, counterLength: 8, counterRight: !1, rounds: 20 }, e);
  if (typeof t != "function")
    throw new Error("core must be a function");
  return Ce(s), Ce(a), It(o), It(n), (l, c, f, i, u = 0) => {
    B(l, void 0, "key"), B(c, void 0, "nonce"), B(f, void 0, "data");
    const d = f.length;
    if (i = lr(d, i, !1), Ce(u), u < 0 || u >= Fe)
      throw new Error("arx: counter overflow");
    const h = [];
    let g = l.length, p, m;
    if (g === 32)
      h.push(p = Nt(l)), m = ur;
    else if (g === 16 && n)
      p = new Uint8Array(32), p.set(l), p.set(l, 16), m = cr, h.push(p);
    else
      throw B(l, 32, "arx key"), new Error("invalid key size");
    (!ae || !ke(c)) && h.push(c = Nt(c));
    let b = z(p);
    if (r) {
      if (c.length !== 24)
        throw new Error("arx: extended nonce must be 24 bytes");
      const F = c.subarray(0, 16);
      if (ae)
        r(m, b, z(F), b);
      else {
        const ce = V(Uint32Array.from(m));
        r(ce, b, z(F), b), Et(ce), V(b);
      }
      c = c.subarray(16);
    } else ae || V(b);
    const v = 16 - s;
    if (v !== c.length)
      throw new Error(`arx: nonce must be ${v} or 16 bytes`);
    if (v !== 12) {
      const F = new Uint8Array(12);
      F.set(c, o ? 0 : 12 - c.length), c = F, h.push(c);
    }
    const ne = V(z(c));
    try {
      return dr(t, m, b, ne, f, i, u, a), i;
    } finally {
      Et(...h);
    }
  };
}
function hr(t, e, n, r, s, o = 20) {
  let a = t[0], l = t[1], c = t[2], f = t[3], i = e[0], u = e[1], d = e[2], h = e[3], g = e[4], p = e[5], m = e[6], b = e[7], v = s, ne = n[0], F = n[1], ce = n[2], k = a, _ = l, I = c, E = f, N = i, O = u, L = d, T = h, x = g, M = p, $ = m, R = b, P = v, D = ne, C = F, j = ce;
  for (let At = 0; At < o; At += 2)
    k = k + N | 0, P = y(P ^ k, 16), x = x + P | 0, N = y(N ^ x, 12), k = k + N | 0, P = y(P ^ k, 8), x = x + P | 0, N = y(N ^ x, 7), _ = _ + O | 0, D = y(D ^ _, 16), M = M + D | 0, O = y(O ^ M, 12), _ = _ + O | 0, D = y(D ^ _, 8), M = M + D | 0, O = y(O ^ M, 7), I = I + L | 0, C = y(C ^ I, 16), $ = $ + C | 0, L = y(L ^ $, 12), I = I + L | 0, C = y(C ^ I, 8), $ = $ + C | 0, L = y(L ^ $, 7), E = E + T | 0, j = y(j ^ E, 16), R = R + j | 0, T = y(T ^ R, 12), E = E + T | 0, j = y(j ^ E, 8), R = R + j | 0, T = y(T ^ R, 7), k = k + O | 0, j = y(j ^ k, 16), $ = $ + j | 0, O = y(O ^ $, 12), k = k + O | 0, j = y(j ^ k, 8), $ = $ + j | 0, O = y(O ^ $, 7), _ = _ + L | 0, P = y(P ^ _, 16), R = R + P | 0, L = y(L ^ R, 12), _ = _ + L | 0, P = y(P ^ _, 8), R = R + P | 0, L = y(L ^ R, 7), I = I + T | 0, D = y(D ^ I, 16), x = x + D | 0, T = y(T ^ x, 12), I = I + T | 0, D = y(D ^ I, 8), x = x + D | 0, T = y(T ^ x, 7), E = E + N | 0, C = y(C ^ E, 16), M = M + C | 0, N = y(N ^ M, 12), E = E + N | 0, C = y(C ^ E, 8), M = M + C | 0, N = y(N ^ M, 7);
  let A = 0;
  r[A++] = a + k | 0, r[A++] = l + _ | 0, r[A++] = c + I | 0, r[A++] = f + E | 0, r[A++] = i + N | 0, r[A++] = u + O | 0, r[A++] = d + L | 0, r[A++] = h + T | 0, r[A++] = g + x | 0, r[A++] = p + M | 0, r[A++] = m + $ | 0, r[A++] = b + R | 0, r[A++] = v + P | 0, r[A++] = ne + D | 0, r[A++] = F + C | 0, r[A++] = ce + j | 0;
}
const Zt = /* @__PURE__ */ pr(hr, {
  counterRight: !1,
  counterLength: 4,
  allowShortKeys: !1
}), Qt = 2, ze = 1, en = 65536, yr = 4294967295, gr = 132, br = 99, He = 1024 * 1024;
function uo(t, e) {
  const n = at(new Uint8Array([2]), Dn(e)), s = Cn.getSharedSecret(t, n, !0).slice(1, 33);
  return jn($e("nip44-v2"), s);
}
function tn(t, e) {
  if (t.length !== 32)
    throw new Error("NIP-44 conversation key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const n = Wn(t, e, 76);
  return {
    chachaKey: n.slice(0, 32),
    chachaNonce: n.slice(32, 44),
    hmacKey: n.slice(44, 76)
  };
}
function dt(t) {
  if (t <= 32)
    return 32;
  const e = 2 ** Math.floor(Math.log2(t - 1) + 1), n = e <= 256 ? 32 : e / 8;
  return n * (Math.floor((t - 1) / n) + 1);
}
const nn = 39 + dt(He) + 32, mr = Math.ceil(nn / 3) * 4;
function wr(t) {
  if (t < en) {
    const n = new Uint8Array(2);
    return new DataView(n.buffer).setUint16(0, t, !1), n;
  }
  const e = new Uint8Array(6);
  return new DataView(e.buffer).setUint32(2, t, !1), e;
}
function vr(t) {
  const e = t.length;
  if (e < ze || e > He)
    throw new Error(`NIP-44 plaintext length must be between ${ze} and ${He} bytes on this platform.`);
  const n = wr(e), r = dt(e), s = new Uint8Array(n.length + r);
  return s.set(n, 0), s.set(t, n.length), s;
}
function Ar(t) {
  const e = new DataView(t.buffer, t.byteOffset, t.byteLength), n = e.getUint16(0, !1);
  let r, s;
  if (n === 0) {
    if (r = e.getUint32(2, !1), s = 6, r < en)
      throw new Error("NIP-44 payload has inconsistent padding.");
  } else
    r = n, s = 2;
  if (r < ze || r > yr || t.length !== s + dt(r))
    throw new Error("NIP-44 payload has inconsistent padding.");
  return t.slice(s, s + r);
}
function rn(t, e, n) {
  return Fn(zn, t, at(e, n));
}
function Sr(t, e) {
  return kr(t, e, Kn(32));
}
function kr(t, e, n) {
  if (n.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const { chachaKey: r, chachaNonce: s, hmacKey: o } = tn(t, n), a = vr($e(e)), l = Zt(r, s, a), c = rn(o, n, l);
  return Ct.encode(at(new Uint8Array([Qt]), n, l, c));
}
function _r(t, e) {
  if (e.startsWith("#"))
    throw new Error("Unsupported NIP-44 non-base64 encoding.");
  if (e.length < gr || e.length > mr)
    throw new Error("NIP-44 payload size is outside this platform's supported range.");
  const n = Ct.decode(e);
  if (n.length < br || n.length > nn)
    throw new Error("NIP-44 decoded payload size is outside this platform's supported range.");
  if (n[0] !== Qt)
    throw new Error(`Unsupported NIP-44 version: ${n[0]}`);
  const r = n.slice(1, 33);
  if (r.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const s = n.slice(n.length - 32), o = n.slice(33, n.length - 32), { chachaKey: a, chachaNonce: l, hmacKey: c } = tn(t, r), f = rn(c, r, o);
  if (!Bn(s, f))
    throw new Error("NIP-44 MAC verification failed: payload is corrupted, tampered, or uses the wrong key.");
  const i = Zt(a, l, o);
  return Un(Ar(i));
}
const _e = /^[0-9a-f]{64}$/u, Ir = "nswp:share", Ge = "client", J = { most: 4, whole: 1e4, least: 10, label: 32 };
function Er(t) {
  if (typeof t != "string") return "";
  const e = t.trim();
  if (!e || e.length > J.label) return "";
  for (const n of e) {
    const r = n.codePointAt(0);
    if (r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279) return "";
  }
  return e;
}
function Nr(t, e) {
  const n = (o) => ({ ok: !1, why: o });
  if (!Array.isArray(t)) return n("not-a-share");
  const r = t.filter((o) => Array.isArray(o) && o[0] === Ir);
  if (r.length === 0) return { ok: !0, shares: [] };
  if (typeof e != "string" || !_e.test(e)) return n("no-seller");
  if (r.length > J.most) return n("too-many");
  const s = [];
  for (const o of r) {
    const [, a, l, c] = o;
    if (o.length < 3 || o.length > 4 || typeof a != "string" || a !== Ge && !_e.test(a) || typeof l != "string" || !/^[1-9][0-9]{0,4}$/u.test(l) || Number(l) > J.whole) return n("not-a-share");
    const f = c === void 0 ? a === Ge ? "client" : a === e ? "seller" : "share" : Er(c);
    if (!f) return n("not-a-share");
    if (s.some((i) => i.to === a)) return n("twice");
    s.push({ to: a, parts: Number(l), label: f });
  }
  return s.some((o) => o.to === e) ? s.reduce((o, a) => o + a.parts, 0) !== J.whole ? n("not-whole") : { ok: !0, shares: s } : n("no-seller");
}
function fo(t, e, n, r = {}) {
  const s = (i) => ({ ok: !1, why: i }), o = r.charge ?? 0;
  if (typeof t != "number" || !Number.isSafeInteger(t) || t < 1 || !Number.isSafeInteger(t * J.whole) || !Number.isSafeInteger(o) || o < 0) return s("not-a-price");
  if (typeof n != "string" || !_e.test(n) || e.length > 0 && !e.some((i) => i.to === n)) return s("no-seller");
  const a = typeof r.client == "string" && _e.test(r.client) && r.client !== n ? r.client : null, l = /* @__PURE__ */ new Map();
  for (const i of e) {
    if (i.to === n) continue;
    const u = i.to === Ge ? a : i.to;
    if (!u) continue;
    const d = Math.floor(t * i.parts / J.whole), h = l.get(u);
    l.set(u, h ? { sats: h.sats + d, label: h.label } : { sats: d, label: i.label });
  }
  const c = [...l.values()].reduce((i, u) => i + u.sats, 0), f = [...l].map(([i, u]) => ({ to: i, sats: u.sats, label: u.label, seller: !1 }));
  return f.sort((i, u) => i.sats - u.sats || (i.to < u.to ? -1 : 1)), f.push({ to: n, sats: t - c - o, label: e.find((i) => i.to === n)?.label ?? "seller", seller: !0 }), f.some((i) => i.sats < J.least) ? s("too-small") : { ok: !0, parts: f };
}
const Ve = /^[0-9a-f]{64}$/u, sn = 30078, on = 30078, Or = "bitunlock:entitlement:v1:", an = "seller-unlock-service-v1", pt = [{ endpoint: "https://api.bitunlock.network", pubkey: "66be61cf5b8d286391f7b1a72ffa7c799ec2dc49eff0830c40df1cc964e6787d" }], Lr = /^(?:localhost|127(?:\.[0-9]{1,3}){3}|10(?:\.[0-9]{1,3}){3}|192\.168(?:\.[0-9]{1,3}){2}|172\.(?:1[6-9]|2[0-9]|3[01])(?:\.[0-9]{1,3}){2})$/u;
function Tr(t) {
  if (typeof t != "string" || t.length > 300) return null;
  const [e, n] = t.split("|");
  try {
    const r = new URL(e ?? "");
    return r.protocol !== "http:" && r.protocol !== "https:" || !Lr.test(r.hostname) || r.origin !== e ? null : n && Ve.test(n) ? { endpoint: r.origin, pubkey: n } : null;
  } catch {
    return null;
  }
}
function Y(t) {
  return typeof t == "string" && /^30078:[0-9a-f]{64}:[^:\r\n][^\r\n]{0,255}$/u.test(t) ? t : "";
}
const Re = (t) => t.slice(6, 70), ln = 500, xr = (t) => t.nswp && t.priceSats < ln, U = (t, e) => {
  const n = t.tags.find((r) => r[0] === e);
  return typeof n?.[1] == "string" ? n[1] : "";
}, Lt = (t, e) => typeof t == "string" ? Array.from(t.normalize("NFC")).filter((n) => {
  const r = n.codePointAt(0);
  return r >= 32 && r !== 127 && !(r >= 8203 && r <= 8207) && !(r >= 8234 && r <= 8238) && !(r >= 8294 && r <= 8297);
}).join("").trim().slice(0, e) : "";
function Mr(t, e, n = pt) {
  const r = Y(e), s = t;
  if (!r || !s || typeof s != "object" || !Array.isArray(s.tags) || !G(s) || s.kind !== sn || s.pubkey !== Re(r) || `30078:${s.pubkey}:${U(s, "d")}` !== r || U(s, "status") !== "active" || U(s, "br:delivery") !== an) return null;
  const o = s.tags.find((i) => i[0] === "price"), a = o && o[2] === "SAT" && /^[1-9][0-9]{0,11}$/u.test(o[1] ?? "") ? Number(o[1]) : 0, l = n.find((i) => i.endpoint === U(s, "br:unlock-service") && i.pubkey === U(s, "br:unlock-service-pubkey"));
  if (!a || !l) return null;
  let c = {};
  try {
    const i = JSON.parse(s.content || "{}");
    i && typeof i == "object" && (c = i);
  } catch {
    c = {};
  }
  const f = U(s, "nswp:term");
  return {
    coordinate: r,
    seller: s.pubkey,
    title: Lt(U(s, "title") || c.title || c.name, 80) || Lt(U(s, "d"), 80),
    priceSats: a,
    service: { ...l },
    for: /^3730[0-9]:[0-9a-f]{64}:[^\s]{1,200}$/u.test(U(s, "nswp:for")) ? U(s, "nswp:for") : "",
    termSeconds: /^[1-9][0-9]{0,9}$/u.test(f) ? Number(f) : 0,
    nswp: s.tags.some((i) => typeof i[0] == "string" && i[0].startsWith("nswp:")),
    shared: s.tags.some((i) => i[0] === "nswp:share"),
    shares: ((i) => i.ok ? i.shares : null)(Nr(s.tags, s.pubkey))
  };
}
function cn(t, e = pt) {
  const n = t;
  if (!n || typeof n != "object" || !Array.isArray(n.tags) || typeof n.content != "string" || n.content.length > 8e3 || n.kind !== on || !e.some((d) => d.pubkey === n.pubkey) || !G(n)) return null;
  let r;
  try {
    r = JSON.parse(n.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.schemaVersion !== 1 || r.protocolVersion !== an || r.status !== "active") return null;
  const s = (d) => typeof d == "string" && d.length > 0 && d.length <= 200 ? d : "", o = Y(r.productCoordinate), [a, l, c, f] = [s(r.buyerPubkey), s(r.sellerPubkey), s(r.orderId), s(r.fulfillmentId)], i = typeof r.issuedAt == "number" && Number.isSafeInteger(r.issuedAt) && r.issuedAt > 0 ? r.issuedAt : 0;
  if (!o || !Ve.test(a) || !Ve.test(l) || l !== Re(o) || !c || !f || !i || U(n, "d") !== Or + f) return null;
  let u = 0;
  if (r.accessPolicy !== "perpetual-v1") {
    const d = r.accessPolicy;
    if (!d || typeof d != "object" || d.kind !== "term-v1" || typeof d.expiresAt != "number" || !Number.isSafeInteger(d.expiresAt) || d.expiresAt <= i) return null;
    u = d.expiresAt;
  }
  return { event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((d) => [...d]), content: n.content, sig: n.sig }, listing: o, seller: l, buyer: a, order: c, fulfillment: f, issuedAt: i, expiresAt: u, service: n.pubkey };
}
function un(t, e) {
  return !!t && t.buyer === e.buyer && t.listing === e.listing && (t.expiresAt === 0 || e.now < t.expiresAt);
}
function $r(t, e) {
  const n = t.filter((r) => un(r, e));
  return n.sort((r, s) => r.expiresAt === 0 ? -1 : s.expiresAt === 0 ? 1 : s.expiresAt - r.expiresAt), n[0] ?? null;
}
function Rr(t, e, n) {
  return e.publishers.includes(Re(t)) || !!n && n === e.site;
}
const po = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LEAST_PRICE_SATS: ln,
  LISTING_KIND: sn,
  RECEIPT_KIND: on,
  UNLOCK_SERVICES: pt,
  belongsTo: Rr,
  bestReceipt: $r,
  cleanCoordinate: Y,
  localService: Tr,
  readListing: Mr,
  readReceipt: cn,
  receiptGood: un,
  sellerOf: Re,
  underFloor: xr
}, Symbol.toStringTag, { value: "Module" })), fn = 37304, Xe = {
  /** The most a save may hold, in bytes of UTF-8. It has to fit in one note that any relay will take. */
  dataBytes: 32768,
  /** No more saves than this for one world in `perMs`, and in an hour. Counted apart from notes and passes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** A save handed over to be opened is not read past this many characters of content. */
  contentChars: 7e4
}, Pr = /^[a-z0-9][a-z0-9-]{0,31}$/u, Dr = /^[0-9a-f]{64}$/u, Cr = "Something a world keeps for its visitor. Only they can read it.";
function X(t) {
  return typeof t == "string" && Pr.test(t) ? t : "";
}
function ht(t) {
  return typeof t == "string" && t.length <= Xe.dataBytes && $e(t).length <= Xe.dataBytes;
}
function dn(t, e, n) {
  const r = w(e), s = X(n);
  return !r || !s ? "" : Hn(Gn(t, $e(`nswp-save
${r}
${s}`)));
}
function ho(t) {
  const e = w(t.world), n = X(t.slot), r = dn(t.conversationKey, e, n);
  if (!r || !ht(t.data)) return null;
  const s = JSON.stringify({ v: 1, world: e, slot: n, data: t.data });
  return {
    kind: fn,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", r],
      ["alt", Cr]
    ],
    content: Sr(t.conversationKey, s)
  };
}
function yo(t, e) {
  const n = w(e.world);
  if (!n || !t || typeof t != "object" || !Dr.test(e.pubkey)) return null;
  const r = t;
  if (r.kind !== fn || r.pubkey !== e.pubkey || typeof r.content != "string" || r.content.length > Xe.contentChars || !Array.isArray(r.tags)) return null;
  let s;
  try {
    s = JSON.parse(_r(e.conversationKey, r.content));
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.v !== 1 || s.world !== n) return null;
  const o = X(s.slot);
  if (!o || !ht(s.data)) return null;
  const a = r.tags.find((l) => Array.isArray(l) && l[0] === "d");
  return !a || a[1] !== dn(e.conversationKey, n, o) ? null : { slot: o, data: s.data, at: typeof r.created_at == "number" && Number.isInteger(r.created_at) ? r.created_at : 0 };
}
const yt = 30078, pn = "nswp", q = { read: 2e3, write: 500, ahead: 600, root: 4 }, jr = /^[0-9a-f]{64}$/u, Kr = /^[0-9a-f]{128}$/u, Br = /^[a-z0-9][a-z0-9._-]{0,63}$/u, Ur = /^([^:]*):governance:([^:]*):v([^:]*):([\s\S]*)$/u, Z = (t) => typeof t == "string" && jr.test(t);
function be(t) {
  if (typeof t != "string") return !1;
  const e = /^(0|[1-9][0-9]{0,4}):([0-9a-f]{64}):([\s\S]*)$/u.exec(t);
  if (!e || Number(e[1]) > 65535) return !1;
  const n = e[3];
  if (!n || new TextEncoder().encode(n).length > 512) return !1;
  for (const r of n) {
    const s = r.codePointAt(0);
    if (s <= 31 || s === 127) return !1;
  }
  return !0;
}
const Wr = (t, e) => `${pn}:governance:${t}:v1:${e}`, hn = (t) => {
  const e = t;
  return !!e && typeof e == "object" && Z(e.id) && Z(e.pubkey) && typeof e.sig == "string" && Kr.test(e.sig) && Number.isInteger(e.kind) && Number.isInteger(e.created_at) && typeof e.content == "string" && Array.isArray(e.tags) && e.tags.every((n) => Array.isArray(n) && n.every((r) => typeof r == "string"));
}, yn = (t) => {
  const e = Array.isArray(t) ? t : [t];
  return e.length >= 1 && e.length <= q.root && e.every(Z) ? [...new Set(e)] : null;
}, gn = (t) => {
  try {
    return G({ ...t, tags: t.tags.map((e) => [...e]) });
  } catch {
    return !1;
  }
};
function Je(t, e = {}) {
  const n = (p) => ({ ok: !1, reason: p }), r = e.now ?? Math.floor(Date.now() / 1e3);
  if (!hn(t)) return n("not_an_event");
  const s = t;
  if (s.kind !== yt) return n("wrong_kind");
  const o = s.tags.filter((p) => p[0] === "d"), a = o.length === 1 ? Ur.exec(o[0][1] ?? "") : null;
  if (!a || !Br.test(a[1]) || !/^[0-9]+$/u.test(a[3])) return n("bad_d");
  const [, , l, c, f] = a;
  if (c !== "1") return n("unsupported_version");
  if (l !== "user-allow" && l !== "user-deny") return n("unsupported_scope");
  if (!be(f)) return n("bad_subject");
  const i = (p, m) => {
    const b = s.tags.filter((v) => v[0] === p);
    return b.length === 1 && b[0][1] === m;
  };
  if (!i("v", c) || !i("scope", l) || !i("subject", f)) return n("tag_mismatch");
  const u = e.root === void 0 ? [f.slice(f.indexOf(":") + 1, f.indexOf(":") + 65)] : yn(e.root);
  if (!u || !u.includes(s.pubkey)) return n("wrong_signer");
  if (s.content !== "") return n("content_not_empty");
  const d = s.tags.filter((p) => p[0] === "p");
  if (d.length > q.read) return n("too_many_entries");
  if (s.created_at > r + q.ahead) return n("from_the_future");
  if (!gn(s)) return n("bad_signature");
  const h = [];
  let g = 0;
  for (const p of d)
    Z(p[1]) ? h.includes(p[1]) || h.push(p[1]) : g++;
  return h.sort(), { ok: !0, scope: l, subject: f, signer: s.pubkey, entries: h, skipped: g };
}
function go(t, e) {
  const n = e.now ?? Math.floor(Date.now() / 1e3), r = `${e.namespace ?? pn}:governance:${e.scope}:v1:${e.subject}`, s = e.root === void 0 ? be(e.subject) ? [e.subject.split(":")[1]] : null : yn(e.root);
  if (!s) return { ok: !1, reason: "wrong_signer", futureDated: [] };
  const o = [], a = [], l = /* @__PURE__ */ new Set();
  for (const c of t) {
    if (!hn(c) || c.kind !== yt || !s.includes(c.pubkey) || l.has(c.id)) continue;
    const f = c.tags.filter((i) => i[0] === "d");
    f.length !== 1 || f[0][1] !== r || !gn(c) || (l.add(c.id), c.created_at > n + q.ahead ? a.push(c.id) : o.push(c));
  }
  return o.length ? (o.sort((c, f) => f.created_at - c.created_at || (c.id < f.id ? -1 : 1)), { ...Je(o[0], { root: s, now: n }), futureDated: a }) : { ok: !1, reason: "not_found", futureDated: a };
}
function bo(t) {
  const e = [...new Set(t.people)].sort();
  if (!be(t.subject) || e.length > q.write || !e.every(Z) || !Number.isSafeInteger(t.createdAt)) return null;
  const n = Number.isSafeInteger(t.notBefore) && t.notBefore + 1 > t.createdAt ? t.notBefore + 1 : t.createdAt;
  return { kind: yt, created_at: n, content: "", tags: [["d", Wr(t.scope, t.subject)], ["v", "1"], ["scope", t.scope], ["subject", t.subject], ...e.map((r) => ["p", r])] };
}
const bn = ["allow", "unallow", "block", "unblock"], Tt = (t) => t === "allow" || t === "unallow" ? "user-allow" : "user-deny";
function Fr(t, e, n) {
  const r = t.includes(n);
  return e === "allow" || e === "block" ? r ? null : [...t, n].sort() : r ? t.filter((s) => s !== n) : null;
}
function mo(t, e, n) {
  const r = /^37300:([0-9a-f]{64}):([\s\S]{1,128})$/u.exec(n), s = t;
  if (!r || !s || typeof s != "object" || !s.publishers || !s.worlds || typeof s.publishers != "object" || typeof s.worlds != "object") return null;
  const [, o, a] = r, l = (d) => {
    const h = s.publishers[d]?.worlds;
    return Array.isArray(h) && h.includes(a);
  };
  if (!Object.prototype.hasOwnProperty.call(s.worlds, a) || !l(o)) return null;
  const c = s.worlds[a];
  let f = "";
  try {
    f = new URL(String(c.entry?.url)).origin;
  } catch {
    return null;
  }
  if (f !== e) return null;
  const i = Array.isArray(c.keepers) ? [...new Set(c.keepers.filter(Z))] : [], u = i.length ? i.slice(0, q.root) : Object.keys(s.publishers).filter((d) => Z(d) && l(d)).slice(0, q.root);
  return u.length ? { coordinate: n, keepers: u, d: a } : null;
}
function wo(t, e) {
  const n = Je(t, { root: [e.pubkey], now: e.now });
  if (!n.ok || n.subject !== e.world || n.scope !== Tt(e.change) || n.skipped !== 0) return !1;
  const r = e.list === null ? [] : ((o) => o.ok && o.subject === e.world && o.scope === Tt(e.change) ? o.entries : null)(Je(e.list, { root: [e.pubkey], now: e.now }));
  if (!r) return !1;
  const s = Fr(r, e.change, e.key);
  return !!s && JSON.stringify(s) === JSON.stringify(n.entries) && Math.abs(t.created_at - e.now) < 600;
}
const Ye = 3, vo = { burst: 6, perMs: 6e4, hourly: 60 }, we = {
  /** A list handed over to be changed is not read past this many tags, or this much content. */
  tags: 2e4,
  contentChars: 1e5,
  tagItems: 16,
  tagChars: 1e3
}, zr = ["follows", "messages"];
function de(t) {
  return Array.isArray(t) ? zr.filter((e) => t.includes(e)) : [];
}
const Hr = ["nswp:world", "bitlogin:site"], Gr = /^[0-9a-f]{64}$/u;
function xt(t, e) {
  if (t && (t.kind !== Ye || !Array.isArray(t.tags)) || !t && !e.fromNothing) return null;
  const n = typeof e.add == "string" ? e.add.toLowerCase() : "", r = typeof e.remove == "string" ? e.remove.toLowerCase() : "";
  if (n === "" == (r === "")) return null;
  const s = n || r;
  if (!Gr.test(s) || n && (t?.pubkey ?? e.pubkey) === n) return null;
  const o = t ? t.tags.filter((i) => Array.isArray(i) && i.every((u) => typeof u == "string") && !Hr.includes(i[0] ?? "")) : [], a = (i) => i[0] === "p" && typeof i[1] == "string" && i[1].toLowerCase() === s, l = o.some(a);
  if (n ? l : !l) return null;
  const c = n ? [...o.map((i) => [...i]), ["p", n]] : o.filter((i) => !a(i)).map((i) => [...i]), f = Math.max(Math.floor(e.nowSeconds), t ? t.created_at + 1 : 0);
  return { kind: Ye, created_at: f, tags: c, content: typeof t?.content == "string" ? t.content : "" };
}
function Vr(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.kind !== Ye || n.pubkey !== e || !Array.isArray(n.tags) || n.tags.length > we.tags || typeof n.content != "string" || n.content.length > we.contentChars) return null;
  for (const r of n.tags)
    if (!Array.isArray(r) || r.length > we.tagItems || !r.every((s) => typeof s == "string" && s.length <= we.tagChars)) return null;
  return G(t) ? t : null;
}
function Ao(t) {
  const e = { add: t.add, remove: t.remove, nowSeconds: t.nowSeconds, pubkey: t.pubkey };
  if (t.list === null || t.list === void 0) return t.seen ? null : xt(null, { ...e, fromNothing: !0 });
  const n = Vr(t.list, t.pubkey);
  return !n || t.seen && n.created_at < t.seen ? null : xt(n, e);
}
function So(t, e) {
  return t === null ? e.answered > 0 && e.newestAt === 0 : t.created_at >= e.newestAt;
}
const Ie = (t) => typeof t == "string" && t.includes("*") ? Q(t) : w(t), Xr = 30078, Jr = "bitlogin:taken-back:v1", Yr = 10002, S = {
  /** No more sites than this are listed. */
  sites: 200,
  /** An entry older than the longest a grant can live ends nothing that is left, and may be dropped. In seconds. */
  entrySec: 744 * 3600,
  /** A grant is checked when its last check is older than this. In seconds. */
  checkEverySec: 24 * 3600,
  /** A grant that has gone this long without a check that succeeded is locked until one does. In seconds. */
  staleSec: 72 * 3600,
  /** How many of the user's own write relays are carried to a signer. */
  relays: 4,
  /** How far ahead of this clock a record may be dated and still be believed. In seconds. */
  skewSec: 600
}, ko = { allBefore: 0, sites: [] }, mn = /^[0-9a-f]{32}$/u, ve = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 ? Math.floor(t) : 0;
function _o(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t;
  if (e.v !== 1 || !Array.isArray(e.sites)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const o of e.sites.slice(0, S.sites * 2)) {
    if (!o || typeof o != "object") continue;
    const a = o, l = Ie(a.site), c = ve(a.before);
    !l || l !== a.site || !c || n.set(l, Math.max(n.get(l) ?? 0, c));
  }
  const r = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(e.devices) ? e.devices.slice(0, S.sites * 2) : []) {
    const a = o ?? {}, l = ve(a.before);
    typeof a.device != "string" || !mn.test(a.device) || !l || r.set(a.device, Math.max(r.get(a.device) ?? 0, l));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(e.vr) ? e.vr.slice(0, S.sites * 2) : []) {
    const a = o ?? {}, l = Ie(a.site), c = ve(a.before);
    !l || l !== a.site || !c || s.set(l, Math.max(s.get(l) ?? 0, c));
  }
  return { allBefore: ve(e.all_before), sites: [...n].map(([o, a]) => ({ site: o, before: a })), ...r.size ? { devices: [...r].map(([o, a]) => ({ device: o, before: a })) } : {}, ...s.size ? { vr: [...s].map(([o, a]) => ({ site: o, before: a })) } : {} };
}
const Io = (t) => JSON.stringify({ v: 1, all_before: t.allBefore, sites: t.sites, ...t.devices?.length ? { devices: t.devices } : {}, ...t.vr?.length ? { vr: t.vr } : {} });
function Ae(t, e, n) {
  const r = Math.max(t.allBefore, e.allBefore), s = /* @__PURE__ */ new Map();
  for (const { site: i, before: u } of [...t.sites, ...e.sites]) s.set(i, Math.max(s.get(i) ?? 0, u));
  const o = [...s].map(([i, u]) => ({ site: i, before: u })).filter((i) => i.before > r && i.before + S.entrySec > n).sort((i, u) => u.before - i.before).slice(0, S.sites), a = /* @__PURE__ */ new Map();
  for (const { device: i, before: u } of [...t.devices ?? [], ...e.devices ?? []]) a.set(i, Math.max(a.get(i) ?? 0, u));
  const l = [...a].map(([i, u]) => ({ device: i, before: u })).filter((i) => i.before > r && i.before + S.entrySec > n).sort((i, u) => u.before - i.before).slice(0, S.sites), c = /* @__PURE__ */ new Map();
  for (const { site: i, before: u } of [...t.vr ?? [], ...e.vr ?? []]) c.set(i, Math.max(c.get(i) ?? 0, u));
  const f = [...c].map(([i, u]) => ({ site: i, before: u })).filter((i) => i.before > r && i.before + S.entrySec > n).sort((i, u) => u.before - i.before).slice(0, S.sites);
  return { allBefore: r, sites: o, ...l.length ? { devices: l } : {}, ...f.length ? { vr: f } : {} };
}
function Eo(t, e, n) {
  const r = Math.floor(n);
  if ("site" in e && e.vr === !0) {
    const o = Ie(e.site);
    return o ? Ae(t, { allBefore: 0, sites: [], vr: [{ site: o, before: r }] }, r) : t;
  }
  if ("all" in e) return Ae(t, { allBefore: r, sites: [] }, r);
  if ("device" in e) return mn.test(e.device) ? Ae(t, { allBefore: 0, sites: [], devices: [{ device: e.device, before: r }] }, r) : t;
  const s = Ie(e.site);
  return s ? Ae(t, { allBefore: 0, sites: [{ site: s, before: r }] }, r) : t;
}
function No(t, e, n) {
  const r = Q(e);
  return (t.vr ?? []).some((s) => s.before >= n && (s.site === e || (r ? Ee(s.site, r) : !!Q(s.site) && Ee(e, s.site))));
}
function Oo(t, e, n, r) {
  if (t.allBefore >= n || r && (t.devices ?? []).some((o) => o.device === r && o.before >= n)) return !0;
  const s = Q(e);
  return t.sites.some(
    (o) => o.before >= n && (o.site === e || (s ? Ee(o.site, s) : !!Q(o.site) && Ee(e, o.site)))
  );
}
function Lo(t, e, n) {
  let r = null;
  for (const s of t)
    !G(s) || s.kind !== Xr || s.pubkey !== e || s.tags.some((o) => o[0] === "d" && o[1] === Jr) && (s.created_at > n + S.skewSec || (!r || s.created_at > r.created_at) && (r = s));
  return r;
}
function gt(t) {
  const e = t.toLowerCase().replace(/\.$/u, "");
  if (!e.includes(".") || e.startsWith("[") || e.includes(":") || /^[0-9.]+$/u.test(e) || /^0x/u.test(e)) return !1;
  const n = e.split(".");
  return !n.every((r) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/u.test(r)) || /^[0-9]+$/u.test(n[n.length - 1]) ? !1 : !["localhost", "local", "internal", "lan", "home", "intranet", "private", "corp", "test", "invalid", "onion"].includes(n[n.length - 1]);
}
function qr(t, e = S.relays) {
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const r of t) {
    if (typeof r != "string" || r.length > 200 || !nr(r)) continue;
    let s;
    try {
      s = new URL(r);
    } catch {
      continue;
    }
    if (s.protocol !== "wss:" || s.search || !gt(s.hostname)) continue;
    const o = `${s.protocol}//${s.host}${s.pathname === "/" ? "" : s.pathname}`;
    if (n.includes(o) || n.push(o), n.length >= e) break;
  }
  return n;
}
function To(t, e, n = S.relays) {
  let r = null;
  for (const s of t)
    !G(s) || s.kind !== Yr || s.pubkey !== e || (!r || s.created_at > r.created_at) && (r = s);
  return r ? qr(
    r.tags.filter((s) => s[0] === "r" && (s[2] === void 0 || s[2] === "write")).map((s) => s[1]),
    n
  ) : [];
}
function xo(t) {
  return t.answered < Math.min(2, t.asked) || t.answered === 0 ? !1 : t.newestAt === null ? t.seenAt === 0 : t.readable && t.newestAt >= t.seenAt;
}
function Mo(t, e, n) {
  const r = Math.max(n, 0);
  return r && t - r < S.checkEverySec ? "fresh" : t - Math.max(r, e) >= S.staleSec ? "overdue" : "due";
}
const qe = "https://*.", Zr = ["bitblocks.network"];
function Q(t) {
  if (typeof t != "string" || t.length > 260 || !t.startsWith(qe)) return "";
  const e = t.slice(qe.length);
  return e !== e.toLowerCase() || e.endsWith(".") || !gt(e) ? "" : t;
}
const wn = (t) => Q(t) ? t.slice(qe.length) : "";
function Ee(t, e) {
  const n = wn(e);
  if (!n || typeof t != "string") return !1;
  try {
    const r = new URL(t);
    return r.protocol !== "https:" || r.port || r.origin !== t || !gt(r.hostname) ? !1 : r.hostname === n || r.hostname.endsWith(`.${n}`);
  } catch {
    return !1;
  }
}
const $o = (t) => Zr.includes(wn(t)), Ze = 14, vn = 13, Qr = 1059, es = 10050, Ne = {
  /** The most characters in one message. */
  chars: 2e3,
  /** No more than this many relays are put in a list of where messages reach someone. */
  relays: 4,
  /** A wrap handed over to be opened is not read past this many characters of content. */
  wrapChars: 6e4
}, Ro = { burst: 10, perMs: 6e4, hourly: 200 }, Po = { burst: 600, perMs: 6e4, hourly: 12e3 }, Do = { burst: 3, perMs: 6e4, hourly: 12 }, Oe = /^[0-9a-f]{64}$/u, ts = [
  [0, 9],
  [11, 31],
  [127, 159],
  [8203, 8204],
  [8206, 8207],
  [8232, 8239],
  [8288, 8303],
  [65279, 65279],
  [65529, 65531]
];
function Le(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, Ne.chars * 8).normalize("NFC")) {
    const r = n.codePointAt(0);
    e += ts.some(([s, o]) => r >= s && r <= o) ? " " : n;
  }
  return e = e.replace(/[^\S\n]+/gu, " ").replace(/ ?\n ?/gu, `
`).replace(/\n{3,}/gu, `

`).trim(), [...e].slice(0, Ne.chars).join("").trim();
}
function ns(t) {
  const e = Le(t.text);
  if (!Oe.test(t.from) || typeof t.to != "string" || !Oe.test(t.to) || t.from === t.to || !e) return null;
  const n = { kind: Ze, pubkey: t.from, created_at: Math.floor(t.nowSeconds), tags: [["p", t.to]], content: e };
  return { ...n, id: jt(n) };
}
function Co(t, e) {
  const n = t.getPublicKey(), r = ns({ from: n, to: e.to, text: e.text, nowSeconds: e.nowSeconds });
  if (!r) return null;
  const s = JSON.stringify(r), o = (a) => t.signEvent({ kind: vn, created_at: Math.floor(e.nowSeconds), tags: [], content: t.nip44Encrypt(a, s) });
  return { message: r, seals: [o(r.tags[0][1]), o(n)] };
}
function rs(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  return !G(e) || e.kind !== vn || e.tags.length !== 0 ? null : e;
}
function ss(t, e, n) {
  let r;
  try {
    r = JSON.parse(t);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.kind !== Ze || r.pubkey !== e || typeof r.pubkey != "string" || !Oe.test(r.pubkey) || typeof r.content != "string" || typeof r.created_at != "number" || !Number.isInteger(r.created_at) || !Array.isArray(r.tags) || !r.tags.every((l) => Array.isArray(l) && l.every((c) => typeof c == "string"))) return null;
  const s = [...new Set(r.tags.filter((l) => l[0] === "p" && typeof l[1] == "string" && Oe.test(l[1])).map((l) => l[1]))], o = Le(r.content);
  return s.length === 0 || !o || r.pubkey !== n && !s.includes(n) ? null : { id: jt({ kind: Ze, pubkey: r.pubkey, created_at: r.created_at, tags: r.tags, content: r.content }), from: r.pubkey, to: s, text: o, at: r.created_at };
}
function jo(t, e) {
  const n = t.getPublicKey();
  if (!e || typeof e != "object") return null;
  const r = e;
  if (r.kind !== Qr || typeof r.content != "string" || r.content.length > Ne.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20 || !G(e) || !e.tags.some((s) => s[0] === "p" && s[1] === n)) return null;
  try {
    const s = rs(t.nip44Decrypt(e.pubkey, e.content));
    return s ? ss(t.nip44Decrypt(s.pubkey, s.content), s.pubkey, n) : null;
  } catch {
    return null;
  }
}
function os(t) {
  if (typeof t != "string" || t.length > 200) return "";
  try {
    const e = new URL(t.trim()), n = e.hostname;
    return e.protocol !== "wss:" || e.username || e.password || !n.includes(".") || n.startsWith("[") || /^[0-9.]+$/u.test(n) || /\.(local|localhost|internal|lan|home)$/iu.test(n) ? "" : (e.hash = "", e.href.replace(/\/$/u, ""));
  } catch {
    return "";
  }
}
function Ko(t, e) {
  if (!Array.isArray(t) || t.length > 8) return null;
  const n = [...new Set(t.map(os).filter(Boolean))].slice(0, Ne.relays);
  return n.length === 0 ? null : { kind: es, created_at: Math.floor(e), tags: n.map((r) => ["relay", r]), content: "" };
}
const is = 37306, Mt = 37300, Qe = {
  /** No more scores than this for one world in `perMs`, and in an hour. Counted apart from notes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The most a score may be. */
  most: 9007199254740991,
  /** The longest a board's title may be, in characters. */
  title: 60
}, as = /^[a-z0-9][a-z0-9-]{0,31}$/u, ls = /^(\d+):([0-9a-f]{64}):(.*)$/su;
function ie(t) {
  if (typeof t != "string" || t.length > 200) return "";
  const e = ls.exec(t);
  return e && Number(e[1]) === Mt && e[3] !== "" ? `${Mt}:${e[2]}:${e[3]}` : "";
}
function et(t) {
  return typeof t == "string" && as.test(t) ? t : "";
}
function tt(t) {
  const e = typeof t == "string" && /^\d{1,16}$/u.test(t) ? Number(t) : t;
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0 && e <= Qe.most ? e : null;
}
function nt(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, Qe.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, Qe.title).join("").trim();
}
function cs(t, e) {
  if (t !== "time") return String(e).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
  const n = Math.round(e / 100), r = Math.floor(n / 600), s = n % 600 / 10;
  return r ? `${r} min ${s.toFixed(1)} s` : `${s.toFixed(1)} s`;
}
function Bo(t) {
  const e = w(t.origin), n = ie(t.world), r = et(t.board), s = tt(t.score);
  if (!e || !n || !r || s === null) return null;
  const o = nt(t.title), a = t.format === "time" ? "time" : "number";
  return {
    kind: is,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["board", r, ...o ? [o] : []],
      ["score", String(s), ...a === "time" ? ["time"] : []],
      ["alt", `A score in a world: ${o ? `${o}: ` : ""}${cs(a, s)}`],
      [Te, e]
    ],
    content: ""
  };
}
const us = 37307, $t = {
  /** No more than this many for one world in `perMs`, and in an hour. Counted apart from notes and scores. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The longest a title may be, in characters. */
  title: 60
}, fs = /^[a-z0-9][a-z0-9-]{0,31}$/u;
function rt(t) {
  return typeof t == "string" && fs.test(t) ? t : "";
}
function st(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, $t.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, $t.title).join("").trim();
}
function Uo(t) {
  const e = w(t.origin), n = ie(t.world), r = rt(t.id), s = st(t.title);
  return !e || !n || !r || !s ? null : {
    kind: us,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["achievement", r],
      ["title", s],
      ["alt", `An achievement in a world: ${s}`],
      [Te, e]
    ],
    content: ""
  };
}
const An = "nswp-signer", Sn = "nswp-handoff", Pe = 1, pe = {
  /** The longest a note's content may be, in characters. */
  contentChars: 8e3,
  tags: 60,
  tagItems: 8,
  tagChars: 400,
  /** How long a remembered site BitLogin knows stays allowed, in seconds: thirty days from Allow, unless the user signs out of it sooner. */
  grantSec: 720 * 3600,
  /** The same for a site BitLogin does not know: seven days (§SW11). */
  unknownGrantSec: 168 * 3600,
  /** How long a site that is not remembered stays allowed while its page stays open, in seconds (§SW11). */
  visitSec: 12 * 3600,
  /** No more than this many signatures for one site in `perMs`. The same numbers as NSWP's own (kit 0.28.0). */
  burst: 3,
  perMs: 6e4,
  /** And no more than this many in an hour. */
  hourly: 20,
  /** Room passes are counted apart from notes (§SW16), so signing in does not use up a post: this many in `perMs`. */
  passBurst: 2,
  /** And this many in an hour. */
  passHourly: 10
}, ds = [1, 7], ps = [4, 13, 14, 15, 1059, 1060, 13194, 22242, 23194, 23195, 24133, 27235, 27300, 27301, 30078], hs = [0, 5, 10002], Wo = { burst: 2, perMs: 6e4, hourly: 10 }, Fo = 5 * 6e4;
function bt(t) {
  return typeof t != "number" || !Number.isInteger(t) || t < 0 || t > 65535 || ps.includes(t) ? "never" : ds.includes(t) ? "ordinary" : "careful";
}
const Te = "nswp:world";
function w(t) {
  if (typeof t != "string" || t.length > 300) return "";
  try {
    const e = new URL(t);
    return (e.protocol === "https:" || e.protocol === "http:") && e.origin !== "null" ? e.origin : "";
  } catch {
    return "";
  }
}
function ot(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, 400).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, 48).join("").trim();
}
function zo(t, e, n) {
  return mt(t, e, n, (r) => bt(r) === "ordinary");
}
const ys = 27300;
function Ho(t) {
  return !t || t.sign.includes(ys);
}
const Rt = 37308;
function Go(t, e, n) {
  const r = t, s = r?.kind === Rt && Array.isArray(r.tags) && r.tags.some((o) => Array.isArray(o) && o[0] === "d") && r.tags.filter((o) => Array.isArray(o) && o[0] === "d").every((o) => o[1] === "bag" && o.length === 2);
  return mt(t, e, n, (o) => bt(o) === "ordinary" || o === Rt && s);
}
function gs(t, e, n) {
  return mt(t, e, n, (r) => bt(r) === "careful" && hs.includes(r));
}
function mt(t, e, n, r) {
  const s = w(e);
  if (!s || !t || typeof t != "object") return null;
  const o = t;
  if (!r(o.kind) || typeof o.content != "string" || [...o.content].length > pe.contentChars || !Array.isArray(o.tags) || o.tags.length > pe.tags) return null;
  const a = [];
  for (const l of o.tags) {
    if (!Array.isArray(l) || l.length === 0 || l.length > pe.tagItems || !l.every((c) => typeof c == "string" && c.length <= pe.tagChars)) return null;
    l[0] !== Te && a.push([...l]);
  }
  return a.push([Te, s]), { kind: o.kind, created_at: Math.floor(n), tags: a, content: o.content };
}
function Vo(t = pe, e = []) {
  let n = e.filter((r) => typeof r == "number" && Number.isFinite(r));
  return {
    times: () => [...n],
    take(r) {
      return n = n.filter((s) => r - s < 36e5), n.length >= t.hourly || n.filter((s) => r - s < t.perMs).length >= t.burst ? !1 : (n.push(r), !0);
    }
  };
}
const kn = /^[0-9a-z-]{1,40}$/iu, K = /^[0-9a-f]{64}$/u, Xo = (t) => ({ nswp: An, v: Pe, ...t });
function Jo(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.nswp !== An || e.v !== Pe || typeof e.id != "string" || !kn.test(e.id)) return null;
  if (e.t === "state") return { t: "state", id: e.id };
  if (e.t === "pair") return { t: "pair", id: e.id };
  if (e.t === "walletState" || e.t === "filesList" || e.t === "vrOff") return { t: e.t, id: e.id };
  if (e.t === "walletReceive" && W(e.sats)) return { t: "walletReceive", id: e.id, sats: W(e.sats), ...typeof e.mint == "string" && e.mint.length <= 300 ? { mint: e.mint } : {} };
  if (e.t === "walletClaim" && typeof e.quote == "string" && e.quote.length > 0 && e.quote.length <= 200) return { t: "walletClaim", id: e.id, quote: e.quote };
  if (e.t === "walletSend" && H(e.invoice)) return { t: "walletSend", id: e.id, invoice: H(e.invoice) };
  if (e.t === "walletToken" && W(e.sats)) return { t: "walletToken", id: e.id, sats: W(e.sats) };
  if (e.t === "walletTake" && typeof e.token == "string" && /^cashu[AB][A-Za-z0-9_\-=+/]{10,20000}$/u.test(e.token.trim())) return { t: "walletTake", id: e.id, token: e.token.trim() };
  if (e.t === "fileOpen" && typeof e.file == "string" && /^[A-Za-z0-9_-]{1,80}$/u.test(e.file)) return { t: "fileOpen", id: e.id, file: e.file };
  if (e.t === "fileSave") {
    const n = xe(e);
    return n ? { t: "fileSave", id: e.id, ...n, private: e.private !== !1 } : null;
  }
  if (e.t === "confirmed" && typeof e.confirm == "string" && /^[0-9a-f]{24}$/u.test(e.confirm)) return { t: "confirmed", id: e.id, confirm: e.confirm, yes: e.yes === !0, ...typeof e.file == "string" && e.file.length > 0 && e.file.length <= 200 ? { file: e.file } : {} };
  if (e.t === "pairCancel") return { t: "pairCancel", id: e.id };
  if (e.t === "lock") return { t: "lock", id: e.id };
  if (e.t === "sign" && e.event && typeof e.event == "object") return { t: "sign", id: e.id, event: e.event };
  if (e.t === "propose" && e.event && typeof e.event == "object") return { t: "propose", id: e.id, event: e.event };
  if (e.t === "wallet") return { t: "wallet", id: e.id };
  if (e.t === "pay" && H(e.invoice)) return { t: "pay", id: e.id, invoice: H(e.invoice) };
  if (e.t === "tip" && W(e.sats) && (e.to === void 0 || typeof e.to == "string" && K.test(e.to))) return { t: "tip", id: e.id, sats: W(e.sats), ...typeof e.to == "string" ? { to: e.to } : {} };
  if (e.t === "guests" && typeof e.world == "string" && e.world.startsWith("37300:") && be(e.world) && bn.includes(e.change) && typeof e.key == "string" && K.test(e.key) && (e.list === null || e.list && typeof e.list == "object"))
    return { t: "guests", id: e.id, world: e.world, list: e.list, change: e.change, key: e.key, none: e.none === !0 };
  if ((e.t === "buy" || e.t === "have") && Y(e.listing)) return { t: e.t, id: e.id, listing: Y(e.listing) };
  if (e.t === "file-pick") return { t: "file-pick", id: e.id };
  if (e.t === "file-save") {
    const n = xe(e);
    return n ? { t: "file-save", id: e.id, ...n, private: e.private !== !1 } : null;
  }
  if (e.t === "pass" && typeof e.session == "string" && K.test(e.session)) return { t: "pass", id: e.id, session: e.session };
  if (e.t === "save" && X(e.slot) && ht(e.data)) return { t: "save", id: e.id, slot: X(e.slot), data: e.data };
  if (e.t === "find" && X(e.slot)) return { t: "find", id: e.id, slot: X(e.slot) };
  if (e.t === "open" && e.event && typeof e.event == "object") return { t: "open", id: e.id, event: e.event };
  if (e.t === "want" && e.permissions === void 0 && Array.isArray(e.more)) return { t: "wantMore", id: e.id, more: de(e.more) };
  if (e.t === "want" && e.permissions === void 0 && e.more === void 0 && e.family !== void 0) return { t: "wantFamily", id: e.id, family: Q(e.family), ...e.guest === !0 ? { guest: !0 } : {} };
  if (e.t === "follow" && (e.list === null || e.list && typeof e.list == "object")) {
    const n = typeof e.add == "string" && K.test(e.add), r = typeof e.remove == "string" && K.test(e.remove);
    return n === r ? null : { t: "follow", id: e.id, list: e.list, ...n ? { add: e.add } : { remove: e.remove } };
  }
  if (e.t === "score" && ie(e.world) && et(e.board) && tt(e.score) !== null) return { t: "score", id: e.id, world: ie(e.world), board: et(e.board), score: tt(e.score), ...nt(e.title) ? { title: nt(e.title) } : {}, ...e.format === "time" ? { format: "time" } : {} };
  if (e.t === "achieve" && ie(e.world) && rt(e.achievement) && st(e.title))
    return { t: "achieve", id: e.id, world: ie(e.world), achievement: rt(e.achievement), title: st(e.title) };
  if (e.t === "seal" && typeof e.to == "string" && K.test(e.to) && Le(e.text)) return { t: "seal", id: e.id, to: e.to, text: Le(e.text) };
  if (e.t === "unwrap" && e.event && typeof e.event == "object") return { t: "unwrap", id: e.id, event: e.event };
  if (e.t === "reach" && Array.isArray(e.relays) && e.relays.length <= 8 && e.relays.every((n) => typeof n == "string" && n.length <= 200)) return { t: "reach", id: e.id, relays: e.relays };
  if (e.t === "want") {
    const n = Rn(e.permissions);
    return n ? { t: "want", id: e.id, permissions: n } : null;
  }
  return (e.t === "encrypt" || e.t === "decrypt") && typeof e.peer == "string" && K.test(e.peer) && typeof e.text == "string" && e.text.length <= 2e5 ? { t: e.t, id: e.id, peer: e.peer, text: e.text, scheme: e.scheme === "nip04" ? "nip04" : "nip44" } : e.t === "read" && e.event && typeof e.event == "object" ? { t: "read", id: e.id, event: e.event } : null;
}
const bs = 2e4, _n = 60, ms = 25 * 1024 * 1024;
function xe(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = Ke(e.name), r = e.bytes instanceof Uint8Array ? e.bytes : e.bytes instanceof ArrayBuffer ? new Uint8Array(e.bytes) : null;
  return !n || !r || r.length === 0 || r.length > ms ? null : { name: n, type: typeof e.type == "string" && /^[\x21-\x7e]{3,120}$/u.test(e.type) && e.type.includes("/") ? e.type.toLowerCase() : "application/octet-stream", bytes: r };
}
const Se = (t) => {
  try {
    const e = new URL(String(t));
    return typeof t == "string" && t.length <= 400 && (e.protocol === "https:" || e.protocol === "http:") ? e.href : "";
  } catch {
    return "";
  }
}, ws = (t) => typeof t == "string" && t.length <= 2e3 && /^nostr\+walletconnect:\/\/[0-9a-f]{64}\?[\x21-\x7e]+$/u.test(t) ? t : "";
function je(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.what === "wallet") return { what: "wallet" };
  if (n.what === "pick") return { what: "pick" };
  if (n.what === "save") {
    const s = xe(n);
    return s ? { what: "save", ...s, private: n.private !== !1 } : null;
  }
  if (n.what === "tip") {
    const s = n;
    return !W(s.sats) || s.to !== void 0 && !(typeof s.to == "string" && K.test(s.to)) ? null : { what: "tip", sats: W(s.sats), ...typeof s.to == "string" ? { to: s.to } : {} };
  }
  if (n.what === "guests") {
    const s = n;
    return typeof s.world != "string" || !s.world.startsWith("37300:") || !be(s.world) || !bn.includes(s.change) || typeof s.key != "string" || !K.test(s.key) || s.list !== null && !(s.list && typeof s.list == "object") ? null : { what: "guests", world: s.world, list: s.list ?? null, change: s.change, key: s.key, none: s.none === !0 };
  }
  if (n.what === "buy") return Y(n.listing) ? { what: "buy", listing: Y(n.listing) } : null;
  if (n.what === "pay") return H(n.invoice) ? { what: "pay", invoice: H(n.invoice) } : null;
  if (n.what !== "sign") return null;
  const r = gs(n.event, e, n.event?.created_at ?? 0);
  return r && JSON.stringify(r.tags) === JSON.stringify(n.event.tags) ? { what: "sign", event: r } : null;
}
const Yo = (t) => ({ nswp: Sn, v: Pe, ...t });
function qo(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.nswp !== Sn || e.v !== Pe || typeof e.nonce != "string" || !kn.test(e.nonce)) return null;
  const n = (r) => typeof r == "string" && K.test(r);
  if (e.t === "hello") return { t: "hello", nonce: e.nonce };
  if (e.t === "frame" && w(e.world) && n(e.recipient)) {
    const r = e.wants === void 0 ? void 0 : Rn(e.wants);
    return r === null ? null : { t: "frame", nonce: e.nonce, world: w(e.world), recipient: e.recipient, ...e.guest === !0 ? { guest: !0 } : {}, ...e.vr === !0 ? { vr: !0 } : {}, ...r ? { wants: r } : {}, ...e.turnedDown === !0 ? { turnedDown: !0 } : {}, ...!r && de(e.more).length ? { more: de(e.more) } : {}, ...!r && de(e.has).length ? { has: de(e.has) } : {}, ...e.family === !0 ? { family: !0 } : {}, ...je(e.ask, w(e.world)) && n(e.pubkey) && !(r && je(e.ask, w(e.world)).what === "wallet") ? { ask: je(e.ask, w(e.world)), pubkey: e.pubkey } : {} };
  }
  if (e.t === "answer" && w(e.world)) {
    const r = e.wallet === void 0 ? "" : ws(e.wallet);
    if (e.wallet !== void 0 && !r) return null;
    const s = e.event && typeof e.event == "object" ? e.event : void 0, o = e.paid && typeof e.paid == "object" ? e.paid : null, a = o && H(o.invoice) ? { invoice: H(o.invoice), ...typeof o.preimage == "string" && K.test(o.preimage) ? { preimage: o.preimage } : {} } : null;
    if (e.paid !== void 0 && !a) return null;
    const l = e.saved && typeof e.saved == "object" ? e.saved : null, c = l && Ke(l.name) && typeof l.size == "number" && Number.isSafeInteger(l.size) && l.size >= 0 ? { name: Ke(l.name), size: l.size, private: l.private !== !1, ...l.private === !1 && Se(l.url) ? { url: Se(l.url) } : {} } : null;
    if (e.saved !== void 0 && !c) return null;
    const f = e.file === void 0 ? null : xe(e.file);
    if (e.file !== void 0 && !f) return null;
    const i = f ? { ...f, ...Se(e.file.url) ? { url: Se(e.file.url) } : {} } : null, u = e.tipped && typeof e.tipped == "object" ? e.tipped : null, d = u && W(u.sats) ? { sats: W(u.sats), ...typeof u.preimage == "string" && K.test(u.preimage) ? { preimage: u.preimage } : {} } : null;
    if (e.tipped !== void 0 && !d) return null;
    const h = e.bought && typeof e.bought == "object" ? e.bought : null, g = h && h.receipt && typeof h.receipt == "object" ? { receipt: h.receipt, ...typeof h.delivery == "string" && h.delivery.length > 0 && h.delivery.length <= bs ? { delivery: h.delivery } : {} } : null;
    if (e.bought !== void 0 && !g) return null;
    const p = e.listed && typeof e.listed == "object" ? e.listed : void 0;
    return e.listed !== void 0 && !p || [s, r, a, c, i, d, g, p].filter(Boolean).length > 1 ? null : { t: "answer", nonce: e.nonce, world: w(e.world), ...s ? { event: s } : {}, ...p ? { listed: p } : {}, ...r ? { wallet: r } : {}, ...a ? { paid: a } : {}, ...c ? { saved: c } : {}, ...i ? { file: i } : {}, ...d ? { tipped: d } : {}, ...g ? { bought: g } : {} };
  }
  if (e.t === "held" && w(e.world) && Array.isArray(e.receipts) && e.receipts.length <= _n && e.receipts.every((r) => r && typeof r == "object"))
    return { t: "held", nonce: e.nonce, world: w(e.world), receipts: e.receipts };
  if (e.t === "grant" && w(e.world) && e.sealed && typeof e.sealed == "object") {
    const r = e.sealed;
    if (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 12e3) return null;
    const s = ot(e.name);
    return { t: "grant", nonce: e.nonce, world: w(e.world), sealed: { senderPublicKey: r.senderPublicKey, payload: r.payload }, ...s ? { name: s } : {} };
  }
  if (e.t === "guestSeal" && w(e.world) && n(e.to)) return { t: "guestSeal", nonce: e.nonce, world: w(e.world), to: e.to };
  if (e.t === "guestSealed") {
    const r = e.sealed && typeof e.sealed == "object" ? e.sealed : null;
    return r && (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 4e3) ? null : { t: "guestSealed", nonce: e.nonce, sealed: r ? { senderPublicKey: r.senderPublicKey, payload: r.payload } : null };
  }
  return e.t === "done" && typeof e.ok == "boolean" ? { t: "done", nonce: e.nonce, ok: e.ok } : null;
}
function Zo(t, e, n) {
  const r = [];
  for (const s of t.slice(0, _n)) {
    const o = cn(s, n);
    o && o.buyer === e && r.push(o.event);
  }
  return r;
}
const se = { kinds: 64, prefixes: 8, origins: 8, peers: 8, prefixChars: 64 }, ee = 30078, ye = 27235, In = 24242, wt = 22242, En = 13, vs = 37304, Nn = ["bitlogin", "nswp:governance:"];
function On(t) {
  return Nn.some((e) => t.startsWith(e));
}
const As = { leastChars: 8 };
function Ss(t) {
  const e = typeof t == "string" ? /^30078:[0-9a-f]{64}:(.*)$/su.exec(t) : null;
  return !!e && On(e[1]);
}
function Ln(t) {
  return t.length < As.leastChars || !(t.endsWith("/") || t.endsWith(":")) ? !1 : !Nn.some((e) => t.startsWith(e) || e.startsWith(t));
}
const Tn = [13194, 23194, 23195, 24133, 27301, 37304], le = {
  "https://bitvid.network": { name: "Bitvid" },
  "https://beta.bitvid.network": { name: "Bitvid (beta)" },
  "https://unstable.bitvid.network": { name: "Bitvid (unstable)" },
  "https://bitunlock.network": { name: "BitUnlock" },
  // `bitportal/settings` is a visitor's BitPortal settings, sealed to their own key: BitPortal's to write, no one else's.
  "https://portal.bitblocks.network": { name: "BitPortal", reserved: [27300, 27302, 27303], names: ["bitportal/"] },
  "https://imsatisfied.app": { name: "Satisfied" },
  "https://adzaps.net": { name: "AdZap" },
  "https://www.adzaps.net": { name: "AdZap" },
  "https://tessera.bitblocks.network": { name: "Tessera" },
  "https://bitroad.network": { name: "BitRoad" },
  "https://www.bitroad.network": { name: "BitRoad" }
}, me = [27300, 27302, 27303], ks = 27303;
function Qo(t) {
  return Object.hasOwn(le, t) ? le[t].name : null;
}
function te(t) {
  if (typeof t != "string" || t.length > 300) return !1;
  let e;
  try {
    const o = new URL(t);
    if (o.protocol !== "https:" && o.protocol !== "http:") return !1;
    e = o.hostname.toLowerCase();
  } catch {
    return !1;
  }
  if (e === "localhost" || e.endsWith(".localhost") || e === "[::1]") return !0;
  const n = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(e)?.slice(1).map(Number);
  if (!n || n.some((o) => o > 255)) return !1;
  const [r, s] = n;
  return r === 127 || r === 10 || r === 192 && s === 168 || r === 172 && s >= 16 && s <= 31;
}
const _s = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app"], ei = (t) => typeof t == "string" && (_s.includes(t) || te(t)), Is = ["https://bitlogin-beta.vercel.app"], ti = (t) => typeof t == "string" && (Is.includes(t) || te(t)), Es = [], ni = (t) => typeof t == "string" && (Es.includes(t) || te(t));
function Ns(t, e) {
  return Object.hasOwn(le, t) ? le[t].reserved ?? [] : te(e) && te(t) ? me : [];
}
const xn = () => {
  try {
    return globalThis.location?.origin ?? "";
  } catch {
    return "";
  }
}, vt = (t) => Ns(t, xn()), ri = (t) => !Object.hasOwn(le, t) && vt(t).length > 0;
function si(t, e) {
  const n = vt(t);
  if (![...e.sign, ...e.read].every((s) => !me.includes(s) || n.includes(s))) return !1;
  const r = Mn(t);
  return e.appData.every((s) => !r.some((o) => s.startsWith(o) || o.startsWith(s)));
}
function Mn(t) {
  return te(xn()) && te(t) ? [] : Object.entries(le).filter(([e]) => e !== t).flatMap(([, e]) => e.names ?? []);
}
const $n = [0, 3, 5, 1e4, 10002, 10050, wt], Os = [...$n, In, ...me], Ls = [4, En, 1059], Ts = [ye, In, wt], ge = /^[0-9a-f]{64}$/u, Me = (t) => typeof t == "number" && Number.isInteger(t) && t >= 0 && t <= 65535, fe = (t) => [...new Set(t)];
function Rn(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = (i) => i === void 0 ? [] : Array.isArray(i) ? i : null, r = n(e.sign), s = n(e.appData), o = n(e.proofs), a = n(e.read), l = n(e.peers);
  if (!r || !s || !o || !a || !l || r.length > se.kinds || a.length > se.kinds || s.length > se.prefixes || o.length > se.origins || l.length > se.peers || !r.every(Me) || !a.every(Me) || r.some((i) => Tn.includes(i)) || a.includes(vs) || r.length === 0 && a.length === 0 && l.length === 0) return null;
  for (const i of s)
    if (typeof i != "string" || i.length === 0 || i.length > se.prefixChars || !Ln(i) || ot(i) !== i) return null;
  if ((r.includes(ee) || a.includes(ee)) !== s.length > 0) return null;
  const c = [];
  for (const i of o) {
    const u = w(i);
    if (!u || u !== i || !u.startsWith("https://")) return null;
    c.push(u);
  }
  if (c.length > 0 && !r.includes(ye) || !l.every((i) => typeof i == "string" && ge.test(i))) return null;
  const f = ot(e.name);
  return {
    ...f ? { name: f } : {},
    sign: fe(r).sort((i, u) => i - u),
    appData: fe(s),
    proofs: fe(c),
    read: fe(a).sort((i, u) => i - u),
    peers: fe(l)
  };
}
const oi = {
  /** Proofs, and the application's own data: what applications sign on timers. */
  quiet: { burst: 300, perMs: 6e4, hourly: 6e3 },
  public: { burst: 60, perMs: 6e4, hourly: 1200 },
  sensitive: { burst: 30, perMs: 6e4, hourly: 300 },
  read: { burst: 600, perMs: 6e4, hourly: 12e3 }
}, oe = {
  contentChars: 1e5,
  tags: 2500,
  /** Who someone follows (kind 3) is one note with a tag for each person: more are let through. */
  followTags: 2e4,
  tagItems: 16,
  tagChars: 1e3,
  clockSlackSec: 600
}, it = (t) => t >= 3e4 && t < 4e4;
function ii(t) {
  return $n.includes(t) && t !== wt || me.includes(t) ? "sensitive" : Ts.includes(t) || it(t) ? "quiet" : "public";
}
const Pt = "bitlogin:site", De = (t, e) => t.filter((n) => n[0] === e && typeof n[1] == "string").map((n) => n[1]);
function Pn(t, e) {
  const n = De(e, "d");
  return n[0] === void 0 || n.some(On) ? !1 : t.appData.some((s) => Ln(s) && n.every((o) => o.startsWith(s)));
}
function xs(t, e, n) {
  const r = De(n, "u");
  return r.length === 0 ? !1 : r.every((s) => {
    const o = w(s);
    return o !== "" && (o === e || t.proofs.includes(o));
  });
}
function ai(t, e, n, r) {
  const s = w(n);
  if (!s || !e || typeof e != "object") return null;
  const o = e;
  if (!Me(o.kind) || Tn.includes(o.kind) || !t.sign.includes(o.kind) || me.includes(o.kind) && !vt(s).includes(o.kind) || typeof o.content != "string" || o.content.length > oe.contentChars || !Array.isArray(o.tags) || o.tags.length > (o.kind === 3 ? oe.followTags : oe.tags)) return null;
  const a = [];
  for (const i of o.tags) {
    if (!Array.isArray(i) || i.length === 0 || i.length > oe.tagItems || !i.every((u) => typeof u == "string" && u.length <= oe.tagChars)) return null;
    if (i[0] !== Pt) {
      if (i[0] === "nswp:world") {
        if (o.kind !== ks) continue;
        if (i.length !== 2 || w(i[1]) !== i[1] || a.some((u) => u[0] === "nswp:world")) return null;
      }
      a.push([...i]);
    }
  }
  if (o.kind === ee && !Pn(t, a) || o.kind === ee && De(a, "d").some((i) => Mn(s).some((u) => i.startsWith(u))) || o.kind === 5 && a.some((i) => i[0] === "a" && Ss(i[1])) || o.kind === ye && !xs(t, s, a)) return null;
  if (o.kind === En) {
    if (a.length > 0) return null;
  } else
    a.push([Pt, s]);
  const l = Math.floor(r), c = typeof o.created_at == "number" && Number.isInteger(o.created_at) ? o.created_at : l, f = Math.abs(c - l) <= oe.clockSlackSec ? c : l;
  return { kind: o.kind, created_at: f, tags: a, content: o.content };
}
function li(t, e, n) {
  return typeof n == "string" && ge.test(n) && (n === e || t.peers.includes(n));
}
function ci(t, e) {
  return typeof e == "string" && ge.test(e) && t.peers.includes(e);
}
function Ms(t, e, n) {
  if (!Me(n.kind) || !t.read.includes(n.kind) || typeof n.pubkey != "string" || !ge.test(n.pubkey) || !Array.isArray(n.tags)) return null;
  const r = n.tags.filter((o) => Array.isArray(o) && o.every((a) => typeof a == "string"));
  if (n.kind === ee && !Pn(t, r)) return null;
  if (n.pubkey !== e) return n.pubkey;
  const s = De(r, "p")[0];
  return s !== void 0 && ge.test(s) ? s : e;
}
function ui(t, e, n) {
  const r = Ms(t, e, n);
  return r ? n.pubkey === e && r !== e ? [r, e] : [r] : [];
}
const $s = {
  0: "change your profile",
  1: "post notes",
  3: "change who you follow",
  4: "send private messages (older kind)",
  5: "delete what you have posted, which can include records BitLogin keeps for you on relays",
  6: "repost notes",
  7: "post reactions",
  13: "send private messages",
  15: "send files in private messages",
  16: "repost other things",
  21: "post videos",
  22: "post short videos",
  1063: "post file details",
  1111: "post comments",
  1573: "place orders",
  1984: "report content",
  7376: "record what your Cashu wallet spent",
  9734: "ask for zaps",
  1e4: "change who you have muted",
  10002: "change which relays you use",
  10050: "change where private messages reach you",
  20001: "send read receipts",
  20002: "show when you are typing",
  22242: "sign in to relays as you",
  24242: "upload, list and delete your files at file hosts",
  27300: "give worlds a pass that says who you are",
  27302: "let a world open a terminal on a computer of yours",
  27303: "give a world access you have granted it",
  3e4: "change your lists",
  30004: "change your lists of worlds",
  30015: "change your interests",
  34235: "post videos",
  34236: "post short videos",
  37300: "announce a world as yours",
  37305: "rate worlds, from one to five stars",
  37306: "post your scores on worlds' boards",
  37307: "show which achievements you hold in worlds",
  37308: "change what is in your bag: the items you carry between worlds"
}, Rs = {
  4: "read your private messages (older kind)",
  13: "read your private messages",
  1059: "read your private messages",
  1573: "read orders sent to you",
  7375: "read the money in your Cashu wallet",
  7376: "read what your Cashu wallet spent",
  1e4: "read who you have muted",
  3e4: "read your private lists"
}, Dt = (t) => {
  try {
    return new URL(t).host;
  } catch {
    return t;
  }
};
function fi(t, e) {
  const n = [], r = [], s = [], o = (a, l) => {
    a.includes(l) || a.push(l);
  };
  t.sign.includes(ye) && o(n, `prove who you are to ${[Dt(e), ...t.proofs.map(Dt)].join(", ")}`);
  for (const a of t.sign) {
    if (a === ye) continue;
    if (a === ee) {
      o(n, `save its own data (${t.appData.join(", ")})`);
      continue;
    }
    const l = $s[a];
    if (!l) {
      it(a) ? o(n, `save its own kind of data (kind ${a})`) : s.push(a);
      continue;
    }
    o(Os.includes(a) ? r : n, l);
  }
  s.length > 0 && o(n, `sign kinds BitLogin has no words for: ${s.join(", ")}`);
  for (const a of t.read) {
    if (a === ee) {
      o(n, `read its own saved data (${t.appData.join(", ")})`);
      continue;
    }
    const l = Rs[a];
    l ? o(Ls.includes(a) || a === 7375 ? r : n, l) : o(n, it(a) ? `read its own kind of data (kind ${a})` : `read what is encrypted in kind ${a}`);
  }
  return t.peers.length > 0 && o(n, `exchange encrypted messages with ${t.peers.length === 1 ? "one service" : `${t.peers.length} services`} it names (${t.peers.map((a) => `${a.slice(0, 8)}…`).join(", ")})`), { ordinary: n, sensitive: r };
}
export {
  mo as $,
  hs as A,
  An as B,
  Pe as C,
  Te as D,
  Fo as E,
  Q as F,
  $o as G,
  Qo as H,
  Ee as I,
  Kt as J,
  le as K,
  ln as L,
  Wt as M,
  Bs as N,
  Ut as O,
  _t as P,
  Ws as Q,
  Us as R,
  J as S,
  re as T,
  pt as U,
  Fs as V,
  Ks as W,
  Cs as X,
  Vs as Y,
  Er as Z,
  wo as _,
  $r as a,
  Yr as a$,
  Je as a0,
  Fr as a1,
  Tt as a2,
  Vo as a3,
  pe as a4,
  oi as a5,
  Wo as a6,
  Xo as a7,
  Jo as a8,
  si as a9,
  ke as aA,
  Nt as aB,
  z as aC,
  V as aD,
  lr as aE,
  lo as aF,
  Et as aG,
  B as aH,
  qr as aI,
  de as aJ,
  Ft as aK,
  js as aL,
  zs as aM,
  ct as aN,
  Hs as aO,
  Ys as aP,
  Zs as aQ,
  Qs as aR,
  Xn as aS,
  Gs as aT,
  eo as aU,
  Xs as aV,
  Yn as aW,
  Jn as aX,
  Js as aY,
  qs as aZ,
  Xt as a_,
  gs as aa,
  Ho as ab,
  ai as ac,
  Go as ad,
  zo as ae,
  ii as af,
  qo as ag,
  ws as ah,
  Zo as ai,
  zr as aj,
  Yo as ak,
  bt as al,
  wn as am,
  ot as an,
  ri as ao,
  me as ap,
  fi as aq,
  go as ar,
  gt as as,
  qe as at,
  nr as au,
  uo as av,
  _r as aw,
  Sr as ax,
  co as ay,
  ae as az,
  Rr as b,
  To as b0,
  Ye as b1,
  bo as b2,
  be as b3,
  Wr as b4,
  so as b5,
  ui as b6,
  ci as b7,
  Ls as b8,
  li as b9,
  Do as bA,
  Po as bB,
  Ro as bC,
  $t as bD,
  Qe as bE,
  vo as bF,
  Oo as bG,
  No as bH,
  xo as bI,
  po as bJ,
  Ko as ba,
  jo as bb,
  Co as bc,
  Uo as bd,
  Bo as be,
  Vr as bf,
  So as bg,
  Ao as bh,
  yo as bi,
  dn as bj,
  ho as bk,
  Xe as bl,
  Jr as bm,
  Xr as bn,
  Lo as bo,
  Eo as bp,
  Ae as bq,
  ko as br,
  Io as bs,
  to as bt,
  _n as bu,
  Mo as bv,
  ei as bw,
  _o as bx,
  es as by,
  os as bz,
  Y as c,
  H as d,
  ft as e,
  he as f,
  no as g,
  W as h,
  io as i,
  Zn as j,
  cn as k,
  Tr as l,
  Nr as m,
  oo as n,
  ro as o,
  un as p,
  ni as q,
  Mr as r,
  Re as s,
  fo as t,
  ao as u,
  xr as v,
  w,
  Rn as x,
  te as y,
  ti as z
};
