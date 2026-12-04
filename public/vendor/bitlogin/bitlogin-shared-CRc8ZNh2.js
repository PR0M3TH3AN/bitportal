import { l as w } from "./bitlogin-shared-DlPbKeeD.js";
import { w as S } from "./bitlogin-shared-BekQ06yv.js";
const T = !0, P = "Signing in a headset from your phone is paused while we make it safe. Sign in on the headset with the sign-in window instead.";
function I() {
  throw Object.assign(new Error(P), { code: "paused" });
}
const b = 27304, R = 300, v = 1200, C = 120, _ = "nswp:pair", h = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function O() {
  const n = crypto.getRandomValues(new Uint8Array(8)), e = Array.from(n, (t) => h[t & 31]).join("");
  return `${e.slice(0, 4)}-${e.slice(4)}`;
}
function A(n) {
  if (typeof n != "string") return "";
  const e = n.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return e.length !== 8 || ![...e].every((t) => h.includes(t)) ? "" : `${e.slice(0, 4)}-${e.slice(4)}`;
}
const N = { memoryKiB: 19 * 1024, iterations: 2 }, U = 20, m = (n) => Array.from(n, (e) => e.toString(16).padStart(2, "0")).join(""), k = () => m(crypto.getRandomValues(new Uint8Array(16)));
function V(n, e, t) {
  const r = A(n), s = typeof e == "string" && /^[0-9a-f]{32}$/u.test(e) && typeof t == "string" && /^[0-9a-f]{64}$/u.test(t);
  return r && s ? m(w(`bitlogin/pair/v2:hint:${e}:${t}:${r}`)).slice(0, 2) : "";
}
function B(n) {
  const e = A(n);
  return e ? new TextEncoder().encode(`bitlogin/pair/v2:${e}`) : null;
}
const D = (n, e) => `${n}/pair/#${e}`, p = /^[0-9a-f]{64}$/u, d = (n, e) => Array.isArray(n) ? n.find((t) => Array.isArray(t) && t[0] === e && typeof t[1] == "string")?.[1] : void 0;
function L(n, e) {
  const t = n;
  if (!t || t.kind !== b || typeof t.id != "string" || typeof t.pubkey != "string" || !p.test(t.pubkey)) return null;
  const r = d(t.tags, _), s = d(t.tags, "nswp:origin"), o = Number(d(t.tags, "expiration")), u = S(s);
  if (!r || !p.test(r) || !u || u !== s || !Number.isSafeInteger(o) || o <= e || o > e + R + 30) return null;
  let g = "a device", c, y = !1, l = "", f = "";
  try {
    const i = JSON.parse(String(t.content ?? ""));
    y = i.create === !0, typeof i.salt == "string" && /^[0-9a-f]{32}$/u.test(i.salt) && (l = i.salt), typeof i.hint == "string" && /^[0-9a-f]{2}$/u.test(i.hint) && (f = i.hint);
    const a = i.device;
    typeof a == "string" && a.length > 0 && a.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(a) && (g = a), typeof i.to == "string" && p.test(i.to) && (c = i.to);
  } catch {
  }
  return !l || !f ? null : { id: t.id, key: t.pubkey, hash: r, salt: l, hint: f, at: typeof t.created_at == "number" ? t.created_at : 0, site: u, device: g, expires: o, ...c ? { to: c } : {}, ...y && c ? { create: !0 } : {} };
}
function W(n) {
  return /OculusBrowser|Quest/u.test(n) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(n) ? "Pico Browser" : /Wolvic/u.test(n) ? "Wolvic" : /visionOS|Vision Pro/u.test(n) ? "Apple Vision Pro" : "a browser";
}
function j(n) {
  const e = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, t = /* @__PURE__ */ new Set([n]);
  for (; t.size < 3; ) t.add(e());
  const r = [...t];
  for (let s = r.length - 1; s > 0; s--) {
    const o = crypto.getRandomValues(new Uint32Array(1))[0] % (s + 1);
    [r[s], r[o]] = [r[o], r[s]];
  }
  return r;
}
const x = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  C as A,
  v as C,
  T as P,
  P as a,
  j as b,
  x as c,
  W as d,
  U as e,
  k as f,
  V as g,
  R as h,
  b as i,
  B as j,
  _ as k,
  N as l,
  O as m,
  A as n,
  I as o,
  D as p,
  L as r
};
