import { K as g, M as v, bJ as Y, O as V, af as U, aV as M, aW as W, aI as L } from "./bitlogin-shared-B1eUgpPU.js";
const ue = "nswp:pairq", H = "q1", X = 180, ye = 2e3, Z = /^[0-9a-f]{64}$/u, ee = /^[A-Za-z0-9_-]{22}$/u;
function le(e, t, n) {
  return `${e}/headset/#${H}.${t}.${n}`;
}
function de(e) {
  if (typeof e != "string" || e.length > 300) return null;
  const t = e.indexOf("/headset/#");
  if (t < 0) return null;
  const n = e.slice(0, t);
  if (!n || g(n) !== n) return null;
  const r = e.slice(t + 10).split(".");
  return r.length !== 3 || r[0] !== H || !Z.test(r[1]) || !ee.test(r[2]) ? null : { phoneAt: n, phoneKey: r[1], secret: r[2] };
}
const j = async (e) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))), te = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function fe(e) {
  return te((await j(`bitlogin-pairq${e}`)).slice(0, 16));
}
async function pe(e, t, n, r, a) {
  const o = await j(`bitlogin-pair-check${e}${t}${n}${r}${a}`);
  return ((o[0] << 24 >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3]) % 1e4;
}
const ve = (e) => String(e).padStart(4, "0");
function ge(e) {
  const t = () => crypto.getRandomValues(new Uint32Array(1))[0] % 1e4, n = /* @__PURE__ */ new Set([e]);
  for (; n.size < 3; ) n.add(t());
  const r = [...n];
  for (let a = r.length - 1; a > 0; a--) {
    const o = crypto.getRandomValues(new Uint32Array(1))[0] % (a + 1);
    [r[a], r[o]] = [r[o], r[a]];
  }
  return r;
}
function be() {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...e)).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const Ee = 12e4, we = 2e4, me = 3e4;
class ne extends Error {
  constructor() {
    super("That took too long."), this.name = "TookTooLong";
  }
}
function Se(e, t) {
  return new Promise((n, r) => {
    const a = setTimeout(() => r(new ne()), t);
    e.then(
      (o) => {
        clearTimeout(a), n(o);
      },
      (o) => {
        clearTimeout(a), r(o);
      }
    );
  });
}
const S = "bitlogin:session:v1", O = "bitlogin:session-device-key:v1";
function N(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.phrase != "string" || !/^[a-z]{3,8}(?: [a-z]{3,8}){11}$/u.test(t.phrase)) return null;
  const n = typeof t.loginName == "string" && t.loginName.length <= 64 ? t.loginName : "";
  return { phrase: t.phrase, ...n ? { loginName: n } : {}, ...t.passkey === !0 ? { passkey: !0 } : {}, ...t.imported === !0 ? { imported: !0 } : {} };
}
function B(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function J(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", m(e), "AES-GCM", !1, [t]);
}
async function he(e, t = S) {
  try {
    const n = await e.get(t);
    if (!n) return "none";
    const r = JSON.parse(n);
    return B(r) ? "locked" : Q(r) ? "open" : "none";
  } catch {
    return "none";
  }
}
function A(e) {
  let t = "";
  for (const n of e) t += String.fromCharCode(n);
  return btoa(t);
}
function R(e) {
  const t = atob(e);
  return Uint8Array.from(t, (n) => n.charCodeAt(0));
}
function m(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function Q(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Ae(e, t, n, r = S) {
  const a = {
    everydayPrivateKeyHex: Array.from(t.everydayPrivateKey, (o) => o.toString(16).padStart(2, "0")).join(""),
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...t.connectionVaultRoot ? {
      connectionVaultRootHex: Array.from(
        t.connectionVaultRoot,
        (o) => o.toString(16).padStart(2, "0")
      ).join("")
    } : {},
    ...t.vaultEnabled !== void 0 ? { vaultEnabled: t.vaultEnabled } : {},
    ...t.everydayKeyDerived !== void 0 ? { everydayKeyDerived: t.everydayKeyDerived } : {},
    ...t.madeAt ? { madeAt: t.madeAt } : {},
    ...t.unsavedWords ? { unsavedWords: t.unsavedWords } : {}
  };
  try {
    if (typeof e.getOrCreateDeviceKey != "function") {
      await e.delete(r);
      return;
    }
    const o = await e.getOrCreateDeviceKey(O), s = crypto.getRandomValues(new Uint8Array(12)), y = new TextEncoder().encode(JSON.stringify(a)), i = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, o, y), u = {
      v: 2,
      iv: A(s),
      ciphertext: A(new Uint8Array(i))
    };
    if (!n) {
      await e.set(r, JSON.stringify(u));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), f = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await J(n, "encrypt"), new TextEncoder().encode(JSON.stringify(u))), l = { v: 3, iv: A(d), ciphertext: A(new Uint8Array(f)) };
    await e.set(r, JSON.stringify(l));
  } catch {
    n && await e.delete(r).catch(() => {
    });
  }
}
async function Re(e, t, n = S, r) {
  let a;
  try {
    a = await e.get(n);
  } catch (o) {
    return r?.($(o)), null;
  }
  if (!a) return null;
  try {
    let o = JSON.parse(a);
    if (B(o)) {
      if (!t) return null;
      const u = await crypto.subtle.decrypt({ name: "AES-GCM", iv: m(R(o.iv)) }, await J(t, "decrypt"), m(R(o.ciphertext)));
      o = JSON.parse(new TextDecoder().decode(u));
    }
    if (!Q(o) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(n), null;
    const s = await e.getOrCreateDeviceKey(O), y = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: m(R(o.iv)) },
      s,
      m(R(o.ciphertext))
    ), i = JSON.parse(new TextDecoder().decode(y));
    return typeof i.everydayPrivateKeyHex != "string" || typeof i.accountId != "string" || typeof i.recoveryPublicKey != "string" || !i.activeCredentialEvent || !i.activeRecoveryEvent ? null : {
      everydayPrivateKey: Uint8Array.from(
        i.everydayPrivateKeyHex.match(/.{1,2}/g) || [],
        (u) => Number.parseInt(u, 16)
      ),
      accountId: i.accountId,
      recoveryPublicKey: i.recoveryPublicKey,
      activeCredentialEvent: i.activeCredentialEvent,
      activeRecoveryEvent: i.activeRecoveryEvent,
      ...typeof i.connectionVaultRootHex == "string" ? {
        connectionVaultRoot: Uint8Array.from(
          i.connectionVaultRootHex.match(/.{1,2}/g) || [],
          (u) => Number.parseInt(u, 16)
        )
      } : {},
      ...typeof i.vaultEnabled == "boolean" ? { vaultEnabled: i.vaultEnabled } : {},
      ...typeof i.everydayKeyDerived == "boolean" ? { everydayKeyDerived: i.everydayKeyDerived } : {},
      ...typeof i.madeAt == "number" ? { madeAt: i.madeAt } : {},
      ...N(i.unsavedWords) ? { unsavedWords: N(i.unsavedWords) } : {}
    };
  } catch (o) {
    return r?.($(o)), null;
  }
}
function $(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const re = "bitlogin:kept-session:v1:", Ce = (e) => re + e;
async function Ke(e, t = S) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function _e(e) {
  try {
    await e.delete(S), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(O);
  } catch {
  }
}
const _ = "https://login.bitportal.network", K = "https://bitlogin.network", Pe = "bitportal.network", Ne = "bitlogin:moved-in:v1", Te = (e) => e === _ || v(e), ke = (e, t) => typeof t == "string" && (e === K && t === _ || v(e) && v(t) && e !== t), T = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), k = (e) => typeof e == "string" && /^[0-9a-f]{64}$/u.test(e) ? Uint8Array.from(e.match(/.{2}/gu), (t) => Number.parseInt(t, 16)) : null, x = (e) => !!e && typeof e == "object" && typeof e.id == "string";
function Oe(e) {
  return {
    key: T(e.everydayPrivateKey),
    accountId: e.accountId,
    recoveryPublicKey: e.recoveryPublicKey,
    activeCredentialEvent: e.activeCredentialEvent,
    activeRecoveryEvent: e.activeRecoveryEvent,
    ...e.connectionVaultRoot ? { vaultRoot: T(e.connectionVaultRoot) } : {},
    ...typeof e.vaultEnabled == "boolean" ? { vaultEnabled: e.vaultEnabled } : {},
    ...typeof e.everydayKeyDerived == "boolean" ? { everydayKeyDerived: e.everydayKeyDerived } : {},
    ...e.unsavedWords ? { unsavedWords: e.unsavedWords } : {}
  };
}
function Ie(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = k(t.key);
  if (!n) return null;
  if (typeof t.accountId != "string" || typeof t.recoveryPublicKey != "string" || !x(t.activeCredentialEvent) || !x(t.activeRecoveryEvent))
    return n.fill(0), null;
  const r = k(t.vaultRoot), a = N(t.unsavedWords);
  return {
    everydayPrivateKey: n,
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...r ? { connectionVaultRoot: r } : {},
    ...typeof t.vaultEnabled == "boolean" ? { vaultEnabled: t.vaultEnabled } : {},
    ...typeof t.everydayKeyDerived == "boolean" ? { everydayKeyDerived: t.everydayKeyDerived } : {},
    ...a ? { unsavedWords: a } : {}
  };
}
const $e = T, xe = k, De = !0, oe = "Signing in a device from your phone is paused while we make it safe. Sign in on the device with the sign-in window instead.";
function Ve() {
  throw Object.assign(new Error(oe), { code: "paused" });
}
const G = 27304, ae = 300, Ue = 1200, Me = 120, ie = "nswp:pair", q = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function We() {
  const e = crypto.getRandomValues(new Uint8Array(8)), t = Array.from(e, (n) => q[n & 31]).join("");
  return `${t.slice(0, 4)}-${t.slice(4)}`;
}
function I(e) {
  if (typeof e != "string") return "";
  const t = e.toUpperCase().replace(/[\s-]/gu, "").replace(/O/gu, "0").replace(/[IL]/gu, "1");
  return t.length !== 8 || ![...t].every((n) => q.includes(n)) ? "" : `${t.slice(0, 4)}-${t.slice(4)}`;
}
const Le = { memoryKiB: 19 * 1024, iterations: 2 }, He = 20, F = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), je = () => F(crypto.getRandomValues(new Uint8Array(16)));
function Be(e, t, n) {
  const r = I(e), a = typeof t == "string" && /^[0-9a-f]{32}$/u.test(t) && typeof n == "string" && /^[0-9a-f]{64}$/u.test(n);
  return r && a ? F(Y(`bitlogin/pair/v2:hint:${t}:${n}:${r}`)).slice(0, 2) : "";
}
function Je(e) {
  const t = I(e);
  return t ? new TextEncoder().encode(`bitlogin/pair/v2:${t}`) : null;
}
const D = (e, t) => `${e}/pair/#${t}`;
function se(e, t) {
  return e === _ ? K : v(e) && t && v(t) && g(t) === t ? t : e;
}
function Qe(e, t, n) {
  const r = se(e, n);
  return r === e ? D(r, t) : `${D(r, t)}@${e}`;
}
const z = (e) => e === K ? [K, _] : [e], Ge = (e, t) => typeof t == "string" && g(t) === t && (z(e).includes(t) || v(e) && v(t));
function qe(e, t) {
  let n = e.replace(/^#/u, "");
  try {
    n = decodeURIComponent(n);
  } catch {
    return { code: "", page: t };
  }
  const r = n.indexOf("@"), a = I(r < 0 ? n : n.slice(0, r)), o = r < 0 ? "" : n.slice(r + 1), s = o !== "" && g(o) === o && (z(t).includes(o) || v(t) && v(o));
  return { code: a, page: s ? o : t };
}
const E = /^[0-9a-f]{64}$/u, C = (e, t) => Array.isArray(e) ? e.find((n) => Array.isArray(n) && n[0] === t && typeof n[1] == "string")?.[1] : void 0;
function Fe(e, t) {
  const n = e;
  if (!n || n.kind !== G || typeof n.id != "string" || typeof n.pubkey != "string" || !E.test(n.pubkey)) return null;
  const r = C(n.tags, ie), a = C(n.tags, "nswp:origin"), o = Number(C(n.tags, "expiration")), s = g(a);
  if (!r || !E.test(r) || !s || s !== a || !Number.isSafeInteger(o) || o <= t || o > t + ae + 30) return null;
  let y = "a device", i, u = !1, d = "", f = "", l, h = !1, b, p;
  try {
    const c = JSON.parse(String(n.content ?? ""));
    typeof c.account == "string" && E.test(c.account) && typeof c.page == "string" && g(c.page) === c.page && (b = c.account, p = c.page), u = c.create === !0, typeof c.salt == "string" && /^[0-9a-f]{32}$/u.test(c.salt) && (d = c.salt), typeof c.hint == "string" && /^[0-9a-f]{2}$/u.test(c.hint) && (f = c.hint);
    const w = c.device;
    typeof w == "string" && w.length > 0 && w.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(w) && (y = w), typeof c.to == "string" && E.test(c.to) && (i = c.to);
    const P = c.wants === void 0 ? null : V(c.wants);
    P && U(s, P) && (l = P), h = c.own === !0 && L(s);
  } catch {
  }
  return !d || !f ? null : { id: n.id, key: n.pubkey, hash: r, salt: d, hint: f, at: typeof n.created_at == "number" ? n.created_at : 0, site: s, device: y, expires: o, ...i ? { to: i } : {}, ...u && i ? { create: !0 } : {}, ...b && p && !u ? { account: b, page: p } : {}, ...l && i ? { wants: l } : {}, ...h && i ? { own: !0 } : {}, ...l && i && M(s) && [...l.sign, ...l.read].some((c) => W.includes(c)) ? { local: !0 } : {} };
}
function ze(e, t, n, r) {
  const a = e;
  if (!a || a.kind !== G || typeof a.id != "string" || typeof a.pubkey != "string" || !E.test(a.pubkey)) return null;
  const o = Number(C(a.tags, "expiration"));
  if (!Number.isSafeInteger(o) || o <= r || o > r + X + 30) return null;
  let s;
  try {
    s = JSON.parse(t);
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.s !== n) return null;
  const y = g(s.site);
  if (!y || y !== s.site) return null;
  const i = typeof s.to == "string" && E.test(s.to) ? s.to : void 0, u = typeof s.account == "string" && E.test(s.account) && typeof s.page == "string" && g(s.page) === s.page, d = u ? s.account : void 0, f = u ? s.page : void 0;
  if (!i && !(d && f === y)) return null;
  const l = s.device, h = typeof l == "string" && l.length > 0 && l.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(l) ? l : "a device", b = i && s.wants !== void 0 ? V(s.wants) : null, p = b && U(y, b) ? b : void 0;
  return {
    id: a.id,
    key: a.pubkey,
    hash: "",
    salt: "",
    hint: "",
    at: typeof a.created_at == "number" ? a.created_at : 0,
    site: y,
    device: h,
    expires: o,
    qr: !0,
    ...i ? { to: i } : {},
    ...d && f ? { account: d, page: f } : {},
    ...p ? { wants: p } : {},
    ...i && s.own === !0 && L(y) ? { own: !0 } : {},
    ...p && M(y) && [...p.sign, ...p.read].some((c) => W.includes(c)) ? { local: !0 } : {}
  };
}
function Ye(e) {
  return /OculusBrowser|Quest/u.test(e) ? "Meta Quest Browser" : /PicoBrowser|Pico/u.test(e) ? "Pico Browser" : /Wolvic/u.test(e) ? "Wolvic" : /visionOS|Vision Pro/u.test(e) ? "Apple Vision Pro" : "a browser";
}
function Xe(e) {
  const t = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90, n = /* @__PURE__ */ new Set([e]);
  for (; n.size < 3; ) n.add(t());
  const r = [...n];
  for (let a = r.length - 1; a > 0; a--) {
    const o = crypto.getRandomValues(new Uint32Array(1))[0] % (a + 1);
    [r[a], r[o]] = [r[o], r[a]];
  }
  return r;
}
const Ze = () => 10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90;
export {
  Ce as $,
  je as A,
  Be as B,
  ae as C,
  ue as D,
  ze as E,
  ye as F,
  G,
  Je as H,
  ie as I,
  Me as J,
  Ue as K,
  Fe as L,
  K as M,
  Re as N,
  Ke as O,
  De as P,
  X as Q,
  he as R,
  we as S,
  ne as T,
  _e as U,
  Ve as V,
  Te as W,
  Ne as X,
  xe as Y,
  Ie as Z,
  Ae as _,
  _ as a,
  Pe as a0,
  Oe as a1,
  $e as a2,
  me as b,
  oe as c,
  Ee as d,
  Ge as e,
  Ye as f,
  Qe as g,
  z as h,
  Xe as i,
  se as j,
  de as k,
  Le as l,
  ke as m,
  I as n,
  be as o,
  D as p,
  ge as q,
  qe as r,
  ve as s,
  fe as t,
  le as u,
  pe as v,
  Se as w,
  Ze as x,
  He as y,
  We as z
};
