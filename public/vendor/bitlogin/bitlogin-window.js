import { w as Q, y as W, ad as G, M as K, aN as we, aa as pe, O as H, Q as oe, J as $, x as ge, aA as ye, aL as he, as as ke, az as P, aF as ve, aG as be } from "./bitlogin-shared-CjnXlfWT.js";
import { aO as ot, ak as at, a7 as it, ai as lt, aD as ct, a5 as ut, aP as dt, aQ as ft, a6 as mt, aR as wt, aS as pt, a8 as gt } from "./bitlogin-shared-CjnXlfWT.js";
import { f as Ae } from "./bitlogin-shared-D-txhV5p.js";
import { d as ht } from "./bitlogin-shared-D-txhV5p.js";
import { a as vt, b as bt, g as At, c as Lt } from "./bitlogin-shared-B4PX-w19.js";
import { A as Et, a as Tt } from "./bitlogin-shared-XoKArAuT.js";
import { P as ee, a as Le, l as Se, b as Ee, c as Te, C as Oe } from "./bitlogin-shared-BDHdtZ5d.js";
import { d as Pt, i as It, p as Nt } from "./bitlogin-shared-BDHdtZ5d.js";
import { m as ae, a as Pe, M as ie } from "./bitlogin-shared-BvD8HCGj.js";
import { b as _t, c as Mt, d as Ct, S as Rt, T as Ft, e as Bt, f as Kt, h as xt, g as Ut, n as Vt, i as jt, p as Ht, j as Wt, q as Yt, r as $t, k as Jt, s as Qt, w as Gt } from "./bitlogin-shared-BvD8HCGj.js";
import { renderQrSvg as zt } from "./bitlogin-qr.js";
import { e as Zt, f as en, g as tn, k as nn, v as sn } from "./bitlogin-shared-WpQJ5PXo.js";
const q = "bitlogin-panel", z = 1, Ie = [
  "https://portal.bitblocks.network",
  // BitPortal's new address (the owner, 2026-12-04/05), and its www name.
  "https://bitportal.network",
  "https://www.bitportal.network"
];
function $e(t, e) {
  const n = Q(t);
  return n ? W(e) ? W(n) : Ie.includes(n) : !1;
}
function Je(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== q || e.v !== z) return null;
  if (e.t === "hide") return { t: "hide" };
  if (e.t !== "show") return null;
  const n = Ne({ ...e, t: "hello" });
  if (!n) return null;
  const { t: s, ...o } = n;
  return { t: "show", ...o };
}
function Qe(t) {
  return { bitlogin: q, v: z, ...t };
}
function Ne(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== q || e.v !== z || e.t !== "hello") return null;
  const n = e.mode === void 0 ? e.world === void 0 ? "account" : "ask" : e.mode;
  if (n !== "ask" && n !== "switch" && n !== "account" && n !== "files" && n !== "wallet" && n !== "library" && n !== "secure") return null;
  let s;
  return e.world !== void 0 && (s = Q(e.world), !s) || (n === "ask" || n === "switch") && !s ? null : { t: "hello", mode: n, ...s ? { world: s } : {} };
}
function te(t) {
  const e = [];
  try {
    const n = t.parent;
    for (let s = 0; s < n.frames.length; s++) {
      const o = n.frames[s];
      if (o !== t) {
        e.push(o);
        for (let r = 0; r < o.frames.length; r++) e.push(o.frames[r]);
      }
    }
  } catch {
  }
  return e;
}
function ne(t, e, n = 0) {
  const s = e.filter((r) => r.world === t);
  for (const r of s) if (r.wants && G(t, r.wants)) return { t: "set", set: r.wants };
  return s.some((r) => !r.wants && !r.family && !r.turnedDown && !r.more?.length && !r.has?.length) || n > 0 ? { t: "wait" } : { t: "none" };
}
const le = "bitlogin:allowed-sites:v1", M = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, se = /^[0-9a-f]{64}$/u, De = /^[0-9a-f]{32}$/u, re = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function J(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = K(e.site), s = n || (typeof e.site == "string" && e.site.includes("*") ? "" : Q(e.site));
  if (!s || s !== e.site || typeof e.pubkey != "string" || !se.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const o = e.wants === void 0 ? void 0 : ge(e.wants);
  if (n && e.wants !== void 0) return null;
  const r = o === null || o !== void 0 && !G(s, o), p = e.wants?.appData, a = r && Array.isArray(p) ? p.filter((m) => typeof m == "string").map((m) => ye(m)).filter(Boolean).slice(0, 8) : [], b = n && Array.isArray(e.members) ? [...new Set(e.members.filter((m) => $(m, n)))].slice(0, M.members) : [], g = typeof e.device == "string" && De.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !g) return null;
  const d = g && typeof e.deviceKey == "string" && se.test(e.deviceKey) ? e.deviceKey : void 0, k = g && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: s, ...b.length ? { members: b } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...o && !r ? { wants: o } : {}, ...r ? { refused: !0, ...a.length ? { hadNames: a } : {} } : {}, ...g ? { device: g, ...k ? { deviceLabel: k } : {}, ...d ? { deviceKey: d } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function _e(t, e) {
  if (!t) return [];
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(n) ? n.slice(0, M.entries * 2).map(J).filter((s) => s !== null && s.until + M.keepEndedSec > e).sort((s, o) => o.at - s.at).slice(0, M.entries) : [];
}
function Me(t, e) {
  const n = J(e);
  if (!n) return [...t];
  const s = t.find((r) => re(r, n));
  return [K(n.site) && s?.members ? J({ ...n, members: [...n.members ?? [], ...s.members] }) ?? n : n, ...t.filter((r) => !re(r, n))].slice(0, M.entries);
}
function Ge(t, e, n, s) {
  return !K(n) || !$(e, n) ? null : t.find((o) => o.pubkey === s && o.remembered && !o.device && o.site !== e && $(o.site, n)) ?? null;
}
function qe(t, e, n, s) {
  return t.filter((o) => !(o.site === e && o.pubkey === n && (o.device ?? "") === (s ?? "")));
}
function ze(t, e) {
  const n = t.refused === !0 || t.until <= e, s = we(t.site) || null, o = t.remembered && t.until >= pe.openUntil;
  return {
    known: s ? H(t.site) ? `every site at ${s}` : null : oe(t.site),
    family: s,
    ended: n,
    ends: n || o ? null : t.until,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : n ? "Ended." : o ? "Remembered on this device until you take it back here, or sign out there." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
  };
}
const x = () => {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
};
function Ce(t = Date.now() / 1e3, e = x()) {
  try {
    return _e(e?.getItem(le), t);
  } catch {
    return [];
  }
}
function Re(t, e = x()) {
  try {
    return e?.setItem(le, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function Xe(t, e = x()) {
  return Re(Me(Ce(t.at, e), t), e);
}
const ce = "bitlogin:family-declined:v1", ue = (t) => {
  try {
    const e = JSON.parse(t?.getItem(ce) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function Ze(t, e = Date.now() / 1e3, n = x()) {
  if (!K(t)) return !1;
  const s = Math.floor(e), o = Object.fromEntries(Object.entries(ue(n)).filter(([r, p]) => K(r) && typeof p == "number" && p > s));
  o[t] = s + M.familyDeclineSec;
  try {
    return n?.setItem(ce, JSON.stringify(o)), !!n;
  } catch {
    return !1;
  }
}
function et(t, e = Date.now() / 1e3, n = x()) {
  const s = ue(n)[t];
  return typeof s == "number" && s > e;
}
function Fe(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (typeof e.ask != "string" || !Te.includes(e.ask)) return null;
  const n = e.ask;
  return n === "lock-open" ? typeof e.id == "string" && Oe.test(e.id) ? { ask: n, id: e.id } : null : { ask: n };
}
function Be(t) {
  if (t === ie) return "BitPortal (login.bitportal.network)";
  try {
    return new URL(t).host;
  } catch {
    return "A page";
  }
}
function Ke(t, e) {
  const n = {
    "sign-in": "to sign you in",
    "sign-up": "to make your BitLogin account with a new passkey",
    "lock-open": "to open your BitLogin lock",
    "lock-add": "to add this device's unlock to your BitLogin lock"
  };
  return `${Be(t)} is asking to use your BitLogin passkey ${n[e]}.`;
}
async function xe(t, e) {
  if (t === "sign-in" || t === "sign-up") {
    const s = await Le(t === "sign-in" ? "get" : "create");
    if (!s) return null;
    try {
      return { prf: he(s) };
    } finally {
      s.fill(0);
    }
  }
  if (t === "lock-open") {
    const s = e ? await Se(e) : null;
    return s ? { prf: s } : null;
  }
  const n = await Ee();
  return n ? { prf: n.prfOutput, credentialId: n.credentialId } : null;
}
const Ue = 400;
function Ve(t, e) {
  if (t === Pe) return ie;
  if (e && W(t) && W(e))
    try {
      const n = new URL(e).origin;
      return n !== t && ae(t, n) ? n : "";
    } catch {
      return "";
    }
  return "";
}
function tt(t, e = window, n = xe) {
  const s = e.opener;
  if (!s || e.parent !== e) {
    t.say("This window is opened by BitLogin at BitPortal, when you use your passkey there. There is nothing to do here on its own.");
    return;
  }
  const o = e.location.origin, r = Ve(o, e.document?.documentElement?.dataset?.passkeyAsker);
  if (!r) {
    t.say("BitLogin's passkey window answers only BitLogin's own pages.");
    return;
  }
  let p = !1;
  const a = (d, k) => e.opener !== s || s.closed ? !1 : (s.postMessage({ bitlogin: ee, ...d }, k), !0), b = setInterval(() => {
    a({ t: "ready" }, r) || (clearInterval(b), t.close());
  }, 300), g = () => {
    clearInterval(b), setTimeout(() => t.close(), 600);
  };
  e.addEventListener("message", (d) => {
    if (p || d.source !== s || !d.data || typeof d.data != "object" || d.data.bitlogin !== ee || d.data.t !== "ask" || d.origin !== r || !ae(o, d.origin)) return;
    p = !0, clearInterval(b);
    const k = d.origin, m = Fe(d.data);
    if (!m)
      return a({ t: "failed", why: "That isn't something BitLogin's passkey window does." }, k), g();
    t.say(Ke(k, m.ask));
    let C = !1;
    const R = async () => {
      const Y = Date.now();
      try {
        const y = await n(m.ask, m.id);
        a(y ? { t: "done", ...y } : { t: "failed", why: "This passkey or browser doesn't give what BitLogin needs. Use your password or PIN." }, k), t.say(y ? "Done. This window closes." : "This passkey can't be used for that."), g();
      } catch (y) {
        const E = y instanceof Error ? y.name : "";
        if (E === "NotAllowedError" && !C && Date.now() - Y < Ue) {
          C = !0, t.needPress(() => void R());
          return;
        }
        a({ t: "failed", name: E, why: E === "NotAllowedError" ? "The passkey prompt was cancelled or timed out." : y instanceof Error ? y.message : "The passkey didn't work." }, k), t.say("Nothing was used. This window closes."), g();
      }
    };
    R();
  }), a({ t: "ready" }, r);
}
function nt(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const n = () => t.inClient ? te(window) : t.viaPanel ? te(e) : Array.from({ length: e.frames.length }, (p, a) => e.frames[a]), s = location.origin, o = crypto.getRandomValues(new Uint8Array(12)), r = Array.from(o, (p) => p.toString(16).padStart(2, "0")).join("");
  return new Promise((p) => {
    let a = null, b = !1, g = null, d = !1, k = null, m = null;
    const C = () => {
      if (!a)
        try {
          for (const w of n()) w.postMessage(P({ t: "hello", nonce: r }), s);
        } catch {
        }
    }, R = setInterval(C, 350), Y = setTimeout(() => {
      clearInterval(R), b || (b = !0, window.removeEventListener("message", y), p(null));
    }, t.timeoutMs ?? 6e3), y = (w) => {
      if (w.origin !== s || !w.source || w.source === window) return;
      const l = ke(w.data);
      if (!(!l || l.nonce !== r)) {
        if (l.t === "done" && a && w.source === a) return void g?.(l.ok, l.forVisit === !0);
        if (l.t === "guestSealed" && a && w.source === a) return void k?.(l.sealed);
        if (l.t === "frame" && E.set(w.source, l), l.t === "frame" && a) return void m?.(w.source, l);
        l.t !== "frame" || a || t.world && l.world !== t.world || O.some((u) => u.source === w.source) || (O.push({ source: w.source, msg: l }), O.length === 1 && setTimeout(de, 250));
      }
    }, E = /* @__PURE__ */ new Map(), O = [], de = () => {
      if (a || b) return;
      const w = (t.prefer === "world" ? O.find((i) => !i.msg.wants && (i.msg.guest || i.msg.family)) ?? O.find((i) => !i.msg.wants) : O.find((i) => i.msg.ask) ?? O.find((i) => i.msg.wants)) ?? O[0], l = w.msg;
      a = w.source, clearInterval(R), clearTimeout(Y), b = !0;
      const { world: u } = l;
      let U = l.recipient, F = l;
      const X = (i) => t.prefer === "world" && !F.family && i.world === u && !i.wants && i.family === !0, fe = !!l.wants, Z = async (i) => {
        const v = new Promise((h) => {
          g = (A, T) => {
            A && (d = T), h(A ? "taken" : "refused");
          }, setTimeout(() => h("silent"), 8e3);
        });
        a.postMessage(P({ t: "grant", nonce: r, world: u, sealed: i }), s);
        const f = await v;
        return f === "taken" && window.removeEventListener("message", y), f;
      }, L = l.wants && G(u, l.wants) ? l.wants : null, me = l.turnedDown === !0 || !!l.wants && !L, D = L ? [] : l.has ?? [], V = L ? [] : (l.more ?? []).filter((i) => !D.includes(i)), j = Ae(u), I = L ? l.family === !0 && j && H(j) ? j : "" : V.length || D.length ? "" : j;
      p({
        site: u,
        wants: L,
        known: oe(u) !== null,
        family: I,
        knownFamily: I ? H(I) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: l.family === !0 && !!I && H(I),
        turnedDown: me,
        more: V,
        has: D,
        local: !!L && ve(u) && [...L.sign, ...L.read].some((i) => be.includes(i)),
        ask: l.ask ?? null,
        askedAs: l.ask ? l.pubkey ?? null : null,
        async answer(i) {
          const v = new Promise((h) => {
            g = h, setTimeout(() => h(!1), 8e3);
          });
          a.postMessage(P({ t: "answer", nonce: r, world: u, ...i ?? {} }), s);
          const f = await v;
          return window.removeEventListener("message", y), f;
        },
        get recipient() {
          return U;
        },
        get guest() {
          return F.guest === !0;
        },
        get vr() {
          return F.vr === !0;
        },
        sealGuest(i) {
          const v = new Promise((f) => {
            k = f, setTimeout(() => f(null), 8e3);
          });
          return a.postMessage(P({ t: "guestSeal", nonce: r, world: u, to: i }), s), v;
        },
        async passOn(i) {
          return await Z(i) === "taken";
        },
        tryPassOn: Z,
        worldSet(i = 1500) {
          return new Promise((v) => {
            let f = !1;
            for (const [c, N] of E)
              if (c !== a && X(N)) {
                a = c, F = N;
                break;
              }
            const h = (c) => {
              m = null, clearInterval(B), clearTimeout(S), v(c);
            }, A = () => {
              if (!f) return;
              const c = ne(u, [...E.values()], T());
              c.t !== "wait" && h(c.t === "set" ? c.set : null);
            }, T = () => {
              try {
                return n().filter((c) => !E.has(c)).length;
              } catch {
                return 0;
              }
            };
            m = (c, N) => {
              c !== a && X(N) && (a = c, f = !1), c === a && N.world === u && (U = N.recipient, F = N, f = !0), A();
            };
            const _ = () => {
              try {
                for (const c of n()) c.postMessage(P({ t: "hello", nonce: r }), s);
              } catch {
              }
            }, B = setInterval(_, 350), S = setTimeout(() => {
              const c = ne(u, [...E.values()]);
              h(c.t === "set" ? c.set : null);
            }, i);
            _();
          });
        },
        get forVisit() {
          return d;
        },
        findAgain(i = 6e3) {
          return new Promise((v) => {
            let f = !1, h = null;
            const A = (S) => {
              m = null, clearInterval(_), clearTimeout(B), h && clearTimeout(h), v(S);
            };
            m = (S, c) => {
              if (c.world === u) {
                if (c.recipient === U)
                  return a = S, A("same");
                if (S === a) return A("new");
                !!c.wants === fe && (f = !0, h ??= setTimeout(() => A("new"), 500));
              }
            };
            const T = () => {
              try {
                for (const S of n()) S.postMessage(P({ t: "hello", nonce: r }), s);
              } catch {
              }
            }, _ = setInterval(T, 350), B = setTimeout(() => A(f ? "new" : "none"), i);
            T();
          });
        },
        hold(i) {
          a.postMessage(P({ t: "held", nonce: r, world: u, receipts: i }), s);
        },
        async grant(i, v, f, h, A) {
          const T = h === !0 && f === !0 && !!I, _ = await i.exportHandoff(U, L ? { site: u, permissions: L } : void 0, u, f === !0, T ? I : void 0, T ? void 0 : A === !0 && V.length ? [...D, ...V] : D.length ? D : void 0), B = new Promise((c) => {
            g = c, setTimeout(() => c(!1), 8e3);
          });
          a.postMessage(P({ t: "grant", nonce: r, world: u, sealed: _, ...v ? { name: v } : {} }), s);
          const S = await B;
          return window.removeEventListener("message", y), S;
        }
      });
    };
    window.addEventListener("message", y), C();
  });
}
export {
  Et as ACCOUNT_NAME,
  Tt as ACCOUNT_OPEN,
  ot as LOOK_PARTS,
  at as LOOK_WORDS,
  _t as MAKE_CODE_MS,
  Mt as PAIRING_PAUSED,
  Ie as PANEL_CLIENTS,
  Ct as PAUSED_WORDS,
  Rt as SCAN_WAIT_MS,
  pe as SIGN_LIMITS,
  Ft as TookTooLong,
  Zt as VR_CHOICES,
  en as VR_WAY,
  tn as VR_WITH_SET,
  Bt as accountPageOk,
  it as applyChange,
  Pt as askLockDevice,
  vt as askStorageAccess,
  bt as askStorageHandle,
  Ze as declineFamily,
  ze as describeAllowed,
  ht as describeAsked,
  lt as describePermissions,
  Kt as deviceLabel,
  et as familyDeclined,
  we as familyDomain,
  Ae as familyOf,
  Ge as familyOffer,
  nt as findEmbeddedSigner,
  At as grantedStorageHandle,
  xt as headsetPagesFor,
  Ut as headsetPairUrl,
  $ as inFamily,
  It as inHeadsetBrowser,
  ct as isSignInAddress,
  ut as keepersOf,
  oe as knownAppName,
  nn as knownAppsIn,
  H as knownFamily,
  Ce as loadAllowed,
  dt as lookLines,
  Vt as normalizeCode,
  jt as numberChoices,
  Ht as pairUrl,
  $e as panelClientAllowed,
  Qe as panelMessage,
  Nt as passkeyStoresLine,
  Wt as phoneAddress,
  Yt as qrNumberChoices,
  ft as readLookNote,
  mt as readOwnerList,
  $t as readPairLink,
  Je as readPanelControl,
  Ne as readPanelHello,
  Jt as readQrText,
  wt as readTypedAddress,
  Xe as recordAllowed,
  qe as removeAllowed,
  zt as renderQrSvg,
  pt as resolveOwnerList,
  Re as saveAllowed,
  gt as scopeOf,
  tt as servePasskeyWindow,
  Qt as showQrNumber,
  Lt as storageAccessState,
  sn as vrAllowedFor,
  Gt as within
};
