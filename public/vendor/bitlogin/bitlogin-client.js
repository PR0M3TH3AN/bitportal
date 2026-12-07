import { w as H, x as W, y as Y, l as Q, c as N, p as $, z as X, h as Z, d as ee, A as te, B as ne, C as re, D as ie, E as G, F as J, k as se, U as K, G as oe, H as ae } from "./bitlogin-shared-DFnA1kCu.js";
import { v as A } from "./bitlogin-shared-DlPbKeeD.js";
class v extends Error {
  constructor(o) {
    super(`BitLogin refused to ${o}. The application may not be allowed to, or the user may have signed out.`), this.name = "BitLoginRefused";
  }
}
const ce = (a, o) => !!a && o.sign.every((l) => a.sign.includes(l)) && o.read.every((l) => a.read.includes(l)) && o.appData.every((l) => a.appData.includes(l) || a.appData.includes("*")) && o.proofs.every((l) => a.proofs.includes(l)) && o.peers.every((l) => a.peers.includes(l)), le = 3e3;
function de(a) {
  const o = H(a.at);
  if (!o) throw new Error("`at` must be the sign-in address's origin, such as https://bitlogin.network");
  const l = W(a.permissions);
  if (!l) throw new Error("`permissions` is not a permission set BitLogin will show a user. See docs/sign-in-window.md §SW9.2.");
  const F = a.timeoutMs ?? 2e4, _ = Y(o) ? Q(a.localUnlockService) : null, E = (e) => se(e, _ ? [...K, _] : K), d = document.createElement("iframe");
  d.src = `${o}/signer/`, d.title = "BitLogin signer", d.setAttribute("aria-hidden", "true"), d.tabIndex = -1, d.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
  let u = { signedIn: !1 }, y = { unlocked: !1 }, L, m;
  const b = typeof a.family == "string" ? a.family : void 0, V = b !== void 0 && a.guest === !0, w = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
  let B = !1;
  const k = /* @__PURE__ */ new Map(), T = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), j = (e) => {
    const t = e.unlocked === !0 && typeof e.pubkey == "string";
    typeof e.taken == "boolean" && (L = e.taken), b !== void 0 && typeof e.familyTaken == "boolean" && (m = e.familyTaken);
    const n = t ? W(e.permissions) ?? void 0 : void 0, r = t && ce(n, l);
    y = { unlocked: t, ...t ? { pubkey: e.pubkey } : {} };
    const i = {
      signedIn: r,
      ...r ? { pubkey: e.pubkey } : {},
      ...r && typeof e.name == "string" ? { name: e.name } : {},
      ...r && typeof e.picture == "string" ? { picture: e.picture } : {},
      ...r && typeof e.about == "string" ? { about: e.about } : {},
      ...r && typeof e.banner == "string" ? { banner: e.banner } : {},
      ...r && typeof e.until == "number" ? { until: e.until } : {},
      ...t && !r ? { needsMore: !0 } : {},
      ...L !== void 0 ? { canAsk: L } : {},
      ...m !== void 0 ? { familyTaken: m } : {},
      // A guest is who they are here, for what a guest may do: not this application's set.
      ...t && e.guest === !0 ? { guest: !0, pubkey: e.pubkey } : {}
    }, s = JSON.stringify(i) !== JSON.stringify(u);
    if (u = i, s) for (const c of w) c(u);
  }, C = (e) => {
    if (e.source !== d.contentWindow || e.origin !== o) return;
    const t = e.data;
    if (!t || typeof t != "object" || t.nswp !== G || t.v !== J) return;
    if (t.t === "ready") return void x();
    if (t.t === "state" && j(t), typeof t.id != "string") return;
    const n = k.get(t.id);
    if (n) return n(t);
    const r = f.get(t.id);
    r && (f.delete(t.id), clearTimeout(r.timer), r.resolve(t));
  }, I = (e) => d.contentWindow?.postMessage({ nswp: G, v: J, ...e }, o), p = (e) => new Promise((t, n) => {
    if (B) return n(new Error("This BitLogin client was destroyed."));
    const r = T(), i = setTimeout(() => {
      f.delete(r), n(new Error("BitLogin's signer did not answer."));
    }, F);
    f.set(r, { resolve: t, reject: n, timer: i }), M.then(() => I({ ...e, id: r }));
  });
  let x = () => {
  };
  const M = new Promise((e) => {
    x = e;
  });
  let R = null;
  const g = () => R ??= (async () => (await M, b !== void 0 && (!await Promise.race([p({ t: "want", family: b, ...V ? { guest: !0 } : {} }).then(() => !0, () => !1), new Promise((t) => setTimeout(() => t(!1), le))]) || m === void 0) && (m = !1), await p({ t: "want", permissions: l }), u))().catch((e) => {
    throw R = null, e;
  });
  window.addEventListener("message", C), d.addEventListener("load", () => x()), (a.mount ?? document.body).append(d), g().catch(() => {
  });
  const P = async (e, t) => {
    const n = await p(e);
    if (n.t !== "text" || typeof n.text != "string") throw new v(t);
    return n.text;
  }, D = (e) => ({
    encrypt: (t, n) => P({ t: "encrypt", peer: t, text: n, scheme: e }, "encrypt that"),
    decrypt: (t, n) => P({ t: "decrypt", peer: t, text: n, scheme: e }, "decrypt that")
  }), U = (e, t) => {
    const n = window.open(`${o}/headset/${e}`, "bitlogin-headset", "popup");
    return n ? (g().catch(() => {
    }), { opened: !0, done: new Promise((i) => {
      const s = setInterval(() => {
        n.closed && (clearInterval(s), p({ t: "state" }).catch(() => {
        }).then(() => i(t())));
      }, 400);
    }) }) : { opened: !1, done: Promise.resolve(!1) };
  };
  return {
    ready: () => g(),
    state: () => u,
    onChange(e) {
      return w.add(e), () => w.delete(e);
    },
    async signIn() {
      await g();
      const e = window.open(`${o}/connect/`, "bitlogin-connect", "popup,width=480,height=760");
      return e ? new Promise((t) => {
        const n = q((i) => i.signedIn ? (clearInterval(r), t(!0), !0) : !1), r = setInterval(() => {
          e.closed && (clearInterval(r), p({ t: "state" }).catch(() => {
          }).then(() => {
            n(), t(u.signedIn);
          }));
        }, 400);
      }) : !1;
    },
    signInFromPhone() {
      return U("", () => u.signedIn);
    },
    createFromPhone() {
      return U("#create", () => u.signedIn && !u.guest);
    },
    async switchAccount() {
      await g();
      const e = window.open(`${o}/connect/#switch`, "bitlogin-connect", "popup,width=480,height=760");
      return e ? new Promise((t) => {
        const n = setInterval(() => {
          e.closed && (clearInterval(n), p({ t: "state" }).catch(() => {
          }).then(() => t(u.signedIn)));
        }, 400);
      }) : !1;
    },
    async roomPass(e) {
      await g();
      const t = await p({ t: "pass", session: e });
      if (t.t !== "signed" || !A(t.event)) throw new v("make a room pass");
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
          k.delete(t), i(s);
        };
      });
      return k.set(t, (i) => {
        if (i.t === "pairing" && typeof i.code == "string" && typeof i.url == "string" && i.url.startsWith(`${o}/pair/#`) && typeof i.expires == "number") {
          e({ code: i.code, url: i.url, expires: i.expires, ...typeof i.number == "number" ? { number: i.number } : {} });
          return;
        }
        if (i.t === "paired") return n(!0);
        if (i.t === "pairing-expired" || i.t === "refused") return n(!1);
      }), g().then(() => I({ t: "pair", id: t })).catch(() => n(!1)), {
        done: r,
        cancel() {
          k.has(t) && (I({ t: "pairCancel", id: t }), n(!1));
        }
      };
    },
    async propose(e, t) {
      if (!ie.includes(e.kind)) return null;
      const n = await h({ t: "propose", event: { kind: e.kind, content: e.content, tags: e.tags } }, t), r = n?.event;
      if (n?.t !== "signed" || !A(r)) return null;
      const i = (s) => JSON.stringify(s.filter((c) => c[0] !== oe));
      return r.pubkey !== y.pubkey || r.kind !== e.kind || r.content !== e.content || i(r.tags) !== i(e.tags) ? null : r;
    },
    async look(e, t) {
      const n = te(e, t?.model);
      if ("why" in n) return null;
      const { model: r, ...i } = t ?? {}, s = await h({ t: "look", look: n.parts, ...n.model ? { model: n.model } : {} }, i), c = s?.event;
      return s?.t !== "signed" || !c || !A(c) || c.pubkey !== y.pubkey || !ne(c) ? null : JSON.stringify(re(n.parts, n.model, c.created_at).tags) === JSON.stringify(c.tags) ? c : null;
    },
    async pay(e, t) {
      const n = ee(e);
      if (!n) return null;
      const r = await h({ t: "pay", invoice: n }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async tip(e, t) {
      const n = Z(e.sats);
      if (!n || e.to !== void 0 && !/^[0-9a-f]{64}$/u.test(e.to)) return null;
      const r = await h({ t: "tip", sats: n, ...e.to ? { to: e.to } : {} }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async buy(e, t) {
      const n = N(e);
      if (!n || !X(o)) return null;
      const r = await h({ t: "buy", listing: n }, t), i = r?.t === "bought" ? E(r.receipt) : null;
      return $(i, { buyer: y.pubkey ?? "", listing: n, now: Date.now() / 1e3 }) ? { receipt: i.event, ...typeof r.delivery == "string" ? { delivery: r.delivery } : {} } : null;
    },
    async have(e) {
      const t = N(e);
      if (!t) return null;
      const n = await p({ t: "have", listing: t }).catch(() => null), r = n?.t === "receipt" ? E(n.receipt) : null;
      return $(r, { buyer: y.pubkey ?? "", listing: t, now: Date.now() / 1e3 }) ? r.event : null;
    },
    async haveAll(e) {
      const t = [...new Set((Array.isArray(e) ? e : []).map(N).filter((s) => !!s))].slice(0, 100);
      if (t.length === 0) return [];
      const n = await p({ t: "have", listings: t }).catch(() => null), r = n?.t === "receipts" && Array.isArray(n.receipts) ? n.receipts : [], i = Date.now() / 1e3;
      return r.map((s) => E(s)).filter((s) => !!s && t.includes(s.listing) && $(s, { buyer: y.pubkey ?? "", listing: s.listing, now: i })).map((s) => s.event);
    },
    async getPublicKey() {
      if (!u.signedIn || !u.pubkey) throw new v("say who is signed in");
      return u.pubkey;
    },
    async signEvent(e) {
      const t = await p({ t: "sign", event: e }), n = t.event;
      if (t.t !== "signed" || !A(n)) throw new v("sign that");
      if (n.pubkey !== y.pubkey || n.kind !== e.kind || n.content !== e.content) throw new v("sign that");
      return n;
    },
    nip44: D("nip44"),
    nip04: D("nip04"),
    decryptEvent: (e) => P({ t: "read", event: e }, "read that"),
    destroy() {
      B = !0, window.removeEventListener("message", C);
      for (const e of f.values())
        clearTimeout(e.timer), e.reject(new Error("This BitLogin client was destroyed."));
      f.clear(), w.clear(), d.remove();
    }
  };
  async function h(e, t) {
    if (!y.unlocked) return null;
    await g();
    const n = T(), r = (S) => new Promise((O) => {
      const z = setTimeout(() => {
        f.delete(n), O(null);
      }, S);
      f.set(n, { resolve: O, reject: () => O(null), timer: z });
    }), i = r(8e3);
    if (I({ ...e, id: n }), (await i)?.t !== "asking") return null;
    const s = r(ae + 1e4);
    let c = !1;
    try {
      c = await t?.show?.() === !0;
    } catch {
      c = !1;
    }
    if (!c && !window.open(`${o}/connect/`, "bitlogin-connect", "popup,width=480,height=760")) {
      const S = f.get(n);
      return S && (clearTimeout(S.timer), f.delete(n)), null;
    }
    return s;
  }
  function q(e) {
    const t = (n) => {
      e(n) && w.delete(t);
    };
    return w.add(t), () => w.delete(t);
  }
}
export {
  v as BitLoginRefused,
  de as createBitLoginClient
};
