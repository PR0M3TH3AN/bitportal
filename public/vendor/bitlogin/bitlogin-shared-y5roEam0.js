import { a as b } from "./bitlogin-shared-PTIqjWaJ.js";
import { aH as A, aL as L, aK as $, aI as H, aM as K } from "./bitlogin-shared-CjnXlfWT.js";
import { a as P } from "./bitlogin-shared-CXbqrlGD.js";
const ke = "bitlogin-lock-keeper-2", Y = "bitlogin-lock-keeper", we = ["bitlogin-lock-keeper", ".js"].join(""), q = "bitlogin:lock-keeper-gone", J = 900, V = "bitlogin:lock-keeper-port", Z = 5 * 6e4, I = 2e4, Q = 3 * I, X = 32;
function T(e) {
  return e instanceof Uint8Array && e.length === X ? e.slice() : null;
}
function ee(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.t === "hold") {
    const n = T(t.key);
    return n ? { t: "hold", key: n } : null;
  }
  return t.t === "clear" ? t.why === "off" || t.why === "locked" ? { t: "clear", why: t.why } : null : t.t === "used" || t.t === "ping" ? { t: t.t } : null;
}
function te(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.t === "key") {
    const n = T(t.key);
    return n ? { t: "key", key: n } : null;
  }
  return t.t === "cleared" && (t.why === "off" || t.why === "locked") ? { t: "cleared", why: t.why } : null;
}
function ne(e, t) {
  let n = null, r = 0, s = e();
  const o = /* @__PURE__ */ new Map(), c = () => {
    n?.fill(0), n = null;
  }, k = (i, w) => {
    c();
    for (const a of o.keys()) a !== w && a.post({ t: "cleared", why: i });
  };
  return {
    connect(i) {
      o.set(i, e()), s = e(), n && i.post({ t: "key", key: n.slice() });
    },
    message(i, w) {
      const a = ee(w);
      if (o.set(i, e()), s = e(), !!a)
        if (a.t === "hold") {
          c(), n = a.key, r = e();
          for (const C of o.keys()) C !== i && C.post({ t: "key", key: n.slice() });
        } else a.t === "clear" ? k(a.why, i) : a.t === "used" && (r = e());
    },
    /** Run every few seconds: frames gone silent are let go, and the key with them, or when nothing has used it. */
    sweep() {
      const i = e();
      for (const [w, a] of o) i - a > Q && o.delete(w);
      o.size && (s = i), n && (i - r > t || !o.size && i - s > Z) && k("locked");
    },
    holds: () => n !== null,
    frames: () => o.size
  };
}
function re(e, t) {
  const n = ne(() => Date.now(), t);
  e.addEventListener("connect", (r) => {
    const s = r.ports[0];
    if (!s) return;
    const o = { post: (c) => s.postMessage(c) };
    s.addEventListener("message", (c) => n.message(o, c.data)), s.start(), n.connect(o);
  }), setInterval(() => n.sweep(), 5e3);
}
let l = null, u = null, O = null, S = 0, h = null;
const g = (e) => l?.postMessage(e), E = () => {
  u?.fill(0), u = null;
};
function se(e) {
  if (l) return e.close();
  l = e, l.addEventListener("message", (t) => {
    const n = te(t.data);
    if (n) {
      if (n.t === "key") {
        E(), u = n.key;
        return;
      }
      E(), O?.(n.why);
    }
  }), l.start(), g({ t: "ping" }), h = setInterval(() => g({ t: "ping" }), I);
}
function oe() {
  h !== null && clearInterval(h), h = null, l?.close(), l = null, E();
}
const ge = () => u ? u.slice() : null, Ee = () => u !== null;
function he(e) {
  l && (E(), u = e.slice(), g({ t: "hold", key: e.slice() }));
}
function ve(e) {
  E(), g({ t: "clear", why: e });
}
function me() {
  const e = Date.now();
  !l || e - S < 1e4 || (S = e, g({ t: "used" }));
}
function be(e) {
  O = e;
}
const M = "bitlogin:lock:v1", ie = "bitlogin/lock/device/v1", ae = A("bitlogin:lock:device-wrap:v1"), p = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: J
}, d = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
};
function R(e) {
  if (typeof e != "string") return null;
  const t = e.normalize("NFKC"), n = [...t].length;
  return n >= p.pinMin && n <= p.pinMax ? A(t) : null;
}
async function N(e, t) {
  const n = b(12), r = await crypto.subtle.importKey("raw", d(e), "AES-GCM", !1, ["encrypt"]), s = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d(n) }, r, d(t));
  return { iv: L(n), wrapped: L(new Uint8Array(s)) };
}
async function G(e, t) {
  try {
    const n = await crypto.subtle.importKey("raw", d(e), "AES-GCM", !1, ["decrypt"]), r = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: d(K(t.iv)) }, n, d(K(t.wrapped))));
    return r.length === 32 ? r : null;
  } catch {
    return null;
  }
}
const D = (e) => $(H(ae, e), ie, 32), _ = (e) => !!e && typeof e == "object" && typeof e.iv == "string" && typeof e.wrapped == "string";
async function v(e) {
  let t;
  try {
    t = await e.get(M);
  } catch {
    return null;
  }
  if (!t) return null;
  try {
    return j(JSON.parse(t));
  } catch {
    return null;
  }
}
function j(e) {
  if (!e || typeof e != "object") return null;
  try {
    const t = e;
    return t.v !== 1 || typeof t.tries != "number" || !Number.isInteger(t.tries) || t.tries < 0 || !_(t.pin) || typeof t.pin.salt != "string" || t.device !== void 0 && (!_(t.device) || typeof t.device.credentialId != "string") ? null : { v: 1, tries: t.tries, pin: t.pin, ...t.device ? { device: t.device } : {} };
  } catch {
    return null;
  }
}
const y = (e, t) => e.set(M, JSON.stringify(t));
async function Le(e, t) {
  const n = j(t);
  return n ? (await y(e, n), !0) : !1;
}
async function ce(e) {
  try {
    await e.delete(M);
  } catch {
  }
}
async function Ke(e, t, n) {
  const r = R(t);
  if (!r) throw new Error(`A PIN is ${p.pinMin} to ${p.pinMax} characters.`);
  const s = n ? n.slice() : b(32), o = b(16), c = await P(r, o);
  try {
    const k = n ? await v(e) : null;
    await y(e, { v: 1, tries: 0, pin: { salt: L(o), ...await N(c, s) }, ...k?.device ? { device: k.device } : {} });
  } finally {
    c.fill(0), r.fill(0);
  }
  return s;
}
async function Me(e, t, n, r) {
  const s = await v(e);
  if (!s) throw new Error("The lock is not on.");
  if (r.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(n)) throw new Error("That is not a device unlock.");
  const o = D(r);
  try {
    await y(e, { ...s, device: { credentialId: n, ...await N(o, t) } });
  } finally {
    o.fill(0);
  }
}
async function Ce(e) {
  const t = await v(e);
  t?.device && await y(e, { v: 1, tries: t.tries, pin: t.pin });
}
function le(e) {
  const t = typeof navigator > "u" ? void 0 : navigator.locks;
  return t ? t.request("bitlogin:lock-open", e) : e();
}
function x(e, t) {
  return le(() => fe(e, t));
}
async function fe(e, t) {
  const n = await v(e);
  if (!n) return { ok: !1, left: 0, removed: !0 };
  const r = n.tries + 1;
  await y(e, { ...n, tries: r });
  const s = await t(n);
  return s ? (await y(e, { ...n, tries: 0 }), { ok: !0, lockKey: s }) : r >= p.tries ? (await ce(e), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: p.tries - r, removed: !1 };
}
function Se(e, t) {
  return x(e, async (n) => {
    const r = R(t);
    if (!r) return null;
    const s = await P(r, K(n.pin.salt));
    try {
      return await G(s, n.pin);
    } finally {
      s.fill(0), r.fill(0);
    }
  });
}
function _e(e, t) {
  return x(e, async (n) => {
    if (!n.device || t.length !== 32) return null;
    const r = D(t);
    try {
      return await G(r, n.device);
    } finally {
      r.fill(0);
    }
  });
}
const ue = "bitlogin:close-worker", m = typeof globalThis.SharedWorkerGlobalScope == "function" && self instanceof globalThis.SharedWorkerGlobalScope, B = m && self.name === Y, W = (e) => {
  const t = e.data;
  if (!t || typeof t != "object") return !1;
  if (t.t === q)
    return oe(), !0;
  if (t.t !== V) return !1;
  const n = e.ports[0];
  return n && se(n), !0;
};
let f = null;
const z = [], F = [];
let U = null;
B ? re(self, p.idleSec * 1e3) : m && self.addEventListener("connect", (e) => {
  const t = e.ports[0];
  if (t) {
    if (f) {
      t.close();
      return;
    }
    f = t, f.addEventListener("message", (n) => {
      if (n.data === ue) {
        U?.(), f?.close(), self.close();
        return;
      }
      if (!W(n))
        for (const r of z) r(n);
    }), f.start();
    for (const n of F.splice(0)) f.postMessage(n);
  }
});
function Ae(e) {
  if (!m) return self.postMessage(e);
  f ? f.postMessage(e) : F.push(e);
}
function Pe(e) {
  if (!B) {
    if (!m) return self.addEventListener("message", ((t) => W(t) || e(t)));
    z.push(e);
  }
}
function Ie(e) {
  U = e;
}
export {
  ue as C,
  V as K,
  ke as L,
  we as a,
  q as b,
  Ie as c,
  Ee as d,
  p as e,
  Pe as f,
  me as g,
  ce as h,
  Le as i,
  he as j,
  ge as k,
  Se as l,
  ve as m,
  Ce as n,
  _e as o,
  Me as p,
  Ke as q,
  v as r,
  m as s,
  Ae as t,
  be as w
};
