import { w as F, y as R, M as P, aM as oe, ac as ie, O as M, Q as $, J as C, x as ae, W as G, aC as le, aJ as ce, at as ue, aA as O, X as de, Y as fe } from "./bitlogin-shared-CsT30SkX.js";
import { aN as Xe, al as ze, a9 as qe, aj as Ze, a7 as et, aO as tt, aP as nt, a8 as st, aQ as rt, aR as ot, aa as it } from "./bitlogin-shared-CsT30SkX.js";
import { f as me } from "./bitlogin-shared-Bv4UO2rc.js";
import { d as lt } from "./bitlogin-shared-Bv4UO2rc.js";
import { a as ut, b as dt, g as ft, c as mt } from "./bitlogin-shared-B4PX-w19.js";
import { a as wt, b as yt, d as gt, n as ht, c as kt, p as vt } from "./bitlogin-shared-CZB8sVaI.js";
import { renderQrSvg as At } from "./bitlogin-qr.js";
import { e as Et, f as St, g as Ot, k as It, v as Pt } from "./bitlogin-shared-D8P5ARUb.js";
import { P as V, a as pe, l as we, b as ye, c as ge, C as he } from "./bitlogin-shared-OFpQgvwI.js";
import { d as Tt, p as Nt } from "./bitlogin-shared-OFpQgvwI.js";
import { m as Q, a as ke, M as X } from "./bitlogin-shared-C5A1keQZ.js";
const K = "bitlogin-panel", j = 1, ve = [
  "https://portal.bitblocks.network",
  // BitPortal's new address (the owner, 2026-12-04/05), and its www name.
  "https://bitportal.network",
  "https://www.bitportal.network"
];
function Fe(t, e) {
  const n = F(t);
  return n ? R(e) ? R(n) : ve.includes(n) : !1;
}
function Ke(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== K || e.v !== j) return null;
  if (e.t === "hide") return { t: "hide" };
  if (e.t !== "show") return null;
  const n = be({ ...e, t: "hello" });
  if (!n) return null;
  const { t: s, ...r } = n;
  return { t: "show", ...r };
}
function je(t) {
  return { bitlogin: K, v: j, ...t };
}
function be(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== K || e.v !== j || e.t !== "hello") return null;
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
const z = "bitlogin:allowed-sites:v1", I = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, Y = /^[0-9a-f]{64}$/u, Ae = /^[0-9a-f]{32}$/u, J = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function B(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = P(e.site), s = n || (typeof e.site == "string" && e.site.includes("*") ? "" : F(e.site));
  if (!s || s !== e.site || typeof e.pubkey != "string" || !Y.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const r = e.wants === void 0 ? void 0 : ae(e.wants);
  if (n && e.wants !== void 0) return null;
  const o = r === null || r !== void 0 && !G(s, r), d = e.wants?.appData, i = o && Array.isArray(d) ? d.filter((w) => typeof w == "string").map((w) => le(w)).filter(Boolean).slice(0, 8) : [], y = n && Array.isArray(e.members) ? [...new Set(e.members.filter((w) => C(w, n)))].slice(0, I.members) : [], f = typeof e.device == "string" && Ae.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !f) return null;
  const c = f && typeof e.deviceKey == "string" && Y.test(e.deviceKey) ? e.deviceKey : void 0, p = f && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: s, ...y.length ? { members: y } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...r && !o ? { wants: r } : {}, ...o ? { refused: !0, ...i.length ? { hadNames: i } : {} } : {}, ...f ? { device: f, ...p ? { deviceLabel: p } : {}, ...c ? { deviceKey: c } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function Le(t, e) {
  if (!t) return [];
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(n) ? n.slice(0, I.entries * 2).map(B).filter((s) => s !== null && s.until + I.keepEndedSec > e).sort((s, r) => r.at - s.at).slice(0, I.entries) : [];
}
function Ee(t, e) {
  const n = B(e);
  if (!n) return [...t];
  const s = t.find((o) => J(o, n));
  return [P(n.site) && s?.members ? B({ ...n, members: [...n.members ?? [], ...s.members] }) ?? n : n, ...t.filter((o) => !J(o, n))].slice(0, I.entries);
}
function xe(t, e, n, s) {
  return !P(n) || !C(e, n) ? null : t.find((r) => r.pubkey === s && r.remembered && !r.device && r.site !== e && C(r.site, n)) ?? null;
}
function He(t, e, n, s) {
  return t.filter((r) => !(r.site === e && r.pubkey === n && (r.device ?? "") === (s ?? "")));
}
function Ue(t, e) {
  const n = t.refused === !0 || t.until <= e, s = oe(t.site) || null, r = t.remembered && t.until >= ie.openUntil;
  return {
    known: s ? M(t.site) ? `every site at ${s}` : null : $(t.site),
    family: s,
    ended: n,
    ends: n || r ? null : t.until,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : n ? "Ended." : r ? "Remembered on this device until you take it back here, or sign out there." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
  };
}
const D = () => {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
};
function Se(t = Date.now() / 1e3, e = D()) {
  try {
    return Le(e?.getItem(z), t);
  } catch {
    return [];
  }
}
function Oe(t, e = D()) {
  try {
    return e?.setItem(z, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function Ve(t, e = D()) {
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
function We(t, e = Date.now() / 1e3, n = D()) {
  if (!P(t)) return !1;
  const s = Math.floor(e), r = Object.fromEntries(Object.entries(Z(n)).filter(([o, d]) => P(o) && typeof d == "number" && d > s));
  r[t] = s + I.familyDeclineSec;
  try {
    return n?.setItem(q, JSON.stringify(r)), !!n;
  } catch {
    return !1;
  }
}
function Ye(t, e = Date.now() / 1e3, n = D()) {
  const s = Z(n)[t];
  return typeof s == "number" && s > e;
}
function Ie(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (typeof e.ask != "string" || !ge.includes(e.ask)) return null;
  const n = e.ask;
  return n === "lock-open" ? typeof e.id == "string" && he.test(e.id) ? { ask: n, id: e.id } : null : { ask: n };
}
function Pe(t) {
  if (t === X) return "BitPortal (login.bitportal.network)";
  try {
    return new URL(t).host;
  } catch {
    return "A page";
  }
}
function De(t, e) {
  const n = {
    "sign-in": "to sign you in",
    "sign-up": "to make your BitLogin account with a new passkey",
    "lock-open": "to open your BitLogin lock",
    "lock-add": "to add this device's unlock to your BitLogin lock"
  };
  return `${Pe(t)} is asking to use your BitLogin passkey ${n[e]}.`;
}
async function Te(t, e) {
  if (t === "sign-in" || t === "sign-up") {
    const s = await pe(t === "sign-in" ? "get" : "create");
    if (!s) return null;
    try {
      return { prf: ce(s) };
    } finally {
      s.fill(0);
    }
  }
  if (t === "lock-open") {
    const s = e ? await we(e) : null;
    return s ? { prf: s } : null;
  }
  const n = await ye();
  return n ? { prf: n.prfOutput, credentialId: n.credentialId } : null;
}
const Ne = 400;
function _e(t, e) {
  if (t === ke) return X;
  if (e && R(t) && R(e))
    try {
      const n = new URL(e).origin;
      return n !== t && Q(t, n) ? n : "";
    } catch {
      return "";
    }
  return "";
}
function Je(t, e = window, n = Te) {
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
  const i = (c, p) => e.opener !== s || s.closed ? !1 : (s.postMessage({ bitlogin: V, ...c }, p), !0), y = setInterval(() => {
    i({ t: "ready" }, o) || (clearInterval(y), t.close());
  }, 300), f = () => {
    clearInterval(y), setTimeout(() => t.close(), 600);
  };
  e.addEventListener("message", (c) => {
    if (d || c.source !== s || !c.data || typeof c.data != "object" || c.data.bitlogin !== V || c.data.t !== "ask" || c.origin !== o || !Q(r, c.origin)) return;
    d = !0, clearInterval(y);
    const p = c.origin, w = Ie(c.data);
    if (!w)
      return i({ t: "failed", why: "That isn't something BitLogin's passkey window does." }, p), f();
    t.say(De(p, w.ask));
    let T = !1;
    const b = async () => {
      const v = Date.now();
      try {
        const g = await n(w.ask, w.id);
        i(g ? { t: "done", ...g } : { t: "failed", why: "This passkey or browser doesn't give what BitLogin needs. Use your password or PIN." }, p), t.say(g ? "Done. This window closes." : "This passkey can't be used for that."), f();
      } catch (g) {
        const u = g instanceof Error ? g.name : "";
        if (u === "NotAllowedError" && !T && Date.now() - v < Ne) {
          T = !0, t.needPress(() => void b());
          return;
        }
        i({ t: "failed", name: u, why: u === "NotAllowedError" ? "The passkey prompt was cancelled or timed out." : g instanceof Error ? g.message : "The passkey didn't work." }, p), t.say("Nothing was used. This window closes."), f();
      }
    };
    b();
  }), i({ t: "ready" }, o);
}
function $e(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const n = () => t.inClient ? W(window) : t.viaPanel ? W(e) : Array.from({ length: e.frames.length }, (d, i) => e.frames[i]), s = location.origin, r = crypto.getRandomValues(new Uint8Array(12)), o = Array.from(r, (d) => d.toString(16).padStart(2, "0")).join("");
  return new Promise((d) => {
    let i = null, y = !1, f = null, c = null;
    const p = () => {
      if (!i)
        try {
          for (const u of n()) u.postMessage(O({ t: "hello", nonce: o }), s);
        } catch {
        }
    }, w = setInterval(p, 350), T = setTimeout(() => {
      clearInterval(w), y || (y = !0, window.removeEventListener("message", b), d(null));
    }, t.timeoutMs ?? 6e3), b = (u) => {
      if (u.origin !== s || !u.source || u.source === window) return;
      const a = ue(u.data);
      if (!(!a || a.nonce !== o)) {
        if (a.t === "done" && i && u.source === i) return void f?.(a.ok);
        if (a.t === "guestSealed" && i && u.source === i) return void c?.(a.sealed);
        a.t !== "frame" || i || t.world && a.world !== t.world || v.some((m) => m.source === u.source) || (v.push({ source: u.source, msg: a }), v.length === 1 && setTimeout(g, 250));
      }
    }, v = [], g = () => {
      if (i || y) return;
      const u = (t.prefer === "world" ? v.find((l) => !l.msg.wants) : v.find((l) => l.msg.ask) ?? v.find((l) => l.msg.wants)) ?? v[0], a = u.msg;
      i = u.source, clearInterval(w), clearTimeout(T), y = !0;
      const { world: m, recipient: x } = a, h = a.wants && G(m, a.wants) ? a.wants : null, ee = a.turnedDown === !0 || !!a.wants && !h, S = h ? [] : a.has ?? [], N = h ? [] : (a.more ?? []).filter((l) => !S.includes(l)), _ = me(m), L = h ? a.family === !0 && _ && M(_) ? _ : "" : N.length || S.length ? "" : _;
      d({
        site: m,
        wants: h,
        known: $(m) !== null,
        family: L,
        knownFamily: L ? M(L) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: a.family === !0 && !!L && M(L),
        turnedDown: ee,
        more: N,
        has: S,
        local: !!h && de(m) && [...h.sign, ...h.read].some((l) => fe.includes(l)),
        ask: a.ask ?? null,
        askedAs: a.ask ? a.pubkey ?? null : null,
        async answer(l) {
          const A = new Promise((E) => {
            f = E, setTimeout(() => E(!1), 8e3);
          });
          i.postMessage(O({ t: "answer", nonce: o, world: m, ...l ?? {} }), s);
          const k = await A;
          return window.removeEventListener("message", b), k;
        },
        recipient: x,
        guest: a.guest === !0,
        vr: a.vr === !0,
        sealGuest(l) {
          const A = new Promise((k) => {
            c = k, setTimeout(() => k(null), 8e3);
          });
          return i.postMessage(O({ t: "guestSeal", nonce: o, world: m, to: l }), s), A;
        },
        async passOn(l) {
          const A = new Promise((E) => {
            f = E, setTimeout(() => E(!1), 8e3);
          });
          i.postMessage(O({ t: "grant", nonce: o, world: m, sealed: l }), s);
          const k = await A;
          return k && window.removeEventListener("message", b), k;
        },
        hold(l) {
          i.postMessage(O({ t: "held", nonce: o, world: m, receipts: l }), s);
        },
        async grant(l, A, k, E, te) {
          const H = E === !0 && k === !0 && !!L, ne = await l.exportHandoff(x, h ? { site: m, permissions: h } : void 0, m, k === !0, H ? L : void 0, H ? void 0 : te === !0 && N.length ? [...S, ...N] : S.length ? S : void 0), se = new Promise((U) => {
            f = U, setTimeout(() => U(!1), 8e3);
          });
          i.postMessage(O({ t: "grant", nonce: o, world: m, sealed: ne, ...A ? { name: A } : {} }), s);
          const re = await se;
          return window.removeEventListener("message", b), re;
        }
      });
    };
    window.addEventListener("message", b), p();
  });
}
export {
  Xe as LOOK_PARTS,
  ze as LOOK_WORDS,
  wt as PAIRING_PAUSED,
  ve as PANEL_CLIENTS,
  yt as PAUSED_WORDS,
  ie as SIGN_LIMITS,
  Et as VR_CHOICES,
  St as VR_WAY,
  Ot as VR_WITH_SET,
  qe as applyChange,
  Tt as askLockDevice,
  ut as askStorageAccess,
  dt as askStorageHandle,
  We as declineFamily,
  Ue as describeAllowed,
  lt as describeAsked,
  Ze as describePermissions,
  gt as deviceLabel,
  Ye as familyDeclined,
  oe as familyDomain,
  me as familyOf,
  xe as familyOffer,
  $e as findEmbeddedSigner,
  ft as grantedStorageHandle,
  C as inFamily,
  et as keepersOf,
  $ as knownAppName,
  It as knownAppsIn,
  M as knownFamily,
  Se as loadAllowed,
  tt as lookLines,
  ht as normalizeCode,
  kt as numberChoices,
  vt as pairUrl,
  Fe as panelClientAllowed,
  je as panelMessage,
  Nt as passkeyStoresLine,
  nt as readLookNote,
  st as readOwnerList,
  Ke as readPanelControl,
  be as readPanelHello,
  rt as readTypedAddress,
  Ve as recordAllowed,
  He as removeAllowed,
  At as renderQrSvg,
  ot as resolveOwnerList,
  Oe as saveAllowed,
  it as scopeOf,
  Je as servePasskeyWindow,
  mt as storageAccessState,
  Pt as vrAllowedFor
};
