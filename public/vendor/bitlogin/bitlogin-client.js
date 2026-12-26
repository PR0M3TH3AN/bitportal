import { K as pe, M as K, O as te, w as fe, Q as ge, V as P, k as U, E as F, W as ye, X as we, q as me, l as he, Y as be, Z as ke, _ as ve, $ as Ie, r as Ee, a0 as Se, a1 as ne, a2 as re, A as Ae, U as se, a3 as Le, a4 as Oe } from "./bitlogin-shared-B1eUgpPU.js";
import { a as q } from "./bitlogin-shared-S6J2Xy3b.js";
import { P as Te, r as Pe, p as xe } from "./bitlogin-shared-C8eb01k-.js";
import { A as Ue, a as Fe } from "./bitlogin-shared-C8eb01k-.js";
const Ne = (i) => typeof i.stays == "boolean" ? i.stays ? { remembered: !0 } : {} : typeof i.remembered == "boolean" ? { remembered: i.remembered } : {}, _e = (i, a, u) => i && !a && u.guest !== !0 ? { needsMore: !0 } : {}, oe = Symbol.for("bitlogin:question-window"), J = () => {
  const i = globalThis[oe];
  return i && !i.window.closed ? i : null;
}, ie = (i) => void (globalThis[oe] = i), H = async () => {
  const i = J();
  return !i || !await i.stands().catch(() => !1) ? !1 : (i.window.focus(), !0);
};
class I extends Error {
  constructor(a) {
    super(`BitLogin refused to ${a}. The application may not be allowed to, or the user may have signed out.`), this.name = "BitLoginRefused";
  }
}
const $e = (i, a) => !!i && a.sign.every((u) => i.sign.includes(u)) && a.read.every((u) => i.read.includes(u)) && a.appData.every((u) => i.appData.includes(u) || i.appData.includes("*")) && a.proofs.every((u) => i.proofs.includes(u)) && a.peers.every((u) => i.peers.includes(u)), Me = 3e3;
function De(i) {
  const a = pe(i.at), u = a && K(a) ? typeof location < "u" && K(location.origin) ? [location.origin] : [] : Object.keys(Te);
  if (!a) throw new Error("`at` must be the sign-in address's origin, such as https://bitlogin.network");
  const x = te(i.permissions);
  if (!x) throw new Error("`permissions` is not a permission set BitLogin will show a user. See docs/sign-in-window.md §SW9.2.");
  const ae = i.timeoutMs ?? 2e4, j = K(a) ? fe(i.localUnlockService) : null, N = (e) => Ae(e, j ? [...se, j] : se), f = document.createElement("iframe");
  f.src = `${a}/signer/`, f.title = "BitLogin signer", f.setAttribute("aria-hidden", "true"), f.tabIndex = -1, f.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
  let _ = !1, c = { signedIn: !1 };
  const ce = (e) => {
    const t = e;
    return !t || typeof t != "object" || typeof t.pubkey != "string" || !/^[0-9a-f]{64}$/.test(t.pubkey) ? {} : { known: { pubkey: t.pubkey, ...typeof t.name == "string" && t.name ? { name: t.name.slice(0, 100) } : {}, ...typeof t.picture == "string" && t.picture ? { picture: t.picture.slice(0, 2e3) } : {} } };
  };
  let w = { unlocked: !1 }, $, E;
  const A = typeof i.family == "string" ? i.family : void 0, le = A !== void 0 && i.guest === !0, k = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Map();
  let M = !1;
  const L = /* @__PURE__ */ new Map(), R = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), ue = (e) => {
    const t = e.unlocked === !0 && typeof e.pubkey == "string";
    typeof e.taken == "boolean" && ($ = e.taken), A !== void 0 && typeof e.familyTaken == "boolean" && (E = e.familyTaken);
    const n = t ? te(e.permissions) ?? void 0 : void 0, r = t && $e(n, x);
    _ = r && e.guest !== !0 && e.supportsBacklogImport === !0, w = { unlocked: t, ...t ? { pubkey: e.pubkey } : {} };
    const s = {
      signedIn: r,
      ...r ? { pubkey: e.pubkey } : {},
      ...r && typeof e.name == "string" ? { name: e.name } : {},
      ...r && typeof e.picture == "string" ? { picture: e.picture } : {},
      ...r && typeof e.about == "string" ? { about: e.about } : {},
      ...r && typeof e.banner == "string" ? { banner: e.banner } : {},
      ...r && typeof e.until == "number" ? { until: e.until } : {},
      ...r ? Ne(e) : {},
      ..._e(t, r, e),
      ...$ !== void 0 ? { canAsk: $ } : {},
      ...E !== void 0 ? { familyTaken: E } : {},
      // A guest is who they are here, for what a guest may do: not this application's set.
      ...t && e.guest === !0 ? { guest: !0, pubkey: e.pubkey } : {},
      ...r ? {} : ce(e.known)
    }, o = JSON.stringify(s) !== JSON.stringify(c);
    if (c = s, o) for (const l of k) l(c);
  }, G = (e) => {
    if (e.source !== f.contentWindow || e.origin !== a) return;
    const t = e.data;
    if (!t || typeof t != "object" || t.nswp !== ne || t.v !== re) return;
    if (t.t === "ready") return void C();
    if (t.t === "state" && ue(t), typeof t.id != "string") return;
    const n = L.get(t.id);
    if (n) return n(t);
    const r = g.get(t.id);
    r && (g.delete(t.id), clearTimeout(r.timer), r.resolve(t));
  }, O = (e) => f.contentWindow?.postMessage({ nswp: ne, v: re, ...e }, a), p = (e) => new Promise((t, n) => {
    if (M) return n(new Error("This BitLogin client was destroyed."));
    const r = R(), s = setTimeout(() => {
      g.delete(r), n(new Error("BitLogin's signer did not answer."));
    }, ae);
    g.set(r, { resolve: t, reject: n, timer: s }), V.then(() => O({ ...e, id: r }));
  });
  let C = () => {
  };
  const V = new Promise((e) => {
    C = e;
  });
  let Y = null;
  const m = () => Y ??= (async () => (await V, A !== void 0 && (!await Promise.race([p({ t: "want", family: A, ...le ? { guest: !0 } : {} }).then(() => !0, () => !1), new Promise((t) => setTimeout(() => t(!1), Me))]) || E === void 0) && (E = !1), await p({ t: "want", permissions: x, asks: !0 }), c))().catch((e) => {
    throw Y = null, e;
  });
  window.addEventListener("message", G), f.addEventListener("load", () => C()), (i.mount ?? document.body).append(f), m().catch(() => {
  });
  const B = async (e, t) => {
    const n = await p(e);
    if (n.t !== "text" || typeof n.text != "string") throw new I(t);
    return n.text;
  }, z = (e) => ({
    encrypt: (t, n) => B({ t: "encrypt", peer: t, text: n, scheme: e }, "encrypt that"),
    decrypt: (t, n) => B({ t: "decrypt", peer: t, text: n, scheme: e }, "decrypt that")
  });
  let h = null;
  const Q = (e, t) => {
    if (h && !h.window.closed && h.mode === e) {
      try {
        h.window.focus();
      } catch {
      }
      return { opened: !0, done: h.done };
    }
    const n = window.open(`${a}/headset/${e}`, "bitlogin-headset", "popup");
    if (!n) return { opened: !1, done: Promise.resolve(!1) };
    m().catch(() => {
    });
    const r = new Promise((s) => {
      const o = Z(() => t() ? (clearInterval(l), s(!0), !0) : !1), l = setInterval(() => {
        n.closed && (clearInterval(l), p({ t: "state" }).catch(() => {
        }).then(() => {
          o(), s(t());
        }));
      }, 400);
    });
    return h = { window: n, mode: e, done: r }, r.then(() => {
      h?.done === r && (h = null);
    }), { opened: !0, done: r };
  };
  return {
    panelHosts: u,
    whyRefused: () => !!a && !!window.open(`${a}/sites/`, "bitlogin-sites", "popup,width=480,height=760"),
    files: ({ panel: e }) => {
      if (!(e instanceof HTMLElement) || !u.includes(location.origin)) return null;
      const t = X(e, "files");
      return t.show(), { close: t.close };
    },
    driveHashes: async () => {
      const e = await p({ t: "driveHashes" }).catch(() => null), t = e?.t === "hashes" && Array.isArray(e.hashes) ? e.hashes : [];
      return [...new Set(t.filter((n) => typeof n == "string" && /^[0-9a-f]{64}$/u.test(n)))];
    },
    ready: () => m(),
    state: () => c,
    onChange(e) {
      return k.add(e), () => k.delete(e);
    },
    async signIn() {
      if (await m(), await H()) return !1;
      const e = window.open(`${a}/connect/`, "bitlogin-connect", q(navigator.userAgent));
      return e ? new Promise((t) => {
        const n = Z((s) => s.signedIn ? (clearInterval(r), t(!0), !0) : !1), r = setInterval(() => {
          e.closed && (clearInterval(r), p({ t: "state" }).catch(() => {
          }).then(() => {
            n(), t(c.signedIn);
          }));
        }, 400);
      }) : !1;
    },
    signInFromPhone() {
      return Q("", () => c.signedIn);
    },
    createFromPhone() {
      return Q("#create", () => c.signedIn && !c.guest);
    },
    async switchAccount() {
      if (await m(), await H()) return !1;
      const e = window.open(`${a}/connect/#switch`, "bitlogin-connect", q(navigator.userAgent));
      return e ? new Promise((t) => {
        const n = setInterval(() => {
          e.closed && (clearInterval(n), p({ t: "state" }).catch(() => {
          }).then(() => t(c.signedIn)));
        }, 400);
      }) : !1;
    },
    async roomPass(e) {
      await m();
      const t = await p({ t: "pass", session: e });
      if (t.t !== "signed" || !P(t.event)) throw new I("make a room pass");
      return t.event;
    },
    async signOut() {
      await p({ t: "lock" });
    },
    pair(e) {
      const t = R();
      let n = () => {
      };
      const r = new Promise((s) => {
        n = (o) => {
          L.delete(t), s(o);
        };
      });
      return L.set(t, (s) => {
        if (s.t === "pairing" && typeof s.code == "string" && typeof s.url == "string" && s.url.startsWith(`${a}/pair/#`) && typeof s.expires == "number") {
          e({ code: s.code, url: s.url, expires: s.expires, ...typeof s.number == "number" ? { number: s.number } : {} });
          return;
        }
        if (s.t === "paired") return n(!0);
        if (s.t === "pairing-expired" || s.t === "refused") return n(!1);
      }), m().then(() => O({ t: "pair", id: t })).catch(() => n(!1)), {
        done: r,
        cancel() {
          L.has(t) && (O({ t: "pairCancel", id: t }), n(!1));
        }
      };
    },
    get supportsBacklogImport() {
      return !M && _;
    },
    async reviewBacklog(e, t) {
      let n;
      try {
        n = Ee(structuredClone(e));
      } catch {
        return null;
      }
      if (!n || n.op === "import" && !_ || !c.signedIn || c.pubkey !== n.owner) return null;
      const r = await b({ t: "backlog", request: n }, t);
      return r?.t !== "backlog-result" || !c.signedIn || c.pubkey !== n.owner ? null : Se(n, r.result);
    },
    async propose(e, t) {
      if (!Ie.includes(e.kind)) return null;
      const n = await b({ t: "propose", event: { kind: e.kind, content: e.content, tags: e.tags } }, t), r = n?.event;
      if (n?.t !== "signed" || !P(r)) return null;
      const s = (o) => JSON.stringify(o.filter((l) => l[0] !== Le));
      return r.pubkey !== w.pubkey || r.kind !== e.kind || r.content !== e.content || s(r.tags) !== s(e.tags) ? null : r;
    },
    async look(e, t) {
      const n = be(e, t?.model);
      if ("why" in n) return null;
      const { model: r, ...s } = t ?? {}, o = await b({ t: "look", look: n.parts, ...n.model ? { model: n.model } : {} }, s), l = o?.event;
      return o?.t !== "signed" || !l || !P(l) || l.pubkey !== w.pubkey || !ke(l) ? null : JSON.stringify(ve(n.parts, n.model, l.created_at).tags) === JSON.stringify(l.tags) ? l : null;
    },
    async pay(e, t) {
      const n = he(e);
      if (!n) return null;
      const r = await b({ t: "pay", invoice: n }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async tip(e, t) {
      const n = me(e.sats);
      if (!n || e.to !== void 0 && !/^[0-9a-f]{64}$/u.test(e.to)) return null;
      const r = await b({ t: "tip", sats: n, ...e.to ? { to: e.to } : {} }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async buy(e, t) {
      const n = U(e);
      if (!n || !ye(a)) return null;
      const r = t?.panel && u.includes(location.origin) ? X(t.panel, "ask") : null, s = await b({ t: "buy", listing: n }, r ? { ...t, show: r.show } : t).finally(() => r?.close());
      if (s?.t === "unconfirmed") return { status: "paid-unconfirmed", ...typeof s.order == "string" && we.test(s.order) ? { order: s.order } : {} };
      const o = s?.t === "bought" ? N(s.receipt) : null;
      return F(o, { buyer: w.pubkey ?? "", listing: n, now: Date.now() / 1e3 }) ? { status: "bought", receipt: o.event, ...typeof s.delivery == "string" ? { delivery: s.delivery } : {} } : s?.t === "bought" ? { status: "paid-unconfirmed" } : null;
    },
    async have(e) {
      const t = U(e);
      if (!t) return null;
      const n = await p({ t: "have", listing: t }).catch(() => null), r = n?.t === "receipt" ? N(n.receipt) : null;
      return F(r, { buyer: w.pubkey ?? "", listing: t, now: Date.now() / 1e3 }) ? r.event : null;
    },
    async haveAll(e) {
      const t = [...new Set((Array.isArray(e) ? e : []).map(U).filter((o) => !!o))].slice(0, 100);
      if (t.length === 0) return [];
      const n = await p({ t: "have", listings: t }).catch(() => null), r = n?.t === "receipts" && Array.isArray(n.receipts) ? n.receipts : [], s = Date.now() / 1e3;
      return r.map((o) => N(o)).filter((o) => !!o && t.includes(o.listing) && F(o, { buyer: w.pubkey ?? "", listing: o.listing, now: s })).map((o) => o.event);
    },
    async getPublicKey() {
      if (!c.signedIn || !c.pubkey) throw new I("say who is signed in");
      return c.pubkey;
    },
    async signEvent(e, t) {
      const n = e.kind === 5 ? await b({ t: "sign", event: e }, t, !0) ?? {} : await p({ t: "sign", event: e }), r = n.event;
      if (n.t !== "signed" || !P(r)) throw new I("sign that");
      if (r.pubkey !== w.pubkey || r.kind !== e.kind || r.content !== e.content) throw new I("sign that");
      return r;
    },
    nip44: z("nip44"),
    nip04: z("nip04"),
    async decryptEvent(e, t) {
      if (!ge.includes(e?.kind)) return B({ t: "read", event: e }, "read that");
      const n = await b({ t: "read", event: e }, t, !0);
      if (n?.t !== "text" || typeof n.text != "string") throw new I("read that");
      return n.text;
    },
    destroy() {
      M = !0, window.removeEventListener("message", G);
      for (const e of g.values())
        clearTimeout(e.timer), e.reject(new Error("This BitLogin client was destroyed."));
      g.clear(), k.clear(), f.remove();
    }
  };
  function X(e, t) {
    let n = null, r;
    const s = () => {
      clearInterval(r), removeEventListener("message", o), n?.remove(), n = null;
    }, o = (d) => {
      if (!n || d.source !== n.contentWindow || d.origin !== a) return;
      const y = Pe(d.data);
      y && (y.t === "ready" ? clearInterval(r) : y.t === "size" ? n.style.height = `${y.height ?? (y.size === "tall" ? 640 : 420)}px` : (y.t === "close" || y.t === "no-storage") && s());
    };
    return { show: () => {
      n = document.createElement("iframe"), n.src = `${a}/connect/panel/`, n.title = "BitLogin", n.allow = "publickey-credentials-get; storage-access", n.style.cssText = "display:block;width:100%;height:420px;border:0;background:transparent", addEventListener("message", o), e.appendChild(n);
      const d = () => n?.contentWindow?.postMessage(xe({ t: "hello", mode: t, world: location.origin }), a);
      return r = setInterval(d, 300), n.addEventListener("load", d), !0;
    }, close: s };
  }
  async function b(e, t, n = !1) {
    if (!w.unlocked) return null;
    await m();
    const r = (v) => (t?.why?.(v), null);
    if (!n && !t?.show && await H()) return r("open");
    const s = R(), o = (v) => new Promise((W) => {
      const de = setTimeout(() => {
        g.delete(s), W(null);
      }, v);
      g.set(s, { resolve: W, reject: () => W(null), timer: de });
    }), l = o(8e3);
    O({ ...e, id: s });
    const d = await l;
    if (d?.t === "refused" && d.why === "open")
      return J()?.window.focus(), r("open");
    if (n && d && d.t !== "asking") return d;
    if (d?.t === "refused" && d.why === "slow") return r("slow");
    if (d?.t !== "asking") return r("unclear");
    const y = o(Oe + 1e4);
    let T = !1;
    try {
      T = await t?.show?.() === !0;
    } catch {
      T = !1;
    }
    const D = T ? null : window.open(`${a}/connect/`, "bitlogin-connect", q(navigator.userAgent));
    if (!T && !D) {
      const v = g.get(s);
      return v && (clearTimeout(v.timer), g.delete(s)), r("unclear");
    }
    const ee = {};
    D && ["pay", "tip", "buy", "propose", "sign"].includes(String(e.t)) && ie({ window: D, mine: ee, stands: async () => (await p({ t: "standing" })).open === !0 });
    const S = await y;
    return J()?.mine === ee && S !== null && ie(null), S === null || S.t === "refused" ? r(S?.why === "declined" ? "declined" : "unclear") : S;
  }
  function Z(e) {
    const t = (n) => {
      e(n) && k.delete(t);
    };
    return k.add(t), () => k.delete(t);
  }
}
export {
  Ue as ACCOUNT_NAME,
  Fe as ACCOUNT_OPEN,
  I as BitLoginRefused,
  De as createBitLoginClient
};
