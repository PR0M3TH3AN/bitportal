import { y, F as S, G as E, H as R, K as g, I as v } from "./bitlogin-shared-BekQ06yv.js";
const T = !0, W = ["wallet", "files", "buy", "post", "lists"], V = !0, B = !0, I = 5, L = "It can also find out what you bought elsewhere.", A = {
  inside: { label: "Use BitLogin inside VR", line: `Convenient. A world you're in could show you anything, and act on your wallet, read your files and save to them, change your profile and relay list, and delete what you've published, within your limits.${` ${L}`}` },
  out: { label: "Step out to BitLogin each time", line: "Safer. Your wallet and files open on BitLogin's own page." }
}, F = {
  /** On the Allow screen for an application's set, where its family already has BitLogin inside VR in this browser. */
  allow: (r) => `You chose BitLogin inside VR for these worlds. If you allow this, ${r} has both at once: everything listed here, done without asking you, and your wallet, your files and the rest of BitLogin inside VR, at its own press.`,
  /** On the phone, choosing BitLogin inside VR for a family that has applications BitLogin knows. */
  pairing: (r) => `${r.join(" and ")} ${r.length === 1 ? "is an application" : "are applications"} in these worlds. Where you have allowed ${r.length === 1 ? "it its" : "one its"} own permissions on this headset, or allow them later, ${r.length === 1 ? "it has" : "it then has"} both at once: those, done without asking you, and BitLogin inside VR, at its own press.`
};
function k(r) {
  return r ? [...new Set(Object.keys(g).filter((t) => v(t, r)).map((t) => g[t].name))] : [];
}
function $(r, t) {
  return t ? !!S(t) && E(t) : R(r) !== null;
}
const p = "/.well-known/nswp.json";
function j(r = "") {
  let t = null, s = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
  const i = y(r), n = (o) => {
    try {
      const e = new URL(String(o));
      return i && e.protocol === "http:" && y(e.origin) && !e.username && !e.password || e.protocol === "https:" && !e.port && !e.username && !e.password ? e.origin : "";
    } catch {
      return "";
    }
  }, f = (o) => {
    if (!t || !t.vr || !t.signedIn || !t.site) return !1;
    const e = n(o);
    return !!e && e === n(t.site) && String(o) === `${e}${p}`;
  }, h = (o) => {
    if (!t || !t.vr || !t.signedIn) return !1;
    const e = n(o);
    return f(o) ? !0 : !!e && s.has(e);
  };
  return {
    set(o) {
      t = o, s = new Set([...o?.mints ?? [], ...o?.servers ?? [], ...o?.services ?? []].map(n).filter(Boolean));
      const e = new Set([...o?.mints ?? [], ...o?.services ?? []].map(n).filter(Boolean));
      l = new Set((o?.servers ?? []).map(n).filter((a) => a && !e.has(a)));
    },
    allows: h,
    /**
     * A world's own description file, read for the frame's own code outside VR way too (docs/bag-add.md: what the
     * world says it offers). One door, for one address: `site` is the frame's own word for the world it is in, never
     * a caller's choice of path. A GET with no credentials and nothing of the person in it, never sent on, and not
     * read past 256 KB. Null for anything that isn't that file, or isn't JSON.
     */
    async readWorldFile(o, e) {
      const a = n(e);
      if (!a || a !== e) return null;
      try {
        const c = await o(`${a}${p}`, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", redirect: "error" });
        if (!c.ok) return null;
        const u = await c.text();
        return u.length <= 256 * 1024 ? JSON.parse(u) : null;
      } catch {
        return null;
      }
    },
    /** A fetch that asks only what `allows`, and BitLogin's own address (its own files, never a third party). */
    wrap(o) {
      return ((e, a) => {
        const c = typeof e == "string" ? e : e instanceof URL ? e.href : e.url;
        let u = !1;
        try {
          u = !!r && new URL(c, r).origin === r;
        } catch {
          u = !1;
        }
        if (!u && !h(c)) return Promise.reject(new TypeError("That address isn't one of your mints or file servers."));
        if (u) return o(e, a);
        const w = (a?.method ?? (typeof e == "object" && "method" in e ? e.method : "GET")).toUpperCase();
        if (f(c) && !s.has(n(c)))
          return w !== "GET" || a?.body != null ? Promise.reject(new TypeError("That address isn't one of your mints or file servers.")) : o(c, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", redirect: "error" });
        const m = w === "GET" && a?.body == null && l.has(n(c));
        return o(e, m ? a : { ...a, redirect: "error" });
      });
    }
  };
}
const b = ["XMLHttpRequest", "EventSource", "WebSocket", "WebTransport"];
function H(r) {
  for (const t of b) {
    if (!(t in r)) continue;
    const s = function() {
      throw new TypeError(`${t} isn't used by BitLogin's signer.`);
    };
    try {
      Object.defineProperty(r, t, { value: s, writable: !1, configurable: !1 });
    } catch {
      r[t] = s;
    }
  }
  if (r.navigator && typeof r.navigator.sendBeacon == "function")
    try {
      Object.defineProperty(r.navigator, "sendBeacon", { value: () => !1, writable: !1, configurable: !1 });
    } catch {
      r.navigator.sendBeacon = () => !1;
    }
}
function P(r, t) {
  return ((s, l) => {
    const i = typeof s == "string" ? s : s instanceof URL ? s.href : s.url;
    let n = null;
    try {
      n = new URL(i, t);
    } catch {
      n = null;
    }
    return !n || n.protocol === "https:" && n.origin !== t ? Promise.reject(new TypeError("BitLogin's worker reaches no other address over https.")) : r(s, l);
  });
}
const d = { guardMs: 900, expiryMs: 6e4 };
function U() {
  const r = /* @__PURE__ */ new Map();
  return {
    issue(t, s = Date.now()) {
      for (const [i, n] of r) s - n.at > d.expiryMs && r.delete(i);
      const l = Array.from(crypto.getRandomValues(new Uint8Array(12)), (i) => i.toString(16).padStart(2, "0")).join("");
      return r.set(l, { what: t, at: s }), l;
    },
    answer(t, s, l = Date.now()) {
      if (typeof t != "string") return null;
      const i = r.get(t);
      if (!i) return null;
      const n = l - i.at < d.guardMs, f = l - i.at > d.expiryMs;
      return n ? null : (r.delete(t), s === !0 && !f ? i.what : null);
    }
  };
}
export {
  B as V,
  U as a,
  I as b,
  j as c,
  V as d,
  W as e,
  A as f,
  T as g,
  F as h,
  P as i,
  k,
  H as r,
  $ as v
};
