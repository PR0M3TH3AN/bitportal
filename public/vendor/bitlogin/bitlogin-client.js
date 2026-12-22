import { v as P, r as pe, e as fe } from "./bitlogin-shared-PoPVOL8o.js";
import { a as U } from "./bitlogin-shared-D9CV5URU.js";
import { y as ge, z as K, A as te, m as ye, M as we, c as F, s as H, B as me, O as he, i as be, e as ke, C as ve, D as Ie, E as Ee, F as Se, G as ne, H as re, n as Ae, U as se, I as Oe, J as Te } from "./bitlogin-shared-BFCcnf05.js";
import { P as Le, r as Pe, p as xe } from "./bitlogin-shared-BRGA1Icv.js";
import { A as Ue, a as Ke } from "./bitlogin-shared-BRGA1Icv.js";
const oe = Symbol.for("bitlogin:question-window"), G = () => {
  const o = globalThis[oe];
  return o && !o.window.closed ? o : null;
}, ie = (o) => void (globalThis[oe] = o), J = async () => {
  const o = G();
  return !o || !await o.stands().catch(() => !1) ? !1 : (o.window.focus(), !0);
};
class I extends Error {
  constructor(a) {
    super(`BitLogin refused to ${a}. The application may not be allowed to, or the user may have signed out.`), this.name = "BitLoginRefused";
  }
}
const Ne = (o, a) => !!o && a.sign.every((u) => o.sign.includes(u)) && a.read.every((u) => o.read.includes(u)) && a.appData.every((u) => o.appData.includes(u) || o.appData.includes("*")) && a.proofs.every((u) => o.proofs.includes(u)) && a.peers.every((u) => o.peers.includes(u)), _e = 3e3;
function Be(o) {
  const a = ge(o.at), u = a && K(a) ? typeof location < "u" && K(location.origin) ? [location.origin] : [] : Object.keys(Le);
  if (!a) throw new Error("`at` must be the sign-in address's origin, such as https://bitlogin.network");
  const x = te(o.permissions);
  if (!x) throw new Error("`permissions` is not a permission set BitLogin will show a user. See docs/sign-in-window.md §SW9.2.");
  const ae = o.timeoutMs ?? 2e4, j = K(a) ? ye(o.localUnlockService) : null, N = (e) => Ae(e, j ? [...se, j] : se), f = document.createElement("iframe");
  f.src = `${a}/signer/`, f.title = "BitLogin signer", f.setAttribute("aria-hidden", "true"), f.tabIndex = -1, f.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
  let _ = !1, c = { signedIn: !1 };
  const ce = (e) => {
    const t = e;
    return !t || typeof t != "object" || typeof t.pubkey != "string" || !/^[0-9a-f]{64}$/.test(t.pubkey) ? {} : { known: { pubkey: t.pubkey, ...typeof t.name == "string" && t.name ? { name: t.name.slice(0, 100) } : {}, ...typeof t.picture == "string" && t.picture ? { picture: t.picture.slice(0, 2e3) } : {} } };
  };
  let w = { unlocked: !1 }, C, E;
  const A = typeof o.family == "string" ? o.family : void 0, le = A !== void 0 && o.guest === !0, k = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Map();
  let M = !1;
  const O = /* @__PURE__ */ new Map(), R = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), ue = (e) => {
    const t = e.unlocked === !0 && typeof e.pubkey == "string";
    typeof e.taken == "boolean" && (C = e.taken), A !== void 0 && typeof e.familyTaken == "boolean" && (E = e.familyTaken);
    const n = t ? te(e.permissions) ?? void 0 : void 0, r = t && Ne(n, x);
    _ = r && e.guest !== !0 && e.supportsBacklogImport === !0, w = { unlocked: t, ...t ? { pubkey: e.pubkey } : {} };
    const s = {
      signedIn: r,
      ...r ? { pubkey: e.pubkey } : {},
      ...r && typeof e.name == "string" ? { name: e.name } : {},
      ...r && typeof e.picture == "string" ? { picture: e.picture } : {},
      ...r && typeof e.about == "string" ? { about: e.about } : {},
      ...r && typeof e.banner == "string" ? { banner: e.banner } : {},
      ...r && typeof e.until == "number" ? { until: e.until } : {},
      ...r && typeof e.remembered == "boolean" ? { remembered: e.remembered } : {},
      ...t && !r ? { needsMore: !0 } : {},
      ...C !== void 0 ? { canAsk: C } : {},
      ...E !== void 0 ? { familyTaken: E } : {},
      // A guest is who they are here, for what a guest may do: not this application's set.
      ...t && e.guest === !0 ? { guest: !0, pubkey: e.pubkey } : {},
      ...r ? {} : ce(e.known)
    }, i = JSON.stringify(s) !== JSON.stringify(c);
    if (c = s, i) for (const l of k) l(c);
  }, q = (e) => {
    if (e.source !== f.contentWindow || e.origin !== a) return;
    const t = e.data;
    if (!t || typeof t != "object" || t.nswp !== ne || t.v !== re) return;
    if (t.t === "ready") return void $();
    if (t.t === "state" && ue(t), typeof t.id != "string") return;
    const n = O.get(t.id);
    if (n) return n(t);
    const r = g.get(t.id);
    r && (g.delete(t.id), clearTimeout(r.timer), r.resolve(t));
  }, T = (e) => f.contentWindow?.postMessage({ nswp: ne, v: re, ...e }, a), d = (e) => new Promise((t, n) => {
    if (M) return n(new Error("This BitLogin client was destroyed."));
    const r = R(), s = setTimeout(() => {
      g.delete(r), n(new Error("BitLogin's signer did not answer."));
    }, ae);
    g.set(r, { resolve: t, reject: n, timer: s }), z.then(() => T({ ...e, id: r }));
  });
  let $ = () => {
  };
  const z = new Promise((e) => {
    $ = e;
  });
  let V = null;
  const m = () => V ??= (async () => (await z, A !== void 0 && (!await Promise.race([d({ t: "want", family: A, ...le ? { guest: !0 } : {} }).then(() => !0, () => !1), new Promise((t) => setTimeout(() => t(!1), _e))]) || E === void 0) && (E = !1), await d({ t: "want", permissions: x, asks: !0 }), c))().catch((e) => {
    throw V = null, e;
  });
  window.addEventListener("message", q), f.addEventListener("load", () => $()), (o.mount ?? document.body).append(f), m().catch(() => {
  });
  const B = async (e, t) => {
    const n = await d(e);
    if (n.t !== "text" || typeof n.text != "string") throw new I(t);
    return n.text;
  }, Y = (e) => ({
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
      const i = Z(() => t() ? (clearInterval(l), s(!0), !0) : !1), l = setInterval(() => {
        n.closed && (clearInterval(l), d({ t: "state" }).catch(() => {
        }).then(() => {
          i(), s(t());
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
      const e = await d({ t: "driveHashes" }).catch(() => null), t = e?.t === "hashes" && Array.isArray(e.hashes) ? e.hashes : [];
      return [...new Set(t.filter((n) => typeof n == "string" && /^[0-9a-f]{64}$/u.test(n)))];
    },
    ready: () => m(),
    state: () => c,
    onChange(e) {
      return k.add(e), () => k.delete(e);
    },
    async signIn() {
      if (await m(), await J()) return !1;
      const e = window.open(`${a}/connect/`, "bitlogin-connect", U(navigator.userAgent));
      return e ? new Promise((t) => {
        const n = Z((s) => s.signedIn ? (clearInterval(r), t(!0), !0) : !1), r = setInterval(() => {
          e.closed && (clearInterval(r), d({ t: "state" }).catch(() => {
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
      if (await m(), await J()) return !1;
      const e = window.open(`${a}/connect/#switch`, "bitlogin-connect", U(navigator.userAgent));
      return e ? new Promise((t) => {
        const n = setInterval(() => {
          e.closed && (clearInterval(n), d({ t: "state" }).catch(() => {
          }).then(() => t(c.signedIn)));
        }, 400);
      }) : !1;
    },
    async roomPass(e) {
      await m();
      const t = await d({ t: "pass", session: e });
      if (t.t !== "signed" || !P(t.event)) throw new I("make a room pass");
      return t.event;
    },
    async signOut() {
      await d({ t: "lock" });
    },
    pair(e) {
      const t = R();
      let n = () => {
      };
      const r = new Promise((s) => {
        n = (i) => {
          O.delete(t), s(i);
        };
      });
      return O.set(t, (s) => {
        if (s.t === "pairing" && typeof s.code == "string" && typeof s.url == "string" && s.url.startsWith(`${a}/pair/#`) && typeof s.expires == "number") {
          e({ code: s.code, url: s.url, expires: s.expires, ...typeof s.number == "number" ? { number: s.number } : {} });
          return;
        }
        if (s.t === "paired") return n(!0);
        if (s.t === "pairing-expired" || s.t === "refused") return n(!1);
      }), m().then(() => T({ t: "pair", id: t })).catch(() => n(!1)), {
        done: r,
        cancel() {
          O.has(t) && (T({ t: "pairCancel", id: t }), n(!1));
        }
      };
    },
    get supportsBacklogImport() {
      return !M && _;
    },
    async reviewBacklog(e, t) {
      let n;
      try {
        n = pe(structuredClone(e));
      } catch {
        return null;
      }
      if (!n || n.op === "import" && !_ || !c.signedIn || c.pubkey !== n.owner) return null;
      const r = await b({ t: "backlog", request: n }, t);
      return r?.t !== "backlog-result" || !c.signedIn || c.pubkey !== n.owner ? null : fe(n, r.result);
    },
    async propose(e, t) {
      if (!Se.includes(e.kind)) return null;
      const n = await b({ t: "propose", event: { kind: e.kind, content: e.content, tags: e.tags } }, t), r = n?.event;
      if (n?.t !== "signed" || !P(r)) return null;
      const s = (i) => JSON.stringify(i.filter((l) => l[0] !== Oe));
      return r.pubkey !== w.pubkey || r.kind !== e.kind || r.content !== e.content || s(r.tags) !== s(e.tags) ? null : r;
    },
    async look(e, t) {
      const n = ve(e, t?.model);
      if ("why" in n) return null;
      const { model: r, ...s } = t ?? {}, i = await b({ t: "look", look: n.parts, ...n.model ? { model: n.model } : {} }, s), l = i?.event;
      return i?.t !== "signed" || !l || !P(l) || l.pubkey !== w.pubkey || !Ie(l) ? null : JSON.stringify(Ee(n.parts, n.model, l.created_at).tags) === JSON.stringify(l.tags) ? l : null;
    },
    async pay(e, t) {
      const n = ke(e);
      if (!n) return null;
      const r = await b({ t: "pay", invoice: n }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async tip(e, t) {
      const n = be(e.sats);
      if (!n || e.to !== void 0 && !/^[0-9a-f]{64}$/u.test(e.to)) return null;
      const r = await b({ t: "tip", sats: n, ...e.to ? { to: e.to } : {} }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async buy(e, t) {
      const n = F(e);
      if (!n || !me(a)) return null;
      const r = t?.panel && u.includes(location.origin) ? X(t.panel, "ask") : null, s = await b({ t: "buy", listing: n }, r ? { show: r.show } : t).finally(() => r?.close());
      if (s?.t === "unconfirmed") return { status: "paid-unconfirmed", ...typeof s.order == "string" && he.test(s.order) ? { order: s.order } : {} };
      const i = s?.t === "bought" ? N(s.receipt) : null;
      return H(i, { buyer: w.pubkey ?? "", listing: n, now: Date.now() / 1e3 }) ? { status: "bought", receipt: i.event, ...typeof s.delivery == "string" ? { delivery: s.delivery } : {} } : s?.t === "bought" ? { status: "paid-unconfirmed" } : null;
    },
    async have(e) {
      const t = F(e);
      if (!t) return null;
      const n = await d({ t: "have", listing: t }).catch(() => null), r = n?.t === "receipt" ? N(n.receipt) : null;
      return H(r, { buyer: w.pubkey ?? "", listing: t, now: Date.now() / 1e3 }) ? r.event : null;
    },
    async haveAll(e) {
      const t = [...new Set((Array.isArray(e) ? e : []).map(F).filter((i) => !!i))].slice(0, 100);
      if (t.length === 0) return [];
      const n = await d({ t: "have", listings: t }).catch(() => null), r = n?.t === "receipts" && Array.isArray(n.receipts) ? n.receipts : [], s = Date.now() / 1e3;
      return r.map((i) => N(i)).filter((i) => !!i && t.includes(i.listing) && H(i, { buyer: w.pubkey ?? "", listing: i.listing, now: s })).map((i) => i.event);
    },
    async getPublicKey() {
      if (!c.signedIn || !c.pubkey) throw new I("say who is signed in");
      return c.pubkey;
    },
    async signEvent(e, t) {
      const n = e.kind === 5 ? await b({ t: "sign", event: e }, t, !0) ?? {} : await d({ t: "sign", event: e }), r = n.event;
      if (n.t !== "signed" || !P(r)) throw new I("sign that");
      if (r.pubkey !== w.pubkey || r.kind !== e.kind || r.content !== e.content) throw new I("sign that");
      return r;
    },
    nip44: Y("nip44"),
    nip04: Y("nip04"),
    async decryptEvent(e, t) {
      if (!we.includes(e?.kind)) return B({ t: "read", event: e }, "read that");
      const n = await b({ t: "read", event: e }, t, !0);
      if (n?.t !== "text" || typeof n.text != "string") throw new I("read that");
      return n.text;
    },
    destroy() {
      M = !0, window.removeEventListener("message", q);
      for (const e of g.values())
        clearTimeout(e.timer), e.reject(new Error("This BitLogin client was destroyed."));
      g.clear(), k.clear(), f.remove();
    }
  };
  function X(e, t) {
    let n = null, r;
    const s = () => {
      clearInterval(r), removeEventListener("message", i), n?.remove(), n = null;
    }, i = (p) => {
      if (!n || p.source !== n.contentWindow || p.origin !== a) return;
      const y = Pe(p.data);
      y && (y.t === "ready" ? clearInterval(r) : y.t === "size" ? n.style.height = `${y.height ?? (y.size === "tall" ? 640 : 420)}px` : (y.t === "close" || y.t === "no-storage") && s());
    };
    return { show: () => {
      n = document.createElement("iframe"), n.src = `${a}/connect/panel/`, n.title = "BitLogin", n.allow = "publickey-credentials-get; storage-access", n.style.cssText = "display:block;width:100%;height:420px;border:0;background:transparent", addEventListener("message", i), e.appendChild(n);
      const p = () => n?.contentWindow?.postMessage(xe({ t: "hello", mode: t, world: location.origin }), a);
      return r = setInterval(p, 300), n.addEventListener("load", p), !0;
    }, close: s };
  }
  async function b(e, t, n = !1) {
    if (!w.unlocked) return null;
    await m();
    const r = (v) => (t?.why?.(v), null);
    if (!n && !t?.show && await J()) return r("open");
    const s = R(), i = (v) => new Promise((W) => {
      const de = setTimeout(() => {
        g.delete(s), W(null);
      }, v);
      g.set(s, { resolve: W, reject: () => W(null), timer: de });
    }), l = i(8e3);
    T({ ...e, id: s });
    const p = await l;
    if (p?.t === "refused" && p.why === "open")
      return G()?.window.focus(), r("open");
    if (n && p && p.t !== "asking") return p;
    if (p?.t !== "asking") return r("unclear");
    const y = i(Te + 1e4);
    let L = !1;
    try {
      L = await t?.show?.() === !0;
    } catch {
      L = !1;
    }
    const D = L ? null : window.open(`${a}/connect/`, "bitlogin-connect", U(navigator.userAgent));
    if (!L && !D) {
      const v = g.get(s);
      return v && (clearTimeout(v.timer), g.delete(s)), r("unclear");
    }
    const ee = {};
    D && ["pay", "tip", "buy", "propose", "sign"].includes(String(e.t)) && ie({ window: D, mine: ee, stands: async () => (await d({ t: "standing" })).open === !0 });
    const S = await y;
    return G()?.mine === ee && S !== null && ie(null), S === null || S.t === "refused" ? r(S?.why === "declined" ? "declined" : "unclear") : S;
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
  Ke as ACCOUNT_OPEN,
  I as BitLoginRefused,
  Be as createBitLoginClient
};
