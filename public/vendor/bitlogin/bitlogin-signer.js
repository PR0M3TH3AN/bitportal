import { d as mt, n as ot, a as gt, p as yt, m as Qt, u as vt, h as kt, b as bt, w as Zt, f as Xt, c as en, T as tn } from "./bitlogin-shared-DnLKXiOK.js";
import { V as Ke, a5 as qt, y as St, M as tt, P as At, a6 as nn, a7 as an, a8 as sn, a9 as rn, K as Tt, aa as U, w as on, U as Dt, ab as lt, ac as Ot, b as ct, ad as ln, W as _t, ae as cn, af as Pt, ag as dn, ah as un, ai as Rt, aj as fn, ak as wn, t as hn, al as pn, am as mn, an as Et, a4 as he, ao as gn, ap as yn, Y as vn, _ as kn, aq as bn, ar as dt, as as Sn, at as An, au as Tn, av as Dn, aw as On, ax as _n, ay as Pn, az as Rn, aA as En, a0 as Nn, aB as Nt, A as ut, E as Mt, aC as Xe, aD as It, Z as Mn, aE as Lt, aF as In, aG as Ln, aH as Bt, aI as Bn, aJ as Wn, aK as q, j as $n, aL as Fn, aM as Un, aN as Wt, aO as ft, Q as Vn } from "./bitlogin-shared-B1eUgpPU.js";
import { c as $t } from "./bitlogin-shared-DIQpRH0l.js";
import { d as Gn, V as et, k as Hn, c as Cn, S as Ft, F as qn } from "./bitlogin-shared-DSyrJTj-.js";
import { w as xn, t as Kn } from "./bitlogin-shared-pQBNQno_.js";
import { c as Yn, r as jn, a as xt, V as Jn, b as wt, f as Ee, d as zn } from "./bitlogin-shared-Z8atX_br.js";
import { p as Ut, S as Vt, a as Gt, g as Qn } from "./bitlogin-shared-Be1PCoJj.js";
const Ht = 10 * 6e4, Zn = 2e3;
class Xn {
  at = /* @__PURE__ */ new Map();
  note(E, l) {
    const { t: w, event: s } = E;
    if (!(w !== "signed" && w !== "bagAdded" || typeof s?.id != "string")) {
      this.at.delete(s.id), this.at.set(s.id, l);
      for (const [I, S] of this.at) {
        if (l - S <= Ht && this.at.size <= Zn) break;
        this.at.delete(I);
      }
    }
  }
  has(E, l) {
    const w = E?.id, s = typeof w == "string" ? this.at.get(w) : void 0;
    return s !== void 0 && l - s <= Ht;
  }
}
const ht = "Do this on BitLogin's own page.", ea = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), ta = (p) => ea.has(p.t), na = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), aa = (p) => na.has(p.t), De = (p) => `${p.toLocaleString("en-US")} ${p === 1 ? "sat" : "sats"}`, je = (p) => {
  try {
    return new URL(p).host;
  } catch {
    return p;
  }
};
function ia(p) {
  const E = at ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return E ? nt.readWorldFile(E, p) : Promise.resolve(null);
}
function sa(p) {
  return at ? Cn(p, at, tt(location.origin)) : Promise.resolve(null);
}
const nt = Yn(typeof location > "u" ? "" : location.origin);
let Ct = !1, at = null;
function ra() {
  Ct || typeof globalThis.fetch != "function" || (Ct = !0, at = globalThis.fetch.bind(globalThis), globalThis.fetch = nt.wrap(globalThis.fetch.bind(globalThis)), jn(globalThis));
}
function oa(p) {
  ra();
  let E = null, l = null, w = [];
  const s = /* @__PURE__ */ new Map(), I = xt(), S = (n, i = ht) => p.say({ t: "refused", id: n, words: i }), j = () => (p.services?.() ?? []).map((n) => n.endpoint), pe = () => p.lists?.() ?? wt, x = () => pe() ? { site: p.site() } : {}, ee = (n) => nt.set(n ? { vr: !0, signedIn: !!p.signer(), mints: E?.state().mints ?? [], servers: w, services: j(), ...x() } : null);
  let Z = null;
  const ce = async (n) => (Z && Date.now() - Z.at < 6e4 || (Z = { sats: await n.pay.settings().then((i) => i.limitSats).catch(() => At.default), at: Date.now() }), Z.sats), Oe = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Map();
  let A = 0;
  const ae = "You're signing out of BitLogin, so nothing was paid. Sign in again to pay.", Fe = async (n, i) => {
    const r = A ? null : await Ut();
    if (!r || A) return r?.(), S(n, ae);
    const m = [], D = {}, R = i((v) => (m.push(v), v)), g = R.catch(() => {
    }).then(() => Promise.allSettled(m)).then(() => Promise.allSettled([...Oe])).then(() => {
      de.delete(D), r();
    });
    return de.set(D, { over: g, until: Date.now() + Vt + Gt }), R;
  }, Je = async () => {
    const n = A ? null : await Ut(), i = {};
    let r = () => {
    };
    return de.set(i, { over: new Promise((m) => r = m), until: Date.now() + Vt + Gt }), () => {
      de.delete(i), r(), n?.();
    };
  }, F = (n, i) => {
    if (i <= 0) return;
    const r = new Promise((m) => setTimeout(m, 0)).then(async () => void await n.vrNotice(i)).catch(() => {
    }).finally(() => Oe.delete(r));
    Oe.add(r);
  }, J = async (n) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-5wQdFgds.js").then((D) => D.w), r = await n.ecash.load();
    nt.set({ vr: !0, signedIn: !0, mints: r.mints, servers: w, services: j(), ...x() });
    const m = E ?? i(n.ecash);
    return await m.open({ check: !1 }), E = m, m;
  }, _e = async (n) => {
    if (l) return l;
    const { createFiles: i } = await import("./bitlogin-shared-Cy2rOOxC.js").then((m) => m.j);
    w = await n.drive.servers().then((m) => Array.isArray(m) ? m : m?.mine ?? []).catch(() => []), ee(!0);
    const r = i(n.drive, { confirmPay: async () => !1 });
    return await r.open(), l = r, r;
  }, Ne = (n) => {
    const i = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: i.mints.map((r) => ({ mint: r, sats: i.tokens.filter((m) => m.mint === r).reduce((m, D) => m + D.proofs.reduce((R, g) => R + g.amount, 0), 0) })) };
  }, Me = async (n, i, r) => {
    const D = await (await J(n)).quote(r), R = await ce(n);
    if (St(D.amount, R)) return S(i, `That is over the ${De(R)} a site may ask for at once. Do this on BitLogin's own page.`);
    const g = { what: "pay", id: i, quoted: D, sats: D.amount, fee: D.feeReserve };
    return p.say({ t: "confirm", id: i, confirm: I.issue(g), what: "pay", sats: D.amount, fee: D.feeReserve });
  }, Ue = async (n, i) => {
    await _e(n);
    const r = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return p.say({ t: "confirm", id: i.id, confirm: I.issue(r), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, ze = async (n) => (await (await _e(n)).open()).folders.flatMap((r) => (r.files ?? []).map((m) => ({ id: m.id, name: m.name, size: m.size, type: m.type, private: !!m.key, folder: r.name }))), Pe = async (n, i, r) => {
    const m = p.pubkey?.() ?? null, D = p.services?.() ?? [];
    if (!m || D.length === 0) return S(i);
    const [{ bestReceipt: R, readListing: g, readReceipt: v, receiptGood: T, underFloor: N, LEAST_PRICE_SATS: G }, { createUnlockClient: K, holdToListing: Y, newOrderKey: O }] = await Promise.all([import("./bitlogin-shared-B1eUgpPU.js").then((f) => f.eE), import("./bitlogin-shared-gSnJvHgu.js")]);
    ee(!0);
    const V = p.site(), H = { pubkey: m, auth: (f) => n.pay.auth(f), open: (f, C) => n.nip44Decrypt(f, C) }, se = D.map((f) => ({ service: f, client: K(f, H) })), fe = Promise.all(se.map(({ client: f }) => f.policy().catch(() => null))), ue = () => Date.now() / 1e3;
    let X = !1;
    const me = (f, C, W) => C === V && p.tookReceipt?.(f, r) ? (p.say({ t: "bought", id: i, receipt: f }), !0) : (p.showsElsewhere?.() ?? Jn) && p.holds?.(r) && p.tookReceipt?.(f, r) ? (p.say({ t: "bought", id: i, receipt: f }), !0) : (X = !0, !1), be = (await n.pay.receipts()).receipts.map((f) => ({ receipt: v(f.event, D), via: f.via, title: f.title })).filter((f) => f.receipt?.buyer === m), Re = R(be.filter((f) => f.receipt.listing === r).map((f) => f.receipt), { buyer: m, listing: r, now: ue() });
    if (Re) {
      const f = be.find((C) => C.receipt.event.id === Re.event.id);
      if (me(Re.event, f?.via ?? "", f?.title ?? "")) return;
    }
    const ge = await fe, Ve = typeof document < "u" && tt(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((f) => f.trim()).filter(Boolean).slice(0, 3) : [], Be = await n.pay.listing(r, [...Ve, ...ge.flatMap((f) => f?.relays ?? [])]), B = g(Be.event, r, D);
    if (!B) return S(i, Be.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : Be.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (B.shared) return S(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (N(B)) return S(i, `This is listed at ${De(B.priceSats)}, under the ${De(G)} that is the least anything in a world is sold for. Nothing was spent.`);
    const Qe = se.findIndex(({ service: f }) => f.pubkey === B.service.pubkey), Se = ge[Qe];
    if (!Se) return S(i, `${je(B.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (Se.sandbox) return S(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const Ae = se[Qe].client, Ge = (await Ae.receipts()).find((f) => f.status === "active" && T(f.receipt, { buyer: m, listing: B.coordinate, now: ue() }));
    if (Ge && (await n.pay.keep([{ event: Ge.receipt.event, title: B.title, via: "" }]).catch(() => null), me(Ge.receipt.event, "", B.title)))
      return;
    const P = await J(n), re = await n.pay.settings().catch((f) => ({ limitSats: At.default, orders: null, err: f }));
    Z = { sats: re.limitSats, at: Date.now() };
    const He = (f, C) => St(f, re.limitSats) ? (S(i, `This costs ${De(f)}. In VR a purchase can be up to ${De(re.limitSats)}. ${C ? "Anything you paid toward it stays counted: finish it under Purchases on BitLogin's own page" : "Buy it on BitLogin's own page"}, or raise your limit there.`), !0) : !1, st = re.orders?.some((f) => f.listing === B.coordinate && f.service === B.service.endpoint) ?? !0;
    if (He(B.priceSats, st)) return;
    if (!re.orders) throw re.err;
    let oe = re.orders.find((f) => f.listing === B.coordinate && f.service === B.service.endpoint) ?? null, z = null, Ce = { paid: [], open: [] };
    try {
      if (oe) {
        const f = oe;
        Ce = await xn(f, { ask: (C, W) => P.ended(C, W), notePaid: (C) => n.pay.notePaid(f.order, C) }), z = await Ae.resume(B, f.order, Ce);
      }
      oe && !z && (await n.pay.dropOrder(oe.order).catch(() => null), oe = null), z ??= await Ae.resume(B);
    } catch (f) {
      if (f?.code !== "withdrawn") throw f;
      return oe && await n.pay.dropOrder(oe.order).catch(() => null), S(i, `${oe?.title || B.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${je(B.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const d = oe?.key ?? O();
    try {
      z ??= await Ae.quote(B, d, "");
    } catch (f) {
      if (X) return S(i, "This isn't for sale just now. Nothing was spent.");
      throw f;
    }
    if (He(z.totalSats, !!oe || z.legs.some((f) => f.status === "settled"))) return;
    if (Y(z, B, { client: "", ...m ? { buyer: m } : {}, fee: Se.fee }), P.state().mints.length === 0) return S(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const le = z.legs.filter((f) => f.status !== "settled"), ye = /* @__PURE__ */ new Map();
    let Te = 0;
    for (const f of le) {
      const C = await P.quote(f.invoice, [...ye.values()][0]?.mint);
      if (C.amount !== f.sats) return S(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      ye.set(f.hash, C), Te += C.feeReserve;
    }
    const ve = le.reduce((f, C) => f + C.sats, 0), ke = [...ye.values()][0]?.mint;
    ke && (Te += await P.mintFees(ke, le.map((f) => f.sats)));
    const qe = ke ? P.free(ke) : 0;
    if (ve > 0 && qe < ve + Te) return S(i, `This needs up to ${De(ve + Te)}, and you hold ${De(qe)}${P.balance() > qe ? ` that ${je(ke)} can use for it` : ""}. Add sats, then ask again.`);
    const xe = await n.pay.profile(B.seller).catch(() => ({ name: "" })), we = { what: "buy", id: i, listing: B, plan: z, client: Ae, key: d, quotes: ye, ...X ? { held: !0 } : {}, ...oe ? { begun: !0, paid: Ce.paid } : {} };
    return p.say({
      t: "confirm",
      id: i,
      confirm: I.issue(we),
      what: "buy",
      title: B.title,
      seller: xe.name,
      sellerKey: B.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: ve,
      total: z.totalSats,
      fee: Te,
      service: je(B.service.endpoint),
      mint: je(ke ?? ""),
      lasts: B.termSeconds ?? 0,
      lines: z.legs.map((f) => ({ role: f.role, sats: f.sats, paid: f.status === "settled", ...f.label ? { label: f.label } : {} }))
    });
  }, Ie = (n) => n?.code === "unsaved", Le = (n, i, r) => Fe(i, async (m) => {
    const { answersWithin: D, NEVER_ASKED: R, PAY_WAIT_MS: g } = await import("./bitlogin-shared-gSnJvHgu.js"), v = await J(n), T = m(v.pay(r));
    try {
      const N = await D(T, p.payWaitMs ?? g);
      return F(n, N.paid + N.fee), p.say({ t: "paid", id: i, ...N.preimage ? { preimage: N.preimage } : {} });
    } catch (N) {
      const G = String(N?.code ?? "");
      if (R.includes(G)) throw N;
      return Ie(N) ? (F(n, r.amount), p.say({ t: "paid", id: i })) : (T.then((K) => F(n, K.paid + K.fee), (K) => Ie(K) && F(n, r.amount)), S(i, "Your mint didn't say whether this was paid. Check your wallet in a few minutes before you pay it again."));
    }
  }), b = async (n, i, r) => r.held ? S(i) : Fe(i, (m) => it(n, i, r, m)), it = async (n, i, r, m) => {
    const { completePurchase: D } = await import("./bitlogin-shared-gSnJvHgu.js"), { listing: R, plan: g, client: v } = r, T = p.site(), N = await J(n);
    try {
      await n.pay.keepOrder({ listing: R.coordinate, order: g.order, key: r.key, service: R.service.endpoint, title: R.title, via: T, client: "" });
    } catch {
      return S(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let G = 0, K = !1;
    try {
      const Y = await D({
        ...p.payWaitMs ? { payWaitMs: p.payWaitMs } : {},
        client: v,
        listing: R,
        plan: g,
        paid: r.paid ?? [],
        notePaid: (O) => n.pay.notePaid(g.order, O),
        pay: async (O) => {
          const V = r.quotes.get(O.hash) ?? await N.quote(O.invoice);
          if (V.amount !== O.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          await n.pay.noteTried(g.order, Kn(O, V)).catch(() => {
            throw new Error("This payment couldn't be written down first, so it wasn't made.");
          });
          const H = await m(N.pay(V)).catch((se) => {
            throw Ie(se) && F(n, O.sats), se;
          });
          return K ? F(n, H.paid + H.fee) : G += H.paid + H.fee, H;
        }
      });
      return await n.pay.keep([{ event: Y.receipt.event, title: R.title, via: T }]).catch(() => null), await n.pay.dropOrder(g.order).catch(() => null), F(n, G), p.tookReceipt?.(Y.receipt.event, R.coordinate) ? p.say({ t: "bought", id: i, receipt: Y.receipt.event, ...Y.delivery ? { delivery: Y.delivery } : {} }) : S(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (Y) {
      K = !0, F(n, G), n.pay.settings().catch(() => null);
      const O = Y;
      return O?.name === "PartPaidError" && O.cause_?.code === "withdrawn" ? S(i, `${De(O.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : O?.name === "PartPaidError" ? S(i, `${De(O.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : O?.code === "receipt" || O?.code === "delivery" ? S(i, `${O.message} It is kept under Purchases on BitLogin's own page as not finished.`) : O?.code === "unclear" ? S(i, String(O.message).slice(0, 300)) : (!r.begun && g.legs.every((V) => V.status !== "settled") && await n.pay.dropOrder(g.order).catch(() => null), S(i, String(O?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, ie = async (n, i, r) => {
    let m = r;
    if (m.kind === 5) {
      const g = Gn(m.tags);
      if (!g) return S(i, et);
      const v = await n.vrDelete(g, m.content, !0), T = mt(m);
      return p.say({ t: "confirm", id: i, confirm: I.issue({ what: "delete", id: i, ids: g, reason: m.content }), what: "sign", title: T.title, warning: T.warning, words: v.lines });
    }
    let D;
    if (m.kind === 0) {
      const g = await Promise.race([n.profileContent(), new Promise((T) => setTimeout(() => T(null), 5e3))]).catch(() => null);
      if (!g?.answered) return S(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${et[0].toLowerCase()}${et.slice(1)}`);
      D = g.content ?? "{}";
      const v = Hn(m.content, D);
      if (v === null) return S(i, et);
      m = { ...m, content: v };
    }
    await n.vrProposeCheck(m);
    const R = mt(m, D);
    return p.say({ t: "confirm", id: i, confirm: I.issue({ what: "sign", id: i, event: m }), what: "sign", title: R.title, warning: R.warning, words: R.lines });
  }, Ye = async (n, i) => {
    const r = p.pubkey?.() ?? null, m = p.site(), D = (ge) => S(i.id, ge);
    if (!r || !pe()) return S(i.id);
    ee(!0);
    const { world: R, change: g, key: v } = i, T = i.list ?? null, N = rn(g);
    let G = null;
    try {
      const ge = await fetch(`${m}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      G = ge.ok ? await ge.json() : null;
    } catch {
      G = null;
    }
    const K = nn(G, m, R);
    if (!K) return D("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!K.keepers.includes(r)) return D("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (v === r) return D("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const Y = T ? an(T, { root: [r] }) : null;
    if (T && (!Y?.ok || Y.subject !== R || Y.scope !== N)) return D("The list this world handed over isn't your list for it. Nothing was changed.");
    const [O, V] = await Promise.all([n.guests.find(R, N).catch(() => ({ event: null, answered: !1 })), n.pay.profile(v).catch(() => ({ name: "" }))]), H = T;
    if (O.event && (!H || O.event.id !== H.id) && (!H || O.event.created_at >= (H.created_at ?? 0))) return D("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const se = sn(Y?.ok ? Y.entries : [], g, v);
    if (!se) return D("That changes nothing: they are already as asked. Nothing was changed.");
    const fe = V.name || "an account with no name", ue = K.d, X = N === "user-allow" ? "guest" : "block", me = !T, be = [
      `${fe} (${v.slice(0, 8)}…${v.slice(-4)})`,
      `Your ${X} list for ${ue} will name ${se.length} ${se.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...me ? [`No ${X} list for ${ue} was found${O.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${fe}.`] : []
    ], Re = { what: "list", id: i.id, world: R, scope: N, after: se, replaces: H ? { id: String(H.id), created_at: Number(H.created_at) } : null, ask: { world: R, change: g, key: v, list: T } };
    return p.say({
      t: "confirm",
      id: i.id,
      confirm: I.issue(Re),
      what: "list",
      title: { allow: `Let ${fe} into ${ue}?`, unallow: `Take ${fe} off the list for ${ue}?`, block: `Block ${fe} from ${ue}?`, unblock: `Unblock ${fe} in ${ue}?` }[g],
      words: be,
      ...me ? { starting: !0 } : {}
    });
  };
  return {
    /** Once this frame's payments are over, or have been waited for long enough. None begins meanwhile. */
    async paymentsOver() {
      if (de.size === 0) return;
      A++;
      let n;
      try {
        const i = [...de.values()], r = new Promise((m) => n = setTimeout(m, Math.max(0, Math.max(...i.map((D) => D.until)) - Date.now())));
        await Promise.race([Promise.all(i.map((m) => m.over)), r]);
      } finally {
        clearTimeout(n), A--;
      }
    },
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      E = null, l = null, s.clear(), Z = null, ee(!1);
    },
    async handle(n) {
      const i = p.signer();
      if (!i) return S(n.id);
      try {
        if (n.t === "walletState") return p.say({ ...Ne(await J(i)), id: n.id });
        if (n.t === "walletReceive") {
          const g = await J(i), v = n.mint ?? g.state().mints[0];
          if (!v || !g.state().mints.includes(v)) return S(n.id, "Add a mint on BitLogin's own page first.");
          const T = await g.fund(v, n.sats);
          return s.set(T.quote, T), p.say({ t: "invoice", id: n.id, invoice: T.invoice, quote: T.quote, sats: T.amount });
        }
        if (n.t === "walletClaim") {
          const g = await J(i), v = s.get(n.quote);
          if (!v) return S(n.id);
          const T = await g.claim(v, void 0, Je);
          return T && s.delete(n.quote), p.say({ ...Ne(g), id: n.id, claimed: T });
        }
        if (n.t === "walletSend" || n.t === "pay") return await Me(i, n.id, n.invoice);
        if (n.t === "buy") return await Pe(i, n.id, n.listing);
        if (n.t === "propose") return await ie(i, n.id, n.event);
        if (n.t === "guests") return await Ye(i, n);
        if (n.t === "walletToken") return S(n.id);
        if (n.t === "walletTake") {
          const g = await J(i), { getTokenMetadata: v } = await import("./bitlogin-shared-CVUo5bXN.js"), T = v(n.token);
          if (!g.state().mints.includes(T.mint)) return S(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const N = { what: "take", id: n.id, token: n.token, sats: Number(T.amount), mint: T.mint };
          return p.say({ t: "confirm", id: n.id, confirm: I.issue(N), what: "take", sats: N.sats, mint: N.mint });
        }
        if (n.t === "filesList") return p.say({ t: "files", id: n.id, files: await ze(i) });
        if (n.t === "file-pick") {
          const g = await ze(i);
          return p.say({ t: "confirm", id: n.id, confirm: I.issue({ what: "pick", id: n.id, files: g.map((v) => v.id) }), what: "pick", files: g });
        }
        if (n.t === "fileOpen") {
          const v = await (await _e(i)).get(n.file);
          return p.say({ t: "file", id: n.id, name: v.name, type: v.type, bytes: v.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await Ue(i, n);
        const r = I.answer(n.confirm, n.yes);
        if (!r) return S(n.id, "Nothing was done.");
        if (r.what === "pay")
          return await Le(i, n.id, r.quoted);
        if (r.what === "buy") return await b(i, n.id, r);
        if (r.what === "delete") {
          const g = p.pubkey?.() ?? null, T = (await i.vrDelete(r.ids, r.reason)).event, N = T ? T.tags.filter((G) => G[0] === "e").map((G) => G[1]) : [];
          return !T || !Ke(T) || T.pubkey !== g || T.kind !== 5 || JSON.stringify(N) !== JSON.stringify(r.ids) || T.tags.some((G) => G[0] === "a") ? S(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: T });
        }
        if (r.what === "sign") {
          const g = p.pubkey?.() ?? null, v = await i.signEvent({ kind: r.event.kind, content: r.event.content, tags: r.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Ke(v) && v.pubkey === g && v.kind === r.event.kind && v.content === r.event.content && JSON.stringify(v.tags) === JSON.stringify(r.event.tags) && Math.abs(v.created_at - Date.now() / 1e3) < 600 ? p.say({ t: "signed", id: n.id, event: v }) : S(n.id, "Nothing was done.");
        }
        if (r.what === "list") {
          const g = p.pubkey?.() ?? null, v = await i.guests.sign(r.world, r.scope, r.after, r.replaces);
          return !g || !qt(v, { pubkey: g, ...r.ask, now: Date.now() / 1e3 }) ? S(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: v });
        }
        if (r.what === "pick") {
          if (!n.file || !r.files.includes(n.file)) return S(n.id, "Nothing was done.");
          const g = await (await _e(i)).get(n.file);
          return p.say({ t: "file", id: n.id, name: g.name, type: g.type, bytes: g.bytes });
        }
        if (r.what === "take") {
          const g = await J(i);
          return await g.receive(r.token), p.say({ ...Ne(g), id: n.id });
        }
        const m = await _e(i), D = await m.worldFolder(p.site()), R = await m.put(D.id, { name: r.name, type: r.type, bytes: r.bytes }, { private: r.private });
        return p.say({ t: "file-saved", id: n.id, name: R.name, size: R.size, private: !!R.key });
      } catch (r) {
        return S(n.id, String(r?.message || ht).slice(0, 200));
      }
    }
  };
}
function la(p) {
  let E = null;
  return {
    for(l, w) {
      if (!E || E.nonce !== l || E.from !== w) {
        const s = p(), I = { nonce: l, from: w, key: s };
        E = I, s.catch(() => {
          E === I && (E = null);
        });
      }
      return E.key;
    },
    forget() {
      E = null;
    }
  };
}
const ca = 800, da = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, ua = { follows: "People", messages: "Messages", items: "Your bag" }, fa = "It may", wa = "Worth a second look", ha = "This browser couldn't save. Free some space, or try again.", pa = { burst: 10, perMs: 6e4, hourly: 60 }, ma = 5 * 6e4;
function Ta(p = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const E = location.origin;
  let l = Tt(location.ancestorOrigins?.[0] ?? ""), w = null, s = null, I = null, S = null, j = !1, pe = null, x = null, ee = 0, Z = !1, ce = !1, Oe = null, de = !1, A = null, ae = null, Fe = !1, Je = !1, F = [], J = [], _e = !1, Ne = null;
  const Me = xt();
  let Ue = null;
  const ze = U(q);
  let Pe = !1;
  const Ie = () => ({ quiet: U(Ot.quiet), read: U(Ot.read) });
  let Le = Ie(), b = null;
  const it = { import: U(q), roster: U(q), propose: U(q), export: U(q) }, ie = { look: U(q), sign: U(q), wallet: U(q), pay: U(q), tip: U(q), buy: U(q), guests: U(pa), save: U(q), pick: U(q), post: U(q), follow: U(q), agents: U(q), files: U(q), unseal: U(q), item: U(q) }, Ye = async (o) => !w || await w.sealedInside({ kind: o.kind, tags: o.tags, content: o.content }).catch(() => !0), n = () => {
    if (!b) return;
    clearTimeout(b.timer);
    const { id: o, begun: t, ask: e } = b;
    b = null, l && window.parent.postMessage(lt({ t: "refused", id: o, ...t ? vt(e.what) : {} }), l);
  }, i = () => b && { what: b.ask.what, at: b.at, begun: b.begun === !0, shownIn: b.shownIn ?? null }, r = (o) => {
    if (b?.id === o) {
      if (!Zt(i())) return n();
      D().then((t) => {
        b?.id === o && (bt(t) ? b.timer = setTimeout(() => r(o), 5e3) : n());
      });
    }
  }, m = /* @__PURE__ */ new Set(), D = () => Xt(() => en(i()), R), R = () => new Promise((o) => {
    const [t, e] = [b?.shownIn, b?.shownAs];
    if (!t || !e) return o(null);
    const h = (u) => {
      clearTimeout(L), m.delete(Q), o(u);
    }, Q = (u, _, k) => void (u === t && _ === e && h(k)), L = setTimeout(() => h(null), tn);
    m.add(Q), t.postMessage(Wt({ t: "there", nonce: e }), E);
  }), g = async () => {
    if (!kt(i())) return null;
    const o = bt(await D());
    return kt(i()) ? o : null;
  };
  let v = null;
  const T = la(() => X().then((o) => o.beginHandoff()));
  let N = null, G = !1, K = null;
  const Y = tt(E) ? on(document.documentElement.dataset.unlockService) : null, O = Y ? [...Dt, Y] : Dt;
  let V = [];
  const H = () => {
    Z && s && l && w?.holdReceipts(l, V).catch(() => {
    });
  }, se = async () => {
    V = [], !(!s || !l || !w) && (V = Xe(await w.heldReceipts(l).catch(() => []), s, O));
  }, fe = () => {
    V = [];
  }, ue = (o) => s ? $n(V.map((t) => ut(t, O)).filter((t) => !!t), { buyer: s, listing: o, now: Date.now() / 1e3 }) : null, X = async () => {
    if (w) return w;
    const o = await $t(p);
    return w ? (o.destroy(), w) : (o.onSignedOut(() => {
      w === o && (Ve(ma), d(W()));
    }), o.carryFiles(async (t) => await we.open() ? sa(t) : null), o.onAgentsChanged(() => {
      w === o && f() && d({ t: "agents-changed" });
    }), o.onTakenBack(() => {
      w === o && (Ve(), d(W()));
    }), w = o);
  };
  let me = null;
  const be = () => {
    const o = me;
    me = null, o && o.watchTakenBack(!1).catch(() => {
    });
  }, Re = () => {
    if (document.visibilityState !== "visible" || !w || !s || !Z || P || !l || I) return be();
    me !== w && (me = w, w.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? Re() : be());
  const ge = () => {
    n(), be(), s = null, pe = null, x = null, ee = 0, Z = !1, A = null, V = [], I = null, S = null, j = !1;
  }, Ve = (o) => {
    ge();
    const t = w;
    w = null, T.forget(), o && t ? setTimeout(() => t.destroy(), o) : t?.destroy();
  }, Be = async (o = !1) => {
    const t = w;
    if (!t || !s || !Z || !l) return;
    const e = await t.checkTakenBack(l, o).catch(() => "ok");
    if (!(e === "ok" || w !== t)) {
      if (e === "vr-off")
        return j = !1, $e.reset(), d(W());
      Ve(), d(W());
    }
  };
  let B = null;
  const Qe = U(q), Se = (o = !0, t = !1) => {
    n(), be();
    const e = w, h = l, Q = Ee(l) || void 0;
    return w = null, s = null, pe = null, x = null, ee = 0, Z = !1, A = null, F = [], P = !1, I = null, S = null, j = !1, fe(), e ? o ? (h ? e.forgetSignerGrant(h, Q, t) : Promise.resolve()).catch(() => {
    }).finally(() => (e.destroy(), ve())) : (e.destroy(), Promise.resolve()) : Promise.resolve();
  };
  let Ae = null, We = !1, Ge = !1, P = !1, re = null;
  const He = async (o = !1, t = !1) => {
    if (!l) return;
    const e = await (await X()).restoreSignerGrant(l, Ee(l) || void 0, o, We, !t, We && ae ? ae : void 0, t);
    e && (ce = e.visitor === !0, Oe = ce ? !e.lockOn : null, de = ce && e.noAsk === !0, P = e.guest === !0, I = e.deviceGrant ?? null, j = e.vr === !0, Ne = e.family ?? e.memberOf ?? null, S = e.devicePubkey ?? null, s = e.pubkey, pe = e.name ?? null, x = e.profile ?? null, ee = e.until, Z = !P && !ce, A = e.permissions ?? null, F = A ? [] : e.more ?? [], A && (Le = Ie()), e.check === "overdue" ? await Be() : e.check === "due" && Be(), await se(), Re());
  }, st = async () => {
    if (!l) return;
    const o = await X();
    if (!await o.onOwnStorage()) return;
    const t = Ee(l) || void 0;
    let e = null;
    try {
      const h = await o.liftReady(l, t);
      if (!h.to) return;
      e = await $t({ ...p, ownStorage: !1 });
      const Q = await e.liftSeal({ site: l, ...t ? { family: t } : {}, to: h.to, grant: h.grant, familyGrant: h.familyGrant, guest: h.guest });
      if (!Q) return;
      const L = await o.liftOpen({ site: l, ...t ? { family: t } : {}, sealed: Q });
      await e.liftDone({ site: l, ...t ? { family: t } : {}, kept: L.kept, guest: L.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, oe = async () => {
    !Ge || s || await (await X()).knownVisitor().catch(() => null) || await He(!0, !0);
  }, z = () => Ae ??= (async () => {
    try {
      await st().catch(() => {
      }), await He(), re = s ? null : await (await X()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), Ce = new Xn(), d = (o) => {
    Ce.note(o, Date.now()), l && window.parent.postMessage(lt(o), l);
  }, le = (o, t) => d({ t: "refused", id: o, why: "open", words: t }), ye = async (o = !1) => {
    $e.reset(), o ? ge() : Ve(), P = !1, ce = !1, de = !1, F = [], Ae = null, await z();
  };
  let Te = null;
  const ve = () => {
    l && Te?.postMessage({ site: l });
  };
  Qn().catch(() => null).then((o) => {
    const t = o?.BroadcastChannel ? o.BroadcastChannel(Ft) : typeof BroadcastChannel > "u" ? null : new BroadcastChannel(Ft);
    t && (Te = t, Te.onmessage = (e) => {
      if (!l || !Ae) return;
      const h = e.data;
      if (h?.account === !0) return void $e.paymentsOver().then(() => ye(!0)).then(() => d(W()));
      if (h?.site === l) {
        if (h.folder === !1) return we.shut();
        ye().then(() => d(W()));
      }
    });
  });
  const ke = () => !!s && !I && !A && !!l && Wn(Ee(l)) && (P || j && Ne === Ee(l)), qe = async () => {
    ce && (de = !0, await w?.noAskSet().catch(() => !1));
  }, xe = () => !A && !I && Bn(l), we = In({
    worker: () => w,
    who: () => s && !P && xe() ? s : null,
    say: (o) => d(o),
    tell: () => d(W())
  }), f = () => !!s && !P && !I && Un(l), C = () => !!s && !P && !I && !A && Fn(E) && !tt(E), W = (o) => (s && Date.now() / 1e3 >= ee && Se(!1), {
    t: "state",
    ...o ? { id: o } : {},
    unlocked: !!s,
    ...s && A && !P && ct(l) && Et(E) ? { supportsBacklogImport: !0 } : {},
    ...s ? { pubkey: s, until: ee, remembered: Z } : {},
    ...s && Oe !== null ? { stays: Oe } : {},
    ...s && P ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...s && (x?.name || pe) ? { name: x?.name || pe } : {},
    ...s && x?.picture ? { picture: x.picture } : {},
    ...s && x?.about ? { about: x.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...s && !P && x?.banner ? { banner: x.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...s && A ? { permissions: A } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...s && !A && (F.length || we.on()) ? { more: [...F, ...we.on() ? [Bt] : []] } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...A ? {} : { offers: [...Ln, ...xe() ? [Bt] : []] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!s && re ? { known: re } : {},
    ...f() ? { agents: !0 } : {},
    ...C() ? { supportsRelayPublish: !0 } : {},
    ...s && I ? { device: !0 } : {},
    ...s && j ? { vr: zn.filter((t) => (t !== "buy" || _t(E)) && (t !== "lists" || wt)) } : {},
    ...ke() ? { allowInVr: !0 } : {}
  }), $e = oa({
    signer: () => w,
    site: () => l,
    say: d,
    pubkey: () => s,
    services: () => O,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (o) => ue(o) !== null,
    tookReceipt: (o, t) => {
      const e = ut(o, O);
      return !s || !e || !Mt(e, { buyer: s, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (V = Xe([e.event, ...V.filter((h) => h.id !== e.event.id)], s, O), H(), !0);
    }
  }), Kt = async (o) => {
    if (b?.ask.what === "files") return;
    const t = await g();
    if (t) return le(o, t);
    if (!ie.files.take(Date.now())) return d({ t: "refused", id: o, why: "slow" });
    n(), b = { id: o, ask: { what: "files" }, at: Date.now(), timer: setTimeout(() => r(o), he) };
  }, Yt = async (o) => {
    const t = Tt(o.origin);
    if (!t || (l ||= t, t !== l) || o.data?.t === "backlog" && !ct(l)) return;
    const e = ln(o.data);
    if (!e || e.t === "buy" && !_t(E)) return;
    if (await z(), we.look(), e.t === "state") return d(W(e.id));
    if (e.t === "standing") return d({ t: "standing", id: e.id, open: await g() !== null });
    if (e.t === "lock") {
      await $e.paymentsOver();
      const a = !!s && !P;
      return await Se(!0, a), a && await oe().catch(() => {
      }), d(W(e.id));
    }
    if (e.t === "wantFamily")
      return Pe = !!e.family && e.family === Ee(l) && cn(e.family), Ge = !!e.guest && Pe, e.guest && Pe && !s && !re && await He(!0).catch(() => {
      }), d({ ...W(e.id), familyTaken: Pe, ...e.guest ? { guestTaken: Pe && P && !!s } : {} });
    if (e.t === "wantMore")
      return (e.more.length || !e.own) && (J = e.more), e.own && xe() && (_e = !0, s && !P && !we.on() && await Kt(e.id)), d(W(e.id));
    if (e.t === "want") {
      const a = Pt(l, e.permissions);
      return ae = a ? e.permissions : null, Fe = e.asks === !0, Je = !a, a && !We && (We = !0, A || await ye()), d({ ...W(e.id), taken: a });
    }
    if (e.t === "pairCancel")
      return B?.id, e.id, d(W(e.id));
    if (e.t === "pair")
      return d({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const a = (c) => d({ t: "refused", id: e.id, ...c ? { why: c } : {} });
      if (!l || !(e.t === "carrySeal" ? dn : un).includes(l)) return a("address");
      try {
        const c = await X();
        if (e.t === "carryReady") return d({ t: "carryTo", id: e.id, to: await c.carryReady(l) });
        if (e.t === "carrySeal") return d({ t: "carrySealed", id: e.id, sealed: await c.carrySeal(l, e.to) });
        const y = await c.carryOpen(l, e.sealed);
        return d({ t: "carried", id: e.id, pubkey: y });
      } catch (c) {
        const y = c.code;
        return a(typeof y == "string" && y.startsWith("carry-") ? y.slice(6) : void 0);
      }
    }
    const h = () => d({ t: "refused", id: e.id }), Q = (a) => {
      ot({ site: l, why: "It asked BitLogin to sign more often than BitLogin allows a site, so the rest were refused for a while.", fix: "wait" }), d({ t: "refused", id: a, why: "slow" });
    }, L = async (a, c, y) => {
      const M = await a.countSigned(l, y);
      return w !== a ? (h(), !1) : M === "slow" ? (Q(c), !1) : M !== "ok" ? (d({ t: "refused", id: c, why: "unsaved", words: ha }), !1) : !0;
    };
    if (s && Date.now() / 1e3 >= ee && Se(!1), !w || !s)
      return ot(re ? { site: l, why: "BitLogin is locked on this browser, so it signed nothing for this site.", fix: "unlock" } : { site: l, why: "Nobody is signed in to BitLogin on this browser, so it signed nothing for this site.", fix: "sign-in" }), h();
    if (e.t === "driveHashes") {
      const a = Object.hasOwn(Rt, l) ? Rt[l] : null;
      if (!A || !a || !Le.read.take(Date.now())) return h();
      const c = await w.drive.peek().catch(() => null);
      if (!c) return h();
      const y = /* @__PURE__ */ new Set();
      for (const M of c.folders) for (const te of M.files) te.servers.includes(a) && y.add(te.sha256);
      return d({ t: "hashes", id: e.id, hashes: [...y].slice(0, fn) });
    }
    if (I && e.t !== "pass") return d({ t: "refused", id: e.id, words: qn });
    if (e.t === "vrOff")
      return j && (j = !1, $e.reset(), await w.vrOff().catch(() => {
      }), ve()), d(W(e.id));
    if (e.t === "allow") {
      const a = ae && We && !P ? ae : null, c = a ? [] : J.filter((ne) => !F.includes(ne));
      if (!ke() || (a ? wn(a) || !Pt(l, a) : !c.length) || !ze.take(Date.now())) return h();
      const y = x?.name || pe || (P ? "Guest" : ""), M = hn(s);
      Ue && Me.forget(Ue), Ue = Me.issue({ site: l, more: c, ...a ? { app: a } : {} });
      const te = a ? pn(a, l) : null;
      return d({
        t: "confirm",
        id: e.id,
        confirm: Ue,
        what: "allow",
        site: l,
        lines: te ? [...te.ordinary.map((ne) => ({ group: fa, words: ne })), ...te.sensitive.map((ne) => ({ group: wa, words: ne, sensitive: !0 }))] : c.map((ne) => ({ group: ua[ne], words: da[ne], ...ne === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: y || `${M.slice(0, 12)}…`, short: `${M.slice(0, 12)}…`, ...x?.picture ? { picture: x.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && Me.has(e.confirm)) {
      const a = e.yes && e.answer === "allow" && e.account === 1, c = Me.answer(e.confirm, a);
      if (!c && Me.has(e.confirm)) return h();
      if (!c || !ke() || c.site !== l) return d(W(e.id));
      if (c.app)
        return await w.vrAllowApp(c.app).catch(() => !1) && (await ye(), ve()), d(W(e.id));
      try {
        F = await w.vrAllowMore(c.more);
      } catch {
        return d(W(e.id));
      }
      return J = J.filter((y) => !F.includes(y)), ve(), d(W(e.id));
    }
    if (ta(e))
      return !j || A ? d({ t: "refused", id: e.id, words: ht }) : $e.handle(e);
    if (e.t === "have") {
      if (e.listings) return d({ t: "receipts", id: e.id, receipts: s ? mn(V, e.listings, s, O, Date.now() / 1e3) : [] });
      const a = e.listing ? ue(e.listing) : null;
      return d(a ? { t: "receipt", id: e.id, receipt: a.event } : { t: "none", id: e.id });
    }
    if (e.t === "backlog") {
      if (!A || !ae || !ct(l) || e.request.op === "import" && !Et(E) || P || s !== e.request.owner || b || !it[e.request.op].take(Date.now())) return h();
      const a = e.id, c = crypto.randomUUID(), y = { what: "backlog", request: e.request, review: c };
      return b = { id: a, ask: y, at: Date.now(), reviewUntil: Math.min(ee * 1e3, Date.now() + he), timer: setTimeout(() => b?.ask === y && n(), he) }, d({ t: "asking", id: a });
    }
    if (e.t === "look") {
      const a = (rt, Ze) => d({ t: "refused", id: e.id, ...rt ? { why: rt } : {}, ...Ze ? { words: Ze } : {} });
      if (!s) return a();
      if (P) return a("guest");
      if (j && !A) return a(void 0, gn.inVr);
      const y = !!e.model && typeof e.model == "object" && e.model.bytes !== void 0 ? await yn(e.look, e.model, Date.now() / 1e3) : vn(e.look, e.model);
      if ("why" in y) return a(y.why);
      if (!ie.look.take(Date.now())) return a("slow");
      const M = await g();
      if (M) return le(e.id, M);
      n();
      const te = e.id, ne = "event" in y ? { what: "look", event: y.event, ...y.files.length ? { files: y.files } : {} } : { what: "look", event: kn(y.parts, y.model, Date.now() / 1e3) };
      return b = { id: te, ask: ne, at: Date.now(), timer: setTimeout(() => r(te), he) }, d({ t: "asking", id: te });
    }
    if (e.t === "item") {
      const a = (te) => d({ t: "refused", id: e.id, ...te ? { why: te } : {} });
      if (!s) return a();
      if (P) return a("guest");
      if (j && !A) return a();
      const c = await bn(e.item, e.model, e.thumb, Date.now() / 1e3);
      if ("why" in c) return a(c.why);
      if (!ie.item.take(Date.now())) return a("slow");
      const y = await g();
      if (y) return le(e.id, y);
      n();
      const M = e.id;
      return b = { id: M, ask: { what: "item", event: c.event, files: c.files }, at: Date.now(), timer: setTimeout(() => r(M), he) }, d({ t: "asking", id: M });
    }
    if (j && !A && aa(e) && (e.t !== "guests" || wt)) {
      const a = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, c = e.t === "propose" ? dt(e.event, l, Date.now() / 1e3) : null;
      if (!s || e.t === "propose" && !c) return h();
      const y = ie[a];
      return y.take(Date.now()) ? $e.handle(c ? { t: "propose", id: e.id, event: c } : e) : d({ t: "refused", id: e.id, ...gt(a, y.wait(Date.now())) });
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const a = A && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? A ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((M) => M ? { what: "sign", event: M } : null)(dt(e.event, l, Date.now() / 1e3));
      if (a?.what === "sign" && await Ye(a.event)) return h();
      const c = a && await g();
      if (c) return le(e.id, c);
      if (!a) return h();
      if (!ie[a.what].take(Date.now())) return d({ t: "refused", id: e.id, ...gt(a.what, ie[a.what].wait(Date.now())) });
      n();
      const y = e.id;
      return b = { id: y, ask: a, at: Date.now(), timer: setTimeout(() => r(y), he) }, d({ t: "asking", id: y });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!A || e.t !== "encrypt" && !Le.read.take(Date.now())) return h();
      const a = e.t === "read" && typeof e.event == "object" && e.event ? e.event : null;
      if (ce && a && typeof a.kind == "number" && Vn.includes(a.kind)) {
        if (!Fe || !s || !ie.unseal.take(Date.now())) return h();
        const c = await g();
        if (c) return le(e.id, c);
        n();
        const y = e.id, M = typeof a.created_at == "number" && Number.isInteger(a.created_at) && a.created_at >= 0 ? a.created_at : 0;
        return b = { id: y, ask: { what: "unseal", kind: a.kind, created: M }, sealed: a, at: Date.now(), timer: setTimeout(() => r(y), he) }, d({ t: "asking", id: y });
      }
      try {
        const c = e.t === "read" ? await w.appDecryptEvent(e.event) : e.t === "encrypt" ? await w.appEncrypt(e.peer, e.text, e.scheme) : await w.appDecrypt(e.peer, e.text, e.scheme);
        return d({ t: "text", id: e.id, text: c });
      } catch {
        return h();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (A) return h();
      try {
        if (e.t === "find") return d({ t: "found", id: e.id, d: await w.worldFind(e.slot) });
        if (e.t === "open") return d({ t: "opened", id: e.id, ...await w.worldOpen(e.event) });
        const a = await w.worldSave(e.slot, e.data);
        return a.pubkey !== s ? h() : d({ t: "signed", id: e.id, event: a });
      } catch {
        return h();
      }
    }
    if (e.t === "follow") {
      if (A || !F.includes("follows")) return h();
      if (ce && !de) {
        if (!ie.follow.take(Date.now())) return h();
        const a = await g();
        if (a) return le(e.id, a);
        n();
        const c = e.id;
        return b = { id: c, ask: { what: "follow", ...e.add ? { add: e.add } : { remove: e.remove } }, list: e.list, at: Date.now(), timer: setTimeout(() => r(c), he) }, d({ t: "asking", id: c });
      }
      try {
        const a = await w.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return a.pubkey !== s ? h() : d({ t: "signed", id: e.id, event: a });
      } catch {
        return h();
      }
    }
    if (e.t === "bagAdd") {
      if (A || !(P || F.includes("items"))) return h();
      const a = (y) => d({ t: "refused", id: e.id, why: y }), c = Sn(await ia(l)).find((y) => y.item === e.item);
      if (!c) return a("item");
      try {
        const y = await w.worldBagAdd(e.item, e.bag, c.relays);
        return "why" in y ? a(y.why) : y.event.pubkey !== s ? h() : d({ t: "bagAdded", id: e.id, event: y.event, ...y.had ? { had: !0 } : {} });
      } catch {
        return h();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (A) return h();
      try {
        const a = e.t === "score" ? await w.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await w.worldAchieve(e.world, e.achievement, e.title);
        return a.pubkey !== s ? h() : d({ t: "signed", id: e.id, event: a });
      } catch {
        return h();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (A || !F.includes("messages")) return h();
      try {
        if (e.t === "messagesAuth") {
          if (P) return h();
          const c = await w.messagesAuth(e.relay, e.challenge);
          return c.pubkey !== s || c.kind !== 22242 ? h() : d({ t: "signed", id: e.id, event: c });
        }
        if (e.t === "unwrap") return d({ t: "message", id: e.id, message: await w.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const c = await w.worldReach(e.relays);
          return c.pubkey !== s ? h() : d({ t: "signed", id: e.id, event: c });
        }
        const a = await w.worldSeal(e.to, e.text);
        return a.message.pubkey !== s || a.seals.some((c) => c.pubkey !== s) ? h() : d({ t: "sealed", id: e.id, message: a.message, seals: a.seals });
      } catch {
        return h();
      }
    }
    if (e.t === "own-put" || e.t === "own-list" || e.t === "own-get" || e.t === "own-name" || e.t === "own-remove")
      return s ? we.asked(e) : d({ t: "refused", id: e.id, why: "signed-out" });
    if (e.t === "relayPublish") {
      if (!C()) return h();
      const a = !Ce.has(e.event, Date.now());
      if (a && e.event.kind !== An) return d({ t: "relayPublished", id: e.id, ok: !1, why: "not-ours" });
      const c = w;
      try {
        const y = await c.relayPublish(e.event, a);
        return w === c && s ? d({ t: "relayPublished", id: e.id, ...y }) : h();
      } catch {
        return h();
      }
    }
    if (e.t === "agents" || e.t === "agentsAllow" || e.t === "agentsSend" || e.t === "agentsComments") {
      if (!f()) return h();
      const a = e.id, c = (y) => d({ t: "refused", id: a, why: y });
      try {
        if (e.t === "agentsAllow") {
          const M = w.agentsAllowed(!0).catch(() => null);
          if (await Promise.race([M, new Promise((Ze) => setTimeout(() => Ze(null), ca))])) return d({ t: "agents-allowed", id: a });
          if (!ie.agents.take(Date.now())) return c("slow");
          const ne = await g();
          return ne ? le(a, ne) : (n(), b = { id: a, ask: { what: "agents" }, at: Date.now(), timer: setTimeout(() => r(a), he) }, d({ t: "asking", id: a }), !await M || b?.id !== a || b.shownAs !== void 0 ? void 0 : (clearTimeout(b.timer), b = null, d({ t: "agents-allowed", id: a })));
        }
        if (e.t === "agentsSend") {
          const M = await w.agentsComment({ to: e.to, comment: e.comment, ...e.points ? { points: e.points } : {} });
          return "refused" in M ? c(M.refused) : d({ t: "agents-sent", id: a, comment: M });
        }
        if (e.t === "agentsComments") {
          const M = await w.agentsComments(e.ids);
          return "refused" in M ? c(M.refused) : d({ t: "agents-comments", id: a, comments: M.comments });
        }
        const y = await w.agentsSessions();
        return "refused" in y ? c(y.refused) : d({ t: "agents", id: a, ...y });
      } catch {
        return h();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (A) return h();
      try {
        if (e.t === "sessionsAuth") {
          const c = await w.sessionsAuth(e.relay, e.challenge);
          return c.pubkey !== s || c.kind !== 22242 ? h() : d({ t: "signed", id: e.id, event: c });
        }
        if (e.t === "sessionsSeal") {
          const c = await w.sessionsSeal(e.to, e.text, e.replyTo);
          return c.message.pubkey !== s || c.seals.some((y) => y.pubkey !== s) ? h() : d({ t: "sessionsSealed", id: e.id, message: c.message, seals: c.seals });
        }
        const a = await w.sessionsOpen(e.event);
        return "refused" in a ? d({ t: "refused", id: e.id, ...a.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : d({ t: "sessionsMessage", id: e.id, message: a.message });
      } catch {
        return h();
      }
    }
    if (e.t === "pass") {
      if (!Tn(A) || e.session === s) return h();
      const a = w;
      try {
        if (!await L(a, e.id, "pass")) return;
        const c = await a.roomPass(e.session);
        if (c.pubkey !== (I ? S : s)) return h();
        d({ t: "signed", id: e.id, event: c, ...I ? { device: I } : {} });
      } catch {
        h();
      }
      return;
    }
    const u = Date.now(), _ = A ? Dn(A, e.event, l, u / 1e3) : P ? On(e.event, l, u / 1e3) : _n(e.event, l, u / 1e3);
    if (!_)
      return ot({ site: l, why: A ? Pn(A, e.event, l) : "What it asked to sign isn't something BitLogin signs for a site.", fix: "site" }), h();
    if (ce && A && _.kind === 5) {
      const a = dt(e.event, l, u / 1e3);
      if (!Fe || !a || await Ye(a) || !ie.sign.take(u)) return h();
      const c = await g();
      if (c) return le(e.id, c);
      n();
      const y = e.id;
      return b = { id: y, ask: { what: "sign", event: a }, at: Date.now(), timer: setTimeout(() => r(y), he) }, d({ t: "asking", id: y });
    }
    if (ce && !de && !A && !P && _.kind === 1) {
      if (await Ye(_) || !ie.post.take(u)) return h();
      const a = await g();
      if (a) return le(e.id, a);
      n();
      const c = e.id;
      return b = { id: c, ask: { what: "post", event: _ }, at: Date.now(), timer: setTimeout(() => r(c), he) }, d({ t: "asking", id: c });
    }
    const k = A ? Rn(_.kind) : "note", $ = w;
    try {
      if (k === "quiet") {
        if (!Le.quiet.take(u)) return Q(e.id);
      } else if (!await L($, e.id, k)) return;
      const a = await $.signEvent(_);
      if (a.pubkey !== s) return h();
      d({ t: "signed", id: e.id, event: a });
    } catch {
      h();
    }
  }, jt = async (o, t, e) => {
    if (t.app && t.app.site !== l || t.site && t.site !== l) throw new Error("for another site");
    if (t.family && t.family !== Ee(l)) throw new Error("for another family");
    const h = t.app || t.family ? [] : t.more ?? [], Q = Math.floor(Date.now() / 1e3), L = Q + ft.visitSec;
    let u = t.remember ? h.includes("messages") ? Q + ft.messagesSec : ft.openUntil : L;
    t.deviceGrant && (u = Math.min(u, Number(t.deviceGrant.tags.find((a) => a[0] === "expiration")?.[1]) || 0));
    const _ = !!t.app && !We, k = t.remember === !0 || _ ? await o.keepSignerGrant({ site: l, until: u, ...e ? { name: e } : {}, ..._ ? { asWorld: !0 } : {} }).catch(() => !1) : !1, $ = t.remember === !0 && k;
    if (w !== o) return void await z();
    x = t.profile ?? null, P = !1, I = t.deviceGrant ?? null, j = t.vr === !0, Ne = t.family ?? null, S = t.devicePubkey ?? null, A = _ ? null : t.app?.permissions ?? null, F = h, Le = Ie(), s = t.pubkey, pe = e ?? null, n(), fe(), ee = $ ? u : Math.min(u, L), Z = $, Oe = null, G = t.remember === !0 && !$, ve(), H(), $ && t.beside && ae && await ye(!0);
  }, Jt = async (o) => {
    const t = En(o.data);
    if (!t || !o.source) return;
    const e = (L) => o.source.postMessage(Wt(L), E);
    if (t.t === "hello") {
      if (!l) return;
      await z();
      try {
        const L = await T.for(t.nonce, o.source), u = !!s && !P || await (await X()).signedOutOf(l, Ee(l) || void 0).catch(() => !0);
        if (b?.reviewUntil !== void 0 && Date.now() >= b.reviewUntil && n(), v = { nonce: t.nonce, from: o.source }, K = v, b?.begun && b.shownIn === o.source && b.shownAs !== t.nonce) {
          const _ = b;
          D().then((k) => k === null && b === _ && n());
        }
        b && s && !b.begun && Object.assign(b, { shownIn: o.source, shownAs: t.nonce }), e({ t: "frame", nonce: t.nonce, world: l, recipient: L, begins: !0, ...P && s ? { guest: !0 } : {}, ...u ? { full: !0 } : {}, ...j && s ? { vr: !0 } : {}, ...ae ? { wants: ae } : {}, ...Je ? { turnedDown: !0 } : {}, ...!ae && J.length ? { more: J } : {}, ...!ae && s && !A && F.length ? { has: F } : {}, ...Pe && !J.length ? { family: !0 } : {}, ..._e && xe() && !we.on() ? { own: !0 } : {}, ...s && b && !b.begun ? { ask: b.ask, pubkey: s, ...yt(i()) ? { payBy: yt(i()) } : {} } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "there") {
      for (const L of [...m]) L(o.source, t.nonce, t.how ?? "shown");
      return;
    }
    if (t.t === "begin") {
      const L = b?.shownAs === t.nonce && t.world === l && !!s && Qt(i(), o.source, Date.now());
      return L && (b.begun = !0), e({ t: "begun", nonce: t.nonce, ok: L });
    }
    if (t.t === "answer") {
      if (!(!!b?.begun && b.shownIn === o.source && b.shownAs === t.nonce) && (!v || v.nonce !== t.nonce || v.from !== o.source || b?.begun) || t.world !== l) return;
      const u = b;
      if (!u || !s || t.review !== (u.ask.what === "backlog" ? u.ask.review : void 0)) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(u.timer), b = null;
      let _ = { t: "refused", id: u.id, ...t.declined ? { why: "declined" } : u.begun ? vt(u.ask.what) : {} };
      if (u.ask.what === "backlog" && t.backlog && u.ask.request.owner === s && Date.now() / 1e3 < ee) {
        const k = Nn(u.ask.request, t.backlog);
        k && (_ = { t: "backlog-result", id: u.id, result: k });
      }
      if (u.ask.what === "wallet" && Nt(t.wallet) && (_ = { t: "wallet", id: u.id, uri: Nt(t.wallet) }), u.ask.what === "pay" && t.paid?.invoice === u.ask.invoice && (_ = { t: "paid", id: u.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), u.ask.what === "tip" && t.tipped?.sats === u.ask.sats && (_ = { t: "paid", id: u.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), u.ask.what === "buy" && t.bought) {
        const k = ut(t.bought.receipt, O);
        Mt(k, { buyer: s, listing: u.ask.listing, now: Date.now() / 1e3 }) ? (_ = { t: "bought", id: u.id, receipt: k.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, V = Xe([k.event, ...V.filter(($) => $.id !== k.event.id)], s, O), H()) : _ = { t: "unconfirmed", id: u.id };
      }
      if (u.ask.what === "buy" && t.unconfirmed && (_ = { t: "unconfirmed", id: u.id, order: t.unconfirmed.order }), u.ask.what === "guests" && t.listed && qt(t.listed, { pubkey: s, world: u.ask.world, change: u.ask.change, key: u.ask.key, list: u.ask.list, now: Date.now() / 1e3 }) && (_ = { t: "signed", id: u.id, event: t.listed }), u.ask.what === "save" && t.saved && (_ = { t: "file-saved", id: u.id, ...t.saved }), u.ask.what === "pick" && t.file && (_ = { t: "file", id: u.id, ...t.file }), u.ask.what === "look" && t.event) {
        const k = t.event, $ = u.ask.event;
        Ke(k) && k.pubkey === s && k.kind === $.kind && k.content === "" && (u.ask.files ? It($.tags, k.tags) : JSON.stringify(k.tags) === JSON.stringify($.tags)) && Mn(k) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: u.id, event: k, ...u.ask.files ? { files: Lt(u.ask.files, $.tags, k.tags) } : {} });
      }
      if (u.ask.what === "item" && t.event) {
        const k = t.event, $ = u.ask.event;
        Ke(k) && k.pubkey === s && k.kind === 37303 && k.content === "" && It($.tags, k.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: u.id, event: k, files: Lt(u.ask.files, $.tags, k.tags) });
      }
      if ((u.ask.what === "item" || u.ask.what === "look") && t.failed === "host" && (_ = { t: "refused", id: u.id, why: "host" }), u.ask.what === "post" && t.event) {
        const k = t.event, $ = u.ask.event;
        Ke(k) && k.pubkey === s && k.kind === $.kind && k.content === $.content && JSON.stringify(k.tags) === JSON.stringify($.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: u.id, event: k }, await qe());
      }
      if (u.ask.what === "unseal" && t.confirmed && w)
        try {
          _ = { t: "text", id: u.id, text: await w.appDecryptEvent(u.sealed) };
        } catch {
        }
      if (u.ask.what === "follow" && t.confirmed && w)
        try {
          const k = await w.worldFollow(u.list, u.ask.add ? { add: u.ask.add } : { remove: u.ask.remove });
          k.pubkey === s && (_ = { t: "signed", id: u.id, event: k }, await qe());
        } catch {
        }
      if (u.ask.what === "files") {
        const k = t.confirmed === !0 && await we.again();
        return d(W()), e({ t: "done", nonce: t.nonce, ok: k || !t.confirmed });
      }
      if (u.ask.what === "agents" && t.confirmed && w && await w.agentsAllowed(!0).catch(() => null) && (_ = { t: "agents-allowed", id: u.id }), u.ask.what === "sign" && t.event) {
        const k = t.event, $ = u.ask.event;
        Ke(k) && k.pubkey === s && k.kind === $.kind && k.content === $.content && JSON.stringify(k.tags) === JSON.stringify($.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: u.id, event: k });
      }
      return d(_), e({ t: "done", nonce: t.nonce, ok: _.t !== "refused" || !t.backlog && !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed && !t.confirmed });
    }
    if (t.t === "held") {
      if (!K || K.nonce !== t.nonce || K.from !== o.source || t.world !== l || !s) return;
      V = Xe(t.receipts, s, O), H();
      return;
    }
    if (t.t === "guestSeal") {
      if (!v || v.nonce !== t.nonce || v.from !== o.source || t.world !== l) return;
      const L = P && s && Qe.take(Date.now()) ? await (await X()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: L });
    }
    if (t.t !== "grant") return;
    if (N && N.from === o.source && N.nonce === t.nonce && N.payload === t.sealed.payload) {
      const L = await N.ok;
      return e({ t: "done", nonce: t.nonce, ok: L.ok, ...L.ok && L.forVisit ? { forVisit: !0 } : {} });
    }
    if (!v || v.nonce !== t.nonce || v.from !== o.source || t.world !== l) return;
    v = null;
    const h = (async () => {
      try {
        const L = await X();
        return await jt(L, await L.acceptHandoff(t.sealed), t.name), { ok: !0, forVisit: G };
      } catch {
        return Se(), { ok: !1, forVisit: !1 };
      }
    })();
    N = { from: o.source, nonce: t.nonce, payload: t.sealed.payload, ok: h };
    const Q = await h;
    e({ t: "done", nonce: t.nonce, ok: Q.ok, ...Q.ok && Q.forVisit ? { forVisit: !0 } : {} }), d(W());
  }, pt = (o) => {
    if (o.source === window.parent) return void Yt(o);
    o.origin === E && o.source !== window && Jt(o);
  };
  window.addEventListener("message", pt);
  const zt = setInterval(() => void Be(), 36e5);
  return l && (window.parent.postMessage(lt({ t: "ready" }), l), z().then(() => {
    s && d(W());
  })), {
    embedded: !0,
    stop() {
      clearInterval(zt), window.removeEventListener("message", pt), Se();
    }
  };
}
export {
  Ta as startEmbeddedSigner
};
