import { a as C } from "./bitlogin-shared-CKVnG0r2.js";
import { b9 as L, aT as K, bc as J, ba as Z, aU as P } from "./bitlogin-shared-B1eUgpPU.js";
import { a as _ } from "./bitlogin-shared-THk_CW4K.js";
const Pe = "bitlogin-lock-keeper-2", Q = "bitlogin-lock-keeper", Me = ["bitlogin-lock-keeper", ".js"].join(""), X = "bitlogin:lock-keeper-gone", ee = 900, te = "bitlogin:lock-keeper-port", ne = 5 * 6e4, T = 2e4, re = 3 * T, se = 32;
function I(t) {
  return t instanceof Uint8Array && t.length === se ? t.slice() : null;
}
function oe(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.t === "hold") {
    const n = I(e.key);
    return n ? { t: "hold", key: n } : null;
  }
  return e.t === "clear" ? e.why === "off" || e.why === "locked" ? { t: "clear", why: e.why } : null : e.t === "used" || e.t === "ping" ? { t: e.t } : null;
}
function ie(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.t === "key") {
    const n = I(e.key);
    return n ? { t: "key", key: n } : null;
  }
  return e.t === "cleared" && (e.why === "off" || e.why === "locked") ? { t: "cleared", why: e.why } : null;
}
function ce(t, e) {
  let n = null, r = 0, s = t();
  const o = /* @__PURE__ */ new Map(), i = () => {
    n?.fill(0), n = null;
  }, l = (c, k) => {
    i();
    for (const a of o.keys()) a !== k && a.post({ t: "cleared", why: c });
  };
  return {
    connect(c) {
      o.set(c, t()), s = t(), n && c.post({ t: "key", key: n.slice() });
    },
    message(c, k) {
      const a = oe(k);
      if (o.set(c, t()), s = t(), !!a)
        if (a.t === "hold") {
          i(), n = a.key, r = t();
          for (const A of o.keys()) A !== c && A.post({ t: "key", key: n.slice() });
        } else a.t === "clear" ? l(a.why, c) : a.t === "used" && (r = t());
    },
    /** Run every few seconds: frames gone silent are let go, and the key with them, or when nothing has used it. */
    sweep() {
      const c = t();
      for (const [k, a] of o) c - a > re && o.delete(k);
      o.size && (s = c), n && (c - r > e || !o.size && c - s > ne) && l("locked");
    },
    holds: () => n !== null,
    frames: () => o.size
  };
}
function ae(t, e) {
  const n = ce(() => Date.now(), e);
  t.addEventListener("connect", (r) => {
    const s = r.ports[0];
    if (!s) return;
    const o = { post: (i) => s.postMessage(i) };
    s.addEventListener("message", (i) => n.message(o, i.data)), s.start(), n.connect(o);
  }), setInterval(() => n.sweep(), 5e3);
}
let u = null, p = null, R = null, O = 0, v = null;
const E = (t) => u?.postMessage(t), b = () => {
  p?.fill(0), p = null;
};
function le(t) {
  if (u) return t.close();
  u = t, u.addEventListener("message", (e) => {
    const n = ie(e.data);
    if (n) {
      if (n.t === "key") {
        b(), p = n.key;
        return;
      }
      b(), R?.(n.why);
    }
  }), u.start(), E({ t: "ping" }), v = setInterval(() => E({ t: "ping" }), T);
}
function ue() {
  v !== null && clearInterval(v), v = null, u?.close(), u = null, b();
}
const Ae = () => p ? p.slice() : null, Oe = () => p !== null;
function De(t) {
  u && (b(), p = t.slice(), E({ t: "hold", key: t.slice() }));
}
function Le(t) {
  b(), E({ t: "clear", why: t });
}
function _e() {
  const t = Date.now();
  !u || t - O < 1e4 || (O = t, E({ t: "used" }));
}
function Te(t) {
  R = t;
}
const M = "bitlogin:lock:v1", fe = "bitlogin/lock/device/v1", de = L("bitlogin:lock:device-wrap:v1"), y = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: ee
}, w = (t) => {
  const e = new Uint8Array(t.byteLength);
  return e.set(t), e.buffer;
};
function x(t) {
  if (typeof t != "string") return null;
  const e = t.normalize("NFKC"), n = [...e].length;
  return n >= y.pinMin && n <= y.pinMax ? L(e) : null;
}
async function N(t, e) {
  const n = C(12), r = await crypto.subtle.importKey("raw", w(t), "AES-GCM", !1, ["encrypt"]), s = await crypto.subtle.encrypt({ name: "AES-GCM", iv: w(n) }, r, w(e));
  return { iv: K(n), wrapped: K(new Uint8Array(s)) };
}
async function U(t, e) {
  try {
    const n = await crypto.subtle.importKey("raw", w(t), "AES-GCM", !1, ["decrypt"]), r = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: w(P(e.iv)) }, n, w(P(e.wrapped))));
    return r.length === 32 ? r : null;
  } catch {
    return null;
  }
}
const j = (t) => J(Z(de, t), fe, 32), D = (t) => !!t && typeof t == "object" && typeof t.iv == "string" && typeof t.wrapped == "string";
async function m(t) {
  let e;
  try {
    e = await t.get(M);
  } catch {
    return null;
  }
  if (!e) return null;
  try {
    return B(JSON.parse(e));
  } catch {
    return null;
  }
}
function B(t) {
  if (!t || typeof t != "object") return null;
  try {
    const e = t;
    return e.v !== 1 || typeof e.tries != "number" || !Number.isInteger(e.tries) || e.tries < 0 || !D(e.pin) || typeof e.pin.salt != "string" || e.device !== void 0 && (!D(e.device) || typeof e.device.credentialId != "string") ? null : { v: 1, tries: e.tries, pin: e.pin, ...e.device ? { device: e.device } : {} };
  } catch {
    return null;
  }
}
const g = (t, e) => t.set(M, JSON.stringify(e));
async function Ie(t, e) {
  const n = B(e);
  return n ? (await g(t, n), !0) : !1;
}
async function pe(t) {
  try {
    await t.delete(M);
  } catch {
  }
}
async function Re(t, e, n) {
  const r = x(e);
  if (!r) throw new Error(`A PIN is ${y.pinMin} to ${y.pinMax} characters.`);
  const s = n ? n.slice() : C(32), o = C(16), i = await _(r, o);
  try {
    const l = n ? await m(t) : null;
    await g(t, { v: 1, tries: 0, pin: { salt: K(o), ...await N(i, s) }, ...l?.device ? { device: l.device } : {} });
  } finally {
    i.fill(0), r.fill(0);
  }
  return s;
}
async function xe(t, e, n, r) {
  const s = await m(t);
  if (!s) throw new Error("The lock is not on.");
  if (r.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(n)) throw new Error("That is not a device unlock.");
  const o = j(r);
  try {
    await g(t, { ...s, device: { credentialId: n, ...await N(o, e) } });
  } finally {
    o.fill(0);
  }
}
async function Ne(t) {
  const e = await m(t);
  e?.device && await g(t, { v: 1, tries: e.tries, pin: e.pin });
}
function ye(t) {
  const e = typeof navigator > "u" ? void 0 : navigator.locks;
  return e ? e.request("bitlogin:lock-open", t) : t();
}
function G(t, e) {
  return ye(() => he(t, e));
}
async function he(t, e) {
  const n = await m(t);
  if (!n) return { ok: !1, left: 0, removed: !0 };
  const r = n.tries + 1;
  await g(t, { ...n, tries: r });
  const s = await e(n);
  return s ? (await g(t, { ...n, tries: 0 }), { ok: !0, lockKey: s }) : r >= y.tries ? (await pe(t), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: y.tries - r, removed: !1 };
}
function Ue(t, e) {
  return G(t, async (n) => {
    const r = x(e);
    if (!r) return null;
    const s = await _(r, P(n.pin.salt));
    try {
      return await U(s, n.pin);
    } finally {
      s.fill(0), r.fill(0);
    }
  });
}
function je(t, e) {
  return G(t, async (n) => {
    if (!n.device || e.length !== 32) return null;
    const r = j(e);
    try {
      return await U(r, n.device);
    } finally {
      r.fill(0);
    }
  });
}
const we = "bitlogin", d = "kv", h = "device-keys", ge = 2;
function ke() {
  return new Promise((t, e) => {
    const n = indexedDB.open(we, ge);
    n.onupgradeneeded = () => {
      const r = n.result;
      r.objectStoreNames.contains(d) || r.createObjectStore(d), r.objectStoreNames.contains(h) || r.createObjectStore(h);
    }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
  });
}
class W {
  dbPromise = null;
  /**
   * Told when the browser closed the connection under this store (its close event, or a transaction that found it
   * closing): not when it was asked to close for a newer version, nor when an open failed. Whoever holds a session
   * then reads whether its record is still here (worker/stillHere.ts).
   */
  onClosedUnder = null;
  db() {
    if (!this.dbPromise) {
      const e = ke().then(
        (n) => (n.onclose = () => {
          this.forget(e), this.onClosedUnder?.();
        }, n.onversionchange = () => {
          n.close(), this.forget(e);
        }, n),
        (n) => {
          throw this.forget(e), n;
        }
      );
      this.dbPromise = e;
    }
    return this.dbPromise;
  }
  /** Not used any more: what is under way is finished first. */
  close() {
    const e = this.dbPromise;
    this.dbPromise = null, e?.then((n) => n.close(), () => {
    });
  }
  /** Let this connection go, unless a newer one has already taken its place. */
  forget(e) {
    this.dbPromise === e && (this.dbPromise = null);
  }
  /**
   * Start a transaction, on a connection that is open. Where the kept connection turns out to be closed (the browser
   * closed it before its close event was heard), it is let go and one new connection is opened, once.
   */
  async transaction(e, n) {
    for (let r = 0; ; r++) {
      const s = this.db();
      let o;
      try {
        o = await s;
      } catch (i) {
        if (r > 0) throw i;
        continue;
      }
      try {
        return o.transaction(e, n);
      } catch (i) {
        this.forget(s);
        const l = i instanceof DOMException && i.name === "InvalidStateError";
        if (l && r === 0 && this.onClosedUnder?.(), r > 0 || !l) throw i;
      }
    }
  }
  async read(e, n) {
    const r = await this.transaction(e, "readonly");
    return new Promise((s, o) => {
      const i = r.objectStore(e).get(n);
      i.onsuccess = () => s(i.result), i.onerror = () => o(i.error), r.onabort = () => o(r.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async write(e, n) {
    const r = await this.transaction(e, "readwrite");
    return new Promise((s, o) => {
      n(r.objectStore(e)), r.oncomplete = () => s(), r.onerror = () => o(r.error), r.onabort = () => o(r.error ?? new DOMException("The write was stopped.", "AbortError"));
    });
  }
  async get(e) {
    return this.read(d, e);
  }
  async set(e, n) {
    return this.write(d, (r) => r.put(n, e));
  }
  /** The keys kept under a prefix (docs/one-site-login.md: which sites' grants are kept here). */
  async keys(e) {
    const n = await this.transaction(d, "readonly");
    return new Promise((r, s) => {
      const o = n.objectStore(d).getAllKeys(IDBKeyRange.bound(e, `${e}￿`));
      o.onsuccess = () => r(o.result.filter((i) => typeof i == "string")), o.onerror = () => s(o.error), n.onabort = () => s(n.error ?? new DOMException("The read was stopped.", "AbortError"));
    });
  }
  async delete(e) {
    return this.write(d, (n) => n.delete(e));
  }
  /**
   * Returns a non-extractable AES-GCM key kept by the browser's IndexedDB
   * implementation. The key is deliberately separate from the string-only KV
   * API so callers cannot accidentally serialize it as application data.
   */
  async getOrCreateDeviceKey(e) {
    const n = await this.read(h, e);
    if (n) return n;
    const r = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"]
    );
    try {
      return await this.write(h, (s) => s.add(r, e)), r;
    } catch {
      const s = await this.read(h, e);
      if (s) return s;
      throw new Error("Unable to create the browser-bound session key.");
    }
  }
  async deleteDeviceKey(e) {
    return this.write(h, (n) => n.delete(e));
  }
}
const Ee = "bitlogin:page-store", be = ["get", "set", "keys", "delete", "getOrCreateDeviceKey", "deleteDeviceKey"], Be = (t = typeof navigator > "u" ? "" : navigator.vendor) => /^Apple/u.test(t ?? "");
function Ge(t, e = new W()) {
  let n = !1;
  const r = (s) => n || t.postMessage(s);
  return e.onClosedUnder = () => r({ closed: !0 }), t.onmessage = ({ data: s }) => {
    if (n || !s || typeof s.id != "number" || !be.includes(s.op) || !Array.isArray(s.args)) return;
    const { id: o, op: i, args: l } = s;
    e[i](...l).then(
      (c) => r({ id: o, ok: !0, value: c }),
      (c) => r({ id: o, ok: !1, name: c?.name || "Error", message: c?.message || "The browser's store failed." })
    );
  }, () => {
    n || (n = !0, t.close(), e.close());
  };
}
class We {
  onClosedUnder = null;
  own = null;
  port = null;
  waiting = /* @__PURE__ */ new Map();
  count = 0;
  /** The page's port. Only the first, and only before the store was used: never two at once. */
  takePort(e) {
    if (this.port || this.own) return e.close();
    this.port = e, e.onmessage = ({ data: n }) => {
      if ("closed" in n) return this.onClosedUnder?.();
      const r = this.waiting.get(n.id);
      this.waiting.delete(n.id), n.ok ? r?.resolve(n.value) : r?.reject(Object.assign(new Error(n.message), { name: n.name }));
    };
  }
  do(e, ...n) {
    const { port: r } = this;
    return r ? new Promise((s, o) => {
      const i = ++this.count;
      this.waiting.set(i, { resolve: s, reject: o }), r.postMessage({ id: i, op: e, args: n });
    }) : (this.own || (this.own = new W(), this.own.onClosedUnder = () => this.onClosedUnder?.()), this.own[e](...n));
  }
  get = (e) => this.do("get", e);
  set = (e, n) => this.do("set", e, n);
  keys = (e) => this.do("keys", e);
  delete = (e) => this.do("delete", e);
  getOrCreateDeviceKey = (e) => this.do("getOrCreateDeviceKey", e);
  deleteDeviceKey = (e) => this.do("deleteDeviceKey", e);
}
const ve = "bitlogin:close-worker", S = typeof globalThis.SharedWorkerGlobalScope == "function" && self instanceof globalThis.SharedWorkerGlobalScope, F = S && self.name === Q;
let q = null;
function Fe(t) {
  q = t;
}
const me = "bitlogin:file-carried";
let z = null;
function qe(t) {
  z = t;
}
const $ = (t) => {
  const e = t.data;
  if (!e || typeof e != "object") return !1;
  if (e.t === Ee)
    return t.ports[0] && q?.(t.ports[0]), !0;
  if (e.t === me)
    return z?.(e.id, e.answer), !0;
  if (e.t === X)
    return ue(), !0;
  if (e.t !== te) return !1;
  const n = t.ports[0];
  return n && le(n), !0;
};
let f = null;
const V = [], Y = [];
let H = null;
F ? ae(self, y.idleSec * 1e3) : S && self.addEventListener("connect", (t) => {
  const e = t.ports[0];
  if (e) {
    if (f) {
      e.close();
      return;
    }
    f = e, f.addEventListener("message", (n) => {
      if (n.data === ve) {
        H?.(), f?.close(), self.close();
        return;
      }
      if (!$(n))
        for (const r of V) r(n);
    }), f.start();
    for (const n of Y.splice(0)) f.postMessage(n);
  }
});
function ze(t) {
  if (!S) return self.postMessage(t);
  f ? f.postMessage(t) : Y.push(t);
}
function $e(t) {
  if (!F) {
    if (!S) return self.addEventListener("message", ((e) => $(e) || t(e)));
    V.push(t);
  }
}
function Ve(t) {
  H = t;
}
export {
  ve as C,
  me as F,
  te as K,
  Pe as L,
  Ee as P,
  We as W,
  Ge as a,
  Me as b,
  X as c,
  Ve as d,
  Te as e,
  $e as f,
  qe as g,
  Oe as h,
  y as i,
  _e as j,
  Ae as k,
  pe as l,
  S as m,
  Ie as n,
  De as o,
  je as p,
  Ue as q,
  m as r,
  Be as s,
  ze as t,
  Le as u,
  Ne as v,
  Fe as w,
  xe as x,
  Re as y
};
