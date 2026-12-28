import { K as fe, M as U, O as ne, w as ye, Q as we, V as N, k as F, E as q, W as ge, X as he, q as me, l as be, Y as ke, Z as ve, _ as Ie, $ as Ee, r as Se, a0 as Ae, a1 as re, a2 as se, A as Le, U as oe, a3 as Te, a4 as Oe } from "./bitlogin-shared-B-6eWxDF.js";
import { a as H } from "./bitlogin-shared-S6J2Xy3b.js";
import { P as Pe, r as xe, p as Ne } from "./bitlogin-shared-BjRhncH5.js";
import { A as Fe, a as qe } from "./bitlogin-shared-BjRhncH5.js";
const _e = (o) => typeof o.stays == "boolean" ? o.stays ? { remembered: !0 } : {} : typeof o.remembered == "boolean" ? { remembered: o.remembered } : {}, $e = (o, a, u) => o && !a && u.guest !== !0 ? { needsMore: !0 } : {}, ae = Symbol.for("bitlogin:question-window"), j = () => {
  const o = globalThis[ae];
  return o && !o.window.closed ? o : null;
}, ie = (o) => void (globalThis[ae] = o), J = async () => {
  const o = j();
  return !o || !await o.stands().catch(() => !1) ? !1 : (o.window.focus(), !0);
};
class S extends Error {
  constructor(a) {
    super(`BitLogin refused to ${a}. The application may not be allowed to, or the user may have signed out.`), this.name = "BitLoginRefused";
  }
}
const Me = (o, a) => !!o && a.sign.every((u) => o.sign.includes(u)) && a.read.every((u) => o.read.includes(u)) && a.appData.every((u) => o.appData.includes(u) || o.appData.includes("*")) && a.proofs.every((u) => o.proofs.includes(u)) && a.peers.every((u) => o.peers.includes(u)), Re = 3e3;
function We(o) {
  const a = fe(o.at), u = a && U(a) ? typeof location < "u" && U(location.origin) ? [location.origin] : [] : Object.keys(Pe);
  if (!a) throw new Error("`at` must be the sign-in address's origin, such as https://bitlogin.network");
  const _ = ne(o.permissions);
  if (!_) throw new Error("`permissions` is not a permission set BitLogin will show a user. See docs/sign-in-window.md §SW9.2.");
  const ce = o.timeoutMs ?? 2e4, G = U(a) ? ye(o.localUnlockService) : null, $ = (e) => Le(e, G ? [...oe, G] : oe), f = document.createElement("iframe");
  f.src = `${a}/signer/`, f.title = "BitLogin signer", f.setAttribute("aria-hidden", "true"), f.tabIndex = -1, f.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
  let M = !1, c = { signedIn: !1 };
  const le = (e) => {
    const t = e;
    return !t || typeof t != "object" || typeof t.pubkey != "string" || !/^[0-9a-f]{64}$/.test(t.pubkey) ? {} : { known: { pubkey: t.pubkey, ...typeof t.name == "string" && t.name ? { name: t.name.slice(0, 100) } : {}, ...typeof t.picture == "string" && t.picture ? { picture: t.picture.slice(0, 2e3) } : {} } };
  };
  let g = { unlocked: !1 }, R, A;
  const T = typeof o.family == "string" ? o.family : void 0, ue = T !== void 0 && o.guest === !0, v = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map();
  let C = !1;
  const O = /* @__PURE__ */ new Map(), B = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), de = (e) => {
    const t = e.unlocked === !0 && typeof e.pubkey == "string";
    typeof e.taken == "boolean" && (R = e.taken), T !== void 0 && typeof e.familyTaken == "boolean" && (A = e.familyTaken);
    const n = t ? ne(e.permissions) ?? void 0 : void 0, r = t && Me(n, _);
    M = r && e.guest !== !0 && e.supportsBacklogImport === !0, g = { unlocked: t, ...t ? { pubkey: e.pubkey } : {} };
    const s = {
      signedIn: r,
      ...r ? { pubkey: e.pubkey } : {},
      ...r && typeof e.name == "string" ? { name: e.name } : {},
      ...r && typeof e.picture == "string" ? { picture: e.picture } : {},
      ...r && typeof e.about == "string" ? { about: e.about } : {},
      ...r && typeof e.banner == "string" ? { banner: e.banner } : {},
      ...r && typeof e.until == "number" ? { until: e.until } : {},
      ...r ? _e(e) : {},
      ...$e(t, r, e),
      ...R !== void 0 ? { canAsk: R } : {},
      ...A !== void 0 ? { familyTaken: A } : {},
      // A guest is who they are here, for what a guest may do: not this application's set.
      ...t && e.guest === !0 ? { guest: !0, pubkey: e.pubkey } : {},
      ...r ? {} : le(e.known)
    }, i = JSON.stringify(s) !== JSON.stringify(c);
    if (c = s, i) for (const l of v) l(c);
  }, V = (e) => {
    if (e.source !== f.contentWindow || e.origin !== a) return;
    const t = e.data;
    if (!t || typeof t != "object" || t.nswp !== re || t.v !== se) return;
    if (t.t === "ready") return void D();
    if (t.t === "state" && de(t), typeof t.id != "string") return;
    const n = O.get(t.id);
    if (n) return n(t);
    const r = y.get(t.id);
    r && (y.delete(t.id), clearTimeout(r.timer), r.resolve(t));
  }, P = (e) => f.contentWindow?.postMessage({ nswp: re, v: se, ...e }, a), p = (e) => new Promise((t, n) => {
    if (C) return n(new Error("This BitLogin client was destroyed."));
    const r = B(), s = setTimeout(() => {
      y.delete(r), n(new Error("BitLogin's signer did not answer."));
    }, ce);
    y.set(r, { resolve: t, reject: n, timer: s }), Y.then(() => P({ ...e, id: r }));
  });
  let D = () => {
  };
  const Y = new Promise((e) => {
    D = e;
  });
  let z = null;
  const h = () => z ??= (async () => (await Y, T !== void 0 && (!await Promise.race([p({ t: "want", family: T, ...ue ? { guest: !0 } : {} }).then(() => !0, () => !1), new Promise((t) => setTimeout(() => t(!1), Re))]) || A === void 0) && (A = !1), await p({ t: "want", permissions: _, asks: !0 }), c))().catch((e) => {
    throw z = null, e;
  });
  window.addEventListener("message", V), f.addEventListener("load", () => D()), (o.mount ?? document.body).append(f), h().catch(() => {
  });
  const W = async (e, t) => {
    const n = await p(e);
    if (n.t !== "text" || typeof n.text != "string") throw new S(t);
    return n.text;
  }, Q = (e) => ({
    encrypt: (t, n) => W({ t: "encrypt", peer: t, text: n, scheme: e }, "encrypt that"),
    decrypt: (t, n) => W({ t: "decrypt", peer: t, text: n, scheme: e }, "decrypt that")
  });
  let m = null, b = null;
  const X = (e, t) => {
    if (b && !b.window.closed && b.mode === e) {
      try {
        b.window.focus();
      } catch {
      }
      return { opened: !0, done: b.done };
    }
    const n = window.open(`${a}/headset/${e}`, "bitlogin-headset", "popup");
    if (!n) return { opened: !1, done: Promise.resolve(!1) };
    h().catch(() => {
    });
    const r = new Promise((s) => {
      const i = ee(() => t() ? (clearInterval(l), s(!0), !0) : !1), l = setInterval(() => {
        n.closed && (clearInterval(l), p({ t: "state" }).catch(() => {
        }).then(() => {
          i(), s(t());
        }));
      }, 400);
    });
    return b = { window: n, mode: e, done: r }, r.then(() => {
      b?.done === r && (b = null);
    }), { opened: !0, done: r };
  };
  return {
    panelHosts: u,
    whyRefused: () => !!a && !!window.open(`${a}/sites/`, "bitlogin-sites", "popup,width=480,height=760"),
    files: ({ panel: e }) => {
      if (!(e instanceof HTMLElement) || !u.includes(location.origin)) return null;
      const t = Z(e, "files");
      return t.show(), { close: t.close };
    },
    driveHashes: async () => {
      const e = await p({ t: "driveHashes" }).catch(() => null), t = e?.t === "hashes" && Array.isArray(e.hashes) ? e.hashes : [];
      return [...new Set(t.filter((n) => typeof n == "string" && /^[0-9a-f]{64}$/u.test(n)))];
    },
    ready: () => h(),
    state: () => c,
    onChange(e) {
      return v.add(e), () => v.delete(e);
    },
    async signIn() {
      if (await h(), await J()) return !1;
      const e = window.open(`${a}/connect/`, "bitlogin-connect", H(navigator.userAgent));
      return e ? (m = e, new Promise((t) => {
        const n = ee((s) => s.signedIn ? (clearInterval(r), t(!0), !0) : !1), r = setInterval(() => {
          e.closed && (clearInterval(r), p({ t: "state" }).catch(() => {
          }).then(() => {
            n(), t(c.signedIn);
          }));
        }, 400);
      })) : !1;
    },
    signInFromPhone() {
      return X("", () => c.signedIn);
    },
    createFromPhone() {
      return X("#create", () => c.signedIn && !c.guest);
    },
    async switchAccount() {
      if (await h(), await J()) return !1;
      const e = window.open(`${a}/connect/#switch`, "bitlogin-connect", H(navigator.userAgent));
      return e ? (m = e, new Promise((t) => {
        const n = setInterval(() => {
          e.closed && (clearInterval(n), p({ t: "state" }).catch(() => {
          }).then(() => t(c.signedIn)));
        }, 400);
      })) : !1;
    },
    async roomPass(e) {
      await h();
      const t = await p({ t: "pass", session: e });
      if (t.t !== "signed" || !N(t.event)) throw new S("make a room pass");
      return t.event;
    },
    async notNow() {
      const e = await p({ t: "notNow" }).catch(() => null), t = e?.t === "putAway" && (e.how === "closed" || e.how === "paying") ? e.how : "none";
      if (t === "paying" || !m || m.closed) return t;
      m.close();
      for (let n = 0; n < 20 && !m.closed; n++) await new Promise((r) => setTimeout(r, 100));
      return m.closed ? "closed" : "paying";
    },
    async signOut() {
      await p({ t: "lock" });
    },
    pair(e) {
      const t = B();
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
      }), h().then(() => P({ t: "pair", id: t })).catch(() => n(!1)), {
        done: r,
        cancel() {
          O.has(t) && (P({ t: "pairCancel", id: t }), n(!1));
        }
      };
    },
    get supportsBacklogImport() {
      return !C && M;
    },
    async reviewBacklog(e, t) {
      let n;
      try {
        n = Se(structuredClone(e));
      } catch {
        return null;
      }
      if (!n || n.op === "import" && !M || !c.signedIn || c.pubkey !== n.owner) return null;
      const r = await k({ t: "backlog", request: n }, t);
      return r?.t !== "backlog-result" || !c.signedIn || c.pubkey !== n.owner ? null : Ae(n, r.result);
    },
    async propose(e, t) {
      if (!Ee.includes(e.kind)) return null;
      const n = await k({ t: "propose", event: { kind: e.kind, content: e.content, tags: e.tags } }, t), r = n?.event;
      if (n?.t !== "signed" || !N(r)) return null;
      const s = (i) => JSON.stringify(i.filter((l) => l[0] !== Te));
      return r.pubkey !== g.pubkey || r.kind !== e.kind || r.content !== e.content || s(r.tags) !== s(e.tags) ? null : r;
    },
    async look(e, t) {
      const n = ke(e, t?.model);
      if ("why" in n) return null;
      const { model: r, ...s } = t ?? {}, i = await k({ t: "look", look: n.parts, ...n.model ? { model: n.model } : {} }, s), l = i?.event;
      return i?.t !== "signed" || !l || !N(l) || l.pubkey !== g.pubkey || !ve(l) ? null : JSON.stringify(Ie(n.parts, n.model, l.created_at).tags) === JSON.stringify(l.tags) ? l : null;
    },
    async pay(e, t) {
      const n = be(e);
      if (!n) return null;
      const r = await k({ t: "pay", invoice: n }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async tip(e, t) {
      const n = me(e.sats);
      if (!n || e.to !== void 0 && !/^[0-9a-f]{64}$/u.test(e.to)) return null;
      const r = await k({ t: "tip", sats: n, ...e.to ? { to: e.to } : {} }, t);
      return r?.t !== "paid" ? null : typeof r.preimage == "string" && /^[0-9a-f]{64}$/u.test(r.preimage) ? { preimage: r.preimage } : {};
    },
    async buy(e, t) {
      const n = F(e);
      if (!n || !ge(a)) return null;
      const r = t?.panel && u.includes(location.origin) ? Z(t.panel, "ask") : null, s = await k({ t: "buy", listing: n }, r ? { ...t, show: r.show } : t).finally(() => r?.close());
      if (s?.t === "unconfirmed") return { status: "paid-unconfirmed", ...typeof s.order == "string" && he.test(s.order) ? { order: s.order } : {} };
      const i = s?.t === "bought" ? $(s.receipt) : null;
      return q(i, { buyer: g.pubkey ?? "", listing: n, now: Date.now() / 1e3 }) ? { status: "bought", receipt: i.event, ...typeof s.delivery == "string" ? { delivery: s.delivery } : {} } : s?.t === "bought" ? { status: "paid-unconfirmed" } : null;
    },
    async have(e) {
      const t = F(e);
      if (!t) return null;
      const n = await p({ t: "have", listing: t }).catch(() => null), r = n?.t === "receipt" ? $(n.receipt) : null;
      return q(r, { buyer: g.pubkey ?? "", listing: t, now: Date.now() / 1e3 }) ? r.event : null;
    },
    async haveAll(e) {
      const t = [...new Set((Array.isArray(e) ? e : []).map(F).filter((i) => !!i))].slice(0, 100);
      if (t.length === 0) return [];
      const n = await p({ t: "have", listings: t }).catch(() => null), r = n?.t === "receipts" && Array.isArray(n.receipts) ? n.receipts : [], s = Date.now() / 1e3;
      return r.map((i) => $(i)).filter((i) => !!i && t.includes(i.listing) && q(i, { buyer: g.pubkey ?? "", listing: i.listing, now: s })).map((i) => i.event);
    },
    async getPublicKey() {
      if (!c.signedIn || !c.pubkey) throw new S("say who is signed in");
      return c.pubkey;
    },
    async signEvent(e, t) {
      const n = e.kind === 5 ? await k({ t: "sign", event: e }, t, !0) ?? {} : await p({ t: "sign", event: e }), r = n.event;
      if (n.t !== "signed" || !N(r)) throw new S("sign that");
      if (r.pubkey !== g.pubkey || r.kind !== e.kind || r.content !== e.content) throw new S("sign that");
      return r;
    },
    nip44: Q("nip44"),
    nip04: Q("nip04"),
    async decryptEvent(e, t) {
      if (!we.includes(e?.kind)) return W({ t: "read", event: e }, "read that");
      const n = await k({ t: "read", event: e }, t, !0);
      if (n?.t !== "text" || typeof n.text != "string") throw new S("read that");
      return n.text;
    },
    destroy() {
      C = !0, window.removeEventListener("message", V);
      for (const e of y.values())
        clearTimeout(e.timer), e.reject(new Error("This BitLogin client was destroyed."));
      y.clear(), v.clear(), f.remove();
    }
  };
  function Z(e, t) {
    let n = null, r;
    const s = () => {
      clearInterval(r), removeEventListener("message", i), n?.remove(), n = null;
    }, i = (d) => {
      if (!n || d.source !== n.contentWindow || d.origin !== a) return;
      const w = xe(d.data);
      w && (w.t === "ready" ? clearInterval(r) : w.t === "size" ? n.style.height = `${w.height ?? (w.size === "tall" ? 640 : 420)}px` : (w.t === "close" || w.t === "no-storage") && s());
    };
    return { show: () => {
      n = document.createElement("iframe"), n.src = `${a}/connect/panel/`, n.title = "BitLogin", n.allow = "publickey-credentials-get; storage-access", n.style.cssText = "display:block;width:100%;height:420px;border:0;background:transparent", addEventListener("message", i), e.appendChild(n);
      const d = () => n?.contentWindow?.postMessage(Ne({ t: "hello", mode: t, world: location.origin }), a);
      return r = setInterval(d, 300), n.addEventListener("load", d), !0;
    }, close: s };
  }
  async function k(e, t, n = !1) {
    if (!g.unlocked) return null;
    await h();
    const r = (E) => (t?.why?.(E), null);
    if (!n && !t?.show && await J()) return r("open");
    const s = B(), i = (E) => new Promise((K) => {
      const pe = setTimeout(() => {
        y.delete(s), K(null);
      }, E);
      y.set(s, { resolve: K, reject: () => K(null), timer: pe });
    }), l = i(8e3);
    P({ ...e, id: s });
    const d = await l;
    if (d?.t === "refused" && d.why === "open")
      return j()?.window.focus(), r("open");
    if (n && d && d.t !== "asking") return d;
    if (d?.t === "refused" && d.why === "slow") return r("slow");
    if (d?.t !== "asking") return r("unclear");
    const w = i(Oe + 1e4);
    let x = !1;
    try {
      x = await t?.show?.() === !0;
    } catch {
      x = !1;
    }
    const L = x ? null : window.open(`${a}/connect/`, "bitlogin-connect", H(navigator.userAgent));
    if (!x && !L) {
      const E = y.get(s);
      return E && (clearTimeout(E.timer), y.delete(s)), r("unclear");
    }
    L && (m = L);
    const te = {};
    L && ["pay", "tip", "buy", "propose", "sign"].includes(String(e.t)) && ie({ window: L, mine: te, stands: async () => (await p({ t: "standing" })).open === !0 });
    const I = await w;
    return j()?.mine === te && I !== null && ie(null), I === null || I.t === "refused" ? r(I?.why === "declined" ? "declined" : (I?.why === "failed" || I?.why === "host") && !["pay", "tip", "buy"].includes(String(e.t)) ? "failed" : "unclear") : I;
  }
  function ee(e) {
    const t = (n) => {
      e(n) && v.delete(t);
    };
    return v.add(t), () => v.delete(t);
  }
}
export {
  Fe as ACCOUNT_NAME,
  qe as ACCOUNT_OPEN,
  S as BitLoginRefused,
  We as createBitLoginClient
};
