import { E as Ht, F as Xn, G as bs, h as ws, u as ft, W as As, C as vs, k as ks, w as Ss, A as Is, j as qn, v as J, d as Es, X as _s, T as Zn, c as mt, b as $s, r as Qn } from "./bitlogin-shared-PoPVOL8o.js";
import { a as Ns } from "./bitlogin-shared-PTIqjWaJ.js";
/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function $e(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function Os(t, ...e) {
  if (!$e(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function er(t, e) {
  return Array.isArray(e) ? e.length === 0 ? !0 : t ? e.every((n) => typeof n == "string") : e.every((n) => Number.isSafeInteger(n)) : !1;
}
function tr(t) {
  if (typeof t != "function")
    throw new Error("function expected");
  return !0;
}
function pe(t, e) {
  if (typeof e != "string")
    throw new Error(`${t}: string expected`);
  return !0;
}
function Ne(t) {
  if (!Number.isSafeInteger(t))
    throw new Error(`invalid integer: ${t}`);
}
function qe(t) {
  if (!Array.isArray(t))
    throw new Error("array expected");
}
function Ze(t, e) {
  if (!er(!0, e))
    throw new Error(`${t}: array of strings expected`);
}
function Gt(t, e) {
  if (!er(!1, e))
    throw new Error(`${t}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function Vt(...t) {
  const e = (o) => o, n = (o, i) => (a) => o(i(a)), r = t.map((o) => o.encode).reduceRight(n, e), s = t.map((o) => o.decode).reduce(n, e);
  return { encode: r, decode: s };
}
// @__NO_SIDE_EFFECTS__
function Jt(t) {
  const e = typeof t == "string" ? t.split("") : t, n = e.length;
  Ze("alphabet", e);
  const r = new Map(e.map((s, o) => [s, o]));
  return {
    encode: (s) => (qe(s), s.map((o) => {
      if (!Number.isSafeInteger(o) || o < 0 || o >= n)
        throw new Error(`alphabet.encode: digit index outside alphabet "${o}". Allowed: ${t}`);
      return e[o];
    })),
    decode: (s) => (qe(s), s.map((o) => {
      pe("alphabet.decode", o);
      const i = r.get(o);
      if (i === void 0)
        throw new Error(`Unknown letter: "${o}". Allowed: ${t}`);
      return i;
    }))
  };
}
// @__NO_SIDE_EFFECTS__
function Yt(t = "") {
  return pe("join", t), {
    encode: (e) => (Ze("join.decode", e), e.join(t)),
    decode: (e) => (pe("join.decode", e), e.split(t))
  };
}
// @__NO_SIDE_EFFECTS__
function nr(t, e = "=") {
  return Ne(t), pe("padding", e), {
    encode(n) {
      for (Ze("padding.encode", n); n.length * t % 8; )
        n.push(e);
      return n;
    },
    decode(n) {
      Ze("padding.decode", n);
      let r = n.length;
      if (r * t % 8)
        throw new Error("padding: invalid, string should have whole number of bytes");
      for (; r > 0 && n[r - 1] === e; r--)
        if ((r - 1) * t % 8 === 0)
          throw new Error("padding: invalid, string has too much padding");
      return n.slice(0, r);
    }
  };
}
function bt(t, e, n) {
  if (e < 2)
    throw new Error(`convertRadix: invalid from=${e}, base cannot be less than 2`);
  if (n < 2)
    throw new Error(`convertRadix: invalid to=${n}, base cannot be less than 2`);
  if (qe(t), !t.length)
    return [];
  let r = 0;
  const s = [], o = Array.from(t, (a) => {
    if (Ne(a), a < 0 || a >= e)
      throw new Error(`invalid integer: ${a}`);
    return a;
  }), i = o.length;
  for (; ; ) {
    let a = 0, u = !0;
    for (let l = r; l < i; l++) {
      const c = o[l], f = e * a, h = f + c;
      if (!Number.isSafeInteger(h) || f / e !== a || h - c !== f)
        throw new Error("convertRadix: carry overflow");
      const g = h / n;
      a = h % n;
      const p = Math.floor(g);
      if (o[l] = p, !Number.isSafeInteger(p) || p * n + a !== h)
        throw new Error("convertRadix: carry overflow");
      if (u)
        p ? u = !1 : r = l;
      else continue;
    }
    if (s.push(a), u)
      break;
  }
  for (let a = 0; a < t.length - 1 && t[a] === 0; a++)
    s.push(0);
  return s.reverse();
}
const rr = (t, e) => e === 0 ? t : rr(e, t % e), Qe = /* @__NO_SIDE_EFFECTS__ */ (t, e) => t + (e - rr(t, e)), Xe = /* @__PURE__ */ (() => {
  let t = [];
  for (let e = 0; e < 40; e++)
    t.push(2 ** e);
  return t;
})();
function et(t, e, n, r) {
  if (qe(t), e <= 0 || e > 32)
    throw new Error(`convertRadix2: wrong from=${e}`);
  if (n <= 0 || n > 32)
    throw new Error(`convertRadix2: wrong to=${n}`);
  if (/* @__PURE__ */ Qe(e, n) > 32)
    throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${/* @__PURE__ */ Qe(e, n)}`);
  let s = 0, o = 0;
  const i = Xe[e], a = Xe[n] - 1, u = [];
  for (const l of t) {
    if (Ne(l), l >= i)
      throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);
    if (s = s << e | l, o + e > 32)
      throw new Error(`convertRadix2: carry overflow pos=${o} from=${e}`);
    for (o += e; o >= n; o -= n)
      u.push((s >> o - n & a) >>> 0);
    const c = Xe[o];
    if (c === void 0)
      throw new Error("invalid carry");
    s &= c - 1;
  }
  if (s = s << n - o & a, !r && o >= e)
    throw new Error("Excess padding");
  if (!r && s > 0)
    throw new Error(`Non-zero padding: ${s}`);
  return r && o > 0 && u.push(s >>> 0), u;
}
// @__NO_SIDE_EFFECTS__
function Ts(t) {
  Ne(t);
  const e = 2 ** 8;
  return {
    encode: (n) => {
      if (!$e(n))
        throw new Error("radix.encode input should be Uint8Array");
      return bt(Array.from(n), e, t);
    },
    decode: (n) => (Gt("radix.decode", n), Uint8Array.from(bt(n, t, e)))
  };
}
// @__NO_SIDE_EFFECTS__
function Xt(t, e = !1) {
  if (Ne(t), t <= 0 || t > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ Qe(8, t) > 32 || /* @__PURE__ */ Qe(t, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (n) => {
      if (!$e(n))
        throw new Error("radix2.encode input should be Uint8Array");
      return et(Array.from(n), 8, t, !e);
    },
    decode: (n) => (Gt("radix2.decode", n), Uint8Array.from(et(n, t, 8, e)))
  };
}
function An(t) {
  return tr(t), function(...e) {
    try {
      return t.apply(null, e);
    } catch {
    }
  };
}
function Ls(t, e) {
  return Ne(t), tr(e), {
    encode(n) {
      if (!$e(n))
        throw new Error("checksum.encode: input should be Uint8Array");
      const r = e(n).slice(0, t), s = new Uint8Array(n.length + t);
      return s.set(n), s.set(r, n.length), s;
    },
    decode(n) {
      if (!$e(n))
        throw new Error("checksum.decode: input should be Uint8Array");
      const r = n.slice(0, -t), s = n.slice(-t), o = e(r).slice(0, t);
      for (let i = 0; i < t; i++)
        if (o[i] !== s[i])
          throw new Error("Invalid checksum");
      return r;
    }
  };
}
const Aa = {
  alphabet: Jt,
  chain: Vt,
  checksum: Ls,
  convertRadix: bt,
  convertRadix2: et,
  radix: Ts,
  radix2: Xt,
  join: Yt,
  padding: nr
}, xs = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", Ms = (t, e) => {
  pe("base64", t);
  const n = /^[A-Za-z0-9=+/]+$/, r = "base64";
  if (t.length > 0 && !n.test(t))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(t, { alphabet: r, lastChunkHandling: "strict" });
}, sr = xs ? {
  encode(t) {
    return Os(t), t.toBase64();
  },
  decode(t) {
    return Ms(t);
  }
} : /* @__PURE__ */ Vt(/* @__PURE__ */ Xt(6), /* @__PURE__ */ Jt("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ nr(6), /* @__PURE__ */ Yt("")), wt = /* @__PURE__ */ Vt(/* @__PURE__ */ Jt("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), /* @__PURE__ */ Yt("")), vn = [996825010, 642813549, 513874426, 1027748829, 705979059];
function Oe(t) {
  const e = t >> 25;
  let n = (t & 33554431) << 5;
  for (let r = 0; r < vn.length; r++)
    (e >> r & 1) === 1 && (n ^= vn[r]);
  return n;
}
function kn(t, e, n = 1) {
  const r = t.length;
  let s = 1;
  for (let o = 0; o < r; o++) {
    const i = t.charCodeAt(o);
    if (i < 33 || i > 126)
      throw new Error(`Invalid prefix (${t})`);
    s = Oe(s) ^ i >> 5;
  }
  s = Oe(s);
  for (let o = 0; o < r; o++)
    s = Oe(s) ^ t.charCodeAt(o) & 31;
  for (let o of e)
    s = Oe(s) ^ o;
  for (let o = 0; o < 6; o++)
    s = Oe(s);
  return s ^= n, wt.encode(et([s % Xe[30]], 30, 5, !1));
}
// @__NO_SIDE_EFFECTS__
function Rs(t) {
  const e = t === "bech32" ? 1 : 734539939, n = /* @__PURE__ */ Xt(5), r = n.decode, s = n.encode, o = An(r);
  function i(f, h, g = 90) {
    pe("bech32.encode prefix", f), $e(h) && (h = Array.from(h)), Gt("bech32.encode", h);
    const p = f.length;
    if (p === 0)
      throw new TypeError(`Invalid prefix length ${p}`);
    const y = p + 7 + h.length;
    if (g !== !1 && y > g)
      throw new TypeError(`Length ${y} exceeds limit ${g}`);
    const b = f.toLowerCase(), w = kn(b, h, e);
    return `${b}1${wt.encode(h)}${w}`;
  }
  function a(f, h = 90) {
    pe("bech32.decode input", f);
    const g = f.length;
    if (g < 8 || h !== !1 && g > h)
      throw new TypeError(`invalid string length: ${g} (${f}). Expected (8..${h})`);
    const p = f.toLowerCase();
    if (f !== p && f !== f.toUpperCase())
      throw new Error("String must be lowercase or uppercase");
    const y = p.lastIndexOf("1");
    if (y === 0 || y === -1)
      throw new Error('Letter "1" must be present between prefix and data only');
    const b = p.slice(0, y), w = p.slice(y + 1);
    if (w.length < 6)
      throw new Error("Data must be at least 6 characters long");
    const m = wt.decode(w).slice(0, -6), d = kn(b, m, e);
    if (!w.endsWith(d))
      throw new Error(`Invalid checksum in ${f}: expected "${d}"`);
    return { prefix: b, words: m };
  }
  const u = An(a);
  function l(f) {
    const { prefix: h, words: g } = a(f, !1);
    return { prefix: h, words: g, bytes: r(g) };
  }
  function c(f, h) {
    return i(f, s(h));
  }
  return {
    encode: i,
    decode: a,
    encodeFromBytes: c,
    decodeToBytes: l,
    decodeUnsafe: u,
    fromWords: r,
    fromWordsUnsafe: o,
    toWords: s
  };
}
const ze = /* @__PURE__ */ Rs("bech32");
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function Cs(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in t && t.BYTES_PER_ELEMENT === 1;
}
function Sn(t) {
  if (typeof t != "boolean")
    throw new TypeError(`boolean expected, not ${t}`);
}
function pt(t) {
  if (typeof t != "number")
    throw new TypeError("number expected, got " + typeof t);
  if (!Number.isSafeInteger(t) || t < 0)
    throw new RangeError("positive integer expected, got " + t);
}
function G(t, e, n = "") {
  const r = Cs(t), s = t?.length, o = e !== void 0;
  if (!r || o && s !== e) {
    const i = n && `"${n}" `, a = o ? ` of length ${e}` : "", u = r ? `length=${s}` : `type=${typeof t}`, l = i + "expected Uint8Array" + a + ", got " + u;
    throw r ? new RangeError(l) : new TypeError(l);
  }
  return t;
}
function Q(t) {
  return new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4));
}
function In(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
const _e = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, Ds = (t) => t << 24 & 4278190080 | t << 8 & 16711680 | t >>> 8 & 65280 | t >>> 24 & 255, js = (t) => {
  for (let e = 0; e < t.length; e++)
    t[e] = Ds(t[e]);
  return t;
}, ue = _e ? (t) => t : js;
function Ps(t, e) {
  return !t.byteLength || !e.byteLength ? !1 : t.buffer === e.buffer && // best we can do, may fail with an obscure Proxy
  t.byteOffset < e.byteOffset + e.byteLength && // a starts before b end
  e.byteOffset < t.byteOffset + t.byteLength;
}
function va(t, e) {
  if (Ps(t, e) && t.byteOffset < e.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
function zs(t, e) {
  if (e == null || typeof e != "object")
    throw new Error("options must be defined");
  return Object.assign(t, e);
}
const ka = /* @__NO_SIDE_EFFECTS__ */ (t, e) => {
  function n(r, ...s) {
    if (G(r, void 0, "key"), t.nonceLength !== void 0) {
      const c = s[0];
      G(c, t.varSizeNonce ? void 0 : t.nonceLength, "nonce");
    }
    const o = t.tagLength;
    o && s[1] !== void 0 && G(s[1], void 0, "AAD");
    const i = e(r, ...s), a = (c, f) => {
      if (f !== void 0) {
        if (c !== 2)
          throw new Error("cipher output not supported");
        G(f, void 0, "output");
      }
    };
    let u = !1;
    return {
      encrypt(c, f) {
        if (u)
          throw new Error("cannot encrypt() twice with same key + nonce");
        return u = !0, G(c), a(i.encrypt.length, f), i.encrypt(c, f);
      },
      decrypt(c, f) {
        if (G(c), o && c.length < o)
          throw new Error('"ciphertext" expected length bigger than tagLength=' + o);
        return a(i.decrypt.length, f), i.decrypt(c, f);
      }
    };
  }
  return Object.assign(n, t), n;
};
function Bs(t, e, n = !0) {
  if (e === void 0)
    return new Uint8Array(t);
  if (G(e, void 0, "output"), e.length !== t)
    throw new Error('"output" expected Uint8Array of length ' + t + ", got: " + e.length);
  if (n && !tt(e))
    throw new Error("invalid output, must be aligned");
  return e;
}
function tt(t) {
  return t.byteOffset % 4 === 0;
}
function En(t) {
  return Uint8Array.from(G(t));
}
const or = (t) => Uint8Array.from(t.split(""), (e) => e.charCodeAt(0)), Us = ue(Q(or("expand 16-byte k"))), Fs = ue(Q(or("expand 32-byte k")));
function S(t, e) {
  return t << e | t >>> 32 - e;
}
const Te = 64, Ks = 16, At = 2 ** 32 - 1, _n = /* @__PURE__ */ Uint32Array.of();
function Ws(t, e, n, r, s, o, i, a) {
  const u = s.length, l = new Uint8Array(Te), c = Q(l), f = _e && tt(s) && tt(o), h = f ? Q(s) : _n, g = f ? Q(o) : _n;
  if (!_e) {
    for (let p = 0; p < u; i++) {
      if (t(e, n, r, c, i, a), ue(c), i >= At)
        throw new Error("arx: counter overflow");
      const y = Math.min(Te, u - p);
      for (let b = 0, w; b < y; b++)
        w = p + b, o[w] = s[w] ^ l[b];
      p += y;
    }
    return;
  }
  for (let p = 0; p < u; i++) {
    if (t(e, n, r, c, i, a), i >= At)
      throw new Error("arx: counter overflow");
    const y = Math.min(Te, u - p);
    if (f && y === Te) {
      const b = p / 4;
      if (p % 4 !== 0)
        throw new Error("arx: invalid block position");
      for (let w = 0, m; w < Ks; w++)
        m = b + w, g[m] = h[m] ^ c[w];
      p += Te;
      continue;
    }
    for (let b = 0, w; b < y; b++)
      w = p + b, o[w] = s[w] ^ l[b];
    p += y;
  }
}
function Hs(t, e) {
  const { allowShortKeys: n, extendNonceFn: r, counterLength: s, counterRight: o, rounds: i } = zs({ allowShortKeys: !1, counterLength: 8, counterRight: !1, rounds: 20 }, e);
  if (typeof t != "function")
    throw new Error("core must be a function");
  return pt(s), pt(i), Sn(o), Sn(n), (a, u, l, c, f = 0) => {
    G(a, void 0, "key"), G(u, void 0, "nonce"), G(l, void 0, "data");
    const h = l.length;
    if (c = Bs(h, c, !1), pt(f), f < 0 || f >= At)
      throw new Error("arx: counter overflow");
    const g = [];
    let p = a.length, y, b;
    if (p === 32)
      g.push(y = En(a)), b = Fs;
    else if (p === 16 && n)
      y = new Uint8Array(32), y.set(a), y.set(a, 16), b = Us, g.push(y);
    else
      throw G(a, 32, "arx key"), new Error("invalid key size");
    (!_e || !tt(u)) && g.push(u = En(u));
    let w = Q(y);
    if (r) {
      if (u.length !== 24)
        throw new Error("arx: extended nonce must be 24 bytes");
      const A = u.subarray(0, 16);
      if (_e)
        r(b, w, Q(A), w);
      else {
        const k = ue(Uint32Array.from(b));
        r(k, w, Q(A), w), In(k), ue(w);
      }
      u = u.subarray(16);
    } else _e || ue(w);
    const m = 16 - s;
    if (m !== u.length)
      throw new Error(`arx: nonce must be ${m} or 16 bytes`);
    if (m !== 12) {
      const A = new Uint8Array(12);
      A.set(u, o ? 0 : 12 - u.length), u = A, g.push(u);
    }
    const d = ue(Q(u));
    try {
      return Ws(t, b, w, d, l, c, f, i), c;
    } finally {
      In(...g);
    }
  };
}
function Gs(t, e, n, r, s, o = 20) {
  let i = t[0], a = t[1], u = t[2], l = t[3], c = e[0], f = e[1], h = e[2], g = e[3], p = e[4], y = e[5], b = e[6], w = e[7], m = s, d = n[0], A = n[1], k = n[2], _ = i, I = a, L = u, x = l, M = c, R = f, C = h, D = g, j = p, P = y, z = b, B = w, U = m, F = d, K = A, W = k;
  for (let wn = 0; wn < o; wn += 2)
    _ = _ + M | 0, U = S(U ^ _, 16), j = j + U | 0, M = S(M ^ j, 12), _ = _ + M | 0, U = S(U ^ _, 8), j = j + U | 0, M = S(M ^ j, 7), I = I + R | 0, F = S(F ^ I, 16), P = P + F | 0, R = S(R ^ P, 12), I = I + R | 0, F = S(F ^ I, 8), P = P + F | 0, R = S(R ^ P, 7), L = L + C | 0, K = S(K ^ L, 16), z = z + K | 0, C = S(C ^ z, 12), L = L + C | 0, K = S(K ^ L, 8), z = z + K | 0, C = S(C ^ z, 7), x = x + D | 0, W = S(W ^ x, 16), B = B + W | 0, D = S(D ^ B, 12), x = x + D | 0, W = S(W ^ x, 8), B = B + W | 0, D = S(D ^ B, 7), _ = _ + R | 0, W = S(W ^ _, 16), z = z + W | 0, R = S(R ^ z, 12), _ = _ + R | 0, W = S(W ^ _, 8), z = z + W | 0, R = S(R ^ z, 7), I = I + C | 0, U = S(U ^ I, 16), B = B + U | 0, C = S(C ^ B, 12), I = I + C | 0, U = S(U ^ I, 8), B = B + U | 0, C = S(C ^ B, 7), L = L + D | 0, F = S(F ^ L, 16), j = j + F | 0, D = S(D ^ j, 12), L = L + D | 0, F = S(F ^ L, 8), j = j + F | 0, D = S(D ^ j, 7), x = x + M | 0, K = S(K ^ x, 16), P = P + K | 0, M = S(M ^ P, 12), x = x + M | 0, K = S(K ^ x, 8), P = P + K | 0, M = S(M ^ P, 7);
  let O = 0;
  r[O++] = i + _ | 0, r[O++] = a + I | 0, r[O++] = u + L | 0, r[O++] = l + x | 0, r[O++] = c + M | 0, r[O++] = f + R | 0, r[O++] = h + C | 0, r[O++] = g + D | 0, r[O++] = p + j | 0, r[O++] = y + P | 0, r[O++] = b + z | 0, r[O++] = w + B | 0, r[O++] = m + U | 0, r[O++] = d + F | 0, r[O++] = A + K | 0, r[O++] = k + W | 0;
}
const ir = /* @__PURE__ */ Hs(Gs, {
  counterRight: !1,
  counterLength: 4,
  allowShortKeys: !1
}), ar = 2, vt = 1, lr = 65536, Vs = 4294967295, Js = 132, Ys = 99, kt = 1024 * 1024;
function Sa(t, e) {
  const n = Ht(new Uint8Array([2]), Xn(e)), s = bs.getSharedSecret(t, n, !0).slice(1, 33);
  return ws(ft("nip44-v2"), s);
}
function cr(t, e) {
  if (t.length !== 32)
    throw new Error("NIP-44 conversation key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const n = ks(t, e, 76);
  return {
    chachaKey: n.slice(0, 32),
    chachaNonce: n.slice(32, 44),
    hmacKey: n.slice(44, 76)
  };
}
function qt(t) {
  if (t <= 32)
    return 32;
  const e = 2 ** Math.floor(Math.log2(t - 1) + 1), n = e <= 256 ? 32 : e / 8;
  return n * (Math.floor((t - 1) / n) + 1);
}
const ur = 39 + qt(kt) + 32, Xs = Math.ceil(ur / 3) * 4;
function qs(t) {
  if (t < lr) {
    const n = new Uint8Array(2);
    return new DataView(n.buffer).setUint16(0, t, !1), n;
  }
  const e = new Uint8Array(6);
  return new DataView(e.buffer).setUint32(2, t, !1), e;
}
function Zs(t) {
  const e = t.length;
  if (e < vt || e > kt)
    throw new Error(`NIP-44 plaintext length must be between ${vt} and ${kt} bytes on this platform.`);
  const n = qs(e), r = qt(e), s = new Uint8Array(n.length + r);
  return s.set(n, 0), s.set(t, n.length), s;
}
function Qs(t) {
  const e = new DataView(t.buffer, t.byteOffset, t.byteLength), n = e.getUint16(0, !1);
  let r, s;
  if (n === 0) {
    if (r = e.getUint32(2, !1), s = 6, r < lr)
      throw new Error("NIP-44 payload has inconsistent padding.");
  } else
    r = n, s = 2;
  if (r < vt || r > Vs || t.length !== s + qt(r))
    throw new Error("NIP-44 payload has inconsistent padding.");
  return t.slice(s, s + r);
}
function fr(t, e, n) {
  return Ss(Is, t, Ht(e, n));
}
function eo(t, e) {
  return to(t, e, Ns(32));
}
function to(t, e, n) {
  if (n.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const { chachaKey: r, chachaNonce: s, hmacKey: o } = cr(t, n), i = Zs(ft(e)), a = ir(r, s, i), u = fr(o, n, a);
  return sr.encode(Ht(new Uint8Array([ar]), n, a, u));
}
function no(t, e) {
  if (e.startsWith("#"))
    throw new Error("Unsupported NIP-44 non-base64 encoding.");
  if (e.length < Js || e.length > Xs)
    throw new Error("NIP-44 payload size is outside this platform's supported range.");
  const n = sr.decode(e);
  if (n.length < Ys || n.length > ur)
    throw new Error("NIP-44 decoded payload size is outside this platform's supported range.");
  if (n[0] !== ar)
    throw new Error(`Unsupported NIP-44 version: ${n[0]}`);
  const r = n.slice(1, 33);
  if (r.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const s = n.slice(n.length - 32), o = n.slice(33, n.length - 32), { chachaKey: i, chachaNonce: a, hmacKey: u } = cr(t, r), l = fr(u, r, o);
  if (!As(s, l))
    throw new Error("NIP-44 MAC verification failed: payload is corrupted, tampered, or uses the wrong key.");
  const c = ir(i, a, o);
  return vs(Qs(c));
}
function ro(t) {
  const e = t.split(".");
  if (e.length !== 4 || e.some((r) => !/^\d{1,3}$/u.test(r)))
    return !1;
  const n = e.map(Number);
  return n.every((r) => r >= 0 && r <= 255) && n[0] === 127;
}
function so(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return !1;
  }
  return e.username || e.password || e.hash ? !1 : e.protocol === "wss:" ? !0 : e.protocol !== "ws:" ? !1 : e.hostname === "localhost" || e.hostname === "[::1]" || ro(e.hostname);
}
function Ia(t) {
  return ze.encodeFromBytes("npub", Xn(t));
}
function Ea(t) {
  return ze.encodeFromBytes("nsec", t);
}
function _a(t) {
  const { prefix: e, bytes: n } = ze.decodeToBytes(t);
  if (e !== "nsec" || n.length !== 32)
    throw new Error("Not a valid nsec.");
  return n;
}
const $n = 2e3;
function oo(t) {
  if (typeof t != "string" || t.length > $n || !t.startsWith("naddr1"))
    return null;
  let e;
  try {
    const a = ze.decode(t, $n);
    if (a.prefix !== "naddr")
      return null;
    e = ze.fromWords(a.words);
  } catch {
    return null;
  }
  const n = new TextDecoder("utf-8", { fatal: !0 });
  let r, s, o;
  const i = [];
  try {
    for (let a = 0; a < e.length; ) {
      const u = e[a], l = e[a + 1];
      if (l === void 0 || a + 2 + l > e.length)
        return null;
      const c = e.slice(a + 2, a + 2 + l);
      u === 0 ? r = n.decode(c) : u === 1 ? i.push(n.decode(c)) : u === 2 && l === 32 ? s = qn(c) : u === 3 && l === 4 && (o = (c[0] << 24 | c[1] << 16 | c[2] << 8 | c[3]) >>> 0), a += 2 + l;
    }
  } catch {
    return null;
  }
  return r !== void 0 && s !== void 0 && o !== void 0 ? { kind: o, pubkey: s, identifier: r, relays: i } : null;
}
const dr = 32, hr = 2 ** 26, $a = 100, pr = (t) => t === 0 ? 1 : t * hr, yr = (t) => (t + 1) * hr - 1;
function gr(t) {
  return Number.isSafeInteger(t) && t >= 0 && t < dr;
}
function Na(t) {
  const e = t;
  return !e || !gr(e.lane) || !Number.isSafeInteger(e.next) || e.next < pr(e.lane) || e.next > yr(e.lane) ? null : { lane: e.lane, next: e.next };
}
async function Oa(t, e = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  const n = Array.from({ length: dr }, (r, s) => s);
  for (; n.length; ) {
    const r = n.splice(Math.min(n.length - 1, Math.floor(e() * n.length)), 1)[0];
    if (!await t(r)) return r;
  }
  return null;
}
const Ta = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it. Your sats are kept on relays as before.", La = "If a crash left a long gap in a lane and BitLogin's record of the counter is gone from every relay too, restore can miss what came after the gap. Those sats are still at the mint, but this wallet can't find them.", xa = 2 ** 31 - 1 - 4096, Ma = 2 ** 31 - 2, Ra = 17375, Ca = 7375, Da = 7376, Zt = "sat", Qt = {
  mints: 5,
  proofsPerToken: 500,
  tokens: 500,
  /**
   * How many proofs this wallet writes into one token record. Kept small so that a record is well under the
   * 64 KB an ordinary NIP-44 message may hold, and under what relays take: another NIP-60 wallet can read it.
   */
  proofsWritten: 100
}, Nn = /^[0-9a-f]+$/u, mr = /^[0-9a-f]{64}$/u;
function De(t) {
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
function io(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  return typeof e.id != "string" || e.id.length < 2 || e.id.length > 66 || !Nn.test(e.id) || typeof e.amount != "number" || !Number.isSafeInteger(e.amount) || e.amount <= 0 || typeof e.secret != "string" || e.secret.length === 0 || e.secret.length > 2048 || typeof e.C != "string" || e.C.length !== 66 || !Nn.test(e.C) ? null : { id: e.id, amount: e.amount, secret: e.secret, C: e.C };
}
function ao(t, e = Qt.proofsPerToken) {
  if (!Array.isArray(t) || t.length > e) return null;
  const n = [], r = /* @__PURE__ */ new Set();
  for (const s of t) {
    const o = io(s);
    if (!o || r.has(o.secret)) return null;
    r.add(o.secret), n.push(o);
  }
  return n;
}
const ja = (t) => t.reduce((e, n) => e + n.amount, 0), br = "bitlogin-trial", wr = "bitlogin-counter", Ar = "bitlogin-keys";
function lo(...t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.flatMap((r) => r ?? [])) (!e.has(n.keysetId) || (n.at ?? 0) > (e.get(n.keysetId).at ?? 0)) && e.set(n.keysetId, { keysetId: n.keysetId, hash: n.hash, ...n.at ? { at: n.at } : {} });
  return [...e.values()].slice(0, 200);
}
function co(...t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.flatMap((r) => r ?? [])) {
    const r = `${n.keysetId}:${n.lane}`;
    (e.get(r)?.next ?? 0) < n.next && e.set(r, { keysetId: n.keysetId, lane: n.lane, next: n.next });
  }
  return [...e.values()].slice(-200);
}
function Pa(...t) {
  let e = [];
  for (const n of t.flatMap((r) => r ?? [])) {
    const r = e.find((s) => s.mint === n.mint && s.keysetId === n.keysetId);
    (!r || r.at < n.at) && (e = vr(e, n));
  }
  return e;
}
const St = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u;
function za(t) {
  return JSON.stringify([
    ["privkey", t.privkey],
    ...t.mints.map((e) => ["mint", e]),
    ...(t.trials ?? []).map((e) => [br, e.mint, e.keysetId, e.outcome, String(e.at)]),
    ...(t.counters ?? []).map((e) => [wr, e.keysetId, String(e.lane), String(e.next)]),
    ...(t.pins ?? []).map((e) => [Ar, e.keysetId, e.hash, ...e.at ? [String(e.at)] : []])
  ]);
}
function uo(t) {
  const [, e, n, r, s] = t, o = De(e), i = Number(s);
  return !o || typeof n != "string" || !St.test(n) || r !== "passed" && r !== "failed" || !Number.isSafeInteger(i) || i <= 0 ? null : { mint: o, keysetId: n, outcome: r, at: i };
}
function vr(t, e) {
  return [...(t ?? []).filter((r) => !(r.mint === e.mint && r.keysetId === e.keysetId)), e].slice(-50);
}
function Ba(t) {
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
  for (const a of e)
    if (a[0] === Ar && typeof a[1] == "string" && St.test(a[1]) && typeof a[2] == "string" && /^[0-9a-f]{64}$/u.test(a[2]) && (i = lo(i, [{ keysetId: a[1], hash: a[2], ...Number.isSafeInteger(Number(a[3])) && Number(a[3]) > 0 ? { at: Number(a[3]) } : {} }])), !(!Array.isArray(a) || typeof a[0] != "string")) {
      if (a[0] === "privkey" && typeof a[1] == "string" && mr.test(a[1]) && (n ||= a[1]), a[0] === "mint" && De(a[1]) && !r.includes(De(a[1])) && r.length < Qt.mints && r.push(De(a[1])), a[0] === wr) {
        const [, u, l, c] = a, f = { keysetId: u, lane: Number(l), next: Number(c) };
        typeof u == "string" && St.test(u) && gr(f.lane) && Number.isSafeInteger(f.next) && f.next >= pr(f.lane) && f.next <= yr(f.lane) + 1 && (o = co(o, [f]));
      }
      if (a[0] === br) {
        const u = uo(a);
        if (u) {
          const l = s.find((c) => c.mint === u.mint && c.keysetId === u.keysetId);
          (!l || l.at < u.at) && (s = vr(s, u));
        }
      }
    }
  return n ? { privkey: n, mints: r, ...s.length ? { trials: s } : {}, ...o.length ? { counters: o } : {}, ...i.length ? { pins: i } : {} } : null;
}
function Ua(t) {
  return JSON.stringify({ mint: t.mint, unit: Zt, proofs: t.proofs.map(({ id: e, amount: n, secret: r, C: s }) => ({ id: e, amount: n, secret: r, C: s })), ...t.del?.length ? { del: [...t.del] } : {} });
}
function Fa(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const n = e, r = De(n.mint), s = ao(n.proofs);
  if (!r || !s || n.unit !== void 0 && n.unit !== Zt) return null;
  const o = Array.isArray(n.del) ? n.del.filter((i) => typeof i == "string" && mr.test(i)).slice(0, 200) : [];
  return { mint: r, proofs: s, del: o };
}
function Ka(t, e) {
  const n = new Set(t.flatMap((o) => o.del)), r = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...t].sort((i, a) => a.created_at - i.created_at || i.event.localeCompare(a.event))) {
    if (n.has(o.event) || e.has(o.event)) continue;
    const i = o.proofs.filter((a) => !r.has(a.secret));
    for (const a of i) r.add(a.secret);
    i.length && s.length < Qt.tokens && s.push({ event: o.event, mint: o.mint, proofs: i });
  }
  return s;
}
function Wa(t) {
  const e = typeof t.vr == "string" ? kr(t.vr) : "";
  return JSON.stringify([
    ["direction", t.direction],
    ["amount", String(t.amount)],
    ["unit", Zt],
    ...e ? [["nswp:vr", e]] : [],
    ...(t.created ?? []).map((n) => ["e", n, "", "created"]),
    ...(t.destroyed ?? []).map((n) => ["e", n, "", "destroyed"])
  ]);
}
const re = (t) => {
  if (typeof t != "string") return "";
  const e = t.trim().toLowerCase().replace(/^lightning:/u, "");
  return e.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(e) ? e : "";
};
function kr(t) {
  try {
    const e = new URL(t);
    return e.protocol === "https:" && e.origin === t ? e.origin : "";
  } catch {
    return "";
  }
}
function Ha(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  if (!Array.isArray(e)) return null;
  const n = (i) => e.find((a) => Array.isArray(a) && a[0] === i && typeof a[1] == "string")?.[1], r = n("direction"), s = Number(n("amount"));
  if (r !== "in" && r !== "out" || !Number.isSafeInteger(s) || s <= 0) return null;
  const o = kr(n("nswp:vr") ?? "");
  return { direction: r, amount: s, ...o ? { vr: o } : {} };
}
class Ae extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "TipError";
  }
}
const On = { min: 1, max: 1e6 }, X = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= On.min && t <= On.max ? t : 0, Tn = { default: 1e3, steps: [1e3, 1e4, 1e5, 0] }, Ga = (t) => Tn.steps.includes(t) ? t : Tn.default, Va = (t, e) => e !== 0 && t > e;
function fo(t) {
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
const en = /^(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/u, ho = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/u;
function tn(t, e = {}) {
  if (typeof t != "string" || t.length > 200) return "";
  const n = t.trim().toLowerCase(), r = n.lastIndexOf("@");
  if (r < 1) return "";
  const s = n.slice(0, r), o = n.slice(r + 1);
  return /^[a-z0-9._+-]{1,64}$/u.test(s) && (ho.test(o) || e.local && en.test(o)) ? n : "";
}
function Ja(t, e = {}) {
  try {
    const n = typeof t == "string" ? JSON.parse(t) : null;
    return n && typeof n == "object" ? tn(n.lud16, e) : "";
  } catch {
    return "";
  }
}
const po = 8e3;
async function It(t, e) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), po);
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
const Sr = (t, e) => {
  try {
    const n = new URL(String(t));
    return typeof t != "string" || t.length > 2e3 || n.username || n.password ? null : n.protocol === "https:" || e && n.protocol === "http:" && en.test(n.host) ? n : null;
  } catch {
    return null;
  }
};
async function Ya(t, e = {}) {
  const n = Sr(t, e.local === !0);
  if (!n || n.origin !== t) return { tip: "", publishers: [], share: "" };
  const r = await It(e.fetch ?? ((o, i) => fetch(o, i)), `${n.origin}/.well-known/nswp.json`), s = r?.publishers && typeof r.publishers == "object" && !Array.isArray(r.publishers) ? Object.keys(r.publishers) : [];
  return { tip: tn(r?.tip, e), publishers: s.filter((o) => /^[0-9a-f]{64}$/u.test(o)).slice(0, 16), share: typeof r?.share == "string" && /^[0-9a-f]{64}$/u.test(r.share) ? r.share : "" };
}
async function Xa(t, e, n = {}) {
  const r = n.local === !0, s = tn(t, { local: r }), o = X(e);
  if (!s || !o) throw new Ae("no-address", "That is not a lightning address and an amount.");
  const i = n.fetch ?? ((d, A) => fetch(d, A)), [a, u] = [s.slice(0, s.lastIndexOf("@")), s.slice(s.lastIndexOf("@") + 1)], l = r && en.test(u) ? "http" : "https", c = await It(i, `${l}://${u}/.well-known/lnurlp/${encodeURIComponent(a)}`);
  if (!c) throw new Ae("unreachable", "That lightning address didn't answer. Nothing was spent.");
  const f = Sr(c.callback, r);
  if (c.tag !== "payRequest" || !f) throw new Ae("unreachable", "That lightning address didn't answer as one. Nothing was spent.");
  const h = o * 1e3, [g, p] = [Number(c.minSendable), Number(c.maxSendable)];
  if (!(Number.isFinite(g) && Number.isFinite(p) && g <= h && h <= p))
    throw new Ae("refused-amount", "That lightning address doesn't take a payment of this size. Nothing was spent.");
  f.searchParams.set("amount", String(h));
  const y = typeof c.commentAllowed == "number" && Number.isSafeInteger(c.commentAllowed) ? Math.min(c.commentAllowed, 280) : 0, b = y >= 8 ? Et(n.note).slice(0, y) : "";
  b && f.searchParams.set("comment", b);
  const w = await It(i, f.href), m = typeof w?.pr == "string" ? w.pr.trim().toLowerCase() : "";
  if (!m || m.length > 2e3 || !/^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(m)) throw new Ae("unreachable", "That lightning address gave no invoice. Nothing was spent.");
  if (fo(m) !== o) throw new Ae("wrong-invoice", "That lightning address answered with an invoice for a different amount. Nothing was spent.");
  return { invoice: m, note: b };
}
function Et(t) {
  return typeof t == "string" ? Array.from(t.normalize("NFC")).filter((e) => {
    const n = e.codePointAt(0);
    return n >= 32 && n !== 127 && !(n >= 8203 && n <= 8207) && !(n >= 8234 && n <= 8238) && !(n >= 8294 && n <= 8297);
  }).join("").trim().slice(0, 280) : "";
}
function qa(t, e) {
  let n = "";
  try {
    n = new URL(e).host;
  } catch {
    n = "";
  }
  const r = Et(t).slice(0, 60);
  return Et(`${r ? `A tip from ${r}` : "A tip"}${n ? `, in ${n}` : ""}`);
}
const yo = /^[0-9a-f]{64}$/u;
function Se(t) {
  return typeof t == "string" && yo.test(t);
}
const go = "nswp:share", _t = "client", $t = "place", he = { most: 4, whole: 1e4, least: 10, label: 32 };
function mo(t) {
  if (typeof t != "string") return "";
  const e = t.trim();
  return !e || e.length > he.label || /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/.test(e) ? "" : e;
}
function bo(t, e) {
  const n = (o) => ({ ok: !1, why: o });
  if (!Array.isArray(t)) return n("not-a-share");
  const r = t.filter((o) => Array.isArray(o) && o[0] === go);
  if (r.length === 0) return { ok: !0, shares: [] };
  if (!Se(e)) return n("no-seller");
  if (r.length > he.most) return n("too-many");
  const s = [];
  for (const o of r) {
    const [, i, a, u] = o;
    if (o.length < 3 || o.length > 4 || i !== _t && i !== $t && !Se(i) || typeof a != "string" || !/^[1-9][0-9]{0,4}$/.test(a) || Number(a) > he.whole) return n("not-a-share");
    const l = u === void 0 ? i === _t ? "client" : i === $t ? "place" : i === e ? "seller" : "share" : mo(u);
    if (!l) return n("not-a-share");
    if (s.some((c) => c.to === i)) return n("twice");
    s.push({ to: i, parts: Number(a), label: l });
  }
  return s.some((o) => o.to === e) ? s.reduce((o, i) => o + i.parts, 0) !== he.whole ? n("not-whole") : { ok: !0, shares: s } : n("no-seller");
}
function Za(t, e, n, r = {}) {
  const s = (y) => ({ ok: !1, why: y }), o = r.charge ?? 0;
  if (typeof t != "number" || !Number.isSafeInteger(t) || t < 1 || !Number.isSafeInteger(t * he.whole) || !Number.isSafeInteger(o) || o < 0) return s("not-a-price");
  if (!Se(n) || e.length > 0 && !e.some((y) => y.to === n)) return s("no-seller");
  if (r.author !== void 0 && !Se(r.author)) return s("no-author");
  const i = r.author ?? n;
  if (i !== n && !e.some((y) => y.to === i)) return s("no-author");
  const a = Se(r.client) && r.client !== n && r.client !== i ? r.client : null, u = Se(r.place) && r.place !== n && r.place !== i && r.place !== r.buyer ? r.place : null, l = /* @__PURE__ */ new Map();
  for (const y of e) {
    if (y.to === i) continue;
    const b = y.to === _t ? a : y.to === $t ? u : y.to;
    if (!b) continue;
    const w = Math.floor(t * y.parts / he.whole), m = l.get(b);
    l.set(b, m ? { sats: m.sats + w, label: m.label } : { sats: w, label: y.label });
  }
  const c = [...l.values()].reduce((y, b) => y + b.sats, 0), f = t - c - (i === n ? o : 0), h = e.find((y) => y.to === i)?.label ?? "seller";
  if (i !== n) {
    const y = l.get(n) ?? { sats: 0, label: "seller" };
    l.set(n, { sats: y.sats - o, label: y.label }), l.set(i, { sats: f, label: h });
  }
  const g = [...l].filter(([y]) => y !== n).map(([y, b]) => ({ to: y, sats: b.sats, label: b.label, seller: !1 }));
  g.sort((y, b) => y.sats - b.sats || (y.to < b.to ? -1 : 1));
  const p = i === n ? { sats: f, label: h } : l.get(n);
  return g.push({ to: n, sats: p.sats, label: p.label, seller: !0 }), g.some((y) => y.sats < he.least) ? s("too-small") : { ok: !0, parts: g };
}
const Nt = /^[0-9a-f]{64}$/u, nn = 30078, Ir = 30078, wo = "bitunlock:entitlement:v1:", Er = "seller-unlock-service-v1", rn = [{ endpoint: "https://api.bitunlock.network", pubkey: "66be61cf5b8d286391f7b1a72ffa7c799ec2dc49eff0830c40df1cc964e6787d" }], Ao = /^(?:localhost|127(?:\.[0-9]{1,3}){3}|10(?:\.[0-9]{1,3}){3}|192\.168(?:\.[0-9]{1,3}){2}|172\.(?:1[6-9]|2[0-9]|3[01])(?:\.[0-9]{1,3}){2})$/u;
function vo(t) {
  if (typeof t != "string" || t.length > 300) return null;
  const [e, n] = t.split("|");
  try {
    const r = new URL(e ?? "");
    return r.protocol !== "http:" && r.protocol !== "https:" || !Ao.test(r.hostname) || r.origin !== e ? null : n && Nt.test(n) ? { endpoint: r.origin, pubkey: n } : null;
  } catch {
    return null;
  }
}
function ee(t) {
  return typeof t == "string" && /^30078:[0-9a-f]{64}:[^:\r\n][^\r\n]{0,255}$/u.test(t) ? t : "";
}
const Ke = (t) => t.slice(6, 70), _r = 500, ko = (t) => t.nswp && t.priceSats < _r, H = (t, e) => {
  const n = t.tags.find((r) => r[0] === e);
  return typeof n?.[1] == "string" ? n[1] : "";
}, Ln = (t, e) => typeof t == "string" ? Array.from(t.normalize("NFC")).filter((n) => {
  const r = n.codePointAt(0);
  return r >= 32 && r !== 127 && !(r >= 8203 && r <= 8207) && !(r >= 8234 && r <= 8238) && !(r >= 8294 && r <= 8297);
}).join("").trim().slice(0, e) : "";
function So(t, e, n = rn) {
  const r = ee(e), s = t;
  if (!r || !s || typeof s != "object" || !Array.isArray(s.tags) || !J(s) || s.kind !== nn || s.pubkey !== Ke(r) || `30078:${s.pubkey}:${H(s, "d")}` !== r || H(s, "status") !== "active" || H(s, "br:delivery") !== Er) return null;
  const o = s.tags.find((c) => c[0] === "price"), i = o && o[2] === "SAT" && /^[1-9][0-9]{0,11}$/u.test(o[1] ?? "") ? Number(o[1]) : 0, a = n.find((c) => c.endpoint === H(s, "br:unlock-service") && c.pubkey === H(s, "br:unlock-service-pubkey"));
  if (!i || !a) return null;
  let u = {};
  try {
    const c = JSON.parse(s.content || "{}");
    c && typeof c == "object" && (u = c);
  } catch {
    u = {};
  }
  const l = H(s, "nswp:term");
  return {
    coordinate: r,
    seller: s.pubkey,
    title: Ln(H(s, "title") || u.title || u.name, 80) || Ln(H(s, "d"), 80),
    priceSats: i,
    service: { ...a },
    for: /^3730[0-9]:[0-9a-f]{64}:[^\s]{1,200}$/u.test(H(s, "nswp:for")) ? H(s, "nswp:for") : "",
    termSeconds: /^[1-9][0-9]{0,9}$/u.test(l) ? Number(l) : 0,
    nswp: s.tags.some((c) => typeof c[0] == "string" && c[0].startsWith("nswp:")),
    shared: s.tags.some((c) => c[0] === "nswp:share"),
    shares: ((c) => c.ok ? c.shares : null)(bo(s.tags, s.pubkey))
  };
}
function Io(t, e) {
  const n = ee(e), r = t;
  return !n || !r || typeof r != "object" || !Array.isArray(r.tags) || !J(r) || r.kind !== nn || r.pubkey !== Ke(n) || `30078:${r.pubkey}:${H(r, "d")}` !== n ? "" : H(r, "br:delivery-mode").slice(0, 40);
}
function sn(t, e = rn) {
  const n = t;
  if (!n || typeof n != "object" || !Array.isArray(n.tags) || typeof n.content != "string" || n.content.length > 8e3 || n.kind !== Ir || !e.some((h) => h.pubkey === n.pubkey) || !J(n)) return null;
  let r;
  try {
    r = JSON.parse(n.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.schemaVersion !== 1 || r.protocolVersion !== Er || r.status !== "active") return null;
  const s = (h) => typeof h == "string" && h.length > 0 && h.length <= 200 ? h : "", o = ee(r.productCoordinate), [i, a, u, l] = [s(r.buyerPubkey), s(r.sellerPubkey), s(r.orderId), s(r.fulfillmentId)], c = typeof r.issuedAt == "number" && Number.isSafeInteger(r.issuedAt) && r.issuedAt > 0 ? r.issuedAt : 0;
  if (!o || !Nt.test(i) || !Nt.test(a) || a !== Ke(o) || !u || !l || !c || H(n, "d") !== wo + l) return null;
  let f = 0;
  if (r.accessPolicy !== "perpetual-v1") {
    const h = r.accessPolicy;
    if (!h || typeof h != "object" || h.kind !== "term-v1" || typeof h.expiresAt != "number" || !Number.isSafeInteger(h.expiresAt) || h.expiresAt <= c) return null;
    f = h.expiresAt;
  }
  return { event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((h) => [...h]), content: n.content, sig: n.sig }, listing: o, seller: a, buyer: i, order: u, fulfillment: l, issuedAt: c, expiresAt: f, service: n.pubkey };
}
function $r(t, e) {
  return !!t && t.buyer === e.buyer && t.listing === e.listing && (t.expiresAt === 0 || e.now < t.expiresAt);
}
function Nr(t, e) {
  const n = t.filter((r) => $r(r, e));
  return n.sort((r, s) => r.expiresAt === 0 ? -1 : s.expiresAt === 0 ? 1 : s.expiresAt - r.expiresAt), n[0] ?? null;
}
function Eo(t, e, n) {
  return e.publishers.includes(Ke(t)) || !!n && n === e.site;
}
const Qa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LEAST_PRICE_SATS: _r,
  LISTING_KIND: nn,
  RECEIPT_KIND: Ir,
  UNLOCK_SERVICES: rn,
  belongsTo: Eo,
  bestReceipt: Nr,
  cleanCoordinate: ee,
  deliveryModeOf: Io,
  localService: vo,
  readListing: So,
  readReceipt: sn,
  receiptGood: $r,
  sellerOf: Ke,
  underFloor: ko
}, Symbol.toStringTag, { value: "Module" })), _o = 37303, Or = (t) => typeof t == "string" && /^[0-9a-f]{64}$/.test(t), $o = [
  [0, 31],
  [127, 159],
  [8203, 8204],
  // 0x200d joins the parts of one emoji, and stays.
  [8206, 8207],
  [8232, 8239],
  [8288, 8303],
  [65279, 65279],
  [65529, 65531]
], No = (t) => $o.some(([e, n]) => t >= e && t <= n);
function te(t, e) {
  if (typeof t != "string") return "";
  let n = "";
  for (const r of t.slice(0, e * 8).normalize("NFC")) n += No(r.codePointAt(0)) ? " " : r;
  return n = n.replace(/\s+/g, " ").trim(), [...n].slice(0, e).join("").trim();
}
function Oo(t, e, n) {
  const r = Math.abs(t), s = Math.abs(e), o = Math.abs(n), i = r !== r, a = s !== s, u = o !== o;
  let l = 0;
  if (!i && r > l && (l = r), !a && s > l && (l = s), !u && o > l && (l = o), l === 1 / 0) return 1 / 0;
  if (i || a || u) return NaN;
  if (l === 0) return 0;
  let c = 0, f = 0, h = r / l, g = h * h - f, p = c + g;
  return f = p - c - g, c = p, h = s / l, g = h * h - f, p = c + g, f = p - c - g, c = p, h = o / l, g = h * h - f, p = c + g, c = p, Math.sqrt(c) * l;
}
const v = {
  title: 60,
  summary: 280,
  /** No side of an item is longer than this, in metres. A file that is larger is scaled down to fit. */
  metres: 4,
  /** How many shapes its hit box may be made of, and how many moments may have an animation. */
  colliders: 8,
  /** The longest an address may be. */
  url: 300,
  /** How many sounds of its own it may name, and how many things it may send out. */
  sounds: 12,
  sends: 4,
  /** The most letters on one of its buttons. */
  label: 16,
  /** How many of its colours a holder may choose. */
  tints: 4,
  /** The longest a trail behind a thing sent out may be, in seconds of its flight. */
  trail: 0.6,
  /**
   * How it is held (`grip`, `carry`, `muzzle`; protocol/17-items.md, "Where it is held from"): at most two grips, a
   * point at most this far outside its box, and a grip's palm and fingers at least this many degrees apart.
   */
  grips: 2,
  gripReach: 0.1,
  gripApart: 30
}, Tr = /^#[0-9a-f]{6}$/, V = /^[a-z][a-z0-9-]{0,23}$/, Ot = ["wrap", "pinch", "flat"], Tt = ["side", "level", "front", "aimed", "shoulder"], on = ["holdable", "sittable", "touchable", "readable", "wearable"], an = ["place", "head", "back", "hand-left", "hand-right", "side"], je = ["idle", "touch", "held", "move", "use", "reload", "reloaded", "empty", "away", "rounds"], ne = { count: 99, reload: [0.1, 10], every: [0.05, 5] }, fe = { speed: 40, stick: 10, spread: 0.1, lift: 0.5 }, Lr = (t, e) => typeof e == "number" && Number.isFinite(e) && (t === "speed" ? e > 0 && e <= fe.speed : t === "lift" ? Math.abs(e) <= fe.lift : e >= 0 && e <= fe[t]), Lt = ["speed", "stick", "spread", "lift"], xn = (t, [e, n]) => typeof t == "number" && Number.isFinite(t) && t >= e && t <= n, xr = (t) => Number.isInteger(t.count) && t.count >= 1 && t.count <= ne.count && (t.reload === void 0 || xn(t.reload, ne.reload)) && (t.every === void 0 || xn(t.every, ne.every)), Mr = /^[a-z0-9][a-z0-9-]{0,63}$/, To = /^[\w .-]{1,64}$/, Lo = /^[\w .-]{0,63}#[\w .-]{0,63}$/, Rr = (t, e) => t === "rounds" ? Lo.test(e) && e.length <= 64 : To.test(e);
function Le(t, e) {
  if (typeof t != "string" || t.length > v.url || !Or(e)) return null;
  try {
    const n = new URL(t);
    return n.protocol !== "https:" || n.username || n.password ? null : { url: n.href, sha256: e };
  } catch {
    return null;
  }
}
const Z = (t) => t > 0 && t <= v.metres, $ = (t) => t.map((e) => String(Math.round(e * 1e3) / 1e3)).join(" ");
function xo(t) {
  return t.centre.every((e) => Number.isFinite(e) && Math.abs(e) <= v.metres) ? t.shape === "box" ? t.size.every(Z) ? ["collider", "box", $(t.centre), $(t.size)] : null : t.shape === "sphere" ? Z(t.radius) ? ["collider", "sphere", $(t.centre), $([t.radius])] : null : Z(t.radius) && Z(t.height) ? ["collider", "capsule", $(t.centre), $([t.radius]), $([t.height])] : null : null;
}
function Cr(t) {
  const e = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (const r of t.colliders) {
    const s = r.shape === "box" ? [r.size[0] / 2, r.size[1] / 2, r.size[2] / 2] : r.shape === "sphere" ? [r.radius, r.radius, r.radius] : [r.radius, r.height / 2, r.radius];
    for (let o = 0; o < 3; o++)
      e[o] = Math.min(e[o], r.centre[o] - s[o]), n[o] = Math.max(n[o], r.centre[o] + s[o]);
  }
  if (!Number.isFinite(e[0])) {
    const [r, s, o] = t.size;
    return { min: [-r / 2, 0, -o / 2], max: [r / 2, s, o / 2] };
  }
  return { min: e, max: n };
}
const Ie = (t) => Array.isArray(t) && t.length === 3 && t.every((e) => typeof e == "number" && Number.isFinite(e) && Math.abs(e) <= v.metres), nt = (t, e) => t.every((n, r) => n >= e.min[r] - v.gripReach - 1e-9 && n <= e.max[r] + v.gripReach + 1e-9), Mn = (t) => Oo(t[0], t[1], t[2]), Mo = (t, e) => {
  const n = Mn(t), r = Mn(e);
  if (n < 1e-6 || r < 1e-6) return !1;
  const s = (t[0] * e[0] + t[1] * e[1] + t[2] * e[2]) / (n * r);
  return Math.abs(s) <= Math.cos(v.gripApart * Math.PI / 180) + 1e-9;
};
function Dr(t, e) {
  return Ie(t.at) && Ie(t.palm) && Ie(t.fingers) && nt(t.at, e) && Mo(t.palm, t.fingers) && (t.closed === void 0 || typeof t.closed == "number" && t.closed >= 0 && t.closed <= 1) && (t.trigger === void 0 || Ie(t.trigger) && nt(t.trigger, e));
}
function Ro(t) {
  return ["grip", $(t.at), $(t.palm), $(t.fingers), t.close, ...t.closed === void 0 ? [] : [`closed=${$([t.closed])}`], ...t.trigger === void 0 ? [] : [`trigger=${$(t.trigger)}`]];
}
const jr = ["lands", "drops", "strikes", "tells"];
function xe(t) {
  if (!t || typeof t != "object") return "must be { url, sha256 }: where the file is, and its SHA-256";
  const { url: e, sha256: n } = t;
  if (typeof e != "string" || !e) return "has no url";
  if (e.length > v.url) return `has a url longer than ${v.url} characters`;
  let r;
  try {
    r = new URL(e);
  } catch {
    return `has a url that isn't an address (${JSON.stringify(e.slice(0, 60))})`;
  }
  return r.protocol !== "https:" ? "must be at an https address, so that any world can fetch it" : r.username || r.password ? "has a name or password in its url" : Or(n) ? null : "needs its sha256: 64 lower-case hex characters, the hash of the file's bytes";
}
const yt = (t) => Ie(t), gt = (t) => Array.isArray(t) && t.length === 3 && t.every((e) => typeof e == "number" && Z(e)), Y = (t) => !!t && typeof t == "object" && !Array.isArray(t), Rn = `three numbers, width, height and depth in metres, each more than 0 and at most ${v.metres}`;
function Co(t) {
  const e = [], n = [], r = (d, A, k) => void e.push({ code: A, path: d, message: `${d} ${k}` }), s = (d, A, k) => void n.push({ code: A, path: d, message: `${d} ${k}` });
  if (!Y(t)) return r("item", "not-an-item", "must be an object: { d, title, model, size, … }"), { errors: e, warnings: n };
  const o = t, i = (d, A, k) => {
    typeof A == "string" && te(A, k) !== A.replace(/\s+/g, " ").trim() && s(d, "cut", `is cut to ${k} characters, one line, nothing unseen`);
  }, a = (d, A, k) => A === void 0 ? [] : Array.isArray(A) ? (A.length > k && s(d, "too-many", `has ${A.length}, and only the first ${k} are read`), A.slice(0, k)) : (r(d, "not-a-list", "must be a list"), []), u = (d, A) => A === void 0 ? {} : Y(A) ? A : (r(d, "not-an-object", "must be an object"), {});
  (typeof o.d != "string" || !Mr.test(o.d)) && r("d", "name", "is its name among its maker's items: lower-case letters, digits and hyphens, at most 64, starting with a letter or digit"), te(o.title, v.title) ? i("title", o.title, v.title) : r("title", "title", "is what it is called, and it has none"), o.summary !== void 0 && typeof o.summary != "string" ? s("summary", "not-words", "isn't words, and is left out") : i("summary", o.summary, v.summary);
  const l = xe(o.model);
  if (l && r("model", "file", l), o.thumb !== void 0) {
    const d = xe(o.thumb);
    d && r("thumb", "file", d);
  }
  const c = gt(o.size);
  c || r("size", "size", `is its box: ${Rn}`), a("colliders", o.colliders, v.colliders).forEach((d, A) => {
    const k = `colliders[${A}]`;
    Y(d) && yt(d.centre) && (d.shape === "box" ? gt(d.size) : d.shape === "sphere" ? typeof d.radius == "number" && Z(d.radius) : d.shape === "capsule" && typeof d.radius == "number" && Z(d.radius) && typeof d.height == "number" && Z(d.height)) || r(k, "collider", `must be a box (centre, size), a sphere (centre, radius) or a capsule (centre, radius, height), every number in metres within ${v.metres}`);
  });
  const f = u("clips", o.clips);
  for (const [d, A] of Object.entries(f))
    je.includes(d) ? (typeof A != "string" || !Rr(d, A)) && r(`clips.${d}`, "clip", d === "rounds" ? "names an animation with one # for how many are left, at most 64 characters" : "names an animation in its model: letters, digits, spaces, dots, hyphens and _, at most 64") : s(`clips.${d}`, "unknown", `isn't a moment (${je.join(", ")}), and is left out`);
  for (const [d, A, k] of [
    ["behaviors", o.behaviors, on],
    ["fits", o.fits, an]
  ])
    a(d, A, 1 / 0).forEach((_, I) => {
      k.includes(_) || s(`${d}[${I}]`, "unknown", `${JSON.stringify(_)} isn't one a reader knows (${k.join(", ")}), and is left out`);
    });
  if (o.use !== void 0 && o.use !== "anyone" && o.use !== "granted" && s("use", "unknown", "is anyone or granted; anything else is read as anyone"), o.guests !== void 0 && typeof o.guests != "boolean" && s("guests", "unknown", "is false, or left out; anything else is read as left out"), o.script !== void 0) {
    const d = xe(o.script);
    d && r("script", "file", d);
  }
  const h = u("sounds", o.sounds), g = Object.keys(h);
  g.length > v.sounds && s("sounds", "too-many", `has ${g.length}, and only the first ${v.sounds} are read`);
  for (const d of g.slice(0, v.sounds)) {
    V.test(d) || r(`sounds.${d}`, "plain-name", "is named by a short plain word: a lower-case letter, then letters, digits and hyphens, at most 24");
    const A = xe(h[d]);
    A && r(`sounds.${d}`, "file", A);
  }
  const p = a("sends", o.sends, v.sends);
  p.forEach((d, A) => {
    const k = `sends[${A}]`;
    if (!Y(d)) return r(k, "send", "must be { name, model, size, … }");
    (typeof d.name != "string" || !V.test(d.name)) && r(`${k}.name`, "plain-name", "is a short plain word: a lower-case letter, then letters, digits and hyphens, at most 24");
    const _ = xe(d.model);
    _ && r(`${k}.model`, "file", _), gt(d.size) || r(`${k}.size`, "size", `is its box: ${Rn}`);
    for (const I of jr) d[I] !== void 0 && (typeof d[I] != "string" || !V.test(d[I])) && r(`${k}.${I}`, "plain-name", "names one of its own sounds by its plain word");
    d.trail !== void 0 && !(typeof d.trail == "number" && d.trail > 0 && d.trail <= v.trail) && r(`${k}.trail`, "range", `is seconds of its flight, more than 0 and at most ${v.trail}`);
    for (const I of Lt) d[I] !== void 0 && !Lr(I, d[I]) && r(`${k}.${I}`, "range", I === "speed" ? `is metres a second, more than 0 and at most ${fe.speed}` : I === "lift" ? `is radians, from -${fe.lift} to ${fe.lift}` : `is from 0 to ${fe[I]}`);
  });
  const y = new Set(Array.isArray(o.sends) ? o.sends.map((d) => Y(d) ? d.name : void 0) : []), b = /* @__PURE__ */ new Set();
  a("rounds", o.rounds, 1 / 0).forEach((d, A) => {
    const k = `rounds[${A}]`;
    if (!Y(d)) return r(k, "rounds", "must be { of, count, reload?, every? }");
    y.has(d.of) ? b.has(d.of) && r(`${k}.of`, "rounds-twice", "says rounds for a thing it already has rounds for: one each at most") : r(`${k}.of`, "rounds-of", "names one of the things it sends (sends[].name)"), b.add(d.of), xr(d) || r(k, "range", `holds 1 to ${ne.count}, with a reload of ${ne.reload[0]} to ${ne.reload[1]} s and at least ${ne.every[0]} to ${ne.every[1]} s between two`);
  });
  const w = u("plays", o.plays);
  for (const [d, A] of Object.entries(w)) {
    if (d === "rounds" || !je.includes(d)) {
      s(`plays.${d}`, "unknown", "isn't a moment a sound goes with, and is left out");
      continue;
    }
    (typeof A != "string" || !V.test(A) || !Y(h) || h[A] === void 0) && r(`plays.${d}`, "sound", "names one of its own sounds (sounds) by its plain word");
  }
  a("effects", o.effects, v.sends).forEach((d, A) => {
    (!Y(d) || typeof d.of != "string" || !V.test(d.of) || d.state !== "health" || !Number.isInteger(d.take) || d.take < 1 || d.take > 5) && r(`effects[${A}]`, "effect", 'is { of: a thing it sends, state: "health", take: 1 to 5 }');
  });
  const m = u("does", o.does);
  for (const d of ["use", "second"]) i(`does.${d}`, m[d], v.label);
  if (o.aim !== void 0) {
    const d = o.aim;
    (!Y(d) || !yt(d.at) || typeof d.zoom != "number" || !(d.zoom > 0 && d.zoom <= 1)) && r("aim", "aim", `is { at: a point within ${v.metres} m, zoom: more than 0 and at most 1 }`);
  }
  if (a("tints", o.tints, v.tints).forEach((d, A) => {
    (!Y(d) || typeof d.slot != "string" || !V.test(d.slot) || !te(d.label, v.label) || typeof d.color != "string" || !Tr.test(d.color)) && r(`tints[${A}]`, "tint", 'is { slot: a plain word, label: a few words, color: "#rrggbb" }');
  }), o.grips !== void 0 || o.carry !== void 0 || o.muzzle !== void 0) {
    const d = Array.isArray(o.colliders) ? o.colliders : [], A = c && !e.some((k) => k.path.startsWith("colliders")) ? Cr({ size: o.size, colliders: d.slice(0, v.colliders) }) : null;
    o.grips !== void 0 && (!Array.isArray(o.grips) || o.grips.length < 1 || o.grips.length > v.grips ? r("grips", "grips", "is one grip, or two") : o.grips.forEach((k, _) => {
      (!Y(k) || !Ot.includes(k.close) || !A || !Dr(k, A)) && r(`grips[${_}]`, "grip", `is { at, palm, fingers, close: ${Ot.join(" | ")} }, at most ${v.gripReach} m outside its box, its palm and fingers at least ${v.gripApart}° apart`);
    })), o.carry !== void 0 && !Tt.includes(o.carry) && r("carry", "carry", `is one of ${Tt.join(", ")}`), o.muzzle !== void 0 && !(yt(o.muzzle) && A && nt(o.muzzle, A) && p.length > 0) && r("muzzle", "muzzle", `is a point at most ${v.gripReach} m outside its box, on an item that sends something`);
  }
  return i("license", o.license, 40), o.sale !== void 0 && r("sale", "not-a-sale", "is not signed by BitLogin yet: a sale is put to the person on a page of its own"), { errors: e, warnings: n };
}
function Do(t) {
  if (Co(t).errors.length) return null;
  const e = te(t.title, v.title), n = Le(t.model?.url, t.model?.sha256);
  if (typeof t.d != "string" || !Mr.test(t.d) || !e || !n || !Array.isArray(t.size) || t.size.length !== 3 || !t.size.every(Z)) return null;
  const r = [
    ["d", t.d],
    ["title", e]
  ], s = te(t.summary ?? "", v.summary);
  if (s && r.push(["summary", s]), r.push(["model", n.url, "glb", n.sha256]), t.thumb) {
    const l = Le(t.thumb.url, t.thumb.sha256);
    if (!l) return null;
    r.push(["thumb", l.url, l.sha256]);
  }
  r.push(["size", $(t.size)]);
  for (const l of (t.colliders ?? []).slice(0, v.colliders)) {
    const c = xo(l);
    if (!c) return null;
    r.push(c);
  }
  for (const l of je) {
    const c = t.clips?.[l];
    if (c !== void 0) {
      if (!Rr(l, c)) return null;
      r.push(["clip", l, c]);
    }
  }
  for (const l of on) t.behaviors?.includes(l) && r.push(["behavior", l]);
  const o = an.filter((l) => t.fits?.includes(l));
  if (o.length && r.push(["fits", ...o]), t.use === "granted" && r.push(["use", "granted"]), t.guests === !1 && r.push(["guests", "no"]), t.script) {
    const l = Le(t.script.url, t.script.sha256);
    if (!l) return null;
    r.push(["script", l.url, l.sha256]);
  }
  for (const [l, c] of Object.entries(t.sounds ?? {}).slice(0, v.sounds)) {
    const f = Le(c?.url, c?.sha256);
    if (!V.test(l) || !f) return null;
    r.push(["sound", l, f.url, f.sha256]);
  }
  for (const l of (t.sends ?? []).slice(0, v.sends)) {
    const c = Le(l?.model?.url, l?.model?.sha256);
    if (!l || !V.test(l.name) || !c || !Array.isArray(l.size) || l.size.length !== 3 || !l.size.every(Z)) return null;
    const f = jr.filter((h) => l[h] !== void 0);
    if (f.some((h) => !V.test(l[h])) || l.trail !== void 0 && !(typeof l.trail == "number" && l.trail > 0 && l.trail <= v.trail) || Lt.some((h) => l[h] !== void 0 && !Lr(h, l[h]))) return null;
    r.push(["sends", l.name, c.url, "glb", c.sha256, $(l.size), ...f.map((h) => `${h}=${l[h]}`), ...l.trail === void 0 ? [] : [`trail=${$([l.trail])}`], ...Lt.filter((h) => l[h] !== void 0).map((h) => `${h}=${$([l[h]])}`)]);
  }
  const i = new Set((t.sends ?? []).map((l) => l.name)), a = /* @__PURE__ */ new Set();
  for (const l of t.rounds ?? []) {
    if (!l || !i.has(l.of) || a.has(l.of) || !xr(l)) return null;
    a.add(l.of), r.push(["rounds", l.of, String(l.count), ...l.reload === void 0 ? [] : [`reload=${$([l.reload])}`], ...l.every === void 0 ? [] : [`every=${$([l.every])}`]]);
  }
  for (const l of je) {
    if (l === "rounds") continue;
    const c = t.plays?.[l];
    if (c !== void 0) {
      if (!V.test(c) || !t.sounds?.[c]) return null;
      r.push(["plays", l, c]);
    }
  }
  for (const l of (t.effects ?? []).slice(0, v.sends)) {
    if (!l || !V.test(l.of) || l.state !== "health" || !Number.isInteger(l.take) || l.take < 1 || l.take > 5) return null;
    r.push(["effect", l.of, l.state, String(-l.take)]);
  }
  for (const l of ["use", "second"]) {
    const c = te(t.does?.[l] ?? "", v.label);
    c && r.push(["does", l, c]);
  }
  if (t.aim) {
    if (!(Array.isArray(t.aim.at) && t.aim.at.length === 3 && t.aim.at.every((c) => Number.isFinite(c) && Math.abs(c) <= v.metres) && typeof t.aim.zoom == "number" && t.aim.zoom > 0 && t.aim.zoom <= 1)) return null;
    r.push(["aim", $(t.aim.at), $([t.aim.zoom])]);
  }
  for (const l of (t.tints ?? []).slice(0, v.tints)) {
    const c = te(l?.label ?? "", v.label);
    if (!l || !V.test(l.slot) || !c || !Tr.test(l.color)) return null;
    r.push(["tint", l.slot, c, l.color]);
  }
  if (t.grips !== void 0 || t.carry !== void 0 || t.muzzle !== void 0) {
    const l = Cr({ size: t.size, colliders: t.colliders ?? [] });
    if (t.grips !== void 0 && (!Array.isArray(t.grips) || t.grips.length < 1 || t.grips.length > v.grips || !t.grips.every((c) => c && Ot.includes(c.close) && Dr(c, l))) || t.carry !== void 0 && !Tt.includes(t.carry) || t.muzzle !== void 0 && !(Ie(t.muzzle) && nt(t.muzzle, l) && (t.sends?.length ?? 0) > 0)) return null;
    for (const c of t.grips ?? []) r.push(Ro(c));
    t.carry && r.push(["carry", t.carry]), t.muzzle && r.push(["muzzle", $(t.muzzle)]);
  }
  const u = te(t.license ?? "", 40);
  return u && r.push(["license", u]), t.sale !== void 0 ? null : (r.push(["alt", `Item: ${e}`]), { kind: _o, created_at: Math.floor(t.now), tags: r, content: "" });
}
const ln = 37301, Pr = "default", jo = "Avatar preference", dt = ["color", "accent", "light", "build", "head", "face", "accessory", "body", "shoulders", "pattern", "finish", "eye", "chest"], Po = {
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
}, zo = /^#[0-9a-f]{6}$/u, Cn = /^[0-9a-f]{64}$/u;
function zr(t) {
  if (typeof t != "string" || t.length === 0 || new TextEncoder().encode(t).length > 32) return !1;
  const e = "\\p{Extended_Pictographic}(?:\\uFE0F|\\p{Emoji_Modifier})?";
  return new RegExp(
    `^(?:\\p{Regional_Indicator}{2}|[0-9#*]\\uFE0F?\\u20E3|\\u{1F3F4}[\\u{E0020}-\\u{E007E}]+\\u{E007F}|${e}(?:\\u200D${e})*)$`,
    "u"
  ).test(t);
}
function Br(t, e) {
  return typeof e != "string" ? !1 : t === "color" || t === "accent" || t === "light" ? zo.test(e) : (t === "eye" || t === "chest") && zr(e) ? !0 : Po[t].includes(e);
}
const Dn = { least: 0.85, most: 2.55 };
function jn(t) {
  if (typeof t != "string" || t.length > 300) return "";
  try {
    const e = new URL(t);
    if (e.protocol !== "https:" || e.username || e.password || e.port) return "";
    const n = e.hostname;
    return !n.includes(".") || /^[\d.]+$/u.test(n) || n.includes(":") || /(^|\.)(localhost|local|internal|lan|home|test|invalid|example)$/u.test(n) ? "" : e.href;
  } catch {
    return "";
  }
}
function Ur(t, e = !1) {
  if (!t || typeof t != "object") return null;
  const n = t, r = e ? Pn(n.url) : jn(n.url);
  if (!r || n.format !== "vrm" && n.format !== "glb" || typeof n.sha256 != "string" || !Cn.test(n.sha256)) return null;
  let s;
  if (n.height !== void 0) {
    if (typeof n.height != "number" || !Number.isFinite(n.height) || n.height < Dn.least || n.height > Dn.most || Math.round(n.height * 100) !== n.height * 100) return null;
    s = n.height;
  }
  let o;
  if (n.thumb !== void 0) {
    const i = n.thumb, a = i && (e ? Pn(i.url) : jn(i.url));
    if (!i || !a || typeof i.sha256 != "string" || !Cn.test(i.sha256)) return null;
    o = { url: a, sha256: i.sha256 };
  }
  return { url: r, format: n.format, sha256: n.sha256, ...s !== void 0 ? { height: s } : {}, ...o ? { thumb: o } : {} };
}
const Pn = (t) => {
  if (typeof t != "string" || t.length > 300) return "";
  try {
    const e = new URL(t);
    return e.protocol === "https:" && !e.username && !e.password ? e.href : "";
  } catch {
    return "";
  }
};
function Bo(t, e) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { why: "parts" };
  const n = {};
  for (const s of dt) {
    const o = t[s];
    if (o !== void 0) {
      if (!Br(s, o)) return { why: "parts" };
      n[s] = o;
    }
  }
  let r;
  if (e !== void 0) {
    const s = Ur(e);
    if (!s) return { why: "model" };
    r = s;
  }
  return Object.keys(n).length === 0 && !r ? { why: "parts" } : { parts: n, ...r ? { model: r } : {} };
}
function Fr(t, e, n) {
  const r = [["d", Pr]];
  for (const s of dt) t[s] !== void 0 && r.push(["simple", s, t[s]]);
  return e && (r.push(["model", e.url, e.format, e.sha256]), e.height !== void 0 && r.push(["height", e.height.toFixed(2)]), e.thumb && r.push(["thumb", e.thumb.url, e.thumb.sha256])), r.push(["alt", jo]), { kind: ln, created_at: Math.floor(n), tags: r, content: "" };
}
function Uo(t) {
  const e = t;
  if (!e || e.kind !== ln || !Array.isArray(e.tags)) return null;
  const n = e.tags;
  if (!n.some((a) => Array.isArray(a) && a[0] === "d" && a[1] === Pr)) return null;
  const r = {};
  let s = {};
  for (const a of n)
    !Array.isArray(a) || typeof a[0] != "string" || (a[0] === "simple" && dt.includes(a[1]) && Br(a[1], a[2]) && (r[a[1]] = a[2]), a[0] === "model" && (s = { ...s, url: a[1], format: a[2], sha256: a[3] }), a[0] === "height" && typeof a[1] == "string" && (s.heightText = a[1]), a[0] === "thumb" && (s.thumb = { url: a[1], sha256: a[2] }));
  const o = s.heightText !== void 0 ? Number(s.heightText) : void 0, i = s.url !== void 0 ? Ur({ url: s.url, format: s.format, sha256: s.sha256, ...o !== void 0 ? { height: o } : {}, ...s.thumb ? { thumb: s.thumb } : {} }) : null;
  return { parts: r, ...i ? { model: i } : {} };
}
function Fo(t) {
  if (t.kind !== ln || t.content !== "") return !1;
  const e = Uo(t);
  return e ? JSON.stringify(Fr(e.parts, e.model, t.created_at).tags) === JSON.stringify(t.tags) : !1;
}
const zn = {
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
function el(t, e) {
  const n = [];
  t === null && n.push("Your look as it is now couldn't be read, so the whole new look is shown.");
  let r = 0;
  for (const o of dt) {
    const i = e.parts[o];
    if (i === void 0) continue;
    const a = t?.parts[o];
    if (a === i) {
      r += 1;
      continue;
    }
    const u = (l) => zr(l) ? `${l} (${[...l].map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join(" ")})` : l;
    n.push(a !== void 0 ? `${zn[o]}: ${u(a)} → ${u(i)}` : `${zn[o]}: ${u(i)}`);
  }
  if (r && n.push(`${r} ${r === 1 ? "part stays" : "parts stay"} as ${r === 1 ? "it is" : "they are"}.`), e.model) {
    const o = e.model;
    n.push(`Wear a 3D model (${o.format.toUpperCase()}) in worlds that draw them, kept at ${new URL(o.url).hostname}${o.height !== void 0 ? `, ${o.height.toFixed(2)} m tall` : ""}.`), n.push("Each person who sees you fetches it only from file hosts on their own list. This page fetches nothing of it.");
  }
  const s = t !== null && Object.keys(t.parts).length === 0 && !t.model;
  return { lines: n, first: s };
}
const tl = {
  title: "Change how you look in every world?",
  yes: "Use this look everywhere",
  no: "Not now",
  first: "Your look will be the same in every world that draws people, so anyone there can tell it's you. You can still go plain for any trip.",
  inVr: "Change your look on BitLogin's page."
}, q = "https://upload.bitlogin.network/", Ko = new URL(q).hostname, Wo = /^[0-9a-f]{64}$/u, Ho = (t) => [...new Uint8Array(t)].map((e) => e.toString(16).padStart(2, "0")).join(""), Go = async (t) => Ho(await crypto.subtle.digest("SHA-256", t)), Vo = (t) => t.length >= 12 && t[0] === 103 && t[1] === 108 && t[2] === 84 && t[3] === 70 && t[4] === 2 && t[5] === 0 && t[6] === 0 && t[7] === 0, Jo = (t) => t.length >= 8 && t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71, Yo = (t) => t.length >= 12 && String.fromCharCode(...t.slice(0, 4)) === "RIFF" && String.fromCharCode(...t.slice(8, 12)) === "WEBP", Xo = (t) => {
  if (t.length < 12) return !1;
  const e = String.fromCharCode(...t.slice(0, 4));
  return e === "OggS" || e === "ID3" || e === "ID3" || t[0] === 255 && (t[1] & 224) === 224 || e === "RIFF" && String.fromCharCode(...t.slice(8, 12)) === "WAVE" || t[0] === 26 && t[1] === 69 && t[2] === 223 && t[3] === 163;
}, qo = (t) => t instanceof Uint8Array ? t : t instanceof ArrayBuffer ? new Uint8Array(t) : null, Pe = (t) => !!t && typeof t == "object" && !Array.isArray(t), Zo = 64e3, Qo = (t) => {
  if (t.includes(0)) return !1;
  try {
    return new TextDecoder("utf-8", { fatal: !0 }).decode(t).length <= Zo;
  } catch {
    return !1;
  }
};
async function ce(t, e, n) {
  if (!Pe(t)) return null;
  if (t.bytes === void 0)
    return typeof t.url == "string" && !t.url.startsWith(q) && typeof t.sha256 == "string" && Wo.test(t.sha256) ? { url: t.url, sha256: t.sha256 } : null;
  const r = qo(t.bytes);
  if (!r || r.length === 0 || r.length > as) return null;
  let s;
  if (e.kind === "glb") {
    if (!Vo(r)) return null;
    s = "model/gltf-binary";
  } else if (e.kind === "picture") {
    if (s = Jo(r) ? "image/png" : Yo(r) ? "image/webp" : "", !s) return null;
  } else if (e.kind === "script") {
    if (!Qo(r)) return null;
    s = "text/javascript";
  } else {
    if (!Xo(r)) return null;
    s = typeof t.type == "string" && /^audio\/[a-z0-9.+-]{1,40}$/u.test(t.type) ? t.type : "application/octet-stream";
  }
  const o = await Go(r);
  return n.push({ slot: e.slot, name: e.name, type: s, bytes: r, sha256: o }), { url: `${q}${o}`, sha256: o };
}
async function nl(t, e, n, r) {
  if (!Pe(t)) return { why: "item" };
  if (t.sale !== void 0 || t.model !== void 0 || t.thumb !== void 0) return { why: "item" };
  const s = (f, h) => f === void 0 || Array.isArray(f) && f.every((g) => h.includes(g));
  if (!s(t.behaviors, on) || !s(t.fits, an)) return { why: "item" };
  const o = [], i = typeof t.d == "string" ? t.d : "item", a = { ...t }, u = await ce(e, { kind: "glb", slot: "model", name: `${i}.glb` }, o);
  if (!u) return { why: "files" };
  if (a.model = u, n !== void 0) {
    const f = await ce(n, { kind: "picture", slot: "thumb", name: `${i}-picture` }, o);
    if (!f) return { why: "files" };
    a.thumb = f;
  }
  if (t.script !== void 0) {
    const f = await ce(t.script, { kind: "script", slot: "script", name: `${i}.js` }, o);
    if (!f) return { why: "files" };
    a.script = f;
  }
  if (t.sounds !== void 0) {
    if (!Pe(t.sounds) || Object.keys(t.sounds).length > v.sounds) return { why: "item" };
    const f = {};
    for (const [h, g] of Object.entries(t.sounds)) {
      const p = await ce(g, { kind: "sound", slot: `sound ${h}`, name: `${i}-${h}` }, o);
      if (!p) return { why: "files" };
      f[h] = p;
    }
    a.sounds = f;
  }
  if (t.sends !== void 0) {
    if (!Array.isArray(t.sends) || t.sends.length > v.sends) return { why: "item" };
    const f = [];
    for (const h of t.sends) {
      if (!Pe(h)) return { why: "item" };
      const g = typeof h.name == "string" ? h.name : "send", p = await ce(h.model, { kind: "glb", slot: `send ${g}`, name: `${i}-${g}.glb` }, o);
      if (!p) return { why: "files" };
      f.push({ ...h, model: p });
    }
    a.sends = f;
  }
  const l = o.filter((f, h) => o.findIndex((g) => g.sha256 === f.sha256) === h), c = Do({ ...a, now: r });
  return c ? { event: c, files: l } : { why: "item" };
}
async function rl(t, e, n) {
  if (!Pe(e) || e.bytes === void 0) return { why: "model" };
  const r = [], s = e.format === "vrm" || e.format === "glb" ? e.format : null;
  if (!s) return { why: "model" };
  const o = await ce(e, { kind: "glb", slot: "model", name: `look.${s}` }, r);
  if (!o) return { why: "files" };
  let i;
  if (e.thumb !== void 0) {
    const u = await ce(e.thumb, { kind: "picture", slot: "thumb", name: "look-picture" }, r);
    if (!u) return { why: "files" };
    i = u;
  }
  const a = Bo(t ?? {}, { url: o.url, format: s, sha256: o.sha256, ...e.height !== void 0 ? { height: e.height } : {}, ...i ? { thumb: i } : {} });
  return "why" in a ? a : { event: Fr(a.parts, a.model, n), files: r };
}
function Kr(t, e) {
  if (typeof t != "string" || t.length > 300) return !1;
  try {
    const n = new URL(t);
    if (!Es(n.origin) || n.username || n.password || n.search || n.hash || n.hostname === Ko) return !1;
    const r = n.pathname.split("/").pop() ?? "";
    return r === e || r.startsWith(`${e}.`);
  } catch {
    return !1;
  }
}
function sl(t, e) {
  return !Array.isArray(e) || e.length !== t.length ? !1 : t.every((n, r) => {
    const s = e[r];
    return !Array.isArray(s) || s.length !== n.length ? !1 : n.every((o, i) => o.startsWith(q) ? Kr(s[i], o.slice(q.length)) : s[i] === o);
  });
}
function ol(t, e, n) {
  const r = {};
  for (const s of t)
    e.forEach(
      (o, i) => o.forEach((a, u) => {
        const l = n[i]?.[u];
        a === `${q}${s.sha256}` && typeof l == "string" && (r[s.slot] = { url: l, sha256: s.sha256 });
      })
    );
  return r;
}
function il(t, e) {
  const n = [];
  for (const r of t) {
    const s = [];
    for (const o of r) {
      if (!o.startsWith(q)) {
        s.push(o);
        continue;
      }
      const i = e[o.slice(q.length)];
      if (!i || !Kr(i, o.slice(q.length))) return null;
      s.push(i);
    }
    n.push(s);
  }
  return n;
}
function al(t, e) {
  const n = (m) => t.filter((d) => d[0] === m), r = (m) => n(m)[0], s = r("title")?.[1] ?? "An item", o = (m) => m >= 1024 * 1024 ? `${(m / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(m / 1024))} KB`, i = [], a = r("summary")?.[1];
  a && i.push(`"${a}"`);
  const u = r("size")?.[1];
  u && i.push(`Size: ${u.split(" ").join(" × ")} metres.`);
  const l = n("behavior").map((m) => m[1]);
  l.length && i.push(`It can be: ${l.join(", ")}.`);
  const c = r("fits")?.slice(1) ?? [], f = { place: "placed in a room", head: "on the head", back: "on the back", "hand-left": "in the left hand", "hand-right": "in the right hand", side: "at the side" };
  c.length && i.push(`It goes: ${c.map((m) => f[m] ?? m).join(", ")}.`), r("use")?.[1] === "granted" && i.push("Only someone you grant it to may use it.");
  const h = n("sends").map((m) => m[1]);
  h.length && i.push(`It sends out: ${h.join(", ")}.`);
  for (const m of n("effect")) i.push(`Its ${m[1]} takes ${String(-Number(m[3]))} from a person's ${m[2]} where the world allows it.`);
  const g = n("rounds");
  for (const m of g) i.push(`It holds ${m[2]} ${m[1]}.`);
  const p = n("does").map((m) => `"${m[2]}"`);
  p.length && i.push(`Its buttons say: ${p.join(" and ")}.`), r("aim") && i.push("It has a sight to aim by.");
  const y = n("tint").map((m) => m[2]);
  y.length && i.push(`Colours its holder may choose: ${y.join(", ")}.`);
  const b = n("sound").map((m) => m[1]);
  if (b.length && i.push(`Its sounds: ${b.join(", ")}.`), r("script")) {
    const m = e.find((d) => d.slot === "script");
    i.push(`It has its own script${m ? ` (${o(m.bytes.length)})` : ""}. It runs only for whoever carries it, shut away: no network, no storage, nothing of yours or the world's. Each world chooses whether scripted items run there, and each person is asked the first time they use it.`);
  }
  const w = r("license")?.[1];
  return w && i.push(`Licence: ${w}.`), e.length && i.push(`Saved to your file servers, in public: ${e.map((m) => `${m.slot} (${o(m.bytes.length)})`).join(", ")}.`), { title: s, lines: i };
}
const Wr = 37304, xt = {
  /** The most a save may hold, in bytes of UTF-8. It has to fit in one note that any relay will take. */
  dataBytes: 32768,
  /** No more saves than this for one world in `perMs`, and in an hour. Counted apart from notes and passes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** A save handed over to be opened is not read past this many characters of content. */
  contentChars: 7e4
}, ei = /^[a-z0-9][a-z0-9-]{0,31}$/u, ti = /^[0-9a-f]{64}$/u, ni = "Something a world keeps for its visitor. Only they can read it.";
function de(t) {
  return typeof t == "string" && ei.test(t) ? t : "";
}
function cn(t) {
  return typeof t == "string" && t.length <= xt.dataBytes && ft(t).length <= xt.dataBytes;
}
function Hr(t, e, n) {
  const r = E(e), s = de(n);
  return !r || !s ? "" : qn(_s(t, ft(`nswp-save
${r}
${s}`)));
}
function ll(t) {
  const e = E(t.world), n = de(t.slot), r = Hr(t.conversationKey, e, n);
  if (!r || !cn(t.data)) return null;
  const s = JSON.stringify({ v: 1, world: e, slot: n, data: t.data });
  return {
    kind: Wr,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", r],
      ["alt", ni]
    ],
    content: eo(t.conversationKey, s)
  };
}
function cl(t, e) {
  const n = E(e.world);
  if (!n || !t || typeof t != "object" || !ti.test(e.pubkey)) return null;
  const r = t;
  if (r.kind !== Wr || r.pubkey !== e.pubkey || typeof r.content != "string" || r.content.length > xt.contentChars || !Array.isArray(r.tags)) return null;
  let s;
  try {
    s = JSON.parse(no(e.conversationKey, r.content));
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.v !== 1 || s.world !== n) return null;
  const o = de(s.slot);
  if (!o || !cn(s.data)) return null;
  const i = r.tags.find((a) => Array.isArray(a) && a[0] === "d");
  return !i || i[1] !== Hr(e.conversationKey, n, o) ? null : { slot: o, data: s.data, at: typeof r.created_at == "number" && Number.isInteger(r.created_at) ? r.created_at : 0 };
}
const un = 30078, Gr = "nswp", ye = { read: 2e3, write: 500, ahead: 600, root: 4 }, ri = /^[0-9a-f]{64}$/u, si = /^[0-9a-f]{128}$/u, oi = /^[a-z0-9][a-z0-9._-]{0,63}$/u, ii = /^([^:]*):governance:([^:]*):v([^:]*):([\s\S]*)$/u, ge = (t) => typeof t == "string" && ri.test(t);
function We(t) {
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
const ai = (t, e) => `${Gr}:governance:${t}:v1:${e}`, Vr = (t) => {
  const e = t;
  return !!e && typeof e == "object" && ge(e.id) && ge(e.pubkey) && typeof e.sig == "string" && si.test(e.sig) && Number.isInteger(e.kind) && Number.isInteger(e.created_at) && typeof e.content == "string" && Array.isArray(e.tags) && e.tags.every((n) => Array.isArray(n) && n.every((r) => typeof r == "string"));
}, Jr = (t) => {
  const e = Array.isArray(t) ? t : [t];
  return e.length >= 1 && e.length <= ye.root && e.every(ge) ? [...new Set(e)] : null;
}, Yr = (t) => {
  try {
    return J({ ...t, tags: t.tags.map((e) => [...e]) });
  } catch {
    return !1;
  }
};
function Mt(t, e = {}) {
  const n = (y) => ({ ok: !1, reason: y }), r = e.now ?? Math.floor(Date.now() / 1e3);
  if (!Vr(t)) return n("not_an_event");
  const s = t;
  if (s.kind !== un) return n("wrong_kind");
  const o = s.tags.filter((y) => y[0] === "d"), i = o.length === 1 ? ii.exec(o[0][1] ?? "") : null;
  if (!i || !oi.test(i[1]) || !/^[0-9]+$/u.test(i[3])) return n("bad_d");
  const [, , a, u, l] = i;
  if (u !== "1") return n("unsupported_version");
  if (a !== "user-allow" && a !== "user-deny") return n("unsupported_scope");
  if (!We(l)) return n("bad_subject");
  const c = (y, b) => {
    const w = s.tags.filter((m) => m[0] === y);
    return w.length === 1 && w[0][1] === b;
  };
  if (!c("v", u) || !c("scope", a) || !c("subject", l)) return n("tag_mismatch");
  const f = e.root === void 0 ? [l.slice(l.indexOf(":") + 1, l.indexOf(":") + 65)] : Jr(e.root);
  if (!f || !f.includes(s.pubkey)) return n("wrong_signer");
  if (s.content !== "") return n("content_not_empty");
  const h = s.tags.filter((y) => y[0] === "p");
  if (h.length > ye.read) return n("too_many_entries");
  if (s.created_at > r + ye.ahead) return n("from_the_future");
  if (!Yr(s)) return n("bad_signature");
  const g = [];
  let p = 0;
  for (const y of h)
    ge(y[1]) ? g.includes(y[1]) || g.push(y[1]) : p++;
  return g.sort(), { ok: !0, scope: a, subject: l, signer: s.pubkey, entries: g, skipped: p };
}
function ul(t, e) {
  const n = e.now ?? Math.floor(Date.now() / 1e3), r = `${e.namespace ?? Gr}:governance:${e.scope}:v1:${e.subject}`, s = e.root === void 0 ? We(e.subject) ? [e.subject.split(":")[1]] : null : Jr(e.root);
  if (!s) return { ok: !1, reason: "wrong_signer", futureDated: [] };
  const o = [], i = [], a = /* @__PURE__ */ new Set();
  for (const u of t) {
    if (!Vr(u) || u.kind !== un || !s.includes(u.pubkey) || a.has(u.id)) continue;
    const l = u.tags.filter((c) => c[0] === "d");
    l.length !== 1 || l[0][1] !== r || !Yr(u) || (a.add(u.id), u.created_at > n + ye.ahead ? i.push(u.id) : o.push(u));
  }
  return o.length ? (o.sort((u, l) => l.created_at - u.created_at || (u.id < l.id ? -1 : 1)), { ...Mt(o[0], { root: s, now: n }), futureDated: i }) : { ok: !1, reason: "not_found", futureDated: i };
}
function fl(t) {
  const e = [...new Set(t.people)].sort();
  if (!We(t.subject) || e.length > ye.write || !e.every(ge) || !Number.isSafeInteger(t.createdAt)) return null;
  const n = Number.isSafeInteger(t.notBefore) && t.notBefore + 1 > t.createdAt ? t.notBefore + 1 : t.createdAt;
  return { kind: un, created_at: n, content: "", tags: [["d", ai(t.scope, t.subject)], ["v", "1"], ["scope", t.scope], ["subject", t.subject], ...e.map((r) => ["p", r])] };
}
const Xr = ["allow", "unallow", "block", "unblock"], Bn = (t) => t === "allow" || t === "unallow" ? "user-allow" : "user-deny";
function li(t, e, n) {
  const r = t.includes(n);
  return e === "allow" || e === "block" ? r ? null : [...t, n].sort() : r ? t.filter((s) => s !== n) : null;
}
function dl(t, e, n) {
  const r = /^37300:([0-9a-f]{64}):([\s\S]{1,128})$/u.exec(n), s = t;
  if (!r || !s || typeof s != "object" || !s.publishers || !s.worlds || typeof s.publishers != "object" || typeof s.worlds != "object") return null;
  const [, o, i] = r, a = (h) => {
    const g = s.publishers[h]?.worlds;
    return Array.isArray(g) && g.includes(i);
  };
  if (!Object.prototype.hasOwnProperty.call(s.worlds, i) || !a(o)) return null;
  const u = s.worlds[i];
  let l = "";
  try {
    l = new URL(String(u.entry?.url)).origin;
  } catch {
    return null;
  }
  if (l !== e) return null;
  const c = Array.isArray(u.keepers) ? [...new Set(u.keepers.filter(ge))] : [], f = c.length ? c.slice(0, ye.root) : Object.keys(s.publishers).filter((h) => ge(h) && a(h)).slice(0, ye.root);
  return f.length ? { coordinate: n, keepers: f, d: i } : null;
}
function hl(t, e) {
  const n = Mt(t, { root: [e.pubkey], now: e.now });
  if (!n.ok || n.subject !== e.world || n.scope !== Bn(e.change) || n.skipped !== 0) return !1;
  const r = e.list === null ? [] : ((o) => o.ok && o.subject === e.world && o.scope === Bn(e.change) ? o.entries : null)(Mt(e.list, { root: [e.pubkey], now: e.now }));
  if (!r) return !1;
  const s = li(r, e.change, e.key);
  return !!s && JSON.stringify(s) === JSON.stringify(n.entries) && Math.abs(t.created_at - e.now) < 600;
}
const pl = ["https://portal.bitblocks.network"], yl = ["https://bitportal.network", "https://www.bitportal.network"], gl = "https://*.bitblocks.network", ml = "https://*.bitportal.network";
function Un(t) {
  const e = t;
  return !e || typeof e != "object" || typeof e.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(e.senderPublicKey) || typeof e.payload != "string" || e.payload.length === 0 || e.payload.length > 4e3 ? null : { senderPublicKey: e.senderPublicKey, payload: e.payload };
}
const Rt = 3, bl = { burst: 6, perMs: 6e4, hourly: 60 }, Ve = {
  /** A list handed over to be changed is not read past this many tags, or this much content. */
  tags: 2e4,
  contentChars: 1e5,
  tagItems: 16,
  tagChars: 1e3
}, ci = ["follows", "messages", "items"];
function Re(t) {
  return Array.isArray(t) ? ci.filter((e) => t.includes(e)) : [];
}
const ui = ["nswp:world", "bitlogin:site"], fi = /^[0-9a-f]{64}$/u;
function Fn(t, e) {
  if (t && (t.kind !== Rt || !Array.isArray(t.tags)) || !t && !e.fromNothing) return null;
  const n = typeof e.add == "string" ? e.add.toLowerCase() : "", r = typeof e.remove == "string" ? e.remove.toLowerCase() : "";
  if (n === "" == (r === "")) return null;
  const s = n || r;
  if (!fi.test(s) || n && (t?.pubkey ?? e.pubkey) === n) return null;
  const o = t ? t.tags.filter((c) => Array.isArray(c) && c.every((f) => typeof f == "string") && !ui.includes(c[0] ?? "")) : [], i = (c) => c[0] === "p" && typeof c[1] == "string" && c[1].toLowerCase() === s, a = o.some(i);
  if (n ? a : !a) return null;
  const u = n ? [...o.map((c) => [...c]), ["p", n]] : o.filter((c) => !i(c)).map((c) => [...c]), l = Math.max(Math.floor(e.nowSeconds), t ? t.created_at + 1 : 0);
  return { kind: Rt, created_at: l, tags: u, content: typeof t?.content == "string" ? t.content : "" };
}
function di(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.kind !== Rt || n.pubkey !== e || !Array.isArray(n.tags) || n.tags.length > Ve.tags || typeof n.content != "string" || n.content.length > Ve.contentChars) return null;
  for (const r of n.tags)
    if (!Array.isArray(r) || r.length > Ve.tagItems || !r.every((s) => typeof s == "string" && s.length <= Ve.tagChars)) return null;
  return J(t) ? t : null;
}
function wl(t) {
  const e = { add: t.add, remove: t.remove, nowSeconds: t.nowSeconds, pubkey: t.pubkey };
  if (t.list === null || t.list === void 0) return t.seen ? null : Fn(null, { ...e, fromNothing: !0 });
  const n = di(t.list, t.pubkey);
  return !n || t.seen && n.created_at < t.seen ? null : Fn(n, e);
}
function Al(t, e) {
  return t === null ? e.answered > 0 && e.newestAt === 0 : t.created_at >= e.newestAt;
}
const qr = 37308, Zr = "bag", Ct = 37303, hi = "A bag: the items this person has", oe = {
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
}, vl = { burst: 3, perMs: 6e4, hourly: 20 }, Kn = 20, kl = { burst: 6, perMs: 6e4, hourly: 60 }, pi = ["nswp:world", "bitlogin:site"], yi = /^[0-9a-f]{64}$/u, gi = /^[a-z0-9][a-z0-9-]{0,63}$/u;
function ae(t) {
  if (typeof t != "string" || t.length > 200) return "";
  const [e, n, ...r] = t.split(":"), s = r.join(":");
  return e === String(Ct) && yi.test(n ?? "") && gi.test(s) ? `${Ct}:${n}:${s}` : "";
}
function mi(t) {
  if (!t || !Array.isArray(t.tags)) return [];
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tags) {
    if (!Array.isArray(n) || n[0] !== "a") continue;
    const r = ae(n[1]);
    r && e.size < oe.items && e.add(r);
  }
  return [...e];
}
function bi(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.kind !== qr || n.pubkey !== e || !Array.isArray(n.tags) || n.tags.length > oe.tags) return null;
  for (const s of n.tags)
    if (!Array.isArray(s) || s.length > oe.tagItems || !s.every((o) => typeof o == "string" && o.length <= oe.tagChars)) return null;
  const r = n.tags.filter((s) => s[0] === "d");
  return r.length !== 1 || r[0][1] !== Zr ? null : J(t) ? t : null;
}
function Sl(t, e) {
  let n = null;
  for (const r of t) {
    const s = bi(r, e);
    s && (!n || s.created_at > n.created_at || s.created_at === n.created_at && s.id < n.id) && (n = s);
  }
  return n;
}
function Il(t, e) {
  const n = t.filter((o) => o.responded);
  if (n.length < Math.min(2, t.length) || n.length === 0) return !1;
  const r = new Set(e);
  return t.filter((o) => r.has(o.relayUrl)).length === 0 || n.some((o) => r.has(o.relayUrl));
}
function El(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t.items_offered : null;
  if (!Array.isArray(e)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const r of e.slice(0, oe.offered)) {
    const s = oo(r), o = ae(s ? `${s.kind}:${s.pubkey}:${s.identifier}` : r);
    !o || n.has(o) || n.set(o, { item: o, relays: (s?.relays ?? []).filter((i) => i.length <= oe.hintChars).slice(0, oe.hints) });
  }
  return [...n.values()];
}
function wi(t, e) {
  const n = ae(e);
  if (!n || !J(t)) return null;
  const [, r, s] = n.split(":");
  if (t.kind !== Ct || t.pubkey !== r) return null;
  const o = t.tags.filter((i) => i[0] === "d");
  return o.length === 1 && o[0][1] === s ? t : null;
}
function _l(t, e) {
  let n = null;
  for (const r of t) {
    const s = wi(r, e);
    s && (!n || s.created_at > n.created_at) && (n = s);
  }
  return n;
}
function $l(t) {
  return t.tags.some((e) => e[0] === "guests" && e[1] === "no");
}
function Nl(t, e, n) {
  const r = ae(e);
  if (!r) return null;
  const s = t ? t.tags.filter((o) => !pi.includes(o[0] ?? "") && o[0] !== "d" && o[0] !== "alt").map((o) => [...o]) : [];
  return s.some((o) => o[0] === "a" && ae(o[1]) === r) ? { had: !0 } : mi({ tags: s }).length >= oe.items ? { full: !0 } : {
    next: {
      kind: qr,
      created_at: Math.max(Math.floor(n), t ? t.created_at + 1 : 0),
      tags: [["d", Zr], ...s, ["a", r], ["alt", hi]],
      content: ""
    }
  };
}
function Ol(t, e) {
  const n = (Array.isArray(t) ? t : []).filter((r) => typeof r == "number" && Number.isFinite(r) && r > e - 864e5 && r <= e).slice(-Kn);
  return { times: n, ok: n.length < Kn };
}
const rt = (t) => typeof t == "string" && t.includes("*") ? le(t) : E(t), fn = 30078, Qr = "bitlogin:taken-back:v1", Ai = 10002, T = {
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
}, Tl = { allBefore: 0, sites: [] }, es = /^[0-9a-f]{32}$/u, se = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 ? Math.floor(t) : 0;
function vi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t;
  if (e.v !== 1 || !Array.isArray(e.sites)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const o of e.sites.slice(0, T.sites * 2)) {
    if (!o || typeof o != "object") continue;
    const i = o, a = rt(i.site), u = se(i.before);
    !a || a !== i.site || !u || n.set(a, Math.max(n.get(a) ?? 0, u));
  }
  const r = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(e.devices) ? e.devices.slice(0, T.sites * 2) : []) {
    const i = o ?? {}, a = se(i.before);
    typeof i.device != "string" || !es.test(i.device) || !a || r.set(i.device, Math.max(r.get(i.device) ?? 0, a));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(e.vr) ? e.vr.slice(0, T.sites * 2) : []) {
    const i = o ?? {}, a = rt(i.site), u = se(i.before);
    !a || a !== i.site || !u || s.set(a, Math.max(s.get(a) ?? 0, u));
  }
  return { allBefore: se(e.all_before), sites: [...n].map(([o, i]) => ({ site: o, before: i })), ...r.size ? { devices: [...r].map(([o, i]) => ({ device: o, before: i })) } : {}, ...s.size ? { vr: [...s].map(([o, i]) => ({ site: o, before: i })) } : {} };
}
const Ll = (t) => JSON.stringify({ v: 1, all_before: t.allBefore, sites: t.sites, ...t.devices?.length ? { devices: t.devices } : {}, ...t.vr?.length ? { vr: t.vr } : {} });
function Je(t, e, n) {
  const r = Math.max(t.allBefore, e.allBefore), s = (p, y) => {
    const b = /* @__PURE__ */ new Map();
    for (const w of y) b.set(w[p], Math.max(b.get(w[p]) ?? 0, w.before));
    return [...b].map(([w, m]) => ({ [p]: w, before: m })).sort((w, m) => m.before - w.before);
  }, o = s("site", [...t.sites, ...e.sites]).filter((p) => p.before > r), i = s("device", [...t.devices ?? [], ...e.devices ?? []]).filter((p) => p.before > r && p.before + T.entrySec > n), a = s("site", [...t.vr ?? [], ...e.vr ?? []]).filter((p) => p.before > r), u = T.sites, l = [...o.slice(u), ...i.slice(u), ...a.slice(u)].map((p) => p.before), c = Math.max(r, ...l), f = o.slice(0, u).filter((p) => p.before > c), h = i.slice(0, u).filter((p) => p.before > c), g = a.slice(0, u).filter((p) => p.before > c);
  return { allBefore: c, sites: f, ...h.length ? { devices: h } : {}, ...g.length ? { vr: g } : {} };
}
function xl(t, e, n) {
  const r = Math.floor(n);
  if ("site" in e && e.vr === !0) {
    const o = rt(e.site);
    return o ? Je(t, { allBefore: 0, sites: [], vr: [{ site: o, before: r }] }, r) : t;
  }
  if ("all" in e) return Je(t, { allBefore: r, sites: [] }, r);
  if ("device" in e) return es.test(e.device) ? Je(t, { allBefore: 0, sites: [], devices: [{ device: e.device, before: r }] }, r) : t;
  const s = rt(e.site);
  return s ? Je(t, { allBefore: 0, sites: [{ site: s, before: r }] }, r) : t;
}
function Ml(t, e, n) {
  const r = le(e);
  return (t.vr ?? []).some((s) => s.before >= n && (s.site === e || (r ? Be(s.site, r) : !!le(s.site) && Be(e, s.site))));
}
function ki(t, e, n, r) {
  if (t.allBefore >= n || r && (t.devices ?? []).some((o) => o.device === r && o.before >= n)) return !0;
  const s = le(e);
  return t.sites.some(
    (o) => o.before >= n && (o.site === e || (s ? Be(o.site, s) : !!le(o.site) && Be(e, o.site)))
  );
}
function Rl(t, e, n) {
  let r = null;
  for (const s of t)
    !J(s) || s.kind !== fn || s.pubkey !== e || s.tags.some((o) => o[0] === "d" && o[1] === Qr) && (s.created_at > n + T.skewSec || (!r || s.created_at > r.created_at) && (r = s));
  return r;
}
function dn(t) {
  const e = t.toLowerCase().replace(/\.$/u, "");
  if (!e.includes(".") || e.startsWith("[") || e.includes(":") || /^[0-9.]+$/u.test(e) || /^0x/u.test(e)) return !1;
  const n = e.split(".");
  return !n.every((r) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/u.test(r)) || /^[0-9]+$/u.test(n[n.length - 1]) ? !1 : !["localhost", "local", "internal", "lan", "home", "intranet", "private", "corp", "test", "invalid", "onion"].includes(n[n.length - 1]);
}
function Si(t, e = T.relays) {
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const r of t) {
    if (typeof r != "string" || r.length > 200 || !so(r)) continue;
    let s;
    try {
      s = new URL(r);
    } catch {
      continue;
    }
    if (s.protocol !== "wss:" || s.search || !dn(s.hostname)) continue;
    const o = `${s.protocol}//${s.host}${s.pathname === "/" ? "" : s.pathname}`;
    if (n.includes(o) || n.push(o), n.length >= e) break;
  }
  return n;
}
function Cl(t, e, n = T.relays) {
  let r = null;
  for (const s of t)
    !J(s) || s.kind !== Ai || s.pubkey !== e || (!r || s.created_at > r.created_at) && (r = s);
  return r ? Si(
    r.tags.filter((s) => s[0] === "r" && (s[2] === void 0 || s[2] === "write")).map((s) => s[1]),
    n
  ) : [];
}
function Ii(t) {
  return t.answered < Math.min(2, t.asked) || t.answered === 0 ? !1 : t.newestAt === null ? t.seenAt === 0 : t.readable && t.newestAt >= t.seenAt;
}
const Dl = (t) => `bitlogin:take-back-round:v1:${t}`;
function jl(t, e) {
  if (typeof t != "string" || t.length > 2e5) return null;
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return null;
  }
  return !n || typeof n.at != "number" || !Number.isFinite(n.at) || n.at > e + 5 || e - n.at >= T.checkEverySec ? null : n.pending === !0 ? { at: n.at, pending: !0, asked: 0, answered: 0, records: [], lists: [] } : typeof n.asked != "number" || typeof n.answered != "number" || !Array.isArray(n.records) || !Array.isArray(n.lists) ? null : { at: n.at, asked: n.asked, answered: n.answered, records: n.records.slice(0, 24), lists: n.lists.slice(0, 24) };
}
function Ei(t, e, n) {
  const r = Math.max(n, 0);
  return r && t - r < T.checkEverySec ? "fresh" : t - Math.max(r, e) >= T.staleSec ? "overdue" : "due";
}
function Pl(t, e) {
  return { kinds: [fn], authors: [t], "#d": [Qr], since: Math.floor(e) };
}
const zl = (t) => `bitlogin:widget-take-back:v1:${t}`, Bl = 1;
function Ul(t) {
  let e = t;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch {
      return null;
    }
  if (!e || typeof e != "object") return null;
  const n = e, r = se(n.at);
  return r ? { at: r, checkedAt: se(n.checkedAt), seenAt: se(n.seenAt) } : null;
}
const Fl = (t) => JSON.stringify(t), Kl = (t) => `bitlogin:take-back-seen:v1:${t}`;
function Wl(t) {
  if (typeof t != "string") return null;
  try {
    return vi(JSON.parse(t));
  } catch {
    return null;
  }
}
function Hl(t, e) {
  return e.checkedAt > t + T.skewSec || e.at > t + T.skewSec ? "due" : Ei(t, e.at, e.checkedAt);
}
function Gl(t) {
  return t.known && ki(t.known, t.site, t.check.at) ? { state: "ended" } : Ii({ asked: t.round.asked, answered: t.round.answered, seenAt: t.check.seenAt, newestAt: t.newestAt, readable: t.readable }) ? { state: "ok", check: { ...t.check, checkedAt: t.round.at, seenAt: Math.max(t.check.seenAt, t.readable && t.newestAt !== null ? t.newestAt : 0) } } : t.due === "overdue" ? { state: "stale" } : { state: "ok" };
}
function Vl(t) {
  const e = typeof t == "string" ? t.trim() : "";
  if (!e) return { refused: "Type the address of the app, as your browser shows it." };
  if (e.length > 300 || /\s/u.test(e)) return { refused: "That isn't an address. Type it as your browser shows it, such as app.example.com." };
  const n = /^[a-z][a-z0-9+.-]*:\/\//iu.test(e);
  if (n && !/^https?:\/\//iu.test(e)) return { refused: "Only a web address can be taken back: one that starts https:// or http://." };
  const r = /^(localhost|127\.\d{1,3}\.\d{1,3}\.\d{1,3}|\[::1\])(:\d+)?(\/|$)/iu.test(e), s = n ? e : `${r ? "http" : "https"}://${e}`;
  if (/^https:\/\/\*\./iu.test(s)) {
    const a = le(s.toLowerCase().replace(/\/+$/u, ""));
    return a ? { site: a } : { refused: "That isn't an address BitLogin can take back. A whole domain is written *.example.com." };
  }
  const o = E(s);
  if (!o) return { refused: "That isn't an address. Type it as your browser shows it, such as app.example.com." };
  const i = new URL(o).hostname;
  return !i.includes(".") && i !== "localhost" && !i.startsWith("[") ? { refused: "That isn't a full address. Type it as your browser shows it, such as app.example.com." } : { site: o };
}
const Jl = "bitlogin:signed-in-at:v1", ts = 200, Yl = { apps: [] };
function Xl(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t;
  if (e.v !== 1 || !Array.isArray(e.apps)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const r of e.apps.slice(0, ts * 2)) {
    const s = r ?? {}, o = E(s.site), i = se(s.at);
    !o || o !== s.site || !i || n.set(o, Math.min(n.get(o) ?? i, i));
  }
  return { apps: [...n].map(([r, s]) => ({ site: r, at: s })) };
}
const ql = (t) => JSON.stringify({ v: 1, apps: t.apps });
function Zl(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const { site: s, at: o } of [...t.apps, ...e.apps]) n.set(s, Math.min(n.get(s) ?? o, o));
  return { apps: [...n].map(([s, o]) => ({ site: s, at: o })).sort((s, o) => o.at - s.at || (s.site < o.site ? -1 : 1)).slice(0, ts) };
}
const Ql = (t, e) => !!E(e) && !t.apps.some((n) => n.site === e);
function ec(t, e, n, r) {
  let s = null;
  for (const o of t)
    !J(o) || o.kind !== fn || o.pubkey !== e || o.tags.some((i) => i[0] === "d" && i[1] === n) && (o.created_at > r + T.skewSec || (!s || o.created_at > s.created_at) && (s = o));
  return s;
}
const st = "https://*.", _i = [
  "bitblocks.network",
  // BitPortal's worlds' new home (the owner, 2026-12-04/05): <world>.bitportal.network, run by the same owner.
  "bitportal.network"
];
function le(t) {
  if (typeof t != "string" || t.length > 260 || !t.startsWith(st)) return "";
  const e = t.slice(st.length);
  return e !== e.toLowerCase() || e.endsWith(".") || !dn(e) ? "" : t;
}
const hn = (t) => le(t) ? t.slice(st.length) : "";
function Be(t, e) {
  const n = hn(e);
  if (!n || typeof t != "string") return !1;
  try {
    const r = new URL(t);
    return r.protocol !== "https:" || r.port || r.origin !== t || !dn(r.hostname) ? !1 : r.hostname === n || r.hostname.endsWith(`.${n}`);
  } catch {
    return !1;
  }
}
const tc = (t) => _i.includes(hn(t)), $i = ["bitblocks.network", "bitportal.network"], Ni = ["bitblocks.network"], nc = (t) => Ni.some((e) => Be(t, `${st}${e}`)), rc = (t) => typeof t == "string" && $i.includes(hn(t)), Dt = 14, ns = 13, Oi = 1059, Ti = 10050, ot = {
  /** The most characters in one message. */
  chars: 2e3,
  /** No more than this many relays are put in a list of where messages reach someone. */
  relays: 4,
  /** A wrap handed over to be opened is not read past this many characters of content. */
  wrapChars: 6e4
}, sc = { burst: 10, perMs: 6e4, hourly: 200 }, oc = { burst: 600, perMs: 6e4, hourly: 12e3 }, ic = { burst: 3, perMs: 6e4, hourly: 12 }, it = /^[0-9a-f]{64}$/u, Li = [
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
function at(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, ot.chars * 8).normalize("NFC")) {
    const r = n.codePointAt(0);
    e += Li.some(([s, o]) => r >= s && r <= o) ? " " : n;
  }
  return e = e.replace(/[^\S\n]+/gu, " ").replace(/ ?\n ?/gu, `
`).replace(/\n{3,}/gu, `

`).trim(), [...e].slice(0, ot.chars).join("").trim();
}
function xi(t) {
  const e = at(t.text);
  if (!it.test(t.from) || typeof t.to != "string" || !it.test(t.to) || t.from === t.to || !e) return null;
  const n = { kind: Dt, pubkey: t.from, created_at: Math.floor(t.nowSeconds), tags: [["p", t.to]], content: e };
  return { ...n, id: Zn(n) };
}
function ac(t, e) {
  const n = t.getPublicKey(), r = xi({ from: n, to: e.to, text: e.text, nowSeconds: e.nowSeconds });
  if (!r) return null;
  const s = JSON.stringify(r), o = (i) => t.signEvent({ kind: ns, created_at: Math.floor(e.nowSeconds), tags: [], content: t.nip44Encrypt(i, s) });
  return { message: r, seals: [o(r.tags[0][1]), o(n)] };
}
function Mi(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  return !J(e) || e.kind !== ns || e.tags.length !== 0 ? null : e;
}
function Ri(t, e, n) {
  let r;
  try {
    r = JSON.parse(t);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.kind !== Dt || r.pubkey !== e || typeof r.pubkey != "string" || !it.test(r.pubkey) || typeof r.content != "string" || typeof r.created_at != "number" || !Number.isInteger(r.created_at) || !Array.isArray(r.tags) || !r.tags.every((a) => Array.isArray(a) && a.every((u) => typeof u == "string"))) return null;
  const s = [...new Set(r.tags.filter((a) => a[0] === "p" && typeof a[1] == "string" && it.test(a[1])).map((a) => a[1]))], o = at(r.content);
  return s.length === 0 || !o || r.pubkey !== n && !s.includes(n) ? null : { id: Zn({ kind: Dt, pubkey: r.pubkey, created_at: r.created_at, tags: r.tags, content: r.content }), from: r.pubkey, to: s, text: o, at: r.created_at };
}
function lc(t, e) {
  const n = t.getPublicKey();
  if (!e || typeof e != "object") return null;
  const r = e;
  if (r.kind !== Oi || typeof r.content != "string" || r.content.length > ot.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20 || !J(e) || !e.tags.some((s) => s[0] === "p" && s[1] === n)) return null;
  try {
    const s = Mi(t.nip44Decrypt(e.pubkey, e.content));
    return s ? Ri(t.nip44Decrypt(s.pubkey, s.content), s.pubkey, n) : null;
  } catch {
    return null;
  }
}
function rs(t) {
  if (typeof t != "string" || t.length > 200) return "";
  try {
    const e = new URL(t.trim()), n = e.hostname;
    return e.protocol !== "wss:" || e.username || e.password || !n.includes(".") || n.startsWith("[") || /^[0-9.]+$/u.test(n) || /\.(local|localhost|internal|lan|home)$/iu.test(n) ? "" : (e.hash = "", e.href.replace(/\/$/u, ""));
  } catch {
    return "";
  }
}
const Ci = 22242, cc = { burst: 10, perMs: 6e4, hourly: 60 };
function uc(t, e) {
  if (typeof t.relay != "string" || rs(t.relay) !== t.relay) return null;
  const n = t.challenge;
  return typeof n != "string" || n.length < 1 || n.length > 256 || !/^[\x21-\x7e]+$/u.test(n) ? null : { kind: Ci, created_at: Math.floor(e), tags: [["relay", t.relay], ["challenge", n]], content: "" };
}
function fc(t, e) {
  if (!Array.isArray(t) || t.length > 8) return null;
  const n = [...new Set(t.map(rs).filter(Boolean))].slice(0, ot.relays);
  return n.length === 0 ? null : { kind: Ti, created_at: Math.floor(e), tags: n.map((r) => ["relay", r]), content: "" };
}
const Di = 37306, Wn = 37300, jt = {
  /** No more scores than this for one world in `perMs`, and in an hour. Counted apart from notes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The most a score may be. */
  most: 9007199254740991,
  /** The longest a board's title may be, in characters. */
  title: 60
}, ji = /^[a-z0-9][a-z0-9-]{0,31}$/u, Pi = /^(\d+):([0-9a-f]{64}):(.*)$/su;
function Ee(t) {
  if (typeof t != "string" || t.length > 200) return "";
  const e = Pi.exec(t);
  return e && Number(e[1]) === Wn && e[3] !== "" ? `${Wn}:${e[2]}:${e[3]}` : "";
}
function Pt(t) {
  return typeof t == "string" && ji.test(t) ? t : "";
}
function zt(t) {
  const e = typeof t == "string" && /^\d{1,16}$/u.test(t) ? Number(t) : t;
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0 && e <= jt.most ? e : null;
}
function Bt(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, jt.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, jt.title).join("").trim();
}
function zi(t, e) {
  if (t !== "time") return String(e).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
  const n = Math.round(e / 100), r = Math.floor(n / 600), s = n % 600 / 10;
  return r ? `${r} min ${s.toFixed(1)} s` : `${s.toFixed(1)} s`;
}
function dc(t) {
  const e = E(t.origin), n = Ee(t.world), r = Pt(t.board), s = zt(t.score);
  if (!e || !n || !r || s === null) return null;
  const o = Bt(t.title), i = t.format === "time" ? "time" : "number";
  return {
    kind: Di,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["board", r, ...o ? [o] : []],
      ["score", String(s), ...i === "time" ? ["time"] : []],
      ["alt", `A score in a world: ${o ? `${o}: ` : ""}${zi(i, s)}`],
      [lt, e]
    ],
    content: ""
  };
}
const Bi = 37307, Hn = {
  /** No more than this many for one world in `perMs`, and in an hour. Counted apart from notes and scores. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The longest a title may be, in characters. */
  title: 60
}, Ui = /^[a-z0-9][a-z0-9-]{0,31}$/u;
function Ut(t) {
  return typeof t == "string" && Ui.test(t) ? t : "";
}
function Ft(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, Hn.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, Hn.title).join("").trim();
}
function hc(t) {
  const e = E(t.origin), n = Ee(t.world), r = Ut(t.id), s = Ft(t.title);
  return !e || !n || !r || !s ? null : {
    kind: Bi,
    created_at: Math.floor(t.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["achievement", r],
      ["title", s],
      ["alt", `An achievement in a world: ${s}`],
      [lt, e]
    ],
    content: ""
  };
}
const ss = "nswp-signer", os = "nswp-handoff", ht = 1, Ce = {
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
  passBurst: 10,
  /**
   * And this many in an hour. As for the visitor's below (the owner, 2026-12-22; it was two and ten): somebody signed in
   * who goes through doors or loads a room again needs a pass each time, and met the old number.
   */
  passHourly: 120,
  /**
   * The same for the account signed in to BitLogin itself, and a family's guest, with nothing allowed for the site
   * (2026-12-22): more than anyone meets by walking between worlds under one address, as a guest there gets a new pass
   * at each load. A pass is good for four hours, so another gives a site little that the first didn't.
   */
  visitorPassBurst: 10,
  visitorPassHourly: 120
}, Fi = [1, 7], Ki = [4, 13, 14, 15, 1059, 1060, 13194, 22242, 23194, 23195, 24133, 27235, 27300, 27301, 30078], Wi = [0, 5, 10002], pc = { burst: 2, perMs: 6e4, hourly: 10 }, yc = !0, gc = 5 * 6e4;
function pn(t) {
  return typeof t != "number" || !Number.isInteger(t) || t < 0 || t > 65535 || Ki.includes(t) ? "never" : Fi.includes(t) ? "ordinary" : "careful";
}
const lt = "nswp:world";
function E(t) {
  if (typeof t != "string" || t.length > 300) return "";
  try {
    const e = new URL(t);
    return (e.protocol === "https:" || e.protocol === "http:") && e.origin !== "null" ? e.origin : "";
  } catch {
    return "";
  }
}
function Kt(t) {
  if (typeof t != "string") return "";
  let e = "";
  for (const n of t.slice(0, 400).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    e += s ? " " : n;
  }
  return [...e.replace(/\s+/gu, " ").trim()].slice(0, 48).join("").trim();
}
function Hi(t, e, n) {
  return yn(t, e, n, (r) => pn(r) === "ordinary");
}
const Gi = 27300;
function mc(t) {
  return !t || t.sign.includes(Gi);
}
const Gn = 37308, Vi = ["https://portal.bitblocks.network", "https://bitportal.network", "https://www.bitportal.network"];
function bc(t, e, n) {
  const r = t, s = Vi.includes(e) && r?.kind === Gn && Array.isArray(r.tags) && r.tags.some((o) => Array.isArray(o) && o[0] === "d") && r.tags.filter((o) => Array.isArray(o) && o[0] === "d").every((o) => o[1] === "bag" && o.length === 2);
  return yn(t, e, n, (o) => pn(o) === "ordinary" || o === Gn && s);
}
function Ji(t, e, n) {
  return yn(t, e, n, (r) => pn(r) === "careful" && Wi.includes(r));
}
function yn(t, e, n, r) {
  const s = E(e);
  if (!s || !t || typeof t != "object") return null;
  const o = t;
  if (!r(o.kind) || typeof o.content != "string" || [...o.content].length > Ce.contentChars || !Array.isArray(o.tags) || o.tags.length > Ce.tags) return null;
  const i = [];
  for (const a of o.tags) {
    if (!Array.isArray(a) || a.length === 0 || a.length > Ce.tagItems || !a.every((u) => typeof u == "string" && u.length <= Ce.tagChars)) return null;
    a[0] !== lt && i.push([...a]);
  }
  return i.push([lt, s]), { kind: o.kind, created_at: Math.floor(n), tags: i, content: o.content };
}
function wc(t = Ce, e = []) {
  let n = e.filter((r) => typeof r == "number" && Number.isFinite(r));
  return {
    times: () => [...n],
    take(r) {
      return n = n.filter((s) => r - s < 36e5), n.length >= t.hourly || n.filter((s) => r - s < t.perMs).length >= t.burst ? !1 : (n.push(r), !0);
    }
  };
}
const Ac = { "https://relay.bitblocks.network": "https://blossom.bitblocks.network" }, vc = 5e3, Yi = /^order_[A-Za-z0-9_-]{12,80}$/u, ct = /^[0-9a-z-]{1,40}$/iu, N = /^[0-9a-f]{64}$/u, kc = (t) => ({ nswp: ss, v: ht, ...t });
function Sc(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.nswp !== ss || e.v !== ht || typeof e.id != "string" || !ct.test(e.id)) return null;
  if (e.t === "backlog") {
    const n = Qn(e.request);
    return n ? { t: "backlog", id: e.id, request: n } : null;
  }
  if (e.t === "state") return { t: "state", id: e.id };
  if (e.t === "standing") return { t: "standing", id: e.id };
  if (e.t === "carryReady") return { t: "carryReady", id: e.id };
  if (e.t === "carrySeal" && typeof e.to == "string" && /^[0-9a-f]{64}$/u.test(e.to)) return { t: "carrySeal", id: e.id, to: e.to };
  if (e.t === "carryOpen" && Un(e.sealed)) return { t: "carryOpen", id: e.id, sealed: Un(e.sealed) };
  if (e.t === "pair") return { t: "pair", id: e.id };
  if (e.t === "walletState" || e.t === "filesList" || e.t === "vrOff") return { t: e.t, id: e.id };
  if (e.t === "walletReceive" && X(e.sats)) return { t: "walletReceive", id: e.id, sats: X(e.sats), ...typeof e.mint == "string" && e.mint.length <= 300 ? { mint: e.mint } : {} };
  if (e.t === "walletClaim" && typeof e.quote == "string" && e.quote.length > 0 && e.quote.length <= 200) return { t: "walletClaim", id: e.id, quote: e.quote };
  if (e.t === "walletSend" && re(e.invoice)) return { t: "walletSend", id: e.id, invoice: re(e.invoice) };
  if (e.t === "walletToken" && X(e.sats)) return { t: "walletToken", id: e.id, sats: X(e.sats) };
  if (e.t === "walletTake" && typeof e.token == "string" && /^cashu[AB][A-Za-z0-9_\-=+/]{10,20000}$/u.test(e.token.trim())) return { t: "walletTake", id: e.id, token: e.token.trim() };
  if (e.t === "fileOpen" && typeof e.file == "string" && /^[A-Za-z0-9_-]{1,80}$/u.test(e.file)) return { t: "fileOpen", id: e.id, file: e.file };
  if (e.t === "fileSave") {
    const n = Ue(e);
    return n ? { t: "fileSave", id: e.id, ...n, private: e.private !== !1 } : null;
  }
  if (e.t === "confirmed" && typeof e.confirm == "string" && /^[0-9a-f]{24}$/u.test(e.confirm))
    return {
      t: "confirmed",
      id: e.id,
      confirm: e.confirm,
      yes: e.yes === !0,
      ...typeof e.file == "string" && e.file.length > 0 && e.file.length <= 200 ? { file: e.file } : {},
      // An Allow's press: only a choice among what was offered, by its number. No text.
      ...e.answer === "allow" || e.answer === "no" ? { answer: e.answer } : {},
      ...Number.isInteger(e.account) && e.account >= 1 && e.account <= 99 ? { account: e.account } : {}
    };
  if (e.t === "allow") return { t: "allow", id: e.id };
  if (e.t === "pairCancel") return { t: "pairCancel", id: e.id };
  if (e.t === "lock") return { t: "lock", id: e.id };
  if (e.t === "sign" && e.event && typeof e.event == "object") return { t: "sign", id: e.id, event: e.event };
  if (e.t === "propose" && e.event && typeof e.event == "object") return { t: "propose", id: e.id, event: e.event };
  if (e.t === "look" && e.look && typeof e.look == "object") {
    let n = 0;
    try {
      n = JSON.stringify({ look: e.look, model: e.model }, (r, s) => r === "bytes" ? 0 : s).length;
    } catch {
      return null;
    }
    return n <= 4096 ? { t: "look", id: e.id, look: e.look, ...e.model !== void 0 ? { model: e.model } : {} } : null;
  }
  if (e.t === "item" && e.item && typeof e.item == "object" && !Array.isArray(e.item)) {
    let n = 0;
    try {
      n = JSON.stringify({ item: e.item, model: e.model, thumb: e.thumb }, (r, s) => r === "bytes" ? 0 : s).length;
    } catch {
      return null;
    }
    return n <= 65536 ? { t: "item", id: e.id, item: e.item, model: e.model, ...e.thumb !== void 0 ? { thumb: e.thumb } : {} } : null;
  }
  if (e.t === "wallet") return { t: "wallet", id: e.id };
  if (e.t === "pay" && re(e.invoice)) return { t: "pay", id: e.id, invoice: re(e.invoice) };
  if (e.t === "tip" && X(e.sats) && (e.to === void 0 || typeof e.to == "string" && N.test(e.to))) return { t: "tip", id: e.id, sats: X(e.sats), ...typeof e.to == "string" ? { to: e.to } : {} };
  if (e.t === "guests" && typeof e.world == "string" && e.world.startsWith("37300:") && We(e.world) && Xr.includes(e.change) && typeof e.key == "string" && N.test(e.key) && (e.list === null || e.list && typeof e.list == "object"))
    return { t: "guests", id: e.id, world: e.world, list: e.list, change: e.change, key: e.key, none: e.none === !0 };
  if (e.t === "have" && Array.isArray(e.listings)) {
    const n = e.listings.map(ee);
    return n.length === 0 || n.length > Zi || n.some((r) => !r) ? null : { t: "have", id: e.id, listings: [...new Set(n)] };
  }
  if ((e.t === "buy" || e.t === "have") && ee(e.listing)) return { t: e.t, id: e.id, listing: ee(e.listing) };
  if (e.t === "driveHashes") return { t: "driveHashes", id: e.id };
  if (e.t === "file-pick") return { t: "file-pick", id: e.id };
  if (e.t === "file-save") {
    const n = Ue(e);
    return n ? { t: "file-save", id: e.id, ...n, private: e.private !== !1 } : null;
  }
  if (e.t === "pass" && typeof e.session == "string" && N.test(e.session)) return { t: "pass", id: e.id, session: e.session };
  if (e.t === "save" && de(e.slot) && cn(e.data)) return { t: "save", id: e.id, slot: de(e.slot), data: e.data };
  if (e.t === "find" && de(e.slot)) return { t: "find", id: e.id, slot: de(e.slot) };
  if (e.t === "open" && e.event && typeof e.event == "object") return { t: "open", id: e.id, event: e.event };
  if (e.t === "want" && e.permissions === void 0 && Array.isArray(e.more)) return { t: "wantMore", id: e.id, more: Re(e.more) };
  if (e.t === "want" && e.permissions === void 0 && e.more === void 0 && e.family !== void 0) return { t: "wantFamily", id: e.id, family: le(e.family), ...e.guest === !0 ? { guest: !0 } : {} };
  if (e.t === "bagAdd") return ae(e.item) ? { t: "bagAdd", id: e.id, item: ae(e.item), ...e.bag && typeof e.bag == "object" ? { bag: e.bag } : {} } : null;
  if (e.t === "follow" && (e.list === null || e.list && typeof e.list == "object")) {
    const n = typeof e.add == "string" && N.test(e.add), r = typeof e.remove == "string" && N.test(e.remove);
    return n === r ? null : { t: "follow", id: e.id, list: e.list, ...n ? { add: e.add } : { remove: e.remove } };
  }
  if (e.t === "score" && Ee(e.world) && Pt(e.board) && zt(e.score) !== null) return { t: "score", id: e.id, world: Ee(e.world), board: Pt(e.board), score: zt(e.score), ...Bt(e.title) ? { title: Bt(e.title) } : {}, ...e.format === "time" ? { format: "time" } : {} };
  if (e.t === "achieve" && Ee(e.world) && Ut(e.achievement) && Ft(e.title))
    return { t: "achieve", id: e.id, world: Ee(e.world), achievement: Ut(e.achievement), title: Ft(e.title) };
  if (e.t === "seal" && typeof e.to == "string" && N.test(e.to) && at(e.text)) return { t: "seal", id: e.id, to: e.to, text: at(e.text) };
  if (e.t === "unwrap" && e.event && typeof e.event == "object") return { t: "unwrap", id: e.id, event: e.event };
  if (e.t === "messagesAuth" && typeof e.relay == "string" && e.relay.length <= 200 && typeof e.challenge == "string" && e.challenge.length >= 1 && e.challenge.length <= 256)
    return { t: "messagesAuth", id: e.id, relay: e.relay, challenge: e.challenge };
  if (e.t === "sessionsAuth" && typeof e.relay == "string" && e.relay.length <= 300 && typeof e.challenge == "string" && e.challenge.length >= 1 && e.challenge.length <= 256)
    return { t: "sessionsAuth", id: e.id, relay: e.relay, challenge: e.challenge };
  if (e.t === "sessionsSeal" && typeof e.to == "string" && N.test(e.to) && typeof e.text == "string" && e.text.trim() !== "" && e.text.length <= 64e3 && (e.replyTo === void 0 || typeof e.replyTo == "string" && N.test(e.replyTo)))
    return { t: "sessionsSeal", id: e.id, to: e.to, text: e.text, ...typeof e.replyTo == "string" ? { replyTo: e.replyTo } : {} };
  if (e.t === "sessionsOpen" && e.event && typeof e.event == "object") return { t: "sessionsOpen", id: e.id, event: e.event };
  if (e.t === "reach" && Array.isArray(e.relays) && e.relays.length <= 8 && e.relays.every((n) => typeof n == "string" && n.length <= 200)) return { t: "reach", id: e.id, relays: e.relays };
  if (e.t === "want") {
    const n = gs(e.permissions);
    return n ? { t: "want", id: e.id, permissions: n, ...e.asks === !0 ? { asks: !0 } : {} } : null;
  }
  return (e.t === "encrypt" || e.t === "decrypt") && typeof e.peer == "string" && N.test(e.peer) && typeof e.text == "string" && e.text.length <= 2e5 ? { t: e.t, id: e.id, peer: e.peer, text: e.text, scheme: e.scheme === "nip04" ? "nip04" : "nip44" } : e.t === "read" && e.event && typeof e.event == "object" ? { t: "read", id: e.id, event: e.event } : null;
}
const Xi = [7375, 7376, 17375], qi = 2e4, is = 200, Zi = 100;
function Qi(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = Ue(t);
  return !n || typeof e.slot != "string" || !/^[a-z][a-z0-9 -]{0,40}$/u.test(e.slot) || typeof e.sha256 != "string" || !N.test(e.sha256) ? null : { slot: e.slot, name: n.name, type: n.type, bytes: n.bytes, sha256: e.sha256 };
}
function Vn(t, e) {
  if (!Array.isArray(e) || e.length > 32 || !Array.isArray(t)) return null;
  const n = e.map(Qi);
  if (n.some((o) => !o)) return null;
  const r = new Set(t.flat().filter((o) => typeof o == "string" && o.startsWith(q)).map((o) => o.slice(q.length))), s = new Set(n.map((o) => o.sha256));
  return r.size === s.size && [...r].every((o) => s.has(o)) ? n : null;
}
const as = 25 * 1024 * 1024;
function Ue(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = mt(e.name), r = e.bytes instanceof Uint8Array ? e.bytes : e.bytes instanceof ArrayBuffer ? new Uint8Array(e.bytes) : null;
  return !n || !r || r.length === 0 || r.length > as ? null : { name: n, type: typeof e.type == "string" && /^[\x21-\x7e]{3,120}$/u.test(e.type) && e.type.includes("/") ? e.type.toLowerCase() : "application/octet-stream", bytes: r };
}
const Ye = (t) => {
  try {
    const e = new URL(String(t));
    return typeof t == "string" && t.length <= 400 && (e.protocol === "https:" || e.protocol === "http:") ? e.href : "";
  } catch {
    return "";
  }
}, ea = (t) => typeof t == "string" && t.length <= 2e3 && /^nostr\+walletconnect:\/\/[0-9a-f]{64}\?[\x21-\x7e]+$/u.test(t) ? t : "";
function ta(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t;
  if (n.what === "backlog") {
    const { request: s, review: o } = n, i = $s(e) && Qn(s);
    return i && typeof o == "string" && ct.test(o) ? { what: "backlog", request: i, review: o } : null;
  }
  if (n.what === "wallet") return { what: "wallet" };
  if (n.what === "pick") return { what: "pick" };
  if (n.what === "save") {
    const s = Ue(n);
    return s ? { what: "save", ...s, private: n.private !== !1 } : null;
  }
  if (n.what === "tip") {
    const s = n;
    return !X(s.sats) || s.to !== void 0 && !(typeof s.to == "string" && N.test(s.to)) ? null : { what: "tip", sats: X(s.sats), ...typeof s.to == "string" ? { to: s.to } : {} };
  }
  if (n.what === "guests") {
    const s = n;
    return typeof s.world != "string" || !s.world.startsWith("37300:") || !We(s.world) || !Xr.includes(s.change) || typeof s.key != "string" || !N.test(s.key) || s.list !== null && !(s.list && typeof s.list == "object") ? null : { what: "guests", world: s.world, list: s.list ?? null, change: s.change, key: s.key, none: s.none === !0 };
  }
  if (n.what === "buy") return ee(n.listing) ? { what: "buy", listing: ee(n.listing) } : null;
  if (n.what === "pay") return re(n.invoice) ? { what: "pay", invoice: re(n.invoice) } : null;
  if (n.what === "look") {
    const s = n.event;
    if (!(s && typeof s == "object" && Array.isArray(s.tags) && typeof s.created_at == "number" && Fo(s))) return null;
    const o = n.files, i = Vn(s.tags, o ?? []);
    return i ? { what: "look", event: s, ...i.length ? { files: i } : {} } : null;
  }
  if (n.what === "item") {
    const s = n.event;
    if (!s || typeof s != "object" || s.kind !== 37303 || s.content !== "" || typeof s.created_at != "number" || !Array.isArray(s.tags) || !s.tags.every((a) => Array.isArray(a) && a.every((u) => typeof u == "string"))) return null;
    const o = s.tags.find((a) => a[0] === "d")?.[1];
    if (!o || !/^[a-z0-9][a-z0-9-]{0,63}$/u.test(o)) return null;
    const i = Vn(s.tags, n.files);
    return i ? { what: "item", event: s, files: i } : null;
  }
  if (n.what === "follow") {
    const s = n, o = typeof s.add == "string" && N.test(s.add) ? s.add : null, i = typeof s.remove == "string" && N.test(s.remove) ? s.remove : null;
    return (o ? !i && s.remove === void 0 : i && s.add === void 0) ? { what: "follow", ...o ? { add: o } : { remove: i } } : null;
  }
  if (n.what === "unseal") {
    const s = n;
    return typeof s.kind == "number" && Xi.includes(s.kind) && typeof s.created == "number" && Number.isInteger(s.created) && s.created >= 0 ? { what: "unseal", kind: s.kind, created: s.created } : null;
  }
  if (n.what === "post") {
    const s = Hi(n.event, e, n.event?.created_at ?? 0);
    return s && s.kind === 1 && JSON.stringify(s.tags) === JSON.stringify(n.event.tags) ? { what: "post", event: s } : null;
  }
  if (n.what !== "sign") return null;
  const r = Ji(n.event, e, n.event?.created_at ?? 0);
  return r && JSON.stringify(r.tags) === JSON.stringify(n.event.tags) ? { what: "sign", event: r } : null;
}
const Ic = (t) => ({ nswp: os, v: ht, ...t });
function Ec(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.nswp !== os || e.v !== ht || typeof e.nonce != "string" || !ct.test(e.nonce)) return null;
  const n = (r) => typeof r == "string" && N.test(r);
  if (e.t === "hello") return { t: "hello", nonce: e.nonce };
  if (e.t === "frame" && E(e.world) && n(e.recipient)) {
    const r = e.wants === void 0 ? void 0 : gs(e.wants);
    if (r === null) return null;
    const s = ta(e.ask, E(e.world));
    return e.ask?.what === "backlog" && (s?.what !== "backlog" || s.request.owner !== e.pubkey || !r || e.guest === !0) ? null : { t: "frame", nonce: e.nonce, world: E(e.world), recipient: e.recipient, ...e.begins === !0 ? { begins: !0 } : {}, ...e.guest === !0 ? { guest: !0 } : {}, ...e.vr === !0 ? { vr: !0 } : {}, ...r ? { wants: r } : {}, ...e.turnedDown === !0 ? { turnedDown: !0 } : {}, ...!r && Re(e.more).length ? { more: Re(e.more) } : {}, ...!r && Re(e.has).length ? { has: Re(e.has) } : {}, ...e.family === !0 ? { family: !0 } : {}, ...s && n(e.pubkey) && !(r && s.what === "wallet") ? { ask: s, pubkey: e.pubkey } : {} };
  }
  if (e.t === "answer" && E(e.world)) {
    const r = e.wallet === void 0 ? "" : ea(e.wallet);
    if (e.wallet !== void 0 && !r) return null;
    const s = e.event && typeof e.event == "object" ? e.event : void 0, o = e.paid && typeof e.paid == "object" ? e.paid : null, i = o && re(o.invoice) ? { invoice: re(o.invoice), ...typeof o.preimage == "string" && N.test(o.preimage) ? { preimage: o.preimage } : {} } : null;
    if (e.paid !== void 0 && !i) return null;
    const a = e.saved && typeof e.saved == "object" ? e.saved : null, u = a && mt(a.name) && typeof a.size == "number" && Number.isSafeInteger(a.size) && a.size >= 0 ? { name: mt(a.name), size: a.size, private: a.private !== !1, ...a.private === !1 && Ye(a.url) ? { url: Ye(a.url) } : {} } : null;
    if (e.saved !== void 0 && !u) return null;
    const l = e.file === void 0 ? null : Ue(e.file);
    if (e.file !== void 0 && !l) return null;
    const c = l ? { ...l, ...Ye(e.file.url) ? { url: Ye(e.file.url) } : {} } : null, f = e.tipped && typeof e.tipped == "object" ? e.tipped : null, h = f && X(f.sats) ? { sats: X(f.sats), ...typeof f.preimage == "string" && N.test(f.preimage) ? { preimage: f.preimage } : {} } : null;
    if (e.tipped !== void 0 && !h) return null;
    const g = e.bought && typeof e.bought == "object" ? e.bought : null, p = g && g.receipt && typeof g.receipt == "object" ? { receipt: g.receipt, ...typeof g.delivery == "string" && g.delivery.length > 0 && g.delivery.length <= qi ? { delivery: g.delivery } : {} } : null;
    if (e.bought !== void 0 && !p) return null;
    const y = e.unconfirmed && typeof e.unconfirmed == "object" ? e.unconfirmed : null, b = y && typeof y.order == "string" && Yi.test(y.order) && typeof y.paidSats == "number" && Number.isSafeInteger(y.paidSats) && y.paidSats > 0 ? { order: y.order, paidSats: y.paidSats } : null;
    if (e.unconfirmed !== void 0 && !b) return null;
    const w = e.listed && typeof e.listed == "object" ? e.listed : void 0;
    if (e.listed !== void 0 && !w || e.failed !== void 0 && e.failed !== "host") return null;
    const m = e.review;
    if (m !== void 0 && (typeof m != "string" || !ct.test(m))) return null;
    const d = e.backlog;
    return d !== void 0 && (!m || !d || typeof d != "object" || e.noAsk !== void 0) || [d, s, r, i, u, c, h, p, b, w, e.confirmed === !0, e.failed === "host", e.declined === !0].filter(Boolean).length > 1 ? null : { t: "answer", nonce: e.nonce, world: E(e.world), ...e.declined === !0 ? { declined: !0 } : {}, ...m ? { review: m } : {}, ...d ? { backlog: d } : {}, ...e.failed === "host" ? { failed: "host" } : {}, ...e.confirmed === !0 ? { confirmed: !0 } : {}, ...e.noAsk === !0 ? { noAsk: !0 } : {}, ...s ? { event: s } : {}, ...w ? { listed: w } : {}, ...r ? { wallet: r } : {}, ...i ? { paid: i } : {}, ...u ? { saved: u } : {}, ...c ? { file: c } : {}, ...h ? { tipped: h } : {}, ...p ? { bought: p } : {}, ...b ? { unconfirmed: b } : {} };
  }
  if (e.t === "held" && E(e.world) && Array.isArray(e.receipts) && e.receipts.length <= is && e.receipts.every((r) => r && typeof r == "object"))
    return { t: "held", nonce: e.nonce, world: E(e.world), receipts: e.receipts };
  if (e.t === "grant" && E(e.world) && e.sealed && typeof e.sealed == "object") {
    const r = e.sealed;
    if (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 12e3) return null;
    const s = Kt(e.name);
    return { t: "grant", nonce: e.nonce, world: E(e.world), sealed: { senderPublicKey: r.senderPublicKey, payload: r.payload }, ...s ? { name: s } : {} };
  }
  if (e.t === "guestSeal" && E(e.world) && n(e.to)) return { t: "guestSeal", nonce: e.nonce, world: E(e.world), to: e.to };
  if (e.t === "guestSealed") {
    const r = e.sealed && typeof e.sealed == "object" ? e.sealed : null;
    return r && (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 4e3) ? null : { t: "guestSealed", nonce: e.nonce, sealed: r ? { senderPublicKey: r.senderPublicKey, payload: r.payload } : null };
  }
  return e.t === "begin" && E(e.world) ? { t: "begin", nonce: e.nonce, world: E(e.world) } : e.t === "there" ? { t: "there", nonce: e.nonce, ...e.how === "shown" || e.how === "paying" || e.how === "gone" ? { how: e.how } : {} } : e.t === "begun" && typeof e.ok == "boolean" ? { t: "begun", nonce: e.nonce, ok: e.ok } : e.t === "done" && typeof e.ok == "boolean" ? { t: "done", nonce: e.nonce, ok: e.ok, ...e.ok && e.forVisit === !0 ? { forVisit: !0 } : {} } : null;
}
function _c(t, e, n) {
  const r = [];
  for (const s of t.slice(0, is)) {
    const o = sn(s, n);
    o && o.buyer === e && r.push(o.event);
  }
  return r;
}
function $c(t, e, n, r, s) {
  const o = t.map((a) => sn(a, r)).filter((a) => !!a), i = [];
  for (const a of new Set(e)) {
    const u = Nr(o, { buyer: n, listing: a, now: s });
    u && i.push(u.event);
  }
  return i;
}
const ve = { kinds: 64, prefixes: 8, origins: 8, peers: 8, prefixChars: 64 }, me = 30078, be = 27235, ls = 24242, gn = 22242, cs = 13, na = 37304, us = ["bitlogin", "nswp:governance:"];
function fs(t) {
  return us.some((e) => t.startsWith(e));
}
const ra = { leastChars: 8 };
function sa(t) {
  const e = typeof t == "string" ? /^30078:[0-9a-f]{64}:(.*)$/su.exec(t) : null;
  return !!e && fs(e[1]);
}
function ds(t) {
  return t.length < ra.leastChars || !(t.endsWith("/") || t.endsWith(":")) ? !1 : !us.some((e) => t.startsWith(e) || e.startsWith(t));
}
const mn = [4442, 30441, 30442, 13194, 23194, 23195, 24133, 27301, 37304], ie = {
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
}, oa = [1573, 7374, 7375, 7376, 9321, 9734, 9735, 10019, 13194, 17375, 23194, 23195, 37375], Nc = (t) => [...t.sign, ...t.read].some((e) => oa.includes(e)), He = [27300, 27302, 27303], ia = 27303;
function Oc(t) {
  return Object.hasOwn(ie, t) ? ie[t].name : null;
}
function we(t) {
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
const aa = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app", "https://login.bitportal.network"], Tc = (t) => typeof t == "string" && (aa.includes(t) || we(t)), la = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app", "https://login.bitportal.network"], Lc = (t) => typeof t == "string" && (la.includes(t) || we(t)), ca = [], xc = (t) => typeof t == "string" && (ca.includes(t) || we(t));
function ua(t, e) {
  return Object.hasOwn(ie, t) ? ie[t].reserved ?? [] : we(e) && we(t) ? He : [];
}
const hs = () => {
  try {
    return globalThis.location?.origin ?? "";
  } catch {
    return "";
  }
}, bn = (t) => ua(t, hs()), Mc = (t) => !Object.hasOwn(ie, t) && bn(t).length > 0;
function Rc(t, e) {
  const n = bn(t);
  if (![...e.sign, ...e.read].every((s) => !He.includes(s) || n.includes(s))) return !1;
  const r = ps(t);
  return e.appData.every((s) => !r.some((o) => s.startsWith(o) || o.startsWith(s)));
}
function ps(t) {
  if (we(hs()) && we(t)) return [];
  const e = Object.prototype.hasOwnProperty.call(ie, t) ? ie[t].name : null;
  return Object.entries(ie).filter(([n, r]) => n !== t && r.name !== e).flatMap(([, n]) => n.names ?? []);
}
const ys = [0, 3, 5, 1e4, 10002, 10050, gn], fa = [...ys, ls, ...He], da = [4, cs, 1059], ha = [be, ls, gn], Fe = /^[0-9a-f]{64}$/u, ut = (t) => typeof t == "number" && Number.isInteger(t) && t >= 0 && t <= 65535, Me = (t) => [...new Set(t)];
function gs(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = (c) => c === void 0 ? [] : Array.isArray(c) ? c : null, r = n(e.sign), s = n(e.appData), o = n(e.proofs), i = n(e.read), a = n(e.peers);
  if (!r || !s || !o || !i || !a || r.length > ve.kinds || i.length > ve.kinds || s.length > ve.prefixes || o.length > ve.origins || a.length > ve.peers || !r.every(ut) || !i.every(ut) || r.some((c) => mn.includes(c)) || i.includes(na) || r.length === 0 && i.length === 0 && a.length === 0) return null;
  for (const c of s)
    if (typeof c != "string" || c.length === 0 || c.length > ve.prefixChars || !ds(c) || Kt(c) !== c) return null;
  if ((r.includes(me) || i.includes(me)) !== s.length > 0) return null;
  const u = [];
  for (const c of o) {
    const f = E(c);
    if (!f || f !== c || !f.startsWith("https://")) return null;
    u.push(f);
  }
  if (u.length > 0 && !r.includes(be) || !a.every((c) => typeof c == "string" && Fe.test(c))) return null;
  const l = Kt(e.name);
  return {
    ...l ? { name: l } : {},
    sign: Me(r).sort((c, f) => c - f),
    appData: Me(s),
    proofs: Me(u),
    read: Me(i).sort((c, f) => c - f),
    peers: Me(a)
  };
}
const Cc = {
  /** Proofs, and the application's own data: what applications sign on timers. */
  quiet: { burst: 300, perMs: 6e4, hourly: 6e3 },
  public: { burst: 60, perMs: 6e4, hourly: 1200 },
  sensitive: { burst: 30, perMs: 6e4, hourly: 300 },
  read: { burst: 600, perMs: 6e4, hourly: 12e3 }
}, ke = {
  contentChars: 1e5,
  tags: 2500,
  /** Who someone follows (kind 3) is one note with a tag for each person: more are let through. */
  followTags: 2e4,
  tagItems: 16,
  tagChars: 1e3,
  clockSlackSec: 600
}, Wt = (t) => t >= 3e4 && t < 4e4;
function Dc(t) {
  return ys.includes(t) && t !== gn || He.includes(t) ? "sensitive" : ha.includes(t) || Wt(t) ? "quiet" : "public";
}
const Jn = "bitlogin:site", Ge = (t, e) => t.filter((n) => n[0] === e && typeof n[1] == "string").map((n) => n[1]);
function ms(t, e) {
  const n = Ge(e, "d");
  return n[0] === void 0 || n.some(fs) ? !1 : t.appData.some((s) => ds(s) && n.every((o) => o.startsWith(s)));
}
function pa(t, e, n) {
  const r = Ge(n, "u");
  return r.length === 0 ? !1 : r.every((s) => {
    const o = E(s);
    return o !== "" && (o === e || t.proofs.includes(o));
  });
}
function jc(t, e, n) {
  const r = e && typeof e == "object" ? e : {}, s = typeof r.kind == "number" ? r.kind : NaN;
  if (!Number.isInteger(s)) return "It asked to sign something that isn't a Nostr event.";
  if (mn.includes(s)) return `It asked to sign kind ${s}, which BitLogin never signs for a site.`;
  if (!t.sign.includes(s)) return `It didn't ask, when you allowed it, to sign kind ${s}${s === be ? " (a proof for a web request)" : ""}.`;
  if (s === be) {
    const o = Array.isArray(r.tags) ? r.tags.filter((a) => Array.isArray(a) && a.every((u) => typeof u == "string")) : [], i = Ge(o, "u").map((a) => E(a)).find((a) => a !== "" && a !== n && !t.proofs.includes(a));
    if (i) return `It didn't ask, when you allowed it, to sign requests for ${new URL(i).host}.`;
  }
  return "What it asked to sign doesn't fit what you allowed it.";
}
function Pc(t, e, n, r) {
  const s = E(n);
  if (!s || !e || typeof e != "object") return null;
  const o = e;
  if (!ut(o.kind) || mn.includes(o.kind) || !t.sign.includes(o.kind) || He.includes(o.kind) && !bn(s).includes(o.kind) || typeof o.content != "string" || o.content.length > ke.contentChars || !Array.isArray(o.tags) || o.tags.length > (o.kind === 3 ? ke.followTags : ke.tags)) return null;
  const i = [];
  for (const c of o.tags) {
    if (!Array.isArray(c) || c.length === 0 || c.length > ke.tagItems || !c.every((f) => typeof f == "string" && f.length <= ke.tagChars)) return null;
    if (c[0] !== Jn) {
      if (c[0] === "nswp:world") {
        if (o.kind !== ia) continue;
        if (c.length !== 2 || E(c[1]) !== c[1] || i.some((f) => f[0] === "nswp:world")) return null;
      }
      i.push([...c]);
    }
  }
  if (o.kind === me && !ms(t, i) || o.kind === me && Ge(i, "d").some((c) => ps(s).some((f) => c.startsWith(f))) || o.kind === 5 && i.some((c) => c[0] === "a" && sa(c[1])) || o.kind === be && !pa(t, s, i)) return null;
  if (o.kind === cs) {
    if (i.length > 0) return null;
  } else
    i.push([Jn, s]);
  const a = Math.floor(r), u = typeof o.created_at == "number" && Number.isInteger(o.created_at) ? o.created_at : a, l = Math.abs(u - a) <= ke.clockSlackSec ? u : a;
  return { kind: o.kind, created_at: l, tags: i, content: o.content };
}
function zc(t, e, n) {
  return typeof n == "string" && Fe.test(n) && (n === e || t.peers.includes(n));
}
function Bc(t, e) {
  return typeof e == "string" && Fe.test(e) && t.peers.includes(e);
}
function ya(t, e, n) {
  if (!ut(n.kind) || !t.read.includes(n.kind) || typeof n.pubkey != "string" || !Fe.test(n.pubkey) || !Array.isArray(n.tags)) return null;
  const r = n.tags.filter((o) => Array.isArray(o) && o.every((i) => typeof i == "string"));
  if (n.kind === me && !ms(t, r)) return null;
  if (n.pubkey !== e) return n.pubkey;
  const s = Ge(r, "p")[0];
  return s !== void 0 && Fe.test(s) ? s : e;
}
function Uc(t, e, n) {
  const r = ya(t, e, n);
  return r ? n.pubkey === e && r !== e ? [r, e] : [r] : [];
}
const ga = {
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
}, ma = {
  4: "read your private messages (older kind)",
  13: "read your private messages",
  1059: "read your private messages",
  1573: "read orders sent to you",
  7375: "read the money in your Cashu wallet",
  7376: "read what your Cashu wallet spent",
  1e4: "read who you have muted",
  3e4: "read your private lists"
}, Yn = (t) => {
  try {
    return new URL(t).host;
  } catch {
    return t;
  }
};
function Fc(t, e) {
  const n = [], r = [], s = [], o = (i, a) => {
    i.includes(a) || i.push(a);
  };
  t.sign.includes(be) && o(n, `prove who you are to ${[Yn(e), ...t.proofs.map(Yn)].join(", ")}`);
  for (const i of t.sign) {
    if (i === be) continue;
    if (i === me) {
      o(n, `save its own data (${t.appData.join(", ")})`);
      continue;
    }
    const a = ga[i];
    if (!a) {
      Wt(i) ? o(n, `save its own kind of data (kind ${i})`) : s.push(i);
      continue;
    }
    o(fa.includes(i) ? r : n, a);
  }
  s.length > 0 && o(n, `sign kinds BitLogin has no words for: ${s.join(", ")}`);
  for (const i of t.read) {
    if (i === me) {
      o(n, `read its own saved data (${t.appData.join(", ")})`);
      continue;
    }
    const a = ma[i];
    a ? o(da.includes(i) || i === 7375 ? r : n, a) : o(n, Wt(i) ? `read its own kind of data (kind ${i})` : `read what is encrypted in kind ${i}`);
  }
  return t.peers.length > 0 && o(n, `exchange encrypted messages with ${t.peers.length === 1 ? "one service" : `${t.peers.length} services`} it names (${t.peers.map((i) => `${i.slice(0, 8)}…`).join(", ")})`), { ordinary: n, sensitive: r };
}
export {
  Sc as $,
  gs as A,
  Lc as B,
  Bo as C,
  Fo as D,
  Fr as E,
  Wi as F,
  ss as G,
  ht as H,
  lt as I,
  gc as J,
  hl as K,
  _r as L,
  Xi as M,
  Ta as N,
  Yi as O,
  Tn as P,
  dl as Q,
  La as R,
  he as S,
  Ae as T,
  rn as U,
  Mt as V,
  li as W,
  Bn as X,
  wc as Y,
  kc as Z,
  Cc as _,
  Nr as a,
  no as a$,
  tc as a0,
  Rc as a1,
  pl as a2,
  yl as a3,
  Ac as a4,
  vc as a5,
  Nc as a6,
  Fc as a7,
  $c as a8,
  tl as a9,
  Mc as aA,
  He as aB,
  dt as aC,
  al as aD,
  il as aE,
  Tc as aF,
  el as aG,
  Uo as aH,
  Vl as aI,
  ul as aJ,
  dn as aK,
  st as aL,
  aa as aM,
  Aa as aN,
  ka as aO,
  _e as aP,
  tt as aQ,
  En as aR,
  Q as aS,
  ue as aT,
  Bs as aU,
  va as aV,
  In as aW,
  G as aX,
  sr as aY,
  so as aZ,
  Sa as a_,
  rl as aa,
  nl as ab,
  Ji as ac,
  El as ad,
  mc as ae,
  Pc as af,
  bc as ag,
  Hi as ah,
  jc as ai,
  Dc as aj,
  Ec as ak,
  ea as al,
  _c as am,
  sl as an,
  ol as ao,
  yc as ap,
  ci as aq,
  rc as ar,
  pc as as,
  Ic as at,
  Ce as au,
  le as av,
  hn as aw,
  Oc as ax,
  Be as ay,
  Kt as az,
  Eo as b,
  xt as b$,
  eo as b0,
  _a as b1,
  Re as b2,
  Si as b3,
  gr as b4,
  Na as b5,
  pr as b6,
  yr as b7,
  xa as b8,
  Ma as b9,
  Uc as bA,
  Bc as bB,
  da as bC,
  zc as bD,
  uc as bE,
  fc as bF,
  lc as bG,
  ac as bH,
  hc as bI,
  dc as bJ,
  ae as bK,
  oe as bL,
  Zr as bM,
  qr as bN,
  Ct as bO,
  Il as bP,
  Sl as bQ,
  _l as bR,
  bi as bS,
  Nl as bT,
  Ol as bU,
  di as bV,
  Al as bW,
  wl as bX,
  cl as bY,
  Hr as bZ,
  ll as b_,
  Ra as ba,
  Qt as bb,
  Ca as bc,
  Ba as bd,
  Fa as be,
  Ka as bf,
  ao as bg,
  Da as bh,
  Wa as bi,
  Pa as bj,
  co as bk,
  lo as bl,
  za as bm,
  Ua as bn,
  vr as bo,
  Ai as bp,
  Cl as bq,
  Rt as br,
  q as bs,
  Pr as bt,
  ln as bu,
  fl as bv,
  We as bw,
  ai as bx,
  Ja as by,
  Ea as bz,
  ee as c,
  Ul as c0,
  zl as c1,
  Bl as c2,
  T as c3,
  Fl as c4,
  Hl as c5,
  Rl as c6,
  Gl as c7,
  fn as c8,
  Qr as c9,
  pn as cA,
  cc as cB,
  ic as cC,
  oc as cD,
  sc as cE,
  Hn as cF,
  jt as cG,
  kl as cH,
  $l as cI,
  vl as cJ,
  bl as cK,
  ki as cL,
  Ml as cM,
  Ii as cN,
  ie as cO,
  Oa as cP,
  $a as cQ,
  dr as cR,
  ja as cS,
  $t as cT,
  mo as cU,
  Qa as cV,
  xl as ca,
  Je as cb,
  Tl as cc,
  Ll as cd,
  Ha as ce,
  Jl as cf,
  ec as cg,
  Xl as ch,
  Un as ci,
  ml as cj,
  is as ck,
  nc as cl,
  Ei as cm,
  vi as cn,
  Wl as co,
  Kl as cp,
  Pl as cq,
  Ti as cr,
  rs as cs,
  gl as ct,
  Yl as cu,
  Ql as cv,
  Zl as cw,
  ql as cx,
  jl as cy,
  Dl as cz,
  Io as d,
  re as e,
  tn as f,
  De as g,
  Ga as h,
  X as i,
  Ia as j,
  Xa as k,
  fo as l,
  vo as m,
  sn as n,
  Va as o,
  bo as p,
  Ya as q,
  So as r,
  $r as s,
  Ke as t,
  xc as u,
  Za as v,
  qa as w,
  ko as x,
  E as y,
  we as z
};
