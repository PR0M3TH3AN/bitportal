import { w as C, y as H, F as D, al as Z, G as P, H as U, aj as M, x as ee, a7 as $, am as te, ae as ne, ai as k, an as re, ao as se } from "./bitlogin-shared-CaT7YDVQ.js";
import { a2 as Ie, $ as Ne, ap as Pe, Z as Me, _ as _e, aq as Ce, a0 as Fe } from "./bitlogin-shared-CaT7YDVQ.js";
import { f as oe } from "./bitlogin-shared-DKoDCV3F.js";
import { d as Te } from "./bitlogin-shared-DKoDCV3F.js";
import { P as xe, a as He, d as Ke, n as Ve, b as Ue, p as $e } from "./bitlogin-shared-CFOHtjef.js";
import { r as Je } from "./bitlogin-shared-CjWz8W3w.js";
import { f as Ye, g as Be, v as qe } from "./bitlogin-shared-DeYp86vo.js";
import { a as Qe } from "./bitlogin-shared-BGnuXweJ.js";
const F = "bitlogin-panel", R = 1, ie = ["https://portal.bitblocks.network"];
function ye(t, e) {
  const n = C(t);
  return n ? H(e) ? H(n) : ie.includes(n) : !1;
}
function ve(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== F || e.v !== R) return null;
  if (e.t === "hide") return { t: "hide" };
  if (e.t !== "show") return null;
  const n = ae({ ...e, t: "hello" });
  if (!n) return null;
  const { t: r, ...s } = n;
  return { t: "show", ...s };
}
function ge(t) {
  return { bitlogin: F, v: R, ...t };
}
function ae(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (e.bitlogin !== F || e.v !== R || e.t !== "hello") return null;
  const n = e.mode === void 0 ? e.world === void 0 ? "account" : "ask" : e.mode;
  if (n !== "ask" && n !== "switch" && n !== "account" && n !== "files" && n !== "wallet" && n !== "library" && n !== "secure") return null;
  let r;
  return e.world !== void 0 && (r = C(e.world), !r) || (n === "ask" || n === "switch") && !r ? null : { t: "hello", mode: n, ...r ? { world: r } : {} };
}
function le(t) {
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
const G = "bitlogin:allowed-sites:v1", A = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, K = /^[0-9a-f]{64}$/u, ue = /^[0-9a-f]{32}$/u, V = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function _(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = D(e.site), r = n || (typeof e.site == "string" && e.site.includes("*") ? "" : C(e.site));
  if (!r || r !== e.site || typeof e.pubkey != "string" || !K.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const s = e.wants === void 0 ? void 0 : ee(e.wants);
  if (n && e.wants !== void 0) return null;
  const i = s === null || s !== void 0 && !$(r, s), c = e.wants?.appData, a = i && Array.isArray(c) ? c.filter((p) => typeof p == "string").map((p) => te(p)).filter(Boolean).slice(0, 8) : [], b = n && Array.isArray(e.members) ? [...new Set(e.members.filter((p) => M(p, n)))].slice(0, A.members) : [], d = typeof e.device == "string" && ue.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !d) return null;
  const E = d && typeof e.deviceKey == "string" && K.test(e.deviceKey) ? e.deviceKey : void 0, L = d && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: r, ...b.length ? { members: b } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...s && !i ? { wants: s } : {}, ...i ? { refused: !0, ...a.length ? { hadNames: a } : {} } : {}, ...d ? { device: d, ...L ? { deviceLabel: L } : {}, ...E ? { deviceKey: E } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function ce(t, e) {
  if (!t) return [];
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(n) ? n.slice(0, A.entries * 2).map(_).filter((r) => r !== null && r.until + A.keepEndedSec > e).sort((r, s) => s.at - r.at).slice(0, A.entries) : [];
}
function de(t, e) {
  const n = _(e);
  if (!n) return [...t];
  const r = t.find((i) => V(i, n));
  return [D(n.site) && r?.members ? _({ ...n, members: [...n.members ?? [], ...r.members] }) ?? n : n, ...t.filter((i) => !V(i, n))].slice(0, A.entries);
}
function be(t, e, n, r) {
  return !D(n) || !M(e, n) ? null : t.find((s) => s.pubkey === r && s.remembered && !s.device && s.site !== e && M(s.site, n)) ?? null;
}
function he(t, e, n, r) {
  return t.filter((s) => !(s.site === e && s.pubkey === n && (s.device ?? "") === (r ?? "")));
}
function ke(t, e) {
  const n = t.refused === !0 || t.until <= e, r = Z(t.site) || null;
  return {
    known: r ? P(t.site) ? `every site at ${r}` : null : U(t.site),
    family: r,
    ended: n,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : n ? "Ended." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
  };
}
const O = () => {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
};
function fe(t = Date.now() / 1e3, e = O()) {
  try {
    return ce(e?.getItem(G), t);
  } catch {
    return [];
  }
}
function me(t, e = O()) {
  try {
    return e?.setItem(G, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function Ae(t, e = O()) {
  return me(de(fe(t.at, e), t), e);
}
const J = "bitlogin:family-declined:v1", W = (t) => {
  try {
    const e = JSON.parse(t?.getItem(J) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function Ee(t, e = Date.now() / 1e3, n = O()) {
  if (!D(t)) return !1;
  const r = Math.floor(e), s = Object.fromEntries(Object.entries(W(n)).filter(([i, c]) => D(i) && typeof c == "number" && c > r));
  s[t] = r + A.familyDeclineSec;
  try {
    return n?.setItem(J, JSON.stringify(s)), !!n;
  } catch {
    return !1;
  }
}
function Le(t, e = Date.now() / 1e3, n = O()) {
  const r = W(n)[t];
  return typeof r == "number" && r > e;
}
function Se(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const n = () => t.inClient ? le(window) : Array.from({ length: e.frames.length }, (c, a) => e.frames[a]), r = location.origin, s = crypto.getRandomValues(new Uint8Array(12)), i = Array.from(s, (c) => c.toString(16).padStart(2, "0")).join("");
  return new Promise((c) => {
    let a = null, b = !1, d = null, E = null;
    const L = () => {
      if (!a)
        try {
          for (const m of n()) m.postMessage(k({ t: "hello", nonce: i }), r);
        } catch {
        }
    }, p = setInterval(L, 350), Y = setTimeout(() => {
      clearInterval(p), b || (b = !0, window.removeEventListener("message", S), c(null));
    }, t.timeoutMs ?? 6e3), S = (m) => {
      if (m.origin !== r || !m.source || m.source === window) return;
      const o = ne(m.data);
      if (!o || o.nonce !== i) return;
      if (o.t === "done" && a && m.source === a) return void d?.(o.ok);
      if (o.t === "guestSealed" && a && m.source === a) return void E?.(o.sealed);
      if (o.t !== "frame" || a || t.world && o.world !== t.world) return;
      a = m.source, clearInterval(p), clearTimeout(Y), b = !0;
      const { world: u, recipient: T } = o, f = o.wants && $(u, o.wants) ? o.wants : null, B = o.turnedDown === !0 || !!o.wants && !f, h = f ? [] : o.has ?? [], I = f ? [] : (o.more ?? []).filter((l) => !h.includes(l)), N = oe(u), v = f ? o.family === !0 && N && P(N) ? N : "" : I.length || h.length ? "" : N;
      c({
        site: u,
        wants: f,
        known: U(u) !== null,
        family: v,
        knownFamily: v ? P(v) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: o.family === !0 && !!v && P(v),
        turnedDown: B,
        more: I,
        has: h,
        local: !!f && re(u) && [...f.sign, ...f.read].some((l) => se.includes(l)),
        ask: o.ask ?? null,
        askedAs: o.ask ? o.pubkey ?? null : null,
        async answer(l) {
          const y = new Promise((g) => {
            d = g, setTimeout(() => g(!1), 8e3);
          });
          a.postMessage(k({ t: "answer", nonce: i, world: u, ...l ?? {} }), r);
          const w = await y;
          return window.removeEventListener("message", S), w;
        },
        recipient: T,
        guest: o.guest === !0,
        sealGuest(l) {
          const y = new Promise((w) => {
            E = w, setTimeout(() => w(null), 8e3);
          });
          return a.postMessage(k({ t: "guestSeal", nonce: i, world: u, to: l }), r), y;
        },
        async passOn(l) {
          const y = new Promise((g) => {
            d = g, setTimeout(() => g(!1), 8e3);
          });
          a.postMessage(k({ t: "grant", nonce: i, world: u, sealed: l }), r);
          const w = await y;
          return window.removeEventListener("message", S), w;
        },
        hold(l) {
          a.postMessage(k({ t: "held", nonce: i, world: u, receipts: l }), r);
        },
        async grant(l, y, w, g, q) {
          const j = g === !0 && w === !0 && !!v, z = await l.exportHandoff(T, f ? { site: u, permissions: f } : void 0, u, w === !0, j ? v : void 0, j ? void 0 : q === !0 && I.length ? [...h, ...I] : h.length ? h : void 0), Q = new Promise((x) => {
            d = x, setTimeout(() => x(!1), 8e3);
          });
          a.postMessage(k({ t: "grant", nonce: i, world: u, sealed: z, ...y ? { name: y } : {} }), r);
          const X = await Q;
          return window.removeEventListener("message", S), X;
        }
      });
    };
    window.addEventListener("message", S), L();
  });
}
export {
  xe as PAIRING_PAUSED,
  ie as PANEL_CLIENTS,
  He as PAUSED_WORDS,
  Ie as SIGN_LIMITS,
  Ye as VR_CHOICES,
  Be as VR_WAY,
  Ne as applyChange,
  Qe as askLockDevice,
  Ee as declineFamily,
  ke as describeAllowed,
  Te as describeAsked,
  Pe as describePermissions,
  Ke as deviceLabel,
  Le as familyDeclined,
  Z as familyDomain,
  oe as familyOf,
  be as familyOffer,
  Se as findEmbeddedSigner,
  M as inFamily,
  Me as keepersOf,
  U as knownAppName,
  P as knownFamily,
  fe as loadAllowed,
  Ve as normalizeCode,
  Ue as numberChoices,
  $e as pairUrl,
  ye as panelClientAllowed,
  ge as panelMessage,
  _e as readOwnerList,
  ve as readPanelControl,
  ae as readPanelHello,
  Ae as recordAllowed,
  he as removeAllowed,
  Je as renderQrSvg,
  Ce as resolveOwnerList,
  me as saveAllowed,
  Fe as scopeOf,
  qe as vrAllowedFor
};
