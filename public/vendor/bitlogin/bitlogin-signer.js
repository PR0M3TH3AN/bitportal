import { d as vt, C as nn, n as lt, a as kt, p as bt, m as an, u as St, e as sn, h as At, b as Tt, c as rn, w as on, f as ln, T as cn, g as dn, i as un } from "./bitlogin-shared-c2-iygfJ.js";
import { V as qe, a5 as Yt, y as Ot, M as nt, P as Dt, a6 as fn, a7 as wn, a8 as hn, a9 as pn, K as _t, aa as U, w as mn, U as Pt, ab as ct, ac as Rt, b as dt, ad as gn, W as Et, ae as yn, af as Nt, ag as vn, ah as kn, ai as It, aj as bn, ak as Sn, t as An, al as Tn, am as On, an as Mt, a4 as me, ao as Dn, ap as _n, Y as Pn, _ as Rn, aq as En, ar as ut, as as Nn, at as In, au as Mn, av as Ln, aw as Bn, ax as Wn, ay as $n, az as Fn, aA as Un, aB as Vn, a0 as Gn, aC as Lt, A as ft, E as Bt, aD as et, aE as Wt, Z as Hn, aF as $t, aG as Cn, aH as qn, aI as Ft, aJ as xn, aK as Kn, aL as x, j as Yn, aM as jn, aN as Jn, aO as Ut, aP as wt, Q as zn } from "./bitlogin-shared-B-6eWxDF.js";
import { c as Vt } from "./bitlogin-shared-CHeGXoS3.js";
import { d as Qn, V as tt, k as Zn, c as Xn, S as Gt, F as ea } from "./bitlogin-shared-UB9JXRar.js";
import { b as ta, w as na, t as aa } from "./bitlogin-shared-BKZCwIQe.js";
import { c as sa, r as ia, a as jt, V as ra, b as ht, f as _e, d as oa } from "./bitlogin-shared-EkSbmXA8.js";
import { p as Ht, S as Ct, a as qt, g as la, c as ca } from "./bitlogin-shared-BiZSaAfF.js";
const xt = 10 * 6e4, da = 2e3;
class ua {
  at = /* @__PURE__ */ new Map();
  note(E, o) {
    const { t: w, event: r } = E;
    if (!(w !== "signed" && w !== "bagAdded" || typeof r?.id != "string")) {
      this.at.delete(r.id), this.at.set(r.id, o);
      for (const [B, S] of this.at) {
        if (o - S <= xt && this.at.size <= da) break;
        this.at.delete(B);
      }
    }
  }
  has(E, o) {
    const w = E?.id, r = typeof w == "string" ? this.at.get(w) : void 0;
    return r !== void 0 && o - r <= xt;
  }
}
const pt = "Do this on BitLogin's own page.", fa = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), wa = (p) => fa.has(p.t), ha = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), pa = (p) => ha.has(p.t), be = (p) => `${p.toLocaleString("en-US")} ${p === 1 ? "sat" : "sats"}`, ze = (p) => {
  try {
    return new URL(p).host;
  } catch {
    return p;
  }
};
function ma(p) {
  const E = st ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return E ? at.readWorldFile(E, p) : Promise.resolve(null);
}
function ga(p) {
  return st ? Xn(p, st, nt(location.origin)) : Promise.resolve(null);
}
const at = sa(typeof location > "u" ? "" : location.origin);
let Kt = !1, st = null;
function ya() {
  Kt || typeof globalThis.fetch != "function" || (Kt = !0, st = globalThis.fetch.bind(globalThis), globalThis.fetch = at.wrap(globalThis.fetch.bind(globalThis)), ia(globalThis));
}
function va(p) {
  ya();
  let E = null, o = null, w = [];
  const r = /* @__PURE__ */ new Map(), B = jt(), S = (n, s = pt) => p.say({ t: "refused", id: n, words: s }), j = () => (p.services?.() ?? []).map((n) => n.endpoint), ge = () => p.lists?.() ?? ht, K = () => ge() ? { site: p.site() } : {}, ae = (n) => at.set(n ? { vr: !0, signedIn: !!p.signer(), mints: E?.state().mints ?? [], servers: w, services: j(), ...K() } : null);
  let Z = null;
  const de = async (n) => (Z && Date.now() - Z.at < 6e4 || (Z = { sats: await n.pay.settings().then((s) => s.limitSats).catch(() => Dt.default), at: Date.now() }), Z.sats), Se = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Map();
  let T = 0;
  const le = "You're signing out of BitLogin, so nothing was paid. Sign in again to pay.", Ve = async (n, s) => {
    const l = T ? null : await Ht();
    if (!l || T) return l?.(), S(n, le);
    const m = [], A = {}, _ = s((b) => (m.push(b), b)), v = _.catch(() => {
    }).then(() => Promise.allSettled(m)).then(() => Promise.allSettled([...Se])).then(() => {
      ue.delete(A), l();
    });
    return ue.set(A, { over: v, until: Date.now() + Ct + qt }), _;
  }, Qe = async () => {
    const n = T ? null : await Ht(), s = {};
    let l = () => {
    };
    return ue.set(s, { over: new Promise((m) => l = m), until: Date.now() + Ct + qt }), () => {
      ue.delete(s), l(), n?.();
    };
  }, F = (n, s) => {
    if (s <= 0) return;
    const l = new Promise((m) => setTimeout(m, 0)).then(async () => void await n.vrNotice(s)).catch(() => {
    }).finally(() => Se.delete(l));
    Se.add(l);
  }, J = async (n) => {
    const { createEcashWallet: s } = await import("./bitlogin-shared-BR7umLgX.js").then((A) => A.w), l = await n.ecash.load();
    at.set({ vr: !0, signedIn: !0, mints: l.mints, servers: w, services: j(), ...K() });
    const m = E ?? s(n.ecash);
    return await m.open({ check: !1 }), E = m, m;
  }, Ae = async (n) => {
    if (o) return o;
    const { createFiles: s } = await import("./bitlogin-shared-D4ilcI-c.js").then((m) => m.k);
    w = await n.drive.servers().then((m) => Array.isArray(m) ? m : m?.mine ?? []).catch(() => []), ae(!0);
    const l = s(n.drive, { confirmPay: async () => !1 });
    return await l.open(), o = l, l;
  }, Pe = (n) => {
    const s = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: s.mints.map((l) => ({ mint: l, sats: s.tokens.filter((m) => m.mint === l).reduce((m, A) => m + A.proofs.reduce((_, v) => _ + v.amount, 0), 0) })) };
  }, Re = async (n, s, l) => {
    const A = await (await J(n)).quote(l), _ = await de(n);
    if (Ot(A.amount, _)) return S(s, `That is over the ${be(_)} a site may ask for at once. Do this on BitLogin's own page.`);
    const v = { what: "pay", id: s, quoted: A, sats: A.amount, fee: A.feeReserve };
    return p.say({ t: "confirm", id: s, confirm: B.issue(v), what: "pay", sats: A.amount, fee: A.feeReserve });
  }, Ge = async (n, s) => {
    await Ae(n);
    const l = { what: "save", id: s.id, name: s.name, type: s.type, bytes: s.bytes, private: s.private };
    return p.say({ t: "confirm", id: s.id, confirm: B.issue(l), what: "save", name: s.name, size: s.bytes.length, private: s.private });
  }, Ze = async (n) => (await (await Ae(n)).open()).folders.flatMap((l) => (l.files ?? []).map((m) => ({ id: m.id, name: m.name, size: m.size, type: m.type, private: !!m.key, folder: l.name }))), Te = async (n, s, l) => {
    const m = p.pubkey?.() ?? null, A = p.services?.() ?? [];
    if (!m || A.length === 0) return S(s);
    const [{ bestReceipt: _, readListing: v, readReceipt: b, receiptGood: O, underFloor: P, LEAST_PRICE_SATS: I }, { createUnlockClient: X, holdToListing: V, newOrderKey: R }] = await Promise.all([import("./bitlogin-shared-B-6eWxDF.js").then((h) => h.eK), import("./bitlogin-shared-DSHjf_f8.js")]);
    ae(!0);
    const se = p.site(), Y = { pubkey: m, auth: (h) => n.pay.auth(h), open: (h, G) => n.nip44Decrypt(h, G) }, C = A.map((h) => ({ service: h, client: X(h, Y) })), q = Promise.all(C.map(({ client: h }) => h.policy().catch(() => null))), ie = () => Date.now() / 1e3;
    let Oe = !1;
    const De = (h, G, he) => G === se && p.tookReceipt?.(h, l) ? (p.say({ t: "bought", id: s, receipt: h }), !0) : (p.showsElsewhere?.() ?? ra) && p.holds?.(l) && p.tookReceipt?.(h, l) ? (p.say({ t: "bought", id: s, receipt: h }), !0) : (Oe = !0, !1), Ie = (await n.pay.receipts()).receipts.map((h) => ({ receipt: b(h.event, A), via: h.via, title: h.title })).filter((h) => h.receipt?.buyer === m), te = _(Ie.filter((h) => h.receipt.listing === l).map((h) => h.receipt), { buyer: m, listing: l, now: ie() });
    if (te) {
      const h = Ie.find((G) => G.receipt.event.id === te.event.id);
      if (De(te.event, h?.via ?? "", h?.title ?? "")) return;
    }
    const fe = await q, He = typeof document < "u" && nt(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((h) => h.trim()).filter(Boolean).slice(0, 3) : [], Ce = await n.pay.listing(l, [...He, ...fe.flatMap((h) => h?.relays ?? [])]), W = v(Ce.event, l, A);
    if (!W) return S(s, Ce.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : Ce.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (W.shared) return S(s, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (P(W)) return S(s, `This is listed at ${be(W.priceSats)}, under the ${be(I)} that is the least anything in a world is sold for. Nothing was spent.`);
    const Me = C.findIndex(({ service: h }) => h.pubkey === W.service.pubkey), Le = fe[Me];
    if (!Le) return S(s, `${ze(W.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (Le.sandbox) return S(s, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const Be = C[Me].client, ve = (await Be.receipts()).find((h) => h.status === "active" && O(h.receipt, { buyer: m, listing: W.coordinate, now: ie() }));
    if (ve && (await n.pay.keep([{ event: ve.receipt.event, title: W.title, via: "" }]).catch(() => null), De(ve.receipt.event, "", W.title)))
      return;
    const ye = await J(n), re = await n.pay.settings().catch((h) => ({ limitSats: Dt.default, orders: null, err: h }));
    Z = { sats: re.limitSats, at: Date.now() };
    const Ke = (h, G) => Ot(h, re.limitSats) ? (S(s, `This costs ${be(h)}. In VR a purchase can be up to ${be(re.limitSats)}. ${G ? "Anything you paid toward it stays counted: finish it under Purchases on BitLogin's own page" : "Buy it on BitLogin's own page"}, or raise your limit there.`), !0) : !1, M = re.orders?.some((h) => h.listing === W.coordinate && h.service === W.service.endpoint) ?? !0;
    if (Ke(W.priceSats, M)) return;
    if (!re.orders) throw re.err;
    let z = ta(re.orders, W.coordinate, W.service.endpoint), ne = null, Ye = { paid: [], open: [] };
    try {
      if (z) {
        const h = z;
        Ye = await na(h, { ask: (G, he) => ye.ended(G, he), notePaid: (G) => n.pay.notePaid(h.order, G) }), ne = await Be.resume(W, h.order, Ye);
      }
      z && !ne && (await n.pay.dropOrder(z.order).catch(() => null), z = null), ne ??= await Be.resume(W);
    } catch (h) {
      if (h?.code === "amount") return S(s, h.message);
      if (h?.code !== "withdrawn") throw h;
      return z && await n.pay.dropOrder(z.order).catch(() => null), S(s, `${z?.title || W.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${ze(W.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const Xe = z?.key ?? R();
    try {
      ne ??= await Be.quote(W, Xe, "");
    } catch (h) {
      if (Oe) return S(s, "This isn't for sale just now. Nothing was spent.");
      throw h;
    }
    if (Ke(ne.totalSats, !!z || ne.legs.some((h) => h.status === "settled"))) return;
    if (V(ne, W, { client: "", ...m ? { buyer: m } : {}, fee: Le.fee }), ye.state().mints.length === 0) return S(s, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const ke = ne.legs.filter((h) => h.status !== "settled"), We = /* @__PURE__ */ new Map();
    let c = 0;
    for (const h of ke) {
      const G = await ye.quote(h.invoice, [...We.values()][0]?.mint);
      if (G.amount !== h.sats) return S(s, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      We.set(h.hash, G), c += G.feeReserve;
    }
    const oe = ke.reduce((h, G) => h + G.sats, 0), we = [...We.values()][0]?.mint;
    we && (c += await ye.mintFees(we, ke.map((h) => h.sats)));
    const $e = we ? ye.free(we) : 0;
    if (oe > 0 && $e < oe + c) return S(s, `This needs up to ${be(oe + c)}, and you hold ${be($e)}${ye.balance() > $e ? ` that ${ze(we)} can use for it` : ""}. Add sats, then ask again.`);
    const Fe = await n.pay.profile(W.seller).catch(() => ({ name: "" })), je = { what: "buy", id: s, listing: W, plan: ne, client: Be, key: Xe, quotes: We, ...Oe ? { held: !0 } : {}, ...z ? { begun: !0, paid: Ye.paid } : {} };
    return p.say({
      t: "confirm",
      id: s,
      confirm: B.issue(je),
      what: "buy",
      title: W.title,
      seller: Fe.name,
      sellerKey: W.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: oe,
      total: ne.totalSats,
      fee: c,
      service: ze(W.service.endpoint),
      mint: ze(we ?? ""),
      lasts: W.termSeconds ?? 0,
      lines: ne.legs.map((h) => ({ role: h.role, sats: h.sats, paid: h.status === "settled", ...h.label ? { label: h.label } : {} }))
    });
  }, Ee = (n) => n?.code === "unsaved", Ne = (n, s, l) => Ve(s, async (m) => {
    const { answersWithin: A, NEVER_ASKED: _, PAY_WAIT_MS: v } = await import("./bitlogin-shared-DSHjf_f8.js"), b = await J(n), O = m(b.pay(l));
    try {
      const P = await A(O, p.payWaitMs ?? v);
      return F(n, P.paid + P.fee), p.say({ t: "paid", id: s, ...P.preimage ? { preimage: P.preimage } : {} });
    } catch (P) {
      const I = String(P?.code ?? "");
      if (_.includes(I)) throw P;
      return Ee(P) ? (F(n, l.amount), p.say({ t: "paid", id: s })) : (O.then((X) => F(n, X.paid + X.fee), (X) => Ee(X) && F(n, l.amount)), S(s, "Your mint didn't say whether this was paid. Check your wallet in a few minutes before you pay it again."));
    }
  }), y = async (n, s, l) => l.held ? S(s) : Ve(s, (m) => it(n, s, l, m)), it = async (n, s, l, m) => {
    const { completePurchase: A } = await import("./bitlogin-shared-DSHjf_f8.js"), { listing: _, plan: v, client: b } = l, O = p.site(), P = await J(n);
    try {
      await n.pay.keepOrder({ listing: _.coordinate, order: v.order, key: l.key, service: _.service.endpoint, title: _.title, via: O, client: "" });
    } catch {
      return S(s, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let I = 0, X = !1;
    try {
      const V = await A({
        ...p.payWaitMs ? { payWaitMs: p.payWaitMs } : {},
        client: b,
        listing: _,
        plan: v,
        paid: l.paid ?? [],
        notePaid: (R) => n.pay.notePaid(v.order, R),
        pay: async (R) => {
          const se = l.quotes.get(R.hash) ?? await P.quote(R.invoice);
          if (se.amount !== R.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          await n.pay.noteTried(v.order, aa(R, se)).catch(() => {
            throw new Error("This payment couldn't be written down first, so it wasn't made.");
          });
          const Y = await m(P.pay(se)).catch((C) => {
            throw Ee(C) && F(n, R.sats), C;
          });
          return X ? F(n, Y.paid + Y.fee) : I += Y.paid + Y.fee, Y;
        }
      });
      return await n.pay.keep([{ event: V.receipt.event, title: _.title, via: O }]).catch(() => null), await n.pay.dropOrder(v.order).catch(() => null), F(n, I), p.tookReceipt?.(V.receipt.event, _.coordinate) ? p.say({ t: "bought", id: s, receipt: V.receipt.event, ...V.delivery ? { delivery: V.delivery } : {} }) : S(s, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (V) {
      X = !0, F(n, I), n.pay.settings().catch(() => null);
      const R = V;
      return R?.name === "PartPaidError" && R.cause_?.code === "amount" ? S(s, String(R.cause_.message)) : R?.name === "PartPaidError" && R.cause_?.code === "withdrawn" ? S(s, `${be(R.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : R?.name === "PartPaidError" ? S(s, `${be(R.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : R?.code === "receipt" || R?.code === "delivery" ? S(s, `${R.message} It is kept under Purchases on BitLogin's own page as not finished.`) : R?.code === "unclear" ? S(s, String(R.message).slice(0, 300)) : (!l.begun && v.legs.every((se) => se.status !== "settled") && await n.pay.dropOrder(v.order).catch(() => null), S(s, String(R?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, ce = async (n, s, l) => {
    let m = l;
    if (m.kind === 5) {
      const v = Qn(m.tags);
      if (!v) return S(s, tt);
      const b = await n.vrDelete(v, m.content, !0), O = vt(m);
      return p.say({ t: "confirm", id: s, confirm: B.issue({ what: "delete", id: s, ids: v, reason: m.content }), what: "sign", title: O.title, warning: O.warning, words: b.lines });
    }
    let A;
    if (m.kind === 0) {
      const v = await Promise.race([n.profileContent(), new Promise((O) => setTimeout(() => O(null), 5e3))]).catch(() => null);
      if (!v?.answered) return S(s, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${tt[0].toLowerCase()}${tt.slice(1)}`);
      A = v.content ?? "{}";
      const b = Zn(m.content, A);
      if (b === null) return S(s, tt);
      m = { ...m, content: b };
    }
    await n.vrProposeCheck(m);
    const _ = vt(m, A);
    return p.say({ t: "confirm", id: s, confirm: B.issue({ what: "sign", id: s, event: m }), what: "sign", title: _.title, warning: _.warning, words: _.lines });
  }, xe = async (n, s) => {
    const l = p.pubkey?.() ?? null, m = p.site(), A = (fe) => S(s.id, fe);
    if (!l || !ge()) return S(s.id);
    ae(!0);
    const { world: _, change: v, key: b } = s, O = s.list ?? null, P = pn(v);
    let I = null;
    try {
      const fe = await fetch(`${m}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      I = fe.ok ? await fe.json() : null;
    } catch {
      I = null;
    }
    const X = fn(I, m, _);
    if (!X) return A("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!X.keepers.includes(l)) return A("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (b === l) return A("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const V = O ? wn(O, { root: [l] }) : null;
    if (O && (!V?.ok || V.subject !== _ || V.scope !== P)) return A("The list this world handed over isn't your list for it. Nothing was changed.");
    const [R, se] = await Promise.all([n.guests.find(_, P).catch(() => ({ event: null, answered: !1 })), n.pay.profile(b).catch(() => ({ name: "" }))]), Y = O;
    if (R.event && (!Y || R.event.id !== Y.id) && (!Y || R.event.created_at >= (Y.created_at ?? 0))) return A("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const C = hn(V?.ok ? V.entries : [], v, b);
    if (!C) return A("That changes nothing: they are already as asked. Nothing was changed.");
    const q = se.name || "an account with no name", ie = X.d, Oe = P === "user-allow" ? "guest" : "block", De = !O, Ie = [
      `${q} (${b.slice(0, 8)}…${b.slice(-4)})`,
      `Your ${Oe} list for ${ie} will name ${C.length} ${C.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...De ? [`No ${Oe} list for ${ie} was found${R.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${q}.`] : []
    ], te = { what: "list", id: s.id, world: _, scope: P, after: C, replaces: Y ? { id: String(Y.id), created_at: Number(Y.created_at) } : null, ask: { world: _, change: v, key: b, list: O } };
    return p.say({
      t: "confirm",
      id: s.id,
      confirm: B.issue(te),
      what: "list",
      title: { allow: `Let ${q} into ${ie}?`, unallow: `Take ${q} off the list for ${ie}?`, block: `Block ${q} from ${ie}?`, unblock: `Unblock ${q} in ${ie}?` }[v],
      words: Ie,
      ...De ? { starting: !0 } : {}
    });
  };
  return {
    /** Once this frame's payments are over, or have been waited for long enough. None begins meanwhile. */
    async paymentsOver() {
      if (ue.size === 0) return;
      T++;
      let n;
      try {
        const s = [...ue.values()], l = new Promise((m) => n = setTimeout(m, Math.max(0, Math.max(...s.map((A) => A.until)) - Date.now())));
        await Promise.race([Promise.all(s.map((m) => m.over)), l]);
      } finally {
        clearTimeout(n), T--;
      }
    },
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      E = null, o = null, r.clear(), Z = null, ae(!1);
    },
    async handle(n) {
      const s = p.signer();
      if (!s) return S(n.id);
      try {
        if (n.t === "walletState") return p.say({ ...Pe(await J(s)), id: n.id });
        if (n.t === "walletReceive") {
          const v = await J(s), b = n.mint ?? v.state().mints[0];
          if (!b || !v.state().mints.includes(b)) return S(n.id, "Add a mint on BitLogin's own page first.");
          const O = await v.fund(b, n.sats);
          return r.set(O.quote, O), p.say({ t: "invoice", id: n.id, invoice: O.invoice, quote: O.quote, sats: O.amount });
        }
        if (n.t === "walletClaim") {
          const v = await J(s), b = r.get(n.quote);
          if (!b) return S(n.id);
          const O = await v.claim(b, void 0, Qe);
          return O && r.delete(n.quote), p.say({ ...Pe(v), id: n.id, claimed: O });
        }
        if (n.t === "walletSend" || n.t === "pay") return await Re(s, n.id, n.invoice);
        if (n.t === "buy") return await Te(s, n.id, n.listing);
        if (n.t === "propose") return await ce(s, n.id, n.event);
        if (n.t === "guests") return await xe(s, n);
        if (n.t === "walletToken") return S(n.id);
        if (n.t === "walletTake") {
          const v = await J(s), { getTokenMetadata: b } = await import("./bitlogin-shared-CVUo5bXN.js"), O = b(n.token);
          if (!v.state().mints.includes(O.mint)) return S(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const P = { what: "take", id: n.id, token: n.token, sats: Number(O.amount), mint: O.mint };
          return p.say({ t: "confirm", id: n.id, confirm: B.issue(P), what: "take", sats: P.sats, mint: P.mint });
        }
        if (n.t === "filesList") return p.say({ t: "files", id: n.id, files: await Ze(s) });
        if (n.t === "file-pick") {
          const v = await Ze(s);
          return p.say({ t: "confirm", id: n.id, confirm: B.issue({ what: "pick", id: n.id, files: v.map((b) => b.id) }), what: "pick", files: v });
        }
        if (n.t === "fileOpen") {
          const b = await (await Ae(s)).get(n.file);
          return p.say({ t: "file", id: n.id, name: b.name, type: b.type, bytes: b.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await Ge(s, n);
        const l = B.answer(n.confirm, n.yes);
        if (!l) return S(n.id, "Nothing was done.");
        if (l.what === "pay")
          return await Ne(s, n.id, l.quoted);
        if (l.what === "buy") return await y(s, n.id, l);
        if (l.what === "delete") {
          const v = p.pubkey?.() ?? null, O = (await s.vrDelete(l.ids, l.reason)).event, P = O ? O.tags.filter((I) => I[0] === "e").map((I) => I[1]) : [];
          return !O || !qe(O) || O.pubkey !== v || O.kind !== 5 || JSON.stringify(P) !== JSON.stringify(l.ids) || O.tags.some((I) => I[0] === "a") ? S(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: O });
        }
        if (l.what === "sign") {
          const v = p.pubkey?.() ?? null, b = await s.signEvent({ kind: l.event.kind, content: l.event.content, tags: l.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return qe(b) && b.pubkey === v && b.kind === l.event.kind && b.content === l.event.content && JSON.stringify(b.tags) === JSON.stringify(l.event.tags) && Math.abs(b.created_at - Date.now() / 1e3) < 600 ? p.say({ t: "signed", id: n.id, event: b }) : S(n.id, "Nothing was done.");
        }
        if (l.what === "list") {
          const v = p.pubkey?.() ?? null, b = await s.guests.sign(l.world, l.scope, l.after, l.replaces);
          return !v || !Yt(b, { pubkey: v, ...l.ask, now: Date.now() / 1e3 }) ? S(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: b });
        }
        if (l.what === "pick") {
          if (!n.file || !l.files.includes(n.file)) return S(n.id, "Nothing was done.");
          const v = await (await Ae(s)).get(n.file);
          return p.say({ t: "file", id: n.id, name: v.name, type: v.type, bytes: v.bytes });
        }
        if (l.what === "take") {
          const v = await J(s);
          return await v.receive(l.token), p.say({ ...Pe(v), id: n.id });
        }
        const m = await Ae(s), A = await m.worldFolder(p.site()), _ = await m.put(A.id, { name: l.name, type: l.type, bytes: l.bytes }, { private: l.private });
        return p.say({ t: "file-saved", id: n.id, name: _.name, size: _.size, private: !!_.key });
      } catch (l) {
        return S(n.id, String(l?.message || pt).slice(0, 200));
      }
    }
  };
}
function ka(p) {
  let E = null;
  return {
    for(o, w) {
      if (!E || E.nonce !== o || E.from !== w) {
        const r = p(), B = { nonce: o, from: w, key: r };
        E = B, r.catch(() => {
          E === B && (E = null);
        });
      }
      return E.key;
    },
    forget() {
      E = null;
    }
  };
}
const ba = 800, Sa = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, Aa = { follows: "People", messages: "Messages", items: "Your bag" }, Ta = "It may", Oa = "Worth a second look", Da = "This browser couldn't save. Free some space, or try again.", _a = { burst: 10, perMs: 6e4, hourly: 60 }, Pa = 5 * 6e4;
function Wa(p = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const E = location.origin;
  let o = _t(location.ancestorOrigins?.[0] ?? ""), w = null, r = null, B = null, S = null, j = !1, ge = null, K = null, ae = 0, Z = !1, de = !1, Se = null, ue = !1, T = null, le = null, Ve = !1, Qe = !1, F = [], J = [], Ae = !1, Pe = null;
  const Re = jt();
  let Ge = null;
  const Ze = U(x);
  let Te = !1;
  const Ee = () => ({ quiet: U(Rt.quiet), read: U(Rt.read) });
  let Ne = Ee(), y = null;
  const it = { import: U(x), roster: U(x), propose: U(x), export: U(x) }, ce = { look: U(x), sign: U(x), wallet: U(x), pay: U(x), tip: U(x), buy: U(x), guests: U(_a), save: U(x), pick: U(x), post: U(x), follow: U(x), agents: U(x), files: U(x), unseal: U(x), item: U(x) }, xe = async (i) => !w || await w.sealedInside({ kind: i.kind, tags: i.tags, content: i.content }).catch(() => !0), n = (i = !1) => {
    if (!y) return;
    clearTimeout(y.timer);
    const { id: t, begun: e, ask: f } = y;
    y = null, o && window.parent.postMessage(ct({ t: "refused", id: t, ...e ? St(f.what) : i ? { why: "declined" } : {} }), o);
  }, s = () => y && { what: y.ask.what, at: y.at, begun: y.begun === !0, ownWindow: y.ownWindow === !0, seenOpen: y.seenOpen === !0, shownIn: y.shownIn ?? null };
  let l = null;
  const m = setInterval(() => {
    const i = dn(s(), l === y?.id);
    l = i === "look again" ? y.id : null, i === "no" && n(!0);
  }, nn), A = (i) => {
    if (y?.id === i) {
      if (!on(s())) return n();
      v().then((t) => {
        y?.id === i && (Tt(t) ? y.timer = setTimeout(() => A(i), 5e3) : n());
      });
    }
  }, _ = /* @__PURE__ */ new Set(), v = () => ln(() => un(s()), () => b()), b = (i = !1) => new Promise((t) => {
    const [e, f] = [y?.shownIn, y?.shownAs];
    if (!e || !f) return t(null);
    const Q = (D) => {
      clearTimeout(u), _.delete(L), t(D);
    }, L = (D, k, $) => void (D === e && k === f && Q($)), u = setTimeout(() => Q(null), cn);
    _.add(L), e.postMessage(Ut({ t: "there", nonce: f, ...i ? { away: !0 } : {} }), E);
  }), O = async () => {
    const i = y, t = i ? await b(!0) : null;
    if (i && y !== i) return "closed";
    const { how: e, drop: f } = rn(s(), t);
    return f && n(f === "no"), e;
  }, P = async () => {
    if (!At(s())) return null;
    const i = Tt(await v());
    return At(s()) ? i : null;
  };
  let I = null;
  const X = ka(() => te().then((i) => i.beginHandoff()));
  let V = null, R = !1, se = null;
  const Y = nt(E) ? mn(document.documentElement.dataset.unlockService) : null, C = Y ? [...Pt, Y] : Pt;
  let q = [];
  const ie = () => {
    Z && r && o && w?.holdReceipts(o, q).catch(() => {
    });
  }, Oe = async () => {
    q = [], !(!r || !o || !w) && (q = et(await w.heldReceipts(o).catch(() => []), r, C));
  }, De = () => {
    q = [];
  }, Ie = (i) => r ? Yn(q.map((t) => ft(t, C)).filter((t) => !!t), { buyer: r, listing: i, now: Date.now() / 1e3 }) : null, te = async () => {
    if (w) return w;
    const i = await Vt(p);
    return w ? (i.destroy(), w) : (i.onSignedOut(() => {
      w === i && (Me(Pa), c(H()));
    }), i.carryFiles(async (t) => await he.open() ? ga(t) : null), i.onAgentsChanged(() => {
      w === i && rt() && c({ t: "agents-changed" });
    }), i.onTakenBack(() => {
      w === i && (Me(), c(H()));
    }), w = i);
  };
  let fe = null;
  const He = () => {
    const i = fe;
    fe = null, i && i.watchTakenBack(!1).catch(() => {
    });
  }, Ce = () => {
    if (document.visibilityState !== "visible" || !w || !r || !Z || M || !o || B) return He();
    fe !== w && (fe = w, w.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? Ce() : He());
  const W = () => {
    n(), He(), r = null, ge = null, K = null, ae = 0, Z = !1, T = null, q = [], B = null, S = null, j = !1;
  }, Me = (i) => {
    W();
    const t = w;
    w = null, X.forget(), i && t ? setTimeout(() => t.destroy(), i) : t?.destroy();
  }, Le = async (i = !1) => {
    const t = w;
    if (!t || !r || !Z || !o) return;
    const e = await t.checkTakenBack(o, i).catch(() => "ok");
    if (!(e === "ok" || w !== t)) {
      if (e === "vr-off")
        return j = !1, Ue.reset(), c(H());
      Me(), c(H());
    }
  };
  let Be = null;
  const mt = U(x), ve = (i = !0, t = !1) => {
    n(), He();
    const e = w, f = o, Q = _e(o) || void 0;
    return w = null, r = null, ge = null, K = null, ae = 0, Z = !1, T = null, F = [], M = !1, B = null, S = null, j = !1, De(), e ? i ? (f ? e.forgetSignerGrant(f, Q, t) : Promise.resolve()).catch(() => {
    }).finally(() => (e.destroy(), Fe())) : (e.destroy(), Promise.resolve()) : Promise.resolve();
  };
  let ye = null, re = !1, Ke = !1, M = !1, z = null;
  const ne = async (i = !1, t = !1) => {
    if (!o) return;
    const e = await (await te()).restoreSignerGrant(o, _e(o) || void 0, i, re, !t, re && le ? le : void 0, t);
    e && (de = e.visitor === !0, Se = de ? !e.lockOn : null, ue = de && e.noAsk === !0, M = e.guest === !0, B = e.deviceGrant ?? null, j = e.vr === !0, Pe = e.family ?? e.memberOf ?? null, S = e.devicePubkey ?? null, r = e.pubkey, ge = e.name ?? null, K = e.profile ?? null, ae = e.until, Z = !M && !de, T = e.permissions ?? null, F = T ? [] : e.more ?? [], T && (Ne = Ee()), e.check === "overdue" ? await Le() : e.check === "due" && Le(), await Oe(), Ce());
  }, Ye = async () => {
    if (!o) return;
    const i = await te();
    if (!await i.onOwnStorage()) return;
    const t = _e(o) || void 0;
    let e = null;
    try {
      const f = await i.liftReady(o, t);
      if (!f.to) return;
      e = await Vt({ ...p, ownStorage: !1 });
      const Q = await e.liftSeal({ site: o, ...t ? { family: t } : {}, to: f.to, grant: f.grant, familyGrant: f.familyGrant, guest: f.guest });
      if (!Q) return;
      const L = await i.liftOpen({ site: o, ...t ? { family: t } : {}, sealed: Q });
      await e.liftDone({ site: o, ...t ? { family: t } : {}, kept: L.kept, guest: L.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, Xe = async () => {
    !Ke || r || await (await te()).knownVisitor().catch(() => null) || await ne(!0, !0);
  }, ke = () => ye ??= (async () => {
    try {
      await Ye().catch(() => {
      }), await ne(), z = r ? null : await (await te()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), We = new ua(), c = (i) => {
    We.note(i, Date.now()), o && window.parent.postMessage(ct(i), o);
  }, oe = (i, t) => c({ t: "refused", id: i, why: "open", words: t }), we = async (i = !1) => {
    Ue.reset(), i ? W() : Me(), M = !1, de = !1, ue = !1, F = [], ye = null, await ke();
  };
  let $e = null;
  const Fe = () => {
    o && $e?.postMessage({ site: o });
  };
  la().catch(() => null).then((i) => {
    const t = i?.BroadcastChannel ? i.BroadcastChannel(Gt) : typeof BroadcastChannel > "u" ? null : new BroadcastChannel(Gt);
    t && ($e = t, $e.onmessage = (e) => {
      if (!o || !ye) return;
      const f = e.data;
      if (f?.account === !0) return void Ue.paymentsOver().then(() => we(!0)).then(() => c(H()));
      if (f?.site === o) {
        if (f.folder === !1) return he.shut();
        we().then(() => c(H()));
      }
    });
  });
  const je = () => !!r && !B && !T && !!o && Kn(_e(o)) && (M || j && Pe === _e(o)), h = async () => {
    de && (ue = !0, await w?.noAskSet().catch(() => !1));
  }, G = () => !T && !B && xn(o), he = Cn({
    worker: () => w,
    who: () => r && !M && G() ? r : null,
    say: (i) => c(i),
    tell: () => c(H())
  }), rt = () => !!r && !M && !B && Jn(o), gt = () => !!r && !M && !B && !T && jn(E) && !nt(E), H = (i) => (r && Date.now() / 1e3 >= ae && ve(!1), {
    t: "state",
    ...i ? { id: i } : {},
    unlocked: !!r,
    ...r && T && !M && dt(o) && Mt(E) ? { supportsBacklogImport: !0 } : {},
    ...r ? { pubkey: r, until: ae, remembered: Z } : {},
    ...r && Se !== null ? { stays: Se } : {},
    ...r && M ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...r && (K?.name || ge) ? { name: K?.name || ge } : {},
    ...r && K?.picture ? { picture: K.picture } : {},
    ...r && K?.about ? { about: K.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...r && !M && K?.banner ? { banner: K.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...r && T ? { permissions: T } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...r && !T && (F.length || he.on()) ? { more: [...F, ...he.on() ? [Ft] : []] } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...T ? {} : { offers: [...qn, ...G() ? [Ft] : []] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!r && z ? { known: z } : {},
    ...rt() ? { agents: !0 } : {},
    ...gt() ? { supportsRelayPublish: !0 } : {},
    ...r && B ? { device: !0 } : {},
    ...r && j ? { vr: oa.filter((t) => (t !== "buy" || Et(E)) && (t !== "lists" || ht)) } : {},
    ...je() ? { allowInVr: !0 } : {}
  }), Ue = va({
    signer: () => w,
    site: () => o,
    say: c,
    pubkey: () => r,
    services: () => C,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (i) => Ie(i) !== null,
    tookReceipt: (i, t) => {
      const e = ft(i, C);
      return !r || !e || !Bt(e, { buyer: r, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (q = et([e.event, ...q.filter((f) => f.id !== e.event.id)], r, C), ie(), !0);
    }
  }), Jt = async (i) => {
    if (y?.ask.what === "files") return;
    const t = await P();
    if (t) return oe(i, t);
    if (!ce.files.take(Date.now())) return c({ t: "refused", id: i, why: "slow" });
    n(), y = { id: i, ask: { what: "files" }, at: Date.now(), timer: setTimeout(() => A(i), me) };
  }, zt = async (i) => {
    const t = _t(i.origin);
    if (!t || (o ||= t, t !== o) || i.data?.t === "backlog" && !dt(o)) return;
    const e = gn(i.data);
    if (!e || e.t === "buy" && !Et(E)) return;
    if (await ke(), he.look(), e.t === "state") return c(H(e.id));
    if (e.t === "standing") return c({ t: "standing", id: e.id, open: await P() !== null });
    if (e.t === "notNow") return c({ t: "putAway", id: e.id, how: await O() });
    if (e.t === "lock") {
      await Ue.paymentsOver();
      const a = !!r && !M;
      return await ve(!0, a), a && await Xe().catch(() => {
      }), c(H(e.id));
    }
    if (e.t === "wantFamily")
      return Te = !!e.family && e.family === _e(o) && yn(e.family), Ke = !!e.guest && Te, e.guest && Te && !r && !z && await ne(!0).catch(() => {
      }), c({ ...H(e.id), familyTaken: Te, ...e.guest ? { guestTaken: Te && M && !!r } : {} });
    if (e.t === "wantMore")
      return (e.more.length || !e.own) && (J = e.more), e.own && G() && (Ae = !0, r && !M && !he.on() && await Jt(e.id)), c(H(e.id));
    if (e.t === "want") {
      const a = Nt(o, e.permissions);
      return le = a ? e.permissions : null, Ve = e.asks === !0, Qe = !a, a && !re && (re = !0, T || await we()), c({ ...H(e.id), taken: a });
    }
    if (e.t === "pairCancel")
      return Be?.id, e.id, c(H(e.id));
    if (e.t === "pair")
      return c({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const a = (d) => c({ t: "refused", id: e.id, ...d ? { why: d } : {} });
      if (!o || !(e.t === "carrySeal" ? vn : kn).includes(o)) return a("address");
      try {
        const d = await te();
        if (e.t === "carryReady") return c({ t: "carryTo", id: e.id, to: await d.carryReady(o) });
        if (e.t === "carrySeal") return c({ t: "carrySealed", id: e.id, sealed: await d.carrySeal(o, e.to) });
        const g = await d.carryOpen(o, e.sealed);
        return c({ t: "carried", id: e.id, pubkey: g });
      } catch (d) {
        const g = d.code;
        return a(typeof g == "string" && g.startsWith("carry-") ? g.slice(6) : void 0);
      }
    }
    const f = () => c({ t: "refused", id: e.id }), Q = (a) => {
      lt({ site: o, why: "It asked BitLogin to sign more often than BitLogin allows a site, so the rest were refused for a while.", fix: "wait" }), c({ t: "refused", id: a, why: "slow" });
    }, L = async (a, d, g) => {
      const N = await a.countSigned(o, g);
      return w !== a ? (f(), !1) : N === "slow" ? (Q(d), !1) : N !== "ok" ? (c({ t: "refused", id: d, why: "unsaved", words: Da }), !1) : !0;
    };
    if (r && Date.now() / 1e3 >= ae && ve(!1), !w || !r)
      return lt(z ? { site: o, why: "BitLogin is locked on this browser, so it signed nothing for this site.", fix: "unlock" } : { site: o, why: "Nobody is signed in to BitLogin on this browser, so it signed nothing for this site.", fix: "sign-in" }), f();
    if (e.t === "driveHashes") {
      const a = Object.hasOwn(It, o) ? It[o] : null;
      if (!T || !a || !Ne.read.take(Date.now())) return f();
      const d = await w.drive.peek().catch(() => null);
      if (!d) return f();
      const g = /* @__PURE__ */ new Set();
      for (const N of d.folders) for (const ee of N.files) ee.servers.includes(a) && g.add(ee.sha256);
      return c({ t: "hashes", id: e.id, hashes: [...g].slice(0, bn) });
    }
    if (B && e.t !== "pass") return c({ t: "refused", id: e.id, words: ea });
    if (e.t === "vrOff")
      return j && (j = !1, Ue.reset(), await w.vrOff().catch(() => {
      }), Fe()), c(H(e.id));
    if (e.t === "allow") {
      const a = le && re && !M ? le : null, d = a ? [] : J.filter((pe) => !F.includes(pe));
      if (!je() || (a ? Sn(a) || !Nt(o, a) : !d.length) || !Ze.take(Date.now())) return f();
      const g = K?.name || ge || (M ? "Guest" : ""), N = An(r);
      Ge && Re.forget(Ge), Ge = Re.issue({ site: o, more: d, ...a ? { app: a } : {} });
      const ee = a ? Tn(a, o) : null;
      return c({
        t: "confirm",
        id: e.id,
        confirm: Ge,
        what: "allow",
        site: o,
        lines: ee ? [...ee.ordinary.map((pe) => ({ group: Ta, words: pe })), ...ee.sensitive.map((pe) => ({ group: Oa, words: pe, sensitive: !0 }))] : d.map((pe) => ({ group: Aa[pe], words: Sa[pe], ...pe === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: g || `${N.slice(0, 12)}…`, short: `${N.slice(0, 12)}…`, ...K?.picture ? { picture: K.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && Re.has(e.confirm)) {
      const a = e.yes && e.answer === "allow" && e.account === 1, d = Re.answer(e.confirm, a);
      if (!d && Re.has(e.confirm)) return f();
      if (!d || !je() || d.site !== o) return c(H(e.id));
      if (d.app)
        return await w.vrAllowApp(d.app).catch(() => !1) && (await we(), Fe()), c(H(e.id));
      try {
        F = await w.vrAllowMore(d.more);
      } catch {
        return c(H(e.id));
      }
      return J = J.filter((g) => !F.includes(g)), Fe(), c(H(e.id));
    }
    if (wa(e))
      return !j || T ? c({ t: "refused", id: e.id, words: pt }) : Ue.handle(e);
    if (e.t === "have") {
      if (e.listings) return c({ t: "receipts", id: e.id, receipts: r ? On(q, e.listings, r, C, Date.now() / 1e3) : [] });
      const a = e.listing ? Ie(e.listing) : null;
      return c(a ? { t: "receipt", id: e.id, receipt: a.event } : { t: "none", id: e.id });
    }
    if (e.t === "backlog") {
      if (!T || !le || !dt(o) || e.request.op === "import" && !Mt(E) || M || r !== e.request.owner || y || !it[e.request.op].take(Date.now())) return f();
      const a = e.id, d = crypto.randomUUID(), g = { what: "backlog", request: e.request, review: d };
      return y = { id: a, ask: g, at: Date.now(), reviewUntil: Math.min(ae * 1e3, Date.now() + me), timer: setTimeout(() => y?.ask === g && n(), me) }, c({ t: "asking", id: a });
    }
    if (e.t === "look") {
      const a = (Je, ot) => c({ t: "refused", id: e.id, ...Je ? { why: Je } : {}, ...ot ? { words: ot } : {} });
      if (!r) return a();
      if (M) return a("guest");
      if (j && !T) return a(void 0, Dn.inVr);
      const g = !!e.model && typeof e.model == "object" && e.model.bytes !== void 0 ? await _n(e.look, e.model, Date.now() / 1e3) : Pn(e.look, e.model);
      if ("why" in g) return a(g.why);
      if (!ce.look.take(Date.now())) return a("slow");
      const N = await P();
      if (N) return oe(e.id, N);
      n();
      const ee = e.id, pe = "event" in g ? { what: "look", event: g.event, ...g.files.length ? { files: g.files } : {} } : { what: "look", event: Rn(g.parts, g.model, Date.now() / 1e3) };
      return y = { id: ee, ask: pe, at: Date.now(), timer: setTimeout(() => A(ee), me) }, c({ t: "asking", id: ee });
    }
    if (e.t === "item") {
      const a = (ee) => c({ t: "refused", id: e.id, ...ee ? { why: ee } : {} });
      if (!r) return a();
      if (M) return a("guest");
      if (j && !T) return a();
      const d = await En(e.item, e.model, e.thumb, Date.now() / 1e3);
      if ("why" in d) return a(d.why);
      if (!ce.item.take(Date.now())) return a("slow");
      const g = await P();
      if (g) return oe(e.id, g);
      n();
      const N = e.id;
      return y = { id: N, ask: { what: "item", event: d.event, files: d.files }, at: Date.now(), timer: setTimeout(() => A(N), me) }, c({ t: "asking", id: N });
    }
    if (j && !T && pa(e) && (e.t !== "guests" || ht)) {
      const a = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, d = e.t === "propose" ? ut(e.event, o, Date.now() / 1e3) : null;
      if (!r || e.t === "propose" && !d) return f();
      const g = ce[a];
      return g.take(Date.now()) ? Ue.handle(d ? { t: "propose", id: e.id, event: d } : e) : c({ t: "refused", id: e.id, ...kt(a, g.wait(Date.now())) });
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const a = T && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? T ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((N) => N ? { what: "sign", event: N } : null)(ut(e.event, o, Date.now() / 1e3));
      if (a?.what === "sign" && await xe(a.event)) return f();
      const d = a && await P();
      if (d) return oe(e.id, d);
      if (!a) return f();
      if (!ce[a.what].take(Date.now())) return c({ t: "refused", id: e.id, ...kt(a.what, ce[a.what].wait(Date.now())) });
      n();
      const g = e.id;
      return y = { id: g, ask: a, at: Date.now(), timer: setTimeout(() => A(g), me) }, c({ t: "asking", id: g });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!T || e.t !== "encrypt" && !Ne.read.take(Date.now())) return f();
      const a = e.t === "read" && typeof e.event == "object" && e.event ? e.event : null;
      if (de && a && typeof a.kind == "number" && zn.includes(a.kind)) {
        if (!Ve || !r || !ce.unseal.take(Date.now())) return f();
        const d = await P();
        if (d) return oe(e.id, d);
        n();
        const g = e.id, N = typeof a.created_at == "number" && Number.isInteger(a.created_at) && a.created_at >= 0 ? a.created_at : 0;
        return y = { id: g, ask: { what: "unseal", kind: a.kind, created: N }, sealed: a, at: Date.now(), timer: setTimeout(() => A(g), me) }, c({ t: "asking", id: g });
      }
      try {
        const d = e.t === "read" ? await w.appDecryptEvent(e.event) : e.t === "encrypt" ? await w.appEncrypt(e.peer, e.text, e.scheme) : await w.appDecrypt(e.peer, e.text, e.scheme);
        return c({ t: "text", id: e.id, text: d });
      } catch {
        return f();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (T) return f();
      try {
        if (e.t === "find") return c({ t: "found", id: e.id, d: await w.worldFind(e.slot) });
        if (e.t === "open") return c({ t: "opened", id: e.id, ...await w.worldOpen(e.event) });
        const a = await w.worldSave(e.slot, e.data);
        return a.pubkey !== r ? f() : c({ t: "signed", id: e.id, event: a });
      } catch {
        return f();
      }
    }
    if (e.t === "follow") {
      if (T || !F.includes("follows")) return f();
      if (de && !ue) {
        if (!ce.follow.take(Date.now())) return f();
        const a = await P();
        if (a) return oe(e.id, a);
        n();
        const d = e.id;
        return y = { id: d, ask: { what: "follow", ...e.add ? { add: e.add } : { remove: e.remove } }, list: e.list, at: Date.now(), timer: setTimeout(() => A(d), me) }, c({ t: "asking", id: d });
      }
      try {
        const a = await w.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return a.pubkey !== r ? f() : c({ t: "signed", id: e.id, event: a });
      } catch {
        return f();
      }
    }
    if (e.t === "bagAdd") {
      if (T || !(M || F.includes("items"))) return f();
      const a = (g) => c({ t: "refused", id: e.id, why: g }), d = Nn(await ma(o)).find((g) => g.item === e.item);
      if (!d) return a("item");
      try {
        const g = await w.worldBagAdd(e.item, e.bag, d.relays);
        return "why" in g ? a(g.why) : g.event.pubkey !== r ? f() : c({ t: "bagAdded", id: e.id, event: g.event, ...g.had ? { had: !0 } : {} });
      } catch {
        return f();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (T) return f();
      try {
        const a = e.t === "score" ? await w.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await w.worldAchieve(e.world, e.achievement, e.title);
        return a.pubkey !== r ? f() : c({ t: "signed", id: e.id, event: a });
      } catch {
        return f();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (T || !F.includes("messages")) return f();
      try {
        if (e.t === "messagesAuth") {
          if (M) return f();
          const d = await w.messagesAuth(e.relay, e.challenge);
          return d.pubkey !== r || d.kind !== 22242 ? f() : c({ t: "signed", id: e.id, event: d });
        }
        if (e.t === "unwrap") return c({ t: "message", id: e.id, message: await w.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const d = await w.worldReach(e.relays);
          return d.pubkey !== r ? f() : c({ t: "signed", id: e.id, event: d });
        }
        const a = await w.worldSeal(e.to, e.text);
        return a.message.pubkey !== r || a.seals.some((d) => d.pubkey !== r) ? f() : c({ t: "sealed", id: e.id, message: a.message, seals: a.seals });
      } catch {
        return f();
      }
    }
    if (e.t === "own-put" || e.t === "own-list" || e.t === "own-get" || e.t === "own-name" || e.t === "own-remove")
      return r ? he.asked(e) : c({ t: "refused", id: e.id, why: "signed-out" });
    if (e.t === "relayPublish") {
      if (!gt()) return f();
      const a = !We.has(e.event, Date.now());
      if (a && e.event.kind !== In) return c({ t: "relayPublished", id: e.id, ok: !1, why: "not-ours" });
      const d = w;
      try {
        const g = await d.relayPublish(e.event, a);
        return w === d && r ? c({ t: "relayPublished", id: e.id, ...g }) : f();
      } catch {
        return f();
      }
    }
    if (e.t === "agents" || e.t === "agentsAllow" || e.t === "agentsSend" || e.t === "agentsComments") {
      if (!rt()) return f();
      const a = e.id, d = (g) => c({ t: "refused", id: a, why: g });
      try {
        if (e.t === "agentsAllow") {
          const N = e.start === !0;
          if (N && !Mn(o)) return f();
          const ee = w.agentsAllowed(!0, N).catch(() => null);
          if (await Promise.race([ee, new Promise((tn) => setTimeout(() => tn(null), ba))])) return c({ t: "agents-allowed", id: a });
          if (!ce.agents.take(Date.now())) return d("slow");
          const Je = await P();
          return Je ? oe(a, Je) : (n(), y = { id: a, ask: { what: "agents" }, ...N ? { start: !0 } : {}, at: Date.now(), timer: setTimeout(() => A(a), me) }, c({ t: "asking", id: a }), !await ee || y?.id !== a || y.shownAs !== void 0 ? void 0 : (clearTimeout(y.timer), y = null, c({ t: "agents-allowed", id: a })));
        }
        if (e.t === "agentsSend") {
          const N = await w.agentsComment({ to: e.to, comment: e.comment, ...e.points ? { points: e.points } : {}, ...e.build !== void 0 ? { build: e.build } : {} });
          return "refused" in N ? d(N.refused) : c({ t: "agents-sent", id: a, comment: N });
        }
        if (e.t === "agentsComments") {
          const N = await w.agentsComments(e.ids);
          return "refused" in N ? d(N.refused) : c({ t: "agents-comments", id: a, comments: N.comments });
        }
        const g = await w.agentsSessions();
        return "refused" in g ? d(g.refused) : c({ t: "agents", id: a, ...g });
      } catch {
        return f();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (T) return f();
      try {
        if (e.t === "sessionsAuth") {
          const d = await w.sessionsAuth(e.relay, e.challenge);
          return d.pubkey !== r || d.kind !== 22242 ? f() : c({ t: "signed", id: e.id, event: d });
        }
        if (e.t === "sessionsSeal") {
          const d = await w.sessionsSeal(e.to, e.text, e.replyTo);
          return d.message.pubkey !== r || d.seals.some((g) => g.pubkey !== r) ? f() : c({ t: "sessionsSealed", id: e.id, message: d.message, seals: d.seals });
        }
        const a = await w.sessionsOpen(e.event);
        return "refused" in a ? c({ t: "refused", id: e.id, ...a.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : c({ t: "sessionsMessage", id: e.id, message: a.message });
      } catch {
        return f();
      }
    }
    if (e.t === "pass") {
      if (!Ln(T) || e.session === r) return f();
      const a = w;
      try {
        if (!await L(a, e.id, "pass")) return;
        const d = await a.roomPass(e.session);
        if (d.pubkey !== (B ? S : r)) return f();
        c({ t: "signed", id: e.id, event: d, ...B ? { device: B } : {} });
      } catch {
        f();
      }
      return;
    }
    const u = Date.now(), D = T ? Bn(T, e.event, o, u / 1e3) : M ? Wn(e.event, o, u / 1e3) : $n(e.event, o, u / 1e3);
    if (!D)
      return lt({ site: o, why: T ? Fn(T, e.event, o) : "What it asked to sign isn't something BitLogin signs for a site.", fix: "site" }), f();
    if (de && T && D.kind === 5) {
      const a = ut(e.event, o, u / 1e3);
      if (!Ve || !a || await xe(a) || !ce.sign.take(u)) return f();
      const d = await P();
      if (d) return oe(e.id, d);
      n();
      const g = e.id;
      return y = { id: g, ask: { what: "sign", event: a }, at: Date.now(), timer: setTimeout(() => A(g), me) }, c({ t: "asking", id: g });
    }
    if (de && !ue && !T && !M && D.kind === 1) {
      if (await xe(D) || !ce.post.take(u)) return f();
      const a = await P();
      if (a) return oe(e.id, a);
      n();
      const d = e.id;
      return y = { id: d, ask: { what: "post", event: D }, at: Date.now(), timer: setTimeout(() => A(d), me) }, c({ t: "asking", id: d });
    }
    const k = T ? Un(D.kind) : "note", $ = w;
    try {
      if (k === "quiet") {
        if (!Ne.quiet.take(u)) return Q(e.id);
      } else if (!await L($, e.id, k)) return;
      const a = await $.signEvent(D);
      if (a.pubkey !== r) return f();
      c({ t: "signed", id: e.id, event: a });
    } catch {
      f();
    }
  }, Qt = async (i, t, e) => {
    if (t.app && t.app.site !== o || t.site && t.site !== o) throw new Error("for another site");
    if (t.family && t.family !== _e(o)) throw new Error("for another family");
    const f = t.app || t.family ? [] : t.more ?? [], Q = Math.floor(Date.now() / 1e3), L = Q + wt.visitSec;
    let u = t.remember ? f.includes("messages") ? Q + wt.messagesSec : wt.openUntil : L;
    t.deviceGrant && (u = Math.min(u, Number(t.deviceGrant.tags.find((a) => a[0] === "expiration")?.[1]) || 0));
    const D = !!t.app && !re, k = t.remember === !0 || D ? await i.keepSignerGrant({ site: o, until: u, ...e ? { name: e } : {}, ...D ? { asWorld: !0 } : {} }).catch(() => !1) : !1, $ = t.remember === !0 && k;
    if (w !== i) return void await ke();
    K = t.profile ?? null, M = !1, B = t.deviceGrant ?? null, j = t.vr === !0, Pe = t.family ?? null, S = t.devicePubkey ?? null, T = D ? null : t.app?.permissions ?? null, F = f, Ne = Ee(), r = t.pubkey, ge = e ?? null, n(), De(), ae = $ ? u : Math.min(u, L), Z = $, Se = null, R = t.remember === !0 && !$, Fe(), ie(), $ && t.beside && le && await we(!0);
  };
  let Zt = null;
  const Xt = async (i) => {
    const t = Vn(i.data);
    if (!t || !i.source) return;
    const e = (L) => i.source.postMessage(Ut(L), E);
    if (t.t === "hello") {
      if (!o) return;
      await ke();
      try {
        const L = await X.for(t.nonce, i.source), u = !await (Zt ??= ca()), D = !!r && !M || await (await te()).signedOutOf(o, _e(o) || void 0).catch(() => !0);
        if (y?.reviewUntil !== void 0 && Date.now() >= y.reviewUntil && n(), I = { nonce: t.nonce, from: i.source }, se = I, y?.begun && y.shownIn === i.source && y.shownAs !== t.nonce) {
          const k = y;
          v().then(($) => $ === null && y === k && n());
        }
        y && r && !y.begun && Object.assign(y, { shownIn: i.source, ownWindow: i.source?.top === i.source, seenOpen: i.source?.closed === !1, shownAs: t.nonce }), e({ t: "frame", nonce: t.nonce, world: o, recipient: L, begins: !0, ...u ? { visit: !0 } : {}, ...M && r ? { guest: !0 } : {}, ...D ? { full: !0 } : {}, ...j && r ? { vr: !0 } : {}, ...le ? { wants: le } : {}, ...Qe ? { turnedDown: !0 } : {}, ...!le && J.length ? { more: J } : {}, ...!le && r && !T && F.length ? { has: F } : {}, ...Te && !J.length ? { family: !0 } : {}, ...Ae && G() && !he.on() ? { own: !0 } : {}, ...r && y && !y.begun ? { ask: y.ask, pubkey: r, ...bt(s()) ? { payBy: bt(s()) } : {} } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "there") {
      for (const L of [..._]) L(i.source, t.nonce, t.how ?? "shown");
      return;
    }
    if (t.t === "begin") {
      const L = y?.shownAs === t.nonce && t.world === o && !!r && an(s(), i.source, Date.now());
      return L && (y.begun = !0), e({ t: "begun", nonce: t.nonce, ok: L });
    }
    if (t.t === "answer") {
      if (!(!!y?.begun && y.shownIn === i.source && y.shownAs === t.nonce) && (!I || I.nonce !== t.nonce || I.from !== i.source || y?.begun) || t.world !== o) return;
      const u = y;
      if (!u || !r || t.review !== (u.ask.what === "backlog" ? u.ask.review : void 0)) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(u.timer), y = null;
      let D = { t: "refused", id: u.id, ...t.declined ? { why: "declined" } : u.begun ? St(u.ask.what) : sn(u.ask.what, t.ended) };
      if (u.ask.what === "backlog" && t.backlog && u.ask.request.owner === r && Date.now() / 1e3 < ae) {
        const k = Gn(u.ask.request, t.backlog);
        k && (D = { t: "backlog-result", id: u.id, result: k });
      }
      if (u.ask.what === "wallet" && Lt(t.wallet) && (D = { t: "wallet", id: u.id, uri: Lt(t.wallet) }), u.ask.what === "pay" && t.paid?.invoice === u.ask.invoice && (D = { t: "paid", id: u.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), u.ask.what === "tip" && t.tipped?.sats === u.ask.sats && (D = { t: "paid", id: u.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), u.ask.what === "buy" && t.bought) {
        const k = ft(t.bought.receipt, C);
        Bt(k, { buyer: r, listing: u.ask.listing, now: Date.now() / 1e3 }) ? (D = { t: "bought", id: u.id, receipt: k.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, q = et([k.event, ...q.filter(($) => $.id !== k.event.id)], r, C), ie()) : D = { t: "unconfirmed", id: u.id };
      }
      if (u.ask.what === "buy" && t.unconfirmed && (D = { t: "unconfirmed", id: u.id, order: t.unconfirmed.order }), u.ask.what === "guests" && t.listed && Yt(t.listed, { pubkey: r, world: u.ask.world, change: u.ask.change, key: u.ask.key, list: u.ask.list, now: Date.now() / 1e3 }) && (D = { t: "signed", id: u.id, event: t.listed }), u.ask.what === "save" && t.saved && (D = { t: "file-saved", id: u.id, ...t.saved }), u.ask.what === "pick" && t.file && (D = { t: "file", id: u.id, ...t.file }), u.ask.what === "look" && t.event) {
        const k = t.event, $ = u.ask.event;
        qe(k) && k.pubkey === r && k.kind === $.kind && k.content === "" && (u.ask.files ? Wt($.tags, k.tags) : JSON.stringify(k.tags) === JSON.stringify($.tags)) && Hn(k) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: u.id, event: k, ...u.ask.files ? { files: $t(u.ask.files, $.tags, k.tags) } : {} });
      }
      if (u.ask.what === "item" && t.event) {
        const k = t.event, $ = u.ask.event;
        qe(k) && k.pubkey === r && k.kind === 37303 && k.content === "" && Wt($.tags, k.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: u.id, event: k, files: $t(u.ask.files, $.tags, k.tags) });
      }
      if ((u.ask.what === "item" || u.ask.what === "look") && t.failed === "host" && (D = { t: "refused", id: u.id, why: "host" }), u.ask.what === "post" && t.event) {
        const k = t.event, $ = u.ask.event;
        qe(k) && k.pubkey === r && k.kind === $.kind && k.content === $.content && JSON.stringify(k.tags) === JSON.stringify($.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: u.id, event: k }, await h());
      }
      if (u.ask.what === "unseal" && t.confirmed && w)
        try {
          D = { t: "text", id: u.id, text: await w.appDecryptEvent(u.sealed) };
        } catch {
        }
      if (u.ask.what === "follow" && t.confirmed && w)
        try {
          const k = await w.worldFollow(u.list, u.ask.add ? { add: u.ask.add } : { remove: u.ask.remove });
          k.pubkey === r && (D = { t: "signed", id: u.id, event: k }, await h());
        } catch {
        }
      if (u.ask.what === "files") {
        const k = t.confirmed === !0 && await he.again();
        return t.declined && c(D), c(H()), e({ t: "done", nonce: t.nonce, ok: k || !t.confirmed });
      }
      if (u.ask.what === "agents" && t.confirmed && w && await w.agentsAllowed(!0, u.start === !0).catch(() => null) && (D = { t: "agents-allowed", id: u.id }), u.ask.what === "sign" && t.event) {
        const k = t.event, $ = u.ask.event;
        qe(k) && k.pubkey === r && k.kind === $.kind && k.content === $.content && JSON.stringify(k.tags) === JSON.stringify($.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: u.id, event: k });
      }
      return c(D), e({ t: "done", nonce: t.nonce, ok: D.t !== "refused" || !t.backlog && !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed && !t.confirmed });
    }
    if (t.t === "held") {
      if (!se || se.nonce !== t.nonce || se.from !== i.source || t.world !== o || !r) return;
      q = et(t.receipts, r, C), ie();
      return;
    }
    if (t.t === "guestSeal") {
      if (!I || I.nonce !== t.nonce || I.from !== i.source || t.world !== o) return;
      const L = M && r && mt.take(Date.now()) ? await (await te()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: L });
    }
    if (t.t !== "grant") return;
    if (V && V.from === i.source && V.nonce === t.nonce && V.payload === t.sealed.payload) {
      const L = await V.ok;
      return e({ t: "done", nonce: t.nonce, ok: L.ok, ...L.ok && L.forVisit ? { forVisit: !0 } : {} });
    }
    if (!I || I.nonce !== t.nonce || I.from !== i.source || t.world !== o) return;
    I = null;
    const f = (async () => {
      try {
        const L = await te();
        return await Qt(L, await L.acceptHandoff(t.sealed), t.name), { ok: !0, forVisit: R };
      } catch {
        return ve(), { ok: !1, forVisit: !1 };
      }
    })();
    V = { from: i.source, nonce: t.nonce, payload: t.sealed.payload, ok: f };
    const Q = await f;
    e({ t: "done", nonce: t.nonce, ok: Q.ok, ...Q.ok && Q.forVisit ? { forVisit: !0 } : {} }), c(H());
  }, yt = (i) => {
    if (i.source === window.parent) return void zt(i);
    i.origin === E && i.source !== window && Xt(i);
  };
  window.addEventListener("message", yt);
  const en = setInterval(() => void Le(), 36e5);
  return o && (window.parent.postMessage(ct({ t: "ready" }), o), ke().then(() => {
    r && c(H());
  })), {
    embedded: !0,
    stop() {
      clearInterval(en), clearInterval(m), window.removeEventListener("message", yt), ve();
    }
  };
}
export {
  Wa as startEmbeddedSigner
};
