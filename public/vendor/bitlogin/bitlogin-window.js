import { f as me, B as we } from "./bitlogin-shared-BzDqIMJF.js";
import { d as nt, e as rt, g as at, l as ot } from "./bitlogin-shared-BzDqIMJF.js";
import { a1 as Q, av as K, aw as pe, au as ge, a0 as G, ax as re, ay as $, y as ye, A as ke, az as he, z as q, ak as ve, at as E, aA as be, aB as Ae } from "./bitlogin-shared-BFCcnf05.js";
import { aC as lt, a9 as ct, W as ut, aD as dt, a7 as ft, j as mt, aE as wt, aF as pt, Q as gt, aG as yt, aH as kt, V as ht, aI as vt, aJ as bt, X as At } from "./bitlogin-shared-BFCcnf05.js";
import { f as Z } from "./bitlogin-shared-BRGA1Icv.js";
import { A as Et, a as Lt, b as Tt, c as It, d as Pt, P as _t, e as Nt, g as Dt, p as Mt, h as Ot, i as Ct } from "./bitlogin-shared-BRGA1Icv.js";
import { b as Ft, c as Rt, g as Ut, l as xt, p as Kt, s as Ht } from "./bitlogin-shared-nnVoJ1vN.js";
import { a as Vt, i as jt } from "./bitlogin-shared-D9CV5URU.js";
import { m as ae, M as Se, a as oe } from "./bitlogin-shared-Dqo13Yj8.js";
import { b as Gt, P as $t, c as Jt, S as Qt, d as zt, T as Xt, e as qt, f as Zt, h as es, g as ts, n as ss, i as ns, p as rs, j as as, q as os, r as is, k as ls, s as cs, w as us } from "./bitlogin-shared-Dqo13Yj8.js";
import { renderQrSvg as fs } from "./bitlogin-qr.js";
import { P as ee, a as Ee, l as Le, b as Te, c as Ie, C as Pe } from "./bitlogin-shared-CDxlSYAg.js";
import { d as ws, p as ps, t as gs } from "./bitlogin-shared-CDxlSYAg.js";
import { e as ks, f as hs, g as vs, k as bs, v as As } from "./bitlogin-shared-o3LCi0Ku.js";
import { f as _e } from "./bitlogin-shared-PoPVOL8o.js";
function te(t, e, s = 0) {
  const n = e.filter((o) => o.world === t);
  for (const o of n) if (o.wants && Q(t, o.wants)) return { t: "set", set: o.wants };
  return n.some((o) => !o.wants && !o.family && !o.turnedDown && !o.more?.length && !o.has?.length) || s > 0 ? { t: "wait" } : { t: "none" };
}
const ie = "bitlogin:allowed-sites:v1", O = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, se = /^[0-9a-f]{64}$/u, Ne = /^[0-9a-f]{32}$/u, ne = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function J(t) {
  if (!t || typeof t != "object") return null;
  const e = t, s = K(e.site), n = s || (typeof e.site == "string" && e.site.includes("*") ? "" : ye(e.site));
  if (!n || n !== e.site || typeof e.pubkey != "string" || !se.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const l = e.wants === void 0 ? void 0 : ke(e.wants);
  if (s && e.wants !== void 0) return null;
  const o = l === null || l !== void 0 && !Q(n, l), y = e.wants?.appData, r = o && Array.isArray(y) ? y.filter((b) => typeof b == "string").map((b) => he(b)).filter(Boolean).slice(0, 8) : [], A = s && Array.isArray(e.members) ? [...new Set(e.members.filter((b) => $(b, s)))].slice(0, O.members) : [], k = typeof e.device == "string" && Ne.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !k) return null;
  const m = k && typeof e.deviceKey == "string" && se.test(e.deviceKey) ? e.deviceKey : void 0, v = k && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: n, ...A.length ? { members: A } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...l && !o ? { wants: l } : {}, ...o ? { refused: !0, ...r.length ? { hadNames: r } : {} } : {}, ...k ? { device: k, ...v ? { deviceLabel: v } : {}, ...m ? { deviceKey: m } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function De(t, e) {
  if (!t) return [];
  let s;
  try {
    s = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(s) ? s.slice(0, O.entries * 2).map(J).filter((n) => n !== null && n.until + O.keepEndedSec > e).sort((n, l) => l.at - n.at).slice(0, O.entries) : [];
}
function Me(t, e) {
  const s = J(e);
  if (!s) return [...t];
  const n = t.find((o) => ne(o, s));
  return [K(s.site) && n?.members ? J({ ...s, members: [...s.members ?? [], ...n.members] }) ?? s : s, ...t.filter((o) => !ne(o, s))].slice(0, O.entries);
}
function $e(t, e, s, n) {
  return !K(s) || !$(e, s) ? null : t.find((l) => l.pubkey === n && l.remembered && !l.device && l.site !== e && $(l.site, s)) ?? null;
}
function Je(t, e, s, n) {
  return t.filter((l) => !(l.site === e && l.pubkey === s && (l.device ?? "") === (n ?? "")));
}
function Qe(t, e) {
  const s = t.refused === !0 || t.until <= e, n = pe(t.site) || null, l = t.remembered && t.until >= ge.openUntil;
  return {
    known: n ? G(t.site) ? `every site at ${n}` : null : re(t.site),
    family: n,
    ended: s,
    ends: s || l ? null : t.until,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : s ? "Ended." : l ? "Remembered on this device until you take it back here, or sign out there." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
  };
}
const H = () => {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
};
function Oe(t = Date.now() / 1e3, e = H()) {
  try {
    return De(e?.getItem(ie), t);
  } catch {
    return [];
  }
}
function Ce(t, e = H()) {
  try {
    return e?.setItem(ie, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function ze(t, e = H()) {
  return Ce(Me(Oe(t.at, e), t), e);
}
const le = "bitlogin:family-declined:v1", ce = (t) => {
  try {
    const e = JSON.parse(t?.getItem(le) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function Xe(t, e = Date.now() / 1e3, s = H()) {
  if (!K(t)) return !1;
  const n = Math.floor(e), l = Object.fromEntries(Object.entries(ce(s)).filter(([o, y]) => K(o) && typeof y == "number" && y > n));
  l[t] = n + O.familyDeclineSec;
  try {
    return s?.setItem(le, JSON.stringify(l)), !!s;
  } catch {
    return !1;
  }
}
function qe(t, e = Date.now() / 1e3, s = H()) {
  const n = ce(s)[t];
  return typeof n == "number" && n > e;
}
function Be(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (typeof e.ask != "string" || !Ie.includes(e.ask)) return null;
  const s = e.ask;
  return s === "lock-open" ? typeof e.id == "string" && Pe.test(e.id) ? { ask: s, id: e.id } : null : { ask: s };
}
function Fe(t) {
  if (t === oe) return "BitPortal (login.bitportal.network)";
  try {
    return new URL(t).host;
  } catch {
    return "A page";
  }
}
function Re(t, e) {
  const s = {
    "sign-in": "to sign you in",
    "sign-up": "to make your BitLogin account with a new passkey",
    "lock-open": "to open your BitLogin lock",
    "lock-add": "to add this device's unlock to your BitLogin lock"
  };
  return `${Fe(t)} is asking to use your BitLogin passkey ${s[e]}.`;
}
async function Ue(t, e) {
  if (t === "sign-in" || t === "sign-up") {
    const n = await Ee(t === "sign-in" ? "get" : "create");
    if (!n) return null;
    try {
      return { prf: _e(n) };
    } finally {
      n.fill(0);
    }
  }
  if (t === "lock-open") {
    const n = e ? await Le(e) : null;
    return n ? { prf: n } : null;
  }
  const s = await Te();
  return s ? { prf: s.prfOutput, credentialId: s.credentialId } : null;
}
const xe = 400;
function Ke(t, e) {
  if (t === Se) return oe;
  if (e && q(t) && q(e))
    try {
      const s = new URL(e).origin;
      return s !== t && ae(t, s) ? s : "";
    } catch {
      return "";
    }
  return "";
}
function Ze(t, e = window, s = Ue) {
  const n = e.opener;
  if (!n || e.parent !== e) {
    t.say("This window is opened by BitLogin at BitPortal, when you use your passkey there. There is nothing to do here on its own.");
    return;
  }
  const l = e.location.origin, o = Ke(l, e.document?.documentElement?.dataset?.passkeyAsker);
  if (!o) {
    t.say("BitLogin's passkey window answers only BitLogin's own pages.");
    return;
  }
  let y = !1;
  const r = (m, v) => e.opener !== n || n.closed ? !1 : (n.postMessage({ bitlogin: ee, ...m }, v), !0), A = setInterval(() => {
    r({ t: "ready" }, o) || (clearInterval(A), t.close());
  }, 300), k = () => {
    clearInterval(A), setTimeout(() => t.close(), 600);
  };
  e.addEventListener("message", (m) => {
    if (y || m.source !== n || !m.data || typeof m.data != "object" || m.data.bitlogin !== ee || m.data.t !== "ask" || m.origin !== o || !ae(l, m.origin)) return;
    y = !0, clearInterval(A);
    const v = m.origin, b = Be(m.data);
    if (!b)
      return r({ t: "failed", why: "That isn't something BitLogin's passkey window does." }, v), k();
    t.say(Re(v, b.ask));
    let C = !1;
    const L = async () => {
      const W = Date.now();
      try {
        const S = await s(b.ask, b.id);
        r(S ? { t: "done", ...S } : { t: "failed", why: "This passkey or browser doesn't give what BitLogin needs. Use your password or PIN." }, v), t.say(S ? "Done. This window closes." : "This passkey can't be used for that."), k();
      } catch (S) {
        const B = S instanceof Error ? S.name : "";
        if (B === "NotAllowedError" && !C && Date.now() - W < xe) {
          C = !0, t.needPress(() => void L());
          return;
        }
        r({ t: "failed", name: B, why: B === "NotAllowedError" ? "The passkey prompt was cancelled or timed out." : S instanceof Error ? S.message : "The passkey didn't work." }, v), t.say("Nothing was used. This window closes."), k();
      }
    };
    L();
  }), r({ t: "ready" }, o);
}
function et(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const s = () => t.inClient ? Z(window) : t.viaPanel ? Z(e) : Array.from({ length: e.frames.length }, (y, r) => e.frames[r]), n = location.origin, l = crypto.getRandomValues(new Uint8Array(12)), o = Array.from(l, (y) => y.toString(16).padStart(2, "0")).join("");
  return new Promise((y) => {
    let r = null, A = !1, k = null, m = !1, v = () => "shown", b = null, C = null, L = null;
    const W = () => {
      if (!r)
        try {
          for (const w of s()) w.postMessage(E({ t: "hello", nonce: o }), n);
        } catch {
        }
    }, S = setInterval(W, 350), B = setTimeout(() => {
      clearInterval(S), A || (A = !0, window.removeEventListener("message", F), y(null));
    }, t.timeoutMs ?? 6e3), F = (w) => {
      if (w.origin !== n || !w.source || w.source === window) return;
      const i = ve(w.data);
      if (!(!i || i.nonce !== o)) {
        if (i.t === "done" && r && w.source === r) return void k?.(i.ok, i.forVisit === !0);
        if (i.t === "there" && r && w.source === r) return void r.postMessage(E({ t: "there", nonce: o, how: v() }), n);
        if (i.t === "begun" && r && w.source === r) return void b?.(i.ok ? "stands" : "over");
        if (i.t === "guestSealed" && r && w.source === r) return void C?.(i.sealed);
        if (i.t === "frame" && R.set(w.source, i), i.t === "frame" && r) return void L?.(w.source, i);
        i.t !== "frame" || r || t.world && i.world !== t.world || P.some((d) => d.source === w.source) || (P.push({ source: w.source, msg: i }), P.length === 1 && setTimeout(ue, 250));
      }
    }, R = /* @__PURE__ */ new Map(), P = [], ue = () => {
      if (r || A) return;
      const w = (t.prefer === "world" ? P.find((a) => !a.msg.wants && (a.msg.guest || a.msg.family)) ?? P.find((a) => !a.msg.wants) : P.find((a) => a.msg.ask) ?? P.find((a) => a.msg.wants)) ?? P[0], i = w.msg;
      r = w.source, clearInterval(S), clearTimeout(B), A = !0;
      const { world: d } = i;
      let V = i.recipient, U = i;
      const z = (a) => t.prefer === "world" && !U.family && a.world === d && !a.wants && a.family === !0, de = !!i.wants, X = async (a) => {
        const p = new Promise((f) => {
          k = (g, h) => {
            g && (m = h), f(g ? "taken" : "refused");
          }, setTimeout(() => f("silent"), 8e3);
        });
        r.postMessage(E({ t: "grant", nonce: o, world: d, sealed: a }), n);
        const u = await p;
        return u === "taken" && window.removeEventListener("message", F), u;
      }, T = i.wants && Q(d, i.wants) ? i.wants : null, fe = i.turnedDown === !0 || !!i.wants && !T, D = T ? [] : i.has ?? [], j = T ? [] : (i.more ?? []).filter((a) => !D.includes(a)), Y = me(d), _ = T ? i.family === !0 && Y && G(Y) ? Y : "" : j.length || D.length ? "" : Y;
      y({
        site: d,
        wants: T,
        known: re(d) !== null,
        family: _,
        knownFamily: _ ? G(_) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: i.family === !0 && !!_ && G(_),
        turnedDown: fe,
        more: j,
        has: D,
        local: !!T && be(d) && [...T.sign, ...T.read].some((a) => Ae.includes(a)),
        ask: i.ask ?? null,
        askedAs: i.ask ? i.pubkey ?? null : null,
        async backlogPending() {
          const a = i.ask;
          return !r || a?.what !== "backlog" ? !1 : new Promise((p) => {
            const u = (g) => {
              clearTimeout(f), L = null, p(g);
            }, f = setTimeout(() => u(!1), 3e3);
            L = (g, h) => {
              g === r && u(h.world === d && h.pubkey === i.pubkey && h.ask?.what === "backlog" && h.ask.review === a.review);
            }, r.postMessage(E({ t: "hello", nonce: o }), n);
          });
        },
        onHowItStands(a) {
          v = a;
        },
        async begin() {
          if (!i.begins) return "stands";
          const a = window.name;
          window.opener && (window.name = "bitlogin-paying");
          const p = new Promise((f) => {
            b = f, setTimeout(() => f("silent"), we);
          });
          r.postMessage(E({ t: "begin", nonce: o, world: d }), n);
          const u = await p;
          return u !== "stands" && window.opener && (window.name = a), u;
        },
        async answer(a) {
          const p = new Promise((f) => {
            k = f, setTimeout(() => f(!1), 8e3);
          });
          r.postMessage(E({ t: "answer", nonce: o, world: d, ...i.ask?.what === "backlog" ? { review: i.ask.review } : {}, ...a ?? {} }), n);
          const u = await p;
          return window.removeEventListener("message", F), u;
        },
        get recipient() {
          return V;
        },
        get guest() {
          return U.guest === !0;
        },
        get vr() {
          return U.vr === !0;
        },
        sealGuest(a) {
          const p = new Promise((u) => {
            C = u, setTimeout(() => u(null), 8e3);
          });
          return r.postMessage(E({ t: "guestSeal", nonce: o, world: d, to: a }), n), p;
        },
        async passOn(a) {
          return await X(a) === "taken";
        },
        tryPassOn: X,
        worldSet(a = 1500) {
          return new Promise((p) => {
            let u = !1;
            for (const [c, N] of R)
              if (c !== r && z(N)) {
                r = c, U = N;
                break;
              }
            const f = (c) => {
              L = null, clearInterval(x), clearTimeout(I), p(c);
            }, g = () => {
              if (!u) return;
              const c = te(d, [...R.values()], h());
              c.t !== "wait" && f(c.t === "set" ? c.set : null);
            }, h = () => {
              try {
                return s().filter((c) => !R.has(c)).length;
              } catch {
                return 0;
              }
            };
            L = (c, N) => {
              c !== r && z(N) && (r = c, u = !1), c === r && N.world === d && (V = N.recipient, U = N, u = !0), g();
            };
            const M = () => {
              try {
                for (const c of s()) c.postMessage(E({ t: "hello", nonce: o }), n);
              } catch {
              }
            }, x = setInterval(M, 350), I = setTimeout(() => {
              const c = te(d, [...R.values()]);
              f(c.t === "set" ? c.set : null);
            }, a);
            M();
          });
        },
        get forVisit() {
          return m;
        },
        findAgain(a = 6e3) {
          return new Promise((p) => {
            let u = !1, f = null;
            const g = (I) => {
              L = null, clearInterval(M), clearTimeout(x), f && clearTimeout(f), p(I);
            };
            L = (I, c) => {
              if (c.world === d) {
                if (c.recipient === V)
                  return r = I, g("same");
                if (I === r) return g("new");
                !!c.wants === de && (u = !0, f ??= setTimeout(() => g("new"), 500));
              }
            };
            const h = () => {
              try {
                for (const I of s()) I.postMessage(E({ t: "hello", nonce: o }), n);
              } catch {
              }
            }, M = setInterval(h, 350), x = setTimeout(() => g(u ? "new" : "none"), a);
            h();
          });
        },
        hold(a) {
          r.postMessage(E({ t: "held", nonce: o, world: d, receipts: a }), n);
        },
        async grant(a, p, u, f, g) {
          const h = f === !0 && u === !0 && !!_, M = await a.exportHandoff(V, T ? { site: d, permissions: T } : void 0, d, u === !0, h ? _ : void 0, h ? void 0 : g === !0 && j.length ? [...D, ...j] : D.length ? D : void 0), x = new Promise((c) => {
            k = c, setTimeout(() => c(!1), 8e3);
          });
          r.postMessage(E({ t: "grant", nonce: o, world: d, sealed: M, ...p ? { name: p } : {} }), n);
          const I = await x;
          return window.removeEventListener("message", F), I;
        }
      });
    };
    window.addEventListener("message", F), W();
  });
}
export {
  Et as ACCOUNT_NAME,
  Lt as ACCOUNT_OPEN,
  lt as LOOK_PARTS,
  ct as LOOK_WORDS,
  Gt as MAKE_CODE_MS,
  $t as PAIRING_PAUSED,
  Tt as PANEL_BUY_HOSTS,
  It as PANEL_CLIENTS,
  Pt as PANEL_FRAMED_BY,
  _t as PANEL_SITE_MODES,
  Jt as PAUSED_WORDS,
  Qt as SCAN_NUDGE_MS,
  zt as SCAN_WAIT_MS,
  ge as SIGN_LIMITS,
  Xt as TookTooLong,
  ks as VR_CHOICES,
  hs as VR_WAY,
  vs as VR_WITH_SET,
  qt as accountPageOk,
  ut as applyChange,
  Vt as approvalWindowFeatures,
  ws as askLockDevice,
  Ft as askStorageAccess,
  Rt as askStorageHandle,
  Xe as declineFamily,
  Qe as describeAllowed,
  nt as describeAsked,
  rt as describeFollow,
  dt as describeItem,
  ft as describePermissions,
  Zt as deviceLabel,
  mt as encodeNpub,
  qe as familyDeclined,
  pe as familyDomain,
  me as familyOf,
  $e as familyOffer,
  wt as fillStandins,
  et as findEmbeddedSigner,
  at as forgetRefusals,
  Ut as grantedStorageHandle,
  es as headsetPagesFor,
  ts as headsetPairUrl,
  $ as inFamily,
  jt as inHeadsetBrowser,
  pt as isSignInAddress,
  gt as keepersOf,
  re as knownAppName,
  bs as knownAppsIn,
  G as knownFamily,
  xt as leavingWaits,
  Oe as loadAllowed,
  ot as loadRefusals,
  yt as lookLines,
  ss as normalizeCode,
  ns as numberChoices,
  rs as pairUrl,
  Nt as panelClientAllowed,
  Dt as panelFramedBySite,
  Mt as panelMessage,
  ps as passkeyStoresLine,
  Kt as paymentBegins,
  as as phoneAddress,
  os as qrNumberChoices,
  kt as readLookNote,
  ht as readOwnerList,
  is as readPairLink,
  Ot as readPanelControl,
  Ct as readPanelHello,
  ls as readQrText,
  vt as readTypedAddress,
  ze as recordAllowed,
  Je as removeAllowed,
  fs as renderQrSvg,
  bt as resolveOwnerList,
  Ce as saveAllowed,
  At as scopeOf,
  Ze as servePasskeyWindow,
  cs as showQrNumber,
  Ht as storageAccessState,
  gs as tellBrowser,
  As as vrAllowedFor,
  us as within
};
