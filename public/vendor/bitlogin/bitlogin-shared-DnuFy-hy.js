import { a as bs, g as ii } from "./bitlogin-shared-PTIqjWaJ.js";
import { c as vn } from "./bitlogin-shared-Dk94j-Nc.js";
const ws = 32, ms = 2 ** 26, Dl = 100, As = (e) => e === 0 ? 1 : e * ms, Es = (e) => (e + 1) * ms - 1;
function vs(e) {
  return Number.isSafeInteger(e) && e >= 0 && e < ws;
}
function Hl(e) {
  const t = e;
  return !t || !vs(t.lane) || !Number.isSafeInteger(t.next) || t.next < As(t.lane) || t.next > Es(t.lane) ? null : { lane: t.lane, next: t.next };
}
async function Kl(e, t = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  const n = Array.from({ length: ws }, (r, s) => s);
  for (; n.length; ) {
    const r = n.splice(Math.min(n.length - 1, Math.floor(t() * n.length)), 1)[0];
    if (!await e(r)) return r;
  }
  return null;
}
const Pl = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it. Your sats are kept on relays as before.", jl = "If a crash left a long gap in a lane and BitLogin's record of the counter is gone from every relay too, restore can miss what came after the gap. Those sats are still at the mint, but this wallet can't find them.", Fl = 2 ** 31 - 1 - 4096, zl = 2 ** 31 - 2, Vl = 17375, Wl = 7375, Gl = 7376, Jn = "sat", Qn = {
  mints: 5,
  proofsPerToken: 500,
  tokens: 500,
  /**
   * How many proofs this wallet writes into one token record. Kept small so that a record is well under the
   * 64 KB an ordinary NIP-44 message may hold, and under what relays take: another NIP-60 wallet can read it.
   */
  proofsWritten: 100
}, Br = /^[0-9a-f]+$/u, xs = /^[0-9a-f]{64}$/u;
function ue(e) {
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
function ai(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.id != "string" || t.id.length < 2 || t.id.length > 66 || !Br.test(t.id) || typeof t.amount != "number" || !Number.isSafeInteger(t.amount) || t.amount <= 0 || typeof t.secret != "string" || t.secret.length === 0 || t.secret.length > 2048 || typeof t.C != "string" || t.C.length !== 66 || !Br.test(t.C) ? null : { id: t.id, amount: t.amount, secret: t.secret, C: t.C };
}
function ci(e, t = Qn.proofsPerToken) {
  if (!Array.isArray(e) || e.length > t) return null;
  const n = [], r = /* @__PURE__ */ new Set();
  for (const s of e) {
    const o = ai(s);
    if (!o || r.has(o.secret)) return null;
    r.add(o.secret), n.push(o);
  }
  return n;
}
const ql = (e) => e.reduce((t, n) => t + n.amount, 0), Ss = "bitlogin-trial", ks = "bitlogin-counter", _s = "bitlogin-keys";
function li(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) (!t.has(n.keysetId) || (n.at ?? 0) > (t.get(n.keysetId).at ?? 0)) && t.set(n.keysetId, { keysetId: n.keysetId, hash: n.hash, ...n.at ? { at: n.at } : {} });
  return [...t.values()].slice(0, 200);
}
function fi(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = `${n.keysetId}:${n.lane}`;
    (t.get(r)?.next ?? 0) < n.next && t.set(r, { keysetId: n.keysetId, lane: n.lane, next: n.next });
  }
  return [...t.values()].slice(-200);
}
function Yl(...e) {
  let t = [];
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = t.find((s) => s.mint === n.mint && s.keysetId === n.keysetId);
    (!r || r.at < n.at) && (t = Is(t, n));
  }
  return t;
}
const xn = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u;
function Zl(e) {
  return JSON.stringify([
    ["privkey", e.privkey],
    ...e.mints.map((t) => ["mint", t]),
    ...(e.trials ?? []).map((t) => [Ss, t.mint, t.keysetId, t.outcome, String(t.at)]),
    ...(e.counters ?? []).map((t) => [ks, t.keysetId, String(t.lane), String(t.next)]),
    ...(e.pins ?? []).map((t) => [_s, t.keysetId, t.hash, ...t.at ? [String(t.at)] : []])
  ]);
}
function ui(e) {
  const [, t, n, r, s] = e, o = ue(t), i = Number(s);
  return !o || typeof n != "string" || !xn.test(n) || r !== "passed" && r !== "failed" || !Number.isSafeInteger(i) || i <= 0 ? null : { mint: o, keysetId: n, outcome: r, at: i };
}
function Is(e, t) {
  return [...(e ?? []).filter((r) => !(r.mint === t.mint && r.keysetId === t.keysetId)), t].slice(-50);
}
function Xl(e) {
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
    if (a[0] === _s && typeof a[1] == "string" && xn.test(a[1]) && typeof a[2] == "string" && /^[0-9a-f]{64}$/u.test(a[2]) && (i = li(i, [{ keysetId: a[1], hash: a[2], ...Number.isSafeInteger(Number(a[3])) && Number(a[3]) > 0 ? { at: Number(a[3]) } : {} }])), !(!Array.isArray(a) || typeof a[0] != "string")) {
      if (a[0] === "privkey" && typeof a[1] == "string" && xs.test(a[1]) && (n ||= a[1]), a[0] === "mint" && ue(a[1]) && !r.includes(ue(a[1])) && r.length < Qn.mints && r.push(ue(a[1])), a[0] === ks) {
        const [, c, u, l] = a, d = { keysetId: c, lane: Number(u), next: Number(l) };
        typeof c == "string" && xn.test(c) && vs(d.lane) && Number.isSafeInteger(d.next) && d.next >= As(d.lane) && d.next <= Es(d.lane) + 1 && (o = fi(o, [d]));
      }
      if (a[0] === Ss) {
        const c = ui(a);
        if (c) {
          const u = s.find((l) => l.mint === c.mint && l.keysetId === c.keysetId);
          (!u || u.at < c.at) && (s = Is(s, c));
        }
      }
    }
  return n ? { privkey: n, mints: r, ...s.length ? { trials: s } : {}, ...o.length ? { counters: o } : {}, ...i.length ? { pins: i } : {} } : null;
}
function Jl(e) {
  return JSON.stringify({ mint: e.mint, unit: Jn, proofs: e.proofs.map(({ id: t, amount: n, secret: r, C: s }) => ({ id: t, amount: n, secret: r, C: s })), ...e.del?.length ? { del: [...e.del] } : {} });
}
function Ql(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const n = t, r = ue(n.mint), s = ci(n.proofs);
  if (!r || !s || n.unit !== void 0 && n.unit !== Jn) return null;
  const o = Array.isArray(n.del) ? n.del.filter((i) => typeof i == "string" && xs.test(i)).slice(0, 200) : [];
  return { mint: r, proofs: s, del: o };
}
function tf(e, t) {
  const n = new Set(e.flatMap((o) => o.del)), r = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...e].sort((i, a) => a.created_at - i.created_at || i.event.localeCompare(a.event))) {
    if (n.has(o.event) || t.has(o.event)) continue;
    const i = o.proofs.filter((a) => !r.has(a.secret));
    for (const a of i) r.add(a.secret);
    i.length && s.length < Qn.tokens && s.push({ event: o.event, mint: o.mint, proofs: i });
  }
  return s;
}
function ef(e) {
  const t = typeof e.vr == "string" ? Ns(e.vr) : "";
  return JSON.stringify([
    ["direction", e.direction],
    ["amount", String(e.amount)],
    ["unit", Jn],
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
function Ns(e) {
  try {
    const t = new URL(e);
    return t.protocol === "https:" && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
function nf(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!Array.isArray(t)) return null;
  const n = (i) => t.find((a) => Array.isArray(a) && a[0] === i && typeof a[1] == "string")?.[1], r = n("direction"), s = Number(n("amount"));
  if (r !== "in" && r !== "out" || !Number.isSafeInteger(s) || s <= 0) return null;
  const o = Ns(n("nswp:vr") ?? "");
  return { direction: r, amount: s, ...o ? { vr: o } : {} };
}
class jt extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "TipError";
  }
}
const Or = { min: 1, max: 1e6 }, it = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= Or.min && e <= Or.max ? e : 0, Lr = { default: 1e3, steps: [1e3, 1e4, 1e5, 0] }, rf = (e) => Lr.steps.includes(e) ? e : Lr.default, sf = (e, t) => t !== 0 && e > t;
function di(e) {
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
const tr = /^(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/u, hi = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/u;
function er(e, t = {}) {
  if (typeof e != "string" || e.length > 200) return "";
  const n = e.trim().toLowerCase(), r = n.lastIndexOf("@");
  if (r < 1) return "";
  const s = n.slice(0, r), o = n.slice(r + 1);
  return /^[a-z0-9._+-]{1,64}$/u.test(s) && (hi.test(o) || t.local && tr.test(o)) ? n : "";
}
function of(e, t = {}) {
  try {
    const n = typeof e == "string" ? JSON.parse(e) : null;
    return n && typeof n == "object" ? er(n.lud16, t) : "";
  } catch {
    return "";
  }
}
const pi = 8e3;
async function Sn(e, t) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), pi);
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
const Bs = (e, t) => {
  try {
    const n = new URL(String(e));
    return typeof e != "string" || e.length > 2e3 || n.username || n.password ? null : n.protocol === "https:" || t && n.protocol === "http:" && tr.test(n.host) ? n : null;
  } catch {
    return null;
  }
};
async function af(e, t = {}) {
  const n = Bs(e, t.local === !0);
  if (!n || n.origin !== e) return { tip: "", publishers: [], share: "" };
  const r = await Sn(t.fetch ?? ((o, i) => fetch(o, i)), `${n.origin}/.well-known/nswp.json`), s = r?.publishers && typeof r.publishers == "object" && !Array.isArray(r.publishers) ? Object.keys(r.publishers) : [];
  return { tip: er(r?.tip, t), publishers: s.filter((o) => /^[0-9a-f]{64}$/u.test(o)).slice(0, 16), share: typeof r?.share == "string" && /^[0-9a-f]{64}$/u.test(r.share) ? r.share : "" };
}
async function cf(e, t, n = {}) {
  const r = n.local === !0, s = er(e, { local: r }), o = it(t);
  if (!s || !o) throw new jt("no-address", "That is not a lightning address and an amount.");
  const i = n.fetch ?? ((N, C) => fetch(N, C)), [a, c] = [s.slice(0, s.lastIndexOf("@")), s.slice(s.lastIndexOf("@") + 1)], u = r && tr.test(c) ? "http" : "https", l = await Sn(i, `${u}://${c}/.well-known/lnurlp/${encodeURIComponent(a)}`);
  if (!l) throw new jt("unreachable", "That lightning address didn't answer. Nothing was spent.");
  const d = Bs(l.callback, r);
  if (l.tag !== "payRequest" || !d) throw new jt("unreachable", "That lightning address didn't answer as one. Nothing was spent.");
  const f = o * 1e3, [h, p] = [Number(l.minSendable), Number(l.maxSendable)];
  if (!(Number.isFinite(h) && Number.isFinite(p) && h <= f && f <= p))
    throw new jt("refused-amount", "That lightning address doesn't take a payment of this size. Nothing was spent.");
  d.searchParams.set("amount", String(f));
  const w = typeof l.commentAllowed == "number" && Number.isSafeInteger(l.commentAllowed) ? Math.min(l.commentAllowed, 280) : 0, A = w >= 8 ? kn(n.note).slice(0, w) : "";
  A && d.searchParams.set("comment", A);
  const E = await Sn(i, d.href), L = typeof E?.pr == "string" ? E.pr.trim().toLowerCase() : "";
  if (!L || L.length > 2e3 || !/^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(L)) throw new jt("unreachable", "That lightning address gave no invoice. Nothing was spent.");
  if (di(L) !== o) throw new jt("wrong-invoice", "That lightning address answered with an invoice for a different amount. Nothing was spent.");
  return { invoice: L, note: A };
}
function kn(e) {
  return typeof e == "string" ? Array.from(e.normalize("NFC")).filter((t) => {
    const n = t.codePointAt(0);
    return n >= 32 && n !== 127 && !(n >= 8203 && n <= 8207) && !(n >= 8234 && n <= 8238) && !(n >= 8294 && n <= 8297);
  }).join("").trim().slice(0, 280) : "";
}
function lf(e, t) {
  let n = "";
  try {
    n = new URL(t).host;
  } catch {
    n = "";
  }
  const r = kn(e).slice(0, 60);
  return kn(`${r ? `A tip from ${r}` : "A tip"}${n ? `, in ${n}` : ""}`);
}
const Ft = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function tn(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function $e(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error("positive integer expected, got " + e);
}
function It(e, ...t) {
  if (!tn(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function en(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  $e(e.outputLen), $e(e.blockLen);
}
function Re(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function yi(e, t) {
  It(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Mt(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function un(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ct(e, t) {
  return e << 32 - t | e >>> t;
}
const Os = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", gi = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Yt(e) {
  if (It(e), Os)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += gi[e[n]];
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
function Ce(e) {
  if (typeof e != "string")
    throw new Error("hex string expected, got " + typeof e);
  if (Os)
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
const bi = async () => {
};
async function ff(e, t, n) {
  let r = Date.now();
  for (let s = 0; s < e; s++) {
    n(s);
    const o = Date.now() - r;
    o >= 0 && o < t || (await bi(), r += o);
  }
}
function nr(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function he(e) {
  return typeof e == "string" && (e = nr(e)), It(e), e;
}
function uf(e) {
  return typeof e == "string" && (e = nr(e)), It(e), e;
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
function df(e, t) {
  if (t !== void 0 && {}.toString.call(t) !== "[object Object]")
    throw new Error("options should be object or undefined");
  return Object.assign(e, t);
}
class Ls {
}
function Ts(e) {
  const t = (r) => e().update(he(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function nn(e = 32) {
  if (Ft && typeof Ft.getRandomValues == "function")
    return Ft.getRandomValues(new Uint8Array(e));
  if (Ft && typeof Ft.randomBytes == "function")
    return Uint8Array.from(Ft.randomBytes(e));
  throw new Error("crypto.getRandomValues must be defined");
}
function wi(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + u, a, r);
}
function mi(e, t, n) {
  return e & t ^ ~e & n;
}
function Ai(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class $s extends Ls {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = un(this.buffer);
  }
  update(t) {
    Re(this), t = he(t), It(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = un(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Re(this), yi(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Mt(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    wi(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = un(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = c / 4, l = this.get();
    if (u > l.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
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
]), Se = /* @__PURE__ */ BigInt(2 ** 32 - 1), $r = /* @__PURE__ */ BigInt(32);
function Ei(e, t = !1) {
  return t ? { h: Number(e & Se), l: Number(e >> $r & Se) } : { h: Number(e >> $r & Se) | 0, l: Number(e & Se) | 0 };
}
function vi(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = Ei(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const Rr = (e, t, n) => e >>> n, Cr = (e, t, n) => e << 32 - n | t >>> n, zt = (e, t, n) => e >>> n | t << 32 - n, Vt = (e, t, n) => e << 32 - n | t >>> n, ke = (e, t, n) => e << 64 - n | t >>> n - 32, _e = (e, t, n) => e >>> n - 32 | t << 64 - n;
function ut(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const xi = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), Si = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, ki = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), _i = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Ii = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Ni = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Bi = /* @__PURE__ */ Uint32Array.from([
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
class Oi extends $s {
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
      const f = bt[d - 15], h = bt[d - 2], p = ct(f, 7) ^ ct(f, 18) ^ f >>> 3, w = ct(h, 17) ^ ct(h, 19) ^ h >>> 10;
      bt[d] = w + bt[d - 7] + p + bt[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: u, H: l } = this;
    for (let d = 0; d < 64; d++) {
      const f = ct(a, 6) ^ ct(a, 11) ^ ct(a, 25), h = l + f + mi(a, c, u) + Bi[d] + bt[d] | 0, w = (ct(r, 2) ^ ct(r, 13) ^ ct(r, 22)) + Ai(r, s, o) | 0;
      l = u, u = c, c = a, a = i + h | 0, i = o, o = s, s = r, r = h + w | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, u = u + this.G | 0, l = l + this.H | 0, this.set(r, s, o, i, a, c, u, l);
  }
  roundClean() {
    Mt(bt);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Mt(this.buffer);
  }
}
const Rs = vi([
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
].map((e) => BigInt(e))), Li = Rs[0], Ti = Rs[1], wt = /* @__PURE__ */ new Uint32Array(80), mt = /* @__PURE__ */ new Uint32Array(80);
class $i extends $s {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = Y[0] | 0, this.Al = Y[1] | 0, this.Bh = Y[2] | 0, this.Bl = Y[3] | 0, this.Ch = Y[4] | 0, this.Cl = Y[5] | 0, this.Dh = Y[6] | 0, this.Dl = Y[7] | 0, this.Eh = Y[8] | 0, this.El = Y[9] | 0, this.Fh = Y[10] | 0, this.Fl = Y[11] | 0, this.Gh = Y[12] | 0, this.Gl = Y[13] | 0, this.Hh = Y[14] | 0, this.Hl = Y[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: u, El: l, Fh: d, Fl: f, Gh: h, Gl: p, Hh: w, Hl: A } = this;
    return [t, n, r, s, o, i, a, c, u, l, d, f, h, p, w, A];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, u, l, d, f, h, p, w, A) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = u | 0, this.El = l | 0, this.Fh = d | 0, this.Fl = f | 0, this.Gh = h | 0, this.Gl = p | 0, this.Hh = w | 0, this.Hl = A | 0;
  }
  process(t, n) {
    for (let N = 0; N < 16; N++, n += 4)
      wt[N] = t.getUint32(n), mt[N] = t.getUint32(n += 4);
    for (let N = 16; N < 80; N++) {
      const C = wt[N - 15] | 0, K = mt[N - 15] | 0, H = zt(C, K, 1) ^ zt(C, K, 8) ^ Rr(C, K, 7), j = Vt(C, K, 1) ^ Vt(C, K, 8) ^ Cr(C, K, 7), R = wt[N - 2] | 0, I = mt[N - 2] | 0, P = zt(R, I, 19) ^ ke(R, I, 61) ^ Rr(R, I, 6), U = Vt(R, I, 19) ^ _e(R, I, 61) ^ Cr(R, I, 6), O = ki(j, U, mt[N - 7], mt[N - 16]), b = _i(O, H, P, wt[N - 7], wt[N - 16]);
      wt[N] = b | 0, mt[N] = O | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: u, Dl: l, Eh: d, El: f, Fh: h, Fl: p, Gh: w, Gl: A, Hh: E, Hl: L } = this;
    for (let N = 0; N < 80; N++) {
      const C = zt(d, f, 14) ^ zt(d, f, 18) ^ ke(d, f, 41), K = Vt(d, f, 14) ^ Vt(d, f, 18) ^ _e(d, f, 41), H = d & h ^ ~d & w, j = f & p ^ ~f & A, R = Ii(L, K, j, Ti[N], mt[N]), I = Ni(R, E, C, H, Li[N], wt[N]), P = R | 0, U = zt(r, s, 28) ^ ke(r, s, 34) ^ ke(r, s, 39), O = Vt(r, s, 28) ^ _e(r, s, 34) ^ _e(r, s, 39), b = r & o ^ r & a ^ o & a, g = s & i ^ s & c ^ i & c;
      E = w | 0, L = A | 0, w = h | 0, A = p | 0, h = d | 0, p = f | 0, { h: d, l: f } = ut(u | 0, l | 0, I | 0, P | 0), u = a | 0, l = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const y = xi(P, O, g);
      r = Si(y, I, U, b), s = y | 0;
    }
    ({ h: r, l: s } = ut(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ut(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ut(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: u, l } = ut(this.Dh | 0, this.Dl | 0, u | 0, l | 0), { h: d, l: f } = ut(this.Eh | 0, this.El | 0, d | 0, f | 0), { h, l: p } = ut(this.Fh | 0, this.Fl | 0, h | 0, p | 0), { h: w, l: A } = ut(this.Gh | 0, this.Gl | 0, w | 0, A | 0), { h: E, l: L } = ut(this.Hh | 0, this.Hl | 0, E | 0, L | 0), this.set(r, s, o, i, a, c, u, l, d, f, h, p, w, A, E, L);
  }
  roundClean() {
    Mt(wt, mt);
  }
  destroy() {
    Mt(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
const yt = /* @__PURE__ */ Ts(() => new Oi()), hf = /* @__PURE__ */ Ts(() => new $i());
class Cs extends Ls {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, en(t);
    const r = he(n);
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
    this.oHash.update(o), Mt(o);
  }
  update(t) {
    return Re(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Re(this), It(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const ne = (e, t, n) => new Cs(e, t).update(n).digest();
ne.create = (e, t) => new Cs(e, t);
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const rr = /* @__PURE__ */ BigInt(0), _n = /* @__PURE__ */ BigInt(1);
function Me(e, t = "") {
  if (typeof e != "boolean") {
    const n = t && `"${t}"`;
    throw new Error(n + "expected boolean, got type=" + typeof e);
  }
  return e;
}
function Bt(e, t, n = "") {
  const r = tn(e), s = e?.length, o = t !== void 0;
  if (!r || o && s !== t) {
    const i = n && `"${n}" `, a = o ? ` of length ${t}` : "", c = r ? `length=${s}` : `type=${typeof e}`;
    throw new Error(i + "expected Uint8Array" + a + ", got " + c);
  }
  return e;
}
function Ie(e) {
  const t = e.toString(16);
  return t.length & 1 ? "0" + t : t;
}
function Ms(e) {
  if (typeof e != "string")
    throw new Error("hex string expected, got " + typeof e);
  return e === "" ? rr : BigInt("0x" + e);
}
function re(e) {
  return Ms(Yt(e));
}
function Us(e) {
  return It(e), Ms(Yt(Uint8Array.from(e).reverse()));
}
function rn(e, t) {
  return Ce(e.toString(16).padStart(t * 2, "0"));
}
function Ds(e, t) {
  return rn(e, t).reverse();
}
function G(e, t, n) {
  let r;
  if (typeof t == "string")
    try {
      r = Ce(t);
    } catch (o) {
      throw new Error(e + " must be hex string or Uint8Array, cause: " + o);
    }
  else if (tn(t))
    r = Uint8Array.from(t);
  else
    throw new Error(e + " must be hex string or Uint8Array");
  const s = r.length;
  if (typeof n == "number" && s !== n)
    throw new Error(e + " of length " + n + " expected, got " + s);
  return r;
}
const dn = (e) => typeof e == "bigint" && rr <= e;
function In(e, t, n) {
  return dn(e) && dn(t) && dn(n) && t <= e && e < n;
}
function Ri(e, t, n, r) {
  if (!In(t, n, r))
    throw new Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Hs(e) {
  let t;
  for (t = 0; e > rr; e >>= _n, t += 1)
    ;
  return t;
}
const be = (e) => (_n << BigInt(e)) - _n;
function Ci(e, t, n) {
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
  }, u = (...h) => n(i, o, ...h), l = (h = r(0)) => {
    i = u(s(0), h), o = u(), h.length !== 0 && (i = u(s(1), h), o = u());
  }, d = () => {
    if (a++ >= 1e3)
      throw new Error("drbg: tried 1000 values");
    let h = 0;
    const p = [];
    for (; h < t; ) {
      o = u();
      const w = o.slice();
      p.push(w), h += o.length;
    }
    return lt(...p);
  };
  return (h, p) => {
    c(), l(h);
    let w;
    for (; !(w = p(d())); )
      l();
    return c(), w;
  };
}
function sr(e, t, n = {}) {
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
function Mr(e) {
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
const Q = BigInt(0), Z = BigInt(1), Ot = /* @__PURE__ */ BigInt(2), Ks = /* @__PURE__ */ BigInt(3), Ps = /* @__PURE__ */ BigInt(4), js = /* @__PURE__ */ BigInt(5), Mi = /* @__PURE__ */ BigInt(7), Fs = /* @__PURE__ */ BigInt(8), Ui = /* @__PURE__ */ BigInt(9), zs = /* @__PURE__ */ BigInt(16);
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
function Ur(e, t) {
  if (e === Q)
    throw new Error("invert: expected non-zero number");
  if (t <= Q)
    throw new Error("invert: expected positive modulus, got " + t);
  let n = nt(e, t), r = t, s = Q, o = Z;
  for (; n !== Q; ) {
    const a = r / n, c = r % n, u = s - o * a;
    r = n, n = c, s = o, o = u;
  }
  if (r !== Z)
    throw new Error("invert: does not exist");
  return nt(s, t);
}
function or(e, t, n) {
  if (!e.eql(e.sqr(t), n))
    throw new Error("Cannot find square root");
}
function Vs(e, t) {
  const n = (e.ORDER + Z) / Ps, r = e.pow(t, n);
  return or(e, r, t), r;
}
function Di(e, t) {
  const n = (e.ORDER - js) / Fs, r = e.mul(t, Ot), s = e.pow(r, n), o = e.mul(t, s), i = e.mul(e.mul(o, Ot), s), a = e.mul(o, e.sub(i, e.ONE));
  return or(e, a, t), a;
}
function Hi(e) {
  const t = we(e), n = Ws(e), r = n(t, t.neg(t.ONE)), s = n(t, r), o = n(t, t.neg(r)), i = (e + Mi) / zs;
  return (a, c) => {
    let u = a.pow(c, i), l = a.mul(u, r);
    const d = a.mul(u, s), f = a.mul(u, o), h = a.eql(a.sqr(l), c), p = a.eql(a.sqr(d), c);
    u = a.cmov(u, l, h), l = a.cmov(f, d, p);
    const w = a.eql(a.sqr(l), c), A = a.cmov(u, l, w);
    return or(a, A, c), A;
  };
}
function Ws(e) {
  if (e < Ks)
    throw new Error("sqrt is not defined for small field");
  let t = e - Z, n = 0;
  for (; t % Ot === Q; )
    t /= Ot, n++;
  let r = Ot;
  const s = we(e);
  for (; Dr(s, r) === 1; )
    if (r++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1)
    return Vs;
  let o = s.pow(r, t);
  const i = (t + Z) / Ot;
  return function(c, u) {
    if (c.is0(u))
      return u;
    if (Dr(c, u) !== 1)
      throw new Error("Cannot find square root");
    let l = n, d = c.mul(c.ONE, o), f = c.pow(u, t), h = c.pow(u, i);
    for (; !c.eql(f, c.ONE); ) {
      if (c.is0(f))
        return c.ZERO;
      let p = 1, w = c.sqr(f);
      for (; !c.eql(w, c.ONE); )
        if (p++, w = c.sqr(w), p === l)
          throw new Error("Cannot find square root");
      const A = Z << BigInt(l - p - 1), E = c.pow(d, A);
      l = p, d = c.sqr(E), f = c.mul(f, d), h = c.mul(h, E);
    }
    return h;
  };
}
function Ki(e) {
  return e % Ps === Ks ? Vs : e % Fs === js ? Di : e % zs === Ui ? Hi(e) : Ws(e);
}
const Pi = [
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
function ji(e) {
  const t = {
    ORDER: "bigint",
    MASK: "bigint",
    BYTES: "number",
    BITS: "number"
  }, n = Pi.reduce((r, s) => (r[s] = "function", r), t);
  return sr(e, n), e;
}
function Fi(e, t, n) {
  if (n < Q)
    throw new Error("invalid exponent, negatives unsupported");
  if (n === Q)
    return e.ONE;
  if (n === Z)
    return t;
  let r = e.ONE, s = t;
  for (; n > Q; )
    n & Z && (r = e.mul(r, s)), s = e.sqr(s), n >>= Z;
  return r;
}
function Gs(e, t, n = !1) {
  const r = new Array(t.length).fill(n ? e.ZERO : void 0), s = t.reduce((i, a, c) => e.is0(a) ? i : (r[c] = i, e.mul(i, a)), e.ONE), o = e.inv(s);
  return t.reduceRight((i, a, c) => e.is0(a) ? i : (r[c] = e.mul(i, r[c]), e.mul(i, a)), o), r;
}
function Dr(e, t) {
  const n = (e.ORDER - Z) / Ot, r = e.pow(t, n), s = e.eql(r, e.ONE), o = e.eql(r, e.ZERO), i = e.eql(r, e.neg(e.ONE));
  if (!s && !o && !i)
    throw new Error("invalid Legendre symbol result");
  return s ? 1 : o ? 0 : -1;
}
function qs(e, t) {
  t !== void 0 && $e(t);
  const n = t !== void 0 ? t : e.toString(2).length, r = Math.ceil(n / 8);
  return { nBitLength: n, nByteLength: r };
}
function we(e, t, n = !1, r = {}) {
  if (e <= Q)
    throw new Error("invalid field: expected ORDER > 0, got " + e);
  let s, o, i = !1, a;
  if (typeof t == "object" && t != null) {
    if (r.sqrt || n)
      throw new Error("cannot specify opts in two arguments");
    const f = t;
    f.BITS && (s = f.BITS), f.sqrt && (o = f.sqrt), typeof f.isLE == "boolean" && (n = f.isLE), typeof f.modFromBytes == "boolean" && (i = f.modFromBytes), a = f.allowedLengths;
  } else
    typeof t == "number" && (s = t), r.sqrt && (o = r.sqrt);
  const { nBitLength: c, nByteLength: u } = qs(e, s);
  if (u > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let l;
  const d = Object.freeze({
    ORDER: e,
    isLE: n,
    BITS: c,
    BYTES: u,
    MASK: be(c),
    ZERO: Q,
    ONE: Z,
    allowedLengths: a,
    create: (f) => nt(f, e),
    isValid: (f) => {
      if (typeof f != "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof f);
      return Q <= f && f < e;
    },
    is0: (f) => f === Q,
    // is valid and invertible
    isValidNot0: (f) => !d.is0(f) && d.isValid(f),
    isOdd: (f) => (f & Z) === Z,
    neg: (f) => nt(-f, e),
    eql: (f, h) => f === h,
    sqr: (f) => nt(f * f, e),
    add: (f, h) => nt(f + h, e),
    sub: (f, h) => nt(f - h, e),
    mul: (f, h) => nt(f * h, e),
    pow: (f, h) => Fi(d, f, h),
    div: (f, h) => nt(f * Ur(h, e), e),
    // Same as above, but doesn't normalize
    sqrN: (f) => f * f,
    addN: (f, h) => f + h,
    subN: (f, h) => f - h,
    mulN: (f, h) => f * h,
    inv: (f) => Ur(f, e),
    sqrt: o || ((f) => (l || (l = Ki(e)), l(d, f))),
    toBytes: (f) => n ? Ds(f, u) : rn(f, u),
    fromBytes: (f, h = !0) => {
      if (a) {
        if (!a.includes(f.length) || f.length > u)
          throw new Error("Field.fromBytes: expected " + a + " bytes, got " + f.length);
        const w = new Uint8Array(u);
        w.set(f, n ? 0 : w.length - f.length), f = w;
      }
      if (f.length !== u)
        throw new Error("Field.fromBytes: expected " + u + " bytes, got " + f.length);
      let p = n ? Us(f) : re(f);
      if (i && (p = nt(p, e)), !h && !d.isValid(p))
        throw new Error("invalid field element: outside of range 0..ORDER");
      return p;
    },
    // TODO: we don't need it here, move out to separate fn
    invertBatch: (f) => Gs(d, f),
    // We can't move this out because Fp6, Fp12 implement it
    // and it's unclear what to return in there.
    cmov: (f, h, p) => p ? h : f
  });
  return Object.freeze(d);
}
function Ys(e) {
  if (typeof e != "bigint")
    throw new Error("field order must be bigint");
  const t = e.toString(2).length;
  return Math.ceil(t / 8);
}
function Zs(e) {
  const t = Ys(e);
  return t + Math.ceil(t / 2);
}
function Xs(e, t, n = !1) {
  const r = e.length, s = Ys(t), o = Zs(t);
  if (r < 16 || r < o || r > 1024)
    throw new Error("expected " + o + "-1024 bytes of input, got " + r);
  const i = n ? Us(e) : re(e), a = nt(i, t - Z) + Z;
  return n ? Ds(a, s) : rn(a, s);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Qt = BigInt(0), Lt = BigInt(1);
function Ue(e, t) {
  const n = t.negate();
  return e ? n : t;
}
function hn(e, t) {
  const n = Gs(e.Fp, t.map((r) => r.Z));
  return t.map((r, s) => e.fromAffine(r.toAffine(n[s])));
}
function Js(e, t) {
  if (!Number.isSafeInteger(e) || e <= 0 || e > t)
    throw new Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function pn(e, t) {
  Js(e, t);
  const n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), s = 2 ** e, o = be(e), i = BigInt(e);
  return { windows: n, windowSize: r, mask: o, maxNumber: s, shiftBy: i };
}
function Hr(e, t, n) {
  const { windowSize: r, mask: s, maxNumber: o, shiftBy: i } = n;
  let a = Number(e & s), c = e >> i;
  a > r && (a -= o, c += Lt);
  const u = t * r, l = u + Math.abs(a) - 1, d = a === 0, f = a < 0, h = t % 2 !== 0;
  return { nextN: c, offset: l, isZero: d, isNeg: f, isNegF: h, offsetF: u };
}
function zi(e, t) {
  if (!Array.isArray(e))
    throw new Error("array expected");
  e.forEach((n, r) => {
    if (!(n instanceof t))
      throw new Error("invalid point at index " + r);
  });
}
function Vi(e, t) {
  if (!Array.isArray(e))
    throw new Error("array of scalars expected");
  e.forEach((n, r) => {
    if (!t.isValid(n))
      throw new Error("invalid scalar at index " + r);
  });
}
const yn = /* @__PURE__ */ new WeakMap(), Qs = /* @__PURE__ */ new WeakMap();
function gn(e) {
  return Qs.get(e) || 1;
}
function Kr(e) {
  if (e !== Qt)
    throw new Error("invalid wNAF");
}
class Wi {
  // Parametrized with a given Point class (not individual point)
  constructor(t, n) {
    this.BASE = t.BASE, this.ZERO = t.ZERO, this.Fn = t.Fn, this.bits = n;
  }
  // non-const time multiplication ladder
  _unsafeLadder(t, n, r = this.ZERO) {
    let s = t;
    for (; n > Qt; )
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
    const { windows: r, windowSize: s } = pn(n, this.bits), o = [];
    let i = t, a = i;
    for (let c = 0; c < r; c++) {
      a = i, o.push(a);
      for (let u = 1; u < s; u++)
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
    const i = pn(t, this.bits);
    for (let a = 0; a < i.windows; a++) {
      const { nextN: c, offset: u, isZero: l, isNeg: d, isNegF: f, offsetF: h } = Hr(r, a, i);
      r = c, l ? o = o.add(Ue(f, n[h])) : s = s.add(Ue(d, n[u]));
    }
    return Kr(r), { p: s, f: o };
  }
  /**
   * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
   * @param acc accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(t, n, r, s = this.ZERO) {
    const o = pn(t, this.bits);
    for (let i = 0; i < o.windows && r !== Qt; i++) {
      const { nextN: a, offset: c, isZero: u, isNeg: l } = Hr(r, i, o);
      if (r = a, !u) {
        const d = n[c];
        s = s.add(l ? d.negate() : d);
      }
    }
    return Kr(r), s;
  }
  getPrecomputes(t, n, r) {
    let s = yn.get(n);
    return s || (s = this.precomputeWindow(n, t), t !== 1 && (typeof r == "function" && (s = r(s)), yn.set(n, s))), s;
  }
  cached(t, n, r) {
    const s = gn(t);
    return this.wNAF(s, this.getPrecomputes(s, t, r), n);
  }
  unsafe(t, n, r, s) {
    const o = gn(t);
    return o === 1 ? this._unsafeLadder(t, n, s) : this.wNAFUnsafe(o, this.getPrecomputes(o, t, r), n, s);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(t, n) {
    Js(n, this.bits), Qs.set(t, n), yn.delete(t);
  }
  hasCache(t) {
    return gn(t) !== 1;
  }
}
function Gi(e, t, n, r) {
  let s = t, o = e.ZERO, i = e.ZERO;
  for (; n > Qt || r > Qt; )
    n & Lt && (o = o.add(s)), r & Lt && (i = i.add(s)), s = s.double(), n >>= Lt, r >>= Lt;
  return { p1: o, p2: i };
}
function qi(e, t, n, r) {
  zi(n, e), Vi(r, t);
  const s = n.length, o = r.length;
  if (s !== o)
    throw new Error("arrays of points and scalars must have equal length");
  const i = e.ZERO, a = Hs(BigInt(s));
  let c = 1;
  a > 12 ? c = a - 3 : a > 4 ? c = a - 2 : a > 0 && (c = 2);
  const u = be(c), l = new Array(Number(u) + 1).fill(i), d = Math.floor((t.BITS - 1) / c) * c;
  let f = i;
  for (let h = d; h >= 0; h -= c) {
    l.fill(i);
    for (let w = 0; w < o; w++) {
      const A = r[w], E = Number(A >> BigInt(h) & u);
      l[E] = l[E].add(n[w]);
    }
    let p = i;
    for (let w = l.length - 1, A = i; w > 0; w--)
      A = A.add(l[w]), p = p.add(A);
    if (f = f.add(p), h !== 0)
      for (let w = 0; w < c; w++)
        f = f.double();
  }
  return f;
}
function Pr(e, t, n) {
  if (t) {
    if (t.ORDER !== e)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return ji(t), t;
  } else
    return we(e, { isLE: n });
}
function Yi(e, t, n = {}, r) {
  if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object")
    throw new Error(`expected valid ${e} CURVE object`);
  for (const c of ["p", "n", "h"]) {
    const u = t[c];
    if (!(typeof u == "bigint" && u > Qt))
      throw new Error(`CURVE.${c} must be positive bigint`);
  }
  const s = Pr(t.p, n.Fp, r), o = Pr(t.n, n.Fn, r), a = ["Gx", "Gy", "a", "b"];
  for (const c of a)
    if (!s.isValid(t[c]))
      throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);
  return t = Object.freeze(Object.assign({}, t)), { CURVE: t, Fp: s, Fn: o };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const jr = (e, t) => (e + (e >= 0 ? t : -t) / to) / t;
function Zi(e, t, n) {
  const [[r, s], [o, i]] = t, a = jr(i * e, n), c = jr(-s * e, n);
  let u = e - a * r - c * o, l = -a * s - c * i;
  const d = u < ht, f = l < ht;
  d && (u = -u), f && (l = -l);
  const h = be(Math.ceil(Hs(n) / 2)) + Zt;
  if (u < ht || u >= h || l < ht || l >= h)
    throw new Error("splitScalar (endomorphism): failed, k=" + e);
  return { k1neg: d, k1: u, k2neg: f, k2: l };
}
function Nn(e) {
  if (!["compact", "recovered", "der"].includes(e))
    throw new Error('Signature format must be "compact", "recovered", or "der"');
  return e;
}
function bn(e, t) {
  const n = {};
  for (let r of Object.keys(t))
    n[r] = e[r] === void 0 ? t[r] : e[r];
  return Me(n.lowS, "lowS"), Me(n.prehash, "prehash"), n.format !== void 0 && Nn(n.format), n;
}
class Xi extends Error {
  constructor(t = "") {
    super(t);
  }
}
const dt = {
  // asn.1 DER encoding utils
  Err: Xi,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (e, t) => {
      const { Err: n } = dt;
      if (e < 0 || e > 256)
        throw new n("tlv.encode: wrong tag");
      if (t.length & 1)
        throw new n("tlv.encode: unpadded data");
      const r = t.length / 2, s = Ie(r);
      if (s.length / 2 & 128)
        throw new n("tlv.encode: long form length too big");
      const o = r > 127 ? Ie(s.length / 2 | 128) : "";
      return Ie(e) + o + s + t;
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
        const u = t.subarray(r, r + c);
        if (u.length !== c)
          throw new n("tlv.decode: length bytes not complete");
        if (u[0] === 0)
          throw new n("tlv.decode(long): zero leftmost byte");
        for (const l of u)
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
      let n = Ie(e);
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
      return re(e);
    }
  },
  toSig(e) {
    const { Err: t, _int: n, _tlv: r } = dt, s = G("signature", e), { v: o, l: i } = r.decode(48, s);
    if (i.length)
      throw new t("invalid signature: left bytes after parsing");
    const { v: a, l: c } = r.decode(2, o), { v: u, l } = r.decode(2, c);
    if (l.length)
      throw new t("invalid signature: left bytes after parsing");
    return { r: n.decode(a), s: n.decode(u) };
  },
  hexFromSig(e) {
    const { _tlv: t, _int: n } = dt, r = t.encode(2, n.encode(e.r)), s = t.encode(2, n.encode(e.s)), o = r + s;
    return t.encode(48, o);
  }
}, ht = BigInt(0), Zt = BigInt(1), to = BigInt(2), Ne = BigInt(3), Ji = BigInt(4);
function Tt(e, t) {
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
function Qi(e, t = {}) {
  const n = Yi("weierstrass", e, t), { Fp: r, Fn: s } = n;
  let o = n.CURVE;
  const { h: i, n: a } = o;
  sr(t, {}, {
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
  const u = no(r, s);
  function l() {
    if (!r.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function d(O, b, g) {
    const { x: y, y: m } = b.toAffine(), v = r.toBytes(y);
    if (Me(g, "isCompressed"), g) {
      l();
      const k = !r.isOdd(m);
      return lt(eo(k), v);
    } else
      return lt(Uint8Array.of(4), v, r.toBytes(m));
  }
  function f(O) {
    Bt(O, void 0, "Point");
    const { publicKey: b, publicKeyUncompressed: g } = u, y = O.length, m = O[0], v = O.subarray(1);
    if (y === b && (m === 2 || m === 3)) {
      const k = r.fromBytes(v);
      if (!r.isValid(k))
        throw new Error("bad point: is not on curve, wrong x");
      const S = w(k);
      let x;
      try {
        x = r.sqrt(S);
      } catch (F) {
        const D = F instanceof Error ? ": " + F.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + D);
      }
      l();
      const _ = r.isOdd(x);
      return (m & 1) === 1 !== _ && (x = r.neg(x)), { x: k, y: x };
    } else if (y === g && m === 4) {
      const k = r.BYTES, S = r.fromBytes(v.subarray(0, k)), x = r.fromBytes(v.subarray(k, k * 2));
      if (!A(S, x))
        throw new Error("bad point: is not on curve");
      return { x: S, y: x };
    } else
      throw new Error(`bad point: got length ${y}, expected compressed=${b} or uncompressed=${g}`);
  }
  const h = t.toBytes || d, p = t.fromBytes || f;
  function w(O) {
    const b = r.sqr(O), g = r.mul(b, O);
    return r.add(r.add(g, r.mul(O, o.a)), o.b);
  }
  function A(O, b) {
    const g = r.sqr(b), y = w(O);
    return r.eql(g, y);
  }
  if (!A(o.Gx, o.Gy))
    throw new Error("bad curve params: generator point");
  const E = r.mul(r.pow(o.a, Ne), Ji), L = r.mul(r.sqr(o.b), BigInt(27));
  if (r.is0(r.add(E, L)))
    throw new Error("bad curve params: a or b");
  function N(O, b, g = !1) {
    if (!r.isValid(b) || g && r.is0(b))
      throw new Error(`bad point coordinate ${O}`);
    return b;
  }
  function C(O) {
    if (!(O instanceof I))
      throw new Error("ProjectivePoint expected");
  }
  function K(O) {
    if (!c || !c.basises)
      throw new Error("no endo");
    return Zi(O, c.basises, s.ORDER);
  }
  const H = Mr((O, b) => {
    const { X: g, Y: y, Z: m } = O;
    if (r.eql(m, r.ONE))
      return { x: g, y };
    const v = O.is0();
    b == null && (b = v ? r.ONE : r.inv(m));
    const k = r.mul(g, b), S = r.mul(y, b), x = r.mul(m, b);
    if (v)
      return { x: r.ZERO, y: r.ZERO };
    if (!r.eql(x, r.ONE))
      throw new Error("invZ was invalid");
    return { x: k, y: S };
  }), j = Mr((O) => {
    if (O.is0()) {
      if (t.allowInfinityPoint && !r.is0(O.Y))
        return;
      throw new Error("bad point: ZERO");
    }
    const { x: b, y: g } = O.toAffine();
    if (!r.isValid(b) || !r.isValid(g))
      throw new Error("bad point: x or y not field elements");
    if (!A(b, g))
      throw new Error("bad point: equation left != right");
    if (!O.isTorsionFree())
      throw new Error("bad point: not in prime-order subgroup");
    return !0;
  });
  function R(O, b, g, y, m) {
    return g = new I(r.mul(g.X, O), g.Y, g.Z), b = Ue(y, b), g = Ue(m, g), b.add(g);
  }
  class I {
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(b, g, y) {
      this.X = N("x", b), this.Y = N("y", g, !0), this.Z = N("z", y), Object.freeze(this);
    }
    static CURVE() {
      return o;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(b) {
      const { x: g, y } = b || {};
      if (!b || !r.isValid(g) || !r.isValid(y))
        throw new Error("invalid affine point");
      if (b instanceof I)
        throw new Error("projective point not allowed");
      return r.is0(g) && r.is0(y) ? I.ZERO : new I(g, y, r.ONE);
    }
    static fromBytes(b) {
      const g = I.fromAffine(p(Bt(b, void 0, "point")));
      return g.assertValidity(), g;
    }
    static fromHex(b) {
      return I.fromBytes(G("pointHex", b));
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
    precompute(b = 8, g = !0) {
      return U.createCache(this, b), g || this.multiply(Ne), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      j(this);
    }
    hasEvenY() {
      const { y: b } = this.toAffine();
      if (!r.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !r.isOdd(b);
    }
    /** Compare one point to another. */
    equals(b) {
      C(b);
      const { X: g, Y: y, Z: m } = this, { X: v, Y: k, Z: S } = b, x = r.eql(r.mul(g, S), r.mul(v, m)), _ = r.eql(r.mul(y, S), r.mul(k, m));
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
      const { a: b, b: g } = o, y = r.mul(g, Ne), { X: m, Y: v, Z: k } = this;
      let S = r.ZERO, x = r.ZERO, _ = r.ZERO, B = r.mul(m, m), F = r.mul(v, v), D = r.mul(k, k), T = r.mul(m, v);
      return T = r.add(T, T), _ = r.mul(m, k), _ = r.add(_, _), S = r.mul(b, _), x = r.mul(y, D), x = r.add(S, x), S = r.sub(F, x), x = r.add(F, x), x = r.mul(S, x), S = r.mul(T, S), _ = r.mul(y, _), D = r.mul(b, D), T = r.sub(B, D), T = r.mul(b, T), T = r.add(T, _), _ = r.add(B, B), B = r.add(_, B), B = r.add(B, D), B = r.mul(B, T), x = r.add(x, B), D = r.mul(v, k), D = r.add(D, D), B = r.mul(D, T), S = r.sub(S, B), _ = r.mul(D, F), _ = r.add(_, _), _ = r.add(_, _), new I(S, x, _);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(b) {
      C(b);
      const { X: g, Y: y, Z: m } = this, { X: v, Y: k, Z: S } = b;
      let x = r.ZERO, _ = r.ZERO, B = r.ZERO;
      const F = o.a, D = r.mul(o.b, Ne);
      let T = r.mul(g, v), z = r.mul(y, k), W = r.mul(m, S), X = r.add(g, y), V = r.add(v, k);
      X = r.mul(X, V), V = r.add(T, z), X = r.sub(X, V), V = r.add(g, m);
      let q = r.add(v, S);
      return V = r.mul(V, q), q = r.add(T, W), V = r.sub(V, q), q = r.add(y, m), x = r.add(k, S), q = r.mul(q, x), x = r.add(z, W), q = r.sub(q, x), B = r.mul(F, V), x = r.mul(D, W), B = r.add(x, B), x = r.sub(z, B), B = r.add(z, B), _ = r.mul(x, B), z = r.add(T, T), z = r.add(z, T), W = r.mul(F, W), V = r.mul(D, V), z = r.add(z, W), W = r.sub(T, W), W = r.mul(F, W), V = r.add(V, W), T = r.mul(z, V), _ = r.add(_, T), T = r.mul(q, V), x = r.mul(X, x), x = r.sub(x, T), T = r.mul(X, z), B = r.mul(q, B), B = r.add(B, T), new I(x, _, B);
    }
    subtract(b) {
      return this.add(b.negate());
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
    multiply(b) {
      const { endo: g } = t;
      if (!s.isValidNot0(b))
        throw new Error("invalid scalar: out of range");
      let y, m;
      const v = (k) => U.cached(this, k, (S) => hn(I, S));
      if (g) {
        const { k1neg: k, k1: S, k2neg: x, k2: _ } = K(b), { p: B, f: F } = v(S), { p: D, f: T } = v(_);
        m = F.add(T), y = R(g.beta, B, D, k, x);
      } else {
        const { p: k, f: S } = v(b);
        y = k, m = S;
      }
      return hn(I, [y, m])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(b) {
      const { endo: g } = t, y = this;
      if (!s.isValid(b))
        throw new Error("invalid scalar: out of range");
      if (b === ht || y.is0())
        return I.ZERO;
      if (b === Zt)
        return y;
      if (U.hasCache(this))
        return this.multiply(b);
      if (g) {
        const { k1neg: m, k1: v, k2neg: k, k2: S } = K(b), { p1: x, p2: _ } = Gi(I, y, v, S);
        return R(g.beta, x, _, m, k);
      } else
        return U.unsafe(y, b);
    }
    multiplyAndAddUnsafe(b, g, y) {
      const m = this.multiplyUnsafe(g).add(b.multiplyUnsafe(y));
      return m.is0() ? void 0 : m;
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(b) {
      return H(this, b);
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: b } = t;
      return i === Zt ? !0 : b ? b(I, this) : U.unsafe(this, a).is0();
    }
    clearCofactor() {
      const { clearCofactor: b } = t;
      return i === Zt ? this : b ? b(I, this) : this.multiplyUnsafe(i);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(i).is0();
    }
    toBytes(b = !0) {
      return Me(b, "isCompressed"), this.assertValidity(), h(I, this, b);
    }
    toHex(b = !0) {
      return Yt(this.toBytes(b));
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
    toRawBytes(b = !0) {
      return this.toBytes(b);
    }
    _setWindowSize(b) {
      this.precompute(b);
    }
    static normalizeZ(b) {
      return hn(I, b);
    }
    static msm(b, g) {
      return qi(I, s, b, g);
    }
    static fromPrivateKey(b) {
      return I.BASE.multiply(Tt(s, b));
    }
  }
  I.BASE = new I(o.Gx, o.Gy, r.ONE), I.ZERO = new I(r.ZERO, r.ONE, r.ZERO), I.Fp = r, I.Fn = s;
  const P = s.BITS, U = new Wi(I, t.endo ? Math.ceil(P / 2) : P);
  return I.BASE.precompute(8), I;
}
function eo(e) {
  return Uint8Array.of(e ? 2 : 3);
}
function no(e, t) {
  return {
    secretKey: t.BYTES,
    publicKey: 1 + e.BYTES,
    publicKeyUncompressed: 1 + 2 * e.BYTES,
    publicKeyHasPrefix: !0,
    signature: 2 * t.BYTES
  };
}
function ta(e, t = {}) {
  const { Fn: n } = e, r = t.randomBytes || nn, s = Object.assign(no(e.Fp, n), { seed: Zs(n.ORDER) });
  function o(h) {
    try {
      return !!Tt(n, h);
    } catch {
      return !1;
    }
  }
  function i(h, p) {
    const { publicKey: w, publicKeyUncompressed: A } = s;
    try {
      const E = h.length;
      return p === !0 && E !== w || p === !1 && E !== A ? !1 : !!e.fromBytes(h);
    } catch {
      return !1;
    }
  }
  function a(h = r(s.seed)) {
    return Xs(Bt(h, s.seed, "seed"), n.ORDER);
  }
  function c(h, p = !0) {
    return e.BASE.multiply(Tt(n, h)).toBytes(p);
  }
  function u(h) {
    const p = a(h);
    return { secretKey: p, publicKey: c(p) };
  }
  function l(h) {
    if (typeof h == "bigint")
      return !1;
    if (h instanceof e)
      return !0;
    const { secretKey: p, publicKey: w, publicKeyUncompressed: A } = s;
    if (n.allowedLengths || p === w)
      return;
    const E = G("key", h).length;
    return E === w || E === A;
  }
  function d(h, p, w = !0) {
    if (l(h) === !0)
      throw new Error("first arg must be private key");
    if (l(p) === !1)
      throw new Error("second arg must be public key");
    const A = Tt(n, h);
    return e.fromHex(p).multiply(A).toBytes(w);
  }
  return Object.freeze({ getPublicKey: c, getSharedSecret: d, keygen: u, Point: e, utils: {
    isValidSecretKey: o,
    isValidPublicKey: i,
    randomSecretKey: a,
    // TODO: remove
    isValidPrivateKey: o,
    randomPrivateKey: a,
    normPrivateKeyToScalar: (h) => Tt(n, h),
    precompute(h = 8, p = e.BASE) {
      return p.precompute(h, !1);
    }
  }, lengths: s });
}
function ea(e, t, n = {}) {
  en(t), sr(n, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const r = n.randomBytes || nn, s = n.hmac || ((g, ...y) => ne(t, g, lt(...y))), { Fp: o, Fn: i } = e, { ORDER: a, BITS: c } = i, { keygen: u, getPublicKey: l, getSharedSecret: d, utils: f, lengths: h } = ta(e, n), p = {
    prehash: !1,
    lowS: typeof n.lowS == "boolean" ? n.lowS : !1,
    format: void 0,
    //'compact' as ECDSASigFormat,
    extraEntropy: !1
  }, w = "compact";
  function A(g) {
    const y = a >> Zt;
    return g > y;
  }
  function E(g, y) {
    if (!i.isValidNot0(y))
      throw new Error(`invalid signature ${g}: out of range 1..Point.Fn.ORDER`);
    return y;
  }
  function L(g, y) {
    Nn(y);
    const m = h.signature, v = y === "compact" ? m : y === "recovered" ? m + 1 : void 0;
    return Bt(g, v, `${y} signature`);
  }
  class N {
    constructor(y, m, v) {
      this.r = E("r", y), this.s = E("s", m), v != null && (this.recovery = v), Object.freeze(this);
    }
    static fromBytes(y, m = w) {
      L(y, m);
      let v;
      if (m === "der") {
        const { r: _, s: B } = dt.toSig(Bt(y));
        return new N(_, B);
      }
      m === "recovered" && (v = y[0], m = "compact", y = y.subarray(1));
      const k = i.BYTES, S = y.subarray(0, k), x = y.subarray(k, k * 2);
      return new N(i.fromBytes(S), i.fromBytes(x), v);
    }
    static fromHex(y, m) {
      return this.fromBytes(Ce(y), m);
    }
    addRecoveryBit(y) {
      return new N(this.r, this.s, y);
    }
    recoverPublicKey(y) {
      const m = o.ORDER, { r: v, s: k, recovery: S } = this;
      if (S == null || ![0, 1, 2, 3].includes(S))
        throw new Error("recovery id invalid");
      if (a * to < m && S > 1)
        throw new Error("recovery id is ambiguous for h>1 curve");
      const _ = S === 2 || S === 3 ? v + a : v;
      if (!o.isValid(_))
        throw new Error("recovery id 2 or 3 invalid");
      const B = o.toBytes(_), F = e.fromBytes(lt(eo((S & 1) === 0), B)), D = i.inv(_), T = K(G("msgHash", y)), z = i.create(-T * D), W = i.create(k * D), X = e.BASE.multiplyUnsafe(z).add(F.multiplyUnsafe(W));
      if (X.is0())
        throw new Error("point at infinify");
      return X.assertValidity(), X;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return A(this.s);
    }
    toBytes(y = w) {
      if (Nn(y), y === "der")
        return Ce(dt.hexFromSig(this));
      const m = i.toBytes(this.r), v = i.toBytes(this.s);
      if (y === "recovered") {
        if (this.recovery == null)
          throw new Error("recovery bit must be present");
        return lt(Uint8Array.of(this.recovery), m, v);
      }
      return lt(m, v);
    }
    toHex(y) {
      return Yt(this.toBytes(y));
    }
    // TODO: remove
    assertValidity() {
    }
    static fromCompact(y) {
      return N.fromBytes(G("sig", y), "compact");
    }
    static fromDER(y) {
      return N.fromBytes(G("sig", y), "der");
    }
    normalizeS() {
      return this.hasHighS() ? new N(this.r, i.neg(this.s), this.recovery) : this;
    }
    toDERRawBytes() {
      return this.toBytes("der");
    }
    toDERHex() {
      return Yt(this.toBytes("der"));
    }
    toCompactRawBytes() {
      return this.toBytes("compact");
    }
    toCompactHex() {
      return Yt(this.toBytes("compact"));
    }
  }
  const C = n.bits2int || function(y) {
    if (y.length > 8192)
      throw new Error("input is too large");
    const m = re(y), v = y.length * 8 - c;
    return v > 0 ? m >> BigInt(v) : m;
  }, K = n.bits2int_modN || function(y) {
    return i.create(C(y));
  }, H = be(c);
  function j(g) {
    return Ri("num < 2^" + c, g, ht, H), i.toBytes(g);
  }
  function R(g, y) {
    return Bt(g, void 0, "message"), y ? Bt(t(g), void 0, "prehashed message") : g;
  }
  function I(g, y, m) {
    if (["recovered", "canonical"].some((z) => z in m))
      throw new Error("sign() legacy options not supported");
    const { lowS: v, prehash: k, extraEntropy: S } = bn(m, p);
    g = R(g, k);
    const x = K(g), _ = Tt(i, y), B = [j(_), j(x)];
    if (S != null && S !== !1) {
      const z = S === !0 ? r(h.secretKey) : S;
      B.push(G("extraEntropy", z));
    }
    const F = lt(...B), D = x;
    function T(z) {
      const W = C(z);
      if (!i.isValidNot0(W))
        return;
      const X = i.inv(W), V = e.BASE.multiply(W).toAffine(), q = i.create(V.x);
      if (q === ht)
        return;
      const xe = i.create(X * i.create(D + q * _));
      if (xe === ht)
        return;
      let Ir = (V.x === q ? 0 : 2) | Number(V.y & Zt), Nr = xe;
      return v && A(xe) && (Nr = i.neg(xe), Ir ^= 1), new N(q, Nr, Ir);
    }
    return { seed: F, k2sig: T };
  }
  function P(g, y, m = {}) {
    g = G("message", g);
    const { seed: v, k2sig: k } = I(g, y, m);
    return Ci(t.outputLen, i.BYTES, s)(v, k);
  }
  function U(g) {
    let y;
    const m = typeof g == "string" || tn(g), v = !m && g !== null && typeof g == "object" && typeof g.r == "bigint" && typeof g.s == "bigint";
    if (!m && !v)
      throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    if (v)
      y = new N(g.r, g.s);
    else if (m) {
      try {
        y = N.fromBytes(G("sig", g), "der");
      } catch (k) {
        if (!(k instanceof dt.Err))
          throw k;
      }
      if (!y)
        try {
          y = N.fromBytes(G("sig", g), "compact");
        } catch {
          return !1;
        }
    }
    return y || !1;
  }
  function O(g, y, m, v = {}) {
    const { lowS: k, prehash: S, format: x } = bn(v, p);
    if (m = G("publicKey", m), y = R(G("message", y), S), "strict" in v)
      throw new Error("options.strict was renamed to lowS");
    const _ = x === void 0 ? U(g) : N.fromBytes(G("sig", g), x);
    if (_ === !1)
      return !1;
    try {
      const B = e.fromBytes(m);
      if (k && _.hasHighS())
        return !1;
      const { r: F, s: D } = _, T = K(y), z = i.inv(D), W = i.create(T * z), X = i.create(F * z), V = e.BASE.multiplyUnsafe(W).add(B.multiplyUnsafe(X));
      return V.is0() ? !1 : i.create(V.x) === F;
    } catch {
      return !1;
    }
  }
  function b(g, y, m = {}) {
    const { prehash: v } = bn(m, p);
    return y = R(y, v), N.fromBytes(g, "recovered").recoverPublicKey(y).toBytes();
  }
  return Object.freeze({
    keygen: u,
    getPublicKey: l,
    getSharedSecret: d,
    utils: f,
    lengths: h,
    Point: e,
    sign: P,
    verify: O,
    recoverPublicKey: b,
    Signature: N,
    hash: t
  });
}
function na(e) {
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
  const s = we(t.n, {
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
function ra(e) {
  const { CURVE: t, curveOpts: n } = na(e), r = {
    hmac: e.hmac,
    randomBytes: e.randomBytes,
    lowS: e.lowS,
    bits2int: e.bits2int,
    bits2int_modN: e.bits2int_modN
  };
  return { CURVE: t, curveOpts: n, hash: e.hash, ecdsaOpts: r };
}
function sa(e, t) {
  const n = t.Point;
  return Object.assign({}, t, {
    ProjectivePoint: n,
    CURVE: Object.assign({}, e, qs(n.Fn.ORDER, n.Fn.BITS))
  });
}
function oa(e) {
  const { CURVE: t, curveOpts: n, hash: r, ecdsaOpts: s } = ra(e), o = Qi(t, n), i = ea(o, r, s);
  return sa(e, i);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function ia(e, t) {
  const n = (r) => oa({ ...e, hash: r });
  return { ...n(t), create: n };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const te = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, aa = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, ca = /* @__PURE__ */ BigInt(0), Fr = /* @__PURE__ */ BigInt(1), Bn = /* @__PURE__ */ BigInt(2);
function la(e) {
  const t = te.p, n = BigInt(3), r = BigInt(6), s = BigInt(11), o = BigInt(22), i = BigInt(23), a = BigInt(44), c = BigInt(88), u = e * e * e % t, l = u * u * e % t, d = et(l, n, t) * l % t, f = et(d, n, t) * l % t, h = et(f, Bn, t) * u % t, p = et(h, s, t) * h % t, w = et(p, o, t) * p % t, A = et(w, a, t) * w % t, E = et(A, c, t) * A % t, L = et(E, a, t) * w % t, N = et(L, n, t) * l % t, C = et(N, i, t) * p % t, K = et(C, r, t) * u % t, H = et(K, Bn, t);
  if (!De.eql(De.sqr(H), e))
    throw new Error("Cannot find square root");
  return H;
}
const De = we(te.p, { sqrt: la }), me = ia({ ...te, Fp: De, lowS: !0, endo: aa }, yt), zr = {};
function He(e, ...t) {
  let n = zr[e];
  if (n === void 0) {
    const r = yt(nr(e));
    n = lt(r, r), zr[e] = n;
  }
  return yt(lt(n, ...t));
}
const ir = (e) => e.toBytes(!0).slice(1), se = me.Point, ar = (e) => e % Bn === ca;
function On(e) {
  const { Fn: t, BASE: n } = se, r = Tt(t, e), s = n.multiply(r);
  return { scalar: ar(s.y) ? r : t.neg(r), bytes: ir(s) };
}
function ro(e) {
  const t = De;
  if (!t.isValidNot0(e))
    throw new Error("invalid x: Fail if x ≥ p");
  const n = t.create(e * e), r = t.create(n * e + BigInt(7));
  let s = t.sqrt(r);
  ar(s) || (s = t.neg(s));
  const o = se.fromAffine({ x: e, y: s });
  return o.assertValidity(), o;
}
const de = re;
function so(...e) {
  return se.Fn.create(de(He("BIP0340/challenge", ...e)));
}
function Vr(e) {
  return On(e).bytes;
}
function fa(e, t, n = nn(32)) {
  const { Fn: r } = se, s = G("message", e), { bytes: o, scalar: i } = On(t), a = G("auxRand", n, 32), c = r.toBytes(i ^ de(He("BIP0340/aux", a))), u = He("BIP0340/nonce", c, o, s), { bytes: l, scalar: d } = On(u), f = so(l, o, s), h = new Uint8Array(64);
  if (h.set(l, 0), h.set(r.toBytes(r.create(d + f * i)), 32), !oo(h, s, o))
    throw new Error("sign: Invalid signature produced");
  return h;
}
function oo(e, t, n) {
  const { Fn: r, BASE: s } = se, o = G("signature", e, 64), i = G("message", t), a = G("publicKey", n, 32);
  try {
    const c = ro(de(a)), u = de(o.subarray(0, 32));
    if (!In(u, Fr, te.p))
      return !1;
    const l = de(o.subarray(32, 64));
    if (!In(l, Fr, te.n))
      return !1;
    const d = so(r.toBytes(u), ir(c), i), f = s.multiplyUnsafe(l).add(c.multiplyUnsafe(r.neg(d))), { x: h, y: p } = f.toAffine();
    return !(f.is0() || !ar(p) || h !== u);
  } catch {
    return !1;
  }
}
const cr = /* @__PURE__ */ (() => {
  const n = (s = nn(48)) => Xs(s, te.n);
  me.utils.randomSecretKey;
  function r(s) {
    const o = n(s);
    return { secretKey: o, publicKey: Vr(o) };
  }
  return {
    keygen: r,
    getPublicKey: Vr,
    sign: fa,
    verify: oo,
    Point: se,
    utils: {
      randomSecretKey: n,
      randomPrivateKey: n,
      taggedHash: He,
      // TODO: remove
      lift_x: ro,
      pointToBytes: ir,
      numberToBytesBE: rn,
      bytesToNumberBE: re,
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
function Ae(e) {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}
function Xt(e) {
  if (e.length % 2 !== 0)
    throw new Error("Invalid hex string length.");
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++)
    t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
  return t;
}
const ot = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function pf(e) {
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
const ua = (() => {
  const e = {};
  for (let t = 0; t < ot.length; t++)
    e[ot[t]] = t;
  return e;
})();
function yf(e) {
  const t = e.replace(/=+$/u, ""), n = [];
  let r = 0, s = 0;
  for (const o of t) {
    const i = ua[o];
    if (i === void 0)
      throw new Error("Invalid base64url character.");
    r = r << 6 | i, s += 6, s >= 8 && (s -= 8, n.push(r >> s & 255));
  }
  return new Uint8Array(n);
}
function Nt(e) {
  return new TextEncoder().encode(e);
}
function da(e) {
  return new TextDecoder("utf-8", { fatal: !0 }).decode(e);
}
function sn(...e) {
  const t = e.reduce((s, o) => s + o.length, 0), n = new Uint8Array(t);
  let r = 0;
  for (const s of e)
    n.set(s, r), r += s.length;
  return n;
}
function ha(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
const pa = me.CURVE.n;
function ya(e) {
  if (e.length !== 32)
    return !1;
  let t = 0n;
  for (const n of e)
    t = t << 8n | BigInt(n);
  return t >= 1n && t < pa;
}
function gf() {
  for (; ; ) {
    const e = bs(32);
    if (ya(e))
      return e;
  }
}
function ga(e) {
  return cr.getPublicKey(e);
}
function bf(e) {
  return Ae(ga(e));
}
function ba(e, t) {
  return cr.sign(e, t);
}
function wa(e, t, n) {
  try {
    return cr.verify(e, t, n);
  } catch {
    return !1;
  }
}
function ma(e) {
  return JSON.stringify([0, e.pubkey, e.created_at, e.kind, e.tags, e.content]);
}
function on(e) {
  return Ae(yt(Nt(ma(e))));
}
function wf(e, t) {
  const n = on(e), r = Ae(ba(Xt(n), t));
  return { ...e, id: n, sig: r };
}
function at(e) {
  return io(e) && ao(e);
}
function io(e) {
  if (typeof e != "object" || e === null || Array.isArray(e))
    return !1;
  const t = e;
  if (typeof t.id != "string" || typeof t.pubkey != "string" || typeof t.sig != "string" || typeof t.content != "string" || !Number.isSafeInteger(t.created_at) || t.created_at < 0 || !Number.isSafeInteger(t.kind) || t.kind < 0 || t.kind > 65535 || !Array.isArray(t.tags) || !t.tags.every((r) => Array.isArray(r) && r.every((s) => typeof s == "string")) || !/^[0-9a-f]{64}$/u.test(t.id) || !/^[0-9a-f]{64}$/u.test(t.pubkey) || !/^[0-9a-f]{128}$/u.test(t.sig))
    return !1;
  const n = t;
  return on(n) === n.id;
}
function ao(e) {
  try {
    return wa(Xt(e.sig), Xt(e.id), Xt(e.pubkey));
  } catch {
    return !1;
  }
}
function mf(e, t) {
  return e.created_at !== t.created_at ? e.created_at > t.created_at ? 1 : -1 : e.id === t.id ? 0 : e.id < t.id ? 1 : -1;
}
function Af(e, t) {
  return e.tags.find((n) => n[0] === t)?.[1];
}
const Aa = 5e3;
function Ea(e = {}) {
  const t = e.kept ?? Aa, n = e.signatureValid ?? ao, r = /* @__PURE__ */ new Map();
  return {
    check(s) {
      if (!io(s))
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
const Ef = Ea();
function va(e) {
  const t = e.split(".");
  if (t.length !== 4 || t.some((r) => !/^\d{1,3}$/u.test(r)))
    return !1;
  const n = t.map(Number);
  return n.every((r) => r >= 0 && r <= 255) && n[0] === 127;
}
function xa(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.username || t.password || t.hash ? !1 : t.protocol === "wss:" ? !0 : t.protocol !== "ws:" ? !1 : t.hostname === "localhost" || t.hostname === "[::1]" || va(t.hostname);
}
/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function ee(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Sa(e, ...t) {
  if (!ee(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function co(e, t) {
  return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((n) => typeof n == "string") : t.every((n) => Number.isSafeInteger(n)) : !1;
}
function lo(e) {
  if (typeof e != "function")
    throw new Error("function expected");
  return !0;
}
function Ut(e, t) {
  if (typeof t != "string")
    throw new Error(`${e}: string expected`);
  return !0;
}
function oe(e) {
  if (!Number.isSafeInteger(e))
    throw new Error(`invalid integer: ${e}`);
}
function Ke(e) {
  if (!Array.isArray(e))
    throw new Error("array expected");
}
function Pe(e, t) {
  if (!co(!0, t))
    throw new Error(`${e}: array of strings expected`);
}
function lr(e, t) {
  if (!co(!1, t))
    throw new Error(`${e}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function fr(...e) {
  const t = (o) => o, n = (o, i) => (a) => o(i(a)), r = e.map((o) => o.encode).reduceRight(n, t), s = e.map((o) => o.decode).reduce(n, t);
  return { encode: r, decode: s };
}
// @__NO_SIDE_EFFECTS__
function ur(e) {
  const t = typeof e == "string" ? e.split("") : e, n = t.length;
  Pe("alphabet", t);
  const r = new Map(t.map((s, o) => [s, o]));
  return {
    encode: (s) => (Ke(s), s.map((o) => {
      if (!Number.isSafeInteger(o) || o < 0 || o >= n)
        throw new Error(`alphabet.encode: digit index outside alphabet "${o}". Allowed: ${e}`);
      return t[o];
    })),
    decode: (s) => (Ke(s), s.map((o) => {
      Ut("alphabet.decode", o);
      const i = r.get(o);
      if (i === void 0)
        throw new Error(`Unknown letter: "${o}". Allowed: ${e}`);
      return i;
    }))
  };
}
// @__NO_SIDE_EFFECTS__
function dr(e = "") {
  return Ut("join", e), {
    encode: (t) => (Pe("join.decode", t), t.join(e)),
    decode: (t) => (Ut("join.decode", t), t.split(e))
  };
}
// @__NO_SIDE_EFFECTS__
function fo(e, t = "=") {
  return oe(e), Ut("padding", t), {
    encode(n) {
      for (Pe("padding.encode", n); n.length * e % 8; )
        n.push(t);
      return n;
    },
    decode(n) {
      Pe("padding.decode", n);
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
function Ln(e, t, n) {
  if (t < 2)
    throw new Error(`convertRadix: invalid from=${t}, base cannot be less than 2`);
  if (n < 2)
    throw new Error(`convertRadix: invalid to=${n}, base cannot be less than 2`);
  if (Ke(e), !e.length)
    return [];
  let r = 0;
  const s = [], o = Array.from(e, (a) => {
    if (oe(a), a < 0 || a >= t)
      throw new Error(`invalid integer: ${a}`);
    return a;
  }), i = o.length;
  for (; ; ) {
    let a = 0, c = !0;
    for (let u = r; u < i; u++) {
      const l = o[u], d = t * a, f = d + l;
      if (!Number.isSafeInteger(f) || d / t !== a || f - l !== d)
        throw new Error("convertRadix: carry overflow");
      const h = f / n;
      a = f % n;
      const p = Math.floor(h);
      if (o[u] = p, !Number.isSafeInteger(p) || p * n + a !== f)
        throw new Error("convertRadix: carry overflow");
      if (c)
        p ? c = !1 : r = u;
      else continue;
    }
    if (s.push(a), c)
      break;
  }
  for (let a = 0; a < e.length - 1 && e[a] === 0; a++)
    s.push(0);
  return s.reverse();
}
const uo = (e, t) => t === 0 ? e : uo(t, e % t), je = /* @__NO_SIDE_EFFECTS__ */ (e, t) => e + (t - uo(e, t)), Te = /* @__PURE__ */ (() => {
  let e = [];
  for (let t = 0; t < 40; t++)
    e.push(2 ** t);
  return e;
})();
function Fe(e, t, n, r) {
  if (Ke(e), t <= 0 || t > 32)
    throw new Error(`convertRadix2: wrong from=${t}`);
  if (n <= 0 || n > 32)
    throw new Error(`convertRadix2: wrong to=${n}`);
  if (/* @__PURE__ */ je(t, n) > 32)
    throw new Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${/* @__PURE__ */ je(t, n)}`);
  let s = 0, o = 0;
  const i = Te[t], a = Te[n] - 1, c = [];
  for (const u of e) {
    if (oe(u), u >= i)
      throw new Error(`convertRadix2: invalid data word=${u} from=${t}`);
    if (s = s << t | u, o + t > 32)
      throw new Error(`convertRadix2: carry overflow pos=${o} from=${t}`);
    for (o += t; o >= n; o -= n)
      c.push((s >> o - n & a) >>> 0);
    const l = Te[o];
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
function ka(e) {
  oe(e);
  const t = 2 ** 8;
  return {
    encode: (n) => {
      if (!ee(n))
        throw new Error("radix.encode input should be Uint8Array");
      return Ln(Array.from(n), t, e);
    },
    decode: (n) => (lr("radix.decode", n), Uint8Array.from(Ln(n, e, t)))
  };
}
// @__NO_SIDE_EFFECTS__
function hr(e, t = !1) {
  if (oe(e), e <= 0 || e > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ je(8, e) > 32 || /* @__PURE__ */ je(e, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (n) => {
      if (!ee(n))
        throw new Error("radix2.encode input should be Uint8Array");
      return Fe(Array.from(n), 8, e, !t);
    },
    decode: (n) => (lr("radix2.decode", n), Uint8Array.from(Fe(n, e, 8, t)))
  };
}
function Wr(e) {
  return lo(e), function(...t) {
    try {
      return e.apply(null, t);
    } catch {
    }
  };
}
function _a(e, t) {
  return oe(e), lo(t), {
    encode(n) {
      if (!ee(n))
        throw new Error("checksum.encode: input should be Uint8Array");
      const r = t(n).slice(0, e), s = new Uint8Array(n.length + e);
      return s.set(n), s.set(r, n.length), s;
    },
    decode(n) {
      if (!ee(n))
        throw new Error("checksum.decode: input should be Uint8Array");
      const r = n.slice(0, -e), s = n.slice(-e), o = t(r).slice(0, e);
      for (let i = 0; i < e; i++)
        if (o[i] !== s[i])
          throw new Error("Invalid checksum");
      return r;
    }
  };
}
const vf = {
  alphabet: ur,
  chain: fr,
  checksum: _a,
  convertRadix: Ln,
  convertRadix2: Fe,
  radix: ka,
  radix2: hr,
  join: dr,
  padding: fo
}, Ia = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", Na = (e, t) => {
  Ut("base64", e);
  const n = /^[A-Za-z0-9=+/]+$/, r = "base64";
  if (e.length > 0 && !n.test(e))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(e, { alphabet: r, lastChunkHandling: "strict" });
}, ho = Ia ? {
  encode(e) {
    return Sa(e), e.toBase64();
  },
  decode(e) {
    return Na(e);
  }
} : /* @__PURE__ */ fr(/* @__PURE__ */ hr(6), /* @__PURE__ */ ur("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ fo(6), /* @__PURE__ */ dr("")), Tn = /* @__PURE__ */ fr(/* @__PURE__ */ ur("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), /* @__PURE__ */ dr("")), Gr = [996825010, 642813549, 513874426, 1027748829, 705979059];
function ie(e) {
  const t = e >> 25;
  let n = (e & 33554431) << 5;
  for (let r = 0; r < Gr.length; r++)
    (t >> r & 1) === 1 && (n ^= Gr[r]);
  return n;
}
function qr(e, t, n = 1) {
  const r = e.length;
  let s = 1;
  for (let o = 0; o < r; o++) {
    const i = e.charCodeAt(o);
    if (i < 33 || i > 126)
      throw new Error(`Invalid prefix (${e})`);
    s = ie(s) ^ i >> 5;
  }
  s = ie(s);
  for (let o = 0; o < r; o++)
    s = ie(s) ^ e.charCodeAt(o) & 31;
  for (let o of t)
    s = ie(s) ^ o;
  for (let o = 0; o < 6; o++)
    s = ie(s);
  return s ^= n, Tn.encode(Fe([s % Te[30]], 30, 5, !1));
}
// @__NO_SIDE_EFFECTS__
function Ba(e) {
  const t = e === "bech32" ? 1 : 734539939, n = /* @__PURE__ */ hr(5), r = n.decode, s = n.encode, o = Wr(r);
  function i(d, f, h = 90) {
    Ut("bech32.encode prefix", d), ee(f) && (f = Array.from(f)), lr("bech32.encode", f);
    const p = d.length;
    if (p === 0)
      throw new TypeError(`Invalid prefix length ${p}`);
    const w = p + 7 + f.length;
    if (h !== !1 && w > h)
      throw new TypeError(`Length ${w} exceeds limit ${h}`);
    const A = d.toLowerCase(), E = qr(A, f, t);
    return `${A}1${Tn.encode(f)}${E}`;
  }
  function a(d, f = 90) {
    Ut("bech32.decode input", d);
    const h = d.length;
    if (h < 8 || f !== !1 && h > f)
      throw new TypeError(`invalid string length: ${h} (${d}). Expected (8..${f})`);
    const p = d.toLowerCase();
    if (d !== p && d !== d.toUpperCase())
      throw new Error("String must be lowercase or uppercase");
    const w = p.lastIndexOf("1");
    if (w === 0 || w === -1)
      throw new Error('Letter "1" must be present between prefix and data only');
    const A = p.slice(0, w), E = p.slice(w + 1);
    if (E.length < 6)
      throw new Error("Data must be at least 6 characters long");
    const L = Tn.decode(E).slice(0, -6), N = qr(A, L, t);
    if (!E.endsWith(N))
      throw new Error(`Invalid checksum in ${d}: expected "${N}"`);
    return { prefix: A, words: L };
  }
  const c = Wr(a);
  function u(d) {
    const { prefix: f, words: h } = a(d, !1);
    return { prefix: f, words: h, bytes: r(h) };
  }
  function l(d, f) {
    return i(d, s(f));
  }
  return {
    encode: i,
    decode: a,
    encodeFromBytes: l,
    decodeToBytes: u,
    decodeUnsafe: c,
    fromWords: r,
    fromWordsUnsafe: o,
    toWords: s
  };
}
const pe = /* @__PURE__ */ Ba("bech32");
function xf(e) {
  return pe.encodeFromBytes("npub", Xt(e));
}
function Sf(e) {
  return pe.encodeFromBytes("nsec", e);
}
function kf(e) {
  const { prefix: t, bytes: n } = pe.decodeToBytes(e);
  if (t !== "nsec" || n.length !== 32)
    throw new Error("Not a valid nsec.");
  return n;
}
const Yr = 2e3;
function Oa(e) {
  if (typeof e != "string" || e.length > Yr || !e.startsWith("naddr1"))
    return null;
  let t;
  try {
    const a = pe.decode(e, Yr);
    if (a.prefix !== "naddr")
      return null;
    t = pe.fromWords(a.words);
  } catch {
    return null;
  }
  const n = new TextDecoder("utf-8", { fatal: !0 });
  let r, s, o;
  const i = [];
  try {
    for (let a = 0; a < t.length; ) {
      const c = t[a], u = t[a + 1];
      if (u === void 0 || a + 2 + u > t.length)
        return null;
      const l = t.slice(a + 2, a + 2 + u);
      c === 0 ? r = n.decode(l) : c === 1 ? i.push(n.decode(l)) : c === 2 && u === 32 ? s = Ae(l) : c === 3 && u === 4 && (o = (l[0] << 24 | l[1] << 16 | l[2] << 8 | l[3]) >>> 0), a += 2 + u;
    }
  } catch {
    return null;
  }
  return r !== void 0 && s !== void 0 && o !== void 0 ? { kind: o, pubkey: s, identifier: r, relays: i } : null;
}
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function La(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function Zr(e) {
  if (typeof e != "boolean")
    throw new TypeError(`boolean expected, not ${e}`);
}
function wn(e) {
  if (typeof e != "number")
    throw new TypeError("number expected, got " + typeof e);
  if (!Number.isSafeInteger(e) || e < 0)
    throw new RangeError("positive integer expected, got " + e);
}
function rt(e, t, n = "") {
  const r = La(e), s = e?.length, o = t !== void 0;
  if (!r || o && s !== t) {
    const i = n && `"${n}" `, a = o ? ` of length ${t}` : "", c = r ? `length=${s}` : `type=${typeof e}`, u = i + "expected Uint8Array" + a + ", got " + c;
    throw r ? new RangeError(u) : new TypeError(u);
  }
  return e;
}
function pt(e) {
  return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function Xr(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
const Jt = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, Ta = (e) => e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255, $a = (e) => {
  for (let t = 0; t < e.length; t++)
    e[t] = Ta(e[t]);
  return e;
}, $t = Jt ? (e) => e : $a;
function Ra(e, t) {
  return !e.byteLength || !t.byteLength ? !1 : e.buffer === t.buffer && // best we can do, may fail with an obscure Proxy
  e.byteOffset < t.byteOffset + t.byteLength && // a starts before b end
  t.byteOffset < e.byteOffset + e.byteLength;
}
function _f(e, t) {
  if (Ra(e, t) && e.byteOffset < t.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
function Ca(e, t) {
  if (t == null || typeof t != "object")
    throw new Error("options must be defined");
  return Object.assign(e, t);
}
const If = /* @__NO_SIDE_EFFECTS__ */ (e, t) => {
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
function Ma(e, t, n = !0) {
  if (t === void 0)
    return new Uint8Array(e);
  if (rt(t, void 0, "output"), t.length !== e)
    throw new Error('"output" expected Uint8Array of length ' + e + ", got: " + t.length);
  if (n && !ze(t))
    throw new Error("invalid output, must be aligned");
  return t;
}
function ze(e) {
  return e.byteOffset % 4 === 0;
}
function Jr(e) {
  return Uint8Array.from(rt(e));
}
const po = (e) => Uint8Array.from(e.split(""), (t) => t.charCodeAt(0)), Ua = $t(pt(po("expand 16-byte k"))), Da = $t(pt(po("expand 32-byte k")));
function $(e, t) {
  return e << t | e >>> 32 - t;
}
const ae = 64, Ha = 16, $n = 2 ** 32 - 1, Qr = /* @__PURE__ */ Uint32Array.of();
function Ka(e, t, n, r, s, o, i, a) {
  const c = s.length, u = new Uint8Array(ae), l = pt(u), d = Jt && ze(s) && ze(o), f = d ? pt(s) : Qr, h = d ? pt(o) : Qr;
  if (!Jt) {
    for (let p = 0; p < c; i++) {
      if (e(t, n, r, l, i, a), $t(l), i >= $n)
        throw new Error("arx: counter overflow");
      const w = Math.min(ae, c - p);
      for (let A = 0, E; A < w; A++)
        E = p + A, o[E] = s[E] ^ u[A];
      p += w;
    }
    return;
  }
  for (let p = 0; p < c; i++) {
    if (e(t, n, r, l, i, a), i >= $n)
      throw new Error("arx: counter overflow");
    const w = Math.min(ae, c - p);
    if (d && w === ae) {
      const A = p / 4;
      if (p % 4 !== 0)
        throw new Error("arx: invalid block position");
      for (let E = 0, L; E < Ha; E++)
        L = A + E, h[L] = f[L] ^ l[E];
      p += ae;
      continue;
    }
    for (let A = 0, E; A < w; A++)
      E = p + A, o[E] = s[E] ^ u[A];
    p += w;
  }
}
function Pa(e, t) {
  const { allowShortKeys: n, extendNonceFn: r, counterLength: s, counterRight: o, rounds: i } = Ca({ allowShortKeys: !1, counterLength: 8, counterRight: !1, rounds: 20 }, t);
  if (typeof e != "function")
    throw new Error("core must be a function");
  return wn(s), wn(i), Zr(o), Zr(n), (a, c, u, l, d = 0) => {
    rt(a, void 0, "key"), rt(c, void 0, "nonce"), rt(u, void 0, "data");
    const f = u.length;
    if (l = Ma(f, l, !1), wn(d), d < 0 || d >= $n)
      throw new Error("arx: counter overflow");
    const h = [];
    let p = a.length, w, A;
    if (p === 32)
      h.push(w = Jr(a)), A = Da;
    else if (p === 16 && n)
      w = new Uint8Array(32), w.set(a), w.set(a, 16), A = Ua, h.push(w);
    else
      throw rt(a, 32, "arx key"), new Error("invalid key size");
    (!Jt || !ze(c)) && h.push(c = Jr(c));
    let E = pt(w);
    if (r) {
      if (c.length !== 24)
        throw new Error("arx: extended nonce must be 24 bytes");
      const C = c.subarray(0, 16);
      if (Jt)
        r(A, E, pt(C), E);
      else {
        const K = $t(Uint32Array.from(A));
        r(K, E, pt(C), E), Xr(K), $t(E);
      }
      c = c.subarray(16);
    } else Jt || $t(E);
    const L = 16 - s;
    if (L !== c.length)
      throw new Error(`arx: nonce must be ${L} or 16 bytes`);
    if (L !== 12) {
      const C = new Uint8Array(12);
      C.set(c, o ? 0 : 12 - c.length), c = C, h.push(c);
    }
    const N = $t(pt(c));
    try {
      return Ka(e, A, E, N, u, l, d, i), l;
    } finally {
      Xr(...h);
    }
  };
}
function ja(e, t, n, r, s, o = 20) {
  let i = e[0], a = e[1], c = e[2], u = e[3], l = t[0], d = t[1], f = t[2], h = t[3], p = t[4], w = t[5], A = t[6], E = t[7], L = s, N = n[0], C = n[1], K = n[2], H = i, j = a, R = c, I = u, P = l, U = d, O = f, b = h, g = p, y = w, m = A, v = E, k = L, S = N, x = C, _ = K;
  for (let F = 0; F < o; F += 2)
    H = H + P | 0, k = $(k ^ H, 16), g = g + k | 0, P = $(P ^ g, 12), H = H + P | 0, k = $(k ^ H, 8), g = g + k | 0, P = $(P ^ g, 7), j = j + U | 0, S = $(S ^ j, 16), y = y + S | 0, U = $(U ^ y, 12), j = j + U | 0, S = $(S ^ j, 8), y = y + S | 0, U = $(U ^ y, 7), R = R + O | 0, x = $(x ^ R, 16), m = m + x | 0, O = $(O ^ m, 12), R = R + O | 0, x = $(x ^ R, 8), m = m + x | 0, O = $(O ^ m, 7), I = I + b | 0, _ = $(_ ^ I, 16), v = v + _ | 0, b = $(b ^ v, 12), I = I + b | 0, _ = $(_ ^ I, 8), v = v + _ | 0, b = $(b ^ v, 7), H = H + U | 0, _ = $(_ ^ H, 16), m = m + _ | 0, U = $(U ^ m, 12), H = H + U | 0, _ = $(_ ^ H, 8), m = m + _ | 0, U = $(U ^ m, 7), j = j + O | 0, k = $(k ^ j, 16), v = v + k | 0, O = $(O ^ v, 12), j = j + O | 0, k = $(k ^ j, 8), v = v + k | 0, O = $(O ^ v, 7), R = R + b | 0, S = $(S ^ R, 16), g = g + S | 0, b = $(b ^ g, 12), R = R + b | 0, S = $(S ^ R, 8), g = g + S | 0, b = $(b ^ g, 7), I = I + P | 0, x = $(x ^ I, 16), y = y + x | 0, P = $(P ^ y, 12), I = I + P | 0, x = $(x ^ I, 8), y = y + x | 0, P = $(P ^ y, 7);
  let B = 0;
  r[B++] = i + H | 0, r[B++] = a + j | 0, r[B++] = c + R | 0, r[B++] = u + I | 0, r[B++] = l + P | 0, r[B++] = d + U | 0, r[B++] = f + O | 0, r[B++] = h + b | 0, r[B++] = p + g | 0, r[B++] = w + y | 0, r[B++] = A + m | 0, r[B++] = E + v | 0, r[B++] = L + k | 0, r[B++] = N + S | 0, r[B++] = C + x | 0, r[B++] = K + _ | 0;
}
const yo = /* @__PURE__ */ Pa(ja, {
  counterRight: !1,
  counterLength: 4,
  allowShortKeys: !1
});
function Fa(e, t, n) {
  return en(e), n === void 0 && (n = new Uint8Array(e.outputLen)), ne(e, he(n), he(t));
}
const mn = /* @__PURE__ */ Uint8Array.from([0]), ts = /* @__PURE__ */ Uint8Array.of();
function za(e, t, n, r = 32) {
  en(e), $e(r);
  const s = e.outputLen;
  if (r > 255 * s)
    throw new Error("Length should be <= 255*HashLen");
  const o = Math.ceil(r / s);
  n === void 0 && (n = ts);
  const i = new Uint8Array(o * s), a = ne.create(e, t), c = a._cloneInto(), u = new Uint8Array(a.outputLen);
  for (let l = 0; l < o; l++)
    mn[0] = l + 1, c.update(l === 0 ? ts : u).update(n).update(mn).digestInto(u), i.set(u, s * l), a._cloneInto(c);
  return a.destroy(), c.destroy(), Mt(u, mn), i.slice(0, r);
}
function Va(e, t) {
  return Fa(yt, t, e);
}
function go(e, t, n) {
  const r = typeof t == "string" ? Nt(t) : t;
  return za(yt, e, r, n);
}
function Nf(e) {
  return yt(Nt(e));
}
function Wa(e, t) {
  return ne(yt, e, t);
}
const bo = 2, Rn = 1, wo = 65536, Ga = 4294967295, qa = 132, Ya = 99, Cn = 1024 * 1024;
function Bf(e, t) {
  const n = sn(new Uint8Array([2]), Xt(t)), s = me.getSharedSecret(e, n, !0).slice(1, 33);
  return Va(Nt("nip44-v2"), s);
}
function mo(e, t) {
  if (e.length !== 32)
    throw new Error("NIP-44 conversation key must be exactly 32 bytes.");
  if (t.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const n = go(e, t, 76);
  return {
    chachaKey: n.slice(0, 32),
    chachaNonce: n.slice(32, 44),
    hmacKey: n.slice(44, 76)
  };
}
function pr(e) {
  if (e <= 32)
    return 32;
  const t = 2 ** Math.floor(Math.log2(e - 1) + 1), n = t <= 256 ? 32 : t / 8;
  return n * (Math.floor((e - 1) / n) + 1);
}
const Ao = 39 + pr(Cn) + 32, Za = Math.ceil(Ao / 3) * 4;
function Xa(e) {
  if (e < wo) {
    const n = new Uint8Array(2);
    return new DataView(n.buffer).setUint16(0, e, !1), n;
  }
  const t = new Uint8Array(6);
  return new DataView(t.buffer).setUint32(2, e, !1), t;
}
function Ja(e) {
  const t = e.length;
  if (t < Rn || t > Cn)
    throw new Error(`NIP-44 plaintext length must be between ${Rn} and ${Cn} bytes on this platform.`);
  const n = Xa(t), r = pr(t), s = new Uint8Array(n.length + r);
  return s.set(n, 0), s.set(e, n.length), s;
}
function Qa(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0, !1);
  let r, s;
  if (n === 0) {
    if (r = t.getUint32(2, !1), s = 6, r < wo)
      throw new Error("NIP-44 payload has inconsistent padding.");
  } else
    r = n, s = 2;
  if (r < Rn || r > Ga || e.length !== s + pr(r))
    throw new Error("NIP-44 payload has inconsistent padding.");
  return e.slice(s, s + r);
}
function Eo(e, t, n) {
  return ne(yt, e, sn(t, n));
}
function tc(e, t) {
  return ec(e, t, bs(32));
}
function ec(e, t, n) {
  if (n.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const { chachaKey: r, chachaNonce: s, hmacKey: o } = mo(e, n), i = Ja(Nt(t)), a = yo(r, s, i), c = Eo(o, n, a);
  return ho.encode(sn(new Uint8Array([bo]), n, a, c));
}
function nc(e, t) {
  if (t.startsWith("#"))
    throw new Error("Unsupported NIP-44 non-base64 encoding.");
  if (t.length < qa || t.length > Za)
    throw new Error("NIP-44 payload size is outside this platform's supported range.");
  const n = ho.decode(t);
  if (n.length < Ya || n.length > Ao)
    throw new Error("NIP-44 decoded payload size is outside this platform's supported range.");
  if (n[0] !== bo)
    throw new Error(`Unsupported NIP-44 version: ${n[0]}`);
  const r = n.slice(1, 33);
  if (r.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const s = n.slice(n.length - 32), o = n.slice(33, n.length - 32), { chachaKey: i, chachaNonce: a, hmacKey: c } = mo(e, r), u = Eo(c, r, o);
  if (!ha(s, u))
    throw new Error("NIP-44 MAC verification failed: payload is corrupted, tampered, or uses the wrong key.");
  const l = yo(i, a, o);
  return da(Qa(l));
}
const Ve = /^[0-9a-f]{64}$/u, rc = "nswp:share", Mn = "client", Ct = { most: 4, whole: 1e4, least: 10, label: 32 };
function sc(e) {
  if (typeof e != "string") return "";
  const t = e.trim();
  if (!t || t.length > Ct.label) return "";
  for (const n of t) {
    const r = n.codePointAt(0);
    if (r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279) return "";
  }
  return t;
}
function oc(e, t) {
  const n = (o) => ({ ok: !1, why: o });
  if (!Array.isArray(e)) return n("not-a-share");
  const r = e.filter((o) => Array.isArray(o) && o[0] === rc);
  if (r.length === 0) return { ok: !0, shares: [] };
  if (typeof t != "string" || !Ve.test(t)) return n("no-seller");
  if (r.length > Ct.most) return n("too-many");
  const s = [];
  for (const o of r) {
    const [, i, a, c] = o;
    if (o.length < 3 || o.length > 4 || typeof i != "string" || i !== Mn && !Ve.test(i) || typeof a != "string" || !/^[1-9][0-9]{0,4}$/u.test(a) || Number(a) > Ct.whole) return n("not-a-share");
    const u = c === void 0 ? i === Mn ? "client" : i === t ? "seller" : "share" : sc(c);
    if (!u) return n("not-a-share");
    if (s.some((l) => l.to === i)) return n("twice");
    s.push({ to: i, parts: Number(a), label: u });
  }
  return s.some((o) => o.to === t) ? s.reduce((o, i) => o + i.parts, 0) !== Ct.whole ? n("not-whole") : { ok: !0, shares: s } : n("no-seller");
}
function Of(e, t, n, r = {}) {
  const s = (l) => ({ ok: !1, why: l }), o = r.charge ?? 0;
  if (typeof e != "number" || !Number.isSafeInteger(e) || e < 1 || !Number.isSafeInteger(e * Ct.whole) || !Number.isSafeInteger(o) || o < 0) return s("not-a-price");
  if (typeof n != "string" || !Ve.test(n) || t.length > 0 && !t.some((l) => l.to === n)) return s("no-seller");
  const i = typeof r.client == "string" && Ve.test(r.client) && r.client !== n ? r.client : null, a = /* @__PURE__ */ new Map();
  for (const l of t) {
    if (l.to === n) continue;
    const d = l.to === Mn ? i : l.to;
    if (!d) continue;
    const f = Math.floor(e * l.parts / Ct.whole), h = a.get(d);
    a.set(d, h ? { sats: h.sats + f, label: h.label } : { sats: f, label: l.label });
  }
  const c = [...a.values()].reduce((l, d) => l + d.sats, 0), u = [...a].map(([l, d]) => ({ to: l, sats: d.sats, label: d.label, seller: !1 }));
  return u.sort((l, d) => l.sats - d.sats || (l.to < d.to ? -1 : 1)), u.push({ to: n, sats: e - c - o, label: t.find((l) => l.to === n)?.label ?? "seller", seller: !0 }), u.some((l) => l.sats < Ct.least) ? s("too-small") : { ok: !0, parts: u };
}
const Un = /^[0-9a-f]{64}$/u, vo = 30078, xo = 30078, ic = "bitunlock:entitlement:v1:", So = "seller-unlock-service-v1", yr = [{ endpoint: "https://api.bitunlock.network", pubkey: "66be61cf5b8d286391f7b1a72ffa7c799ec2dc49eff0830c40df1cc964e6787d" }], ac = /^(?:localhost|127(?:\.[0-9]{1,3}){3}|10(?:\.[0-9]{1,3}){3}|192\.168(?:\.[0-9]{1,3}){2}|172\.(?:1[6-9]|2[0-9]|3[01])(?:\.[0-9]{1,3}){2})$/u;
function cc(e) {
  if (typeof e != "string" || e.length > 300) return null;
  const [t, n] = e.split("|");
  try {
    const r = new URL(t ?? "");
    return r.protocol !== "http:" && r.protocol !== "https:" || !ac.test(r.hostname) || r.origin !== t ? null : n && Un.test(n) ? { endpoint: r.origin, pubkey: n } : null;
  } catch {
    return null;
  }
}
function vt(e) {
  return typeof e == "string" && /^30078:[0-9a-f]{64}:[^:\r\n][^\r\n]{0,255}$/u.test(e) ? e : "";
}
const an = (e) => e.slice(6, 70), ko = 500, lc = (e) => e.nswp && e.priceSats < ko, st = (e, t) => {
  const n = e.tags.find((r) => r[0] === t);
  return typeof n?.[1] == "string" ? n[1] : "";
}, es = (e, t) => typeof e == "string" ? Array.from(e.normalize("NFC")).filter((n) => {
  const r = n.codePointAt(0);
  return r >= 32 && r !== 127 && !(r >= 8203 && r <= 8207) && !(r >= 8234 && r <= 8238) && !(r >= 8294 && r <= 8297);
}).join("").trim().slice(0, t) : "";
function fc(e, t, n = yr) {
  const r = vt(t), s = e;
  if (!r || !s || typeof s != "object" || !Array.isArray(s.tags) || !at(s) || s.kind !== vo || s.pubkey !== an(r) || `30078:${s.pubkey}:${st(s, "d")}` !== r || st(s, "status") !== "active" || st(s, "br:delivery") !== So) return null;
  const o = s.tags.find((l) => l[0] === "price"), i = o && o[2] === "SAT" && /^[1-9][0-9]{0,11}$/u.test(o[1] ?? "") ? Number(o[1]) : 0, a = n.find((l) => l.endpoint === st(s, "br:unlock-service") && l.pubkey === st(s, "br:unlock-service-pubkey"));
  if (!i || !a) return null;
  let c = {};
  try {
    const l = JSON.parse(s.content || "{}");
    l && typeof l == "object" && (c = l);
  } catch {
    c = {};
  }
  const u = st(s, "nswp:term");
  return {
    coordinate: r,
    seller: s.pubkey,
    title: es(st(s, "title") || c.title || c.name, 80) || es(st(s, "d"), 80),
    priceSats: i,
    service: { ...a },
    for: /^3730[0-9]:[0-9a-f]{64}:[^\s]{1,200}$/u.test(st(s, "nswp:for")) ? st(s, "nswp:for") : "",
    termSeconds: /^[1-9][0-9]{0,9}$/u.test(u) ? Number(u) : 0,
    nswp: s.tags.some((l) => typeof l[0] == "string" && l[0].startsWith("nswp:")),
    shared: s.tags.some((l) => l[0] === "nswp:share"),
    shares: ((l) => l.ok ? l.shares : null)(oc(s.tags, s.pubkey))
  };
}
function gr(e, t = yr) {
  const n = e;
  if (!n || typeof n != "object" || !Array.isArray(n.tags) || typeof n.content != "string" || n.content.length > 8e3 || n.kind !== xo || !t.some((f) => f.pubkey === n.pubkey) || !at(n)) return null;
  let r;
  try {
    r = JSON.parse(n.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.schemaVersion !== 1 || r.protocolVersion !== So || r.status !== "active") return null;
  const s = (f) => typeof f == "string" && f.length > 0 && f.length <= 200 ? f : "", o = vt(r.productCoordinate), [i, a, c, u] = [s(r.buyerPubkey), s(r.sellerPubkey), s(r.orderId), s(r.fulfillmentId)], l = typeof r.issuedAt == "number" && Number.isSafeInteger(r.issuedAt) && r.issuedAt > 0 ? r.issuedAt : 0;
  if (!o || !Un.test(i) || !Un.test(a) || a !== an(o) || !c || !u || !l || st(n, "d") !== ic + u) return null;
  let d = 0;
  if (r.accessPolicy !== "perpetual-v1") {
    const f = r.accessPolicy;
    if (!f || typeof f != "object" || f.kind !== "term-v1" || typeof f.expiresAt != "number" || !Number.isSafeInteger(f.expiresAt) || f.expiresAt <= l) return null;
    d = f.expiresAt;
  }
  return { event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((f) => [...f]), content: n.content, sig: n.sig }, listing: o, seller: a, buyer: i, order: c, fulfillment: u, issuedAt: l, expiresAt: d, service: n.pubkey };
}
function _o(e, t) {
  return !!e && e.buyer === t.buyer && e.listing === t.listing && (e.expiresAt === 0 || t.now < e.expiresAt);
}
function Io(e, t) {
  const n = e.filter((r) => _o(r, t));
  return n.sort((r, s) => r.expiresAt === 0 ? -1 : s.expiresAt === 0 ? 1 : s.expiresAt - r.expiresAt), n[0] ?? null;
}
function uc(e, t, n) {
  return t.publishers.includes(an(e)) || !!n && n === t.site;
}
const Lf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LEAST_PRICE_SATS: ko,
  LISTING_KIND: vo,
  RECEIPT_KIND: xo,
  UNLOCK_SERVICES: yr,
  belongsTo: uc,
  bestReceipt: Io,
  cleanCoordinate: vt,
  localService: cc,
  readListing: fc,
  readReceipt: gr,
  receiptGood: _o,
  sellerOf: an,
  underFloor: lc
}, Symbol.toStringTag, { value: "Module" })), dc = me.CURVE.n;
function hc(e) {
  let t = 0n;
  for (const n of e)
    t = t << 8n | BigInt(n);
  return t;
}
function pc(e) {
  const t = new Uint8Array(32);
  let n = e;
  for (let r = 31; r >= 0; r--)
    t[r] = Number(n & 0xffn), n >>= 8n;
  return t;
}
function Tf(e, t) {
  const n = Nt(t);
  for (let r = 0; r <= 255; r++) {
    const s = sn(n, new Uint8Array([0, r])), o = go(e, s, 32), i = hc(o);
    if (i >= 1n && i < dc)
      return { scalar: pc(i), counter: r };
  }
  throw new Error("ScalarExpand: exhausted 256 counters without a valid scalar (should not happen in practice).");
}
var An, ns;
function yc() {
  return ns || (ns = 1, An = function e(t) {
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
  }), An;
}
var gc = yc();
const $f = /* @__PURE__ */ ii(gc), No = 37304, Dn = {
  /** The most a save may hold, in bytes of UTF-8. It has to fit in one note that any relay will take. */
  dataBytes: 32768,
  /** No more saves than this for one world in `perMs`, and in an hour. Counted apart from notes and passes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** A save handed over to be opened is not read past this many characters of content. */
  contentChars: 7e4
}, bc = /^[a-z0-9][a-z0-9-]{0,31}$/u, wc = /^[0-9a-f]{64}$/u, mc = "Something a world keeps for its visitor. Only they can read it.";
function Rt(e) {
  return typeof e == "string" && bc.test(e) ? e : "";
}
function br(e) {
  return typeof e == "string" && e.length <= Dn.dataBytes && Nt(e).length <= Dn.dataBytes;
}
function Bo(e, t, n) {
  const r = M(t), s = Rt(n);
  return !r || !s ? "" : Ae(Wa(e, Nt(`nswp-save
${r}
${s}`)));
}
function Rf(e) {
  const t = M(e.world), n = Rt(e.slot), r = Bo(e.conversationKey, t, n);
  if (!r || !br(e.data)) return null;
  const s = JSON.stringify({ v: 1, world: t, slot: n, data: e.data });
  return {
    kind: No,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", r],
      ["alt", mc]
    ],
    content: tc(e.conversationKey, s)
  };
}
function Cf(e, t) {
  const n = M(t.world);
  if (!n || !e || typeof e != "object" || !wc.test(t.pubkey)) return null;
  const r = e;
  if (r.kind !== No || r.pubkey !== t.pubkey || typeof r.content != "string" || r.content.length > Dn.contentChars || !Array.isArray(r.tags)) return null;
  let s;
  try {
    s = JSON.parse(nc(t.conversationKey, r.content));
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.v !== 1 || s.world !== n) return null;
  const o = Rt(s.slot);
  if (!o || !br(s.data)) return null;
  const i = r.tags.find((a) => Array.isArray(a) && a[0] === "d");
  return !i || i[1] !== Bo(t.conversationKey, n, o) ? null : { slot: o, data: s.data, at: typeof r.created_at == "number" && Number.isInteger(r.created_at) ? r.created_at : 0 };
}
const wr = 30078, Oo = "nswp", Dt = { read: 2e3, write: 500, ahead: 600, root: 4 }, Ac = /^[0-9a-f]{64}$/u, Ec = /^[0-9a-f]{128}$/u, vc = /^[a-z0-9][a-z0-9._-]{0,63}$/u, xc = /^([^:]*):governance:([^:]*):v([^:]*):([\s\S]*)$/u, Ht = (e) => typeof e == "string" && Ac.test(e);
function Ee(e) {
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
const Sc = (e, t) => `${Oo}:governance:${e}:v1:${t}`, Lo = (e) => {
  const t = e;
  return !!t && typeof t == "object" && Ht(t.id) && Ht(t.pubkey) && typeof t.sig == "string" && Ec.test(t.sig) && Number.isInteger(t.kind) && Number.isInteger(t.created_at) && typeof t.content == "string" && Array.isArray(t.tags) && t.tags.every((n) => Array.isArray(n) && n.every((r) => typeof r == "string"));
}, To = (e) => {
  const t = Array.isArray(e) ? e : [e];
  return t.length >= 1 && t.length <= Dt.root && t.every(Ht) ? [...new Set(t)] : null;
}, $o = (e) => {
  try {
    return at({ ...e, tags: e.tags.map((t) => [...t]) });
  } catch {
    return !1;
  }
};
function Hn(e, t = {}) {
  const n = (w) => ({ ok: !1, reason: w }), r = t.now ?? Math.floor(Date.now() / 1e3);
  if (!Lo(e)) return n("not_an_event");
  const s = e;
  if (s.kind !== wr) return n("wrong_kind");
  const o = s.tags.filter((w) => w[0] === "d"), i = o.length === 1 ? xc.exec(o[0][1] ?? "") : null;
  if (!i || !vc.test(i[1]) || !/^[0-9]+$/u.test(i[3])) return n("bad_d");
  const [, , a, c, u] = i;
  if (c !== "1") return n("unsupported_version");
  if (a !== "user-allow" && a !== "user-deny") return n("unsupported_scope");
  if (!Ee(u)) return n("bad_subject");
  const l = (w, A) => {
    const E = s.tags.filter((L) => L[0] === w);
    return E.length === 1 && E[0][1] === A;
  };
  if (!l("v", c) || !l("scope", a) || !l("subject", u)) return n("tag_mismatch");
  const d = t.root === void 0 ? [u.slice(u.indexOf(":") + 1, u.indexOf(":") + 65)] : To(t.root);
  if (!d || !d.includes(s.pubkey)) return n("wrong_signer");
  if (s.content !== "") return n("content_not_empty");
  const f = s.tags.filter((w) => w[0] === "p");
  if (f.length > Dt.read) return n("too_many_entries");
  if (s.created_at > r + Dt.ahead) return n("from_the_future");
  if (!$o(s)) return n("bad_signature");
  const h = [];
  let p = 0;
  for (const w of f)
    Ht(w[1]) ? h.includes(w[1]) || h.push(w[1]) : p++;
  return h.sort(), { ok: !0, scope: a, subject: u, signer: s.pubkey, entries: h, skipped: p };
}
function Mf(e, t) {
  const n = t.now ?? Math.floor(Date.now() / 1e3), r = `${t.namespace ?? Oo}:governance:${t.scope}:v1:${t.subject}`, s = t.root === void 0 ? Ee(t.subject) ? [t.subject.split(":")[1]] : null : To(t.root);
  if (!s) return { ok: !1, reason: "wrong_signer", futureDated: [] };
  const o = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of e) {
    if (!Lo(c) || c.kind !== wr || !s.includes(c.pubkey) || a.has(c.id)) continue;
    const u = c.tags.filter((l) => l[0] === "d");
    u.length !== 1 || u[0][1] !== r || !$o(c) || (a.add(c.id), c.created_at > n + Dt.ahead ? i.push(c.id) : o.push(c));
  }
  return o.length ? (o.sort((c, u) => u.created_at - c.created_at || (c.id < u.id ? -1 : 1)), { ...Hn(o[0], { root: s, now: n }), futureDated: i }) : { ok: !1, reason: "not_found", futureDated: i };
}
function Uf(e) {
  const t = [...new Set(e.people)].sort();
  if (!Ee(e.subject) || t.length > Dt.write || !t.every(Ht) || !Number.isSafeInteger(e.createdAt)) return null;
  const n = Number.isSafeInteger(e.notBefore) && e.notBefore + 1 > e.createdAt ? e.notBefore + 1 : e.createdAt;
  return { kind: wr, created_at: n, content: "", tags: [["d", Sc(e.scope, e.subject)], ["v", "1"], ["scope", e.scope], ["subject", e.subject], ...t.map((r) => ["p", r])] };
}
const Ro = ["allow", "unallow", "block", "unblock"], rs = (e) => e === "allow" || e === "unallow" ? "user-allow" : "user-deny";
function kc(e, t, n) {
  const r = e.includes(n);
  return t === "allow" || t === "block" ? r ? null : [...e, n].sort() : r ? e.filter((s) => s !== n) : null;
}
function Df(e, t, n) {
  const r = /^37300:([0-9a-f]{64}):([\s\S]{1,128})$/u.exec(n), s = e;
  if (!r || !s || typeof s != "object" || !s.publishers || !s.worlds || typeof s.publishers != "object" || typeof s.worlds != "object") return null;
  const [, o, i] = r, a = (f) => {
    const h = s.publishers[f]?.worlds;
    return Array.isArray(h) && h.includes(i);
  };
  if (!Object.prototype.hasOwnProperty.call(s.worlds, i) || !a(o)) return null;
  const c = s.worlds[i];
  let u = "";
  try {
    u = new URL(String(c.entry?.url)).origin;
  } catch {
    return null;
  }
  if (u !== t) return null;
  const l = Array.isArray(c.keepers) ? [...new Set(c.keepers.filter(Ht))] : [], d = l.length ? l.slice(0, Dt.root) : Object.keys(s.publishers).filter((f) => Ht(f) && a(f)).slice(0, Dt.root);
  return d.length ? { coordinate: n, keepers: d, d: i } : null;
}
function Hf(e, t) {
  const n = Hn(e, { root: [t.pubkey], now: t.now });
  if (!n.ok || n.subject !== t.world || n.scope !== rs(t.change) || n.skipped !== 0) return !1;
  const r = t.list === null ? [] : ((o) => o.ok && o.subject === t.world && o.scope === rs(t.change) ? o.entries : null)(Hn(t.list, { root: [t.pubkey], now: t.now }));
  if (!r) return !1;
  const s = kc(r, t.change, t.key);
  return !!s && JSON.stringify(s) === JSON.stringify(n.entries) && Math.abs(e.created_at - t.now) < 600;
}
const mr = 37301, Co = "default", _c = "Avatar preference", cn = ["color", "accent", "light", "build", "head", "face", "accessory", "body", "shoulders", "pattern", "finish", "eye", "chest"], Ic = {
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
}, Nc = /^#[0-9a-f]{6}$/u, ss = /^[0-9a-f]{64}$/u;
function Mo(e) {
  if (typeof e != "string" || e.length === 0 || new TextEncoder().encode(e).length > 32) return !1;
  const t = "\\p{Extended_Pictographic}(?:\\uFE0F|\\p{Emoji_Modifier})?";
  return new RegExp(
    `^(?:\\p{Regional_Indicator}{2}|[0-9#*]\\uFE0F?\\u20E3|\\u{1F3F4}[\\u{E0020}-\\u{E007E}]+\\u{E007F}|${t}(?:\\u200D${t})*)$`,
    "u"
  ).test(e);
}
function Uo(e, t) {
  return typeof t != "string" ? !1 : e === "color" || e === "accent" || e === "light" ? Nc.test(t) : (e === "eye" || e === "chest") && Mo(t) ? !0 : Ic[e].includes(t);
}
const os = { least: 0.85, most: 2.55 };
function is(e) {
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
function Do(e, t = !1) {
  if (!e || typeof e != "object") return null;
  const n = e, r = t ? as(n.url) : is(n.url);
  if (!r || n.format !== "vrm" && n.format !== "glb" || typeof n.sha256 != "string" || !ss.test(n.sha256)) return null;
  let s;
  if (n.height !== void 0) {
    if (typeof n.height != "number" || !Number.isFinite(n.height) || n.height < os.least || n.height > os.most || Math.round(n.height * 100) !== n.height * 100) return null;
    s = n.height;
  }
  let o;
  if (n.thumb !== void 0) {
    const i = n.thumb, a = i && (t ? as(i.url) : is(i.url));
    if (!i || !a || typeof i.sha256 != "string" || !ss.test(i.sha256)) return null;
    o = { url: a, sha256: i.sha256 };
  }
  return { url: r, format: n.format, sha256: n.sha256, ...s !== void 0 ? { height: s } : {}, ...o ? { thumb: o } : {} };
}
const as = (e) => {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return t.protocol === "https:" && !t.username && !t.password ? t.href : "";
  } catch {
    return "";
  }
};
function Kf(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) return { why: "parts" };
  const n = {};
  for (const s of cn) {
    const o = e[s];
    if (o !== void 0) {
      if (!Uo(s, o)) return { why: "parts" };
      n[s] = o;
    }
  }
  let r;
  if (t !== void 0) {
    const s = Do(t);
    if (!s) return { why: "model" };
    r = s;
  }
  return Object.keys(n).length === 0 && !r ? { why: "parts" } : { parts: n, ...r ? { model: r } : {} };
}
function Bc(e, t, n) {
  const r = [["d", Co]];
  for (const s of cn) e[s] !== void 0 && r.push(["simple", s, e[s]]);
  return t && (r.push(["model", t.url, t.format, t.sha256]), t.height !== void 0 && r.push(["height", t.height.toFixed(2)]), t.thumb && r.push(["thumb", t.thumb.url, t.thumb.sha256])), r.push(["alt", _c]), { kind: mr, created_at: Math.floor(n), tags: r, content: "" };
}
function Oc(e) {
  const t = e;
  if (!t || t.kind !== mr || !Array.isArray(t.tags)) return null;
  const n = t.tags;
  if (!n.some((a) => Array.isArray(a) && a[0] === "d" && a[1] === Co)) return null;
  const r = {};
  let s = {};
  for (const a of n)
    !Array.isArray(a) || typeof a[0] != "string" || (a[0] === "simple" && cn.includes(a[1]) && Uo(a[1], a[2]) && (r[a[1]] = a[2]), a[0] === "model" && (s = { ...s, url: a[1], format: a[2], sha256: a[3] }), a[0] === "height" && typeof a[1] == "string" && (s.heightText = a[1]), a[0] === "thumb" && (s.thumb = { url: a[1], sha256: a[2] }));
  const o = s.heightText !== void 0 ? Number(s.heightText) : void 0, i = s.url !== void 0 ? Do({ url: s.url, format: s.format, sha256: s.sha256, ...o !== void 0 ? { height: o } : {}, ...s.thumb ? { thumb: s.thumb } : {} }) : null;
  return { parts: r, ...i ? { model: i } : {} };
}
function Lc(e) {
  if (e.kind !== mr || e.content !== "") return !1;
  const t = Oc(e);
  return t ? JSON.stringify(Bc(t.parts, t.model, e.created_at).tags) === JSON.stringify(e.tags) : !1;
}
const cs = {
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
function Pf(e, t) {
  const n = [];
  e === null && n.push("Your look as it is now couldn't be read, so the whole new look is shown.");
  let r = 0;
  for (const o of cn) {
    const i = t.parts[o];
    if (i === void 0) continue;
    const a = e?.parts[o];
    if (a === i) {
      r += 1;
      continue;
    }
    const c = (u) => Mo(u) ? `${u} (${[...u].map((l) => `U+${l.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join(" ")})` : u;
    n.push(a !== void 0 ? `${cs[o]}: ${c(a)} → ${c(i)}` : `${cs[o]}: ${c(i)}`);
  }
  if (r && n.push(`${r} ${r === 1 ? "part stays" : "parts stay"} as ${r === 1 ? "it is" : "they are"}.`), t.model) {
    const o = t.model;
    n.push(`Wear a 3D model (${o.format.toUpperCase()}) in worlds that draw them, kept at ${new URL(o.url).hostname}${o.height !== void 0 ? `, ${o.height.toFixed(2)} m tall` : ""}.`), n.push("Each person who sees you fetches it only from file hosts on their own list. This page fetches nothing of it.");
  }
  const s = e !== null && Object.keys(e.parts).length === 0 && !e.model;
  return { lines: n, first: s };
}
const jf = {
  title: "Change how you look in every world?",
  yes: "Use this look everywhere",
  no: "Not now",
  first: "Your look will be the same in every world that draws people, so anyone there can tell it's you. You can still go plain for any trip.",
  inVr: "Change your look on BitLogin's page."
}, Ff = ["https://portal.bitblocks.network"], zf = ["https://bitportal.network", "https://www.bitportal.network"], Vf = "https://*.bitblocks.network", Wf = "https://*.bitportal.network";
function ls(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 4e3 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const Kn = 3, Gf = { burst: 6, perMs: 6e4, hourly: 60 }, Be = {
  /** A list handed over to be changed is not read past this many tags, or this much content. */
  tags: 2e4,
  contentChars: 1e5,
  tagItems: 16,
  tagChars: 1e3
}, Tc = ["follows", "messages", "items"];
function le(e) {
  return Array.isArray(e) ? Tc.filter((t) => e.includes(t)) : [];
}
const $c = ["nswp:world", "bitlogin:site"], Rc = /^[0-9a-f]{64}$/u;
function fs(e, t) {
  if (e && (e.kind !== Kn || !Array.isArray(e.tags)) || !e && !t.fromNothing) return null;
  const n = typeof t.add == "string" ? t.add.toLowerCase() : "", r = typeof t.remove == "string" ? t.remove.toLowerCase() : "";
  if (n === "" == (r === "")) return null;
  const s = n || r;
  if (!Rc.test(s) || n && (e?.pubkey ?? t.pubkey) === n) return null;
  const o = e ? e.tags.filter((l) => Array.isArray(l) && l.every((d) => typeof d == "string") && !$c.includes(l[0] ?? "")) : [], i = (l) => l[0] === "p" && typeof l[1] == "string" && l[1].toLowerCase() === s, a = o.some(i);
  if (n ? a : !a) return null;
  const c = n ? [...o.map((l) => [...l]), ["p", n]] : o.filter((l) => !i(l)).map((l) => [...l]), u = Math.max(Math.floor(t.nowSeconds), e ? e.created_at + 1 : 0);
  return { kind: Kn, created_at: u, tags: c, content: typeof e?.content == "string" ? e.content : "" };
}
function Cc(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== Kn || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > Be.tags || typeof n.content != "string" || n.content.length > Be.contentChars) return null;
  for (const r of n.tags)
    if (!Array.isArray(r) || r.length > Be.tagItems || !r.every((s) => typeof s == "string" && s.length <= Be.tagChars)) return null;
  return at(e) ? e : null;
}
function qf(e) {
  const t = { add: e.add, remove: e.remove, nowSeconds: e.nowSeconds, pubkey: e.pubkey };
  if (e.list === null || e.list === void 0) return e.seen ? null : fs(null, { ...t, fromNothing: !0 });
  const n = Cc(e.list, e.pubkey);
  return !n || e.seen && n.created_at < e.seen ? null : fs(n, t);
}
function Yf(e, t) {
  return e === null ? t.answered > 0 && t.newestAt === 0 : e.created_at >= t.newestAt;
}
const Ho = 37308, Ko = "bag", Pn = 37303, Mc = "A bag: the items this person has", xt = {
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
}, Zf = { burst: 3, perMs: 6e4, hourly: 20 }, us = 20, Xf = { burst: 6, perMs: 6e4, hourly: 60 }, Uc = ["nswp:world", "bitlogin:site"], Dc = /^[0-9a-f]{64}$/u, Hc = /^[a-z0-9][a-z0-9-]{0,63}$/u;
function kt(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const [t, n, ...r] = e.split(":"), s = r.join(":");
  return t === String(Pn) && Dc.test(n ?? "") && Hc.test(s) ? `${Pn}:${n}:${s}` : "";
}
function Kc(e) {
  if (!e || !Array.isArray(e.tags)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e.tags) {
    if (!Array.isArray(n) || n[0] !== "a") continue;
    const r = kt(n[1]);
    r && t.size < xt.items && t.add(r);
  }
  return [...t];
}
function Pc(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== Ho || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > xt.tags) return null;
  for (const s of n.tags)
    if (!Array.isArray(s) || s.length > xt.tagItems || !s.every((o) => typeof o == "string" && o.length <= xt.tagChars)) return null;
  const r = n.tags.filter((s) => s[0] === "d");
  return r.length !== 1 || r[0][1] !== Ko ? null : at(e) ? e : null;
}
function Jf(e, t) {
  let n = null;
  for (const r of e) {
    const s = Pc(r, t);
    s && (!n || s.created_at > n.created_at || s.created_at === n.created_at && s.id < n.id) && (n = s);
  }
  return n;
}
function Qf(e, t) {
  const n = e.filter((o) => o.responded);
  if (n.length < Math.min(2, e.length) || n.length === 0) return !1;
  const r = new Set(t);
  return e.filter((o) => r.has(o.relayUrl)).length === 0 || n.some((o) => r.has(o.relayUrl));
}
function tu(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e.items_offered : null;
  if (!Array.isArray(t)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const r of t.slice(0, xt.offered)) {
    const s = Oa(r), o = kt(s ? `${s.kind}:${s.pubkey}:${s.identifier}` : r);
    !o || n.has(o) || n.set(o, { item: o, relays: (s?.relays ?? []).filter((i) => i.length <= xt.hintChars).slice(0, xt.hints) });
  }
  return [...n.values()];
}
function jc(e, t) {
  const n = kt(t);
  if (!n || !at(e)) return null;
  const [, r, s] = n.split(":");
  if (e.kind !== Pn || e.pubkey !== r) return null;
  const o = e.tags.filter((i) => i[0] === "d");
  return o.length === 1 && o[0][1] === s ? e : null;
}
function eu(e, t) {
  let n = null;
  for (const r of e) {
    const s = jc(r, t);
    s && (!n || s.created_at > n.created_at) && (n = s);
  }
  return n;
}
function nu(e) {
  return e.tags.some((t) => t[0] === "guests" && t[1] === "no");
}
function ru(e, t, n) {
  const r = kt(t);
  if (!r) return null;
  const s = e ? e.tags.filter((o) => !Uc.includes(o[0] ?? "") && o[0] !== "d" && o[0] !== "alt").map((o) => [...o]) : [];
  return s.some((o) => o[0] === "a" && kt(o[1]) === r) ? { had: !0 } : Kc({ tags: s }).length >= xt.items ? { full: !0 } : {
    next: {
      kind: Ho,
      created_at: Math.max(Math.floor(n), e ? e.created_at + 1 : 0),
      tags: [["d", Ko], ...s, ["a", r], ["alt", Mc]],
      content: ""
    }
  };
}
function su(e, t) {
  const n = (Array.isArray(e) ? e : []).filter((r) => typeof r == "number" && Number.isFinite(r) && r > t - 864e5 && r <= t).slice(-us);
  return { times: n, ok: n.length < us };
}
const We = (e) => typeof e == "string" && e.includes("*") ? _t(e) : M(e), Ar = 30078, Po = "bitlogin:taken-back:v1", Fc = 10002, tt = {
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
}, ou = { allBefore: 0, sites: [] }, jo = /^[0-9a-f]{32}$/u, Et = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
function zc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.v !== 1 || !Array.isArray(t.sites)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const o of t.sites.slice(0, tt.sites * 2)) {
    if (!o || typeof o != "object") continue;
    const i = o, a = We(i.site), c = Et(i.before);
    !a || a !== i.site || !c || n.set(a, Math.max(n.get(a) ?? 0, c));
  }
  const r = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.devices) ? t.devices.slice(0, tt.sites * 2) : []) {
    const i = o ?? {}, a = Et(i.before);
    typeof i.device != "string" || !jo.test(i.device) || !a || r.set(i.device, Math.max(r.get(i.device) ?? 0, a));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.vr) ? t.vr.slice(0, tt.sites * 2) : []) {
    const i = o ?? {}, a = We(i.site), c = Et(i.before);
    !a || a !== i.site || !c || s.set(a, Math.max(s.get(a) ?? 0, c));
  }
  return { allBefore: Et(t.all_before), sites: [...n].map(([o, i]) => ({ site: o, before: i })), ...r.size ? { devices: [...r].map(([o, i]) => ({ device: o, before: i })) } : {}, ...s.size ? { vr: [...s].map(([o, i]) => ({ site: o, before: i })) } : {} };
}
const iu = (e) => JSON.stringify({ v: 1, all_before: e.allBefore, sites: e.sites, ...e.devices?.length ? { devices: e.devices } : {}, ...e.vr?.length ? { vr: e.vr } : {} });
function Oe(e, t, n) {
  const r = Math.max(e.allBefore, t.allBefore), s = (p, w) => {
    const A = /* @__PURE__ */ new Map();
    for (const E of w) A.set(E[p], Math.max(A.get(E[p]) ?? 0, E.before));
    return [...A].map(([E, L]) => ({ [p]: E, before: L })).sort((E, L) => L.before - E.before);
  }, o = s("site", [...e.sites, ...t.sites]).filter((p) => p.before > r), i = s("device", [...e.devices ?? [], ...t.devices ?? []]).filter((p) => p.before > r && p.before + tt.entrySec > n), a = s("site", [...e.vr ?? [], ...t.vr ?? []]).filter((p) => p.before > r), c = tt.sites, u = [...o.slice(c), ...i.slice(c), ...a.slice(c)].map((p) => p.before), l = Math.max(r, ...u), d = o.slice(0, c).filter((p) => p.before > l), f = i.slice(0, c).filter((p) => p.before > l), h = a.slice(0, c).filter((p) => p.before > l);
  return { allBefore: l, sites: d, ...f.length ? { devices: f } : {}, ...h.length ? { vr: h } : {} };
}
function au(e, t, n) {
  const r = Math.floor(n);
  if ("site" in t && t.vr === !0) {
    const o = We(t.site);
    return o ? Oe(e, { allBefore: 0, sites: [], vr: [{ site: o, before: r }] }, r) : e;
  }
  if ("all" in t) return Oe(e, { allBefore: r, sites: [] }, r);
  if ("device" in t) return jo.test(t.device) ? Oe(e, { allBefore: 0, sites: [], devices: [{ device: t.device, before: r }] }, r) : e;
  const s = We(t.site);
  return s ? Oe(e, { allBefore: 0, sites: [{ site: s, before: r }] }, r) : e;
}
function cu(e, t, n) {
  const r = _t(t);
  return (e.vr ?? []).some((s) => s.before >= n && (s.site === t || (r ? Ge(s.site, r) : !!_t(s.site) && Ge(t, s.site))));
}
function Vc(e, t, n, r) {
  if (e.allBefore >= n || r && (e.devices ?? []).some((o) => o.device === r && o.before >= n)) return !0;
  const s = _t(t);
  return e.sites.some(
    (o) => o.before >= n && (o.site === t || (s ? Ge(o.site, s) : !!_t(o.site) && Ge(t, o.site)))
  );
}
function lu(e, t, n) {
  let r = null;
  for (const s of e)
    !at(s) || s.kind !== Ar || s.pubkey !== t || s.tags.some((o) => o[0] === "d" && o[1] === Po) && (s.created_at > n + tt.skewSec || (!r || s.created_at > r.created_at) && (r = s));
  return r;
}
function Er(e) {
  const t = e.toLowerCase().replace(/\.$/u, "");
  if (!t.includes(".") || t.startsWith("[") || t.includes(":") || /^[0-9.]+$/u.test(t) || /^0x/u.test(t)) return !1;
  const n = t.split(".");
  return !n.every((r) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/u.test(r)) || /^[0-9]+$/u.test(n[n.length - 1]) ? !1 : !["localhost", "local", "internal", "lan", "home", "intranet", "private", "corp", "test", "invalid", "onion"].includes(n[n.length - 1]);
}
function Wc(e, t = tt.relays) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const r of e) {
    if (typeof r != "string" || r.length > 200 || !xa(r)) continue;
    let s;
    try {
      s = new URL(r);
    } catch {
      continue;
    }
    if (s.protocol !== "wss:" || s.search || !Er(s.hostname)) continue;
    const o = `${s.protocol}//${s.host}${s.pathname === "/" ? "" : s.pathname}`;
    if (n.includes(o) || n.push(o), n.length >= t) break;
  }
  return n;
}
function fu(e, t, n = tt.relays) {
  let r = null;
  for (const s of e)
    !at(s) || s.kind !== Fc || s.pubkey !== t || (!r || s.created_at > r.created_at) && (r = s);
  return r ? Wc(
    r.tags.filter((s) => s[0] === "r" && (s[2] === void 0 || s[2] === "write")).map((s) => s[1]),
    n
  ) : [];
}
function Gc(e) {
  return e.answered < Math.min(2, e.asked) || e.answered === 0 ? !1 : e.newestAt === null ? e.seenAt === 0 : e.readable && e.newestAt >= e.seenAt;
}
const uu = (e) => `bitlogin:take-back-round:v1:${e}`;
function du(e, t) {
  if (typeof e != "string" || e.length > 2e5) return null;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return null;
  }
  return !n || typeof n.at != "number" || !Number.isFinite(n.at) || n.at > t + 5 || t - n.at >= tt.checkEverySec ? null : n.pending === !0 ? { at: n.at, pending: !0, asked: 0, answered: 0, records: [], lists: [] } : typeof n.asked != "number" || typeof n.answered != "number" || !Array.isArray(n.records) || !Array.isArray(n.lists) ? null : { at: n.at, asked: n.asked, answered: n.answered, records: n.records.slice(0, 24), lists: n.lists.slice(0, 24) };
}
function qc(e, t, n) {
  const r = Math.max(n, 0);
  return r && e - r < tt.checkEverySec ? "fresh" : e - Math.max(r, t) >= tt.staleSec ? "overdue" : "due";
}
function hu(e, t) {
  return { kinds: [Ar], authors: [e], "#d": [Po], since: Math.floor(t) };
}
const pu = (e) => `bitlogin:widget-take-back:v1:${e}`, yu = 1;
function gu(e) {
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
const bu = (e) => JSON.stringify(e), wu = (e) => `bitlogin:take-back-seen:v1:${e}`;
function mu(e) {
  if (typeof e != "string") return null;
  try {
    return zc(JSON.parse(e));
  } catch {
    return null;
  }
}
function Au(e, t) {
  return t.checkedAt > e + tt.skewSec || t.at > e + tt.skewSec ? "due" : qc(e, t.at, t.checkedAt);
}
function Eu(e) {
  return e.known && Vc(e.known, e.site, e.check.at) ? { state: "ended" } : Gc({ asked: e.round.asked, answered: e.round.answered, seenAt: e.check.seenAt, newestAt: e.newestAt, readable: e.readable }) ? { state: "ok", check: { ...e.check, checkedAt: e.round.at, seenAt: Math.max(e.check.seenAt, e.readable && e.newestAt !== null ? e.newestAt : 0) } } : e.due === "overdue" ? { state: "stale" } : { state: "ok" };
}
function vu(e) {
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
  const o = M(s);
  if (!o) return { refused: "That isn't an address. Type it as your browser shows it, such as app.example.com." };
  const i = new URL(o).hostname;
  return !i.includes(".") && i !== "localhost" && !i.startsWith("[") ? { refused: "That isn't a full address. Type it as your browser shows it, such as app.example.com." } : { site: o };
}
const xu = "bitlogin:signed-in-at:v1", Fo = 200, Su = { apps: [] };
function ku(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.v !== 1 || !Array.isArray(t.apps)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const r of t.apps.slice(0, Fo * 2)) {
    const s = r ?? {}, o = M(s.site), i = Et(s.at);
    !o || o !== s.site || !i || n.set(o, Math.min(n.get(o) ?? i, i));
  }
  return { apps: [...n].map(([r, s]) => ({ site: r, at: s })) };
}
const _u = (e) => JSON.stringify({ v: 1, apps: e.apps });
function Iu(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const { site: s, at: o } of [...e.apps, ...t.apps]) n.set(s, Math.min(n.get(s) ?? o, o));
  return { apps: [...n].map(([s, o]) => ({ site: s, at: o })).sort((s, o) => o.at - s.at || (s.site < o.site ? -1 : 1)).slice(0, Fo) };
}
const Nu = (e, t) => !!M(t) && !e.apps.some((n) => n.site === t);
function Bu(e, t, n, r) {
  let s = null;
  for (const o of e)
    !at(o) || o.kind !== Ar || o.pubkey !== t || o.tags.some((i) => i[0] === "d" && i[1] === n) && (o.created_at > r + tt.skewSec || (!s || o.created_at > s.created_at) && (s = o));
  return s;
}
const jn = "https://*.", Yc = [
  "bitblocks.network",
  // BitPortal's worlds' new home (the owner, 2026-12-04/05): <world>.bitportal.network, run by the same owner.
  "bitportal.network"
];
function _t(e) {
  if (typeof e != "string" || e.length > 260 || !e.startsWith(jn)) return "";
  const t = e.slice(jn.length);
  return t !== t.toLowerCase() || t.endsWith(".") || !Er(t) ? "" : e;
}
const vr = (e) => _t(e) ? e.slice(jn.length) : "";
function Ge(e, t) {
  const n = vr(t);
  if (!n || typeof e != "string") return !1;
  try {
    const r = new URL(e);
    return r.protocol !== "https:" || r.port || r.origin !== e || !Er(r.hostname) ? !1 : r.hostname === n || r.hostname.endsWith(`.${n}`);
  } catch {
    return !1;
  }
}
const Ou = (e) => Yc.includes(vr(e)), Zc = ["bitblocks.network", "bitportal.network"], Lu = (e) => typeof e == "string" && Zc.includes(vr(e)), Fn = 14, zo = 13, Xc = 1059, Jc = 10050, qe = {
  /** The most characters in one message. */
  chars: 2e3,
  /** No more than this many relays are put in a list of where messages reach someone. */
  relays: 4,
  /** A wrap handed over to be opened is not read past this many characters of content. */
  wrapChars: 6e4
}, Tu = { burst: 10, perMs: 6e4, hourly: 200 }, $u = { burst: 600, perMs: 6e4, hourly: 12e3 }, Ru = { burst: 3, perMs: 6e4, hourly: 12 }, Ye = /^[0-9a-f]{64}$/u, Qc = [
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
function Ze(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, qe.chars * 8).normalize("NFC")) {
    const r = n.codePointAt(0);
    t += Qc.some(([s, o]) => r >= s && r <= o) ? " " : n;
  }
  return t = t.replace(/[^\S\n]+/gu, " ").replace(/ ?\n ?/gu, `
`).replace(/\n{3,}/gu, `

`).trim(), [...t].slice(0, qe.chars).join("").trim();
}
function tl(e) {
  const t = Ze(e.text);
  if (!Ye.test(e.from) || typeof e.to != "string" || !Ye.test(e.to) || e.from === e.to || !t) return null;
  const n = { kind: Fn, pubkey: e.from, created_at: Math.floor(e.nowSeconds), tags: [["p", e.to]], content: t };
  return { ...n, id: on(n) };
}
function Cu(e, t) {
  const n = e.getPublicKey(), r = tl({ from: n, to: t.to, text: t.text, nowSeconds: t.nowSeconds });
  if (!r) return null;
  const s = JSON.stringify(r), o = (i) => e.signEvent({ kind: zo, created_at: Math.floor(t.nowSeconds), tags: [], content: e.nip44Encrypt(i, s) });
  return { message: r, seals: [o(r.tags[0][1]), o(n)] };
}
function el(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  return !at(t) || t.kind !== zo || t.tags.length !== 0 ? null : t;
}
function nl(e, t, n) {
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.kind !== Fn || r.pubkey !== t || typeof r.pubkey != "string" || !Ye.test(r.pubkey) || typeof r.content != "string" || typeof r.created_at != "number" || !Number.isInteger(r.created_at) || !Array.isArray(r.tags) || !r.tags.every((a) => Array.isArray(a) && a.every((c) => typeof c == "string"))) return null;
  const s = [...new Set(r.tags.filter((a) => a[0] === "p" && typeof a[1] == "string" && Ye.test(a[1])).map((a) => a[1]))], o = Ze(r.content);
  return s.length === 0 || !o || r.pubkey !== n && !s.includes(n) ? null : { id: on({ kind: Fn, pubkey: r.pubkey, created_at: r.created_at, tags: r.tags, content: r.content }), from: r.pubkey, to: s, text: o, at: r.created_at };
}
function Mu(e, t) {
  const n = e.getPublicKey();
  if (!t || typeof t != "object") return null;
  const r = t;
  if (r.kind !== Xc || typeof r.content != "string" || r.content.length > qe.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20 || !at(t) || !t.tags.some((s) => s[0] === "p" && s[1] === n)) return null;
  try {
    const s = el(e.nip44Decrypt(t.pubkey, t.content));
    return s ? nl(e.nip44Decrypt(s.pubkey, s.content), s.pubkey, n) : null;
  } catch {
    return null;
  }
}
function rl(e) {
  if (typeof e != "string" || e.length > 200) return "";
  try {
    const t = new URL(e.trim()), n = t.hostname;
    return t.protocol !== "wss:" || t.username || t.password || !n.includes(".") || n.startsWith("[") || /^[0-9.]+$/u.test(n) || /\.(local|localhost|internal|lan|home)$/iu.test(n) ? "" : (t.hash = "", t.href.replace(/\/$/u, ""));
  } catch {
    return "";
  }
}
function Uu(e, t) {
  if (!Array.isArray(e) || e.length > 8) return null;
  const n = [...new Set(e.map(rl).filter(Boolean))].slice(0, qe.relays);
  return n.length === 0 ? null : { kind: Jc, created_at: Math.floor(t), tags: n.map((r) => ["relay", r]), content: "" };
}
const sl = 37306, ds = 37300, zn = {
  /** No more scores than this for one world in `perMs`, and in an hour. Counted apart from notes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The most a score may be. */
  most: 9007199254740991,
  /** The longest a board's title may be, in characters. */
  title: 60
}, ol = /^[a-z0-9][a-z0-9-]{0,31}$/u, il = /^(\d+):([0-9a-f]{64}):(.*)$/su;
function qt(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const t = il.exec(e);
  return t && Number(t[1]) === ds && t[3] !== "" ? `${ds}:${t[2]}:${t[3]}` : "";
}
function Vn(e) {
  return typeof e == "string" && ol.test(e) ? e : "";
}
function Wn(e) {
  const t = typeof e == "string" && /^\d{1,16}$/u.test(e) ? Number(e) : e;
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= zn.most ? t : null;
}
function Gn(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, zn.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, zn.title).join("").trim();
}
function al(e, t) {
  if (e !== "time") return String(t).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
  const n = Math.round(t / 100), r = Math.floor(n / 600), s = n % 600 / 10;
  return r ? `${r} min ${s.toFixed(1)} s` : `${s.toFixed(1)} s`;
}
function Du(e) {
  const t = M(e.origin), n = qt(e.world), r = Vn(e.board), s = Wn(e.score);
  if (!t || !n || !r || s === null) return null;
  const o = Gn(e.title), i = e.format === "time" ? "time" : "number";
  return {
    kind: sl,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["board", r, ...o ? [o] : []],
      ["score", String(s), ...i === "time" ? ["time"] : []],
      ["alt", `A score in a world: ${o ? `${o}: ` : ""}${al(i, s)}`],
      [Xe, t]
    ],
    content: ""
  };
}
const cl = 37307, hs = {
  /** No more than this many for one world in `perMs`, and in an hour. Counted apart from notes and scores. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The longest a title may be, in characters. */
  title: 60
}, ll = /^[a-z0-9][a-z0-9-]{0,31}$/u;
function qn(e) {
  return typeof e == "string" && ll.test(e) ? e : "";
}
function Yn(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, hs.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, hs.title).join("").trim();
}
function Hu(e) {
  const t = M(e.origin), n = qt(e.world), r = qn(e.id), s = Yn(e.title);
  return !t || !n || !r || !s ? null : {
    kind: cl,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["achievement", r],
      ["title", s],
      ["alt", `An achievement in a world: ${s}`],
      [Xe, t]
    ],
    content: ""
  };
}
const Vo = "nswp-signer", Wo = "nswp-handoff", ln = 1, fe = {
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
}, fl = [1, 7], ul = [4, 13, 14, 15, 1059, 1060, 13194, 22242, 23194, 23195, 24133, 27235, 27300, 27301, 30078], dl = [0, 5, 10002], Ku = { burst: 2, perMs: 6e4, hourly: 10 }, Pu = 5 * 6e4;
function xr(e) {
  return typeof e != "number" || !Number.isInteger(e) || e < 0 || e > 65535 || ul.includes(e) ? "never" : fl.includes(e) ? "ordinary" : "careful";
}
const Xe = "nswp:world";
function M(e) {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin !== "null" ? t.origin : "";
  } catch {
    return "";
  }
}
function Zn(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, 400).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, 48).join("").trim();
}
function ju(e, t, n) {
  return Sr(e, t, n, (r) => xr(r) === "ordinary");
}
const hl = 27300;
function Fu(e) {
  return !e || e.sign.includes(hl);
}
const ps = 37308, pl = ["https://portal.bitblocks.network", "https://bitportal.network", "https://www.bitportal.network"];
function zu(e, t, n) {
  const r = e, s = pl.includes(t) && r?.kind === ps && Array.isArray(r.tags) && r.tags.some((o) => Array.isArray(o) && o[0] === "d") && r.tags.filter((o) => Array.isArray(o) && o[0] === "d").every((o) => o[1] === "bag" && o.length === 2);
  return Sr(e, t, n, (o) => xr(o) === "ordinary" || o === ps && s);
}
function yl(e, t, n) {
  return Sr(e, t, n, (r) => xr(r) === "careful" && dl.includes(r));
}
function Sr(e, t, n, r) {
  const s = M(t);
  if (!s || !e || typeof e != "object") return null;
  const o = e;
  if (!r(o.kind) || typeof o.content != "string" || [...o.content].length > fe.contentChars || !Array.isArray(o.tags) || o.tags.length > fe.tags) return null;
  const i = [];
  for (const a of o.tags) {
    if (!Array.isArray(a) || a.length === 0 || a.length > fe.tagItems || !a.every((c) => typeof c == "string" && c.length <= fe.tagChars)) return null;
    a[0] !== Xe && i.push([...a]);
  }
  return i.push([Xe, s]), { kind: o.kind, created_at: Math.floor(n), tags: i, content: o.content };
}
function Vu(e = fe, t = []) {
  let n = t.filter((r) => typeof r == "number" && Number.isFinite(r));
  return {
    times: () => [...n],
    take(r) {
      return n = n.filter((s) => r - s < 36e5), n.length >= e.hourly || n.filter((s) => r - s < e.perMs).length >= e.burst ? !1 : (n.push(r), !0);
    }
  };
}
const Go = /^[0-9a-z-]{1,40}$/iu, J = /^[0-9a-f]{64}$/u, Wu = (e) => ({ nswp: Vo, v: ln, ...e });
function Gu(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== Vo || t.v !== ln || typeof t.id != "string" || !Go.test(t.id)) return null;
  if (t.t === "state") return { t: "state", id: t.id };
  if (t.t === "carryReady") return { t: "carryReady", id: t.id };
  if (t.t === "carrySeal" && typeof t.to == "string" && /^[0-9a-f]{64}$/u.test(t.to)) return { t: "carrySeal", id: t.id, to: t.to };
  if (t.t === "carryOpen" && ls(t.sealed)) return { t: "carryOpen", id: t.id, sealed: ls(t.sealed) };
  if (t.t === "pair") return { t: "pair", id: t.id };
  if (t.t === "walletState" || t.t === "filesList" || t.t === "vrOff") return { t: t.t, id: t.id };
  if (t.t === "walletReceive" && it(t.sats)) return { t: "walletReceive", id: t.id, sats: it(t.sats), ...typeof t.mint == "string" && t.mint.length <= 300 ? { mint: t.mint } : {} };
  if (t.t === "walletClaim" && typeof t.quote == "string" && t.quote.length > 0 && t.quote.length <= 200) return { t: "walletClaim", id: t.id, quote: t.quote };
  if (t.t === "walletSend" && At(t.invoice)) return { t: "walletSend", id: t.id, invoice: At(t.invoice) };
  if (t.t === "walletToken" && it(t.sats)) return { t: "walletToken", id: t.id, sats: it(t.sats) };
  if (t.t === "walletTake" && typeof t.token == "string" && /^cashu[AB][A-Za-z0-9_\-=+/]{10,20000}$/u.test(t.token.trim())) return { t: "walletTake", id: t.id, token: t.token.trim() };
  if (t.t === "fileOpen" && typeof t.file == "string" && /^[A-Za-z0-9_-]{1,80}$/u.test(t.file)) return { t: "fileOpen", id: t.id, file: t.file };
  if (t.t === "fileSave") {
    const n = Je(t);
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
  if (t.t === "tip" && it(t.sats) && (t.to === void 0 || typeof t.to == "string" && J.test(t.to))) return { t: "tip", id: t.id, sats: it(t.sats), ...typeof t.to == "string" ? { to: t.to } : {} };
  if (t.t === "guests" && typeof t.world == "string" && t.world.startsWith("37300:") && Ee(t.world) && Ro.includes(t.change) && typeof t.key == "string" && J.test(t.key) && (t.list === null || t.list && typeof t.list == "object"))
    return { t: "guests", id: t.id, world: t.world, list: t.list, change: t.change, key: t.key, none: t.none === !0 };
  if (t.t === "have" && Array.isArray(t.listings)) {
    const n = t.listings.map(vt);
    return n.length === 0 || n.length > bl || n.some((r) => !r) ? null : { t: "have", id: t.id, listings: [...new Set(n)] };
  }
  if ((t.t === "buy" || t.t === "have") && vt(t.listing)) return { t: t.t, id: t.id, listing: vt(t.listing) };
  if (t.t === "file-pick") return { t: "file-pick", id: t.id };
  if (t.t === "file-save") {
    const n = Je(t);
    return n ? { t: "file-save", id: t.id, ...n, private: t.private !== !1 } : null;
  }
  if (t.t === "pass" && typeof t.session == "string" && J.test(t.session)) return { t: "pass", id: t.id, session: t.session };
  if (t.t === "save" && Rt(t.slot) && br(t.data)) return { t: "save", id: t.id, slot: Rt(t.slot), data: t.data };
  if (t.t === "find" && Rt(t.slot)) return { t: "find", id: t.id, slot: Rt(t.slot) };
  if (t.t === "open" && t.event && typeof t.event == "object") return { t: "open", id: t.id, event: t.event };
  if (t.t === "want" && t.permissions === void 0 && Array.isArray(t.more)) return { t: "wantMore", id: t.id, more: le(t.more) };
  if (t.t === "want" && t.permissions === void 0 && t.more === void 0 && t.family !== void 0) return { t: "wantFamily", id: t.id, family: _t(t.family), ...t.guest === !0 ? { guest: !0 } : {} };
  if (t.t === "bagAdd") return kt(t.item) ? { t: "bagAdd", id: t.id, item: kt(t.item), ...t.bag && typeof t.bag == "object" ? { bag: t.bag } : {} } : null;
  if (t.t === "follow" && (t.list === null || t.list && typeof t.list == "object")) {
    const n = typeof t.add == "string" && J.test(t.add), r = typeof t.remove == "string" && J.test(t.remove);
    return n === r ? null : { t: "follow", id: t.id, list: t.list, ...n ? { add: t.add } : { remove: t.remove } };
  }
  if (t.t === "score" && qt(t.world) && Vn(t.board) && Wn(t.score) !== null) return { t: "score", id: t.id, world: qt(t.world), board: Vn(t.board), score: Wn(t.score), ...Gn(t.title) ? { title: Gn(t.title) } : {}, ...t.format === "time" ? { format: "time" } : {} };
  if (t.t === "achieve" && qt(t.world) && qn(t.achievement) && Yn(t.title))
    return { t: "achieve", id: t.id, world: qt(t.world), achievement: qn(t.achievement), title: Yn(t.title) };
  if (t.t === "seal" && typeof t.to == "string" && J.test(t.to) && Ze(t.text)) return { t: "seal", id: t.id, to: t.to, text: Ze(t.text) };
  if (t.t === "unwrap" && t.event && typeof t.event == "object") return { t: "unwrap", id: t.id, event: t.event };
  if (t.t === "sessionsAuth" && typeof t.relay == "string" && t.relay.length <= 300 && typeof t.challenge == "string" && t.challenge.length >= 1 && t.challenge.length <= 256)
    return { t: "sessionsAuth", id: t.id, relay: t.relay, challenge: t.challenge };
  if (t.t === "sessionsSeal" && typeof t.to == "string" && J.test(t.to) && typeof t.text == "string" && t.text.trim() !== "" && t.text.length <= 64e3 && (t.replyTo === void 0 || typeof t.replyTo == "string" && J.test(t.replyTo)))
    return { t: "sessionsSeal", id: t.id, to: t.to, text: t.text, ...typeof t.replyTo == "string" ? { replyTo: t.replyTo } : {} };
  if (t.t === "sessionsOpen" && t.event && typeof t.event == "object") return { t: "sessionsOpen", id: t.id, event: t.event };
  if (t.t === "reach" && Array.isArray(t.relays) && t.relays.length <= 8 && t.relays.every((n) => typeof n == "string" && n.length <= 200)) return { t: "reach", id: t.id, relays: t.relays };
  if (t.t === "want") {
    const n = si(t.permissions);
    return n ? { t: "want", id: t.id, permissions: n } : null;
  }
  return (t.t === "encrypt" || t.t === "decrypt") && typeof t.peer == "string" && J.test(t.peer) && typeof t.text == "string" && t.text.length <= 2e5 ? { t: t.t, id: t.id, peer: t.peer, text: t.text, scheme: t.scheme === "nip04" ? "nip04" : "nip44" } : t.t === "read" && t.event && typeof t.event == "object" ? { t: "read", id: t.id, event: t.event } : null;
}
const gl = 2e4, qo = 200, bl = 100, wl = 25 * 1024 * 1024;
function Je(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = vn(t.name), r = t.bytes instanceof Uint8Array ? t.bytes : t.bytes instanceof ArrayBuffer ? new Uint8Array(t.bytes) : null;
  return !n || !r || r.length === 0 || r.length > wl ? null : { name: n, type: typeof t.type == "string" && /^[\x21-\x7e]{3,120}$/u.test(t.type) && t.type.includes("/") ? t.type.toLowerCase() : "application/octet-stream", bytes: r };
}
const Le = (e) => {
  try {
    const t = new URL(String(e));
    return typeof e == "string" && e.length <= 400 && (t.protocol === "https:" || t.protocol === "http:") ? t.href : "";
  } catch {
    return "";
  }
}, ml = (e) => typeof e == "string" && e.length <= 2e3 && /^nostr\+walletconnect:\/\/[0-9a-f]{64}\?[\x21-\x7e]+$/u.test(e) ? e : "";
function En(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.what === "wallet") return { what: "wallet" };
  if (n.what === "pick") return { what: "pick" };
  if (n.what === "save") {
    const s = Je(n);
    return s ? { what: "save", ...s, private: n.private !== !1 } : null;
  }
  if (n.what === "tip") {
    const s = n;
    return !it(s.sats) || s.to !== void 0 && !(typeof s.to == "string" && J.test(s.to)) ? null : { what: "tip", sats: it(s.sats), ...typeof s.to == "string" ? { to: s.to } : {} };
  }
  if (n.what === "guests") {
    const s = n;
    return typeof s.world != "string" || !s.world.startsWith("37300:") || !Ee(s.world) || !Ro.includes(s.change) || typeof s.key != "string" || !J.test(s.key) || s.list !== null && !(s.list && typeof s.list == "object") ? null : { what: "guests", world: s.world, list: s.list ?? null, change: s.change, key: s.key, none: s.none === !0 };
  }
  if (n.what === "buy") return vt(n.listing) ? { what: "buy", listing: vt(n.listing) } : null;
  if (n.what === "pay") return At(n.invoice) ? { what: "pay", invoice: At(n.invoice) } : null;
  if (n.what === "look") {
    const s = n.event;
    return s && typeof s == "object" && Array.isArray(s.tags) && typeof s.created_at == "number" && Lc(s) ? { what: "look", event: s } : null;
  }
  if (n.what !== "sign") return null;
  const r = yl(n.event, t, n.event?.created_at ?? 0);
  return r && JSON.stringify(r.tags) === JSON.stringify(n.event.tags) ? { what: "sign", event: r } : null;
}
const qu = (e) => ({ nswp: Wo, v: ln, ...e });
function Yu(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== Wo || t.v !== ln || typeof t.nonce != "string" || !Go.test(t.nonce)) return null;
  const n = (r) => typeof r == "string" && J.test(r);
  if (t.t === "hello") return { t: "hello", nonce: t.nonce };
  if (t.t === "frame" && M(t.world) && n(t.recipient)) {
    const r = t.wants === void 0 ? void 0 : si(t.wants);
    return r === null ? null : { t: "frame", nonce: t.nonce, world: M(t.world), recipient: t.recipient, ...t.guest === !0 ? { guest: !0 } : {}, ...t.vr === !0 ? { vr: !0 } : {}, ...r ? { wants: r } : {}, ...t.turnedDown === !0 ? { turnedDown: !0 } : {}, ...!r && le(t.more).length ? { more: le(t.more) } : {}, ...!r && le(t.has).length ? { has: le(t.has) } : {}, ...t.family === !0 ? { family: !0 } : {}, ...En(t.ask, M(t.world)) && n(t.pubkey) && !(r && En(t.ask, M(t.world)).what === "wallet") ? { ask: En(t.ask, M(t.world)), pubkey: t.pubkey } : {} };
  }
  if (t.t === "answer" && M(t.world)) {
    const r = t.wallet === void 0 ? "" : ml(t.wallet);
    if (t.wallet !== void 0 && !r) return null;
    const s = t.event && typeof t.event == "object" ? t.event : void 0, o = t.paid && typeof t.paid == "object" ? t.paid : null, i = o && At(o.invoice) ? { invoice: At(o.invoice), ...typeof o.preimage == "string" && J.test(o.preimage) ? { preimage: o.preimage } : {} } : null;
    if (t.paid !== void 0 && !i) return null;
    const a = t.saved && typeof t.saved == "object" ? t.saved : null, c = a && vn(a.name) && typeof a.size == "number" && Number.isSafeInteger(a.size) && a.size >= 0 ? { name: vn(a.name), size: a.size, private: a.private !== !1, ...a.private === !1 && Le(a.url) ? { url: Le(a.url) } : {} } : null;
    if (t.saved !== void 0 && !c) return null;
    const u = t.file === void 0 ? null : Je(t.file);
    if (t.file !== void 0 && !u) return null;
    const l = u ? { ...u, ...Le(t.file.url) ? { url: Le(t.file.url) } : {} } : null, d = t.tipped && typeof t.tipped == "object" ? t.tipped : null, f = d && it(d.sats) ? { sats: it(d.sats), ...typeof d.preimage == "string" && J.test(d.preimage) ? { preimage: d.preimage } : {} } : null;
    if (t.tipped !== void 0 && !f) return null;
    const h = t.bought && typeof t.bought == "object" ? t.bought : null, p = h && h.receipt && typeof h.receipt == "object" ? { receipt: h.receipt, ...typeof h.delivery == "string" && h.delivery.length > 0 && h.delivery.length <= gl ? { delivery: h.delivery } : {} } : null;
    if (t.bought !== void 0 && !p) return null;
    const w = t.listed && typeof t.listed == "object" ? t.listed : void 0;
    return t.listed !== void 0 && !w || [s, r, i, c, l, f, p, w].filter(Boolean).length > 1 ? null : { t: "answer", nonce: t.nonce, world: M(t.world), ...s ? { event: s } : {}, ...w ? { listed: w } : {}, ...r ? { wallet: r } : {}, ...i ? { paid: i } : {}, ...c ? { saved: c } : {}, ...l ? { file: l } : {}, ...f ? { tipped: f } : {}, ...p ? { bought: p } : {} };
  }
  if (t.t === "held" && M(t.world) && Array.isArray(t.receipts) && t.receipts.length <= qo && t.receipts.every((r) => r && typeof r == "object"))
    return { t: "held", nonce: t.nonce, world: M(t.world), receipts: t.receipts };
  if (t.t === "grant" && M(t.world) && t.sealed && typeof t.sealed == "object") {
    const r = t.sealed;
    if (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 12e3) return null;
    const s = Zn(t.name);
    return { t: "grant", nonce: t.nonce, world: M(t.world), sealed: { senderPublicKey: r.senderPublicKey, payload: r.payload }, ...s ? { name: s } : {} };
  }
  if (t.t === "guestSeal" && M(t.world) && n(t.to)) return { t: "guestSeal", nonce: t.nonce, world: M(t.world), to: t.to };
  if (t.t === "guestSealed") {
    const r = t.sealed && typeof t.sealed == "object" ? t.sealed : null;
    return r && (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 4e3) ? null : { t: "guestSealed", nonce: t.nonce, sealed: r ? { senderPublicKey: r.senderPublicKey, payload: r.payload } : null };
  }
  return t.t === "done" && typeof t.ok == "boolean" ? { t: "done", nonce: t.nonce, ok: t.ok } : null;
}
function Zu(e, t, n) {
  const r = [];
  for (const s of e.slice(0, qo)) {
    const o = gr(s, n);
    o && o.buyer === t && r.push(o.event);
  }
  return r;
}
function Xu(e, t, n, r, s) {
  const o = e.map((a) => gr(a, r)).filter((a) => !!a), i = [];
  for (const a of new Set(t)) {
    const c = Io(o, { buyer: n, listing: a, now: s });
    c && i.push(c.event);
  }
  return i;
}
const Wt = { kinds: 64, prefixes: 8, origins: 8, peers: 8, prefixChars: 64 }, Kt = 30078, ye = 27235, Yo = 24242, kr = 22242, Zo = 13, Al = 37304, Xo = ["bitlogin", "nswp:governance:"];
function Jo(e) {
  return Xo.some((t) => e.startsWith(t));
}
const El = { leastChars: 8 };
function vl(e) {
  const t = typeof e == "string" ? /^30078:[0-9a-f]{64}:(.*)$/su.exec(e) : null;
  return !!t && Jo(t[1]);
}
function Qo(e) {
  return e.length < El.leastChars || !(e.endsWith("/") || e.endsWith(":")) ? !1 : !Xo.some((t) => e.startsWith(t) || t.startsWith(e));
}
const ti = [13194, 23194, 23195, 24133, 27301, 37304], St = {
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
}, xl = [1573, 7374, 7375, 7376, 9321, 9734, 9735, 10019, 13194, 17375, 23194, 23195, 37375], Ju = (e) => [...e.sign, ...e.read].some((t) => xl.includes(t)), ve = [27300, 27302, 27303], Sl = 27303;
function Qu(e) {
  return Object.hasOwn(St, e) ? St[e].name : null;
}
function Pt(e) {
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
const kl = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app", "https://login.bitportal.network"], td = (e) => typeof e == "string" && (kl.includes(e) || Pt(e)), _l = ["https://bitlogin-beta.vercel.app"], ed = (e) => typeof e == "string" && (_l.includes(e) || Pt(e)), Il = [], nd = (e) => typeof e == "string" && (Il.includes(e) || Pt(e));
function Nl(e, t) {
  return Object.hasOwn(St, e) ? St[e].reserved ?? [] : Pt(t) && Pt(e) ? ve : [];
}
const ei = () => {
  try {
    return globalThis.location?.origin ?? "";
  } catch {
    return "";
  }
}, _r = (e) => Nl(e, ei()), rd = (e) => !Object.hasOwn(St, e) && _r(e).length > 0;
function sd(e, t) {
  const n = _r(e);
  if (![...t.sign, ...t.read].every((s) => !ve.includes(s) || n.includes(s))) return !1;
  const r = ni(e);
  return t.appData.every((s) => !r.some((o) => s.startsWith(o) || o.startsWith(s)));
}
function ni(e) {
  if (Pt(ei()) && Pt(e)) return [];
  const t = Object.prototype.hasOwnProperty.call(St, e) ? St[e].name : null;
  return Object.entries(St).filter(([n, r]) => n !== e && r.name !== t).flatMap(([, n]) => n.names ?? []);
}
const ri = [0, 3, 5, 1e4, 10002, 10050, kr], Bl = [...ri, Yo, ...ve], Ol = [4, Zo, 1059], Ll = [ye, Yo, kr], ge = /^[0-9a-f]{64}$/u, Qe = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 65535, ce = (e) => [...new Set(e)];
function si(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, n = (l) => l === void 0 ? [] : Array.isArray(l) ? l : null, r = n(t.sign), s = n(t.appData), o = n(t.proofs), i = n(t.read), a = n(t.peers);
  if (!r || !s || !o || !i || !a || r.length > Wt.kinds || i.length > Wt.kinds || s.length > Wt.prefixes || o.length > Wt.origins || a.length > Wt.peers || !r.every(Qe) || !i.every(Qe) || r.some((l) => ti.includes(l)) || i.includes(Al) || r.length === 0 && i.length === 0 && a.length === 0) return null;
  for (const l of s)
    if (typeof l != "string" || l.length === 0 || l.length > Wt.prefixChars || !Qo(l) || Zn(l) !== l) return null;
  if ((r.includes(Kt) || i.includes(Kt)) !== s.length > 0) return null;
  const c = [];
  for (const l of o) {
    const d = M(l);
    if (!d || d !== l || !d.startsWith("https://")) return null;
    c.push(d);
  }
  if (c.length > 0 && !r.includes(ye) || !a.every((l) => typeof l == "string" && ge.test(l))) return null;
  const u = Zn(t.name);
  return {
    ...u ? { name: u } : {},
    sign: ce(r).sort((l, d) => l - d),
    appData: ce(s),
    proofs: ce(c),
    read: ce(i).sort((l, d) => l - d),
    peers: ce(a)
  };
}
const od = {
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
}, Xn = (e) => e >= 3e4 && e < 4e4;
function id(e) {
  return ri.includes(e) && e !== kr || ve.includes(e) ? "sensitive" : Ll.includes(e) || Xn(e) ? "quiet" : "public";
}
const ys = "bitlogin:site", fn = (e, t) => e.filter((n) => n[0] === t && typeof n[1] == "string").map((n) => n[1]);
function oi(e, t) {
  const n = fn(t, "d");
  return n[0] === void 0 || n.some(Jo) ? !1 : e.appData.some((s) => Qo(s) && n.every((o) => o.startsWith(s)));
}
function Tl(e, t, n) {
  const r = fn(n, "u");
  return r.length === 0 ? !1 : r.every((s) => {
    const o = M(s);
    return o !== "" && (o === t || e.proofs.includes(o));
  });
}
function ad(e, t, n, r) {
  const s = M(n);
  if (!s || !t || typeof t != "object") return null;
  const o = t;
  if (!Qe(o.kind) || ti.includes(o.kind) || !e.sign.includes(o.kind) || ve.includes(o.kind) && !_r(s).includes(o.kind) || typeof o.content != "string" || o.content.length > Gt.contentChars || !Array.isArray(o.tags) || o.tags.length > (o.kind === 3 ? Gt.followTags : Gt.tags)) return null;
  const i = [];
  for (const l of o.tags) {
    if (!Array.isArray(l) || l.length === 0 || l.length > Gt.tagItems || !l.every((d) => typeof d == "string" && d.length <= Gt.tagChars)) return null;
    if (l[0] !== ys) {
      if (l[0] === "nswp:world") {
        if (o.kind !== Sl) continue;
        if (l.length !== 2 || M(l[1]) !== l[1] || i.some((d) => d[0] === "nswp:world")) return null;
      }
      i.push([...l]);
    }
  }
  if (o.kind === Kt && !oi(e, i) || o.kind === Kt && fn(i, "d").some((l) => ni(s).some((d) => l.startsWith(d))) || o.kind === 5 && i.some((l) => l[0] === "a" && vl(l[1])) || o.kind === ye && !Tl(e, s, i)) return null;
  if (o.kind === Zo) {
    if (i.length > 0) return null;
  } else
    i.push([ys, s]);
  const a = Math.floor(r), c = typeof o.created_at == "number" && Number.isInteger(o.created_at) ? o.created_at : a, u = Math.abs(c - a) <= Gt.clockSlackSec ? c : a;
  return { kind: o.kind, created_at: u, tags: i, content: o.content };
}
function cd(e, t, n) {
  return typeof n == "string" && ge.test(n) && (n === t || e.peers.includes(n));
}
function ld(e, t) {
  return typeof t == "string" && ge.test(t) && e.peers.includes(t);
}
function $l(e, t, n) {
  if (!Qe(n.kind) || !e.read.includes(n.kind) || typeof n.pubkey != "string" || !ge.test(n.pubkey) || !Array.isArray(n.tags)) return null;
  const r = n.tags.filter((o) => Array.isArray(o) && o.every((i) => typeof i == "string"));
  if (n.kind === Kt && !oi(e, r)) return null;
  if (n.pubkey !== t) return n.pubkey;
  const s = fn(r, "p")[0];
  return s !== void 0 && ge.test(s) ? s : t;
}
function fd(e, t, n) {
  const r = $l(e, t, n);
  return r ? n.pubkey === t && r !== t ? [r, t] : [r] : [];
}
const Rl = {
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
}, Cl = {
  4: "read your private messages (older kind)",
  13: "read your private messages",
  1059: "read your private messages",
  1573: "read orders sent to you",
  7375: "read the money in your Cashu wallet",
  7376: "read what your Cashu wallet spent",
  1e4: "read who you have muted",
  3e4: "read your private lists"
}, gs = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function ud(e, t) {
  const n = [], r = [], s = [], o = (i, a) => {
    i.includes(a) || i.push(a);
  };
  e.sign.includes(ye) && o(n, `prove who you are to ${[gs(t), ...e.proofs.map(gs)].join(", ")}`);
  for (const i of e.sign) {
    if (i === ye) continue;
    if (i === Kt) {
      o(n, `save its own data (${e.appData.join(", ")})`);
      continue;
    }
    const a = Rl[i];
    if (!a) {
      Xn(i) ? o(n, `save its own kind of data (kind ${i})`) : s.push(i);
      continue;
    }
    o(Bl.includes(i) ? r : n, a);
  }
  s.length > 0 && o(n, `sign kinds BitLogin has no words for: ${s.join(", ")}`);
  for (const i of e.read) {
    if (i === Kt) {
      o(n, `read its own saved data (${e.appData.join(", ")})`);
      continue;
    }
    const a = Cl[i];
    a ? o(Ol.includes(i) || i === 7375 ? r : n, a) : o(n, Xn(i) ? `read its own kind of data (kind ${i})` : `read what is encrypted in kind ${i}`);
  }
  return e.peers.length > 0 && o(n, `exchange encrypted messages with ${e.peers.length === 1 ? "one service" : `${e.peers.length} services`} it names (${e.peers.map((i) => `${i.slice(0, 8)}…`).join(", ")})`), { ordinary: n, sensitive: r };
}
export {
  As as $,
  ed as A,
  Kf as B,
  Lc as C,
  Bc as D,
  dl as E,
  Vo as F,
  ln as G,
  Xe as H,
  Pu as I,
  Ge as J,
  St as K,
  ko as L,
  _t as M,
  Pl as N,
  Ou as O,
  Lr as P,
  Qu as Q,
  jl as R,
  Ct as S,
  jt as T,
  yr as U,
  Nf as V,
  sd as W,
  rd as X,
  ve as Y,
  ws as Z,
  Es as _,
  Io as a,
  ff as a$,
  Fl as a0,
  zl as a1,
  Kl as a2,
  Dl as a3,
  ql as a4,
  sc as a5,
  Hf as a6,
  Df as a7,
  Hn as a8,
  kc as a9,
  qu as aA,
  xr as aB,
  Zn as aC,
  Er as aD,
  jn as aE,
  Nt as aF,
  Va as aG,
  Ae as aH,
  go as aI,
  pf as aJ,
  yf as aK,
  td as aL,
  vr as aM,
  cn as aN,
  Pf as aO,
  Oc as aP,
  vu as aQ,
  Mf as aR,
  bf as aS,
  wf as aT,
  xa as aU,
  Ef as aV,
  Af as aW,
  Bf as aX,
  nc as aY,
  tc as aZ,
  un as a_,
  rs as aa,
  Vu as ab,
  fe as ac,
  Wu as ad,
  Gu as ae,
  Ff as af,
  zf as ag,
  Ju as ah,
  xf as ai,
  ud as aj,
  Xu as ak,
  jf as al,
  yl as am,
  tu as an,
  Fu as ao,
  ad as ap,
  zu as aq,
  ju as ar,
  id as as,
  Yu as at,
  ml as au,
  Zu as av,
  Tc as aw,
  Lu as ax,
  Ku as ay,
  od as az,
  uc as b,
  Ol as b$,
  en as b0,
  df as b1,
  $e as b2,
  uf as b3,
  ne as b4,
  Mt as b5,
  hf as b6,
  It as b7,
  vf as b8,
  yt as b9,
  Vl as bA,
  Qn as bB,
  Wl as bC,
  Xl as bD,
  Ql as bE,
  tf as bF,
  ci as bG,
  Gl as bH,
  ef as bI,
  Yl as bJ,
  fi as bK,
  li as bL,
  Zl as bM,
  Jl as bN,
  Is as bO,
  Fc as bP,
  fu as bQ,
  Kn as bR,
  Co as bS,
  mr as bT,
  Uf as bU,
  Ee as bV,
  Sc as bW,
  of as bX,
  Sf as bY,
  fd as bZ,
  ld as b_,
  $f as ba,
  If as bb,
  Jt as bc,
  ze as bd,
  Jr as be,
  pt as bf,
  $t as bg,
  Ma as bh,
  _f as bi,
  Xr as bj,
  rt as bk,
  ho as bl,
  da as bm,
  sn as bn,
  Xt as bo,
  me as bp,
  Tf as bq,
  ya as br,
  kf as bs,
  mf as bt,
  le as bu,
  Wc as bv,
  on as bw,
  gf as bx,
  vs as by,
  Hl as bz,
  vt as c,
  hs as c$,
  cd as c0,
  Uu as c1,
  Mu as c2,
  Cu as c3,
  Hu as c4,
  Du as c5,
  kt as c6,
  xt as c7,
  Ko as c8,
  Ho as c9,
  ou as cA,
  iu as cB,
  nf as cC,
  xu as cD,
  Bu as cE,
  ku as cF,
  ls as cG,
  Wf as cH,
  qo as cI,
  qc as cJ,
  kl as cK,
  zc as cL,
  mu as cM,
  wu as cN,
  hu as cO,
  Jc as cP,
  rl as cQ,
  Vf as cR,
  Su as cS,
  Nu as cT,
  Iu as cU,
  _u as cV,
  du as cW,
  uu as cX,
  Ru as cY,
  $u as cZ,
  Tu as c_,
  Pn as ca,
  Qf as cb,
  Jf as cc,
  eu as cd,
  Pc as ce,
  ru as cf,
  su as cg,
  Cc as ch,
  Yf as ci,
  qf as cj,
  Cf as ck,
  Bo as cl,
  Rf as cm,
  Dn as cn,
  gu as co,
  pu as cp,
  yu as cq,
  tt as cr,
  bu as cs,
  Au as ct,
  lu as cu,
  Eu as cv,
  Ar as cw,
  Po as cx,
  au as cy,
  Oe as cz,
  At as d,
  zn as d0,
  Xf as d1,
  nu as d2,
  Zf as d3,
  Gf as d4,
  Vc as d5,
  cu as d6,
  Gc as d7,
  Lf as d8,
  er as e,
  ue as f,
  rf as g,
  it as h,
  cf as i,
  di as j,
  gr as k,
  cc as l,
  oc as m,
  af as n,
  sf as o,
  _o as p,
  nd as q,
  fc as r,
  an as s,
  Of as t,
  lf as u,
  lc as v,
  M as w,
  si as x,
  Pt as y,
  at as z
};
