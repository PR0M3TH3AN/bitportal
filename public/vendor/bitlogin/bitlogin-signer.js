import { z as Ee, a4 as tt, o as st, y as nt, a5 as rt, a6 as ot, a7 as lt, P as ct, a8 as dt, w as Ue, a9 as L, aa as ce, l as ut, U as xe, ab as Fe, ac as ft, A as Ke, O as wt, ad as Ye, ae as pt, af as ht, ag as yt, ah as gt, ai as mt, aj as vt, ak as kt, B as bt, I as Je, D as St, al as ze, am as Tt, an as At, ao as Ot, ap as Rt, aq as Lt, ar as Dt, as as Pt, at as je, k as We, p as Qe, au as Ne, C as Nt, av as Mt, aw as _t, ax as ie, a as Et, ay as de, az as $t } from "./bitlogin-shared-CjnXlfWT.js";
import { c as Xe } from "./bitlogin-shared-DvtH2Tax.js";
import { d as Gt, V as Me, k as It, F as Bt } from "./bitlogin-shared-C5TGRzNq.js";
import { d as Ze, f as ye } from "./bitlogin-shared-D-txhV5p.js";
import { c as Vt, r as Ft, a as it, V as Wt, b as qe, d as qt } from "./bitlogin-shared-WpQJ5PXo.js";
import { g as Ct } from "./bitlogin-shared-B4PX-w19.js";
const Ce = "Do this on BitLogin's own page.", Ht = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), Ut = (w) => Ht.has(w.t), xt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Kt = (w) => xt.has(w.t), ge = (w) => `${w.toLocaleString("en-US")} ${w === 1 ? "sat" : "sats"}`, _e = (w) => {
  try {
    return new URL(w).host;
  } catch {
    return w;
  }
};
function Yt(w) {
  const _ = at ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return _ ? $e.readWorldFile(_, w) : Promise.resolve(null);
}
const $e = Vt(typeof location > "u" ? "" : location.origin);
let et = !1, at = null;
function Jt() {
  et || typeof globalThis.fetch != "function" || (et = !0, at = globalThis.fetch.bind(globalThis), globalThis.fetch = $e.wrap(globalThis.fetch.bind(globalThis)), Ft(globalThis));
}
function zt(w) {
  Jt();
  let _ = null, r = null, h = [];
  const s = /* @__PURE__ */ new Map(), R = it(), k = (n, i = Ce) => w.say({ t: "refused", id: n, words: i }), q = () => (w.services?.() ?? []).map((n) => n.endpoint), K = () => w.lists?.() ?? qe, I = () => K() ? { site: w.site() } : {}, B = (n) => $e.set(n ? { vr: !0, signedIn: !!w.signer(), mints: _?.state().mints ?? [], servers: h, services: q(), ...I() } : null);
  let V = null;
  const ue = async (n) => (V && Date.now() - V.at < 6e4 || (V = { sats: await n.pay.settings().then((i) => i.limitSats).catch(() => ct.default), at: Date.now() }), V.sats), fe = (n, i) => i > 0 && setTimeout(() => void n.vrNotice(i).catch(() => {
  }), 0), H = async (n) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-IAjt83OR.js"), o = await n.ecash.load();
    $e.set({ vr: !0, signedIn: !0, mints: o.mints, servers: h, services: q(), ...I() });
    const u = _ ?? i(n.ecash);
    return await u.open({ check: !1 }), _ = u, u;
  }, S = async (n) => {
    if (r) return r;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((u) => u.f);
    h = await n.drive.servers().then((u) => Array.isArray(u) ? u : u?.mine ?? []).catch(() => []), B(!0);
    const o = i(n.drive, { confirmPay: async () => !1 });
    return await o.open(), r = o, o;
  }, J = (n) => {
    const i = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: i.mints.map((o) => ({ mint: o, sats: i.tokens.filter((u) => u.mint === o).reduce((u, b) => u + b.proofs.reduce((T, c) => T + c.amount, 0), 0) })) };
  }, Pe = async (n, i, o) => {
    const b = await (await H(n)).quote(o), T = await ue(n);
    if (st(b.amount, T)) return k(i, `That is over the ${ge(T)} a site may ask for at once. Do this on BitLogin's own page.`);
    const c = { what: "pay", id: i, quoted: b, sats: b.amount, fee: b.feeReserve };
    return w.say({ t: "confirm", id: i, confirm: R.issue(c), what: "pay", sats: b.amount, fee: b.feeReserve });
  }, F = async (n, i) => {
    await S(n);
    const o = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return w.say({ t: "confirm", id: i.id, confirm: R.issue(o), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, Z = async (n) => (await (await S(n)).open()).folders.flatMap((o) => (o.files ?? []).map((u) => ({ id: u.id, name: u.name, size: u.size, type: u.type, private: !!u.key, folder: o.name }))), Ae = async (n, i, o) => {
    const u = w.pubkey?.() ?? null, b = w.services?.() ?? [];
    if (!u || b.length === 0) return k(i);
    const [{ bestReceipt: T, readListing: c, readReceipt: m, receiptGood: v, underFloor: G, LEAST_PRICE_SATS: D }, { createUnlockClient: E, holdToListing: $, newOrderKey: N }] = await Promise.all([import("./bitlogin-shared-CjnXlfWT.js").then((p) => p.db), import("./bitlogin-shared-BpAHiuvX.js")]);
    B(!0);
    const re = w.site(), ee = { pubkey: u, auth: (p) => n.pay.auth(p), open: (p, U) => n.nip44Decrypt(p, U) }, z = b.map((p) => ({ service: p, client: E(p, ee) })), j = Promise.all(z.map(({ client: p }) => p.policy().catch(() => null))), W = () => Date.now() / 1e3;
    let Q = !1;
    const te = (p, U, He) => U === re && w.tookReceipt?.(p, o) ? (w.say({ t: "bought", id: i, receipt: p }), !0) : (w.showsElsewhere?.() ?? Wt) && w.holds?.(o) && w.tookReceipt?.(p, o) ? (w.say({ t: "bought", id: i, receipt: p }), !0) : (Q = !0, !1), pe = (await n.pay.receipts()).receipts.map((p) => ({ receipt: m(p.event, b), via: p.via, title: p.title })).filter((p) => p.receipt?.buyer === u), ne = T(pe.filter((p) => p.receipt.listing === o).map((p) => p.receipt), { buyer: u, listing: o, now: W() });
    if (ne) {
      const p = pe.find((U) => U.receipt.event.id === ne.event.id);
      if (te(ne.event, p?.via ?? "", p?.title ?? "")) return;
    }
    const X = await j, Ie = typeof document < "u" && nt(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((p) => p.trim()).filter(Boolean).slice(0, 3) : [], Oe = await n.pay.listing(o, [...Ie, ...X.flatMap((p) => p?.relays ?? [])]), O = c(Oe.event, o, b);
    if (!O) return k(i, Oe.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : Oe.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (O.shared) return k(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (G(O)) return k(i, `This is listed at ${ge(O.priceSats)}, under the ${ge(D)} that is the least anything in a world is sold for. Nothing was spent.`);
    const ve = z.findIndex(({ service: p }) => p.pubkey === O.service.pubkey), oe = X[ve];
    if (!oe) return k(i, `${_e(O.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (oe.sandbox) return k(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const M = z[ve].client, ke = (await M.receipts().catch(() => [])).find((p) => p.status === "active" && v(p.receipt, { buyer: u, listing: O.coordinate, now: W() }));
    if (ke && (await n.pay.keep([{ event: ke.receipt.event, title: O.title, via: "" }]).catch(() => null), te(ke.receipt.event, "", O.title)))
      return;
    const be = await H(n);
    let d = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((p) => p.listing === O.coordinate && p.service === O.service.endpoint) ?? null, Y = null;
    try {
      Y = d ? await M.resume(O, d.order) : null, d && !Y && (await n.pay.dropOrder(d.order).catch(() => null), d = null);
    } catch (p) {
      if (p?.code !== "withdrawn") throw p;
      return d && await n.pay.dropOrder(d.order).catch(() => null), k(i, `${d?.title || O.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${_e(O.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const Se = d?.key ?? N();
    try {
      Y ??= await M.quote(O, Se, "");
    } catch (p) {
      if (Q) return k(i, "This isn't for sale just now. Nothing was spent.");
      throw p;
    }
    if ($(Y, O, { client: "", ...u ? { buyer: u } : {}, fee: oe.fee }), be.state().mints.length === 0) return k(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const le = Y.legs.filter((p) => p.status !== "settled"), he = /* @__PURE__ */ new Map();
    let P = 0;
    for (const p of le) {
      const U = await be.quote(p.invoice);
      if (U.amount !== p.sats) return k(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      he.set(p.hash, U), P += U.feeReserve;
    }
    const ae = le.reduce((p, U) => p + U.sats, 0);
    if (be.balance() < ae + P) return k(i, `This needs up to ${ge(ae + P)}, and you hold ${ge(be.balance())}. Add sats, then ask again.`);
    const Be = await n.pay.profile(O.seller).catch(() => ({ name: "" })), Ve = { what: "buy", id: i, listing: O, plan: Y, client: M, key: Se, quotes: he, ...Q ? { held: !0 } : {} };
    return w.say({
      t: "confirm",
      id: i,
      confirm: R.issue(Ve),
      what: "buy",
      title: O.title,
      seller: Be.name,
      sellerKey: O.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: ae,
      total: Y.totalSats,
      fee: P,
      service: _e(O.service.endpoint),
      mint: _e([...he.values()][0]?.mint ?? ""),
      lasts: O.termSeconds ?? 0,
      lines: Y.legs.map((p) => ({ role: p.role, sats: p.sats, paid: p.status === "settled", ...p.label ? { label: p.label } : {} }))
    });
  }, we = async (n, i, o) => {
    if (o.held) return k(i);
    const { completePurchase: u } = await import("./bitlogin-shared-BpAHiuvX.js"), { listing: b, plan: T, client: c } = o, m = w.site(), v = await H(n);
    try {
      await n.pay.keepOrder({ listing: b.coordinate, order: T.order, key: o.key, service: b.service.endpoint, title: b.title, via: m, client: "" });
    } catch {
      return k(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let G = 0;
    try {
      const D = await u({
        client: c,
        listing: b,
        plan: T,
        pay: async (E) => {
          const $ = o.quotes.get(E.hash) ?? await v.quote(E.invoice);
          if ($.amount !== E.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const N = await v.pay($);
          return G += N.paid + N.fee, N;
        }
      });
      return await n.pay.keep([{ event: D.receipt.event, title: b.title, via: m }]).catch(() => null), await n.pay.dropOrder(T.order).catch(() => null), fe(n, G), w.tookReceipt?.(D.receipt.event, b.coordinate) ? w.say({ t: "bought", id: i, receipt: D.receipt.event, ...D.delivery ? { delivery: D.delivery } : {} }) : k(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (D) {
      fe(n, G);
      const E = D;
      return E?.name === "PartPaidError" && E.cause_?.code === "withdrawn" ? k(i, `${ge(E.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : E?.name === "PartPaidError" ? k(i, `${ge(E.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : E?.code === "receipt" || E?.code === "delivery" ? k(i, `${E.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (T.legs.every(($) => $.status !== "settled") && await n.pay.dropOrder(T.order).catch(() => null), k(i, String(E?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, me = async (n, i, o) => {
    let u = o;
    if (u.kind === 5) {
      const c = Gt(u.tags);
      if (!c) return k(i, Me);
      const m = await n.vrDelete(c, u.content, !0), v = Ze(u);
      return w.say({ t: "confirm", id: i, confirm: R.issue({ what: "delete", id: i, ids: c, reason: u.content }), what: "sign", title: v.title, warning: v.warning, words: m.lines });
    }
    let b;
    if (u.kind === 0) {
      const c = await Promise.race([n.profileContent(), new Promise((v) => setTimeout(() => v(null), 5e3))]).catch(() => null);
      if (!c?.answered) return k(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${Me[0].toLowerCase()}${Me.slice(1)}`);
      b = c.content ?? "{}";
      const m = It(u.content, b);
      if (m === null) return k(i, Me);
      u = { ...u, content: m };
    }
    await n.vrProposeCheck(u);
    const T = Ze(u, b);
    return w.say({ t: "confirm", id: i, confirm: R.issue({ what: "sign", id: i, event: u }), what: "sign", title: T.title, warning: T.warning, words: T.lines });
  }, Ge = async (n, i) => {
    const o = w.pubkey?.() ?? null, u = w.site(), b = (X) => k(i.id, X);
    if (!o || !K()) return k(i.id);
    B(!0);
    const { world: T, change: c, key: m } = i, v = i.list ?? null, G = dt(c);
    let D = null;
    try {
      const X = await fetch(`${u}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      D = X.ok ? await X.json() : null;
    } catch {
      D = null;
    }
    const E = rt(D, u, T);
    if (!E) return b("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!E.keepers.includes(o)) return b("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (m === o) return b("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const $ = v ? ot(v, { root: [o] }) : null;
    if (v && (!$?.ok || $.subject !== T || $.scope !== G)) return b("The list this world handed over isn't your list for it. Nothing was changed.");
    const [N, re] = await Promise.all([n.guests.find(T, G).catch(() => ({ event: null, answered: !1 })), n.pay.profile(m).catch(() => ({ name: "" }))]), ee = v;
    if (N.event && (!ee || N.event.id !== ee.id) && (!ee || N.event.created_at >= (ee.created_at ?? 0))) return b("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const z = lt($?.ok ? $.entries : [], c, m);
    if (!z) return b("That changes nothing: they are already as asked. Nothing was changed.");
    const j = re.name || "an account with no name", W = E.d, Q = G === "user-allow" ? "guest" : "block", te = !v, pe = [
      `${j} (${m.slice(0, 8)}…${m.slice(-4)})`,
      `Your ${Q} list for ${W} will name ${z.length} ${z.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...te ? [`No ${Q} list for ${W} was found${N.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${j}.`] : []
    ], ne = { what: "list", id: i.id, world: T, scope: G, after: z, ...ee?.created_at !== void 0 ? { replaces: ee.created_at } : {}, ask: { world: T, change: c, key: m, list: v } };
    return w.say({
      t: "confirm",
      id: i.id,
      confirm: R.issue(ne),
      what: "list",
      title: { allow: `Let ${j} into ${W}?`, unallow: `Take ${j} off the list for ${W}?`, block: `Block ${j} from ${W}?`, unblock: `Unblock ${j} in ${W}?` }[c],
      words: pe,
      ...te ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      _ = null, r = null, s.clear(), V = null, B(!1);
    },
    async handle(n) {
      const i = w.signer();
      if (!i) return k(n.id);
      try {
        if (n.t === "walletState") return w.say({ ...J(await H(i)), id: n.id });
        if (n.t === "walletReceive") {
          const c = await H(i), m = n.mint ?? c.state().mints[0];
          if (!m || !c.state().mints.includes(m)) return k(n.id, "Add a mint on BitLogin's own page first.");
          const v = await c.fund(m, n.sats);
          return s.set(v.quote, v), w.say({ t: "invoice", id: n.id, invoice: v.invoice, quote: v.quote, sats: v.amount });
        }
        if (n.t === "walletClaim") {
          const c = await H(i), m = s.get(n.quote);
          if (!m) return k(n.id);
          const v = await c.claim(m);
          return v && s.delete(n.quote), w.say({ ...J(c), id: n.id, claimed: v });
        }
        if (n.t === "walletSend" || n.t === "pay") return await Pe(i, n.id, n.invoice);
        if (n.t === "buy") return await Ae(i, n.id, n.listing);
        if (n.t === "propose") return await me(i, n.id, n.event);
        if (n.t === "guests") return await Ge(i, n);
        if (n.t === "walletToken") return k(n.id);
        if (n.t === "walletTake") {
          const c = await H(i), { getTokenMetadata: m } = await import("./bitlogin-shared-BooorIKj.js"), v = m(n.token);
          if (!c.state().mints.includes(v.mint)) return k(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const G = { what: "take", id: n.id, token: n.token, sats: Number(v.amount), mint: v.mint };
          return w.say({ t: "confirm", id: n.id, confirm: R.issue(G), what: "take", sats: G.sats, mint: G.mint });
        }
        if (n.t === "filesList") return w.say({ t: "files", id: n.id, files: await Z(i) });
        if (n.t === "file-pick") {
          const c = await Z(i);
          return w.say({ t: "confirm", id: n.id, confirm: R.issue({ what: "pick", id: n.id, files: c.map((m) => m.id) }), what: "pick", files: c });
        }
        if (n.t === "fileOpen") {
          const m = await (await S(i)).get(n.file);
          return w.say({ t: "file", id: n.id, name: m.name, type: m.type, bytes: m.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await F(i, n);
        const o = R.answer(n.confirm, n.yes);
        if (!o) return k(n.id, "Nothing was done.");
        if (o.what === "pay") {
          const c = await (await H(i)).pay(o.quoted);
          return fe(i, c.paid + c.fee), w.say({ t: "paid", id: n.id, ...c.preimage ? { preimage: c.preimage } : {} });
        }
        if (o.what === "buy") return await we(i, n.id, o);
        if (o.what === "delete") {
          const c = w.pubkey?.() ?? null, v = (await i.vrDelete(o.ids, o.reason)).event, G = v ? v.tags.filter((D) => D[0] === "e").map((D) => D[1]) : [];
          return !v || !Ee(v) || v.pubkey !== c || v.kind !== 5 || JSON.stringify(G) !== JSON.stringify(o.ids) || v.tags.some((D) => D[0] === "a") ? k(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: v });
        }
        if (o.what === "sign") {
          const c = w.pubkey?.() ?? null, m = await i.signEvent({ kind: o.event.kind, content: o.event.content, tags: o.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Ee(m) && m.pubkey === c && m.kind === o.event.kind && m.content === o.event.content && JSON.stringify(m.tags) === JSON.stringify(o.event.tags) && Math.abs(m.created_at - Date.now() / 1e3) < 600 ? w.say({ t: "signed", id: n.id, event: m }) : k(n.id, "Nothing was done.");
        }
        if (o.what === "list") {
          const c = w.pubkey?.() ?? null, m = await i.guests.sign(o.world, o.scope, o.after, o.replaces);
          return !c || !tt(m, { pubkey: c, ...o.ask, now: Date.now() / 1e3 }) ? k(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: m });
        }
        if (o.what === "pick") {
          if (!n.file || !o.files.includes(n.file)) return k(n.id, "Nothing was done.");
          const c = await (await S(i)).get(n.file);
          return w.say({ t: "file", id: n.id, name: c.name, type: c.type, bytes: c.bytes });
        }
        if (o.what === "take") {
          const c = await H(i);
          return await c.receive(o.token), w.say({ ...J(c), id: n.id });
        }
        const u = await S(i), b = await u.worldFolder(w.site()), T = await u.put(b.id, { name: o.name, type: o.type, bytes: o.bytes }, { private: o.private });
        return w.say({ t: "file-saved", id: n.id, name: T.name, size: T.size, private: !!T.key });
      } catch (o) {
        return k(n.id, String(o?.message || Ce).slice(0, 200));
      }
    }
  };
}
function jt(w) {
  let _ = null;
  return {
    for(r, h) {
      if (!_ || _.nonce !== r || _.from !== h) {
        const s = w(), R = { nonce: r, from: h, key: s };
        _ = R, s.catch(() => {
          _ === R && (_ = null);
        });
      }
      return _.key;
    },
    forget() {
      _ = null;
    }
  };
}
const Qt = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, Xt = { follows: "People", messages: "Messages", items: "Your bag" }, Zt = "It may", en = "Worth a second look", tn = { burst: 10, perMs: 6e4, hourly: 60 }, nn = 5 * 6e4;
function dn(w = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const _ = location.origin;
  let r = Ue(location.ancestorOrigins?.[0] ?? ""), h = null, s = null, R = null, k = null, q = !1, K = null, I = null, B = 0, V = !1, ue = L();
  const fe = { burst: ce.passBurst, perMs: ce.perMs, hourly: ce.passHourly };
  let H = L(fe), S = null, J = null, Pe = !1, F = [], Z = [], Ae = null;
  const we = it();
  let me = null;
  const Ge = L(ie);
  let n = !1, i = { quiet: L(de.quiet), public: L(de.public), sensitive: L(de.sensitive), read: L(de.read) };
  const o = (l = [], t = []) => ({
    quiet: L(de.quiet),
    public: L(de.public, l),
    sensitive: L(de.sensitive, t),
    read: L(de.read)
  });
  let u = null;
  const b = { look: L(ie), sign: L(ie), wallet: L(ie), pay: L(ie), tip: L(ie), buy: L(ie), guests: L(tn), save: L(ie), pick: L(ie) }, T = () => {
    if (!u) return;
    clearTimeout(u.timer);
    const { id: l } = u;
    u = null, r && window.parent.postMessage(Fe({ t: "refused", id: l }), r);
  };
  let c = null;
  const m = jt(() => W().then((l) => l.beginHandoff()));
  let v = null, G = !1, D = null;
  const E = nt(_) ? ut(document.documentElement.dataset.unlockService) : null, $ = E ? [...xe, E] : xe;
  let N = [];
  const re = () => {
    V && s && r && h?.holdReceipts(r, N).catch(() => {
    });
  }, ee = async () => {
    N = [], !(!s || !r || !h) && (N = Ne(await h.heldReceipts(r).catch(() => []), s, $));
  }, z = () => {
    N = [];
  }, j = (l) => s ? Et(N.map((t) => We(t, $)).filter((t) => !!t), { buyer: s, listing: l, now: Date.now() / 1e3 }) : null, W = async () => {
    if (h) return h;
    const l = await Xe(w);
    return h ? (l.destroy(), h) : (l.onSignedOut(() => {
      h === l && (ne(nn), d(P()));
    }), l.onTakenBack(() => {
      h === l && (ne(), d(P()));
    }), h = l);
  };
  let Q = null;
  const te = () => {
    const l = Q;
    Q = null, l && l.watchTakenBack(!1).catch(() => {
    });
  }, pe = () => {
    if (document.visibilityState !== "visible" || !h || !s || !V || M || !r || R) return te();
    Q !== h && (Q = h, h.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? pe() : te());
  const ne = (l) => {
    T(), te();
    const t = h;
    h = null, m.forget(), s = null, K = null, I = null, B = 0, V = !1, S = null, N = [], R = null, k = null, q = !1, l && t ? setTimeout(() => t.destroy(), l) : t?.destroy();
  }, X = async (l = !1) => {
    const t = h;
    if (!t || !s || !V || !r) return;
    const e = await t.checkTakenBack(r, l).catch(() => "ok");
    if (!(e === "ok" || h !== t)) {
      if (e === "vr-off")
        return q = !1, ae.reset(), d(P());
      ne(), d(P());
    }
  };
  let Ie = null;
  const Oe = L(ie), O = () => {
    T(), te();
    const l = h, t = r, e = ye(r) || void 0;
    return h = null, s = null, K = null, I = null, B = 0, V = !1, S = null, F = [], M = !1, R = null, k = null, q = !1, z(), l ? (t ? l.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (l.destroy(), le())) : Promise.resolve();
  };
  let ve = null, oe = !1, M = !1, Re = null;
  const ke = async (l = !1) => {
    if (!r) return;
    const t = await (await W()).restoreSignerGrant(r, ye(r) || void 0, l, oe);
    t && (M = t.guest === !0, R = t.deviceGrant ?? null, q = t.vr === !0, Ae = t.family ?? t.memberOf ?? null, k = t.devicePubkey ?? null, s = t.pubkey, K = t.name ?? null, I = t.profile ?? null, B = t.until, V = !M, S = t.permissions ?? null, F = S ? [] : t.more ?? [], S ? i = o(t.signed, t.signedSensitive) : ue = L(ce, t.signed), t.check === "overdue" ? await X() : t.check === "due" && X(), H = L(fe, t.signedPass), await ee(), pe());
  }, be = async () => {
    if (!r) return;
    const l = await W();
    if (!await l.onOwnStorage()) return;
    const t = ye(r) || void 0;
    let e = null;
    try {
      const y = await l.liftReady(r, t);
      if (!y.to) return;
      e = await Xe({ ...w, ownStorage: !1 });
      const x = await e.liftSeal({ site: r, ...t ? { family: t } : {}, to: y.to, grant: y.grant, familyGrant: y.familyGrant, guest: y.guest });
      if (!x) return;
      const g = await l.liftOpen({ site: r, ...t ? { family: t } : {}, sealed: x });
      await e.liftDone({ site: r, ...t ? { family: t } : {}, kept: g.kept, guest: g.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, Le = () => ve ??= (async () => {
    try {
      await be().catch(() => {
      }), await ke(), Re = s ? null : await (await W()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), d = (l) => {
    r && window.parent.postMessage(Fe(l), r);
  }, Y = async () => {
    ae.reset(), ne(), M = !1, F = [], ve = null, await Le();
  };
  let Se = null;
  const le = () => {
    r && Se?.postMessage({ site: r });
  };
  Ct().catch(() => null).then((l) => {
    const t = l?.BroadcastChannel ? l.BroadcastChannel("bitlogin-signer:v1") : typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1");
    t && (Se = t, Se.onmessage = (e) => {
      !r || e.data?.site !== r || !ve || Y().then(() => d(P()));
    });
  });
  const he = () => !!s && !R && !S && !!r && _t(ye(r)) && (M || q && Ae === ye(r)), P = (l) => (s && Date.now() / 1e3 >= B && O(), {
    t: "state",
    ...l ? { id: l } : {},
    unlocked: !!s,
    ...s ? { pubkey: s, until: B, remembered: V } : {},
    ...s && M ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...s && (I?.name || K) ? { name: I?.name || K } : {},
    ...s && I?.picture ? { picture: I.picture } : {},
    ...s && I?.about ? { about: I.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...s && !M && I?.banner ? { banner: I.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...s && S ? { permissions: S } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...s && !S && F.length ? { more: F } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...S ? {} : { offers: [...Mt] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!s && Re ? { known: Re } : {},
    ...s && R ? { device: !0 } : {},
    ...s && q ? { vr: qt.filter((t) => (t !== "buy" || Ke(_)) && (t !== "lists" || qe)) } : {},
    ...he() ? { allowInVr: !0 } : {}
  }), ae = zt({
    signer: () => h,
    site: () => r,
    say: d,
    pubkey: () => s,
    services: () => $,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (l) => j(l) !== null,
    tookReceipt: (l, t) => {
      const e = We(l, $);
      return !s || !e || !Qe(e, { buyer: s, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (N = Ne([e.event, ...N.filter((y) => y.id !== e.event.id)], s, $), re(), !0);
    }
  }), Be = async (l) => {
    const t = Ue(l.origin);
    if (!t || (r ||= t, t !== r)) return;
    const e = ft(l.data);
    if (!e || e.t === "buy" && !Ke(_)) return;
    if (await Le(), e.t === "state") return d(P(e.id));
    if (e.t === "lock")
      return await O(), d(P(e.id));
    if (e.t === "wantFamily")
      return n = !!e.family && e.family === ye(r) && wt(e.family), e.guest && n && !s && !Re && await ke(!0).catch(() => {
      }), d({ ...P(e.id), familyTaken: n, ...e.guest ? { guestTaken: n && M && !!s } : {} });
    if (e.t === "wantMore")
      return Z = e.more, d(P(e.id));
    if (e.t === "want") {
      const a = Ye(r, e.permissions);
      return J = a ? e.permissions : null, Pe = !a, a && !oe && (oe = !0, S || await Y()), d({ ...P(e.id), taken: a });
    }
    if (e.t === "pairCancel")
      return Ie?.id, e.id, d(P(e.id));
    if (e.t === "pair")
      return d({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const a = (f) => d({ t: "refused", id: e.id, ...f ? { why: f } : {} });
      if (!r || !(e.t === "carrySeal" ? pt : ht).includes(r)) return a("address");
      try {
        const f = await W();
        if (e.t === "carryReady") return d({ t: "carryTo", id: e.id, to: await f.carryReady(r) });
        if (e.t === "carrySeal") return d({ t: "carrySealed", id: e.id, sealed: await f.carrySeal(r, e.to) });
        const A = await f.carryOpen(r, e.sealed);
        return d({ t: "carried", id: e.id, pubkey: A });
      } catch (f) {
        const A = f.code;
        return a(typeof A == "string" && A.startsWith("carry-") ? A.slice(6) : void 0);
      }
    }
    const y = () => d({ t: "refused", id: e.id });
    if (s && Date.now() / 1e3 >= B && O(), !h || !s) return y();
    if (R && e.t !== "pass") return d({ t: "refused", id: e.id, words: Bt });
    if (e.t === "vrOff")
      return q && (q = !1, ae.reset(), await h.vrOff().catch(() => {
      }), le()), d(P(e.id));
    if (e.t === "allow") {
      const a = J && oe && !M ? J : null, f = a ? [] : Z.filter((se) => !F.includes(se));
      if (!he() || (a ? yt(a) || !Ye(r, a) : !f.length) || !Ge.take(Date.now())) return y();
      const A = I?.name || K || (M ? "Guest" : ""), De = gt(s);
      me && we.forget(me), me = we.issue({ site: r, more: f, ...a ? { app: a } : {} });
      const Te = a ? mt(a, r) : null;
      return d({
        t: "confirm",
        id: e.id,
        confirm: me,
        what: "allow",
        site: r,
        lines: Te ? [...Te.ordinary.map((se) => ({ group: Zt, words: se })), ...Te.sensitive.map((se) => ({ group: en, words: se, sensitive: !0 }))] : f.map((se) => ({ group: Xt[se], words: Qt[se], ...se === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: A || `${De.slice(0, 12)}…`, short: `${De.slice(0, 12)}…`, ...I?.picture ? { picture: I.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && we.has(e.confirm)) {
      const a = e.yes && e.answer === "allow" && e.account === 1, f = we.answer(e.confirm, a);
      if (!f && we.has(e.confirm)) return y();
      if (!f || !he() || f.site !== r) return d(P(e.id));
      if (f.app)
        return await h.vrAllowApp(f.app).catch(() => !1) && (await Y(), le()), d(P(e.id));
      try {
        F = await h.vrAllowMore(f.more);
      } catch {
        return d(P(e.id));
      }
      return Z = Z.filter((A) => !F.includes(A)), le(), d(P(e.id));
    }
    if (Ut(e))
      return !q || S ? d({ t: "refused", id: e.id, words: Ce }) : ae.handle(e);
    if (e.t === "have") {
      if (e.listings) return d({ t: "receipts", id: e.id, receipts: s ? vt(N, e.listings, s, $, Date.now() / 1e3) : [] });
      const a = e.listing ? j(e.listing) : null;
      return d(a ? { t: "receipt", id: e.id, receipt: a.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const a = (De, Te) => d({ t: "refused", id: e.id, ...De ? { why: De } : {}, ...Te ? { words: Te } : {} });
      if (!s) return a();
      if (M) return a("guest");
      if (q && !S) return a(void 0, kt.inVr);
      const f = bt(e.look, e.model);
      if ("why" in f) return a(f.why);
      if (!b.look.take(Date.now())) return a("slow");
      T();
      const A = e.id;
      return u = { id: A, ask: { what: "look", event: St(f.parts, f.model, Date.now() / 1e3) }, timer: setTimeout(() => u?.id === A && T(), Je) }, d({ t: "asking", id: A });
    }
    if (q && !S && Kt(e) && (e.t !== "guests" || qe)) {
      const a = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, f = e.t === "propose" ? ze(e.event, r, Date.now() / 1e3) : null;
      return !s || e.t === "propose" && !f || !b[a].take(Date.now()) ? y() : ae.handle(f ? { t: "propose", id: e.id, event: f } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const a = S && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? S ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((A) => A ? { what: "sign", event: A } : null)(ze(e.event, r, Date.now() / 1e3));
      if (!a || !b[a.what].take(Date.now())) return y();
      T();
      const f = e.id;
      return u = { id: f, ask: a, timer: setTimeout(() => u?.id === f && T(), Je) }, d({ t: "asking", id: f });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!S || e.t !== "encrypt" && !i.read.take(Date.now())) return y();
      try {
        const a = e.t === "read" ? await h.appDecryptEvent(e.event) : e.t === "encrypt" ? await h.appEncrypt(e.peer, e.text, e.scheme) : await h.appDecrypt(e.peer, e.text, e.scheme);
        return d({ t: "text", id: e.id, text: a });
      } catch {
        return y();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (S) return y();
      try {
        if (e.t === "find") return d({ t: "found", id: e.id, d: await h.worldFind(e.slot) });
        if (e.t === "open") return d({ t: "opened", id: e.id, ...await h.worldOpen(e.event) });
        const a = await h.worldSave(e.slot, e.data);
        return a.pubkey !== s ? y() : d({ t: "signed", id: e.id, event: a });
      } catch {
        return y();
      }
    }
    if (e.t === "follow") {
      if (S || !F.includes("follows")) return y();
      try {
        const a = await h.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return a.pubkey !== s ? y() : d({ t: "signed", id: e.id, event: a });
      } catch {
        return y();
      }
    }
    if (e.t === "bagAdd") {
      if (S || !(M || F.includes("items"))) return y();
      const a = (A) => d({ t: "refused", id: e.id, why: A }), f = Tt(await Yt(r)).find((A) => A.item === e.item);
      if (!f) return a("item");
      try {
        const A = await h.worldBagAdd(e.item, e.bag, f.relays);
        return "why" in A ? a(A.why) : A.event.pubkey !== s ? y() : d({ t: "bagAdded", id: e.id, event: A.event, ...A.had ? { had: !0 } : {} });
      } catch {
        return y();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (S) return y();
      try {
        const a = e.t === "score" ? await h.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await h.worldAchieve(e.world, e.achievement, e.title);
        return a.pubkey !== s ? y() : d({ t: "signed", id: e.id, event: a });
      } catch {
        return y();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (S || !F.includes("messages")) return y();
      try {
        if (e.t === "messagesAuth") {
          if (M) return y();
          const f = await h.messagesAuth(e.relay, e.challenge);
          return f.pubkey !== s || f.kind !== 22242 ? y() : d({ t: "signed", id: e.id, event: f });
        }
        if (e.t === "unwrap") return d({ t: "message", id: e.id, message: await h.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const f = await h.worldReach(e.relays);
          return f.pubkey !== s ? y() : d({ t: "signed", id: e.id, event: f });
        }
        const a = await h.worldSeal(e.to, e.text);
        return a.message.pubkey !== s || a.seals.some((f) => f.pubkey !== s) ? y() : d({ t: "sealed", id: e.id, message: a.message, seals: a.seals });
      } catch {
        return y();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (S) return y();
      try {
        if (e.t === "sessionsAuth") {
          const f = await h.sessionsAuth(e.relay, e.challenge);
          return f.pubkey !== s || f.kind !== 22242 ? y() : d({ t: "signed", id: e.id, event: f });
        }
        if (e.t === "sessionsSeal") {
          const f = await h.sessionsSeal(e.to, e.text, e.replyTo);
          return f.message.pubkey !== s || f.seals.some((A) => A.pubkey !== s) ? y() : d({ t: "sessionsSealed", id: e.id, message: f.message, seals: f.seals });
        }
        const a = await h.sessionsOpen(e.event);
        return "refused" in a ? d({ t: "refused", id: e.id, ...a.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : d({ t: "sessionsMessage", id: e.id, message: a.message });
      } catch {
        return y();
      }
    }
    if (e.t === "pass") {
      if (!At(S) || e.session === s || !H.take(Date.now())) return y();
      try {
        const a = await h.roomPass(e.session);
        if (a.pubkey !== (R ? k : s)) return y();
        d({ t: "signed", id: e.id, event: a, ...R ? { device: R } : {} }), h.touchSignerGrant(r, ue.times(), void 0, H.times()).catch(() => {
        });
      } catch {
        y();
      }
      return;
    }
    const x = Date.now(), g = S ? Ot(S, e.event, r, x / 1e3) : M ? Rt(e.event, r, x / 1e3) : Lt(e.event, r, x / 1e3);
    if (!g) return y();
    const C = S ? Dt(g.kind) : null;
    if (!(C ? i[C] : ue).take(x)) return y();
    try {
      const a = await h.signEvent(g);
      if (a.pubkey !== s) return y();
      d({ t: "signed", id: e.id, event: a }), C ? C !== "quiet" && h.touchSignerGrant(r, i.public.times(), i.sensitive.times()).catch(() => {
      }) : h.touchSignerGrant(r, ue.times()).catch(() => {
      });
    } catch {
      y();
    }
  }, Ve = async (l, t, e) => {
    if (t.app && t.app.site !== r || t.site && t.site !== r) throw new Error("for another site");
    if (t.family && t.family !== ye(r)) throw new Error("for another family");
    I = t.profile ?? null, M = !1, R = t.deviceGrant ?? null, q = t.vr === !0, Ae = t.family ?? null, k = t.devicePubkey ?? null, S = t.app?.permissions ?? null, F = S || t.family ? [] : t.more ?? [], i = o(), s = t.pubkey, K = e ?? null, ue = L(), H = L(fe), T(), z();
    const y = Math.floor(Date.now() / 1e3);
    B = t.remember ? F.includes("messages") ? y + ce.messagesSec : ce.openUntil : y + ce.visitSec, R && (B = Math.min(B, Number(R.tags.find((x) => x[0] === "expiration")?.[1]) || 0)), V = t.remember === !0 && await l.keepSignerGrant({ site: r, until: B, ...K ? { name: K } : {} }).catch(() => !1), G = t.remember === !0 && !V, le(), V || (B = Math.min(B, Math.floor(Date.now() / 1e3) + ce.visitSec)), re();
  }, p = async (l) => {
    const t = Pt(l.data);
    if (!t || !l.source) return;
    const e = (g) => l.source.postMessage($t(g), _);
    if (t.t === "hello") {
      if (!r) return;
      await Le();
      try {
        const g = await m.for(t.nonce, l.source);
        c = { nonce: t.nonce, from: l.source }, D = c, e({ t: "frame", nonce: t.nonce, world: r, recipient: g, ...M && s ? { guest: !0 } : {}, ...q && s ? { vr: !0 } : {}, ...J ? { wants: J } : {}, ...Pe ? { turnedDown: !0 } : {}, ...!J && Z.length ? { more: Z } : {}, ...!J && s && !S && F.length ? { has: F } : {}, ...n && !Z.length ? { family: !0 } : {}, ...s && u ? { ask: u.ask, pubkey: s } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!c || c.nonce !== t.nonce || c.from !== l.source || t.world !== r) return;
      const g = u;
      if (!g || !s) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(g.timer), u = null;
      let C = { t: "refused", id: g.id };
      if (g.ask.what === "wallet" && je(t.wallet) && (C = { t: "wallet", id: g.id, uri: je(t.wallet) }), g.ask.what === "pay" && t.paid?.invoice === g.ask.invoice && (C = { t: "paid", id: g.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), g.ask.what === "tip" && t.tipped?.sats === g.ask.sats && (C = { t: "paid", id: g.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), g.ask.what === "buy" && t.bought) {
        const a = We(t.bought.receipt, $);
        Qe(a, { buyer: s, listing: g.ask.listing, now: Date.now() / 1e3 }) && (C = { t: "bought", id: g.id, receipt: a.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, N = Ne([a.event, ...N.filter((f) => f.id !== a.event.id)], s, $), re());
      }
      if (g.ask.what === "guests" && t.listed && tt(t.listed, { pubkey: s, world: g.ask.world, change: g.ask.change, key: g.ask.key, list: g.ask.list, now: Date.now() / 1e3 }) && (C = { t: "signed", id: g.id, event: t.listed }), g.ask.what === "save" && t.saved && (C = { t: "file-saved", id: g.id, ...t.saved }), g.ask.what === "pick" && t.file && (C = { t: "file", id: g.id, ...t.file }), g.ask.what === "look" && t.event) {
        const a = t.event, f = g.ask.event;
        Ee(a) && a.pubkey === s && a.kind === f.kind && a.content === "" && JSON.stringify(a.tags) === JSON.stringify(f.tags) && Nt(a) && Math.abs(a.created_at - Date.now() / 1e3) < 600 && (C = { t: "signed", id: g.id, event: a });
      }
      if (g.ask.what === "sign" && t.event) {
        const a = t.event, f = g.ask.event;
        Ee(a) && a.pubkey === s && a.kind === f.kind && a.content === f.content && JSON.stringify(a.tags) === JSON.stringify(f.tags) && Math.abs(a.created_at - Date.now() / 1e3) < 600 && (C = { t: "signed", id: g.id, event: a });
      }
      return d(C), e({ t: "done", nonce: t.nonce, ok: C.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed });
    }
    if (t.t === "held") {
      if (!D || D.nonce !== t.nonce || D.from !== l.source || t.world !== r || !s) return;
      N = Ne(t.receipts, s, $), re();
      return;
    }
    if (t.t === "guestSeal") {
      if (!c || c.nonce !== t.nonce || c.from !== l.source || t.world !== r) return;
      const g = M && s && Oe.take(Date.now()) ? await (await W()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: g });
    }
    if (t.t !== "grant") return;
    if (v && v.from === l.source && v.nonce === t.nonce && v.payload === t.sealed.payload) {
      const g = await v.ok;
      return e({ t: "done", nonce: t.nonce, ok: g.ok, ...g.ok && g.forVisit ? { forVisit: !0 } : {} });
    }
    if (!c || c.nonce !== t.nonce || c.from !== l.source || t.world !== r) return;
    c = null;
    const y = (async () => {
      try {
        const g = await W();
        return await Ve(g, await g.acceptHandoff(t.sealed), t.name), { ok: !0, forVisit: G };
      } catch {
        return O(), { ok: !1, forVisit: !1 };
      }
    })();
    v = { from: l.source, nonce: t.nonce, payload: t.sealed.payload, ok: y };
    const x = await y;
    e({ t: "done", nonce: t.nonce, ok: x.ok, ...x.ok && x.forVisit ? { forVisit: !0 } : {} }), d(P());
  }, U = (l) => {
    if (l.source === window.parent) return void Be(l);
    l.origin === _ && l.source !== window && p(l);
  };
  window.addEventListener("message", U);
  const He = setInterval(() => void X(), 36e5);
  return r && (window.parent.postMessage(Fe({ t: "ready" }), r), Le().then(() => {
    s && d(P());
  })), {
    embedded: !0,
    stop() {
      clearInterval(He), window.removeEventListener("message", U), O();
    }
  };
}
export {
  dn as startEmbeddedSigner
};
