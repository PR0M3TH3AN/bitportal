import { a as K } from "./bitlogin-shared-PTIqjWaJ.js";
import { u as L, f as P, k as H, h as J, g as C } from "./bitlogin-shared-PoPVOL8o.js";
import { a as _ } from "./bitlogin-shared-CXbqrlGD.js";
const Ke = "bitlogin-lock-keeper-2", Z = "bitlogin-lock-keeper", Pe = ["bitlogin-lock-keeper", ".js"].join(""), Q = "bitlogin:lock-keeper-gone", X = 900, ee = "bitlogin:lock-keeper-port", te = 5 * 6e4, T = 2e4, ne = 3 * T, re = 32;
function I(t) {
  return t instanceof Uint8Array && t.length === re ? t.slice() : null;
}
function se(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.t === "hold") {
    const n = I(e.key);
    return n ? { t: "hold", key: n } : null;
  }
  return e.t === "clear" ? e.why === "off" || e.why === "locked" ? { t: "clear", why: e.why } : null : e.t === "used" || e.t === "ping" ? { t: e.t } : null;
}
function oe(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.t === "key") {
    const n = I(e.key);
    return n ? { t: "key", key: n } : null;
  }
  return e.t === "cleared" && (e.why === "off" || e.why === "locked") ? { t: "cleared", why: e.why } : null;
}
function ie(t, e) {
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
      const a = se(k);
      if (o.set(c, t()), s = t(), !!a)
        if (a.t === "hold") {
          i(), n = a.key, r = t();
          for (const A of o.keys()) A !== c && A.post({ t: "key", key: n.slice() });
        } else a.t === "clear" ? l(a.why, c) : a.t === "used" && (r = t());
    },
    /** Run every few seconds: frames gone silent are let go, and the key with them, or when nothing has used it. */
    sweep() {
      const c = t();
      for (const [k, a] of o) c - a > ne && o.delete(k);
      o.size && (s = c), n && (c - r > e || !o.size && c - s > te) && l("locked");
    },
    holds: () => n !== null,
    frames: () => o.size
  };
}
function ce(t, e) {
  const n = ie(() => Date.now(), e);
  t.addEventListener("connect", (r) => {
    const s = r.ports[0];
    if (!s) return;
    const o = { post: (i) => s.postMessage(i) };
    s.addEventListener("message", (i) => n.message(o, i.data)), s.start(), n.connect(o);
  }), setInterval(() => n.sweep(), 5e3);
}
let u = null, p = null, x = null, O = 0, b = null;
const E = (t) => u?.postMessage(t), v = () => {
  p?.fill(0), p = null;
};
function ae(t) {
  if (u) return t.close();
  u = t, u.addEventListener("message", (e) => {
    const n = oe(e.data);
    if (n) {
      if (n.t === "key") {
        v(), p = n.key;
        return;
      }
      v(), x?.(n.why);
    }
  }), u.start(), E({ t: "ping" }), b = setInterval(() => E({ t: "ping" }), T);
}
function le() {
  b !== null && clearInterval(b), b = null, u?.close(), u = null, v();
}
const Ce = () => p ? p.slice() : null, Me = () => p !== null;
function Ae(t) {
  u && (v(), p = t.slice(), E({ t: "hold", key: t.slice() }));
}
function Oe(t) {
  v(), E({ t: "clear", why: t });
}
function De() {
  const t = Date.now();
  !u || t - O < 1e4 || (O = t, E({ t: "used" }));
}
function Le(t) {
  x = t;
}
const M = "bitlogin:lock:v1", ue = "bitlogin/lock/device/v1", fe = L("bitlogin:lock:device-wrap:v1"), y = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: X
}, w = (t) => {
  const e = new Uint8Array(t.byteLength);
  return e.set(t), e.buffer;
};
function R(t) {
  if (typeof t != "string") return null;
  const e = t.normalize("NFKC"), n = [...e].length;
  return n >= y.pinMin && n <= y.pinMax ? L(e) : null;
}
async function N(t, e) {
  const n = K(12), r = await crypto.subtle.importKey("raw", w(t), "AES-GCM", !1, ["encrypt"]), s = await crypto.subtle.encrypt({ name: "AES-GCM", iv: w(n) }, r, w(e));
  return { iv: P(n), wrapped: P(new Uint8Array(s)) };
}
async function j(t, e) {
  try {
    const n = await crypto.subtle.importKey("raw", w(t), "AES-GCM", !1, ["decrypt"]), r = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: w(C(e.iv)) }, n, w(C(e.wrapped))));
    return r.length === 32 ? r : null;
  } catch {
    return null;
  }
}
const U = (t) => H(J(fe, t), ue, 32), D = (t) => !!t && typeof t == "object" && typeof t.iv == "string" && typeof t.wrapped == "string";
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
async function _e(t, e) {
  const n = B(e);
  return n ? (await g(t, n), !0) : !1;
}
async function de(t) {
  try {
    await t.delete(M);
  } catch {
  }
}
async function Te(t, e, n) {
  const r = R(e);
  if (!r) throw new Error(`A PIN is ${y.pinMin} to ${y.pinMax} characters.`);
  const s = n ? n.slice() : K(32), o = K(16), i = await _(r, o);
  try {
    const l = n ? await m(t) : null;
    await g(t, { v: 1, tries: 0, pin: { salt: P(o), ...await N(i, s) }, ...l?.device ? { device: l.device } : {} });
  } finally {
    i.fill(0), r.fill(0);
  }
  return s;
}
async function Ie(t, e, n, r) {
  const s = await m(t);
  if (!s) throw new Error("The lock is not on.");
  if (r.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(n)) throw new Error("That is not a device unlock.");
  const o = U(r);
  try {
    await g(t, { ...s, device: { credentialId: n, ...await N(o, e) } });
  } finally {
    o.fill(0);
  }
}
async function xe(t) {
  const e = await m(t);
  e?.device && await g(t, { v: 1, tries: e.tries, pin: e.pin });
}
function pe(t) {
  const e = typeof navigator > "u" ? void 0 : navigator.locks;
  return e ? e.request("bitlogin:lock-open", t) : t();
}
function G(t, e) {
  return pe(() => ye(t, e));
}
async function ye(t, e) {
  const n = await m(t);
  if (!n) return { ok: !1, left: 0, removed: !0 };
  const r = n.tries + 1;
  await g(t, { ...n, tries: r });
  const s = await e(n);
  return s ? (await g(t, { ...n, tries: 0 }), { ok: !0, lockKey: s }) : r >= y.tries ? (await de(t), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: y.tries - r, removed: !1 };
}
function Re(t, e) {
  return G(t, async (n) => {
    const r = R(e);
    if (!r) return null;
    const s = await _(r, C(n.pin.salt));
    try {
      return await j(s, n.pin);
    } finally {
      s.fill(0), r.fill(0);
    }
  });
}
function Ne(t, e) {
  return G(t, async (n) => {
    if (!n.device || e.length !== 32) return null;
    const r = U(e);
    try {
      return await j(r, n.device);
    } finally {
      r.fill(0);
    }
  });
}
const he = "bitlogin", d = "kv", h = "device-keys", we = 2;
function ge() {
  return new Promise((t, e) => {
    const n = indexedDB.open(he, we);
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
      const e = ge().then(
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
const ke = "bitlogin:page-store", Ee = ["get", "set", "keys", "delete", "getOrCreateDeviceKey", "deleteDeviceKey"], je = (t = typeof navigator > "u" ? "" : navigator.vendor) => /^Apple/u.test(t ?? "");
function Ue(t, e = new W()) {
  let n = !1;
  const r = (s) => n || t.postMessage(s);
  return e.onClosedUnder = () => r({ closed: !0 }), t.onmessage = ({ data: s }) => {
    if (n || !s || typeof s.id != "number" || !Ee.includes(s.op) || !Array.isArray(s.args)) return;
    const { id: o, op: i, args: l } = s;
    e[i](...l).then(
      (c) => r({ id: o, ok: !0, value: c }),
      (c) => r({ id: o, ok: !1, name: c?.name || "Error", message: c?.message || "The browser's store failed." })
    );
  }, () => {
    n || (n = !0, t.close(), e.close());
  };
}
class Be {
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
const ve = "bitlogin:close-worker", S = typeof globalThis.SharedWorkerGlobalScope == "function" && self instanceof globalThis.SharedWorkerGlobalScope, q = S && self.name === Z;
let z = null;
function Ge(t) {
  z = t;
}
const F = (t) => {
  const e = t.data;
  if (!e || typeof e != "object") return !1;
  if (e.t === ke)
    return t.ports[0] && z?.(t.ports[0]), !0;
  if (e.t === Q)
    return le(), !0;
  if (e.t !== ee) return !1;
  const n = t.ports[0];
  return n && ae(n), !0;
};
let f = null;
const $ = [], V = [];
let Y = null;
q ? ce(self, y.idleSec * 1e3) : S && self.addEventListener("connect", (t) => {
  const e = t.ports[0];
  if (e) {
    if (f) {
      e.close();
      return;
    }
    f = e, f.addEventListener("message", (n) => {
      if (n.data === ve) {
        Y?.(), f?.close(), self.close();
        return;
      }
      if (!F(n))
        for (const r of $) r(n);
    }), f.start();
    for (const n of V.splice(0)) f.postMessage(n);
  }
});
function We(t) {
  if (!S) return self.postMessage(t);
  f ? f.postMessage(t) : V.push(t);
}
function qe(t) {
  if (!q) {
    if (!S) return self.addEventListener("message", ((e) => F(e) || t(e)));
    $.push(t);
  }
}
function ze(t) {
  Y = t;
}
export {
  ve as C,
  ee as K,
  Ke as L,
  ke as P,
  Be as W,
  Ue as a,
  Pe as b,
  Q as c,
  ze as d,
  Le as e,
  qe as f,
  Me as g,
  y as h,
  De as i,
  de as j,
  Ce as k,
  S as l,
  _e as m,
  Ae as n,
  Ne as o,
  Re as p,
  Oe as q,
  m as r,
  je as s,
  We as t,
  xe as u,
  Ie as v,
  Ge as w,
  Te as x
};
