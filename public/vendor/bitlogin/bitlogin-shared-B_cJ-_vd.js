import { v as f } from "./bitlogin-shared-PoPVOL8o.js";
import { av as v, y as b, ay as h, I as d, cA as N } from "./bitlogin-shared-BFCcnf05.js";
const T = !1, y = 27305, k = 37312, S = "nswp-devices-out", w = 30 * 86400, x = "Do this from your phone.", O = 200, g = /^[0-9a-f]{64}$/u, u = (n, e) => {
  const t = n.filter((s) => Array.isArray(s) && s[0] === e);
  return t.length === 1 && typeof t[0][1] == "string" ? t[0][1] : null;
};
function $(n) {
  return {
    kind: y,
    created_at: Math.floor(Date.now() / 1e3),
    tags: [["nswp:device", n.device], ["nswp:origin", n.origin], ["expiration", String(Math.floor(n.expires))], ...n.label ? [["nswp:label", n.label.slice(0, 48)]] : []],
    content: ""
  };
}
function C(n, e) {
  const t = n;
  if (!t || typeof t != "object" || t.kind !== y || !Array.isArray(t.tags)) return { ok: !1, why: "not a device grant" };
  if (!f(t)) return { ok: !1, why: "not signed" };
  if (e.identity && t.pubkey !== e.identity) return { ok: !1, why: "another account's" };
  const s = u(t.tags, "nswp:device"), r = u(t.tags, "nswp:origin"), i = Number(u(t.tags, "expiration"));
  if (!s || !g.test(s) || s !== e.device || s === t.pubkey) return { ok: !1, why: "another device's" };
  const a = r ? v(r) : "", o = b(e.site);
  return !r || !o || !(r === o || a && a === r && h(o, a)) ? { ok: !1, why: "another site's" } : !Number.isSafeInteger(i) || i <= e.now || i - t.created_at > w || t.created_at > e.now + 120 ? { ok: !1, why: "out of date" } : { ok: !0, identity: t.pubkey, origin: r, expires: i };
}
function L(n, e) {
  const t = n;
  return !t || t.kind !== k || t.pubkey !== e || !Array.isArray(t.tags) || u(t.tags, "d") !== S || !f(t) ? [] : t.tags.filter((s) => s[0] === "nswp:device" && typeof s[1] == "string" && g.test(s[1]) && Number.isSafeInteger(Number(s[2]))).map((s) => ({ device: s[1], before: Number(s[2]) }));
}
function M(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of [...n, ...e]) g.test(r.device) && Number.isSafeInteger(r.before) && t.set(r.device, Math.max(t.get(r.device) ?? 0, r.before));
  const s = [...t].sort((r, i) => i[1] - r[1]).slice(0, O);
  return { kind: k, created_at: Math.floor(Date.now() / 1e3), tags: [["d", S], ...s.map(([r, i]) => ["nswp:device", r, String(i)])], content: "" };
}
const V = (n, e, t) => n.some((s) => s.device === e && s.before >= t);
function P(n, e, t, s) {
  const r = n;
  if (!r || r.kind !== y || !Array.isArray(r.tags) || !f(r)) return !1;
  const i = Number(u(r.tags, "expiration"));
  return u(r.tags, "nswp:device") === e && e !== r.pubkey && u(r.tags, "nswp:origin") === t && Number.isSafeInteger(i) && i > s && i - r.created_at <= w;
}
const R = "Do this on BitLogin's own page.", A = 20, E = ["lud16", "lud06", "nip05"], l = (n) => {
  try {
    const e = JSON.parse(n);
    return e && typeof e == "object" && !Array.isArray(e) ? e : null;
  } catch {
    return null;
  }
};
function G(n, e) {
  const t = l(n), s = l(e);
  if (!t || !s) return null;
  for (const r of E)
    r in s ? t[r] = s[r] : delete t[r];
  return JSON.stringify(t);
}
function K(n, e) {
  const t = l(n), s = l(e);
  return !t || !s ? !1 : E.every((r) => JSON.stringify(t[r]) === JSON.stringify(s[r]));
}
const m = (n) => {
  if (typeof n != "string") return "";
  try {
    const e = new URL(n.trim());
    return e.protocol === "wss:" || e.protocol === "ws:" ? `${e.protocol}//${e.host.toLowerCase()}${e.pathname.replace(/\/+$/u, "")}` : "";
  } catch {
    return "";
  }
}, p = { added: 4, listed: 24 };
function F(n, e) {
  const t = (o) => o.filter((c) => c[0] === "r").map((c) => `${m(c[1]) || String(c[1])} ${c[2] ?? ""}`), s = t(e), r = t(n);
  if (r.length < s.length || s.some((o, c) => r[c] !== o)) return !1;
  const i = r.slice(s.length);
  if (i.length === 0) return !0;
  const a = new Set(s.map((o) => o.split(" ")[0]));
  return i.length <= p.added && s.length < p.listed && r.length <= p.listed && i.every((o) => !!m(o.split(" ")[0]) && !a.has(o.split(" ")[0]));
}
function J(n) {
  const e = [];
  for (const t of n)
    if (!(t[0] === d || t[0] === "k")) {
      if (t[0] !== "e" || typeof t[1] != "string" || !/^[0-9a-f]{64}$/u.test(t[1])) return null;
      e.includes(t[1]) || e.push(t[1]);
    }
  return e.length > 0 && e.length <= A ? e : null;
}
function j(n, e) {
  return n.pubkey !== e.me || N(n.kind) !== "ordinary" || !f(n) ? !1 : n.tags.filter((s) => s[0] === d).map((s) => b(s[1])).some((s) => !!s && (s === e.site || !!e.family && h(s, e.family)));
}
function U(n, e, t, s) {
  const r = [...new Set(n.map((a) => a.kind))].sort((a, o) => a - o), i = typeof e == "string" ? e.replace(/\s+/gu, " ").trim().slice(0, 200) : "";
  return { kind: 5, created_at: Math.floor(s), tags: [...n.map((a) => ["e", a.id]), ...r.map((a) => ["k", String(a)]), [d, t]], content: i };
}
function H(n) {
  const e = n.content.replace(/\s+/gu, " ").trim(), t = [...e].length > 80 ? `${[...e].slice(0, 80).join("")}…` : e;
  return n.kind === 7 ? `A reaction: ${t || "+"}` : t ? `"${t}"` : `A note of kind ${n.kind}, with no words`;
}
const _ = "bitlogin:session-public:v1";
function Y(n) {
  if (!n) return null;
  try {
    const e = JSON.parse(n);
    return typeof e.pubkey != "string" || typeof e.npub != "string" ? null : {
      pubkey: e.pubkey,
      npub: e.npub,
      ...typeof e.name == "string" && e.name ? { name: e.name } : {}
    };
  } catch {
    return null;
  }
}
const B = "bitlogin-signer:v1";
async function X(n, e) {
  try {
    const t = {
      pubkey: e.pubkey,
      npub: e.npub,
      ...e.name ? { name: e.name } : {}
    };
    await n.set(_, JSON.stringify(t));
  } catch {
  }
}
async function q(n) {
  try {
    await n.delete(_);
  } catch {
  }
}
export {
  S as D,
  x as F,
  _ as P,
  B as S,
  R as V,
  P as a,
  k as b,
  C as c,
  J as d,
  M as e,
  q as f,
  A as g,
  j as h,
  V as i,
  H as j,
  G as k,
  U as l,
  $ as m,
  K as n,
  F as o,
  Y as p,
  T as q,
  L as r,
  X as s,
  w as t
};
