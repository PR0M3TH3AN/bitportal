import { d as lt, f as Me, n as Xe, m as Lt, u as ct, h as dt, a as ut, w as Bt, b as Gt, c as $t, T as Wt } from "./bitlogin-shared-BzDqIMJF.js";
import { v as $e, b as Ze, i as ft, e as Ut } from "./bitlogin-shared-PoPVOL8o.js";
import { K as Et, o as Vt, z as Pt, Q as Ft, V as qt, W as Ht, P as Ct, X as xt, y as wt, Y as W, m as Yt, U as ht, Z as et, _ as pt, $ as Kt, B as mt, a0 as jt, a1 as gt, a2 as Jt, a3 as zt, a4 as yt, a5 as Qt, a6 as Xt, j as Zt, a7 as en, a8 as tn, J as Ae, a9 as nn, aa as an, C as sn, E as rn, ab as on, ac as tt, ad as ln, ae as cn, af as dn, ag as un, ah as fn, ai as wn, aj as hn, ak as pn, al as vt, n as nt, s as kt, am as qe, an as bt, D as mn, ao as St, ap as gn, aq as yn, ar as vn, as as Y, a as kn, at as At, au as it, M as bn } from "./bitlogin-shared-BFCcnf05.js";
import { c as Tt } from "./bitlogin-shared-D89jh-En.js";
import { d as Sn, V as He, k as An, S as Dt, F as Tn } from "./bitlogin-shared-B_cJ-_vd.js";
import { w as Dn, t as On } from "./bitlogin-shared-fs9gNCGC.js";
import { c as _n, r as Rn, a as Mt, V as Nn, b as at, d as En } from "./bitlogin-shared-o3LCi0Ku.js";
import { p as Ot, S as _t, a as Rt, g as Pn } from "./bitlogin-shared-nnVoJ1vN.js";
const st = "Do this on BitLogin's own page.", Mn = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), In = (w) => Mn.has(w.t), Ln = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Bn = (w) => Ln.has(w.t), Ie = (w) => `${w.toLocaleString("en-US")} ${w === 1 ? "sat" : "sats"}`, Ce = (w) => {
  try {
    return new URL(w).host;
  } catch {
    return w;
  }
};
function Gn(w) {
  const B = It ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return B ? xe.readWorldFile(B, w) : Promise.resolve(null);
}
const xe = _n(typeof location > "u" ? "" : location.origin);
let Nt = !1, It = null;
function $n() {
  Nt || typeof globalThis.fetch != "function" || (Nt = !0, It = globalThis.fetch.bind(globalThis), globalThis.fetch = xe.wrap(globalThis.fetch.bind(globalThis)), Rn(globalThis));
}
function Wn(w) {
  $n();
  let B = null, l = null, g = [];
  const r = /* @__PURE__ */ new Map(), $ = Mt(), T = (n, i = st) => w.say({ t: "refused", id: n, words: i }), K = () => (w.services?.() ?? []).map((n) => n.endpoint), he = () => w.lists?.() ?? at, H = () => he() ? { site: w.site() } : {}, te = (n) => xe.set(n ? { vr: !0, signedIn: !!w.signer(), mints: B?.state().mints ?? [], servers: g, services: K(), ...H() } : null);
  let Z = null;
  const le = async (n) => (Z && Date.now() - Z.at < 6e4 || (Z = { sats: await n.pay.settings().then((i) => i.limitSats).catch(() => Ct.default), at: Date.now() }), Z.sats), ge = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new Map();
  let z = 0;
  const We = "You're signing out of BitLogin, so nothing was paid. Sign in again to pay.", Ue = async (n, i) => {
    const s = z ? null : await Ot();
    if (!s || z) return s?.(), T(n, We);
    const u = [], k = {}, O = i((b) => (u.push(b), b)), p = O.catch(() => {
    }).then(() => Promise.allSettled(u)).then(() => Promise.allSettled([...ge])).then(() => {
      D.delete(k), s();
    });
    return D.set(k, { over: p, until: Date.now() + _t + Rt }), O;
  }, Q = async () => {
    const n = z ? null : await Ot(), i = {};
    let s = () => {
    };
    return D.set(i, { over: new Promise((u) => s = u), until: Date.now() + _t + Rt }), () => {
      D.delete(i), s(), n?.();
    };
  }, X = (n, i) => {
    if (i <= 0) return;
    const s = new Promise((u) => setTimeout(u, 0)).then(async () => void await n.vrNotice(i)).catch(() => {
    }).finally(() => ge.delete(s));
    ge.add(s);
  }, ae = async (n) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-VkIBh5Au.js").then((k) => k.w), s = await n.ecash.load();
    xe.set({ vr: !0, signedIn: !0, mints: s.mints, servers: g, services: K(), ...H() });
    const u = B ?? i(n.ecash);
    return await u.open({ check: !1 }), B = u, u;
  }, ce = async (n) => {
    if (l) return l;
    const { createFiles: i } = await import("./bitlogin-shared-5NQMUnQl.js").then((u) => u.f);
    g = await n.drive.servers().then((u) => Array.isArray(u) ? u : u?.mine ?? []).catch(() => []), te(!0);
    const s = i(n.drive, { confirmPay: async () => !1 });
    return await s.open(), l = s, s;
  }, Te = (n) => {
    const i = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: i.mints.map((s) => ({ mint: s, sats: i.tokens.filter((u) => u.mint === s).reduce((u, k) => u + k.proofs.reduce((O, p) => O + p.amount, 0), 0) })) };
  }, Ye = async (n, i, s) => {
    const k = await (await ae(n)).quote(s), O = await le(n);
    if (Vt(k.amount, O)) return T(i, `That is over the ${Ie(O)} a site may ask for at once. Do this on BitLogin's own page.`);
    const p = { what: "pay", id: i, quoted: k, sats: k.amount, fee: k.feeReserve };
    return w.say({ t: "confirm", id: i, confirm: $.issue(p), what: "pay", sats: k.amount, fee: k.feeReserve });
  }, Re = async (n, i) => {
    await ce(n);
    const s = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return w.say({ t: "confirm", id: i.id, confirm: $.issue(s), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, Le = async (n) => (await (await ce(n)).open()).folders.flatMap((s) => (s.files ?? []).map((u) => ({ id: u.id, name: u.name, size: u.size, type: u.type, private: !!u.key, folder: s.name }))), Ne = async (n, i, s) => {
    const u = w.pubkey?.() ?? null, k = w.services?.() ?? [];
    if (!u || k.length === 0) return T(i);
    const [{ bestReceipt: O, readListing: p, readReceipt: b, receiptGood: A, underFloor: E, LEAST_PRICE_SATS: P }, { createUnlockClient: I, holdToListing: U, newOrderKey: N }] = await Promise.all([import("./bitlogin-shared-BFCcnf05.js").then((h) => h.cV), import("./bitlogin-shared-CMR6Ge62.js")]);
    te(!0);
    const oe = w.site(), J = { pubkey: u, auth: (h) => n.pay.auth(h), open: (h, x) => n.nip44Decrypt(h, x) }, F = k.map((h) => ({ service: h, client: I(h, J) })), se = Promise.all(F.map(({ client: h }) => h.policy().catch(() => null))), ne = () => Date.now() / 1e3;
    let ye = !1;
    const De = (h, x, Fe) => x === oe && w.tookReceipt?.(h, s) ? (w.say({ t: "bought", id: i, receipt: h }), !0) : (w.showsElsewhere?.() ?? Nn) && w.holds?.(s) && w.tookReceipt?.(h, s) ? (w.say({ t: "bought", id: i, receipt: h }), !0) : (ye = !0, !1), ve = (await n.pay.receipts()).receipts.map((h) => ({ receipt: b(h.event, k), via: h.via, title: h.title })).filter((h) => h.receipt?.buyer === u), ke = O(ve.filter((h) => h.receipt.listing === s).map((h) => h.receipt), { buyer: u, listing: s, now: ne() });
    if (ke) {
      const h = ve.find((x) => x.receipt.event.id === ke.event.id);
      if (De(ke.event, h?.via ?? "", h?.title ?? "")) return;
    }
    const be = await se, je = typeof document < "u" && Pt(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((h) => h.trim()).filter(Boolean).slice(0, 3) : [], Se = await n.pay.listing(s, [...je, ...be.flatMap((h) => h?.relays ?? [])]), M = p(Se.event, s, k);
    if (!M) return T(i, Se.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : Se.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (M.shared) return T(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (E(M)) return T(i, `This is listed at ${Ie(M.priceSats)}, under the ${Ie(P)} that is the least anything in a world is sold for. Nothing was spent.`);
    const Oe = F.findIndex(({ service: h }) => h.pubkey === M.service.pubkey), L = be[Oe];
    if (!L) return T(i, `${Ce(M.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (L.sandbox) return T(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const de = F[Oe].client, Ve = (await de.receipts()).find((h) => h.status === "active" && A(h.receipt, { buyer: u, listing: M.coordinate, now: ne() }));
    if (Ve && (await n.pay.keep([{ event: Ve.receipt.event, title: M.title, via: "" }]).catch(() => null), De(Ve.receipt.event, "", M.title)))
      return;
    const ue = await ae(n);
    let C = (await n.pay.settings()).orders.find((h) => h.listing === M.coordinate && h.service === M.service.endpoint) ?? null, ie = null, Pe = { paid: [], open: [] };
    try {
      if (C) {
        const h = C;
        Pe = await Dn(h, { ask: (x, Fe) => ue.ended(x, Fe), notePaid: (x) => n.pay.notePaid(h.order, x) }), ie = await de.resume(M, h.order, Pe);
      }
      C && !ie && (await n.pay.dropOrder(C.order).catch(() => null), C = null), ie ??= await de.resume(M);
    } catch (h) {
      if (h?.code !== "withdrawn") throw h;
      return C && await n.pay.dropOrder(C.order).catch(() => null), T(i, `${C?.title || M.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Ce(M.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const _e = C?.key ?? N();
    try {
      ie ??= await de.quote(M, _e, "");
    } catch (h) {
      if (ye) return T(i, "This isn't for sale just now. Nothing was spent.");
      throw h;
    }
    if (U(ie, M, { client: "", ...u ? { buyer: u } : {}, fee: L.fee }), ue.state().mints.length === 0) return T(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const Be = ie.legs.filter((h) => h.status !== "settled"), Ge = /* @__PURE__ */ new Map();
    let G = 0;
    for (const h of Be) {
      const x = await ue.quote(h.invoice);
      if (x.amount !== h.sats) return T(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      Ge.set(h.hash, x), G += x.feeReserve;
    }
    const fe = Be.reduce((h, x) => h + x.sats, 0);
    if (ue.balance() < fe + G) return T(i, `This needs up to ${Ie(fe + G)}, and you hold ${Ie(ue.balance())}. Add sats, then ask again.`);
    const ze = await n.pay.profile(M.seller).catch(() => ({ name: "" })), Qe = { what: "buy", id: i, listing: M, plan: ie, client: de, key: _e, quotes: Ge, ...ye ? { held: !0 } : {}, ...C ? { begun: !0, paid: Pe.paid } : {} };
    return w.say({
      t: "confirm",
      id: i,
      confirm: $.issue(Qe),
      what: "buy",
      title: M.title,
      seller: ze.name,
      sellerKey: M.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: fe,
      total: ie.totalSats,
      fee: G,
      service: Ce(M.service.endpoint),
      mint: Ce([...Ge.values()][0]?.mint ?? ""),
      lasts: M.termSeconds ?? 0,
      lines: ie.legs.map((h) => ({ role: h.role, sats: h.sats, paid: h.status === "settled", ...h.label ? { label: h.label } : {} }))
    });
  }, S = (n) => n?.code === "unsaved", Ke = (n, i, s) => Ue(i, async (u) => {
    const { answersWithin: k, NEVER_ASKED: O, PAY_WAIT_MS: p } = await import("./bitlogin-shared-CMR6Ge62.js"), b = await ae(n), A = u(b.pay(s));
    try {
      const E = await k(A, w.payWaitMs ?? p);
      return X(n, E.paid + E.fee), w.say({ t: "paid", id: i, ...E.preimage ? { preimage: E.preimage } : {} });
    } catch (E) {
      const P = String(E?.code ?? "");
      if (O.includes(P)) throw E;
      return S(E) ? (X(n, s.amount), w.say({ t: "paid", id: i })) : (A.then((I) => X(n, I.paid + I.fee), (I) => S(I) && X(n, s.amount)), T(i, "Your mint didn't say whether this was paid. Check your wallet in a few minutes before you pay it again."));
    }
  }), pe = async (n, i, s) => s.held ? T(i) : Ue(i, (u) => j(n, i, s, u)), j = async (n, i, s, u) => {
    const { completePurchase: k } = await import("./bitlogin-shared-CMR6Ge62.js"), { listing: O, plan: p, client: b } = s, A = w.site(), E = await ae(n);
    try {
      await n.pay.keepOrder({ listing: O.coordinate, order: p.order, key: s.key, service: O.service.endpoint, title: O.title, via: A, client: "" });
    } catch {
      return T(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let P = 0, I = !1;
    try {
      const U = await k({
        ...w.payWaitMs ? { payWaitMs: w.payWaitMs } : {},
        client: b,
        listing: O,
        plan: p,
        paid: s.paid ?? [],
        notePaid: (N) => n.pay.notePaid(p.order, N),
        pay: async (N) => {
          const oe = s.quotes.get(N.hash) ?? await E.quote(N.invoice);
          if (oe.amount !== N.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          await n.pay.noteTried(p.order, On(N, oe)).catch(() => {
            throw new Error("This payment couldn't be written down first, so it wasn't made.");
          });
          const J = await u(E.pay(oe)).catch((F) => {
            throw S(F) && X(n, N.sats), F;
          });
          return I ? X(n, J.paid + J.fee) : P += J.paid + J.fee, J;
        }
      });
      return await n.pay.keep([{ event: U.receipt.event, title: O.title, via: A }]).catch(() => null), await n.pay.dropOrder(p.order).catch(() => null), X(n, P), w.tookReceipt?.(U.receipt.event, O.coordinate) ? w.say({ t: "bought", id: i, receipt: U.receipt.event, ...U.delivery ? { delivery: U.delivery } : {} }) : T(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (U) {
      I = !0, X(n, P), n.pay.settings().catch(() => null);
      const N = U;
      return N?.name === "PartPaidError" && N.cause_?.code === "withdrawn" ? T(i, `${Ie(N.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : N?.name === "PartPaidError" ? T(i, `${Ie(N.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : N?.code === "receipt" || N?.code === "delivery" ? T(i, `${N.message} It is kept under Purchases on BitLogin's own page as not finished.`) : N?.code === "unclear" ? T(i, String(N.message).slice(0, 300)) : (!s.begun && p.legs.every((oe) => oe.status !== "settled") && await n.pay.dropOrder(p.order).catch(() => null), T(i, String(N?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, Ee = async (n, i, s) => {
    let u = s;
    if (u.kind === 5) {
      const p = Sn(u.tags);
      if (!p) return T(i, He);
      const b = await n.vrDelete(p, u.content, !0), A = lt(u);
      return w.say({ t: "confirm", id: i, confirm: $.issue({ what: "delete", id: i, ids: p, reason: u.content }), what: "sign", title: A.title, warning: A.warning, words: b.lines });
    }
    let k;
    if (u.kind === 0) {
      const p = await Promise.race([n.profileContent(), new Promise((A) => setTimeout(() => A(null), 5e3))]).catch(() => null);
      if (!p?.answered) return T(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${He[0].toLowerCase()}${He.slice(1)}`);
      k = p.content ?? "{}";
      const b = An(u.content, k);
      if (b === null) return T(i, He);
      u = { ...u, content: b };
    }
    await n.vrProposeCheck(u);
    const O = lt(u, k);
    return w.say({ t: "confirm", id: i, confirm: $.issue({ what: "sign", id: i, event: u }), what: "sign", title: O.title, warning: O.warning, words: O.lines });
  }, me = async (n, i) => {
    const s = w.pubkey?.() ?? null, u = w.site(), k = (be) => T(i.id, be);
    if (!s || !he()) return T(i.id);
    te(!0);
    const { world: O, change: p, key: b } = i, A = i.list ?? null, E = xt(p);
    let P = null;
    try {
      const be = await fetch(`${u}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      P = be.ok ? await be.json() : null;
    } catch {
      P = null;
    }
    const I = Ft(P, u, O);
    if (!I) return k("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!I.keepers.includes(s)) return k("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (b === s) return k("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const U = A ? qt(A, { root: [s] }) : null;
    if (A && (!U?.ok || U.subject !== O || U.scope !== E)) return k("The list this world handed over isn't your list for it. Nothing was changed.");
    const [N, oe] = await Promise.all([n.guests.find(O, E).catch(() => ({ event: null, answered: !1 })), n.pay.profile(b).catch(() => ({ name: "" }))]), J = A;
    if (N.event && (!J || N.event.id !== J.id) && (!J || N.event.created_at >= (J.created_at ?? 0))) return k("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const F = Ht(U?.ok ? U.entries : [], p, b);
    if (!F) return k("That changes nothing: they are already as asked. Nothing was changed.");
    const se = oe.name || "an account with no name", ne = I.d, ye = E === "user-allow" ? "guest" : "block", De = !A, ve = [
      `${se} (${b.slice(0, 8)}…${b.slice(-4)})`,
      `Your ${ye} list for ${ne} will name ${F.length} ${F.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...De ? [`No ${ye} list for ${ne} was found${N.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${se}.`] : []
    ], ke = { what: "list", id: i.id, world: O, scope: E, after: F, ...J?.created_at !== void 0 ? { replaces: J.created_at } : {}, ask: { world: O, change: p, key: b, list: A } };
    return w.say({
      t: "confirm",
      id: i.id,
      confirm: $.issue(ke),
      what: "list",
      title: { allow: `Let ${se} into ${ne}?`, unallow: `Take ${se} off the list for ${ne}?`, block: `Block ${se} from ${ne}?`, unblock: `Unblock ${se} in ${ne}?` }[p],
      words: ve,
      ...De ? { starting: !0 } : {}
    });
  };
  return {
    /** Once this frame's payments are over, or have been waited for long enough. None begins meanwhile. */
    async paymentsOver() {
      if (D.size === 0) return;
      z++;
      let n;
      try {
        const i = [...D.values()], s = new Promise((u) => n = setTimeout(u, Math.max(0, Math.max(...i.map((k) => k.until)) - Date.now())));
        await Promise.race([Promise.all(i.map((u) => u.over)), s]);
      } finally {
        clearTimeout(n), z--;
      }
    },
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      B = null, l = null, r.clear(), Z = null, te(!1);
    },
    async handle(n) {
      const i = w.signer();
      if (!i) return T(n.id);
      try {
        if (n.t === "walletState") return w.say({ ...Te(await ae(i)), id: n.id });
        if (n.t === "walletReceive") {
          const p = await ae(i), b = n.mint ?? p.state().mints[0];
          if (!b || !p.state().mints.includes(b)) return T(n.id, "Add a mint on BitLogin's own page first.");
          const A = await p.fund(b, n.sats);
          return r.set(A.quote, A), w.say({ t: "invoice", id: n.id, invoice: A.invoice, quote: A.quote, sats: A.amount });
        }
        if (n.t === "walletClaim") {
          const p = await ae(i), b = r.get(n.quote);
          if (!b) return T(n.id);
          const A = await p.claim(b, void 0, Q);
          return A && r.delete(n.quote), w.say({ ...Te(p), id: n.id, claimed: A });
        }
        if (n.t === "walletSend" || n.t === "pay") return await Ye(i, n.id, n.invoice);
        if (n.t === "buy") return await Ne(i, n.id, n.listing);
        if (n.t === "propose") return await Ee(i, n.id, n.event);
        if (n.t === "guests") return await me(i, n);
        if (n.t === "walletToken") return T(n.id);
        if (n.t === "walletTake") {
          const p = await ae(i), { getTokenMetadata: b } = await import("./bitlogin-shared-BooorIKj.js"), A = b(n.token);
          if (!p.state().mints.includes(A.mint)) return T(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const E = { what: "take", id: n.id, token: n.token, sats: Number(A.amount), mint: A.mint };
          return w.say({ t: "confirm", id: n.id, confirm: $.issue(E), what: "take", sats: E.sats, mint: E.mint });
        }
        if (n.t === "filesList") return w.say({ t: "files", id: n.id, files: await Le(i) });
        if (n.t === "file-pick") {
          const p = await Le(i);
          return w.say({ t: "confirm", id: n.id, confirm: $.issue({ what: "pick", id: n.id, files: p.map((b) => b.id) }), what: "pick", files: p });
        }
        if (n.t === "fileOpen") {
          const b = await (await ce(i)).get(n.file);
          return w.say({ t: "file", id: n.id, name: b.name, type: b.type, bytes: b.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await Re(i, n);
        const s = $.answer(n.confirm, n.yes);
        if (!s) return T(n.id, "Nothing was done.");
        if (s.what === "pay")
          return await Ke(i, n.id, s.quoted);
        if (s.what === "buy") return await pe(i, n.id, s);
        if (s.what === "delete") {
          const p = w.pubkey?.() ?? null, A = (await i.vrDelete(s.ids, s.reason)).event, E = A ? A.tags.filter((P) => P[0] === "e").map((P) => P[1]) : [];
          return !A || !$e(A) || A.pubkey !== p || A.kind !== 5 || JSON.stringify(E) !== JSON.stringify(s.ids) || A.tags.some((P) => P[0] === "a") ? T(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: A });
        }
        if (s.what === "sign") {
          const p = w.pubkey?.() ?? null, b = await i.signEvent({ kind: s.event.kind, content: s.event.content, tags: s.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return $e(b) && b.pubkey === p && b.kind === s.event.kind && b.content === s.event.content && JSON.stringify(b.tags) === JSON.stringify(s.event.tags) && Math.abs(b.created_at - Date.now() / 1e3) < 600 ? w.say({ t: "signed", id: n.id, event: b }) : T(n.id, "Nothing was done.");
        }
        if (s.what === "list") {
          const p = w.pubkey?.() ?? null, b = await i.guests.sign(s.world, s.scope, s.after, s.replaces);
          return !p || !Et(b, { pubkey: p, ...s.ask, now: Date.now() / 1e3 }) ? T(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: b });
        }
        if (s.what === "pick") {
          if (!n.file || !s.files.includes(n.file)) return T(n.id, "Nothing was done.");
          const p = await (await ce(i)).get(n.file);
          return w.say({ t: "file", id: n.id, name: p.name, type: p.type, bytes: p.bytes });
        }
        if (s.what === "take") {
          const p = await ae(i);
          return await p.receive(s.token), w.say({ ...Te(p), id: n.id });
        }
        const u = await ce(i), k = await u.worldFolder(w.site()), O = await u.put(k.id, { name: s.name, type: s.type, bytes: s.bytes }, { private: s.private });
        return w.say({ t: "file-saved", id: n.id, name: O.name, size: O.size, private: !!O.key });
      } catch (s) {
        return T(n.id, String(s?.message || st).slice(0, 200));
      }
    }
  };
}
function Un(w) {
  let B = null;
  return {
    for(l, g) {
      if (!B || B.nonce !== l || B.from !== g) {
        const r = w(), $ = { nonce: l, from: g, key: r };
        B = $, r.catch(() => {
          B === $ && (B = null);
        });
      }
      return B.key;
    },
    forget() {
      B = null;
    }
  };
}
const Vn = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, Fn = { follows: "People", messages: "Messages", items: "Your bag" }, qn = "It may", Hn = "Worth a second look", Cn = "This browser couldn't save. Free some space, or try again.", xn = { burst: 10, perMs: 6e4, hourly: 60 }, Yn = 5 * 6e4;
function ti(w = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const B = location.origin;
  let l = wt(location.ancestorOrigins?.[0] ?? ""), g = null, r = null, $ = null, T = null, K = !1, he = null, H = null, te = 0, Z = !1, le = !1, ge = !1, D = null, z = null, We = !1, Ue = !1, Q = [], X = [], ae = null;
  const ce = Mt();
  let Te = null;
  const Ye = W(Y);
  let Re = !1;
  const Le = () => ({ quiet: W(pt.quiet), read: W(pt.read) });
  let Ne = Le(), S = null;
  const Ke = { import: W(Y), roster: W(Y), propose: W(Y), export: W(Y) }, pe = { look: W(Y), sign: W(Y), wallet: W(Y), pay: W(Y), tip: W(Y), buy: W(Y), guests: W(xn), save: W(Y), pick: W(Y), post: W(Y), follow: W(Y), unseal: W(Y), item: W(Y) }, j = () => {
    if (!S) return;
    clearTimeout(S.timer);
    const { id: o, begun: t, ask: e } = S;
    S = null, l && window.parent.postMessage(et({ t: "refused", id: o, ...t ? ct(e.what) : {} }), l);
  }, Ee = () => S && { what: S.ask.what, at: S.at, begun: S.begun === !0, shownIn: S.shownIn ?? null }, me = (o) => {
    if (S?.id === o) {
      if (!Bt(Ee())) return j();
      i().then((t) => {
        S?.id === o && (ut(t) ? S.timer = setTimeout(() => me(o), 5e3) : j());
      });
    }
  }, n = /* @__PURE__ */ new Set(), i = () => Gt(() => $t(Ee()), s), s = () => new Promise((o) => {
    const [t, e] = [S?.shownIn, S?.shownAs];
    if (!t || !e) return o(null);
    const m = (c) => {
      clearTimeout(R), n.delete(ee), o(c);
    }, ee = (c, _, v) => void (c === t && _ === e && m(v)), R = setTimeout(() => m(null), Wt);
    n.add(ee), t.postMessage(At({ t: "there", nonce: e }), B);
  }), u = async () => {
    if (!dt(Ee())) return null;
    const o = ut(await i());
    return dt(Ee()) ? o : null;
  };
  let k = null;
  const O = Un(() => F().then((o) => o.beginHandoff()));
  let p = null, b = !1, A = null;
  const E = Pt(B) ? Yt(document.documentElement.dataset.unlockService) : null, P = E ? [...ht, E] : ht;
  let I = [];
  const U = () => {
    Z && r && l && g?.holdReceipts(l, I).catch(() => {
    });
  }, N = async () => {
    I = [], !(!r || !l || !g) && (I = qe(await g.heldReceipts(l).catch(() => []), r, P));
  }, oe = () => {
    I = [];
  }, J = (o) => r ? kn(I.map((t) => nt(t, P)).filter((t) => !!t), { buyer: r, listing: o, now: Date.now() / 1e3 }) : null, F = async () => {
    if (g) return g;
    const o = await Tt(w);
    return g ? (o.destroy(), g) : (o.onSignedOut(() => {
      g === o && (ve(Yn), f(G()));
    }), o.onTakenBack(() => {
      g === o && (ve(), f(G()));
    }), g = o);
  };
  let se = null;
  const ne = () => {
    const o = se;
    se = null, o && o.watchTakenBack(!1).catch(() => {
    });
  }, ye = () => {
    if (document.visibilityState !== "visible" || !g || !r || !Z || L || !l || $) return ne();
    se !== g && (se = g, g.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? ye() : ne());
  const De = () => {
    j(), ne(), r = null, he = null, H = null, te = 0, Z = !1, D = null, I = [], $ = null, T = null, K = !1;
  }, ve = (o) => {
    De();
    const t = g;
    g = null, O.forget(), o && t ? setTimeout(() => t.destroy(), o) : t?.destroy();
  }, ke = async (o = !1) => {
    const t = g;
    if (!t || !r || !Z || !l) return;
    const e = await t.checkTakenBack(l, o).catch(() => "ok");
    if (!(e === "ok" || g !== t)) {
      if (e === "vr-off")
        return K = !1, fe.reset(), f(G());
      ve(), f(G());
    }
  };
  let be = null;
  const je = W(Y), Se = () => {
    j(), ne();
    const o = g, t = l, e = Me(l) || void 0;
    return g = null, r = null, he = null, H = null, te = 0, Z = !1, D = null, Q = [], L = !1, $ = null, T = null, K = !1, oe(), o ? (t ? o.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (o.destroy(), _e())) : Promise.resolve();
  };
  let M = null, Oe = !1, L = !1, de = null;
  const Je = async (o = !1) => {
    if (!l) return;
    const t = await (await F()).restoreSignerGrant(l, Me(l) || void 0, o, Oe, gn, Oe && z ? z : void 0);
    t && (le = t.visitor === !0, ge = le && t.noAsk === !0, L = t.guest === !0, $ = t.deviceGrant ?? null, K = t.vr === !0, ae = t.family ?? t.memberOf ?? null, T = t.devicePubkey ?? null, r = t.pubkey, he = t.name ?? null, H = t.profile ?? null, te = t.until, Z = !L && !le, D = t.permissions ?? null, Q = D ? [] : t.more ?? [], D && (Ne = Le()), t.check === "overdue" ? await ke() : t.check === "due" && ke(), await N(), ye());
  }, Ve = async () => {
    if (!l) return;
    const o = await F();
    if (!await o.onOwnStorage()) return;
    const t = Me(l) || void 0;
    let e = null;
    try {
      const m = await o.liftReady(l, t);
      if (!m.to) return;
      e = await Tt({ ...w, ownStorage: !1 });
      const ee = await e.liftSeal({ site: l, ...t ? { family: t } : {}, to: m.to, grant: m.grant, familyGrant: m.familyGrant, guest: m.guest });
      if (!ee) return;
      const R = await o.liftOpen({ site: l, ...t ? { family: t } : {}, sealed: ee });
      await e.liftDone({ site: l, ...t ? { family: t } : {}, kept: R.kept, guest: R.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, ue = () => M ??= (async () => {
    try {
      await Ve().catch(() => {
      }), await Je(), de = r ? null : await (await F()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), f = (o) => {
    l && window.parent.postMessage(et(o), l);
  }, C = (o, t) => f({ t: "refused", id: o, why: "open", words: t }), ie = async (o = !1) => {
    fe.reset(), o ? De() : ve(), L = !1, le = !1, ge = !1, Q = [], M = null, await ue();
  };
  let Pe = null;
  const _e = () => {
    l && Pe?.postMessage({ site: l });
  };
  Pn().catch(() => null).then((o) => {
    const t = o?.BroadcastChannel ? o.BroadcastChannel(Dt) : typeof BroadcastChannel > "u" ? null : new BroadcastChannel(Dt);
    t && (Pe = t, Pe.onmessage = (e) => {
      if (!l || !M) return;
      const m = e.data;
      if (m?.account === !0) return void fe.paymentsOver().then(() => ie(!0)).then(() => f(G()));
      m?.site === l && ie().then(() => f(G()));
    });
  });
  const Be = () => !!r && !$ && !D && !!l && vn(Me(l)) && (L || K && ae === Me(l)), Ge = async () => {
    le && (ge = !0, await g?.noAskSet().catch(() => !1));
  }, G = (o) => (r && Date.now() / 1e3 >= te && Se(), {
    t: "state",
    ...o ? { id: o } : {},
    unlocked: !!r,
    ...r && D && !L && Ze(l) && ft(B) ? { supportsBacklogImport: !0 } : {},
    ...r ? { pubkey: r, until: te, remembered: Z } : {},
    ...r && L ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...r && (H?.name || he) ? { name: H?.name || he } : {},
    ...r && H?.picture ? { picture: H.picture } : {},
    ...r && H?.about ? { about: H.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...r && !L && H?.banner ? { banner: H.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...r && D ? { permissions: D } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...r && !D && Q.length ? { more: Q } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...D ? {} : { offers: [...yn] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!r && de ? { known: de } : {},
    ...r && $ ? { device: !0 } : {},
    ...r && K ? { vr: En.filter((t) => (t !== "buy" || mt(B)) && (t !== "lists" || at)) } : {},
    ...Be() ? { allowInVr: !0 } : {}
  }), fe = Wn({
    signer: () => g,
    site: () => l,
    say: f,
    pubkey: () => r,
    services: () => P,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (o) => J(o) !== null,
    tookReceipt: (o, t) => {
      const e = nt(o, P);
      return !r || !e || !kt(e, { buyer: r, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (I = qe([e.event, ...I.filter((m) => m.id !== e.event.id)], r, P), U(), !0);
    }
  }), ze = async (o) => {
    const t = wt(o.origin);
    if (!t || (l ||= t, t !== l) || o.data?.t === "backlog" && !Ze(l)) return;
    const e = Kt(o.data);
    if (!e || e.t === "buy" && !mt(B)) return;
    if (await ue(), e.t === "state") return f(G(e.id));
    if (e.t === "standing") return f({ t: "standing", id: e.id, open: await u() !== null });
    if (e.t === "lock")
      return await fe.paymentsOver(), await Se(), f(G(e.id));
    if (e.t === "wantFamily")
      return Re = !!e.family && e.family === Me(l) && jt(e.family), e.guest && Re && !r && !de && await Je(!0).catch(() => {
      }), f({ ...G(e.id), familyTaken: Re, ...e.guest ? { guestTaken: Re && L && !!r } : {} });
    if (e.t === "wantMore")
      return X = e.more, f(G(e.id));
    if (e.t === "want") {
      const a = gt(l, e.permissions);
      return z = a ? e.permissions : null, We = e.asks === !0, Ue = !a, a && !Oe && (Oe = !0, D || await ie()), f({ ...G(e.id), taken: a });
    }
    if (e.t === "pairCancel")
      return be?.id, e.id, f(G(e.id));
    if (e.t === "pair")
      return f({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const a = (d) => f({ t: "refused", id: e.id, ...d ? { why: d } : {} });
      if (!l || !(e.t === "carrySeal" ? Jt : zt).includes(l)) return a("address");
      try {
        const d = await F();
        if (e.t === "carryReady") return f({ t: "carryTo", id: e.id, to: await d.carryReady(l) });
        if (e.t === "carrySeal") return f({ t: "carrySealed", id: e.id, sealed: await d.carrySeal(l, e.to) });
        const y = await d.carryOpen(l, e.sealed);
        return f({ t: "carried", id: e.id, pubkey: y });
      } catch (d) {
        const y = d.code;
        return a(typeof y == "string" && y.startsWith("carry-") ? y.slice(6) : void 0);
      }
    }
    const m = () => f({ t: "refused", id: e.id }), ee = (a) => {
      Xe({ site: l, why: "It asked BitLogin to sign more often than BitLogin allows a site, so the rest were refused for a while.", fix: "wait" }), f({ t: "refused", id: a, why: "slow" });
    }, R = async (a, d, y) => {
      const q = await a.countSigned(l, y);
      return g !== a ? (m(), !1) : q === "slow" ? (ee(d), !1) : q !== "ok" ? (f({ t: "refused", id: d, why: "unsaved", words: Cn }), !1) : !0;
    };
    if (r && Date.now() / 1e3 >= te && Se(), !g || !r)
      return Xe(de ? { site: l, why: "BitLogin is locked on this browser, so it signed nothing for this site.", fix: "unlock" } : { site: l, why: "Nobody is signed in to BitLogin on this browser, so it signed nothing for this site.", fix: "sign-in" }), m();
    if (e.t === "driveHashes") {
      const a = Object.hasOwn(yt, l) ? yt[l] : null;
      if (!D || !a || !Ne.read.take(Date.now())) return m();
      const d = await g.drive.peek().catch(() => null);
      if (!d) return m();
      const y = /* @__PURE__ */ new Set();
      for (const q of d.folders) for (const re of q.files) re.servers.includes(a) && y.add(re.sha256);
      return f({ t: "hashes", id: e.id, hashes: [...y].slice(0, Qt) });
    }
    if ($ && e.t !== "pass") return f({ t: "refused", id: e.id, words: Tn });
    if (e.t === "vrOff")
      return K && (K = !1, fe.reset(), await g.vrOff().catch(() => {
      }), _e()), f(G(e.id));
    if (e.t === "allow") {
      const a = z && Oe && !L ? z : null, d = a ? [] : X.filter((we) => !Q.includes(we));
      if (!Be() || (a ? Xt(a) || !gt(l, a) : !d.length) || !Ye.take(Date.now())) return m();
      const y = H?.name || he || (L ? "Guest" : ""), q = Zt(r);
      Te && ce.forget(Te), Te = ce.issue({ site: l, more: d, ...a ? { app: a } : {} });
      const re = a ? en(a, l) : null;
      return f({
        t: "confirm",
        id: e.id,
        confirm: Te,
        what: "allow",
        site: l,
        lines: re ? [...re.ordinary.map((we) => ({ group: qn, words: we })), ...re.sensitive.map((we) => ({ group: Hn, words: we, sensitive: !0 }))] : d.map((we) => ({ group: Fn[we], words: Vn[we], ...we === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: y || `${q.slice(0, 12)}…`, short: `${q.slice(0, 12)}…`, ...H?.picture ? { picture: H.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && ce.has(e.confirm)) {
      const a = e.yes && e.answer === "allow" && e.account === 1, d = ce.answer(e.confirm, a);
      if (!d && ce.has(e.confirm)) return m();
      if (!d || !Be() || d.site !== l) return f(G(e.id));
      if (d.app)
        return await g.vrAllowApp(d.app).catch(() => !1) && (await ie(), _e()), f(G(e.id));
      try {
        Q = await g.vrAllowMore(d.more);
      } catch {
        return f(G(e.id));
      }
      return X = X.filter((y) => !Q.includes(y)), _e(), f(G(e.id));
    }
    if (In(e))
      return !K || D ? f({ t: "refused", id: e.id, words: st }) : fe.handle(e);
    if (e.t === "have") {
      if (e.listings) return f({ t: "receipts", id: e.id, receipts: r ? tn(I, e.listings, r, P, Date.now() / 1e3) : [] });
      const a = e.listing ? J(e.listing) : null;
      return f(a ? { t: "receipt", id: e.id, receipt: a.event } : { t: "none", id: e.id });
    }
    if (e.t === "backlog") {
      if (!D || !z || !Ze(l) || e.request.op === "import" && !ft(B) || L || r !== e.request.owner || S || !Ke[e.request.op].take(Date.now())) return m();
      const a = e.id, d = crypto.randomUUID(), y = { what: "backlog", request: e.request, review: d };
      return S = { id: a, ask: y, at: Date.now(), reviewUntil: Math.min(te * 1e3, Date.now() + Ae), timer: setTimeout(() => S?.ask === y && j(), Ae) }, f({ t: "asking", id: a });
    }
    if (e.t === "look") {
      const a = (rt, ot) => f({ t: "refused", id: e.id, ...rt ? { why: rt } : {}, ...ot ? { words: ot } : {} });
      if (!r) return a();
      if (L) return a("guest");
      if (K && !D) return a(void 0, nn.inVr);
      const y = !!e.model && typeof e.model == "object" && e.model.bytes !== void 0 ? await an(e.look, e.model, Date.now() / 1e3) : sn(e.look, e.model);
      if ("why" in y) return a(y.why);
      if (!pe.look.take(Date.now())) return a("slow");
      const q = await u();
      if (q) return C(e.id, q);
      j();
      const re = e.id, we = "event" in y ? { what: "look", event: y.event, ...y.files.length ? { files: y.files } : {} } : { what: "look", event: rn(y.parts, y.model, Date.now() / 1e3) };
      return S = { id: re, ask: we, at: Date.now(), timer: setTimeout(() => me(re), Ae) }, f({ t: "asking", id: re });
    }
    if (e.t === "item") {
      const a = (re) => f({ t: "refused", id: e.id, ...re ? { why: re } : {} });
      if (!r) return a();
      if (L) return a("guest");
      if (K && !D) return a();
      const d = await on(e.item, e.model, e.thumb, Date.now() / 1e3);
      if ("why" in d) return a(d.why);
      if (!pe.item.take(Date.now())) return a("slow");
      const y = await u();
      if (y) return C(e.id, y);
      j();
      const q = e.id;
      return S = { id: q, ask: { what: "item", event: d.event, files: d.files }, at: Date.now(), timer: setTimeout(() => me(q), Ae) }, f({ t: "asking", id: q });
    }
    if (K && !D && Bn(e) && (e.t !== "guests" || at)) {
      const a = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, d = e.t === "propose" ? tt(e.event, l, Date.now() / 1e3) : null;
      return !r || e.t === "propose" && !d || !pe[a].take(Date.now()) ? m() : fe.handle(d ? { t: "propose", id: e.id, event: d } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const a = D && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? D ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((q) => q ? { what: "sign", event: q } : null)(tt(e.event, l, Date.now() / 1e3)), d = a && await u();
      if (d) return C(e.id, d);
      if (!a || !pe[a.what].take(Date.now())) return m();
      j();
      const y = e.id;
      return S = { id: y, ask: a, at: Date.now(), timer: setTimeout(() => me(y), Ae) }, f({ t: "asking", id: y });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!D || e.t !== "encrypt" && !Ne.read.take(Date.now())) return m();
      const a = e.t === "read" && typeof e.event == "object" && e.event ? e.event : null;
      if (le && a && typeof a.kind == "number" && bn.includes(a.kind)) {
        if (!We || !r || !pe.unseal.take(Date.now())) return m();
        const d = await u();
        if (d) return C(e.id, d);
        j();
        const y = e.id, q = typeof a.created_at == "number" && Number.isInteger(a.created_at) && a.created_at >= 0 ? a.created_at : 0;
        return S = { id: y, ask: { what: "unseal", kind: a.kind, created: q }, sealed: a, at: Date.now(), timer: setTimeout(() => me(y), Ae) }, f({ t: "asking", id: y });
      }
      try {
        const d = e.t === "read" ? await g.appDecryptEvent(e.event) : e.t === "encrypt" ? await g.appEncrypt(e.peer, e.text, e.scheme) : await g.appDecrypt(e.peer, e.text, e.scheme);
        return f({ t: "text", id: e.id, text: d });
      } catch {
        return m();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (D) return m();
      try {
        if (e.t === "find") return f({ t: "found", id: e.id, d: await g.worldFind(e.slot) });
        if (e.t === "open") return f({ t: "opened", id: e.id, ...await g.worldOpen(e.event) });
        const a = await g.worldSave(e.slot, e.data);
        return a.pubkey !== r ? m() : f({ t: "signed", id: e.id, event: a });
      } catch {
        return m();
      }
    }
    if (e.t === "follow") {
      if (D || !Q.includes("follows")) return m();
      if (le && !ge) {
        if (!pe.follow.take(Date.now())) return m();
        const a = await u();
        if (a) return C(e.id, a);
        j();
        const d = e.id;
        return S = { id: d, ask: { what: "follow", ...e.add ? { add: e.add } : { remove: e.remove } }, list: e.list, at: Date.now(), timer: setTimeout(() => me(d), Ae) }, f({ t: "asking", id: d });
      }
      try {
        const a = await g.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return a.pubkey !== r ? m() : f({ t: "signed", id: e.id, event: a });
      } catch {
        return m();
      }
    }
    if (e.t === "bagAdd") {
      if (D || !(L || Q.includes("items"))) return m();
      const a = (y) => f({ t: "refused", id: e.id, why: y }), d = ln(await Gn(l)).find((y) => y.item === e.item);
      if (!d) return a("item");
      try {
        const y = await g.worldBagAdd(e.item, e.bag, d.relays);
        return "why" in y ? a(y.why) : y.event.pubkey !== r ? m() : f({ t: "bagAdded", id: e.id, event: y.event, ...y.had ? { had: !0 } : {} });
      } catch {
        return m();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (D) return m();
      try {
        const a = e.t === "score" ? await g.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await g.worldAchieve(e.world, e.achievement, e.title);
        return a.pubkey !== r ? m() : f({ t: "signed", id: e.id, event: a });
      } catch {
        return m();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (D || !Q.includes("messages")) return m();
      try {
        if (e.t === "messagesAuth") {
          if (L) return m();
          const d = await g.messagesAuth(e.relay, e.challenge);
          return d.pubkey !== r || d.kind !== 22242 ? m() : f({ t: "signed", id: e.id, event: d });
        }
        if (e.t === "unwrap") return f({ t: "message", id: e.id, message: await g.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const d = await g.worldReach(e.relays);
          return d.pubkey !== r ? m() : f({ t: "signed", id: e.id, event: d });
        }
        const a = await g.worldSeal(e.to, e.text);
        return a.message.pubkey !== r || a.seals.some((d) => d.pubkey !== r) ? m() : f({ t: "sealed", id: e.id, message: a.message, seals: a.seals });
      } catch {
        return m();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (D) return m();
      try {
        if (e.t === "sessionsAuth") {
          const d = await g.sessionsAuth(e.relay, e.challenge);
          return d.pubkey !== r || d.kind !== 22242 ? m() : f({ t: "signed", id: e.id, event: d });
        }
        if (e.t === "sessionsSeal") {
          const d = await g.sessionsSeal(e.to, e.text, e.replyTo);
          return d.message.pubkey !== r || d.seals.some((y) => y.pubkey !== r) ? m() : f({ t: "sessionsSealed", id: e.id, message: d.message, seals: d.seals });
        }
        const a = await g.sessionsOpen(e.event);
        return "refused" in a ? f({ t: "refused", id: e.id, ...a.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : f({ t: "sessionsMessage", id: e.id, message: a.message });
      } catch {
        return m();
      }
    }
    if (e.t === "pass") {
      if (!cn(D) || e.session === r) return m();
      const a = g;
      try {
        if (!await R(a, e.id, "pass")) return;
        const d = await a.roomPass(e.session);
        if (d.pubkey !== ($ ? T : r)) return m();
        f({ t: "signed", id: e.id, event: d, ...$ ? { device: $ } : {} });
      } catch {
        m();
      }
      return;
    }
    const c = Date.now(), _ = D ? dn(D, e.event, l, c / 1e3) : L ? un(e.event, l, c / 1e3) : fn(e.event, l, c / 1e3);
    if (!_)
      return Xe({ site: l, why: D ? wn(D, e.event, l) : "What it asked to sign isn't something BitLogin signs for a site.", fix: "site" }), m();
    if (le && D && _.kind === 5) {
      const a = tt(e.event, l, c / 1e3);
      if (!We || !a || !pe.sign.take(c)) return m();
      const d = await u();
      if (d) return C(e.id, d);
      j();
      const y = e.id;
      return S = { id: y, ask: { what: "sign", event: a }, at: Date.now(), timer: setTimeout(() => me(y), Ae) }, f({ t: "asking", id: y });
    }
    if (le && !ge && !D && !L && _.kind === 1) {
      if (!pe.post.take(c)) return m();
      const a = await u();
      if (a) return C(e.id, a);
      j();
      const d = e.id;
      return S = { id: d, ask: { what: "post", event: _ }, at: Date.now(), timer: setTimeout(() => me(d), Ae) }, f({ t: "asking", id: d });
    }
    const v = D ? hn(_.kind) : "note", V = g;
    try {
      if (v === "quiet") {
        if (!Ne.quiet.take(c)) return ee(e.id);
      } else if (!await R(V, e.id, v)) return;
      const a = await V.signEvent(_);
      if (a.pubkey !== r) return m();
      f({ t: "signed", id: e.id, event: a });
    } catch {
      m();
    }
  }, Qe = async (o, t, e) => {
    if (t.app && t.app.site !== l || t.site && t.site !== l) throw new Error("for another site");
    if (t.family && t.family !== Me(l)) throw new Error("for another family");
    const m = t.app || t.family ? [] : t.more ?? [], ee = Math.floor(Date.now() / 1e3), R = ee + it.visitSec;
    let c = t.remember ? m.includes("messages") ? ee + it.messagesSec : it.openUntil : R;
    t.deviceGrant && (c = Math.min(c, Number(t.deviceGrant.tags.find((v) => v[0] === "expiration")?.[1]) || 0));
    const _ = t.remember === !0 && await o.keepSignerGrant({ site: l, until: c, ...e ? { name: e } : {} }).catch(() => !1);
    if (g !== o) return void await ue();
    H = t.profile ?? null, L = !1, $ = t.deviceGrant ?? null, K = t.vr === !0, ae = t.family ?? null, T = t.devicePubkey ?? null, D = t.app?.permissions ?? null, Q = m, Ne = Le(), r = t.pubkey, he = e ?? null, j(), oe(), te = _ ? c : Math.min(c, R), Z = _, b = t.remember === !0 && !_, _e(), U();
  }, h = async (o) => {
    const t = pn(o.data);
    if (!t || !o.source) return;
    const e = (R) => o.source.postMessage(At(R), B);
    if (t.t === "hello") {
      if (!l) return;
      await ue();
      try {
        const R = await O.for(t.nonce, o.source);
        if (S?.reviewUntil !== void 0 && Date.now() >= S.reviewUntil && j(), k = { nonce: t.nonce, from: o.source }, A = k, S?.begun && S.shownIn === o.source && S.shownAs !== t.nonce) {
          const c = S;
          i().then((_) => _ === null && S === c && j());
        }
        S && r && !S.begun && Object.assign(S, { shownIn: o.source, shownAs: t.nonce }), e({ t: "frame", nonce: t.nonce, world: l, recipient: R, begins: !0, ...L && r ? { guest: !0 } : {}, ...K && r ? { vr: !0 } : {}, ...z ? { wants: z } : {}, ...Ue ? { turnedDown: !0 } : {}, ...!z && X.length ? { more: X } : {}, ...!z && r && !D && Q.length ? { has: Q } : {}, ...Re && !X.length ? { family: !0 } : {}, ...r && S && !S.begun ? { ask: S.ask, pubkey: r } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "there") {
      for (const R of [...n]) R(o.source, t.nonce, t.how ?? "shown");
      return;
    }
    if (t.t === "begin") {
      const R = S?.shownAs === t.nonce && t.world === l && !!r && Lt(Ee(), o.source, Date.now());
      return R && (S.begun = !0), e({ t: "begun", nonce: t.nonce, ok: R });
    }
    if (t.t === "answer") {
      if (!(!!S?.begun && S.shownIn === o.source && S.shownAs === t.nonce) && (!k || k.nonce !== t.nonce || k.from !== o.source || S?.begun) || t.world !== l) return;
      const c = S;
      if (!c || !r || t.review !== (c.ask.what === "backlog" ? c.ask.review : void 0)) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(c.timer), S = null;
      let _ = { t: "refused", id: c.id, ...t.declined ? { why: "declined" } : c.begun ? ct(c.ask.what) : {} };
      if (c.ask.what === "backlog" && t.backlog && c.ask.request.owner === r && Date.now() / 1e3 < te) {
        const v = Ut(c.ask.request, t.backlog);
        v && (_ = { t: "backlog-result", id: c.id, result: v });
      }
      if (c.ask.what === "wallet" && vt(t.wallet) && (_ = { t: "wallet", id: c.id, uri: vt(t.wallet) }), c.ask.what === "pay" && t.paid?.invoice === c.ask.invoice && (_ = { t: "paid", id: c.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), c.ask.what === "tip" && t.tipped?.sats === c.ask.sats && (_ = { t: "paid", id: c.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), c.ask.what === "buy" && t.bought) {
        const v = nt(t.bought.receipt, P);
        kt(v, { buyer: r, listing: c.ask.listing, now: Date.now() / 1e3 }) ? (_ = { t: "bought", id: c.id, receipt: v.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, I = qe([v.event, ...I.filter((V) => V.id !== v.event.id)], r, P), U()) : _ = { t: "unconfirmed", id: c.id };
      }
      if (c.ask.what === "buy" && t.unconfirmed && (_ = { t: "unconfirmed", id: c.id, order: t.unconfirmed.order }), c.ask.what === "guests" && t.listed && Et(t.listed, { pubkey: r, world: c.ask.world, change: c.ask.change, key: c.ask.key, list: c.ask.list, now: Date.now() / 1e3 }) && (_ = { t: "signed", id: c.id, event: t.listed }), c.ask.what === "save" && t.saved && (_ = { t: "file-saved", id: c.id, ...t.saved }), c.ask.what === "pick" && t.file && (_ = { t: "file", id: c.id, ...t.file }), c.ask.what === "look" && t.event) {
        const v = t.event, V = c.ask.event;
        $e(v) && v.pubkey === r && v.kind === V.kind && v.content === "" && (c.ask.files ? bt(V.tags, v.tags) : JSON.stringify(v.tags) === JSON.stringify(V.tags)) && mn(v) && Math.abs(v.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: c.id, event: v, ...c.ask.files ? { files: St(c.ask.files, V.tags, v.tags) } : {} });
      }
      if (c.ask.what === "item" && t.event) {
        const v = t.event, V = c.ask.event;
        $e(v) && v.pubkey === r && v.kind === 37303 && v.content === "" && bt(V.tags, v.tags) && Math.abs(v.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: c.id, event: v, files: St(c.ask.files, V.tags, v.tags) });
      }
      if ((c.ask.what === "item" || c.ask.what === "look") && t.failed === "host" && (_ = { t: "refused", id: c.id, why: "host" }), c.ask.what === "post" && t.event) {
        const v = t.event, V = c.ask.event;
        $e(v) && v.pubkey === r && v.kind === V.kind && v.content === V.content && JSON.stringify(v.tags) === JSON.stringify(V.tags) && Math.abs(v.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: c.id, event: v }, await Ge());
      }
      if (c.ask.what === "unseal" && t.confirmed && g)
        try {
          _ = { t: "text", id: c.id, text: await g.appDecryptEvent(c.sealed) };
        } catch {
        }
      if (c.ask.what === "follow" && t.confirmed && g)
        try {
          const v = await g.worldFollow(c.list, c.ask.add ? { add: c.ask.add } : { remove: c.ask.remove });
          v.pubkey === r && (_ = { t: "signed", id: c.id, event: v }, await Ge());
        } catch {
        }
      if (c.ask.what === "sign" && t.event) {
        const v = t.event, V = c.ask.event;
        $e(v) && v.pubkey === r && v.kind === V.kind && v.content === V.content && JSON.stringify(v.tags) === JSON.stringify(V.tags) && Math.abs(v.created_at - Date.now() / 1e3) < 600 && (_ = { t: "signed", id: c.id, event: v });
      }
      return f(_), e({ t: "done", nonce: t.nonce, ok: _.t !== "refused" || !t.backlog && !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed && !t.confirmed });
    }
    if (t.t === "held") {
      if (!A || A.nonce !== t.nonce || A.from !== o.source || t.world !== l || !r) return;
      I = qe(t.receipts, r, P), U();
      return;
    }
    if (t.t === "guestSeal") {
      if (!k || k.nonce !== t.nonce || k.from !== o.source || t.world !== l) return;
      const R = L && r && je.take(Date.now()) ? await (await F()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: R });
    }
    if (t.t !== "grant") return;
    if (p && p.from === o.source && p.nonce === t.nonce && p.payload === t.sealed.payload) {
      const R = await p.ok;
      return e({ t: "done", nonce: t.nonce, ok: R.ok, ...R.ok && R.forVisit ? { forVisit: !0 } : {} });
    }
    if (!k || k.nonce !== t.nonce || k.from !== o.source || t.world !== l) return;
    k = null;
    const m = (async () => {
      try {
        const R = await F();
        return await Qe(R, await R.acceptHandoff(t.sealed), t.name), { ok: !0, forVisit: b };
      } catch {
        return Se(), { ok: !1, forVisit: !1 };
      }
    })();
    p = { from: o.source, nonce: t.nonce, payload: t.sealed.payload, ok: m };
    const ee = await m;
    e({ t: "done", nonce: t.nonce, ok: ee.ok, ...ee.ok && ee.forVisit ? { forVisit: !0 } : {} }), f(G());
  }, x = (o) => {
    if (o.source === window.parent) return void ze(o);
    o.origin === B && o.source !== window && h(o);
  };
  window.addEventListener("message", x);
  const Fe = setInterval(() => void ke(), 36e5);
  return l && (window.parent.postMessage(et({ t: "ready" }), l), ue().then(() => {
    r && f(G());
  })), {
    embedded: !0,
    stop() {
      clearInterval(Fe), window.removeEventListener("message", x), Se();
    }
  };
}
export {
  ti as startEmbeddedSigner
};
