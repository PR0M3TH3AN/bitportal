import { v as O } from "./bitlogin-shared-DlPbKeeD.js";
import { w as Y, x as N, y as H, l as Q, p as U, z as X, h as Z, d as ee, A as te, B as W, C as K, c as G, k as ne, U as F, D as re, E as ie } from "./bitlogin-shared-BekQ06yv.js";
class h extends Error {
  constructor(s) {
    super(`BitLogin refused to ${s}. The application may not be allowed to, or the user may have signed out.`), this.name = "BitLoginRefused";
  }
}
const se = (o, s) => !!o && s.sign.every((a) => o.sign.includes(a)) && s.read.every((a) => o.read.includes(a)) && s.appData.every((a) => o.appData.includes(a) || o.appData.includes("*")) && s.proofs.every((a) => o.proofs.includes(a)) && s.peers.every((a) => o.peers.includes(a)), oe = 3e3;
function ue(o) {
  const s = Y(o.at);
  if (!s) throw new Error("`at` must be the sign-in address's origin, such as https://bitlogin.network");
  const a = N(o.permissions);
  if (!a) throw new Error("`permissions` is not a permission set BitLogin will show a user. See docs/sign-in-window.md §SW9.2.");
  const J = o.timeoutMs ?? 2e4, A = H(s) ? Q(o.localUnlockService) : null, $ = (e) => ne(e, A ? [...F, A] : F), u = document.createElement("iframe");
  u.src = `${s}/signer/`, u.title = "BitLogin signer", u.setAttribute("aria-hidden", "true"), u.tabIndex = -1, u.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
  let c = { signedIn: !1 }, w = { unlocked: !1 }, E, m;
  const v = typeof o.family == "string" ? o.family : void 0, V = v !== void 0 && o.guest === !0, y = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  let B = !1;
  const b = /* @__PURE__ */ new Map(), T = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), j = (e) => {
    const t = e.unlocked === !0 && typeof e.pubkey == "string";
    typeof e.taken == "boolean" && (E = e.taken), v !== void 0 && typeof e.familyTaken == "boolean" && (m = e.familyTaken);
    const n = t ? N(e.permissions) ?? void 0 : void 0, r = t && se(n, a);
    w = { unlocked: t, ...t ? { pubkey: e.pubkey } : {} };
    const i = {
      signedIn: r,
      ...r ? { pubkey: e.pubkey } : {},
      ...r && typeof e.name == "string" ? { name: e.name } : {},
      ...r && typeof e.picture == "string" ? { picture: e.picture } : {},
      ...r && typeof e.about == "string" ? { about: e.about } : {},
      ...r && typeof e.banner == "string" ? { banner: e.banner } : {},
      ...r && typeof e.until == "number" ? { until: e.until } : {},
      ...t && !r ? { needsMore: !0 } : {},
      ...E !== void 0 ? { canAsk: E } : {},
      ...m !== void 0 ? { familyTaken: m } : {},
      // A guest is who they are here, for what a guest may do: not this application's set.
      ...t && e.guest === !0 ? { guest: !0, pubkey: e.pubkey } : {}
    }, d = JSON.stringify(i) !== JSON.stringify(c);
    if (c = i, d) for (const g of y) g(c);
  }, C = (e) => {
    if (e.source !== u.contentWindow || e.origin !== s) return;
    const t = e.data;
    if (!t || typeof t != "object" || t.nswp !== W || t.v !== K) return;
    if (t.t === "ready") return void x();
    if (t.t === "state" && j(t), typeof t.id != "string") return;
    const n = b.get(t.id);
    if (n) return n(t);
    const r = l.get(t.id);
    r && (l.delete(t.id), clearTimeout(r.timer), r.resolve(t));
  }, k = (e) => u.contentWindow?.postMessage({ nswp: W, v: K, ...e }, s), p = (e) => new Promise((t, n) => {
    if (B) return n(new Error("This BitLogin client was destroyed."));
    const r = T(), i = setTimeout(() => {
      l.delete(r), n(new Error("BitLogin's signer did not answer."));
    }, J);
    l.set(r, { resolve: t, reject: n, timer: i }), M.then(() => k({ ...e, id: r }));
  });
  let x = () => {
  };
  const M = new Promise((e) => {
    x = e;
  });
  let R = null;
  const f = () => R ??= (async () => (await M, v !== void 0 && (!await Promise.race([p({ t: "want", family: v, ...V ? { guest: !0 } : {} }).then(() => !0, () => !1), new Promise((t) => setTimeout(() => t(!1), oe))]) || m === void 0) && (m = !1), await p({ t: "want", permissions: a }), c))().catch((e) => {
    throw R = null, e;
  });
  window.addEventListener("message", C), u.addEventListener("load", () => x()), (o.mount ?? document.body).append(u), f().catch(() => {
  });
  const P = async (e, t) => {
    const n = await p(e);
    if (n.t !== "text" || typeof n.text != "string") throw new h(t);
    return n.text;
  }, _ = (e) => ({
    encrypt: (t, n) => P({ t: "encrypt", peer: t, text: n, scheme: e }, "encrypt that"),
    decrypt: (t, n) => P({ t: "decrypt", peer: t, text: n, scheme: e }, "decrypt that")
  }), D = (e, t) => {
    const n = window.open(`${s}/headset/${e}`, "bitlogin-headset", "popup");
    return n ? (f().catch(() => {
    }), { opened: !0, done: new Promise((i) => {
      const d = setInterval(() => {
        n.closed && (clearInterval(d), p({ t: "state" }).catch(() => {
        }).then(() => i(t())));
      }, 400);
    }) }) : { opened: !1, done: Promise.resolve(!1) };
  };
  return {
    ready: () => f(),
    state: () => c,
    onChange(e) {
      return y.add(e), () => y.delete(e);
    },
    async signIn() {
      await f();
      const e = window.open(`${s}/connect/`, "bitlogin-connect", "popup,width=480,height=760");
      return e ? new Promise((t) => {
        const n = q((i) => i.signedIn ? (clearInterval(r), t(!0), !0) : !1), r = setInterval(() => {
          e.closed && (clearInterval(r), p({ t: "state" }).catch(() => {
          }).then(() => {
            n(), t(c.signedIn);
          }));
        }, 400);
      }) : !1;
    },
    signInFromPhone() {
      return D("", () => c.signedIn);
    },
    createFromPhone() {
      return D("#create", () => c.signedIn && !c.guest);
    },
    async switchAccount() {
      await f();
      const e = window.open(`${s}/connect/#switch`, "bitlogin-connect", "popup,width=480,height=760");
      return e ? new Promise((t) => {
        const n = setInterval(() => {
          e.closed && (clearInterval(n), p({ t: "state" }).catch(() => {
          }).then(() => t(c.signedIn)));
        }, 400);
      }) : !1;
    },
    async roomPass(e) {
      await f();
      const t = await p({ t: "pass", session: e });
      if (t.t !== "signed" || !O(t.event)) throw new h("make a room pass");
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
        n = (d) => {
          b.delete(t), i(d);
        };
      });
      return b.set(t, (i) => {
        if (i.t === "pairing" && typeof i.code == "string" && typeof i.url == "string" && i.url.startsWith(`${s}/pair/#`) && typeof i.expires == "number") {
          e({ code: i.code, url: i.url, expires: i.expires, ...typeof i.number == "number" ? { number: i.number } : {} });
          return;
        }
        if (i.t === "paired") return n(!0);
        if (i.t === "pairing-expired" || i.t === "refused") return n(!1);
      }), f().then(() => k({ t: "pair", id: t })).catch(() => n(!1)), {
        done: r,
        cancel() {
          b.has(t) && (k({ t: "pairCancel", id: t }), n(!1));
        }
      };
    },
    async propose(e, t) {
      if (!te.includes(e.kind)) return null;
      const n = await I({ t: "propose", event: { kind: e.kind, content: e.content, tags: e.tags } }, t), r = n?.event;
      if (n?.t !== "signed" || !O(r)) return null;
      const i = (d) => JSON.stringify(d.filter((g) => g[0] !== re));
      return r.pubkey !== w.pubkey || r.kind !== e.kind || r.content !== e.content || i(r.tags) !== i(e.tags) ? null : r;
    },
    async pay(e, t) {
      const n = ee(e);
      if (!n) return null;
      const r = await I({ t: "pay", invoice: n }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async tip(e, t) {
      const n = Z(e.sats);
      if (!n || e.to !== void 0 && !/^[0-9a-f]{64}$/u.test(e.to)) return null;
      const r = await I({ t: "tip", sats: n, ...e.to ? { to: e.to } : {} }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async buy(e, t) {
      const n = G(e);
      if (!n || !X(s)) return null;
      const r = await I({ t: "buy", listing: n }, t), i = r?.t === "bought" ? $(r.receipt) : null;
      return U(i, { buyer: w.pubkey ?? "", listing: n, now: Date.now() / 1e3 }) ? { receipt: i.event, ...typeof r.delivery == "string" ? { delivery: r.delivery } : {} } : null;
    },
    async have(e) {
      const t = G(e);
      if (!t) return null;
      const n = await p({ t: "have", listing: t }).catch(() => null), r = n?.t === "receipt" ? $(n.receipt) : null;
      return U(r, { buyer: w.pubkey ?? "", listing: t, now: Date.now() / 1e3 }) ? r.event : null;
    },
    async getPublicKey() {
      if (!c.signedIn || !c.pubkey) throw new h("say who is signed in");
      return c.pubkey;
    },
    async signEvent(e) {
      const t = await p({ t: "sign", event: e }), n = t.event;
      if (t.t !== "signed" || !O(n)) throw new h("sign that");
      if (n.pubkey !== w.pubkey || n.kind !== e.kind || n.content !== e.content) throw new h("sign that");
      return n;
    },
    nip44: _("nip44"),
    nip04: _("nip04"),
    decryptEvent: (e) => P({ t: "read", event: e }, "read that"),
    destroy() {
      B = !0, window.removeEventListener("message", C);
      for (const e of l.values())
        clearTimeout(e.timer), e.reject(new Error("This BitLogin client was destroyed."));
      l.clear(), y.clear(), u.remove();
    }
  };
  async function I(e, t) {
    if (!w.unlocked) return null;
    await f();
    const n = T(), r = (S) => new Promise((L) => {
      const z = setTimeout(() => {
        l.delete(n), L(null);
      }, S);
      l.set(n, { resolve: L, reject: () => L(null), timer: z });
    }), i = r(8e3);
    if (k({ ...e, id: n }), (await i)?.t !== "asking") return null;
    const d = r(ie + 1e4);
    let g = !1;
    try {
      g = await t?.show?.() === !0;
    } catch {
      g = !1;
    }
    if (!g && !window.open(`${s}/connect/`, "bitlogin-connect", "popup,width=480,height=760")) {
      const S = l.get(n);
      return S && (clearTimeout(S.timer), l.delete(n)), null;
    }
    return d;
  }
  function q(e) {
    const t = (n) => {
      e(n) && y.delete(t);
    };
    return y.add(t), () => y.delete(t);
  }
}
export {
  h as BitLoginRefused,
  ue as createBitLoginClient
};
