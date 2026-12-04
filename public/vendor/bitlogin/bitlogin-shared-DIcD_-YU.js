import { f as ut, k as Wn, m as Fn, h as zn, u as De, r as Hn, n as Ut, o as Gn, p as Vn, a as Xn, q as Jn, e as Yn, v as z, b as qn, t as Zn, w as Qn, x as Wt } from "./bitlogin-shared-DlPbKeeD.js";
import { c as Ue } from "./bitlogin-shared-Dk94j-Nc.js";
const Ft = 32, zt = 2 ** 26, Zs = 100, Ht = (t) => t === 0 ? 1 : t * zt, Gt = (t) => (t + 1) * zt - 1;
function Vt(t) {
  return Number.isSafeInteger(t) && t >= 0 && t < Ft;
}
function Qs(t) {
  const e = t;
  return !e || !Vt(e.lane) || !Number.isSafeInteger(e.next) || e.next < Ht(e.lane) || e.next > Gt(e.lane) ? null : { lane: e.lane, next: e.next };
}
async function eo(t, e = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  const n = Array.from({ length: Ft }, (r, s) => s);
  for (; n.length; ) {
    const r = n.splice(Math.min(n.length - 1, Math.floor(e() * n.length)), 1)[0];
    if (!await t(r)) return r;
  }
  return null;
}
const to = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it. Your sats are kept on relays as before.", no = "If a crash left a long gap in a lane and BitLogin's record of the counter is gone from every relay too, restore can miss what came after the gap. Those sats are still at the mint, but this wallet can't find them.", ro = 2 ** 31 - 1 - 4096, so = 2 ** 31 - 2, oo = 17375, io = 7375, ao = 7376, ft = "sat", dt = {
  mints: 5,
  proofsPerToken: 500,
  tokens: 500,
  /**
   * How many proofs this wallet writes into one token record. Kept small so that a record is well under the
   * 64 KB an ordinary NIP-44 message may hold, and under what relays take: another NIP-60 wallet can read it.
   */
  proofsWritten: 100
}, It = /^[0-9a-f]+$/u, Xt = /^[0-9a-f]{64}$/u;
function ge(t) {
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
function er(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  return typeof e.id != "string" || e.id.length < 2 || e.id.length > 66 || !It.test(e.id) || typeof e.amount != "number" || !Number.isSafeInteger(e.amount) || e.amount <= 0 || typeof e.secret != "string" || e.secret.length === 0 || e.secret.length > 2048 || typeof e.C != "string" || e.C.length !== 66 || !It.test(e.C) ? null : { id: e.id, amount: e.amount, secret: e.secret, C: e.C };
}
function tr(t, e = dt.proofsPerToken) {
  if (!Array.isArray(t) || t.length > e) return null;
  const n = [], r = /* @__PURE__ */ new Set();
  for (const s of t) {
    const o = er(s);
    if (!o || r.has(o.secret)) return null;
    r.add(o.secret), n.push(o);
  }
  return n;
}
const lo = (t) => t.reduce((e, n) => e + n.amount, 0), Jt = "bitlogin-trial", Yt = "bitlogin-counter", qt = "bitlogin-keys";
function nr(...t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.flatMap((r) => r ?? [])) (!e.has(n.keysetId) || (n.at ?? 0) > (e.get(n.keysetId).at ?? 0)) && e.set(n.keysetId, { keysetId: n.keysetId, hash: n.hash, ...n.at ? { at: n.at } : {} });
  return [...e.values()].slice(0, 200);
}
function rr(...t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.flatMap((r) => r ?? [])) {
    const r = `${n.keysetId}:${n.lane}`;
    (e.get(r)?.next ?? 0) < n.next && e.set(r, { keysetId: n.keysetId, lane: n.lane, next: n.next });
  }
  return [...e.values()].slice(-200);
}
function co(...t) {
  let e = [];
  for (const n of t.flatMap((r) => r ?? [])) {
    const r = e.find((s) => s.mint === n.mint && s.keysetId === n.keysetId);
    (!r || r.at < n.at) && (e = Zt(e, n));
  }
  return e;
}
const We = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u;
function uo(t) {
  return JSON.stringify([
    ["privkey", t.privkey],
    ...t.mints.map((e) => ["mint", e]),
    ...(t.trials ?? []).map((e) => [Jt, e.mint, e.keysetId, e.outcome, String(e.at)]),
    ...(t.counters ?? []).map((e) => [Yt, e.keysetId, String(e.lane), String(e.next)]),
    ...(t.pins ?? []).map((e) => [qt, e.keysetId, e.hash, ...e.at ? [String(e.at)] : []])
  ]);
}
function sr(t) {
  const [, e, n, r, s] = t, o = ge(e), i = Number(s);
  return !o || typeof n != "string" || !We.test(n) || r !== "passed" && r !== "failed" || !Number.isSafeInteger(i) || i <= 0 ? null : { mint: o, keysetId: n, outcome: r, at: i };
}
function Zt(t, e) {
  return [...(t ?? []).filter((r) => !(r.mint === e.mint && r.keysetId === e.keysetId)), e].slice(-50);
}
function fo(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!Array.isArray(e)) return null;
  let n = "";
  const r = [];
  let s = [], o = [], i = [];
  for (const l of e)
    if (l[0] === qt && typeof l[1] == "string" && We.test(l[1]) && typeof l[2] == "string" && /^[0-9a-f]{64}$/u.test(l[2]) && (i = nr(i, [{ keysetId: l[1], hash: l[2], ...Number.isSafeInteger(Number(l[3])) && Number(l[3]) > 0 ? { at: Number(l[3]) } : {} }])), !(!Array.isArray(l) || typeof l[0] != "string")) {
      if (l[0] === "privkey" && typeof l[1] == "string" && Xt.test(l[1]) && (n ||= l[1]), l[0] === "mint" && ge(l[1]) && !r.includes(ge(l[1])) && r.length < dt.mints && r.push(ge(l[1])), l[0] === Yt) {
        const [, c, f, a] = l, u = { keysetId: c, lane: Number(f), next: Number(a) };
        typeof c == "string" && We.test(c) && Vt(u.lane) && Number.isSafeInteger(u.next) && u.next >= Ht(u.lane) && u.next <= Gt(u.lane) + 1 && (o = rr(o, [u]));
      }
      if (l[0] === Jt) {
        const c = sr(l);
        if (c) {
          const f = s.find((a) => a.mint === c.mint && a.keysetId === c.keysetId);
          (!f || f.at < c.at) && (s = Zt(s, c));
        }
      }
    }
  return n ? { privkey: n, mints: r, ...s.length ? { trials: s } : {}, ...o.length ? { counters: o } : {}, ...i.length ? { pins: i } : {} } : null;
}
function po(t) {
  return JSON.stringify({ mint: t.mint, unit: ft, proofs: t.proofs.map(({ id: e, amount: n, secret: r, C: s }) => ({ id: e, amount: n, secret: r, C: s })), ...t.del?.length ? { del: [...t.del] } : {} });
}
function ho(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const n = e, r = ge(n.mint), s = tr(n.proofs);
  if (!r || !s || n.unit !== void 0 && n.unit !== ft) return null;
  const o = Array.isArray(n.del) ? n.del.filter((i) => typeof i == "string" && Xt.test(i)).slice(0, 200) : [];
  return { mint: r, proofs: s, del: o };
}
function yo(t, e) {
  const n = new Set(t.flatMap((o) => o.del)), r = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...t].sort((i, l) => l.created_at - i.created_at || i.event.localeCompare(l.event))) {
    if (n.has(o.event) || e.has(o.event)) continue;
    const i = o.proofs.filter((l) => !r.has(l.secret));
    for (const l of i) r.add(l.secret);
    i.length && s.length < dt.tokens && s.push({ event: o.event, mint: o.mint, proofs: i });
  }
  return s;
}
function go(t) {
  const e = typeof t.vr == "string" ? Qt(t.vr) : "";
  return JSON.stringify([
    ["direction", t.direction],
    ["amount", String(t.amount)],
    ["unit", ft],
    ...e ? [["nswp:vr", e]] : [],
    ...(t.created ?? []).map((n) => ["e", n, "", "created"]),
    ...(t.destroyed ?? []).map((n) => ["e", n, "", "destroyed"])
  ]);
}
const G = (t) => {
  if (typeof t != "string") return "";
  const e = t.trim().toLowerCase().replace(/^lightning:/u, "");
  return e.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(e) ? e : "";
};
function Qt(t) {
  try {
    const e = new URL(t);
    return e.protocol === "https:" && e.origin === t ? e.origin : "";
  } catch {
    return "";
  }
}
function bo(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!Array.isArray(e)) return null;
  const n = (i) => e.find((l) => Array.isArray(l) && l[0] === i && typeof l[1] == "string")?.[1], r = n("direction"), s = Number(n("amount"));
  if (r !== "in" && r !== "out" || !Number.isSafeInteger(s) || s <= 0) return null;
  const o = Qt(n("nswp:vr") ?? "");
  return { direction: r, amount: s, ...o ? { vr: o } : {} };
}
class oe extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "TipError";
  }
}
const Et = { min: 1, max: 1e6 }, W = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= Et.min && t <= Et.max ? t : 0, Nt = { default: 1e3, steps: [1e3, 1e4, 1e5, 0] }, mo = (t) => Nt.steps.includes(t) ? t : Nt.default, wo = (t, e) => e !== 0 && t > e;
function or(t) {
  if (typeof t != "string") return null;
  const e = t.trim().toLowerCase(), n = e.lastIndexOf("1");
  if (n < 4) return null;
  const r = /^ln(?:bcrt|tbs|bc|tb)([1-9][0-9]{0,11})([munp]?)$/u.exec(e.slice(0, n));
  if (!r) return null;
  const s = { "": 100000000000n, m: 100000000n, u: 100000n, n: 100n }, o = r[2] === "p" ? BigInt(r[1]) % 10n === 0n ? BigInt(r[1]) / 10n : -1n : BigInt(r[1]) * s[r[2]];
  if (o <= 0n || o % 1000n !== 0n) return null;
  const i = o / 1000n;
  return i <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(i) : null;
}
const pt = /^(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/u, ir = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/u;
function ht(t, e = {}) {
  if (typeof t != "string" || t.length > 200) return "";
  const n = t.trim().toLowerCase(), r = n.lastIndexOf("@");
  if (r < 1) return "";
  const s = n.slice(0, r), o = n.slice(r + 1);
  return /^[a-z0-9._+-]{1,64}$/u.test(s) && (ir.test(o) || e.local && pt.test(o)) ? n : "";
}
function Ao(t, e = {}) {
  try {
    const n = typeof t == "string" ? JSON.parse(t) : null;
    return n && typeof n == "object" ? ht(n.lud16, e) : "";
  } catch {
    return "";
  }
}
const ar = 8e3;
async function Fe(t, e) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), ar);
  try {
    const s = await t(e, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json" }, signal: n.signal });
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
const en = (t, e) => {
  try {
    const n = new URL(String(t));
    return typeof t != "string" || t.length > 2e3 || n.username || n.password ? null : n.protocol === "https:" || e && n.protocol === "http:" && pt.test(n.host) ? n : null;
  } catch {
    return null;
  }
};
async function vo(t, e = {}) {
  const n = en(t, e.local === !0);
  if (!n || n.origin !== t) return { tip: "", publishers: [], share: "" };
  const r = await Fe(e.fetch ?? ((o, i) => fetch(o, i)), `${n.origin}/.well-known/nswp.json`), s = r?.publishers && typeof r.publishers == "object" && !Array.isArray(r.publishers) ? Object.keys(r.publishers) : [];
  return { tip: ht(r?.tip, e), publishers: s.filter((o) => /^[0-9a-f]{64}$/u.test(o)).slice(0, 16), share: typeof r?.share == "string" && /^[0-9a-f]{64}$/u.test(r.share) ? r.share : "" };
}
async function So(t, e, n = {}) {
  const r = n.local === !0, s = ht(t, { local: r }), o = W(e);
  if (!s || !o) throw new oe("no-address", "That is not a lightning address and an amount.");
  const i = n.fetch ?? ((se, F) => fetch(se, F)), [l, c] = [s.slice(0, s.lastIndexOf("@")), s.slice(s.lastIndexOf("@") + 1)], f = r && pt.test(c) ? "http" : "https", a = await Fe(i, `${f}://${c}/.well-known/lnurlp/${encodeURIComponent(l)}`);
  if (!a) throw new oe("unreachable", "That lightning address didn't answer. Nothing was spent.");
  const u = en(a.callback, r);
  if (a.tag !== "payRequest" || !u) throw new oe("unreachable", "That lightning address didn't answer as one. Nothing was spent.");
  const d = o * 1e3, [h, g] = [Number(a.minSendable), Number(a.maxSendable)];
  if (!(Number.isFinite(h) && Number.isFinite(g) && h <= d && d <= g))
    throw new oe("refused-amount", "That lightning address doesn't take a payment of this size. Nothing was spent.");
  u.searchParams.set("amount", String(d));
  const p = typeof a.commentAllowed == "number" && Number.isSafeInteger(a.commentAllowed) ? Math.min(a.commentAllowed, 280) : 0, m = p >= 8 ? ze(n.note).slice(0, p) : "";
  m && u.searchParams.set("comment", m);
  const b = await Fe(i, u.href), A = typeof b?.pr == "string" ? b.pr.trim().toLowerCase() : "";
  if (!A || A.length > 2e3 || !/^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(A)) throw new oe("unreachable", "That lightning address gave no invoice. Nothing was spent.");
  if (or(A) !== o) throw new oe("wrong-invoice", "That lightning address answered with an invoice for a different amount. Nothing was spent.");
  return { invoice: A, note: m };
}
function ze(t) {
  return typeof t == "string" ? Array.from(t.normalize("NFC")).filter((e) => {
    const n = e.codePointAt(0);
    return n >= 32 && n !== 127 && !(n >= 8203 && n <= 8207) && !(n >= 8234 && n <= 8238) && !(n >= 8294 && n <= 8297);
  }).join("").trim().slice(0, 280) : "";
}
function ko(t, e) {
  let n = "";
  try {
    n = new URL(e).host;
  } catch {
    n = "";
  }
  const r = ze(t).slice(0, 60);
  return ze(`${r ? `A tip from ${r}` : "A tip"}${n ? `, in ${n}` : ""}`);
}
function lr(t) {
  const e = t.split(".");
  if (e.length !== 4 || e.some((r) => !/^\d{1,3}$/u.test(r)))
    return !1;
  const n = e.map(Number);
  return n.every((r) => r >= 0 && r <= 255) && n[0] === 127;
}
function cr(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return !1;
  }
  return e.username || e.password || e.hash ? !1 : e.protocol === "wss:" ? !0 : e.protocol !== "ws:" ? !1 : e.hostname === "localhost" || e.hostname === "[::1]" || lr(e.hostname);
}
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function ur(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in t && t.BYTES_PER_ELEMENT === 1;
}
function Lt(t) {
  if (typeof t != "boolean")
    throw new TypeError(`boolean expected, not ${t}`);
}
function Ke(t) {
  if (typeof t != "number")
    throw new TypeError("number expected, got " + typeof t);
  if (!Number.isSafeInteger(t) || t < 0)
    throw new RangeError("positive integer expected, got " + t);
}
function B(t, e, n = "") {
  const r = ur(t), s = t?.length, o = e !== void 0;
  if (!r || o && s !== e) {
    const i = n && `"${n}" `, l = o ? ` of length ${e}` : "", c = r ? `length=${s}` : `type=${typeof t}`, f = i + "expected Uint8Array" + l + ", got " + c;
    throw r ? new RangeError(f) : new TypeError(f);
  }
  return t;
}
function H(t) {
  return new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4));
}
function Ot(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
const ce = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, fr = (t) => t << 24 & 4278190080 | t << 8 & 16711680 | t >>> 8 & 65280 | t >>> 24 & 255, dr = (t) => {
  for (let e = 0; e < t.length; e++)
    t[e] = fr(t[e]);
  return t;
}, J = ce ? (t) => t : dr;
function pr(t, e) {
  return !t.byteLength || !e.byteLength ? !1 : t.buffer === e.buffer && // best we can do, may fail with an obscure Proxy
  t.byteOffset < e.byteOffset + e.byteLength && // a starts before b end
  e.byteOffset < t.byteOffset + t.byteLength;
}
function _o(t, e) {
  if (pr(t, e) && t.byteOffset < e.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
function hr(t, e) {
  if (e == null || typeof e != "object")
    throw new Error("options must be defined");
  return Object.assign(t, e);
}
const Io = /* @__NO_SIDE_EFFECTS__ */ (t, e) => {
  function n(r, ...s) {
    if (B(r, void 0, "key"), t.nonceLength !== void 0) {
      const a = s[0];
      B(a, t.varSizeNonce ? void 0 : t.nonceLength, "nonce");
    }
    const o = t.tagLength;
    o && s[1] !== void 0 && B(s[1], void 0, "AAD");
    const i = e(r, ...s), l = (a, u) => {
      if (u !== void 0) {
        if (a !== 2)
          throw new Error("cipher output not supported");
        B(u, void 0, "output");
      }
    };
    let c = !1;
    return {
      encrypt(a, u) {
        if (c)
          throw new Error("cannot encrypt() twice with same key + nonce");
        return c = !0, B(a), l(i.encrypt.length, u), i.encrypt(a, u);
      },
      decrypt(a, u) {
        if (B(a), o && a.length < o)
          throw new Error('"ciphertext" expected length bigger than tagLength=' + o);
        return l(i.decrypt.length, u), i.decrypt(a, u);
      }
    };
  }
  return Object.assign(n, t), n;
};
function yr(t, e, n = !0) {
  if (e === void 0)
    return new Uint8Array(t);
  if (B(e, void 0, "output"), e.length !== t)
    throw new Error('"output" expected Uint8Array of length ' + t + ", got: " + e.length);
  if (n && !Ie(e))
    throw new Error("invalid output, must be aligned");
  return e;
}
function Ie(t) {
  return t.byteOffset % 4 === 0;
}
function Tt(t) {
  return Uint8Array.from(B(t));
}
const tn = (t) => Uint8Array.from(t.split(""), (e) => e.charCodeAt(0)), gr = J(H(tn("expand 16-byte k"))), br = J(H(tn("expand 32-byte k")));
function y(t, e) {
  return t << e | t >>> 32 - e;
}
const de = 64, mr = 16, He = 2 ** 32 - 1, Mt = /* @__PURE__ */ Uint32Array.of();
function wr(t, e, n, r, s, o, i, l) {
  const c = s.length, f = new Uint8Array(de), a = H(f), u = ce && Ie(s) && Ie(o), d = u ? H(s) : Mt, h = u ? H(o) : Mt;
  if (!ce) {
    for (let g = 0; g < c; i++) {
      if (t(e, n, r, a, i, l), J(a), i >= He)
        throw new Error("arx: counter overflow");
      const p = Math.min(de, c - g);
      for (let m = 0, b; m < p; m++)
        b = g + m, o[b] = s[b] ^ f[m];
      g += p;
    }
    return;
  }
  for (let g = 0; g < c; i++) {
    if (t(e, n, r, a, i, l), i >= He)
      throw new Error("arx: counter overflow");
    const p = Math.min(de, c - g);
    if (u && p === de) {
      const m = g / 4;
      if (g % 4 !== 0)
        throw new Error("arx: invalid block position");
      for (let b = 0, A; b < mr; b++)
        A = m + b, h[A] = d[A] ^ a[b];
      g += de;
      continue;
    }
    for (let m = 0, b; m < p; m++)
      b = g + m, o[b] = s[b] ^ f[m];
    g += p;
  }
}
function Ar(t, e) {
  const { allowShortKeys: n, extendNonceFn: r, counterLength: s, counterRight: o, rounds: i } = hr({ allowShortKeys: !1, counterLength: 8, counterRight: !1, rounds: 20 }, e);
  if (typeof t != "function")
    throw new Error("core must be a function");
  return Ke(s), Ke(i), Lt(o), Lt(n), (l, c, f, a, u = 0) => {
    B(l, void 0, "key"), B(c, void 0, "nonce"), B(f, void 0, "data");
    const d = f.length;
    if (a = yr(d, a, !1), Ke(u), u < 0 || u >= He)
      throw new Error("arx: counter overflow");
    const h = [];
    let g = l.length, p, m;
    if (g === 32)
      h.push(p = Tt(l)), m = br;
    else if (g === 16 && n)
      p = new Uint8Array(32), p.set(l), p.set(l, 16), m = gr, h.push(p);
    else
      throw B(l, 32, "arx key"), new Error("invalid key size");
    (!ce || !Ie(c)) && h.push(c = Tt(c));
    let b = H(p);
    if (r) {
      if (c.length !== 24)
        throw new Error("arx: extended nonce must be 24 bytes");
      const F = c.subarray(0, 16);
      if (ce)
        r(m, b, H(F), b);
      else {
        const fe = J(Uint32Array.from(m));
        r(fe, b, H(F), b), Ot(fe), J(b);
      }
      c = c.subarray(16);
    } else ce || J(b);
    const A = 16 - s;
    if (A !== c.length)
      throw new Error(`arx: nonce must be ${A} or 16 bytes`);
    if (A !== 12) {
      const F = new Uint8Array(12);
      F.set(c, o ? 0 : 12 - c.length), c = F, h.push(c);
    }
    const se = J(H(c));
    try {
      return wr(t, m, b, se, f, a, u, i), a;
    } finally {
      Ot(...h);
    }
  };
}
function vr(t, e, n, r, s, o = 20) {
  let i = t[0], l = t[1], c = t[2], f = t[3], a = e[0], u = e[1], d = e[2], h = e[3], g = e[4], p = e[5], m = e[6], b = e[7], A = s, se = n[0], F = n[1], fe = n[2], k = i, _ = l, I = c, E = f, N = a, L = u, O = d, T = h, M = g, x = p, $ = m, R = b, D = A, P = se, C = F, j = fe;
  for (let _t = 0; _t < o; _t += 2)
    k = k + N | 0, D = y(D ^ k, 16), M = M + D | 0, N = y(N ^ M, 12), k = k + N | 0, D = y(D ^ k, 8), M = M + D | 0, N = y(N ^ M, 7), _ = _ + L | 0, P = y(P ^ _, 16), x = x + P | 0, L = y(L ^ x, 12), _ = _ + L | 0, P = y(P ^ _, 8), x = x + P | 0, L = y(L ^ x, 7), I = I + O | 0, C = y(C ^ I, 16), $ = $ + C | 0, O = y(O ^ $, 12), I = I + O | 0, C = y(C ^ I, 8), $ = $ + C | 0, O = y(O ^ $, 7), E = E + T | 0, j = y(j ^ E, 16), R = R + j | 0, T = y(T ^ R, 12), E = E + T | 0, j = y(j ^ E, 8), R = R + j | 0, T = y(T ^ R, 7), k = k + L | 0, j = y(j ^ k, 16), $ = $ + j | 0, L = y(L ^ $, 12), k = k + L | 0, j = y(j ^ k, 8), $ = $ + j | 0, L = y(L ^ $, 7), _ = _ + O | 0, D = y(D ^ _, 16), R = R + D | 0, O = y(O ^ R, 12), _ = _ + O | 0, D = y(D ^ _, 8), R = R + D | 0, O = y(O ^ R, 7), I = I + T | 0, P = y(P ^ I, 16), M = M + P | 0, T = y(T ^ M, 12), I = I + T | 0, P = y(P ^ I, 8), M = M + P | 0, T = y(T ^ M, 7), E = E + N | 0, C = y(C ^ E, 16), x = x + C | 0, N = y(N ^ x, 12), E = E + N | 0, C = y(C ^ E, 8), x = x + C | 0, N = y(N ^ x, 7);
  let v = 0;
  r[v++] = i + k | 0, r[v++] = l + _ | 0, r[v++] = c + I | 0, r[v++] = f + E | 0, r[v++] = a + N | 0, r[v++] = u + L | 0, r[v++] = d + O | 0, r[v++] = h + T | 0, r[v++] = g + M | 0, r[v++] = p + x | 0, r[v++] = m + $ | 0, r[v++] = b + R | 0, r[v++] = A + D | 0, r[v++] = se + P | 0, r[v++] = F + C | 0, r[v++] = fe + j | 0;
}
const nn = /* @__PURE__ */ Ar(vr, {
  counterRight: !1,
  counterLength: 4,
  allowShortKeys: !1
}), rn = 2, Ge = 1, sn = 65536, Sr = 4294967295, kr = 132, _r = 99, Ve = 1024 * 1024;
function Eo(t, e) {
  const n = ut(new Uint8Array([2]), Wn(e)), s = Fn.getSharedSecret(t, n, !0).slice(1, 33);
  return zn(De("nip44-v2"), s);
}
function on(t, e) {
  if (t.length !== 32)
    throw new Error("NIP-44 conversation key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const n = Xn(t, e, 76);
  return {
    chachaKey: n.slice(0, 32),
    chachaNonce: n.slice(32, 44),
    hmacKey: n.slice(44, 76)
  };
}
function yt(t) {
  if (t <= 32)
    return 32;
  const e = 2 ** Math.floor(Math.log2(t - 1) + 1), n = e <= 256 ? 32 : e / 8;
  return n * (Math.floor((t - 1) / n) + 1);
}
const an = 39 + yt(Ve) + 32, Ir = Math.ceil(an / 3) * 4;
function Er(t) {
  if (t < sn) {
    const n = new Uint8Array(2);
    return new DataView(n.buffer).setUint16(0, t, !1), n;
  }
  const e = new Uint8Array(6);
  return new DataView(e.buffer).setUint32(2, t, !1), e;
}
function Nr(t) {
  const e = t.length;
  if (e < Ge || e > Ve)
    throw new Error(`NIP-44 plaintext length must be between ${Ge} and ${Ve} bytes on this platform.`);
  const n = Er(e), r = yt(e), s = new Uint8Array(n.length + r);
  return s.set(n, 0), s.set(t, n.length), s;
}
function Lr(t) {
  const e = new DataView(t.buffer, t.byteOffset, t.byteLength), n = e.getUint16(0, !1);
  let r, s;
  if (n === 0) {
    if (r = e.getUint32(2, !1), s = 6, r < sn)
      throw new Error("NIP-44 payload has inconsistent padding.");
  } else
    r = n, s = 2;
  if (r < Ge || r > Sr || t.length !== s + yt(r))
    throw new Error("NIP-44 payload has inconsistent padding.");
  return t.slice(s, s + r);
}
function ln(t, e, n) {
  return Jn(Yn, t, ut(e, n));
}
function Or(t, e) {
  return Tr(t, e, Hn(32));
}
function Tr(t, e, n) {
  if (n.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const { chachaKey: r, chachaNonce: s, hmacKey: o } = on(t, n), i = Nr(De(e)), l = nn(r, s, i), c = ln(o, n, l);
  return Ut.encode(ut(new Uint8Array([rn]), n, l, c));
}
function Mr(t, e) {
  if (e.startsWith("#"))
    throw new Error("Unsupported NIP-44 non-base64 encoding.");
  if (e.length < kr || e.length > Ir)
    throw new Error("NIP-44 payload size is outside this platform's supported range.");
  const n = Ut.decode(e);
  if (n.length < _r || n.length > an)
    throw new Error("NIP-44 decoded payload size is outside this platform's supported range.");
  if (n[0] !== rn)
    throw new Error(`Unsupported NIP-44 version: ${n[0]}`);
  const r = n.slice(1, 33);
  if (r.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const s = n.slice(n.length - 32), o = n.slice(33, n.length - 32), { chachaKey: i, chachaNonce: l, hmacKey: c } = on(t, r), f = ln(c, r, o);
  if (!Gn(s, f))
    throw new Error("NIP-44 MAC verification failed: payload is corrupted, tampered, or uses the wrong key.");
  const a = nn(i, l, o);
  return Vn(Lr(a));
}
const Ee = /^[0-9a-f]{64}$/u, xr = "nswp:share", Xe = "client", q = { most: 4, whole: 1e4, least: 10, label: 32 };
function $r(t) {
  if (typeof t != "string") return "";
  const e = t.trim();
  if (!e || e.length > q.label) return "";
  for (const n of e) {
    const r = n.codePointAt(0);
    if (r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279) return "";
  }
  return e;
}
function Rr(t, e) {
  const n = (o) => ({ ok: !1, why: o });
  if (!Array.isArray(t)) return n("not-a-share");
  const r = t.filter((o) => Array.isArray(o) && o[0] === xr);
  if (r.length === 0) return { ok: !0, shares: [] };
  if (typeof e != "string" || !Ee.test(e)) return n("no-seller");
  if (r.length > q.most) return n("too-many");
  const s = [];
  for (const o of r) {
    const [, i, l, c] = o;
    if (o.length < 3 || o.length > 4 || typeof i != "string" || i !== Xe && !Ee.test(i) || typeof l != "string" || !/^[1-9][0-9]{0,4}$/u.test(l) || Number(l) > q.whole) return n("not-a-share");
    const f = c === void 0 ? i === Xe ? "client" : i === e ? "seller" : "share" : $r(c);
    if (!f) return n("not-a-share");
    if (s.some((a) => a.to === i)) return n("twice");
    s.push({ to: i, parts: Number(l), label: f });
  }
  return s.some((o) => o.to === e) ? s.reduce((o, i) => o + i.parts, 0) !== q.whole ? n("not-whole") : { ok: !0, shares: s } : n("no-seller");
}
function No(t, e, n, r = {}) {
  const s = (a) => ({ ok: !1, why: a }), o = r.charge ?? 0;
  if (typeof t != "number" || !Number.isSafeInteger(t) || t < 1 || !Number.isSafeInteger(t * q.whole) || !Number.isSafeInteger(o) || o < 0) return s("not-a-price");
  if (typeof n != "string" || !Ee.test(n) || e.length > 0 && !e.some((a) => a.to === n)) return s("no-seller");
  const i = typeof r.client == "string" && Ee.test(r.client) && r.client !== n ? r.client : null, l = /* @__PURE__ */ new Map();
  for (const a of e) {
    if (a.to === n) continue;
    const u = a.to === Xe ? i : a.to;
    if (!u) continue;
    const d = Math.floor(t * a.parts / q.whole), h = l.get(u);
    l.set(u, h ? { sats: h.sats + d, label: h.label } : { sats: d, label: a.label });
  }
  const c = [...l.values()].reduce((a, u) => a + u.sats, 0), f = [...l].map(([a, u]) => ({ to: a, sats: u.sats, label: u.label, seller: !1 }));
  return f.sort((a, u) => a.sats - u.sats || (a.to < u.to ? -1 : 1)), f.push({ to: n, sats: t - c - o, label: e.find((a) => a.to === n)?.label ?? "seller", seller: !0 }), f.some((a) => a.sats < q.least) ? s("too-small") : { ok: !0, parts: f };
}
const Je = /^[0-9a-f]{64}$/u, cn = 30078, un = 30078, Dr = "bitunlock:entitlement:v1:", fn = "seller-unlock-service-v1", gt = [{ endpoint: "https://api.bitunlock.network", pubkey: "66be61cf5b8d286391f7b1a72ffa7c799ec2dc49eff0830c40df1cc964e6787d" }], Pr = /^(?:localhost|127(?:\.[0-9]{1,3}){3}|10(?:\.[0-9]{1,3}){3}|192\.168(?:\.[0-9]{1,3}){2}|172\.(?:1[6-9]|2[0-9]|3[01])(?:\.[0-9]{1,3}){2})$/u;
function Cr(t) {
  if (typeof t != "string" || t.length > 300) return null;
  const [e, n] = t.split("|");
  try {
    const r = new URL(e ?? "");
    return r.protocol !== "http:" && r.protocol !== "https:" || !Pr.test(r.hostname) || r.origin !== e ? null : n && Je.test(n) ? { endpoint: r.origin, pubkey: n } : null;
  } catch {
    return null;
  }
}
function Z(t) {
  return typeof t == "string" && /^30078:[0-9a-f]{64}:[^:\r\n][^\r\n]{0,255}$/u.test(t) ? t : "";
}
const Pe = (t) => t.slice(6, 70), dn = 500, jr = (t) => t.nswp && t.priceSats < dn, U = (t, e) => {
  const n = t.tags.find((r) => r[0] === e);
  return typeof n?.[1] == "string" ? n[1] : "";
}, xt = (t, e) => typeof t == "string" ? Array.from(t.normalize("NFC")).filter((n) => {
  const r = n.codePointAt(0);
  return r >= 32 && r !== 127 && !(r >= 8203 && r <= 8207) && !(r >= 8234 && r <= 8238) && !(r >= 8294 && r <= 8297);
}).join("").trim().slice(0, e) : "";
function Kr(t, e, n = gt) {
  const r = Z(e), s = t;
  if (!r || !s || typeof s != "object" || !Array.isArray(s.tags) || !z(s) || s.kind !== cn || s.pubkey !== Pe(r) || `30078:${s.pubkey}:${U(s, "d")}` !== r || U(s, "status") !== "active" || U(s, "br:delivery") !== fn) return null;
  const o = s.tags.find((a) => a[0] === "price"), i = o && o[2] === "SAT" && /^[1-9][0-9]{0,11}$/u.test(o[1] ?? "") ? Number(o[1]) : 0, l = n.find((a) => a.endpoint === U(s, "br:unlock-service") && a.pubkey === U(s, "br:unlock-service-pubkey"));
  if (!i || !l) return null;
  let c = {};
  try {
    const a = JSON.parse(s.content || "{}");
    a && typeof a == "object" && (c = a);
  } catch {
    c = {};
  }
  const f = U(s, "nswp:term");
  return {
    coordinate: r,
    seller: s.pubkey,
    title: xt(U(s, "title") || c.title || c.name, 80) || xt(U(s, "d"), 80),
    priceSats: i,
    service: { ...l },
    for: /^3730[0-9]:[0-9a-f]{64}:[^\s]{1,200}$/u.test(U(s, "nswp:for")) ? U(s, "nswp:for") : "",
    termSeconds: /^[1-9][0-9]{0,9}$/u.test(f) ? Number(f) : 0,
    nswp: s.tags.some((a) => typeof a[0] == "string" && a[0].startsWith("nswp:")),
    shared: s.tags.some((a) => a[0] === "nswp:share"),
    shares: ((a) => a.ok ? a.shares : null)(Rr(s.tags, s.pubkey))
  };
}
function pn(t, e = gt) {
  const n = t;
  if (!n || typeof n != "object" || !Array.isArray(n.tags) || typeof n.content != "string" || n.content.length > 8e3 || n.kind !== un || !e.some((d) => d.pubkey === n.pubkey) || !z(n)) return null;
  let r;
  try {
    r = JSON.parse(n.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.schemaVersion !== 1 || r.protocolVersion !== fn || r.status !== "active") return null;
  const s = (d) => typeof d == "string" && d.length > 0 && d.length <= 200 ? d : "", o = Z(r.productCoordinate), [i, l, c, f] = [s(r.buyerPubkey), s(r.sellerPubkey), s(r.orderId), s(r.fulfillmentId)], a = typeof r.issuedAt == "number" && Number.isSafeInteger(r.issuedAt) && r.issuedAt > 0 ? r.issuedAt : 0;
  if (!o || !Je.test(i) || !Je.test(l) || l !== Pe(o) || !c || !f || !a || U(n, "d") !== Dr + f) return null;
  let u = 0;
  if (r.accessPolicy !== "perpetual-v1") {
    const d = r.accessPolicy;
    if (!d || typeof d != "object" || d.kind !== "term-v1" || typeof d.expiresAt != "number" || !Number.isSafeInteger(d.expiresAt) || d.expiresAt <= a) return null;
    u = d.expiresAt;
  }
  return { event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((d) => [...d]), content: n.content, sig: n.sig }, listing: o, seller: l, buyer: i, order: c, fulfillment: f, issuedAt: a, expiresAt: u, service: n.pubkey };
}
function hn(t, e) {
  return !!t && t.buyer === e.buyer && t.listing === e.listing && (t.expiresAt === 0 || e.now < t.expiresAt);
}
function Br(t, e) {
  const n = t.filter((r) => hn(r, e));
  return n.sort((r, s) => r.expiresAt === 0 ? -1 : s.expiresAt === 0 ? 1 : s.expiresAt - r.expiresAt), n[0] ?? null;
}
function Ur(t, e, n) {
  return e.publishers.includes(Pe(t)) || !!n && n === e.site;
}
const Lo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LEAST_PRICE_SATS: dn,
  LISTING_KIND: cn,
  RECEIPT_KIND: un,
  UNLOCK_SERVICES: gt,
  belongsTo: Ur,
  bestReceipt: Br,
  cleanCoordinate: Z,
  localService: Cr,
  readListing: Kr,
  readReceipt: pn,
  receiptGood: hn,
  sellerOf: Pe,
  underFloor: jr
}, Symbol.toStringTag, { value: "Module" })), yn = 37304, Ye = {
  /** The most a save may hold, in bytes of UTF-8. It has to fit in one note that any relay will take. */
  dataBytes: 32768,
  /** No more saves than this for one world in `perMs`, and in an hour. Counted apart from notes and passes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** A save handed over to be opened is not read past this many characters of content. */
  contentChars: 7e4
}, Wr = /^[a-z0-9][a-z0-9-]{0,31}$/u, Fr = /^[0-9a-f]{64}$/u, zr = "Something a world keeps for its visitor. Only they can read it.";
function Y(t) {
  return typeof t == "string" && Wr.test(t) ? t : "";
}
function bt(t) {
  return typeof t == "string" && t.length <= Ye.dataBytes && De(t).length <= Ye.dataBytes;
}
function gn(t, e, n) {
  const r = w(e), s = Y(n);
  return !r || !s ? "" : qn(Zn(t, De(`nswp-save
${r}
${s}`)));
}
function Oo(t) {
  const e = w(t.world), n = Y(t.slot), r = gn(t.conversationKey, e, n);
  if (!r || !bt(t.data)) return null;
  const s = JSON.stringify({ v: 1, world: e, slot: n, data: t.data });
  return {
    kind: yn,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", r],
      ["alt", zr]
    ],
    content: Or(t.conversationKey, s)
  };
}
function To(t, e) {
  const n = w(e.world);
  if (!n || !t || typeof t != "object" || !Fr.test(e.pubkey)) return null;
  const r = t;
  if (r.kind !== yn || r.pubkey !== e.pubkey || typeof r.content != "string" || r.content.length > Ye.contentChars || !Array.isArray(r.tags)) return null;
  let s;
  try {
    s = JSON.parse(Mr(e.conversationKey, r.content));
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.v !== 1 || s.world !== n) return null;
  const o = Y(s.slot);
  if (!o || !bt(s.data)) return null;
  const i = r.tags.find((l) => Array.isArray(l) && l[0] === "d");
  return !i || i[1] !== gn(e.conversationKey, n, o) ? null : { slot: o, data: s.data, at: typeof r.created_at == "number" && Number.isInteger(r.created_at) ? r.created_at : 0 };
}
const mt = 30078, bn = "nswp", Q = { read: 2e3, write: 500, ahead: 600, root: 4 }, Hr = /^[0-9a-f]{64}$/u, Gr = /^[0-9a-f]{128}$/u, Vr = /^[a-z0-9][a-z0-9._-]{0,63}$/u, Xr = /^([^:]*):governance:([^:]*):v([^:]*):([\s\S]*)$/u, ee = (t) => typeof t == "string" && Hr.test(t);
function we(t) {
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
const Jr = (t, e) => `${bn}:governance:${t}:v1:${e}`, mn = (t) => {
  const e = t;
  return !!e && typeof e == "object" && ee(e.id) && ee(e.pubkey) && typeof e.sig == "string" && Gr.test(e.sig) && Number.isInteger(e.kind) && Number.isInteger(e.created_at) && typeof e.content == "string" && Array.isArray(e.tags) && e.tags.every((n) => Array.isArray(n) && n.every((r) => typeof r == "string"));
}, wn = (t) => {
  const e = Array.isArray(t) ? t : [t];
  return e.length >= 1 && e.length <= Q.root && e.every(ee) ? [...new Set(e)] : null;
}, An = (t) => {
  try {
    return z({ ...t, tags: t.tags.map((e) => [...e]) });
  } catch {
    return !1;
  }
};
function qe(t, e = {}) {
  const n = (p) => ({ ok: !1, reason: p }), r = e.now ?? Math.floor(Date.now() / 1e3);
  if (!mn(t)) return n("not_an_event");
  const s = t;
  if (s.kind !== mt) return n("wrong_kind");
  const o = s.tags.filter((p) => p[0] === "d"), i = o.length === 1 ? Xr.exec(o[0][1] ?? "") : null;
  if (!i || !Vr.test(i[1]) || !/^[0-9]+$/u.test(i[3])) return n("bad_d");
  const [, , l, c, f] = i;
  if (c !== "1") return n("unsupported_version");
  if (l !== "user-allow" && l !== "user-deny") return n("unsupported_scope");
  if (!we(f)) return n("bad_subject");
  const a = (p, m) => {
    const b = s.tags.filter((A) => A[0] === p);
    return b.length === 1 && b[0][1] === m;
  };
  if (!a("v", c) || !a("scope", l) || !a("subject", f)) return n("tag_mismatch");
  const u = e.root === void 0 ? [f.slice(f.indexOf(":") + 1, f.indexOf(":") + 65)] : wn(e.root);
  if (!u || !u.includes(s.pubkey)) return n("wrong_signer");
  if (s.content !== "") return n("content_not_empty");
  const d = s.tags.filter((p) => p[0] === "p");
  if (d.length > Q.read) return n("too_many_entries");
  if (s.created_at > r + Q.ahead) return n("from_the_future");
  if (!An(s)) return n("bad_signature");
  const h = [];
  let g = 0;
  for (const p of d)
    ee(p[1]) ? h.includes(p[1]) || h.push(p[1]) : g++;
  return h.sort(), { ok: !0, scope: l, subject: f, signer: s.pubkey, entries: h, skipped: g };
}
function Mo(t, e) {
  const n = e.now ?? Math.floor(Date.now() / 1e3), r = `${e.namespace ?? bn}:governance:${e.scope}:v1:${e.subject}`, s = e.root === void 0 ? we(e.subject) ? [e.subject.split(":")[1]] : null : wn(e.root);
  if (!s) return { ok: !1, reason: "wrong_signer", futureDated: [] };
  const o = [], i = [], l = /* @__PURE__ */ new Set();
  for (const c of t) {
    if (!mn(c) || c.kind !== mt || !s.includes(c.pubkey) || l.has(c.id)) continue;
    const f = c.tags.filter((a) => a[0] === "d");
    f.length !== 1 || f[0][1] !== r || !An(c) || (l.add(c.id), c.created_at > n + Q.ahead ? i.push(c.id) : o.push(c));
  }
  return o.length ? (o.sort((c, f) => f.created_at - c.created_at || (c.id < f.id ? -1 : 1)), { ...qe(o[0], { root: s, now: n }), futureDated: i }) : { ok: !1, reason: "not_found", futureDated: i };
}
function xo(t) {
  const e = [...new Set(t.people)].sort();
  if (!we(t.subject) || e.length > Q.write || !e.every(ee) || !Number.isSafeInteger(t.createdAt)) return null;
  const n = Number.isSafeInteger(t.notBefore) && t.notBefore + 1 > t.createdAt ? t.notBefore + 1 : t.createdAt;
  return { kind: mt, created_at: n, content: "", tags: [["d", Jr(t.scope, t.subject)], ["v", "1"], ["scope", t.scope], ["subject", t.subject], ...e.map((r) => ["p", r])] };
}
const vn = ["allow", "unallow", "block", "unblock"], $t = (t) => t === "allow" || t === "unallow" ? "user-allow" : "user-deny";
function Yr(t, e, n) {
  const r = t.includes(n);
  return e === "allow" || e === "block" ? r ? null : [...t, n].sort() : r ? t.filter((s) => s !== n) : null;
}
function $o(t, e, n) {
  const r = /^37300:([0-9a-f]{64}):([\s\S]{1,128})$/u.exec(n), s = t;
  if (!r || !s || typeof s != "object" || !s.publishers || !s.worlds || typeof s.publishers != "object" || typeof s.worlds != "object") return null;
  const [, o, i] = r, l = (d) => {
    const h = s.publishers[d]?.worlds;
    return Array.isArray(h) && h.includes(i);
  };
  if (!Object.prototype.hasOwnProperty.call(s.worlds, i) || !l(o)) return null;
  const c = s.worlds[i];
  let f = "";
  try {
    f = new URL(String(c.entry?.url)).origin;
  } catch {
    return null;
  }
  if (f !== e) return null;
  const a = Array.isArray(c.keepers) ? [...new Set(c.keepers.filter(ee))] : [], u = a.length ? a.slice(0, Q.root) : Object.keys(s.publishers).filter((d) => ee(d) && l(d)).slice(0, Q.root);
  return u.length ? { coordinate: n, keepers: u, d: i } : null;
}
function Ro(t, e) {
  const n = qe(t, { root: [e.pubkey], now: e.now });
  if (!n.ok || n.subject !== e.world || n.scope !== $t(e.change) || n.skipped !== 0) return !1;
  const r = e.list === null ? [] : ((o) => o.ok && o.subject === e.world && o.scope === $t(e.change) ? o.entries : null)(qe(e.list, { root: [e.pubkey], now: e.now }));
  if (!r) return !1;
  const s = Yr(r, e.change, e.key);
  return !!s && JSON.stringify(s) === JSON.stringify(n.entries) && Math.abs(t.created_at - e.now) < 600;
}
const Ze = 3, Do = { burst: 6, perMs: 6e4, hourly: 60 }, ve = {
  /** A list handed over to be changed is not read past this many tags, or this much content. */
  tags: 2e4,
  contentChars: 1e5,
  tagItems: 16,
  tagChars: 1e3
}, qr = ["follows", "messages", "items"];
function he(t) {
  return Array.isArray(t) ? qr.filter((e) => t.includes(e)) : [];
}
const Zr = ["nswp:world", "bitlogin:site"], Qr = /^[0-9a-f]{64}$/u;
function Rt(t, e) {
  if (t && (t.kind !== Ze || !Array.isArray(t.tags)) || !t && !e.fromNothing) return null;
  const n = typeof e.add == "string" ? e.add.toLowerCase() : "", r = typeof e.remove == "string" ? e.remove.toLowerCase() : "";
  if (n === "" == (r === "")) return null;
  const s = n || r;
  if (!Qr.test(s) || n && (t?.pubkey ?? e.pubkey) === n) return null;
  const o = t ? t.tags.filter((a) => Array.isArray(a) && a.every((u) => typeof u == "string") && !Zr.includes(a[0] ?? "")) : [], i = (a) => a[0] === "p" && typeof a[1] == "string" && a[1].toLowerCase() === s, l = o.some(i);
  if (n ? l : !l) return null;
  const c = n ? [...o.map((a) => [...a]), ["p", n]] : o.filter((a) => !i(a)).map((a) => [...a]), f = Math.max(Math.floor(e.nowSeconds), t ? t.created_at + 1 : 0);
  return { kind: Ze, created_at: f, tags: c, content: typeof t?.content == "string" ? t.content : "" };
}
function es(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.kind !== Ze || n.pubkey !== e || !Array.isArray(n.tags) || n.tags.length > ve.tags || typeof n.content != "string" || n.content.length > ve.contentChars) return null;
  for (const r of n.tags)
    if (!Array.isArray(r) || r.length > ve.tagItems || !r.every((s) => typeof s == "string" && s.length <= ve.tagChars)) return null;
  return z(t) ? t : null;
}
function Po(t) {
  const e = { add: t.add, remove: t.remove, nowSeconds: t.nowSeconds, pubkey: t.pubkey };
  if (t.list === null || t.list === void 0) return t.seen ? null : Rt(null, { ...e, fromNothing: !0 });
  const n = es(t.list, t.pubkey);
  return !n || t.seen && n.created_at < t.seen ? null : Rt(n, e);
}
function Co(t, e) {
  return t === null ? e.answered > 0 && e.newestAt === 0 : t.created_at >= e.newestAt;
}
const Sn = 37308, kn = "bag", Qe = 37303, ts = "A bag: the items this person has", V = {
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
}, jo = { burst: 3, perMs: 6e4, hourly: 20 }, Dt = 20, Ko = { burst: 6, perMs: 6e4, hourly: 60 }, ns = ["nswp:world", "bitlogin:site"], rs = /^[0-9a-f]{64}$/u, ss = /^[a-z0-9][a-z0-9-]{0,63}$/u;
function X(t) {
  if (typeof t != "string" || t.length > 200) return "";
  const [e, n, ...r] = t.split(":"), s = r.join(":");
  return e === String(Qe) && rs.test(n ?? "") && ss.test(s) ? `${Qe}:${n}:${s}` : "";
}
function os(t) {
  if (!t || !Array.isArray(t.tags)) return [];
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tags) {
    if (!Array.isArray(n) || n[0] !== "a") continue;
    const r = X(n[1]);
    r && e.size < V.items && e.add(r);
  }
  return [...e];
}
function is(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.kind !== Sn || n.pubkey !== e || !Array.isArray(n.tags) || n.tags.length > V.tags) return null;
  for (const s of n.tags)
    if (!Array.isArray(s) || s.length > V.tagItems || !s.every((o) => typeof o == "string" && o.length <= V.tagChars)) return null;
  const r = n.tags.filter((s) => s[0] === "d");
  return r.length !== 1 || r[0][1] !== kn ? null : z(t) ? t : null;
}
function Bo(t, e) {
  let n = null;
  for (const r of t) {
    const s = is(r, e);
    s && (!n || s.created_at > n.created_at || s.created_at === n.created_at && s.id < n.id) && (n = s);
  }
  return n;
}
function Uo(t, e) {
  const n = t.filter((o) => o.responded);
  if (n.length < Math.min(2, t.length) || n.length === 0) return !1;
  const r = new Set(e);
  return t.filter((o) => r.has(o.relayUrl)).length === 0 || n.some((o) => r.has(o.relayUrl));
}
function Wo(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t.items_offered : null;
  if (!Array.isArray(e)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const r of e.slice(0, V.offered)) {
    const s = Qn(r), o = X(s ? `${s.kind}:${s.pubkey}:${s.identifier}` : r);
    !o || n.has(o) || n.set(o, { item: o, relays: (s?.relays ?? []).filter((i) => i.length <= V.hintChars).slice(0, V.hints) });
  }
  return [...n.values()];
}
function as(t, e) {
  const n = X(e);
  if (!n || !z(t)) return null;
  const [, r, s] = n.split(":");
  if (t.kind !== Qe || t.pubkey !== r) return null;
  const o = t.tags.filter((i) => i[0] === "d");
  return o.length === 1 && o[0][1] === s ? t : null;
}
function Fo(t, e) {
  let n = null;
  for (const r of t) {
    const s = as(r, e);
    s && (!n || s.created_at > n.created_at) && (n = s);
  }
  return n;
}
function zo(t) {
  return t.tags.some((e) => e[0] === "guests" && e[1] === "no");
}
function Ho(t, e, n) {
  const r = X(e);
  if (!r) return null;
  const s = t ? t.tags.filter((o) => !ns.includes(o[0] ?? "") && o[0] !== "d" && o[0] !== "alt").map((o) => [...o]) : [];
  return s.some((o) => o[0] === "a" && X(o[1]) === r) ? { had: !0 } : os({ tags: s }).length >= V.items ? { full: !0 } : {
    next: {
      kind: Sn,
      created_at: Math.max(Math.floor(n), t ? t.created_at + 1 : 0),
      tags: [["d", kn], ...s, ["a", r], ["alt", ts]],
      content: ""
    }
  };
}
function Go(t, e) {
  const n = (Array.isArray(t) ? t : []).filter((r) => typeof r == "number" && Number.isFinite(r) && r > e - 864e5 && r <= e).slice(-Dt);
  return { times: n, ok: n.length < Dt };
}
const Ne = (t) => typeof t == "string" && t.includes("*") ? te(t) : w(t), ls = 30078, cs = "bitlogin:taken-back:v1", us = 10002, S = {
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
}, Vo = { allBefore: 0, sites: [] }, _n = /^[0-9a-f]{32}$/u, Se = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 ? Math.floor(t) : 0;
function Xo(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t;
  if (e.v !== 1 || !Array.isArray(e.sites)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const o of e.sites.slice(0, S.sites * 2)) {
    if (!o || typeof o != "object") continue;
    const i = o, l = Ne(i.site), c = Se(i.before);
    !l || l !== i.site || !c || n.set(l, Math.max(n.get(l) ?? 0, c));
  }
  const r = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(e.devices) ? e.devices.slice(0, S.sites * 2) : []) {
    const i = o ?? {}, l = Se(i.before);
    typeof i.device != "string" || !_n.test(i.device) || !l || r.set(i.device, Math.max(r.get(i.device) ?? 0, l));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(e.vr) ? e.vr.slice(0, S.sites * 2) : []) {
    const i = o ?? {}, l = Ne(i.site), c = Se(i.before);
    !l || l !== i.site || !c || s.set(l, Math.max(s.get(l) ?? 0, c));
  }
  return { allBefore: Se(e.all_before), sites: [...n].map(([o, i]) => ({ site: o, before: i })), ...r.size ? { devices: [...r].map(([o, i]) => ({ device: o, before: i })) } : {}, ...s.size ? { vr: [...s].map(([o, i]) => ({ site: o, before: i })) } : {} };
}
const Jo = (t) => JSON.stringify({ v: 1, all_before: t.allBefore, sites: t.sites, ...t.devices?.length ? { devices: t.devices } : {}, ...t.vr?.length ? { vr: t.vr } : {} });
function ke(t, e, n) {
  const r = Math.max(t.allBefore, e.allBefore), s = /* @__PURE__ */ new Map();
  for (const { site: a, before: u } of [...t.sites, ...e.sites]) s.set(a, Math.max(s.get(a) ?? 0, u));
  const o = [...s].map(([a, u]) => ({ site: a, before: u })).filter((a) => a.before > r && a.before + S.entrySec > n).sort((a, u) => u.before - a.before).slice(0, S.sites), i = /* @__PURE__ */ new Map();
  for (const { device: a, before: u } of [...t.devices ?? [], ...e.devices ?? []]) i.set(a, Math.max(i.get(a) ?? 0, u));
  const l = [...i].map(([a, u]) => ({ device: a, before: u })).filter((a) => a.before > r && a.before + S.entrySec > n).sort((a, u) => u.before - a.before).slice(0, S.sites), c = /* @__PURE__ */ new Map();
  for (const { site: a, before: u } of [...t.vr ?? [], ...e.vr ?? []]) c.set(a, Math.max(c.get(a) ?? 0, u));
  const f = [...c].map(([a, u]) => ({ site: a, before: u })).filter((a) => a.before > r && a.before + S.entrySec > n).sort((a, u) => u.before - a.before).slice(0, S.sites);
  return { allBefore: r, sites: o, ...l.length ? { devices: l } : {}, ...f.length ? { vr: f } : {} };
}
function Yo(t, e, n) {
  const r = Math.floor(n);
  if ("site" in e && e.vr === !0) {
    const o = Ne(e.site);
    return o ? ke(t, { allBefore: 0, sites: [], vr: [{ site: o, before: r }] }, r) : t;
  }
  if ("all" in e) return ke(t, { allBefore: r, sites: [] }, r);
  if ("device" in e) return _n.test(e.device) ? ke(t, { allBefore: 0, sites: [], devices: [{ device: e.device, before: r }] }, r) : t;
  const s = Ne(e.site);
  return s ? ke(t, { allBefore: 0, sites: [{ site: s, before: r }] }, r) : t;
}
function qo(t, e, n) {
  const r = te(e);
  return (t.vr ?? []).some((s) => s.before >= n && (s.site === e || (r ? Le(s.site, r) : !!te(s.site) && Le(e, s.site))));
}
function Zo(t, e, n, r) {
  if (t.allBefore >= n || r && (t.devices ?? []).some((o) => o.device === r && o.before >= n)) return !0;
  const s = te(e);
  return t.sites.some(
    (o) => o.before >= n && (o.site === e || (s ? Le(o.site, s) : !!te(o.site) && Le(e, o.site)))
  );
}
function Qo(t, e, n) {
  let r = null;
  for (const s of t)
    !z(s) || s.kind !== ls || s.pubkey !== e || s.tags.some((o) => o[0] === "d" && o[1] === cs) && (s.created_at > n + S.skewSec || (!r || s.created_at > r.created_at) && (r = s));
  return r;
}
function wt(t) {
  const e = t.toLowerCase().replace(/\.$/u, "");
  if (!e.includes(".") || e.startsWith("[") || e.includes(":") || /^[0-9.]+$/u.test(e) || /^0x/u.test(e)) return !1;
  const n = e.split(".");
  return !n.every((r) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/u.test(r)) || /^[0-9]+$/u.test(n[n.length - 1]) ? !1 : !["localhost", "local", "internal", "lan", "home", "intranet", "private", "corp", "test", "invalid", "onion"].includes(n[n.length - 1]);
}
function fs(t, e = S.relays) {
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const r of t) {
    if (typeof r != "string" || r.length > 200 || !cr(r)) continue;
    let s;
    try {
      s = new URL(r);
    } catch {
      continue;
    }
    if (s.protocol !== "wss:" || s.search || !wt(s.hostname)) continue;
    const o = `${s.protocol}//${s.host}${s.pathname === "/" ? "" : s.pathname}`;
    if (n.includes(o) || n.push(o), n.length >= e) break;
  }
  return n;
}
function ei(t, e, n = S.relays) {
  let r = null;
  for (const s of t)
    !z(s) || s.kind !== us || s.pubkey !== e || (!r || s.created_at > r.created_at) && (r = s);
  return r ? fs(
    r.tags.filter((s) => s[0] === "r" && (s[2] === void 0 || s[2] === "write")).map((s) => s[1]),
    n
  ) : [];
}
function ti(t) {
  return t.answered < Math.min(2, t.asked) || t.answered === 0 ? !1 : t.newestAt === null ? t.seenAt === 0 : t.readable && t.newestAt >= t.seenAt;
}
function ni(t, e, n) {
  const r = Math.max(n, 0);
  return r && t - r < S.checkEverySec ? "fresh" : t - Math.max(r, e) >= S.staleSec ? "overdue" : "due";
}
const et = "https://*.", ds = ["bitblocks.network"];
function te(t) {
  if (typeof t != "string" || t.length > 260 || !t.startsWith(et)) return "";
  const e = t.slice(et.length);
  return e !== e.toLowerCase() || e.endsWith(".") || !wt(e) ? "" : t;
}
const In = (t) => te(t) ? t.slice(et.length) : "";
function Le(t, e) {
  const n = In(e);
  if (!n || typeof t != "string") return !1;
  try {
    const r = new URL(t);
    return r.protocol !== "https:" || r.port || r.origin !== t || !wt(r.hostname) ? !1 : r.hostname === n || r.hostname.endsWith(`.${n}`);
  } catch {
    return !1;
  }
}
const ri = (t) => ds.includes(In(t)), tt = 14, En = 13, ps = 1059, hs = 10050, Oe = {
  /** The most characters in one message. */
  chars: 2e3,
  /** No more than this many relays are put in a list of where messages reach someone. */
  relays: 4,
  /** A wrap handed over to be opened is not read past this many characters of content. */
  wrapChars: 6e4
}, si = { burst: 10, perMs: 6e4, hourly: 200 }, oi = { burst: 600, perMs: 6e4, hourly: 12e3 }, ii = { burst: 3, perMs: 6e4, hourly: 12 }, Te = /^[0-9a-f]{64}$/u, ys = [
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
function Me(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, Oe.chars * 8).normalize("NFC")) {
    const r = n.codePointAt(0);
    e += ys.some(([s, o]) => r >= s && r <= o) ? " " : n;
  }
  return e = e.replace(/[^\S\n]+/gu, " ").replace(/ ?\n ?/gu, `
`).replace(/\n{3,}/gu, `

`).trim(), [...e].slice(0, Oe.chars).join("").trim();
}
function gs(t) {
  const e = Me(t.text);
  if (!Te.test(t.from) || typeof t.to != "string" || !Te.test(t.to) || t.from === t.to || !e) return null;
  const n = { kind: tt, pubkey: t.from, created_at: Math.floor(t.nowSeconds), tags: [["p", t.to]], content: e };
  return { ...n, id: Wt(n) };
}
function ai(t, e) {
  const n = t.getPublicKey(), r = gs({ from: n, to: e.to, text: e.text, nowSeconds: e.nowSeconds });
  if (!r) return null;
  const s = JSON.stringify(r), o = (i) => t.signEvent({ kind: En, created_at: Math.floor(e.nowSeconds), tags: [], content: t.nip44Encrypt(i, s) });
  return { message: r, seals: [o(r.tags[0][1]), o(n)] };
}
function bs(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  return !z(e) || e.kind !== En || e.tags.length !== 0 ? null : e;
}
function ms(t, e, n) {
  let r;
  try {
    r = JSON.parse(t);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.kind !== tt || r.pubkey !== e || typeof r.pubkey != "string" || !Te.test(r.pubkey) || typeof r.content != "string" || typeof r.created_at != "number" || !Number.isInteger(r.created_at) || !Array.isArray(r.tags) || !r.tags.every((l) => Array.isArray(l) && l.every((c) => typeof c == "string"))) return null;
  const s = [...new Set(r.tags.filter((l) => l[0] === "p" && typeof l[1] == "string" && Te.test(l[1])).map((l) => l[1]))], o = Me(r.content);
  return s.length === 0 || !o || r.pubkey !== n && !s.includes(n) ? null : { id: Wt({ kind: tt, pubkey: r.pubkey, created_at: r.created_at, tags: r.tags, content: r.content }), from: r.pubkey, to: s, text: o, at: r.created_at };
}
function li(t, e) {
  const n = t.getPublicKey();
  if (!e || typeof e != "object") return null;
  const r = e;
  if (r.kind !== ps || typeof r.content != "string" || r.content.length > Oe.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20 || !z(e) || !e.tags.some((s) => s[0] === "p" && s[1] === n)) return null;
  try {
    const s = bs(t.nip44Decrypt(e.pubkey, e.content));
    return s ? ms(t.nip44Decrypt(s.pubkey, s.content), s.pubkey, n) : null;
  } catch {
    return null;
  }
}
function ws(t) {
  if (typeof t != "string" || t.length > 200) return "";
  try {
    const e = new URL(t.trim()), n = e.hostname;
    return e.protocol !== "wss:" || e.username || e.password || !n.includes(".") || n.startsWith("[") || /^[0-9.]+$/u.test(n) || /\.(local|localhost|internal|lan|home)$/iu.test(n) ? "" : (e.hash = "", e.href.replace(/\/$/u, ""));
  } catch {
    return "";
  }
}
function ci(t, e) {
  if (!Array.isArray(t) || t.length > 8) return null;
  const n = [...new Set(t.map(ws).filter(Boolean))].slice(0, Oe.relays);
  return n.length === 0 ? null : { kind: hs, created_at: Math.floor(e), tags: n.map((r) => ["relay", r]), content: "" };
}
const As = 37306, Pt = 37300, nt = {
  /** No more scores than this for one world in `perMs`, and in an hour. Counted apart from notes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The most a score may be. */
  most: 9007199254740991,
  /** The longest a board's title may be, in characters. */
  title: 60
}, vs = /^[a-z0-9][a-z0-9-]{0,31}$/u, Ss = /^(\d+):([0-9a-f]{64}):(.*)$/su;
function le(t) {
  if (typeof t != "string" || t.length > 200) return "";
  const e = Ss.exec(t);
  return e && Number(e[1]) === Pt && e[3] !== "" ? `${Pt}:${e[2]}:${e[3]}` : "";
}
function rt(t) {
  return typeof t == "string" && vs.test(t) ? t : "";
}
function st(t) {
  const e = typeof t == "string" && /^\d{1,16}$/u.test(t) ? Number(t) : t;
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0 && e <= nt.most ? e : null;
}
function ot(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, nt.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, nt.title).join("").trim();
}
function ks(t, e) {
  if (t !== "time") return String(e).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
  const n = Math.round(e / 100), r = Math.floor(n / 600), s = n % 600 / 10;
  return r ? `${r} min ${s.toFixed(1)} s` : `${s.toFixed(1)} s`;
}
function ui(t) {
  const e = w(t.origin), n = le(t.world), r = rt(t.board), s = st(t.score);
  if (!e || !n || !r || s === null) return null;
  const o = ot(t.title), i = t.format === "time" ? "time" : "number";
  return {
    kind: As,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["board", r, ...o ? [o] : []],
      ["score", String(s), ...i === "time" ? ["time"] : []],
      ["alt", `A score in a world: ${o ? `${o}: ` : ""}${ks(i, s)}`],
      [xe, e]
    ],
    content: ""
  };
}
const _s = 37307, Ct = {
  /** No more than this many for one world in `perMs`, and in an hour. Counted apart from notes and scores. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The longest a title may be, in characters. */
  title: 60
}, Is = /^[a-z0-9][a-z0-9-]{0,31}$/u;
function it(t) {
  return typeof t == "string" && Is.test(t) ? t : "";
}
function at(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, Ct.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, Ct.title).join("").trim();
}
function fi(t) {
  const e = w(t.origin), n = le(t.world), r = it(t.id), s = at(t.title);
  return !e || !n || !r || !s ? null : {
    kind: _s,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["achievement", r],
      ["title", s],
      ["alt", `An achievement in a world: ${s}`],
      [xe, e]
    ],
    content: ""
  };
}
const Nn = "nswp-signer", Ln = "nswp-handoff", Ce = 1, ye = {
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
}, Es = [1, 7], Ns = [4, 13, 14, 15, 1059, 1060, 13194, 22242, 23194, 23195, 24133, 27235, 27300, 27301, 30078], Ls = [0, 5, 10002], di = { burst: 2, perMs: 6e4, hourly: 10 }, pi = 5 * 6e4;
function At(t) {
  return typeof t != "number" || !Number.isInteger(t) || t < 0 || t > 65535 || Ns.includes(t) ? "never" : Es.includes(t) ? "ordinary" : "careful";
}
const xe = "nswp:world";
function w(t) {
  if (typeof t != "string" || t.length > 300) return "";
  try {
    const e = new URL(t);
    return (e.protocol === "https:" || e.protocol === "http:") && e.origin !== "null" ? e.origin : "";
  } catch {
    return "";
  }
}
function lt(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, 400).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, 48).join("").trim();
}
function hi(t, e, n) {
  return vt(t, e, n, (r) => At(r) === "ordinary");
}
const Os = 27300;
function yi(t) {
  return !t || t.sign.includes(Os);
}
const jt = 37308, Ts = ["https://portal.bitblocks.network"];
function gi(t, e, n) {
  const r = t, s = Ts.includes(e) && r?.kind === jt && Array.isArray(r.tags) && r.tags.some((o) => Array.isArray(o) && o[0] === "d") && r.tags.filter((o) => Array.isArray(o) && o[0] === "d").every((o) => o[1] === "bag" && o.length === 2);
  return vt(t, e, n, (o) => At(o) === "ordinary" || o === jt && s);
}
function Ms(t, e, n) {
  return vt(t, e, n, (r) => At(r) === "careful" && Ls.includes(r));
}
function vt(t, e, n, r) {
  const s = w(e);
  if (!s || !t || typeof t != "object") return null;
  const o = t;
  if (!r(o.kind) || typeof o.content != "string" || [...o.content].length > ye.contentChars || !Array.isArray(o.tags) || o.tags.length > ye.tags) return null;
  const i = [];
  for (const l of o.tags) {
    if (!Array.isArray(l) || l.length === 0 || l.length > ye.tagItems || !l.every((c) => typeof c == "string" && c.length <= ye.tagChars)) return null;
    l[0] !== xe && i.push([...l]);
  }
  return i.push([xe, s]), { kind: o.kind, created_at: Math.floor(n), tags: i, content: o.content };
}
function bi(t = ye, e = []) {
  let n = e.filter((r) => typeof r == "number" && Number.isFinite(r));
  return {
    times: () => [...n],
    take(r) {
      return n = n.filter((s) => r - s < 36e5), n.length >= t.hourly || n.filter((s) => r - s < t.perMs).length >= t.burst ? !1 : (n.push(r), !0);
    }
  };
}
const On = /^[0-9a-z-]{1,40}$/iu, K = /^[0-9a-f]{64}$/u, mi = (t) => ({ nswp: Nn, v: Ce, ...t });
function wi(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.nswp !== Nn || e.v !== Ce || typeof e.id != "string" || !On.test(e.id)) return null;
  if (e.t === "state") return { t: "state", id: e.id };
  if (e.t === "pair") return { t: "pair", id: e.id };
  if (e.t === "walletState" || e.t === "filesList" || e.t === "vrOff") return { t: e.t, id: e.id };
  if (e.t === "walletReceive" && W(e.sats)) return { t: "walletReceive", id: e.id, sats: W(e.sats), ...typeof e.mint == "string" && e.mint.length <= 300 ? { mint: e.mint } : {} };
  if (e.t === "walletClaim" && typeof e.quote == "string" && e.quote.length > 0 && e.quote.length <= 200) return { t: "walletClaim", id: e.id, quote: e.quote };
  if (e.t === "walletSend" && G(e.invoice)) return { t: "walletSend", id: e.id, invoice: G(e.invoice) };
  if (e.t === "walletToken" && W(e.sats)) return { t: "walletToken", id: e.id, sats: W(e.sats) };
  if (e.t === "walletTake" && typeof e.token == "string" && /^cashu[AB][A-Za-z0-9_\-=+/]{10,20000}$/u.test(e.token.trim())) return { t: "walletTake", id: e.id, token: e.token.trim() };
  if (e.t === "fileOpen" && typeof e.file == "string" && /^[A-Za-z0-9_-]{1,80}$/u.test(e.file)) return { t: "fileOpen", id: e.id, file: e.file };
  if (e.t === "fileSave") {
    const n = $e(e);
    return n ? { t: "fileSave", id: e.id, ...n, private: e.private !== !1 } : null;
  }
  if (e.t === "confirmed" && typeof e.confirm == "string" && /^[0-9a-f]{24}$/u.test(e.confirm)) return { t: "confirmed", id: e.id, confirm: e.confirm, yes: e.yes === !0, ...typeof e.file == "string" && e.file.length > 0 && e.file.length <= 200 ? { file: e.file } : {} };
  if (e.t === "pairCancel") return { t: "pairCancel", id: e.id };
  if (e.t === "lock") return { t: "lock", id: e.id };
  if (e.t === "sign" && e.event && typeof e.event == "object") return { t: "sign", id: e.id, event: e.event };
  if (e.t === "propose" && e.event && typeof e.event == "object") return { t: "propose", id: e.id, event: e.event };
  if (e.t === "wallet") return { t: "wallet", id: e.id };
  if (e.t === "pay" && G(e.invoice)) return { t: "pay", id: e.id, invoice: G(e.invoice) };
  if (e.t === "tip" && W(e.sats) && (e.to === void 0 || typeof e.to == "string" && K.test(e.to))) return { t: "tip", id: e.id, sats: W(e.sats), ...typeof e.to == "string" ? { to: e.to } : {} };
  if (e.t === "guests" && typeof e.world == "string" && e.world.startsWith("37300:") && we(e.world) && vn.includes(e.change) && typeof e.key == "string" && K.test(e.key) && (e.list === null || e.list && typeof e.list == "object"))
    return { t: "guests", id: e.id, world: e.world, list: e.list, change: e.change, key: e.key, none: e.none === !0 };
  if ((e.t === "buy" || e.t === "have") && Z(e.listing)) return { t: e.t, id: e.id, listing: Z(e.listing) };
  if (e.t === "file-pick") return { t: "file-pick", id: e.id };
  if (e.t === "file-save") {
    const n = $e(e);
    return n ? { t: "file-save", id: e.id, ...n, private: e.private !== !1 } : null;
  }
  if (e.t === "pass" && typeof e.session == "string" && K.test(e.session)) return { t: "pass", id: e.id, session: e.session };
  if (e.t === "save" && Y(e.slot) && bt(e.data)) return { t: "save", id: e.id, slot: Y(e.slot), data: e.data };
  if (e.t === "find" && Y(e.slot)) return { t: "find", id: e.id, slot: Y(e.slot) };
  if (e.t === "open" && e.event && typeof e.event == "object") return { t: "open", id: e.id, event: e.event };
  if (e.t === "want" && e.permissions === void 0 && Array.isArray(e.more)) return { t: "wantMore", id: e.id, more: he(e.more) };
  if (e.t === "want" && e.permissions === void 0 && e.more === void 0 && e.family !== void 0) return { t: "wantFamily", id: e.id, family: te(e.family), ...e.guest === !0 ? { guest: !0 } : {} };
  if (e.t === "bagAdd") return X(e.item) ? { t: "bagAdd", id: e.id, item: X(e.item), ...e.bag && typeof e.bag == "object" ? { bag: e.bag } : {} } : null;
  if (e.t === "follow" && (e.list === null || e.list && typeof e.list == "object")) {
    const n = typeof e.add == "string" && K.test(e.add), r = typeof e.remove == "string" && K.test(e.remove);
    return n === r ? null : { t: "follow", id: e.id, list: e.list, ...n ? { add: e.add } : { remove: e.remove } };
  }
  if (e.t === "score" && le(e.world) && rt(e.board) && st(e.score) !== null) return { t: "score", id: e.id, world: le(e.world), board: rt(e.board), score: st(e.score), ...ot(e.title) ? { title: ot(e.title) } : {}, ...e.format === "time" ? { format: "time" } : {} };
  if (e.t === "achieve" && le(e.world) && it(e.achievement) && at(e.title))
    return { t: "achieve", id: e.id, world: le(e.world), achievement: it(e.achievement), title: at(e.title) };
  if (e.t === "seal" && typeof e.to == "string" && K.test(e.to) && Me(e.text)) return { t: "seal", id: e.id, to: e.to, text: Me(e.text) };
  if (e.t === "unwrap" && e.event && typeof e.event == "object") return { t: "unwrap", id: e.id, event: e.event };
  if (e.t === "reach" && Array.isArray(e.relays) && e.relays.length <= 8 && e.relays.every((n) => typeof n == "string" && n.length <= 200)) return { t: "reach", id: e.id, relays: e.relays };
  if (e.t === "want") {
    const n = Bn(e.permissions);
    return n ? { t: "want", id: e.id, permissions: n } : null;
  }
  return (e.t === "encrypt" || e.t === "decrypt") && typeof e.peer == "string" && K.test(e.peer) && typeof e.text == "string" && e.text.length <= 2e5 ? { t: e.t, id: e.id, peer: e.peer, text: e.text, scheme: e.scheme === "nip04" ? "nip04" : "nip44" } : e.t === "read" && e.event && typeof e.event == "object" ? { t: "read", id: e.id, event: e.event } : null;
}
const xs = 2e4, Tn = 60, $s = 25 * 1024 * 1024;
function $e(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = Ue(e.name), r = e.bytes instanceof Uint8Array ? e.bytes : e.bytes instanceof ArrayBuffer ? new Uint8Array(e.bytes) : null;
  return !n || !r || r.length === 0 || r.length > $s ? null : { name: n, type: typeof e.type == "string" && /^[\x21-\x7e]{3,120}$/u.test(e.type) && e.type.includes("/") ? e.type.toLowerCase() : "application/octet-stream", bytes: r };
}
const _e = (t) => {
  try {
    const e = new URL(String(t));
    return typeof t == "string" && t.length <= 400 && (e.protocol === "https:" || e.protocol === "http:") ? e.href : "";
  } catch {
    return "";
  }
}, Rs = (t) => typeof t == "string" && t.length <= 2e3 && /^nostr\+walletconnect:\/\/[0-9a-f]{64}\?[\x21-\x7e]+$/u.test(t) ? t : "";
function Be(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.what === "wallet") return { what: "wallet" };
  if (n.what === "pick") return { what: "pick" };
  if (n.what === "save") {
    const s = $e(n);
    return s ? { what: "save", ...s, private: n.private !== !1 } : null;
  }
  if (n.what === "tip") {
    const s = n;
    return !W(s.sats) || s.to !== void 0 && !(typeof s.to == "string" && K.test(s.to)) ? null : { what: "tip", sats: W(s.sats), ...typeof s.to == "string" ? { to: s.to } : {} };
  }
  if (n.what === "guests") {
    const s = n;
    return typeof s.world != "string" || !s.world.startsWith("37300:") || !we(s.world) || !vn.includes(s.change) || typeof s.key != "string" || !K.test(s.key) || s.list !== null && !(s.list && typeof s.list == "object") ? null : { what: "guests", world: s.world, list: s.list ?? null, change: s.change, key: s.key, none: s.none === !0 };
  }
  if (n.what === "buy") return Z(n.listing) ? { what: "buy", listing: Z(n.listing) } : null;
  if (n.what === "pay") return G(n.invoice) ? { what: "pay", invoice: G(n.invoice) } : null;
  if (n.what !== "sign") return null;
  const r = Ms(n.event, e, n.event?.created_at ?? 0);
  return r && JSON.stringify(r.tags) === JSON.stringify(n.event.tags) ? { what: "sign", event: r } : null;
}
const Ai = (t) => ({ nswp: Ln, v: Ce, ...t });
function vi(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.nswp !== Ln || e.v !== Ce || typeof e.nonce != "string" || !On.test(e.nonce)) return null;
  const n = (r) => typeof r == "string" && K.test(r);
  if (e.t === "hello") return { t: "hello", nonce: e.nonce };
  if (e.t === "frame" && w(e.world) && n(e.recipient)) {
    const r = e.wants === void 0 ? void 0 : Bn(e.wants);
    return r === null ? null : { t: "frame", nonce: e.nonce, world: w(e.world), recipient: e.recipient, ...e.guest === !0 ? { guest: !0 } : {}, ...e.vr === !0 ? { vr: !0 } : {}, ...r ? { wants: r } : {}, ...e.turnedDown === !0 ? { turnedDown: !0 } : {}, ...!r && he(e.more).length ? { more: he(e.more) } : {}, ...!r && he(e.has).length ? { has: he(e.has) } : {}, ...e.family === !0 ? { family: !0 } : {}, ...Be(e.ask, w(e.world)) && n(e.pubkey) && !(r && Be(e.ask, w(e.world)).what === "wallet") ? { ask: Be(e.ask, w(e.world)), pubkey: e.pubkey } : {} };
  }
  if (e.t === "answer" && w(e.world)) {
    const r = e.wallet === void 0 ? "" : Rs(e.wallet);
    if (e.wallet !== void 0 && !r) return null;
    const s = e.event && typeof e.event == "object" ? e.event : void 0, o = e.paid && typeof e.paid == "object" ? e.paid : null, i = o && G(o.invoice) ? { invoice: G(o.invoice), ...typeof o.preimage == "string" && K.test(o.preimage) ? { preimage: o.preimage } : {} } : null;
    if (e.paid !== void 0 && !i) return null;
    const l = e.saved && typeof e.saved == "object" ? e.saved : null, c = l && Ue(l.name) && typeof l.size == "number" && Number.isSafeInteger(l.size) && l.size >= 0 ? { name: Ue(l.name), size: l.size, private: l.private !== !1, ...l.private === !1 && _e(l.url) ? { url: _e(l.url) } : {} } : null;
    if (e.saved !== void 0 && !c) return null;
    const f = e.file === void 0 ? null : $e(e.file);
    if (e.file !== void 0 && !f) return null;
    const a = f ? { ...f, ..._e(e.file.url) ? { url: _e(e.file.url) } : {} } : null, u = e.tipped && typeof e.tipped == "object" ? e.tipped : null, d = u && W(u.sats) ? { sats: W(u.sats), ...typeof u.preimage == "string" && K.test(u.preimage) ? { preimage: u.preimage } : {} } : null;
    if (e.tipped !== void 0 && !d) return null;
    const h = e.bought && typeof e.bought == "object" ? e.bought : null, g = h && h.receipt && typeof h.receipt == "object" ? { receipt: h.receipt, ...typeof h.delivery == "string" && h.delivery.length > 0 && h.delivery.length <= xs ? { delivery: h.delivery } : {} } : null;
    if (e.bought !== void 0 && !g) return null;
    const p = e.listed && typeof e.listed == "object" ? e.listed : void 0;
    return e.listed !== void 0 && !p || [s, r, i, c, a, d, g, p].filter(Boolean).length > 1 ? null : { t: "answer", nonce: e.nonce, world: w(e.world), ...s ? { event: s } : {}, ...p ? { listed: p } : {}, ...r ? { wallet: r } : {}, ...i ? { paid: i } : {}, ...c ? { saved: c } : {}, ...a ? { file: a } : {}, ...d ? { tipped: d } : {}, ...g ? { bought: g } : {} };
  }
  if (e.t === "held" && w(e.world) && Array.isArray(e.receipts) && e.receipts.length <= Tn && e.receipts.every((r) => r && typeof r == "object"))
    return { t: "held", nonce: e.nonce, world: w(e.world), receipts: e.receipts };
  if (e.t === "grant" && w(e.world) && e.sealed && typeof e.sealed == "object") {
    const r = e.sealed;
    if (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 12e3) return null;
    const s = lt(e.name);
    return { t: "grant", nonce: e.nonce, world: w(e.world), sealed: { senderPublicKey: r.senderPublicKey, payload: r.payload }, ...s ? { name: s } : {} };
  }
  if (e.t === "guestSeal" && w(e.world) && n(e.to)) return { t: "guestSeal", nonce: e.nonce, world: w(e.world), to: e.to };
  if (e.t === "guestSealed") {
    const r = e.sealed && typeof e.sealed == "object" ? e.sealed : null;
    return r && (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 4e3) ? null : { t: "guestSealed", nonce: e.nonce, sealed: r ? { senderPublicKey: r.senderPublicKey, payload: r.payload } : null };
  }
  return e.t === "done" && typeof e.ok == "boolean" ? { t: "done", nonce: e.nonce, ok: e.ok } : null;
}
function Si(t, e, n) {
  const r = [];
  for (const s of t.slice(0, Tn)) {
    const o = pn(s, n);
    o && o.buyer === e && r.push(o.event);
  }
  return r;
}
const ie = { kinds: 64, prefixes: 8, origins: 8, peers: 8, prefixChars: 64 }, ne = 30078, be = 27235, Mn = 24242, St = 22242, xn = 13, Ds = 37304, $n = ["bitlogin", "nswp:governance:"];
function Rn(t) {
  return $n.some((e) => t.startsWith(e));
}
const Ps = { leastChars: 8 };
function Cs(t) {
  const e = typeof t == "string" ? /^30078:[0-9a-f]{64}:(.*)$/su.exec(t) : null;
  return !!e && Rn(e[1]);
}
function Dn(t) {
  return t.length < Ps.leastChars || !(t.endsWith("/") || t.endsWith(":")) ? !1 : !$n.some((e) => t.startsWith(e) || e.startsWith(t));
}
const Pn = [13194, 23194, 23195, 24133, 27301, 37304], ue = {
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
}, Ae = [27300, 27302, 27303], js = 27303;
function ki(t) {
  return Object.hasOwn(ue, t) ? ue[t].name : null;
}
function re(t) {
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
const Ks = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app"], _i = (t) => typeof t == "string" && (Ks.includes(t) || re(t)), Bs = ["https://bitlogin-beta.vercel.app"], Ii = (t) => typeof t == "string" && (Bs.includes(t) || re(t)), Us = [], Ei = (t) => typeof t == "string" && (Us.includes(t) || re(t));
function Ws(t, e) {
  return Object.hasOwn(ue, t) ? ue[t].reserved ?? [] : re(e) && re(t) ? Ae : [];
}
const Cn = () => {
  try {
    return globalThis.location?.origin ?? "";
  } catch {
    return "";
  }
}, kt = (t) => Ws(t, Cn()), Ni = (t) => !Object.hasOwn(ue, t) && kt(t).length > 0;
function Li(t, e) {
  const n = kt(t);
  if (![...e.sign, ...e.read].every((s) => !Ae.includes(s) || n.includes(s))) return !1;
  const r = jn(t);
  return e.appData.every((s) => !r.some((o) => s.startsWith(o) || o.startsWith(s)));
}
function jn(t) {
  return re(Cn()) && re(t) ? [] : Object.entries(ue).filter(([e]) => e !== t).flatMap(([, e]) => e.names ?? []);
}
const Kn = [0, 3, 5, 1e4, 10002, 10050, St], Fs = [...Kn, Mn, ...Ae], zs = [4, xn, 1059], Hs = [be, Mn, St], me = /^[0-9a-f]{64}$/u, Re = (t) => typeof t == "number" && Number.isInteger(t) && t >= 0 && t <= 65535, pe = (t) => [...new Set(t)];
function Bn(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = (a) => a === void 0 ? [] : Array.isArray(a) ? a : null, r = n(e.sign), s = n(e.appData), o = n(e.proofs), i = n(e.read), l = n(e.peers);
  if (!r || !s || !o || !i || !l || r.length > ie.kinds || i.length > ie.kinds || s.length > ie.prefixes || o.length > ie.origins || l.length > ie.peers || !r.every(Re) || !i.every(Re) || r.some((a) => Pn.includes(a)) || i.includes(Ds) || r.length === 0 && i.length === 0 && l.length === 0) return null;
  for (const a of s)
    if (typeof a != "string" || a.length === 0 || a.length > ie.prefixChars || !Dn(a) || lt(a) !== a) return null;
  if ((r.includes(ne) || i.includes(ne)) !== s.length > 0) return null;
  const c = [];
  for (const a of o) {
    const u = w(a);
    if (!u || u !== a || !u.startsWith("https://")) return null;
    c.push(u);
  }
  if (c.length > 0 && !r.includes(be) || !l.every((a) => typeof a == "string" && me.test(a))) return null;
  const f = lt(e.name);
  return {
    ...f ? { name: f } : {},
    sign: pe(r).sort((a, u) => a - u),
    appData: pe(s),
    proofs: pe(c),
    read: pe(i).sort((a, u) => a - u),
    peers: pe(l)
  };
}
const Oi = {
  /** Proofs, and the application's own data: what applications sign on timers. */
  quiet: { burst: 300, perMs: 6e4, hourly: 6e3 },
  public: { burst: 60, perMs: 6e4, hourly: 1200 },
  sensitive: { burst: 30, perMs: 6e4, hourly: 300 },
  read: { burst: 600, perMs: 6e4, hourly: 12e3 }
}, ae = {
  contentChars: 1e5,
  tags: 2500,
  /** Who someone follows (kind 3) is one note with a tag for each person: more are let through. */
  followTags: 2e4,
  tagItems: 16,
  tagChars: 1e3,
  clockSlackSec: 600
}, ct = (t) => t >= 3e4 && t < 4e4;
function Ti(t) {
  return Kn.includes(t) && t !== St || Ae.includes(t) ? "sensitive" : Hs.includes(t) || ct(t) ? "quiet" : "public";
}
const Kt = "bitlogin:site", je = (t, e) => t.filter((n) => n[0] === e && typeof n[1] == "string").map((n) => n[1]);
function Un(t, e) {
  const n = je(e, "d");
  return n[0] === void 0 || n.some(Rn) ? !1 : t.appData.some((s) => Dn(s) && n.every((o) => o.startsWith(s)));
}
function Gs(t, e, n) {
  const r = je(n, "u");
  return r.length === 0 ? !1 : r.every((s) => {
    const o = w(s);
    return o !== "" && (o === e || t.proofs.includes(o));
  });
}
function Mi(t, e, n, r) {
  const s = w(n);
  if (!s || !e || typeof e != "object") return null;
  const o = e;
  if (!Re(o.kind) || Pn.includes(o.kind) || !t.sign.includes(o.kind) || Ae.includes(o.kind) && !kt(s).includes(o.kind) || typeof o.content != "string" || o.content.length > ae.contentChars || !Array.isArray(o.tags) || o.tags.length > (o.kind === 3 ? ae.followTags : ae.tags)) return null;
  const i = [];
  for (const a of o.tags) {
    if (!Array.isArray(a) || a.length === 0 || a.length > ae.tagItems || !a.every((u) => typeof u == "string" && u.length <= ae.tagChars)) return null;
    if (a[0] !== Kt) {
      if (a[0] === "nswp:world") {
        if (o.kind !== js) continue;
        if (a.length !== 2 || w(a[1]) !== a[1] || i.some((u) => u[0] === "nswp:world")) return null;
      }
      i.push([...a]);
    }
  }
  if (o.kind === ne && !Un(t, i) || o.kind === ne && je(i, "d").some((a) => jn(s).some((u) => a.startsWith(u))) || o.kind === 5 && i.some((a) => a[0] === "a" && Cs(a[1])) || o.kind === be && !Gs(t, s, i)) return null;
  if (o.kind === xn) {
    if (i.length > 0) return null;
  } else
    i.push([Kt, s]);
  const l = Math.floor(r), c = typeof o.created_at == "number" && Number.isInteger(o.created_at) ? o.created_at : l, f = Math.abs(c - l) <= ae.clockSlackSec ? c : l;
  return { kind: o.kind, created_at: f, tags: i, content: o.content };
}
function xi(t, e, n) {
  return typeof n == "string" && me.test(n) && (n === e || t.peers.includes(n));
}
function $i(t, e) {
  return typeof e == "string" && me.test(e) && t.peers.includes(e);
}
function Vs(t, e, n) {
  if (!Re(n.kind) || !t.read.includes(n.kind) || typeof n.pubkey != "string" || !me.test(n.pubkey) || !Array.isArray(n.tags)) return null;
  const r = n.tags.filter((o) => Array.isArray(o) && o.every((i) => typeof i == "string"));
  if (n.kind === ne && !Un(t, r)) return null;
  if (n.pubkey !== e) return n.pubkey;
  const s = je(r, "p")[0];
  return s !== void 0 && me.test(s) ? s : e;
}
function Ri(t, e, n) {
  const r = Vs(t, e, n);
  return r ? n.pubkey === e && r !== e ? [r, e] : [r] : [];
}
const Xs = {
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
}, Js = {
  4: "read your private messages (older kind)",
  13: "read your private messages",
  1059: "read your private messages",
  1573: "read orders sent to you",
  7375: "read the money in your Cashu wallet",
  7376: "read what your Cashu wallet spent",
  1e4: "read who you have muted",
  3e4: "read your private lists"
}, Bt = (t) => {
  try {
    return new URL(t).host;
  } catch {
    return t;
  }
};
function Di(t, e) {
  const n = [], r = [], s = [], o = (i, l) => {
    i.includes(l) || i.push(l);
  };
  t.sign.includes(be) && o(n, `prove who you are to ${[Bt(e), ...t.proofs.map(Bt)].join(", ")}`);
  for (const i of t.sign) {
    if (i === be) continue;
    if (i === ne) {
      o(n, `save its own data (${t.appData.join(", ")})`);
      continue;
    }
    const l = Xs[i];
    if (!l) {
      ct(i) ? o(n, `save its own kind of data (kind ${i})`) : s.push(i);
      continue;
    }
    o(Fs.includes(i) ? r : n, l);
  }
  s.length > 0 && o(n, `sign kinds BitLogin has no words for: ${s.join(", ")}`);
  for (const i of t.read) {
    if (i === ne) {
      o(n, `read its own saved data (${t.appData.join(", ")})`);
      continue;
    }
    const l = Js[i];
    l ? o(zs.includes(i) || i === 7375 ? r : n, l) : o(n, ct(i) ? `read its own kind of data (kind ${i})` : `read what is encrypted in kind ${i}`);
  }
  return t.peers.length > 0 && o(n, `exchange encrypted messages with ${t.peers.length === 1 ? "one service" : `${t.peers.length} services`} it names (${t.peers.map((i) => `${i.slice(0, 8)}…`).join(", ")})`), { ordinary: n, sensitive: r };
}
export {
  $o as $,
  Ls as A,
  Nn as B,
  Ce as C,
  xe as D,
  pi as E,
  te as F,
  ri as G,
  ki as H,
  Le as I,
  Ft as J,
  ue as K,
  dn as L,
  Gt as M,
  to as N,
  Ht as O,
  Nt as P,
  ro as Q,
  no as R,
  q as S,
  oe as T,
  gt as U,
  so as V,
  eo as W,
  Zs as X,
  lo as Y,
  $r as Z,
  Ro as _,
  Br as a,
  Zt as a$,
  qe as a0,
  Yr as a1,
  $t as a2,
  bi as a3,
  ye as a4,
  Oi as a5,
  di as a6,
  mi as a7,
  wi as a8,
  Li as a9,
  ce as aA,
  Ie as aB,
  Tt as aC,
  H as aD,
  J as aE,
  yr as aF,
  _o as aG,
  Ot as aH,
  B as aI,
  fs as aJ,
  he as aK,
  Vt as aL,
  Qs as aM,
  oo as aN,
  dt as aO,
  io as aP,
  fo as aQ,
  ho as aR,
  yo as aS,
  tr as aT,
  ao as aU,
  go as aV,
  co as aW,
  rr as aX,
  nr as aY,
  uo as aZ,
  po as a_,
  Ms as aa,
  Wo as ab,
  yi as ac,
  Mi as ad,
  gi as ae,
  hi as af,
  Ti as ag,
  vi as ah,
  Rs as ai,
  Si as aj,
  qr as ak,
  Ai as al,
  At as am,
  In as an,
  lt as ao,
  Ni as ap,
  Ae as aq,
  Di as ar,
  Mo as as,
  wt as at,
  et as au,
  cr as av,
  Eo as aw,
  Mr as ax,
  Or as ay,
  Io as az,
  Ur as b,
  us as b0,
  ei as b1,
  Ze as b2,
  xo as b3,
  we as b4,
  Jr as b5,
  Ao as b6,
  Ri as b7,
  $i as b8,
  zs as b9,
  Qo as bA,
  Yo as bB,
  ke as bC,
  Vo as bD,
  Jo as bE,
  bo as bF,
  Tn as bG,
  ni as bH,
  _i as bI,
  Xo as bJ,
  hs as bK,
  ws as bL,
  ii as bM,
  oi as bN,
  si as bO,
  Ct as bP,
  nt as bQ,
  Ko as bR,
  zo as bS,
  jo as bT,
  Do as bU,
  Zo as bV,
  qo as bW,
  ti as bX,
  Lo as bY,
  xi as ba,
  ci as bb,
  li as bc,
  ai as bd,
  fi as be,
  ui as bf,
  X as bg,
  V as bh,
  kn as bi,
  Sn as bj,
  Qe as bk,
  Uo as bl,
  Bo as bm,
  Fo as bn,
  is as bo,
  Ho as bp,
  Go as bq,
  es as br,
  Co as bs,
  Po as bt,
  To as bu,
  gn as bv,
  Oo as bw,
  Ye as bx,
  cs as by,
  ls as bz,
  Z as c,
  G as d,
  ht as e,
  ge as f,
  mo as g,
  W as h,
  So as i,
  or as j,
  pn as k,
  Cr as l,
  Rr as m,
  vo as n,
  wo as o,
  hn as p,
  Ei as q,
  Kr as r,
  Pe as s,
  No as t,
  ko as u,
  jr as v,
  w,
  Bn as x,
  re as y,
  Ii as z
};
