import { V as P, w as R, x as E, W as _, X as b, Y as $ } from "./bitlogin-shared-CsT30SkX.js";
const O = !0, I = "Signing in a headset from your phone is paused while we make it safe. Sign in on the headset with the sign-in window instead.";
function V() {
  throw Object.assign(new Error(I), { code: "paused" });
}
const T = 27304, v = 300, U = 1200, k = 120, C = "nswp:pair", m = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function D() {
  const n = crypto.getRandomValues(new Uint8Array(8)), e = Array.from(n, (t) => m[t & 31]).join("");
  return `${e.slice(0, 4)}-${e.slice(4)}`;
}
function w(n) {
  if (typeof n != "string") return "";
  const e = n.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return e.length !== 8 || ![...e].every((t) => m.includes(t)) ? "" : `${e.slice(0, 4)}-${e.slice(4)}`;
}
const B = { memoryKiB: 19 * 1024, iterations: 2 }, L = 20, S = (n) => Array.from(n, (e) => e.toString(16).padStart(2, "0")).join(""), W = () => S(crypto.getRandomValues(new Uint8Array(16)));
function x(n, e, t) {
  const r = w(n), i = typeof e == "string" && /^[0-9a-f]{32}$/u.test(e) && typeof t == "string" && /^[0-9a-f]{64}$/u.test(t);
  return r && i ? S(P(`bitlogin/pair/v2:hint:${e}:${t}:${r}`)).slice(0, 2) : "";
}
function j(n) {
  const e = w(n);
  return e ? new TextEncoder().encode(`bitlogin/pair/v2:${e}`) : null;
}
const H = (n, e) => `${n}/pair/#${e}`, y = /^[0-9a-f]{64}$/u, h = (n, e) => Array.isArray(n) ? n.find((t) => Array.isArray(t) && t[0] === e && typeof t[1] == "string")?.[1] : void 0;
function K(n, e) {
  const t = n;
  if (!t || t.kind !== T || typeof t.id != "string" || typeof t.pubkey != "string" || !y.test(t.pubkey)) return null;
  const r = h(t.tags, C), i = h(t.tags, "nswp:origin"), o = Number(h(t.tags, "expiration")), u = R(i);
  if (!r || !y.test(r) || !u || u !== i || !Number.isSafeInteger(o) || o <= e || o > e + v + 30) return null;
  let A = "a device", a, f = !1, p = "", d = "", c;
  try {
    const s = JSON.parse(String(t.content ?? ""));
    f = s.create === !0, typeof s.salt == "string" && /^[0-9a-f]{32}$/u.test(s.salt) && (p = s.salt), typeof s.hint == "string" && /^[0-9a-f]{2}$/u.test(s.hint) && (d = s.hint);
    const l = s.device;
    typeof l == "string" && l.length > 0 && l.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(l) && (A = l), typeof s.to == "string" && y.test(s.to) && (a = s.to);
    const g = s.wants === void 0 ? null : E(s.wants);
    g && _(u, g) && (c = g);
  } catch {
  }
  return !p || !d ? null : { id: t.id, key: t.pubkey, hash: r, salt: p, hint: d, at: typeof t.created_at == "number" ? t.created_at : 0, site: u, device: A, expires: o, ...a ? { to: a } : {}, ...f && a ? { create: !0 } : {}, ...c && a && !f ? { wants: c } : {}, ...c && a && !f && b(u) && [...c.sign, ...c.read].some((s) => $.includes(s)) ? { local: !0 } : {} };
}
function G(n) {
  return /OculusBrowser|Quest/u.test(n) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(n) ? "Pico Browser" : /Wolvic/u.test(n) ? "Wolvic" : /visionOS|Vision Pro/u.test(n) ? "Apple Vision Pro" : "a browser";
}
function M(n) {
  const e = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, t = /* @__PURE__ */ new Set([n]);
  for (; t.size < 3; ) t.add(e());
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const o = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [r[i], r[o]] = [r[o], r[i]];
  }
  return r;
}
const Q = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  k as A,
  U as C,
  B as P,
  O as a,
  I as b,
  M as c,
  G as d,
  Q as e,
  L as f,
  W as g,
  x as h,
  v as i,
  T as j,
  j as k,
  C as l,
  D as m,
  w as n,
  V as o,
  H as p,
  K as r
};
