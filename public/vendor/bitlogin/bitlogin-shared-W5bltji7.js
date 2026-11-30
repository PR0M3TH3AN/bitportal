import { v as u } from "./bitlogin-shared-DRleEHG1.js";
import { F as S, w as h, aj as k, D as p, ak as v } from "./bitlogin-shared-CaT7YDVQ.js";
const I = !1, g = 27305, w = 37312, b = "nswp-devices-out", E = 30 * 86400, T = "Do this from your phone.", D = 200, y = /^[0-9a-f]{64}$/u, l = (s, t) => {
  const e = s.filter((n) => Array.isArray(n) && n[0] === t);
  return e.length === 1 && typeof e[0][1] == "string" ? e[0][1] : null;
};
function x(s) {
  return {
    kind: g,
    created_at: Math.floor(Date.now() / 1e3),
    tags: [["nswp:device", s.device], ["nswp:origin", s.origin], ["expiration", String(Math.floor(s.expires))], ...s.label ? [["nswp:label", s.label.slice(0, 48)]] : []],
    content: ""
  };
}
function $(s, t) {
  const e = s;
  if (!e || typeof e != "object" || e.kind !== g || !Array.isArray(e.tags)) return { ok: !1, why: "not a device grant" };
  if (!u(e)) return { ok: !1, why: "not signed" };
  if (t.identity && e.pubkey !== t.identity) return { ok: !1, why: "another account's" };
  const n = l(e.tags, "nswp:device"), r = l(e.tags, "nswp:origin"), i = Number(l(e.tags, "expiration"));
  if (!n || !y.test(n) || n !== t.device || n === e.pubkey) return { ok: !1, why: "another device's" };
  const a = r ? S(r) : "", o = h(t.site);
  return !r || !o || !(r === o || a && a === r && k(o, a)) ? { ok: !1, why: "another site's" } : !Number.isSafeInteger(i) || i <= t.now || i - e.created_at > E || e.created_at > t.now + 120 ? { ok: !1, why: "out of date" } : { ok: !0, identity: e.pubkey, origin: r, expires: i };
}
function M(s, t) {
  const e = s;
  return !e || e.kind !== w || e.pubkey !== t || !Array.isArray(e.tags) || l(e.tags, "d") !== b || !u(e) ? [] : e.tags.filter((n) => n[0] === "nswp:device" && typeof n[1] == "string" && y.test(n[1]) && Number.isSafeInteger(Number(n[2]))).map((n) => ({ device: n[1], before: Number(n[2]) }));
}
function V(s, t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of [...s, ...t]) y.test(r.device) && Number.isSafeInteger(r.before) && e.set(r.device, Math.max(e.get(r.device) ?? 0, r.before));
  const n = [...e].sort((r, i) => i[1] - r[1]).slice(0, D);
  return { kind: w, created_at: Math.floor(Date.now() / 1e3), tags: [["d", b], ...n.map(([r, i]) => ["nswp:device", r, String(i)])], content: "" };
}
const C = (s, t, e) => s.some((n) => n.device === t && n.before >= e);
function L(s, t, e, n) {
  const r = s;
  if (!r || r.kind !== g || !Array.isArray(r.tags) || !u(r)) return !1;
  const i = Number(l(r.tags, "expiration"));
  return l(r.tags, "nswp:device") === t && t !== r.pubkey && l(r.tags, "nswp:origin") === e && Number.isSafeInteger(i) && i > n && i - r.created_at <= E;
}
const R = "Do this on BitLogin's own page.", N = 20, _ = ["lud16", "lud06", "nip05"], f = (s) => {
  try {
    const t = JSON.parse(s);
    return t && typeof t == "object" && !Array.isArray(t) ? t : null;
  } catch {
    return null;
  }
};
function F(s, t) {
  const e = f(s), n = f(t);
  if (!e || !n) return null;
  for (const r of _)
    r in n ? e[r] = n[r] : delete e[r];
  return JSON.stringify(e);
}
function G(s, t) {
  const e = f(s), n = f(t);
  return !e || !n ? !1 : _.every((r) => JSON.stringify(e[r]) === JSON.stringify(n[r]));
}
const m = (s) => {
  if (typeof s != "string") return "";
  try {
    const t = new URL(s.trim());
    return t.protocol === "wss:" || t.protocol === "ws:" ? `${t.protocol}//${t.host.toLowerCase()}${t.pathname.replace(/\/+$/u, "")}` : "";
  } catch {
    return "";
  }
}, d = { added: 4, listed: 24 };
function K(s, t) {
  const e = (o) => o.filter((c) => c[0] === "r").map((c) => `${m(c[1]) || String(c[1])} ${c[2] ?? ""}`), n = e(t), r = e(s);
  if (r.length < n.length || n.some((o, c) => r[c] !== o)) return !1;
  const i = r.slice(n.length);
  if (i.length === 0) return !0;
  const a = new Set(n.map((o) => o.split(" ")[0]));
  return i.length <= d.added && n.length < d.listed && r.length <= d.listed && i.every((o) => !!m(o.split(" ")[0]) && !a.has(o.split(" ")[0]));
}
function j(s) {
  const t = [];
  for (const e of s)
    if (!(e[0] === p || e[0] === "k")) {
      if (e[0] !== "e" || typeof e[1] != "string" || !/^[0-9a-f]{64}$/u.test(e[1])) return null;
      t.includes(e[1]) || t.push(e[1]);
    }
  return t.length > 0 && t.length <= N ? t : null;
}
function P(s, t) {
  return s.pubkey !== t.me || v(s.kind) !== "ordinary" || !u(s) ? !1 : s.tags.filter((n) => n[0] === p).map((n) => h(n[1])).some((n) => !!n && (n === t.site || !!t.family && k(n, t.family)));
}
function J(s, t, e, n) {
  const r = [...new Set(s.map((a) => a.kind))].sort((a, o) => a - o), i = typeof t == "string" ? t.replace(/\s+/gu, " ").trim().slice(0, 200) : "";
  return { kind: 5, created_at: Math.floor(n), tags: [...s.map((a) => ["e", a.id]), ...r.map((a) => ["k", String(a)]), [p, e]], content: i };
}
function U(s) {
  const t = s.content.replace(/\s+/gu, " ").trim(), e = [...t].length > 80 ? `${[...t].slice(0, 80).join("")}…` : t;
  return s.kind === 7 ? `A reaction: ${e || "+"}` : e ? `"${e}"` : `A note of kind ${s.kind}, with no words`;
}
export {
  b as D,
  T as F,
  R as V,
  L as a,
  w as b,
  $ as c,
  j as d,
  V as e,
  N as f,
  P as g,
  U as h,
  C as i,
  J as j,
  F as k,
  x as l,
  K as m,
  I as n,
  E as o,
  G as p,
  M as r
};
