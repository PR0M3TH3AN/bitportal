import { f as fe, g as rr, s as sr, h as or, u as Pt, i as Je, j as ir, k as ar, a as lr, m as cr, n as ur, v as z, b as fr, o as dr, p as hr, q as qe } from "./bitlogin-shared-BZjgydjZ.js";
import { a as pr } from "./bitlogin-shared-PTIqjWaJ.js";
import { c as Ft } from "./bitlogin-shared-Dk94j-Nc.js";
const Ze = 32, Qe = 2 ** 26, wo = 100, tn = (e) => e === 0 ? 1 : e * Qe, en = (e) => (e + 1) * Qe - 1;
function nn(e) {
  return Number.isSafeInteger(e) && e >= 0 && e < Ze;
}
function Ao(e) {
  const t = e;
  return !t || !nn(t.lane) || !Number.isSafeInteger(t.next) || t.next < tn(t.lane) || t.next > en(t.lane) ? null : { lane: t.lane, next: t.next };
}
async function vo(e, t = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  const n = Array.from({ length: Ze }, (r, s) => s);
  for (; n.length; ) {
    const r = n.splice(Math.min(n.length - 1, Math.floor(t() * n.length)), 1)[0];
    if (!await e(r)) return r;
  }
  return null;
}
const ko = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it. Your sats are kept on relays as before.", So = "If a crash left a long gap in a lane and BitLogin's record of the counter is gone from every relay too, restore can miss what came after the gap. Those sats are still at the mint, but this wallet can't find them.", _o = 2 ** 31 - 1 - 4096, Eo = 2 ** 31 - 2, Io = 17375, No = 7375, Oo = 7376, de = "sat", he = {
  mints: 5,
  proofsPerToken: 500,
  tokens: 500,
  /**
   * How many proofs this wallet writes into one token record. Kept small so that a record is well under the
   * 64 KB an ordinary NIP-44 message may hold, and under what relays take: another NIP-60 wallet can read it.
   */
  proofsWritten: 100
}, Oe = /^[0-9a-f]+$/u, rn = /^[0-9a-f]{64}$/u;
function gt(e) {
  if (typeof e != "string" || e.length > 200) return "";
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return "";
  }
  const n = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol !== "https:" && !(t.protocol === "http:" && n) || t.username || t.password || t.search || t.hash ? "" : `${t.origin}${t.pathname.replace(/\/+$/u, "")}`;
}
function yr(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.id != "string" || t.id.length < 2 || t.id.length > 66 || !Oe.test(t.id) || typeof t.amount != "number" || !Number.isSafeInteger(t.amount) || t.amount <= 0 || typeof t.secret != "string" || t.secret.length === 0 || t.secret.length > 2048 || typeof t.C != "string" || t.C.length !== 66 || !Oe.test(t.C) ? null : { id: t.id, amount: t.amount, secret: t.secret, C: t.C };
}
function gr(e, t = he.proofsPerToken) {
  if (!Array.isArray(e) || e.length > t) return null;
  const n = [], r = /* @__PURE__ */ new Set();
  for (const s of e) {
    const o = yr(s);
    if (!o || r.has(o.secret)) return null;
    r.add(o.secret), n.push(o);
  }
  return n;
}
const Lo = (e) => e.reduce((t, n) => t + n.amount, 0), sn = "bitlogin-trial", on = "bitlogin-counter", an = "bitlogin-keys";
function br(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) (!t.has(n.keysetId) || (n.at ?? 0) > (t.get(n.keysetId).at ?? 0)) && t.set(n.keysetId, { keysetId: n.keysetId, hash: n.hash, ...n.at ? { at: n.at } : {} });
  return [...t.values()].slice(0, 200);
}
function mr(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = `${n.keysetId}:${n.lane}`;
    (t.get(r)?.next ?? 0) < n.next && t.set(r, { keysetId: n.keysetId, lane: n.lane, next: n.next });
  }
  return [...t.values()].slice(-200);
}
function To(...e) {
  let t = [];
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = t.find((s) => s.mint === n.mint && s.keysetId === n.keysetId);
    (!r || r.at < n.at) && (t = ln(t, n));
  }
  return t;
}
const Wt = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u;
function $o(e) {
  return JSON.stringify([
    ["privkey", e.privkey],
    ...e.mints.map((t) => ["mint", t]),
    ...(e.trials ?? []).map((t) => [sn, t.mint, t.keysetId, t.outcome, String(t.at)]),
    ...(e.counters ?? []).map((t) => [on, t.keysetId, String(t.lane), String(t.next)]),
    ...(e.pins ?? []).map((t) => [an, t.keysetId, t.hash, ...t.at ? [String(t.at)] : []])
  ]);
}
function wr(e) {
  const [, t, n, r, s] = e, o = gt(t), i = Number(s);
  return !o || typeof n != "string" || !Wt.test(n) || r !== "passed" && r !== "failed" || !Number.isSafeInteger(i) || i <= 0 ? null : { mint: o, keysetId: n, outcome: r, at: i };
}
function ln(e, t) {
  return [...(e ?? []).filter((r) => !(r.mint === t.mint && r.keysetId === t.keysetId)), t].slice(-50);
}
function Mo(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!Array.isArray(t)) return null;
  let n = "";
  const r = [];
  let s = [], o = [], i = [];
  for (const a of t)
    if (a[0] === an && typeof a[1] == "string" && Wt.test(a[1]) && typeof a[2] == "string" && /^[0-9a-f]{64}$/u.test(a[2]) && (i = br(i, [{ keysetId: a[1], hash: a[2], ...Number.isSafeInteger(Number(a[3])) && Number(a[3]) > 0 ? { at: Number(a[3]) } : {} }])), !(!Array.isArray(a) || typeof a[0] != "string")) {
      if (a[0] === "privkey" && typeof a[1] == "string" && rn.test(a[1]) && (n ||= a[1]), a[0] === "mint" && gt(a[1]) && !r.includes(gt(a[1])) && r.length < he.mints && r.push(gt(a[1])), a[0] === on) {
        const [, c, f, l] = a, u = { keysetId: c, lane: Number(f), next: Number(l) };
        typeof c == "string" && Wt.test(c) && nn(u.lane) && Number.isSafeInteger(u.next) && u.next >= tn(u.lane) && u.next <= en(u.lane) + 1 && (o = mr(o, [u]));
      }
      if (a[0] === sn) {
        const c = wr(a);
        if (c) {
          const f = s.find((l) => l.mint === c.mint && l.keysetId === c.keysetId);
          (!f || f.at < c.at) && (s = ln(s, c));
        }
      }
    }
  return n ? { privkey: n, mints: r, ...s.length ? { trials: s } : {}, ...o.length ? { counters: o } : {}, ...i.length ? { pins: i } : {} } : null;
}
function xo(e) {
  return JSON.stringify({ mint: e.mint, unit: de, proofs: e.proofs.map(({ id: t, amount: n, secret: r, C: s }) => ({ id: t, amount: n, secret: r, C: s })), ...e.del?.length ? { del: [...e.del] } : {} });
}
function Ro(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const n = t, r = gt(n.mint), s = gr(n.proofs);
  if (!r || !s || n.unit !== void 0 && n.unit !== de) return null;
  const o = Array.isArray(n.del) ? n.del.filter((i) => typeof i == "string" && rn.test(i)).slice(0, 200) : [];
  return { mint: r, proofs: s, del: o };
}
function Po(e, t) {
  const n = new Set(e.flatMap((o) => o.del)), r = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...e].sort((i, a) => a.created_at - i.created_at || i.event.localeCompare(a.event))) {
    if (n.has(o.event) || t.has(o.event)) continue;
    const i = o.proofs.filter((a) => !r.has(a.secret));
    for (const a of i) r.add(a.secret);
    i.length && s.length < he.tokens && s.push({ event: o.event, mint: o.mint, proofs: i });
  }
  return s;
}
function Co(e) {
  const t = typeof e.vr == "string" ? cn(e.vr) : "";
  return JSON.stringify([
    ["direction", e.direction],
    ["amount", String(e.amount)],
    ["unit", de],
    ...t ? [["nswp:vr", t]] : [],
    ...(e.created ?? []).map((n) => ["e", n, "", "created"]),
    ...(e.destroyed ?? []).map((n) => ["e", n, "", "destroyed"])
  ]);
}
const G = (e) => {
  if (typeof e != "string") return "";
  const t = e.trim().toLowerCase().replace(/^lightning:/u, "");
  return t.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(t) ? t : "";
};
function cn(e) {
  try {
    const t = new URL(e);
    return t.protocol === "https:" && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
function Do(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!Array.isArray(t)) return null;
  const n = (i) => t.find((a) => Array.isArray(a) && a[0] === i && typeof a[1] == "string")?.[1], r = n("direction"), s = Number(n("amount"));
  if (r !== "in" && r !== "out" || !Number.isSafeInteger(s) || s <= 0) return null;
  const o = cn(n("nswp:vr") ?? "");
  return { direction: r, amount: s, ...o ? { vr: o } : {} };
}
class it extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "TipError";
  }
}
const Le = { min: 1, max: 1e6 }, U = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= Le.min && e <= Le.max ? e : 0, Te = { default: 1e3, steps: [1e3, 1e4, 1e5, 0] }, jo = (e) => Te.steps.includes(e) ? e : Te.default, Ko = (e, t) => t !== 0 && e > t;
function Ar(e) {
  if (typeof e != "string") return null;
  const t = e.trim().toLowerCase(), n = t.lastIndexOf("1");
  if (n < 4) return null;
  const r = /^ln(?:bcrt|tbs|bc|tb)([1-9][0-9]{0,11})([munp]?)$/u.exec(t.slice(0, n));
  if (!r) return null;
  const s = { "": 100000000000n, m: 100000000n, u: 100000n, n: 100n }, o = r[2] === "p" ? BigInt(r[1]) % 10n === 0n ? BigInt(r[1]) / 10n : -1n : BigInt(r[1]) * s[r[2]];
  if (o <= 0n || o % 1000n !== 0n) return null;
  const i = o / 1000n;
  return i <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(i) : null;
}
const pe = /^(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/u, vr = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/u;
function ye(e, t = {}) {
  if (typeof e != "string" || e.length > 200) return "";
  const n = e.trim().toLowerCase(), r = n.lastIndexOf("@");
  if (r < 1) return "";
  const s = n.slice(0, r), o = n.slice(r + 1);
  return /^[a-z0-9._+-]{1,64}$/u.test(s) && (vr.test(o) || t.local && pe.test(o)) ? n : "";
}
function Bo(e, t = {}) {
  try {
    const n = typeof e == "string" ? JSON.parse(e) : null;
    return n && typeof n == "object" ? ye(n.lud16, t) : "";
  } catch {
    return "";
  }
}
const kr = 8e3;
async function zt(e, t) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), kr);
  try {
    const s = await e(t, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json" }, signal: n.signal });
    if (!s.ok) return null;
    const o = await s.text();
    if (o.length > 1e5) return null;
    const i = JSON.parse(o);
    return i && typeof i == "object" && !Array.isArray(i) ? i : null;
  } catch {
    return null;
  } finally {
    clearTimeout(r);
  }
}
const un = (e, t) => {
  try {
    const n = new URL(String(e));
    return typeof e != "string" || e.length > 2e3 || n.username || n.password ? null : n.protocol === "https:" || t && n.protocol === "http:" && pe.test(n.host) ? n : null;
  } catch {
    return null;
  }
};
async function Uo(e, t = {}) {
  const n = un(e, t.local === !0);
  if (!n || n.origin !== e) return { tip: "", publishers: [], share: "" };
  const r = await zt(t.fetch ?? ((o, i) => fetch(o, i)), `${n.origin}/.well-known/nswp.json`), s = r?.publishers && typeof r.publishers == "object" && !Array.isArray(r.publishers) ? Object.keys(r.publishers) : [];
  return { tip: ye(r?.tip, t), publishers: s.filter((o) => /^[0-9a-f]{64}$/u.test(o)).slice(0, 16), share: typeof r?.share == "string" && /^[0-9a-f]{64}$/u.test(r.share) ? r.share : "" };
}
async function Fo(e, t, n = {}) {
  const r = n.local === !0, s = ye(e, { local: r }), o = U(t);
  if (!s || !o) throw new it("no-address", "That is not a lightning address and an amount.");
  const i = n.fetch ?? ((ot, W) => fetch(ot, W)), [a, c] = [s.slice(0, s.lastIndexOf("@")), s.slice(s.lastIndexOf("@") + 1)], f = r && pe.test(c) ? "http" : "https", l = await zt(i, `${f}://${c}/.well-known/lnurlp/${encodeURIComponent(a)}`);
  if (!l) throw new it("unreachable", "That lightning address didn't answer. Nothing was spent.");
  const u = un(l.callback, r);
  if (l.tag !== "payRequest" || !u) throw new it("unreachable", "That lightning address didn't answer as one. Nothing was spent.");
  const h = o * 1e3, [y, d] = [Number(l.minSendable), Number(l.maxSendable)];
  if (!(Number.isFinite(y) && Number.isFinite(d) && y <= h && h <= d))
    throw new it("refused-amount", "That lightning address doesn't take a payment of this size. Nothing was spent.");
  u.searchParams.set("amount", String(h));
  const p = typeof l.commentAllowed == "number" && Number.isSafeInteger(l.commentAllowed) ? Math.min(l.commentAllowed, 280) : 0, m = p >= 8 ? Ht(n.note).slice(0, p) : "";
  m && u.searchParams.set("comment", m);
  const g = await zt(i, u.href), A = typeof g?.pr == "string" ? g.pr.trim().toLowerCase() : "";
  if (!A || A.length > 2e3 || !/^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(A)) throw new it("unreachable", "That lightning address gave no invoice. Nothing was spent.");
  if (Ar(A) !== o) throw new it("wrong-invoice", "That lightning address answered with an invoice for a different amount. Nothing was spent.");
  return { invoice: A, note: m };
}
function Ht(e) {
  return typeof e == "string" ? Array.from(e.normalize("NFC")).filter((t) => {
    const n = t.codePointAt(0);
    return n >= 32 && n !== 127 && !(n >= 8203 && n <= 8207) && !(n >= 8234 && n <= 8238) && !(n >= 8294 && n <= 8297);
  }).join("").trim().slice(0, 280) : "";
}
function Wo(e, t) {
  let n = "";
  try {
    n = new URL(t).host;
  } catch {
    n = "";
  }
  const r = Ht(e).slice(0, 60);
  return Ht(`${r ? `A tip from ${r}` : "A tip"}${n ? `, in ${n}` : ""}`);
}
function Sr(e) {
  const t = e.split(".");
  if (t.length !== 4 || t.some((r) => !/^\d{1,3}$/u.test(r)))
    return !1;
  const n = t.map(Number);
  return n.every((r) => r >= 0 && r <= 255) && n[0] === 127;
}
function _r(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.username || t.password || t.hash ? !1 : t.protocol === "wss:" ? !0 : t.protocol !== "ws:" ? !1 : t.hostname === "localhost" || t.hostname === "[::1]" || Sr(t.hostname);
}
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function Er(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function $e(e) {
  if (typeof e != "boolean")
    throw new TypeError(`boolean expected, not ${e}`);
}
function Bt(e) {
  if (typeof e != "number")
    throw new TypeError("number expected, got " + typeof e);
  if (!Number.isSafeInteger(e) || e < 0)
    throw new RangeError("positive integer expected, got " + e);
}
function K(e, t, n = "") {
  const r = Er(e), s = e?.length, o = t !== void 0;
  if (!r || o && s !== t) {
    const i = n && `"${n}" `, a = o ? ` of length ${t}` : "", c = r ? `length=${s}` : `type=${typeof e}`, f = i + "expected Uint8Array" + a + ", got " + c;
    throw r ? new RangeError(f) : new TypeError(f);
  }
  return e;
}
function H(e) {
  return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function Me(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
const ut = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, Ir = (e) => e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255, Nr = (e) => {
  for (let t = 0; t < e.length; t++)
    e[t] = Ir(e[t]);
  return e;
}, q = ut ? (e) => e : Nr;
function Or(e, t) {
  return !e.byteLength || !t.byteLength ? !1 : e.buffer === t.buffer && // best we can do, may fail with an obscure Proxy
  e.byteOffset < t.byteOffset + t.byteLength && // a starts before b end
  t.byteOffset < e.byteOffset + e.byteLength;
}
function zo(e, t) {
  if (Or(e, t) && e.byteOffset < t.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
function Lr(e, t) {
  if (t == null || typeof t != "object")
    throw new Error("options must be defined");
  return Object.assign(e, t);
}
const Ho = /* @__NO_SIDE_EFFECTS__ */ (e, t) => {
  function n(r, ...s) {
    if (K(r, void 0, "key"), e.nonceLength !== void 0) {
      const l = s[0];
      K(l, e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
    }
    const o = e.tagLength;
    o && s[1] !== void 0 && K(s[1], void 0, "AAD");
    const i = t(r, ...s), a = (l, u) => {
      if (u !== void 0) {
        if (l !== 2)
          throw new Error("cipher output not supported");
        K(u, void 0, "output");
      }
    };
    let c = !1;
    return {
      encrypt(l, u) {
        if (c)
          throw new Error("cannot encrypt() twice with same key + nonce");
        return c = !0, K(l), a(i.encrypt.length, u), i.encrypt(l, u);
      },
      decrypt(l, u) {
        if (K(l), o && l.length < o)
          throw new Error('"ciphertext" expected length bigger than tagLength=' + o);
        return a(i.decrypt.length, u), i.decrypt(l, u);
      }
    };
  }
  return Object.assign(n, e), n;
};
function Tr(e, t, n = !0) {
  if (t === void 0)
    return new Uint8Array(e);
  if (K(t, void 0, "output"), t.length !== e)
    throw new Error('"output" expected Uint8Array of length ' + e + ", got: " + t.length);
  if (n && !Et(t))
    throw new Error("invalid output, must be aligned");
  return t;
}
function Et(e) {
  return e.byteOffset % 4 === 0;
}
function xe(e) {
  return Uint8Array.from(K(e));
}
const fn = (e) => Uint8Array.from(e.split(""), (t) => t.charCodeAt(0)), $r = q(H(fn("expand 16-byte k"))), Mr = q(H(fn("expand 32-byte k")));
function b(e, t) {
  return e << t | e >>> 32 - t;
}
const dt = 64, xr = 16, Gt = 2 ** 32 - 1, Re = /* @__PURE__ */ Uint32Array.of();
function Rr(e, t, n, r, s, o, i, a) {
  const c = s.length, f = new Uint8Array(dt), l = H(f), u = ut && Et(s) && Et(o), h = u ? H(s) : Re, y = u ? H(o) : Re;
  if (!ut) {
    for (let d = 0; d < c; i++) {
      if (e(t, n, r, l, i, a), q(l), i >= Gt)
        throw new Error("arx: counter overflow");
      const p = Math.min(dt, c - d);
      for (let m = 0, g; m < p; m++)
        g = d + m, o[g] = s[g] ^ f[m];
      d += p;
    }
    return;
  }
  for (let d = 0; d < c; i++) {
    if (e(t, n, r, l, i, a), i >= Gt)
      throw new Error("arx: counter overflow");
    const p = Math.min(dt, c - d);
    if (u && p === dt) {
      const m = d / 4;
      if (d % 4 !== 0)
        throw new Error("arx: invalid block position");
      for (let g = 0, A; g < xr; g++)
        A = m + g, y[A] = h[A] ^ l[g];
      d += dt;
      continue;
    }
    for (let m = 0, g; m < p; m++)
      g = d + m, o[g] = s[g] ^ f[m];
    d += p;
  }
}
function Pr(e, t) {
  const { allowShortKeys: n, extendNonceFn: r, counterLength: s, counterRight: o, rounds: i } = Lr({ allowShortKeys: !1, counterLength: 8, counterRight: !1, rounds: 20 }, t);
  if (typeof e != "function")
    throw new Error("core must be a function");
  return Bt(s), Bt(i), $e(o), $e(n), (a, c, f, l, u = 0) => {
    K(a, void 0, "key"), K(c, void 0, "nonce"), K(f, void 0, "data");
    const h = f.length;
    if (l = Tr(h, l, !1), Bt(u), u < 0 || u >= Gt)
      throw new Error("arx: counter overflow");
    const y = [];
    let d = a.length, p, m;
    if (d === 32)
      y.push(p = xe(a)), m = Mr;
    else if (d === 16 && n)
      p = new Uint8Array(32), p.set(a), p.set(a, 16), m = $r, y.push(p);
    else
      throw K(a, 32, "arx key"), new Error("invalid key size");
    (!ut || !Et(c)) && y.push(c = xe(c));
    let g = H(p);
    if (r) {
      if (c.length !== 24)
        throw new Error("arx: extended nonce must be 24 bytes");
      const W = c.subarray(0, 16);
      if (ut)
        r(m, g, H(W), g);
      else {
        const ft = q(Uint32Array.from(m));
        r(ft, g, H(W), g), Me(ft), q(g);
      }
      c = c.subarray(16);
    } else ut || q(g);
    const A = 16 - s;
    if (A !== c.length)
      throw new Error(`arx: nonce must be ${A} or 16 bytes`);
    if (A !== 12) {
      const W = new Uint8Array(12);
      W.set(c, o ? 0 : 12 - c.length), c = W, y.push(c);
    }
    const ot = q(H(c));
    try {
      return Rr(e, m, g, ot, f, l, u, i), l;
    } finally {
      Me(...y);
    }
  };
}
function Cr(e, t, n, r, s, o = 20) {
  let i = e[0], a = e[1], c = e[2], f = e[3], l = t[0], u = t[1], h = t[2], y = t[3], d = t[4], p = t[5], m = t[6], g = t[7], A = s, ot = n[0], W = n[1], ft = n[2], k = i, S = a, _ = c, E = f, I = l, N = u, O = h, L = y, T = d, $ = p, M = m, x = g, R = A, P = ot, C = W, D = ft;
  for (let Ne = 0; Ne < o; Ne += 2)
    k = k + I | 0, R = b(R ^ k, 16), T = T + R | 0, I = b(I ^ T, 12), k = k + I | 0, R = b(R ^ k, 8), T = T + R | 0, I = b(I ^ T, 7), S = S + N | 0, P = b(P ^ S, 16), $ = $ + P | 0, N = b(N ^ $, 12), S = S + N | 0, P = b(P ^ S, 8), $ = $ + P | 0, N = b(N ^ $, 7), _ = _ + O | 0, C = b(C ^ _, 16), M = M + C | 0, O = b(O ^ M, 12), _ = _ + O | 0, C = b(C ^ _, 8), M = M + C | 0, O = b(O ^ M, 7), E = E + L | 0, D = b(D ^ E, 16), x = x + D | 0, L = b(L ^ x, 12), E = E + L | 0, D = b(D ^ E, 8), x = x + D | 0, L = b(L ^ x, 7), k = k + N | 0, D = b(D ^ k, 16), M = M + D | 0, N = b(N ^ M, 12), k = k + N | 0, D = b(D ^ k, 8), M = M + D | 0, N = b(N ^ M, 7), S = S + O | 0, R = b(R ^ S, 16), x = x + R | 0, O = b(O ^ x, 12), S = S + O | 0, R = b(R ^ S, 8), x = x + R | 0, O = b(O ^ x, 7), _ = _ + L | 0, P = b(P ^ _, 16), T = T + P | 0, L = b(L ^ T, 12), _ = _ + L | 0, P = b(P ^ _, 8), T = T + P | 0, L = b(L ^ T, 7), E = E + I | 0, C = b(C ^ E, 16), $ = $ + C | 0, I = b(I ^ $, 12), E = E + I | 0, C = b(C ^ E, 8), $ = $ + C | 0, I = b(I ^ $, 7);
  let v = 0;
  r[v++] = i + k | 0, r[v++] = a + S | 0, r[v++] = c + _ | 0, r[v++] = f + E | 0, r[v++] = l + I | 0, r[v++] = u + N | 0, r[v++] = h + O | 0, r[v++] = y + L | 0, r[v++] = d + T | 0, r[v++] = p + $ | 0, r[v++] = m + M | 0, r[v++] = g + x | 0, r[v++] = A + R | 0, r[v++] = ot + P | 0, r[v++] = W + C | 0, r[v++] = ft + D | 0;
}
const dn = /* @__PURE__ */ Pr(Cr, {
  counterRight: !1,
  counterLength: 4,
  allowShortKeys: !1
}), hn = 2, Yt = 1, pn = 65536, Dr = 4294967295, jr = 132, Kr = 99, Vt = 1024 * 1024;
function Go(e, t) {
  const n = fe(new Uint8Array([2]), rr(t)), s = sr.getSharedSecret(e, n, !0).slice(1, 33);
  return or(Pt("nip44-v2"), s);
}
function yn(e, t) {
  if (e.length !== 32)
    throw new Error("NIP-44 conversation key must be exactly 32 bytes.");
  if (t.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const n = lr(e, t, 76);
  return {
    chachaKey: n.slice(0, 32),
    chachaNonce: n.slice(32, 44),
    hmacKey: n.slice(44, 76)
  };
}
function ge(e) {
  if (e <= 32)
    return 32;
  const t = 2 ** Math.floor(Math.log2(e - 1) + 1), n = t <= 256 ? 32 : t / 8;
  return n * (Math.floor((e - 1) / n) + 1);
}
const gn = 39 + ge(Vt) + 32, Br = Math.ceil(gn / 3) * 4;
function Ur(e) {
  if (e < pn) {
    const n = new Uint8Array(2);
    return new DataView(n.buffer).setUint16(0, e, !1), n;
  }
  const t = new Uint8Array(6);
  return new DataView(t.buffer).setUint32(2, e, !1), t;
}
function Fr(e) {
  const t = e.length;
  if (t < Yt || t > Vt)
    throw new Error(`NIP-44 plaintext length must be between ${Yt} and ${Vt} bytes on this platform.`);
  const n = Ur(t), r = ge(t), s = new Uint8Array(n.length + r);
  return s.set(n, 0), s.set(e, n.length), s;
}
function Wr(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0, !1);
  let r, s;
  if (n === 0) {
    if (r = t.getUint32(2, !1), s = 6, r < pn)
      throw new Error("NIP-44 payload has inconsistent padding.");
  } else
    r = n, s = 2;
  if (r < Yt || r > Dr || e.length !== s + ge(r))
    throw new Error("NIP-44 payload has inconsistent padding.");
  return e.slice(s, s + r);
}
function bn(e, t, n) {
  return cr(ur, e, fe(t, n));
}
function zr(e, t) {
  return Hr(e, t, pr(32));
}
function Hr(e, t, n) {
  if (n.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const { chachaKey: r, chachaNonce: s, hmacKey: o } = yn(e, n), i = Fr(Pt(t)), a = dn(r, s, i), c = bn(o, n, a);
  return Je.encode(fe(new Uint8Array([hn]), n, a, c));
}
function Gr(e, t) {
  if (t.startsWith("#"))
    throw new Error("Unsupported NIP-44 non-base64 encoding.");
  if (t.length < jr || t.length > Br)
    throw new Error("NIP-44 payload size is outside this platform's supported range.");
  const n = Je.decode(t);
  if (n.length < Kr || n.length > gn)
    throw new Error("NIP-44 decoded payload size is outside this platform's supported range.");
  if (n[0] !== hn)
    throw new Error(`Unsupported NIP-44 version: ${n[0]}`);
  const r = n.slice(1, 33);
  if (r.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const s = n.slice(n.length - 32), o = n.slice(33, n.length - 32), { chachaKey: i, chachaNonce: a, hmacKey: c } = yn(e, r), f = bn(c, r, o);
  if (!ir(s, f))
    throw new Error("NIP-44 MAC verification failed: payload is corrupted, tampered, or uses the wrong key.");
  const l = dn(i, a, o);
  return ar(Wr(l));
}
const It = /^[0-9a-f]{64}$/u, Yr = "nswp:share", Xt = "client", Q = { most: 4, whole: 1e4, least: 10, label: 32 };
function Vr(e) {
  if (typeof e != "string") return "";
  const t = e.trim();
  if (!t || t.length > Q.label) return "";
  for (const n of t) {
    const r = n.codePointAt(0);
    if (r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279) return "";
  }
  return t;
}
function Xr(e, t) {
  const n = (o) => ({ ok: !1, why: o });
  if (!Array.isArray(e)) return n("not-a-share");
  const r = e.filter((o) => Array.isArray(o) && o[0] === Yr);
  if (r.length === 0) return { ok: !0, shares: [] };
  if (typeof t != "string" || !It.test(t)) return n("no-seller");
  if (r.length > Q.most) return n("too-many");
  const s = [];
  for (const o of r) {
    const [, i, a, c] = o;
    if (o.length < 3 || o.length > 4 || typeof i != "string" || i !== Xt && !It.test(i) || typeof a != "string" || !/^[1-9][0-9]{0,4}$/u.test(a) || Number(a) > Q.whole) return n("not-a-share");
    const f = c === void 0 ? i === Xt ? "client" : i === t ? "seller" : "share" : Vr(c);
    if (!f) return n("not-a-share");
    if (s.some((l) => l.to === i)) return n("twice");
    s.push({ to: i, parts: Number(a), label: f });
  }
  return s.some((o) => o.to === t) ? s.reduce((o, i) => o + i.parts, 0) !== Q.whole ? n("not-whole") : { ok: !0, shares: s } : n("no-seller");
}
function Yo(e, t, n, r = {}) {
  const s = (l) => ({ ok: !1, why: l }), o = r.charge ?? 0;
  if (typeof e != "number" || !Number.isSafeInteger(e) || e < 1 || !Number.isSafeInteger(e * Q.whole) || !Number.isSafeInteger(o) || o < 0) return s("not-a-price");
  if (typeof n != "string" || !It.test(n) || t.length > 0 && !t.some((l) => l.to === n)) return s("no-seller");
  const i = typeof r.client == "string" && It.test(r.client) && r.client !== n ? r.client : null, a = /* @__PURE__ */ new Map();
  for (const l of t) {
    if (l.to === n) continue;
    const u = l.to === Xt ? i : l.to;
    if (!u) continue;
    const h = Math.floor(e * l.parts / Q.whole), y = a.get(u);
    a.set(u, y ? { sats: y.sats + h, label: y.label } : { sats: h, label: l.label });
  }
  const c = [...a.values()].reduce((l, u) => l + u.sats, 0), f = [...a].map(([l, u]) => ({ to: l, sats: u.sats, label: u.label, seller: !1 }));
  return f.sort((l, u) => l.sats - u.sats || (l.to < u.to ? -1 : 1)), f.push({ to: n, sats: e - c - o, label: t.find((l) => l.to === n)?.label ?? "seller", seller: !0 }), f.some((l) => l.sats < Q.least) ? s("too-small") : { ok: !0, parts: f };
}
const Jt = /^[0-9a-f]{64}$/u, mn = 30078, wn = 30078, Jr = "bitunlock:entitlement:v1:", An = "seller-unlock-service-v1", be = [{ endpoint: "https://api.bitunlock.network", pubkey: "66be61cf5b8d286391f7b1a72ffa7c799ec2dc49eff0830c40df1cc964e6787d" }], qr = /^(?:localhost|127(?:\.[0-9]{1,3}){3}|10(?:\.[0-9]{1,3}){3}|192\.168(?:\.[0-9]{1,3}){2}|172\.(?:1[6-9]|2[0-9]|3[01])(?:\.[0-9]{1,3}){2})$/u;
function Zr(e) {
  if (typeof e != "string" || e.length > 300) return null;
  const [t, n] = e.split("|");
  try {
    const r = new URL(t ?? "");
    return r.protocol !== "http:" && r.protocol !== "https:" || !qr.test(r.hostname) || r.origin !== t ? null : n && Jt.test(n) ? { endpoint: r.origin, pubkey: n } : null;
  } catch {
    return null;
  }
}
function Y(e) {
  return typeof e == "string" && /^30078:[0-9a-f]{64}:[^:\r\n][^\r\n]{0,255}$/u.test(e) ? e : "";
}
const Ct = (e) => e.slice(6, 70), vn = 500, Qr = (e) => e.nswp && e.priceSats < vn, B = (e, t) => {
  const n = e.tags.find((r) => r[0] === t);
  return typeof n?.[1] == "string" ? n[1] : "";
}, Pe = (e, t) => typeof e == "string" ? Array.from(e.normalize("NFC")).filter((n) => {
  const r = n.codePointAt(0);
  return r >= 32 && r !== 127 && !(r >= 8203 && r <= 8207) && !(r >= 8234 && r <= 8238) && !(r >= 8294 && r <= 8297);
}).join("").trim().slice(0, t) : "";
function ts(e, t, n = be) {
  const r = Y(t), s = e;
  if (!r || !s || typeof s != "object" || !Array.isArray(s.tags) || !z(s) || s.kind !== mn || s.pubkey !== Ct(r) || `30078:${s.pubkey}:${B(s, "d")}` !== r || B(s, "status") !== "active" || B(s, "br:delivery") !== An) return null;
  const o = s.tags.find((l) => l[0] === "price"), i = o && o[2] === "SAT" && /^[1-9][0-9]{0,11}$/u.test(o[1] ?? "") ? Number(o[1]) : 0, a = n.find((l) => l.endpoint === B(s, "br:unlock-service") && l.pubkey === B(s, "br:unlock-service-pubkey"));
  if (!i || !a) return null;
  let c = {};
  try {
    const l = JSON.parse(s.content || "{}");
    l && typeof l == "object" && (c = l);
  } catch {
    c = {};
  }
  const f = B(s, "nswp:term");
  return {
    coordinate: r,
    seller: s.pubkey,
    title: Pe(B(s, "title") || c.title || c.name, 80) || Pe(B(s, "d"), 80),
    priceSats: i,
    service: { ...a },
    for: /^3730[0-9]:[0-9a-f]{64}:[^\s]{1,200}$/u.test(B(s, "nswp:for")) ? B(s, "nswp:for") : "",
    termSeconds: /^[1-9][0-9]{0,9}$/u.test(f) ? Number(f) : 0,
    nswp: s.tags.some((l) => typeof l[0] == "string" && l[0].startsWith("nswp:")),
    shared: s.tags.some((l) => l[0] === "nswp:share"),
    shares: ((l) => l.ok ? l.shares : null)(Xr(s.tags, s.pubkey))
  };
}
function me(e, t = be) {
  const n = e;
  if (!n || typeof n != "object" || !Array.isArray(n.tags) || typeof n.content != "string" || n.content.length > 8e3 || n.kind !== wn || !t.some((h) => h.pubkey === n.pubkey) || !z(n)) return null;
  let r;
  try {
    r = JSON.parse(n.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.schemaVersion !== 1 || r.protocolVersion !== An || r.status !== "active") return null;
  const s = (h) => typeof h == "string" && h.length > 0 && h.length <= 200 ? h : "", o = Y(r.productCoordinate), [i, a, c, f] = [s(r.buyerPubkey), s(r.sellerPubkey), s(r.orderId), s(r.fulfillmentId)], l = typeof r.issuedAt == "number" && Number.isSafeInteger(r.issuedAt) && r.issuedAt > 0 ? r.issuedAt : 0;
  if (!o || !Jt.test(i) || !Jt.test(a) || a !== Ct(o) || !c || !f || !l || B(n, "d") !== Jr + f) return null;
  let u = 0;
  if (r.accessPolicy !== "perpetual-v1") {
    const h = r.accessPolicy;
    if (!h || typeof h != "object" || h.kind !== "term-v1" || typeof h.expiresAt != "number" || !Number.isSafeInteger(h.expiresAt) || h.expiresAt <= l) return null;
    u = h.expiresAt;
  }
  return { event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((h) => [...h]), content: n.content, sig: n.sig }, listing: o, seller: a, buyer: i, order: c, fulfillment: f, issuedAt: l, expiresAt: u, service: n.pubkey };
}
function kn(e, t) {
  return !!e && e.buyer === t.buyer && e.listing === t.listing && (e.expiresAt === 0 || t.now < e.expiresAt);
}
function Sn(e, t) {
  const n = e.filter((r) => kn(r, t));
  return n.sort((r, s) => r.expiresAt === 0 ? -1 : s.expiresAt === 0 ? 1 : s.expiresAt - r.expiresAt), n[0] ?? null;
}
function es(e, t, n) {
  return t.publishers.includes(Ct(e)) || !!n && n === t.site;
}
const Vo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LEAST_PRICE_SATS: vn,
  LISTING_KIND: mn,
  RECEIPT_KIND: wn,
  UNLOCK_SERVICES: be,
  belongsTo: es,
  bestReceipt: Sn,
  cleanCoordinate: Y,
  localService: Zr,
  readListing: ts,
  readReceipt: me,
  receiptGood: kn,
  sellerOf: Ct,
  underFloor: Qr
}, Symbol.toStringTag, { value: "Module" })), _n = 37304, qt = {
  /** The most a save may hold, in bytes of UTF-8. It has to fit in one note that any relay will take. */
  dataBytes: 32768,
  /** No more saves than this for one world in `perMs`, and in an hour. Counted apart from notes and passes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** A save handed over to be opened is not read past this many characters of content. */
  contentChars: 7e4
}, ns = /^[a-z0-9][a-z0-9-]{0,31}$/u, rs = /^[0-9a-f]{64}$/u, ss = "Something a world keeps for its visitor. Only they can read it.";
function Z(e) {
  return typeof e == "string" && ns.test(e) ? e : "";
}
function we(e) {
  return typeof e == "string" && e.length <= qt.dataBytes && Pt(e).length <= qt.dataBytes;
}
function En(e, t, n) {
  const r = w(t), s = Z(n);
  return !r || !s ? "" : fr(dr(e, Pt(`nswp-save
${r}
${s}`)));
}
function Xo(e) {
  const t = w(e.world), n = Z(e.slot), r = En(e.conversationKey, t, n);
  if (!r || !we(e.data)) return null;
  const s = JSON.stringify({ v: 1, world: t, slot: n, data: e.data });
  return {
    kind: _n,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", r],
      ["alt", ss]
    ],
    content: zr(e.conversationKey, s)
  };
}
function Jo(e, t) {
  const n = w(t.world);
  if (!n || !e || typeof e != "object" || !rs.test(t.pubkey)) return null;
  const r = e;
  if (r.kind !== _n || r.pubkey !== t.pubkey || typeof r.content != "string" || r.content.length > qt.contentChars || !Array.isArray(r.tags)) return null;
  let s;
  try {
    s = JSON.parse(Gr(t.conversationKey, r.content));
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.v !== 1 || s.world !== n) return null;
  const o = Z(s.slot);
  if (!o || !we(s.data)) return null;
  const i = r.tags.find((a) => Array.isArray(a) && a[0] === "d");
  return !i || i[1] !== En(t.conversationKey, n, o) ? null : { slot: o, data: s.data, at: typeof r.created_at == "number" && Number.isInteger(r.created_at) ? r.created_at : 0 };
}
const Ae = 30078, In = "nswp", tt = { read: 2e3, write: 500, ahead: 600, root: 4 }, os = /^[0-9a-f]{64}$/u, is = /^[0-9a-f]{128}$/u, as = /^[a-z0-9][a-z0-9._-]{0,63}$/u, ls = /^([^:]*):governance:([^:]*):v([^:]*):([\s\S]*)$/u, et = (e) => typeof e == "string" && os.test(e);
function wt(e) {
  if (typeof e != "string") return !1;
  const t = /^(0|[1-9][0-9]{0,4}):([0-9a-f]{64}):([\s\S]*)$/u.exec(e);
  if (!t || Number(t[1]) > 65535) return !1;
  const n = t[3];
  if (!n || new TextEncoder().encode(n).length > 512) return !1;
  for (const r of n) {
    const s = r.codePointAt(0);
    if (s <= 31 || s === 127) return !1;
  }
  return !0;
}
const cs = (e, t) => `${In}:governance:${e}:v1:${t}`, Nn = (e) => {
  const t = e;
  return !!t && typeof t == "object" && et(t.id) && et(t.pubkey) && typeof t.sig == "string" && is.test(t.sig) && Number.isInteger(t.kind) && Number.isInteger(t.created_at) && typeof t.content == "string" && Array.isArray(t.tags) && t.tags.every((n) => Array.isArray(n) && n.every((r) => typeof r == "string"));
}, On = (e) => {
  const t = Array.isArray(e) ? e : [e];
  return t.length >= 1 && t.length <= tt.root && t.every(et) ? [...new Set(t)] : null;
}, Ln = (e) => {
  try {
    return z({ ...e, tags: e.tags.map((t) => [...t]) });
  } catch {
    return !1;
  }
};
function Zt(e, t = {}) {
  const n = (p) => ({ ok: !1, reason: p }), r = t.now ?? Math.floor(Date.now() / 1e3);
  if (!Nn(e)) return n("not_an_event");
  const s = e;
  if (s.kind !== Ae) return n("wrong_kind");
  const o = s.tags.filter((p) => p[0] === "d"), i = o.length === 1 ? ls.exec(o[0][1] ?? "") : null;
  if (!i || !as.test(i[1]) || !/^[0-9]+$/u.test(i[3])) return n("bad_d");
  const [, , a, c, f] = i;
  if (c !== "1") return n("unsupported_version");
  if (a !== "user-allow" && a !== "user-deny") return n("unsupported_scope");
  if (!wt(f)) return n("bad_subject");
  const l = (p, m) => {
    const g = s.tags.filter((A) => A[0] === p);
    return g.length === 1 && g[0][1] === m;
  };
  if (!l("v", c) || !l("scope", a) || !l("subject", f)) return n("tag_mismatch");
  const u = t.root === void 0 ? [f.slice(f.indexOf(":") + 1, f.indexOf(":") + 65)] : On(t.root);
  if (!u || !u.includes(s.pubkey)) return n("wrong_signer");
  if (s.content !== "") return n("content_not_empty");
  const h = s.tags.filter((p) => p[0] === "p");
  if (h.length > tt.read) return n("too_many_entries");
  if (s.created_at > r + tt.ahead) return n("from_the_future");
  if (!Ln(s)) return n("bad_signature");
  const y = [];
  let d = 0;
  for (const p of h)
    et(p[1]) ? y.includes(p[1]) || y.push(p[1]) : d++;
  return y.sort(), { ok: !0, scope: a, subject: f, signer: s.pubkey, entries: y, skipped: d };
}
function qo(e, t) {
  const n = t.now ?? Math.floor(Date.now() / 1e3), r = `${t.namespace ?? In}:governance:${t.scope}:v1:${t.subject}`, s = t.root === void 0 ? wt(t.subject) ? [t.subject.split(":")[1]] : null : On(t.root);
  if (!s) return { ok: !1, reason: "wrong_signer", futureDated: [] };
  const o = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of e) {
    if (!Nn(c) || c.kind !== Ae || !s.includes(c.pubkey) || a.has(c.id)) continue;
    const f = c.tags.filter((l) => l[0] === "d");
    f.length !== 1 || f[0][1] !== r || !Ln(c) || (a.add(c.id), c.created_at > n + tt.ahead ? i.push(c.id) : o.push(c));
  }
  return o.length ? (o.sort((c, f) => f.created_at - c.created_at || (c.id < f.id ? -1 : 1)), { ...Zt(o[0], { root: s, now: n }), futureDated: i }) : { ok: !1, reason: "not_found", futureDated: i };
}
function Zo(e) {
  const t = [...new Set(e.people)].sort();
  if (!wt(e.subject) || t.length > tt.write || !t.every(et) || !Number.isSafeInteger(e.createdAt)) return null;
  const n = Number.isSafeInteger(e.notBefore) && e.notBefore + 1 > e.createdAt ? e.notBefore + 1 : e.createdAt;
  return { kind: Ae, created_at: n, content: "", tags: [["d", cs(e.scope, e.subject)], ["v", "1"], ["scope", e.scope], ["subject", e.subject], ...t.map((r) => ["p", r])] };
}
const Tn = ["allow", "unallow", "block", "unblock"], Ce = (e) => e === "allow" || e === "unallow" ? "user-allow" : "user-deny";
function us(e, t, n) {
  const r = e.includes(n);
  return t === "allow" || t === "block" ? r ? null : [...e, n].sort() : r ? e.filter((s) => s !== n) : null;
}
function Qo(e, t, n) {
  const r = /^37300:([0-9a-f]{64}):([\s\S]{1,128})$/u.exec(n), s = e;
  if (!r || !s || typeof s != "object" || !s.publishers || !s.worlds || typeof s.publishers != "object" || typeof s.worlds != "object") return null;
  const [, o, i] = r, a = (h) => {
    const y = s.publishers[h]?.worlds;
    return Array.isArray(y) && y.includes(i);
  };
  if (!Object.prototype.hasOwnProperty.call(s.worlds, i) || !a(o)) return null;
  const c = s.worlds[i];
  let f = "";
  try {
    f = new URL(String(c.entry?.url)).origin;
  } catch {
    return null;
  }
  if (f !== t) return null;
  const l = Array.isArray(c.keepers) ? [...new Set(c.keepers.filter(et))] : [], u = l.length ? l.slice(0, tt.root) : Object.keys(s.publishers).filter((h) => et(h) && a(h)).slice(0, tt.root);
  return u.length ? { coordinate: n, keepers: u, d: i } : null;
}
function ti(e, t) {
  const n = Zt(e, { root: [t.pubkey], now: t.now });
  if (!n.ok || n.subject !== t.world || n.scope !== Ce(t.change) || n.skipped !== 0) return !1;
  const r = t.list === null ? [] : ((o) => o.ok && o.subject === t.world && o.scope === Ce(t.change) ? o.entries : null)(Zt(t.list, { root: [t.pubkey], now: t.now }));
  if (!r) return !1;
  const s = us(r, t.change, t.key);
  return !!s && JSON.stringify(s) === JSON.stringify(n.entries) && Math.abs(e.created_at - t.now) < 600;
}
const ve = 37301, $n = "default", fs = "Avatar preference", Dt = ["color", "accent", "light", "build", "head", "face", "accessory", "body", "shoulders", "pattern", "finish", "eye", "chest"], ds = {
  build: ["medium", "slight", "broad"],
  head: ["round", "square", "tall", "wedge", "flat", "faceted"],
  face: ["band", "split", "dots", "tee", "slit", "wide"],
  accessory: ["none", "antenna", "halo", "hat", "crest", "fins"],
  body: ["cloak", "coat", "plate", "robe"],
  shoulders: ["none", "pads", "mantle", "collar"],
  pattern: ["plain", "halves", "stripe", "bands", "yoke"],
  finish: ["matte", "gloss", "sheen"],
  eye: ["picture", "mark"],
  chest: ["banner", "picture", "mark"]
}, hs = /^#[0-9a-f]{6}$/u, De = /^[0-9a-f]{64}$/u;
function Mn(e) {
  if (typeof e != "string" || e.length === 0 || new TextEncoder().encode(e).length > 32) return !1;
  const t = "\\p{Extended_Pictographic}(?:\\uFE0F|\\p{Emoji_Modifier})?";
  return new RegExp(
    `^(?:\\p{Regional_Indicator}{2}|[0-9#*]\\uFE0F?\\u20E3|\\u{1F3F4}[\\u{E0020}-\\u{E007E}]+\\u{E007F}|${t}(?:\\u200D${t})*)$`,
    "u"
  ).test(e);
}
function xn(e, t) {
  return typeof t != "string" ? !1 : e === "color" || e === "accent" || e === "light" ? hs.test(t) : (e === "eye" || e === "chest") && Mn(t) ? !0 : ds[e].includes(t);
}
const je = { least: 0.85, most: 2.55 };
function Ke(e) {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    if (t.protocol !== "https:" || t.username || t.password || t.port) return "";
    const n = t.hostname;
    return !n.includes(".") || /^[\d.]+$/u.test(n) || n.includes(":") || /(^|\.)(localhost|local|internal|lan|home|test|invalid|example)$/u.test(n) ? "" : t.href;
  } catch {
    return "";
  }
}
function Rn(e, t = !1) {
  if (!e || typeof e != "object") return null;
  const n = e, r = t ? Be(n.url) : Ke(n.url);
  if (!r || n.format !== "vrm" && n.format !== "glb" || typeof n.sha256 != "string" || !De.test(n.sha256)) return null;
  let s;
  if (n.height !== void 0) {
    if (typeof n.height != "number" || !Number.isFinite(n.height) || n.height < je.least || n.height > je.most || Math.round(n.height * 100) !== n.height * 100) return null;
    s = n.height;
  }
  let o;
  if (n.thumb !== void 0) {
    const i = n.thumb, a = i && (t ? Be(i.url) : Ke(i.url));
    if (!i || !a || typeof i.sha256 != "string" || !De.test(i.sha256)) return null;
    o = { url: a, sha256: i.sha256 };
  }
  return { url: r, format: n.format, sha256: n.sha256, ...s !== void 0 ? { height: s } : {}, ...o ? { thumb: o } : {} };
}
const Be = (e) => {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return t.protocol === "https:" && !t.username && !t.password ? t.href : "";
  } catch {
    return "";
  }
};
function ei(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) return { why: "parts" };
  const n = {};
  for (const s of Dt) {
    const o = e[s];
    if (o !== void 0) {
      if (!xn(s, o)) return { why: "parts" };
      n[s] = o;
    }
  }
  let r;
  if (t !== void 0) {
    const s = Rn(t);
    if (!s) return { why: "model" };
    r = s;
  }
  return Object.keys(n).length === 0 && !r ? { why: "parts" } : { parts: n, ...r ? { model: r } : {} };
}
function ps(e, t, n) {
  const r = [["d", $n]];
  for (const s of Dt) e[s] !== void 0 && r.push(["simple", s, e[s]]);
  return t && (r.push(["model", t.url, t.format, t.sha256]), t.height !== void 0 && r.push(["height", t.height.toFixed(2)]), t.thumb && r.push(["thumb", t.thumb.url, t.thumb.sha256])), r.push(["alt", fs]), { kind: ve, created_at: Math.floor(n), tags: r, content: "" };
}
function ys(e) {
  const t = e;
  if (!t || t.kind !== ve || !Array.isArray(t.tags)) return null;
  const n = t.tags;
  if (!n.some((a) => Array.isArray(a) && a[0] === "d" && a[1] === $n)) return null;
  const r = {};
  let s = {};
  for (const a of n)
    !Array.isArray(a) || typeof a[0] != "string" || (a[0] === "simple" && Dt.includes(a[1]) && xn(a[1], a[2]) && (r[a[1]] = a[2]), a[0] === "model" && (s = { ...s, url: a[1], format: a[2], sha256: a[3] }), a[0] === "height" && typeof a[1] == "string" && (s.heightText = a[1]), a[0] === "thumb" && (s.thumb = { url: a[1], sha256: a[2] }));
  const o = s.heightText !== void 0 ? Number(s.heightText) : void 0, i = s.url !== void 0 ? Rn({ url: s.url, format: s.format, sha256: s.sha256, ...o !== void 0 ? { height: o } : {}, ...s.thumb ? { thumb: s.thumb } : {} }) : null;
  return { parts: r, ...i ? { model: i } : {} };
}
function gs(e) {
  if (e.kind !== ve || e.content !== "") return !1;
  const t = ys(e);
  return t ? JSON.stringify(ps(t.parts, t.model, e.created_at).tags) === JSON.stringify(e.tags) : !1;
}
const Ue = {
  color: "Colour",
  accent: "Trim",
  light: "Light",
  build: "Build",
  head: "Head",
  face: "Face",
  accessory: "On the head",
  body: "Body",
  shoulders: "Shoulders",
  pattern: "Pattern",
  finish: "Finish",
  eye: "Eye",
  chest: "Chest"
};
function ni(e, t) {
  const n = [];
  e === null && n.push("Your look as it is now couldn't be read, so the whole new look is shown.");
  let r = 0;
  for (const o of Dt) {
    const i = t.parts[o];
    if (i === void 0) continue;
    const a = e?.parts[o];
    if (a === i) {
      r += 1;
      continue;
    }
    const c = (f) => Mn(f) ? `${f} (${[...f].map((l) => `U+${l.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join(" ")})` : f;
    n.push(a !== void 0 ? `${Ue[o]}: ${c(a)} → ${c(i)}` : `${Ue[o]}: ${c(i)}`);
  }
  if (r && n.push(`${r} ${r === 1 ? "part stays" : "parts stay"} as ${r === 1 ? "it is" : "they are"}.`), t.model) {
    const o = t.model;
    n.push(`Wear a 3D model (${o.format.toUpperCase()}) in worlds that draw them, kept at ${new URL(o.url).hostname}${o.height !== void 0 ? `, ${o.height.toFixed(2)} m tall` : ""}.`), n.push("Each person who sees you fetches it only from file hosts on their own list. This page fetches nothing of it.");
  }
  const s = e !== null && Object.keys(e.parts).length === 0 && !e.model;
  return { lines: n, first: s };
}
const ri = {
  title: "Change how you look in every world?",
  yes: "Use this look everywhere",
  no: "Not now",
  first: "Your look will be the same in every world that draws people, so anyone there can tell it's you. You can still go plain for any trip.",
  inVr: "Change your look on BitLogin's page."
}, si = ["https://portal.bitblocks.network"], oi = ["https://bitportal.network", "https://www.bitportal.network"], ii = "https://*.bitblocks.network", ai = "https://*.bitportal.network";
function Fe(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 4e3 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const Qt = 3, li = { burst: 6, perMs: 6e4, hourly: 60 }, vt = {
  /** A list handed over to be changed is not read past this many tags, or this much content. */
  tags: 2e4,
  contentChars: 1e5,
  tagItems: 16,
  tagChars: 1e3
}, bs = ["follows", "messages", "items"];
function pt(e) {
  return Array.isArray(e) ? bs.filter((t) => e.includes(t)) : [];
}
const ms = ["nswp:world", "bitlogin:site"], ws = /^[0-9a-f]{64}$/u;
function We(e, t) {
  if (e && (e.kind !== Qt || !Array.isArray(e.tags)) || !e && !t.fromNothing) return null;
  const n = typeof t.add == "string" ? t.add.toLowerCase() : "", r = typeof t.remove == "string" ? t.remove.toLowerCase() : "";
  if (n === "" == (r === "")) return null;
  const s = n || r;
  if (!ws.test(s) || n && (e?.pubkey ?? t.pubkey) === n) return null;
  const o = e ? e.tags.filter((l) => Array.isArray(l) && l.every((u) => typeof u == "string") && !ms.includes(l[0] ?? "")) : [], i = (l) => l[0] === "p" && typeof l[1] == "string" && l[1].toLowerCase() === s, a = o.some(i);
  if (n ? a : !a) return null;
  const c = n ? [...o.map((l) => [...l]), ["p", n]] : o.filter((l) => !i(l)).map((l) => [...l]), f = Math.max(Math.floor(t.nowSeconds), e ? e.created_at + 1 : 0);
  return { kind: Qt, created_at: f, tags: c, content: typeof e?.content == "string" ? e.content : "" };
}
function As(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== Qt || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > vt.tags || typeof n.content != "string" || n.content.length > vt.contentChars) return null;
  for (const r of n.tags)
    if (!Array.isArray(r) || r.length > vt.tagItems || !r.every((s) => typeof s == "string" && s.length <= vt.tagChars)) return null;
  return z(e) ? e : null;
}
function ci(e) {
  const t = { add: e.add, remove: e.remove, nowSeconds: e.nowSeconds, pubkey: e.pubkey };
  if (e.list === null || e.list === void 0) return e.seen ? null : We(null, { ...t, fromNothing: !0 });
  const n = As(e.list, e.pubkey);
  return !n || e.seen && n.created_at < e.seen ? null : We(n, t);
}
function ui(e, t) {
  return e === null ? t.answered > 0 && t.newestAt === 0 : e.created_at >= t.newestAt;
}
const Pn = 37308, Cn = "bag", te = 37303, vs = "A bag: the items this person has", V = {
  /** No more than this many items are in a bag (NSWP reads 200). A full bag is refused: nothing is dropped to make room. */
  items: 200,
  /** A world's own file is not read past this many offered items. */
  offered: 60,
  /** No more than this many relay hints are taken for one offered item (an `naddr`'s), each this long at most. */
  hints: 3,
  hintChars: 200,
  /** A bag is not read past this many tags, or tags this wide. */
  tags: 2e3,
  tagItems: 16,
  tagChars: 1e3
}, fi = { burst: 3, perMs: 6e4, hourly: 20 }, ze = 20, di = { burst: 6, perMs: 6e4, hourly: 60 }, ks = ["nswp:world", "bitlogin:site"], Ss = /^[0-9a-f]{64}$/u, _s = /^[a-z0-9][a-z0-9-]{0,63}$/u;
function J(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const [t, n, ...r] = e.split(":"), s = r.join(":");
  return t === String(te) && Ss.test(n ?? "") && _s.test(s) ? `${te}:${n}:${s}` : "";
}
function Es(e) {
  if (!e || !Array.isArray(e.tags)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e.tags) {
    if (!Array.isArray(n) || n[0] !== "a") continue;
    const r = J(n[1]);
    r && t.size < V.items && t.add(r);
  }
  return [...t];
}
function Is(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== Pn || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > V.tags) return null;
  for (const s of n.tags)
    if (!Array.isArray(s) || s.length > V.tagItems || !s.every((o) => typeof o == "string" && o.length <= V.tagChars)) return null;
  const r = n.tags.filter((s) => s[0] === "d");
  return r.length !== 1 || r[0][1] !== Cn ? null : z(e) ? e : null;
}
function hi(e, t) {
  let n = null;
  for (const r of e) {
    const s = Is(r, t);
    s && (!n || s.created_at > n.created_at || s.created_at === n.created_at && s.id < n.id) && (n = s);
  }
  return n;
}
function pi(e, t) {
  const n = e.filter((o) => o.responded);
  if (n.length < Math.min(2, e.length) || n.length === 0) return !1;
  const r = new Set(t);
  return e.filter((o) => r.has(o.relayUrl)).length === 0 || n.some((o) => r.has(o.relayUrl));
}
function yi(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e.items_offered : null;
  if (!Array.isArray(t)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const r of t.slice(0, V.offered)) {
    const s = hr(r), o = J(s ? `${s.kind}:${s.pubkey}:${s.identifier}` : r);
    !o || n.has(o) || n.set(o, { item: o, relays: (s?.relays ?? []).filter((i) => i.length <= V.hintChars).slice(0, V.hints) });
  }
  return [...n.values()];
}
function Ns(e, t) {
  const n = J(t);
  if (!n || !z(e)) return null;
  const [, r, s] = n.split(":");
  if (e.kind !== te || e.pubkey !== r) return null;
  const o = e.tags.filter((i) => i[0] === "d");
  return o.length === 1 && o[0][1] === s ? e : null;
}
function gi(e, t) {
  let n = null;
  for (const r of e) {
    const s = Ns(r, t);
    s && (!n || s.created_at > n.created_at) && (n = s);
  }
  return n;
}
function bi(e) {
  return e.tags.some((t) => t[0] === "guests" && t[1] === "no");
}
function mi(e, t, n) {
  const r = J(t);
  if (!r) return null;
  const s = e ? e.tags.filter((o) => !ks.includes(o[0] ?? "") && o[0] !== "d" && o[0] !== "alt").map((o) => [...o]) : [];
  return s.some((o) => o[0] === "a" && J(o[1]) === r) ? { had: !0 } : Es({ tags: s }).length >= V.items ? { full: !0 } : {
    next: {
      kind: Pn,
      created_at: Math.max(Math.floor(n), e ? e.created_at + 1 : 0),
      tags: [["d", Cn], ...s, ["a", r], ["alt", vs]],
      content: ""
    }
  };
}
function wi(e, t) {
  const n = (Array.isArray(e) ? e : []).filter((r) => typeof r == "number" && Number.isFinite(r) && r > t - 864e5 && r <= t).slice(-ze);
  return { times: n, ok: n.length < ze };
}
const Nt = (e) => typeof e == "string" && e.includes("*") ? nt(e) : w(e), Dn = 30078, jn = "bitlogin:taken-back:v1", Os = 10002, F = {
  /** No more sites than this are listed. */
  sites: 200,
  /**
   * A headset's entry older than the longest its own grant can live (Way 2: thirty days) ends nothing left, and may be
   * dropped. In seconds. A site's entry is never dropped by age: a remembered site has no end (2026-12-04), so its
   * entry stays until "everything before" covers it or the list is full.
   */
  entrySec: 744 * 3600,
  /**
   * A grant is checked when its last check is older than this, in seconds: so on every page load, and hourly while
   * one stays open (2026-12-04, the owner: the take-back check on every load, not once a day). It is also how long one
   * round of asking the relays is shared (takeBackRoundKey). Ten seconds covers frames that load together, such as
   * the worlds under one shell, and no more: a load past it asks afresh, so someone who takes a site back and
   * reloads it sees it stop (2026-12-04, the orchestrator: a minute was too long).
   */
  checkEverySec: 10,
  /** A grant that has gone this long without a check that succeeded is locked until one does. In seconds. */
  staleSec: 72 * 3600,
  /** How many of the user's own write relays are carried to a signer. */
  relays: 4,
  /** How far ahead of this clock a record may be dated and still be believed. In seconds. */
  skewSec: 600
}, Ai = { allBefore: 0, sites: [] }, Kn = /^[0-9a-f]{32}$/u, kt = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
function vi(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.v !== 1 || !Array.isArray(t.sites)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const o of t.sites.slice(0, F.sites * 2)) {
    if (!o || typeof o != "object") continue;
    const i = o, a = Nt(i.site), c = kt(i.before);
    !a || a !== i.site || !c || n.set(a, Math.max(n.get(a) ?? 0, c));
  }
  const r = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.devices) ? t.devices.slice(0, F.sites * 2) : []) {
    const i = o ?? {}, a = kt(i.before);
    typeof i.device != "string" || !Kn.test(i.device) || !a || r.set(i.device, Math.max(r.get(i.device) ?? 0, a));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.vr) ? t.vr.slice(0, F.sites * 2) : []) {
    const i = o ?? {}, a = Nt(i.site), c = kt(i.before);
    !a || a !== i.site || !c || s.set(a, Math.max(s.get(a) ?? 0, c));
  }
  return { allBefore: kt(t.all_before), sites: [...n].map(([o, i]) => ({ site: o, before: i })), ...r.size ? { devices: [...r].map(([o, i]) => ({ device: o, before: i })) } : {}, ...s.size ? { vr: [...s].map(([o, i]) => ({ site: o, before: i })) } : {} };
}
const ki = (e) => JSON.stringify({ v: 1, all_before: e.allBefore, sites: e.sites, ...e.devices?.length ? { devices: e.devices } : {}, ...e.vr?.length ? { vr: e.vr } : {} });
function St(e, t, n) {
  const r = Math.max(e.allBefore, t.allBefore), s = (d, p) => {
    const m = /* @__PURE__ */ new Map();
    for (const g of p) m.set(g[d], Math.max(m.get(g[d]) ?? 0, g.before));
    return [...m].map(([g, A]) => ({ [d]: g, before: A })).sort((g, A) => A.before - g.before);
  }, o = s("site", [...e.sites, ...t.sites]).filter((d) => d.before > r), i = s("device", [...e.devices ?? [], ...t.devices ?? []]).filter((d) => d.before > r && d.before + F.entrySec > n), a = s("site", [...e.vr ?? [], ...t.vr ?? []]).filter((d) => d.before > r), c = F.sites, f = [...o.slice(c), ...i.slice(c), ...a.slice(c)].map((d) => d.before), l = Math.max(r, ...f), u = o.slice(0, c).filter((d) => d.before > l), h = i.slice(0, c).filter((d) => d.before > l), y = a.slice(0, c).filter((d) => d.before > l);
  return { allBefore: l, sites: u, ...h.length ? { devices: h } : {}, ...y.length ? { vr: y } : {} };
}
function Si(e, t, n) {
  const r = Math.floor(n);
  if ("site" in t && t.vr === !0) {
    const o = Nt(t.site);
    return o ? St(e, { allBefore: 0, sites: [], vr: [{ site: o, before: r }] }, r) : e;
  }
  if ("all" in t) return St(e, { allBefore: r, sites: [] }, r);
  if ("device" in t) return Kn.test(t.device) ? St(e, { allBefore: 0, sites: [], devices: [{ device: t.device, before: r }] }, r) : e;
  const s = Nt(t.site);
  return s ? St(e, { allBefore: 0, sites: [{ site: s, before: r }] }, r) : e;
}
function _i(e, t, n) {
  const r = nt(t);
  return (e.vr ?? []).some((s) => s.before >= n && (s.site === t || (r ? Ot(s.site, r) : !!nt(s.site) && Ot(t, s.site))));
}
function Ei(e, t, n, r) {
  if (e.allBefore >= n || r && (e.devices ?? []).some((o) => o.device === r && o.before >= n)) return !0;
  const s = nt(t);
  return e.sites.some(
    (o) => o.before >= n && (o.site === t || (s ? Ot(o.site, s) : !!nt(o.site) && Ot(t, o.site)))
  );
}
function Ii(e, t, n) {
  let r = null;
  for (const s of e)
    !z(s) || s.kind !== Dn || s.pubkey !== t || s.tags.some((o) => o[0] === "d" && o[1] === jn) && (s.created_at > n + F.skewSec || (!r || s.created_at > r.created_at) && (r = s));
  return r;
}
function ke(e) {
  const t = e.toLowerCase().replace(/\.$/u, "");
  if (!t.includes(".") || t.startsWith("[") || t.includes(":") || /^[0-9.]+$/u.test(t) || /^0x/u.test(t)) return !1;
  const n = t.split(".");
  return !n.every((r) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/u.test(r)) || /^[0-9]+$/u.test(n[n.length - 1]) ? !1 : !["localhost", "local", "internal", "lan", "home", "intranet", "private", "corp", "test", "invalid", "onion"].includes(n[n.length - 1]);
}
function Ls(e, t = F.relays) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const r of e) {
    if (typeof r != "string" || r.length > 200 || !_r(r)) continue;
    let s;
    try {
      s = new URL(r);
    } catch {
      continue;
    }
    if (s.protocol !== "wss:" || s.search || !ke(s.hostname)) continue;
    const o = `${s.protocol}//${s.host}${s.pathname === "/" ? "" : s.pathname}`;
    if (n.includes(o) || n.push(o), n.length >= t) break;
  }
  return n;
}
function Ni(e, t, n = F.relays) {
  let r = null;
  for (const s of e)
    !z(s) || s.kind !== Os || s.pubkey !== t || (!r || s.created_at > r.created_at) && (r = s);
  return r ? Ls(
    r.tags.filter((s) => s[0] === "r" && (s[2] === void 0 || s[2] === "write")).map((s) => s[1]),
    n
  ) : [];
}
function Oi(e) {
  return e.answered < Math.min(2, e.asked) || e.answered === 0 ? !1 : e.newestAt === null ? e.seenAt === 0 : e.readable && e.newestAt >= e.seenAt;
}
const Li = (e) => `bitlogin:take-back-round:v1:${e}`;
function Ti(e, t) {
  if (typeof e != "string" || e.length > 2e5) return null;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return null;
  }
  return !n || typeof n.at != "number" || !Number.isFinite(n.at) || n.at > t + 5 || t - n.at >= F.checkEverySec ? null : n.pending === !0 ? { at: n.at, pending: !0, asked: 0, answered: 0, records: [], lists: [] } : typeof n.asked != "number" || typeof n.answered != "number" || !Array.isArray(n.records) || !Array.isArray(n.lists) ? null : { at: n.at, asked: n.asked, answered: n.answered, records: n.records.slice(0, 24), lists: n.lists.slice(0, 24) };
}
function $i(e, t, n) {
  const r = Math.max(n, 0);
  return r && e - r < F.checkEverySec ? "fresh" : e - Math.max(r, t) >= F.staleSec ? "overdue" : "due";
}
function Mi(e, t) {
  return { kinds: [Dn], authors: [e], "#d": [jn], since: Math.floor(t) };
}
const ee = "https://*.", Ts = [
  "bitblocks.network",
  // BitPortal's worlds' new home (the owner, 2026-12-04/05): <world>.bitportal.network, run by the same owner.
  "bitportal.network"
];
function nt(e) {
  if (typeof e != "string" || e.length > 260 || !e.startsWith(ee)) return "";
  const t = e.slice(ee.length);
  return t !== t.toLowerCase() || t.endsWith(".") || !ke(t) ? "" : e;
}
const Bn = (e) => nt(e) ? e.slice(ee.length) : "";
function Ot(e, t) {
  const n = Bn(t);
  if (!n || typeof e != "string") return !1;
  try {
    const r = new URL(e);
    return r.protocol !== "https:" || r.port || r.origin !== e || !ke(r.hostname) ? !1 : r.hostname === n || r.hostname.endsWith(`.${n}`);
  } catch {
    return !1;
  }
}
const xi = (e) => Ts.includes(Bn(e)), ne = 14, Un = 13, $s = 1059, Ms = 10050, Lt = {
  /** The most characters in one message. */
  chars: 2e3,
  /** No more than this many relays are put in a list of where messages reach someone. */
  relays: 4,
  /** A wrap handed over to be opened is not read past this many characters of content. */
  wrapChars: 6e4
}, Ri = { burst: 10, perMs: 6e4, hourly: 200 }, Pi = { burst: 600, perMs: 6e4, hourly: 12e3 }, Ci = { burst: 3, perMs: 6e4, hourly: 12 }, Tt = /^[0-9a-f]{64}$/u, xs = [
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
function $t(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, Lt.chars * 8).normalize("NFC")) {
    const r = n.codePointAt(0);
    t += xs.some(([s, o]) => r >= s && r <= o) ? " " : n;
  }
  return t = t.replace(/[^\S\n]+/gu, " ").replace(/ ?\n ?/gu, `
`).replace(/\n{3,}/gu, `

`).trim(), [...t].slice(0, Lt.chars).join("").trim();
}
function Rs(e) {
  const t = $t(e.text);
  if (!Tt.test(e.from) || typeof e.to != "string" || !Tt.test(e.to) || e.from === e.to || !t) return null;
  const n = { kind: ne, pubkey: e.from, created_at: Math.floor(e.nowSeconds), tags: [["p", e.to]], content: t };
  return { ...n, id: qe(n) };
}
function Di(e, t) {
  const n = e.getPublicKey(), r = Rs({ from: n, to: t.to, text: t.text, nowSeconds: t.nowSeconds });
  if (!r) return null;
  const s = JSON.stringify(r), o = (i) => e.signEvent({ kind: Un, created_at: Math.floor(t.nowSeconds), tags: [], content: e.nip44Encrypt(i, s) });
  return { message: r, seals: [o(r.tags[0][1]), o(n)] };
}
function Ps(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  return !z(t) || t.kind !== Un || t.tags.length !== 0 ? null : t;
}
function Cs(e, t, n) {
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.kind !== ne || r.pubkey !== t || typeof r.pubkey != "string" || !Tt.test(r.pubkey) || typeof r.content != "string" || typeof r.created_at != "number" || !Number.isInteger(r.created_at) || !Array.isArray(r.tags) || !r.tags.every((a) => Array.isArray(a) && a.every((c) => typeof c == "string"))) return null;
  const s = [...new Set(r.tags.filter((a) => a[0] === "p" && typeof a[1] == "string" && Tt.test(a[1])).map((a) => a[1]))], o = $t(r.content);
  return s.length === 0 || !o || r.pubkey !== n && !s.includes(n) ? null : { id: qe({ kind: ne, pubkey: r.pubkey, created_at: r.created_at, tags: r.tags, content: r.content }), from: r.pubkey, to: s, text: o, at: r.created_at };
}
function ji(e, t) {
  const n = e.getPublicKey();
  if (!t || typeof t != "object") return null;
  const r = t;
  if (r.kind !== $s || typeof r.content != "string" || r.content.length > Lt.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20 || !z(t) || !t.tags.some((s) => s[0] === "p" && s[1] === n)) return null;
  try {
    const s = Ps(e.nip44Decrypt(t.pubkey, t.content));
    return s ? Cs(e.nip44Decrypt(s.pubkey, s.content), s.pubkey, n) : null;
  } catch {
    return null;
  }
}
function Ds(e) {
  if (typeof e != "string" || e.length > 200) return "";
  try {
    const t = new URL(e.trim()), n = t.hostname;
    return t.protocol !== "wss:" || t.username || t.password || !n.includes(".") || n.startsWith("[") || /^[0-9.]+$/u.test(n) || /\.(local|localhost|internal|lan|home)$/iu.test(n) ? "" : (t.hash = "", t.href.replace(/\/$/u, ""));
  } catch {
    return "";
  }
}
function Ki(e, t) {
  if (!Array.isArray(e) || e.length > 8) return null;
  const n = [...new Set(e.map(Ds).filter(Boolean))].slice(0, Lt.relays);
  return n.length === 0 ? null : { kind: Ms, created_at: Math.floor(t), tags: n.map((r) => ["relay", r]), content: "" };
}
const js = 37306, He = 37300, re = {
  /** No more scores than this for one world in `perMs`, and in an hour. Counted apart from notes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The most a score may be. */
  most: 9007199254740991,
  /** The longest a board's title may be, in characters. */
  title: 60
}, Ks = /^[a-z0-9][a-z0-9-]{0,31}$/u, Bs = /^(\d+):([0-9a-f]{64}):(.*)$/su;
function ct(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const t = Bs.exec(e);
  return t && Number(t[1]) === He && t[3] !== "" ? `${He}:${t[2]}:${t[3]}` : "";
}
function se(e) {
  return typeof e == "string" && Ks.test(e) ? e : "";
}
function oe(e) {
  const t = typeof e == "string" && /^\d{1,16}$/u.test(e) ? Number(e) : e;
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= re.most ? t : null;
}
function ie(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, re.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, re.title).join("").trim();
}
function Us(e, t) {
  if (e !== "time") return String(t).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
  const n = Math.round(t / 100), r = Math.floor(n / 600), s = n % 600 / 10;
  return r ? `${r} min ${s.toFixed(1)} s` : `${s.toFixed(1)} s`;
}
function Bi(e) {
  const t = w(e.origin), n = ct(e.world), r = se(e.board), s = oe(e.score);
  if (!t || !n || !r || s === null) return null;
  const o = ie(e.title), i = e.format === "time" ? "time" : "number";
  return {
    kind: js,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["board", r, ...o ? [o] : []],
      ["score", String(s), ...i === "time" ? ["time"] : []],
      ["alt", `A score in a world: ${o ? `${o}: ` : ""}${Us(i, s)}`],
      [Mt, t]
    ],
    content: ""
  };
}
const Fs = 37307, Ge = {
  /** No more than this many for one world in `perMs`, and in an hour. Counted apart from notes and scores. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The longest a title may be, in characters. */
  title: 60
}, Ws = /^[a-z0-9][a-z0-9-]{0,31}$/u;
function ae(e) {
  return typeof e == "string" && Ws.test(e) ? e : "";
}
function le(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, Ge.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, Ge.title).join("").trim();
}
function Ui(e) {
  const t = w(e.origin), n = ct(e.world), r = ae(e.id), s = le(e.title);
  return !t || !n || !r || !s ? null : {
    kind: Fs,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["achievement", r],
      ["title", s],
      ["alt", `An achievement in a world: ${s}`],
      [Mt, t]
    ],
    content: ""
  };
}
const Fn = "nswp-signer", Wn = "nswp-handoff", jt = 1, yt = {
  /** The longest a note's content may be, in characters. */
  contentChars: 8e3,
  tags: 60,
  tagItems: 8,
  tagChars: 400,
  /**
   * A remembered site has no end (2026-12-04, the owner, from NSWP's list of what BitLogin narrowed for privacy): it
   * stays allowed until the user takes it back on Sites you allowed, or signs out of it there. Held as a date far
   * ahead (9999-12-31, in seconds), so everything that reads an end still can.
   */
  openUntil: 253402300799,
  /** A site let read private messages is asked again after seven days, however well BitLogin knows it (the owner, 2026-11-20). */
  messagesSec: 168 * 3600,
  /** A headset signed in with its own key (Way 2) is held to its grant's own end: thirty days for a site BitLogin knows. */
  grantSec: 720 * 3600,
  /** The same for a site BitLogin does not know: seven days. */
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
}, zs = [1, 7], Hs = [4, 13, 14, 15, 1059, 1060, 13194, 22242, 23194, 23195, 24133, 27235, 27300, 27301, 30078], Gs = [0, 5, 10002], Fi = { burst: 2, perMs: 6e4, hourly: 10 }, Wi = 5 * 6e4;
function Se(e) {
  return typeof e != "number" || !Number.isInteger(e) || e < 0 || e > 65535 || Hs.includes(e) ? "never" : zs.includes(e) ? "ordinary" : "careful";
}
const Mt = "nswp:world";
function w(e) {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin !== "null" ? t.origin : "";
  } catch {
    return "";
  }
}
function ce(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, 400).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, 48).join("").trim();
}
function zi(e, t, n) {
  return _e(e, t, n, (r) => Se(r) === "ordinary");
}
const Ys = 27300;
function Hi(e) {
  return !e || e.sign.includes(Ys);
}
const Ye = 37308, Vs = ["https://portal.bitblocks.network", "https://bitportal.network", "https://www.bitportal.network"];
function Gi(e, t, n) {
  const r = e, s = Vs.includes(t) && r?.kind === Ye && Array.isArray(r.tags) && r.tags.some((o) => Array.isArray(o) && o[0] === "d") && r.tags.filter((o) => Array.isArray(o) && o[0] === "d").every((o) => o[1] === "bag" && o.length === 2);
  return _e(e, t, n, (o) => Se(o) === "ordinary" || o === Ye && s);
}
function Xs(e, t, n) {
  return _e(e, t, n, (r) => Se(r) === "careful" && Gs.includes(r));
}
function _e(e, t, n, r) {
  const s = w(t);
  if (!s || !e || typeof e != "object") return null;
  const o = e;
  if (!r(o.kind) || typeof o.content != "string" || [...o.content].length > yt.contentChars || !Array.isArray(o.tags) || o.tags.length > yt.tags) return null;
  const i = [];
  for (const a of o.tags) {
    if (!Array.isArray(a) || a.length === 0 || a.length > yt.tagItems || !a.every((c) => typeof c == "string" && c.length <= yt.tagChars)) return null;
    a[0] !== Mt && i.push([...a]);
  }
  return i.push([Mt, s]), { kind: o.kind, created_at: Math.floor(n), tags: i, content: o.content };
}
function Yi(e = yt, t = []) {
  let n = t.filter((r) => typeof r == "number" && Number.isFinite(r));
  return {
    times: () => [...n],
    take(r) {
      return n = n.filter((s) => r - s < 36e5), n.length >= e.hourly || n.filter((s) => r - s < e.perMs).length >= e.burst ? !1 : (n.push(r), !0);
    }
  };
}
const zn = /^[0-9a-z-]{1,40}$/iu, j = /^[0-9a-f]{64}$/u, Vi = (e) => ({ nswp: Fn, v: jt, ...e });
function Xi(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== Fn || t.v !== jt || typeof t.id != "string" || !zn.test(t.id)) return null;
  if (t.t === "state") return { t: "state", id: t.id };
  if (t.t === "carryReady") return { t: "carryReady", id: t.id };
  if (t.t === "carrySeal" && typeof t.to == "string" && /^[0-9a-f]{64}$/u.test(t.to)) return { t: "carrySeal", id: t.id, to: t.to };
  if (t.t === "carryOpen" && Fe(t.sealed)) return { t: "carryOpen", id: t.id, sealed: Fe(t.sealed) };
  if (t.t === "pair") return { t: "pair", id: t.id };
  if (t.t === "walletState" || t.t === "filesList" || t.t === "vrOff") return { t: t.t, id: t.id };
  if (t.t === "walletReceive" && U(t.sats)) return { t: "walletReceive", id: t.id, sats: U(t.sats), ...typeof t.mint == "string" && t.mint.length <= 300 ? { mint: t.mint } : {} };
  if (t.t === "walletClaim" && typeof t.quote == "string" && t.quote.length > 0 && t.quote.length <= 200) return { t: "walletClaim", id: t.id, quote: t.quote };
  if (t.t === "walletSend" && G(t.invoice)) return { t: "walletSend", id: t.id, invoice: G(t.invoice) };
  if (t.t === "walletToken" && U(t.sats)) return { t: "walletToken", id: t.id, sats: U(t.sats) };
  if (t.t === "walletTake" && typeof t.token == "string" && /^cashu[AB][A-Za-z0-9_\-=+/]{10,20000}$/u.test(t.token.trim())) return { t: "walletTake", id: t.id, token: t.token.trim() };
  if (t.t === "fileOpen" && typeof t.file == "string" && /^[A-Za-z0-9_-]{1,80}$/u.test(t.file)) return { t: "fileOpen", id: t.id, file: t.file };
  if (t.t === "fileSave") {
    const n = xt(t);
    return n ? { t: "fileSave", id: t.id, ...n, private: t.private !== !1 } : null;
  }
  if (t.t === "confirmed" && typeof t.confirm == "string" && /^[0-9a-f]{24}$/u.test(t.confirm)) return { t: "confirmed", id: t.id, confirm: t.confirm, yes: t.yes === !0, ...typeof t.file == "string" && t.file.length > 0 && t.file.length <= 200 ? { file: t.file } : {} };
  if (t.t === "pairCancel") return { t: "pairCancel", id: t.id };
  if (t.t === "lock") return { t: "lock", id: t.id };
  if (t.t === "sign" && t.event && typeof t.event == "object") return { t: "sign", id: t.id, event: t.event };
  if (t.t === "propose" && t.event && typeof t.event == "object") return { t: "propose", id: t.id, event: t.event };
  if (t.t === "look" && t.look && typeof t.look == "object") {
    let n = 0;
    try {
      n = JSON.stringify({ look: t.look, model: t.model }).length;
    } catch {
      return null;
    }
    return n <= 4096 ? { t: "look", id: t.id, look: t.look, ...t.model !== void 0 ? { model: t.model } : {} } : null;
  }
  if (t.t === "wallet") return { t: "wallet", id: t.id };
  if (t.t === "pay" && G(t.invoice)) return { t: "pay", id: t.id, invoice: G(t.invoice) };
  if (t.t === "tip" && U(t.sats) && (t.to === void 0 || typeof t.to == "string" && j.test(t.to))) return { t: "tip", id: t.id, sats: U(t.sats), ...typeof t.to == "string" ? { to: t.to } : {} };
  if (t.t === "guests" && typeof t.world == "string" && t.world.startsWith("37300:") && wt(t.world) && Tn.includes(t.change) && typeof t.key == "string" && j.test(t.key) && (t.list === null || t.list && typeof t.list == "object"))
    return { t: "guests", id: t.id, world: t.world, list: t.list, change: t.change, key: t.key, none: t.none === !0 };
  if (t.t === "have" && Array.isArray(t.listings)) {
    const n = t.listings.map(Y);
    return n.length === 0 || n.length > qs || n.some((r) => !r) ? null : { t: "have", id: t.id, listings: [...new Set(n)] };
  }
  if ((t.t === "buy" || t.t === "have") && Y(t.listing)) return { t: t.t, id: t.id, listing: Y(t.listing) };
  if (t.t === "file-pick") return { t: "file-pick", id: t.id };
  if (t.t === "file-save") {
    const n = xt(t);
    return n ? { t: "file-save", id: t.id, ...n, private: t.private !== !1 } : null;
  }
  if (t.t === "pass" && typeof t.session == "string" && j.test(t.session)) return { t: "pass", id: t.id, session: t.session };
  if (t.t === "save" && Z(t.slot) && we(t.data)) return { t: "save", id: t.id, slot: Z(t.slot), data: t.data };
  if (t.t === "find" && Z(t.slot)) return { t: "find", id: t.id, slot: Z(t.slot) };
  if (t.t === "open" && t.event && typeof t.event == "object") return { t: "open", id: t.id, event: t.event };
  if (t.t === "want" && t.permissions === void 0 && Array.isArray(t.more)) return { t: "wantMore", id: t.id, more: pt(t.more) };
  if (t.t === "want" && t.permissions === void 0 && t.more === void 0 && t.family !== void 0) return { t: "wantFamily", id: t.id, family: nt(t.family), ...t.guest === !0 ? { guest: !0 } : {} };
  if (t.t === "bagAdd") return J(t.item) ? { t: "bagAdd", id: t.id, item: J(t.item), ...t.bag && typeof t.bag == "object" ? { bag: t.bag } : {} } : null;
  if (t.t === "follow" && (t.list === null || t.list && typeof t.list == "object")) {
    const n = typeof t.add == "string" && j.test(t.add), r = typeof t.remove == "string" && j.test(t.remove);
    return n === r ? null : { t: "follow", id: t.id, list: t.list, ...n ? { add: t.add } : { remove: t.remove } };
  }
  if (t.t === "score" && ct(t.world) && se(t.board) && oe(t.score) !== null) return { t: "score", id: t.id, world: ct(t.world), board: se(t.board), score: oe(t.score), ...ie(t.title) ? { title: ie(t.title) } : {}, ...t.format === "time" ? { format: "time" } : {} };
  if (t.t === "achieve" && ct(t.world) && ae(t.achievement) && le(t.title))
    return { t: "achieve", id: t.id, world: ct(t.world), achievement: ae(t.achievement), title: le(t.title) };
  if (t.t === "seal" && typeof t.to == "string" && j.test(t.to) && $t(t.text)) return { t: "seal", id: t.id, to: t.to, text: $t(t.text) };
  if (t.t === "unwrap" && t.event && typeof t.event == "object") return { t: "unwrap", id: t.id, event: t.event };
  if (t.t === "reach" && Array.isArray(t.relays) && t.relays.length <= 8 && t.relays.every((n) => typeof n == "string" && n.length <= 200)) return { t: "reach", id: t.id, relays: t.relays };
  if (t.t === "want") {
    const n = er(t.permissions);
    return n ? { t: "want", id: t.id, permissions: n } : null;
  }
  return (t.t === "encrypt" || t.t === "decrypt") && typeof t.peer == "string" && j.test(t.peer) && typeof t.text == "string" && t.text.length <= 2e5 ? { t: t.t, id: t.id, peer: t.peer, text: t.text, scheme: t.scheme === "nip04" ? "nip04" : "nip44" } : t.t === "read" && t.event && typeof t.event == "object" ? { t: "read", id: t.id, event: t.event } : null;
}
const Js = 2e4, Hn = 200, qs = 100, Zs = 25 * 1024 * 1024;
function xt(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = Ft(t.name), r = t.bytes instanceof Uint8Array ? t.bytes : t.bytes instanceof ArrayBuffer ? new Uint8Array(t.bytes) : null;
  return !n || !r || r.length === 0 || r.length > Zs ? null : { name: n, type: typeof t.type == "string" && /^[\x21-\x7e]{3,120}$/u.test(t.type) && t.type.includes("/") ? t.type.toLowerCase() : "application/octet-stream", bytes: r };
}
const _t = (e) => {
  try {
    const t = new URL(String(e));
    return typeof e == "string" && e.length <= 400 && (t.protocol === "https:" || t.protocol === "http:") ? t.href : "";
  } catch {
    return "";
  }
}, Qs = (e) => typeof e == "string" && e.length <= 2e3 && /^nostr\+walletconnect:\/\/[0-9a-f]{64}\?[\x21-\x7e]+$/u.test(e) ? e : "";
function Ut(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.what === "wallet") return { what: "wallet" };
  if (n.what === "pick") return { what: "pick" };
  if (n.what === "save") {
    const s = xt(n);
    return s ? { what: "save", ...s, private: n.private !== !1 } : null;
  }
  if (n.what === "tip") {
    const s = n;
    return !U(s.sats) || s.to !== void 0 && !(typeof s.to == "string" && j.test(s.to)) ? null : { what: "tip", sats: U(s.sats), ...typeof s.to == "string" ? { to: s.to } : {} };
  }
  if (n.what === "guests") {
    const s = n;
    return typeof s.world != "string" || !s.world.startsWith("37300:") || !wt(s.world) || !Tn.includes(s.change) || typeof s.key != "string" || !j.test(s.key) || s.list !== null && !(s.list && typeof s.list == "object") ? null : { what: "guests", world: s.world, list: s.list ?? null, change: s.change, key: s.key, none: s.none === !0 };
  }
  if (n.what === "buy") return Y(n.listing) ? { what: "buy", listing: Y(n.listing) } : null;
  if (n.what === "pay") return G(n.invoice) ? { what: "pay", invoice: G(n.invoice) } : null;
  if (n.what === "look") {
    const s = n.event;
    return s && typeof s == "object" && Array.isArray(s.tags) && typeof s.created_at == "number" && gs(s) ? { what: "look", event: s } : null;
  }
  if (n.what !== "sign") return null;
  const r = Xs(n.event, t, n.event?.created_at ?? 0);
  return r && JSON.stringify(r.tags) === JSON.stringify(n.event.tags) ? { what: "sign", event: r } : null;
}
const Ji = (e) => ({ nswp: Wn, v: jt, ...e });
function qi(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== Wn || t.v !== jt || typeof t.nonce != "string" || !zn.test(t.nonce)) return null;
  const n = (r) => typeof r == "string" && j.test(r);
  if (t.t === "hello") return { t: "hello", nonce: t.nonce };
  if (t.t === "frame" && w(t.world) && n(t.recipient)) {
    const r = t.wants === void 0 ? void 0 : er(t.wants);
    return r === null ? null : { t: "frame", nonce: t.nonce, world: w(t.world), recipient: t.recipient, ...t.guest === !0 ? { guest: !0 } : {}, ...t.vr === !0 ? { vr: !0 } : {}, ...r ? { wants: r } : {}, ...t.turnedDown === !0 ? { turnedDown: !0 } : {}, ...!r && pt(t.more).length ? { more: pt(t.more) } : {}, ...!r && pt(t.has).length ? { has: pt(t.has) } : {}, ...t.family === !0 ? { family: !0 } : {}, ...Ut(t.ask, w(t.world)) && n(t.pubkey) && !(r && Ut(t.ask, w(t.world)).what === "wallet") ? { ask: Ut(t.ask, w(t.world)), pubkey: t.pubkey } : {} };
  }
  if (t.t === "answer" && w(t.world)) {
    const r = t.wallet === void 0 ? "" : Qs(t.wallet);
    if (t.wallet !== void 0 && !r) return null;
    const s = t.event && typeof t.event == "object" ? t.event : void 0, o = t.paid && typeof t.paid == "object" ? t.paid : null, i = o && G(o.invoice) ? { invoice: G(o.invoice), ...typeof o.preimage == "string" && j.test(o.preimage) ? { preimage: o.preimage } : {} } : null;
    if (t.paid !== void 0 && !i) return null;
    const a = t.saved && typeof t.saved == "object" ? t.saved : null, c = a && Ft(a.name) && typeof a.size == "number" && Number.isSafeInteger(a.size) && a.size >= 0 ? { name: Ft(a.name), size: a.size, private: a.private !== !1, ...a.private === !1 && _t(a.url) ? { url: _t(a.url) } : {} } : null;
    if (t.saved !== void 0 && !c) return null;
    const f = t.file === void 0 ? null : xt(t.file);
    if (t.file !== void 0 && !f) return null;
    const l = f ? { ...f, ..._t(t.file.url) ? { url: _t(t.file.url) } : {} } : null, u = t.tipped && typeof t.tipped == "object" ? t.tipped : null, h = u && U(u.sats) ? { sats: U(u.sats), ...typeof u.preimage == "string" && j.test(u.preimage) ? { preimage: u.preimage } : {} } : null;
    if (t.tipped !== void 0 && !h) return null;
    const y = t.bought && typeof t.bought == "object" ? t.bought : null, d = y && y.receipt && typeof y.receipt == "object" ? { receipt: y.receipt, ...typeof y.delivery == "string" && y.delivery.length > 0 && y.delivery.length <= Js ? { delivery: y.delivery } : {} } : null;
    if (t.bought !== void 0 && !d) return null;
    const p = t.listed && typeof t.listed == "object" ? t.listed : void 0;
    return t.listed !== void 0 && !p || [s, r, i, c, l, h, d, p].filter(Boolean).length > 1 ? null : { t: "answer", nonce: t.nonce, world: w(t.world), ...s ? { event: s } : {}, ...p ? { listed: p } : {}, ...r ? { wallet: r } : {}, ...i ? { paid: i } : {}, ...c ? { saved: c } : {}, ...l ? { file: l } : {}, ...h ? { tipped: h } : {}, ...d ? { bought: d } : {} };
  }
  if (t.t === "held" && w(t.world) && Array.isArray(t.receipts) && t.receipts.length <= Hn && t.receipts.every((r) => r && typeof r == "object"))
    return { t: "held", nonce: t.nonce, world: w(t.world), receipts: t.receipts };
  if (t.t === "grant" && w(t.world) && t.sealed && typeof t.sealed == "object") {
    const r = t.sealed;
    if (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 12e3) return null;
    const s = ce(t.name);
    return { t: "grant", nonce: t.nonce, world: w(t.world), sealed: { senderPublicKey: r.senderPublicKey, payload: r.payload }, ...s ? { name: s } : {} };
  }
  if (t.t === "guestSeal" && w(t.world) && n(t.to)) return { t: "guestSeal", nonce: t.nonce, world: w(t.world), to: t.to };
  if (t.t === "guestSealed") {
    const r = t.sealed && typeof t.sealed == "object" ? t.sealed : null;
    return r && (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 4e3) ? null : { t: "guestSealed", nonce: t.nonce, sealed: r ? { senderPublicKey: r.senderPublicKey, payload: r.payload } : null };
  }
  return t.t === "done" && typeof t.ok == "boolean" ? { t: "done", nonce: t.nonce, ok: t.ok } : null;
}
function Zi(e, t, n) {
  const r = [];
  for (const s of e.slice(0, Hn)) {
    const o = me(s, n);
    o && o.buyer === t && r.push(o.event);
  }
  return r;
}
function Qi(e, t, n, r, s) {
  const o = e.map((a) => me(a, r)).filter((a) => !!a), i = [];
  for (const a of new Set(t)) {
    const c = Sn(o, { buyer: n, listing: a, now: s });
    c && i.push(c.event);
  }
  return i;
}
const at = { kinds: 64, prefixes: 8, origins: 8, peers: 8, prefixChars: 64 }, rt = 30078, bt = 27235, Gn = 24242, Ee = 22242, Yn = 13, to = 37304, Vn = ["bitlogin", "nswp:governance:"];
function Xn(e) {
  return Vn.some((t) => e.startsWith(t));
}
const eo = { leastChars: 8 };
function no(e) {
  const t = typeof e == "string" ? /^30078:[0-9a-f]{64}:(.*)$/su.exec(e) : null;
  return !!t && Xn(t[1]);
}
function Jn(e) {
  return e.length < eo.leastChars || !(e.endsWith("/") || e.endsWith(":")) ? !1 : !Vn.some((t) => e.startsWith(t) || t.startsWith(e));
}
const qn = [13194, 23194, 23195, 24133, 27301, 37304], X = {
  "https://bitvid.network": { name: "Bitvid" },
  "https://beta.bitvid.network": { name: "Bitvid (beta)" },
  "https://unstable.bitvid.network": { name: "Bitvid (unstable)" },
  "https://bitunlock.network": { name: "BitUnlock" },
  // `bitportal/settings` is a visitor's BitPortal settings, sealed to their own key: BitPortal's to write, no one else's.
  "https://portal.bitblocks.network": { name: "BitPortal", reserved: [27300, 27302, 27303], names: ["bitportal/"] },
  // BitPortal's new address, the main one going forward (the owner, 2026-12-04/05: "bitportal.network is the main one
  // going forward"; BitPortal docs/plans/move-to-bitportal-network.md). The same app at both while it moves.
  "https://bitportal.network": { name: "BitPortal", reserved: [27300, 27302, 27303], names: ["bitportal/"] },
  "https://www.bitportal.network": { name: "BitPortal", reserved: [27300, 27302, 27303], names: ["bitportal/"] },
  "https://imsatisfied.app": { name: "Satisfied" },
  "https://adzaps.net": { name: "AdZap" },
  "https://www.adzaps.net": { name: "AdZap" },
  "https://tessera.bitblocks.network": { name: "Tessera" },
  "https://bitroad.network": { name: "BitRoad" },
  "https://www.bitroad.network": { name: "BitRoad" }
}, At = [27300, 27302, 27303], ro = 27303;
function ta(e) {
  return Object.hasOwn(X, e) ? X[e].name : null;
}
function st(e) {
  if (typeof e != "string" || e.length > 300) return !1;
  let t;
  try {
    const o = new URL(e);
    if (o.protocol !== "https:" && o.protocol !== "http:") return !1;
    t = o.hostname.toLowerCase();
  } catch {
    return !1;
  }
  if (t === "localhost" || t.endsWith(".localhost") || t === "[::1]") return !0;
  const n = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(t)?.slice(1).map(Number);
  if (!n || n.some((o) => o > 255)) return !1;
  const [r, s] = n;
  return r === 127 || r === 10 || r === 192 && s === 168 || r === 172 && s >= 16 && s <= 31;
}
const so = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app"], ea = (e) => typeof e == "string" && (so.includes(e) || st(e)), oo = ["https://bitlogin-beta.vercel.app"], na = (e) => typeof e == "string" && (oo.includes(e) || st(e)), io = [], ra = (e) => typeof e == "string" && (io.includes(e) || st(e));
function ao(e, t) {
  return Object.hasOwn(X, e) ? X[e].reserved ?? [] : st(t) && st(e) ? At : [];
}
const Zn = () => {
  try {
    return globalThis.location?.origin ?? "";
  } catch {
    return "";
  }
}, Ie = (e) => ao(e, Zn()), sa = (e) => !Object.hasOwn(X, e) && Ie(e).length > 0;
function oa(e, t) {
  const n = Ie(e);
  if (![...t.sign, ...t.read].every((s) => !At.includes(s) || n.includes(s))) return !1;
  const r = Qn(e);
  return t.appData.every((s) => !r.some((o) => s.startsWith(o) || o.startsWith(s)));
}
function Qn(e) {
  if (st(Zn()) && st(e)) return [];
  const t = Object.prototype.hasOwnProperty.call(X, e) ? X[e].name : null;
  return Object.entries(X).filter(([n, r]) => n !== e && r.name !== t).flatMap(([, n]) => n.names ?? []);
}
const tr = [0, 3, 5, 1e4, 10002, 10050, Ee], lo = [...tr, Gn, ...At], co = [4, Yn, 1059], uo = [bt, Gn, Ee], mt = /^[0-9a-f]{64}$/u, Rt = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 65535, ht = (e) => [...new Set(e)];
function er(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, n = (l) => l === void 0 ? [] : Array.isArray(l) ? l : null, r = n(t.sign), s = n(t.appData), o = n(t.proofs), i = n(t.read), a = n(t.peers);
  if (!r || !s || !o || !i || !a || r.length > at.kinds || i.length > at.kinds || s.length > at.prefixes || o.length > at.origins || a.length > at.peers || !r.every(Rt) || !i.every(Rt) || r.some((l) => qn.includes(l)) || i.includes(to) || r.length === 0 && i.length === 0 && a.length === 0) return null;
  for (const l of s)
    if (typeof l != "string" || l.length === 0 || l.length > at.prefixChars || !Jn(l) || ce(l) !== l) return null;
  if ((r.includes(rt) || i.includes(rt)) !== s.length > 0) return null;
  const c = [];
  for (const l of o) {
    const u = w(l);
    if (!u || u !== l || !u.startsWith("https://")) return null;
    c.push(u);
  }
  if (c.length > 0 && !r.includes(bt) || !a.every((l) => typeof l == "string" && mt.test(l))) return null;
  const f = ce(t.name);
  return {
    ...f ? { name: f } : {},
    sign: ht(r).sort((l, u) => l - u),
    appData: ht(s),
    proofs: ht(c),
    read: ht(i).sort((l, u) => l - u),
    peers: ht(a)
  };
}
const ia = {
  /** Proofs, and the application's own data: what applications sign on timers. */
  quiet: { burst: 300, perMs: 6e4, hourly: 6e3 },
  public: { burst: 60, perMs: 6e4, hourly: 1200 },
  sensitive: { burst: 30, perMs: 6e4, hourly: 300 },
  read: { burst: 600, perMs: 6e4, hourly: 12e3 }
}, lt = {
  contentChars: 1e5,
  tags: 2500,
  /** Who someone follows (kind 3) is one note with a tag for each person: more are let through. */
  followTags: 2e4,
  tagItems: 16,
  tagChars: 1e3,
  clockSlackSec: 600
}, ue = (e) => e >= 3e4 && e < 4e4;
function aa(e) {
  return tr.includes(e) && e !== Ee || At.includes(e) ? "sensitive" : uo.includes(e) || ue(e) ? "quiet" : "public";
}
const Ve = "bitlogin:site", Kt = (e, t) => e.filter((n) => n[0] === t && typeof n[1] == "string").map((n) => n[1]);
function nr(e, t) {
  const n = Kt(t, "d");
  return n[0] === void 0 || n.some(Xn) ? !1 : e.appData.some((s) => Jn(s) && n.every((o) => o.startsWith(s)));
}
function fo(e, t, n) {
  const r = Kt(n, "u");
  return r.length === 0 ? !1 : r.every((s) => {
    const o = w(s);
    return o !== "" && (o === t || e.proofs.includes(o));
  });
}
function la(e, t, n, r) {
  const s = w(n);
  if (!s || !t || typeof t != "object") return null;
  const o = t;
  if (!Rt(o.kind) || qn.includes(o.kind) || !e.sign.includes(o.kind) || At.includes(o.kind) && !Ie(s).includes(o.kind) || typeof o.content != "string" || o.content.length > lt.contentChars || !Array.isArray(o.tags) || o.tags.length > (o.kind === 3 ? lt.followTags : lt.tags)) return null;
  const i = [];
  for (const l of o.tags) {
    if (!Array.isArray(l) || l.length === 0 || l.length > lt.tagItems || !l.every((u) => typeof u == "string" && u.length <= lt.tagChars)) return null;
    if (l[0] !== Ve) {
      if (l[0] === "nswp:world") {
        if (o.kind !== ro) continue;
        if (l.length !== 2 || w(l[1]) !== l[1] || i.some((u) => u[0] === "nswp:world")) return null;
      }
      i.push([...l]);
    }
  }
  if (o.kind === rt && !nr(e, i) || o.kind === rt && Kt(i, "d").some((l) => Qn(s).some((u) => l.startsWith(u))) || o.kind === 5 && i.some((l) => l[0] === "a" && no(l[1])) || o.kind === bt && !fo(e, s, i)) return null;
  if (o.kind === Yn) {
    if (i.length > 0) return null;
  } else
    i.push([Ve, s]);
  const a = Math.floor(r), c = typeof o.created_at == "number" && Number.isInteger(o.created_at) ? o.created_at : a, f = Math.abs(c - a) <= lt.clockSlackSec ? c : a;
  return { kind: o.kind, created_at: f, tags: i, content: o.content };
}
function ca(e, t, n) {
  return typeof n == "string" && mt.test(n) && (n === t || e.peers.includes(n));
}
function ua(e, t) {
  return typeof t == "string" && mt.test(t) && e.peers.includes(t);
}
function ho(e, t, n) {
  if (!Rt(n.kind) || !e.read.includes(n.kind) || typeof n.pubkey != "string" || !mt.test(n.pubkey) || !Array.isArray(n.tags)) return null;
  const r = n.tags.filter((o) => Array.isArray(o) && o.every((i) => typeof i == "string"));
  if (n.kind === rt && !nr(e, r)) return null;
  if (n.pubkey !== t) return n.pubkey;
  const s = Kt(r, "p")[0];
  return s !== void 0 && mt.test(s) ? s : t;
}
function fa(e, t, n) {
  const r = ho(e, t, n);
  return r ? n.pubkey === t && r !== t ? [r, t] : [r] : [];
}
const po = {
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
}, yo = {
  4: "read your private messages (older kind)",
  13: "read your private messages",
  1059: "read your private messages",
  1573: "read orders sent to you",
  7375: "read the money in your Cashu wallet",
  7376: "read what your Cashu wallet spent",
  1e4: "read who you have muted",
  3e4: "read your private lists"
}, Xe = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function da(e, t) {
  const n = [], r = [], s = [], o = (i, a) => {
    i.includes(a) || i.push(a);
  };
  e.sign.includes(bt) && o(n, `prove who you are to ${[Xe(t), ...e.proofs.map(Xe)].join(", ")}`);
  for (const i of e.sign) {
    if (i === bt) continue;
    if (i === rt) {
      o(n, `save its own data (${e.appData.join(", ")})`);
      continue;
    }
    const a = po[i];
    if (!a) {
      ue(i) ? o(n, `save its own kind of data (kind ${i})`) : s.push(i);
      continue;
    }
    o(lo.includes(i) ? r : n, a);
  }
  s.length > 0 && o(n, `sign kinds BitLogin has no words for: ${s.join(", ")}`);
  for (const i of e.read) {
    if (i === rt) {
      o(n, `read its own saved data (${e.appData.join(", ")})`);
      continue;
    }
    const a = yo[i];
    a ? o(co.includes(i) || i === 7375 ? r : n, a) : o(n, ue(i) ? `read its own kind of data (kind ${i})` : `read what is encrypted in kind ${i}`);
  }
  return e.peers.length > 0 && o(n, `exchange encrypted messages with ${e.peers.length === 1 ? "one service" : `${e.peers.length} services`} it names (${e.peers.map((i) => `${i.slice(0, 8)}…`).join(", ")})`), { ordinary: n, sensitive: r };
}
export {
  Eo as $,
  ei as A,
  gs as B,
  ps as C,
  Gs as D,
  Fn as E,
  jt as F,
  Mt as G,
  Wi as H,
  nt as I,
  xi as J,
  ta as K,
  vn as L,
  X as M,
  ko as N,
  Ot as O,
  Te as P,
  oa as Q,
  So as R,
  Q as S,
  it as T,
  be as U,
  sa as V,
  At as W,
  Ze as X,
  en as Y,
  tn as Z,
  _o as _,
  Sn as a,
  Ro as a$,
  vo as a0,
  wo as a1,
  Lo as a2,
  Vr as a3,
  ti as a4,
  Qo as a5,
  Zt as a6,
  us as a7,
  Ce as a8,
  Yi as a9,
  ni as aA,
  ys as aB,
  qo as aC,
  ke as aD,
  ee as aE,
  _r as aF,
  Go as aG,
  Gr as aH,
  zr as aI,
  Ho as aJ,
  ut as aK,
  Et as aL,
  xe as aM,
  H as aN,
  q as aO,
  Tr as aP,
  zo as aQ,
  Me as aR,
  K as aS,
  pt as aT,
  Ls as aU,
  nn as aV,
  Ao as aW,
  Io as aX,
  he as aY,
  No as aZ,
  Mo as a_,
  yt as aa,
  ia as ab,
  Fi as ac,
  Vi as ad,
  Xi as ae,
  si as af,
  oi as ag,
  Qi as ah,
  ri as ai,
  Xs as aj,
  yi as ak,
  Hi as al,
  la as am,
  Gi as an,
  zi as ao,
  aa as ap,
  qi as aq,
  Qs as ar,
  Zi as as,
  bs as at,
  Ji as au,
  Se as av,
  Bn as aw,
  ce as ax,
  Dt as ay,
  da as az,
  es as b,
  Ci as b$,
  Po as b0,
  gr as b1,
  Oo as b2,
  Co as b3,
  To as b4,
  mr as b5,
  br as b6,
  $o as b7,
  xo as b8,
  ln as b9,
  Is as bA,
  mi as bB,
  wi as bC,
  As as bD,
  ui as bE,
  ci as bF,
  Jo as bG,
  En as bH,
  Xo as bI,
  qt as bJ,
  jn as bK,
  Dn as bL,
  Ii as bM,
  Si as bN,
  St as bO,
  Ai as bP,
  ki as bQ,
  Do as bR,
  Fe as bS,
  ai as bT,
  Hn as bU,
  $i as bV,
  ea as bW,
  vi as bX,
  Ms as bY,
  Ds as bZ,
  ii as b_,
  Os as ba,
  Ni as bb,
  Qt as bc,
  $n as bd,
  ve as be,
  Zo as bf,
  wt as bg,
  cs as bh,
  Bo as bi,
  fa as bj,
  ua as bk,
  co as bl,
  ca as bm,
  Ki as bn,
  ji as bo,
  Di as bp,
  Ui as bq,
  Bi as br,
  J as bs,
  V as bt,
  Cn as bu,
  Pn as bv,
  te as bw,
  pi as bx,
  hi as by,
  gi as bz,
  Y as c,
  Pi as c0,
  Ri as c1,
  Ge as c2,
  re as c3,
  di as c4,
  bi as c5,
  fi as c6,
  li as c7,
  Ei as c8,
  _i as c9,
  Oi as ca,
  F as cb,
  Ti as cc,
  Li as cd,
  Mi as ce,
  Vo as cf,
  G as d,
  ye as e,
  gt as f,
  jo as g,
  U as h,
  Fo as i,
  Ar as j,
  me as k,
  Zr as l,
  Xr as m,
  Uo as n,
  Ko as o,
  kn as p,
  ra as q,
  ts as r,
  Ct as s,
  Yo as t,
  Wo as u,
  Qr as v,
  w,
  er as x,
  st as y,
  na as z
};
