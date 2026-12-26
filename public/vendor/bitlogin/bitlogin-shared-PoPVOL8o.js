import { a as Cn, g as $n } from "./bitlogin-shared-PTIqjWaJ.js";
const P = "root", vt = { filesPerFolder: 200, folders: 300, nameChars: 120, servers: 5, fileBytes: 50 * 1024 * 1024 }, Te = /^[0-9a-f]{64}$/u, pe = /^[0-9a-f]{16}$/u, ae = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (t) => t.toString(16).padStart(2, "0")).join("");
function St(t) {
  if (typeof t != "string") return "";
  const e = (o) => o < 32 || o >= 127 && o <= 159 || o >= 8203 && o <= 8207 || o >= 8232 && o <= 8238 || o >= 8288 && o <= 8297 || o === 65279, n = [...Array.from(t, (o) => e(o.codePointAt(0) ?? 0) || o === "/" || o === "\\" ? " " : o).join("").split(" ").filter(Boolean).join(" ")].slice(0, vt.nameChars).join("");
  return n === "." || n === ".." ? "" : n;
}
const io = "https://blossom.bitblocks.network";
function zn(t) {
  if (typeof t != "string" || t.length > 200) return "";
  try {
    const e = new URL(t.trim()), r = e.hostname === "localhost" || e.hostname === "127.0.0.1";
    return e.protocol !== "https:" && !(e.protocol === "http:" && r) || e.username || e.password ? "" : e.origin;
  } catch {
    return "";
  }
}
const qn = (t) => typeof t == "string" && /^[a-z0-9!#$&^_.+-]{1,60}\/[a-z0-9!#$&^_.+-]{1,60}$/iu.test(t) ? t.toLowerCase() : "application/octet-stream";
function Qe(t) {
  if (!t || typeof t != "object") return null;
  const e = t, r = St(e.name), n = [...new Set((Array.isArray(e.servers) ? e.servers : []).map(zn).filter(Boolean))].slice(0, vt.servers);
  return typeof e.id != "string" || !pe.test(e.id) || !r || typeof e.sha256 != "string" || !Te.test(e.sha256) || typeof e.size != "number" || !Number.isSafeInteger(e.size) || e.size < 0 || n.length === 0 || e.key !== void 0 && (typeof e.key != "string" || !Te.test(e.key)) ? null : { id: e.id, name: r, sha256: e.sha256, size: e.size, type: qn(e.type), servers: n, ...e.key ? { key: e.key } : {}, at: typeof e.at == "number" && Number.isFinite(e.at) ? Math.floor(e.at) : 0 };
}
function co(t) {
  if (!t || typeof t != "object") return null;
  const e = t, r = e.id === P;
  if (typeof e.id != "string" || !r && !pe.test(e.id)) return null;
  const n = r ? "Files" : St(e.name), o = r ? "" : typeof e.parent == "string" && (e.parent === P || pe.test(e.parent)) ? e.parent : "";
  if (!n || !r && !o || !Array.isArray(e.files) || e.files.length > vt.filesPerFolder) return null;
  const s = [];
  for (const c of e.files) {
    const a = Qe(c);
    if (!a) return null;
    s.push(a);
  }
  let i = "";
  if (typeof e.world == "string")
    try {
      const c = new URL(e.world);
      (c.protocol === "https:" || c.protocol === "http:") && c.origin === e.world && (i = c.origin);
    } catch {
      i = "";
    }
  return { id: e.id, name: n, parent: o, ...i ? { world: i } : {}, files: s, at: typeof e.at == "number" && Number.isFinite(e.at) ? Math.floor(e.at) : 0 };
}
class J extends Error {
  constructor(e) {
    super(e), this.name = "DriveError";
  }
}
function ao(t, e = () => Math.floor(Date.now() / 1e3)) {
  const r = /* @__PURE__ */ new Map();
  for (const f of t) r.set(f.id, { ...f, files: f.files.map((u) => ({ ...u })) });
  r.has(P) || r.set(P, { id: P, name: "Files", parent: "", files: [], at: 0 });
  for (const f of r.values()) f.id !== P && !r.has(f.parent) && (f.parent = P);
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = (f) => {
    f.at = Math.max(e(), f.at + 1), n.add(f.id);
  }, i = (f) => {
    const u = r.get(f);
    if (!u) throw new J("That folder is no longer there.");
    return u;
  }, c = (f) => [...r.values()].filter((u) => u.parent === f).sort((u, y) => u.name.localeCompare(y.name)), a = (f) => {
    for (const u of r.values()) {
      const y = u.files.find((x) => x.id === f);
      if (y) return { in: u, file: y };
    }
    throw new J("That file is no longer there.");
  }, h = (f, u) => {
    if (!u.includes(f)) return f;
    const y = f.lastIndexOf("."), [x, v] = y > 0 ? [f.slice(0, y), f.slice(y)] : [f, ""];
    for (let A = 2; A < 1e3; A++) if (!u.includes(`${x} (${A})${v}`)) return `${x} (${A})${v}`;
    throw new J("There are too many things with that name here.");
  }, b = (f) => [...c(f).map((u) => u.name), ...i(f).files.map((u) => u.name)], m = (f) => {
    if (f.files.length >= vt.filesPerFolder) throw new J(`A folder holds ${vt.filesPerFolder} files at most. Make another folder for more.`);
  }, l = (f, u) => {
    for (let y = f, x = 0; y && x < 400; y = r.get(y)?.parent ?? "", x++) if (y === u) return !0;
    return !1;
  }, d = (f) => [...r.values()].some((u) => u.files.some((y) => y.sha256 === f));
  return {
    folder: i,
    children: c,
    /** The folders from the top down to this one, for the path a person sees. */
    path(f) {
      const u = [];
      for (let y = f, x = 0; y && x < 400; y = r.get(y)?.parent ?? "", x++) u.unshift(i(y));
      return u;
    },
    folders: () => [...r.values()],
    find: a,
    createFolder(f, u, y) {
      const x = St(u);
      if (!x) throw new J("Give the folder a name.");
      if (r.size >= vt.folders) throw new J("There are too many folders. Remove one you don't need.");
      i(f);
      const v = { id: ae(), name: h(x, b(f)), parent: f, ...y ? { world: y } : {}, files: [], at: 0 };
      return r.set(v.id, v), o.delete(v.id), s(v), v;
    },
    /**
     * The folder BitLogin keeps for one site: made the first time that site saves anything, under "Worlds", and
     * named by its address. Found by the address it was made for, never by its name, which a person may change.
     */
    worldFolder(f) {
      const u = [...r.values()].find((v) => v.world === f);
      if (u) return u;
      const y = c(P).find((v) => v.name === "Worlds" && !v.world) ?? this.createFolder(P, "Worlds");
      let x = f;
      try {
        x = new URL(f).host;
      } catch {
      }
      return this.createFolder(y.id, x, f);
    },
    renameFolder(f, u) {
      const y = i(f), x = St(u);
      if (f === P || !x) throw new J("Give the folder a name.");
      y.name = h(x, b(y.parent).filter((v) => v !== y.name)), s(y);
    },
    moveFolder(f, u) {
      const y = i(f);
      if (i(u), f === P || l(u, f)) throw new J("A folder can't be moved into itself.");
      y.parent !== u && (y.name = h(y.name, b(u)), y.parent = u, s(y));
    },
    /** Remove a folder and everything in it. Returns the blobs that nothing names any more: theirs to delete from servers. */
    deleteFolder(f) {
      if (f === P) throw new J("The top folder can't be removed.");
      i(f);
      const u = [...r.values()].filter((v) => l(v.id, f)), y = u.flatMap((v) => v.files);
      for (const v of u)
        r.delete(v.id), n.delete(v.id), o.add(v.id);
      const x = /* @__PURE__ */ new Set();
      return y.filter((v) => !d(v.sha256) && !x.has(v.sha256) && !!x.add(v.sha256));
    },
    addFile(f, u) {
      const y = i(f);
      m(y);
      const x = Qe({ ...u, id: ae(), name: h(St(u.name) || "file", b(f)), at: e() });
      if (!x) throw new J("That is not a file this drive can keep.");
      return y.files.push(x), s(y), x;
    },
    renameFile(f, u) {
      const { in: y, file: x } = a(f), v = St(u);
      if (!v) throw new J("Give the file a name.");
      x.name = h(v, b(y.id).filter((A) => A !== x.name)), s(y);
    },
    moveFile(f, u) {
      const { in: y, file: x } = a(f), v = i(u);
      y.id !== u && (m(v), x.name = h(x.name, b(u)), y.files = y.files.filter((A) => A.id !== f), v.files.push(x), s(y), s(v));
    },
    /** A second name for the same bytes: nothing is uploaded again. A private copy opens with the same key. */
    copyFile(f, u) {
      const { file: y } = a(f), x = i(u);
      m(x);
      const v = { ...y, servers: [...y.servers], id: ae(), name: h(y.name, b(u)), at: e() };
      return x.files.push(v), s(x), v;
    },
    /** Remove a file. Returns it if no other file names its bytes: then they can be deleted from its servers too. */
    deleteFile(f) {
      const { in: u, file: y } = a(f);
      return u.files = u.files.filter((x) => x.id !== f), s(u), d(y.sha256) ? null : y;
    },
    /** What each server holds for this drive: every blob counted once, however many names it has. */
    usage() {
      const f = /* @__PURE__ */ new Map();
      for (const u of r.values()) for (const y of u.files) for (const x of y.servers) (f.get(x) ?? f.set(x, /* @__PURE__ */ new Map()).get(x)).set(y.sha256, y.size);
      return [...f].map(([u, y]) => ({ server: u, bytes: [...y.values()].reduce((x, v) => x + v, 0), files: y.size })).sort((u, y) => y.bytes - u.bytes);
    },
    /** What has changed since this was last asked: the folders to save, and the ones to remove. Asking clears it. */
    takeChanges() {
      const f = { save: [...n].flatMap((u) => r.has(u) ? [r.get(u)] : []), remove: [...o] };
      return n.clear(), o.clear(), f;
    }
  };
}
function fo(t) {
  if (t < 1e3) return `${t} B`;
  const e = ["kB", "MB", "GB", "TB"];
  let r = t, n = -1;
  do
    r /= 1e3, n++;
  while (r >= 1e3 && n < e.length - 1);
  return `${r >= 100 ? Math.round(r) : r.toFixed(1)} ${e[n]}`;
}
function Ie(t) {
  let e = "";
  for (const r of t)
    e += r.toString(16).padStart(2, "0");
  return e;
}
function Gt(t) {
  if (t.length % 2 !== 0)
    throw new Error("Invalid hex string length.");
  const e = new Uint8Array(t.length / 2);
  for (let r = 0; r < e.length; r++)
    e[r] = parseInt(t.slice(r * 2, r * 2 + 2), 16);
  return e;
}
const Q = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function lo(t) {
  let e = "", r = 0;
  for (; r + 2 < t.length; r += 3) {
    const o = t[r], s = t[r + 1], i = t[r + 2];
    e += Q[o >> 2], e += Q[(o & 3) << 4 | s >> 4], e += Q[(s & 15) << 2 | i >> 6], e += Q[i & 63];
  }
  const n = t.length - r;
  if (n === 1) {
    const o = t[r];
    e += Q[o >> 2], e += Q[(o & 3) << 4];
  } else if (n === 2) {
    const o = t[r], s = t[r + 1];
    e += Q[o >> 2], e += Q[(o & 3) << 4 | s >> 4], e += Q[(s & 15) << 2];
  }
  return e;
}
const Fn = (() => {
  const t = {};
  for (let e = 0; e < Q.length; e++)
    t[Q[e]] = e;
  return t;
})();
function uo(t) {
  const e = t.replace(/=+$/u, ""), r = [];
  let n = 0, o = 0;
  for (const s of e) {
    const i = Fn[s];
    if (i === void 0)
      throw new Error("Invalid base64url character.");
    n = n << 6 | i, o += 6, o >= 8 && (o -= 8, r.push(n >> o & 255));
  }
  return new Uint8Array(r);
}
function ee(t) {
  return new TextEncoder().encode(t);
}
function ho(t) {
  return new TextDecoder("utf-8", { fatal: !0 }).decode(t);
}
function Vn(...t) {
  const e = t.reduce((o, s) => o + s.length, 0), r = new Uint8Array(e);
  let n = 0;
  for (const o of t)
    r.set(o, n), n += o.length;
  return r;
}
function go(t, e) {
  if (t.length !== e.length)
    return !1;
  let r = 0;
  for (let n = 0; n < t.length; n++)
    r |= t[n] ^ e[n];
  return r === 0;
}
const Et = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function ne(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function Pt(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error("positive integer expected, got " + t);
}
function gt(t, ...e) {
  if (!ne(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function re(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  Pt(t.outputLen), Pt(t.blockLen);
}
function Yt(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Kn(t, e) {
  gt(t);
  const r = e.outputLen;
  if (t.length < r)
    throw new Error("digestInto() expects output buffer of length at least " + r);
}
function mt(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function fe(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function et(t, e) {
  return t << 32 - e | t >>> e;
}
const tn = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Mn = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function It(t) {
  if (gt(t), tn)
    return t.toHex();
  let e = "";
  for (let r = 0; r < t.length; r++)
    e += Mn[t[r]];
  return e;
}
const ot = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function Ce(t) {
  if (t >= ot._0 && t <= ot._9)
    return t - ot._0;
  if (t >= ot.A && t <= ot.F)
    return t - (ot.A - 10);
  if (t >= ot.a && t <= ot.f)
    return t - (ot.a - 10);
}
function Xt(t) {
  if (typeof t != "string")
    throw new Error("hex string expected, got " + typeof t);
  if (tn)
    return Uint8Array.fromHex(t);
  const e = t.length, r = e / 2;
  if (e % 2)
    throw new Error("hex string expected, got unpadded hex of length " + e);
  const n = new Uint8Array(r);
  for (let o = 0, s = 0; o < r; o++, s += 2) {
    const i = Ce(t.charCodeAt(s)), c = Ce(t.charCodeAt(s + 1));
    if (i === void 0 || c === void 0) {
      const a = t[s] + t[s + 1];
      throw new Error('hex string expected, got non-hex character "' + a + '" at index ' + s);
    }
    n[o] = i * 16 + c;
  }
  return n;
}
const Zn = async () => {
};
async function yo(t, e, r) {
  let n = Date.now();
  for (let o = 0; o < t; o++) {
    r(o);
    const s = Date.now() - n;
    s >= 0 && s < e || (await Zn(), n += s);
  }
}
function _e(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function Tt(t) {
  return typeof t == "string" && (t = _e(t)), gt(t), t;
}
function bo(t) {
  return typeof t == "string" && (t = _e(t)), gt(t), t;
}
function nt(...t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    gt(o), e += o.length;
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
class en {
}
function nn(t) {
  const e = (n) => t().update(Tt(n)).digest(), r = t();
  return e.outputLen = r.outputLen, e.blockLen = r.blockLen, e.create = () => t(), e;
}
function oe(t = 32) {
  if (Et && typeof Et.getRandomValues == "function")
    return Et.getRandomValues(new Uint8Array(t));
  if (Et && typeof Et.randomBytes == "function")
    return Uint8Array.from(Et.randomBytes(t));
  throw new Error("crypto.getRandomValues must be defined");
}
function Dn(t, e, r, n) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, r, n);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(r >> o & s), c = Number(r & s), a = n ? 4 : 0, h = n ? 0 : 4;
  t.setUint32(e + a, i, n), t.setUint32(e + h, c, n);
}
function jn(t, e, r) {
  return t & e ^ ~t & r;
}
function Gn(t, e, r) {
  return t & e ^ t & r ^ e & r;
}
class rn extends en {
  constructor(e, r, n, o) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = r, this.padOffset = n, this.isLE = o, this.buffer = new Uint8Array(e), this.view = fe(this.buffer);
  }
  update(e) {
    Yt(this), e = Tt(e), gt(e);
    const { view: r, buffer: n, blockLen: o } = this, s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = fe(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      n.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(r, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Yt(this), Kn(e, this), this.finished = !0;
    const { buffer: r, view: n, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    r[i++] = 128, mt(this.buffer.subarray(i)), this.padOffset > o - i && (this.process(n, 0), i = 0);
    for (let m = i; m < o; m++)
      r[m] = 0;
    Dn(n, o - 8, BigInt(this.length * 8), s), this.process(n, 0);
    const c = fe(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const h = a / 4, b = this.get();
    if (h > b.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let m = 0; m < h; m++)
      c.setUint32(4 * m, b[m], s);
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
const ft = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), M = /* @__PURE__ */ Uint32Array.from([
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
]), Kt = /* @__PURE__ */ BigInt(2 ** 32 - 1), $e = /* @__PURE__ */ BigInt(32);
function Pn(t, e = !1) {
  return e ? { h: Number(t & Kt), l: Number(t >> $e & Kt) } : { h: Number(t >> $e & Kt) | 0, l: Number(t & Kt) | 0 };
}
function Yn(t, e = !1) {
  const r = t.length;
  let n = new Uint32Array(r), o = new Uint32Array(r);
  for (let s = 0; s < r; s++) {
    const { h: i, l: c } = Pn(t[s], e);
    [n[s], o[s]] = [i, c];
  }
  return [n, o];
}
const ze = (t, e, r) => t >>> r, qe = (t, e, r) => t << 32 - r | e >>> r, Bt = (t, e, r) => t >>> r | e << 32 - r, At = (t, e, r) => t << 32 - r | e >>> r, Mt = (t, e, r) => t << 64 - r | e >>> r - 32, Zt = (t, e, r) => t >>> r - 32 | e << 64 - r;
function st(t, e, r, n) {
  const o = (e >>> 0) + (n >>> 0);
  return { h: t + r + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const Xn = (t, e, r) => (t >>> 0) + (e >>> 0) + (r >>> 0), Wn = (t, e, r, n) => e + r + n + (t / 2 ** 32 | 0) | 0, Jn = (t, e, r, n) => (t >>> 0) + (e >>> 0) + (r >>> 0) + (n >>> 0), Qn = (t, e, r, n, o) => e + r + n + o + (t / 2 ** 32 | 0) | 0, tr = (t, e, r, n, o) => (t >>> 0) + (e >>> 0) + (r >>> 0) + (n >>> 0) + (o >>> 0), er = (t, e, r, n, o, s) => e + r + n + o + s + (t / 2 ** 32 | 0) | 0, nr = /* @__PURE__ */ Uint32Array.from([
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
]), lt = /* @__PURE__ */ new Uint32Array(64);
class rr extends rn {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = ft[0] | 0, this.B = ft[1] | 0, this.C = ft[2] | 0, this.D = ft[3] | 0, this.E = ft[4] | 0, this.F = ft[5] | 0, this.G = ft[6] | 0, this.H = ft[7] | 0;
  }
  get() {
    const { A: e, B: r, C: n, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, r, n, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, r, n, o, s, i, c, a) {
    this.A = e | 0, this.B = r | 0, this.C = n | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, r) {
    for (let m = 0; m < 16; m++, r += 4)
      lt[m] = e.getUint32(r, !1);
    for (let m = 16; m < 64; m++) {
      const l = lt[m - 15], d = lt[m - 2], f = et(l, 7) ^ et(l, 18) ^ l >>> 3, u = et(d, 17) ^ et(d, 19) ^ d >>> 10;
      lt[m] = u + lt[m - 7] + f + lt[m - 16] | 0;
    }
    let { A: n, B: o, C: s, D: i, E: c, F: a, G: h, H: b } = this;
    for (let m = 0; m < 64; m++) {
      const l = et(c, 6) ^ et(c, 11) ^ et(c, 25), d = b + l + jn(c, a, h) + nr[m] + lt[m] | 0, u = (et(n, 2) ^ et(n, 13) ^ et(n, 22)) + Gn(n, o, s) | 0;
      b = h, h = a, a = c, c = i + d | 0, i = s, s = o, o = n, n = d + u | 0;
    }
    n = n + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, h = h + this.G | 0, b = b + this.H | 0, this.set(n, o, s, i, c, a, h, b);
  }
  roundClean() {
    mt(lt);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), mt(this.buffer);
  }
}
const on = Yn([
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
].map((t) => BigInt(t))), or = on[0], sr = on[1], ut = /* @__PURE__ */ new Uint32Array(80), dt = /* @__PURE__ */ new Uint32Array(80);
class ir extends rn {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = M[0] | 0, this.Al = M[1] | 0, this.Bh = M[2] | 0, this.Bl = M[3] | 0, this.Ch = M[4] | 0, this.Cl = M[5] | 0, this.Dh = M[6] | 0, this.Dl = M[7] | 0, this.Eh = M[8] | 0, this.El = M[9] | 0, this.Fh = M[10] | 0, this.Fl = M[11] | 0, this.Gh = M[12] | 0, this.Gl = M[13] | 0, this.Hh = M[14] | 0, this.Hl = M[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: r, Bh: n, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: h, El: b, Fh: m, Fl: l, Gh: d, Gl: f, Hh: u, Hl: y } = this;
    return [e, r, n, o, s, i, c, a, h, b, m, l, d, f, u, y];
  }
  // prettier-ignore
  set(e, r, n, o, s, i, c, a, h, b, m, l, d, f, u, y) {
    this.Ah = e | 0, this.Al = r | 0, this.Bh = n | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = h | 0, this.El = b | 0, this.Fh = m | 0, this.Fl = l | 0, this.Gh = d | 0, this.Gl = f | 0, this.Hh = u | 0, this.Hl = y | 0;
  }
  process(e, r) {
    for (let A = 0; A < 16; A++, r += 4)
      ut[A] = e.getUint32(r), dt[A] = e.getUint32(r += 4);
    for (let A = 16; A < 80; A++) {
      const F = ut[A - 15] | 0, q = dt[A - 15] | 0, tt = Bt(F, q, 1) ^ Bt(F, q, 8) ^ ze(F, q, 7), at = At(F, q, 1) ^ At(F, q, 8) ^ qe(F, q, 7), V = ut[A - 2] | 0, H = dt[A - 2] | 0, rt = Bt(V, H, 19) ^ Mt(V, H, 61) ^ ze(V, H, 6), W = At(V, H, 19) ^ Zt(V, H, 61) ^ qe(V, H, 6), N = Jn(at, W, dt[A - 7], dt[A - 16]), p = Qn(N, tt, rt, ut[A - 7], ut[A - 16]);
      ut[A] = p | 0, dt[A] = N | 0;
    }
    let { Ah: n, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: h, Dl: b, Eh: m, El: l, Fh: d, Fl: f, Gh: u, Gl: y, Hh: x, Hl: v } = this;
    for (let A = 0; A < 80; A++) {
      const F = Bt(m, l, 14) ^ Bt(m, l, 18) ^ Mt(m, l, 41), q = At(m, l, 14) ^ At(m, l, 18) ^ Zt(m, l, 41), tt = m & d ^ ~m & u, at = l & f ^ ~l & y, V = tr(v, q, at, sr[A], dt[A]), H = er(V, x, F, tt, or[A], ut[A]), rt = V | 0, W = Bt(n, o, 28) ^ Mt(n, o, 34) ^ Mt(n, o, 39), N = At(n, o, 28) ^ Zt(n, o, 34) ^ Zt(n, o, 39), p = n & s ^ n & c ^ s & c, w = o & i ^ o & a ^ i & a;
      x = u | 0, v = y | 0, u = d | 0, y = f | 0, d = m | 0, f = l | 0, { h: m, l } = st(h | 0, b | 0, H | 0, rt | 0), h = c | 0, b = a | 0, c = s | 0, a = i | 0, s = n | 0, i = o | 0;
      const g = Xn(rt, N, w);
      n = Wn(g, H, W, p), o = g | 0;
    }
    ({ h: n, l: o } = st(this.Ah | 0, this.Al | 0, n | 0, o | 0)), { h: s, l: i } = st(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = st(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h, l: b } = st(this.Dh | 0, this.Dl | 0, h | 0, b | 0), { h: m, l } = st(this.Eh | 0, this.El | 0, m | 0, l | 0), { h: d, l: f } = st(this.Fh | 0, this.Fl | 0, d | 0, f | 0), { h: u, l: y } = st(this.Gh | 0, this.Gl | 0, u | 0, y | 0), { h: x, l: v } = st(this.Hh | 0, this.Hl | 0, x | 0, v | 0), this.set(n, o, s, i, c, a, h, b, m, l, d, f, u, y, x, v);
  }
  roundClean() {
    mt(ut, dt);
  }
  destroy() {
    mt(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
const ht = /* @__PURE__ */ nn(() => new rr()), po = /* @__PURE__ */ nn(() => new ir());
class sn extends en {
  constructor(e, r) {
    super(), this.finished = !1, this.destroyed = !1, re(e);
    const n = Tt(r);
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
    this.oHash.update(s), mt(s);
  }
  update(e) {
    return Yt(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    Yt(this), gt(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
const zt = (t, e, r) => new sn(t, e).update(r).digest();
zt.create = (t, e) => new sn(t, e);
function cr(t, e, r) {
  return re(t), r === void 0 && (r = new Uint8Array(t.outputLen)), zt(t, Tt(r), Tt(e));
}
const le = /* @__PURE__ */ Uint8Array.from([0]), Fe = /* @__PURE__ */ Uint8Array.of();
function ar(t, e, r, n = 32) {
  re(t), Pt(n);
  const o = t.outputLen;
  if (n > 255 * o)
    throw new Error("Length should be <= 255*HashLen");
  const s = Math.ceil(n / o);
  r === void 0 && (r = Fe);
  const i = new Uint8Array(s * o), c = zt.create(t, e), a = c._cloneInto(), h = new Uint8Array(c.outputLen);
  for (let b = 0; b < s; b++)
    le[0] = b + 1, a.update(b === 0 ? Fe : h).update(r).update(le).digestInto(h), i.set(h, o * b), c._cloneInto(a);
  return c.destroy(), a.destroy(), mt(h, le), i.slice(0, n);
}
function mo(t, e) {
  return cr(ht, e, t);
}
function fr(t, e, r) {
  const n = typeof e == "string" ? ee(e) : e;
  return ar(ht, t, n, r);
}
function xo(t) {
  return ht(ee(t));
}
function Eo(t, e) {
  return zt(ht, t, e);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ke = /* @__PURE__ */ BigInt(0), me = /* @__PURE__ */ BigInt(1);
function Wt(t, e = "") {
  if (typeof t != "boolean") {
    const r = e && `"${e}"`;
    throw new Error(r + "expected boolean, got type=" + typeof t);
  }
  return t;
}
function yt(t, e, r = "") {
  const n = ne(t), o = t?.length, s = e !== void 0;
  if (!n || s && o !== e) {
    const i = r && `"${r}" `, c = s ? ` of length ${e}` : "", a = n ? `length=${o}` : `type=${typeof t}`;
    throw new Error(i + "expected Uint8Array" + c + ", got " + a);
  }
  return t;
}
function Dt(t) {
  const e = t.toString(16);
  return e.length & 1 ? "0" + e : e;
}
function cn(t) {
  if (typeof t != "string")
    throw new Error("hex string expected, got " + typeof t);
  return t === "" ? ke : BigInt("0x" + t);
}
function Ut(t) {
  return cn(It(t));
}
function an(t) {
  return gt(t), cn(It(Uint8Array.from(t).reverse()));
}
function se(t, e) {
  return Xt(t.toString(16).padStart(e * 2, "0"));
}
function fn(t, e) {
  return se(t, e).reverse();
}
function z(t, e, r) {
  let n;
  if (typeof e == "string")
    try {
      n = Xt(e);
    } catch (s) {
      throw new Error(t + " must be hex string or Uint8Array, cause: " + s);
    }
  else if (ne(e))
    n = Uint8Array.from(e);
  else
    throw new Error(t + " must be hex string or Uint8Array");
  const o = n.length;
  if (typeof r == "number" && o !== r)
    throw new Error(t + " of length " + r + " expected, got " + o);
  return n;
}
const ue = (t) => typeof t == "bigint" && ke <= t;
function xe(t, e, r) {
  return ue(t) && ue(e) && ue(r) && e <= t && t < r;
}
function lr(t, e, r, n) {
  if (!xe(e, r, n))
    throw new Error("expected valid " + t + ": " + r + " <= n < " + n + ", got " + e);
}
function ln(t) {
  let e;
  for (e = 0; t > ke; t >>= me, e += 1)
    ;
  return e;
}
const qt = (t) => (me << BigInt(t)) - me;
function ur(t, e, r) {
  if (typeof t != "number" || t < 2)
    throw new Error("hashLen must be a number");
  if (typeof e != "number" || e < 2)
    throw new Error("qByteLen must be a number");
  if (typeof r != "function")
    throw new Error("hmacFn must be a function");
  const n = (d) => new Uint8Array(d), o = (d) => Uint8Array.of(d);
  let s = n(t), i = n(t), c = 0;
  const a = () => {
    s.fill(1), i.fill(0), c = 0;
  }, h = (...d) => r(i, s, ...d), b = (d = n(0)) => {
    i = h(o(0), d), s = h(), d.length !== 0 && (i = h(o(1), d), s = h());
  }, m = () => {
    if (c++ >= 1e3)
      throw new Error("drbg: tried 1000 values");
    let d = 0;
    const f = [];
    for (; d < e; ) {
      s = h();
      const u = s.slice();
      f.push(u), d += s.length;
    }
    return nt(...f);
  };
  return (d, f) => {
    a(), b(d);
    let u;
    for (; !(u = f(m())); )
      b();
    return a(), u;
  };
}
function He(t, e, r = {}) {
  if (!t || typeof t != "object")
    throw new Error("expected valid options object");
  function n(o, s, i) {
    const c = t[o];
    if (i && c === void 0)
      return;
    const a = typeof c;
    if (a !== s || c === null)
      throw new Error(`param "${o}" is invalid: expected ${s}, got ${a}`);
  }
  Object.entries(e).forEach(([o, s]) => n(o, s, !1)), Object.entries(r).forEach(([o, s]) => n(o, s, !0));
}
function Ve(t) {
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
const j = BigInt(0), Z = BigInt(1), bt = /* @__PURE__ */ BigInt(2), un = /* @__PURE__ */ BigInt(3), dn = /* @__PURE__ */ BigInt(4), hn = /* @__PURE__ */ BigInt(5), dr = /* @__PURE__ */ BigInt(7), gn = /* @__PURE__ */ BigInt(8), hr = /* @__PURE__ */ BigInt(9), yn = /* @__PURE__ */ BigInt(16);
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
function Ke(t, e) {
  if (t === j)
    throw new Error("invert: expected non-zero number");
  if (e <= j)
    throw new Error("invert: expected positive modulus, got " + e);
  let r = Y(t, e), n = e, o = j, s = Z;
  for (; r !== j; ) {
    const c = n / r, a = n % r, h = o - s * c;
    n = r, r = a, o = s, s = h;
  }
  if (n !== Z)
    throw new Error("invert: does not exist");
  return Y(o, e);
}
function Ue(t, e, r) {
  if (!t.eql(t.sqr(e), r))
    throw new Error("Cannot find square root");
}
function bn(t, e) {
  const r = (t.ORDER + Z) / dn, n = t.pow(e, r);
  return Ue(t, n, e), n;
}
function gr(t, e) {
  const r = (t.ORDER - hn) / gn, n = t.mul(e, bt), o = t.pow(n, r), s = t.mul(e, o), i = t.mul(t.mul(s, bt), o), c = t.mul(s, t.sub(i, t.ONE));
  return Ue(t, c, e), c;
}
function yr(t) {
  const e = Ft(t), r = wn(t), n = r(e, e.neg(e.ONE)), o = r(e, n), s = r(e, e.neg(n)), i = (t + dr) / yn;
  return (c, a) => {
    let h = c.pow(a, i), b = c.mul(h, n);
    const m = c.mul(h, o), l = c.mul(h, s), d = c.eql(c.sqr(b), a), f = c.eql(c.sqr(m), a);
    h = c.cmov(h, b, d), b = c.cmov(l, m, f);
    const u = c.eql(c.sqr(b), a), y = c.cmov(h, b, u);
    return Ue(c, y, a), y;
  };
}
function wn(t) {
  if (t < un)
    throw new Error("sqrt is not defined for small field");
  let e = t - Z, r = 0;
  for (; e % bt === j; )
    e /= bt, r++;
  let n = bt;
  const o = Ft(t);
  for (; Me(o, n) === 1; )
    if (n++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (r === 1)
    return bn;
  let s = o.pow(n, e);
  const i = (e + Z) / bt;
  return function(a, h) {
    if (a.is0(h))
      return h;
    if (Me(a, h) !== 1)
      throw new Error("Cannot find square root");
    let b = r, m = a.mul(a.ONE, s), l = a.pow(h, e), d = a.pow(h, i);
    for (; !a.eql(l, a.ONE); ) {
      if (a.is0(l))
        return a.ZERO;
      let f = 1, u = a.sqr(l);
      for (; !a.eql(u, a.ONE); )
        if (f++, u = a.sqr(u), f === b)
          throw new Error("Cannot find square root");
      const y = Z << BigInt(b - f - 1), x = a.pow(m, y);
      b = f, m = a.sqr(x), l = a.mul(l, m), d = a.mul(d, x);
    }
    return d;
  };
}
function br(t) {
  return t % dn === un ? bn : t % gn === hn ? gr : t % yn === hr ? yr(t) : wn(t);
}
const wr = [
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
function pr(t) {
  const e = {
    ORDER: "bigint",
    MASK: "bigint",
    BYTES: "number",
    BITS: "number"
  }, r = wr.reduce((n, o) => (n[o] = "function", n), e);
  return He(t, r), t;
}
function mr(t, e, r) {
  if (r < j)
    throw new Error("invalid exponent, negatives unsupported");
  if (r === j)
    return t.ONE;
  if (r === Z)
    return e;
  let n = t.ONE, o = e;
  for (; r > j; )
    r & Z && (n = t.mul(n, o)), o = t.sqr(o), r >>= Z;
  return n;
}
function pn(t, e, r = !1) {
  const n = new Array(e.length).fill(r ? t.ZERO : void 0), o = e.reduce((i, c, a) => t.is0(c) ? i : (n[a] = i, t.mul(i, c)), t.ONE), s = t.inv(o);
  return e.reduceRight((i, c, a) => t.is0(c) ? i : (n[a] = t.mul(i, n[a]), t.mul(i, c)), s), n;
}
function Me(t, e) {
  const r = (t.ORDER - Z) / bt, n = t.pow(e, r), o = t.eql(n, t.ONE), s = t.eql(n, t.ZERO), i = t.eql(n, t.neg(t.ONE));
  if (!o && !s && !i)
    throw new Error("invalid Legendre symbol result");
  return o ? 1 : s ? 0 : -1;
}
function mn(t, e) {
  e !== void 0 && Pt(e);
  const r = e !== void 0 ? e : t.toString(2).length, n = Math.ceil(r / 8);
  return { nBitLength: r, nByteLength: n };
}
function Ft(t, e, r = !1, n = {}) {
  if (t <= j)
    throw new Error("invalid field: expected ORDER > 0, got " + t);
  let o, s, i = !1, c;
  if (typeof e == "object" && e != null) {
    if (n.sqrt || r)
      throw new Error("cannot specify opts in two arguments");
    const l = e;
    l.BITS && (o = l.BITS), l.sqrt && (s = l.sqrt), typeof l.isLE == "boolean" && (r = l.isLE), typeof l.modFromBytes == "boolean" && (i = l.modFromBytes), c = l.allowedLengths;
  } else
    typeof e == "number" && (o = e), n.sqrt && (s = n.sqrt);
  const { nBitLength: a, nByteLength: h } = mn(t, o);
  if (h > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let b;
  const m = Object.freeze({
    ORDER: t,
    isLE: r,
    BITS: a,
    BYTES: h,
    MASK: qt(a),
    ZERO: j,
    ONE: Z,
    allowedLengths: c,
    create: (l) => Y(l, t),
    isValid: (l) => {
      if (typeof l != "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof l);
      return j <= l && l < t;
    },
    is0: (l) => l === j,
    // is valid and invertible
    isValidNot0: (l) => !m.is0(l) && m.isValid(l),
    isOdd: (l) => (l & Z) === Z,
    neg: (l) => Y(-l, t),
    eql: (l, d) => l === d,
    sqr: (l) => Y(l * l, t),
    add: (l, d) => Y(l + d, t),
    sub: (l, d) => Y(l - d, t),
    mul: (l, d) => Y(l * d, t),
    pow: (l, d) => mr(m, l, d),
    div: (l, d) => Y(l * Ke(d, t), t),
    // Same as above, but doesn't normalize
    sqrN: (l) => l * l,
    addN: (l, d) => l + d,
    subN: (l, d) => l - d,
    mulN: (l, d) => l * d,
    inv: (l) => Ke(l, t),
    sqrt: s || ((l) => (b || (b = br(t)), b(m, l))),
    toBytes: (l) => r ? fn(l, h) : se(l, h),
    fromBytes: (l, d = !0) => {
      if (c) {
        if (!c.includes(l.length) || l.length > h)
          throw new Error("Field.fromBytes: expected " + c + " bytes, got " + l.length);
        const u = new Uint8Array(h);
        u.set(l, r ? 0 : u.length - l.length), l = u;
      }
      if (l.length !== h)
        throw new Error("Field.fromBytes: expected " + h + " bytes, got " + l.length);
      let f = r ? an(l) : Ut(l);
      if (i && (f = Y(f, t)), !d && !m.isValid(f))
        throw new Error("invalid field element: outside of range 0..ORDER");
      return f;
    },
    // TODO: we don't need it here, move out to separate fn
    invertBatch: (l) => pn(m, l),
    // We can't move this out because Fp6, Fp12 implement it
    // and it's unclear what to return in there.
    cmov: (l, d, f) => f ? d : l
  });
  return Object.freeze(m);
}
function xn(t) {
  if (typeof t != "bigint")
    throw new Error("field order must be bigint");
  const e = t.toString(2).length;
  return Math.ceil(e / 8);
}
function En(t) {
  const e = xn(t);
  return e + Math.ceil(e / 2);
}
function Bn(t, e, r = !1) {
  const n = t.length, o = xn(e), s = En(e);
  if (n < 16 || n < s || n > 1024)
    throw new Error("expected " + s + "-1024 bytes of input, got " + n);
  const i = r ? an(t) : Ut(t), c = Y(i, e - Z) + Z;
  return r ? fn(c, o) : se(c, o);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const kt = BigInt(0), wt = BigInt(1);
function Jt(t, e) {
  const r = e.negate();
  return t ? r : e;
}
function de(t, e) {
  const r = pn(t.Fp, e.map((n) => n.Z));
  return e.map((n, o) => t.fromAffine(n.toAffine(r[o])));
}
function An(t, e) {
  if (!Number.isSafeInteger(t) || t <= 0 || t > e)
    throw new Error("invalid window size, expected [1.." + e + "], got W=" + t);
}
function he(t, e) {
  An(t, e);
  const r = Math.ceil(e / t) + 1, n = 2 ** (t - 1), o = 2 ** t, s = qt(t), i = BigInt(t);
  return { windows: r, windowSize: n, mask: s, maxNumber: o, shiftBy: i };
}
function Ze(t, e, r) {
  const { windowSize: n, mask: o, maxNumber: s, shiftBy: i } = r;
  let c = Number(t & o), a = t >> i;
  c > n && (c -= s, a += wt);
  const h = e * n, b = h + Math.abs(c) - 1, m = c === 0, l = c < 0, d = e % 2 !== 0;
  return { nextN: a, offset: b, isZero: m, isNeg: l, isNegF: d, offsetF: h };
}
function xr(t, e) {
  if (!Array.isArray(t))
    throw new Error("array expected");
  t.forEach((r, n) => {
    if (!(r instanceof e))
      throw new Error("invalid point at index " + n);
  });
}
function Er(t, e) {
  if (!Array.isArray(t))
    throw new Error("array of scalars expected");
  t.forEach((r, n) => {
    if (!e.isValid(r))
      throw new Error("invalid scalar at index " + n);
  });
}
const ge = /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ new WeakMap();
function ye(t) {
  return Sn.get(t) || 1;
}
function De(t) {
  if (t !== kt)
    throw new Error("invalid wNAF");
}
class Br {
  // Parametrized with a given Point class (not individual point)
  constructor(e, r) {
    this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = r;
  }
  // non-const time multiplication ladder
  _unsafeLadder(e, r, n = this.ZERO) {
    let o = e;
    for (; r > kt; )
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
    const { windows: n, windowSize: o } = he(r, this.bits), s = [];
    let i = e, c = i;
    for (let a = 0; a < n; a++) {
      c = i, s.push(c);
      for (let h = 1; h < o; h++)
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
    const i = he(e, this.bits);
    for (let c = 0; c < i.windows; c++) {
      const { nextN: a, offset: h, isZero: b, isNeg: m, isNegF: l, offsetF: d } = Ze(n, c, i);
      n = a, b ? s = s.add(Jt(l, r[d])) : o = o.add(Jt(m, r[h]));
    }
    return De(n), { p: o, f: s };
  }
  /**
   * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
   * @param acc accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(e, r, n, o = this.ZERO) {
    const s = he(e, this.bits);
    for (let i = 0; i < s.windows && n !== kt; i++) {
      const { nextN: c, offset: a, isZero: h, isNeg: b } = Ze(n, i, s);
      if (n = c, !h) {
        const m = r[a];
        o = o.add(b ? m.negate() : m);
      }
    }
    return De(n), o;
  }
  getPrecomputes(e, r, n) {
    let o = ge.get(r);
    return o || (o = this.precomputeWindow(r, e), e !== 1 && (typeof n == "function" && (o = n(o)), ge.set(r, o))), o;
  }
  cached(e, r, n) {
    const o = ye(e);
    return this.wNAF(o, this.getPrecomputes(o, e, n), r);
  }
  unsafe(e, r, n, o) {
    const s = ye(e);
    return s === 1 ? this._unsafeLadder(e, r, o) : this.wNAFUnsafe(s, this.getPrecomputes(s, e, n), r, o);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(e, r) {
    An(r, this.bits), Sn.set(e, r), ge.delete(e);
  }
  hasCache(e) {
    return ye(e) !== 1;
  }
}
function Ar(t, e, r, n) {
  let o = e, s = t.ZERO, i = t.ZERO;
  for (; r > kt || n > kt; )
    r & wt && (s = s.add(o)), n & wt && (i = i.add(o)), o = o.double(), r >>= wt, n >>= wt;
  return { p1: s, p2: i };
}
function Sr(t, e, r, n) {
  xr(r, t), Er(n, e);
  const o = r.length, s = n.length;
  if (o !== s)
    throw new Error("arrays of points and scalars must have equal length");
  const i = t.ZERO, c = ln(BigInt(o));
  let a = 1;
  c > 12 ? a = c - 3 : c > 4 ? a = c - 2 : c > 0 && (a = 2);
  const h = qt(a), b = new Array(Number(h) + 1).fill(i), m = Math.floor((e.BITS - 1) / a) * a;
  let l = i;
  for (let d = m; d >= 0; d -= a) {
    b.fill(i);
    for (let u = 0; u < s; u++) {
      const y = n[u], x = Number(y >> BigInt(d) & h);
      b[x] = b[x].add(r[u]);
    }
    let f = i;
    for (let u = b.length - 1, y = i; u > 0; u--)
      y = y.add(b[u]), f = f.add(y);
    if (l = l.add(f), d !== 0)
      for (let u = 0; u < a; u++)
        l = l.double();
  }
  return l;
}
function je(t, e, r) {
  if (e) {
    if (e.ORDER !== t)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return pr(e), e;
  } else
    return Ft(t, { isLE: r });
}
function vr(t, e, r = {}, n) {
  if (n === void 0 && (n = t === "edwards"), !e || typeof e != "object")
    throw new Error(`expected valid ${t} CURVE object`);
  for (const a of ["p", "n", "h"]) {
    const h = e[a];
    if (!(typeof h == "bigint" && h > kt))
      throw new Error(`CURVE.${a} must be positive bigint`);
  }
  const o = je(e.p, r.Fp, n), s = je(e.n, r.Fn, n), c = ["Gx", "Gy", "a", "b"];
  for (const a of c)
    if (!o.isValid(e[a]))
      throw new Error(`CURVE.${a} must be valid field element of CURVE.Fp`);
  return e = Object.freeze(Object.assign({}, e)), { CURVE: e, Fp: o, Fn: s };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ge = (t, e) => (t + (t >= 0 ? e : -e) / vn) / e;
function Ir(t, e, r) {
  const [[n, o], [s, i]] = e, c = Ge(i * t, r), a = Ge(-o * t, r);
  let h = t - c * n - a * s, b = -c * o - a * i;
  const m = h < ct, l = b < ct;
  m && (h = -h), l && (b = -b);
  const d = qt(Math.ceil(ln(r) / 2)) + _t;
  if (h < ct || h >= d || b < ct || b >= d)
    throw new Error("splitScalar (endomorphism): failed, k=" + t);
  return { k1neg: m, k1: h, k2neg: l, k2: b };
}
function Ee(t) {
  if (!["compact", "recovered", "der"].includes(t))
    throw new Error('Signature format must be "compact", "recovered", or "der"');
  return t;
}
function be(t, e) {
  const r = {};
  for (let n of Object.keys(e))
    r[n] = t[n] === void 0 ? e[n] : t[n];
  return Wt(r.lowS, "lowS"), Wt(r.prehash, "prehash"), r.format !== void 0 && Ee(r.format), r;
}
class _r extends Error {
  constructor(e = "") {
    super(e);
  }
}
const it = {
  // asn.1 DER encoding utils
  Err: _r,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (t, e) => {
      const { Err: r } = it;
      if (t < 0 || t > 256)
        throw new r("tlv.encode: wrong tag");
      if (e.length & 1)
        throw new r("tlv.encode: unpadded data");
      const n = e.length / 2, o = Dt(n);
      if (o.length / 2 & 128)
        throw new r("tlv.encode: long form length too big");
      const s = n > 127 ? Dt(o.length / 2 | 128) : "";
      return Dt(t) + s + o + e;
    },
    // v - value, l - left bytes (unparsed)
    decode(t, e) {
      const { Err: r } = it;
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
        const a = o & 127;
        if (!a)
          throw new r("tlv.decode(long): indefinite length not supported");
        if (a > 4)
          throw new r("tlv.decode(long): byte length is too big");
        const h = e.subarray(n, n + a);
        if (h.length !== a)
          throw new r("tlv.decode: length bytes not complete");
        if (h[0] === 0)
          throw new r("tlv.decode(long): zero leftmost byte");
        for (const b of h)
          i = i << 8 | b;
        if (n += a, i < 128)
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
      const { Err: e } = it;
      if (t < ct)
        throw new e("integer: negative integers are not allowed");
      let r = Dt(t);
      if (Number.parseInt(r[0], 16) & 8 && (r = "00" + r), r.length & 1)
        throw new e("unexpected DER parsing assertion: unpadded hex");
      return r;
    },
    decode(t) {
      const { Err: e } = it;
      if (t[0] & 128)
        throw new e("invalid signature integer: negative");
      if (t[0] === 0 && !(t[1] & 128))
        throw new e("invalid signature integer: unnecessary leading zero");
      return Ut(t);
    }
  },
  toSig(t) {
    const { Err: e, _int: r, _tlv: n } = it, o = z("signature", t), { v: s, l: i } = n.decode(48, o);
    if (i.length)
      throw new e("invalid signature: left bytes after parsing");
    const { v: c, l: a } = n.decode(2, s), { v: h, l: b } = n.decode(2, a);
    if (b.length)
      throw new e("invalid signature: left bytes after parsing");
    return { r: r.decode(c), s: r.decode(h) };
  },
  hexFromSig(t) {
    const { _tlv: e, _int: r } = it, n = e.encode(2, r.encode(t.r)), o = e.encode(2, r.encode(t.s)), s = n + o;
    return e.encode(48, s);
  }
}, ct = BigInt(0), _t = BigInt(1), vn = BigInt(2), jt = BigInt(3), kr = BigInt(4);
function pt(t, e) {
  const { BYTES: r } = t;
  let n;
  if (typeof e == "bigint")
    n = e;
  else {
    let o = z("private key", e);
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
function Hr(t, e = {}) {
  const r = vr("weierstrass", t, e), { Fp: n, Fn: o } = r;
  let s = r.CURVE;
  const { h: i, n: c } = s;
  He(e, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    wrapPrivateKey: "boolean"
  });
  const { endo: a } = e;
  if (a && (!n.is0(s.a) || typeof a.beta != "bigint" || !Array.isArray(a.basises)))
    throw new Error('invalid endo: expected "beta": bigint and "basises": array');
  const h = _n(n, o);
  function b() {
    if (!n.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function m(N, p, w) {
    const { x: g, y: E } = p.toAffine(), B = n.toBytes(g);
    if (Wt(w, "isCompressed"), w) {
      b();
      const _ = !n.isOdd(E);
      return nt(In(_), B);
    } else
      return nt(Uint8Array.of(4), B, n.toBytes(E));
  }
  function l(N) {
    yt(N, void 0, "Point");
    const { publicKey: p, publicKeyUncompressed: w } = h, g = N.length, E = N[0], B = N.subarray(1);
    if (g === p && (E === 2 || E === 3)) {
      const _ = n.fromBytes(B);
      if (!n.isValid(_))
        throw new Error("bad point: is not on curve, wrong x");
      const I = u(_);
      let S;
      try {
        S = n.sqrt(I);
      } catch (C) {
        const R = C instanceof Error ? ": " + C.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + R);
      }
      b();
      const k = n.isOdd(S);
      return (E & 1) === 1 !== k && (S = n.neg(S)), { x: _, y: S };
    } else if (g === w && E === 4) {
      const _ = n.BYTES, I = n.fromBytes(B.subarray(0, _)), S = n.fromBytes(B.subarray(_, _ * 2));
      if (!y(I, S))
        throw new Error("bad point: is not on curve");
      return { x: I, y: S };
    } else
      throw new Error(`bad point: got length ${g}, expected compressed=${p} or uncompressed=${w}`);
  }
  const d = e.toBytes || m, f = e.fromBytes || l;
  function u(N) {
    const p = n.sqr(N), w = n.mul(p, N);
    return n.add(n.add(w, n.mul(N, s.a)), s.b);
  }
  function y(N, p) {
    const w = n.sqr(p), g = u(N);
    return n.eql(w, g);
  }
  if (!y(s.Gx, s.Gy))
    throw new Error("bad curve params: generator point");
  const x = n.mul(n.pow(s.a, jt), kr), v = n.mul(n.sqr(s.b), BigInt(27));
  if (n.is0(n.add(x, v)))
    throw new Error("bad curve params: a or b");
  function A(N, p, w = !1) {
    if (!n.isValid(p) || w && n.is0(p))
      throw new Error(`bad point coordinate ${N}`);
    return p;
  }
  function F(N) {
    if (!(N instanceof H))
      throw new Error("ProjectivePoint expected");
  }
  function q(N) {
    if (!a || !a.basises)
      throw new Error("no endo");
    return Ir(N, a.basises, o.ORDER);
  }
  const tt = Ve((N, p) => {
    const { X: w, Y: g, Z: E } = N;
    if (n.eql(E, n.ONE))
      return { x: w, y: g };
    const B = N.is0();
    p == null && (p = B ? n.ONE : n.inv(E));
    const _ = n.mul(w, p), I = n.mul(g, p), S = n.mul(E, p);
    if (B)
      return { x: n.ZERO, y: n.ZERO };
    if (!n.eql(S, n.ONE))
      throw new Error("invZ was invalid");
    return { x: _, y: I };
  }), at = Ve((N) => {
    if (N.is0()) {
      if (e.allowInfinityPoint && !n.is0(N.Y))
        return;
      throw new Error("bad point: ZERO");
    }
    const { x: p, y: w } = N.toAffine();
    if (!n.isValid(p) || !n.isValid(w))
      throw new Error("bad point: x or y not field elements");
    if (!y(p, w))
      throw new Error("bad point: equation left != right");
    if (!N.isTorsionFree())
      throw new Error("bad point: not in prime-order subgroup");
    return !0;
  });
  function V(N, p, w, g, E) {
    return w = new H(n.mul(w.X, N), w.Y, w.Z), p = Jt(g, p), w = Jt(E, w), p.add(w);
  }
  class H {
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(p, w, g) {
      this.X = A("x", p), this.Y = A("y", w, !0), this.Z = A("z", g), Object.freeze(this);
    }
    static CURVE() {
      return s;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(p) {
      const { x: w, y: g } = p || {};
      if (!p || !n.isValid(w) || !n.isValid(g))
        throw new Error("invalid affine point");
      if (p instanceof H)
        throw new Error("projective point not allowed");
      return n.is0(w) && n.is0(g) ? H.ZERO : new H(w, g, n.ONE);
    }
    static fromBytes(p) {
      const w = H.fromAffine(f(yt(p, void 0, "point")));
      return w.assertValidity(), w;
    }
    static fromHex(p) {
      return H.fromBytes(z("pointHex", p));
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
    precompute(p = 8, w = !0) {
      return W.createCache(this, p), w || this.multiply(jt), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      at(this);
    }
    hasEvenY() {
      const { y: p } = this.toAffine();
      if (!n.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !n.isOdd(p);
    }
    /** Compare one point to another. */
    equals(p) {
      F(p);
      const { X: w, Y: g, Z: E } = this, { X: B, Y: _, Z: I } = p, S = n.eql(n.mul(w, I), n.mul(B, E)), k = n.eql(n.mul(g, I), n.mul(_, E));
      return S && k;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new H(this.X, n.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: p, b: w } = s, g = n.mul(w, jt), { X: E, Y: B, Z: _ } = this;
      let I = n.ZERO, S = n.ZERO, k = n.ZERO, U = n.mul(E, E), C = n.mul(B, B), R = n.mul(_, _), O = n.mul(E, B);
      return O = n.add(O, O), k = n.mul(E, _), k = n.add(k, k), I = n.mul(p, k), S = n.mul(g, R), S = n.add(I, S), I = n.sub(C, S), S = n.add(C, S), S = n.mul(I, S), I = n.mul(O, I), k = n.mul(g, k), R = n.mul(p, R), O = n.sub(U, R), O = n.mul(p, O), O = n.add(O, k), k = n.add(U, U), U = n.add(k, U), U = n.add(U, R), U = n.mul(U, O), S = n.add(S, U), R = n.mul(B, _), R = n.add(R, R), U = n.mul(R, O), I = n.sub(I, U), k = n.mul(R, C), k = n.add(k, k), k = n.add(k, k), new H(I, S, k);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(p) {
      F(p);
      const { X: w, Y: g, Z: E } = this, { X: B, Y: _, Z: I } = p;
      let S = n.ZERO, k = n.ZERO, U = n.ZERO;
      const C = s.a, R = n.mul(s.b, jt);
      let O = n.mul(w, B), L = n.mul(g, _), $ = n.mul(E, I), D = n.add(w, g), T = n.add(B, _);
      D = n.mul(D, T), T = n.add(O, L), D = n.sub(D, T), T = n.add(w, E);
      let K = n.add(B, I);
      return T = n.mul(T, K), K = n.add(O, $), T = n.sub(T, K), K = n.add(g, E), S = n.add(_, I), K = n.mul(K, S), S = n.add(L, $), K = n.sub(K, S), U = n.mul(C, T), S = n.mul(R, $), U = n.add(S, U), S = n.sub(L, U), U = n.add(L, U), k = n.mul(S, U), L = n.add(O, O), L = n.add(L, O), $ = n.mul(C, $), T = n.mul(R, T), L = n.add(L, $), $ = n.sub(O, $), $ = n.mul(C, $), T = n.add(T, $), O = n.mul(L, T), k = n.add(k, O), O = n.mul(K, T), S = n.mul(D, S), S = n.sub(S, O), O = n.mul(D, L), U = n.mul(K, U), U = n.add(U, O), new H(S, k, U);
    }
    subtract(p) {
      return this.add(p.negate());
    }
    is0() {
      return this.equals(H.ZERO);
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
    multiply(p) {
      const { endo: w } = e;
      if (!o.isValidNot0(p))
        throw new Error("invalid scalar: out of range");
      let g, E;
      const B = (_) => W.cached(this, _, (I) => de(H, I));
      if (w) {
        const { k1neg: _, k1: I, k2neg: S, k2: k } = q(p), { p: U, f: C } = B(I), { p: R, f: O } = B(k);
        E = C.add(O), g = V(w.beta, U, R, _, S);
      } else {
        const { p: _, f: I } = B(p);
        g = _, E = I;
      }
      return de(H, [g, E])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(p) {
      const { endo: w } = e, g = this;
      if (!o.isValid(p))
        throw new Error("invalid scalar: out of range");
      if (p === ct || g.is0())
        return H.ZERO;
      if (p === _t)
        return g;
      if (W.hasCache(this))
        return this.multiply(p);
      if (w) {
        const { k1neg: E, k1: B, k2neg: _, k2: I } = q(p), { p1: S, p2: k } = Ar(H, g, B, I);
        return V(w.beta, S, k, E, _);
      } else
        return W.unsafe(g, p);
    }
    multiplyAndAddUnsafe(p, w, g) {
      const E = this.multiplyUnsafe(w).add(p.multiplyUnsafe(g));
      return E.is0() ? void 0 : E;
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(p) {
      return tt(this, p);
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: p } = e;
      return i === _t ? !0 : p ? p(H, this) : W.unsafe(this, c).is0();
    }
    clearCofactor() {
      const { clearCofactor: p } = e;
      return i === _t ? this : p ? p(H, this) : this.multiplyUnsafe(i);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(i).is0();
    }
    toBytes(p = !0) {
      return Wt(p, "isCompressed"), this.assertValidity(), d(H, this, p);
    }
    toHex(p = !0) {
      return It(this.toBytes(p));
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
    toRawBytes(p = !0) {
      return this.toBytes(p);
    }
    _setWindowSize(p) {
      this.precompute(p);
    }
    static normalizeZ(p) {
      return de(H, p);
    }
    static msm(p, w) {
      return Sr(H, o, p, w);
    }
    static fromPrivateKey(p) {
      return H.BASE.multiply(pt(o, p));
    }
  }
  H.BASE = new H(s.Gx, s.Gy, n.ONE), H.ZERO = new H(n.ZERO, n.ONE, n.ZERO), H.Fp = n, H.Fn = o;
  const rt = o.BITS, W = new Br(H, e.endo ? Math.ceil(rt / 2) : rt);
  return H.BASE.precompute(8), H;
}
function In(t) {
  return Uint8Array.of(t ? 2 : 3);
}
function _n(t, e) {
  return {
    secretKey: e.BYTES,
    publicKey: 1 + t.BYTES,
    publicKeyUncompressed: 1 + 2 * t.BYTES,
    publicKeyHasPrefix: !0,
    signature: 2 * e.BYTES
  };
}
function Ur(t, e = {}) {
  const { Fn: r } = t, n = e.randomBytes || oe, o = Object.assign(_n(t.Fp, r), { seed: En(r.ORDER) });
  function s(d) {
    try {
      return !!pt(r, d);
    } catch {
      return !1;
    }
  }
  function i(d, f) {
    const { publicKey: u, publicKeyUncompressed: y } = o;
    try {
      const x = d.length;
      return f === !0 && x !== u || f === !1 && x !== y ? !1 : !!t.fromBytes(d);
    } catch {
      return !1;
    }
  }
  function c(d = n(o.seed)) {
    return Bn(yt(d, o.seed, "seed"), r.ORDER);
  }
  function a(d, f = !0) {
    return t.BASE.multiply(pt(r, d)).toBytes(f);
  }
  function h(d) {
    const f = c(d);
    return { secretKey: f, publicKey: a(f) };
  }
  function b(d) {
    if (typeof d == "bigint")
      return !1;
    if (d instanceof t)
      return !0;
    const { secretKey: f, publicKey: u, publicKeyUncompressed: y } = o;
    if (r.allowedLengths || f === u)
      return;
    const x = z("key", d).length;
    return x === u || x === y;
  }
  function m(d, f, u = !0) {
    if (b(d) === !0)
      throw new Error("first arg must be private key");
    if (b(f) === !1)
      throw new Error("second arg must be public key");
    const y = pt(r, d);
    return t.fromHex(f).multiply(y).toBytes(u);
  }
  return Object.freeze({ getPublicKey: a, getSharedSecret: m, keygen: h, Point: t, utils: {
    isValidSecretKey: s,
    isValidPublicKey: i,
    randomSecretKey: c,
    // TODO: remove
    isValidPrivateKey: s,
    randomPrivateKey: c,
    normPrivateKeyToScalar: (d) => pt(r, d),
    precompute(d = 8, f = t.BASE) {
      return f.precompute(d, !1);
    }
  }, lengths: o });
}
function Nr(t, e, r = {}) {
  re(e), He(r, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const n = r.randomBytes || oe, o = r.hmac || ((w, ...g) => zt(e, w, nt(...g))), { Fp: s, Fn: i } = t, { ORDER: c, BITS: a } = i, { keygen: h, getPublicKey: b, getSharedSecret: m, utils: l, lengths: d } = Ur(t, r), f = {
    prehash: !1,
    lowS: typeof r.lowS == "boolean" ? r.lowS : !1,
    format: void 0,
    //'compact' as ECDSASigFormat,
    extraEntropy: !1
  }, u = "compact";
  function y(w) {
    const g = c >> _t;
    return w > g;
  }
  function x(w, g) {
    if (!i.isValidNot0(g))
      throw new Error(`invalid signature ${w}: out of range 1..Point.Fn.ORDER`);
    return g;
  }
  function v(w, g) {
    Ee(g);
    const E = d.signature, B = g === "compact" ? E : g === "recovered" ? E + 1 : void 0;
    return yt(w, B, `${g} signature`);
  }
  class A {
    constructor(g, E, B) {
      this.r = x("r", g), this.s = x("s", E), B != null && (this.recovery = B), Object.freeze(this);
    }
    static fromBytes(g, E = u) {
      v(g, E);
      let B;
      if (E === "der") {
        const { r: k, s: U } = it.toSig(yt(g));
        return new A(k, U);
      }
      E === "recovered" && (B = g[0], E = "compact", g = g.subarray(1));
      const _ = i.BYTES, I = g.subarray(0, _), S = g.subarray(_, _ * 2);
      return new A(i.fromBytes(I), i.fromBytes(S), B);
    }
    static fromHex(g, E) {
      return this.fromBytes(Xt(g), E);
    }
    addRecoveryBit(g) {
      return new A(this.r, this.s, g);
    }
    recoverPublicKey(g) {
      const E = s.ORDER, { r: B, s: _, recovery: I } = this;
      if (I == null || ![0, 1, 2, 3].includes(I))
        throw new Error("recovery id invalid");
      if (c * vn < E && I > 1)
        throw new Error("recovery id is ambiguous for h>1 curve");
      const k = I === 2 || I === 3 ? B + c : B;
      if (!s.isValid(k))
        throw new Error("recovery id 2 or 3 invalid");
      const U = s.toBytes(k), C = t.fromBytes(nt(In((I & 1) === 0), U)), R = i.inv(k), O = q(z("msgHash", g)), L = i.create(-O * R), $ = i.create(_ * R), D = t.BASE.multiplyUnsafe(L).add(C.multiplyUnsafe($));
      if (D.is0())
        throw new Error("point at infinify");
      return D.assertValidity(), D;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return y(this.s);
    }
    toBytes(g = u) {
      if (Ee(g), g === "der")
        return Xt(it.hexFromSig(this));
      const E = i.toBytes(this.r), B = i.toBytes(this.s);
      if (g === "recovered") {
        if (this.recovery == null)
          throw new Error("recovery bit must be present");
        return nt(Uint8Array.of(this.recovery), E, B);
      }
      return nt(E, B);
    }
    toHex(g) {
      return It(this.toBytes(g));
    }
    // TODO: remove
    assertValidity() {
    }
    static fromCompact(g) {
      return A.fromBytes(z("sig", g), "compact");
    }
    static fromDER(g) {
      return A.fromBytes(z("sig", g), "der");
    }
    normalizeS() {
      return this.hasHighS() ? new A(this.r, i.neg(this.s), this.recovery) : this;
    }
    toDERRawBytes() {
      return this.toBytes("der");
    }
    toDERHex() {
      return It(this.toBytes("der"));
    }
    toCompactRawBytes() {
      return this.toBytes("compact");
    }
    toCompactHex() {
      return It(this.toBytes("compact"));
    }
  }
  const F = r.bits2int || function(g) {
    if (g.length > 8192)
      throw new Error("input is too large");
    const E = Ut(g), B = g.length * 8 - a;
    return B > 0 ? E >> BigInt(B) : E;
  }, q = r.bits2int_modN || function(g) {
    return i.create(F(g));
  }, tt = qt(a);
  function at(w) {
    return lr("num < 2^" + a, w, ct, tt), i.toBytes(w);
  }
  function V(w, g) {
    return yt(w, void 0, "message"), g ? yt(e(w), void 0, "prehashed message") : w;
  }
  function H(w, g, E) {
    if (["recovered", "canonical"].some((L) => L in E))
      throw new Error("sign() legacy options not supported");
    const { lowS: B, prehash: _, extraEntropy: I } = be(E, f);
    w = V(w, _);
    const S = q(w), k = pt(i, g), U = [at(k), at(S)];
    if (I != null && I !== !1) {
      const L = I === !0 ? n(d.secretKey) : I;
      U.push(z("extraEntropy", L));
    }
    const C = nt(...U), R = S;
    function O(L) {
      const $ = F(L);
      if (!i.isValidNot0($))
        return;
      const D = i.inv($), T = t.BASE.multiply($).toAffine(), K = i.create(T.x);
      if (K === ct)
        return;
      const Vt = i.create(D * i.create(R + K * k));
      if (Vt === ct)
        return;
      let Re = (T.x === K ? 0 : 2) | Number(T.y & _t), Le = Vt;
      return B && y(Vt) && (Le = i.neg(Vt), Re ^= 1), new A(K, Le, Re);
    }
    return { seed: C, k2sig: O };
  }
  function rt(w, g, E = {}) {
    w = z("message", w);
    const { seed: B, k2sig: _ } = H(w, g, E);
    return ur(e.outputLen, i.BYTES, o)(B, _);
  }
  function W(w) {
    let g;
    const E = typeof w == "string" || ne(w), B = !E && w !== null && typeof w == "object" && typeof w.r == "bigint" && typeof w.s == "bigint";
    if (!E && !B)
      throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    if (B)
      g = new A(w.r, w.s);
    else if (E) {
      try {
        g = A.fromBytes(z("sig", w), "der");
      } catch (_) {
        if (!(_ instanceof it.Err))
          throw _;
      }
      if (!g)
        try {
          g = A.fromBytes(z("sig", w), "compact");
        } catch {
          return !1;
        }
    }
    return g || !1;
  }
  function N(w, g, E, B = {}) {
    const { lowS: _, prehash: I, format: S } = be(B, f);
    if (E = z("publicKey", E), g = V(z("message", g), I), "strict" in B)
      throw new Error("options.strict was renamed to lowS");
    const k = S === void 0 ? W(w) : A.fromBytes(z("sig", w), S);
    if (k === !1)
      return !1;
    try {
      const U = t.fromBytes(E);
      if (_ && k.hasHighS())
        return !1;
      const { r: C, s: R } = k, O = q(g), L = i.inv(R), $ = i.create(O * L), D = i.create(C * L), T = t.BASE.multiplyUnsafe($).add(U.multiplyUnsafe(D));
      return T.is0() ? !1 : i.create(T.x) === C;
    } catch {
      return !1;
    }
  }
  function p(w, g, E = {}) {
    const { prehash: B } = be(E, f);
    return g = V(g, B), A.fromBytes(w, "recovered").recoverPublicKey(g).toBytes();
  }
  return Object.freeze({
    keygen: h,
    getPublicKey: b,
    getSharedSecret: m,
    utils: l,
    lengths: d,
    Point: t,
    sign: rt,
    verify: N,
    recoverPublicKey: p,
    Signature: A,
    hash: e
  });
}
function Or(t) {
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
  const o = Ft(e.n, {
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
function Rr(t) {
  const { CURVE: e, curveOpts: r } = Or(t), n = {
    hmac: t.hmac,
    randomBytes: t.randomBytes,
    lowS: t.lowS,
    bits2int: t.bits2int,
    bits2int_modN: t.bits2int_modN
  };
  return { CURVE: e, curveOpts: r, hash: t.hash, ecdsaOpts: n };
}
function Lr(t, e) {
  const r = e.Point;
  return Object.assign({}, e, {
    ProjectivePoint: r,
    CURVE: Object.assign({}, t, mn(r.Fn.ORDER, r.Fn.BITS))
  });
}
function Tr(t) {
  const { CURVE: e, curveOpts: r, hash: n, ecdsaOpts: o } = Rr(t), s = Hr(e, r), i = Nr(s, n, o);
  return Lr(t, i);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function Cr(t, e) {
  const r = (n) => Tr({ ...t, hash: n });
  return { ...r(e), create: r };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ht = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, $r = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, zr = /* @__PURE__ */ BigInt(0), Pe = /* @__PURE__ */ BigInt(1), Be = /* @__PURE__ */ BigInt(2);
function qr(t) {
  const e = Ht.p, r = BigInt(3), n = BigInt(6), o = BigInt(11), s = BigInt(22), i = BigInt(23), c = BigInt(44), a = BigInt(88), h = t * t * t % e, b = h * h * t % e, m = G(b, r, e) * b % e, l = G(m, r, e) * b % e, d = G(l, Be, e) * h % e, f = G(d, o, e) * d % e, u = G(f, s, e) * f % e, y = G(u, c, e) * u % e, x = G(y, a, e) * y % e, v = G(x, c, e) * u % e, A = G(v, r, e) * b % e, F = G(A, i, e) * f % e, q = G(F, n, e) * h % e, tt = G(q, Be, e);
  if (!Qt.eql(Qt.sqr(tt), t))
    throw new Error("Cannot find square root");
  return tt;
}
const Qt = Ft(Ht.p, { sqrt: qr }), ie = Cr({ ...Ht, Fp: Qt, lowS: !0, endo: $r }, ht), Ye = {};
function te(t, ...e) {
  let r = Ye[t];
  if (r === void 0) {
    const n = ht(_e(t));
    r = nt(n, n), Ye[t] = r;
  }
  return ht(nt(r, ...e));
}
const Ne = (t) => t.toBytes(!0).slice(1), Nt = ie.Point, Oe = (t) => t % Be === zr;
function Ae(t) {
  const { Fn: e, BASE: r } = Nt, n = pt(e, t), o = r.multiply(n);
  return { scalar: Oe(o.y) ? n : e.neg(n), bytes: Ne(o) };
}
function kn(t) {
  const e = Qt;
  if (!e.isValidNot0(t))
    throw new Error("invalid x: Fail if x ≥ p");
  const r = e.create(t * t), n = e.create(r * t + BigInt(7));
  let o = e.sqrt(n);
  Oe(o) || (o = e.neg(o));
  const s = Nt.fromAffine({ x: t, y: o });
  return s.assertValidity(), s;
}
const Ot = Ut;
function Hn(...t) {
  return Nt.Fn.create(Ot(te("BIP0340/challenge", ...t)));
}
function Xe(t) {
  return Ae(t).bytes;
}
function Fr(t, e, r = oe(32)) {
  const { Fn: n } = Nt, o = z("message", t), { bytes: s, scalar: i } = Ae(e), c = z("auxRand", r, 32), a = n.toBytes(i ^ Ot(te("BIP0340/aux", c))), h = te("BIP0340/nonce", a, s, o), { bytes: b, scalar: m } = Ae(h), l = Hn(b, s, o), d = new Uint8Array(64);
  if (d.set(b, 0), d.set(n.toBytes(n.create(m + l * i)), 32), !Un(d, o, s))
    throw new Error("sign: Invalid signature produced");
  return d;
}
function Un(t, e, r) {
  const { Fn: n, BASE: o } = Nt, s = z("signature", t, 64), i = z("message", e), c = z("publicKey", r, 32);
  try {
    const a = kn(Ot(c)), h = Ot(s.subarray(0, 32));
    if (!xe(h, Pe, Ht.p))
      return !1;
    const b = Ot(s.subarray(32, 64));
    if (!xe(b, Pe, Ht.n))
      return !1;
    const m = Hn(n.toBytes(h), Ne(a), i), l = o.multiplyUnsafe(b).add(a.multiplyUnsafe(n.neg(m))), { x: d, y: f } = l.toAffine();
    return !(l.is0() || !Oe(f) || d !== h);
  } catch {
    return !1;
  }
}
const ce = /* @__PURE__ */ (() => {
  const r = (o = oe(48)) => Bn(o, Ht.n);
  ie.utils.randomSecretKey;
  function n(o) {
    const s = r(o);
    return { secretKey: s, publicKey: Xe(s) };
  }
  return {
    keygen: n,
    getPublicKey: Xe,
    sign: Fr,
    verify: Un,
    Point: Nt,
    utils: {
      randomSecretKey: r,
      randomPrivateKey: r,
      taggedHash: te,
      // TODO: remove
      lift_x: kn,
      pointToBytes: Ne,
      numberToBytesBE: se,
      bytesToNumberBE: Ut,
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
})(), Vr = ie.CURVE.n;
function Kr(t) {
  let e = 0n;
  for (const r of t)
    e = e << 8n | BigInt(r);
  return e;
}
function Mr(t) {
  const e = new Uint8Array(32);
  let r = t;
  for (let n = 31; n >= 0; n--)
    e[n] = Number(r & 0xffn), r >>= 8n;
  return e;
}
function Bo(t, e) {
  const r = ee(e);
  for (let n = 0; n <= 255; n++) {
    const o = Vn(r, new Uint8Array([0, n])), s = fr(t, o, 32), i = Kr(s);
    if (i >= 1n && i < Vr)
      return { scalar: Mr(i), counter: n };
  }
  throw new Error("ScalarExpand: exhausted 256 counters without a valid scalar (should not happen in practice).");
}
const Zr = ie.CURVE.n;
function Dr(t) {
  if (t.length !== 32)
    return !1;
  let e = 0n;
  for (const r of t)
    e = e << 8n | BigInt(r);
  return e >= 1n && e < Zr;
}
function Ao() {
  for (; ; ) {
    const t = Cn(32);
    if (Dr(t))
      return t;
  }
}
function jr(t) {
  return ce.getPublicKey(t);
}
function So(t) {
  return Ie(jr(t));
}
function Gr(t, e) {
  return ce.sign(t, e);
}
function Pr(t, e, r) {
  try {
    return ce.verify(t, e, r);
  } catch {
    return !1;
  }
}
function Nn(t) {
  if (typeof t != "string" || !/^[0-9a-f]{64}$/u.test(t))
    return !1;
  try {
    return ce.utils.lift_x(BigInt("0x" + t)), !0;
  } catch {
    return !1;
  }
}
var we, We;
function Yr() {
  return We || (We = 1, we = function t(e) {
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
  }), we;
}
var Xr = Yr();
const vo = /* @__PURE__ */ $n(Xr);
function Wr(t) {
  return JSON.stringify([0, t.pubkey, t.created_at, t.kind, t.tags, t.content]);
}
function On(t) {
  return Ie(ht(ee(Wr(t))));
}
function Io(t, e) {
  const r = On(t), n = Ie(Gr(Gt(r), e));
  return { ...t, id: r, sig: n };
}
function Se(t) {
  return Rn(t) && Ln(t);
}
function Rn(t) {
  if (typeof t != "object" || t === null || Array.isArray(t))
    return !1;
  const e = t;
  if (typeof e.id != "string" || typeof e.pubkey != "string" || typeof e.sig != "string" || typeof e.content != "string" || !Number.isSafeInteger(e.created_at) || e.created_at < 0 || !Number.isSafeInteger(e.kind) || e.kind < 0 || e.kind > 65535 || !Array.isArray(e.tags) || !e.tags.every((n) => Array.isArray(n) && n.every((o) => typeof o == "string")) || !/^[0-9a-f]{64}$/u.test(e.id) || !/^[0-9a-f]{64}$/u.test(e.pubkey) || !/^[0-9a-f]{128}$/u.test(e.sig))
    return !1;
  const r = e;
  return On(r) === r.id;
}
function Ln(t) {
  try {
    return Pr(Gt(t.sig), Gt(t.id), Gt(t.pubkey));
  } catch {
    return !1;
  }
}
function _o(t, e) {
  return t.created_at !== e.created_at ? t.created_at > e.created_at ? 1 : -1 : t.id === e.id ? 0 : t.id < e.id ? 1 : -1;
}
function ko(t, e) {
  return t.tags.find((r) => r[0] === e)?.[1];
}
const Jr = 5e3;
function Qr(t = {}) {
  const e = t.kept ?? Jr, r = t.signatureValid ?? Ln, n = /* @__PURE__ */ new Map();
  return {
    check(o) {
      if (!Rn(o))
        return null;
      const s = n.get(o.id);
      if (s)
        return s.sig === o.sig ? s : null;
      if (!r(o))
        return null;
      const i = Object.freeze({ ...o, tags: Object.freeze(o.tags.map((c) => Object.freeze([...c]))) });
      for (n.set(o.id, i); n.size > e; )
        n.delete(n.keys().next().value);
      return i;
    },
    size: () => n.size
  };
}
const Ho = Qr(), to = ["stored", "duplicate", "superseded", "rejected", "not-tried", "unknown"], Rt = "bitblocks.backlog", ve = "wss://relay.bitblocks.network", xt = (t) => !!t && typeof t == "object" && !Array.isArray(t), X = (t, e) => Object.keys(t).every((r) => e.includes(r)), Ct = (t, e) => JSON.stringify(t) === JSON.stringify(e), Lt = (t, e) => typeof t == "string" && t.length > 0 && t.length <= e && t === t.trim().replace(/\s+/gu, " ") && !/[\p{Cc}\p{Cf}\p{Cs}]/u.test(t), $t = (t, e) => Array.isArray(t) && t.length <= e && t.length === Object.keys(t).length, Uo = (t) => t === "https://bitlogin.network" || t === "https://login.bitportal.network" || /^http:\/\/localhost:\d+$/u.test(t);
function No(t) {
  return ["https://bitportal.network", "https://www.bitportal.network", "https://portal.bitblocks.network"].includes(t);
}
function Je(t, e) {
  if (!xt(t) || t.kind !== 30441 || t.content !== "" || !Number.isSafeInteger(t.created_at) || !Array.isArray(t.tags) || !$t(t.tags, 79))
    return !1;
  const r = t.tags;
  for (const c of r) {
    if (!Array.isArray(c) || !$t(c, 4) || !c.length) return !1;
    for (const a of c) if (typeof a != "string" || a.length > 300) return !1;
  }
  if (!Ct(r.slice(0, 3), [
    ["d", Rt + ".roster"],
    ["L", Rt],
    ["l", "roster", Rt]
  ]))
    return !1;
  const n = /* @__PURE__ */ new Set([e]);
  let o = 3, s = 0;
  for (; r[o]?.[0] === "p"; ) {
    const c = r[o++];
    if (!Nn(c[1]) || n.has(c[1])) return !1;
    if (c[2] === "runner" && c.length === 3 && n.size === s + 1) s++;
    else if (c[2] !== "agent" || c.length !== 4 || !Lt(c[3], 40)) return !1;
    n.add(c[1]);
  }
  if (!s || n.size > 64) return !1;
  const i = /* @__PURE__ */ new Set();
  for (; r[o]?.[0] === "relay"; ) {
    const c = r[o++];
    try {
      const a = new URL(c[1]);
      if (c.length !== 2 || a.protocol !== "wss:" || a.username || a.password || /[?#]/u.test(c[1]) || a.href.replace(/\/$/u, "") !== c[1] || i.has(c[1]))
        return !1;
      i.add(c[1]);
    } catch {
      return !1;
    }
  }
  if (!i.size || i.size > 9 || !Ct(r[o++], ["decider", i.has(ve) ? ve : [...i][0]])) return !1;
  for (const [c, a, h] of [
    ["lease", 5, 240],
    ["settle", 1, 120],
    ["claims", 1, 5]
  ]) {
    const b = r[o++];
    if (!b || b.length !== 2 || b[0] !== c || !/^[1-9]\d{0,2}$/u.test(b[1]) || +b[1] < a || +b[1] > h) return !1;
  }
  return o === r.length;
}
function eo(t) {
  if (!xt(t) || !X(t, ["title", "area", "priority", "body", "checks"]) || !Lt(t.title, 160) || t.area !== void 0 && (!Lt(t.area, 40) || !/^[A-Za-z0-9][\w .+-]*$/u.test(t.area)) || t.priority !== void 0 && ![0, 1, 2, 3].some((e) => e === t.priority) || t.body !== void 0 && (typeof t.body != "string" || t.body.length > 4e3 || /[\p{Cc}\p{Cf}\p{Cs}]/u.test(t.body.replace(/[\n\r\t]/gu, ""))))
    return !1;
  if (t.checks !== void 0) {
    if (!Array.isArray(t.checks) || !$t(t.checks, 12)) return !1;
    for (const e of t.checks) if (!Lt(e, 300)) return !1;
  }
  return !0;
}
function Oo(t) {
  if (!xt(t) || !Nn(t.owner)) return null;
  const e = t.owner;
  if (t.op === "export" && X(t, ["op", "owner", "name", "bytes"]) && (t.name === "backlog.json" || t.name === "BACKLOG.md") && t.bytes instanceof Uint8Array && t.bytes.buffer instanceof ArrayBuffer && t.bytes.length && t.bytes.length <= 25 * 1024 * 1024)
    return { op: t.op, owner: e, name: t.name, bytes: t.bytes };
  if (t.op === "roster" && X(t, ["op", "owner", "event"]) && Je(t.event, e) && X(t.event, ["kind", "created_at", "tags", "content"]))
    return { op: t.op, owner: e, event: t.event };
  if (t.op !== "propose" && t.op !== "import" || !Je(t.roster, e) || !X(t.roster, ["kind", "created_at", "tags", "content", "sig", "id", "pubkey"]) || !Se(t.roster) || t.roster.pubkey !== e || t.roster.created_at > Date.now() / 1e3 + 60)
    return null;
  if (t.op === "import") {
    if (!X(t, ["op", "owner", "roster", "events"]) || !Array.isArray(t.events) || !$t(t.events, 100) || !t.events.length || !t.roster.tags.some((o) => o[0] === "decider" && o[1] === ve))
      return null;
    const n = /* @__PURE__ */ new Set();
    for (const o of t.events)
      if (!xt(o) || !X(o, ["kind", "created_at", "tags", "content", "sig", "id", "pubkey"]) || typeof o.content != "string" || o.content.length > 1e5 || !Array.isArray(o.tags) || o.tags.length > 67 || !Se(o) || o.pubkey !== e || o.created_at < t.roster.created_at || o.created_at > Date.now() / 1e3 + 60 || !Tn(t.roster, o, n))
        return null;
    return { op: t.op, owner: e, roster: t.roster, events: t.events };
  }
  if (!X(t, ["op", "owner", "roster", "items"]) || !Array.isArray(t.items) || !$t(t.items, 100) || !t.items.length) return null;
  const r = /* @__PURE__ */ new Set();
  for (const n of t.items) {
    if (!eo(n)) return null;
    const o = (n.area ?? "general") + `
` + n.title.toLowerCase();
    if (r.has(o)) return null;
    r.add(o);
  }
  return { op: t.op, owner: e, roster: t.roster, items: t.items };
}
const no = (t) => [t.pubkey, ...t.tags.filter((e) => e[0] === "p").map((e) => e[1])], ro = (t, e) => [
  ["d", t],
  ["L", Rt],
  ...e.map((r) => ["p", r]),
  ["l", "item", Rt]
];
function Tn(t, e, r) {
  const n = e.tags[0]?.[1], o = no(t);
  if (e.kind !== 30442 || !n || !/^[0-9a-f]{12}$/u.test(n) || r.has(n) || !Ct(e.tags, ro(n, o))) return !1;
  r.add(n);
  try {
    const s = JSON.parse(e.content);
    return s.v === 1 && typeof s.body == "string" && !!s.body && xt(s.keys) && Ct(Object.keys(s.keys), o) && o.every((i) => typeof s.keys[i] == "string" && s.keys[i]) && JSON.stringify({ v: 1, keys: s.keys, body: s.body }) === e.content;
  } catch {
    return !1;
  }
}
function oo(t, e, r = !1) {
  if (!Array.isArray(e) || e.length !== t.length) return null;
  const n = [];
  for (const [o, s] of t.entries()) {
    const i = e[o];
    if (!i || i.id !== s.id || !to.includes(i.status) || r && i.status === "unknown") return null;
    n.push({ id: s.id, status: i.status });
  }
  return n;
}
function Ro(t, e) {
  if (!xt(e)) return null;
  if (t.op === "import") {
    const o = X(e, ["results"]) && oo(t.events, e.results);
    return o ? { results: o } : null;
  }
  if (t.op === "export") {
    const o = e.saved;
    return X(e, ["saved"]) && xt(o) && X(o, ["name", "size", "private"]) && o.private === !0 && o.size === t.bytes.length && Lt(o.name, 120) ? { saved: { name: o.name, size: t.bytes.length, private: !0 } } : null;
  }
  const r = e.events;
  if (!X(e, ["events"]) || !Array.isArray(r) || r.length !== (t.op === "roster" ? 1 : t.items.length)) return null;
  const n = /* @__PURE__ */ new Set();
  for (const o of r) {
    if (!Se(o) || o.pubkey !== t.owner || Math.abs(o.created_at - Date.now() / 1e3) > 600) return null;
    if (t.op === "roster") {
      if (o.kind !== 30441 || o.content !== "" || !Ct(o.tags, t.event.tags)) return null;
    } else if (!Tn(t.roster, o, n)) return null;
  }
  return { events: r };
}
export {
  ht as A,
  vo as B,
  ho as C,
  vt as D,
  Vn as E,
  Gt as F,
  ie as G,
  So as H,
  Io as I,
  Ho as J,
  ko as K,
  xo as L,
  Bo as M,
  Dr as N,
  _o as O,
  no as P,
  ro as Q,
  P as R,
  io as S,
  On as T,
  Ao as U,
  co as V,
  go as W,
  Eo as X,
  ao as Y,
  J as a,
  No as b,
  St as c,
  zn as d,
  Ro as e,
  lo as f,
  uo as g,
  mo as h,
  Uo as i,
  Ie as j,
  fr as k,
  oo as l,
  fe as m,
  yo as n,
  re as o,
  wo as p,
  Pt as q,
  Oo as r,
  fo as s,
  bo as t,
  ee as u,
  Se as v,
  zt as w,
  mt as x,
  po as y,
  gt as z
};
