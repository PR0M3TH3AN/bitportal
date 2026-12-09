import { a as Dn, g as Mn } from "./bitlogin-shared-PTIqjWaJ.js";
const pt = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function ee(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function zt(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error("positive integer expected, got " + t);
}
function lt(t, ...e) {
  if (!ee(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function ne(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  zt(t.outputLen), zt(t.blockLen);
}
function Ft(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function zn(t, e) {
  lt(t);
  const r = e.outputLen;
  if (t.length < r)
    throw new Error("digestInto() expects output buffer of length at least " + r);
}
function bt(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function fe(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function J(t, e) {
  return t << 32 - e | t >>> e;
}
const on = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Fn = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Et(t) {
  if (lt(t), on)
    return t.toHex();
  let e = "";
  for (let r = 0; r < t.length; r++)
    e += Fn[t[r]];
  return e;
}
const et = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function qe(t) {
  if (t >= et._0 && t <= et._9)
    return t - et._0;
  if (t >= et.A && t <= et.F)
    return t - (et.A - 10);
  if (t >= et.a && t <= et.f)
    return t - (et.a - 10);
}
function jt(t) {
  if (typeof t != "string")
    throw new Error("hex string expected, got " + typeof t);
  if (on)
    return Uint8Array.fromHex(t);
  const e = t.length, r = e / 2;
  if (e % 2)
    throw new Error("hex string expected, got unpadded hex of length " + e);
  const n = new Uint8Array(r);
  for (let o = 0, s = 0; o < r; o++, s += 2) {
    const i = qe(t.charCodeAt(s)), c = qe(t.charCodeAt(s + 1));
    if (i === void 0 || c === void 0) {
      const f = t[s] + t[s + 1];
      throw new Error('hex string expected, got non-hex character "' + f + '" at index ' + s);
    }
    n[o] = i * 16 + c;
  }
  return n;
}
const jn = async () => {
};
async function lo(t, e, r) {
  let n = Date.now();
  for (let o = 0; o < t; o++) {
    r(o);
    const s = Date.now() - n;
    s >= 0 && s < e || (await jn(), n += s);
  }
}
function Ae(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function Ot(t) {
  return typeof t == "string" && (t = Ae(t)), lt(t), t;
}
function ho(t) {
  return typeof t == "string" && (t = Ae(t)), lt(t), t;
}
function Q(...t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    lt(o), e += o.length;
  }
  const r = new Uint8Array(e);
  for (let n = 0, o = 0; n < t.length; n++) {
    const s = t[n];
    r.set(s, o), o += s.length;
  }
  return r;
}
function wo(t, e) {
  if (e !== void 0 && {}.toString.call(e) !== "[object Object]")
    throw new Error("options should be object or undefined");
  return Object.assign(t, e);
}
class sn {
}
function cn(t) {
  const e = (n) => t().update(Ot(n)).digest(), r = t();
  return e.outputLen = r.outputLen, e.blockLen = r.blockLen, e.create = () => t(), e;
}
function re(t = 32) {
  if (pt && typeof pt.getRandomValues == "function")
    return pt.getRandomValues(new Uint8Array(t));
  if (pt && typeof pt.randomBytes == "function")
    return Uint8Array.from(pt.randomBytes(t));
  throw new Error("crypto.getRandomValues must be defined");
}
function Gn(t, e, r, n) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, r, n);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(r >> o & s), c = Number(r & s), f = n ? 4 : 0, l = n ? 0 : 4;
  t.setUint32(e + f, i, n), t.setUint32(e + l, c, n);
}
function Yn(t, e, r) {
  return t & e ^ ~t & r;
}
function Pn(t, e, r) {
  return t & e ^ t & r ^ e & r;
}
class fn extends sn {
  constructor(e, r, n, o) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = r, this.padOffset = n, this.isLE = o, this.buffer = new Uint8Array(e), this.view = fe(this.buffer);
  }
  update(e) {
    Ft(this), e = Ot(e), lt(e);
    const { view: r, buffer: n, blockLen: o } = this, s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const f = fe(e);
        for (; o <= s - i; i += o)
          this.process(f, i);
        continue;
      }
      n.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(r, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Ft(this), zn(e, this), this.finished = !0;
    const { buffer: r, view: n, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    r[i++] = 128, bt(this.buffer.subarray(i)), this.padOffset > o - i && (this.process(n, 0), i = 0);
    for (let h = i; h < o; h++)
      r[h] = 0;
    Gn(n, o - 8, BigInt(this.length * 8), s), this.process(n, 0);
    const c = fe(e), f = this.outputLen;
    if (f % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const l = f / 4, w = this.get();
    if (l > w.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let h = 0; h < l; h++)
      c.setUint32(4 * h, w[h], s);
  }
  digest() {
    const { buffer: e, outputLen: r } = this;
    this.digestInto(e);
    const n = e.slice(0, r);
    return this.destroy(), n;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: r, buffer: n, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.destroyed = i, e.finished = s, e.length = o, e.pos = c, o % r && e.buffer.set(n), e;
  }
  clone() {
    return this._cloneInto();
  }
}
const it = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), D = /* @__PURE__ */ Uint32Array.from([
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
]), qt = /* @__PURE__ */ BigInt(2 ** 32 - 1), Ve = /* @__PURE__ */ BigInt(32);
function Wn(t, e = !1) {
  return e ? { h: Number(t & qt), l: Number(t >> Ve & qt) } : { h: Number(t >> Ve & qt) | 0, l: Number(t & qt) | 0 };
}
function Xn(t, e = !1) {
  const r = t.length;
  let n = new Uint32Array(r), o = new Uint32Array(r);
  for (let s = 0; s < r; s++) {
    const { h: i, l: c } = Wn(t[s], e);
    [n[s], o[s]] = [i, c];
  }
  return [n, o];
}
const Ke = (t, e, r) => t >>> r, Ze = (t, e, r) => t << 32 - r | e >>> r, xt = (t, e, r) => t >>> r | e << 32 - r, mt = (t, e, r) => t << 32 - r | e >>> r, Vt = (t, e, r) => t << 64 - r | e >>> r - 32, Kt = (t, e, r) => t >>> r - 32 | e << 64 - r;
function nt(t, e, r, n) {
  const o = (e >>> 0) + (n >>> 0);
  return { h: t + r + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const Jn = (t, e, r) => (t >>> 0) + (e >>> 0) + (r >>> 0), Qn = (t, e, r, n) => e + r + n + (t / 2 ** 32 | 0) | 0, tr = (t, e, r, n) => (t >>> 0) + (e >>> 0) + (r >>> 0) + (n >>> 0), er = (t, e, r, n, o) => e + r + n + o + (t / 2 ** 32 | 0) | 0, nr = (t, e, r, n, o) => (t >>> 0) + (e >>> 0) + (r >>> 0) + (n >>> 0) + (o >>> 0), rr = (t, e, r, n, o, s) => e + r + n + o + s + (t / 2 ** 32 | 0) | 0, or = /* @__PURE__ */ Uint32Array.from([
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
]), ct = /* @__PURE__ */ new Uint32Array(64);
class sr extends fn {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = it[0] | 0, this.B = it[1] | 0, this.C = it[2] | 0, this.D = it[3] | 0, this.E = it[4] | 0, this.F = it[5] | 0, this.G = it[6] | 0, this.H = it[7] | 0;
  }
  get() {
    const { A: e, B: r, C: n, D: o, E: s, F: i, G: c, H: f } = this;
    return [e, r, n, o, s, i, c, f];
  }
  // prettier-ignore
  set(e, r, n, o, s, i, c, f) {
    this.A = e | 0, this.B = r | 0, this.C = n | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = f | 0;
  }
  process(e, r) {
    for (let h = 0; h < 16; h++, r += 4)
      ct[h] = e.getUint32(r, !1);
    for (let h = 16; h < 64; h++) {
      const a = ct[h - 15], u = ct[h - 2], y = J(a, 7) ^ J(a, 18) ^ a >>> 3, x = J(u, 17) ^ J(u, 19) ^ u >>> 10;
      ct[h] = x + ct[h - 7] + y + ct[h - 16] | 0;
    }
    let { A: n, B: o, C: s, D: i, E: c, F: f, G: l, H: w } = this;
    for (let h = 0; h < 64; h++) {
      const a = J(c, 6) ^ J(c, 11) ^ J(c, 25), u = w + a + Yn(c, f, l) + or[h] + ct[h] | 0, x = (J(n, 2) ^ J(n, 13) ^ J(n, 22)) + Pn(n, o, s) | 0;
      w = l, l = f, f = c, c = i + u | 0, i = s, s = o, o = n, n = u + x | 0;
    }
    n = n + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, f = f + this.F | 0, l = l + this.G | 0, w = w + this.H | 0, this.set(n, o, s, i, c, f, l, w);
  }
  roundClean() {
    bt(ct);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), bt(this.buffer);
  }
}
const an = Xn([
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
].map((t) => BigInt(t))), ir = an[0], cr = an[1], ft = /* @__PURE__ */ new Uint32Array(80), at = /* @__PURE__ */ new Uint32Array(80);
class fr extends fn {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = D[0] | 0, this.Al = D[1] | 0, this.Bh = D[2] | 0, this.Bl = D[3] | 0, this.Ch = D[4] | 0, this.Cl = D[5] | 0, this.Dh = D[6] | 0, this.Dl = D[7] | 0, this.Eh = D[8] | 0, this.El = D[9] | 0, this.Fh = D[10] | 0, this.Fl = D[11] | 0, this.Gh = D[12] | 0, this.Gl = D[13] | 0, this.Hh = D[14] | 0, this.Hl = D[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: r, Bh: n, Bl: o, Ch: s, Cl: i, Dh: c, Dl: f, Eh: l, El: w, Fh: h, Fl: a, Gh: u, Gl: y, Hh: x, Hl: I } = this;
    return [e, r, n, o, s, i, c, f, l, w, h, a, u, y, x, I];
  }
  // prettier-ignore
  set(e, r, n, o, s, i, c, f, l, w, h, a, u, y, x, I) {
    this.Ah = e | 0, this.Al = r | 0, this.Bh = n | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = f | 0, this.Eh = l | 0, this.El = w | 0, this.Fh = h | 0, this.Fl = a | 0, this.Gh = u | 0, this.Gl = y | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(e, r) {
    for (let B = 0; B < 16; B++, r += 4)
      ft[B] = e.getUint32(r), at[B] = e.getUint32(r += 4);
    for (let B = 16; B < 80; B++) {
      const V = ft[B - 15] | 0, q = at[B - 15] | 0, X = xt(V, q, 1) ^ xt(V, q, 8) ^ Ke(V, q, 7), st = mt(V, q, 1) ^ mt(V, q, 8) ^ Ze(V, q, 7), K = ft[B - 2] | 0, U = at[B - 2] | 0, tt = xt(K, U, 19) ^ Vt(K, U, 61) ^ Ke(K, U, 6), P = mt(K, U, 19) ^ Kt(K, U, 61) ^ Ze(K, U, 6), H = tr(st, P, at[B - 7], at[B - 16]), b = er(H, X, tt, ft[B - 7], ft[B - 16]);
      ft[B] = b | 0, at[B] = H | 0;
    }
    let { Ah: n, Al: o, Bh: s, Bl: i, Ch: c, Cl: f, Dh: l, Dl: w, Eh: h, El: a, Fh: u, Fl: y, Gh: x, Gl: I, Hh: N, Hl: z } = this;
    for (let B = 0; B < 80; B++) {
      const V = xt(h, a, 14) ^ xt(h, a, 18) ^ Vt(h, a, 41), q = mt(h, a, 14) ^ mt(h, a, 18) ^ Kt(h, a, 41), X = h & u ^ ~h & x, st = a & y ^ ~a & I, K = nr(z, q, st, cr[B], at[B]), U = rr(K, N, V, X, ir[B], ft[B]), tt = K | 0, P = xt(n, o, 28) ^ Vt(n, o, 34) ^ Vt(n, o, 39), H = mt(n, o, 28) ^ Kt(n, o, 34) ^ Kt(n, o, 39), b = n & s ^ n & c ^ s & c, g = o & i ^ o & f ^ i & f;
      N = x | 0, z = I | 0, x = u | 0, I = y | 0, u = h | 0, y = a | 0, { h, l: a } = nt(l | 0, w | 0, U | 0, tt | 0), l = c | 0, w = f | 0, c = s | 0, f = i | 0, s = n | 0, i = o | 0;
      const d = Jn(tt, H, g);
      n = Qn(d, U, P, b), o = d | 0;
    }
    ({ h: n, l: o } = nt(this.Ah | 0, this.Al | 0, n | 0, o | 0)), { h: s, l: i } = nt(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: f } = nt(this.Ch | 0, this.Cl | 0, c | 0, f | 0), { h: l, l: w } = nt(this.Dh | 0, this.Dl | 0, l | 0, w | 0), { h, l: a } = nt(this.Eh | 0, this.El | 0, h | 0, a | 0), { h: u, l: y } = nt(this.Fh | 0, this.Fl | 0, u | 0, y | 0), { h: x, l: I } = nt(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: N, l: z } = nt(this.Hh | 0, this.Hl | 0, N | 0, z | 0), this.set(n, o, s, i, c, f, l, w, h, a, u, y, x, I, N, z);
  }
  roundClean() {
    bt(ft, at);
  }
  destroy() {
    bt(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
const ut = /* @__PURE__ */ cn(() => new sr()), go = /* @__PURE__ */ cn(() => new fr());
class un extends sn {
  constructor(e, r) {
    super(), this.finished = !1, this.destroyed = !1, ne(e);
    const n = Ot(r);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o = this.blockLen, s = new Uint8Array(o);
    s.set(n.length > o ? e.create().update(n).digest() : n);
    for (let i = 0; i < s.length; i++)
      s[i] ^= 54;
    this.iHash.update(s), this.oHash = e.create();
    for (let i = 0; i < s.length; i++)
      s[i] ^= 106;
    this.oHash.update(s), bt(s);
  }
  update(e) {
    return Ft(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    Ft(this), lt(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: r, iHash: n, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = r._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const kt = (t, e, r) => new un(t, e).update(r).digest();
kt.create = (t, e) => new un(t, e);
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Se = /* @__PURE__ */ BigInt(0), ye = /* @__PURE__ */ BigInt(1);
function Gt(t, e = "") {
  if (typeof t != "boolean") {
    const r = e && `"${e}"`;
    throw new Error(r + "expected boolean, got type=" + typeof t);
  }
  return t;
}
function dt(t, e, r = "") {
  const n = ee(t), o = t?.length, s = e !== void 0;
  if (!n || s && o !== e) {
    const i = r && `"${r}" `, c = s ? ` of length ${e}` : "", f = n ? `length=${o}` : `type=${typeof t}`;
    throw new Error(i + "expected Uint8Array" + c + ", got " + f);
  }
  return t;
}
function Zt(t) {
  const e = t.toString(16);
  return e.length & 1 ? "0" + e : e;
}
function ln(t) {
  if (typeof t != "string")
    throw new Error("hex string expected, got " + typeof t);
  return t === "" ? Se : BigInt("0x" + t);
}
function It(t) {
  return ln(Et(t));
}
function dn(t) {
  return lt(t), ln(Et(Uint8Array.from(t).reverse()));
}
function oe(t, e) {
  return jt(t.toString(16).padStart(e * 2, "0"));
}
function hn(t, e) {
  return oe(t, e).reverse();
}
function T(t, e, r) {
  let n;
  if (typeof e == "string")
    try {
      n = jt(e);
    } catch (s) {
      throw new Error(t + " must be hex string or Uint8Array, cause: " + s);
    }
  else if (ee(e))
    n = Uint8Array.from(e);
  else
    throw new Error(t + " must be hex string or Uint8Array");
  const o = n.length;
  if (typeof r == "number" && o !== r)
    throw new Error(t + " of length " + r + " expected, got " + o);
  return n;
}
const ae = (t) => typeof t == "bigint" && Se <= t;
function pe(t, e, r) {
  return ae(t) && ae(e) && ae(r) && e <= t && t < r;
}
function ar(t, e, r, n) {
  if (!pe(e, r, n))
    throw new Error("expected valid " + t + ": " + r + " <= n < " + n + ", got " + e);
}
function wn(t) {
  let e;
  for (e = 0; t > Se; t >>= ye, e += 1)
    ;
  return e;
}
const Ct = (t) => (ye << BigInt(t)) - ye;
function ur(t, e, r) {
  if (typeof t != "number" || t < 2)
    throw new Error("hashLen must be a number");
  if (typeof e != "number" || e < 2)
    throw new Error("qByteLen must be a number");
  if (typeof r != "function")
    throw new Error("hmacFn must be a function");
  const n = (u) => new Uint8Array(u), o = (u) => Uint8Array.of(u);
  let s = n(t), i = n(t), c = 0;
  const f = () => {
    s.fill(1), i.fill(0), c = 0;
  }, l = (...u) => r(i, s, ...u), w = (u = n(0)) => {
    i = l(o(0), u), s = l(), u.length !== 0 && (i = l(o(1), u), s = l());
  }, h = () => {
    if (c++ >= 1e3)
      throw new Error("drbg: tried 1000 values");
    let u = 0;
    const y = [];
    for (; u < e; ) {
      s = l();
      const x = s.slice();
      y.push(x), u += s.length;
    }
    return Q(...y);
  };
  return (u, y) => {
    f(), w(u);
    let x;
    for (; !(x = y(h())); )
      w();
    return f(), x;
  };
}
function Ie(t, e, r = {}) {
  if (!t || typeof t != "object")
    throw new Error("expected valid options object");
  function n(o, s, i) {
    const c = t[o];
    if (i && c === void 0)
      return;
    const f = typeof c;
    if (f !== s || c === null)
      throw new Error(`param "${o}" is invalid: expected ${s}, got ${f}`);
  }
  Object.entries(e).forEach(([o, s]) => n(o, s, !1)), Object.entries(r).forEach(([o, s]) => n(o, s, !0));
}
function De(t) {
  const e = /* @__PURE__ */ new WeakMap();
  return (r, ...n) => {
    const o = e.get(r);
    if (o !== void 0)
      return o;
    const s = t(r, ...n);
    return e.set(r, s), s;
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const j = BigInt(0), M = BigInt(1), ht = /* @__PURE__ */ BigInt(2), gn = /* @__PURE__ */ BigInt(3), bn = /* @__PURE__ */ BigInt(4), yn = /* @__PURE__ */ BigInt(5), lr = /* @__PURE__ */ BigInt(7), pn = /* @__PURE__ */ BigInt(8), dr = /* @__PURE__ */ BigInt(9), xn = /* @__PURE__ */ BigInt(16);
function Y(t, e) {
  const r = t % e;
  return r >= j ? r : e + r;
}
function G(t, e, r) {
  let n = t;
  for (; e-- > j; )
    n *= n, n %= r;
  return n;
}
function Me(t, e) {
  if (t === j)
    throw new Error("invert: expected non-zero number");
  if (e <= j)
    throw new Error("invert: expected positive modulus, got " + e);
  let r = Y(t, e), n = e, o = j, s = M;
  for (; r !== j; ) {
    const c = n / r, f = n % r, l = o - s * c;
    n = r, r = f, o = s, s = l;
  }
  if (n !== M)
    throw new Error("invert: does not exist");
  return Y(o, e);
}
function Ue(t, e, r) {
  if (!t.eql(t.sqr(e), r))
    throw new Error("Cannot find square root");
}
function mn(t, e) {
  const r = (t.ORDER + M) / bn, n = t.pow(e, r);
  return Ue(t, n, e), n;
}
function hr(t, e) {
  const r = (t.ORDER - yn) / pn, n = t.mul(e, ht), o = t.pow(n, r), s = t.mul(e, o), i = t.mul(t.mul(s, ht), o), c = t.mul(s, t.sub(i, t.ONE));
  return Ue(t, c, e), c;
}
function wr(t) {
  const e = Lt(t), r = En(t), n = r(e, e.neg(e.ONE)), o = r(e, n), s = r(e, e.neg(n)), i = (t + lr) / xn;
  return (c, f) => {
    let l = c.pow(f, i), w = c.mul(l, n);
    const h = c.mul(l, o), a = c.mul(l, s), u = c.eql(c.sqr(w), f), y = c.eql(c.sqr(h), f);
    l = c.cmov(l, w, u), w = c.cmov(a, h, y);
    const x = c.eql(c.sqr(w), f), I = c.cmov(l, w, x);
    return Ue(c, I, f), I;
  };
}
function En(t) {
  if (t < gn)
    throw new Error("sqrt is not defined for small field");
  let e = t - M, r = 0;
  for (; e % ht === j; )
    e /= ht, r++;
  let n = ht;
  const o = Lt(t);
  for (; ze(o, n) === 1; )
    if (n++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (r === 1)
    return mn;
  let s = o.pow(n, e);
  const i = (e + M) / ht;
  return function(f, l) {
    if (f.is0(l))
      return l;
    if (ze(f, l) !== 1)
      throw new Error("Cannot find square root");
    let w = r, h = f.mul(f.ONE, s), a = f.pow(l, e), u = f.pow(l, i);
    for (; !f.eql(a, f.ONE); ) {
      if (f.is0(a))
        return f.ZERO;
      let y = 1, x = f.sqr(a);
      for (; !f.eql(x, f.ONE); )
        if (y++, x = f.sqr(x), y === w)
          throw new Error("Cannot find square root");
      const I = M << BigInt(w - y - 1), N = f.pow(h, I);
      w = y, h = f.sqr(N), a = f.mul(a, h), u = f.mul(u, N);
    }
    return u;
  };
}
function gr(t) {
  return t % bn === gn ? mn : t % pn === yn ? hr : t % xn === dr ? wr(t) : En(t);
}
const br = [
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
function yr(t) {
  const e = {
    ORDER: "bigint",
    MASK: "bigint",
    BYTES: "number",
    BITS: "number"
  }, r = br.reduce((n, o) => (n[o] = "function", n), e);
  return Ie(t, r), t;
}
function pr(t, e, r) {
  if (r < j)
    throw new Error("invalid exponent, negatives unsupported");
  if (r === j)
    return t.ONE;
  if (r === M)
    return e;
  let n = t.ONE, o = e;
  for (; r > j; )
    r & M && (n = t.mul(n, o)), o = t.sqr(o), r >>= M;
  return n;
}
function Bn(t, e, r = !1) {
  const n = new Array(e.length).fill(r ? t.ZERO : void 0), o = e.reduce((i, c, f) => t.is0(c) ? i : (n[f] = i, t.mul(i, c)), t.ONE), s = t.inv(o);
  return e.reduceRight((i, c, f) => t.is0(c) ? i : (n[f] = t.mul(i, n[f]), t.mul(i, c)), s), n;
}
function ze(t, e) {
  const r = (t.ORDER - M) / ht, n = t.pow(e, r), o = t.eql(n, t.ONE), s = t.eql(n, t.ZERO), i = t.eql(n, t.neg(t.ONE));
  if (!o && !s && !i)
    throw new Error("invalid Legendre symbol result");
  return o ? 1 : s ? 0 : -1;
}
function vn(t, e) {
  e !== void 0 && zt(e);
  const r = e !== void 0 ? e : t.toString(2).length, n = Math.ceil(r / 8);
  return { nBitLength: r, nByteLength: n };
}
function Lt(t, e, r = !1, n = {}) {
  if (t <= j)
    throw new Error("invalid field: expected ORDER > 0, got " + t);
  let o, s, i = !1, c;
  if (typeof e == "object" && e != null) {
    if (n.sqrt || r)
      throw new Error("cannot specify opts in two arguments");
    const a = e;
    a.BITS && (o = a.BITS), a.sqrt && (s = a.sqrt), typeof a.isLE == "boolean" && (r = a.isLE), typeof a.modFromBytes == "boolean" && (i = a.modFromBytes), c = a.allowedLengths;
  } else
    typeof e == "number" && (o = e), n.sqrt && (s = n.sqrt);
  const { nBitLength: f, nByteLength: l } = vn(t, o);
  if (l > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let w;
  const h = Object.freeze({
    ORDER: t,
    isLE: r,
    BITS: f,
    BYTES: l,
    MASK: Ct(f),
    ZERO: j,
    ONE: M,
    allowedLengths: c,
    create: (a) => Y(a, t),
    isValid: (a) => {
      if (typeof a != "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof a);
      return j <= a && a < t;
    },
    is0: (a) => a === j,
    // is valid and invertible
    isValidNot0: (a) => !h.is0(a) && h.isValid(a),
    isOdd: (a) => (a & M) === M,
    neg: (a) => Y(-a, t),
    eql: (a, u) => a === u,
    sqr: (a) => Y(a * a, t),
    add: (a, u) => Y(a + u, t),
    sub: (a, u) => Y(a - u, t),
    mul: (a, u) => Y(a * u, t),
    pow: (a, u) => pr(h, a, u),
    div: (a, u) => Y(a * Me(u, t), t),
    // Same as above, but doesn't normalize
    sqrN: (a) => a * a,
    addN: (a, u) => a + u,
    subN: (a, u) => a - u,
    mulN: (a, u) => a * u,
    inv: (a) => Me(a, t),
    sqrt: s || ((a) => (w || (w = gr(t)), w(h, a))),
    toBytes: (a) => r ? hn(a, l) : oe(a, l),
    fromBytes: (a, u = !0) => {
      if (c) {
        if (!c.includes(a.length) || a.length > l)
          throw new Error("Field.fromBytes: expected " + c + " bytes, got " + a.length);
        const x = new Uint8Array(l);
        x.set(a, r ? 0 : x.length - a.length), a = x;
      }
      if (a.length !== l)
        throw new Error("Field.fromBytes: expected " + l + " bytes, got " + a.length);
      let y = r ? dn(a) : It(a);
      if (i && (y = Y(y, t)), !u && !h.isValid(y))
        throw new Error("invalid field element: outside of range 0..ORDER");
      return y;
    },
    // TODO: we don't need it here, move out to separate fn
    invertBatch: (a) => Bn(h, a),
    // We can't move this out because Fp6, Fp12 implement it
    // and it's unclear what to return in there.
    cmov: (a, u, y) => y ? u : a
  });
  return Object.freeze(h);
}
function An(t) {
  if (typeof t != "bigint")
    throw new Error("field order must be bigint");
  const e = t.toString(2).length;
  return Math.ceil(e / 8);
}
function Sn(t) {
  const e = An(t);
  return e + Math.ceil(e / 2);
}
function In(t, e, r = !1) {
  const n = t.length, o = An(e), s = Sn(e);
  if (n < 16 || n < s || n > 1024)
    throw new Error("expected " + s + "-1024 bytes of input, got " + n);
  const i = r ? dn(t) : It(t), c = Y(i, e - M) + M;
  return r ? hn(c, o) : oe(c, o);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const vt = BigInt(0), wt = BigInt(1);
function Yt(t, e) {
  const r = e.negate();
  return t ? r : e;
}
function ue(t, e) {
  const r = Bn(t.Fp, e.map((n) => n.Z));
  return e.map((n, o) => t.fromAffine(n.toAffine(r[o])));
}
function Un(t, e) {
  if (!Number.isSafeInteger(t) || t <= 0 || t > e)
    throw new Error("invalid window size, expected [1.." + e + "], got W=" + t);
}
function le(t, e) {
  Un(t, e);
  const r = Math.ceil(e / t) + 1, n = 2 ** (t - 1), o = 2 ** t, s = Ct(t), i = BigInt(t);
  return { windows: r, windowSize: n, mask: s, maxNumber: o, shiftBy: i };
}
function Fe(t, e, r) {
  const { windowSize: n, mask: o, maxNumber: s, shiftBy: i } = r;
  let c = Number(t & o), f = t >> i;
  c > n && (c -= s, f += wt);
  const l = e * n, w = l + Math.abs(c) - 1, h = c === 0, a = c < 0, u = e % 2 !== 0;
  return { nextN: f, offset: w, isZero: h, isNeg: a, isNegF: u, offsetF: l };
}
function xr(t, e) {
  if (!Array.isArray(t))
    throw new Error("array expected");
  t.forEach((r, n) => {
    if (!(r instanceof e))
      throw new Error("invalid point at index " + n);
  });
}
function mr(t, e) {
  if (!Array.isArray(t))
    throw new Error("array of scalars expected");
  t.forEach((r, n) => {
    if (!e.isValid(r))
      throw new Error("invalid scalar at index " + n);
  });
}
const de = /* @__PURE__ */ new WeakMap(), _n = /* @__PURE__ */ new WeakMap();
function he(t) {
  return _n.get(t) || 1;
}
function je(t) {
  if (t !== vt)
    throw new Error("invalid wNAF");
}
class Er {
  // Parametrized with a given Point class (not individual point)
  constructor(e, r) {
    this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = r;
  }
  // non-const time multiplication ladder
  _unsafeLadder(e, r, n = this.ZERO) {
    let o = e;
    for (; r > vt; )
      r & wt && (n = n.add(o)), o = o.double(), r >>= wt;
    return n;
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
  precomputeWindow(e, r) {
    const { windows: n, windowSize: o } = le(r, this.bits), s = [];
    let i = e, c = i;
    for (let f = 0; f < n; f++) {
      c = i, s.push(c);
      for (let l = 1; l < o; l++)
        c = c.add(i), s.push(c);
      i = c.double();
    }
    return s;
  }
  /**
   * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
   * More compact implementation:
   * https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
   * @returns real and fake (for const-time) points
   */
  wNAF(e, r, n) {
    if (!this.Fn.isValid(n))
      throw new Error("invalid scalar");
    let o = this.ZERO, s = this.BASE;
    const i = le(e, this.bits);
    for (let c = 0; c < i.windows; c++) {
      const { nextN: f, offset: l, isZero: w, isNeg: h, isNegF: a, offsetF: u } = Fe(n, c, i);
      n = f, w ? s = s.add(Yt(a, r[u])) : o = o.add(Yt(h, r[l]));
    }
    return je(n), { p: o, f: s };
  }
  /**
   * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
   * @param acc accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(e, r, n, o = this.ZERO) {
    const s = le(e, this.bits);
    for (let i = 0; i < s.windows && n !== vt; i++) {
      const { nextN: c, offset: f, isZero: l, isNeg: w } = Fe(n, i, s);
      if (n = c, !l) {
        const h = r[f];
        o = o.add(w ? h.negate() : h);
      }
    }
    return je(n), o;
  }
  getPrecomputes(e, r, n) {
    let o = de.get(r);
    return o || (o = this.precomputeWindow(r, e), e !== 1 && (typeof n == "function" && (o = n(o)), de.set(r, o))), o;
  }
  cached(e, r, n) {
    const o = he(e);
    return this.wNAF(o, this.getPrecomputes(o, e, n), r);
  }
  unsafe(e, r, n, o) {
    const s = he(e);
    return s === 1 ? this._unsafeLadder(e, r, o) : this.wNAFUnsafe(s, this.getPrecomputes(s, e, n), r, o);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(e, r) {
    Un(r, this.bits), _n.set(e, r), de.delete(e);
  }
  hasCache(e) {
    return he(e) !== 1;
  }
}
function Br(t, e, r, n) {
  let o = e, s = t.ZERO, i = t.ZERO;
  for (; r > vt || n > vt; )
    r & wt && (s = s.add(o)), n & wt && (i = i.add(o)), o = o.double(), r >>= wt, n >>= wt;
  return { p1: s, p2: i };
}
function vr(t, e, r, n) {
  xr(r, t), mr(n, e);
  const o = r.length, s = n.length;
  if (o !== s)
    throw new Error("arrays of points and scalars must have equal length");
  const i = t.ZERO, c = wn(BigInt(o));
  let f = 1;
  c > 12 ? f = c - 3 : c > 4 ? f = c - 2 : c > 0 && (f = 2);
  const l = Ct(f), w = new Array(Number(l) + 1).fill(i), h = Math.floor((e.BITS - 1) / f) * f;
  let a = i;
  for (let u = h; u >= 0; u -= f) {
    w.fill(i);
    for (let x = 0; x < s; x++) {
      const I = n[x], N = Number(I >> BigInt(u) & l);
      w[N] = w[N].add(r[x]);
    }
    let y = i;
    for (let x = w.length - 1, I = i; x > 0; x--)
      I = I.add(w[x]), y = y.add(I);
    if (a = a.add(y), u !== 0)
      for (let x = 0; x < f; x++)
        a = a.double();
  }
  return a;
}
function Ge(t, e, r) {
  if (e) {
    if (e.ORDER !== t)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return yr(e), e;
  } else
    return Lt(t, { isLE: r });
}
function Ar(t, e, r = {}, n) {
  if (n === void 0 && (n = t === "edwards"), !e || typeof e != "object")
    throw new Error(`expected valid ${t} CURVE object`);
  for (const f of ["p", "n", "h"]) {
    const l = e[f];
    if (!(typeof l == "bigint" && l > vt))
      throw new Error(`CURVE.${f} must be positive bigint`);
  }
  const o = Ge(e.p, r.Fp, n), s = Ge(e.n, r.Fn, n), c = ["Gx", "Gy", "a", "b"];
  for (const f of c)
    if (!o.isValid(e[f]))
      throw new Error(`CURVE.${f} must be valid field element of CURVE.Fp`);
  return e = Object.freeze(Object.assign({}, e)), { CURVE: e, Fp: o, Fn: s };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ye = (t, e) => (t + (t >= 0 ? e : -e) / Hn) / e;
function Sr(t, e, r) {
  const [[n, o], [s, i]] = e, c = Ye(i * t, r), f = Ye(-o * t, r);
  let l = t - c * n - f * s, w = -c * o - f * i;
  const h = l < ot, a = w < ot;
  h && (l = -l), a && (w = -w);
  const u = Ct(Math.ceil(wn(r) / 2)) + Bt;
  if (l < ot || l >= u || w < ot || w >= u)
    throw new Error("splitScalar (endomorphism): failed, k=" + t);
  return { k1neg: h, k1: l, k2neg: a, k2: w };
}
function xe(t) {
  if (!["compact", "recovered", "der"].includes(t))
    throw new Error('Signature format must be "compact", "recovered", or "der"');
  return t;
}
function we(t, e) {
  const r = {};
  for (let n of Object.keys(e))
    r[n] = t[n] === void 0 ? e[n] : t[n];
  return Gt(r.lowS, "lowS"), Gt(r.prehash, "prehash"), r.format !== void 0 && xe(r.format), r;
}
class Ir extends Error {
  constructor(e = "") {
    super(e);
  }
}
const rt = {
  // asn.1 DER encoding utils
  Err: Ir,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (t, e) => {
      const { Err: r } = rt;
      if (t < 0 || t > 256)
        throw new r("tlv.encode: wrong tag");
      if (e.length & 1)
        throw new r("tlv.encode: unpadded data");
      const n = e.length / 2, o = Zt(n);
      if (o.length / 2 & 128)
        throw new r("tlv.encode: long form length too big");
      const s = n > 127 ? Zt(o.length / 2 | 128) : "";
      return Zt(t) + s + o + e;
    },
    // v - value, l - left bytes (unparsed)
    decode(t, e) {
      const { Err: r } = rt;
      let n = 0;
      if (t < 0 || t > 256)
        throw new r("tlv.encode: wrong tag");
      if (e.length < 2 || e[n++] !== t)
        throw new r("tlv.decode: wrong tlv");
      const o = e[n++], s = !!(o & 128);
      let i = 0;
      if (!s)
        i = o;
      else {
        const f = o & 127;
        if (!f)
          throw new r("tlv.decode(long): indefinite length not supported");
        if (f > 4)
          throw new r("tlv.decode(long): byte length is too big");
        const l = e.subarray(n, n + f);
        if (l.length !== f)
          throw new r("tlv.decode: length bytes not complete");
        if (l[0] === 0)
          throw new r("tlv.decode(long): zero leftmost byte");
        for (const w of l)
          i = i << 8 | w;
        if (n += f, i < 128)
          throw new r("tlv.decode(long): not minimal encoding");
      }
      const c = e.subarray(n, n + i);
      if (c.length !== i)
        throw new r("tlv.decode: wrong value length");
      return { v: c, l: e.subarray(n + i) };
    }
  },
  // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
  // since we always use positive integers here. It must always be empty:
  // - add zero byte if exists
  // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
  _int: {
    encode(t) {
      const { Err: e } = rt;
      if (t < ot)
        throw new e("integer: negative integers are not allowed");
      let r = Zt(t);
      if (Number.parseInt(r[0], 16) & 8 && (r = "00" + r), r.length & 1)
        throw new e("unexpected DER parsing assertion: unpadded hex");
      return r;
    },
    decode(t) {
      const { Err: e } = rt;
      if (t[0] & 128)
        throw new e("invalid signature integer: negative");
      if (t[0] === 0 && !(t[1] & 128))
        throw new e("invalid signature integer: unnecessary leading zero");
      return It(t);
    }
  },
  toSig(t) {
    const { Err: e, _int: r, _tlv: n } = rt, o = T("signature", t), { v: s, l: i } = n.decode(48, o);
    if (i.length)
      throw new e("invalid signature: left bytes after parsing");
    const { v: c, l: f } = n.decode(2, s), { v: l, l: w } = n.decode(2, f);
    if (w.length)
      throw new e("invalid signature: left bytes after parsing");
    return { r: r.decode(c), s: r.decode(l) };
  },
  hexFromSig(t) {
    const { _tlv: e, _int: r } = rt, n = e.encode(2, r.encode(t.r)), o = e.encode(2, r.encode(t.s)), s = n + o;
    return e.encode(48, s);
  }
}, ot = BigInt(0), Bt = BigInt(1), Hn = BigInt(2), Dt = BigInt(3), Ur = BigInt(4);
function gt(t, e) {
  const { BYTES: r } = t;
  let n;
  if (typeof e == "bigint")
    n = e;
  else {
    let o = T("private key", e);
    try {
      n = t.fromBytes(o);
    } catch {
      throw new Error(`invalid private key: expected ui8a of size ${r}, got ${typeof e}`);
    }
  }
  if (!t.isValidNot0(n))
    throw new Error("invalid private key: out of range [1..N-1]");
  return n;
}
function _r(t, e = {}) {
  const r = Ar("weierstrass", t, e), { Fp: n, Fn: o } = r;
  let s = r.CURVE;
  const { h: i, n: c } = s;
  Ie(e, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    wrapPrivateKey: "boolean"
  });
  const { endo: f } = e;
  if (f && (!n.is0(s.a) || typeof f.beta != "bigint" || !Array.isArray(f.basises)))
    throw new Error('invalid endo: expected "beta": bigint and "basises": array');
  const l = Rn(n, o);
  function w() {
    if (!n.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function h(H, b, g) {
    const { x: d, y: p } = b.toAffine(), m = n.toBytes(d);
    if (Gt(g, "isCompressed"), g) {
      w();
      const A = !n.isOdd(p);
      return Q(Nn(A), m);
    } else
      return Q(Uint8Array.of(4), m, n.toBytes(p));
  }
  function a(H) {
    dt(H, void 0, "Point");
    const { publicKey: b, publicKeyUncompressed: g } = l, d = H.length, p = H[0], m = H.subarray(1);
    if (d === b && (p === 2 || p === 3)) {
      const A = n.fromBytes(m);
      if (!n.isValid(A))
        throw new Error("bad point: is not on curve, wrong x");
      const v = x(A);
      let E;
      try {
        E = n.sqrt(v);
      } catch (C) {
        const O = C instanceof Error ? ": " + C.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + O);
      }
      w();
      const S = n.isOdd(E);
      return (p & 1) === 1 !== S && (E = n.neg(E)), { x: A, y: E };
    } else if (d === g && p === 4) {
      const A = n.BYTES, v = n.fromBytes(m.subarray(0, A)), E = n.fromBytes(m.subarray(A, A * 2));
      if (!I(v, E))
        throw new Error("bad point: is not on curve");
      return { x: v, y: E };
    } else
      throw new Error(`bad point: got length ${d}, expected compressed=${b} or uncompressed=${g}`);
  }
  const u = e.toBytes || h, y = e.fromBytes || a;
  function x(H) {
    const b = n.sqr(H), g = n.mul(b, H);
    return n.add(n.add(g, n.mul(H, s.a)), s.b);
  }
  function I(H, b) {
    const g = n.sqr(b), d = x(H);
    return n.eql(g, d);
  }
  if (!I(s.Gx, s.Gy))
    throw new Error("bad curve params: generator point");
  const N = n.mul(n.pow(s.a, Dt), Ur), z = n.mul(n.sqr(s.b), BigInt(27));
  if (n.is0(n.add(N, z)))
    throw new Error("bad curve params: a or b");
  function B(H, b, g = !1) {
    if (!n.isValid(b) || g && n.is0(b))
      throw new Error(`bad point coordinate ${H}`);
    return b;
  }
  function V(H) {
    if (!(H instanceof U))
      throw new Error("ProjectivePoint expected");
  }
  function q(H) {
    if (!f || !f.basises)
      throw new Error("no endo");
    return Sr(H, f.basises, o.ORDER);
  }
  const X = De((H, b) => {
    const { X: g, Y: d, Z: p } = H;
    if (n.eql(p, n.ONE))
      return { x: g, y: d };
    const m = H.is0();
    b == null && (b = m ? n.ONE : n.inv(p));
    const A = n.mul(g, b), v = n.mul(d, b), E = n.mul(p, b);
    if (m)
      return { x: n.ZERO, y: n.ZERO };
    if (!n.eql(E, n.ONE))
      throw new Error("invZ was invalid");
    return { x: A, y: v };
  }), st = De((H) => {
    if (H.is0()) {
      if (e.allowInfinityPoint && !n.is0(H.Y))
        return;
      throw new Error("bad point: ZERO");
    }
    const { x: b, y: g } = H.toAffine();
    if (!n.isValid(b) || !n.isValid(g))
      throw new Error("bad point: x or y not field elements");
    if (!I(b, g))
      throw new Error("bad point: equation left != right");
    if (!H.isTorsionFree())
      throw new Error("bad point: not in prime-order subgroup");
    return !0;
  });
  function K(H, b, g, d, p) {
    return g = new U(n.mul(g.X, H), g.Y, g.Z), b = Yt(d, b), g = Yt(p, g), b.add(g);
  }
  class U {
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(b, g, d) {
      this.X = B("x", b), this.Y = B("y", g, !0), this.Z = B("z", d), Object.freeze(this);
    }
    static CURVE() {
      return s;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(b) {
      const { x: g, y: d } = b || {};
      if (!b || !n.isValid(g) || !n.isValid(d))
        throw new Error("invalid affine point");
      if (b instanceof U)
        throw new Error("projective point not allowed");
      return n.is0(g) && n.is0(d) ? U.ZERO : new U(g, d, n.ONE);
    }
    static fromBytes(b) {
      const g = U.fromAffine(y(dt(b, void 0, "point")));
      return g.assertValidity(), g;
    }
    static fromHex(b) {
      return U.fromBytes(T("pointHex", b));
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
      return P.createCache(this, b), g || this.multiply(Dt), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      st(this);
    }
    hasEvenY() {
      const { y: b } = this.toAffine();
      if (!n.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !n.isOdd(b);
    }
    /** Compare one point to another. */
    equals(b) {
      V(b);
      const { X: g, Y: d, Z: p } = this, { X: m, Y: A, Z: v } = b, E = n.eql(n.mul(g, v), n.mul(m, p)), S = n.eql(n.mul(d, v), n.mul(A, p));
      return E && S;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new U(this.X, n.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: b, b: g } = s, d = n.mul(g, Dt), { X: p, Y: m, Z: A } = this;
      let v = n.ZERO, E = n.ZERO, S = n.ZERO, _ = n.mul(p, p), C = n.mul(m, m), O = n.mul(A, A), R = n.mul(p, m);
      return R = n.add(R, R), S = n.mul(p, A), S = n.add(S, S), v = n.mul(b, S), E = n.mul(d, O), E = n.add(v, E), v = n.sub(C, E), E = n.add(C, E), E = n.mul(v, E), v = n.mul(R, v), S = n.mul(d, S), O = n.mul(b, O), R = n.sub(_, O), R = n.mul(b, R), R = n.add(R, S), S = n.add(_, _), _ = n.add(S, _), _ = n.add(_, O), _ = n.mul(_, R), E = n.add(E, _), O = n.mul(m, A), O = n.add(O, O), _ = n.mul(O, R), v = n.sub(v, _), S = n.mul(O, C), S = n.add(S, S), S = n.add(S, S), new U(v, E, S);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(b) {
      V(b);
      const { X: g, Y: d, Z: p } = this, { X: m, Y: A, Z: v } = b;
      let E = n.ZERO, S = n.ZERO, _ = n.ZERO;
      const C = s.a, O = n.mul(s.b, Dt);
      let R = n.mul(g, m), $ = n.mul(d, A), L = n.mul(p, v), F = n.add(g, d), k = n.add(m, A);
      F = n.mul(F, k), k = n.add(R, $), F = n.sub(F, k), k = n.add(g, p);
      let Z = n.add(m, v);
      return k = n.mul(k, Z), Z = n.add(R, L), k = n.sub(k, Z), Z = n.add(d, p), E = n.add(A, v), Z = n.mul(Z, E), E = n.add($, L), Z = n.sub(Z, E), _ = n.mul(C, k), E = n.mul(O, L), _ = n.add(E, _), E = n.sub($, _), _ = n.add($, _), S = n.mul(E, _), $ = n.add(R, R), $ = n.add($, R), L = n.mul(C, L), k = n.mul(O, k), $ = n.add($, L), L = n.sub(R, L), L = n.mul(C, L), k = n.add(k, L), R = n.mul($, k), S = n.add(S, R), R = n.mul(Z, k), E = n.mul(F, E), E = n.sub(E, R), R = n.mul(F, $), _ = n.mul(Z, _), _ = n.add(_, R), new U(E, S, _);
    }
    subtract(b) {
      return this.add(b.negate());
    }
    is0() {
      return this.equals(U.ZERO);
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
      const { endo: g } = e;
      if (!o.isValidNot0(b))
        throw new Error("invalid scalar: out of range");
      let d, p;
      const m = (A) => P.cached(this, A, (v) => ue(U, v));
      if (g) {
        const { k1neg: A, k1: v, k2neg: E, k2: S } = q(b), { p: _, f: C } = m(v), { p: O, f: R } = m(S);
        p = C.add(R), d = K(g.beta, _, O, A, E);
      } else {
        const { p: A, f: v } = m(b);
        d = A, p = v;
      }
      return ue(U, [d, p])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(b) {
      const { endo: g } = e, d = this;
      if (!o.isValid(b))
        throw new Error("invalid scalar: out of range");
      if (b === ot || d.is0())
        return U.ZERO;
      if (b === Bt)
        return d;
      if (P.hasCache(this))
        return this.multiply(b);
      if (g) {
        const { k1neg: p, k1: m, k2neg: A, k2: v } = q(b), { p1: E, p2: S } = Br(U, d, m, v);
        return K(g.beta, E, S, p, A);
      } else
        return P.unsafe(d, b);
    }
    multiplyAndAddUnsafe(b, g, d) {
      const p = this.multiplyUnsafe(g).add(b.multiplyUnsafe(d));
      return p.is0() ? void 0 : p;
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(b) {
      return X(this, b);
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: b } = e;
      return i === Bt ? !0 : b ? b(U, this) : P.unsafe(this, c).is0();
    }
    clearCofactor() {
      const { clearCofactor: b } = e;
      return i === Bt ? this : b ? b(U, this) : this.multiplyUnsafe(i);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(i).is0();
    }
    toBytes(b = !0) {
      return Gt(b, "isCompressed"), this.assertValidity(), u(U, this, b);
    }
    toHex(b = !0) {
      return Et(this.toBytes(b));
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
      return ue(U, b);
    }
    static msm(b, g) {
      return vr(U, o, b, g);
    }
    static fromPrivateKey(b) {
      return U.BASE.multiply(gt(o, b));
    }
  }
  U.BASE = new U(s.Gx, s.Gy, n.ONE), U.ZERO = new U(n.ZERO, n.ONE, n.ZERO), U.Fp = n, U.Fn = o;
  const tt = o.BITS, P = new Er(U, e.endo ? Math.ceil(tt / 2) : tt);
  return U.BASE.precompute(8), U;
}
function Nn(t) {
  return Uint8Array.of(t ? 2 : 3);
}
function Rn(t, e) {
  return {
    secretKey: e.BYTES,
    publicKey: 1 + t.BYTES,
    publicKeyUncompressed: 1 + 2 * t.BYTES,
    publicKeyHasPrefix: !0,
    signature: 2 * e.BYTES
  };
}
function Hr(t, e = {}) {
  const { Fn: r } = t, n = e.randomBytes || re, o = Object.assign(Rn(t.Fp, r), { seed: Sn(r.ORDER) });
  function s(u) {
    try {
      return !!gt(r, u);
    } catch {
      return !1;
    }
  }
  function i(u, y) {
    const { publicKey: x, publicKeyUncompressed: I } = o;
    try {
      const N = u.length;
      return y === !0 && N !== x || y === !1 && N !== I ? !1 : !!t.fromBytes(u);
    } catch {
      return !1;
    }
  }
  function c(u = n(o.seed)) {
    return In(dt(u, o.seed, "seed"), r.ORDER);
  }
  function f(u, y = !0) {
    return t.BASE.multiply(gt(r, u)).toBytes(y);
  }
  function l(u) {
    const y = c(u);
    return { secretKey: y, publicKey: f(y) };
  }
  function w(u) {
    if (typeof u == "bigint")
      return !1;
    if (u instanceof t)
      return !0;
    const { secretKey: y, publicKey: x, publicKeyUncompressed: I } = o;
    if (r.allowedLengths || y === x)
      return;
    const N = T("key", u).length;
    return N === x || N === I;
  }
  function h(u, y, x = !0) {
    if (w(u) === !0)
      throw new Error("first arg must be private key");
    if (w(y) === !1)
      throw new Error("second arg must be public key");
    const I = gt(r, u);
    return t.fromHex(y).multiply(I).toBytes(x);
  }
  return Object.freeze({ getPublicKey: f, getSharedSecret: h, keygen: l, Point: t, utils: {
    isValidSecretKey: s,
    isValidPublicKey: i,
    randomSecretKey: c,
    // TODO: remove
    isValidPrivateKey: s,
    randomPrivateKey: c,
    normPrivateKeyToScalar: (u) => gt(r, u),
    precompute(u = 8, y = t.BASE) {
      return y.precompute(u, !1);
    }
  }, lengths: o });
}
function Nr(t, e, r = {}) {
  ne(e), Ie(r, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const n = r.randomBytes || re, o = r.hmac || ((g, ...d) => kt(e, g, Q(...d))), { Fp: s, Fn: i } = t, { ORDER: c, BITS: f } = i, { keygen: l, getPublicKey: w, getSharedSecret: h, utils: a, lengths: u } = Hr(t, r), y = {
    prehash: !1,
    lowS: typeof r.lowS == "boolean" ? r.lowS : !1,
    format: void 0,
    //'compact' as ECDSASigFormat,
    extraEntropy: !1
  }, x = "compact";
  function I(g) {
    const d = c >> Bt;
    return g > d;
  }
  function N(g, d) {
    if (!i.isValidNot0(d))
      throw new Error(`invalid signature ${g}: out of range 1..Point.Fn.ORDER`);
    return d;
  }
  function z(g, d) {
    xe(d);
    const p = u.signature, m = d === "compact" ? p : d === "recovered" ? p + 1 : void 0;
    return dt(g, m, `${d} signature`);
  }
  class B {
    constructor(d, p, m) {
      this.r = N("r", d), this.s = N("s", p), m != null && (this.recovery = m), Object.freeze(this);
    }
    static fromBytes(d, p = x) {
      z(d, p);
      let m;
      if (p === "der") {
        const { r: S, s: _ } = rt.toSig(dt(d));
        return new B(S, _);
      }
      p === "recovered" && (m = d[0], p = "compact", d = d.subarray(1));
      const A = i.BYTES, v = d.subarray(0, A), E = d.subarray(A, A * 2);
      return new B(i.fromBytes(v), i.fromBytes(E), m);
    }
    static fromHex(d, p) {
      return this.fromBytes(jt(d), p);
    }
    addRecoveryBit(d) {
      return new B(this.r, this.s, d);
    }
    recoverPublicKey(d) {
      const p = s.ORDER, { r: m, s: A, recovery: v } = this;
      if (v == null || ![0, 1, 2, 3].includes(v))
        throw new Error("recovery id invalid");
      if (c * Hn < p && v > 1)
        throw new Error("recovery id is ambiguous for h>1 curve");
      const S = v === 2 || v === 3 ? m + c : m;
      if (!s.isValid(S))
        throw new Error("recovery id 2 or 3 invalid");
      const _ = s.toBytes(S), C = t.fromBytes(Q(Nn((v & 1) === 0), _)), O = i.inv(S), R = q(T("msgHash", d)), $ = i.create(-R * O), L = i.create(A * O), F = t.BASE.multiplyUnsafe($).add(C.multiplyUnsafe(L));
      if (F.is0())
        throw new Error("point at infinify");
      return F.assertValidity(), F;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return I(this.s);
    }
    toBytes(d = x) {
      if (xe(d), d === "der")
        return jt(rt.hexFromSig(this));
      const p = i.toBytes(this.r), m = i.toBytes(this.s);
      if (d === "recovered") {
        if (this.recovery == null)
          throw new Error("recovery bit must be present");
        return Q(Uint8Array.of(this.recovery), p, m);
      }
      return Q(p, m);
    }
    toHex(d) {
      return Et(this.toBytes(d));
    }
    // TODO: remove
    assertValidity() {
    }
    static fromCompact(d) {
      return B.fromBytes(T("sig", d), "compact");
    }
    static fromDER(d) {
      return B.fromBytes(T("sig", d), "der");
    }
    normalizeS() {
      return this.hasHighS() ? new B(this.r, i.neg(this.s), this.recovery) : this;
    }
    toDERRawBytes() {
      return this.toBytes("der");
    }
    toDERHex() {
      return Et(this.toBytes("der"));
    }
    toCompactRawBytes() {
      return this.toBytes("compact");
    }
    toCompactHex() {
      return Et(this.toBytes("compact"));
    }
  }
  const V = r.bits2int || function(d) {
    if (d.length > 8192)
      throw new Error("input is too large");
    const p = It(d), m = d.length * 8 - f;
    return m > 0 ? p >> BigInt(m) : p;
  }, q = r.bits2int_modN || function(d) {
    return i.create(V(d));
  }, X = Ct(f);
  function st(g) {
    return ar("num < 2^" + f, g, ot, X), i.toBytes(g);
  }
  function K(g, d) {
    return dt(g, void 0, "message"), d ? dt(e(g), void 0, "prehashed message") : g;
  }
  function U(g, d, p) {
    if (["recovered", "canonical"].some(($) => $ in p))
      throw new Error("sign() legacy options not supported");
    const { lowS: m, prehash: A, extraEntropy: v } = we(p, y);
    g = K(g, A);
    const E = q(g), S = gt(i, d), _ = [st(S), st(E)];
    if (v != null && v !== !1) {
      const $ = v === !0 ? n(u.secretKey) : v;
      _.push(T("extraEntropy", $));
    }
    const C = Q(..._), O = E;
    function R($) {
      const L = V($);
      if (!i.isValidNot0(L))
        return;
      const F = i.inv(L), k = t.BASE.multiply(L).toAffine(), Z = i.create(k.x);
      if (Z === ot)
        return;
      const Tt = i.create(F * i.create(O + Z * S));
      if (Tt === ot)
        return;
      let Le = (k.x === Z ? 0 : 2) | Number(k.y & Bt), Te = Tt;
      return m && I(Tt) && (Te = i.neg(Tt), Le ^= 1), new B(Z, Te, Le);
    }
    return { seed: C, k2sig: R };
  }
  function tt(g, d, p = {}) {
    g = T("message", g);
    const { seed: m, k2sig: A } = U(g, d, p);
    return ur(e.outputLen, i.BYTES, o)(m, A);
  }
  function P(g) {
    let d;
    const p = typeof g == "string" || ee(g), m = !p && g !== null && typeof g == "object" && typeof g.r == "bigint" && typeof g.s == "bigint";
    if (!p && !m)
      throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    if (m)
      d = new B(g.r, g.s);
    else if (p) {
      try {
        d = B.fromBytes(T("sig", g), "der");
      } catch (A) {
        if (!(A instanceof rt.Err))
          throw A;
      }
      if (!d)
        try {
          d = B.fromBytes(T("sig", g), "compact");
        } catch {
          return !1;
        }
    }
    return d || !1;
  }
  function H(g, d, p, m = {}) {
    const { lowS: A, prehash: v, format: E } = we(m, y);
    if (p = T("publicKey", p), d = K(T("message", d), v), "strict" in m)
      throw new Error("options.strict was renamed to lowS");
    const S = E === void 0 ? P(g) : B.fromBytes(T("sig", g), E);
    if (S === !1)
      return !1;
    try {
      const _ = t.fromBytes(p);
      if (A && S.hasHighS())
        return !1;
      const { r: C, s: O } = S, R = q(d), $ = i.inv(O), L = i.create(R * $), F = i.create(C * $), k = t.BASE.multiplyUnsafe(L).add(_.multiplyUnsafe(F));
      return k.is0() ? !1 : i.create(k.x) === C;
    } catch {
      return !1;
    }
  }
  function b(g, d, p = {}) {
    const { prehash: m } = we(p, y);
    return d = K(d, m), B.fromBytes(g, "recovered").recoverPublicKey(d).toBytes();
  }
  return Object.freeze({
    keygen: l,
    getPublicKey: w,
    getSharedSecret: h,
    utils: a,
    lengths: u,
    Point: t,
    sign: tt,
    verify: H,
    recoverPublicKey: b,
    Signature: B,
    hash: e
  });
}
function Rr(t) {
  const e = {
    a: t.a,
    b: t.b,
    p: t.Fp.ORDER,
    n: t.n,
    h: t.h,
    Gx: t.Gx,
    Gy: t.Gy
  }, r = t.Fp;
  let n = t.allowedPrivateKeyLengths ? Array.from(new Set(t.allowedPrivateKeyLengths.map((i) => Math.ceil(i / 2)))) : void 0;
  const o = Lt(e.n, {
    BITS: t.nBitLength,
    allowedLengths: n,
    modFromBytes: t.wrapPrivateKey
  }), s = {
    Fp: r,
    Fn: o,
    allowInfinityPoint: t.allowInfinityPoint,
    endo: t.endo,
    isTorsionFree: t.isTorsionFree,
    clearCofactor: t.clearCofactor,
    fromBytes: t.fromBytes,
    toBytes: t.toBytes
  };
  return { CURVE: e, curveOpts: s };
}
function Or(t) {
  const { CURVE: e, curveOpts: r } = Rr(t), n = {
    hmac: t.hmac,
    randomBytes: t.randomBytes,
    lowS: t.lowS,
    bits2int: t.bits2int,
    bits2int_modN: t.bits2int_modN
  };
  return { CURVE: e, curveOpts: r, hash: t.hash, ecdsaOpts: n };
}
function $r(t, e) {
  const r = e.Point;
  return Object.assign({}, e, {
    ProjectivePoint: r,
    CURVE: Object.assign({}, t, vn(r.Fn.ORDER, r.Fn.BITS))
  });
}
function kr(t) {
  const { CURVE: e, curveOpts: r, hash: n, ecdsaOpts: o } = Or(t), s = _r(e, r), i = Nr(s, n, o);
  return $r(t, i);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function Cr(t, e) {
  const r = (n) => kr({ ...t, hash: n });
  return { ...r(e), create: r };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const At = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, Lr = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, Tr = /* @__PURE__ */ BigInt(0), Pe = /* @__PURE__ */ BigInt(1), me = /* @__PURE__ */ BigInt(2);
function qr(t) {
  const e = At.p, r = BigInt(3), n = BigInt(6), o = BigInt(11), s = BigInt(22), i = BigInt(23), c = BigInt(44), f = BigInt(88), l = t * t * t % e, w = l * l * t % e, h = G(w, r, e) * w % e, a = G(h, r, e) * w % e, u = G(a, me, e) * l % e, y = G(u, o, e) * u % e, x = G(y, s, e) * y % e, I = G(x, c, e) * x % e, N = G(I, f, e) * I % e, z = G(N, c, e) * x % e, B = G(z, r, e) * w % e, V = G(B, i, e) * y % e, q = G(V, n, e) * l % e, X = G(q, me, e);
  if (!Pt.eql(Pt.sqr(X), t))
    throw new Error("Cannot find square root");
  return X;
}
const Pt = Lt(At.p, { sqrt: qr }), se = Cr({ ...At, Fp: Pt, lowS: !0, endo: Lr }, ut), We = {};
function Wt(t, ...e) {
  let r = We[t];
  if (r === void 0) {
    const n = ut(Ae(t));
    r = Q(n, n), We[t] = r;
  }
  return ut(Q(r, ...e));
}
const _e = (t) => t.toBytes(!0).slice(1), Ut = se.Point, He = (t) => t % me === Tr;
function Ee(t) {
  const { Fn: e, BASE: r } = Ut, n = gt(e, t), o = r.multiply(n);
  return { scalar: He(o.y) ? n : e.neg(n), bytes: _e(o) };
}
function On(t) {
  const e = Pt;
  if (!e.isValidNot0(t))
    throw new Error("invalid x: Fail if x ≥ p");
  const r = e.create(t * t), n = e.create(r * t + BigInt(7));
  let o = e.sqrt(n);
  He(o) || (o = e.neg(o));
  const s = Ut.fromAffine({ x: t, y: o });
  return s.assertValidity(), s;
}
const Nt = It;
function $n(...t) {
  return Ut.Fn.create(Nt(Wt("BIP0340/challenge", ...t)));
}
function Xe(t) {
  return Ee(t).bytes;
}
function Vr(t, e, r = re(32)) {
  const { Fn: n } = Ut, o = T("message", t), { bytes: s, scalar: i } = Ee(e), c = T("auxRand", r, 32), f = n.toBytes(i ^ Nt(Wt("BIP0340/aux", c))), l = Wt("BIP0340/nonce", f, s, o), { bytes: w, scalar: h } = Ee(l), a = $n(w, s, o), u = new Uint8Array(64);
  if (u.set(w, 0), u.set(n.toBytes(n.create(h + a * i)), 32), !kn(u, o, s))
    throw new Error("sign: Invalid signature produced");
  return u;
}
function kn(t, e, r) {
  const { Fn: n, BASE: o } = Ut, s = T("signature", t, 64), i = T("message", e), c = T("publicKey", r, 32);
  try {
    const f = On(Nt(c)), l = Nt(s.subarray(0, 32));
    if (!pe(l, Pe, At.p))
      return !1;
    const w = Nt(s.subarray(32, 64));
    if (!pe(w, Pe, At.n))
      return !1;
    const h = $n(n.toBytes(l), _e(f), i), a = o.multiplyUnsafe(w).add(f.multiplyUnsafe(n.neg(h))), { x: u, y } = a.toAffine();
    return !(a.is0() || !He(y) || u !== l);
  } catch {
    return !1;
  }
}
const Ne = /* @__PURE__ */ (() => {
  const r = (o = re(48)) => In(o, At.n);
  se.utils.randomSecretKey;
  function n(o) {
    const s = r(o);
    return { secretKey: s, publicKey: Xe(s) };
  }
  return {
    keygen: n,
    getPublicKey: Xe,
    sign: Vr,
    verify: kn,
    Point: Ut,
    utils: {
      randomSecretKey: r,
      randomPrivateKey: r,
      taggedHash: Wt,
      // TODO: remove
      lift_x: On,
      pointToBytes: _e,
      numberToBytesBE: oe,
      bytesToNumberBE: It,
      mod: Y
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
function ie(t) {
  let e = "";
  for (const r of t)
    e += r.toString(16).padStart(2, "0");
  return e;
}
function Rt(t) {
  if (t.length % 2 !== 0)
    throw new Error("Invalid hex string length.");
  const e = new Uint8Array(t.length / 2);
  for (let r = 0; r < e.length; r++)
    e[r] = parseInt(t.slice(r * 2, r * 2 + 2), 16);
  return e;
}
const W = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function bo(t) {
  let e = "", r = 0;
  for (; r + 2 < t.length; r += 3) {
    const o = t[r], s = t[r + 1], i = t[r + 2];
    e += W[o >> 2], e += W[(o & 3) << 4 | s >> 4], e += W[(s & 15) << 2 | i >> 6], e += W[i & 63];
  }
  const n = t.length - r;
  if (n === 1) {
    const o = t[r];
    e += W[o >> 2], e += W[(o & 3) << 4];
  } else if (n === 2) {
    const o = t[r], s = t[r + 1];
    e += W[o >> 2], e += W[(o & 3) << 4 | s >> 4], e += W[(s & 15) << 2];
  }
  return e;
}
const Kr = (() => {
  const t = {};
  for (let e = 0; e < W.length; e++)
    t[W[e]] = e;
  return t;
})();
function yo(t) {
  const e = t.replace(/=+$/u, ""), r = [];
  let n = 0, o = 0;
  for (const s of e) {
    const i = Kr[s];
    if (i === void 0)
      throw new Error("Invalid base64url character.");
    n = n << 6 | i, o += 6, o >= 8 && (o -= 8, r.push(n >> o & 255));
  }
  return new Uint8Array(r);
}
function ce(t) {
  return new TextEncoder().encode(t);
}
function po(t) {
  return new TextDecoder("utf-8", { fatal: !0 }).decode(t);
}
function Zr(...t) {
  const e = t.reduce((o, s) => o + s.length, 0), r = new Uint8Array(e);
  let n = 0;
  for (const o of t)
    r.set(o, n), n += o.length;
  return r;
}
function xo(t, e) {
  if (t.length !== e.length)
    return !1;
  let r = 0;
  for (let n = 0; n < t.length; n++)
    r |= t[n] ^ e[n];
  return r === 0;
}
const Dr = se.CURVE.n;
function Mr(t) {
  if (t.length !== 32)
    return !1;
  let e = 0n;
  for (const r of t)
    e = e << 8n | BigInt(r);
  return e >= 1n && e < Dr;
}
function mo() {
  for (; ; ) {
    const t = Dn(32);
    if (Mr(t))
      return t;
  }
}
function zr(t) {
  return Ne.getPublicKey(t);
}
function Eo(t) {
  return ie(zr(t));
}
function Fr(t, e) {
  return Ne.sign(t, e);
}
function jr(t, e, r) {
  try {
    return Ne.verify(t, e, r);
  } catch {
    return !1;
  }
}
function Gr(t) {
  return JSON.stringify([0, t.pubkey, t.created_at, t.kind, t.tags, t.content]);
}
function Cn(t) {
  return ie(ut(ce(Gr(t))));
}
function Bo(t, e) {
  const r = Cn(t), n = ie(Fr(Rt(r), e));
  return { ...t, id: r, sig: n };
}
function vo(t) {
  return Ln(t) && Tn(t);
}
function Ln(t) {
  if (typeof t != "object" || t === null || Array.isArray(t))
    return !1;
  const e = t;
  if (typeof e.id != "string" || typeof e.pubkey != "string" || typeof e.sig != "string" || typeof e.content != "string" || !Number.isSafeInteger(e.created_at) || e.created_at < 0 || !Number.isSafeInteger(e.kind) || e.kind < 0 || e.kind > 65535 || !Array.isArray(e.tags) || !e.tags.every((n) => Array.isArray(n) && n.every((o) => typeof o == "string")) || !/^[0-9a-f]{64}$/u.test(e.id) || !/^[0-9a-f]{64}$/u.test(e.pubkey) || !/^[0-9a-f]{128}$/u.test(e.sig))
    return !1;
  const r = e;
  return Cn(r) === r.id;
}
function Tn(t) {
  try {
    return jr(Rt(t.sig), Rt(t.id), Rt(t.pubkey));
  } catch {
    return !1;
  }
}
function Ao(t, e) {
  return t.created_at !== e.created_at ? t.created_at > e.created_at ? 1 : -1 : t.id === e.id ? 0 : t.id < e.id ? 1 : -1;
}
function So(t, e) {
  return t.tags.find((r) => r[0] === e)?.[1];
}
const Yr = 5e3;
function Pr(t = {}) {
  const e = t.kept ?? Yr, r = t.signatureValid ?? Tn, n = /* @__PURE__ */ new Map();
  return {
    check(o) {
      if (!Ln(o))
        return null;
      const s = n.get(o.id);
      if (s)
        return s.sig === o.sig ? s : null;
      if (!r(o))
        return null;
      for (n.set(o.id, o); n.size > e; )
        n.delete(n.keys().next().value);
      return o;
    },
    size: () => n.size
  };
}
const Io = Pr();
/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function St(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function Wr(t, ...e) {
  if (!St(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function qn(t, e) {
  return Array.isArray(e) ? e.length === 0 ? !0 : t ? e.every((r) => typeof r == "string") : e.every((r) => Number.isSafeInteger(r)) : !1;
}
function Vn(t) {
  if (typeof t != "function")
    throw new Error("function expected");
  return !0;
}
function yt(t, e) {
  if (typeof e != "string")
    throw new Error(`${t}: string expected`);
  return !0;
}
function _t(t) {
  if (!Number.isSafeInteger(t))
    throw new Error(`invalid integer: ${t}`);
}
function Xt(t) {
  if (!Array.isArray(t))
    throw new Error("array expected");
}
function Jt(t, e) {
  if (!qn(!0, e))
    throw new Error(`${t}: array of strings expected`);
}
function Re(t, e) {
  if (!qn(!1, e))
    throw new Error(`${t}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function Oe(...t) {
  const e = (s) => s, r = (s, i) => (c) => s(i(c)), n = t.map((s) => s.encode).reduceRight(r, e), o = t.map((s) => s.decode).reduce(r, e);
  return { encode: n, decode: o };
}
// @__NO_SIDE_EFFECTS__
function $e(t) {
  const e = typeof t == "string" ? t.split("") : t, r = e.length;
  Jt("alphabet", e);
  const n = new Map(e.map((o, s) => [o, s]));
  return {
    encode: (o) => (Xt(o), o.map((s) => {
      if (!Number.isSafeInteger(s) || s < 0 || s >= r)
        throw new Error(`alphabet.encode: digit index outside alphabet "${s}". Allowed: ${t}`);
      return e[s];
    })),
    decode: (o) => (Xt(o), o.map((s) => {
      yt("alphabet.decode", s);
      const i = n.get(s);
      if (i === void 0)
        throw new Error(`Unknown letter: "${s}". Allowed: ${t}`);
      return i;
    }))
  };
}
// @__NO_SIDE_EFFECTS__
function ke(t = "") {
  return yt("join", t), {
    encode: (e) => (Jt("join.decode", e), e.join(t)),
    decode: (e) => (yt("join.decode", e), e.split(t))
  };
}
// @__NO_SIDE_EFFECTS__
function Kn(t, e = "=") {
  return _t(t), yt("padding", e), {
    encode(r) {
      for (Jt("padding.encode", r); r.length * t % 8; )
        r.push(e);
      return r;
    },
    decode(r) {
      Jt("padding.decode", r);
      let n = r.length;
      if (n * t % 8)
        throw new Error("padding: invalid, string should have whole number of bytes");
      for (; n > 0 && r[n - 1] === e; n--)
        if ((n - 1) * t % 8 === 0)
          throw new Error("padding: invalid, string has too much padding");
      return r.slice(0, n);
    }
  };
}
function Be(t, e, r) {
  if (e < 2)
    throw new Error(`convertRadix: invalid from=${e}, base cannot be less than 2`);
  if (r < 2)
    throw new Error(`convertRadix: invalid to=${r}, base cannot be less than 2`);
  if (Xt(t), !t.length)
    return [];
  let n = 0;
  const o = [], s = Array.from(t, (c) => {
    if (_t(c), c < 0 || c >= e)
      throw new Error(`invalid integer: ${c}`);
    return c;
  }), i = s.length;
  for (; ; ) {
    let c = 0, f = !0;
    for (let l = n; l < i; l++) {
      const w = s[l], h = e * c, a = h + w;
      if (!Number.isSafeInteger(a) || h / e !== c || a - w !== h)
        throw new Error("convertRadix: carry overflow");
      const u = a / r;
      c = a % r;
      const y = Math.floor(u);
      if (s[l] = y, !Number.isSafeInteger(y) || y * r + c !== a)
        throw new Error("convertRadix: carry overflow");
      if (f)
        y ? f = !1 : n = l;
      else continue;
    }
    if (o.push(c), f)
      break;
  }
  for (let c = 0; c < t.length - 1 && t[c] === 0; c++)
    o.push(0);
  return o.reverse();
}
const Zn = (t, e) => e === 0 ? t : Zn(e, t % e), Qt = /* @__NO_SIDE_EFFECTS__ */ (t, e) => t + (e - Zn(t, e)), Mt = /* @__PURE__ */ (() => {
  let t = [];
  for (let e = 0; e < 40; e++)
    t.push(2 ** e);
  return t;
})();
function te(t, e, r, n) {
  if (Xt(t), e <= 0 || e > 32)
    throw new Error(`convertRadix2: wrong from=${e}`);
  if (r <= 0 || r > 32)
    throw new Error(`convertRadix2: wrong to=${r}`);
  if (/* @__PURE__ */ Qt(e, r) > 32)
    throw new Error(`convertRadix2: carry overflow from=${e} to=${r} carryBits=${/* @__PURE__ */ Qt(e, r)}`);
  let o = 0, s = 0;
  const i = Mt[e], c = Mt[r] - 1, f = [];
  for (const l of t) {
    if (_t(l), l >= i)
      throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);
    if (o = o << e | l, s + e > 32)
      throw new Error(`convertRadix2: carry overflow pos=${s} from=${e}`);
    for (s += e; s >= r; s -= r)
      f.push((o >> s - r & c) >>> 0);
    const w = Mt[s];
    if (w === void 0)
      throw new Error("invalid carry");
    o &= w - 1;
  }
  if (o = o << r - s & c, !n && s >= e)
    throw new Error("Excess padding");
  if (!n && o > 0)
    throw new Error(`Non-zero padding: ${o}`);
  return n && s > 0 && f.push(o >>> 0), f;
}
// @__NO_SIDE_EFFECTS__
function Xr(t) {
  _t(t);
  const e = 2 ** 8;
  return {
    encode: (r) => {
      if (!St(r))
        throw new Error("radix.encode input should be Uint8Array");
      return Be(Array.from(r), e, t);
    },
    decode: (r) => (Re("radix.decode", r), Uint8Array.from(Be(r, t, e)))
  };
}
// @__NO_SIDE_EFFECTS__
function Ce(t, e = !1) {
  if (_t(t), t <= 0 || t > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ Qt(8, t) > 32 || /* @__PURE__ */ Qt(t, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (r) => {
      if (!St(r))
        throw new Error("radix2.encode input should be Uint8Array");
      return te(Array.from(r), 8, t, !e);
    },
    decode: (r) => (Re("radix2.decode", r), Uint8Array.from(te(r, t, 8, e)))
  };
}
function Je(t) {
  return Vn(t), function(...e) {
    try {
      return t.apply(null, e);
    } catch {
    }
  };
}
function Jr(t, e) {
  return _t(t), Vn(e), {
    encode(r) {
      if (!St(r))
        throw new Error("checksum.encode: input should be Uint8Array");
      const n = e(r).slice(0, t), o = new Uint8Array(r.length + t);
      return o.set(r), o.set(n, r.length), o;
    },
    decode(r) {
      if (!St(r))
        throw new Error("checksum.decode: input should be Uint8Array");
      const n = r.slice(0, -t), o = r.slice(-t), s = e(n).slice(0, t);
      for (let i = 0; i < t; i++)
        if (s[i] !== o[i])
          throw new Error("Invalid checksum");
      return n;
    }
  };
}
const Uo = {
  alphabet: $e,
  chain: Oe,
  checksum: Jr,
  convertRadix: Be,
  convertRadix2: te,
  radix: Xr,
  radix2: Ce,
  join: ke,
  padding: Kn
}, Qr = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", to = (t, e) => {
  yt("base64", t);
  const r = /^[A-Za-z0-9=+/]+$/, n = "base64";
  if (t.length > 0 && !r.test(t))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(t, { alphabet: n, lastChunkHandling: "strict" });
}, _o = Qr ? {
  encode(t) {
    return Wr(t), t.toBase64();
  },
  decode(t) {
    return to(t);
  }
} : /* @__PURE__ */ Oe(/* @__PURE__ */ Ce(6), /* @__PURE__ */ $e("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ Kn(6), /* @__PURE__ */ ke("")), ve = /* @__PURE__ */ Oe(/* @__PURE__ */ $e("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), /* @__PURE__ */ ke("")), Qe = [996825010, 642813549, 513874426, 1027748829, 705979059];
function Ht(t) {
  const e = t >> 25;
  let r = (t & 33554431) << 5;
  for (let n = 0; n < Qe.length; n++)
    (e >> n & 1) === 1 && (r ^= Qe[n]);
  return r;
}
function tn(t, e, r = 1) {
  const n = t.length;
  let o = 1;
  for (let s = 0; s < n; s++) {
    const i = t.charCodeAt(s);
    if (i < 33 || i > 126)
      throw new Error(`Invalid prefix (${t})`);
    o = Ht(o) ^ i >> 5;
  }
  o = Ht(o);
  for (let s = 0; s < n; s++)
    o = Ht(o) ^ t.charCodeAt(s) & 31;
  for (let s of e)
    o = Ht(o) ^ s;
  for (let s = 0; s < 6; s++)
    o = Ht(o);
  return o ^= r, ve.encode(te([o % Mt[30]], 30, 5, !1));
}
// @__NO_SIDE_EFFECTS__
function eo(t) {
  const e = t === "bech32" ? 1 : 734539939, r = /* @__PURE__ */ Ce(5), n = r.decode, o = r.encode, s = Je(n);
  function i(h, a, u = 90) {
    yt("bech32.encode prefix", h), St(a) && (a = Array.from(a)), Re("bech32.encode", a);
    const y = h.length;
    if (y === 0)
      throw new TypeError(`Invalid prefix length ${y}`);
    const x = y + 7 + a.length;
    if (u !== !1 && x > u)
      throw new TypeError(`Length ${x} exceeds limit ${u}`);
    const I = h.toLowerCase(), N = tn(I, a, e);
    return `${I}1${ve.encode(a)}${N}`;
  }
  function c(h, a = 90) {
    yt("bech32.decode input", h);
    const u = h.length;
    if (u < 8 || a !== !1 && u > a)
      throw new TypeError(`invalid string length: ${u} (${h}). Expected (8..${a})`);
    const y = h.toLowerCase();
    if (h !== y && h !== h.toUpperCase())
      throw new Error("String must be lowercase or uppercase");
    const x = y.lastIndexOf("1");
    if (x === 0 || x === -1)
      throw new Error('Letter "1" must be present between prefix and data only');
    const I = y.slice(0, x), N = y.slice(x + 1);
    if (N.length < 6)
      throw new Error("Data must be at least 6 characters long");
    const z = ve.decode(N).slice(0, -6), B = tn(I, z, e);
    if (!N.endsWith(B))
      throw new Error(`Invalid checksum in ${h}: expected "${B}"`);
    return { prefix: I, words: z };
  }
  const f = Je(c);
  function l(h) {
    const { prefix: a, words: u } = c(h, !1);
    return { prefix: a, words: u, bytes: n(u) };
  }
  function w(h, a) {
    return i(h, o(a));
  }
  return {
    encode: i,
    decode: c,
    encodeFromBytes: w,
    decodeToBytes: l,
    decodeUnsafe: f,
    fromWords: n,
    fromWordsUnsafe: s,
    toWords: o
  };
}
const $t = /* @__PURE__ */ eo("bech32");
function Ho(t) {
  return $t.encodeFromBytes("npub", Rt(t));
}
function No(t) {
  return $t.encodeFromBytes("nsec", t);
}
function Ro(t) {
  const { prefix: e, bytes: r } = $t.decodeToBytes(t);
  if (e !== "nsec" || r.length !== 32)
    throw new Error("Not a valid nsec.");
  return r;
}
const en = 2e3;
function Oo(t) {
  if (typeof t != "string" || t.length > en || !t.startsWith("naddr1"))
    return null;
  let e;
  try {
    const c = $t.decode(t, en);
    if (c.prefix !== "naddr")
      return null;
    e = $t.fromWords(c.words);
  } catch {
    return null;
  }
  const r = new TextDecoder("utf-8", { fatal: !0 });
  let n, o, s;
  const i = [];
  try {
    for (let c = 0; c < e.length; ) {
      const f = e[c], l = e[c + 1];
      if (l === void 0 || c + 2 + l > e.length)
        return null;
      const w = e.slice(c + 2, c + 2 + l);
      f === 0 ? n = r.decode(w) : f === 1 ? i.push(r.decode(w)) : f === 2 && l === 32 ? o = ie(w) : f === 3 && l === 4 && (s = (w[0] << 24 | w[1] << 16 | w[2] << 8 | w[3]) >>> 0), c += 2 + l;
    }
  } catch {
    return null;
  }
  return n !== void 0 && o !== void 0 && s !== void 0 ? { kind: s, pubkey: o, identifier: n, relays: i } : null;
}
function no(t, e, r) {
  return ne(t), r === void 0 && (r = new Uint8Array(t.outputLen)), kt(t, Ot(r), Ot(e));
}
const ge = /* @__PURE__ */ Uint8Array.from([0]), nn = /* @__PURE__ */ Uint8Array.of();
function ro(t, e, r, n = 32) {
  ne(t), zt(n);
  const o = t.outputLen;
  if (n > 255 * o)
    throw new Error("Length should be <= 255*HashLen");
  const s = Math.ceil(n / o);
  r === void 0 && (r = nn);
  const i = new Uint8Array(s * o), c = kt.create(t, e), f = c._cloneInto(), l = new Uint8Array(c.outputLen);
  for (let w = 0; w < s; w++)
    ge[0] = w + 1, f.update(w === 0 ? nn : l).update(r).update(ge).digestInto(l), i.set(l, o * w), c._cloneInto(f);
  return c.destroy(), f.destroy(), bt(l, ge), i.slice(0, n);
}
function $o(t, e) {
  return no(ut, e, t);
}
function oo(t, e, r) {
  const n = typeof e == "string" ? ce(e) : e;
  return ro(ut, t, n, r);
}
function ko(t) {
  return ut(ce(t));
}
function Co(t, e) {
  return kt(ut, t, e);
}
const so = se.CURVE.n;
function io(t) {
  let e = 0n;
  for (const r of t)
    e = e << 8n | BigInt(r);
  return e;
}
function co(t) {
  const e = new Uint8Array(32);
  let r = t;
  for (let n = 31; n >= 0; n--)
    e[n] = Number(r & 0xffn), r >>= 8n;
  return e;
}
function Lo(t, e) {
  const r = ce(e);
  for (let n = 0; n <= 255; n++) {
    const o = Zr(r, new Uint8Array([0, n])), s = oo(t, o, 32), i = io(s);
    if (i >= 1n && i < so)
      return { scalar: co(i), counter: n };
  }
  throw new Error("ScalarExpand: exhausted 256 counters without a valid scalar (should not happen in practice).");
}
var be, rn;
function fo() {
  return rn || (rn = 1, be = function t(e) {
    if (typeof e == "number" && isNaN(e))
      throw new Error("NaN is not allowed");
    if (typeof e == "number" && !isFinite(e))
      throw new Error("Infinity is not allowed");
    return e === null || typeof e != "object" ? JSON.stringify(e) : e.toJSON instanceof Function ? t(e.toJSON()) : Array.isArray(e) ? `[${e.reduce((o, s, i) => `${o}${i === 0 ? "" : ","}${t(s === void 0 || typeof s == "symbol" ? null : s)}`, "")}]` : `{${Object.keys(e).sort().reduce((n, o) => {
      if (e[o] === void 0 || typeof e[o] == "symbol")
        return n;
      const s = n.length === 0 ? "" : ",";
      return `${n}${s}${t(o)}:${t(e[o])}`;
    }, "")}}`;
  }), be;
}
var ao = fo();
const To = /* @__PURE__ */ Mn(ao);
export {
  ne as A,
  wo as B,
  zt as C,
  ho as D,
  bt as E,
  go as F,
  lt as G,
  Uo as H,
  To as I,
  Lo as J,
  Mr as K,
  Ro as L,
  Ao as M,
  mo as N,
  No as O,
  oo as a,
  ie as b,
  bo as c,
  yo as d,
  Ho as e,
  Zr as f,
  Rt as g,
  $o as h,
  _o as i,
  xo as j,
  po as k,
  ko as l,
  kt as m,
  ut as n,
  Co as o,
  Oo as p,
  Cn as q,
  Eo as r,
  se as s,
  Bo as t,
  ce as u,
  vo as v,
  Io as w,
  So as x,
  fe as y,
  lo as z
};
