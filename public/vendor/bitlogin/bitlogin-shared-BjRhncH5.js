import { K as u, M as a } from "./bitlogin-shared-B-6eWxDF.js";
const l = "bitlogin-panel", s = 1, c = [
  "https://portal.bitblocks.network",
  // BitPortal's new address (the owner, 2026-12-04/05), and its www name.
  "https://bitportal.network",
  "https://www.bitportal.network"
];
function y(n, t, e) {
  const r = u(n);
  return r ? a(t) ? a(r) : c.includes(r) || !!e && (f[r] ?? []).includes(e) : !1;
}
const h = ["https://relay.bitblocks.network"], f = {
  "https://relay.bitblocks.network": ["ask", "files"]
};
function b(n) {
  const t = u(n);
  return !!t && !c.includes(t) && Object.hasOwn(f, t);
}
const w = [...c, ...h];
function g(n) {
  if (!n || typeof n != "object") return null;
  const t = n;
  if (t.bitlogin !== l || t.v !== s) return null;
  if (t.t === "hide") return { t: "hide" };
  if (t.t !== "show") return null;
  const e = d({ ...t, t: "hello" });
  if (!e) return null;
  const { t: r, ...o } = e;
  return { t: "show", ...o };
}
function m(n) {
  return { bitlogin: l, v: s, ...n };
}
function d(n) {
  if (!n || typeof n != "object") return null;
  const t = n;
  if (t.bitlogin !== l || t.v !== s || t.t !== "hello") return null;
  const e = t.mode === void 0 ? t.world === void 0 ? "account" : "ask" : t.mode;
  if (e !== "ask" && e !== "switch" && e !== "account" && e !== "files" && e !== "wallet" && e !== "library" && e !== "secure") return null;
  let r;
  return t.world !== void 0 && (r = u(t.world), !r) || (e === "ask" || e === "switch") && !r ? null : { t: "hello", mode: e, ...r ? { world: r } : {} };
}
function O(n) {
  if (!n || typeof n != "object") return null;
  const t = n;
  if (t.bitlogin !== l || t.v !== s) return null;
  if (t.t === "ready") return { t: "ready" };
  if (t.t === "size" && (t.size === "menu" || t.size === "tall")) {
    const e = typeof t.height == "number" && Number.isFinite(t.height) ? Math.min(4e3, Math.max(120, Math.round(t.height))) : null;
    return { t: "size", size: t.size, ...e ? { height: e } : {} };
  }
  return t.t === "close" ? { t: "close", allowed: t.allowed === !0 } : t.t === "gone" && (t.why === "signed-out" || t.why === "locked") ? { t: "gone", why: t.why } : t.t === "no-storage" && t.opened === !0 ? { t: "no-storage", opened: !0 } : t.t === "busy" && typeof t.busy == "boolean" ? { t: "busy", busy: t.busy } : t.t === "typed" && typeof t.typed == "boolean" ? { t: "typed", typed: t.typed } : null;
}
function k(n) {
  const t = [];
  try {
    const e = n.parent;
    for (let r = 0; r < e.frames.length; r++) {
      const o = e.frames[r];
      if (o !== n) {
        t.push(o);
        for (let i = 0; i < o.frames.length; i++) t.push(o.frames[i]);
      }
    }
  } catch {
  }
  return t;
}
const A = "My account", E = "Open my account";
export {
  A,
  f as P,
  E as a,
  h as b,
  c,
  w as d,
  y as e,
  k as f,
  b as g,
  g as h,
  d as i,
  m as p,
  O as r
};
