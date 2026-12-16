import { a as ws, g as ci } from "./bitlogin-shared-PTIqjWaJ.js";
import { c as xn } from "./bitlogin-shared-Dk94j-Nc.js";
const ms = 32, As = 2 ** 26, zl = 100, Es = (e) => e === 0 ? 1 : e * As, vs = (e) => (e + 1) * As - 1;
function xs(e) {
  return Number.isSafeInteger(e) && e >= 0 && e < ms;
}
function Vl(e) {
  const t = e;
  return !t || !xs(t.lane) || !Number.isSafeInteger(t.next) || t.next < Es(t.lane) || t.next > vs(t.lane) ? null : { lane: t.lane, next: t.next };
}
async function Wl(e, t = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  const n = Array.from({ length: ms }, (r, s) => s);
  for (; n.length; ) {
    const r = n.splice(Math.min(n.length - 1, Math.floor(t() * n.length)), 1)[0];
    if (!await e(r)) return r;
  }
  return null;
}
const Gl = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it. Your sats are kept on relays as before.", ql = "If a crash left a long gap in a lane and BitLogin's record of the counter is gone from every relay too, restore can miss what came after the gap. Those sats are still at the mint, but this wallet can't find them.", Yl = 2 ** 31 - 1 - 4096, Zl = 2 ** 31 - 2, Xl = 17375, Jl = 7375, Ql = 7376, Qn = "sat", tr = {
  mints: 5,
  proofsPerToken: 500,
  tokens: 500,
  /**
   * How many proofs this wallet writes into one token record. Kept small so that a record is well under the
   * 64 KB an ordinary NIP-44 message may hold, and under what relays take: another NIP-60 wallet can read it.
   */
  proofsWritten: 100
}, Or = /^[0-9a-f]+$/u, Ss = /^[0-9a-f]{64}$/u;
function de(e) {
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
function li(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.id != "string" || t.id.length < 2 || t.id.length > 66 || !Or.test(t.id) || typeof t.amount != "number" || !Number.isSafeInteger(t.amount) || t.amount <= 0 || typeof t.secret != "string" || t.secret.length === 0 || t.secret.length > 2048 || typeof t.C != "string" || t.C.length !== 66 || !Or.test(t.C) ? null : { id: t.id, amount: t.amount, secret: t.secret, C: t.C };
}
function fi(e, t = tr.proofsPerToken) {
  if (!Array.isArray(e) || e.length > t) return null;
  const n = [], r = /* @__PURE__ */ new Set();
  for (const s of e) {
    const o = li(s);
    if (!o || r.has(o.secret)) return null;
    r.add(o.secret), n.push(o);
  }
  return n;
}
const tf = (e) => e.reduce((t, n) => t + n.amount, 0), ks = "bitlogin-trial", _s = "bitlogin-counter", Is = "bitlogin-keys";
function ui(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) (!t.has(n.keysetId) || (n.at ?? 0) > (t.get(n.keysetId).at ?? 0)) && t.set(n.keysetId, { keysetId: n.keysetId, hash: n.hash, ...n.at ? { at: n.at } : {} });
  return [...t.values()].slice(0, 200);
}
function di(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = `${n.keysetId}:${n.lane}`;
    (t.get(r)?.next ?? 0) < n.next && t.set(r, { keysetId: n.keysetId, lane: n.lane, next: n.next });
  }
  return [...t.values()].slice(-200);
}
function ef(...e) {
  let t = [];
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = t.find((s) => s.mint === n.mint && s.keysetId === n.keysetId);
    (!r || r.at < n.at) && (t = Ns(t, n));
  }
  return t;
}
const Sn = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u;
function nf(e) {
  return JSON.stringify([
    ["privkey", e.privkey],
    ...e.mints.map((t) => ["mint", t]),
    ...(e.trials ?? []).map((t) => [ks, t.mint, t.keysetId, t.outcome, String(t.at)]),
    ...(e.counters ?? []).map((t) => [_s, t.keysetId, String(t.lane), String(t.next)]),
    ...(e.pins ?? []).map((t) => [Is, t.keysetId, t.hash, ...t.at ? [String(t.at)] : []])
  ]);
}
function hi(e) {
  const [, t, n, r, s] = e, o = de(t), i = Number(s);
  return !o || typeof n != "string" || !Sn.test(n) || r !== "passed" && r !== "failed" || !Number.isSafeInteger(i) || i <= 0 ? null : { mint: o, keysetId: n, outcome: r, at: i };
}
function Ns(e, t) {
  return [...(e ?? []).filter((r) => !(r.mint === t.mint && r.keysetId === t.keysetId)), t].slice(-50);
}
function rf(e) {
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
    if (a[0] === Is && typeof a[1] == "string" && Sn.test(a[1]) && typeof a[2] == "string" && /^[0-9a-f]{64}$/u.test(a[2]) && (i = ui(i, [{ keysetId: a[1], hash: a[2], ...Number.isSafeInteger(Number(a[3])) && Number(a[3]) > 0 ? { at: Number(a[3]) } : {} }])), !(!Array.isArray(a) || typeof a[0] != "string")) {
      if (a[0] === "privkey" && typeof a[1] == "string" && Ss.test(a[1]) && (n ||= a[1]), a[0] === "mint" && de(a[1]) && !r.includes(de(a[1])) && r.length < tr.mints && r.push(de(a[1])), a[0] === _s) {
        const [, c, f, l] = a, d = { keysetId: c, lane: Number(f), next: Number(l) };
        typeof c == "string" && Sn.test(c) && xs(d.lane) && Number.isSafeInteger(d.next) && d.next >= Es(d.lane) && d.next <= vs(d.lane) + 1 && (o = di(o, [d]));
      }
      if (a[0] === ks) {
        const c = hi(a);
        if (c) {
          const f = s.find((l) => l.mint === c.mint && l.keysetId === c.keysetId);
          (!f || f.at < c.at) && (s = Ns(s, c));
        }
      }
    }
  return n ? { privkey: n, mints: r, ...s.length ? { trials: s } : {}, ...o.length ? { counters: o } : {}, ...i.length ? { pins: i } : {} } : null;
}
function sf(e) {
  return JSON.stringify({ mint: e.mint, unit: Qn, proofs: e.proofs.map(({ id: t, amount: n, secret: r, C: s }) => ({ id: t, amount: n, secret: r, C: s })), ...e.del?.length ? { del: [...e.del] } : {} });
}
function of(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const n = t, r = de(n.mint), s = fi(n.proofs);
  if (!r || !s || n.unit !== void 0 && n.unit !== Qn) return null;
  const o = Array.isArray(n.del) ? n.del.filter((i) => typeof i == "string" && Ss.test(i)).slice(0, 200) : [];
  return { mint: r, proofs: s, del: o };
}
function af(e, t) {
  const n = new Set(e.flatMap((o) => o.del)), r = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...e].sort((i, a) => a.created_at - i.created_at || i.event.localeCompare(a.event))) {
    if (n.has(o.event) || t.has(o.event)) continue;
    const i = o.proofs.filter((a) => !r.has(a.secret));
    for (const a of i) r.add(a.secret);
    i.length && s.length < tr.tokens && s.push({ event: o.event, mint: o.mint, proofs: i });
  }
  return s;
}
function cf(e) {
  const t = typeof e.vr == "string" ? Bs(e.vr) : "";
  return JSON.stringify([
    ["direction", e.direction],
    ["amount", String(e.amount)],
    ["unit", Qn],
    ...t ? [["nswp:vr", t]] : [],
    ...(e.created ?? []).map((n) => ["e", n, "", "created"]),
    ...(e.destroyed ?? []).map((n) => ["e", n, "", "destroyed"])
  ]);
}
const At = (e) => {
  if (typeof e != "string") return "";
  const t = e.trim().toLowerCase().replace(/^lightning:/u, "");
  return t.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(t) ? t : "";
};
function Bs(e) {
  try {
    const t = new URL(e);
    return t.protocol === "https:" && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
function lf(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!Array.isArray(t)) return null;
  const n = (i) => t.find((a) => Array.isArray(a) && a[0] === i && typeof a[1] == "string")?.[1], r = n("direction"), s = Number(n("amount"));
  if (r !== "in" && r !== "out" || !Number.isSafeInteger(s) || s <= 0) return null;
  const o = Bs(n("nswp:vr") ?? "");
  return { direction: r, amount: s, ...o ? { vr: o } : {} };
}
class jt extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "TipError";
  }
}
const Lr = { min: 1, max: 1e6 }, it = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= Lr.min && e <= Lr.max ? e : 0, $r = { default: 1e3, steps: [1e3, 1e4, 1e5, 0] }, ff = (e) => $r.steps.includes(e) ? e : $r.default, uf = (e, t) => t !== 0 && e > t;
function pi(e) {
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
const er = /^(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/u, yi = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/u;
function nr(e, t = {}) {
  if (typeof e != "string" || e.length > 200) return "";
  const n = e.trim().toLowerCase(), r = n.lastIndexOf("@");
  if (r < 1) return "";
  const s = n.slice(0, r), o = n.slice(r + 1);
  return /^[a-z0-9._+-]{1,64}$/u.test(s) && (yi.test(o) || t.local && er.test(o)) ? n : "";
}
function df(e, t = {}) {
  try {
    const n = typeof e == "string" ? JSON.parse(e) : null;
    return n && typeof n == "object" ? nr(n.lud16, t) : "";
  } catch {
    return "";
  }
}
const gi = 8e3;
async function kn(e, t) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), gi);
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
const Os = (e, t) => {
  try {
    const n = new URL(String(e));
    return typeof e != "string" || e.length > 2e3 || n.username || n.password ? null : n.protocol === "https:" || t && n.protocol === "http:" && er.test(n.host) ? n : null;
  } catch {
    return null;
  }
};
async function hf(e, t = {}) {
  const n = Os(e, t.local === !0);
  if (!n || n.origin !== e) return { tip: "", publishers: [], share: "" };
  const r = await kn(t.fetch ?? ((o, i) => fetch(o, i)), `${n.origin}/.well-known/nswp.json`), s = r?.publishers && typeof r.publishers == "object" && !Array.isArray(r.publishers) ? Object.keys(r.publishers) : [];
  return { tip: nr(r?.tip, t), publishers: s.filter((o) => /^[0-9a-f]{64}$/u.test(o)).slice(0, 16), share: typeof r?.share == "string" && /^[0-9a-f]{64}$/u.test(r.share) ? r.share : "" };
}
async function pf(e, t, n = {}) {
  const r = n.local === !0, s = nr(e, { local: r }), o = it(t);
  if (!s || !o) throw new jt("no-address", "That is not a lightning address and an amount.");
  const i = n.fetch ?? ((N, M) => fetch(N, M)), [a, c] = [s.slice(0, s.lastIndexOf("@")), s.slice(s.lastIndexOf("@") + 1)], f = r && er.test(c) ? "http" : "https", l = await kn(i, `${f}://${c}/.well-known/lnurlp/${encodeURIComponent(a)}`);
  if (!l) throw new jt("unreachable", "That lightning address didn't answer. Nothing was spent.");
  const d = Os(l.callback, r);
  if (l.tag !== "payRequest" || !d) throw new jt("unreachable", "That lightning address didn't answer as one. Nothing was spent.");
  const u = o * 1e3, [h, y] = [Number(l.minSendable), Number(l.maxSendable)];
  if (!(Number.isFinite(h) && Number.isFinite(y) && h <= u && u <= y))
    throw new jt("refused-amount", "That lightning address doesn't take a payment of this size. Nothing was spent.");
  d.searchParams.set("amount", String(u));
  const p = typeof l.commentAllowed == "number" && Number.isSafeInteger(l.commentAllowed) ? Math.min(l.commentAllowed, 280) : 0, m = p >= 8 ? _n(n.note).slice(0, p) : "";
  m && d.searchParams.set("comment", m);
  const E = await kn(i, d.href), L = typeof E?.pr == "string" ? E.pr.trim().toLowerCase() : "";
  if (!L || L.length > 2e3 || !/^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(L)) throw new jt("unreachable", "That lightning address gave no invoice. Nothing was spent.");
  if (pi(L) !== o) throw new jt("wrong-invoice", "That lightning address answered with an invoice for a different amount. Nothing was spent.");
  return { invoice: L, note: m };
}
function _n(e) {
  return typeof e == "string" ? Array.from(e.normalize("NFC")).filter((t) => {
    const n = t.codePointAt(0);
    return n >= 32 && n !== 127 && !(n >= 8203 && n <= 8207) && !(n >= 8234 && n <= 8238) && !(n >= 8294 && n <= 8297);
  }).join("").trim().slice(0, 280) : "";
}
function yf(e, t) {
  let n = "";
  try {
    n = new URL(t).host;
  } catch {
    n = "";
  }
  const r = _n(e).slice(0, 60);
  return _n(`${r ? `A tip from ${r}` : "A tip"}${n ? `, in ${n}` : ""}`);
}
const Ft = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function en(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Me(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error("positive integer expected, got " + e);
}
function It(e, ...t) {
  if (!en(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function nn(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  Me(e.outputLen), Me(e.blockLen);
}
function Ce(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function bi(e, t) {
  It(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Ct(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function dn(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ct(e, t) {
  return e << 32 - t | e >>> t;
}
const Ls = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", wi = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Zt(e) {
  if (It(e), Ls)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += wi[e[n]];
  return t;
}
const ft = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function Tr(e) {
  if (e >= ft._0 && e <= ft._9)
    return e - ft._0;
  if (e >= ft.A && e <= ft.F)
    return e - (ft.A - 10);
  if (e >= ft.a && e <= ft.f)
    return e - (ft.a - 10);
}
function Ue(e) {
  if (typeof e != "string")
    throw new Error("hex string expected, got " + typeof e);
  if (Ls)
    return Uint8Array.fromHex(e);
  const t = e.length, n = t / 2;
  if (t % 2)
    throw new Error("hex string expected, got unpadded hex of length " + t);
  const r = new Uint8Array(n);
  for (let s = 0, o = 0; s < n; s++, o += 2) {
    const i = Tr(e.charCodeAt(o)), a = Tr(e.charCodeAt(o + 1));
    if (i === void 0 || a === void 0) {
      const c = e[o] + e[o + 1];
      throw new Error('hex string expected, got non-hex character "' + c + '" at index ' + o);
    }
    r[s] = i * 16 + a;
  }
  return r;
}
const mi = async () => {
};
async function gf(e, t, n) {
  let r = Date.now();
  for (let s = 0; s < e; s++) {
    n(s);
    const o = Date.now() - r;
    o >= 0 && o < t || (await mi(), r += o);
  }
}
function rr(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function pe(e) {
  return typeof e == "string" && (e = rr(e)), It(e), e;
}
function bf(e) {
  return typeof e == "string" && (e = rr(e)), It(e), e;
}
function lt(...e) {
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    It(s), t += s.length;
  }
  const n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function wf(e, t) {
  if (t !== void 0 && {}.toString.call(t) !== "[object Object]")
    throw new Error("options should be object or undefined");
  return Object.assign(e, t);
}
class $s {
}
function Ts(e) {
  const t = (r) => e().update(pe(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function rn(e = 32) {
  if (Ft && typeof Ft.getRandomValues == "function")
    return Ft.getRandomValues(new Uint8Array(e));
  if (Ft && typeof Ft.randomBytes == "function")
    return Uint8Array.from(Ft.randomBytes(e));
  throw new Error("crypto.getRandomValues must be defined");
}
function Ai(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, f = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + f, a, r);
}
function Ei(e, t, n) {
  return e & t ^ ~e & n;
}
function vi(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class Rs extends $s {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = dn(this.buffer);
  }
  update(t) {
    Ce(this), t = pe(t), It(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = dn(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ce(this), bi(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Ct(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    Ai(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = dn(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const f = c / 4, l = this.get();
    if (f > l.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < f; d++)
      a.setUint32(4 * d, l[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = a, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const gt = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Y = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]), _e = /* @__PURE__ */ BigInt(2 ** 32 - 1), Rr = /* @__PURE__ */ BigInt(32);
function xi(e, t = !1) {
  return t ? { h: Number(e & _e), l: Number(e >> Rr & _e) } : { h: Number(e >> Rr & _e) | 0, l: Number(e & _e) | 0 };
}
function Si(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = xi(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const Mr = (e, t, n) => e >>> n, Cr = (e, t, n) => e << 32 - n | t >>> n, zt = (e, t, n) => e >>> n | t << 32 - n, Vt = (e, t, n) => e << 32 - n | t >>> n, Ie = (e, t, n) => e << 64 - n | t >>> n - 32, Ne = (e, t, n) => e >>> n - 32 | t << 64 - n;
function ut(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const ki = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), _i = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, Ii = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Ni = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Bi = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Oi = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Li = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), bt = /* @__PURE__ */ new Uint32Array(64);
class $i extends Rs {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = gt[0] | 0, this.B = gt[1] | 0, this.C = gt[2] | 0, this.D = gt[3] | 0, this.E = gt[4] | 0, this.F = gt[5] | 0, this.G = gt[6] | 0, this.H = gt[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      bt[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const u = bt[d - 15], h = bt[d - 2], y = ct(u, 7) ^ ct(u, 18) ^ u >>> 3, p = ct(h, 17) ^ ct(h, 19) ^ h >>> 10;
      bt[d] = p + bt[d - 7] + y + bt[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: f, H: l } = this;
    for (let d = 0; d < 64; d++) {
      const u = ct(a, 6) ^ ct(a, 11) ^ ct(a, 25), h = l + u + Ei(a, c, f) + Li[d] + bt[d] | 0, p = (ct(r, 2) ^ ct(r, 13) ^ ct(r, 22)) + vi(r, s, o) | 0;
      l = f, f = c, c = a, a = i + h | 0, i = o, o = s, s = r, r = h + p | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, f = f + this.G | 0, l = l + this.H | 0, this.set(r, s, o, i, a, c, f, l);
  }
  roundClean() {
    Ct(bt);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Ct(this.buffer);
  }
}
const Ms = Si([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Ti = Ms[0], Ri = Ms[1], wt = /* @__PURE__ */ new Uint32Array(80), mt = /* @__PURE__ */ new Uint32Array(80);
class Mi extends Rs {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = Y[0] | 0, this.Al = Y[1] | 0, this.Bh = Y[2] | 0, this.Bl = Y[3] | 0, this.Ch = Y[4] | 0, this.Cl = Y[5] | 0, this.Dh = Y[6] | 0, this.Dl = Y[7] | 0, this.Eh = Y[8] | 0, this.El = Y[9] | 0, this.Fh = Y[10] | 0, this.Fl = Y[11] | 0, this.Gh = Y[12] | 0, this.Gl = Y[13] | 0, this.Hh = Y[14] | 0, this.Hl = Y[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: f, El: l, Fh: d, Fl: u, Gh: h, Gl: y, Hh: p, Hl: m } = this;
    return [t, n, r, s, o, i, a, c, f, l, d, u, h, y, p, m];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, f, l, d, u, h, y, p, m) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = f | 0, this.El = l | 0, this.Fh = d | 0, this.Fl = u | 0, this.Gh = h | 0, this.Gl = y | 0, this.Hh = p | 0, this.Hl = m | 0;
  }
  process(t, n) {
    for (let N = 0; N < 16; N++, n += 4)
      wt[N] = t.getUint32(n), mt[N] = t.getUint32(n += 4);
    for (let N = 16; N < 80; N++) {
      const M = wt[N - 15] | 0, P = mt[N - 15] | 0, H = zt(M, P, 1) ^ zt(M, P, 8) ^ Mr(M, P, 7), j = Vt(M, P, 1) ^ Vt(M, P, 8) ^ Cr(M, P, 7), R = wt[N - 2] | 0, I = mt[N - 2] | 0, K = zt(R, I, 19) ^ Ie(R, I, 61) ^ Mr(R, I, 6), U = Vt(R, I, 19) ^ Ne(R, I, 61) ^ Cr(R, I, 6), O = Ii(j, U, mt[N - 7], mt[N - 16]), w = Ni(O, H, K, wt[N - 7], wt[N - 16]);
      wt[N] = w | 0, mt[N] = O | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: f, Dl: l, Eh: d, El: u, Fh: h, Fl: y, Gh: p, Gl: m, Hh: E, Hl: L } = this;
    for (let N = 0; N < 80; N++) {
      const M = zt(d, u, 14) ^ zt(d, u, 18) ^ Ie(d, u, 41), P = Vt(d, u, 14) ^ Vt(d, u, 18) ^ Ne(d, u, 41), H = d & h ^ ~d & p, j = u & y ^ ~u & m, R = Bi(L, P, j, Ri[N], mt[N]), I = Oi(R, E, M, H, Ti[N], wt[N]), K = R | 0, U = zt(r, s, 28) ^ Ie(r, s, 34) ^ Ie(r, s, 39), O = Vt(r, s, 28) ^ Ne(r, s, 34) ^ Ne(r, s, 39), w = r & o ^ r & a ^ o & a, b = s & i ^ s & c ^ i & c;
      E = p | 0, L = m | 0, p = h | 0, m = y | 0, h = d | 0, y = u | 0, { h: d, l: u } = ut(f | 0, l | 0, I | 0, K | 0), f = a | 0, l = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const g = ki(K, O, b);
      r = _i(g, I, U, w), s = g | 0;
    }
    ({ h: r, l: s } = ut(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ut(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ut(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: f, l } = ut(this.Dh | 0, this.Dl | 0, f | 0, l | 0), { h: d, l: u } = ut(this.Eh | 0, this.El | 0, d | 0, u | 0), { h, l: y } = ut(this.Fh | 0, this.Fl | 0, h | 0, y | 0), { h: p, l: m } = ut(this.Gh | 0, this.Gl | 0, p | 0, m | 0), { h: E, l: L } = ut(this.Hh | 0, this.Hl | 0, E | 0, L | 0), this.set(r, s, o, i, a, c, f, l, d, u, h, y, p, m, E, L);
  }
  roundClean() {
    Ct(wt, mt);
  }
  destroy() {
    Ct(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
const yt = /* @__PURE__ */ Ts(() => new $i()), mf = /* @__PURE__ */ Ts(() => new Mi());
class Cs extends $s {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, nn(t);
    const r = pe(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), Ct(o);
  }
  update(t) {
    return Ce(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ce(this), It(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const re = (e, t, n) => new Cs(e, t).update(n).digest();
re.create = (e, t) => new Cs(e, t);
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const sr = /* @__PURE__ */ BigInt(0), In = /* @__PURE__ */ BigInt(1);
function De(e, t = "") {
  if (typeof e != "boolean") {
    const n = t && `"${t}"`;
    throw new Error(n + "expected boolean, got type=" + typeof e);
  }
  return e;
}
function Bt(e, t, n = "") {
  const r = en(e), s = e?.length, o = t !== void 0;
  if (!r || o && s !== t) {
    const i = n && `"${n}" `, a = o ? ` of length ${t}` : "", c = r ? `length=${s}` : `type=${typeof e}`;
    throw new Error(i + "expected Uint8Array" + a + ", got " + c);
  }
  return e;
}
function Be(e) {
  const t = e.toString(16);
  return t.length & 1 ? "0" + t : t;
}
function Us(e) {
  if (typeof e != "string")
    throw new Error("hex string expected, got " + typeof e);
  return e === "" ? sr : BigInt("0x" + e);
}
function se(e) {
  return Us(Zt(e));
}
function Ds(e) {
  return It(e), Us(Zt(Uint8Array.from(e).reverse()));
}
function sn(e, t) {
  return Ue(e.toString(16).padStart(t * 2, "0"));
}
function Hs(e, t) {
  return sn(e, t).reverse();
}
function G(e, t, n) {
  let r;
  if (typeof t == "string")
    try {
      r = Ue(t);
    } catch (o) {
      throw new Error(e + " must be hex string or Uint8Array, cause: " + o);
    }
  else if (en(t))
    r = Uint8Array.from(t);
  else
    throw new Error(e + " must be hex string or Uint8Array");
  const s = r.length;
  if (typeof n == "number" && s !== n)
    throw new Error(e + " of length " + n + " expected, got " + s);
  return r;
}
const hn = (e) => typeof e == "bigint" && sr <= e;
function Nn(e, t, n) {
  return hn(e) && hn(t) && hn(n) && t <= e && e < n;
}
function Ci(e, t, n, r) {
  if (!Nn(t, n, r))
    throw new Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Ps(e) {
  let t;
  for (t = 0; e > sr; e >>= In, t += 1)
    ;
  return t;
}
const me = (e) => (In << BigInt(e)) - In;
function Ui(e, t, n) {
  if (typeof e != "number" || e < 2)
    throw new Error("hashLen must be a number");
  if (typeof t != "number" || t < 2)
    throw new Error("qByteLen must be a number");
  if (typeof n != "function")
    throw new Error("hmacFn must be a function");
  const r = (h) => new Uint8Array(h), s = (h) => Uint8Array.of(h);
  let o = r(e), i = r(e), a = 0;
  const c = () => {
    o.fill(1), i.fill(0), a = 0;
  }, f = (...h) => n(i, o, ...h), l = (h = r(0)) => {
    i = f(s(0), h), o = f(), h.length !== 0 && (i = f(s(1), h), o = f());
  }, d = () => {
    if (a++ >= 1e3)
      throw new Error("drbg: tried 1000 values");
    let h = 0;
    const y = [];
    for (; h < t; ) {
      o = f();
      const p = o.slice();
      y.push(p), h += o.length;
    }
    return lt(...y);
  };
  return (h, y) => {
    c(), l(h);
    let p;
    for (; !(p = y(d())); )
      l();
    return c(), p;
  };
}
function or(e, t, n = {}) {
  if (!e || typeof e != "object")
    throw new Error("expected valid options object");
  function r(s, o, i) {
    const a = e[s];
    if (i && a === void 0)
      return;
    const c = typeof a;
    if (c !== o || a === null)
      throw new Error(`param "${s}" is invalid: expected ${o}, got ${c}`);
  }
  Object.entries(t).forEach(([s, o]) => r(s, o, !1)), Object.entries(n).forEach(([s, o]) => r(s, o, !0));
}
function Ur(e) {
  const t = /* @__PURE__ */ new WeakMap();
  return (n, ...r) => {
    const s = t.get(n);
    if (s !== void 0)
      return s;
    const o = e(n, ...r);
    return t.set(n, o), o;
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Q = BigInt(0), X = BigInt(1), Ot = /* @__PURE__ */ BigInt(2), Ks = /* @__PURE__ */ BigInt(3), js = /* @__PURE__ */ BigInt(4), Fs = /* @__PURE__ */ BigInt(5), Di = /* @__PURE__ */ BigInt(7), zs = /* @__PURE__ */ BigInt(8), Hi = /* @__PURE__ */ BigInt(9), Vs = /* @__PURE__ */ BigInt(16);
function nt(e, t) {
  const n = e % t;
  return n >= Q ? n : t + n;
}
function et(e, t, n) {
  let r = e;
  for (; t-- > Q; )
    r *= r, r %= n;
  return r;
}
function Dr(e, t) {
  if (e === Q)
    throw new Error("invert: expected non-zero number");
  if (t <= Q)
    throw new Error("invert: expected positive modulus, got " + t);
  let n = nt(e, t), r = t, s = Q, o = X;
  for (; n !== Q; ) {
    const a = r / n, c = r % n, f = s - o * a;
    r = n, n = c, s = o, o = f;
  }
  if (r !== X)
    throw new Error("invert: does not exist");
  return nt(s, t);
}
function ir(e, t, n) {
  if (!e.eql(e.sqr(t), n))
    throw new Error("Cannot find square root");
}
function Ws(e, t) {
  const n = (e.ORDER + X) / js, r = e.pow(t, n);
  return ir(e, r, t), r;
}
function Pi(e, t) {
  const n = (e.ORDER - Fs) / zs, r = e.mul(t, Ot), s = e.pow(r, n), o = e.mul(t, s), i = e.mul(e.mul(o, Ot), s), a = e.mul(o, e.sub(i, e.ONE));
  return ir(e, a, t), a;
}
function Ki(e) {
  const t = Ae(e), n = Gs(e), r = n(t, t.neg(t.ONE)), s = n(t, r), o = n(t, t.neg(r)), i = (e + Di) / Vs;
  return (a, c) => {
    let f = a.pow(c, i), l = a.mul(f, r);
    const d = a.mul(f, s), u = a.mul(f, o), h = a.eql(a.sqr(l), c), y = a.eql(a.sqr(d), c);
    f = a.cmov(f, l, h), l = a.cmov(u, d, y);
    const p = a.eql(a.sqr(l), c), m = a.cmov(f, l, p);
    return ir(a, m, c), m;
  };
}
function Gs(e) {
  if (e < Ks)
    throw new Error("sqrt is not defined for small field");
  let t = e - X, n = 0;
  for (; t % Ot === Q; )
    t /= Ot, n++;
  let r = Ot;
  const s = Ae(e);
  for (; Hr(s, r) === 1; )
    if (r++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1)
    return Ws;
  let o = s.pow(r, t);
  const i = (t + X) / Ot;
  return function(c, f) {
    if (c.is0(f))
      return f;
    if (Hr(c, f) !== 1)
      throw new Error("Cannot find square root");
    let l = n, d = c.mul(c.ONE, o), u = c.pow(f, t), h = c.pow(f, i);
    for (; !c.eql(u, c.ONE); ) {
      if (c.is0(u))
        return c.ZERO;
      let y = 1, p = c.sqr(u);
      for (; !c.eql(p, c.ONE); )
        if (y++, p = c.sqr(p), y === l)
          throw new Error("Cannot find square root");
      const m = X << BigInt(l - y - 1), E = c.pow(d, m);
      l = y, d = c.sqr(E), u = c.mul(u, d), h = c.mul(h, E);
    }
    return h;
  };
}
function ji(e) {
  return e % js === Ks ? Ws : e % zs === Fs ? Pi : e % Vs === Hi ? Ki(e) : Gs(e);
}
const Fi = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function zi(e) {
  const t = {
    ORDER: "bigint",
    MASK: "bigint",
    BYTES: "number",
    BITS: "number"
  }, n = Fi.reduce((r, s) => (r[s] = "function", r), t);
  return or(e, n), e;
}
function Vi(e, t, n) {
  if (n < Q)
    throw new Error("invalid exponent, negatives unsupported");
  if (n === Q)
    return e.ONE;
  if (n === X)
    return t;
  let r = e.ONE, s = t;
  for (; n > Q; )
    n & X && (r = e.mul(r, s)), s = e.sqr(s), n >>= X;
  return r;
}
function qs(e, t, n = !1) {
  const r = new Array(t.length).fill(n ? e.ZERO : void 0), s = t.reduce((i, a, c) => e.is0(a) ? i : (r[c] = i, e.mul(i, a)), e.ONE), o = e.inv(s);
  return t.reduceRight((i, a, c) => e.is0(a) ? i : (r[c] = e.mul(i, r[c]), e.mul(i, a)), o), r;
}
function Hr(e, t) {
  const n = (e.ORDER - X) / Ot, r = e.pow(t, n), s = e.eql(r, e.ONE), o = e.eql(r, e.ZERO), i = e.eql(r, e.neg(e.ONE));
  if (!s && !o && !i)
    throw new Error("invalid Legendre symbol result");
  return s ? 1 : o ? 0 : -1;
}
function Ys(e, t) {
  t !== void 0 && Me(t);
  const n = t !== void 0 ? t : e.toString(2).length, r = Math.ceil(n / 8);
  return { nBitLength: n, nByteLength: r };
}
function Ae(e, t, n = !1, r = {}) {
  if (e <= Q)
    throw new Error("invalid field: expected ORDER > 0, got " + e);
  let s, o, i = !1, a;
  if (typeof t == "object" && t != null) {
    if (r.sqrt || n)
      throw new Error("cannot specify opts in two arguments");
    const u = t;
    u.BITS && (s = u.BITS), u.sqrt && (o = u.sqrt), typeof u.isLE == "boolean" && (n = u.isLE), typeof u.modFromBytes == "boolean" && (i = u.modFromBytes), a = u.allowedLengths;
  } else
    typeof t == "number" && (s = t), r.sqrt && (o = r.sqrt);
  const { nBitLength: c, nByteLength: f } = Ys(e, s);
  if (f > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let l;
  const d = Object.freeze({
    ORDER: e,
    isLE: n,
    BITS: c,
    BYTES: f,
    MASK: me(c),
    ZERO: Q,
    ONE: X,
    allowedLengths: a,
    create: (u) => nt(u, e),
    isValid: (u) => {
      if (typeof u != "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof u);
      return Q <= u && u < e;
    },
    is0: (u) => u === Q,
    // is valid and invertible
    isValidNot0: (u) => !d.is0(u) && d.isValid(u),
    isOdd: (u) => (u & X) === X,
    neg: (u) => nt(-u, e),
    eql: (u, h) => u === h,
    sqr: (u) => nt(u * u, e),
    add: (u, h) => nt(u + h, e),
    sub: (u, h) => nt(u - h, e),
    mul: (u, h) => nt(u * h, e),
    pow: (u, h) => Vi(d, u, h),
    div: (u, h) => nt(u * Dr(h, e), e),
    // Same as above, but doesn't normalize
    sqrN: (u) => u * u,
    addN: (u, h) => u + h,
    subN: (u, h) => u - h,
    mulN: (u, h) => u * h,
    inv: (u) => Dr(u, e),
    sqrt: o || ((u) => (l || (l = ji(e)), l(d, u))),
    toBytes: (u) => n ? Hs(u, f) : sn(u, f),
    fromBytes: (u, h = !0) => {
      if (a) {
        if (!a.includes(u.length) || u.length > f)
          throw new Error("Field.fromBytes: expected " + a + " bytes, got " + u.length);
        const p = new Uint8Array(f);
        p.set(u, n ? 0 : p.length - u.length), u = p;
      }
      if (u.length !== f)
        throw new Error("Field.fromBytes: expected " + f + " bytes, got " + u.length);
      let y = n ? Ds(u) : se(u);
      if (i && (y = nt(y, e)), !h && !d.isValid(y))
        throw new Error("invalid field element: outside of range 0..ORDER");
      return y;
    },
    // TODO: we don't need it here, move out to separate fn
    invertBatch: (u) => qs(d, u),
    // We can't move this out because Fp6, Fp12 implement it
    // and it's unclear what to return in there.
    cmov: (u, h, y) => y ? h : u
  });
  return Object.freeze(d);
}
function Zs(e) {
  if (typeof e != "bigint")
    throw new Error("field order must be bigint");
  const t = e.toString(2).length;
  return Math.ceil(t / 8);
}
function Xs(e) {
  const t = Zs(e);
  return t + Math.ceil(t / 2);
}
function Js(e, t, n = !1) {
  const r = e.length, s = Zs(t), o = Xs(t);
  if (r < 16 || r < o || r > 1024)
    throw new Error("expected " + o + "-1024 bytes of input, got " + r);
  const i = n ? Ds(e) : se(e), a = nt(i, t - X) + X;
  return n ? Hs(a, s) : sn(a, s);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const te = BigInt(0), Lt = BigInt(1);
function He(e, t) {
  const n = t.negate();
  return e ? n : t;
}
function pn(e, t) {
  const n = qs(e.Fp, t.map((r) => r.Z));
  return t.map((r, s) => e.fromAffine(r.toAffine(n[s])));
}
function Qs(e, t) {
  if (!Number.isSafeInteger(e) || e <= 0 || e > t)
    throw new Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function yn(e, t) {
  Qs(e, t);
  const n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), s = 2 ** e, o = me(e), i = BigInt(e);
  return { windows: n, windowSize: r, mask: o, maxNumber: s, shiftBy: i };
}
function Pr(e, t, n) {
  const { windowSize: r, mask: s, maxNumber: o, shiftBy: i } = n;
  let a = Number(e & s), c = e >> i;
  a > r && (a -= o, c += Lt);
  const f = t * r, l = f + Math.abs(a) - 1, d = a === 0, u = a < 0, h = t % 2 !== 0;
  return { nextN: c, offset: l, isZero: d, isNeg: u, isNegF: h, offsetF: f };
}
function Wi(e, t) {
  if (!Array.isArray(e))
    throw new Error("array expected");
  e.forEach((n, r) => {
    if (!(n instanceof t))
      throw new Error("invalid point at index " + r);
  });
}
function Gi(e, t) {
  if (!Array.isArray(e))
    throw new Error("array of scalars expected");
  e.forEach((n, r) => {
    if (!t.isValid(n))
      throw new Error("invalid scalar at index " + r);
  });
}
const gn = /* @__PURE__ */ new WeakMap(), to = /* @__PURE__ */ new WeakMap();
function bn(e) {
  return to.get(e) || 1;
}
function Kr(e) {
  if (e !== te)
    throw new Error("invalid wNAF");
}
class qi {
  // Parametrized with a given Point class (not individual point)
  constructor(t, n) {
    this.BASE = t.BASE, this.ZERO = t.ZERO, this.Fn = t.Fn, this.bits = n;
  }
  // non-const time multiplication ladder
  _unsafeLadder(t, n, r = this.ZERO) {
    let s = t;
    for (; n > te; )
      n & Lt && (r = r.add(s)), s = s.double(), n >>= Lt;
    return r;
  }
  /**
   * Creates a wNAF precomputation window. Used for caching.
   * Default window size is set by `utils.precompute()` and is equal to 8.
   * Number of precomputed points depends on the curve size:
   * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
   * - 𝑊 is the window size
   * - 𝑛 is the bitlength of the curve order.
   * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
   * @param point Point instance
   * @param W window size
   * @returns precomputed point tables flattened to a single array
   */
  precomputeWindow(t, n) {
    const { windows: r, windowSize: s } = yn(n, this.bits), o = [];
    let i = t, a = i;
    for (let c = 0; c < r; c++) {
      a = i, o.push(a);
      for (let f = 1; f < s; f++)
        a = a.add(i), o.push(a);
      i = a.double();
    }
    return o;
  }
  /**
   * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
   * More compact implementation:
   * https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
   * @returns real and fake (for const-time) points
   */
  wNAF(t, n, r) {
    if (!this.Fn.isValid(r))
      throw new Error("invalid scalar");
    let s = this.ZERO, o = this.BASE;
    const i = yn(t, this.bits);
    for (let a = 0; a < i.windows; a++) {
      const { nextN: c, offset: f, isZero: l, isNeg: d, isNegF: u, offsetF: h } = Pr(r, a, i);
      r = c, l ? o = o.add(He(u, n[h])) : s = s.add(He(d, n[f]));
    }
    return Kr(r), { p: s, f: o };
  }
  /**
   * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
   * @param acc accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(t, n, r, s = this.ZERO) {
    const o = yn(t, this.bits);
    for (let i = 0; i < o.windows && r !== te; i++) {
      const { nextN: a, offset: c, isZero: f, isNeg: l } = Pr(r, i, o);
      if (r = a, !f) {
        const d = n[c];
        s = s.add(l ? d.negate() : d);
      }
    }
    return Kr(r), s;
  }
  getPrecomputes(t, n, r) {
    let s = gn.get(n);
    return s || (s = this.precomputeWindow(n, t), t !== 1 && (typeof r == "function" && (s = r(s)), gn.set(n, s))), s;
  }
  cached(t, n, r) {
    const s = bn(t);
    return this.wNAF(s, this.getPrecomputes(s, t, r), n);
  }
  unsafe(t, n, r, s) {
    const o = bn(t);
    return o === 1 ? this._unsafeLadder(t, n, s) : this.wNAFUnsafe(o, this.getPrecomputes(o, t, r), n, s);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(t, n) {
    Qs(n, this.bits), to.set(t, n), gn.delete(t);
  }
  hasCache(t) {
    return bn(t) !== 1;
  }
}
function Yi(e, t, n, r) {
  let s = t, o = e.ZERO, i = e.ZERO;
  for (; n > te || r > te; )
    n & Lt && (o = o.add(s)), r & Lt && (i = i.add(s)), s = s.double(), n >>= Lt, r >>= Lt;
  return { p1: o, p2: i };
}
function Zi(e, t, n, r) {
  Wi(n, e), Gi(r, t);
  const s = n.length, o = r.length;
  if (s !== o)
    throw new Error("arrays of points and scalars must have equal length");
  const i = e.ZERO, a = Ps(BigInt(s));
  let c = 1;
  a > 12 ? c = a - 3 : a > 4 ? c = a - 2 : a > 0 && (c = 2);
  const f = me(c), l = new Array(Number(f) + 1).fill(i), d = Math.floor((t.BITS - 1) / c) * c;
  let u = i;
  for (let h = d; h >= 0; h -= c) {
    l.fill(i);
    for (let p = 0; p < o; p++) {
      const m = r[p], E = Number(m >> BigInt(h) & f);
      l[E] = l[E].add(n[p]);
    }
    let y = i;
    for (let p = l.length - 1, m = i; p > 0; p--)
      m = m.add(l[p]), y = y.add(m);
    if (u = u.add(y), h !== 0)
      for (let p = 0; p < c; p++)
        u = u.double();
  }
  return u;
}
function jr(e, t, n) {
  if (t) {
    if (t.ORDER !== e)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return zi(t), t;
  } else
    return Ae(e, { isLE: n });
}
function Xi(e, t, n = {}, r) {
  if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object")
    throw new Error(`expected valid ${e} CURVE object`);
  for (const c of ["p", "n", "h"]) {
    const f = t[c];
    if (!(typeof f == "bigint" && f > te))
      throw new Error(`CURVE.${c} must be positive bigint`);
  }
  const s = jr(t.p, n.Fp, r), o = jr(t.n, n.Fn, r), a = ["Gx", "Gy", "a", "b"];
  for (const c of a)
    if (!s.isValid(t[c]))
      throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);
  return t = Object.freeze(Object.assign({}, t)), { CURVE: t, Fp: s, Fn: o };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Fr = (e, t) => (e + (e >= 0 ? t : -t) / eo) / t;
function Ji(e, t, n) {
  const [[r, s], [o, i]] = t, a = Fr(i * e, n), c = Fr(-s * e, n);
  let f = e - a * r - c * o, l = -a * s - c * i;
  const d = f < ht, u = l < ht;
  d && (f = -f), u && (l = -l);
  const h = me(Math.ceil(Ps(n) / 2)) + Xt;
  if (f < ht || f >= h || l < ht || l >= h)
    throw new Error("splitScalar (endomorphism): failed, k=" + e);
  return { k1neg: d, k1: f, k2neg: u, k2: l };
}
function Bn(e) {
  if (!["compact", "recovered", "der"].includes(e))
    throw new Error('Signature format must be "compact", "recovered", or "der"');
  return e;
}
function wn(e, t) {
  const n = {};
  for (let r of Object.keys(t))
    n[r] = e[r] === void 0 ? t[r] : e[r];
  return De(n.lowS, "lowS"), De(n.prehash, "prehash"), n.format !== void 0 && Bn(n.format), n;
}
class Qi extends Error {
  constructor(t = "") {
    super(t);
  }
}
const dt = {
  // asn.1 DER encoding utils
  Err: Qi,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (e, t) => {
      const { Err: n } = dt;
      if (e < 0 || e > 256)
        throw new n("tlv.encode: wrong tag");
      if (t.length & 1)
        throw new n("tlv.encode: unpadded data");
      const r = t.length / 2, s = Be(r);
      if (s.length / 2 & 128)
        throw new n("tlv.encode: long form length too big");
      const o = r > 127 ? Be(s.length / 2 | 128) : "";
      return Be(e) + o + s + t;
    },
    // v - value, l - left bytes (unparsed)
    decode(e, t) {
      const { Err: n } = dt;
      let r = 0;
      if (e < 0 || e > 256)
        throw new n("tlv.encode: wrong tag");
      if (t.length < 2 || t[r++] !== e)
        throw new n("tlv.decode: wrong tlv");
      const s = t[r++], o = !!(s & 128);
      let i = 0;
      if (!o)
        i = s;
      else {
        const c = s & 127;
        if (!c)
          throw new n("tlv.decode(long): indefinite length not supported");
        if (c > 4)
          throw new n("tlv.decode(long): byte length is too big");
        const f = t.subarray(r, r + c);
        if (f.length !== c)
          throw new n("tlv.decode: length bytes not complete");
        if (f[0] === 0)
          throw new n("tlv.decode(long): zero leftmost byte");
        for (const l of f)
          i = i << 8 | l;
        if (r += c, i < 128)
          throw new n("tlv.decode(long): not minimal encoding");
      }
      const a = t.subarray(r, r + i);
      if (a.length !== i)
        throw new n("tlv.decode: wrong value length");
      return { v: a, l: t.subarray(r + i) };
    }
  },
  // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
  // since we always use positive integers here. It must always be empty:
  // - add zero byte if exists
  // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
  _int: {
    encode(e) {
      const { Err: t } = dt;
      if (e < ht)
        throw new t("integer: negative integers are not allowed");
      let n = Be(e);
      if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1)
        throw new t("unexpected DER parsing assertion: unpadded hex");
      return n;
    },
    decode(e) {
      const { Err: t } = dt;
      if (e[0] & 128)
        throw new t("invalid signature integer: negative");
      if (e[0] === 0 && !(e[1] & 128))
        throw new t("invalid signature integer: unnecessary leading zero");
      return se(e);
    }
  },
  toSig(e) {
    const { Err: t, _int: n, _tlv: r } = dt, s = G("signature", e), { v: o, l: i } = r.decode(48, s);
    if (i.length)
      throw new t("invalid signature: left bytes after parsing");
    const { v: a, l: c } = r.decode(2, o), { v: f, l } = r.decode(2, c);
    if (l.length)
      throw new t("invalid signature: left bytes after parsing");
    return { r: n.decode(a), s: n.decode(f) };
  },
  hexFromSig(e) {
    const { _tlv: t, _int: n } = dt, r = t.encode(2, n.encode(e.r)), s = t.encode(2, n.encode(e.s)), o = r + s;
    return t.encode(48, o);
  }
}, ht = BigInt(0), Xt = BigInt(1), eo = BigInt(2), Oe = BigInt(3), ta = BigInt(4);
function $t(e, t) {
  const { BYTES: n } = e;
  let r;
  if (typeof t == "bigint")
    r = t;
  else {
    let s = G("private key", t);
    try {
      r = e.fromBytes(s);
    } catch {
      throw new Error(`invalid private key: expected ui8a of size ${n}, got ${typeof t}`);
    }
  }
  if (!e.isValidNot0(r))
    throw new Error("invalid private key: out of range [1..N-1]");
  return r;
}
function ea(e, t = {}) {
  const n = Xi("weierstrass", e, t), { Fp: r, Fn: s } = n;
  let o = n.CURVE;
  const { h: i, n: a } = o;
  or(t, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    wrapPrivateKey: "boolean"
  });
  const { endo: c } = t;
  if (c && (!r.is0(o.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises)))
    throw new Error('invalid endo: expected "beta": bigint and "basises": array');
  const f = ro(r, s);
  function l() {
    if (!r.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function d(O, w, b) {
    const { x: g, y: A } = w.toAffine(), v = r.toBytes(g);
    if (De(b, "isCompressed"), b) {
      l();
      const k = !r.isOdd(A);
      return lt(no(k), v);
    } else
      return lt(Uint8Array.of(4), v, r.toBytes(A));
  }
  function u(O) {
    Bt(O, void 0, "Point");
    const { publicKey: w, publicKeyUncompressed: b } = f, g = O.length, A = O[0], v = O.subarray(1);
    if (g === w && (A === 2 || A === 3)) {
      const k = r.fromBytes(v);
      if (!r.isValid(k))
        throw new Error("bad point: is not on curve, wrong x");
      const S = p(k);
      let x;
      try {
        x = r.sqrt(S);
      } catch (F) {
        const D = F instanceof Error ? ": " + F.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + D);
      }
      l();
      const _ = r.isOdd(x);
      return (A & 1) === 1 !== _ && (x = r.neg(x)), { x: k, y: x };
    } else if (g === b && A === 4) {
      const k = r.BYTES, S = r.fromBytes(v.subarray(0, k)), x = r.fromBytes(v.subarray(k, k * 2));
      if (!m(S, x))
        throw new Error("bad point: is not on curve");
      return { x: S, y: x };
    } else
      throw new Error(`bad point: got length ${g}, expected compressed=${w} or uncompressed=${b}`);
  }
  const h = t.toBytes || d, y = t.fromBytes || u;
  function p(O) {
    const w = r.sqr(O), b = r.mul(w, O);
    return r.add(r.add(b, r.mul(O, o.a)), o.b);
  }
  function m(O, w) {
    const b = r.sqr(w), g = p(O);
    return r.eql(b, g);
  }
  if (!m(o.Gx, o.Gy))
    throw new Error("bad curve params: generator point");
  const E = r.mul(r.pow(o.a, Oe), ta), L = r.mul(r.sqr(o.b), BigInt(27));
  if (r.is0(r.add(E, L)))
    throw new Error("bad curve params: a or b");
  function N(O, w, b = !1) {
    if (!r.isValid(w) || b && r.is0(w))
      throw new Error(`bad point coordinate ${O}`);
    return w;
  }
  function M(O) {
    if (!(O instanceof I))
      throw new Error("ProjectivePoint expected");
  }
  function P(O) {
    if (!c || !c.basises)
      throw new Error("no endo");
    return Ji(O, c.basises, s.ORDER);
  }
  const H = Ur((O, w) => {
    const { X: b, Y: g, Z: A } = O;
    if (r.eql(A, r.ONE))
      return { x: b, y: g };
    const v = O.is0();
    w == null && (w = v ? r.ONE : r.inv(A));
    const k = r.mul(b, w), S = r.mul(g, w), x = r.mul(A, w);
    if (v)
      return { x: r.ZERO, y: r.ZERO };
    if (!r.eql(x, r.ONE))
      throw new Error("invZ was invalid");
    return { x: k, y: S };
  }), j = Ur((O) => {
    if (O.is0()) {
      if (t.allowInfinityPoint && !r.is0(O.Y))
        return;
      throw new Error("bad point: ZERO");
    }
    const { x: w, y: b } = O.toAffine();
    if (!r.isValid(w) || !r.isValid(b))
      throw new Error("bad point: x or y not field elements");
    if (!m(w, b))
      throw new Error("bad point: equation left != right");
    if (!O.isTorsionFree())
      throw new Error("bad point: not in prime-order subgroup");
    return !0;
  });
  function R(O, w, b, g, A) {
    return b = new I(r.mul(b.X, O), b.Y, b.Z), w = He(g, w), b = He(A, b), w.add(b);
  }
  class I {
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(w, b, g) {
      this.X = N("x", w), this.Y = N("y", b, !0), this.Z = N("z", g), Object.freeze(this);
    }
    static CURVE() {
      return o;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(w) {
      const { x: b, y: g } = w || {};
      if (!w || !r.isValid(b) || !r.isValid(g))
        throw new Error("invalid affine point");
      if (w instanceof I)
        throw new Error("projective point not allowed");
      return r.is0(b) && r.is0(g) ? I.ZERO : new I(b, g, r.ONE);
    }
    static fromBytes(w) {
      const b = I.fromAffine(y(Bt(w, void 0, "point")));
      return b.assertValidity(), b;
    }
    static fromHex(w) {
      return I.fromBytes(G("pointHex", w));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     *
     * @param windowSize
     * @param isLazy true will defer table computation until the first multiplication
     * @returns
     */
    precompute(w = 8, b = !0) {
      return U.createCache(this, w), b || this.multiply(Oe), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      j(this);
    }
    hasEvenY() {
      const { y: w } = this.toAffine();
      if (!r.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !r.isOdd(w);
    }
    /** Compare one point to another. */
    equals(w) {
      M(w);
      const { X: b, Y: g, Z: A } = this, { X: v, Y: k, Z: S } = w, x = r.eql(r.mul(b, S), r.mul(v, A)), _ = r.eql(r.mul(g, S), r.mul(k, A));
      return x && _;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new I(this.X, r.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: w, b } = o, g = r.mul(b, Oe), { X: A, Y: v, Z: k } = this;
      let S = r.ZERO, x = r.ZERO, _ = r.ZERO, B = r.mul(A, A), F = r.mul(v, v), D = r.mul(k, k), $ = r.mul(A, v);
      return $ = r.add($, $), _ = r.mul(A, k), _ = r.add(_, _), S = r.mul(w, _), x = r.mul(g, D), x = r.add(S, x), S = r.sub(F, x), x = r.add(F, x), x = r.mul(S, x), S = r.mul($, S), _ = r.mul(g, _), D = r.mul(w, D), $ = r.sub(B, D), $ = r.mul(w, $), $ = r.add($, _), _ = r.add(B, B), B = r.add(_, B), B = r.add(B, D), B = r.mul(B, $), x = r.add(x, B), D = r.mul(v, k), D = r.add(D, D), B = r.mul(D, $), S = r.sub(S, B), _ = r.mul(D, F), _ = r.add(_, _), _ = r.add(_, _), new I(S, x, _);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(w) {
      M(w);
      const { X: b, Y: g, Z: A } = this, { X: v, Y: k, Z: S } = w;
      let x = r.ZERO, _ = r.ZERO, B = r.ZERO;
      const F = o.a, D = r.mul(o.b, Oe);
      let $ = r.mul(b, v), z = r.mul(g, k), W = r.mul(A, S), J = r.add(b, g), V = r.add(v, k);
      J = r.mul(J, V), V = r.add($, z), J = r.sub(J, V), V = r.add(b, A);
      let q = r.add(v, S);
      return V = r.mul(V, q), q = r.add($, W), V = r.sub(V, q), q = r.add(g, A), x = r.add(k, S), q = r.mul(q, x), x = r.add(z, W), q = r.sub(q, x), B = r.mul(F, V), x = r.mul(D, W), B = r.add(x, B), x = r.sub(z, B), B = r.add(z, B), _ = r.mul(x, B), z = r.add($, $), z = r.add(z, $), W = r.mul(F, W), V = r.mul(D, V), z = r.add(z, W), W = r.sub($, W), W = r.mul(F, W), V = r.add(V, W), $ = r.mul(z, V), _ = r.add(_, $), $ = r.mul(q, V), x = r.mul(J, x), x = r.sub(x, $), $ = r.mul(J, z), B = r.mul(q, B), B = r.add(B, $), new I(x, _, B);
    }
    subtract(w) {
      return this.add(w.negate());
    }
    is0() {
      return this.equals(I.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses wNAF method. Windowed method may be 10% faster,
     * but takes 2x longer to generate and consumes 2x memory.
     * Uses precomputes when available.
     * Uses endomorphism for Koblitz curves.
     * @param scalar by which the point would be multiplied
     * @returns New point
     */
    multiply(w) {
      const { endo: b } = t;
      if (!s.isValidNot0(w))
        throw new Error("invalid scalar: out of range");
      let g, A;
      const v = (k) => U.cached(this, k, (S) => pn(I, S));
      if (b) {
        const { k1neg: k, k1: S, k2neg: x, k2: _ } = P(w), { p: B, f: F } = v(S), { p: D, f: $ } = v(_);
        A = F.add($), g = R(b.beta, B, D, k, x);
      } else {
        const { p: k, f: S } = v(w);
        g = k, A = S;
      }
      return pn(I, [g, A])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(w) {
      const { endo: b } = t, g = this;
      if (!s.isValid(w))
        throw new Error("invalid scalar: out of range");
      if (w === ht || g.is0())
        return I.ZERO;
      if (w === Xt)
        return g;
      if (U.hasCache(this))
        return this.multiply(w);
      if (b) {
        const { k1neg: A, k1: v, k2neg: k, k2: S } = P(w), { p1: x, p2: _ } = Yi(I, g, v, S);
        return R(b.beta, x, _, A, k);
      } else
        return U.unsafe(g, w);
    }
    multiplyAndAddUnsafe(w, b, g) {
      const A = this.multiplyUnsafe(b).add(w.multiplyUnsafe(g));
      return A.is0() ? void 0 : A;
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(w) {
      return H(this, w);
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: w } = t;
      return i === Xt ? !0 : w ? w(I, this) : U.unsafe(this, a).is0();
    }
    clearCofactor() {
      const { clearCofactor: w } = t;
      return i === Xt ? this : w ? w(I, this) : this.multiplyUnsafe(i);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(i).is0();
    }
    toBytes(w = !0) {
      return De(w, "isCompressed"), this.assertValidity(), h(I, this, w);
    }
    toHex(w = !0) {
      return Zt(this.toBytes(w));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
    // TODO: remove
    get px() {
      return this.X;
    }
    get py() {
      return this.X;
    }
    get pz() {
      return this.Z;
    }
    toRawBytes(w = !0) {
      return this.toBytes(w);
    }
    _setWindowSize(w) {
      this.precompute(w);
    }
    static normalizeZ(w) {
      return pn(I, w);
    }
    static msm(w, b) {
      return Zi(I, s, w, b);
    }
    static fromPrivateKey(w) {
      return I.BASE.multiply($t(s, w));
    }
  }
  I.BASE = new I(o.Gx, o.Gy, r.ONE), I.ZERO = new I(r.ZERO, r.ONE, r.ZERO), I.Fp = r, I.Fn = s;
  const K = s.BITS, U = new qi(I, t.endo ? Math.ceil(K / 2) : K);
  return I.BASE.precompute(8), I;
}
function no(e) {
  return Uint8Array.of(e ? 2 : 3);
}
function ro(e, t) {
  return {
    secretKey: t.BYTES,
    publicKey: 1 + e.BYTES,
    publicKeyUncompressed: 1 + 2 * e.BYTES,
    publicKeyHasPrefix: !0,
    signature: 2 * t.BYTES
  };
}
function na(e, t = {}) {
  const { Fn: n } = e, r = t.randomBytes || rn, s = Object.assign(ro(e.Fp, n), { seed: Xs(n.ORDER) });
  function o(h) {
    try {
      return !!$t(n, h);
    } catch {
      return !1;
    }
  }
  function i(h, y) {
    const { publicKey: p, publicKeyUncompressed: m } = s;
    try {
      const E = h.length;
      return y === !0 && E !== p || y === !1 && E !== m ? !1 : !!e.fromBytes(h);
    } catch {
      return !1;
    }
  }
  function a(h = r(s.seed)) {
    return Js(Bt(h, s.seed, "seed"), n.ORDER);
  }
  function c(h, y = !0) {
    return e.BASE.multiply($t(n, h)).toBytes(y);
  }
  function f(h) {
    const y = a(h);
    return { secretKey: y, publicKey: c(y) };
  }
  function l(h) {
    if (typeof h == "bigint")
      return !1;
    if (h instanceof e)
      return !0;
    const { secretKey: y, publicKey: p, publicKeyUncompressed: m } = s;
    if (n.allowedLengths || y === p)
      return;
    const E = G("key", h).length;
    return E === p || E === m;
  }
  function d(h, y, p = !0) {
    if (l(h) === !0)
      throw new Error("first arg must be private key");
    if (l(y) === !1)
      throw new Error("second arg must be public key");
    const m = $t(n, h);
    return e.fromHex(y).multiply(m).toBytes(p);
  }
  return Object.freeze({ getPublicKey: c, getSharedSecret: d, keygen: f, Point: e, utils: {
    isValidSecretKey: o,
    isValidPublicKey: i,
    randomSecretKey: a,
    // TODO: remove
    isValidPrivateKey: o,
    randomPrivateKey: a,
    normPrivateKeyToScalar: (h) => $t(n, h),
    precompute(h = 8, y = e.BASE) {
      return y.precompute(h, !1);
    }
  }, lengths: s });
}
function ra(e, t, n = {}) {
  nn(t), or(n, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const r = n.randomBytes || rn, s = n.hmac || ((b, ...g) => re(t, b, lt(...g))), { Fp: o, Fn: i } = e, { ORDER: a, BITS: c } = i, { keygen: f, getPublicKey: l, getSharedSecret: d, utils: u, lengths: h } = na(e, n), y = {
    prehash: !1,
    lowS: typeof n.lowS == "boolean" ? n.lowS : !1,
    format: void 0,
    //'compact' as ECDSASigFormat,
    extraEntropy: !1
  }, p = "compact";
  function m(b) {
    const g = a >> Xt;
    return b > g;
  }
  function E(b, g) {
    if (!i.isValidNot0(g))
      throw new Error(`invalid signature ${b}: out of range 1..Point.Fn.ORDER`);
    return g;
  }
  function L(b, g) {
    Bn(g);
    const A = h.signature, v = g === "compact" ? A : g === "recovered" ? A + 1 : void 0;
    return Bt(b, v, `${g} signature`);
  }
  class N {
    constructor(g, A, v) {
      this.r = E("r", g), this.s = E("s", A), v != null && (this.recovery = v), Object.freeze(this);
    }
    static fromBytes(g, A = p) {
      L(g, A);
      let v;
      if (A === "der") {
        const { r: _, s: B } = dt.toSig(Bt(g));
        return new N(_, B);
      }
      A === "recovered" && (v = g[0], A = "compact", g = g.subarray(1));
      const k = i.BYTES, S = g.subarray(0, k), x = g.subarray(k, k * 2);
      return new N(i.fromBytes(S), i.fromBytes(x), v);
    }
    static fromHex(g, A) {
      return this.fromBytes(Ue(g), A);
    }
    addRecoveryBit(g) {
      return new N(this.r, this.s, g);
    }
    recoverPublicKey(g) {
      const A = o.ORDER, { r: v, s: k, recovery: S } = this;
      if (S == null || ![0, 1, 2, 3].includes(S))
        throw new Error("recovery id invalid");
      if (a * eo < A && S > 1)
        throw new Error("recovery id is ambiguous for h>1 curve");
      const _ = S === 2 || S === 3 ? v + a : v;
      if (!o.isValid(_))
        throw new Error("recovery id 2 or 3 invalid");
      const B = o.toBytes(_), F = e.fromBytes(lt(no((S & 1) === 0), B)), D = i.inv(_), $ = P(G("msgHash", g)), z = i.create(-$ * D), W = i.create(k * D), J = e.BASE.multiplyUnsafe(z).add(F.multiplyUnsafe(W));
      if (J.is0())
        throw new Error("point at infinify");
      return J.assertValidity(), J;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return m(this.s);
    }
    toBytes(g = p) {
      if (Bn(g), g === "der")
        return Ue(dt.hexFromSig(this));
      const A = i.toBytes(this.r), v = i.toBytes(this.s);
      if (g === "recovered") {
        if (this.recovery == null)
          throw new Error("recovery bit must be present");
        return lt(Uint8Array.of(this.recovery), A, v);
      }
      return lt(A, v);
    }
    toHex(g) {
      return Zt(this.toBytes(g));
    }
    // TODO: remove
    assertValidity() {
    }
    static fromCompact(g) {
      return N.fromBytes(G("sig", g), "compact");
    }
    static fromDER(g) {
      return N.fromBytes(G("sig", g), "der");
    }
    normalizeS() {
      return this.hasHighS() ? new N(this.r, i.neg(this.s), this.recovery) : this;
    }
    toDERRawBytes() {
      return this.toBytes("der");
    }
    toDERHex() {
      return Zt(this.toBytes("der"));
    }
    toCompactRawBytes() {
      return this.toBytes("compact");
    }
    toCompactHex() {
      return Zt(this.toBytes("compact"));
    }
  }
  const M = n.bits2int || function(g) {
    if (g.length > 8192)
      throw new Error("input is too large");
    const A = se(g), v = g.length * 8 - c;
    return v > 0 ? A >> BigInt(v) : A;
  }, P = n.bits2int_modN || function(g) {
    return i.create(M(g));
  }, H = me(c);
  function j(b) {
    return Ci("num < 2^" + c, b, ht, H), i.toBytes(b);
  }
  function R(b, g) {
    return Bt(b, void 0, "message"), g ? Bt(t(b), void 0, "prehashed message") : b;
  }
  function I(b, g, A) {
    if (["recovered", "canonical"].some((z) => z in A))
      throw new Error("sign() legacy options not supported");
    const { lowS: v, prehash: k, extraEntropy: S } = wn(A, y);
    b = R(b, k);
    const x = P(b), _ = $t(i, g), B = [j(_), j(x)];
    if (S != null && S !== !1) {
      const z = S === !0 ? r(h.secretKey) : S;
      B.push(G("extraEntropy", z));
    }
    const F = lt(...B), D = x;
    function $(z) {
      const W = M(z);
      if (!i.isValidNot0(W))
        return;
      const J = i.inv(W), V = e.BASE.multiply(W).toAffine(), q = i.create(V.x);
      if (q === ht)
        return;
      const ke = i.create(J * i.create(D + q * _));
      if (ke === ht)
        return;
      let Nr = (V.x === q ? 0 : 2) | Number(V.y & Xt), Br = ke;
      return v && m(ke) && (Br = i.neg(ke), Nr ^= 1), new N(q, Br, Nr);
    }
    return { seed: F, k2sig: $ };
  }
  function K(b, g, A = {}) {
    b = G("message", b);
    const { seed: v, k2sig: k } = I(b, g, A);
    return Ui(t.outputLen, i.BYTES, s)(v, k);
  }
  function U(b) {
    let g;
    const A = typeof b == "string" || en(b), v = !A && b !== null && typeof b == "object" && typeof b.r == "bigint" && typeof b.s == "bigint";
    if (!A && !v)
      throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    if (v)
      g = new N(b.r, b.s);
    else if (A) {
      try {
        g = N.fromBytes(G("sig", b), "der");
      } catch (k) {
        if (!(k instanceof dt.Err))
          throw k;
      }
      if (!g)
        try {
          g = N.fromBytes(G("sig", b), "compact");
        } catch {
          return !1;
        }
    }
    return g || !1;
  }
  function O(b, g, A, v = {}) {
    const { lowS: k, prehash: S, format: x } = wn(v, y);
    if (A = G("publicKey", A), g = R(G("message", g), S), "strict" in v)
      throw new Error("options.strict was renamed to lowS");
    const _ = x === void 0 ? U(b) : N.fromBytes(G("sig", b), x);
    if (_ === !1)
      return !1;
    try {
      const B = e.fromBytes(A);
      if (k && _.hasHighS())
        return !1;
      const { r: F, s: D } = _, $ = P(g), z = i.inv(D), W = i.create($ * z), J = i.create(F * z), V = e.BASE.multiplyUnsafe(W).add(B.multiplyUnsafe(J));
      return V.is0() ? !1 : i.create(V.x) === F;
    } catch {
      return !1;
    }
  }
  function w(b, g, A = {}) {
    const { prehash: v } = wn(A, y);
    return g = R(g, v), N.fromBytes(b, "recovered").recoverPublicKey(g).toBytes();
  }
  return Object.freeze({
    keygen: f,
    getPublicKey: l,
    getSharedSecret: d,
    utils: u,
    lengths: h,
    Point: e,
    sign: K,
    verify: O,
    recoverPublicKey: w,
    Signature: N,
    hash: t
  });
}
function sa(e) {
  const t = {
    a: e.a,
    b: e.b,
    p: e.Fp.ORDER,
    n: e.n,
    h: e.h,
    Gx: e.Gx,
    Gy: e.Gy
  }, n = e.Fp;
  let r = e.allowedPrivateKeyLengths ? Array.from(new Set(e.allowedPrivateKeyLengths.map((i) => Math.ceil(i / 2)))) : void 0;
  const s = Ae(t.n, {
    BITS: e.nBitLength,
    allowedLengths: r,
    modFromBytes: e.wrapPrivateKey
  }), o = {
    Fp: n,
    Fn: s,
    allowInfinityPoint: e.allowInfinityPoint,
    endo: e.endo,
    isTorsionFree: e.isTorsionFree,
    clearCofactor: e.clearCofactor,
    fromBytes: e.fromBytes,
    toBytes: e.toBytes
  };
  return { CURVE: t, curveOpts: o };
}
function oa(e) {
  const { CURVE: t, curveOpts: n } = sa(e), r = {
    hmac: e.hmac,
    randomBytes: e.randomBytes,
    lowS: e.lowS,
    bits2int: e.bits2int,
    bits2int_modN: e.bits2int_modN
  };
  return { CURVE: t, curveOpts: n, hash: e.hash, ecdsaOpts: r };
}
function ia(e, t) {
  const n = t.Point;
  return Object.assign({}, t, {
    ProjectivePoint: n,
    CURVE: Object.assign({}, e, Ys(n.Fn.ORDER, n.Fn.BITS))
  });
}
function aa(e) {
  const { CURVE: t, curveOpts: n, hash: r, ecdsaOpts: s } = oa(e), o = ea(t, n), i = ra(o, r, s);
  return ia(e, i);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function ca(e, t) {
  const n = (r) => aa({ ...e, hash: r });
  return { ...n(t), create: n };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ee = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, la = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, fa = /* @__PURE__ */ BigInt(0), zr = /* @__PURE__ */ BigInt(1), On = /* @__PURE__ */ BigInt(2);
function ua(e) {
  const t = ee.p, n = BigInt(3), r = BigInt(6), s = BigInt(11), o = BigInt(22), i = BigInt(23), a = BigInt(44), c = BigInt(88), f = e * e * e % t, l = f * f * e % t, d = et(l, n, t) * l % t, u = et(d, n, t) * l % t, h = et(u, On, t) * f % t, y = et(h, s, t) * h % t, p = et(y, o, t) * y % t, m = et(p, a, t) * p % t, E = et(m, c, t) * m % t, L = et(E, a, t) * p % t, N = et(L, n, t) * l % t, M = et(N, i, t) * y % t, P = et(M, r, t) * f % t, H = et(P, On, t);
  if (!Pe.eql(Pe.sqr(H), e))
    throw new Error("Cannot find square root");
  return H;
}
const Pe = Ae(ee.p, { sqrt: ua }), Ee = ca({ ...ee, Fp: Pe, lowS: !0, endo: la }, yt), Vr = {};
function Ke(e, ...t) {
  let n = Vr[e];
  if (n === void 0) {
    const r = yt(rr(e));
    n = lt(r, r), Vr[e] = n;
  }
  return yt(lt(n, ...t));
}
const ar = (e) => e.toBytes(!0).slice(1), oe = Ee.Point, cr = (e) => e % On === fa;
function Ln(e) {
  const { Fn: t, BASE: n } = oe, r = $t(t, e), s = n.multiply(r);
  return { scalar: cr(s.y) ? r : t.neg(r), bytes: ar(s) };
}
function so(e) {
  const t = Pe;
  if (!t.isValidNot0(e))
    throw new Error("invalid x: Fail if x ≥ p");
  const n = t.create(e * e), r = t.create(n * e + BigInt(7));
  let s = t.sqrt(r);
  cr(s) || (s = t.neg(s));
  const o = oe.fromAffine({ x: e, y: s });
  return o.assertValidity(), o;
}
const he = se;
function oo(...e) {
  return oe.Fn.create(he(Ke("BIP0340/challenge", ...e)));
}
function Wr(e) {
  return Ln(e).bytes;
}
function da(e, t, n = rn(32)) {
  const { Fn: r } = oe, s = G("message", e), { bytes: o, scalar: i } = Ln(t), a = G("auxRand", n, 32), c = r.toBytes(i ^ he(Ke("BIP0340/aux", a))), f = Ke("BIP0340/nonce", c, o, s), { bytes: l, scalar: d } = Ln(f), u = oo(l, o, s), h = new Uint8Array(64);
  if (h.set(l, 0), h.set(r.toBytes(r.create(d + u * i)), 32), !io(h, s, o))
    throw new Error("sign: Invalid signature produced");
  return h;
}
function io(e, t, n) {
  const { Fn: r, BASE: s } = oe, o = G("signature", e, 64), i = G("message", t), a = G("publicKey", n, 32);
  try {
    const c = so(he(a)), f = he(o.subarray(0, 32));
    if (!Nn(f, zr, ee.p))
      return !1;
    const l = he(o.subarray(32, 64));
    if (!Nn(l, zr, ee.n))
      return !1;
    const d = oo(r.toBytes(f), ar(c), i), u = s.multiplyUnsafe(l).add(c.multiplyUnsafe(r.neg(d))), { x: h, y } = u.toAffine();
    return !(u.is0() || !cr(y) || h !== f);
  } catch {
    return !1;
  }
}
const lr = /* @__PURE__ */ (() => {
  const n = (s = rn(48)) => Js(s, ee.n);
  Ee.utils.randomSecretKey;
  function r(s) {
    const o = n(s);
    return { secretKey: o, publicKey: Wr(o) };
  }
  return {
    keygen: r,
    getPublicKey: Wr,
    sign: da,
    verify: io,
    Point: oe,
    utils: {
      randomSecretKey: n,
      randomPrivateKey: n,
      taggedHash: Ke,
      // TODO: remove
      lift_x: so,
      pointToBytes: ar,
      numberToBytesBE: sn,
      bytesToNumberBE: se,
      mod: nt
    },
    lengths: {
      secretKey: 32,
      publicKey: 32,
      publicKeyHasPrefix: !1,
      signature: 64,
      seed: 48
    }
  };
})();
function ve(e) {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}
function Jt(e) {
  if (e.length % 2 !== 0)
    throw new Error("Invalid hex string length.");
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++)
    t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
  return t;
}
const ot = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function Af(e) {
  let t = "", n = 0;
  for (; n + 2 < e.length; n += 3) {
    const s = e[n], o = e[n + 1], i = e[n + 2];
    t += ot[s >> 2], t += ot[(s & 3) << 4 | o >> 4], t += ot[(o & 15) << 2 | i >> 6], t += ot[i & 63];
  }
  const r = e.length - n;
  if (r === 1) {
    const s = e[n];
    t += ot[s >> 2], t += ot[(s & 3) << 4];
  } else if (r === 2) {
    const s = e[n], o = e[n + 1];
    t += ot[s >> 2], t += ot[(s & 3) << 4 | o >> 4], t += ot[(o & 15) << 2];
  }
  return t;
}
const ha = (() => {
  const e = {};
  for (let t = 0; t < ot.length; t++)
    e[ot[t]] = t;
  return e;
})();
function Ef(e) {
  const t = e.replace(/=+$/u, ""), n = [];
  let r = 0, s = 0;
  for (const o of t) {
    const i = ha[o];
    if (i === void 0)
      throw new Error("Invalid base64url character.");
    r = r << 6 | i, s += 6, s >= 8 && (s -= 8, n.push(r >> s & 255));
  }
  return new Uint8Array(n);
}
function Nt(e) {
  return new TextEncoder().encode(e);
}
function pa(e) {
  return new TextDecoder("utf-8", { fatal: !0 }).decode(e);
}
function on(...e) {
  const t = e.reduce((s, o) => s + o.length, 0), n = new Uint8Array(t);
  let r = 0;
  for (const s of e)
    n.set(s, r), r += s.length;
  return n;
}
function ya(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
const ga = Ee.CURVE.n;
function ba(e) {
  if (e.length !== 32)
    return !1;
  let t = 0n;
  for (const n of e)
    t = t << 8n | BigInt(n);
  return t >= 1n && t < ga;
}
function vf() {
  for (; ; ) {
    const e = ws(32);
    if (ba(e))
      return e;
  }
}
function wa(e) {
  return lr.getPublicKey(e);
}
function xf(e) {
  return ve(wa(e));
}
function ma(e, t) {
  return lr.sign(e, t);
}
function Aa(e, t, n) {
  try {
    return lr.verify(e, t, n);
  } catch {
    return !1;
  }
}
function Ea(e) {
  return JSON.stringify([0, e.pubkey, e.created_at, e.kind, e.tags, e.content]);
}
function an(e) {
  return ve(yt(Nt(Ea(e))));
}
function Sf(e, t) {
  const n = an(e), r = ve(ma(Jt(n), t));
  return { ...e, id: n, sig: r };
}
function at(e) {
  return ao(e) && co(e);
}
function ao(e) {
  if (typeof e != "object" || e === null || Array.isArray(e))
    return !1;
  const t = e;
  if (typeof t.id != "string" || typeof t.pubkey != "string" || typeof t.sig != "string" || typeof t.content != "string" || !Number.isSafeInteger(t.created_at) || t.created_at < 0 || !Number.isSafeInteger(t.kind) || t.kind < 0 || t.kind > 65535 || !Array.isArray(t.tags) || !t.tags.every((r) => Array.isArray(r) && r.every((s) => typeof s == "string")) || !/^[0-9a-f]{64}$/u.test(t.id) || !/^[0-9a-f]{64}$/u.test(t.pubkey) || !/^[0-9a-f]{128}$/u.test(t.sig))
    return !1;
  const n = t;
  return an(n) === n.id;
}
function co(e) {
  try {
    return Aa(Jt(e.sig), Jt(e.id), Jt(e.pubkey));
  } catch {
    return !1;
  }
}
function kf(e, t) {
  return e.created_at !== t.created_at ? e.created_at > t.created_at ? 1 : -1 : e.id === t.id ? 0 : e.id < t.id ? 1 : -1;
}
function _f(e, t) {
  return e.tags.find((n) => n[0] === t)?.[1];
}
const va = 5e3;
function xa(e = {}) {
  const t = e.kept ?? va, n = e.signatureValid ?? co, r = /* @__PURE__ */ new Map();
  return {
    check(s) {
      if (!ao(s))
        return null;
      const o = r.get(s.id);
      if (o)
        return o.sig === s.sig ? o : null;
      if (!n(s))
        return null;
      const i = Object.freeze({ ...s, tags: Object.freeze(s.tags.map((a) => Object.freeze([...a]))) });
      for (r.set(s.id, i); r.size > t; )
        r.delete(r.keys().next().value);
      return i;
    },
    size: () => r.size
  };
}
const If = xa();
function Sa(e) {
  const t = e.split(".");
  if (t.length !== 4 || t.some((r) => !/^\d{1,3}$/u.test(r)))
    return !1;
  const n = t.map(Number);
  return n.every((r) => r >= 0 && r <= 255) && n[0] === 127;
}
function ka(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.username || t.password || t.hash ? !1 : t.protocol === "wss:" ? !0 : t.protocol !== "ws:" ? !1 : t.hostname === "localhost" || t.hostname === "[::1]" || Sa(t.hostname);
}
/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function ne(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function _a(e, ...t) {
  if (!ne(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function lo(e, t) {
  return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((n) => typeof n == "string") : t.every((n) => Number.isSafeInteger(n)) : !1;
}
function fo(e) {
  if (typeof e != "function")
    throw new Error("function expected");
  return !0;
}
function Ut(e, t) {
  if (typeof t != "string")
    throw new Error(`${e}: string expected`);
  return !0;
}
function ie(e) {
  if (!Number.isSafeInteger(e))
    throw new Error(`invalid integer: ${e}`);
}
function je(e) {
  if (!Array.isArray(e))
    throw new Error("array expected");
}
function Fe(e, t) {
  if (!lo(!0, t))
    throw new Error(`${e}: array of strings expected`);
}
function fr(e, t) {
  if (!lo(!1, t))
    throw new Error(`${e}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function ur(...e) {
  const t = (o) => o, n = (o, i) => (a) => o(i(a)), r = e.map((o) => o.encode).reduceRight(n, t), s = e.map((o) => o.decode).reduce(n, t);
  return { encode: r, decode: s };
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
  const t = typeof e == "string" ? e.split("") : e, n = t.length;
  Fe("alphabet", t);
  const r = new Map(t.map((s, o) => [s, o]));
  return {
    encode: (s) => (je(s), s.map((o) => {
      if (!Number.isSafeInteger(o) || o < 0 || o >= n)
        throw new Error(`alphabet.encode: digit index outside alphabet "${o}". Allowed: ${e}`);
      return t[o];
    })),
    decode: (s) => (je(s), s.map((o) => {
      Ut("alphabet.decode", o);
      const i = r.get(o);
      if (i === void 0)
        throw new Error(`Unknown letter: "${o}". Allowed: ${e}`);
      return i;
    }))
  };
}
// @__NO_SIDE_EFFECTS__
function hr(e = "") {
  return Ut("join", e), {
    encode: (t) => (Fe("join.decode", t), t.join(e)),
    decode: (t) => (Ut("join.decode", t), t.split(e))
  };
}
// @__NO_SIDE_EFFECTS__
function uo(e, t = "=") {
  return ie(e), Ut("padding", t), {
    encode(n) {
      for (Fe("padding.encode", n); n.length * e % 8; )
        n.push(t);
      return n;
    },
    decode(n) {
      Fe("padding.decode", n);
      let r = n.length;
      if (r * e % 8)
        throw new Error("padding: invalid, string should have whole number of bytes");
      for (; r > 0 && n[r - 1] === t; r--)
        if ((r - 1) * e % 8 === 0)
          throw new Error("padding: invalid, string has too much padding");
      return n.slice(0, r);
    }
  };
}
function $n(e, t, n) {
  if (t < 2)
    throw new Error(`convertRadix: invalid from=${t}, base cannot be less than 2`);
  if (n < 2)
    throw new Error(`convertRadix: invalid to=${n}, base cannot be less than 2`);
  if (je(e), !e.length)
    return [];
  let r = 0;
  const s = [], o = Array.from(e, (a) => {
    if (ie(a), a < 0 || a >= t)
      throw new Error(`invalid integer: ${a}`);
    return a;
  }), i = o.length;
  for (; ; ) {
    let a = 0, c = !0;
    for (let f = r; f < i; f++) {
      const l = o[f], d = t * a, u = d + l;
      if (!Number.isSafeInteger(u) || d / t !== a || u - l !== d)
        throw new Error("convertRadix: carry overflow");
      const h = u / n;
      a = u % n;
      const y = Math.floor(h);
      if (o[f] = y, !Number.isSafeInteger(y) || y * n + a !== u)
        throw new Error("convertRadix: carry overflow");
      if (c)
        y ? c = !1 : r = f;
      else continue;
    }
    if (s.push(a), c)
      break;
  }
  for (let a = 0; a < e.length - 1 && e[a] === 0; a++)
    s.push(0);
  return s.reverse();
}
const ho = (e, t) => t === 0 ? e : ho(t, e % t), ze = /* @__NO_SIDE_EFFECTS__ */ (e, t) => e + (t - ho(e, t)), Re = /* @__PURE__ */ (() => {
  let e = [];
  for (let t = 0; t < 40; t++)
    e.push(2 ** t);
  return e;
})();
function Ve(e, t, n, r) {
  if (je(e), t <= 0 || t > 32)
    throw new Error(`convertRadix2: wrong from=${t}`);
  if (n <= 0 || n > 32)
    throw new Error(`convertRadix2: wrong to=${n}`);
  if (/* @__PURE__ */ ze(t, n) > 32)
    throw new Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${/* @__PURE__ */ ze(t, n)}`);
  let s = 0, o = 0;
  const i = Re[t], a = Re[n] - 1, c = [];
  for (const f of e) {
    if (ie(f), f >= i)
      throw new Error(`convertRadix2: invalid data word=${f} from=${t}`);
    if (s = s << t | f, o + t > 32)
      throw new Error(`convertRadix2: carry overflow pos=${o} from=${t}`);
    for (o += t; o >= n; o -= n)
      c.push((s >> o - n & a) >>> 0);
    const l = Re[o];
    if (l === void 0)
      throw new Error("invalid carry");
    s &= l - 1;
  }
  if (s = s << n - o & a, !r && o >= t)
    throw new Error("Excess padding");
  if (!r && s > 0)
    throw new Error(`Non-zero padding: ${s}`);
  return r && o > 0 && c.push(s >>> 0), c;
}
// @__NO_SIDE_EFFECTS__
function Ia(e) {
  ie(e);
  const t = 2 ** 8;
  return {
    encode: (n) => {
      if (!ne(n))
        throw new Error("radix.encode input should be Uint8Array");
      return $n(Array.from(n), t, e);
    },
    decode: (n) => (fr("radix.decode", n), Uint8Array.from($n(n, e, t)))
  };
}
// @__NO_SIDE_EFFECTS__
function pr(e, t = !1) {
  if (ie(e), e <= 0 || e > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ ze(8, e) > 32 || /* @__PURE__ */ ze(e, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (n) => {
      if (!ne(n))
        throw new Error("radix2.encode input should be Uint8Array");
      return Ve(Array.from(n), 8, e, !t);
    },
    decode: (n) => (fr("radix2.decode", n), Uint8Array.from(Ve(n, e, 8, t)))
  };
}
function Gr(e) {
  return fo(e), function(...t) {
    try {
      return e.apply(null, t);
    } catch {
    }
  };
}
function Na(e, t) {
  return ie(e), fo(t), {
    encode(n) {
      if (!ne(n))
        throw new Error("checksum.encode: input should be Uint8Array");
      const r = t(n).slice(0, e), s = new Uint8Array(n.length + e);
      return s.set(n), s.set(r, n.length), s;
    },
    decode(n) {
      if (!ne(n))
        throw new Error("checksum.decode: input should be Uint8Array");
      const r = n.slice(0, -e), s = n.slice(-e), o = t(r).slice(0, e);
      for (let i = 0; i < e; i++)
        if (o[i] !== s[i])
          throw new Error("Invalid checksum");
      return r;
    }
  };
}
const Nf = {
  alphabet: dr,
  chain: ur,
  checksum: Na,
  convertRadix: $n,
  convertRadix2: Ve,
  radix: Ia,
  radix2: pr,
  join: hr,
  padding: uo
}, Ba = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", Oa = (e, t) => {
  Ut("base64", e);
  const n = /^[A-Za-z0-9=+/]+$/, r = "base64";
  if (e.length > 0 && !n.test(e))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(e, { alphabet: r, lastChunkHandling: "strict" });
}, po = Ba ? {
  encode(e) {
    return _a(e), e.toBase64();
  },
  decode(e) {
    return Oa(e);
  }
} : /* @__PURE__ */ ur(/* @__PURE__ */ pr(6), /* @__PURE__ */ dr("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ uo(6), /* @__PURE__ */ hr("")), Tn = /* @__PURE__ */ ur(/* @__PURE__ */ dr("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), /* @__PURE__ */ hr("")), qr = [996825010, 642813549, 513874426, 1027748829, 705979059];
function ae(e) {
  const t = e >> 25;
  let n = (e & 33554431) << 5;
  for (let r = 0; r < qr.length; r++)
    (t >> r & 1) === 1 && (n ^= qr[r]);
  return n;
}
function Yr(e, t, n = 1) {
  const r = e.length;
  let s = 1;
  for (let o = 0; o < r; o++) {
    const i = e.charCodeAt(o);
    if (i < 33 || i > 126)
      throw new Error(`Invalid prefix (${e})`);
    s = ae(s) ^ i >> 5;
  }
  s = ae(s);
  for (let o = 0; o < r; o++)
    s = ae(s) ^ e.charCodeAt(o) & 31;
  for (let o of t)
    s = ae(s) ^ o;
  for (let o = 0; o < 6; o++)
    s = ae(s);
  return s ^= n, Tn.encode(Ve([s % Re[30]], 30, 5, !1));
}
// @__NO_SIDE_EFFECTS__
function La(e) {
  const t = e === "bech32" ? 1 : 734539939, n = /* @__PURE__ */ pr(5), r = n.decode, s = n.encode, o = Gr(r);
  function i(d, u, h = 90) {
    Ut("bech32.encode prefix", d), ne(u) && (u = Array.from(u)), fr("bech32.encode", u);
    const y = d.length;
    if (y === 0)
      throw new TypeError(`Invalid prefix length ${y}`);
    const p = y + 7 + u.length;
    if (h !== !1 && p > h)
      throw new TypeError(`Length ${p} exceeds limit ${h}`);
    const m = d.toLowerCase(), E = Yr(m, u, t);
    return `${m}1${Tn.encode(u)}${E}`;
  }
  function a(d, u = 90) {
    Ut("bech32.decode input", d);
    const h = d.length;
    if (h < 8 || u !== !1 && h > u)
      throw new TypeError(`invalid string length: ${h} (${d}). Expected (8..${u})`);
    const y = d.toLowerCase();
    if (d !== y && d !== d.toUpperCase())
      throw new Error("String must be lowercase or uppercase");
    const p = y.lastIndexOf("1");
    if (p === 0 || p === -1)
      throw new Error('Letter "1" must be present between prefix and data only');
    const m = y.slice(0, p), E = y.slice(p + 1);
    if (E.length < 6)
      throw new Error("Data must be at least 6 characters long");
    const L = Tn.decode(E).slice(0, -6), N = Yr(m, L, t);
    if (!E.endsWith(N))
      throw new Error(`Invalid checksum in ${d}: expected "${N}"`);
    return { prefix: m, words: L };
  }
  const c = Gr(a);
  function f(d) {
    const { prefix: u, words: h } = a(d, !1);
    return { prefix: u, words: h, bytes: r(h) };
  }
  function l(d, u) {
    return i(d, s(u));
  }
  return {
    encode: i,
    decode: a,
    encodeFromBytes: l,
    decodeToBytes: f,
    decodeUnsafe: c,
    fromWords: r,
    fromWordsUnsafe: o,
    toWords: s
  };
}
const ye = /* @__PURE__ */ La("bech32");
function Bf(e) {
  return ye.encodeFromBytes("npub", Jt(e));
}
function Of(e) {
  return ye.encodeFromBytes("nsec", e);
}
function Lf(e) {
  const { prefix: t, bytes: n } = ye.decodeToBytes(e);
  if (t !== "nsec" || n.length !== 32)
    throw new Error("Not a valid nsec.");
  return n;
}
const Zr = 2e3;
function $a(e) {
  if (typeof e != "string" || e.length > Zr || !e.startsWith("naddr1"))
    return null;
  let t;
  try {
    const a = ye.decode(e, Zr);
    if (a.prefix !== "naddr")
      return null;
    t = ye.fromWords(a.words);
  } catch {
    return null;
  }
  const n = new TextDecoder("utf-8", { fatal: !0 });
  let r, s, o;
  const i = [];
  try {
    for (let a = 0; a < t.length; ) {
      const c = t[a], f = t[a + 1];
      if (f === void 0 || a + 2 + f > t.length)
        return null;
      const l = t.slice(a + 2, a + 2 + f);
      c === 0 ? r = n.decode(l) : c === 1 ? i.push(n.decode(l)) : c === 2 && f === 32 ? s = ve(l) : c === 3 && f === 4 && (o = (l[0] << 24 | l[1] << 16 | l[2] << 8 | l[3]) >>> 0), a += 2 + f;
    }
  } catch {
    return null;
  }
  return r !== void 0 && s !== void 0 && o !== void 0 ? { kind: o, pubkey: s, identifier: r, relays: i } : null;
}
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function Ta(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function Xr(e) {
  if (typeof e != "boolean")
    throw new TypeError(`boolean expected, not ${e}`);
}
function mn(e) {
  if (typeof e != "number")
    throw new TypeError("number expected, got " + typeof e);
  if (!Number.isSafeInteger(e) || e < 0)
    throw new RangeError("positive integer expected, got " + e);
}
function rt(e, t, n = "") {
  const r = Ta(e), s = e?.length, o = t !== void 0;
  if (!r || o && s !== t) {
    const i = n && `"${n}" `, a = o ? ` of length ${t}` : "", c = r ? `length=${s}` : `type=${typeof e}`, f = i + "expected Uint8Array" + a + ", got " + c;
    throw r ? new RangeError(f) : new TypeError(f);
  }
  return e;
}
function pt(e) {
  return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function Jr(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
const Qt = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, Ra = (e) => e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255, Ma = (e) => {
  for (let t = 0; t < e.length; t++)
    e[t] = Ra(e[t]);
  return e;
}, Tt = Qt ? (e) => e : Ma;
function Ca(e, t) {
  return !e.byteLength || !t.byteLength ? !1 : e.buffer === t.buffer && // best we can do, may fail with an obscure Proxy
  e.byteOffset < t.byteOffset + t.byteLength && // a starts before b end
  t.byteOffset < e.byteOffset + e.byteLength;
}
function $f(e, t) {
  if (Ca(e, t) && e.byteOffset < t.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
function Ua(e, t) {
  if (t == null || typeof t != "object")
    throw new Error("options must be defined");
  return Object.assign(e, t);
}
const Tf = /* @__NO_SIDE_EFFECTS__ */ (e, t) => {
  function n(r, ...s) {
    if (rt(r, void 0, "key"), e.nonceLength !== void 0) {
      const l = s[0];
      rt(l, e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
    }
    const o = e.tagLength;
    o && s[1] !== void 0 && rt(s[1], void 0, "AAD");
    const i = t(r, ...s), a = (l, d) => {
      if (d !== void 0) {
        if (l !== 2)
          throw new Error("cipher output not supported");
        rt(d, void 0, "output");
      }
    };
    let c = !1;
    return {
      encrypt(l, d) {
        if (c)
          throw new Error("cannot encrypt() twice with same key + nonce");
        return c = !0, rt(l), a(i.encrypt.length, d), i.encrypt(l, d);
      },
      decrypt(l, d) {
        if (rt(l), o && l.length < o)
          throw new Error('"ciphertext" expected length bigger than tagLength=' + o);
        return a(i.decrypt.length, d), i.decrypt(l, d);
      }
    };
  }
  return Object.assign(n, e), n;
};
function Da(e, t, n = !0) {
  if (t === void 0)
    return new Uint8Array(e);
  if (rt(t, void 0, "output"), t.length !== e)
    throw new Error('"output" expected Uint8Array of length ' + e + ", got: " + t.length);
  if (n && !We(t))
    throw new Error("invalid output, must be aligned");
  return t;
}
function We(e) {
  return e.byteOffset % 4 === 0;
}
function Qr(e) {
  return Uint8Array.from(rt(e));
}
const yo = (e) => Uint8Array.from(e.split(""), (t) => t.charCodeAt(0)), Ha = Tt(pt(yo("expand 16-byte k"))), Pa = Tt(pt(yo("expand 32-byte k")));
function T(e, t) {
  return e << t | e >>> 32 - t;
}
const ce = 64, Ka = 16, Rn = 2 ** 32 - 1, ts = /* @__PURE__ */ Uint32Array.of();
function ja(e, t, n, r, s, o, i, a) {
  const c = s.length, f = new Uint8Array(ce), l = pt(f), d = Qt && We(s) && We(o), u = d ? pt(s) : ts, h = d ? pt(o) : ts;
  if (!Qt) {
    for (let y = 0; y < c; i++) {
      if (e(t, n, r, l, i, a), Tt(l), i >= Rn)
        throw new Error("arx: counter overflow");
      const p = Math.min(ce, c - y);
      for (let m = 0, E; m < p; m++)
        E = y + m, o[E] = s[E] ^ f[m];
      y += p;
    }
    return;
  }
  for (let y = 0; y < c; i++) {
    if (e(t, n, r, l, i, a), i >= Rn)
      throw new Error("arx: counter overflow");
    const p = Math.min(ce, c - y);
    if (d && p === ce) {
      const m = y / 4;
      if (y % 4 !== 0)
        throw new Error("arx: invalid block position");
      for (let E = 0, L; E < Ka; E++)
        L = m + E, h[L] = u[L] ^ l[E];
      y += ce;
      continue;
    }
    for (let m = 0, E; m < p; m++)
      E = y + m, o[E] = s[E] ^ f[m];
    y += p;
  }
}
function Fa(e, t) {
  const { allowShortKeys: n, extendNonceFn: r, counterLength: s, counterRight: o, rounds: i } = Ua({ allowShortKeys: !1, counterLength: 8, counterRight: !1, rounds: 20 }, t);
  if (typeof e != "function")
    throw new Error("core must be a function");
  return mn(s), mn(i), Xr(o), Xr(n), (a, c, f, l, d = 0) => {
    rt(a, void 0, "key"), rt(c, void 0, "nonce"), rt(f, void 0, "data");
    const u = f.length;
    if (l = Da(u, l, !1), mn(d), d < 0 || d >= Rn)
      throw new Error("arx: counter overflow");
    const h = [];
    let y = a.length, p, m;
    if (y === 32)
      h.push(p = Qr(a)), m = Pa;
    else if (y === 16 && n)
      p = new Uint8Array(32), p.set(a), p.set(a, 16), m = Ha, h.push(p);
    else
      throw rt(a, 32, "arx key"), new Error("invalid key size");
    (!Qt || !We(c)) && h.push(c = Qr(c));
    let E = pt(p);
    if (r) {
      if (c.length !== 24)
        throw new Error("arx: extended nonce must be 24 bytes");
      const M = c.subarray(0, 16);
      if (Qt)
        r(m, E, pt(M), E);
      else {
        const P = Tt(Uint32Array.from(m));
        r(P, E, pt(M), E), Jr(P), Tt(E);
      }
      c = c.subarray(16);
    } else Qt || Tt(E);
    const L = 16 - s;
    if (L !== c.length)
      throw new Error(`arx: nonce must be ${L} or 16 bytes`);
    if (L !== 12) {
      const M = new Uint8Array(12);
      M.set(c, o ? 0 : 12 - c.length), c = M, h.push(c);
    }
    const N = Tt(pt(c));
    try {
      return ja(e, m, E, N, f, l, d, i), l;
    } finally {
      Jr(...h);
    }
  };
}
function za(e, t, n, r, s, o = 20) {
  let i = e[0], a = e[1], c = e[2], f = e[3], l = t[0], d = t[1], u = t[2], h = t[3], y = t[4], p = t[5], m = t[6], E = t[7], L = s, N = n[0], M = n[1], P = n[2], H = i, j = a, R = c, I = f, K = l, U = d, O = u, w = h, b = y, g = p, A = m, v = E, k = L, S = N, x = M, _ = P;
  for (let F = 0; F < o; F += 2)
    H = H + K | 0, k = T(k ^ H, 16), b = b + k | 0, K = T(K ^ b, 12), H = H + K | 0, k = T(k ^ H, 8), b = b + k | 0, K = T(K ^ b, 7), j = j + U | 0, S = T(S ^ j, 16), g = g + S | 0, U = T(U ^ g, 12), j = j + U | 0, S = T(S ^ j, 8), g = g + S | 0, U = T(U ^ g, 7), R = R + O | 0, x = T(x ^ R, 16), A = A + x | 0, O = T(O ^ A, 12), R = R + O | 0, x = T(x ^ R, 8), A = A + x | 0, O = T(O ^ A, 7), I = I + w | 0, _ = T(_ ^ I, 16), v = v + _ | 0, w = T(w ^ v, 12), I = I + w | 0, _ = T(_ ^ I, 8), v = v + _ | 0, w = T(w ^ v, 7), H = H + U | 0, _ = T(_ ^ H, 16), A = A + _ | 0, U = T(U ^ A, 12), H = H + U | 0, _ = T(_ ^ H, 8), A = A + _ | 0, U = T(U ^ A, 7), j = j + O | 0, k = T(k ^ j, 16), v = v + k | 0, O = T(O ^ v, 12), j = j + O | 0, k = T(k ^ j, 8), v = v + k | 0, O = T(O ^ v, 7), R = R + w | 0, S = T(S ^ R, 16), b = b + S | 0, w = T(w ^ b, 12), R = R + w | 0, S = T(S ^ R, 8), b = b + S | 0, w = T(w ^ b, 7), I = I + K | 0, x = T(x ^ I, 16), g = g + x | 0, K = T(K ^ g, 12), I = I + K | 0, x = T(x ^ I, 8), g = g + x | 0, K = T(K ^ g, 7);
  let B = 0;
  r[B++] = i + H | 0, r[B++] = a + j | 0, r[B++] = c + R | 0, r[B++] = f + I | 0, r[B++] = l + K | 0, r[B++] = d + U | 0, r[B++] = u + O | 0, r[B++] = h + w | 0, r[B++] = y + b | 0, r[B++] = p + g | 0, r[B++] = m + A | 0, r[B++] = E + v | 0, r[B++] = L + k | 0, r[B++] = N + S | 0, r[B++] = M + x | 0, r[B++] = P + _ | 0;
}
const go = /* @__PURE__ */ Fa(za, {
  counterRight: !1,
  counterLength: 4,
  allowShortKeys: !1
});
function Va(e, t, n) {
  return nn(e), n === void 0 && (n = new Uint8Array(e.outputLen)), re(e, pe(n), pe(t));
}
const An = /* @__PURE__ */ Uint8Array.from([0]), es = /* @__PURE__ */ Uint8Array.of();
function Wa(e, t, n, r = 32) {
  nn(e), Me(r);
  const s = e.outputLen;
  if (r > 255 * s)
    throw new Error("Length should be <= 255*HashLen");
  const o = Math.ceil(r / s);
  n === void 0 && (n = es);
  const i = new Uint8Array(o * s), a = re.create(e, t), c = a._cloneInto(), f = new Uint8Array(a.outputLen);
  for (let l = 0; l < o; l++)
    An[0] = l + 1, c.update(l === 0 ? es : f).update(n).update(An).digestInto(f), i.set(f, s * l), a._cloneInto(c);
  return a.destroy(), c.destroy(), Ct(f, An), i.slice(0, r);
}
function Ga(e, t) {
  return Va(yt, t, e);
}
function bo(e, t, n) {
  const r = typeof t == "string" ? Nt(t) : t;
  return Wa(yt, e, r, n);
}
function Rf(e) {
  return yt(Nt(e));
}
function qa(e, t) {
  return re(yt, e, t);
}
const wo = 2, Mn = 1, mo = 65536, Ya = 4294967295, Za = 132, Xa = 99, Cn = 1024 * 1024;
function Mf(e, t) {
  const n = on(new Uint8Array([2]), Jt(t)), s = Ee.getSharedSecret(e, n, !0).slice(1, 33);
  return Ga(Nt("nip44-v2"), s);
}
function Ao(e, t) {
  if (e.length !== 32)
    throw new Error("NIP-44 conversation key must be exactly 32 bytes.");
  if (t.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const n = bo(e, t, 76);
  return {
    chachaKey: n.slice(0, 32),
    chachaNonce: n.slice(32, 44),
    hmacKey: n.slice(44, 76)
  };
}
function yr(e) {
  if (e <= 32)
    return 32;
  const t = 2 ** Math.floor(Math.log2(e - 1) + 1), n = t <= 256 ? 32 : t / 8;
  return n * (Math.floor((e - 1) / n) + 1);
}
const Eo = 39 + yr(Cn) + 32, Ja = Math.ceil(Eo / 3) * 4;
function Qa(e) {
  if (e < mo) {
    const n = new Uint8Array(2);
    return new DataView(n.buffer).setUint16(0, e, !1), n;
  }
  const t = new Uint8Array(6);
  return new DataView(t.buffer).setUint32(2, e, !1), t;
}
function tc(e) {
  const t = e.length;
  if (t < Mn || t > Cn)
    throw new Error(`NIP-44 plaintext length must be between ${Mn} and ${Cn} bytes on this platform.`);
  const n = Qa(t), r = yr(t), s = new Uint8Array(n.length + r);
  return s.set(n, 0), s.set(e, n.length), s;
}
function ec(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0, !1);
  let r, s;
  if (n === 0) {
    if (r = t.getUint32(2, !1), s = 6, r < mo)
      throw new Error("NIP-44 payload has inconsistent padding.");
  } else
    r = n, s = 2;
  if (r < Mn || r > Ya || e.length !== s + yr(r))
    throw new Error("NIP-44 payload has inconsistent padding.");
  return e.slice(s, s + r);
}
function vo(e, t, n) {
  return re(yt, e, on(t, n));
}
function nc(e, t) {
  return rc(e, t, ws(32));
}
function rc(e, t, n) {
  if (n.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const { chachaKey: r, chachaNonce: s, hmacKey: o } = Ao(e, n), i = tc(Nt(t)), a = go(r, s, i), c = vo(o, n, a);
  return po.encode(on(new Uint8Array([wo]), n, a, c));
}
function sc(e, t) {
  if (t.startsWith("#"))
    throw new Error("Unsupported NIP-44 non-base64 encoding.");
  if (t.length < Za || t.length > Ja)
    throw new Error("NIP-44 payload size is outside this platform's supported range.");
  const n = po.decode(t);
  if (n.length < Xa || n.length > Eo)
    throw new Error("NIP-44 decoded payload size is outside this platform's supported range.");
  if (n[0] !== wo)
    throw new Error(`Unsupported NIP-44 version: ${n[0]}`);
  const r = n.slice(1, 33);
  if (r.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const s = n.slice(n.length - 32), o = n.slice(33, n.length - 32), { chachaKey: i, chachaNonce: a, hmacKey: c } = Ao(e, r), f = vo(c, r, o);
  if (!ya(s, f))
    throw new Error("NIP-44 MAC verification failed: payload is corrupted, tampered, or uses the wrong key.");
  const l = go(i, a, o);
  return pa(ec(l));
}
const oc = /^[0-9a-f]{64}$/u;
function qt(e) {
  return typeof e == "string" && oc.test(e);
}
const ic = "nswp:share", Un = "client", Dn = "place", Mt = { most: 4, whole: 1e4, least: 10, label: 32 };
function ac(e) {
  if (typeof e != "string") return "";
  const t = e.trim();
  return !t || t.length > Mt.label || /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/.test(t) ? "" : t;
}
function cc(e, t) {
  const n = (o) => ({ ok: !1, why: o });
  if (!Array.isArray(e)) return n("not-a-share");
  const r = e.filter((o) => Array.isArray(o) && o[0] === ic);
  if (r.length === 0) return { ok: !0, shares: [] };
  if (!qt(t)) return n("no-seller");
  if (r.length > Mt.most) return n("too-many");
  const s = [];
  for (const o of r) {
    const [, i, a, c] = o;
    if (o.length < 3 || o.length > 4 || i !== Un && i !== Dn && !qt(i) || typeof a != "string" || !/^[1-9][0-9]{0,4}$/.test(a) || Number(a) > Mt.whole) return n("not-a-share");
    const f = c === void 0 ? i === Un ? "client" : i === Dn ? "place" : i === t ? "seller" : "share" : ac(c);
    if (!f) return n("not-a-share");
    if (s.some((l) => l.to === i)) return n("twice");
    s.push({ to: i, parts: Number(a), label: f });
  }
  return s.some((o) => o.to === t) ? s.reduce((o, i) => o + i.parts, 0) !== Mt.whole ? n("not-whole") : { ok: !0, shares: s } : n("no-seller");
}
function Cf(e, t, n, r = {}) {
  const s = (p) => ({ ok: !1, why: p }), o = r.charge ?? 0;
  if (typeof e != "number" || !Number.isSafeInteger(e) || e < 1 || !Number.isSafeInteger(e * Mt.whole) || !Number.isSafeInteger(o) || o < 0) return s("not-a-price");
  if (!qt(n) || t.length > 0 && !t.some((p) => p.to === n)) return s("no-seller");
  if (r.author !== void 0 && !qt(r.author)) return s("no-author");
  const i = r.author ?? n;
  if (i !== n && !t.some((p) => p.to === i)) return s("no-author");
  const a = qt(r.client) && r.client !== n && r.client !== i ? r.client : null, c = qt(r.place) && r.place !== n && r.place !== i && r.place !== r.buyer ? r.place : null, f = /* @__PURE__ */ new Map();
  for (const p of t) {
    if (p.to === i) continue;
    const m = p.to === Un ? a : p.to === Dn ? c : p.to;
    if (!m) continue;
    const E = Math.floor(e * p.parts / Mt.whole), L = f.get(m);
    f.set(m, L ? { sats: L.sats + E, label: L.label } : { sats: E, label: p.label });
  }
  const l = [...f.values()].reduce((p, m) => p + m.sats, 0), d = e - l - (i === n ? o : 0), u = t.find((p) => p.to === i)?.label ?? "seller";
  if (i !== n) {
    const p = f.get(n) ?? { sats: 0, label: "seller" };
    f.set(n, { sats: p.sats - o, label: p.label }), f.set(i, { sats: d, label: u });
  }
  const h = [...f].filter(([p]) => p !== n).map(([p, m]) => ({ to: p, sats: m.sats, label: m.label, seller: !1 }));
  h.sort((p, m) => p.sats - m.sats || (p.to < m.to ? -1 : 1));
  const y = i === n ? { sats: d, label: u } : f.get(n);
  return h.push({ to: n, sats: y.sats, label: y.label, seller: !0 }), h.some((p) => p.sats < Mt.least) ? s("too-small") : { ok: !0, parts: h };
}
const Hn = /^[0-9a-f]{64}$/u, xo = 30078, So = 30078, lc = "bitunlock:entitlement:v1:", ko = "seller-unlock-service-v1", gr = [{ endpoint: "https://api.bitunlock.network", pubkey: "66be61cf5b8d286391f7b1a72ffa7c799ec2dc49eff0830c40df1cc964e6787d" }], fc = /^(?:localhost|127(?:\.[0-9]{1,3}){3}|10(?:\.[0-9]{1,3}){3}|192\.168(?:\.[0-9]{1,3}){2}|172\.(?:1[6-9]|2[0-9]|3[01])(?:\.[0-9]{1,3}){2})$/u;
function uc(e) {
  if (typeof e != "string" || e.length > 300) return null;
  const [t, n] = e.split("|");
  try {
    const r = new URL(t ?? "");
    return r.protocol !== "http:" && r.protocol !== "https:" || !fc.test(r.hostname) || r.origin !== t ? null : n && Hn.test(n) ? { endpoint: r.origin, pubkey: n } : null;
  } catch {
    return null;
  }
}
function vt(e) {
  return typeof e == "string" && /^30078:[0-9a-f]{64}:[^:\r\n][^\r\n]{0,255}$/u.test(e) ? e : "";
}
const cn = (e) => e.slice(6, 70), _o = 500, dc = (e) => e.nswp && e.priceSats < _o, st = (e, t) => {
  const n = e.tags.find((r) => r[0] === t);
  return typeof n?.[1] == "string" ? n[1] : "";
}, ns = (e, t) => typeof e == "string" ? Array.from(e.normalize("NFC")).filter((n) => {
  const r = n.codePointAt(0);
  return r >= 32 && r !== 127 && !(r >= 8203 && r <= 8207) && !(r >= 8234 && r <= 8238) && !(r >= 8294 && r <= 8297);
}).join("").trim().slice(0, t) : "";
function hc(e, t, n = gr) {
  const r = vt(t), s = e;
  if (!r || !s || typeof s != "object" || !Array.isArray(s.tags) || !at(s) || s.kind !== xo || s.pubkey !== cn(r) || `30078:${s.pubkey}:${st(s, "d")}` !== r || st(s, "status") !== "active" || st(s, "br:delivery") !== ko) return null;
  const o = s.tags.find((l) => l[0] === "price"), i = o && o[2] === "SAT" && /^[1-9][0-9]{0,11}$/u.test(o[1] ?? "") ? Number(o[1]) : 0, a = n.find((l) => l.endpoint === st(s, "br:unlock-service") && l.pubkey === st(s, "br:unlock-service-pubkey"));
  if (!i || !a) return null;
  let c = {};
  try {
    const l = JSON.parse(s.content || "{}");
    l && typeof l == "object" && (c = l);
  } catch {
    c = {};
  }
  const f = st(s, "nswp:term");
  return {
    coordinate: r,
    seller: s.pubkey,
    title: ns(st(s, "title") || c.title || c.name, 80) || ns(st(s, "d"), 80),
    priceSats: i,
    service: { ...a },
    for: /^3730[0-9]:[0-9a-f]{64}:[^\s]{1,200}$/u.test(st(s, "nswp:for")) ? st(s, "nswp:for") : "",
    termSeconds: /^[1-9][0-9]{0,9}$/u.test(f) ? Number(f) : 0,
    nswp: s.tags.some((l) => typeof l[0] == "string" && l[0].startsWith("nswp:")),
    shared: s.tags.some((l) => l[0] === "nswp:share"),
    shares: ((l) => l.ok ? l.shares : null)(cc(s.tags, s.pubkey))
  };
}
function br(e, t = gr) {
  const n = e;
  if (!n || typeof n != "object" || !Array.isArray(n.tags) || typeof n.content != "string" || n.content.length > 8e3 || n.kind !== So || !t.some((u) => u.pubkey === n.pubkey) || !at(n)) return null;
  let r;
  try {
    r = JSON.parse(n.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.schemaVersion !== 1 || r.protocolVersion !== ko || r.status !== "active") return null;
  const s = (u) => typeof u == "string" && u.length > 0 && u.length <= 200 ? u : "", o = vt(r.productCoordinate), [i, a, c, f] = [s(r.buyerPubkey), s(r.sellerPubkey), s(r.orderId), s(r.fulfillmentId)], l = typeof r.issuedAt == "number" && Number.isSafeInteger(r.issuedAt) && r.issuedAt > 0 ? r.issuedAt : 0;
  if (!o || !Hn.test(i) || !Hn.test(a) || a !== cn(o) || !c || !f || !l || st(n, "d") !== lc + f) return null;
  let d = 0;
  if (r.accessPolicy !== "perpetual-v1") {
    const u = r.accessPolicy;
    if (!u || typeof u != "object" || u.kind !== "term-v1" || typeof u.expiresAt != "number" || !Number.isSafeInteger(u.expiresAt) || u.expiresAt <= l) return null;
    d = u.expiresAt;
  }
  return { event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((u) => [...u]), content: n.content, sig: n.sig }, listing: o, seller: a, buyer: i, order: c, fulfillment: f, issuedAt: l, expiresAt: d, service: n.pubkey };
}
function Io(e, t) {
  return !!e && e.buyer === t.buyer && e.listing === t.listing && (e.expiresAt === 0 || t.now < e.expiresAt);
}
function No(e, t) {
  const n = e.filter((r) => Io(r, t));
  return n.sort((r, s) => r.expiresAt === 0 ? -1 : s.expiresAt === 0 ? 1 : s.expiresAt - r.expiresAt), n[0] ?? null;
}
function pc(e, t, n) {
  return t.publishers.includes(cn(e)) || !!n && n === t.site;
}
const Uf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LEAST_PRICE_SATS: _o,
  LISTING_KIND: xo,
  RECEIPT_KIND: So,
  UNLOCK_SERVICES: gr,
  belongsTo: pc,
  bestReceipt: No,
  cleanCoordinate: vt,
  localService: uc,
  readListing: hc,
  readReceipt: br,
  receiptGood: Io,
  sellerOf: cn,
  underFloor: dc
}, Symbol.toStringTag, { value: "Module" })), yc = Ee.CURVE.n;
function gc(e) {
  let t = 0n;
  for (const n of e)
    t = t << 8n | BigInt(n);
  return t;
}
function bc(e) {
  const t = new Uint8Array(32);
  let n = e;
  for (let r = 31; r >= 0; r--)
    t[r] = Number(n & 0xffn), n >>= 8n;
  return t;
}
function Df(e, t) {
  const n = Nt(t);
  for (let r = 0; r <= 255; r++) {
    const s = on(n, new Uint8Array([0, r])), o = bo(e, s, 32), i = gc(o);
    if (i >= 1n && i < yc)
      return { scalar: bc(i), counter: r };
  }
  throw new Error("ScalarExpand: exhausted 256 counters without a valid scalar (should not happen in practice).");
}
var En, rs;
function wc() {
  return rs || (rs = 1, En = function e(t) {
    if (typeof t == "number" && isNaN(t))
      throw new Error("NaN is not allowed");
    if (typeof t == "number" && !isFinite(t))
      throw new Error("Infinity is not allowed");
    return t === null || typeof t != "object" ? JSON.stringify(t) : t.toJSON instanceof Function ? e(t.toJSON()) : Array.isArray(t) ? `[${t.reduce((s, o, i) => `${s}${i === 0 ? "" : ","}${e(o === void 0 || typeof o == "symbol" ? null : o)}`, "")}]` : `{${Object.keys(t).sort().reduce((r, s) => {
      if (t[s] === void 0 || typeof t[s] == "symbol")
        return r;
      const o = r.length === 0 ? "" : ",";
      return `${r}${o}${e(s)}:${e(t[s])}`;
    }, "")}}`;
  }), En;
}
var mc = wc();
const Hf = /* @__PURE__ */ ci(mc), Bo = 37304, Pn = {
  /** The most a save may hold, in bytes of UTF-8. It has to fit in one note that any relay will take. */
  dataBytes: 32768,
  /** No more saves than this for one world in `perMs`, and in an hour. Counted apart from notes and passes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** A save handed over to be opened is not read past this many characters of content. */
  contentChars: 7e4
}, Ac = /^[a-z0-9][a-z0-9-]{0,31}$/u, Ec = /^[0-9a-f]{64}$/u, vc = "Something a world keeps for its visitor. Only they can read it.";
function Rt(e) {
  return typeof e == "string" && Ac.test(e) ? e : "";
}
function wr(e) {
  return typeof e == "string" && e.length <= Pn.dataBytes && Nt(e).length <= Pn.dataBytes;
}
function Oo(e, t, n) {
  const r = C(t), s = Rt(n);
  return !r || !s ? "" : ve(qa(e, Nt(`nswp-save
${r}
${s}`)));
}
function Pf(e) {
  const t = C(e.world), n = Rt(e.slot), r = Oo(e.conversationKey, t, n);
  if (!r || !wr(e.data)) return null;
  const s = JSON.stringify({ v: 1, world: t, slot: n, data: e.data });
  return {
    kind: Bo,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", r],
      ["alt", vc]
    ],
    content: nc(e.conversationKey, s)
  };
}
function Kf(e, t) {
  const n = C(t.world);
  if (!n || !e || typeof e != "object" || !Ec.test(t.pubkey)) return null;
  const r = e;
  if (r.kind !== Bo || r.pubkey !== t.pubkey || typeof r.content != "string" || r.content.length > Pn.contentChars || !Array.isArray(r.tags)) return null;
  let s;
  try {
    s = JSON.parse(sc(t.conversationKey, r.content));
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.v !== 1 || s.world !== n) return null;
  const o = Rt(s.slot);
  if (!o || !wr(s.data)) return null;
  const i = r.tags.find((a) => Array.isArray(a) && a[0] === "d");
  return !i || i[1] !== Oo(t.conversationKey, n, o) ? null : { slot: o, data: s.data, at: typeof r.created_at == "number" && Number.isInteger(r.created_at) ? r.created_at : 0 };
}
const mr = 30078, Lo = "nswp", Dt = { read: 2e3, write: 500, ahead: 600, root: 4 }, xc = /^[0-9a-f]{64}$/u, Sc = /^[0-9a-f]{128}$/u, kc = /^[a-z0-9][a-z0-9._-]{0,63}$/u, _c = /^([^:]*):governance:([^:]*):v([^:]*):([\s\S]*)$/u, Ht = (e) => typeof e == "string" && xc.test(e);
function xe(e) {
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
const Ic = (e, t) => `${Lo}:governance:${e}:v1:${t}`, $o = (e) => {
  const t = e;
  return !!t && typeof t == "object" && Ht(t.id) && Ht(t.pubkey) && typeof t.sig == "string" && Sc.test(t.sig) && Number.isInteger(t.kind) && Number.isInteger(t.created_at) && typeof t.content == "string" && Array.isArray(t.tags) && t.tags.every((n) => Array.isArray(n) && n.every((r) => typeof r == "string"));
}, To = (e) => {
  const t = Array.isArray(e) ? e : [e];
  return t.length >= 1 && t.length <= Dt.root && t.every(Ht) ? [...new Set(t)] : null;
}, Ro = (e) => {
  try {
    return at({ ...e, tags: e.tags.map((t) => [...t]) });
  } catch {
    return !1;
  }
};
function Kn(e, t = {}) {
  const n = (p) => ({ ok: !1, reason: p }), r = t.now ?? Math.floor(Date.now() / 1e3);
  if (!$o(e)) return n("not_an_event");
  const s = e;
  if (s.kind !== mr) return n("wrong_kind");
  const o = s.tags.filter((p) => p[0] === "d"), i = o.length === 1 ? _c.exec(o[0][1] ?? "") : null;
  if (!i || !kc.test(i[1]) || !/^[0-9]+$/u.test(i[3])) return n("bad_d");
  const [, , a, c, f] = i;
  if (c !== "1") return n("unsupported_version");
  if (a !== "user-allow" && a !== "user-deny") return n("unsupported_scope");
  if (!xe(f)) return n("bad_subject");
  const l = (p, m) => {
    const E = s.tags.filter((L) => L[0] === p);
    return E.length === 1 && E[0][1] === m;
  };
  if (!l("v", c) || !l("scope", a) || !l("subject", f)) return n("tag_mismatch");
  const d = t.root === void 0 ? [f.slice(f.indexOf(":") + 1, f.indexOf(":") + 65)] : To(t.root);
  if (!d || !d.includes(s.pubkey)) return n("wrong_signer");
  if (s.content !== "") return n("content_not_empty");
  const u = s.tags.filter((p) => p[0] === "p");
  if (u.length > Dt.read) return n("too_many_entries");
  if (s.created_at > r + Dt.ahead) return n("from_the_future");
  if (!Ro(s)) return n("bad_signature");
  const h = [];
  let y = 0;
  for (const p of u)
    Ht(p[1]) ? h.includes(p[1]) || h.push(p[1]) : y++;
  return h.sort(), { ok: !0, scope: a, subject: f, signer: s.pubkey, entries: h, skipped: y };
}
function jf(e, t) {
  const n = t.now ?? Math.floor(Date.now() / 1e3), r = `${t.namespace ?? Lo}:governance:${t.scope}:v1:${t.subject}`, s = t.root === void 0 ? xe(t.subject) ? [t.subject.split(":")[1]] : null : To(t.root);
  if (!s) return { ok: !1, reason: "wrong_signer", futureDated: [] };
  const o = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of e) {
    if (!$o(c) || c.kind !== mr || !s.includes(c.pubkey) || a.has(c.id)) continue;
    const f = c.tags.filter((l) => l[0] === "d");
    f.length !== 1 || f[0][1] !== r || !Ro(c) || (a.add(c.id), c.created_at > n + Dt.ahead ? i.push(c.id) : o.push(c));
  }
  return o.length ? (o.sort((c, f) => f.created_at - c.created_at || (c.id < f.id ? -1 : 1)), { ...Kn(o[0], { root: s, now: n }), futureDated: i }) : { ok: !1, reason: "not_found", futureDated: i };
}
function Ff(e) {
  const t = [...new Set(e.people)].sort();
  if (!xe(e.subject) || t.length > Dt.write || !t.every(Ht) || !Number.isSafeInteger(e.createdAt)) return null;
  const n = Number.isSafeInteger(e.notBefore) && e.notBefore + 1 > e.createdAt ? e.notBefore + 1 : e.createdAt;
  return { kind: mr, created_at: n, content: "", tags: [["d", Ic(e.scope, e.subject)], ["v", "1"], ["scope", e.scope], ["subject", e.subject], ...t.map((r) => ["p", r])] };
}
const Mo = ["allow", "unallow", "block", "unblock"], ss = (e) => e === "allow" || e === "unallow" ? "user-allow" : "user-deny";
function Nc(e, t, n) {
  const r = e.includes(n);
  return t === "allow" || t === "block" ? r ? null : [...e, n].sort() : r ? e.filter((s) => s !== n) : null;
}
function zf(e, t, n) {
  const r = /^37300:([0-9a-f]{64}):([\s\S]{1,128})$/u.exec(n), s = e;
  if (!r || !s || typeof s != "object" || !s.publishers || !s.worlds || typeof s.publishers != "object" || typeof s.worlds != "object") return null;
  const [, o, i] = r, a = (u) => {
    const h = s.publishers[u]?.worlds;
    return Array.isArray(h) && h.includes(i);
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
  const l = Array.isArray(c.keepers) ? [...new Set(c.keepers.filter(Ht))] : [], d = l.length ? l.slice(0, Dt.root) : Object.keys(s.publishers).filter((u) => Ht(u) && a(u)).slice(0, Dt.root);
  return d.length ? { coordinate: n, keepers: d, d: i } : null;
}
function Vf(e, t) {
  const n = Kn(e, { root: [t.pubkey], now: t.now });
  if (!n.ok || n.subject !== t.world || n.scope !== ss(t.change) || n.skipped !== 0) return !1;
  const r = t.list === null ? [] : ((o) => o.ok && o.subject === t.world && o.scope === ss(t.change) ? o.entries : null)(Kn(t.list, { root: [t.pubkey], now: t.now }));
  if (!r) return !1;
  const s = Nc(r, t.change, t.key);
  return !!s && JSON.stringify(s) === JSON.stringify(n.entries) && Math.abs(e.created_at - t.now) < 600;
}
const Ar = 37301, Co = "default", Bc = "Avatar preference", ln = ["color", "accent", "light", "build", "head", "face", "accessory", "body", "shoulders", "pattern", "finish", "eye", "chest"], Oc = {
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
}, Lc = /^#[0-9a-f]{6}$/u, os = /^[0-9a-f]{64}$/u;
function Uo(e) {
  if (typeof e != "string" || e.length === 0 || new TextEncoder().encode(e).length > 32) return !1;
  const t = "\\p{Extended_Pictographic}(?:\\uFE0F|\\p{Emoji_Modifier})?";
  return new RegExp(
    `^(?:\\p{Regional_Indicator}{2}|[0-9#*]\\uFE0F?\\u20E3|\\u{1F3F4}[\\u{E0020}-\\u{E007E}]+\\u{E007F}|${t}(?:\\u200D${t})*)$`,
    "u"
  ).test(e);
}
function Do(e, t) {
  return typeof t != "string" ? !1 : e === "color" || e === "accent" || e === "light" ? Lc.test(t) : (e === "eye" || e === "chest") && Uo(t) ? !0 : Oc[e].includes(t);
}
const is = { least: 0.85, most: 2.55 };
function as(e) {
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
function Ho(e, t = !1) {
  if (!e || typeof e != "object") return null;
  const n = e, r = t ? cs(n.url) : as(n.url);
  if (!r || n.format !== "vrm" && n.format !== "glb" || typeof n.sha256 != "string" || !os.test(n.sha256)) return null;
  let s;
  if (n.height !== void 0) {
    if (typeof n.height != "number" || !Number.isFinite(n.height) || n.height < is.least || n.height > is.most || Math.round(n.height * 100) !== n.height * 100) return null;
    s = n.height;
  }
  let o;
  if (n.thumb !== void 0) {
    const i = n.thumb, a = i && (t ? cs(i.url) : as(i.url));
    if (!i || !a || typeof i.sha256 != "string" || !os.test(i.sha256)) return null;
    o = { url: a, sha256: i.sha256 };
  }
  return { url: r, format: n.format, sha256: n.sha256, ...s !== void 0 ? { height: s } : {}, ...o ? { thumb: o } : {} };
}
const cs = (e) => {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return t.protocol === "https:" && !t.username && !t.password ? t.href : "";
  } catch {
    return "";
  }
};
function Wf(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) return { why: "parts" };
  const n = {};
  for (const s of ln) {
    const o = e[s];
    if (o !== void 0) {
      if (!Do(s, o)) return { why: "parts" };
      n[s] = o;
    }
  }
  let r;
  if (t !== void 0) {
    const s = Ho(t);
    if (!s) return { why: "model" };
    r = s;
  }
  return Object.keys(n).length === 0 && !r ? { why: "parts" } : { parts: n, ...r ? { model: r } : {} };
}
function $c(e, t, n) {
  const r = [["d", Co]];
  for (const s of ln) e[s] !== void 0 && r.push(["simple", s, e[s]]);
  return t && (r.push(["model", t.url, t.format, t.sha256]), t.height !== void 0 && r.push(["height", t.height.toFixed(2)]), t.thumb && r.push(["thumb", t.thumb.url, t.thumb.sha256])), r.push(["alt", Bc]), { kind: Ar, created_at: Math.floor(n), tags: r, content: "" };
}
function Tc(e) {
  const t = e;
  if (!t || t.kind !== Ar || !Array.isArray(t.tags)) return null;
  const n = t.tags;
  if (!n.some((a) => Array.isArray(a) && a[0] === "d" && a[1] === Co)) return null;
  const r = {};
  let s = {};
  for (const a of n)
    !Array.isArray(a) || typeof a[0] != "string" || (a[0] === "simple" && ln.includes(a[1]) && Do(a[1], a[2]) && (r[a[1]] = a[2]), a[0] === "model" && (s = { ...s, url: a[1], format: a[2], sha256: a[3] }), a[0] === "height" && typeof a[1] == "string" && (s.heightText = a[1]), a[0] === "thumb" && (s.thumb = { url: a[1], sha256: a[2] }));
  const o = s.heightText !== void 0 ? Number(s.heightText) : void 0, i = s.url !== void 0 ? Ho({ url: s.url, format: s.format, sha256: s.sha256, ...o !== void 0 ? { height: o } : {}, ...s.thumb ? { thumb: s.thumb } : {} }) : null;
  return { parts: r, ...i ? { model: i } : {} };
}
function Rc(e) {
  if (e.kind !== Ar || e.content !== "") return !1;
  const t = Tc(e);
  return t ? JSON.stringify($c(t.parts, t.model, e.created_at).tags) === JSON.stringify(e.tags) : !1;
}
const ls = {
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
function Gf(e, t) {
  const n = [];
  e === null && n.push("Your look as it is now couldn't be read, so the whole new look is shown.");
  let r = 0;
  for (const o of ln) {
    const i = t.parts[o];
    if (i === void 0) continue;
    const a = e?.parts[o];
    if (a === i) {
      r += 1;
      continue;
    }
    const c = (f) => Uo(f) ? `${f} (${[...f].map((l) => `U+${l.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join(" ")})` : f;
    n.push(a !== void 0 ? `${ls[o]}: ${c(a)} → ${c(i)}` : `${ls[o]}: ${c(i)}`);
  }
  if (r && n.push(`${r} ${r === 1 ? "part stays" : "parts stay"} as ${r === 1 ? "it is" : "they are"}.`), t.model) {
    const o = t.model;
    n.push(`Wear a 3D model (${o.format.toUpperCase()}) in worlds that draw them, kept at ${new URL(o.url).hostname}${o.height !== void 0 ? `, ${o.height.toFixed(2)} m tall` : ""}.`), n.push("Each person who sees you fetches it only from file hosts on their own list. This page fetches nothing of it.");
  }
  const s = e !== null && Object.keys(e.parts).length === 0 && !e.model;
  return { lines: n, first: s };
}
const qf = {
  title: "Change how you look in every world?",
  yes: "Use this look everywhere",
  no: "Not now",
  first: "Your look will be the same in every world that draws people, so anyone there can tell it's you. You can still go plain for any trip.",
  inVr: "Change your look on BitLogin's page."
}, Yf = ["https://portal.bitblocks.network"], Zf = ["https://bitportal.network", "https://www.bitportal.network"], Xf = "https://*.bitblocks.network", Jf = "https://*.bitportal.network";
function fs(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 4e3 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const jn = 3, Qf = { burst: 6, perMs: 6e4, hourly: 60 }, Le = {
  /** A list handed over to be changed is not read past this many tags, or this much content. */
  tags: 2e4,
  contentChars: 1e5,
  tagItems: 16,
  tagChars: 1e3
}, Mc = ["follows", "messages", "items"];
function fe(e) {
  return Array.isArray(e) ? Mc.filter((t) => e.includes(t)) : [];
}
const Cc = ["nswp:world", "bitlogin:site"], Uc = /^[0-9a-f]{64}$/u;
function us(e, t) {
  if (e && (e.kind !== jn || !Array.isArray(e.tags)) || !e && !t.fromNothing) return null;
  const n = typeof t.add == "string" ? t.add.toLowerCase() : "", r = typeof t.remove == "string" ? t.remove.toLowerCase() : "";
  if (n === "" == (r === "")) return null;
  const s = n || r;
  if (!Uc.test(s) || n && (e?.pubkey ?? t.pubkey) === n) return null;
  const o = e ? e.tags.filter((l) => Array.isArray(l) && l.every((d) => typeof d == "string") && !Cc.includes(l[0] ?? "")) : [], i = (l) => l[0] === "p" && typeof l[1] == "string" && l[1].toLowerCase() === s, a = o.some(i);
  if (n ? a : !a) return null;
  const c = n ? [...o.map((l) => [...l]), ["p", n]] : o.filter((l) => !i(l)).map((l) => [...l]), f = Math.max(Math.floor(t.nowSeconds), e ? e.created_at + 1 : 0);
  return { kind: jn, created_at: f, tags: c, content: typeof e?.content == "string" ? e.content : "" };
}
function Dc(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== jn || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > Le.tags || typeof n.content != "string" || n.content.length > Le.contentChars) return null;
  for (const r of n.tags)
    if (!Array.isArray(r) || r.length > Le.tagItems || !r.every((s) => typeof s == "string" && s.length <= Le.tagChars)) return null;
  return at(e) ? e : null;
}
function tu(e) {
  const t = { add: e.add, remove: e.remove, nowSeconds: e.nowSeconds, pubkey: e.pubkey };
  if (e.list === null || e.list === void 0) return e.seen ? null : us(null, { ...t, fromNothing: !0 });
  const n = Dc(e.list, e.pubkey);
  return !n || e.seen && n.created_at < e.seen ? null : us(n, t);
}
function eu(e, t) {
  return e === null ? t.answered > 0 && t.newestAt === 0 : e.created_at >= t.newestAt;
}
const Po = 37308, Ko = "bag", Fn = 37303, Hc = "A bag: the items this person has", xt = {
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
}, nu = { burst: 3, perMs: 6e4, hourly: 20 }, ds = 20, ru = { burst: 6, perMs: 6e4, hourly: 60 }, Pc = ["nswp:world", "bitlogin:site"], Kc = /^[0-9a-f]{64}$/u, jc = /^[a-z0-9][a-z0-9-]{0,63}$/u;
function kt(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const [t, n, ...r] = e.split(":"), s = r.join(":");
  return t === String(Fn) && Kc.test(n ?? "") && jc.test(s) ? `${Fn}:${n}:${s}` : "";
}
function Fc(e) {
  if (!e || !Array.isArray(e.tags)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e.tags) {
    if (!Array.isArray(n) || n[0] !== "a") continue;
    const r = kt(n[1]);
    r && t.size < xt.items && t.add(r);
  }
  return [...t];
}
function zc(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== Po || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > xt.tags) return null;
  for (const s of n.tags)
    if (!Array.isArray(s) || s.length > xt.tagItems || !s.every((o) => typeof o == "string" && o.length <= xt.tagChars)) return null;
  const r = n.tags.filter((s) => s[0] === "d");
  return r.length !== 1 || r[0][1] !== Ko ? null : at(e) ? e : null;
}
function su(e, t) {
  let n = null;
  for (const r of e) {
    const s = zc(r, t);
    s && (!n || s.created_at > n.created_at || s.created_at === n.created_at && s.id < n.id) && (n = s);
  }
  return n;
}
function ou(e, t) {
  const n = e.filter((o) => o.responded);
  if (n.length < Math.min(2, e.length) || n.length === 0) return !1;
  const r = new Set(t);
  return e.filter((o) => r.has(o.relayUrl)).length === 0 || n.some((o) => r.has(o.relayUrl));
}
function iu(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e.items_offered : null;
  if (!Array.isArray(t)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const r of t.slice(0, xt.offered)) {
    const s = $a(r), o = kt(s ? `${s.kind}:${s.pubkey}:${s.identifier}` : r);
    !o || n.has(o) || n.set(o, { item: o, relays: (s?.relays ?? []).filter((i) => i.length <= xt.hintChars).slice(0, xt.hints) });
  }
  return [...n.values()];
}
function Vc(e, t) {
  const n = kt(t);
  if (!n || !at(e)) return null;
  const [, r, s] = n.split(":");
  if (e.kind !== Fn || e.pubkey !== r) return null;
  const o = e.tags.filter((i) => i[0] === "d");
  return o.length === 1 && o[0][1] === s ? e : null;
}
function au(e, t) {
  let n = null;
  for (const r of e) {
    const s = Vc(r, t);
    s && (!n || s.created_at > n.created_at) && (n = s);
  }
  return n;
}
function cu(e) {
  return e.tags.some((t) => t[0] === "guests" && t[1] === "no");
}
function lu(e, t, n) {
  const r = kt(t);
  if (!r) return null;
  const s = e ? e.tags.filter((o) => !Pc.includes(o[0] ?? "") && o[0] !== "d" && o[0] !== "alt").map((o) => [...o]) : [];
  return s.some((o) => o[0] === "a" && kt(o[1]) === r) ? { had: !0 } : Fc({ tags: s }).length >= xt.items ? { full: !0 } : {
    next: {
      kind: Po,
      created_at: Math.max(Math.floor(n), e ? e.created_at + 1 : 0),
      tags: [["d", Ko], ...s, ["a", r], ["alt", Hc]],
      content: ""
    }
  };
}
function fu(e, t) {
  const n = (Array.isArray(e) ? e : []).filter((r) => typeof r == "number" && Number.isFinite(r) && r > t - 864e5 && r <= t).slice(-ds);
  return { times: n, ok: n.length < ds };
}
const Ge = (e) => typeof e == "string" && e.includes("*") ? _t(e) : C(e), Er = 30078, jo = "bitlogin:taken-back:v1", Wc = 10002, tt = {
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
}, uu = { allBefore: 0, sites: [] }, Fo = /^[0-9a-f]{32}$/u, Et = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
function Gc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.v !== 1 || !Array.isArray(t.sites)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const o of t.sites.slice(0, tt.sites * 2)) {
    if (!o || typeof o != "object") continue;
    const i = o, a = Ge(i.site), c = Et(i.before);
    !a || a !== i.site || !c || n.set(a, Math.max(n.get(a) ?? 0, c));
  }
  const r = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.devices) ? t.devices.slice(0, tt.sites * 2) : []) {
    const i = o ?? {}, a = Et(i.before);
    typeof i.device != "string" || !Fo.test(i.device) || !a || r.set(i.device, Math.max(r.get(i.device) ?? 0, a));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.vr) ? t.vr.slice(0, tt.sites * 2) : []) {
    const i = o ?? {}, a = Ge(i.site), c = Et(i.before);
    !a || a !== i.site || !c || s.set(a, Math.max(s.get(a) ?? 0, c));
  }
  return { allBefore: Et(t.all_before), sites: [...n].map(([o, i]) => ({ site: o, before: i })), ...r.size ? { devices: [...r].map(([o, i]) => ({ device: o, before: i })) } : {}, ...s.size ? { vr: [...s].map(([o, i]) => ({ site: o, before: i })) } : {} };
}
const du = (e) => JSON.stringify({ v: 1, all_before: e.allBefore, sites: e.sites, ...e.devices?.length ? { devices: e.devices } : {}, ...e.vr?.length ? { vr: e.vr } : {} });
function $e(e, t, n) {
  const r = Math.max(e.allBefore, t.allBefore), s = (y, p) => {
    const m = /* @__PURE__ */ new Map();
    for (const E of p) m.set(E[y], Math.max(m.get(E[y]) ?? 0, E.before));
    return [...m].map(([E, L]) => ({ [y]: E, before: L })).sort((E, L) => L.before - E.before);
  }, o = s("site", [...e.sites, ...t.sites]).filter((y) => y.before > r), i = s("device", [...e.devices ?? [], ...t.devices ?? []]).filter((y) => y.before > r && y.before + tt.entrySec > n), a = s("site", [...e.vr ?? [], ...t.vr ?? []]).filter((y) => y.before > r), c = tt.sites, f = [...o.slice(c), ...i.slice(c), ...a.slice(c)].map((y) => y.before), l = Math.max(r, ...f), d = o.slice(0, c).filter((y) => y.before > l), u = i.slice(0, c).filter((y) => y.before > l), h = a.slice(0, c).filter((y) => y.before > l);
  return { allBefore: l, sites: d, ...u.length ? { devices: u } : {}, ...h.length ? { vr: h } : {} };
}
function hu(e, t, n) {
  const r = Math.floor(n);
  if ("site" in t && t.vr === !0) {
    const o = Ge(t.site);
    return o ? $e(e, { allBefore: 0, sites: [], vr: [{ site: o, before: r }] }, r) : e;
  }
  if ("all" in t) return $e(e, { allBefore: r, sites: [] }, r);
  if ("device" in t) return Fo.test(t.device) ? $e(e, { allBefore: 0, sites: [], devices: [{ device: t.device, before: r }] }, r) : e;
  const s = Ge(t.site);
  return s ? $e(e, { allBefore: 0, sites: [{ site: s, before: r }] }, r) : e;
}
function pu(e, t, n) {
  const r = _t(t);
  return (e.vr ?? []).some((s) => s.before >= n && (s.site === t || (r ? ge(s.site, r) : !!_t(s.site) && ge(t, s.site))));
}
function qc(e, t, n, r) {
  if (e.allBefore >= n || r && (e.devices ?? []).some((o) => o.device === r && o.before >= n)) return !0;
  const s = _t(t);
  return e.sites.some(
    (o) => o.before >= n && (o.site === t || (s ? ge(o.site, s) : !!_t(o.site) && ge(t, o.site)))
  );
}
function yu(e, t, n) {
  let r = null;
  for (const s of e)
    !at(s) || s.kind !== Er || s.pubkey !== t || s.tags.some((o) => o[0] === "d" && o[1] === jo) && (s.created_at > n + tt.skewSec || (!r || s.created_at > r.created_at) && (r = s));
  return r;
}
function vr(e) {
  const t = e.toLowerCase().replace(/\.$/u, "");
  if (!t.includes(".") || t.startsWith("[") || t.includes(":") || /^[0-9.]+$/u.test(t) || /^0x/u.test(t)) return !1;
  const n = t.split(".");
  return !n.every((r) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/u.test(r)) || /^[0-9]+$/u.test(n[n.length - 1]) ? !1 : !["localhost", "local", "internal", "lan", "home", "intranet", "private", "corp", "test", "invalid", "onion"].includes(n[n.length - 1]);
}
function Yc(e, t = tt.relays) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const r of e) {
    if (typeof r != "string" || r.length > 200 || !ka(r)) continue;
    let s;
    try {
      s = new URL(r);
    } catch {
      continue;
    }
    if (s.protocol !== "wss:" || s.search || !vr(s.hostname)) continue;
    const o = `${s.protocol}//${s.host}${s.pathname === "/" ? "" : s.pathname}`;
    if (n.includes(o) || n.push(o), n.length >= t) break;
  }
  return n;
}
function gu(e, t, n = tt.relays) {
  let r = null;
  for (const s of e)
    !at(s) || s.kind !== Wc || s.pubkey !== t || (!r || s.created_at > r.created_at) && (r = s);
  return r ? Yc(
    r.tags.filter((s) => s[0] === "r" && (s[2] === void 0 || s[2] === "write")).map((s) => s[1]),
    n
  ) : [];
}
function Zc(e) {
  return e.answered < Math.min(2, e.asked) || e.answered === 0 ? !1 : e.newestAt === null ? e.seenAt === 0 : e.readable && e.newestAt >= e.seenAt;
}
const bu = (e) => `bitlogin:take-back-round:v1:${e}`;
function wu(e, t) {
  if (typeof e != "string" || e.length > 2e5) return null;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return null;
  }
  return !n || typeof n.at != "number" || !Number.isFinite(n.at) || n.at > t + 5 || t - n.at >= tt.checkEverySec ? null : n.pending === !0 ? { at: n.at, pending: !0, asked: 0, answered: 0, records: [], lists: [] } : typeof n.asked != "number" || typeof n.answered != "number" || !Array.isArray(n.records) || !Array.isArray(n.lists) ? null : { at: n.at, asked: n.asked, answered: n.answered, records: n.records.slice(0, 24), lists: n.lists.slice(0, 24) };
}
function Xc(e, t, n) {
  const r = Math.max(n, 0);
  return r && e - r < tt.checkEverySec ? "fresh" : e - Math.max(r, t) >= tt.staleSec ? "overdue" : "due";
}
function mu(e, t) {
  return { kinds: [Er], authors: [e], "#d": [jo], since: Math.floor(t) };
}
const Au = (e) => `bitlogin:widget-take-back:v1:${e}`, Eu = 1;
function vu(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!t || typeof t != "object") return null;
  const n = t, r = Et(n.at);
  return r ? { at: r, checkedAt: Et(n.checkedAt), seenAt: Et(n.seenAt) } : null;
}
const xu = (e) => JSON.stringify(e), Su = (e) => `bitlogin:take-back-seen:v1:${e}`;
function ku(e) {
  if (typeof e != "string") return null;
  try {
    return Gc(JSON.parse(e));
  } catch {
    return null;
  }
}
function _u(e, t) {
  return t.checkedAt > e + tt.skewSec || t.at > e + tt.skewSec ? "due" : Xc(e, t.at, t.checkedAt);
}
function Iu(e) {
  return e.known && qc(e.known, e.site, e.check.at) ? { state: "ended" } : Zc({ asked: e.round.asked, answered: e.round.answered, seenAt: e.check.seenAt, newestAt: e.newestAt, readable: e.readable }) ? { state: "ok", check: { ...e.check, checkedAt: e.round.at, seenAt: Math.max(e.check.seenAt, e.readable && e.newestAt !== null ? e.newestAt : 0) } } : e.due === "overdue" ? { state: "stale" } : { state: "ok" };
}
function Nu(e) {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t) return { refused: "Type the address of the app, as your browser shows it." };
  if (t.length > 300 || /\s/u.test(t)) return { refused: "That isn't an address. Type it as your browser shows it, such as app.example.com." };
  const n = /^[a-z][a-z0-9+.-]*:\/\//iu.test(t);
  if (n && !/^https?:\/\//iu.test(t)) return { refused: "Only a web address can be taken back: one that starts https:// or http://." };
  const r = /^(localhost|127\.\d{1,3}\.\d{1,3}\.\d{1,3}|\[::1\])(:\d+)?(\/|$)/iu.test(t), s = n ? t : `${r ? "http" : "https"}://${t}`;
  if (/^https:\/\/\*\./iu.test(s)) {
    const a = _t(s.toLowerCase().replace(/\/+$/u, ""));
    return a ? { site: a } : { refused: "That isn't an address BitLogin can take back. A whole domain is written *.example.com." };
  }
  const o = C(s);
  if (!o) return { refused: "That isn't an address. Type it as your browser shows it, such as app.example.com." };
  const i = new URL(o).hostname;
  return !i.includes(".") && i !== "localhost" && !i.startsWith("[") ? { refused: "That isn't a full address. Type it as your browser shows it, such as app.example.com." } : { site: o };
}
const Bu = "bitlogin:signed-in-at:v1", zo = 200, Ou = { apps: [] };
function Lu(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.v !== 1 || !Array.isArray(t.apps)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const r of t.apps.slice(0, zo * 2)) {
    const s = r ?? {}, o = C(s.site), i = Et(s.at);
    !o || o !== s.site || !i || n.set(o, Math.min(n.get(o) ?? i, i));
  }
  return { apps: [...n].map(([r, s]) => ({ site: r, at: s })) };
}
const $u = (e) => JSON.stringify({ v: 1, apps: e.apps });
function Tu(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const { site: s, at: o } of [...e.apps, ...t.apps]) n.set(s, Math.min(n.get(s) ?? o, o));
  return { apps: [...n].map(([s, o]) => ({ site: s, at: o })).sort((s, o) => o.at - s.at || (s.site < o.site ? -1 : 1)).slice(0, zo) };
}
const Ru = (e, t) => !!C(t) && !e.apps.some((n) => n.site === t);
function Mu(e, t, n, r) {
  let s = null;
  for (const o of e)
    !at(o) || o.kind !== Er || o.pubkey !== t || o.tags.some((i) => i[0] === "d" && i[1] === n) && (o.created_at > r + tt.skewSec || (!s || o.created_at > s.created_at) && (s = o));
  return s;
}
const qe = "https://*.", Jc = [
  "bitblocks.network",
  // BitPortal's worlds' new home (the owner, 2026-12-04/05): <world>.bitportal.network, run by the same owner.
  "bitportal.network"
];
function _t(e) {
  if (typeof e != "string" || e.length > 260 || !e.startsWith(qe)) return "";
  const t = e.slice(qe.length);
  return t !== t.toLowerCase() || t.endsWith(".") || !vr(t) ? "" : e;
}
const xr = (e) => _t(e) ? e.slice(qe.length) : "";
function ge(e, t) {
  const n = xr(t);
  if (!n || typeof e != "string") return !1;
  try {
    const r = new URL(e);
    return r.protocol !== "https:" || r.port || r.origin !== e || !vr(r.hostname) ? !1 : r.hostname === n || r.hostname.endsWith(`.${n}`);
  } catch {
    return !1;
  }
}
const Cu = (e) => Jc.includes(xr(e)), Qc = ["bitblocks.network", "bitportal.network"], tl = ["bitblocks.network"], Uu = (e) => tl.some((t) => ge(e, `${qe}${t}`)), Du = (e) => typeof e == "string" && Qc.includes(xr(e)), zn = 14, Vo = 13, el = 1059, nl = 10050, Ye = {
  /** The most characters in one message. */
  chars: 2e3,
  /** No more than this many relays are put in a list of where messages reach someone. */
  relays: 4,
  /** A wrap handed over to be opened is not read past this many characters of content. */
  wrapChars: 6e4
}, Hu = { burst: 10, perMs: 6e4, hourly: 200 }, Pu = { burst: 600, perMs: 6e4, hourly: 12e3 }, Ku = { burst: 3, perMs: 6e4, hourly: 12 }, Ze = /^[0-9a-f]{64}$/u, rl = [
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
function Xe(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, Ye.chars * 8).normalize("NFC")) {
    const r = n.codePointAt(0);
    t += rl.some(([s, o]) => r >= s && r <= o) ? " " : n;
  }
  return t = t.replace(/[^\S\n]+/gu, " ").replace(/ ?\n ?/gu, `
`).replace(/\n{3,}/gu, `

`).trim(), [...t].slice(0, Ye.chars).join("").trim();
}
function sl(e) {
  const t = Xe(e.text);
  if (!Ze.test(e.from) || typeof e.to != "string" || !Ze.test(e.to) || e.from === e.to || !t) return null;
  const n = { kind: zn, pubkey: e.from, created_at: Math.floor(e.nowSeconds), tags: [["p", e.to]], content: t };
  return { ...n, id: an(n) };
}
function ju(e, t) {
  const n = e.getPublicKey(), r = sl({ from: n, to: t.to, text: t.text, nowSeconds: t.nowSeconds });
  if (!r) return null;
  const s = JSON.stringify(r), o = (i) => e.signEvent({ kind: Vo, created_at: Math.floor(t.nowSeconds), tags: [], content: e.nip44Encrypt(i, s) });
  return { message: r, seals: [o(r.tags[0][1]), o(n)] };
}
function ol(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  return !at(t) || t.kind !== Vo || t.tags.length !== 0 ? null : t;
}
function il(e, t, n) {
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.kind !== zn || r.pubkey !== t || typeof r.pubkey != "string" || !Ze.test(r.pubkey) || typeof r.content != "string" || typeof r.created_at != "number" || !Number.isInteger(r.created_at) || !Array.isArray(r.tags) || !r.tags.every((a) => Array.isArray(a) && a.every((c) => typeof c == "string"))) return null;
  const s = [...new Set(r.tags.filter((a) => a[0] === "p" && typeof a[1] == "string" && Ze.test(a[1])).map((a) => a[1]))], o = Xe(r.content);
  return s.length === 0 || !o || r.pubkey !== n && !s.includes(n) ? null : { id: an({ kind: zn, pubkey: r.pubkey, created_at: r.created_at, tags: r.tags, content: r.content }), from: r.pubkey, to: s, text: o, at: r.created_at };
}
function Fu(e, t) {
  const n = e.getPublicKey();
  if (!t || typeof t != "object") return null;
  const r = t;
  if (r.kind !== el || typeof r.content != "string" || r.content.length > Ye.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20 || !at(t) || !t.tags.some((s) => s[0] === "p" && s[1] === n)) return null;
  try {
    const s = ol(e.nip44Decrypt(t.pubkey, t.content));
    return s ? il(e.nip44Decrypt(s.pubkey, s.content), s.pubkey, n) : null;
  } catch {
    return null;
  }
}
function Wo(e) {
  if (typeof e != "string" || e.length > 200) return "";
  try {
    const t = new URL(e.trim()), n = t.hostname;
    return t.protocol !== "wss:" || t.username || t.password || !n.includes(".") || n.startsWith("[") || /^[0-9.]+$/u.test(n) || /\.(local|localhost|internal|lan|home)$/iu.test(n) ? "" : (t.hash = "", t.href.replace(/\/$/u, ""));
  } catch {
    return "";
  }
}
const al = 22242, zu = { burst: 10, perMs: 6e4, hourly: 60 };
function Vu(e, t) {
  if (typeof e.relay != "string" || Wo(e.relay) !== e.relay) return null;
  const n = e.challenge;
  return typeof n != "string" || n.length < 1 || n.length > 256 || !/^[\x21-\x7e]+$/u.test(n) ? null : { kind: al, created_at: Math.floor(t), tags: [["relay", e.relay], ["challenge", n]], content: "" };
}
function Wu(e, t) {
  if (!Array.isArray(e) || e.length > 8) return null;
  const n = [...new Set(e.map(Wo).filter(Boolean))].slice(0, Ye.relays);
  return n.length === 0 ? null : { kind: nl, created_at: Math.floor(t), tags: n.map((r) => ["relay", r]), content: "" };
}
const cl = 37306, hs = 37300, Vn = {
  /** No more scores than this for one world in `perMs`, and in an hour. Counted apart from notes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The most a score may be. */
  most: 9007199254740991,
  /** The longest a board's title may be, in characters. */
  title: 60
}, ll = /^[a-z0-9][a-z0-9-]{0,31}$/u, fl = /^(\d+):([0-9a-f]{64}):(.*)$/su;
function Yt(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const t = fl.exec(e);
  return t && Number(t[1]) === hs && t[3] !== "" ? `${hs}:${t[2]}:${t[3]}` : "";
}
function Wn(e) {
  return typeof e == "string" && ll.test(e) ? e : "";
}
function Gn(e) {
  const t = typeof e == "string" && /^\d{1,16}$/u.test(e) ? Number(e) : e;
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= Vn.most ? t : null;
}
function qn(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, Vn.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, Vn.title).join("").trim();
}
function ul(e, t) {
  if (e !== "time") return String(t).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
  const n = Math.round(t / 100), r = Math.floor(n / 600), s = n % 600 / 10;
  return r ? `${r} min ${s.toFixed(1)} s` : `${s.toFixed(1)} s`;
}
function Gu(e) {
  const t = C(e.origin), n = Yt(e.world), r = Wn(e.board), s = Gn(e.score);
  if (!t || !n || !r || s === null) return null;
  const o = qn(e.title), i = e.format === "time" ? "time" : "number";
  return {
    kind: cl,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["board", r, ...o ? [o] : []],
      ["score", String(s), ...i === "time" ? ["time"] : []],
      ["alt", `A score in a world: ${o ? `${o}: ` : ""}${ul(i, s)}`],
      [Je, t]
    ],
    content: ""
  };
}
const dl = 37307, ps = {
  /** No more than this many for one world in `perMs`, and in an hour. Counted apart from notes and scores. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The longest a title may be, in characters. */
  title: 60
}, hl = /^[a-z0-9][a-z0-9-]{0,31}$/u;
function Yn(e) {
  return typeof e == "string" && hl.test(e) ? e : "";
}
function Zn(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, ps.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, ps.title).join("").trim();
}
function qu(e) {
  const t = C(e.origin), n = Yt(e.world), r = Yn(e.id), s = Zn(e.title);
  return !t || !n || !r || !s ? null : {
    kind: dl,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["achievement", r],
      ["title", s],
      ["alt", `An achievement in a world: ${s}`],
      [Je, t]
    ],
    content: ""
  };
}
const Go = "nswp-signer", qo = "nswp-handoff", fn = 1, ue = {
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
}, pl = [1, 7], yl = [4, 13, 14, 15, 1059, 1060, 13194, 22242, 23194, 23195, 24133, 27235, 27300, 27301, 30078], gl = [0, 5, 10002], Yu = { burst: 2, perMs: 6e4, hourly: 10 }, Zu = !0, Xu = 5 * 6e4;
function Sr(e) {
  return typeof e != "number" || !Number.isInteger(e) || e < 0 || e > 65535 || yl.includes(e) ? "never" : pl.includes(e) ? "ordinary" : "careful";
}
const Je = "nswp:world";
function C(e) {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin !== "null" ? t.origin : "";
  } catch {
    return "";
  }
}
function Xn(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, 400).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, 48).join("").trim();
}
function bl(e, t, n) {
  return kr(e, t, n, (r) => Sr(r) === "ordinary");
}
const wl = 27300;
function Ju(e) {
  return !e || e.sign.includes(wl);
}
const ys = 37308, ml = ["https://portal.bitblocks.network", "https://bitportal.network", "https://www.bitportal.network"];
function Qu(e, t, n) {
  const r = e, s = ml.includes(t) && r?.kind === ys && Array.isArray(r.tags) && r.tags.some((o) => Array.isArray(o) && o[0] === "d") && r.tags.filter((o) => Array.isArray(o) && o[0] === "d").every((o) => o[1] === "bag" && o.length === 2);
  return kr(e, t, n, (o) => Sr(o) === "ordinary" || o === ys && s);
}
function Al(e, t, n) {
  return kr(e, t, n, (r) => Sr(r) === "careful" && gl.includes(r));
}
function kr(e, t, n, r) {
  const s = C(t);
  if (!s || !e || typeof e != "object") return null;
  const o = e;
  if (!r(o.kind) || typeof o.content != "string" || [...o.content].length > ue.contentChars || !Array.isArray(o.tags) || o.tags.length > ue.tags) return null;
  const i = [];
  for (const a of o.tags) {
    if (!Array.isArray(a) || a.length === 0 || a.length > ue.tagItems || !a.every((c) => typeof c == "string" && c.length <= ue.tagChars)) return null;
    a[0] !== Je && i.push([...a]);
  }
  return i.push([Je, s]), { kind: o.kind, created_at: Math.floor(n), tags: i, content: o.content };
}
function td(e = ue, t = []) {
  let n = t.filter((r) => typeof r == "number" && Number.isFinite(r));
  return {
    times: () => [...n],
    take(r) {
      return n = n.filter((s) => r - s < 36e5), n.length >= e.hourly || n.filter((s) => r - s < e.perMs).length >= e.burst ? !1 : (n.push(r), !0);
    }
  };
}
const Yo = /^[0-9a-z-]{1,40}$/iu, Z = /^[0-9a-f]{64}$/u, ed = (e) => ({ nswp: Go, v: fn, ...e });
function nd(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== Go || t.v !== fn || typeof t.id != "string" || !Yo.test(t.id)) return null;
  if (t.t === "state") return { t: "state", id: t.id };
  if (t.t === "carryReady") return { t: "carryReady", id: t.id };
  if (t.t === "carrySeal" && typeof t.to == "string" && /^[0-9a-f]{64}$/u.test(t.to)) return { t: "carrySeal", id: t.id, to: t.to };
  if (t.t === "carryOpen" && fs(t.sealed)) return { t: "carryOpen", id: t.id, sealed: fs(t.sealed) };
  if (t.t === "pair") return { t: "pair", id: t.id };
  if (t.t === "walletState" || t.t === "filesList" || t.t === "vrOff") return { t: t.t, id: t.id };
  if (t.t === "walletReceive" && it(t.sats)) return { t: "walletReceive", id: t.id, sats: it(t.sats), ...typeof t.mint == "string" && t.mint.length <= 300 ? { mint: t.mint } : {} };
  if (t.t === "walletClaim" && typeof t.quote == "string" && t.quote.length > 0 && t.quote.length <= 200) return { t: "walletClaim", id: t.id, quote: t.quote };
  if (t.t === "walletSend" && At(t.invoice)) return { t: "walletSend", id: t.id, invoice: At(t.invoice) };
  if (t.t === "walletToken" && it(t.sats)) return { t: "walletToken", id: t.id, sats: it(t.sats) };
  if (t.t === "walletTake" && typeof t.token == "string" && /^cashu[AB][A-Za-z0-9_\-=+/]{10,20000}$/u.test(t.token.trim())) return { t: "walletTake", id: t.id, token: t.token.trim() };
  if (t.t === "fileOpen" && typeof t.file == "string" && /^[A-Za-z0-9_-]{1,80}$/u.test(t.file)) return { t: "fileOpen", id: t.id, file: t.file };
  if (t.t === "fileSave") {
    const n = Qe(t);
    return n ? { t: "fileSave", id: t.id, ...n, private: t.private !== !1 } : null;
  }
  if (t.t === "confirmed" && typeof t.confirm == "string" && /^[0-9a-f]{24}$/u.test(t.confirm))
    return {
      t: "confirmed",
      id: t.id,
      confirm: t.confirm,
      yes: t.yes === !0,
      ...typeof t.file == "string" && t.file.length > 0 && t.file.length <= 200 ? { file: t.file } : {},
      // An Allow's press: only a choice among what was offered, by its number. No text.
      ...t.answer === "allow" || t.answer === "no" ? { answer: t.answer } : {},
      ...Number.isInteger(t.account) && t.account >= 1 && t.account <= 99 ? { account: t.account } : {}
    };
  if (t.t === "allow") return { t: "allow", id: t.id };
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
  if (t.t === "pay" && At(t.invoice)) return { t: "pay", id: t.id, invoice: At(t.invoice) };
  if (t.t === "tip" && it(t.sats) && (t.to === void 0 || typeof t.to == "string" && Z.test(t.to))) return { t: "tip", id: t.id, sats: it(t.sats), ...typeof t.to == "string" ? { to: t.to } : {} };
  if (t.t === "guests" && typeof t.world == "string" && t.world.startsWith("37300:") && xe(t.world) && Mo.includes(t.change) && typeof t.key == "string" && Z.test(t.key) && (t.list === null || t.list && typeof t.list == "object"))
    return { t: "guests", id: t.id, world: t.world, list: t.list, change: t.change, key: t.key, none: t.none === !0 };
  if (t.t === "have" && Array.isArray(t.listings)) {
    const n = t.listings.map(vt);
    return n.length === 0 || n.length > xl || n.some((r) => !r) ? null : { t: "have", id: t.id, listings: [...new Set(n)] };
  }
  if ((t.t === "buy" || t.t === "have") && vt(t.listing)) return { t: t.t, id: t.id, listing: vt(t.listing) };
  if (t.t === "file-pick") return { t: "file-pick", id: t.id };
  if (t.t === "file-save") {
    const n = Qe(t);
    return n ? { t: "file-save", id: t.id, ...n, private: t.private !== !1 } : null;
  }
  if (t.t === "pass" && typeof t.session == "string" && Z.test(t.session)) return { t: "pass", id: t.id, session: t.session };
  if (t.t === "save" && Rt(t.slot) && wr(t.data)) return { t: "save", id: t.id, slot: Rt(t.slot), data: t.data };
  if (t.t === "find" && Rt(t.slot)) return { t: "find", id: t.id, slot: Rt(t.slot) };
  if (t.t === "open" && t.event && typeof t.event == "object") return { t: "open", id: t.id, event: t.event };
  if (t.t === "want" && t.permissions === void 0 && Array.isArray(t.more)) return { t: "wantMore", id: t.id, more: fe(t.more) };
  if (t.t === "want" && t.permissions === void 0 && t.more === void 0 && t.family !== void 0) return { t: "wantFamily", id: t.id, family: _t(t.family), ...t.guest === !0 ? { guest: !0 } : {} };
  if (t.t === "bagAdd") return kt(t.item) ? { t: "bagAdd", id: t.id, item: kt(t.item), ...t.bag && typeof t.bag == "object" ? { bag: t.bag } : {} } : null;
  if (t.t === "follow" && (t.list === null || t.list && typeof t.list == "object")) {
    const n = typeof t.add == "string" && Z.test(t.add), r = typeof t.remove == "string" && Z.test(t.remove);
    return n === r ? null : { t: "follow", id: t.id, list: t.list, ...n ? { add: t.add } : { remove: t.remove } };
  }
  if (t.t === "score" && Yt(t.world) && Wn(t.board) && Gn(t.score) !== null) return { t: "score", id: t.id, world: Yt(t.world), board: Wn(t.board), score: Gn(t.score), ...qn(t.title) ? { title: qn(t.title) } : {}, ...t.format === "time" ? { format: "time" } : {} };
  if (t.t === "achieve" && Yt(t.world) && Yn(t.achievement) && Zn(t.title))
    return { t: "achieve", id: t.id, world: Yt(t.world), achievement: Yn(t.achievement), title: Zn(t.title) };
  if (t.t === "seal" && typeof t.to == "string" && Z.test(t.to) && Xe(t.text)) return { t: "seal", id: t.id, to: t.to, text: Xe(t.text) };
  if (t.t === "unwrap" && t.event && typeof t.event == "object") return { t: "unwrap", id: t.id, event: t.event };
  if (t.t === "messagesAuth" && typeof t.relay == "string" && t.relay.length <= 200 && typeof t.challenge == "string" && t.challenge.length >= 1 && t.challenge.length <= 256)
    return { t: "messagesAuth", id: t.id, relay: t.relay, challenge: t.challenge };
  if (t.t === "sessionsAuth" && typeof t.relay == "string" && t.relay.length <= 300 && typeof t.challenge == "string" && t.challenge.length >= 1 && t.challenge.length <= 256)
    return { t: "sessionsAuth", id: t.id, relay: t.relay, challenge: t.challenge };
  if (t.t === "sessionsSeal" && typeof t.to == "string" && Z.test(t.to) && typeof t.text == "string" && t.text.trim() !== "" && t.text.length <= 64e3 && (t.replyTo === void 0 || typeof t.replyTo == "string" && Z.test(t.replyTo)))
    return { t: "sessionsSeal", id: t.id, to: t.to, text: t.text, ...typeof t.replyTo == "string" ? { replyTo: t.replyTo } : {} };
  if (t.t === "sessionsOpen" && t.event && typeof t.event == "object") return { t: "sessionsOpen", id: t.id, event: t.event };
  if (t.t === "reach" && Array.isArray(t.relays) && t.relays.length <= 8 && t.relays.every((n) => typeof n == "string" && n.length <= 200)) return { t: "reach", id: t.id, relays: t.relays };
  if (t.t === "want") {
    const n = ii(t.permissions);
    return n ? { t: "want", id: t.id, permissions: n, ...t.asks === !0 ? { asks: !0 } : {} } : null;
  }
  return (t.t === "encrypt" || t.t === "decrypt") && typeof t.peer == "string" && Z.test(t.peer) && typeof t.text == "string" && t.text.length <= 2e5 ? { t: t.t, id: t.id, peer: t.peer, text: t.text, scheme: t.scheme === "nip04" ? "nip04" : "nip44" } : t.t === "read" && t.event && typeof t.event == "object" ? { t: "read", id: t.id, event: t.event } : null;
}
const El = [7375, 7376, 17375], vl = 2e4, Zo = 200, xl = 100, Sl = 25 * 1024 * 1024;
function Qe(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = xn(t.name), r = t.bytes instanceof Uint8Array ? t.bytes : t.bytes instanceof ArrayBuffer ? new Uint8Array(t.bytes) : null;
  return !n || !r || r.length === 0 || r.length > Sl ? null : { name: n, type: typeof t.type == "string" && /^[\x21-\x7e]{3,120}$/u.test(t.type) && t.type.includes("/") ? t.type.toLowerCase() : "application/octet-stream", bytes: r };
}
const Te = (e) => {
  try {
    const t = new URL(String(e));
    return typeof e == "string" && e.length <= 400 && (t.protocol === "https:" || t.protocol === "http:") ? t.href : "";
  } catch {
    return "";
  }
}, kl = (e) => typeof e == "string" && e.length <= 2e3 && /^nostr\+walletconnect:\/\/[0-9a-f]{64}\?[\x21-\x7e]+$/u.test(e) ? e : "";
function vn(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.what === "wallet") return { what: "wallet" };
  if (n.what === "pick") return { what: "pick" };
  if (n.what === "save") {
    const s = Qe(n);
    return s ? { what: "save", ...s, private: n.private !== !1 } : null;
  }
  if (n.what === "tip") {
    const s = n;
    return !it(s.sats) || s.to !== void 0 && !(typeof s.to == "string" && Z.test(s.to)) ? null : { what: "tip", sats: it(s.sats), ...typeof s.to == "string" ? { to: s.to } : {} };
  }
  if (n.what === "guests") {
    const s = n;
    return typeof s.world != "string" || !s.world.startsWith("37300:") || !xe(s.world) || !Mo.includes(s.change) || typeof s.key != "string" || !Z.test(s.key) || s.list !== null && !(s.list && typeof s.list == "object") ? null : { what: "guests", world: s.world, list: s.list ?? null, change: s.change, key: s.key, none: s.none === !0 };
  }
  if (n.what === "buy") return vt(n.listing) ? { what: "buy", listing: vt(n.listing) } : null;
  if (n.what === "pay") return At(n.invoice) ? { what: "pay", invoice: At(n.invoice) } : null;
  if (n.what === "look") {
    const s = n.event;
    return s && typeof s == "object" && Array.isArray(s.tags) && typeof s.created_at == "number" && Rc(s) ? { what: "look", event: s } : null;
  }
  if (n.what === "follow") {
    const s = n, o = typeof s.add == "string" && Z.test(s.add) ? s.add : null, i = typeof s.remove == "string" && Z.test(s.remove) ? s.remove : null;
    return (o ? !i && s.remove === void 0 : i && s.add === void 0) ? { what: "follow", ...o ? { add: o } : { remove: i } } : null;
  }
  if (n.what === "unseal") {
    const s = n;
    return typeof s.kind == "number" && El.includes(s.kind) && typeof s.created == "number" && Number.isInteger(s.created) && s.created >= 0 ? { what: "unseal", kind: s.kind, created: s.created } : null;
  }
  if (n.what === "post") {
    const s = bl(n.event, t, n.event?.created_at ?? 0);
    return s && s.kind === 1 && JSON.stringify(s.tags) === JSON.stringify(n.event.tags) ? { what: "post", event: s } : null;
  }
  if (n.what !== "sign") return null;
  const r = Al(n.event, t, n.event?.created_at ?? 0);
  return r && JSON.stringify(r.tags) === JSON.stringify(n.event.tags) ? { what: "sign", event: r } : null;
}
const rd = (e) => ({ nswp: qo, v: fn, ...e });
function sd(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== qo || t.v !== fn || typeof t.nonce != "string" || !Yo.test(t.nonce)) return null;
  const n = (r) => typeof r == "string" && Z.test(r);
  if (t.t === "hello") return { t: "hello", nonce: t.nonce };
  if (t.t === "frame" && C(t.world) && n(t.recipient)) {
    const r = t.wants === void 0 ? void 0 : ii(t.wants);
    return r === null ? null : { t: "frame", nonce: t.nonce, world: C(t.world), recipient: t.recipient, ...t.guest === !0 ? { guest: !0 } : {}, ...t.vr === !0 ? { vr: !0 } : {}, ...r ? { wants: r } : {}, ...t.turnedDown === !0 ? { turnedDown: !0 } : {}, ...!r && fe(t.more).length ? { more: fe(t.more) } : {}, ...!r && fe(t.has).length ? { has: fe(t.has) } : {}, ...t.family === !0 ? { family: !0 } : {}, ...vn(t.ask, C(t.world)) && n(t.pubkey) && !(r && vn(t.ask, C(t.world)).what === "wallet") ? { ask: vn(t.ask, C(t.world)), pubkey: t.pubkey } : {} };
  }
  if (t.t === "answer" && C(t.world)) {
    const r = t.wallet === void 0 ? "" : kl(t.wallet);
    if (t.wallet !== void 0 && !r) return null;
    const s = t.event && typeof t.event == "object" ? t.event : void 0, o = t.paid && typeof t.paid == "object" ? t.paid : null, i = o && At(o.invoice) ? { invoice: At(o.invoice), ...typeof o.preimage == "string" && Z.test(o.preimage) ? { preimage: o.preimage } : {} } : null;
    if (t.paid !== void 0 && !i) return null;
    const a = t.saved && typeof t.saved == "object" ? t.saved : null, c = a && xn(a.name) && typeof a.size == "number" && Number.isSafeInteger(a.size) && a.size >= 0 ? { name: xn(a.name), size: a.size, private: a.private !== !1, ...a.private === !1 && Te(a.url) ? { url: Te(a.url) } : {} } : null;
    if (t.saved !== void 0 && !c) return null;
    const f = t.file === void 0 ? null : Qe(t.file);
    if (t.file !== void 0 && !f) return null;
    const l = f ? { ...f, ...Te(t.file.url) ? { url: Te(t.file.url) } : {} } : null, d = t.tipped && typeof t.tipped == "object" ? t.tipped : null, u = d && it(d.sats) ? { sats: it(d.sats), ...typeof d.preimage == "string" && Z.test(d.preimage) ? { preimage: d.preimage } : {} } : null;
    if (t.tipped !== void 0 && !u) return null;
    const h = t.bought && typeof t.bought == "object" ? t.bought : null, y = h && h.receipt && typeof h.receipt == "object" ? { receipt: h.receipt, ...typeof h.delivery == "string" && h.delivery.length > 0 && h.delivery.length <= vl ? { delivery: h.delivery } : {} } : null;
    if (t.bought !== void 0 && !y) return null;
    const p = t.listed && typeof t.listed == "object" ? t.listed : void 0;
    return t.listed !== void 0 && !p || [s, r, i, c, l, u, y, p, t.confirmed === !0].filter(Boolean).length > 1 ? null : { t: "answer", nonce: t.nonce, world: C(t.world), ...t.confirmed === !0 ? { confirmed: !0 } : {}, ...t.noAsk === !0 ? { noAsk: !0 } : {}, ...s ? { event: s } : {}, ...p ? { listed: p } : {}, ...r ? { wallet: r } : {}, ...i ? { paid: i } : {}, ...c ? { saved: c } : {}, ...l ? { file: l } : {}, ...u ? { tipped: u } : {}, ...y ? { bought: y } : {} };
  }
  if (t.t === "held" && C(t.world) && Array.isArray(t.receipts) && t.receipts.length <= Zo && t.receipts.every((r) => r && typeof r == "object"))
    return { t: "held", nonce: t.nonce, world: C(t.world), receipts: t.receipts };
  if (t.t === "grant" && C(t.world) && t.sealed && typeof t.sealed == "object") {
    const r = t.sealed;
    if (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 12e3) return null;
    const s = Xn(t.name);
    return { t: "grant", nonce: t.nonce, world: C(t.world), sealed: { senderPublicKey: r.senderPublicKey, payload: r.payload }, ...s ? { name: s } : {} };
  }
  if (t.t === "guestSeal" && C(t.world) && n(t.to)) return { t: "guestSeal", nonce: t.nonce, world: C(t.world), to: t.to };
  if (t.t === "guestSealed") {
    const r = t.sealed && typeof t.sealed == "object" ? t.sealed : null;
    return r && (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 4e3) ? null : { t: "guestSealed", nonce: t.nonce, sealed: r ? { senderPublicKey: r.senderPublicKey, payload: r.payload } : null };
  }
  return t.t === "done" && typeof t.ok == "boolean" ? { t: "done", nonce: t.nonce, ok: t.ok, ...t.ok && t.forVisit === !0 ? { forVisit: !0 } : {} } : null;
}
function od(e, t, n) {
  const r = [];
  for (const s of e.slice(0, Zo)) {
    const o = br(s, n);
    o && o.buyer === t && r.push(o.event);
  }
  return r;
}
function id(e, t, n, r, s) {
  const o = e.map((a) => br(a, r)).filter((a) => !!a), i = [];
  for (const a of new Set(t)) {
    const c = No(o, { buyer: n, listing: a, now: s });
    c && i.push(c.event);
  }
  return i;
}
const Wt = { kinds: 64, prefixes: 8, origins: 8, peers: 8, prefixChars: 64 }, Pt = 30078, be = 27235, Xo = 24242, _r = 22242, Jo = 13, _l = 37304, Qo = ["bitlogin", "nswp:governance:"];
function ti(e) {
  return Qo.some((t) => e.startsWith(t));
}
const Il = { leastChars: 8 };
function Nl(e) {
  const t = typeof e == "string" ? /^30078:[0-9a-f]{64}:(.*)$/su.exec(e) : null;
  return !!t && ti(t[1]);
}
function ei(e) {
  return e.length < Il.leastChars || !(e.endsWith("/") || e.endsWith(":")) ? !1 : !Qo.some((t) => e.startsWith(t) || t.startsWith(e));
}
const ni = [13194, 23194, 23195, 24133, 27301, 37304], St = {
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
}, Bl = [1573, 7374, 7375, 7376, 9321, 9734, 9735, 10019, 13194, 17375, 23194, 23195, 37375], ad = (e) => [...e.sign, ...e.read].some((t) => Bl.includes(t)), Se = [27300, 27302, 27303], Ol = 27303;
function cd(e) {
  return Object.hasOwn(St, e) ? St[e].name : null;
}
function Kt(e) {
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
const Ll = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app", "https://login.bitportal.network"], ld = (e) => typeof e == "string" && (Ll.includes(e) || Kt(e)), $l = ["https://bitlogin-beta.vercel.app"], fd = (e) => typeof e == "string" && ($l.includes(e) || Kt(e)), Tl = [], ud = (e) => typeof e == "string" && (Tl.includes(e) || Kt(e));
function Rl(e, t) {
  return Object.hasOwn(St, e) ? St[e].reserved ?? [] : Kt(t) && Kt(e) ? Se : [];
}
const ri = () => {
  try {
    return globalThis.location?.origin ?? "";
  } catch {
    return "";
  }
}, Ir = (e) => Rl(e, ri()), dd = (e) => !Object.hasOwn(St, e) && Ir(e).length > 0;
function hd(e, t) {
  const n = Ir(e);
  if (![...t.sign, ...t.read].every((s) => !Se.includes(s) || n.includes(s))) return !1;
  const r = si(e);
  return t.appData.every((s) => !r.some((o) => s.startsWith(o) || o.startsWith(s)));
}
function si(e) {
  if (Kt(ri()) && Kt(e)) return [];
  const t = Object.prototype.hasOwnProperty.call(St, e) ? St[e].name : null;
  return Object.entries(St).filter(([n, r]) => n !== e && r.name !== t).flatMap(([, n]) => n.names ?? []);
}
const oi = [0, 3, 5, 1e4, 10002, 10050, _r], Ml = [...oi, Xo, ...Se], Cl = [4, Jo, 1059], Ul = [be, Xo, _r], we = /^[0-9a-f]{64}$/u, tn = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 65535, le = (e) => [...new Set(e)];
function ii(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, n = (l) => l === void 0 ? [] : Array.isArray(l) ? l : null, r = n(t.sign), s = n(t.appData), o = n(t.proofs), i = n(t.read), a = n(t.peers);
  if (!r || !s || !o || !i || !a || r.length > Wt.kinds || i.length > Wt.kinds || s.length > Wt.prefixes || o.length > Wt.origins || a.length > Wt.peers || !r.every(tn) || !i.every(tn) || r.some((l) => ni.includes(l)) || i.includes(_l) || r.length === 0 && i.length === 0 && a.length === 0) return null;
  for (const l of s)
    if (typeof l != "string" || l.length === 0 || l.length > Wt.prefixChars || !ei(l) || Xn(l) !== l) return null;
  if ((r.includes(Pt) || i.includes(Pt)) !== s.length > 0) return null;
  const c = [];
  for (const l of o) {
    const d = C(l);
    if (!d || d !== l || !d.startsWith("https://")) return null;
    c.push(d);
  }
  if (c.length > 0 && !r.includes(be) || !a.every((l) => typeof l == "string" && we.test(l))) return null;
  const f = Xn(t.name);
  return {
    ...f ? { name: f } : {},
    sign: le(r).sort((l, d) => l - d),
    appData: le(s),
    proofs: le(c),
    read: le(i).sort((l, d) => l - d),
    peers: le(a)
  };
}
const pd = {
  /** Proofs, and the application's own data: what applications sign on timers. */
  quiet: { burst: 300, perMs: 6e4, hourly: 6e3 },
  public: { burst: 60, perMs: 6e4, hourly: 1200 },
  sensitive: { burst: 30, perMs: 6e4, hourly: 300 },
  read: { burst: 600, perMs: 6e4, hourly: 12e3 }
}, Gt = {
  contentChars: 1e5,
  tags: 2500,
  /** Who someone follows (kind 3) is one note with a tag for each person: more are let through. */
  followTags: 2e4,
  tagItems: 16,
  tagChars: 1e3,
  clockSlackSec: 600
}, Jn = (e) => e >= 3e4 && e < 4e4;
function yd(e) {
  return oi.includes(e) && e !== _r || Se.includes(e) ? "sensitive" : Ul.includes(e) || Jn(e) ? "quiet" : "public";
}
const gs = "bitlogin:site", un = (e, t) => e.filter((n) => n[0] === t && typeof n[1] == "string").map((n) => n[1]);
function ai(e, t) {
  const n = un(t, "d");
  return n[0] === void 0 || n.some(ti) ? !1 : e.appData.some((s) => ei(s) && n.every((o) => o.startsWith(s)));
}
function Dl(e, t, n) {
  const r = un(n, "u");
  return r.length === 0 ? !1 : r.every((s) => {
    const o = C(s);
    return o !== "" && (o === t || e.proofs.includes(o));
  });
}
function gd(e, t, n, r) {
  const s = C(n);
  if (!s || !t || typeof t != "object") return null;
  const o = t;
  if (!tn(o.kind) || ni.includes(o.kind) || !e.sign.includes(o.kind) || Se.includes(o.kind) && !Ir(s).includes(o.kind) || typeof o.content != "string" || o.content.length > Gt.contentChars || !Array.isArray(o.tags) || o.tags.length > (o.kind === 3 ? Gt.followTags : Gt.tags)) return null;
  const i = [];
  for (const l of o.tags) {
    if (!Array.isArray(l) || l.length === 0 || l.length > Gt.tagItems || !l.every((d) => typeof d == "string" && d.length <= Gt.tagChars)) return null;
    if (l[0] !== gs) {
      if (l[0] === "nswp:world") {
        if (o.kind !== Ol) continue;
        if (l.length !== 2 || C(l[1]) !== l[1] || i.some((d) => d[0] === "nswp:world")) return null;
      }
      i.push([...l]);
    }
  }
  if (o.kind === Pt && !ai(e, i) || o.kind === Pt && un(i, "d").some((l) => si(s).some((d) => l.startsWith(d))) || o.kind === 5 && i.some((l) => l[0] === "a" && Nl(l[1])) || o.kind === be && !Dl(e, s, i)) return null;
  if (o.kind === Jo) {
    if (i.length > 0) return null;
  } else
    i.push([gs, s]);
  const a = Math.floor(r), c = typeof o.created_at == "number" && Number.isInteger(o.created_at) ? o.created_at : a, f = Math.abs(c - a) <= Gt.clockSlackSec ? c : a;
  return { kind: o.kind, created_at: f, tags: i, content: o.content };
}
function bd(e, t, n) {
  return typeof n == "string" && we.test(n) && (n === t || e.peers.includes(n));
}
function wd(e, t) {
  return typeof t == "string" && we.test(t) && e.peers.includes(t);
}
function Hl(e, t, n) {
  if (!tn(n.kind) || !e.read.includes(n.kind) || typeof n.pubkey != "string" || !we.test(n.pubkey) || !Array.isArray(n.tags)) return null;
  const r = n.tags.filter((o) => Array.isArray(o) && o.every((i) => typeof i == "string"));
  if (n.kind === Pt && !ai(e, r)) return null;
  if (n.pubkey !== t) return n.pubkey;
  const s = un(r, "p")[0];
  return s !== void 0 && we.test(s) ? s : t;
}
function md(e, t, n) {
  const r = Hl(e, t, n);
  return r ? n.pubkey === t && r !== t ? [r, t] : [r] : [];
}
const Pl = {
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
}, Kl = {
  4: "read your private messages (older kind)",
  13: "read your private messages",
  1059: "read your private messages",
  1573: "read orders sent to you",
  7375: "read the money in your Cashu wallet",
  7376: "read what your Cashu wallet spent",
  1e4: "read who you have muted",
  3e4: "read your private lists"
}, bs = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function Ad(e, t) {
  const n = [], r = [], s = [], o = (i, a) => {
    i.includes(a) || i.push(a);
  };
  e.sign.includes(be) && o(n, `prove who you are to ${[bs(t), ...e.proofs.map(bs)].join(", ")}`);
  for (const i of e.sign) {
    if (i === be) continue;
    if (i === Pt) {
      o(n, `save its own data (${e.appData.join(", ")})`);
      continue;
    }
    const a = Pl[i];
    if (!a) {
      Jn(i) ? o(n, `save its own kind of data (kind ${i})`) : s.push(i);
      continue;
    }
    o(Ml.includes(i) ? r : n, a);
  }
  s.length > 0 && o(n, `sign kinds BitLogin has no words for: ${s.join(", ")}`);
  for (const i of e.read) {
    if (i === Pt) {
      o(n, `read its own saved data (${e.appData.join(", ")})`);
      continue;
    }
    const a = Kl[i];
    a ? o(Cl.includes(i) || i === 7375 ? r : n, a) : o(n, Jn(i) ? `read its own kind of data (kind ${i})` : `read what is encrypted in kind ${i}`);
  }
  return e.peers.length > 0 && o(n, `exchange encrypted messages with ${e.peers.length === 1 ? "one service" : `${e.peers.length} services`} it names (${e.peers.map((i) => `${i.slice(0, 8)}…`).join(", ")})`), { ordinary: n, sensitive: r };
}
export {
  Zl as $,
  fd as A,
  Wf as B,
  Rc as C,
  $c as D,
  gl as E,
  Go as F,
  fn as G,
  Je as H,
  Xu as I,
  ge as J,
  St as K,
  _o as L,
  El as M,
  Gl as N,
  _t as O,
  $r as P,
  Cu as Q,
  ql as R,
  Mt as S,
  jt as T,
  gr as U,
  cd as V,
  Xn as W,
  ms as X,
  vs as Y,
  Es as Z,
  Yl as _,
  No as a,
  Mf as a$,
  Wl as a0,
  zl as a1,
  tf as a2,
  Dn as a3,
  ac as a4,
  Vf as a5,
  zf as a6,
  Kn as a7,
  Nc as a8,
  ss as a9,
  pd as aA,
  rd as aB,
  vr as aC,
  qe as aD,
  ld as aE,
  Sr as aF,
  Rf as aG,
  dd as aH,
  Se as aI,
  Nt as aJ,
  Af as aK,
  bo as aL,
  Ga as aM,
  Ef as aN,
  xr as aO,
  ln as aP,
  Gf as aQ,
  Tc as aR,
  Nu as aS,
  jf as aT,
  ve as aU,
  Ll as aV,
  xf as aW,
  Sf as aX,
  ka as aY,
  If as aZ,
  _f as a_,
  td as aa,
  ue as ab,
  ed as ac,
  nd as ad,
  hd as ae,
  Yf as af,
  Zf as ag,
  ad as ah,
  Bf as ai,
  Ad as aj,
  id as ak,
  qf as al,
  Al as am,
  iu as an,
  Ju as ao,
  gd as ap,
  Qu as aq,
  bl as ar,
  yd as as,
  sd as at,
  kl as au,
  od as av,
  Zu as aw,
  Mc as ax,
  Du as ay,
  Yu as az,
  pc as b,
  df as b$,
  sc as b0,
  nc as b1,
  dn as b2,
  gf as b3,
  nn as b4,
  wf as b5,
  Me as b6,
  bf as b7,
  re as b8,
  Ct as b9,
  an as bA,
  vf as bB,
  xs as bC,
  Vl as bD,
  Xl as bE,
  tr as bF,
  Jl as bG,
  rf as bH,
  of as bI,
  af as bJ,
  fi as bK,
  Ql as bL,
  cf as bM,
  ef as bN,
  di as bO,
  ui as bP,
  nf as bQ,
  sf as bR,
  Ns as bS,
  Wc as bT,
  gu as bU,
  jn as bV,
  Co as bW,
  Ar as bX,
  Ff as bY,
  xe as bZ,
  Ic as b_,
  mf as ba,
  It as bb,
  Nf as bc,
  yt as bd,
  Hf as be,
  Tf as bf,
  Qt as bg,
  We as bh,
  Qr as bi,
  pt as bj,
  Tt as bk,
  Da as bl,
  $f as bm,
  Jr as bn,
  rt as bo,
  po as bp,
  pa as bq,
  on as br,
  Jt as bs,
  Ee as bt,
  Df as bu,
  ba as bv,
  Lf as bw,
  kf as bx,
  fe as by,
  Yc as bz,
  vt as c,
  wu as c$,
  Of as c0,
  md as c1,
  wd as c2,
  Cl as c3,
  bd as c4,
  Vu as c5,
  Wu as c6,
  Fu as c7,
  ju as c8,
  qu as c9,
  Iu as cA,
  Er as cB,
  jo as cC,
  hu as cD,
  $e as cE,
  uu as cF,
  du as cG,
  lf as cH,
  Bu as cI,
  Mu as cJ,
  Lu as cK,
  fs as cL,
  Jf as cM,
  Zo as cN,
  Uu as cO,
  Xc as cP,
  Gc as cQ,
  ku as cR,
  Su as cS,
  mu as cT,
  nl as cU,
  Wo as cV,
  Xf as cW,
  Ou as cX,
  Ru as cY,
  Tu as cZ,
  $u as c_,
  Gu as ca,
  kt as cb,
  xt as cc,
  Ko as cd,
  Po as ce,
  Fn as cf,
  ou as cg,
  su as ch,
  au as ci,
  zc as cj,
  lu as ck,
  fu as cl,
  Dc as cm,
  eu as cn,
  tu as co,
  Kf as cp,
  Oo as cq,
  Pf as cr,
  Pn as cs,
  vu as ct,
  Au as cu,
  Eu as cv,
  tt as cw,
  xu as cx,
  _u as cy,
  yu as cz,
  At as d,
  bu as d0,
  zu as d1,
  Ku as d2,
  Pu as d3,
  Hu as d4,
  ps as d5,
  Vn as d6,
  ru as d7,
  cu as d8,
  nu as d9,
  Qf as da,
  qc as db,
  pu as dc,
  Zc as dd,
  Uf as de,
  nr as e,
  de as f,
  ff as g,
  it as h,
  pf as i,
  pi as j,
  br as k,
  uc as l,
  cc as m,
  hf as n,
  uf as o,
  Io as p,
  ud as q,
  hc as r,
  cn as s,
  Cf as t,
  yf as u,
  dc as v,
  C as w,
  ii as x,
  Kt as y,
  at as z
};
