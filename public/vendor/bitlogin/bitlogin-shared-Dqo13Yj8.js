import { L as M } from "./bitlogin-shared-PoPVOL8o.js";
import { y as d, z as y, A as k, a1 as C, aA as I, aB as K } from "./bitlogin-shared-BFCcnf05.js";
const X = "nswp:pairq", N = "q1", x = 180, Y = 2e3, Q = /^[0-9a-f]{64}$/u, j = /^[A-Za-z0-9_-]{22}$/u;
function Z(t, e, n) {
  return `${t}/headset/#${N}.${e}.${n}`;
}
function tt(t) {
  if (typeof t != "string" || t.length > 300) return null;
  const e = t.indexOf("/headset/#");
  if (e < 0) return null;
  const n = t.slice(0, e);
  if (!n || d(n) !== n) return null;
  const r = t.slice(e + 10).split(".");
  return r.length !== 3 || r[0] !== N || !Q.test(r[1]) || !j.test(r[2]) ? null : { phoneAt: n, phoneKey: r[1], secret: r[2] };
}
const O = async (t) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))), H = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
async function et(t) {
  return H((await O(`bitlogin-pairq${t}`)).slice(0, 16));
}
async function nt(t, e, n, r, o) {
  const s = await O(`bitlogin-pair-check${t}${e}${n}${r}${o}`);
  return ((s[0] << 24 >>> 0) + (s[1] << 16) + (s[2] << 8) + s[3]) % 1e4;
}
const rt = (t) => String(t).padStart(4, "0");
function ot(t) {
  const e = () => crypto.getRandomValues(new Uint32Array(1))[0] % 1e4, n = /* @__PURE__ */ new Set([t]);
  for (; n.size < 3; ) n.add(e());
  const r = [...n];
  for (let o = r.length - 1; o > 0; o--) {
    const s = crypto.getRandomValues(new Uint32Array(1))[0] % (o + 1);
    [r[o], r[s]] = [r[s], r[o]];
  }
  return r;
}
function st() {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...t)).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const it = 12e4, at = 2e4, ct = 3e4;
class q extends Error {
  constructor() {
    super("That took too long."), this.name = "TookTooLong";
  }
}
function ut(t, e) {
  return new Promise((n, r) => {
    const o = setTimeout(() => r(new q()), e);
    t.then(
      (s) => {
        clearTimeout(o), n(s);
      },
      (s) => {
        clearTimeout(o), r(s);
      }
    );
  });
}
const A = "https://login.bitportal.network", w = "https://bitlogin.network", lt = "bitportal.network", yt = "bitlogin:moved-in:v1", dt = (t) => t === A || y(t), ft = (t, e) => typeof e == "string" && (t === w && e === A || y(t) && y(e) && t !== e), R = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join(""), _ = (t) => typeof t == "string" && /^[0-9a-f]{64}$/u.test(t) ? Uint8Array.from(t.match(/.{2}/gu), (e) => Number.parseInt(e, 16)) : null, $ = (t) => !!t && typeof t == "object" && typeof t.id == "string";
function pt(t) {
  return {
    key: R(t.everydayPrivateKey),
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...t.connectionVaultRoot ? { vaultRoot: R(t.connectionVaultRoot) } : {},
    ...typeof t.vaultEnabled == "boolean" ? { vaultEnabled: t.vaultEnabled } : {},
    ...typeof t.everydayKeyDerived == "boolean" ? { everydayKeyDerived: t.everydayKeyDerived } : {}
  };
}
function gt(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = _(e.key);
  if (!n) return null;
  if (typeof e.accountId != "string" || typeof e.recoveryPublicKey != "string" || !$(e.activeCredentialEvent) || !$(e.activeRecoveryEvent))
    return n.fill(0), null;
  const r = _(e.vaultRoot);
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
const vt = R, bt = _, Et = !0, B = "Signing in a device from your phone is paused while we make it safe. Sign in on the device with the sign-in window instead.";
function ht() {
  throw Object.assign(new Error(B), { code: "paused" });
}
const V = 27304, W = 300, mt = 1200, wt = 120, F = "nswp:pair", D = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function At() {
  const t = crypto.getRandomValues(new Uint8Array(8)), e = Array.from(t, (n) => D[n & 31]).join("");
  return `${e.slice(0, 4)}-${e.slice(4)}`;
}
function T(t) {
  if (typeof t != "string") return "";
  const e = t.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return e.length !== 8 || ![...e].every((n) => D.includes(n)) ? "" : `${e.slice(0, 4)}-${e.slice(4)}`;
}
const St = { memoryKiB: 19 * 1024, iterations: 2 }, Rt = 20, U = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join(""), _t = () => U(crypto.getRandomValues(new Uint8Array(16)));
function Tt(t, e, n) {
  const r = T(t), o = typeof e == "string" && /^[0-9a-f]{32}$/u.test(e) && typeof n == "string" && /^[0-9a-f]{64}$/u.test(n);
  return r && o ? U(M(`bitlogin/pair/v2:hint:${e}:${n}:${r}`)).slice(0, 2) : "";
}
function $t(t) {
  const e = T(t);
  return e ? new TextEncoder().encode(`bitlogin/pair/v2:${e}`) : null;
}
const P = (t, e) => `${t}/pair/#${e}`;
function z(t, e) {
  return t === A ? w : y(t) && e && y(e) && d(e) === e ? e : t;
}
function Pt(t, e, n) {
  const r = z(t, n);
  return r === t ? P(r, e) : `${P(r, e)}@${t}`;
}
const L = (t) => t === w ? [w, A] : [t], kt = (t, e) => typeof e == "string" && d(e) === e && (L(t).includes(e) || y(t) && y(e));
function Ct(t, e) {
  let n = t.replace(/^#/u, "");
  try {
    n = decodeURIComponent(n);
  } catch {
    return { code: "", page: e };
  }
  const r = n.indexOf("@"), o = T(r < 0 ? n : n.slice(0, r)), s = r < 0 ? "" : n.slice(r + 1), a = s !== "" && d(s) === s && (L(e).includes(s) || y(e) && y(s));
  return { code: o, page: a ? s : e };
}
const b = /^[0-9a-f]{64}$/u, m = (t, e) => Array.isArray(t) ? t.find((n) => Array.isArray(n) && n[0] === e && typeof n[1] == "string")?.[1] : void 0;
function It(t, e) {
  const n = t;
  if (!n || n.kind !== V || typeof n.id != "string" || typeof n.pubkey != "string" || !b.test(n.pubkey)) return null;
  const r = m(n.tags, F), o = m(n.tags, "nswp:origin"), s = Number(m(n.tags, "expiration")), a = d(o);
  if (!r || !b.test(r) || !a || a !== o || !Number.isSafeInteger(s) || s <= e || s > e + W + 30) return null;
  let l = "a device", u, E = !1, f = "", p = "", c, h, g;
  try {
    const i = JSON.parse(String(n.content ?? ""));
    typeof i.account == "string" && b.test(i.account) && typeof i.page == "string" && d(i.page) === i.page && (h = i.account, g = i.page), E = i.create === !0, typeof i.salt == "string" && /^[0-9a-f]{32}$/u.test(i.salt) && (f = i.salt), typeof i.hint == "string" && /^[0-9a-f]{2}$/u.test(i.hint) && (p = i.hint);
    const v = i.device;
    typeof v == "string" && v.length > 0 && v.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(v) && (l = v), typeof i.to == "string" && b.test(i.to) && (u = i.to);
    const S = i.wants === void 0 ? null : k(i.wants);
    S && C(a, S) && (c = S);
  } catch {
  }
  return !f || !p ? null : { id: n.id, key: n.pubkey, hash: r, salt: f, hint: p, at: typeof n.created_at == "number" ? n.created_at : 0, site: a, device: l, expires: s, ...u ? { to: u } : {}, ...E && u ? { create: !0 } : {}, ...h && g && !E ? { account: h, page: g } : {}, ...c && u ? { wants: c } : {}, ...c && u && I(a) && [...c.sign, ...c.read].some((i) => K.includes(i)) ? { local: !0 } : {} };
}
function Kt(t, e, n, r) {
  const o = t;
  if (!o || o.kind !== V || typeof o.id != "string" || typeof o.pubkey != "string" || !b.test(o.pubkey)) return null;
  const s = Number(m(o.tags, "expiration"));
  if (!Number.isSafeInteger(s) || s <= r || s > r + x + 30) return null;
  let a;
  try {
    a = JSON.parse(e);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || a.s !== n) return null;
  const l = d(a.site);
  if (!l || l !== a.site) return null;
  const u = typeof a.to == "string" && b.test(a.to) ? a.to : void 0, E = typeof a.account == "string" && b.test(a.account) && typeof a.page == "string" && d(a.page) === a.page, f = E ? a.account : void 0, p = E ? a.page : void 0;
  if (!u && !(f && p === l)) return null;
  const c = a.device, h = typeof c == "string" && c.length > 0 && c.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(c) ? c : "a device", g = u && a.wants !== void 0 ? k(a.wants) : null, i = g && C(l, g) ? g : void 0;
  return {
    id: o.id,
    key: o.pubkey,
    hash: "",
    salt: "",
    hint: "",
    at: typeof o.created_at == "number" ? o.created_at : 0,
    site: l,
    device: h,
    expires: s,
    qr: !0,
    ...u ? { to: u } : {},
    ...f && p ? { account: f, page: p } : {},
    ...i ? { wants: i } : {},
    ...i && I(l) && [...i.sign, ...i.read].some((v) => K.includes(v)) ? { local: !0 } : {}
  };
}
function Nt(t) {
  return /OculusBrowser|Quest/u.test(t) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(t) ? "Pico Browser" : /Wolvic/u.test(t) ? "Wolvic" : /visionOS|Vision Pro/u.test(t) ? "Apple Vision Pro" : "a browser";
}
function Ot(t) {
  const e = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, n = /* @__PURE__ */ new Set([t]);
  for (; n.size < 3; ) n.add(e());
  const r = [...n];
  for (let o = r.length - 1; o > 0; o--) {
    const s = crypto.getRandomValues(new Uint32Array(1))[0] % (o + 1);
    [r[o], r[s]] = [r[s], r[o]];
  }
  return r;
}
const Vt = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  _t as A,
  Tt as B,
  W as C,
  X as D,
  Kt as E,
  Y as F,
  V as G,
  $t as H,
  F as I,
  wt as J,
  mt as K,
  It as L,
  w as M,
  ht as N,
  dt as O,
  Et as P,
  x as Q,
  yt as R,
  at as S,
  q as T,
  bt as U,
  gt as V,
  lt as W,
  pt as X,
  vt as Y,
  A as a,
  ct as b,
  B as c,
  it as d,
  kt as e,
  Nt as f,
  Pt as g,
  L as h,
  Ot as i,
  z as j,
  tt as k,
  St as l,
  ft as m,
  T as n,
  st as o,
  P as p,
  ot as q,
  Ct as r,
  rt as s,
  et as t,
  Z as u,
  nt as v,
  ut as w,
  Vt as x,
  Rt as y,
  At as z
};
