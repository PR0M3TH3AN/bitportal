import { w as Z, x as J, y as ee, l as te, M as ne, z as E, c as _, p as M, A as re, h as ie, d as se, B as oe, C as ae, D as ce, E as ue, F, G as j, k as le, U as V, H as pe, I as de } from "./bitlogin-shared-B-t_eccn.js";
import { A as be, a as ke } from "./bitlogin-shared-XoKArAuT.js";
class b extends Error {
  constructor(o) {
    super(`BitLogin refused to ${o}. The application may not be allowed to, or the user may have signed out.`), this.name = "BitLoginRefused";
  }
}
const fe = (c, o) => !!c && o.sign.every((u) => c.sign.includes(u)) && o.read.every((u) => c.read.includes(u)) && o.appData.every((u) => c.appData.includes(u) || c.appData.includes("*")) && o.proofs.every((u) => c.proofs.includes(u)) && o.peers.every((u) => c.peers.includes(u)), ye = 3e3;
function we(c) {
  const o = Z(c.at);
  if (!o) throw new Error("`at` must be the sign-in address's origin, such as https://bitlogin.network");
  const u = J(c.permissions);
  if (!u) throw new Error("`permissions` is not a permission set BitLogin will show a user. See docs/sign-in-window.md §SW9.2.");
  const Y = c.timeoutMs ?? 2e4, $ = ee(o) ? te(c.localUnlockService) : null, x = (e) => le(e, $ ? [...V, $] : V), d = document.createElement("iframe");
  d.src = `${o}/signer/`, d.title = "BitLogin signer", d.setAttribute("aria-hidden", "true"), d.tabIndex = -1, d.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
  let l = { signedIn: !1 };
  const q = (e) => {
    const t = e;
    return !t || typeof t != "object" || typeof t.pubkey != "string" || !/^[0-9a-f]{64}$/.test(t.pubkey) ? {} : { known: { pubkey: t.pubkey, ...typeof t.name == "string" && t.name ? { name: t.name.slice(0, 100) } : {}, ...typeof t.picture == "string" && t.picture ? { picture: t.picture.slice(0, 2e3) } : {} } };
  };
  let y = { unlocked: !1 }, O, k;
  const v = typeof c.family == "string" ? c.family : void 0, z = v !== void 0 && c.guest === !0, m = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
  let R = !1;
  const I = /* @__PURE__ */ new Map(), T = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), H = (e) => {
    const t = e.unlocked === !0 && typeof e.pubkey == "string";
    typeof e.taken == "boolean" && (O = e.taken), v !== void 0 && typeof e.familyTaken == "boolean" && (k = e.familyTaken);
    const n = t ? J(e.permissions) ?? void 0 : void 0, r = t && fe(n, u);
    y = { unlocked: t, ...t ? { pubkey: e.pubkey } : {} };
    const i = {
      signedIn: r,
      ...r ? { pubkey: e.pubkey } : {},
      ...r && typeof e.name == "string" ? { name: e.name } : {},
      ...r && typeof e.picture == "string" ? { picture: e.picture } : {},
      ...r && typeof e.about == "string" ? { about: e.about } : {},
      ...r && typeof e.banner == "string" ? { banner: e.banner } : {},
      ...r && typeof e.until == "number" ? { until: e.until } : {},
      ...r && typeof e.remembered == "boolean" ? { remembered: e.remembered } : {},
      ...t && !r ? { needsMore: !0 } : {},
      ...O !== void 0 ? { canAsk: O } : {},
      ...k !== void 0 ? { familyTaken: k } : {},
      // A guest is who they are here, for what a guest may do: not this application's set.
      ...t && e.guest === !0 ? { guest: !0, pubkey: e.pubkey } : {},
      ...r ? {} : q(e.known)
    }, s = JSON.stringify(i) !== JSON.stringify(l);
    if (l = i, s) for (const a of m) a(l);
  }, D = (e) => {
    if (e.source !== d.contentWindow || e.origin !== o) return;
    const t = e.data;
    if (!t || typeof t != "object" || t.nswp !== F || t.v !== j) return;
    if (t.t === "ready") return void P();
    if (t.t === "state" && H(t), typeof t.id != "string") return;
    const n = I.get(t.id);
    if (n) return n(t);
    const r = f.get(t.id);
    r && (f.delete(t.id), clearTimeout(r.timer), r.resolve(t));
  }, S = (e) => d.contentWindow?.postMessage({ nswp: F, v: j, ...e }, o), p = (e) => new Promise((t, n) => {
    if (R) return n(new Error("This BitLogin client was destroyed."));
    const r = T(), i = setTimeout(() => {
      f.delete(r), n(new Error("BitLogin's signer did not answer."));
    }, Y);
    f.set(r, { resolve: t, reject: n, timer: i }), B.then(() => S({ ...e, id: r }));
  });
  let P = () => {
  };
  const B = new Promise((e) => {
    P = e;
  });
  let U = null;
  const g = () => U ??= (async () => (await B, v !== void 0 && (!await Promise.race([p({ t: "want", family: v, ...z ? { guest: !0 } : {} }).then(() => !0, () => !1), new Promise((t) => setTimeout(() => t(!1), ye))]) || k === void 0) && (k = !1), await p({ t: "want", permissions: u, asks: !0 }), l))().catch((e) => {
    throw U = null, e;
  });
  window.addEventListener("message", D), d.addEventListener("load", () => P()), (c.mount ?? document.body).append(d), g().catch(() => {
  });
  const L = async (e, t) => {
    const n = await p(e);
    if (n.t !== "text" || typeof n.text != "string") throw new b(t);
    return n.text;
  }, K = (e) => ({
    encrypt: (t, n) => L({ t: "encrypt", peer: t, text: n, scheme: e }, "encrypt that"),
    decrypt: (t, n) => L({ t: "decrypt", peer: t, text: n, scheme: e }, "decrypt that")
  });
  let w = null;
  const W = (e, t) => {
    if (w && !w.window.closed && w.mode === e) {
      try {
        w.window.focus();
      } catch {
      }
      return { opened: !0, done: w.done };
    }
    const n = window.open(`${o}/headset/${e}`, "bitlogin-headset", "popup");
    if (!n) return { opened: !1, done: Promise.resolve(!1) };
    g().catch(() => {
    });
    const r = new Promise((i) => {
      const s = G(() => t() ? (clearInterval(a), i(!0), !0) : !1), a = setInterval(() => {
        n.closed && (clearInterval(a), p({ t: "state" }).catch(() => {
        }).then(() => {
          s(), i(t());
        }));
      }, 400);
    });
    return w = { window: n, mode: e, done: r }, r.then(() => {
      w?.done === r && (w = null);
    }), { opened: !0, done: r };
  };
  return {
    ready: () => g(),
    state: () => l,
    onChange(e) {
      return m.add(e), () => m.delete(e);
    },
    async signIn() {
      await g();
      const e = window.open(`${o}/connect/`, "bitlogin-connect", "popup,width=480,height=760");
      return e ? new Promise((t) => {
        const n = G((i) => i.signedIn ? (clearInterval(r), t(!0), !0) : !1), r = setInterval(() => {
          e.closed && (clearInterval(r), p({ t: "state" }).catch(() => {
          }).then(() => {
            n(), t(l.signedIn);
          }));
        }, 400);
      }) : !1;
    },
    signInFromPhone() {
      return W("", () => l.signedIn);
    },
    createFromPhone() {
      return W("#create", () => l.signedIn && !l.guest);
    },
    async switchAccount() {
      await g();
      const e = window.open(`${o}/connect/#switch`, "bitlogin-connect", "popup,width=480,height=760");
      return e ? new Promise((t) => {
        const n = setInterval(() => {
          e.closed && (clearInterval(n), p({ t: "state" }).catch(() => {
          }).then(() => t(l.signedIn)));
        }, 400);
      }) : !1;
    },
    async roomPass(e) {
      await g();
      const t = await p({ t: "pass", session: e });
      if (t.t !== "signed" || !E(t.event)) throw new b("make a room pass");
      return t.event;
    },
    async signOut() {
      await p({ t: "lock" });
    },
    pair(e) {
      const t = T();
      let n = () => {
      };
      const r = new Promise((i) => {
        n = (s) => {
          I.delete(t), i(s);
        };
      });
      return I.set(t, (i) => {
        if (i.t === "pairing" && typeof i.code == "string" && typeof i.url == "string" && i.url.startsWith(`${o}/pair/#`) && typeof i.expires == "number") {
          e({ code: i.code, url: i.url, expires: i.expires, ...typeof i.number == "number" ? { number: i.number } : {} });
          return;
        }
        if (i.t === "paired") return n(!0);
        if (i.t === "pairing-expired" || i.t === "refused") return n(!1);
      }), g().then(() => S({ t: "pair", id: t })).catch(() => n(!1)), {
        done: r,
        cancel() {
          I.has(t) && (S({ t: "pairCancel", id: t }), n(!1));
        }
      };
    },
    async propose(e, t) {
      if (!ue.includes(e.kind)) return null;
      const n = await h({ t: "propose", event: { kind: e.kind, content: e.content, tags: e.tags } }, t), r = n?.event;
      if (n?.t !== "signed" || !E(r)) return null;
      const i = (s) => JSON.stringify(s.filter((a) => a[0] !== pe));
      return r.pubkey !== y.pubkey || r.kind !== e.kind || r.content !== e.content || i(r.tags) !== i(e.tags) ? null : r;
    },
    async look(e, t) {
      const n = oe(e, t?.model);
      if ("why" in n) return null;
      const { model: r, ...i } = t ?? {}, s = await h({ t: "look", look: n.parts, ...n.model ? { model: n.model } : {} }, i), a = s?.event;
      return s?.t !== "signed" || !a || !E(a) || a.pubkey !== y.pubkey || !ae(a) ? null : JSON.stringify(ce(n.parts, n.model, a.created_at).tags) === JSON.stringify(a.tags) ? a : null;
    },
    async pay(e, t) {
      const n = se(e);
      if (!n) return null;
      const r = await h({ t: "pay", invoice: n }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async tip(e, t) {
      const n = ie(e.sats);
      if (!n || e.to !== void 0 && !/^[0-9a-f]{64}$/u.test(e.to)) return null;
      const r = await h({ t: "tip", sats: n, ...e.to ? { to: e.to } : {} }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async buy(e, t) {
      const n = _(e);
      if (!n || !re(o)) return null;
      const r = await h({ t: "buy", listing: n }, t), i = r?.t === "bought" ? x(r.receipt) : null;
      return M(i, { buyer: y.pubkey ?? "", listing: n, now: Date.now() / 1e3 }) ? { receipt: i.event, ...typeof r.delivery == "string" ? { delivery: r.delivery } : {} } : null;
    },
    async have(e) {
      const t = _(e);
      if (!t) return null;
      const n = await p({ t: "have", listing: t }).catch(() => null), r = n?.t === "receipt" ? x(n.receipt) : null;
      return M(r, { buyer: y.pubkey ?? "", listing: t, now: Date.now() / 1e3 }) ? r.event : null;
    },
    async haveAll(e) {
      const t = [...new Set((Array.isArray(e) ? e : []).map(_).filter((s) => !!s))].slice(0, 100);
      if (t.length === 0) return [];
      const n = await p({ t: "have", listings: t }).catch(() => null), r = n?.t === "receipts" && Array.isArray(n.receipts) ? n.receipts : [], i = Date.now() / 1e3;
      return r.map((s) => x(s)).filter((s) => !!s && t.includes(s.listing) && M(s, { buyer: y.pubkey ?? "", listing: s.listing, now: i })).map((s) => s.event);
    },
    async getPublicKey() {
      if (!l.signedIn || !l.pubkey) throw new b("say who is signed in");
      return l.pubkey;
    },
    async signEvent(e, t) {
      const n = e.kind === 5 ? await h({ t: "sign", event: e }, t, !0) ?? {} : await p({ t: "sign", event: e }), r = n.event;
      if (n.t !== "signed" || !E(r)) throw new b("sign that");
      if (r.pubkey !== y.pubkey || r.kind !== e.kind || r.content !== e.content) throw new b("sign that");
      return r;
    },
    nip44: K("nip44"),
    nip04: K("nip04"),
    async decryptEvent(e, t) {
      if (!ne.includes(e?.kind)) return L({ t: "read", event: e }, "read that");
      const n = await h({ t: "read", event: e }, t, !0);
      if (n?.t !== "text" || typeof n.text != "string") throw new b("read that");
      return n.text;
    },
    destroy() {
      R = !0, window.removeEventListener("message", D);
      for (const e of f.values())
        clearTimeout(e.timer), e.reject(new Error("This BitLogin client was destroyed."));
      f.clear(), m.clear(), d.remove();
    }
  };
  async function h(e, t, n = !1) {
    if (!y.unlocked) return null;
    await g();
    const r = T(), i = (A) => new Promise((C) => {
      const X = setTimeout(() => {
        f.delete(r), C(null);
      }, A);
      f.set(r, { resolve: C, reject: () => C(null), timer: X });
    }), s = i(8e3);
    S({ ...e, id: r });
    const a = await s;
    if (n && a && a.t !== "asking") return a;
    if (a?.t !== "asking") return null;
    const Q = i(de + 1e4);
    let N = !1;
    try {
      N = await t?.show?.() === !0;
    } catch {
      N = !1;
    }
    if (!N && !window.open(`${o}/connect/`, "bitlogin-connect", "popup,width=480,height=760")) {
      const A = f.get(r);
      return A && (clearTimeout(A.timer), f.delete(r)), null;
    }
    return Q;
  }
  function G(e) {
    const t = (n) => {
      e(n) && m.delete(t);
    };
    return m.add(t), () => m.delete(t);
  }
}
export {
  be as ACCOUNT_NAME,
  ke as ACCOUNT_OPEN,
  b as BitLoginRefused,
  we as createBitLoginClient
};
