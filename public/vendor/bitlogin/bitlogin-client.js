import { w as Q, x as G, y as X, l as Z, z as E, c as C, p as _, A as ee, h as te, d as ne, B as re, C as ie, D as se, E as oe, F as J, G as F, k as ae, U as j, H as ce, I as ue } from "./bitlogin-shared-CjnXlfWT.js";
import { A as we, a as me } from "./bitlogin-shared-XoKArAuT.js";
class v extends Error {
  constructor(o) {
    super(`BitLogin refused to ${o}. The application may not be allowed to, or the user may have signed out.`), this.name = "BitLoginRefused";
  }
}
const le = (c, o) => !!c && o.sign.every((u) => c.sign.includes(u)) && o.read.every((u) => c.read.includes(u)) && o.appData.every((u) => c.appData.includes(u) || c.appData.includes("*")) && o.proofs.every((u) => c.proofs.includes(u)) && o.peers.every((u) => c.peers.includes(u)), pe = 3e3;
function fe(c) {
  const o = Q(c.at);
  if (!o) throw new Error("`at` must be the sign-in address's origin, such as https://bitlogin.network");
  const u = G(c.permissions);
  if (!u) throw new Error("`permissions` is not a permission set BitLogin will show a user. See docs/sign-in-window.md §SW9.2.");
  const V = c.timeoutMs ?? 2e4, $ = X(o) ? Z(c.localUnlockService) : null, T = (e) => ae(e, $ ? [...j, $] : j), d = document.createElement("iframe");
  d.src = `${o}/signer/`, d.title = "BitLogin signer", d.setAttribute("aria-hidden", "true"), d.tabIndex = -1, d.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
  let l = { signedIn: !1 };
  const q = (e) => {
    const t = e;
    return !t || typeof t != "object" || typeof t.pubkey != "string" || !/^[0-9a-f]{64}$/.test(t.pubkey) ? {} : { known: { pubkey: t.pubkey, ...typeof t.name == "string" && t.name ? { name: t.name.slice(0, 100) } : {}, ...typeof t.picture == "string" && t.picture ? { picture: t.picture.slice(0, 2e3) } : {} } };
  };
  let y = { unlocked: !1 }, P, h;
  const k = typeof c.family == "string" ? c.family : void 0, z = k !== void 0 && c.guest === !0, m = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
  let M = !1;
  const I = /* @__PURE__ */ new Map(), x = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), H = (e) => {
    const t = e.unlocked === !0 && typeof e.pubkey == "string";
    typeof e.taken == "boolean" && (P = e.taken), k !== void 0 && typeof e.familyTaken == "boolean" && (h = e.familyTaken);
    const n = t ? G(e.permissions) ?? void 0 : void 0, r = t && le(n, u);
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
      ...P !== void 0 ? { canAsk: P } : {},
      ...h !== void 0 ? { familyTaken: h } : {},
      // A guest is who they are here, for what a guest may do: not this application's set.
      ...t && e.guest === !0 ? { guest: !0, pubkey: e.pubkey } : {},
      ...r ? {} : q(e.known)
    }, s = JSON.stringify(i) !== JSON.stringify(l);
    if (l = i, s) for (const a of m) a(l);
  }, B = (e) => {
    if (e.source !== d.contentWindow || e.origin !== o) return;
    const t = e.data;
    if (!t || typeof t != "object" || t.nswp !== J || t.v !== F) return;
    if (t.t === "ready") return void L();
    if (t.t === "state" && H(t), typeof t.id != "string") return;
    const n = I.get(t.id);
    if (n) return n(t);
    const r = f.get(t.id);
    r && (f.delete(t.id), clearTimeout(r.timer), r.resolve(t));
  }, A = (e) => d.contentWindow?.postMessage({ nswp: J, v: F, ...e }, o), p = (e) => new Promise((t, n) => {
    if (M) return n(new Error("This BitLogin client was destroyed."));
    const r = x(), i = setTimeout(() => {
      f.delete(r), n(new Error("BitLogin's signer did not answer."));
    }, V);
    f.set(r, { resolve: t, reject: n, timer: i }), R.then(() => A({ ...e, id: r }));
  });
  let L = () => {
  };
  const R = new Promise((e) => {
    L = e;
  });
  let D = null;
  const g = () => D ??= (async () => (await R, k !== void 0 && (!await Promise.race([p({ t: "want", family: k, ...z ? { guest: !0 } : {} }).then(() => !0, () => !1), new Promise((t) => setTimeout(() => t(!1), pe))]) || h === void 0) && (h = !1), await p({ t: "want", permissions: u }), l))().catch((e) => {
    throw D = null, e;
  });
  window.addEventListener("message", B), d.addEventListener("load", () => L()), (c.mount ?? document.body).append(d), g().catch(() => {
  });
  const O = async (e, t) => {
    const n = await p(e);
    if (n.t !== "text" || typeof n.text != "string") throw new v(t);
    return n.text;
  }, U = (e) => ({
    encrypt: (t, n) => O({ t: "encrypt", peer: t, text: n, scheme: e }, "encrypt that"),
    decrypt: (t, n) => O({ t: "decrypt", peer: t, text: n, scheme: e }, "decrypt that")
  });
  let w = null;
  const K = (e, t) => {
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
      const s = W(() => t() ? (clearInterval(a), i(!0), !0) : !1), a = setInterval(() => {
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
        const n = W((i) => i.signedIn ? (clearInterval(r), t(!0), !0) : !1), r = setInterval(() => {
          e.closed && (clearInterval(r), p({ t: "state" }).catch(() => {
          }).then(() => {
            n(), t(l.signedIn);
          }));
        }, 400);
      }) : !1;
    },
    signInFromPhone() {
      return K("", () => l.signedIn);
    },
    createFromPhone() {
      return K("#create", () => l.signedIn && !l.guest);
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
      if (t.t !== "signed" || !E(t.event)) throw new v("make a room pass");
      return t.event;
    },
    async signOut() {
      await p({ t: "lock" });
    },
    pair(e) {
      const t = x();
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
      }), g().then(() => A({ t: "pair", id: t })).catch(() => n(!1)), {
        done: r,
        cancel() {
          I.has(t) && (A({ t: "pairCancel", id: t }), n(!1));
        }
      };
    },
    async propose(e, t) {
      if (!oe.includes(e.kind)) return null;
      const n = await b({ t: "propose", event: { kind: e.kind, content: e.content, tags: e.tags } }, t), r = n?.event;
      if (n?.t !== "signed" || !E(r)) return null;
      const i = (s) => JSON.stringify(s.filter((a) => a[0] !== ce));
      return r.pubkey !== y.pubkey || r.kind !== e.kind || r.content !== e.content || i(r.tags) !== i(e.tags) ? null : r;
    },
    async look(e, t) {
      const n = re(e, t?.model);
      if ("why" in n) return null;
      const { model: r, ...i } = t ?? {}, s = await b({ t: "look", look: n.parts, ...n.model ? { model: n.model } : {} }, i), a = s?.event;
      return s?.t !== "signed" || !a || !E(a) || a.pubkey !== y.pubkey || !ie(a) ? null : JSON.stringify(se(n.parts, n.model, a.created_at).tags) === JSON.stringify(a.tags) ? a : null;
    },
    async pay(e, t) {
      const n = ne(e);
      if (!n) return null;
      const r = await b({ t: "pay", invoice: n }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async tip(e, t) {
      const n = te(e.sats);
      if (!n || e.to !== void 0 && !/^[0-9a-f]{64}$/u.test(e.to)) return null;
      const r = await b({ t: "tip", sats: n, ...e.to ? { to: e.to } : {} }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async buy(e, t) {
      const n = C(e);
      if (!n || !ee(o)) return null;
      const r = await b({ t: "buy", listing: n }, t), i = r?.t === "bought" ? T(r.receipt) : null;
      return _(i, { buyer: y.pubkey ?? "", listing: n, now: Date.now() / 1e3 }) ? { receipt: i.event, ...typeof r.delivery == "string" ? { delivery: r.delivery } : {} } : null;
    },
    async have(e) {
      const t = C(e);
      if (!t) return null;
      const n = await p({ t: "have", listing: t }).catch(() => null), r = n?.t === "receipt" ? T(n.receipt) : null;
      return _(r, { buyer: y.pubkey ?? "", listing: t, now: Date.now() / 1e3 }) ? r.event : null;
    },
    async haveAll(e) {
      const t = [...new Set((Array.isArray(e) ? e : []).map(C).filter((s) => !!s))].slice(0, 100);
      if (t.length === 0) return [];
      const n = await p({ t: "have", listings: t }).catch(() => null), r = n?.t === "receipts" && Array.isArray(n.receipts) ? n.receipts : [], i = Date.now() / 1e3;
      return r.map((s) => T(s)).filter((s) => !!s && t.includes(s.listing) && _(s, { buyer: y.pubkey ?? "", listing: s.listing, now: i })).map((s) => s.event);
    },
    async getPublicKey() {
      if (!l.signedIn || !l.pubkey) throw new v("say who is signed in");
      return l.pubkey;
    },
    async signEvent(e) {
      const t = await p({ t: "sign", event: e }), n = t.event;
      if (t.t !== "signed" || !E(n)) throw new v("sign that");
      if (n.pubkey !== y.pubkey || n.kind !== e.kind || n.content !== e.content) throw new v("sign that");
      return n;
    },
    nip44: U("nip44"),
    nip04: U("nip04"),
    decryptEvent: (e) => O({ t: "read", event: e }, "read that"),
    destroy() {
      M = !0, window.removeEventListener("message", B);
      for (const e of f.values())
        clearTimeout(e.timer), e.reject(new Error("This BitLogin client was destroyed."));
      f.clear(), m.clear(), d.remove();
    }
  };
  async function b(e, t) {
    if (!y.unlocked) return null;
    await g();
    const n = x(), r = (S) => new Promise((N) => {
      const Y = setTimeout(() => {
        f.delete(n), N(null);
      }, S);
      f.set(n, { resolve: N, reject: () => N(null), timer: Y });
    }), i = r(8e3);
    if (A({ ...e, id: n }), (await i)?.t !== "asking") return null;
    const s = r(ue + 1e4);
    let a = !1;
    try {
      a = await t?.show?.() === !0;
    } catch {
      a = !1;
    }
    if (!a && !window.open(`${o}/connect/`, "bitlogin-connect", "popup,width=480,height=760")) {
      const S = f.get(n);
      return S && (clearTimeout(S.timer), f.delete(n)), null;
    }
    return s;
  }
  function W(e) {
    const t = (n) => {
      e(n) && m.delete(t);
    };
    return m.add(t), () => m.delete(t);
  }
}
export {
  we as ACCOUNT_NAME,
  me as ACCOUNT_OPEN,
  v as BitLoginRefused,
  fe as createBitLoginClient
};
