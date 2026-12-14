import { w as F, y as C, M as I, aM as oe, ac as ae, O as M, Q as $, J as B, x as ie, W as Q, aC as le, aJ as ce, at as ue, aA as O, X as de, Y as fe } from "./bitlogin-shared-DnuFy-hy.js";
import { aN as ze, al as qe, a9 as Ze, aj as et, a7 as tt, aO as nt, aP as st, a8 as rt, aQ as ot, aR as at, aa as it } from "./bitlogin-shared-DnuFy-hy.js";
import { f as me } from "./bitlogin-shared-D9zwio-7.js";
import { d as ct } from "./bitlogin-shared-D9zwio-7.js";
import { a as dt, b as ft, g as mt, c as wt } from "./bitlogin-shared-B4PX-w19.js";
import { A as yt, a as gt } from "./bitlogin-shared-XoKArAuT.js";
import { a as kt, b as vt, d as bt, h as At, c as Lt, n as Et, e as St, p as Ot, f as Pt, r as It } from "./bitlogin-shared-DZ75MoBR.js";
import { renderQrSvg as Dt } from "./bitlogin-qr.js";
import { e as _t, f as Mt, g as Ct, k as Bt, v as Rt } from "./bitlogin-shared-BjsZK6bc.js";
import { P as V, a as we, l as pe, b as ye, c as ge, C as he } from "./bitlogin-shared-CIRS7Oqz.js";
import { d as Kt, p as Ut } from "./bitlogin-shared-CIRS7Oqz.js";
import { m as G, M as ke, a as X } from "./bitlogin-shared-Bz8A88VM.js";
const K = "bitlogin-panel", U = 1, ve = [
  "https://portal.bitblocks.network",
  // BitPortal's new address (the owner, 2026-12-04/05), and its www name.
  "https://bitportal.network",
  "https://www.bitportal.network"
];
function Fe(t, e) {
  const n = F(t);
  return n ? C(e) ? C(n) : ve.includes(n) : !1;
}
function Ke(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== K || e.v !== U) return null;
  if (e.t === "hide") return { t: "hide" };
  if (e.t !== "show") return null;
  const n = be({ ...e, t: "hello" });
  if (!n) return null;
  const { t: s, ...r } = n;
  return { t: "show", ...r };
}
function Ue(t) {
  return { bitlogin: K, v: U, ...t };
}
function be(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== K || e.v !== U || e.t !== "hello") return null;
  const n = e.mode === void 0 ? e.world === void 0 ? "account" : "ask" : e.mode;
  if (n !== "ask" && n !== "switch" && n !== "account" && n !== "files" && n !== "wallet" && n !== "library" && n !== "secure") return null;
  let s;
  return e.world !== void 0 && (s = F(e.world), !s) || (n === "ask" || n === "switch") && !s ? null : { t: "hello", mode: n, ...s ? { world: s } : {} };
}
function W(t) {
  const e = [];
  try {
    const n = t.parent;
    for (let s = 0; s < n.frames.length; s++) {
      const r = n.frames[s];
      if (r !== t) {
        e.push(r);
        for (let o = 0; o < r.frames.length; o++) e.push(r.frames[o]);
      }
    }
  } catch {
  }
  return e;
}
const z = "bitlogin:allowed-sites:v1", P = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, Y = /^[0-9a-f]{64}$/u, Ae = /^[0-9a-f]{32}$/u, J = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function R(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = I(e.site), s = n || (typeof e.site == "string" && e.site.includes("*") ? "" : F(e.site));
  if (!s || s !== e.site || typeof e.pubkey != "string" || !Y.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const r = e.wants === void 0 ? void 0 : ie(e.wants);
  if (n && e.wants !== void 0) return null;
  const o = r === null || r !== void 0 && !Q(s, r), d = e.wants?.appData, a = o && Array.isArray(d) ? d.filter((p) => typeof p == "string").map((p) => le(p)).filter(Boolean).slice(0, 8) : [], y = n && Array.isArray(e.members) ? [...new Set(e.members.filter((p) => B(p, n)))].slice(0, P.members) : [], f = typeof e.device == "string" && Ae.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !f) return null;
  const c = f && typeof e.deviceKey == "string" && Y.test(e.deviceKey) ? e.deviceKey : void 0, w = f && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: s, ...y.length ? { members: y } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...r && !o ? { wants: r } : {}, ...o ? { refused: !0, ...a.length ? { hadNames: a } : {} } : {}, ...f ? { device: f, ...w ? { deviceLabel: w } : {}, ...c ? { deviceKey: c } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function Le(t, e) {
  if (!t) return [];
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(n) ? n.slice(0, P.entries * 2).map(R).filter((s) => s !== null && s.until + P.keepEndedSec > e).sort((s, r) => r.at - s.at).slice(0, P.entries) : [];
}
function Ee(t, e) {
  const n = R(e);
  if (!n) return [...t];
  const s = t.find((o) => J(o, n));
  return [I(n.site) && s?.members ? R({ ...n, members: [...n.members ?? [], ...s.members] }) ?? n : n, ...t.filter((o) => !J(o, n))].slice(0, P.entries);
}
function je(t, e, n, s) {
  return !I(n) || !B(e, n) ? null : t.find((r) => r.pubkey === s && r.remembered && !r.device && r.site !== e && B(r.site, n)) ?? null;
}
function xe(t, e, n, s) {
  return t.filter((r) => !(r.site === e && r.pubkey === n && (r.device ?? "") === (s ?? "")));
}
function He(t, e) {
  const n = t.refused === !0 || t.until <= e, s = oe(t.site) || null, r = t.remembered && t.until >= ae.openUntil;
  return {
    known: s ? M(t.site) ? `every site at ${s}` : null : $(t.site),
    family: s,
    ended: n,
    ends: n || r ? null : t.until,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : n ? "Ended." : r ? "Remembered on this device until you take it back here, or sign out there." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
  };
}
const T = () => {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
};
function Se(t = Date.now() / 1e3, e = T()) {
  try {
    return Le(e?.getItem(z), t);
  } catch {
    return [];
  }
}
function Oe(t, e = T()) {
  try {
    return e?.setItem(z, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function Ve(t, e = T()) {
  return Oe(Ee(Se(t.at, e), t), e);
}
const q = "bitlogin:family-declined:v1", Z = (t) => {
  try {
    const e = JSON.parse(t?.getItem(q) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function We(t, e = Date.now() / 1e3, n = T()) {
  if (!I(t)) return !1;
  const s = Math.floor(e), r = Object.fromEntries(Object.entries(Z(n)).filter(([o, d]) => I(o) && typeof d == "number" && d > s));
  r[t] = s + P.familyDeclineSec;
  try {
    return n?.setItem(q, JSON.stringify(r)), !!n;
  } catch {
    return !1;
  }
}
function Ye(t, e = Date.now() / 1e3, n = T()) {
  const s = Z(n)[t];
  return typeof s == "number" && s > e;
}
function Je(t) {
  return /\b(?:BitBrowser|Wolvic|OculusBrowser|PicoBrowser)\//u.test(t) || /\bQuest\b/u.test(t);
}
function Pe(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (typeof e.ask != "string" || !ge.includes(e.ask)) return null;
  const n = e.ask;
  return n === "lock-open" ? typeof e.id == "string" && he.test(e.id) ? { ask: n, id: e.id } : null : { ask: n };
}
function Ie(t) {
  if (t === X) return "BitPortal (login.bitportal.network)";
  try {
    return new URL(t).host;
  } catch {
    return "A page";
  }
}
function Te(t, e) {
  const n = {
    "sign-in": "to sign you in",
    "sign-up": "to make your BitLogin account with a new passkey",
    "lock-open": "to open your BitLogin lock",
    "lock-add": "to add this device's unlock to your BitLogin lock"
  };
  return `${Ie(t)} is asking to use your BitLogin passkey ${n[e]}.`;
}
async function De(t, e) {
  if (t === "sign-in" || t === "sign-up") {
    const s = await we(t === "sign-in" ? "get" : "create");
    if (!s) return null;
    try {
      return { prf: ce(s) };
    } finally {
      s.fill(0);
    }
  }
  if (t === "lock-open") {
    const s = e ? await pe(e) : null;
    return s ? { prf: s } : null;
  }
  const n = await ye();
  return n ? { prf: n.prfOutput, credentialId: n.credentialId } : null;
}
const Ne = 400;
function _e(t, e) {
  if (t === ke) return X;
  if (e && C(t) && C(e))
    try {
      const n = new URL(e).origin;
      return n !== t && G(t, n) ? n : "";
    } catch {
      return "";
    }
  return "";
}
function $e(t, e = window, n = De) {
  const s = e.opener;
  if (!s || e.parent !== e) {
    t.say("This window is opened by BitLogin at BitPortal, when you use your passkey there. There is nothing to do here on its own.");
    return;
  }
  const r = e.location.origin, o = _e(r, e.document?.documentElement?.dataset?.passkeyAsker);
  if (!o) {
    t.say("BitLogin's passkey window answers only BitLogin's own pages.");
    return;
  }
  let d = !1;
  const a = (c, w) => e.opener !== s || s.closed ? !1 : (s.postMessage({ bitlogin: V, ...c }, w), !0), y = setInterval(() => {
    a({ t: "ready" }, o) || (clearInterval(y), t.close());
  }, 300), f = () => {
    clearInterval(y), setTimeout(() => t.close(), 600);
  };
  e.addEventListener("message", (c) => {
    if (d || c.source !== s || !c.data || typeof c.data != "object" || c.data.bitlogin !== V || c.data.t !== "ask" || c.origin !== o || !G(r, c.origin)) return;
    d = !0, clearInterval(y);
    const w = c.origin, p = Pe(c.data);
    if (!p)
      return a({ t: "failed", why: "That isn't something BitLogin's passkey window does." }, w), f();
    t.say(Te(w, p.ask));
    let D = !1;
    const b = async () => {
      const v = Date.now();
      try {
        const g = await n(p.ask, p.id);
        a(g ? { t: "done", ...g } : { t: "failed", why: "This passkey or browser doesn't give what BitLogin needs. Use your password or PIN." }, w), t.say(g ? "Done. This window closes." : "This passkey can't be used for that."), f();
      } catch (g) {
        const u = g instanceof Error ? g.name : "";
        if (u === "NotAllowedError" && !D && Date.now() - v < Ne) {
          D = !0, t.needPress(() => void b());
          return;
        }
        a({ t: "failed", name: u, why: u === "NotAllowedError" ? "The passkey prompt was cancelled or timed out." : g instanceof Error ? g.message : "The passkey didn't work." }, w), t.say("Nothing was used. This window closes."), f();
      }
    };
    b();
  }), a({ t: "ready" }, o);
}
function Qe(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const n = () => t.inClient ? W(window) : t.viaPanel ? W(e) : Array.from({ length: e.frames.length }, (d, a) => e.frames[a]), s = location.origin, r = crypto.getRandomValues(new Uint8Array(12)), o = Array.from(r, (d) => d.toString(16).padStart(2, "0")).join("");
  return new Promise((d) => {
    let a = null, y = !1, f = null, c = null;
    const w = () => {
      if (!a)
        try {
          for (const u of n()) u.postMessage(O({ t: "hello", nonce: o }), s);
        } catch {
        }
    }, p = setInterval(w, 350), D = setTimeout(() => {
      clearInterval(p), y || (y = !0, window.removeEventListener("message", b), d(null));
    }, t.timeoutMs ?? 6e3), b = (u) => {
      if (u.origin !== s || !u.source || u.source === window) return;
      const i = ue(u.data);
      if (!(!i || i.nonce !== o)) {
        if (i.t === "done" && a && u.source === a) return void f?.(i.ok);
        if (i.t === "guestSealed" && a && u.source === a) return void c?.(i.sealed);
        i.t !== "frame" || a || t.world && i.world !== t.world || v.some((m) => m.source === u.source) || (v.push({ source: u.source, msg: i }), v.length === 1 && setTimeout(g, 250));
      }
    }, v = [], g = () => {
      if (a || y) return;
      const u = (t.prefer === "world" ? v.find((l) => !l.msg.wants) : v.find((l) => l.msg.ask) ?? v.find((l) => l.msg.wants)) ?? v[0], i = u.msg;
      a = u.source, clearInterval(p), clearTimeout(D), y = !0;
      const { world: m, recipient: j } = i, h = i.wants && Q(m, i.wants) ? i.wants : null, ee = i.turnedDown === !0 || !!i.wants && !h, S = h ? [] : i.has ?? [], N = h ? [] : (i.more ?? []).filter((l) => !S.includes(l)), _ = me(m), L = h ? i.family === !0 && _ && M(_) ? _ : "" : N.length || S.length ? "" : _;
      d({
        site: m,
        wants: h,
        known: $(m) !== null,
        family: L,
        knownFamily: L ? M(L) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: i.family === !0 && !!L && M(L),
        turnedDown: ee,
        more: N,
        has: S,
        local: !!h && de(m) && [...h.sign, ...h.read].some((l) => fe.includes(l)),
        ask: i.ask ?? null,
        askedAs: i.ask ? i.pubkey ?? null : null,
        async answer(l) {
          const A = new Promise((E) => {
            f = E, setTimeout(() => E(!1), 8e3);
          });
          a.postMessage(O({ t: "answer", nonce: o, world: m, ...l ?? {} }), s);
          const k = await A;
          return window.removeEventListener("message", b), k;
        },
        recipient: j,
        guest: i.guest === !0,
        vr: i.vr === !0,
        sealGuest(l) {
          const A = new Promise((k) => {
            c = k, setTimeout(() => k(null), 8e3);
          });
          return a.postMessage(O({ t: "guestSeal", nonce: o, world: m, to: l }), s), A;
        },
        async passOn(l) {
          const A = new Promise((E) => {
            f = E, setTimeout(() => E(!1), 8e3);
          });
          a.postMessage(O({ t: "grant", nonce: o, world: m, sealed: l }), s);
          const k = await A;
          return k && window.removeEventListener("message", b), k;
        },
        hold(l) {
          a.postMessage(O({ t: "held", nonce: o, world: m, receipts: l }), s);
        },
        async grant(l, A, k, E, te) {
          const x = E === !0 && k === !0 && !!L, ne = await l.exportHandoff(j, h ? { site: m, permissions: h } : void 0, m, k === !0, x ? L : void 0, x ? void 0 : te === !0 && N.length ? [...S, ...N] : S.length ? S : void 0), se = new Promise((H) => {
            f = H, setTimeout(() => H(!1), 8e3);
          });
          a.postMessage(O({ t: "grant", nonce: o, world: m, sealed: ne, ...A ? { name: A } : {} }), s);
          const re = await se;
          return window.removeEventListener("message", b), re;
        }
      });
    };
    window.addEventListener("message", b), w();
  });
}
export {
  yt as ACCOUNT_NAME,
  gt as ACCOUNT_OPEN,
  ze as LOOK_PARTS,
  qe as LOOK_WORDS,
  kt as PAIRING_PAUSED,
  ve as PANEL_CLIENTS,
  vt as PAUSED_WORDS,
  ae as SIGN_LIMITS,
  _t as VR_CHOICES,
  Mt as VR_WAY,
  Ct as VR_WITH_SET,
  Ze as applyChange,
  Kt as askLockDevice,
  dt as askStorageAccess,
  ft as askStorageHandle,
  We as declineFamily,
  He as describeAllowed,
  ct as describeAsked,
  et as describePermissions,
  bt as deviceLabel,
  Ye as familyDeclined,
  oe as familyDomain,
  me as familyOf,
  je as familyOffer,
  Qe as findEmbeddedSigner,
  mt as grantedStorageHandle,
  At as headsetPagesFor,
  Lt as headsetPairUrl,
  B as inFamily,
  Je as inHeadsetBrowser,
  tt as keepersOf,
  $ as knownAppName,
  Bt as knownAppsIn,
  M as knownFamily,
  Se as loadAllowed,
  nt as lookLines,
  Et as normalizeCode,
  St as numberChoices,
  Ot as pairUrl,
  Fe as panelClientAllowed,
  Ue as panelMessage,
  Ut as passkeyStoresLine,
  Pt as phoneAddress,
  st as readLookNote,
  rt as readOwnerList,
  It as readPairLink,
  Ke as readPanelControl,
  be as readPanelHello,
  ot as readTypedAddress,
  Ve as recordAllowed,
  xe as removeAllowed,
  Dt as renderQrSvg,
  at as resolveOwnerList,
  Oe as saveAllowed,
  it as scopeOf,
  $e as servePasskeyWindow,
  wt as storageAccessState,
  Rt as vrAllowedFor
};
