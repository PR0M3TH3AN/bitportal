import { y, F as m, G as S, H as v, K as p, I as R } from "./bitlogin-shared-C1J4SFeT.js";
const T = !0, _ = ["wallet", "files", "buy", "post", "lists"], B = !0, V = !1, W = 5, A = {
  inside: { label: "Use BitLogin inside VR", line: "Convenient. A world you're in could show you anything, and act on your wallet, read your files and save to them, change your profile and relay list, and delete what you've published, within your limits." },
  out: { label: "Step out to BitLogin each time", line: "Safer. Your wallet and files open on BitLogin's own page." }
}, F = {
  /** On the Allow screen for an application's set, where its family already has BitLogin inside VR in this browser. */
  allow: (e) => `You chose BitLogin inside VR for these worlds. If you allow this, ${e} has both at once: everything listed here, done without asking you, and your wallet, your files and the rest of BitLogin inside VR, at its own press.`,
  /** On the phone, choosing BitLogin inside VR for a family that has applications BitLogin knows. */
  pairing: (e) => `${e.join(" and ")} ${e.length === 1 ? "is an application" : "are applications"} in these worlds. Where you have allowed ${e.length === 1 ? "it its" : "one its"} own permissions on this headset, or allow them later, ${e.length === 1 ? "it has" : "it then has"} both at once: those, done without asking you, and BitLogin inside VR, at its own press.`
};
function I(e) {
  return e ? [...new Set(Object.keys(p).filter((r) => R(r, e)).map((r) => p[r].name))] : [];
}
function k(e, r) {
  return r ? !!m(r) && S(r) : v(e) !== null;
}
const E = "/.well-known/nswp.json";
function j(e = "") {
  let r = null, n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  const a = y(e), s = (o) => {
    try {
      const t = new URL(String(o));
      return a && t.protocol === "http:" && y(t.origin) && !t.username && !t.password || t.protocol === "https:" && !t.port && !t.username && !t.password ? t.origin : "";
    } catch {
      return "";
    }
  }, u = (o) => {
    if (!r || !r.vr || !r.signedIn || !r.site) return !1;
    const t = s(o);
    return !!t && t === s(r.site) && String(o) === `${t}${E}`;
  }, h = (o) => {
    if (!r || !r.vr || !r.signedIn) return !1;
    const t = s(o);
    return u(o) ? !0 : !!t && n.has(t);
  };
  return {
    set(o) {
      r = o, n = new Set([...o?.mints ?? [], ...o?.servers ?? [], ...o?.services ?? []].map(s).filter(Boolean));
      const t = new Set([...o?.mints ?? [], ...o?.services ?? []].map(s).filter(Boolean));
      i = new Set((o?.servers ?? []).map(s).filter((l) => l && !t.has(l)));
    },
    allows: h,
    /** A fetch that asks only what `allows`, and BitLogin's own address (its own files, never a third party). */
    wrap(o) {
      return ((t, l) => {
        const c = typeof t == "string" ? t : t instanceof URL ? t.href : t.url;
        let f = !1;
        try {
          f = !!e && new URL(c, e).origin === e;
        } catch {
          f = !1;
        }
        if (!f && !h(c)) return Promise.reject(new TypeError("That address isn't one of your mints or file servers."));
        if (f) return o(t, l);
        const w = (l?.method ?? (typeof t == "object" && "method" in t ? t.method : "GET")).toUpperCase();
        if (u(c) && !n.has(s(c)))
          return w !== "GET" || l?.body != null ? Promise.reject(new TypeError("That address isn't one of your mints or file servers.")) : o(c, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", redirect: "error" });
        const g = w === "GET" && l?.body == null && i.has(s(c));
        return o(t, g ? l : { ...l, redirect: "error" });
      });
    }
  };
}
const L = ["XMLHttpRequest", "EventSource", "WebSocket", "WebTransport"];
function U(e) {
  for (const r of L) {
    if (!(r in e)) continue;
    const n = function() {
      throw new TypeError(`${r} isn't used by BitLogin's signer.`);
    };
    try {
      Object.defineProperty(e, r, { value: n, writable: !1, configurable: !1 });
    } catch {
      e[r] = n;
    }
  }
  if (e.navigator && typeof e.navigator.sendBeacon == "function")
    try {
      Object.defineProperty(e.navigator, "sendBeacon", { value: () => !1, writable: !1, configurable: !1 });
    } catch {
      e.navigator.sendBeacon = () => !1;
    }
}
function H(e, r) {
  return ((n, i) => {
    const a = typeof n == "string" ? n : n instanceof URL ? n.href : n.url;
    let s = null;
    try {
      s = new URL(a, r);
    } catch {
      s = null;
    }
    return !s || s.protocol === "https:" && s.origin !== r ? Promise.reject(new TypeError("BitLogin's worker reaches no other address over https.")) : e(n, i);
  });
}
const d = { guardMs: 900, expiryMs: 6e4 };
function M() {
  const e = /* @__PURE__ */ new Map();
  return {
    issue(r, n = Date.now()) {
      for (const [a, s] of e) n - s.at > d.expiryMs && e.delete(a);
      const i = Array.from(crypto.getRandomValues(new Uint8Array(12)), (a) => a.toString(16).padStart(2, "0")).join("");
      return e.set(i, { what: r, at: n }), i;
    },
    answer(r, n, i = Date.now()) {
      if (typeof r != "string") return null;
      const a = e.get(r);
      if (!a) return null;
      const s = i - a.at < d.guardMs, u = i - a.at > d.expiryMs;
      return s ? null : (e.delete(r), n === !0 && !u ? a.what : null);
    }
  };
}
export {
  V,
  M as a,
  W as b,
  j as c,
  B as d,
  _ as e,
  A as f,
  T as g,
  F as h,
  H as i,
  I as k,
  U as r,
  k as v
};
