import { d as mt, n as ot, a as gt, p as yt, m as Zt, u as vt, h as kt, b as bt, w as Xt, f as en, c as tn, T as nn } from "./bitlogin-shared-BpSCZKGk.js";
import { V as Ke, a5 as qt, y as St, M as tt, P as At, a6 as an, a7 as sn, a8 as rn, a9 as on, K as Tt, aa as U, w as ln, U as Dt, ab as lt, ac as Ot, b as ct, ad as cn, W as Pt, ae as dn, af as _t, ag as un, ah as fn, ai as Rt, aj as wn, ak as hn, t as pn, al as mn, am as gn, an as Et, a4 as he, ao as yn, ap as vn, Y as kn, _ as bn, aq as Sn, ar as dt, as as An, at as Tn, au as Dn, av as On, aw as Pn, ax as _n, ay as Rn, az as En, aA as Nn, aB as Mn, a0 as In, aC as Nt, A as ut, E as Mt, aD as Xe, aE as It, Z as Ln, aF as Lt, aG as Bn, aH as Wn, aI as Bt, aJ as $n, aK as Fn, aL as q, j as Un, aM as Vn, aN as Gn, aO as Wt, aP as ft, Q as Hn } from "./bitlogin-shared-r4iUVL75.js";
import { c as $t } from "./bitlogin-shared-cW5mGYCT.js";
import { d as Cn, V as et, k as qn, c as xn, S as Ft, F as Kn } from "./bitlogin-shared-nZN8khKE.js";
import { b as Yn, w as jn, t as Jn } from "./bitlogin-shared-BKZCwIQe.js";
import { c as zn, r as Qn, a as xt, V as Zn, b as wt, f as Ee, d as Xn } from "./bitlogin-shared-CJy-03Un.js";
import { p as Ut, S as Vt, a as Gt, g as ea } from "./bitlogin-shared-Be1PCoJj.js";
const Ht = 10 * 6e4, ta = 2e3;
class na {
  at = /* @__PURE__ */ new Map();
  note(E, l) {
    const { t: w, event: i } = E;
    if (!(w !== "signed" && w !== "bagAdded" || typeof i?.id != "string")) {
      this.at.delete(i.id), this.at.set(i.id, l);
      for (const [I, S] of this.at) {
        if (l - S <= Ht && this.at.size <= ta) break;
        this.at.delete(I);
      }
    }
  }
  has(E, l) {
    const w = E?.id, i = typeof w == "string" ? this.at.get(w) : void 0;
    return i !== void 0 && l - i <= Ht;
  }
}
const ht = "Do this on BitLogin's own page.", aa = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), sa = (p) => aa.has(p.t), ia = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), ra = (p) => ia.has(p.t), De = (p) => `${p.toLocaleString("en-US")} ${p === 1 ? "sat" : "sats"}`, Je = (p) => {
  try {
    return new URL(p).host;
  } catch {
    return p;
  }
};
function oa(p) {
  const E = at ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return E ? nt.readWorldFile(E, p) : Promise.resolve(null);
}
function la(p) {
  return at ? xn(p, at, tt(location.origin)) : Promise.resolve(null);
}
const nt = zn(typeof location > "u" ? "" : location.origin);
let Ct = !1, at = null;
function ca() {
  Ct || typeof globalThis.fetch != "function" || (Ct = !0, at = globalThis.fetch.bind(globalThis), globalThis.fetch = nt.wrap(globalThis.fetch.bind(globalThis)), Qn(globalThis));
}
function da(p) {
  ca();
  let E = null, l = null, w = [];
  const i = /* @__PURE__ */ new Map(), I = xt(), S = (n, s = ht) => p.say({ t: "refused", id: n, words: s }), j = () => (p.services?.() ?? []).map((n) => n.endpoint), pe = () => p.lists?.() ?? wt, x = () => pe() ? { site: p.site() } : {}, te = (n) => nt.set(n ? { vr: !0, signedIn: !!p.signer(), mints: E?.state().mints ?? [], servers: w, services: j(), ...x() } : null);
  let Z = null;
  const le = async (n) => (Z && Date.now() - Z.at < 6e4 || (Z = { sats: await n.pay.settings().then((s) => s.limitSats).catch(() => At.default), at: Date.now() }), Z.sats), Oe = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Map();
  let A = 0;
  const ne = "You're signing out of BitLogin, so nothing was paid. Sign in again to pay.", Fe = async (n, s) => {
    const r = A ? null : await Ut();
    if (!r || A) return r?.(), S(n, ne);
    const m = [], D = {}, R = s((v) => (m.push(v), v)), g = R.catch(() => {
    }).then(() => Promise.allSettled(m)).then(() => Promise.allSettled([...Oe])).then(() => {
      ce.delete(D), r();
    });
    return ce.set(D, { over: g, until: Date.now() + Vt + Gt }), R;
  }, ze = async () => {
    const n = A ? null : await Ut(), s = {};
    let r = () => {
    };
    return ce.set(s, { over: new Promise((m) => r = m), until: Date.now() + Vt + Gt }), () => {
      ce.delete(s), r(), n?.();
    };
  }, F = (n, s) => {
    if (s <= 0) return;
    const r = new Promise((m) => setTimeout(m, 0)).then(async () => void await n.vrNotice(s)).catch(() => {
    }).finally(() => Oe.delete(r));
    Oe.add(r);
  }, J = async (n) => {
    const { createEcashWallet: s } = await import("./bitlogin-shared-DKnT57pb.js").then((D) => D.w), r = await n.ecash.load();
    nt.set({ vr: !0, signedIn: !0, mints: r.mints, servers: w, services: j(), ...x() });
    const m = E ?? s(n.ecash);
    return await m.open({ check: !1 }), E = m, m;
  }, Pe = async (n) => {
    if (l) return l;
    const { createFiles: s } = await import("./bitlogin-shared-CXKbSpxm.js").then((m) => m.k);
    w = await n.drive.servers().then((m) => Array.isArray(m) ? m : m?.mine ?? []).catch(() => []), te(!0);
    const r = s(n.drive, { confirmPay: async () => !1 });
    return await r.open(), l = r, r;
  }, Ne = (n) => {
    const s = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: s.mints.map((r) => ({ mint: r, sats: s.tokens.filter((m) => m.mint === r).reduce((m, D) => m + D.proofs.reduce((R, g) => R + g.amount, 0), 0) })) };
  }, Me = async (n, s, r) => {
    const D = await (await J(n)).quote(r), R = await le(n);
    if (St(D.amount, R)) return S(s, `That is over the ${De(R)} a site may ask for at once. Do this on BitLogin's own page.`);
    const g = { what: "pay", id: s, quoted: D, sats: D.amount, fee: D.feeReserve };
    return p.say({ t: "confirm", id: s, confirm: I.issue(g), what: "pay", sats: D.amount, fee: D.feeReserve });
  }, Ue = async (n, s) => {
    await Pe(n);
    const r = { what: "save", id: s.id, name: s.name, type: s.type, bytes: s.bytes, private: s.private };
    return p.say({ t: "confirm", id: s.id, confirm: I.issue(r), what: "save", name: s.name, size: s.bytes.length, private: s.private });
  }, Qe = async (n) => (await (await Pe(n)).open()).folders.flatMap((r) => (r.files ?? []).map((m) => ({ id: m.id, name: m.name, size: m.size, type: m.type, private: !!m.key, folder: r.name }))), _e = async (n, s, r) => {
    const m = p.pubkey?.() ?? null, D = p.services?.() ?? [];
    if (!m || D.length === 0) return S(s);
    const [{ bestReceipt: R, readListing: g, readReceipt: v, receiptGood: T, underFloor: N, LEAST_PRICE_SATS: G }, { createUnlockClient: K, holdToListing: Y, newOrderKey: O }] = await Promise.all([import("./bitlogin-shared-r4iUVL75.js").then((f) => f.eK), import("./bitlogin-shared-iwUFo66Y.js")]);
    te(!0);
    const V = p.site(), H = { pubkey: m, auth: (f) => n.pay.auth(f), open: (f, C) => n.nip44Decrypt(f, C) }, se = D.map((f) => ({ service: f, client: K(f, H) })), fe = Promise.all(se.map(({ client: f }) => f.policy().catch(() => null))), de = () => Date.now() / 1e3;
    let X = !1;
    const me = (f, C, W) => C === V && p.tookReceipt?.(f, r) ? (p.say({ t: "bought", id: s, receipt: f }), !0) : (p.showsElsewhere?.() ?? Zn) && p.holds?.(r) && p.tookReceipt?.(f, r) ? (p.say({ t: "bought", id: s, receipt: f }), !0) : (X = !0, !1), be = (await n.pay.receipts()).receipts.map((f) => ({ receipt: v(f.event, D), via: f.via, title: f.title })).filter((f) => f.receipt?.buyer === m), Re = R(be.filter((f) => f.receipt.listing === r).map((f) => f.receipt), { buyer: m, listing: r, now: de() });
    if (Re) {
      const f = be.find((C) => C.receipt.event.id === Re.event.id);
      if (me(Re.event, f?.via ?? "", f?.title ?? "")) return;
    }
    const ge = await fe, Ve = typeof document < "u" && tt(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((f) => f.trim()).filter(Boolean).slice(0, 3) : [], Be = await n.pay.listing(r, [...Ve, ...ge.flatMap((f) => f?.relays ?? [])]), B = g(Be.event, r, D);
    if (!B) return S(s, Be.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : Be.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (B.shared) return S(s, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (N(B)) return S(s, `This is listed at ${De(B.priceSats)}, under the ${De(G)} that is the least anything in a world is sold for. Nothing was spent.`);
    const Ze = se.findIndex(({ service: f }) => f.pubkey === B.service.pubkey), Se = ge[Ze];
    if (!Se) return S(s, `${Je(B.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (Se.sandbox) return S(s, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const Ae = se[Ze].client, Ge = (await Ae.receipts()).find((f) => f.status === "active" && T(f.receipt, { buyer: m, listing: B.coordinate, now: de() }));
    if (Ge && (await n.pay.keep([{ event: Ge.receipt.event, title: B.title, via: "" }]).catch(() => null), me(Ge.receipt.event, "", B.title)))
      return;
    const _ = await J(n), ie = await n.pay.settings().catch((f) => ({ limitSats: At.default, orders: null, err: f }));
    Z = { sats: ie.limitSats, at: Date.now() };
    const He = (f, C) => St(f, ie.limitSats) ? (S(s, `This costs ${De(f)}. In VR a purchase can be up to ${De(ie.limitSats)}. ${C ? "Anything you paid toward it stays counted: finish it under Purchases on BitLogin's own page" : "Buy it on BitLogin's own page"}, or raise your limit there.`), !0) : !1, it = ie.orders?.some((f) => f.listing === B.coordinate && f.service === B.service.endpoint) ?? !0;
    if (He(B.priceSats, it)) return;
    if (!ie.orders) throw ie.err;
    let re = Yn(ie.orders, B.coordinate, B.service.endpoint), z = null, Ce = { paid: [], open: [] };
    try {
      if (re) {
        const f = re;
        Ce = await jn(f, { ask: (C, W) => _.ended(C, W), notePaid: (C) => n.pay.notePaid(f.order, C) }), z = await Ae.resume(B, f.order, Ce);
      }
      re && !z && (await n.pay.dropOrder(re.order).catch(() => null), re = null), z ??= await Ae.resume(B);
    } catch (f) {
      if (f?.code === "amount") return S(s, f.message);
      if (f?.code !== "withdrawn") throw f;
      return re && await n.pay.dropOrder(re.order).catch(() => null), S(s, `${re?.title || B.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Je(B.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const u = re?.key ?? O();
    try {
      z ??= await Ae.quote(B, u, "");
    } catch (f) {
      if (X) return S(s, "This isn't for sale just now. Nothing was spent.");
      throw f;
    }
    if (He(z.totalSats, !!re || z.legs.some((f) => f.status === "settled"))) return;
    if (Y(z, B, { client: "", ...m ? { buyer: m } : {}, fee: Se.fee }), _.state().mints.length === 0) return S(s, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const oe = z.legs.filter((f) => f.status !== "settled"), ye = /* @__PURE__ */ new Map();
    let Te = 0;
    for (const f of oe) {
      const C = await _.quote(f.invoice, [...ye.values()][0]?.mint);
      if (C.amount !== f.sats) return S(s, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      ye.set(f.hash, C), Te += C.feeReserve;
    }
    const ve = oe.reduce((f, C) => f + C.sats, 0), ke = [...ye.values()][0]?.mint;
    ke && (Te += await _.mintFees(ke, oe.map((f) => f.sats)));
    const qe = ke ? _.free(ke) : 0;
    if (ve > 0 && qe < ve + Te) return S(s, `This needs up to ${De(ve + Te)}, and you hold ${De(qe)}${_.balance() > qe ? ` that ${Je(ke)} can use for it` : ""}. Add sats, then ask again.`);
    const xe = await n.pay.profile(B.seller).catch(() => ({ name: "" })), we = { what: "buy", id: s, listing: B, plan: z, client: Ae, key: u, quotes: ye, ...X ? { held: !0 } : {}, ...re ? { begun: !0, paid: Ce.paid } : {} };
    return p.say({
      t: "confirm",
      id: s,
      confirm: I.issue(we),
      what: "buy",
      title: B.title,
      seller: xe.name,
      sellerKey: B.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: ve,
      total: z.totalSats,
      fee: Te,
      service: Je(B.service.endpoint),
      mint: Je(ke ?? ""),
      lasts: B.termSeconds ?? 0,
      lines: z.legs.map((f) => ({ role: f.role, sats: f.sats, paid: f.status === "settled", ...f.label ? { label: f.label } : {} }))
    });
  }, Ie = (n) => n?.code === "unsaved", Le = (n, s, r) => Fe(s, async (m) => {
    const { answersWithin: D, NEVER_ASKED: R, PAY_WAIT_MS: g } = await import("./bitlogin-shared-iwUFo66Y.js"), v = await J(n), T = m(v.pay(r));
    try {
      const N = await D(T, p.payWaitMs ?? g);
      return F(n, N.paid + N.fee), p.say({ t: "paid", id: s, ...N.preimage ? { preimage: N.preimage } : {} });
    } catch (N) {
      const G = String(N?.code ?? "");
      if (R.includes(G)) throw N;
      return Ie(N) ? (F(n, r.amount), p.say({ t: "paid", id: s })) : (T.then((K) => F(n, K.paid + K.fee), (K) => Ie(K) && F(n, r.amount)), S(s, "Your mint didn't say whether this was paid. Check your wallet in a few minutes before you pay it again."));
    }
  }), b = async (n, s, r) => r.held ? S(s) : Fe(s, (m) => st(n, s, r, m)), st = async (n, s, r, m) => {
    const { completePurchase: D } = await import("./bitlogin-shared-iwUFo66Y.js"), { listing: R, plan: g, client: v } = r, T = p.site(), N = await J(n);
    try {
      await n.pay.keepOrder({ listing: R.coordinate, order: g.order, key: r.key, service: R.service.endpoint, title: R.title, via: T, client: "" });
    } catch {
      return S(s, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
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
          await n.pay.noteTried(g.order, Jn(O, V)).catch(() => {
            throw new Error("This payment couldn't be written down first, so it wasn't made.");
          });
          const H = await m(N.pay(V)).catch((se) => {
            throw Ie(se) && F(n, O.sats), se;
          });
          return K ? F(n, H.paid + H.fee) : G += H.paid + H.fee, H;
        }
      });
      return await n.pay.keep([{ event: Y.receipt.event, title: R.title, via: T }]).catch(() => null), await n.pay.dropOrder(g.order).catch(() => null), F(n, G), p.tookReceipt?.(Y.receipt.event, R.coordinate) ? p.say({ t: "bought", id: s, receipt: Y.receipt.event, ...Y.delivery ? { delivery: Y.delivery } : {} }) : S(s, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (Y) {
      K = !0, F(n, G), n.pay.settings().catch(() => null);
      const O = Y;
      return O?.name === "PartPaidError" && O.cause_?.code === "amount" ? S(s, String(O.cause_.message)) : O?.name === "PartPaidError" && O.cause_?.code === "withdrawn" ? S(s, `${De(O.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : O?.name === "PartPaidError" ? S(s, `${De(O.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : O?.code === "receipt" || O?.code === "delivery" ? S(s, `${O.message} It is kept under Purchases on BitLogin's own page as not finished.`) : O?.code === "unclear" ? S(s, String(O.message).slice(0, 300)) : (!r.begun && g.legs.every((V) => V.status !== "settled") && await n.pay.dropOrder(g.order).catch(() => null), S(s, String(O?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, ae = async (n, s, r) => {
    let m = r;
    if (m.kind === 5) {
      const g = Cn(m.tags);
      if (!g) return S(s, et);
      const v = await n.vrDelete(g, m.content, !0), T = mt(m);
      return p.say({ t: "confirm", id: s, confirm: I.issue({ what: "delete", id: s, ids: g, reason: m.content }), what: "sign", title: T.title, warning: T.warning, words: v.lines });
    }
    let D;
    if (m.kind === 0) {
      const g = await Promise.race([n.profileContent(), new Promise((T) => setTimeout(() => T(null), 5e3))]).catch(() => null);
      if (!g?.answered) return S(s, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${et[0].toLowerCase()}${et.slice(1)}`);
      D = g.content ?? "{}";
      const v = qn(m.content, D);
      if (v === null) return S(s, et);
      m = { ...m, content: v };
    }
    await n.vrProposeCheck(m);
    const R = mt(m, D);
    return p.say({ t: "confirm", id: s, confirm: I.issue({ what: "sign", id: s, event: m }), what: "sign", title: R.title, warning: R.warning, words: R.lines });
  }, Ye = async (n, s) => {
    const r = p.pubkey?.() ?? null, m = p.site(), D = (ge) => S(s.id, ge);
    if (!r || !pe()) return S(s.id);
    te(!0);
    const { world: R, change: g, key: v } = s, T = s.list ?? null, N = on(g);
    let G = null;
    try {
      const ge = await fetch(`${m}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      G = ge.ok ? await ge.json() : null;
    } catch {
      G = null;
    }
    const K = an(G, m, R);
    if (!K) return D("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!K.keepers.includes(r)) return D("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (v === r) return D("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const Y = T ? sn(T, { root: [r] }) : null;
    if (T && (!Y?.ok || Y.subject !== R || Y.scope !== N)) return D("The list this world handed over isn't your list for it. Nothing was changed.");
    const [O, V] = await Promise.all([n.guests.find(R, N).catch(() => ({ event: null, answered: !1 })), n.pay.profile(v).catch(() => ({ name: "" }))]), H = T;
    if (O.event && (!H || O.event.id !== H.id) && (!H || O.event.created_at >= (H.created_at ?? 0))) return D("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const se = rn(Y?.ok ? Y.entries : [], g, v);
    if (!se) return D("That changes nothing: they are already as asked. Nothing was changed.");
    const fe = V.name || "an account with no name", de = K.d, X = N === "user-allow" ? "guest" : "block", me = !T, be = [
      `${fe} (${v.slice(0, 8)}…${v.slice(-4)})`,
      `Your ${X} list for ${de} will name ${se.length} ${se.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...me ? [`No ${X} list for ${de} was found${O.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${fe}.`] : []
    ], Re = { what: "list", id: s.id, world: R, scope: N, after: se, replaces: H ? { id: String(H.id), created_at: Number(H.created_at) } : null, ask: { world: R, change: g, key: v, list: T } };
    return p.say({
      t: "confirm",
      id: s.id,
      confirm: I.issue(Re),
      what: "list",
      title: { allow: `Let ${fe} into ${de}?`, unallow: `Take ${fe} off the list for ${de}?`, block: `Block ${fe} from ${de}?`, unblock: `Unblock ${fe} in ${de}?` }[g],
      words: be,
      ...me ? { starting: !0 } : {}
    });
  };
  return {
    /** Once this frame's payments are over, or have been waited for long enough. None begins meanwhile. */
    async paymentsOver() {
      if (ce.size === 0) return;
      A++;
      let n;
      try {
        const s = [...ce.values()], r = new Promise((m) => n = setTimeout(m, Math.max(0, Math.max(...s.map((D) => D.until)) - Date.now())));
        await Promise.race([Promise.all(s.map((m) => m.over)), r]);
      } finally {
        clearTimeout(n), A--;
      }
    },
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      E = null, l = null, i.clear(), Z = null, te(!1);
    },
    async handle(n) {
      const s = p.signer();
      if (!s) return S(n.id);
      try {
        if (n.t === "walletState") return p.say({ ...Ne(await J(s)), id: n.id });
        if (n.t === "walletReceive") {
          const g = await J(s), v = n.mint ?? g.state().mints[0];
          if (!v || !g.state().mints.includes(v)) return S(n.id, "Add a mint on BitLogin's own page first.");
          const T = await g.fund(v, n.sats);
          return i.set(T.quote, T), p.say({ t: "invoice", id: n.id, invoice: T.invoice, quote: T.quote, sats: T.amount });
        }
        if (n.t === "walletClaim") {
          const g = await J(s), v = i.get(n.quote);
          if (!v) return S(n.id);
          const T = await g.claim(v, void 0, ze);
          return T && i.delete(n.quote), p.say({ ...Ne(g), id: n.id, claimed: T });
        }
        if (n.t === "walletSend" || n.t === "pay") return await Me(s, n.id, n.invoice);
        if (n.t === "buy") return await _e(s, n.id, n.listing);
        if (n.t === "propose") return await ae(s, n.id, n.event);
        if (n.t === "guests") return await Ye(s, n);
        if (n.t === "walletToken") return S(n.id);
        if (n.t === "walletTake") {
          const g = await J(s), { getTokenMetadata: v } = await import("./bitlogin-shared-CVUo5bXN.js"), T = v(n.token);
          if (!g.state().mints.includes(T.mint)) return S(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const N = { what: "take", id: n.id, token: n.token, sats: Number(T.amount), mint: T.mint };
          return p.say({ t: "confirm", id: n.id, confirm: I.issue(N), what: "take", sats: N.sats, mint: N.mint });
        }
        if (n.t === "filesList") return p.say({ t: "files", id: n.id, files: await Qe(s) });
        if (n.t === "file-pick") {
          const g = await Qe(s);
          return p.say({ t: "confirm", id: n.id, confirm: I.issue({ what: "pick", id: n.id, files: g.map((v) => v.id) }), what: "pick", files: g });
        }
        if (n.t === "fileOpen") {
          const v = await (await Pe(s)).get(n.file);
          return p.say({ t: "file", id: n.id, name: v.name, type: v.type, bytes: v.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await Ue(s, n);
        const r = I.answer(n.confirm, n.yes);
        if (!r) return S(n.id, "Nothing was done.");
        if (r.what === "pay")
          return await Le(s, n.id, r.quoted);
        if (r.what === "buy") return await b(s, n.id, r);
        if (r.what === "delete") {
          const g = p.pubkey?.() ?? null, T = (await s.vrDelete(r.ids, r.reason)).event, N = T ? T.tags.filter((G) => G[0] === "e").map((G) => G[1]) : [];
          return !T || !Ke(T) || T.pubkey !== g || T.kind !== 5 || JSON.stringify(N) !== JSON.stringify(r.ids) || T.tags.some((G) => G[0] === "a") ? S(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: T });
        }
        if (r.what === "sign") {
          const g = p.pubkey?.() ?? null, v = await s.signEvent({ kind: r.event.kind, content: r.event.content, tags: r.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Ke(v) && v.pubkey === g && v.kind === r.event.kind && v.content === r.event.content && JSON.stringify(v.tags) === JSON.stringify(r.event.tags) && Math.abs(v.created_at - Date.now() / 1e3) < 600 ? p.say({ t: "signed", id: n.id, event: v }) : S(n.id, "Nothing was done.");
        }
        if (r.what === "list") {
          const g = p.pubkey?.() ?? null, v = await s.guests.sign(r.world, r.scope, r.after, r.replaces);
          return !g || !qt(v, { pubkey: g, ...r.ask, now: Date.now() / 1e3 }) ? S(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: v });
        }
        if (r.what === "pick") {
          if (!n.file || !r.files.includes(n.file)) return S(n.id, "Nothing was done.");
          const g = await (await Pe(s)).get(n.file);
          return p.say({ t: "file", id: n.id, name: g.name, type: g.type, bytes: g.bytes });
        }
        if (r.what === "take") {
          const g = await J(s);
          return await g.receive(r.token), p.say({ ...Ne(g), id: n.id });
        }
        const m = await Pe(s), D = await m.worldFolder(p.site()), R = await m.put(D.id, { name: r.name, type: r.type, bytes: r.bytes }, { private: r.private });
        return p.say({ t: "file-saved", id: n.id, name: R.name, size: R.size, private: !!R.key });
      } catch (r) {
        return S(n.id, String(r?.message || ht).slice(0, 200));
      }
    }
  };
}
function ua(p) {
  let E = null;
  return {
    for(l, w) {
      if (!E || E.nonce !== l || E.from !== w) {
        const i = p(), I = { nonce: l, from: w, key: i };
        E = I, i.catch(() => {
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
const fa = 800, wa = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, ha = { follows: "People", messages: "Messages", items: "Your bag" }, pa = "It may", ma = "Worth a second look", ga = "This browser couldn't save. Free some space, or try again.", ya = { burst: 10, perMs: 6e4, hourly: 60 }, va = 5 * 6e4;
function Pa(p = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const E = location.origin;
  let l = Tt(location.ancestorOrigins?.[0] ?? ""), w = null, i = null, I = null, S = null, j = !1, pe = null, x = null, te = 0, Z = !1, le = !1, Oe = null, ce = !1, A = null, ne = null, Fe = !1, ze = !1, F = [], J = [], Pe = !1, Ne = null;
  const Me = xt();
  let Ue = null;
  const Qe = U(q);
  let _e = !1;
  const Ie = () => ({ quiet: U(Ot.quiet), read: U(Ot.read) });
  let Le = Ie(), b = null;
  const st = { import: U(q), roster: U(q), propose: U(q), export: U(q) }, ae = { look: U(q), sign: U(q), wallet: U(q), pay: U(q), tip: U(q), buy: U(q), guests: U(ya), save: U(q), pick: U(q), post: U(q), follow: U(q), agents: U(q), files: U(q), unseal: U(q), item: U(q) }, Ye = async (o) => !w || await w.sealedInside({ kind: o.kind, tags: o.tags, content: o.content }).catch(() => !0), n = () => {
    if (!b) return;
    clearTimeout(b.timer);
    const { id: o, begun: t, ask: e } = b;
    b = null, l && window.parent.postMessage(lt({ t: "refused", id: o, ...t ? vt(e.what) : {} }), l);
  }, s = () => b && { what: b.ask.what, at: b.at, begun: b.begun === !0, shownIn: b.shownIn ?? null }, r = (o) => {
    if (b?.id === o) {
      if (!Xt(s())) return n();
      D().then((t) => {
        b?.id === o && (bt(t) ? b.timer = setTimeout(() => r(o), 5e3) : n());
      });
    }
  }, m = /* @__PURE__ */ new Set(), D = () => en(() => tn(s()), R), R = () => new Promise((o) => {
    const [t, e] = [b?.shownIn, b?.shownAs];
    if (!t || !e) return o(null);
    const h = (d) => {
      clearTimeout(L), m.delete(Q), o(d);
    }, Q = (d, P, k) => void (d === t && P === e && h(k)), L = setTimeout(() => h(null), nn);
    m.add(Q), t.postMessage(Wt({ t: "there", nonce: e }), E);
  }), g = async () => {
    if (!kt(s())) return null;
    const o = bt(await D());
    return kt(s()) ? o : null;
  };
  let v = null;
  const T = ua(() => X().then((o) => o.beginHandoff()));
  let N = null, G = !1, K = null;
  const Y = tt(E) ? ln(document.documentElement.dataset.unlockService) : null, O = Y ? [...Dt, Y] : Dt;
  let V = [];
  const H = () => {
    Z && i && l && w?.holdReceipts(l, V).catch(() => {
    });
  }, se = async () => {
    V = [], !(!i || !l || !w) && (V = Xe(await w.heldReceipts(l).catch(() => []), i, O));
  }, fe = () => {
    V = [];
  }, de = (o) => i ? Un(V.map((t) => ut(t, O)).filter((t) => !!t), { buyer: i, listing: o, now: Date.now() / 1e3 }) : null, X = async () => {
    if (w) return w;
    const o = await $t(p);
    return w ? (o.destroy(), w) : (o.onSignedOut(() => {
      w === o && (Ve(va), u(W()));
    }), o.carryFiles(async (t) => await we.open() ? la(t) : null), o.onAgentsChanged(() => {
      w === o && f() && u({ t: "agents-changed" });
    }), o.onTakenBack(() => {
      w === o && (Ve(), u(W()));
    }), w = o);
  };
  let me = null;
  const be = () => {
    const o = me;
    me = null, o && o.watchTakenBack(!1).catch(() => {
    });
  }, Re = () => {
    if (document.visibilityState !== "visible" || !w || !i || !Z || _ || !l || I) return be();
    me !== w && (me = w, w.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? Re() : be());
  const ge = () => {
    n(), be(), i = null, pe = null, x = null, te = 0, Z = !1, A = null, V = [], I = null, S = null, j = !1;
  }, Ve = (o) => {
    ge();
    const t = w;
    w = null, T.forget(), o && t ? setTimeout(() => t.destroy(), o) : t?.destroy();
  }, Be = async (o = !1) => {
    const t = w;
    if (!t || !i || !Z || !l) return;
    const e = await t.checkTakenBack(l, o).catch(() => "ok");
    if (!(e === "ok" || w !== t)) {
      if (e === "vr-off")
        return j = !1, $e.reset(), u(W());
      Ve(), u(W());
    }
  };
  let B = null;
  const Ze = U(q), Se = (o = !0, t = !1) => {
    n(), be();
    const e = w, h = l, Q = Ee(l) || void 0;
    return w = null, i = null, pe = null, x = null, te = 0, Z = !1, A = null, F = [], _ = !1, I = null, S = null, j = !1, fe(), e ? o ? (h ? e.forgetSignerGrant(h, Q, t) : Promise.resolve()).catch(() => {
    }).finally(() => (e.destroy(), ve())) : (e.destroy(), Promise.resolve()) : Promise.resolve();
  };
  let Ae = null, We = !1, Ge = !1, _ = !1, ie = null;
  const He = async (o = !1, t = !1) => {
    if (!l) return;
    const e = await (await X()).restoreSignerGrant(l, Ee(l) || void 0, o, We, !t, We && ne ? ne : void 0, t);
    e && (le = e.visitor === !0, Oe = le ? !e.lockOn : null, ce = le && e.noAsk === !0, _ = e.guest === !0, I = e.deviceGrant ?? null, j = e.vr === !0, Ne = e.family ?? e.memberOf ?? null, S = e.devicePubkey ?? null, i = e.pubkey, pe = e.name ?? null, x = e.profile ?? null, te = e.until, Z = !_ && !le, A = e.permissions ?? null, F = A ? [] : e.more ?? [], A && (Le = Ie()), e.check === "overdue" ? await Be() : e.check === "due" && Be(), await se(), Re());
  }, it = async () => {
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
  }, re = async () => {
    !Ge || i || await (await X()).knownVisitor().catch(() => null) || await He(!0, !0);
  }, z = () => Ae ??= (async () => {
    try {
      await it().catch(() => {
      }), await He(), ie = i ? null : await (await X()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), Ce = new na(), u = (o) => {
    Ce.note(o, Date.now()), l && window.parent.postMessage(lt(o), l);
  }, oe = (o, t) => u({ t: "refused", id: o, why: "open", words: t }), ye = async (o = !1) => {
    $e.reset(), o ? ge() : Ve(), _ = !1, le = !1, ce = !1, F = [], Ae = null, await z();
  };
  let Te = null;
  const ve = () => {
    l && Te?.postMessage({ site: l });
  };
  ea().catch(() => null).then((o) => {
    const t = o?.BroadcastChannel ? o.BroadcastChannel(Ft) : typeof BroadcastChannel > "u" ? null : new BroadcastChannel(Ft);
    t && (Te = t, Te.onmessage = (e) => {
      if (!l || !Ae) return;
      const h = e.data;
      if (h?.account === !0) return void $e.paymentsOver().then(() => ye(!0)).then(() => u(W()));
      if (h?.site === l) {
        if (h.folder === !1) return we.shut();
        ye().then(() => u(W()));
      }
    });
  });
  const ke = () => !!i && !I && !A && !!l && Fn(Ee(l)) && (_ || j && Ne === Ee(l)), qe = async () => {
    le && (ce = !0, await w?.noAskSet().catch(() => !1));
  }, xe = () => !A && !I && $n(l), we = Bn({
    worker: () => w,
    who: () => i && !_ && xe() ? i : null,
    say: (o) => u(o),
    tell: () => u(W())
  }), f = () => !!i && !_ && !I && Gn(l), C = () => !!i && !_ && !I && !A && Vn(E) && !tt(E), W = (o) => (i && Date.now() / 1e3 >= te && Se(!1), {
    t: "state",
    ...o ? { id: o } : {},
    unlocked: !!i,
    ...i && A && !_ && ct(l) && Et(E) ? { supportsBacklogImport: !0 } : {},
    ...i ? { pubkey: i, until: te, remembered: Z } : {},
    ...i && Oe !== null ? { stays: Oe } : {},
    ...i && _ ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...i && (x?.name || pe) ? { name: x?.name || pe } : {},
    ...i && x?.picture ? { picture: x.picture } : {},
    ...i && x?.about ? { about: x.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...i && !_ && x?.banner ? { banner: x.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...i && A ? { permissions: A } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...i && !A && (F.length || we.on()) ? { more: [...F, ...we.on() ? [Bt] : []] } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...A ? {} : { offers: [...Wn, ...xe() ? [Bt] : []] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!i && ie ? { known: ie } : {},
    ...f() ? { agents: !0 } : {},
    ...C() ? { supportsRelayPublish: !0 } : {},
    ...i && I ? { device: !0 } : {},
    ...i && j ? { vr: Xn.filter((t) => (t !== "buy" || Pt(E)) && (t !== "lists" || wt)) } : {},
    ...ke() ? { allowInVr: !0 } : {}
  }), $e = da({
    signer: () => w,
    site: () => l,
    say: u,
    pubkey: () => i,
    services: () => O,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (o) => de(o) !== null,
    tookReceipt: (o, t) => {
      const e = ut(o, O);
      return !i || !e || !Mt(e, { buyer: i, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (V = Xe([e.event, ...V.filter((h) => h.id !== e.event.id)], i, O), H(), !0);
    }
  }), Kt = async (o) => {
    if (b?.ask.what === "files") return;
    const t = await g();
    if (t) return oe(o, t);
    if (!ae.files.take(Date.now())) return u({ t: "refused", id: o, why: "slow" });
    n(), b = { id: o, ask: { what: "files" }, at: Date.now(), timer: setTimeout(() => r(o), he) };
  }, Yt = async (o) => {
    const t = Tt(o.origin);
    if (!t || (l ||= t, t !== l) || o.data?.t === "backlog" && !ct(l)) return;
    const e = cn(o.data);
    if (!e || e.t === "buy" && !Pt(E)) return;
    if (await z(), we.look(), e.t === "state") return u(W(e.id));
    if (e.t === "standing") return u({ t: "standing", id: e.id, open: await g() !== null });
    if (e.t === "lock") {
      await $e.paymentsOver();
      const a = !!i && !_;
      return await Se(!0, a), a && await re().catch(() => {
      }), u(W(e.id));
    }
    if (e.t === "wantFamily")
      return _e = !!e.family && e.family === Ee(l) && dn(e.family), Ge = !!e.guest && _e, e.guest && _e && !i && !ie && await He(!0).catch(() => {
      }), u({ ...W(e.id), familyTaken: _e, ...e.guest ? { guestTaken: _e && _ && !!i } : {} });
    if (e.t === "wantMore")
      return (e.more.length || !e.own) && (J = e.more), e.own && xe() && (Pe = !0, i && !_ && !we.on() && await Kt(e.id)), u(W(e.id));
    if (e.t === "want") {
      const a = _t(l, e.permissions);
      return ne = a ? e.permissions : null, Fe = e.asks === !0, ze = !a, a && !We && (We = !0, A || await ye()), u({ ...W(e.id), taken: a });
    }
    if (e.t === "pairCancel")
      return B?.id, e.id, u(W(e.id));
    if (e.t === "pair")
      return u({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const a = (c) => u({ t: "refused", id: e.id, ...c ? { why: c } : {} });
      if (!l || !(e.t === "carrySeal" ? un : fn).includes(l)) return a("address");
      try {
        const c = await X();
        if (e.t === "carryReady") return u({ t: "carryTo", id: e.id, to: await c.carryReady(l) });
        if (e.t === "carrySeal") return u({ t: "carrySealed", id: e.id, sealed: await c.carrySeal(l, e.to) });
        const y = await c.carryOpen(l, e.sealed);
        return u({ t: "carried", id: e.id, pubkey: y });
      } catch (c) {
        const y = c.code;
        return a(typeof y == "string" && y.startsWith("carry-") ? y.slice(6) : void 0);
      }
    }
    const h = () => u({ t: "refused", id: e.id }), Q = (a) => {
      ot({ site: l, why: "It asked BitLogin to sign more often than BitLogin allows a site, so the rest were refused for a while.", fix: "wait" }), u({ t: "refused", id: a, why: "slow" });
    }, L = async (a, c, y) => {
      const M = await a.countSigned(l, y);
      return w !== a ? (h(), !1) : M === "slow" ? (Q(c), !1) : M !== "ok" ? (u({ t: "refused", id: c, why: "unsaved", words: ga }), !1) : !0;
    };
    if (i && Date.now() / 1e3 >= te && Se(!1), !w || !i)
      return ot(ie ? { site: l, why: "BitLogin is locked on this browser, so it signed nothing for this site.", fix: "unlock" } : { site: l, why: "Nobody is signed in to BitLogin on this browser, so it signed nothing for this site.", fix: "sign-in" }), h();
    if (e.t === "driveHashes") {
      const a = Object.hasOwn(Rt, l) ? Rt[l] : null;
      if (!A || !a || !Le.read.take(Date.now())) return h();
      const c = await w.drive.peek().catch(() => null);
      if (!c) return h();
      const y = /* @__PURE__ */ new Set();
      for (const M of c.folders) for (const ee of M.files) ee.servers.includes(a) && y.add(ee.sha256);
      return u({ t: "hashes", id: e.id, hashes: [...y].slice(0, wn) });
    }
    if (I && e.t !== "pass") return u({ t: "refused", id: e.id, words: Kn });
    if (e.t === "vrOff")
      return j && (j = !1, $e.reset(), await w.vrOff().catch(() => {
      }), ve()), u(W(e.id));
    if (e.t === "allow") {
      const a = ne && We && !_ ? ne : null, c = a ? [] : J.filter((ue) => !F.includes(ue));
      if (!ke() || (a ? hn(a) || !_t(l, a) : !c.length) || !Qe.take(Date.now())) return h();
      const y = x?.name || pe || (_ ? "Guest" : ""), M = pn(i);
      Ue && Me.forget(Ue), Ue = Me.issue({ site: l, more: c, ...a ? { app: a } : {} });
      const ee = a ? mn(a, l) : null;
      return u({
        t: "confirm",
        id: e.id,
        confirm: Ue,
        what: "allow",
        site: l,
        lines: ee ? [...ee.ordinary.map((ue) => ({ group: pa, words: ue })), ...ee.sensitive.map((ue) => ({ group: ma, words: ue, sensitive: !0 }))] : c.map((ue) => ({ group: ha[ue], words: wa[ue], ...ue === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: y || `${M.slice(0, 12)}…`, short: `${M.slice(0, 12)}…`, ...x?.picture ? { picture: x.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && Me.has(e.confirm)) {
      const a = e.yes && e.answer === "allow" && e.account === 1, c = Me.answer(e.confirm, a);
      if (!c && Me.has(e.confirm)) return h();
      if (!c || !ke() || c.site !== l) return u(W(e.id));
      if (c.app)
        return await w.vrAllowApp(c.app).catch(() => !1) && (await ye(), ve()), u(W(e.id));
      try {
        F = await w.vrAllowMore(c.more);
      } catch {
        return u(W(e.id));
      }
      return J = J.filter((y) => !F.includes(y)), ve(), u(W(e.id));
    }
    if (sa(e))
      return !j || A ? u({ t: "refused", id: e.id, words: ht }) : $e.handle(e);
    if (e.t === "have") {
      if (e.listings) return u({ t: "receipts", id: e.id, receipts: i ? gn(V, e.listings, i, O, Date.now() / 1e3) : [] });
      const a = e.listing ? de(e.listing) : null;
      return u(a ? { t: "receipt", id: e.id, receipt: a.event } : { t: "none", id: e.id });
    }
    if (e.t === "backlog") {
      if (!A || !ne || !ct(l) || e.request.op === "import" && !Et(E) || _ || i !== e.request.owner || b || !st[e.request.op].take(Date.now())) return h();
      const a = e.id, c = crypto.randomUUID(), y = { what: "backlog", request: e.request, review: c };
      return b = { id: a, ask: y, at: Date.now(), reviewUntil: Math.min(te * 1e3, Date.now() + he), timer: setTimeout(() => b?.ask === y && n(), he) }, u({ t: "asking", id: a });
    }
    if (e.t === "look") {
      const a = (je, rt) => u({ t: "refused", id: e.id, ...je ? { why: je } : {}, ...rt ? { words: rt } : {} });
      if (!i) return a();
      if (_) return a("guest");
      if (j && !A) return a(void 0, yn.inVr);
      const y = !!e.model && typeof e.model == "object" && e.model.bytes !== void 0 ? await vn(e.look, e.model, Date.now() / 1e3) : kn(e.look, e.model);
      if ("why" in y) return a(y.why);
      if (!ae.look.take(Date.now())) return a("slow");
      const M = await g();
      if (M) return oe(e.id, M);
      n();
      const ee = e.id, ue = "event" in y ? { what: "look", event: y.event, ...y.files.length ? { files: y.files } : {} } : { what: "look", event: bn(y.parts, y.model, Date.now() / 1e3) };
      return b = { id: ee, ask: ue, at: Date.now(), timer: setTimeout(() => r(ee), he) }, u({ t: "asking", id: ee });
    }
    if (e.t === "item") {
      const a = (ee) => u({ t: "refused", id: e.id, ...ee ? { why: ee } : {} });
      if (!i) return a();
      if (_) return a("guest");
      if (j && !A) return a();
      const c = await Sn(e.item, e.model, e.thumb, Date.now() / 1e3);
      if ("why" in c) return a(c.why);
      if (!ae.item.take(Date.now())) return a("slow");
      const y = await g();
      if (y) return oe(e.id, y);
      n();
      const M = e.id;
      return b = { id: M, ask: { what: "item", event: c.event, files: c.files }, at: Date.now(), timer: setTimeout(() => r(M), he) }, u({ t: "asking", id: M });
    }
    if (j && !A && ra(e) && (e.t !== "guests" || wt)) {
      const a = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, c = e.t === "propose" ? dt(e.event, l, Date.now() / 1e3) : null;
      if (!i || e.t === "propose" && !c) return h();
      const y = ae[a];
      return y.take(Date.now()) ? $e.handle(c ? { t: "propose", id: e.id, event: c } : e) : u({ t: "refused", id: e.id, ...gt(a, y.wait(Date.now())) });
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const a = A && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? A ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((M) => M ? { what: "sign", event: M } : null)(dt(e.event, l, Date.now() / 1e3));
      if (a?.what === "sign" && await Ye(a.event)) return h();
      const c = a && await g();
      if (c) return oe(e.id, c);
      if (!a) return h();
      if (!ae[a.what].take(Date.now())) return u({ t: "refused", id: e.id, ...gt(a.what, ae[a.what].wait(Date.now())) });
      n();
      const y = e.id;
      return b = { id: y, ask: a, at: Date.now(), timer: setTimeout(() => r(y), he) }, u({ t: "asking", id: y });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!A || e.t !== "encrypt" && !Le.read.take(Date.now())) return h();
      const a = e.t === "read" && typeof e.event == "object" && e.event ? e.event : null;
      if (le && a && typeof a.kind == "number" && Hn.includes(a.kind)) {
        if (!Fe || !i || !ae.unseal.take(Date.now())) return h();
        const c = await g();
        if (c) return oe(e.id, c);
        n();
        const y = e.id, M = typeof a.created_at == "number" && Number.isInteger(a.created_at) && a.created_at >= 0 ? a.created_at : 0;
        return b = { id: y, ask: { what: "unseal", kind: a.kind, created: M }, sealed: a, at: Date.now(), timer: setTimeout(() => r(y), he) }, u({ t: "asking", id: y });
      }
      try {
        const c = e.t === "read" ? await w.appDecryptEvent(e.event) : e.t === "encrypt" ? await w.appEncrypt(e.peer, e.text, e.scheme) : await w.appDecrypt(e.peer, e.text, e.scheme);
        return u({ t: "text", id: e.id, text: c });
      } catch {
        return h();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (A) return h();
      try {
        if (e.t === "find") return u({ t: "found", id: e.id, d: await w.worldFind(e.slot) });
        if (e.t === "open") return u({ t: "opened", id: e.id, ...await w.worldOpen(e.event) });
        const a = await w.worldSave(e.slot, e.data);
        return a.pubkey !== i ? h() : u({ t: "signed", id: e.id, event: a });
      } catch {
        return h();
      }
    }
    if (e.t === "follow") {
      if (A || !F.includes("follows")) return h();
      if (le && !ce) {
        if (!ae.follow.take(Date.now())) return h();
        const a = await g();
        if (a) return oe(e.id, a);
        n();
        const c = e.id;
        return b = { id: c, ask: { what: "follow", ...e.add ? { add: e.add } : { remove: e.remove } }, list: e.list, at: Date.now(), timer: setTimeout(() => r(c), he) }, u({ t: "asking", id: c });
      }
      try {
        const a = await w.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return a.pubkey !== i ? h() : u({ t: "signed", id: e.id, event: a });
      } catch {
        return h();
      }
    }
    if (e.t === "bagAdd") {
      if (A || !(_ || F.includes("items"))) return h();
      const a = (y) => u({ t: "refused", id: e.id, why: y }), c = An(await oa(l)).find((y) => y.item === e.item);
      if (!c) return a("item");
      try {
        const y = await w.worldBagAdd(e.item, e.bag, c.relays);
        return "why" in y ? a(y.why) : y.event.pubkey !== i ? h() : u({ t: "bagAdded", id: e.id, event: y.event, ...y.had ? { had: !0 } : {} });
      } catch {
        return h();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (A) return h();
      try {
        const a = e.t === "score" ? await w.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await w.worldAchieve(e.world, e.achievement, e.title);
        return a.pubkey !== i ? h() : u({ t: "signed", id: e.id, event: a });
      } catch {
        return h();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (A || !F.includes("messages")) return h();
      try {
        if (e.t === "messagesAuth") {
          if (_) return h();
          const c = await w.messagesAuth(e.relay, e.challenge);
          return c.pubkey !== i || c.kind !== 22242 ? h() : u({ t: "signed", id: e.id, event: c });
        }
        if (e.t === "unwrap") return u({ t: "message", id: e.id, message: await w.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const c = await w.worldReach(e.relays);
          return c.pubkey !== i ? h() : u({ t: "signed", id: e.id, event: c });
        }
        const a = await w.worldSeal(e.to, e.text);
        return a.message.pubkey !== i || a.seals.some((c) => c.pubkey !== i) ? h() : u({ t: "sealed", id: e.id, message: a.message, seals: a.seals });
      } catch {
        return h();
      }
    }
    if (e.t === "own-put" || e.t === "own-list" || e.t === "own-get" || e.t === "own-name" || e.t === "own-remove")
      return i ? we.asked(e) : u({ t: "refused", id: e.id, why: "signed-out" });
    if (e.t === "relayPublish") {
      if (!C()) return h();
      const a = !Ce.has(e.event, Date.now());
      if (a && e.event.kind !== Tn) return u({ t: "relayPublished", id: e.id, ok: !1, why: "not-ours" });
      const c = w;
      try {
        const y = await c.relayPublish(e.event, a);
        return w === c && i ? u({ t: "relayPublished", id: e.id, ...y }) : h();
      } catch {
        return h();
      }
    }
    if (e.t === "agents" || e.t === "agentsAllow" || e.t === "agentsSend" || e.t === "agentsComments") {
      if (!f()) return h();
      const a = e.id, c = (y) => u({ t: "refused", id: a, why: y });
      try {
        if (e.t === "agentsAllow") {
          const M = e.start === !0;
          if (M && !Dn(l)) return h();
          const ee = w.agentsAllowed(!0, M).catch(() => null);
          if (await Promise.race([ee, new Promise((Qt) => setTimeout(() => Qt(null), fa))])) return u({ t: "agents-allowed", id: a });
          if (!ae.agents.take(Date.now())) return c("slow");
          const je = await g();
          return je ? oe(a, je) : (n(), b = { id: a, ask: { what: "agents" }, ...M ? { start: !0 } : {}, at: Date.now(), timer: setTimeout(() => r(a), he) }, u({ t: "asking", id: a }), !await ee || b?.id !== a || b.shownAs !== void 0 ? void 0 : (clearTimeout(b.timer), b = null, u({ t: "agents-allowed", id: a })));
        }
        if (e.t === "agentsSend") {
          const M = await w.agentsComment({ to: e.to, comment: e.comment, ...e.points ? { points: e.points } : {}, ...e.build !== void 0 ? { build: e.build } : {} });
          return "refused" in M ? c(M.refused) : u({ t: "agents-sent", id: a, comment: M });
        }
        if (e.t === "agentsComments") {
          const M = await w.agentsComments(e.ids);
          return "refused" in M ? c(M.refused) : u({ t: "agents-comments", id: a, comments: M.comments });
        }
        const y = await w.agentsSessions();
        return "refused" in y ? c(y.refused) : u({ t: "agents", id: a, ...y });
      } catch {
        return h();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (A) return h();
      try {
        if (e.t === "sessionsAuth") {
          const c = await w.sessionsAuth(e.relay, e.challenge);
          return c.pubkey !== i || c.kind !== 22242 ? h() : u({ t: "signed", id: e.id, event: c });
        }
        if (e.t === "sessionsSeal") {
          const c = await w.sessionsSeal(e.to, e.text, e.replyTo);
          return c.message.pubkey !== i || c.seals.some((y) => y.pubkey !== i) ? h() : u({ t: "sessionsSealed", id: e.id, message: c.message, seals: c.seals });
        }
        const a = await w.sessionsOpen(e.event);
        return "refused" in a ? u({ t: "refused", id: e.id, ...a.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : u({ t: "sessionsMessage", id: e.id, message: a.message });
      } catch {
        return h();
      }
    }
    if (e.t === "pass") {
      if (!On(A) || e.session === i) return h();
      const a = w;
      try {
        if (!await L(a, e.id, "pass")) return;
        const c = await a.roomPass(e.session);
        if (c.pubkey !== (I ? S : i)) return h();
        u({ t: "signed", id: e.id, event: c, ...I ? { device: I } : {} });
      } catch {
        h();
      }
      return;
    }
    const d = Date.now(), P = A ? Pn(A, e.event, l, d / 1e3) : _ ? _n(e.event, l, d / 1e3) : Rn(e.event, l, d / 1e3);
    if (!P)
      return ot({ site: l, why: A ? En(A, e.event, l) : "What it asked to sign isn't something BitLogin signs for a site.", fix: "site" }), h();
    if (le && A && P.kind === 5) {
      const a = dt(e.event, l, d / 1e3);
      if (!Fe || !a || await Ye(a) || !ae.sign.take(d)) return h();
      const c = await g();
      if (c) return oe(e.id, c);
      n();
      const y = e.id;
      return b = { id: y, ask: { what: "sign", event: a }, at: Date.now(), timer: setTimeout(() => r(y), he) }, u({ t: "asking", id: y });
    }
    if (le && !ce && !A && !_ && P.kind === 1) {
      if (await Ye(P) || !ae.post.take(d)) return h();
      const a = await g();
      if (a) return oe(e.id, a);
      n();
      const c = e.id;
      return b = { id: c, ask: { what: "post", event: P }, at: Date.now(), timer: setTimeout(() => r(c), he) }, u({ t: "asking", id: c });
    }
    const k = A ? Nn(P.kind) : "note", $ = w;
    try {
      if (k === "quiet") {
        if (!Le.quiet.take(d)) return Q(e.id);
      } else if (!await L($, e.id, k)) return;
      const a = await $.signEvent(P);
      if (a.pubkey !== i) return h();
      u({ t: "signed", id: e.id, event: a });
    } catch {
      h();
    }
  }, jt = async (o, t, e) => {
    if (t.app && t.app.site !== l || t.site && t.site !== l) throw new Error("for another site");
    if (t.family && t.family !== Ee(l)) throw new Error("for another family");
    const h = t.app || t.family ? [] : t.more ?? [], Q = Math.floor(Date.now() / 1e3), L = Q + ft.visitSec;
    let d = t.remember ? h.includes("messages") ? Q + ft.messagesSec : ft.openUntil : L;
    t.deviceGrant && (d = Math.min(d, Number(t.deviceGrant.tags.find((a) => a[0] === "expiration")?.[1]) || 0));
    const P = !!t.app && !We, k = t.remember === !0 || P ? await o.keepSignerGrant({ site: l, until: d, ...e ? { name: e } : {}, ...P ? { asWorld: !0 } : {} }).catch(() => !1) : !1, $ = t.remember === !0 && k;
    if (w !== o) return void await z();
    x = t.profile ?? null, _ = !1, I = t.deviceGrant ?? null, j = t.vr === !0, Ne = t.family ?? null, S = t.devicePubkey ?? null, A = P ? null : t.app?.permissions ?? null, F = h, Le = Ie(), i = t.pubkey, pe = e ?? null, n(), fe(), te = $ ? d : Math.min(d, L), Z = $, Oe = null, G = t.remember === !0 && !$, ve(), H(), $ && t.beside && ne && await ye(!0);
  }, Jt = async (o) => {
    const t = Mn(o.data);
    if (!t || !o.source) return;
    const e = (L) => o.source.postMessage(Wt(L), E);
    if (t.t === "hello") {
      if (!l) return;
      await z();
      try {
        const L = await T.for(t.nonce, o.source), d = !!i && !_ || await (await X()).signedOutOf(l, Ee(l) || void 0).catch(() => !0);
        if (b?.reviewUntil !== void 0 && Date.now() >= b.reviewUntil && n(), v = { nonce: t.nonce, from: o.source }, K = v, b?.begun && b.shownIn === o.source && b.shownAs !== t.nonce) {
          const P = b;
          D().then((k) => k === null && b === P && n());
        }
        b && i && !b.begun && Object.assign(b, { shownIn: o.source, shownAs: t.nonce }), e({ t: "frame", nonce: t.nonce, world: l, recipient: L, begins: !0, ..._ && i ? { guest: !0 } : {}, ...d ? { full: !0 } : {}, ...j && i ? { vr: !0 } : {}, ...ne ? { wants: ne } : {}, ...ze ? { turnedDown: !0 } : {}, ...!ne && J.length ? { more: J } : {}, ...!ne && i && !A && F.length ? { has: F } : {}, ..._e && !J.length ? { family: !0 } : {}, ...Pe && xe() && !we.on() ? { own: !0 } : {}, ...i && b && !b.begun ? { ask: b.ask, pubkey: i, ...yt(s()) ? { payBy: yt(s()) } : {} } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "there") {
      for (const L of [...m]) L(o.source, t.nonce, t.how ?? "shown");
      return;
    }
    if (t.t === "begin") {
      const L = b?.shownAs === t.nonce && t.world === l && !!i && Zt(s(), o.source, Date.now());
      return L && (b.begun = !0), e({ t: "begun", nonce: t.nonce, ok: L });
    }
    if (t.t === "answer") {
      if (!(!!b?.begun && b.shownIn === o.source && b.shownAs === t.nonce) && (!v || v.nonce !== t.nonce || v.from !== o.source || b?.begun) || t.world !== l) return;
      const d = b;
      if (!d || !i || t.review !== (d.ask.what === "backlog" ? d.ask.review : void 0)) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(d.timer), b = null;
      let P = { t: "refused", id: d.id, ...t.declined ? { why: "declined" } : d.begun ? vt(d.ask.what) : {} };
      if (d.ask.what === "backlog" && t.backlog && d.ask.request.owner === i && Date.now() / 1e3 < te) {
        const k = In(d.ask.request, t.backlog);
        k && (P = { t: "backlog-result", id: d.id, result: k });
      }
      if (d.ask.what === "wallet" && Nt(t.wallet) && (P = { t: "wallet", id: d.id, uri: Nt(t.wallet) }), d.ask.what === "pay" && t.paid?.invoice === d.ask.invoice && (P = { t: "paid", id: d.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), d.ask.what === "tip" && t.tipped?.sats === d.ask.sats && (P = { t: "paid", id: d.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), d.ask.what === "buy" && t.bought) {
        const k = ut(t.bought.receipt, O);
        Mt(k, { buyer: i, listing: d.ask.listing, now: Date.now() / 1e3 }) ? (P = { t: "bought", id: d.id, receipt: k.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, V = Xe([k.event, ...V.filter(($) => $.id !== k.event.id)], i, O), H()) : P = { t: "unconfirmed", id: d.id };
      }
      if (d.ask.what === "buy" && t.unconfirmed && (P = { t: "unconfirmed", id: d.id, order: t.unconfirmed.order }), d.ask.what === "guests" && t.listed && qt(t.listed, { pubkey: i, world: d.ask.world, change: d.ask.change, key: d.ask.key, list: d.ask.list, now: Date.now() / 1e3 }) && (P = { t: "signed", id: d.id, event: t.listed }), d.ask.what === "save" && t.saved && (P = { t: "file-saved", id: d.id, ...t.saved }), d.ask.what === "pick" && t.file && (P = { t: "file", id: d.id, ...t.file }), d.ask.what === "look" && t.event) {
        const k = t.event, $ = d.ask.event;
        Ke(k) && k.pubkey === i && k.kind === $.kind && k.content === "" && (d.ask.files ? It($.tags, k.tags) : JSON.stringify(k.tags) === JSON.stringify($.tags)) && Ln(k) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (P = { t: "signed", id: d.id, event: k, ...d.ask.files ? { files: Lt(d.ask.files, $.tags, k.tags) } : {} });
      }
      if (d.ask.what === "item" && t.event) {
        const k = t.event, $ = d.ask.event;
        Ke(k) && k.pubkey === i && k.kind === 37303 && k.content === "" && It($.tags, k.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (P = { t: "signed", id: d.id, event: k, files: Lt(d.ask.files, $.tags, k.tags) });
      }
      if ((d.ask.what === "item" || d.ask.what === "look") && t.failed === "host" && (P = { t: "refused", id: d.id, why: "host" }), d.ask.what === "post" && t.event) {
        const k = t.event, $ = d.ask.event;
        Ke(k) && k.pubkey === i && k.kind === $.kind && k.content === $.content && JSON.stringify(k.tags) === JSON.stringify($.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (P = { t: "signed", id: d.id, event: k }, await qe());
      }
      if (d.ask.what === "unseal" && t.confirmed && w)
        try {
          P = { t: "text", id: d.id, text: await w.appDecryptEvent(d.sealed) };
        } catch {
        }
      if (d.ask.what === "follow" && t.confirmed && w)
        try {
          const k = await w.worldFollow(d.list, d.ask.add ? { add: d.ask.add } : { remove: d.ask.remove });
          k.pubkey === i && (P = { t: "signed", id: d.id, event: k }, await qe());
        } catch {
        }
      if (d.ask.what === "files") {
        const k = t.confirmed === !0 && await we.again();
        return u(W()), e({ t: "done", nonce: t.nonce, ok: k || !t.confirmed });
      }
      if (d.ask.what === "agents" && t.confirmed && w && await w.agentsAllowed(!0, d.start === !0).catch(() => null) && (P = { t: "agents-allowed", id: d.id }), d.ask.what === "sign" && t.event) {
        const k = t.event, $ = d.ask.event;
        Ke(k) && k.pubkey === i && k.kind === $.kind && k.content === $.content && JSON.stringify(k.tags) === JSON.stringify($.tags) && Math.abs(k.created_at - Date.now() / 1e3) < 600 && (P = { t: "signed", id: d.id, event: k });
      }
      return u(P), e({ t: "done", nonce: t.nonce, ok: P.t !== "refused" || !t.backlog && !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed && !t.confirmed });
    }
    if (t.t === "held") {
      if (!K || K.nonce !== t.nonce || K.from !== o.source || t.world !== l || !i) return;
      V = Xe(t.receipts, i, O), H();
      return;
    }
    if (t.t === "guestSeal") {
      if (!v || v.nonce !== t.nonce || v.from !== o.source || t.world !== l) return;
      const L = _ && i && Ze.take(Date.now()) ? await (await X()).sealGuest(t.to).catch(() => null) : null;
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
    e({ t: "done", nonce: t.nonce, ok: Q.ok, ...Q.ok && Q.forVisit ? { forVisit: !0 } : {} }), u(W());
  }, pt = (o) => {
    if (o.source === window.parent) return void Yt(o);
    o.origin === E && o.source !== window && Jt(o);
  };
  window.addEventListener("message", pt);
  const zt = setInterval(() => void Be(), 36e5);
  return l && (window.parent.postMessage(lt({ t: "ready" }), l), z().then(() => {
    i && u(W());
  })), {
    embedded: !0,
    stop() {
      clearInterval(zt), window.removeEventListener("message", pt), Se();
    }
  };
}
export {
  Pa as startEmbeddedSigner
};
