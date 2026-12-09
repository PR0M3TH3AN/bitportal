import { l as P } from "./bitlogin-shared-BZjgydjZ.js";
import { w as R, x as E, Q as _, V as b, W as $ } from "./bitlogin-shared-B1n10T5Y.js";
const V = !0, I = "Signing in a headset from your phone is paused while we make it safe. Sign in on the headset with the sign-in window instead.";
function U() {
  throw Object.assign(new Error(I), { code: "paused" });
}
const T = 27304, v = 300, k = 1200, D = 120, C = "nswp:pair", A = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function B() {
  const n = crypto.getRandomValues(new Uint8Array(8)), e = Array.from(n, (t) => A[t & 31]).join("");
  return `${e.slice(0, 4)}-${e.slice(4)}`;
}
function w(n) {
  if (typeof n != "string") return "";
  const e = n.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return e.length !== 8 || ![...e].every((t) => A.includes(t)) ? "" : `${e.slice(0, 4)}-${e.slice(4)}`;
}
const L = { memoryKiB: 19 * 1024, iterations: 2 }, W = 20, S = (n) => Array.from(n, (e) => e.toString(16).padStart(2, "0")).join(""), x = () => S(crypto.getRandomValues(new Uint8Array(16)));
function j(n, e, t) {
  const s = w(n), i = typeof e == "string" && /^[0-9a-f]{32}$/u.test(e) && typeof t == "string" && /^[0-9a-f]{64}$/u.test(t);
  return s && i ? S(P(`bitlogin/pair/v2:hint:${e}:${t}:${s}`)).slice(0, 2) : "";
}
function H(n) {
  const e = w(n);
  return e ? new TextEncoder().encode(`bitlogin/pair/v2:${e}`) : null;
}
const K = (n, e) => `${n}/pair/#${e}`, y = /^[0-9a-f]{64}$/u, h = (n, e) => Array.isArray(n) ? n.find((t) => Array.isArray(t) && t[0] === e && typeof t[1] == "string")?.[1] : void 0;
function Q(n, e) {
  const t = n;
  if (!t || t.kind !== T || typeof t.id != "string" || typeof t.pubkey != "string" || !y.test(t.pubkey)) return null;
  const s = h(t.tags, C), i = h(t.tags, "nswp:origin"), o = Number(h(t.tags, "expiration")), u = R(i);
  if (!s || !y.test(s) || !u || u !== i || !Number.isSafeInteger(o) || o <= e || o > e + v + 30) return null;
  let m = "a device", a, f = !1, p = "", d = "", c;
  try {
    const r = JSON.parse(String(t.content ?? ""));
    f = r.create === !0, typeof r.salt == "string" && /^[0-9a-f]{32}$/u.test(r.salt) && (p = r.salt), typeof r.hint == "string" && /^[0-9a-f]{2}$/u.test(r.hint) && (d = r.hint);
    const l = r.device;
    typeof l == "string" && l.length > 0 && l.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(l) && (m = l), typeof r.to == "string" && y.test(r.to) && (a = r.to);
    const g = r.wants === void 0 ? null : E(r.wants);
    g && _(u, g) && (c = g);
  } catch {
  }
  return !p || !d ? null : { id: t.id, key: t.pubkey, hash: s, salt: p, hint: d, at: typeof t.created_at == "number" ? t.created_at : 0, site: u, device: m, expires: o, ...a ? { to: a } : {}, ...f && a ? { create: !0 } : {}, ...c && a && !f ? { wants: c } : {}, ...c && a && !f && b(u) && [...c.sign, ...c.read].some((r) => $.includes(r)) ? { local: !0 } : {} };
}
function G(n) {
  return /OculusBrowser|Quest/u.test(n) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(n) ? "Pico Browser" : /Wolvic/u.test(n) ? "Wolvic" : /visionOS|Vision Pro/u.test(n) ? "Apple Vision Pro" : "a browser";
}
function M(n) {
  const e = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, t = /* @__PURE__ */ new Set([n]);
  for (; t.size < 3; ) t.add(e());
  const s = [...t];
  for (let i = s.length - 1; i > 0; i--) {
    const o = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [s[i], s[o]] = [s[o], s[i]];
  }
  return s;
}
const z = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  D as A,
  k as C,
  L as P,
  V as a,
  I as b,
  M as c,
  G as d,
  z as e,
  W as f,
  x as g,
  j as h,
  v as i,
  T as j,
  H as k,
  C as l,
  B as m,
  w as n,
  U as o,
  K as p,
  Q as r
};
