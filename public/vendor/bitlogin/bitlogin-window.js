import { w as T, y as j, M as I, aE as ne, ac as se, O as _, Q as U, J as M, x as re, W as Y, aF as oe, aq as ie, aw as A, X as ae, Y as le } from "./bitlogin-shared-B8YGawD_.js";
import { aG as _e, ai as Me, a9 as Ce, aH as Te, a7 as Re, aI as Fe, aJ as He, a8 as xe, aK as Ke, aL as je, aa as Ve } from "./bitlogin-shared-B8YGawD_.js";
import { f as ce } from "./bitlogin-shared-DyvQZiqY.js";
import { d as Je } from "./bitlogin-shared-DyvQZiqY.js";
import { a as Ye, b as Ge, g as $e, s as Be } from "./bitlogin-shared-D5XTqJvL.js";
import { a as Xe, b as qe, d as ze, n as Ze, c as et, p as tt } from "./bitlogin-shared-ocKLywae.js";
import { renderQrSvg as st } from "./bitlogin-qr.js";
import { e as ot, f as it, g as at, k as lt, v as ct } from "./bitlogin-shared-lzEZNit_.js";
import { a as dt } from "./bitlogin-shared-CnLchn3w.js";
const R = "bitlogin-panel", F = 1, ue = [
  "https://portal.bitblocks.network",
  // BitPortal's new address (the owner, 2026-12-04/05), and its www name.
  "https://bitportal.network",
  "https://www.bitportal.network"
];
function be(t, e) {
  const n = T(t);
  return n ? j(e) ? j(n) : ue.includes(n) : !1;
}
function he(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== R || e.v !== F) return null;
  if (e.t === "hide") return { t: "hide" };
  if (e.t !== "show") return null;
  const n = de({ ...e, t: "hello" });
  if (!n) return null;
  const { t: s, ...r } = n;
  return { t: "show", ...r };
}
function ke(t) {
  return { bitlogin: R, v: F, ...t };
}
function de(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== R || e.v !== F || e.t !== "hello") return null;
  const n = e.mode === void 0 ? e.world === void 0 ? "account" : "ask" : e.mode;
  if (n !== "ask" && n !== "switch" && n !== "account" && n !== "files" && n !== "wallet" && n !== "library" && n !== "secure") return null;
  let s;
  return e.world !== void 0 && (s = T(e.world), !s) || (n === "ask" || n === "switch") && !s ? null : { t: "hello", mode: n, ...s ? { world: s } : {} };
}
function V(t) {
  const e = [];
  try {
    const n = t.parent;
    for (let s = 0; s < n.frames.length; s++) {
      const r = n.frames[s];
      if (r !== t) {
        e.push(r);
        for (let i = 0; i < r.frames.length; i++) e.push(r.frames[i]);
      }
    }
  } catch {
  }
  return e;
}
const G = "bitlogin:allowed-sites:v1", L = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, W = /^[0-9a-f]{64}$/u, fe = /^[0-9a-f]{32}$/u, J = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function C(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = I(e.site), s = n || (typeof e.site == "string" && e.site.includes("*") ? "" : T(e.site));
  if (!s || s !== e.site || typeof e.pubkey != "string" || !W.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const r = e.wants === void 0 ? void 0 : re(e.wants);
  if (n && e.wants !== void 0) return null;
  const i = r === null || r !== void 0 && !Y(s, r), d = e.wants?.appData, l = i && Array.isArray(d) ? d.filter((p) => typeof p == "string").map((p) => oe(p)).filter(Boolean).slice(0, 8) : [], v = n && Array.isArray(e.members) ? [...new Set(e.members.filter((p) => M(p, n)))].slice(0, L.members) : [], f = typeof e.device == "string" && fe.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !f) return null;
  const S = f && typeof e.deviceKey == "string" && W.test(e.deviceKey) ? e.deviceKey : void 0, E = f && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: s, ...v.length ? { members: v } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...r && !i ? { wants: r } : {}, ...i ? { refused: !0, ...l.length ? { hadNames: l } : {} } : {}, ...f ? { device: f, ...E ? { deviceLabel: E } : {}, ...S ? { deviceKey: S } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function me(t, e) {
  if (!t) return [];
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(n) ? n.slice(0, L.entries * 2).map(C).filter((s) => s !== null && s.until + L.keepEndedSec > e).sort((s, r) => r.at - s.at).slice(0, L.entries) : [];
}
function we(t, e) {
  const n = C(e);
  if (!n) return [...t];
  const s = t.find((i) => J(i, n));
  return [I(n.site) && s?.members ? C({ ...n, members: [...n.members ?? [], ...s.members] }) ?? n : n, ...t.filter((i) => !J(i, n))].slice(0, L.entries);
}
function Ae(t, e, n, s) {
  return !I(n) || !M(e, n) ? null : t.find((r) => r.pubkey === s && r.remembered && !r.device && r.site !== e && M(r.site, n)) ?? null;
}
function Le(t, e, n, s) {
  return t.filter((r) => !(r.site === e && r.pubkey === n && (r.device ?? "") === (s ?? "")));
}
function Se(t, e) {
  const n = t.refused === !0 || t.until <= e, s = ne(t.site) || null, r = t.remembered && t.until >= se.openUntil;
  return {
    known: s ? _(t.site) ? `every site at ${s}` : null : U(t.site),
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
function pe(t = Date.now() / 1e3, e = D()) {
  try {
    return me(e?.getItem(G), t);
  } catch {
    return [];
  }
}
function ge(t, e = D()) {
  try {
    return e?.setItem(G, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function Ee(t, e = D()) {
  return ge(we(pe(t.at, e), t), e);
}
const $ = "bitlogin:family-declined:v1", B = (t) => {
  try {
    const e = JSON.parse(t?.getItem($) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function Oe(t, e = Date.now() / 1e3, n = D()) {
  if (!I(t)) return !1;
  const s = Math.floor(e), r = Object.fromEntries(Object.entries(B(n)).filter(([i, d]) => I(i) && typeof d == "number" && d > s));
  r[t] = s + L.familyDeclineSec;
  try {
    return n?.setItem($, JSON.stringify(r)), !!n;
  } catch {
    return !1;
  }
}
function Ie(t, e = Date.now() / 1e3, n = D()) {
  const s = B(n)[t];
  return typeof s == "number" && s > e;
}
function De(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const n = () => t.inClient ? V(window) : t.viaPanel ? V(e) : Array.from({ length: e.frames.length }, (d, l) => e.frames[l]), s = location.origin, r = crypto.getRandomValues(new Uint8Array(12)), i = Array.from(r, (d) => d.toString(16).padStart(2, "0")).join("");
  return new Promise((d) => {
    let l = null, v = !1, f = null, S = null;
    const E = () => {
      if (!l)
        try {
          for (const u of n()) u.postMessage(A({ t: "hello", nonce: i }), s);
        } catch {
        }
    }, p = setInterval(E, 350), Q = setTimeout(() => {
      clearInterval(p), v || (v = !0, window.removeEventListener("message", O), d(null));
    }, t.timeoutMs ?? 6e3), O = (u) => {
      if (u.origin !== s || !u.source || u.source === window) return;
      const o = ie(u.data);
      if (!(!o || o.nonce !== i)) {
        if (o.t === "done" && l && u.source === l) return void f?.(o.ok);
        if (o.t === "guestSealed" && l && u.source === l) return void S?.(o.sealed);
        o.t !== "frame" || l || t.world && o.world !== t.world || y.some((c) => c.source === u.source) || (y.push({ source: u.source, msg: o }), y.length === 1 && setTimeout(X, 250));
      }
    }, y = [], X = () => {
      if (l || v) return;
      const u = (t.prefer === "world" ? y.find((a) => !a.msg.wants) : y.find((a) => a.msg.ask) ?? y.find((a) => a.msg.wants)) ?? y[0], o = u.msg;
      l = u.source, clearInterval(p), clearTimeout(Q), v = !0;
      const { world: c, recipient: H } = o, m = o.wants && Y(c, o.wants) ? o.wants : null, q = o.turnedDown === !0 || !!o.wants && !m, k = m ? [] : o.has ?? [], N = m ? [] : (o.more ?? []).filter((a) => !k.includes(a)), P = ce(c), b = m ? o.family === !0 && P && _(P) ? P : "" : N.length || k.length ? "" : P;
      d({
        site: c,
        wants: m,
        known: U(c) !== null,
        family: b,
        knownFamily: b ? _(b) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: o.family === !0 && !!b && _(b),
        turnedDown: q,
        more: N,
        has: k,
        local: !!m && ae(c) && [...m.sign, ...m.read].some((a) => le.includes(a)),
        ask: o.ask ?? null,
        askedAs: o.ask ? o.pubkey ?? null : null,
        async answer(a) {
          const g = new Promise((h) => {
            f = h, setTimeout(() => h(!1), 8e3);
          });
          l.postMessage(A({ t: "answer", nonce: i, world: c, ...a ?? {} }), s);
          const w = await g;
          return window.removeEventListener("message", O), w;
        },
        recipient: H,
        guest: o.guest === !0,
        vr: o.vr === !0,
        sealGuest(a) {
          const g = new Promise((w) => {
            S = w, setTimeout(() => w(null), 8e3);
          });
          return l.postMessage(A({ t: "guestSeal", nonce: i, world: c, to: a }), s), g;
        },
        async passOn(a) {
          const g = new Promise((h) => {
            f = h, setTimeout(() => h(!1), 8e3);
          });
          l.postMessage(A({ t: "grant", nonce: i, world: c, sealed: a }), s);
          const w = await g;
          return w && window.removeEventListener("message", O), w;
        },
        hold(a) {
          l.postMessage(A({ t: "held", nonce: i, world: c, receipts: a }), s);
        },
        async grant(a, g, w, h, z) {
          const x = h === !0 && w === !0 && !!b, Z = await a.exportHandoff(H, m ? { site: c, permissions: m } : void 0, c, w === !0, x ? b : void 0, x ? void 0 : z === !0 && N.length ? [...k, ...N] : k.length ? k : void 0), ee = new Promise((K) => {
            f = K, setTimeout(() => K(!1), 8e3);
          });
          l.postMessage(A({ t: "grant", nonce: i, world: c, sealed: Z, ...g ? { name: g } : {} }), s);
          const te = await ee;
          return window.removeEventListener("message", O), te;
        }
      });
    };
    window.addEventListener("message", O), E();
  });
}
export {
  _e as LOOK_PARTS,
  Me as LOOK_WORDS,
  Xe as PAIRING_PAUSED,
  ue as PANEL_CLIENTS,
  qe as PAUSED_WORDS,
  se as SIGN_LIMITS,
  ot as VR_CHOICES,
  it as VR_WAY,
  at as VR_WITH_SET,
  Ce as applyChange,
  dt as askLockDevice,
  Ye as askStorageAccess,
  Ge as askStorageHandle,
  Oe as declineFamily,
  Se as describeAllowed,
  Je as describeAsked,
  Te as describePermissions,
  ze as deviceLabel,
  Ie as familyDeclined,
  ne as familyDomain,
  ce as familyOf,
  Ae as familyOffer,
  De as findEmbeddedSigner,
  $e as grantedStorageHandle,
  M as inFamily,
  Re as keepersOf,
  U as knownAppName,
  lt as knownAppsIn,
  _ as knownFamily,
  pe as loadAllowed,
  Fe as lookLines,
  Ze as normalizeCode,
  et as numberChoices,
  tt as pairUrl,
  be as panelClientAllowed,
  ke as panelMessage,
  He as readLookNote,
  xe as readOwnerList,
  he as readPanelControl,
  de as readPanelHello,
  Ke as readTypedAddress,
  Ee as recordAllowed,
  Le as removeAllowed,
  st as renderQrSvg,
  je as resolveOwnerList,
  ge as saveAllowed,
  Ve as scopeOf,
  Be as storageAccessState,
  ct as vrAllowedFor
};
