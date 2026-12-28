import { B as he, j as ke } from "./bitlogin-shared-c2-iygfJ.js";
import { d as yt, k as gt, l as ht, o as kt } from "./bitlogin-shared-c2-iygfJ.js";
import { af as Q, aQ as H, aR as ve, aP as oe, ae as V, n as be, aS as $, K as Ae, O as Ee, aT as Se, aU as Le, M as Z, aV as Te, aB as Ie, aO as L, aW as _e, aX as De, aY as Oe } from "./bitlogin-shared-B-6eWxDF.js";
import { aZ as bt, a_ as At, a$ as Et, b0 as St, b1 as Lt, b2 as Tt, ao as It, a8 as _t, b3 as Dt, al as Ot, t as Pt, b4 as Nt, aM as Mt, a6 as Rt, b5 as Bt, aN as Ct, aJ as Ft, b6 as Ut, a7 as Wt, b7 as Kt, b8 as Vt, a9 as Ht } from "./bitlogin-shared-B-6eWxDF.js";
import { f as Pe } from "./bitlogin-shared-EkSbmXA8.js";
import { e as jt, g as Yt, h as Gt, i as $t, j as Jt, k as Qt, v as Xt } from "./bitlogin-shared-EkSbmXA8.js";
import { f as ee } from "./bitlogin-shared-BjRhncH5.js";
import { A as zt, a as Zt, b as es, c as ts, d as ss, P as ns, e as rs, g as as, p as os, h as is, i as ls } from "./bitlogin-shared-BjRhncH5.js";
import { b as cs, d as ds, g as fs, l as ms, p as ws, s as ps } from "./bitlogin-shared-BiZSaAfF.js";
import { a as gs, i as hs } from "./bitlogin-shared-S6J2Xy3b.js";
import { m as ie, M as Ne, a as le } from "./bitlogin-shared-DnRxhnDY.js";
import { b as vs, P as bs, c as As, S as Es, d as Ss, T as Ls, e as Ts, f as Is, h as _s, g as Ds, n as Os, i as Ps, p as Ns, j as Ms, q as Rs, r as Bs, k as Cs, s as Fs, w as Us } from "./bitlogin-shared-DnRxhnDY.js";
import { renderQrSvg as Ks } from "./bitlogin-qr.js";
import { P as te, a as ue, l as Me, b as Re, c as Be, C as Ce, u as Fe, d as Ue, e as se } from "./bitlogin-shared-D0lebiCw.js";
import { f as Hs, g as xs, p as js, h as Ys, t as Gs } from "./bitlogin-shared-D0lebiCw.js";
function ne(t, e, s = 0) {
  const n = e.filter((r) => r.world === t);
  for (const r of n) if (r.wants && Q(t, r.wants)) return { t: "set", set: r.wants };
  return n.some((r) => !r.wants && !r.family && !r.turnedDown && !r.more?.length && !r.has?.length) || s > 0 ? { t: "wait" } : { t: "none" };
}
const ce = "bitlogin:allowed-sites:v1", B = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, re = /^[0-9a-f]{64}$/u, We = /^[0-9a-f]{32}$/u, ae = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function J(t) {
  if (!t || typeof t != "object") return null;
  const e = t, s = H(e.site), n = s || (typeof e.site == "string" && e.site.includes("*") ? "" : Ae(e.site));
  if (!n || n !== e.site || typeof e.pubkey != "string" || !re.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const l = e.wants === void 0 ? void 0 : Ee(e.wants);
  if (s && e.wants !== void 0) return null;
  const r = l === null || l !== void 0 && !Q(n, l), u = e.wants?.appData, o = r && Array.isArray(u) ? u.filter((k) => typeof k == "string").map((k) => Se(k)).filter(Boolean).slice(0, 8) : [], A = s && Array.isArray(e.members) ? [...new Set(e.members.filter((k) => $(k, s)))].slice(0, B.members) : [], h = typeof e.device == "string" && We.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !h) return null;
  const w = h && typeof e.deviceKey == "string" && re.test(e.deviceKey) ? e.deviceKey : void 0, v = h && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: n, ...A.length ? { members: A } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...l && !r ? { wants: l } : {}, ...r ? { refused: !0, ...o.length ? { hadNames: o } : {} } : {}, ...h ? { device: h, ...v ? { deviceLabel: v } : {}, ...w ? { deviceKey: w } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function Ke(t, e) {
  if (!t) return [];
  let s;
  try {
    s = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(s) ? s.slice(0, B.entries * 2).map(J).filter((n) => n !== null && n.until + B.keepEndedSec > e).sort((n, l) => l.at - n.at).slice(0, B.entries) : [];
}
function Ve(t, e) {
  const s = J(e);
  if (!s) return [...t];
  const n = t.find((r) => ae(r, s));
  return [H(s.site) && n?.members ? J({ ...s, members: [...s.members ?? [], ...n.members] }) ?? s : s, ...t.filter((r) => !ae(r, s))].slice(0, B.entries);
}
function nt(t, e, s, n) {
  return !H(s) || !$(e, s) ? null : t.find((l) => l.pubkey === n && l.remembered && !l.device && l.site !== e && $(l.site, s)) ?? null;
}
const He = (t, e) => e.sign.every((s) => t.sign.includes(s)) && e.read.every((s) => t.read.includes(s)) && e.appData.every((s) => t.appData.includes(s) || t.appData.includes("*")) && e.proofs.every((s) => t.proofs.includes(s)) && e.peers.every((s) => t.peers.includes(s));
function rt(t, e) {
  const s = (u) => u.remembered && !u.refused && !u.device && u.until >= oe.openUntil;
  if (t.some((u) => s(u) && u.pubkey !== e.pubkey && (u.site === e.site || !!e.family && u.site === e.family))) return null;
  const n = (u) => u.pubkey === e.pubkey && s(u), l = e.family && V(e.family) && $(e.site, e.family) ? t.find((u) => n(u) && u.site === e.family) : void 0, r = t.find((u) => n(u) && u.site === e.site);
  return e.wants ? !r?.wants || !He(r.wants, e.wants) ? null : l && e.familyAsked ? { at: Math.min(r.at, l.at), family: !0 } : { at: r.at, family: !1 } : l ? { at: l.at, family: !0 } : r && !r.wants ? { at: r.at, family: !1 } : null;
}
function at(t, e, s, n) {
  return t.filter((l) => !(l.site === e && l.pubkey === s && (l.device ?? "") === (n ?? "")));
}
function ot(t, e) {
  const s = t.refused === !0 || t.until <= e, n = ve(t.site) || null, l = t.remembered && t.until >= oe.openUntil;
  return {
    known: n ? V(t.site) ? `every site at ${n}` : null : be(t.site),
    family: n,
    ended: s,
    ends: s || l ? null : t.until,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : s ? "Ended." : l ? "Allowed on this device until you take it back here, or sign out there. If your browser didn't keep it, the site asks you again." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
  };
}
const x = () => {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
};
function xe(t = Date.now() / 1e3, e = x()) {
  try {
    return Ke(e?.getItem(ce), t);
  } catch {
    return [];
  }
}
function je(t, e = x()) {
  try {
    return e?.setItem(ce, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function it(t, e = x()) {
  return je(Ve(xe(t.at, e), t), e);
}
const de = "bitlogin:family-declined:v1", fe = (t) => {
  try {
    const e = JSON.parse(t?.getItem(de) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function lt(t, e = Date.now() / 1e3, s = x()) {
  if (!H(t)) return !1;
  const n = Math.floor(e), l = Object.fromEntries(Object.entries(fe(s)).filter(([r, u]) => H(r) && typeof u == "number" && u > n));
  l[t] = n + B.familyDeclineSec;
  try {
    return s?.setItem(de, JSON.stringify(l)), !!s;
  } catch {
    return !1;
  }
}
function ut(t, e = Date.now() / 1e3, s = x()) {
  const n = fe(s)[t];
  return typeof n == "number" && n > e;
}
function Ye(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (typeof e.ask != "string" || !Be.includes(e.ask)) return null;
  const s = e.ask;
  return s === "lock-open" ? typeof e.id == "string" && Ce.test(e.id) ? { ask: s, id: e.id } : null : { ask: s };
}
function Ge(t) {
  if (t === le) return "BitPortal (login.bitportal.network)";
  try {
    return new URL(t).host;
  } catch {
    return "A page";
  }
}
function $e(t, e) {
  const s = {
    "sign-in": "to sign you in",
    "sign-up": "to make your BitLogin account with a new passkey",
    "lock-open": "to open your BitLogin lock",
    "lock-add": "to add this device's unlock to your BitLogin lock"
  };
  return `${Ge(t)} is asking to use your BitLogin passkey ${s[e]}.`;
}
async function Je(t, e) {
  if (t === "sign-in" || t === "sign-up") {
    const n = await ue(t === "sign-in" ? "get" : "create");
    if (!n) return null;
    try {
      return { prf: Le(n) };
    } finally {
      n.fill(0);
    }
  }
  if (t === "lock-open") {
    const n = e ? await Me(e) : null;
    return n ? { prf: n } : null;
  }
  const s = await Re();
  return s ? { prf: s.prfOutput, credentialId: s.credentialId } : null;
}
const Qe = 400;
function Xe(t, e) {
  if (t === Ne) return le;
  if (e && Z(t) && Z(e))
    try {
      const s = new URL(e).origin;
      return s !== t && ie(t, s) ? s : "";
    } catch {
      return "";
    }
  return "";
}
function ct(t, e = window, s = Je) {
  const n = e.opener;
  if (!n || e.parent !== e) {
    t.say("This window is opened by BitLogin at BitPortal, when you use your passkey there. There is nothing to do here on its own.");
    return;
  }
  const l = e.location.origin, r = Xe(l, e.document?.documentElement?.dataset?.passkeyAsker);
  if (!r) {
    t.say("BitLogin's passkey window answers only BitLogin's own pages.");
    return;
  }
  let u = !1;
  const o = (w, v) => e.opener !== n || n.closed ? !1 : (n.postMessage({ bitlogin: te, ...w }, v), !0), A = setInterval(() => {
    o({ t: "ready" }, r) || (clearInterval(A), t.close());
  }, 300), h = () => {
    clearInterval(A), setTimeout(() => t.close(), 600);
  };
  e.addEventListener("message", (w) => {
    if (u || w.source !== n || !w.data || typeof w.data != "object" || w.data.bitlogin !== te || w.data.t !== "ask" || w.origin !== r || !ie(l, w.origin)) return;
    u = !0, clearInterval(A);
    const v = w.origin, k = Ye(w.data);
    if (!k)
      return o({ t: "failed", why: "That isn't something BitLogin's passkey window does." }, v), h();
    t.say($e(v, k.ask));
    let C = !1;
    const F = async () => {
      const _ = Date.now();
      try {
        const E = await s(k.ask, k.id);
        o(E ? { t: "done", ...E } : { t: "failed", why: "This passkey or browser doesn't give what BitLogin needs. Use your password or PIN." }, v), t.say(E ? "Done. This window closes." : "This passkey can't be used for that."), h();
      } catch (E) {
        const M = E instanceof Error ? E.name : "";
        if (M === "NotAllowedError" && !C && Date.now() - _ < Qe) {
          C = !0, t.needPress(() => void F());
          return;
        }
        o({ t: "failed", name: M, why: M === "NotAllowedError" ? "The passkey prompt was cancelled or timed out." : E instanceof Error ? E.message : "The passkey didn't work." }, v), t.say("Nothing was used. This window closes."), h();
      }
    };
    F();
  }), o({ t: "ready" }, r);
}
async function dt() {
  try {
    if (Fe()) {
      const e = await Ue("sign-in");
      return e ? se(Te(e.prf)) : null;
    }
    const t = await ue("get");
    return t ? se(t) : null;
  } catch {
    return null;
  }
}
function ft(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const s = () => t.inClient ? ee(window) : t.viaPanel ? ee(e) : Array.from({ length: e.frames.length }, (u, o) => e.frames[o]), n = location.origin, l = crypto.getRandomValues(new Uint8Array(12)), r = Array.from(l, (u) => u.toString(16).padStart(2, "0")).join("");
  return new Promise((u) => {
    let o = null, A = !1, h = null, w = !1, v = () => "shown", k, C = null, F = null, _ = null;
    const E = () => {
      if (!o)
        try {
          for (const y of s()) y.postMessage(L({ t: "hello", nonce: r }), n);
        } catch {
        }
    }, M = setInterval(E, 350), me = setTimeout(() => {
      clearInterval(M), A || (A = !0, window.removeEventListener("message", U), u(null));
    }, t.timeoutMs ?? 6e3), U = (y) => {
      if (y.origin !== n || !y.source || y.source === window) return;
      const a = Ie(y.data);
      if (!(!a || a.nonce !== r)) {
        if (a.t === "done" && o && y.source === o) return void h?.(a.ok, a.forVisit === !0);
        if (a.t === "there" && o && y.source === o) return void o.postMessage(L({ t: "there", nonce: r, how: a.away && k ? k() ? "gone" : "paying" : v() }), n);
        if (a.t === "begun" && o && y.source === o) return void C?.(a.ok ? "stands" : "over");
        if (a.t === "guestSealed" && o && y.source === o) return void F?.(a.sealed);
        if (a.t === "frame" && W.set(y.source, a), a.t === "frame" && o) return void _?.(y.source, a);
        a.t !== "frame" || o || t.world && a.world !== t.world || D.some((f) => f.source === y.source) || (D.push({ source: y.source, msg: a }), D.length === 1 && setTimeout(we, 250));
      }
    }, W = /* @__PURE__ */ new Map(), D = [], we = () => {
      if (o || A) return;
      const y = (t.prefer === "world" ? D.find((i) => !i.msg.wants && (i.msg.guest || i.msg.family)) ?? D.find((i) => !i.msg.wants) : D.find((i) => i.msg.ask) ?? D.find((i) => i.msg.wants)) ?? D[0], a = y.msg;
      o = y.source, clearInterval(M), clearTimeout(me), A = !0;
      const { world: f } = a;
      let j = a.recipient, O = a;
      const X = (i) => t.prefer === "world" && !O.family && i.world === f && !i.wants && i.family === !0, pe = !!a.wants, q = async (i) => {
        const p = new Promise((m) => {
          h = (g, b) => {
            g && (w = b), m(g ? "taken" : "refused");
          }, setTimeout(() => m("silent"), 8e3);
        });
        o.postMessage(L({ t: "grant", nonce: r, world: f, sealed: i }), n);
        const d = await p;
        return d === "taken" && window.removeEventListener("message", U), d;
      }, S = a.wants && Q(f, a.wants) ? a.wants : null, ye = a.turnedDown === !0 || !!a.wants && !S, R = S ? [] : a.has ?? [], Y = S ? [] : (a.more ?? []).filter((i) => !R.includes(i)), G = Pe(f), P = S ? a.family === !0 && G && V(G) ? G : "" : Y.length || R.length ? "" : G;
      u({
        site: f,
        wants: S,
        known: Oe(f) !== null,
        family: P,
        knownFamily: P ? V(P) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: a.family === !0 && !!P && V(P),
        turnedDown: ye,
        more: Y,
        has: R,
        local: !!S && _e(f) && [...S.sign, ...S.read].some((i) => De.includes(i)),
        ask: a.ask ?? null,
        askedAs: a.ask ? a.pubkey ?? null : null,
        async backlogPending() {
          const i = a.ask;
          return !o || i?.what !== "backlog" ? !1 : new Promise((p) => {
            const d = (g) => {
              clearTimeout(m), _ = null, p(g);
            }, m = setTimeout(() => d(!1), 3e3);
            _ = (g, b) => {
              g === o && d(b.world === f && b.pubkey === a.pubkey && b.ask?.what === "backlog" && b.ask.review === i.review);
            }, o.postMessage(L({ t: "hello", nonce: r }), n);
          });
        },
        onHowItStands(i, p) {
          v = i, k = p;
        },
        payBy: a.begins ? Math.min(a.payBy ?? 1 / 0, Date.now() + ke) : 1 / 0,
        async begin() {
          if (!a.begins) return "stands";
          const i = window.name;
          window.opener && (window.name = "bitlogin-paying");
          const p = new Promise((m) => {
            C = m, setTimeout(() => m("silent"), he);
          });
          o.postMessage(L({ t: "begin", nonce: r, world: f }), n);
          const d = await p;
          return d !== "stands" && window.opener && (window.name = i), d;
        },
        async answer(i) {
          const p = new Promise((m) => {
            h = m, setTimeout(() => m(null), 8e3);
          });
          o.postMessage(L({ t: "answer", nonce: r, world: f, ...a.ask?.what === "backlog" ? { review: a.ask.review } : {}, ...i ?? {} }), n);
          const d = await p;
          return window.removeEventListener("message", U), d;
        },
        get recipient() {
          return j;
        },
        get guest() {
          return O.guest === !0;
        },
        get visit() {
          return O.visit === !0;
        },
        get own() {
          return !S && O.own === !0;
        },
        get vr() {
          return O.vr === !0;
        },
        full: a.full === !0,
        sealGuest(i) {
          const p = new Promise((d) => {
            F = d, setTimeout(() => d(null), 8e3);
          });
          return o.postMessage(L({ t: "guestSeal", nonce: r, world: f, to: i }), n), p;
        },
        async passOn(i) {
          return await q(i) === "taken";
        },
        tryPassOn: q,
        worldSet(i = 1500) {
          return new Promise((p) => {
            let d = !1;
            for (const [c, I] of W)
              if (c !== o && X(I)) {
                o = c, O = I;
                break;
              }
            const m = (c) => {
              _ = null, clearInterval(K), clearTimeout(T), p(c);
            }, g = () => {
              if (!d) return;
              const c = ne(f, [...W.values()], b());
              c.t !== "wait" && m(c.t === "set" ? c.set : null);
            }, b = () => {
              try {
                return s().filter((c) => !W.has(c)).length;
              } catch {
                return 0;
              }
            };
            _ = (c, I) => {
              c !== o && X(I) && (o = c, d = !1), c === o && I.world === f && (j = I.recipient, O = I, d = !0), g();
            };
            const N = () => {
              try {
                for (const c of s()) c.postMessage(L({ t: "hello", nonce: r }), n);
              } catch {
              }
            }, K = setInterval(N, 350), T = setTimeout(() => {
              const c = ne(f, [...W.values()]);
              m(c.t === "set" ? c.set : null);
            }, i);
            N();
          });
        },
        get forVisit() {
          return w;
        },
        findAgain(i = 6e3) {
          return new Promise((p) => {
            let d = !1, m = null;
            const g = (T) => {
              _ = null, clearInterval(N), clearTimeout(K), m && clearTimeout(m), p(T);
            };
            _ = (T, c) => {
              if (c.world === f) {
                if (c.recipient === j)
                  return o = T, g("same");
                if (T === o) return g("new");
                !!c.wants === pe && (d = !0, m ??= setTimeout(() => g("new"), 500));
              }
            };
            const b = () => {
              try {
                for (const T of s()) T.postMessage(L({ t: "hello", nonce: r }), n);
              } catch {
              }
            }, N = setInterval(b, 350), K = setTimeout(() => g(d ? "new" : "none"), i);
            b();
          });
        },
        hold(i) {
          o.postMessage(L({ t: "held", nonce: r, world: f, receipts: i }), n);
        },
        async grant(i, p, d, m, g, b) {
          const N = m === !0 && d === !0 && !!P, K = await i.exportHandoff(j, S ? { site: f, permissions: S } : void 0, f, d === !0, N ? P : void 0, N ? void 0 : g === !0 && Y.length ? [...R, ...Y] : R.length ? R : void 0, b), T = new Promise((I) => {
            h = (z, ge) => {
              z && (w = ge), I(z);
            }, setTimeout(() => I(!1), 8e3);
          });
          o.postMessage(L({ t: "grant", nonce: r, world: f, sealed: K, ...p ? { name: p } : {} }), n);
          const c = await T;
          return window.removeEventListener("message", U), c;
        }
      });
    };
    window.addEventListener("message", U), E();
  });
}
async function mt(t, { kind: e, tags: s, content: n }) {
  if (await t.sealedInside({ kind: e, tags: s, content: n })) throw new Error("refused");
  return t.signEvent({ kind: e, content: n, tags: s, created_at: Math.floor(Date.now() / 1e3) });
}
export {
  zt as ACCOUNT_NAME,
  Zt as ACCOUNT_OPEN,
  bt as AGENTS_WORDS,
  At as AGENT_COMMENT_SITES,
  Et as FOLDER_SERVER_LINE,
  St as FOLDER_UNREAD,
  Lt as FOLDER_WORDS,
  Tt as LOOK_PARTS,
  It as LOOK_WORDS,
  vs as MAKE_CODE_MS,
  bs as PAIRING_PAUSED,
  es as PANEL_BUY_HOSTS,
  ts as PANEL_CLIENTS,
  ss as PANEL_FRAMED_BY,
  ns as PANEL_SITE_MODES,
  As as PAUSED_WORDS,
  Es as SCAN_NUDGE_MS,
  Ss as SCAN_WAIT_MS,
  oe as SIGN_LIMITS,
  Ls as TookTooLong,
  jt as VR_CHOICES,
  Yt as VR_LIMIT_LINE,
  Gt as VR_LISTED,
  $t as VR_WAY,
  Jt as VR_WITH_SET,
  Ts as accountPageOk,
  _t as applyChange,
  gs as approvalWindowFeatures,
  Hs as askLockDevice,
  cs as askStorageAccess,
  ds as askStorageHandle,
  xs as codeOnScreen,
  lt as declineFamily,
  ot as describeAllowed,
  yt as describeAsked,
  gt as describeFollow,
  Dt as describeItem,
  Ot as describePermissions,
  Is as deviceLabel,
  Pt as encodeNpub,
  ut as familyDeclined,
  ve as familyDomain,
  Pe as familyOf,
  nt as familyOffer,
  Nt as fillStandins,
  ft as findEmbeddedSigner,
  ht as forgetRefusals,
  fs as grantedStorageHandle,
  _s as headsetPagesFor,
  Ds as headsetPairUrl,
  $ as inFamily,
  hs as inHeadsetBrowser,
  Mt as isSignInAddress,
  Rt as keepersOf,
  Oe as knownAppName,
  Qt as knownAppsIn,
  V as knownFamily,
  ms as leavingWaits,
  xe as loadAllowed,
  kt as loadRefusals,
  Bt as lookLines,
  Ct as mayCommentToAgents,
  Ft as mayHaveOwnFolder,
  be as nameOfAddress,
  Os as normalizeCode,
  Ps as numberChoices,
  Ns as pairUrl,
  rs as panelClientAllowed,
  as as panelFramedBySite,
  os as panelMessage,
  dt as passkeyCredential,
  js as passkeyStoresLine,
  Ys as passkeySupported,
  ws as paymentBegins,
  Ms as phoneAddress,
  Rs as qrNumberChoices,
  Ut as readLookNote,
  Wt as readOwnerList,
  Bs as readPairLink,
  is as readPanelControl,
  ls as readPanelHello,
  Cs as readQrText,
  Kt as readTypedAddress,
  it as recordAllowed,
  at as removeAllowed,
  Ks as renderQrSvg,
  Vt as resolveOwnerList,
  je as saveAllowed,
  Ht as scopeOf,
  ct as servePasskeyWindow,
  Fs as showQrNumber,
  mt as signAsked,
  rt as standingFor,
  ps as storageAccessState,
  Gs as tellBrowser,
  Xt as vrAllowedFor,
  Us as within
};
