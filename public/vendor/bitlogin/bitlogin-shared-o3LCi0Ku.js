import { z as y, cO as g, ay as S, av as v, a0 as E, ax as R } from "./bitlogin-shared-BFCcnf05.js";
const _ = !0, B = ["wallet", "files", "buy", "post", "lists"], V = !0, W = !0, L = "It can also find out what you bought elsewhere.", I = {
  inside: { label: "Use BitLogin inside VR", line: `Convenient. A world you're in could show you anything, and act on your wallet, read your files and save to them, change your profile and relay list, and delete what you've published, within your limits.${` ${L}`}` },
  out: { label: "Step out to BitLogin each time", line: "Safer. Your wallet and files open on BitLogin's own page." }
}, k = {
  /** On the Allow screen for an application's set, where its family already has BitLogin inside VR in this browser. */
  allow: (r) => `You chose BitLogin inside VR for these worlds. If you allow this, ${r} has both at once: everything listed here, done without asking you, and your wallet, your files and the rest of BitLogin inside VR, at its own press.`,
  /** On the phone, choosing BitLogin inside VR for a family that has applications BitLogin knows. */
  pairing: (r) => `${r.join(" and ")} ${r.length === 1 ? "is an application" : "are applications"} in these worlds. Where you have allowed ${r.length === 1 ? "it its" : "one its"} own permissions on this device, or allow them later, ${r.length === 1 ? "it has" : "it then has"} both at once: those, done without asking you, and BitLogin inside VR, at its own press.`
};
function F(r) {
  return r ? [...new Set(Object.keys(g).filter((e) => S(e, r)).map((e) => g[e].name))] : [];
}
function $(r, e) {
  return e ? !!v(e) && E(e) : R(r) !== null;
}
const p = "/.well-known/nswp.json";
function A(r = "") {
  let e = null, a = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  const l = y(r), s = (o) => {
    try {
      const t = new URL(String(o));
      return l && t.protocol === "http:" && y(t.origin) && !t.username && !t.password || t.protocol === "https:" && !t.port && !t.username && !t.password ? t.origin : "";
    } catch {
      return "";
    }
  }, c = (o) => {
    if (!e || !e.vr || !e.signedIn || !e.site) return !1;
    const t = s(o);
    return !!t && t === s(e.site) && String(o) === `${t}${p}`;
  }, h = (o) => {
    if (!e || !e.vr || !e.signedIn) return !1;
    const t = s(o);
    return c(o) ? !0 : !!t && a.has(t);
  };
  return {
    set(o) {
      e = o, a = new Set([...o?.mints ?? [], ...o?.servers ?? [], ...o?.services ?? []].map(s).filter(Boolean));
      const t = new Set([...o?.mints ?? [], ...o?.services ?? []].map(s).filter(Boolean));
      n = new Set((o?.servers ?? []).map(s).filter((i) => i && !t.has(i)));
    },
    allows: h,
    /**
     * A world's own description file, read for the frame's own code outside VR way too (docs/bag-add.md: what the
     * world says it offers). One door, for one address: `site` is the frame's own word for the world it is in, never
     * a caller's choice of path. A GET with no credentials and nothing of the person in it, never sent on, and not
     * read past 256 KB. Null for anything that isn't that file, or isn't JSON.
     */
    async readWorldFile(o, t) {
      const i = s(t);
      if (!i || i !== t) return null;
      try {
        const u = await o(`${i}${p}`, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", redirect: "error" });
        if (!u.ok) return null;
        const f = await u.text();
        return f.length <= 256 * 1024 ? JSON.parse(f) : null;
      } catch {
        return null;
      }
    },
    /** A fetch that asks only what `allows`, and BitLogin's own address (its own files, never a third party). */
    wrap(o) {
      return ((t, i) => {
        const u = typeof t == "string" ? t : t instanceof URL ? t.href : t.url;
        let f = !1;
        try {
          f = !!r && new URL(u, r).origin === r;
        } catch {
          f = !1;
        }
        if (!f && !h(u)) return Promise.reject(new TypeError("That address isn't one of your mints or file servers."));
        if (f) return o(t, i);
        const w = (i?.method ?? (typeof t == "object" && "method" in t ? t.method : "GET")).toUpperCase();
        if (c(u) && !a.has(s(u)))
          return w !== "GET" || i?.body != null ? Promise.reject(new TypeError("That address isn't one of your mints or file servers.")) : o(u, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", redirect: "error" });
        const m = w === "GET" && i?.body == null && n.has(s(u));
        return o(t, m ? i : { ...i, redirect: "error" });
      });
    }
  };
}
const b = ["XMLHttpRequest", "EventSource", "WebSocket", "WebTransport"];
function j(r) {
  for (const e of b) {
    if (!(e in r)) continue;
    const a = function() {
      throw new TypeError(`${e} isn't used by BitLogin's signer.`);
    };
    try {
      Object.defineProperty(r, e, { value: a, writable: !1, configurable: !1 });
    } catch {
      r[e] = a;
    }
  }
  if (r.navigator && typeof r.navigator.sendBeacon == "function")
    try {
      Object.defineProperty(r.navigator, "sendBeacon", { value: () => !1, writable: !1, configurable: !1 });
    } catch {
      r.navigator.sendBeacon = () => !1;
    }
}
function P(r, e, a = []) {
  return ((n, l) => {
    const s = typeof n == "string" ? n : n instanceof URL ? n.href : n.url;
    let c = null;
    try {
      c = new URL(s, e);
    } catch {
      c = null;
    }
    return !c || c.protocol === "https:" && c.origin !== e && !a.includes(c.origin) ? Promise.reject(new TypeError("BitLogin's worker reaches no other address over https.")) : r(n, l);
  });
}
const d = { guardMs: 900, expiryMs: 6e4 };
function U() {
  const r = /* @__PURE__ */ new Map();
  return {
    issue(e, a = Date.now()) {
      for (const [l, s] of r) a - s.at > d.expiryMs && r.delete(l);
      const n = Array.from(crypto.getRandomValues(new Uint8Array(12)), (l) => l.toString(16).padStart(2, "0")).join("");
      return r.set(n, { what: e, at: a }), n;
    },
    /** Take a confirm down unanswered: nothing is done for it. */
    forget(e) {
      r.delete(e);
    },
    /** Whether this confirm is one this gate put and has not yet been answered. */
    has(e) {
      return typeof e == "string" && r.has(e);
    },
    answer(e, a, n = Date.now()) {
      if (typeof e != "string") return null;
      const l = r.get(e);
      if (!l) return null;
      const s = n - l.at < d.guardMs, c = n - l.at > d.expiryMs;
      return s ? null : (r.delete(e), a === !0 && !c ? l.what : null);
    }
  };
}
export {
  W as V,
  U as a,
  V as b,
  A as c,
  B as d,
  I as e,
  _ as f,
  k as g,
  P as h,
  F as k,
  j as r,
  $ as v
};
