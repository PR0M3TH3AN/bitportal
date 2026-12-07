import { w as R, y as H, I, au as te, a7 as ne, J as _, K as W, O as M, x as re, ac as J, av as se, ao as oe, as as A, aw as ie, ax as ae } from "./bitlogin-shared-DFnA1kCu.js";
import { ay as _e, ag as Me, a4 as Ce, az as Re, a2 as Te, aA as Fe, aB as xe, a3 as Ke, aC as je, a5 as He } from "./bitlogin-shared-DFnA1kCu.js";
import { f as le } from "./bitlogin-shared-CZo0FnQ2.js";
import { d as Ue } from "./bitlogin-shared-CZo0FnQ2.js";
import { P as Je, a as Be, d as Ye, n as $e, b as Ge, p as ze } from "./bitlogin-shared-Dhfo3snU.js";
import { r as Xe } from "./bitlogin-shared-CjWz8W3w.js";
import { e as Ze, f as et, g as tt, k as nt, v as rt } from "./bitlogin-shared-CsNw1JGs.js";
import { a as ot } from "./bitlogin-shared-w6wnIZ-3.js";
const T = "bitlogin-panel", F = 1, ue = [
  "https://portal.bitblocks.network",
  // BitPortal's new address (the owner, 2026-12-04/05), and its www name.
  "https://bitportal.network",
  "https://www.bitportal.network"
];
function he(t, e) {
  const n = R(t);
  return n ? H(e) ? H(n) : ue.includes(n) : !1;
}
function be(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== T || e.v !== F) return null;
  if (e.t === "hide") return { t: "hide" };
  if (e.t !== "show") return null;
  const n = ce({ ...e, t: "hello" });
  if (!n) return null;
  const { t: r, ...s } = n;
  return { t: "show", ...s };
}
function ke(t) {
  return { bitlogin: T, v: F, ...t };
}
function ce(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== T || e.v !== F || e.t !== "hello") return null;
  const n = e.mode === void 0 ? e.world === void 0 ? "account" : "ask" : e.mode;
  if (n !== "ask" && n !== "switch" && n !== "account" && n !== "files" && n !== "wallet" && n !== "library" && n !== "secure") return null;
  let r;
  return e.world !== void 0 && (r = R(e.world), !r) || (n === "ask" || n === "switch") && !r ? null : { t: "hello", mode: n, ...r ? { world: r } : {} };
}
function de(t) {
  const e = [];
  try {
    const n = t.parent;
    for (let r = 0; r < n.frames.length; r++) {
      const s = n.frames[r];
      if (s !== t) {
        e.push(s);
        for (let i = 0; i < s.frames.length; i++) e.push(s.frames[i]);
      }
    }
  } catch {
  }
  return e;
}
const B = "bitlogin:allowed-sites:v1", L = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, V = /^[0-9a-f]{64}$/u, fe = /^[0-9a-f]{32}$/u, U = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function C(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = I(e.site), r = n || (typeof e.site == "string" && e.site.includes("*") ? "" : R(e.site));
  if (!r || r !== e.site || typeof e.pubkey != "string" || !V.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const s = e.wants === void 0 ? void 0 : re(e.wants);
  if (n && e.wants !== void 0) return null;
  const i = s === null || s !== void 0 && !J(r, s), d = e.wants?.appData, l = i && Array.isArray(d) ? d.filter((p) => typeof p == "string").map((p) => se(p)).filter(Boolean).slice(0, 8) : [], v = n && Array.isArray(e.members) ? [...new Set(e.members.filter((p) => M(p, n)))].slice(0, L.members) : [], f = typeof e.device == "string" && fe.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !f) return null;
  const E = f && typeof e.deviceKey == "string" && V.test(e.deviceKey) ? e.deviceKey : void 0, S = f && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: r, ...v.length ? { members: v } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...s && !i ? { wants: s } : {}, ...i ? { refused: !0, ...l.length ? { hadNames: l } : {} } : {}, ...f ? { device: f, ...S ? { deviceLabel: S } : {}, ...E ? { deviceKey: E } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function me(t, e) {
  if (!t) return [];
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(n) ? n.slice(0, L.entries * 2).map(C).filter((r) => r !== null && r.until + L.keepEndedSec > e).sort((r, s) => s.at - r.at).slice(0, L.entries) : [];
}
function we(t, e) {
  const n = C(e);
  if (!n) return [...t];
  const r = t.find((i) => U(i, n));
  return [I(n.site) && r?.members ? C({ ...n, members: [...n.members ?? [], ...r.members] }) ?? n : n, ...t.filter((i) => !U(i, n))].slice(0, L.entries);
}
function Ae(t, e, n, r) {
  return !I(n) || !M(e, n) ? null : t.find((s) => s.pubkey === r && s.remembered && !s.device && s.site !== e && M(s.site, n)) ?? null;
}
function Le(t, e, n, r) {
  return t.filter((s) => !(s.site === e && s.pubkey === n && (s.device ?? "") === (r ?? "")));
}
function Ee(t, e) {
  const n = t.refused === !0 || t.until <= e, r = te(t.site) || null, s = t.remembered && t.until >= ne.openUntil;
  return {
    known: r ? _(t.site) ? `every site at ${r}` : null : W(t.site),
    family: r,
    ended: n,
    ends: n || s ? null : t.until,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : n ? "Ended." : s ? "Remembered on this device until you take it back here, or sign out there." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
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
    return me(e?.getItem(B), t);
  } catch {
    return [];
  }
}
function ge(t, e = D()) {
  try {
    return e?.setItem(B, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function Se(t, e = D()) {
  return ge(we(pe(t.at, e), t), e);
}
const Y = "bitlogin:family-declined:v1", $ = (t) => {
  try {
    const e = JSON.parse(t?.getItem(Y) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function Oe(t, e = Date.now() / 1e3, n = D()) {
  if (!I(t)) return !1;
  const r = Math.floor(e), s = Object.fromEntries(Object.entries($(n)).filter(([i, d]) => I(i) && typeof d == "number" && d > r));
  s[t] = r + L.familyDeclineSec;
  try {
    return n?.setItem(Y, JSON.stringify(s)), !!n;
  } catch {
    return !1;
  }
}
function Ie(t, e = Date.now() / 1e3, n = D()) {
  const r = $(n)[t];
  return typeof r == "number" && r > e;
}
function De(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const n = () => t.inClient ? de(window) : Array.from({ length: e.frames.length }, (d, l) => e.frames[l]), r = location.origin, s = crypto.getRandomValues(new Uint8Array(12)), i = Array.from(s, (d) => d.toString(16).padStart(2, "0")).join("");
  return new Promise((d) => {
    let l = null, v = !1, f = null, E = null;
    const S = () => {
      if (!l)
        try {
          for (const c of n()) c.postMessage(A({ t: "hello", nonce: i }), r);
        } catch {
        }
    }, p = setInterval(S, 350), G = setTimeout(() => {
      clearInterval(p), v || (v = !0, window.removeEventListener("message", O), d(null));
    }, t.timeoutMs ?? 6e3), O = (c) => {
      if (c.origin !== r || !c.source || c.source === window) return;
      const o = oe(c.data);
      if (!(!o || o.nonce !== i)) {
        if (o.t === "done" && l && c.source === l) return void f?.(o.ok);
        if (o.t === "guestSealed" && l && c.source === l) return void E?.(o.sealed);
        o.t !== "frame" || l || t.world && o.world !== t.world || y.some((u) => u.source === c.source) || (y.push({ source: c.source, msg: o }), y.length === 1 && setTimeout(z, 250));
      }
    }, y = [], z = () => {
      if (l || v) return;
      const c = (t.prefer === "world" ? y.find((a) => !a.msg.wants) : y.find((a) => a.msg.ask) ?? y.find((a) => a.msg.wants)) ?? y[0], o = c.msg;
      l = c.source, clearInterval(p), clearTimeout(G), v = !0;
      const { world: u, recipient: x } = o, m = o.wants && J(u, o.wants) ? o.wants : null, Q = o.turnedDown === !0 || !!o.wants && !m, k = m ? [] : o.has ?? [], N = m ? [] : (o.more ?? []).filter((a) => !k.includes(a)), P = le(u), h = m ? o.family === !0 && P && _(P) ? P : "" : N.length || k.length ? "" : P;
      d({
        site: u,
        wants: m,
        known: W(u) !== null,
        family: h,
        knownFamily: h ? _(h) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: o.family === !0 && !!h && _(h),
        turnedDown: Q,
        more: N,
        has: k,
        local: !!m && ie(u) && [...m.sign, ...m.read].some((a) => ae.includes(a)),
        ask: o.ask ?? null,
        askedAs: o.ask ? o.pubkey ?? null : null,
        async answer(a) {
          const g = new Promise((b) => {
            f = b, setTimeout(() => b(!1), 8e3);
          });
          l.postMessage(A({ t: "answer", nonce: i, world: u, ...a ?? {} }), r);
          const w = await g;
          return window.removeEventListener("message", O), w;
        },
        recipient: x,
        guest: o.guest === !0,
        vr: o.vr === !0,
        sealGuest(a) {
          const g = new Promise((w) => {
            E = w, setTimeout(() => w(null), 8e3);
          });
          return l.postMessage(A({ t: "guestSeal", nonce: i, world: u, to: a }), r), g;
        },
        async passOn(a) {
          const g = new Promise((b) => {
            f = b, setTimeout(() => b(!1), 8e3);
          });
          l.postMessage(A({ t: "grant", nonce: i, world: u, sealed: a }), r);
          const w = await g;
          return window.removeEventListener("message", O), w;
        },
        hold(a) {
          l.postMessage(A({ t: "held", nonce: i, world: u, receipts: a }), r);
        },
        async grant(a, g, w, b, X) {
          const K = b === !0 && w === !0 && !!h, q = await a.exportHandoff(x, m ? { site: u, permissions: m } : void 0, u, w === !0, K ? h : void 0, K ? void 0 : X === !0 && N.length ? [...k, ...N] : k.length ? k : void 0), Z = new Promise((j) => {
            f = j, setTimeout(() => j(!1), 8e3);
          });
          l.postMessage(A({ t: "grant", nonce: i, world: u, sealed: q, ...g ? { name: g } : {} }), r);
          const ee = await Z;
          return window.removeEventListener("message", O), ee;
        }
      });
    };
    window.addEventListener("message", O), S();
  });
}
export {
  _e as LOOK_PARTS,
  Me as LOOK_WORDS,
  Je as PAIRING_PAUSED,
  ue as PANEL_CLIENTS,
  Be as PAUSED_WORDS,
  ne as SIGN_LIMITS,
  Ze as VR_CHOICES,
  et as VR_WAY,
  tt as VR_WITH_SET,
  Ce as applyChange,
  ot as askLockDevice,
  Oe as declineFamily,
  Ee as describeAllowed,
  Ue as describeAsked,
  Re as describePermissions,
  Ye as deviceLabel,
  Ie as familyDeclined,
  te as familyDomain,
  le as familyOf,
  Ae as familyOffer,
  De as findEmbeddedSigner,
  M as inFamily,
  Te as keepersOf,
  W as knownAppName,
  nt as knownAppsIn,
  _ as knownFamily,
  pe as loadAllowed,
  Fe as lookLines,
  $e as normalizeCode,
  Ge as numberChoices,
  ze as pairUrl,
  he as panelClientAllowed,
  ke as panelMessage,
  xe as readLookNote,
  Ke as readOwnerList,
  be as readPanelControl,
  ce as readPanelHello,
  Se as recordAllowed,
  Le as removeAllowed,
  Xe as renderQrSvg,
  je as resolveOwnerList,
  ge as saveAllowed,
  He as scopeOf,
  rt as vrAllowedFor
};
