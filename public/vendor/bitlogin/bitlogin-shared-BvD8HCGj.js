import { w as d, y, aE as M, x as k, ad as C, aF as I, aG as K } from "./bitlogin-shared-CjnXlfWT.js";
const J = "nswp:pairq", O = "q1", x = 180, X = 2e3, Q = /^[0-9a-f]{64}$/u, j = /^[A-Za-z0-9_-]{22}$/u;
function Y(t, e, n) {
  return `${t}/headset/#${O}.${e}.${n}`;
}
function Z(t) {
  if (typeof t != "string" || t.length > 300) return null;
  const e = t.indexOf("/headset/#");
  if (e < 0) return null;
  const n = t.slice(0, e);
  if (!n || d(n) !== n) return null;
  const r = t.slice(e + 10).split(".");
  return r.length !== 3 || r[0] !== O || !Q.test(r[1]) || !j.test(r[2]) ? null : { phoneAt: n, phoneKey: r[1], secret: r[2] };
}
const N = async (t) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))), H = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
async function tt(t) {
  return H((await N(`bitlogin-pairq${t}`)).slice(0, 16));
}
async function et(t, e, n, r, o) {
  const s = await N(`bitlogin-pair-check${t}${e}${n}${r}${o}`);
  return ((s[0] << 24 >>> 0) + (s[1] << 16) + (s[2] << 8) + s[3]) % 1e4;
}
const nt = (t) => String(t).padStart(4, "0");
function rt(t) {
  const e = () => crypto.getRandomValues(new Uint32Array(1))[0] % 1e4, n = /* @__PURE__ */ new Set([t]);
  for (; n.size < 3; ) n.add(e());
  const r = [...n];
  for (let o = r.length - 1; o > 0; o--) {
    const s = crypto.getRandomValues(new Uint32Array(1))[0] % (o + 1);
    [r[o], r[s]] = [r[s], r[o]];
  }
  return r;
}
function ot() {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...t)).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const st = 12e4, at = 3e4;
class q extends Error {
  constructor() {
    super("That took too long."), this.name = "TookTooLong";
  }
}
function it(t, e) {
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
const A = "https://login.bitportal.network", w = "https://bitlogin.network", ct = "bitportal.network", ut = "bitlogin:moved-in:v1", lt = (t) => t === A || y(t), yt = (t, e) => typeof e == "string" && (t === w && e === A || y(t) && y(e) && t !== e), R = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join(""), T = (t) => typeof t == "string" && /^[0-9a-f]{64}$/u.test(t) ? Uint8Array.from(t.match(/.{2}/gu), (e) => Number.parseInt(e, 16)) : null, $ = (t) => !!t && typeof t == "object" && typeof t.id == "string";
function dt(t) {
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
function ft(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = T(e.key);
  if (!n) return null;
  if (typeof e.accountId != "string" || typeof e.recoveryPublicKey != "string" || !$(e.activeCredentialEvent) || !$(e.activeRecoveryEvent))
    return n.fill(0), null;
  const r = T(e.vaultRoot);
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
const pt = R, gt = T, vt = !0, B = "Signing in a headset from your phone is paused while we make it safe. Sign in on the headset with the sign-in window instead.";
function bt() {
  throw Object.assign(new Error(B), { code: "paused" });
}
const V = 27304, F = 300, ht = 1200, Et = 120, W = "nswp:pair", D = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function mt() {
  const t = crypto.getRandomValues(new Uint8Array(8)), e = Array.from(t, (n) => D[n & 31]).join("");
  return `${e.slice(0, 4)}-${e.slice(4)}`;
}
function _(t) {
  if (typeof t != "string") return "";
  const e = t.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return e.length !== 8 || ![...e].every((n) => D.includes(n)) ? "" : `${e.slice(0, 4)}-${e.slice(4)}`;
}
const wt = { memoryKiB: 19 * 1024, iterations: 2 }, At = 20, U = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join(""), St = () => U(crypto.getRandomValues(new Uint8Array(16)));
function Rt(t, e, n) {
  const r = _(t), o = typeof e == "string" && /^[0-9a-f]{32}$/u.test(e) && typeof n == "string" && /^[0-9a-f]{64}$/u.test(n);
  return r && o ? U(M(`bitlogin/pair/v2:hint:${e}:${n}:${r}`)).slice(0, 2) : "";
}
function Tt(t) {
  const e = _(t);
  return e ? new TextEncoder().encode(`bitlogin/pair/v2:${e}`) : null;
}
const P = (t, e) => `${t}/pair/#${e}`;
function G(t, e) {
  return t === A ? w : y(t) && e && y(e) && d(e) === e ? e : t;
}
function _t(t, e, n) {
  const r = G(t, n);
  return r === t ? P(r, e) : `${P(r, e)}@${t}`;
}
const L = (t) => t === w ? [w, A] : [t], $t = (t, e) => typeof e == "string" && d(e) === e && (L(t).includes(e) || y(t) && y(e));
function Pt(t, e) {
  let n = t.replace(/^#/u, "");
  try {
    n = decodeURIComponent(n);
  } catch {
    return { code: "", page: e };
  }
  const r = n.indexOf("@"), o = _(r < 0 ? n : n.slice(0, r)), s = r < 0 ? "" : n.slice(r + 1), i = s !== "" && d(s) === s && (L(e).includes(s) || y(e) && y(s));
  return { code: o, page: i ? s : e };
}
const b = /^[0-9a-f]{64}$/u, m = (t, e) => Array.isArray(t) ? t.find((n) => Array.isArray(n) && n[0] === e && typeof n[1] == "string")?.[1] : void 0;
function kt(t, e) {
  const n = t;
  if (!n || n.kind !== V || typeof n.id != "string" || typeof n.pubkey != "string" || !b.test(n.pubkey)) return null;
  const r = m(n.tags, W), o = m(n.tags, "nswp:origin"), s = Number(m(n.tags, "expiration")), i = d(o);
  if (!r || !b.test(r) || !i || i !== o || !Number.isSafeInteger(s) || s <= e || s > e + F + 30) return null;
  let l = "a device", u, h = !1, f = "", p = "", c, E, g;
  try {
    const a = JSON.parse(String(n.content ?? ""));
    typeof a.account == "string" && b.test(a.account) && typeof a.page == "string" && d(a.page) === a.page && (E = a.account, g = a.page), h = a.create === !0, typeof a.salt == "string" && /^[0-9a-f]{32}$/u.test(a.salt) && (f = a.salt), typeof a.hint == "string" && /^[0-9a-f]{2}$/u.test(a.hint) && (p = a.hint);
    const v = a.device;
    typeof v == "string" && v.length > 0 && v.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(v) && (l = v), typeof a.to == "string" && b.test(a.to) && (u = a.to);
    const S = a.wants === void 0 ? null : k(a.wants);
    S && C(i, S) && (c = S);
  } catch {
  }
  return !f || !p ? null : { id: n.id, key: n.pubkey, hash: r, salt: f, hint: p, at: typeof n.created_at == "number" ? n.created_at : 0, site: i, device: l, expires: s, ...u ? { to: u } : {}, ...h && u ? { create: !0 } : {}, ...E && g && !h ? { account: E, page: g } : {}, ...c && u ? { wants: c } : {}, ...c && u && I(i) && [...c.sign, ...c.read].some((a) => K.includes(a)) ? { local: !0 } : {} };
}
function Ct(t, e, n, r) {
  const o = t;
  if (!o || o.kind !== V || typeof o.id != "string" || typeof o.pubkey != "string" || !b.test(o.pubkey)) return null;
  const s = Number(m(o.tags, "expiration"));
  if (!Number.isSafeInteger(s) || s <= r || s > r + x + 30) return null;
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
  const c = i.device, E = typeof c == "string" && c.length > 0 && c.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(c) ? c : "a device", g = u && i.wants !== void 0 ? k(i.wants) : null, a = g && C(l, g) ? g : void 0;
  return {
    id: o.id,
    key: o.pubkey,
    hash: "",
    salt: "",
    hint: "",
    at: typeof o.created_at == "number" ? o.created_at : 0,
    site: l,
    device: E,
    expires: s,
    qr: !0,
    ...u ? { to: u } : {},
    ...f && p ? { account: f, page: p } : {},
    ...a ? { wants: a } : {},
    ...a && I(l) && [...a.sign, ...a.read].some((v) => K.includes(v)) ? { local: !0 } : {}
  };
}
function It(t) {
  return /OculusBrowser|Quest/u.test(t) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(t) ? "Pico Browser" : /Wolvic/u.test(t) ? "Wolvic" : /visionOS|Vision Pro/u.test(t) ? "Apple Vision Pro" : "a browser";
}
function Kt(t) {
  const e = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, n = /* @__PURE__ */ new Set([t]);
  for (; n.size < 3; ) n.add(e());
  const r = [...n];
  for (let o = r.length - 1; o > 0; o--) {
    const s = crypto.getRandomValues(new Uint32Array(1))[0] % (o + 1);
    [r[o], r[s]] = [r[s], r[o]];
  }
  return r;
}
const Ot = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  Rt as A,
  F as B,
  J as C,
  Ct as D,
  X as E,
  V as F,
  Tt as G,
  W as H,
  Et as I,
  ht as J,
  kt as K,
  bt as L,
  A as M,
  lt as N,
  ut as O,
  wt as P,
  x as Q,
  gt as R,
  st as S,
  q as T,
  ft as U,
  ct as V,
  dt as W,
  pt as X,
  w as a,
  at as b,
  vt as c,
  B as d,
  $t as e,
  It as f,
  _t as g,
  L as h,
  Kt as i,
  G as j,
  Z as k,
  ot as l,
  yt as m,
  _ as n,
  tt as o,
  P as p,
  rt as q,
  Pt as r,
  nt as s,
  Y as t,
  et as u,
  Ot as v,
  it as w,
  At as x,
  mt as y,
  St as z
};
