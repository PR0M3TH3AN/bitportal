import { y as d, w as h, V as b, x as O, W as I, X as T, Y as v } from "./bitlogin-shared-DnuFy-hy.js";
import { M as m, a as E } from "./bitlogin-shared-Bz8A88VM.js";
const B = !0, C = "Signing in a headset from your phone is paused while we make it safe. Sign in on the headset with the sign-in window instead.";
function M() {
  throw Object.assign(new Error(C), { code: "paused" });
}
const V = 27304, U = 300, W = 1200, j = 120, k = "nswp:pair", _ = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function H() {
  const n = crypto.getRandomValues(new Uint8Array(8)), t = Array.from(n, (e) => _[e & 31]).join("");
  return `${t.slice(0, 4)}-${t.slice(4)}`;
}
function S(n) {
  if (typeof n != "string") return "";
  const t = n.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return t.length !== 8 || ![...t].every((e) => _.includes(e)) ? "" : `${t.slice(0, 4)}-${t.slice(4)}`;
}
const K = { memoryKiB: 19 * 1024, iterations: 2 }, F = 20, $ = (n) => Array.from(n, (t) => t.toString(16).padStart(2, "0")).join(""), G = () => $(crypto.getRandomValues(new Uint8Array(16)));
function Q(n, t, e) {
  const s = S(n), o = typeof t == "string" && /^[0-9a-f]{32}$/u.test(t) && typeof e == "string" && /^[0-9a-f]{64}$/u.test(e);
  return s && o ? $(b(`bitlogin/pair/v2:hint:${t}:${e}:${s}`)).slice(0, 2) : "";
}
function X(n) {
  const t = S(n);
  return t ? new TextEncoder().encode(`bitlogin/pair/v2:${t}`) : null;
}
const R = (n, t) => `${n}/pair/#${t}`;
function N(n, t) {
  return n === E ? m : d(n) && t && d(t) && h(t) === t ? t : n;
}
function z(n, t, e) {
  const s = N(n, e);
  return s === n ? R(s, t) : `${R(s, t)}@${n}`;
}
const L = (n) => n === m ? [m, E] : [n];
function J(n, t) {
  let e = n.replace(/^#/u, "");
  try {
    e = decodeURIComponent(e);
  } catch {
    return { code: "", page: t };
  }
  const s = e.indexOf("@"), o = S(s < 0 ? e : e.slice(0, s)), i = s < 0 ? "" : e.slice(s + 1), a = i !== "" && h(i) === i && (L(t).includes(i) || d(t) && d(i));
  return { code: o, page: a ? i : t };
}
const A = /^[0-9a-f]{64}$/u, w = (n, t) => Array.isArray(n) ? n.find((e) => Array.isArray(e) && e[0] === t && typeof e[1] == "string")?.[1] : void 0;
function Y(n, t) {
  const e = n;
  if (!e || e.kind !== V || typeof e.id != "string" || typeof e.pubkey != "string" || !A.test(e.pubkey)) return null;
  const s = w(e.tags, k), o = w(e.tags, "nswp:origin"), i = Number(w(e.tags, "expiration")), a = h(o);
  if (!s || !A.test(s) || !a || a !== o || !Number.isSafeInteger(i) || i <= t || i > t + U + 30) return null;
  let P = "a device", c, f = !1, p = "", g = "", u;
  try {
    const r = JSON.parse(String(e.content ?? ""));
    f = r.create === !0, typeof r.salt == "string" && /^[0-9a-f]{32}$/u.test(r.salt) && (p = r.salt), typeof r.hint == "string" && /^[0-9a-f]{2}$/u.test(r.hint) && (g = r.hint);
    const l = r.device;
    typeof l == "string" && l.length > 0 && l.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(l) && (P = l), typeof r.to == "string" && A.test(r.to) && (c = r.to);
    const y = r.wants === void 0 ? null : O(r.wants);
    y && I(a, y) && (u = y);
  } catch {
  }
  return !p || !g ? null : { id: e.id, key: e.pubkey, hash: s, salt: p, hint: g, at: typeof e.created_at == "number" ? e.created_at : 0, site: a, device: P, expires: i, ...c ? { to: c } : {}, ...f && c ? { create: !0 } : {}, ...u && c && !f ? { wants: u } : {}, ...u && c && !f && T(a) && [...u.sign, ...u.read].some((r) => v.includes(r)) ? { local: !0 } : {} };
}
function q(n) {
  return /OculusBrowser|Quest/u.test(n) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(n) ? "Pico Browser" : /Wolvic/u.test(n) ? "Wolvic" : /visionOS|Vision Pro/u.test(n) ? "Apple Vision Pro" : "a browser";
}
function Z(n) {
  const t = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, e = /* @__PURE__ */ new Set([n]);
  for (; e.size < 3; ) e.add(t());
  const s = [...e];
  for (let o = s.length - 1; o > 0; o--) {
    const i = crypto.getRandomValues(new Uint32Array(1))[0] % (o + 1);
    [s[o], s[i]] = [s[i], s[o]];
  }
  return s;
}
const tt = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  j as A,
  W as C,
  K as P,
  B as a,
  C as b,
  z as c,
  q as d,
  Z as e,
  N as f,
  tt as g,
  L as h,
  F as i,
  G as j,
  Q as k,
  U as l,
  H as m,
  S as n,
  V as o,
  R as p,
  X as q,
  J as r,
  k as s,
  Y as t,
  M as u
};
