import { a as m } from "./bitlogin-shared-PTIqjWaJ.js";
import { aF as A, aJ as b, aI as U, aG as $, aK as L } from "./bitlogin-shared-CsT30SkX.js";
import { a as T } from "./bitlogin-shared-CXbqrlGD.js";
const J = "bitlogin-lock-keeper", H = "bitlogin:lock-keeper-port", V = 5 * 6e4, _ = 2e4, Y = 3 * _, q = 32;
function P(e) {
  return e instanceof Uint8Array && e.length === q ? e.slice() : null;
}
function Z(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.t === "hold") {
    const n = P(t.key);
    return n ? { t: "hold", key: n } : null;
  }
  return t.t === "clear" ? t.why === "off" || t.why === "locked" ? { t: "clear", why: t.why } : null : t.t === "used" || t.t === "ping" ? { t: t.t } : null;
}
function Q(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.t === "key") {
    const n = P(t.key);
    return n ? { t: "key", key: n } : null;
  }
  return t.t === "cleared" && (t.why === "off" || t.why === "locked") ? { t: "cleared", why: t.why } : null;
}
function X(e, t) {
  let n = null, r = 0, s = e();
  const i = /* @__PURE__ */ new Map(), c = () => {
    n?.fill(0), n = null;
  }, k = (o, w) => {
    c();
    for (const a of i.keys()) a !== w && a.post({ t: "cleared", why: o });
  };
  return {
    connect(o) {
      i.set(o, e()), s = e(), n && o.post({ t: "key", key: n.slice() });
    },
    message(o, w) {
      const a = Z(w);
      if (i.set(o, e()), s = e(), !!a)
        if (a.t === "hold") {
          c(), n = a.key, r = e();
          for (const K of i.keys()) K !== o && K.post({ t: "key", key: n.slice() });
        } else a.t === "clear" ? k(a.why, o) : a.t === "used" && (r = e());
    },
    /** Run every few seconds: frames gone silent are let go, and the key with them, or when nothing has used it. */
    sweep() {
      const o = e();
      for (const [w, a] of i) o - a > Y && i.delete(w);
      i.size && (s = o), n && (o - r > t || !i.size && o - s > V) && k("locked");
    },
    holds: () => n !== null,
    frames: () => i.size
  };
}
function ee(e, t) {
  const n = X(() => Date.now(), t);
  e.addEventListener("connect", (r) => {
    const s = r.ports[0];
    if (!s) return;
    const i = { post: (c) => s.postMessage(c) };
    s.addEventListener("message", (c) => n.message(i, c.data)), s.start(), n.connect(i);
  }), setInterval(() => n.sweep(), 5e3);
}
let f = null, u = null, I = null, S = 0;
const h = (e) => f?.postMessage(e), g = () => {
  u?.fill(0), u = null;
};
function te(e) {
  if (f) return e.close();
  f = e, f.addEventListener("message", (t) => {
    const n = Q(t.data);
    if (n) {
      if (n.t === "key") {
        g(), u = n.key;
        return;
      }
      g(), I?.(n.why);
    }
  }), f.start(), h({ t: "ping" }), setInterval(() => h({ t: "ping" }), _);
}
const ue = () => u ? u.slice() : null, pe = () => u !== null;
function de(e) {
  f && (g(), u = e.slice(), h({ t: "hold", key: e.slice() }));
}
function ye(e) {
  g(), h({ t: "clear", why: e });
}
function ke() {
  const e = Date.now();
  !f || e - S < 1e4 || (S = e, h({ t: "used" }));
}
function we(e) {
  I = e;
}
const M = "bitlogin:lock:v1", ne = "bitlogin/lock/device/v1", re = A("bitlogin:lock:device-wrap:v1"), p = {
  pinMin: 6,
  pinMax: 64,
  /** Wrong tries, with the PIN or the device, before the record is removed. */
  tries: 5,
  /** Unused for this long, an unlocked session locks itself. In seconds. */
  idleSec: 900
}, d = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
};
function O(e) {
  if (typeof e != "string") return null;
  const t = e.normalize("NFKC"), n = [...t].length;
  return n >= p.pinMin && n <= p.pinMax ? A(t) : null;
}
async function G(e, t) {
  const n = m(12), r = await crypto.subtle.importKey("raw", d(e), "AES-GCM", !1, ["encrypt"]), s = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d(n) }, r, d(t));
  return { iv: b(n), wrapped: b(new Uint8Array(s)) };
}
async function N(e, t) {
  try {
    const n = await crypto.subtle.importKey("raw", d(e), "AES-GCM", !1, ["decrypt"]), r = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: d(L(t.iv)) }, n, d(L(t.wrapped))));
    return r.length === 32 ? r : null;
  } catch {
    return null;
  }
}
const R = (e) => U($(re, e), ne, 32), C = (e) => !!e && typeof e == "object" && typeof e.iv == "string" && typeof e.wrapped == "string";
async function v(e) {
  let t;
  try {
    t = await e.get(M);
  } catch {
    return null;
  }
  if (!t) return null;
  try {
    return D(JSON.parse(t));
  } catch {
    return null;
  }
}
function D(e) {
  if (!e || typeof e != "object") return null;
  try {
    const t = e;
    return t.v !== 1 || typeof t.tries != "number" || !Number.isInteger(t.tries) || t.tries < 0 || !C(t.pin) || typeof t.pin.salt != "string" || t.device !== void 0 && (!C(t.device) || typeof t.device.credentialId != "string") ? null : { v: 1, tries: t.tries, pin: t.pin, ...t.device ? { device: t.device } : {} };
  } catch {
    return null;
  }
}
const y = (e, t) => e.set(M, JSON.stringify(t));
async function he(e, t) {
  const n = D(t);
  return n ? (await y(e, n), !0) : !1;
}
async function se(e) {
  try {
    await e.delete(M);
  } catch {
  }
}
async function ge(e, t, n) {
  const r = O(t);
  if (!r) throw new Error(`A PIN is ${p.pinMin} to ${p.pinMax} characters.`);
  const s = n ? n.slice() : m(32), i = m(16), c = await T(r, i);
  try {
    const k = n ? await v(e) : null;
    await y(e, { v: 1, tries: 0, pin: { salt: b(i), ...await G(c, s) }, ...k?.device ? { device: k.device } : {} });
  } finally {
    c.fill(0), r.fill(0);
  }
  return s;
}
async function ve(e, t, n, r) {
  const s = await v(e);
  if (!s) throw new Error("The lock is not on.");
  if (r.length !== 32 || !/^[A-Za-z0-9_-]{8,1400}$/u.test(n)) throw new Error("That is not a device unlock.");
  const i = R(r);
  try {
    await y(e, { ...s, device: { credentialId: n, ...await G(i, t) } });
  } finally {
    i.fill(0);
  }
}
async function Ee(e) {
  const t = await v(e);
  t?.device && await y(e, { v: 1, tries: t.tries, pin: t.pin });
}
function ie(e) {
  const t = typeof navigator > "u" ? void 0 : navigator.locks;
  return t ? t.request("bitlogin:lock-open", e) : e();
}
function x(e, t) {
  return ie(() => oe(e, t));
}
async function oe(e, t) {
  const n = await v(e);
  if (!n) return { ok: !1, left: 0, removed: !0 };
  const r = n.tries + 1;
  await y(e, { ...n, tries: r });
  const s = await t(n);
  return s ? (await y(e, { ...n, tries: 0 }), { ok: !0, lockKey: s }) : r >= p.tries ? (await se(e), { ok: !1, left: 0, removed: !0 }) : { ok: !1, left: p.tries - r, removed: !1 };
}
function me(e, t) {
  return x(e, async (n) => {
    const r = O(t);
    if (!r) return null;
    const s = await T(r, L(n.pin.salt));
    try {
      return await N(s, n.pin);
    } finally {
      s.fill(0), r.fill(0);
    }
  });
}
function be(e, t) {
  return x(e, async (n) => {
    if (!n.device || t.length !== 32) return null;
    const r = R(t);
    try {
      return await N(r, n.device);
    } finally {
      r.fill(0);
    }
  });
}
const ae = "bitlogin:close-worker", E = typeof globalThis.SharedWorkerGlobalScope == "function" && self instanceof globalThis.SharedWorkerGlobalScope, B = E && self.name === J, j = (e) => {
  const t = e.data;
  if (!t || typeof t != "object" || t.t !== H) return !1;
  const n = e.ports[0];
  return n && te(n), !0;
};
let l = null;
const W = [], z = [];
let F = null;
B ? ee(self, p.idleSec * 1e3) : E && self.addEventListener("connect", (e) => {
  const t = e.ports[0];
  if (t) {
    if (l) {
      t.close();
      return;
    }
    l = t, l.addEventListener("message", (n) => {
      if (n.data === ae) {
        F?.(), l?.close(), self.close();
        return;
      }
      if (!j(n))
        for (const r of W) r(n);
    }), l.start();
    for (const n of z.splice(0)) l.postMessage(n);
  }
});
function Le(e) {
  if (!E) return self.postMessage(e);
  l ? l.postMessage(e) : z.push(e);
}
function Me(e) {
  if (!B) {
    if (!E) return self.addEventListener("message", ((t) => j(t) || e(t)));
    W.push(e);
  }
}
function Ke(e) {
  F = e;
}
export {
  ae as C,
  H as K,
  J as L,
  pe as a,
  Ke as b,
  p as c,
  ke as d,
  se as e,
  Me as f,
  he as g,
  de as h,
  me as i,
  ye as j,
  ue as k,
  Ee as l,
  ve as m,
  ge as n,
  be as o,
  v as r,
  E as s,
  Le as t,
  we as w
};
