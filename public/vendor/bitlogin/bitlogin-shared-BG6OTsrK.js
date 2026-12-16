import { w as d, y, aE as L, x as k, ad as C, aF as I, aG as K } from "./bitlogin-shared-CjnXlfWT.js";
const z = "nswp:pairq", O = "q1", M = 180, J = 2e3, Q = /^[0-9a-f]{64}$/u, j = /^[A-Za-z0-9_-]{22}$/u;
function X(t, e, n) {
  return `${t}/headset/#${O}.${e}.${n}`;
}
function Y(t) {
  if (typeof t != "string" || t.length > 300) return null;
  const e = t.indexOf("/headset/#");
  if (e < 0) return null;
  const n = t.slice(0, e);
  if (!n || d(n) !== n) return null;
  const r = t.slice(e + 10).split(".");
  return r.length !== 3 || r[0] !== O || !Q.test(r[1]) || !j.test(r[2]) ? null : { phoneAt: n, phoneKey: r[1], secret: r[2] };
}
const N = async (t) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))), H = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
async function Z(t) {
  return H((await N(`bitlogin-pairq${t}`)).slice(0, 16));
}
async function tt(t, e, n, r, o) {
  const a = await N(`bitlogin-pair-check${t}${e}${n}${r}${o}`);
  return ((a[0] << 24 >>> 0) + (a[1] << 16) + (a[2] << 8) + a[3]) % 1e4;
}
const et = (t) => String(t).padStart(4, "0");
function nt(t) {
  const e = () => crypto.getRandomValues(new Uint32Array(1))[0] % 1e4, n = /* @__PURE__ */ new Set([t]);
  for (; n.size < 3; ) n.add(e());
  const r = [...n];
  for (let o = r.length - 1; o > 0; o--) {
    const a = crypto.getRandomValues(new Uint32Array(1))[0] % (o + 1);
    [r[o], r[a]] = [r[a], r[o]];
  }
  return r;
}
function rt() {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...t)).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const A = "https://login.bitportal.network", m = "https://bitlogin.network", ot = "bitportal.network", st = "bitlogin:moved-in:v1", at = (t) => t === A || y(t), it = (t, e) => typeof e == "string" && (t === m && e === A || y(t) && y(e) && t !== e), S = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join(""), $ = (t) => typeof t == "string" && /^[0-9a-f]{64}$/u.test(t) ? Uint8Array.from(t.match(/.{2}/gu), (e) => Number.parseInt(e, 16)) : null, P = (t) => !!t && typeof t == "object" && typeof t.id == "string";
function ct(t) {
  return {
    key: S(t.everydayPrivateKey),
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...t.connectionVaultRoot ? { vaultRoot: S(t.connectionVaultRoot) } : {},
    ...typeof t.vaultEnabled == "boolean" ? { vaultEnabled: t.vaultEnabled } : {},
    ...typeof t.everydayKeyDerived == "boolean" ? { everydayKeyDerived: t.everydayKeyDerived } : {}
  };
}
function ut(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = $(e.key);
  if (!n) return null;
  if (typeof e.accountId != "string" || typeof e.recoveryPublicKey != "string" || !P(e.activeCredentialEvent) || !P(e.activeRecoveryEvent))
    return n.fill(0), null;
  const r = $(e.vaultRoot);
  return {
    everydayPrivateKey: n,
    accountId: e.accountId,
    recoveryPublicKey: e.recoveryPublicKey,
    activeCredentialEvent: e.activeCredentialEvent,
    activeRecoveryEvent: e.activeRecoveryEvent,
    ...r ? { connectionVaultRoot: r } : {},
    ...typeof e.vaultEnabled == "boolean" ? { vaultEnabled: e.vaultEnabled } : {},
    ...typeof e.everydayKeyDerived == "boolean" ? { everydayKeyDerived: e.everydayKeyDerived } : {}
  };
}
const lt = S, yt = $, dt = !0, q = "Signing in a headset from your phone is paused while we make it safe. Sign in on the headset with the sign-in window instead.";
function ft() {
  throw Object.assign(new Error(q), { code: "paused" });
}
const V = 27304, B = 300, pt = 1200, gt = 120, F = "nswp:pair", D = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function vt() {
  const t = crypto.getRandomValues(new Uint8Array(8)), e = Array.from(t, (n) => D[n & 31]).join("");
  return `${e.slice(0, 4)}-${e.slice(4)}`;
}
function _(t) {
  if (typeof t != "string") return "";
  const e = t.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return e.length !== 8 || ![...e].every((n) => D.includes(n)) ? "" : `${e.slice(0, 4)}-${e.slice(4)}`;
}
const bt = { memoryKiB: 19 * 1024, iterations: 2 }, ht = 20, U = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join(""), Et = () => U(crypto.getRandomValues(new Uint8Array(16)));
function wt(t, e, n) {
  const r = _(t), o = typeof e == "string" && /^[0-9a-f]{32}$/u.test(e) && typeof n == "string" && /^[0-9a-f]{64}$/u.test(n);
  return r && o ? U(L(`bitlogin/pair/v2:hint:${e}:${n}:${r}`)).slice(0, 2) : "";
}
function mt(t) {
  const e = _(t);
  return e ? new TextEncoder().encode(`bitlogin/pair/v2:${e}`) : null;
}
const T = (t, e) => `${t}/pair/#${e}`;
function G(t, e) {
  return t === A ? m : y(t) && e && y(e) && d(e) === e ? e : t;
}
function At(t, e, n) {
  const r = G(t, n);
  return r === t ? T(r, e) : `${T(r, e)}@${t}`;
}
const x = (t) => t === m ? [m, A] : [t], Rt = (t, e) => typeof e == "string" && d(e) === e && (x(t).includes(e) || y(t) && y(e));
function St(t, e) {
  let n = t.replace(/^#/u, "");
  try {
    n = decodeURIComponent(n);
  } catch {
    return { code: "", page: e };
  }
  const r = n.indexOf("@"), o = _(r < 0 ? n : n.slice(0, r)), a = r < 0 ? "" : n.slice(r + 1), i = a !== "" && d(a) === a && (x(e).includes(a) || y(e) && y(a));
  return { code: o, page: i ? a : e };
}
const b = /^[0-9a-f]{64}$/u, w = (t, e) => Array.isArray(t) ? t.find((n) => Array.isArray(n) && n[0] === e && typeof n[1] == "string")?.[1] : void 0;
function $t(t, e) {
  const n = t;
  if (!n || n.kind !== V || typeof n.id != "string" || typeof n.pubkey != "string" || !b.test(n.pubkey)) return null;
  const r = w(n.tags, F), o = w(n.tags, "nswp:origin"), a = Number(w(n.tags, "expiration")), i = d(o);
  if (!r || !b.test(r) || !i || i !== o || !Number.isSafeInteger(a) || a <= e || a > e + B + 30) return null;
  let l = "a device", u, h = !1, f = "", p = "", c, E, g;
  try {
    const s = JSON.parse(String(n.content ?? ""));
    typeof s.account == "string" && b.test(s.account) && typeof s.page == "string" && d(s.page) === s.page && (E = s.account, g = s.page), h = s.create === !0, typeof s.salt == "string" && /^[0-9a-f]{32}$/u.test(s.salt) && (f = s.salt), typeof s.hint == "string" && /^[0-9a-f]{2}$/u.test(s.hint) && (p = s.hint);
    const v = s.device;
    typeof v == "string" && v.length > 0 && v.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(v) && (l = v), typeof s.to == "string" && b.test(s.to) && (u = s.to);
    const R = s.wants === void 0 ? null : k(s.wants);
    R && C(i, R) && (c = R);
  } catch {
  }
  return !f || !p ? null : { id: n.id, key: n.pubkey, hash: r, salt: f, hint: p, at: typeof n.created_at == "number" ? n.created_at : 0, site: i, device: l, expires: a, ...u ? { to: u } : {}, ...h && u ? { create: !0 } : {}, ...E && g && !h ? { account: E, page: g } : {}, ...c && u ? { wants: c } : {}, ...c && u && I(i) && [...c.sign, ...c.read].some((s) => K.includes(s)) ? { local: !0 } : {} };
}
function _t(t, e, n, r) {
  const o = t;
  if (!o || o.kind !== V || typeof o.id != "string" || typeof o.pubkey != "string" || !b.test(o.pubkey)) return null;
  const a = Number(w(o.tags, "expiration"));
  if (!Number.isSafeInteger(a) || a <= r || a > r + M + 30) return null;
  let i;
  try {
    i = JSON.parse(e);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || i.s !== n) return null;
  const l = d(i.site);
  if (!l || l !== i.site) return null;
  const u = typeof i.to == "string" && b.test(i.to) ? i.to : void 0, h = typeof i.account == "string" && b.test(i.account) && typeof i.page == "string" && d(i.page) === i.page, f = h ? i.account : void 0, p = h ? i.page : void 0;
  if (!u && !(f && p === l)) return null;
  const c = i.device, E = typeof c == "string" && c.length > 0 && c.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(c) ? c : "a device", g = u && i.wants !== void 0 ? k(i.wants) : null, s = g && C(l, g) ? g : void 0;
  return {
    id: o.id,
    key: o.pubkey,
    hash: "",
    salt: "",
    hint: "",
    at: typeof o.created_at == "number" ? o.created_at : 0,
    site: l,
    device: E,
    expires: a,
    qr: !0,
    ...u ? { to: u } : {},
    ...f && p ? { account: f, page: p } : {},
    ...s ? { wants: s } : {},
    ...s && I(l) && [...s.sign, ...s.read].some((v) => K.includes(v)) ? { local: !0 } : {}
  };
}
function Pt(t) {
  return /OculusBrowser|Quest/u.test(t) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(t) ? "Pico Browser" : /Wolvic/u.test(t) ? "Wolvic" : /visionOS|Vision Pro/u.test(t) ? "Apple Vision Pro" : "a browser";
}
function Tt(t) {
  const e = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, n = /* @__PURE__ */ new Set([t]);
  for (; n.size < 3; ) n.add(e());
  const r = [...n];
  for (let o = r.length - 1; o > 0; o--) {
    const a = crypto.getRandomValues(new Uint32Array(1))[0] % (o + 1);
    [r[o], r[a]] = [r[a], r[o]];
  }
  return r;
}
const kt = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  z as A,
  _t as B,
  J as C,
  V as D,
  mt as E,
  F,
  gt as G,
  pt as H,
  $t as I,
  ft as J,
  at as K,
  st as L,
  A as M,
  yt as N,
  ut as O,
  bt as P,
  M as Q,
  ot as R,
  ct as S,
  lt as T,
  m as a,
  dt as b,
  q as c,
  Rt as d,
  Pt as e,
  At as f,
  Tt as g,
  x as h,
  G as i,
  Y as j,
  rt as k,
  Z as l,
  it as m,
  _ as n,
  X as o,
  T as p,
  nt as q,
  St as r,
  et as s,
  tt as t,
  kt as u,
  ht as v,
  vt as w,
  Et as x,
  wt as y,
  B as z
};
