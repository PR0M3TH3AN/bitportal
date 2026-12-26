import { B as ge, e as he } from "./bitlogin-shared-DnLKXiOK.js";
import { d as pt, g as yt, i as gt, l as ht } from "./bitlogin-shared-DnLKXiOK.js";
import { af as Q, aP as V, aQ as ke, aO as oe, ae as K, n as ve, aR as $, K as be, O as Ae, aS as Ee, aT as Se, M as Z, aU as Le, aA as Ie, aN as L, aV as Te, aW as _e, aX as De } from "./bitlogin-shared-B1eUgpPU.js";
import { aY as vt, aZ as bt, a_ as At, a$ as Et, b0 as St, b1 as Lt, ao as It, a8 as Tt, b2 as _t, al as Dt, t as Ot, b3 as Pt, aL as Nt, a6 as Mt, b4 as Rt, aM as Ct, aI as Bt, b5 as Ft, a7 as Ut, b6 as Wt, b7 as Kt, a9 as Vt } from "./bitlogin-shared-B1eUgpPU.js";
import { f as Oe } from "./bitlogin-shared-Z8atX_br.js";
import { e as xt, g as jt, h as Yt, i as Gt, j as $t, k as Jt, v as Qt } from "./bitlogin-shared-Z8atX_br.js";
import { f as ee } from "./bitlogin-shared-C8eb01k-.js";
import { A as qt, a as zt, b as Zt, c as es, d as ts, P as ss, e as ns, g as rs, p as as, h as os, i as is } from "./bitlogin-shared-C8eb01k-.js";
import { b as us, c as cs, g as ds, l as fs, p as ms, s as ws } from "./bitlogin-shared-Be1PCoJj.js";
import { a as ys, i as gs } from "./bitlogin-shared-S6J2Xy3b.js";
import { m as ie, M as Pe, a as le } from "./bitlogin-shared-DaZb8Opv.js";
import { b as ks, P as vs, c as bs, S as As, d as Es, T as Ss, e as Ls, f as Is, h as Ts, g as _s, n as Ds, i as Os, p as Ps, j as Ns, q as Ms, r as Rs, k as Cs, s as Bs, w as Fs } from "./bitlogin-shared-DaZb8Opv.js";
import { renderQrSvg as Ws } from "./bitlogin-qr.js";
import { P as te, a as ue, l as Ne, b as Me, c as Re, C as Ce, u as Be, d as Fe, e as se } from "./bitlogin-shared-CJor1kDQ.js";
import { f as Vs, g as Hs, p as xs, h as js, t as Ys } from "./bitlogin-shared-CJor1kDQ.js";
function ne(t, e, s = 0) {
  const n = e.filter((r) => r.world === t);
  for (const r of n) if (r.wants && Q(t, r.wants)) return { t: "set", set: r.wants };
  return n.some((r) => !r.wants && !r.family && !r.turnedDown && !r.more?.length && !r.has?.length) || s > 0 ? { t: "wait" } : { t: "none" };
}
const ce = "bitlogin:allowed-sites:v1", R = {
  /** No more entries than this are kept: the oldest go first. */
  entries: 200,
  /** How long an entry is kept after it has ended, in seconds. */
  keepEndedSec: 720 * 3600,
  /** After "Just this one", a family is not offered again for this long, in seconds (docs/site-family.md SF4). */
  familyDeclineSec: 720 * 3600,
  /** No more sites than this are listed under a family. */
  members: 20
}, re = /^[0-9a-f]{64}$/u, Ue = /^[0-9a-f]{32}$/u, ae = (t, e) => t.site === e.site && t.pubkey === e.pubkey && (t.device ?? "") === (e.device ?? "");
function J(t) {
  if (!t || typeof t != "object") return null;
  const e = t, s = V(e.site), n = s || (typeof e.site == "string" && e.site.includes("*") ? "" : be(e.site));
  if (!n || n !== e.site || typeof e.pubkey != "string" || !re.test(e.pubkey) || typeof e.at != "number" || typeof e.until != "number" || !Number.isFinite(e.at) || !Number.isFinite(e.until) || e.until < e.at) return null;
  const l = e.wants === void 0 ? void 0 : Ae(e.wants);
  if (s && e.wants !== void 0) return null;
  const r = l === null || l !== void 0 && !Q(n, l), u = e.wants?.appData, a = r && Array.isArray(u) ? u.filter((v) => typeof v == "string").map((v) => Ee(v)).filter(Boolean).slice(0, 8) : [], A = s && Array.isArray(e.members) ? [...new Set(e.members.filter((v) => $(v, s)))].slice(0, R.members) : [], h = typeof e.device == "string" && Ue.test(e.device) ? e.device : void 0;
  if (e.device !== void 0 && !h) return null;
  const w = h && typeof e.deviceKey == "string" && re.test(e.deviceKey) ? e.deviceKey : void 0, k = h && typeof e.deviceLabel == "string" && e.deviceLabel.length <= 48 && /^[\p{L}\p{N} ._()-]+$/u.test(e.deviceLabel) ? e.deviceLabel : void 0;
  return { site: n, ...A.length ? { members: A } : {}, pubkey: e.pubkey, at: Math.floor(e.at), until: Math.floor(e.until), remembered: e.remembered === !0, ...l && !r ? { wants: l } : {}, ...r ? { refused: !0, ...a.length ? { hadNames: a } : {} } : {}, ...h ? { device: h, ...k ? { deviceLabel: k } : {}, ...w ? { deviceKey: w } : {}, ...e.vr === !0 ? { vr: !0 } : {} } : {} };
}
function We(t, e) {
  if (!t) return [];
  let s;
  try {
    s = JSON.parse(t);
  } catch {
    return [];
  }
  return Array.isArray(s) ? s.slice(0, R.entries * 2).map(J).filter((n) => n !== null && n.until + R.keepEndedSec > e).sort((n, l) => l.at - n.at).slice(0, R.entries) : [];
}
function Ke(t, e) {
  const s = J(e);
  if (!s) return [...t];
  const n = t.find((r) => ae(r, s));
  return [V(s.site) && n?.members ? J({ ...s, members: [...s.members ?? [], ...n.members] }) ?? s : s, ...t.filter((r) => !ae(r, s))].slice(0, R.entries);
}
function st(t, e, s, n) {
  return !V(s) || !$(e, s) ? null : t.find((l) => l.pubkey === n && l.remembered && !l.device && l.site !== e && $(l.site, s)) ?? null;
}
const Ve = (t, e) => e.sign.every((s) => t.sign.includes(s)) && e.read.every((s) => t.read.includes(s)) && e.appData.every((s) => t.appData.includes(s) || t.appData.includes("*")) && e.proofs.every((s) => t.proofs.includes(s)) && e.peers.every((s) => t.peers.includes(s));
function nt(t, e) {
  const s = (u) => u.remembered && !u.refused && !u.device && u.until >= oe.openUntil;
  if (t.some((u) => s(u) && u.pubkey !== e.pubkey && (u.site === e.site || !!e.family && u.site === e.family))) return null;
  const n = (u) => u.pubkey === e.pubkey && s(u), l = e.family && K(e.family) && $(e.site, e.family) ? t.find((u) => n(u) && u.site === e.family) : void 0, r = t.find((u) => n(u) && u.site === e.site);
  return e.wants ? !r?.wants || !Ve(r.wants, e.wants) ? null : l && e.familyAsked ? { at: Math.min(r.at, l.at), family: !0 } : { at: r.at, family: !1 } : l ? { at: l.at, family: !0 } : r && !r.wants ? { at: r.at, family: !1 } : null;
}
function rt(t, e, s, n) {
  return t.filter((l) => !(l.site === e && l.pubkey === s && (l.device ?? "") === (n ?? "")));
}
function at(t, e) {
  const s = t.refused === !0 || t.until <= e, n = ke(t.site) || null, l = t.remembered && t.until >= oe.openUntil;
  return {
    known: n ? K(t.site) ? `every site at ${n}` : null : ve(t.site),
    family: n,
    ended: s,
    ends: s || l ? null : t.until,
    lasts: t.refused ? "Ended by BitLogin: it had been allowed to write or read data under names no site may now have, such as BitLogin's own records or every application's. If you use it, it will ask you again." : s ? "Ended." : l ? "Allowed on this device until you take it back here, or sign out there. If your browser didn't keep it, the site asks you again." : t.remembered ? "Remembered on this device until then, unless you sign out there sooner." : "For one visit: it ended when that site's page was closed or loaded again, and by then at the latest."
  };
}
const H = () => {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
};
function He(t = Date.now() / 1e3, e = H()) {
  try {
    return We(e?.getItem(ce), t);
  } catch {
    return [];
  }
}
function xe(t, e = H()) {
  try {
    return e?.setItem(ce, JSON.stringify(t)), !!e;
  } catch {
    return !1;
  }
}
function ot(t, e = H()) {
  return xe(Ke(He(t.at, e), t), e);
}
const de = "bitlogin:family-declined:v1", fe = (t) => {
  try {
    const e = JSON.parse(t?.getItem(de) ?? "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
};
function it(t, e = Date.now() / 1e3, s = H()) {
  if (!V(t)) return !1;
  const n = Math.floor(e), l = Object.fromEntries(Object.entries(fe(s)).filter(([r, u]) => V(r) && typeof u == "number" && u > n));
  l[t] = n + R.familyDeclineSec;
  try {
    return s?.setItem(de, JSON.stringify(l)), !!s;
  } catch {
    return !1;
  }
}
function lt(t, e = Date.now() / 1e3, s = H()) {
  const n = fe(s)[t];
  return typeof n == "number" && n > e;
}
function je(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  if (typeof e.ask != "string" || !Re.includes(e.ask)) return null;
  const s = e.ask;
  return s === "lock-open" ? typeof e.id == "string" && Ce.test(e.id) ? { ask: s, id: e.id } : null : { ask: s };
}
function Ye(t) {
  if (t === le) return "BitPortal (login.bitportal.network)";
  try {
    return new URL(t).host;
  } catch {
    return "A page";
  }
}
function Ge(t, e) {
  const s = {
    "sign-in": "to sign you in",
    "sign-up": "to make your BitLogin account with a new passkey",
    "lock-open": "to open your BitLogin lock",
    "lock-add": "to add this device's unlock to your BitLogin lock"
  };
  return `${Ye(t)} is asking to use your BitLogin passkey ${s[e]}.`;
}
async function $e(t, e) {
  if (t === "sign-in" || t === "sign-up") {
    const n = await ue(t === "sign-in" ? "get" : "create");
    if (!n) return null;
    try {
      return { prf: Se(n) };
    } finally {
      n.fill(0);
    }
  }
  if (t === "lock-open") {
    const n = e ? await Ne(e) : null;
    return n ? { prf: n } : null;
  }
  const s = await Me();
  return s ? { prf: s.prfOutput, credentialId: s.credentialId } : null;
}
const Je = 400;
function Qe(t, e) {
  if (t === Pe) return le;
  if (e && Z(t) && Z(e))
    try {
      const s = new URL(e).origin;
      return s !== t && ie(t, s) ? s : "";
    } catch {
      return "";
    }
  return "";
}
function ut(t, e = window, s = $e) {
  const n = e.opener;
  if (!n || e.parent !== e) {
    t.say("This window is opened by BitLogin at BitPortal, when you use your passkey there. There is nothing to do here on its own.");
    return;
  }
  const l = e.location.origin, r = Qe(l, e.document?.documentElement?.dataset?.passkeyAsker);
  if (!r) {
    t.say("BitLogin's passkey window answers only BitLogin's own pages.");
    return;
  }
  let u = !1;
  const a = (w, k) => e.opener !== n || n.closed ? !1 : (n.postMessage({ bitlogin: te, ...w }, k), !0), A = setInterval(() => {
    a({ t: "ready" }, r) || (clearInterval(A), t.close());
  }, 300), h = () => {
    clearInterval(A), setTimeout(() => t.close(), 600);
  };
  e.addEventListener("message", (w) => {
    if (u || w.source !== n || !w.data || typeof w.data != "object" || w.data.bitlogin !== te || w.data.t !== "ask" || w.origin !== r || !ie(l, w.origin)) return;
    u = !0, clearInterval(A);
    const k = w.origin, v = je(w.data);
    if (!v)
      return a({ t: "failed", why: "That isn't something BitLogin's passkey window does." }, k), h();
    t.say(Ge(k, v.ask));
    let C = !1;
    const I = async () => {
      const x = Date.now();
      try {
        const E = await s(v.ask, v.id);
        a(E ? { t: "done", ...E } : { t: "failed", why: "This passkey or browser doesn't give what BitLogin needs. Use your password or PIN." }, k), t.say(E ? "Done. This window closes." : "This passkey can't be used for that."), h();
      } catch (E) {
        const B = E instanceof Error ? E.name : "";
        if (B === "NotAllowedError" && !C && Date.now() - x < Je) {
          C = !0, t.needPress(() => void I());
          return;
        }
        a({ t: "failed", name: B, why: B === "NotAllowedError" ? "The passkey prompt was cancelled or timed out." : E instanceof Error ? E.message : "The passkey didn't work." }, k), t.say("Nothing was used. This window closes."), h();
      }
    };
    I();
  }), a({ t: "ready" }, r);
}
async function ct() {
  try {
    if (Be()) {
      const e = await Fe("sign-in");
      return e ? se(Le(e.prf)) : null;
    }
    const t = await ue("get");
    return t ? se(t) : null;
  } catch {
    return null;
  }
}
function dt(t = {}) {
  if (typeof window > "u") return Promise.resolve(null);
  const e = t.inClient ? null : window.opener;
  if (t.inClient ? window.parent === window : !e) return Promise.resolve(null);
  const s = () => t.inClient ? ee(window) : t.viaPanel ? ee(e) : Array.from({ length: e.frames.length }, (u, a) => e.frames[a]), n = location.origin, l = crypto.getRandomValues(new Uint8Array(12)), r = Array.from(l, (u) => u.toString(16).padStart(2, "0")).join("");
  return new Promise((u) => {
    let a = null, A = !1, h = null, w = !1, k = () => "shown", v = null, C = null, I = null;
    const x = () => {
      if (!a)
        try {
          for (const p of s()) p.postMessage(L({ t: "hello", nonce: r }), n);
        } catch {
        }
    }, E = setInterval(x, 350), B = setTimeout(() => {
      clearInterval(E), A || (A = !0, window.removeEventListener("message", F), u(null));
    }, t.timeoutMs ?? 6e3), F = (p) => {
      if (p.origin !== n || !p.source || p.source === window) return;
      const o = Ie(p.data);
      if (!(!o || o.nonce !== r)) {
        if (o.t === "done" && a && p.source === a) return void h?.(o.ok, o.forVisit === !0);
        if (o.t === "there" && a && p.source === a) return void a.postMessage(L({ t: "there", nonce: r, how: k() }), n);
        if (o.t === "begun" && a && p.source === a) return void v?.(o.ok ? "stands" : "over");
        if (o.t === "guestSealed" && a && p.source === a) return void C?.(o.sealed);
        if (o.t === "frame" && U.set(p.source, o), o.t === "frame" && a) return void I?.(p.source, o);
        o.t !== "frame" || a || t.world && o.world !== t.world || D.some((f) => f.source === p.source) || (D.push({ source: p.source, msg: o }), D.length === 1 && setTimeout(me, 250));
      }
    }, U = /* @__PURE__ */ new Map(), D = [], me = () => {
      if (a || A) return;
      const p = (t.prefer === "world" ? D.find((i) => !i.msg.wants && (i.msg.guest || i.msg.family)) ?? D.find((i) => !i.msg.wants) : D.find((i) => i.msg.ask) ?? D.find((i) => i.msg.wants)) ?? D[0], o = p.msg;
      a = p.source, clearInterval(E), clearTimeout(B), A = !0;
      const { world: f } = o;
      let j = o.recipient, N = o;
      const X = (i) => t.prefer === "world" && !N.family && i.world === f && !i.wants && i.family === !0, we = !!o.wants, q = async (i) => {
        const y = new Promise((m) => {
          h = (g, b) => {
            g && (w = b), m(g ? "taken" : "refused");
          }, setTimeout(() => m("silent"), 8e3);
        });
        a.postMessage(L({ t: "grant", nonce: r, world: f, sealed: i }), n);
        const d = await y;
        return d === "taken" && window.removeEventListener("message", F), d;
      }, S = o.wants && Q(f, o.wants) ? o.wants : null, pe = o.turnedDown === !0 || !!o.wants && !S, M = S ? [] : o.has ?? [], Y = S ? [] : (o.more ?? []).filter((i) => !M.includes(i)), G = Oe(f), O = S ? o.family === !0 && G && K(G) ? G : "" : Y.length || M.length ? "" : G;
      u({
        site: f,
        wants: S,
        known: De(f) !== null,
        family: O,
        knownFamily: O ? K(O) : !1,
        // Worked out again on this page: its own family, by the browser's address for it, and one BitLogin knows.
        familyAsked: o.family === !0 && !!O && K(O),
        turnedDown: pe,
        more: Y,
        has: M,
        local: !!S && Te(f) && [...S.sign, ...S.read].some((i) => _e.includes(i)),
        ask: o.ask ?? null,
        askedAs: o.ask ? o.pubkey ?? null : null,
        async backlogPending() {
          const i = o.ask;
          return !a || i?.what !== "backlog" ? !1 : new Promise((y) => {
            const d = (g) => {
              clearTimeout(m), I = null, y(g);
            }, m = setTimeout(() => d(!1), 3e3);
            I = (g, b) => {
              g === a && d(b.world === f && b.pubkey === o.pubkey && b.ask?.what === "backlog" && b.ask.review === i.review);
            }, a.postMessage(L({ t: "hello", nonce: r }), n);
          });
        },
        onHowItStands(i) {
          k = i;
        },
        payBy: o.begins ? Math.min(o.payBy ?? 1 / 0, Date.now() + he) : 1 / 0,
        async begin() {
          if (!o.begins) return "stands";
          const i = window.name;
          window.opener && (window.name = "bitlogin-paying");
          const y = new Promise((m) => {
            v = m, setTimeout(() => m("silent"), ge);
          });
          a.postMessage(L({ t: "begin", nonce: r, world: f }), n);
          const d = await y;
          return d !== "stands" && window.opener && (window.name = i), d;
        },
        async answer(i) {
          const y = new Promise((m) => {
            h = m, setTimeout(() => m(!1), 8e3);
          });
          a.postMessage(L({ t: "answer", nonce: r, world: f, ...o.ask?.what === "backlog" ? { review: o.ask.review } : {}, ...i ?? {} }), n);
          const d = await y;
          return window.removeEventListener("message", F), d;
        },
        get recipient() {
          return j;
        },
        get guest() {
          return N.guest === !0;
        },
        get own() {
          return !S && N.own === !0;
        },
        get vr() {
          return N.vr === !0;
        },
        full: o.full === !0,
        sealGuest(i) {
          const y = new Promise((d) => {
            C = d, setTimeout(() => d(null), 8e3);
          });
          return a.postMessage(L({ t: "guestSeal", nonce: r, world: f, to: i }), n), y;
        },
        async passOn(i) {
          return await q(i) === "taken";
        },
        tryPassOn: q,
        worldSet(i = 1500) {
          return new Promise((y) => {
            let d = !1;
            for (const [c, _] of U)
              if (c !== a && X(_)) {
                a = c, N = _;
                break;
              }
            const m = (c) => {
              I = null, clearInterval(W), clearTimeout(T), y(c);
            }, g = () => {
              if (!d) return;
              const c = ne(f, [...U.values()], b());
              c.t !== "wait" && m(c.t === "set" ? c.set : null);
            }, b = () => {
              try {
                return s().filter((c) => !U.has(c)).length;
              } catch {
                return 0;
              }
            };
            I = (c, _) => {
              c !== a && X(_) && (a = c, d = !1), c === a && _.world === f && (j = _.recipient, N = _, d = !0), g();
            };
            const P = () => {
              try {
                for (const c of s()) c.postMessage(L({ t: "hello", nonce: r }), n);
              } catch {
              }
            }, W = setInterval(P, 350), T = setTimeout(() => {
              const c = ne(f, [...U.values()]);
              m(c.t === "set" ? c.set : null);
            }, i);
            P();
          });
        },
        get forVisit() {
          return w;
        },
        findAgain(i = 6e3) {
          return new Promise((y) => {
            let d = !1, m = null;
            const g = (T) => {
              I = null, clearInterval(P), clearTimeout(W), m && clearTimeout(m), y(T);
            };
            I = (T, c) => {
              if (c.world === f) {
                if (c.recipient === j)
                  return a = T, g("same");
                if (T === a) return g("new");
                !!c.wants === we && (d = !0, m ??= setTimeout(() => g("new"), 500));
              }
            };
            const b = () => {
              try {
                for (const T of s()) T.postMessage(L({ t: "hello", nonce: r }), n);
              } catch {
              }
            }, P = setInterval(b, 350), W = setTimeout(() => g(d ? "new" : "none"), i);
            b();
          });
        },
        hold(i) {
          a.postMessage(L({ t: "held", nonce: r, world: f, receipts: i }), n);
        },
        async grant(i, y, d, m, g, b) {
          const P = m === !0 && d === !0 && !!O, W = await i.exportHandoff(j, S ? { site: f, permissions: S } : void 0, f, d === !0, P ? O : void 0, P ? void 0 : g === !0 && Y.length ? [...M, ...Y] : M.length ? M : void 0, b), T = new Promise((_) => {
            h = (z, ye) => {
              z && (w = ye), _(z);
            }, setTimeout(() => _(!1), 8e3);
          });
          a.postMessage(L({ t: "grant", nonce: r, world: f, sealed: W, ...y ? { name: y } : {} }), n);
          const c = await T;
          return window.removeEventListener("message", F), c;
        }
      });
    };
    window.addEventListener("message", F), x();
  });
}
async function ft(t, { kind: e, tags: s, content: n }) {
  if (await t.sealedInside({ kind: e, tags: s, content: n })) throw new Error("refused");
  return t.signEvent({ kind: e, content: n, tags: s, created_at: Math.floor(Date.now() / 1e3) });
}
export {
  qt as ACCOUNT_NAME,
  zt as ACCOUNT_OPEN,
  vt as AGENTS_WORDS,
  bt as AGENT_COMMENT_SITES,
  At as FOLDER_SERVER_LINE,
  Et as FOLDER_UNREAD,
  St as FOLDER_WORDS,
  Lt as LOOK_PARTS,
  It as LOOK_WORDS,
  ks as MAKE_CODE_MS,
  vs as PAIRING_PAUSED,
  Zt as PANEL_BUY_HOSTS,
  es as PANEL_CLIENTS,
  ts as PANEL_FRAMED_BY,
  ss as PANEL_SITE_MODES,
  bs as PAUSED_WORDS,
  As as SCAN_NUDGE_MS,
  Es as SCAN_WAIT_MS,
  oe as SIGN_LIMITS,
  Ss as TookTooLong,
  xt as VR_CHOICES,
  jt as VR_LIMIT_LINE,
  Yt as VR_LISTED,
  Gt as VR_WAY,
  $t as VR_WITH_SET,
  Ls as accountPageOk,
  Tt as applyChange,
  ys as approvalWindowFeatures,
  Vs as askLockDevice,
  us as askStorageAccess,
  cs as askStorageHandle,
  Hs as codeOnScreen,
  it as declineFamily,
  at as describeAllowed,
  pt as describeAsked,
  yt as describeFollow,
  _t as describeItem,
  Dt as describePermissions,
  Is as deviceLabel,
  Ot as encodeNpub,
  lt as familyDeclined,
  ke as familyDomain,
  Oe as familyOf,
  st as familyOffer,
  Pt as fillStandins,
  dt as findEmbeddedSigner,
  gt as forgetRefusals,
  ds as grantedStorageHandle,
  Ts as headsetPagesFor,
  _s as headsetPairUrl,
  $ as inFamily,
  gs as inHeadsetBrowser,
  Nt as isSignInAddress,
  Mt as keepersOf,
  De as knownAppName,
  Jt as knownAppsIn,
  K as knownFamily,
  fs as leavingWaits,
  He as loadAllowed,
  ht as loadRefusals,
  Rt as lookLines,
  Ct as mayCommentToAgents,
  Bt as mayHaveOwnFolder,
  ve as nameOfAddress,
  Ds as normalizeCode,
  Os as numberChoices,
  Ps as pairUrl,
  ns as panelClientAllowed,
  rs as panelFramedBySite,
  as as panelMessage,
  ct as passkeyCredential,
  xs as passkeyStoresLine,
  js as passkeySupported,
  ms as paymentBegins,
  Ns as phoneAddress,
  Ms as qrNumberChoices,
  Ft as readLookNote,
  Ut as readOwnerList,
  Rs as readPairLink,
  os as readPanelControl,
  is as readPanelHello,
  Cs as readQrText,
  Wt as readTypedAddress,
  ot as recordAllowed,
  rt as removeAllowed,
  Ws as renderQrSvg,
  Kt as resolveOwnerList,
  xe as saveAllowed,
  Vt as scopeOf,
  ut as servePasskeyWindow,
  Bs as showQrNumber,
  ft as signAsked,
  nt as standingFor,
  ws as storageAccessState,
  Ys as tellBrowser,
  Qt as vrAllowedFor,
  Fs as within
};
