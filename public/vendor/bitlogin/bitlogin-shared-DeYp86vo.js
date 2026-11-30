import { y as h, F as m, G as g, H as S } from "./bitlogin-shared-CaT7YDVQ.js";
const L = !0, b = ["wallet", "files", "buy", "post", "lists"], T = !0, _ = !1, A = 5, B = {
  inside: { label: "Use BitLogin inside VR", line: "Convenient. A world you're in could show you anything, and act on your wallet and files, change your profile and relay list, and delete what you've published, within your limits." },
  out: { label: "Step out to BitLogin each time", line: "Safer. Your wallet and files open on BitLogin's own page." }
};
function F(t, r) {
  return r ? !!m(r) && g(r) : S(t) !== null;
}
const v = "/.well-known/nswp.json";
function W(t = "") {
  let r = null, n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  const a = h(t), s = (o) => {
    try {
      const e = new URL(String(o));
      return a && e.protocol === "http:" && h(e.origin) && !e.username && !e.password || e.protocol === "https:" && !e.port && !e.username && !e.password ? e.origin : "";
    } catch {
      return "";
    }
  }, f = (o) => {
    if (!r || !r.vr || !r.signedIn || !r.site) return !1;
    const e = s(o);
    return !!e && e === s(r.site) && String(o) === `${e}${v}`;
  }, w = (o) => {
    if (!r || !r.vr || !r.signedIn) return !1;
    const e = s(o);
    return f(o) ? !0 : !!e && n.has(e);
  };
  return {
    set(o) {
      r = o, n = new Set([...o?.mints ?? [], ...o?.servers ?? [], ...o?.services ?? []].map(s).filter(Boolean));
      const e = new Set([...o?.mints ?? [], ...o?.services ?? []].map(s).filter(Boolean));
      i = new Set((o?.servers ?? []).map(s).filter((l) => l && !e.has(l)));
    },
    allows: w,
    /** A fetch that asks only what `allows`, and BitLogin's own address (its own files, never a third party). */
    wrap(o) {
      return ((e, l) => {
        const c = typeof e == "string" ? e : e instanceof URL ? e.href : e.url;
        let u = !1;
        try {
          u = !!t && new URL(c, t).origin === t;
        } catch {
          u = !1;
        }
        if (!u && !w(c)) return Promise.reject(new TypeError("That address isn't one of your mints or file servers."));
        if (u) return o(e, l);
        const y = (l?.method ?? (typeof e == "object" && "method" in e ? e.method : "GET")).toUpperCase();
        if (f(c) && !n.has(s(c)))
          return y !== "GET" || l?.body != null ? Promise.reject(new TypeError("That address isn't one of your mints or file servers.")) : o(c, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", redirect: "error" });
        const p = y === "GET" && l?.body == null && i.has(s(c));
        return o(e, p ? l : { ...l, redirect: "error" });
      });
    }
  };
}
const E = ["XMLHttpRequest", "EventSource", "WebSocket", "WebTransport"];
function U(t) {
  for (const r of E) {
    if (!(r in t)) continue;
    const n = function() {
      throw new TypeError(`${r} isn't used by BitLogin's signer.`);
    };
    try {
      Object.defineProperty(t, r, { value: n, writable: !1, configurable: !1 });
    } catch {
      t[r] = n;
    }
  }
  if (t.navigator && typeof t.navigator.sendBeacon == "function")
    try {
      Object.defineProperty(t.navigator, "sendBeacon", { value: () => !1, writable: !1, configurable: !1 });
    } catch {
      t.navigator.sendBeacon = () => !1;
    }
}
function V(t, r) {
  return ((n, i) => {
    const a = typeof n == "string" ? n : n instanceof URL ? n.href : n.url;
    let s = null;
    try {
      s = new URL(a, r);
    } catch {
      s = null;
    }
    return !s || s.protocol === "https:" && s.origin !== r ? Promise.reject(new TypeError("BitLogin's worker reaches no other address over https.")) : t(n, i);
  });
}
const d = { guardMs: 900, expiryMs: 6e4 };
function M() {
  const t = /* @__PURE__ */ new Map();
  return {
    issue(r, n = Date.now()) {
      for (const [a, s] of t) n - s.at > d.expiryMs && t.delete(a);
      const i = Array.from(crypto.getRandomValues(new Uint8Array(12)), (a) => a.toString(16).padStart(2, "0")).join("");
      return t.set(i, { what: r, at: n }), i;
    },
    answer(r, n, i = Date.now()) {
      if (typeof r != "string") return null;
      const a = t.get(r);
      if (!a) return null;
      const s = i - a.at < d.guardMs, f = i - a.at > d.expiryMs;
      return s ? null : (t.delete(r), n === !0 && !f ? a.what : null);
    }
  };
}
export {
  _ as V,
  M as a,
  A as b,
  W as c,
  T as d,
  b as e,
  B as f,
  L as g,
  V as h,
  U as r,
  F as v
};
