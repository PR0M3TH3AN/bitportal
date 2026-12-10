import { z as Ee, a6 as Ze, o as it, y as et, a7 as at, a8 as st, a9 as rt, P as ot, aa as lt, w as Ve, ab as P, ac as le, l as ct, U as He, ad as Be, ae as dt, A as Ue, O as ut, W as xe, af as ft, ag as wt, ah as pt, ai as ht, aj as mt, ak as yt, al as gt, B as vt, I as Ye, D as kt, am as Je, an as bt, ao as St, ap as Tt, aq as At, ar as Ot, as as Rt, at as Lt, au as Ke, k as We, p as ze, av as Ne, C as Dt, aw as Pt, ax as Nt, ay as ee, a as _t, az as ce, aA as Mt } from "./bitlogin-shared-CsT30SkX.js";
import { c as je } from "./bitlogin-shared-B7dxsaI5.js";
import { d as Et, V as _e, k as $t, F as Gt } from "./bitlogin-shared-DQXw3y2z.js";
import { d as Qe, f as ye } from "./bitlogin-shared-Bv4UO2rc.js";
import { c as It, r as Bt, a as tt, V as Wt, b as Fe, d as Ft } from "./bitlogin-shared-D8P5ARUb.js";
import { g as qt } from "./bitlogin-shared-B4PX-w19.js";
const qe = "Do this on BitLogin's own page.", Ct = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), Vt = (w) => Ct.has(w.t), Ht = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Ut = (w) => Ht.has(w.t), ge = (w) => `${w.toLocaleString("en-US")} ${w === 1 ? "sat" : "sats"}`, Me = (w) => {
  try {
    return new URL(w).host;
  } catch {
    return w;
  }
};
function xt(w) {
  const U = nt ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return U ? $e.readWorldFile(U, w) : Promise.resolve(null);
}
const $e = It(typeof location > "u" ? "" : location.origin);
let Xe = !1, nt = null;
function Yt() {
  Xe || typeof globalThis.fetch != "function" || (Xe = !0, nt = globalThis.fetch.bind(globalThis), globalThis.fetch = $e.wrap(globalThis.fetch.bind(globalThis)), Bt(globalThis));
}
function Jt(w) {
  Yt();
  let U = null, o = null, m = [];
  const l = /* @__PURE__ */ new Map(), N = tt(), g = (n, i = qe) => w.say({ t: "refused", id: n, words: i }), W = () => (w.services?.() ?? []).map((n) => n.endpoint), K = () => w.lists?.() ?? Fe, $ = () => K() ? { site: w.site() } : {}, G = (n) => $e.set(n ? { vr: !0, signedIn: !!w.signer(), mints: U?.state().mints ?? [], servers: m, services: W(), ...$() } : null);
  let F = null;
  const de = async (n) => (F && Date.now() - F.at < 6e4 || (F = { sats: await n.pay.settings().then((i) => i.limitSats).catch(() => ot.default), at: Date.now() }), F.sats), ue = (n, i) => i > 0 && setTimeout(() => void n.vrNotice(i).catch(() => {
  }), 0), C = async (n) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-Dzq7IBZq.js"), r = await n.ecash.load();
    $e.set({ vr: !0, signedIn: !0, mints: r.mints, servers: m, services: W(), ...$() });
    const u = U ?? i(n.ecash);
    return await u.open({ check: !1 }), U = u, u;
  }, b = async (n) => {
    if (o) return o;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((u) => u.f);
    m = await n.drive.servers().then((u) => Array.isArray(u) ? u : u?.mine ?? []).catch(() => []), G(!0);
    const r = i(n.drive, { confirmPay: async () => !1 });
    return await r.open(), o = r, r;
  }, j = (n) => {
    const i = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: i.mints.map((r) => ({ mint: r, sats: i.tokens.filter((u) => u.mint === r).reduce((u, k) => u + k.proofs.reduce((S, c) => S + c.amount, 0), 0) })) };
  }, Le = async (n, i, r) => {
    const k = await (await C(n)).quote(r), S = await de(n);
    if (it(k.amount, S)) return g(i, `That is over the ${ge(S)} a site may ask for at once. Do this on BitLogin's own page.`);
    const c = { what: "pay", id: i, quoted: k, sats: k.amount, fee: k.feeReserve };
    return w.say({ t: "confirm", id: i, confirm: N.issue(c), what: "pay", sats: k.amount, fee: k.feeReserve });
  }, I = async (n, i) => {
    await b(n);
    const r = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return w.say({ t: "confirm", id: i.id, confirm: N.issue(r), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, X = async (n) => (await (await b(n)).open()).folders.flatMap((r) => (r.files ?? []).map((u) => ({ id: u.id, name: u.name, size: u.size, type: u.type, private: !!u.key, folder: r.name }))), Ae = async (n, i, r) => {
    const u = w.pubkey?.() ?? null, k = w.services?.() ?? [];
    if (!u || k.length === 0) return g(i);
    const [{ bestReceipt: S, readListing: c, readReceipt: h, receiptGood: y, underFloor: E, LEAST_PRICE_SATS: O }, { createUnlockClient: T, holdToListing: B, newOrderKey: z }] = await Promise.all([import("./bitlogin-shared-CsT30SkX.js").then((d) => d.d8), import("./bitlogin-shared-pIMJ_iJF.js")]);
    G(!0);
    const ke = w.site(), Q = { pubkey: u, auth: (d) => n.pay.auth(d), open: (d, s) => n.nip44Decrypt(d, s) }, q = k.map((d) => ({ service: d, client: T(d, Q) })), x = Promise.all(q.map(({ client: d }) => d.policy().catch(() => null))), V = () => Date.now() / 1e3;
    let te = !1;
    const Z = (d, s, t) => s === ke && w.tookReceipt?.(d, r) ? (w.say({ t: "bought", id: i, receipt: d }), !0) : (w.showsElsewhere?.() ?? Wt) && w.holds?.(r) && w.tookReceipt?.(d, r) ? (w.say({ t: "bought", id: i, receipt: d }), !0) : (te = !0, !1), se = (await n.pay.receipts()).receipts.map((d) => ({ receipt: h(d.event, k), via: d.via, title: d.title })).filter((d) => d.receipt?.buyer === u), we = S(se.filter((d) => d.receipt.listing === r).map((d) => d.receipt), { buyer: u, listing: r, now: V() });
    if (we) {
      const d = se.find((s) => s.receipt.event.id === we.event.id);
      if (Z(we.event, d?.via ?? "", d?.title ?? "")) return;
    }
    const ne = await x, pe = typeof document < "u" && et(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((d) => d.trim()).filter(Boolean).slice(0, 3) : [], he = await n.pay.listing(r, [...pe, ...ne.flatMap((d) => d?.relays ?? [])]), R = c(he.event, r, k);
    if (!R) return g(i, he.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : he.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (R.shared) return g(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (E(R)) return g(i, `This is listed at ${ge(R.priceSats)}, under the ${ge(O)} that is the least anything in a world is sold for. Nothing was spent.`);
    const M = q.findIndex(({ service: d }) => d.pubkey === R.service.pubkey), re = ne[M];
    if (!re) return g(i, `${Me(R.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (re.sandbox) return g(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const me = q[M].client, oe = (await me.receipts().catch(() => [])).find((d) => d.status === "active" && y(d.receipt, { buyer: u, listing: R.coordinate, now: V() }));
    if (oe && (await n.pay.keep([{ event: oe.receipt.event, title: R.title, via: "" }]).catch(() => null), Z(oe.receipt.event, "", R.title)))
      return;
    const p = await C(n);
    let Y = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((d) => d.listing === R.coordinate && d.service === R.service.endpoint) ?? null, H = null;
    try {
      H = Y ? await me.resume(R, Y.order) : null, Y && !H && (await n.pay.dropOrder(Y.order).catch(() => null), Y = null);
    } catch (d) {
      if (d?.code !== "withdrawn") throw d;
      return Y && await n.pay.dropOrder(Y.order).catch(() => null), g(i, `${Y?.title || R.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Me(R.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const be = Y?.key ?? z();
    try {
      H ??= await me.quote(R, be, "");
    } catch (d) {
      if (te) return g(i, "This isn't for sale just now. Nothing was spent.");
      throw d;
    }
    if (B(H, R, { client: "", fee: re.fee }), p.state().mints.length === 0) return g(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const _ = H.legs.filter((d) => d.status !== "settled"), ie = /* @__PURE__ */ new Map();
    let Se = 0;
    for (const d of _) {
      const s = await p.quote(d.invoice);
      if (s.amount !== d.sats) return g(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      ie.set(d.hash, s), Se += s.feeReserve;
    }
    const Oe = _.reduce((d, s) => d + s.sats, 0);
    if (p.balance() < Oe + Se) return g(i, `This needs up to ${ge(Oe + Se)}, and you hold ${ge(p.balance())}. Add sats, then ask again.`);
    const Ie = await n.pay.profile(R.seller).catch(() => ({ name: "" })), Pe = { what: "buy", id: i, listing: R, plan: H, client: me, key: be, quotes: ie, ...te ? { held: !0 } : {} };
    return w.say({
      t: "confirm",
      id: i,
      confirm: N.issue(Pe),
      what: "buy",
      title: R.title,
      seller: Ie.name,
      sellerKey: R.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: Oe,
      total: H.totalSats,
      fee: Se,
      service: Me(R.service.endpoint),
      mint: Me([...ie.values()][0]?.mint ?? ""),
      lasts: R.termSeconds ?? 0,
      lines: H.legs.map((d) => ({ role: d.role, sats: d.sats, paid: d.status === "settled", ...d.label ? { label: d.label } : {} }))
    });
  }, fe = async (n, i, r) => {
    if (r.held) return g(i);
    const { completePurchase: u } = await import("./bitlogin-shared-pIMJ_iJF.js"), { listing: k, plan: S, client: c } = r, h = w.site(), y = await C(n);
    try {
      await n.pay.keepOrder({ listing: k.coordinate, order: S.order, key: r.key, service: k.service.endpoint, title: k.title, via: h, client: "" });
    } catch {
      return g(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let E = 0;
    try {
      const O = await u({
        client: c,
        listing: k,
        plan: S,
        pay: async (T) => {
          const B = r.quotes.get(T.hash) ?? await y.quote(T.invoice);
          if (B.amount !== T.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const z = await y.pay(B);
          return E += z.paid + z.fee, z;
        }
      });
      return await n.pay.keep([{ event: O.receipt.event, title: k.title, via: h }]).catch(() => null), await n.pay.dropOrder(S.order).catch(() => null), ue(n, E), w.tookReceipt?.(O.receipt.event, k.coordinate) ? w.say({ t: "bought", id: i, receipt: O.receipt.event, ...O.delivery ? { delivery: O.delivery } : {} }) : g(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (O) {
      ue(n, E);
      const T = O;
      return T?.name === "PartPaidError" && T.cause_?.code === "withdrawn" ? g(i, `${ge(T.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : T?.name === "PartPaidError" ? g(i, `${ge(T.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : T?.code === "receipt" || T?.code === "delivery" ? g(i, `${T.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (S.legs.every((B) => B.status !== "settled") && await n.pay.dropOrder(S.order).catch(() => null), g(i, String(T?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, ve = async (n, i, r) => {
    let u = r;
    if (u.kind === 5) {
      const c = Et(u.tags);
      if (!c) return g(i, _e);
      const h = await n.vrDelete(c, u.content, !0), y = Qe(u);
      return w.say({ t: "confirm", id: i, confirm: N.issue({ what: "delete", id: i, ids: c, reason: u.content }), what: "sign", title: y.title, warning: y.warning, words: h.lines });
    }
    let k;
    if (u.kind === 0) {
      const c = await Promise.race([n.profileContent(), new Promise((y) => setTimeout(() => y(null), 5e3))]).catch(() => null);
      if (!c?.answered) return g(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${_e[0].toLowerCase()}${_e.slice(1)}`);
      k = c.content ?? "{}";
      const h = $t(u.content, k);
      if (h === null) return g(i, _e);
      u = { ...u, content: h };
    }
    await n.vrProposeCheck(u);
    const S = Qe(u, k);
    return w.say({ t: "confirm", id: i, confirm: N.issue({ what: "sign", id: i, event: u }), what: "sign", title: S.title, warning: S.warning, words: S.lines });
  }, Ge = async (n, i) => {
    const r = w.pubkey?.() ?? null, u = w.site(), k = (ne) => g(i.id, ne);
    if (!r || !K()) return g(i.id);
    G(!0);
    const { world: S, change: c, key: h } = i, y = i.list ?? null, E = lt(c);
    let O = null;
    try {
      const ne = await fetch(`${u}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      O = ne.ok ? await ne.json() : null;
    } catch {
      O = null;
    }
    const T = at(O, u, S);
    if (!T) return k("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!T.keepers.includes(r)) return k("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (h === r) return k("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const B = y ? st(y, { root: [r] }) : null;
    if (y && (!B?.ok || B.subject !== S || B.scope !== E)) return k("The list this world handed over isn't your list for it. Nothing was changed.");
    const [z, ke] = await Promise.all([n.guests.find(S, E).catch(() => ({ event: null, answered: !1 })), n.pay.profile(h).catch(() => ({ name: "" }))]), Q = y;
    if (z.event && (!Q || z.event.id !== Q.id) && (!Q || z.event.created_at >= (Q.created_at ?? 0))) return k("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const q = rt(B?.ok ? B.entries : [], c, h);
    if (!q) return k("That changes nothing: they are already as asked. Nothing was changed.");
    const x = ke.name || "an account with no name", V = T.d, te = E === "user-allow" ? "guest" : "block", Z = !y, se = [
      `${x} (${h.slice(0, 8)}…${h.slice(-4)})`,
      `Your ${te} list for ${V} will name ${q.length} ${q.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...Z ? [`No ${te} list for ${V} was found${z.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${x}.`] : []
    ], we = { what: "list", id: i.id, world: S, scope: E, after: q, ...Q?.created_at !== void 0 ? { replaces: Q.created_at } : {}, ask: { world: S, change: c, key: h, list: y } };
    return w.say({
      t: "confirm",
      id: i.id,
      confirm: N.issue(we),
      what: "list",
      title: { allow: `Let ${x} into ${V}?`, unallow: `Take ${x} off the list for ${V}?`, block: `Block ${x} from ${V}?`, unblock: `Unblock ${x} in ${V}?` }[c],
      words: se,
      ...Z ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      U = null, o = null, l.clear(), F = null, G(!1);
    },
    async handle(n) {
      const i = w.signer();
      if (!i) return g(n.id);
      try {
        if (n.t === "walletState") return w.say({ ...j(await C(i)), id: n.id });
        if (n.t === "walletReceive") {
          const c = await C(i), h = n.mint ?? c.state().mints[0];
          if (!h || !c.state().mints.includes(h)) return g(n.id, "Add a mint on BitLogin's own page first.");
          const y = await c.fund(h, n.sats);
          return l.set(y.quote, y), w.say({ t: "invoice", id: n.id, invoice: y.invoice, quote: y.quote, sats: y.amount });
        }
        if (n.t === "walletClaim") {
          const c = await C(i), h = l.get(n.quote);
          if (!h) return g(n.id);
          const y = await c.claim(h);
          return y && l.delete(n.quote), w.say({ ...j(c), id: n.id, claimed: y });
        }
        if (n.t === "walletSend" || n.t === "pay") return await Le(i, n.id, n.invoice);
        if (n.t === "buy") return await Ae(i, n.id, n.listing);
        if (n.t === "propose") return await ve(i, n.id, n.event);
        if (n.t === "guests") return await Ge(i, n);
        if (n.t === "walletToken") return g(n.id);
        if (n.t === "walletTake") {
          const c = await C(i), { getTokenMetadata: h } = await import("./bitlogin-shared-BooorIKj.js"), y = h(n.token);
          if (!c.state().mints.includes(y.mint)) return g(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const E = { what: "take", id: n.id, token: n.token, sats: Number(y.amount), mint: y.mint };
          return w.say({ t: "confirm", id: n.id, confirm: N.issue(E), what: "take", sats: E.sats, mint: E.mint });
        }
        if (n.t === "filesList") return w.say({ t: "files", id: n.id, files: await X(i) });
        if (n.t === "file-pick") {
          const c = await X(i);
          return w.say({ t: "confirm", id: n.id, confirm: N.issue({ what: "pick", id: n.id, files: c.map((h) => h.id) }), what: "pick", files: c });
        }
        if (n.t === "fileOpen") {
          const h = await (await b(i)).get(n.file);
          return w.say({ t: "file", id: n.id, name: h.name, type: h.type, bytes: h.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await I(i, n);
        const r = N.answer(n.confirm, n.yes);
        if (!r) return g(n.id, "Nothing was done.");
        if (r.what === "pay") {
          const c = await (await C(i)).pay(r.quoted);
          return ue(i, c.paid + c.fee), w.say({ t: "paid", id: n.id, ...c.preimage ? { preimage: c.preimage } : {} });
        }
        if (r.what === "buy") return await fe(i, n.id, r);
        if (r.what === "delete") {
          const c = w.pubkey?.() ?? null, y = (await i.vrDelete(r.ids, r.reason)).event, E = y ? y.tags.filter((O) => O[0] === "e").map((O) => O[1]) : [];
          return !y || !Ee(y) || y.pubkey !== c || y.kind !== 5 || JSON.stringify(E) !== JSON.stringify(r.ids) || y.tags.some((O) => O[0] === "a") ? g(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: y });
        }
        if (r.what === "sign") {
          const c = w.pubkey?.() ?? null, h = await i.signEvent({ kind: r.event.kind, content: r.event.content, tags: r.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Ee(h) && h.pubkey === c && h.kind === r.event.kind && h.content === r.event.content && JSON.stringify(h.tags) === JSON.stringify(r.event.tags) && Math.abs(h.created_at - Date.now() / 1e3) < 600 ? w.say({ t: "signed", id: n.id, event: h }) : g(n.id, "Nothing was done.");
        }
        if (r.what === "list") {
          const c = w.pubkey?.() ?? null, h = await i.guests.sign(r.world, r.scope, r.after, r.replaces);
          return !c || !Ze(h, { pubkey: c, ...r.ask, now: Date.now() / 1e3 }) ? g(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: h });
        }
        if (r.what === "pick") {
          if (!n.file || !r.files.includes(n.file)) return g(n.id, "Nothing was done.");
          const c = await (await b(i)).get(n.file);
          return w.say({ t: "file", id: n.id, name: c.name, type: c.type, bytes: c.bytes });
        }
        if (r.what === "take") {
          const c = await C(i);
          return await c.receive(r.token), w.say({ ...j(c), id: n.id });
        }
        const u = await b(i), k = await u.worldFolder(w.site()), S = await u.put(k.id, { name: r.name, type: r.type, bytes: r.bytes }, { private: r.private });
        return w.say({ t: "file-saved", id: n.id, name: S.name, size: S.size, private: !!S.key });
      } catch (r) {
        return g(n.id, String(r?.message || qe).slice(0, 200));
      }
    }
  };
}
const Kt = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, zt = { follows: "People", messages: "Messages", items: "Your bag" }, jt = "It may", Qt = "Worth a second look", Xt = { burst: 10, perMs: 6e4, hourly: 60 }, Zt = 5 * 6e4;
function on(w = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const U = location.origin;
  let o = Ve(location.ancestorOrigins?.[0] ?? ""), m = null, l = null, N = null, g = null, W = !1, K = null, $ = null, G = 0, F = !1, de = P();
  const ue = { burst: le.passBurst, perMs: le.perMs, hourly: le.passHourly };
  let C = P(ue), b = null, j = null, Le = !1, I = [], X = [], Ae = null;
  const fe = tt();
  let ve = null;
  const Ge = P(ee);
  let n = !1, i = { quiet: P(ce.quiet), public: P(ce.public), sensitive: P(ce.sensitive), read: P(ce.read) };
  const r = (s = [], t = []) => ({
    quiet: P(ce.quiet),
    public: P(ce.public, s),
    sensitive: P(ce.sensitive, t),
    read: P(ce.read)
  });
  let u = null;
  const k = { look: P(ee), sign: P(ee), wallet: P(ee), pay: P(ee), tip: P(ee), buy: P(ee), guests: P(Xt), save: P(ee), pick: P(ee) }, S = () => {
    if (!u) return;
    clearTimeout(u.timer);
    const { id: s } = u;
    u = null, o && window.parent.postMessage(Be({ t: "refused", id: s }), o);
  };
  let c = null, h = null, y = null;
  const E = et(U) ? ct(document.documentElement.dataset.unlockService) : null, O = E ? [...He, E] : He;
  let T = [];
  const B = () => {
    F && l && o && m?.holdReceipts(o, T).catch(() => {
    });
  }, z = async () => {
    T = [], !(!l || !o || !m) && (T = Ne(await m.heldReceipts(o).catch(() => []), l, O));
  }, ke = () => {
    T = [];
  }, Q = (s) => l ? _t(T.map((t) => We(t, O)).filter((t) => !!t), { buyer: l, listing: s, now: Date.now() / 1e3 }) : null, q = async () => {
    if (m) return m;
    const s = await je(w);
    return m ? (s.destroy(), m) : (s.onSignedOut(() => {
      m === s && (Z(Zt), p(_()));
    }), s.onTakenBack(() => {
      m === s && (Z(), p(_()));
    }), m = s);
  };
  let x = null;
  const V = () => {
    const s = x;
    x = null, s && s.watchTakenBack(!1).catch(() => {
    });
  }, te = () => {
    if (document.visibilityState !== "visible" || !m || !l || !F || M || !o || N) return V();
    x !== m && (x = m, m.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? te() : V());
  const Z = (s) => {
    S(), V();
    const t = m;
    m = null, l = null, K = null, $ = null, G = 0, F = !1, b = null, T = [], N = null, g = null, W = !1, s && t ? setTimeout(() => t.destroy(), s) : t?.destroy();
  }, se = async (s = !1) => {
    const t = m;
    if (!t || !l || !F || !o) return;
    const e = await t.checkTakenBack(o, s).catch(() => "ok");
    if (!(e === "ok" || m !== t)) {
      if (e === "vr-off")
        return W = !1, ie.reset(), p(_());
      Z(), p(_());
    }
  };
  let we = null;
  const ne = P(ee), pe = () => {
    S(), V();
    const s = m, t = o, e = ye(o) || void 0;
    return m = null, l = null, K = null, $ = null, G = 0, F = !1, b = null, I = [], M = !1, N = null, g = null, W = !1, ke(), s ? (t ? s.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (s.destroy(), H())) : Promise.resolve();
  };
  let he = null, R = !1, M = !1, re = null;
  const me = async (s = !1) => {
    if (!o) return;
    const t = await (await q()).restoreSignerGrant(o, ye(o) || void 0, s, R);
    t && (M = t.guest === !0, N = t.deviceGrant ?? null, W = t.vr === !0, Ae = t.family ?? t.memberOf ?? null, g = t.devicePubkey ?? null, l = t.pubkey, K = t.name ?? null, $ = t.profile ?? null, G = t.until, F = !M, b = t.permissions ?? null, I = b ? [] : t.more ?? [], b ? i = r(t.signed, t.signedSensitive) : de = P(le, t.signed), t.check === "overdue" ? await se() : t.check === "due" && se(), C = P(ue, t.signedPass), await z(), te());
  }, Ce = async () => {
    if (!o) return;
    const s = await q();
    if (!await s.onOwnStorage()) return;
    const t = ye(o) || void 0;
    let e = null;
    try {
      const a = await s.liftReady(o, t);
      if (!a.to) return;
      e = await je({ ...w, ownStorage: !1 });
      const D = await e.liftSeal({ site: o, ...t ? { family: t } : {}, to: a.to, grant: a.grant, familyGrant: a.familyGrant, guest: a.guest });
      if (!D) return;
      const A = await s.liftOpen({ site: o, ...t ? { family: t } : {}, sealed: D });
      await e.liftDone({ site: o, ...t ? { family: t } : {}, kept: A.kept, guest: A.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, oe = () => he ??= (async () => {
    try {
      await Ce().catch(() => {
      }), await me(), re = l ? null : await (await q()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), p = (s) => {
    o && window.parent.postMessage(Be(s), o);
  }, De = async () => {
    ie.reset(), Z(), M = !1, I = [], he = null, await oe();
  };
  let Y = null;
  const H = () => {
    o && Y?.postMessage({ site: o });
  };
  qt().catch(() => null).then((s) => {
    const t = s?.BroadcastChannel ? s.BroadcastChannel("bitlogin-signer:v1") : typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1");
    t && (Y = t, Y.onmessage = (e) => {
      !o || e.data?.site !== o || !he || De().then(() => p(_()));
    });
  });
  const be = () => !!l && !N && !b && !!o && Nt(ye(o)) && (M || W && Ae === ye(o)), _ = (s) => (l && Date.now() / 1e3 >= G && pe(), {
    t: "state",
    ...s ? { id: s } : {},
    unlocked: !!l,
    ...l ? { pubkey: l, until: G, remembered: F } : {},
    ...l && M ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...l && ($?.name || K) ? { name: $?.name || K } : {},
    ...l && $?.picture ? { picture: $.picture } : {},
    ...l && $?.about ? { about: $.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...l && !M && $?.banner ? { banner: $.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...l && b ? { permissions: b } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...l && !b && I.length ? { more: I } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...b ? {} : { offers: [...Pt] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!l && re ? { known: re } : {},
    ...l && N ? { device: !0 } : {},
    ...l && W ? { vr: Ft.filter((t) => (t !== "buy" || Ue(U)) && (t !== "lists" || Fe)) } : {},
    ...be() ? { allowInVr: !0 } : {}
  }), ie = Jt({
    signer: () => m,
    site: () => o,
    say: p,
    pubkey: () => l,
    services: () => O,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (s) => Q(s) !== null,
    tookReceipt: (s, t) => {
      const e = We(s, O);
      return !l || !e || !ze(e, { buyer: l, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (T = Ne([e.event, ...T.filter((a) => a.id !== e.event.id)], l, O), B(), !0);
    }
  }), Se = async (s) => {
    const t = Ve(s.origin);
    if (!t || (o ||= t, t !== o)) return;
    const e = dt(s.data);
    if (!e || e.t === "buy" && !Ue(U)) return;
    if (await oe(), e.t === "state") return p(_(e.id));
    if (e.t === "lock")
      return await pe(), p(_(e.id));
    if (e.t === "wantFamily")
      return n = !!e.family && e.family === ye(o) && ut(e.family), e.guest && n && !l && !re && await me(!0).catch(() => {
      }), p({ ..._(e.id), familyTaken: n, ...e.guest ? { guestTaken: n && M && !!l } : {} });
    if (e.t === "wantMore")
      return X = e.more, p(_(e.id));
    if (e.t === "want") {
      const f = xe(o, e.permissions);
      return j = f ? e.permissions : null, Le = !f, f && !R && (R = !0, b || await De()), p({ ..._(e.id), taken: f });
    }
    if (e.t === "pairCancel")
      return we?.id, e.id, p(_(e.id));
    if (e.t === "pair")
      return p({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const f = (v) => p({ t: "refused", id: e.id, ...v ? { why: v } : {} });
      if (!o || !(e.t === "carrySeal" ? ft : wt).includes(o)) return f("address");
      try {
        const v = await q();
        if (e.t === "carryReady") return p({ t: "carryTo", id: e.id, to: await v.carryReady(o) });
        if (e.t === "carrySeal") return p({ t: "carrySealed", id: e.id, sealed: await v.carrySeal(o, e.to) });
        const L = await v.carryOpen(o, e.sealed);
        return p({ t: "carried", id: e.id, pubkey: L });
      } catch (v) {
        const L = v.code;
        return f(typeof L == "string" && L.startsWith("carry-") ? L.slice(6) : void 0);
      }
    }
    const a = () => p({ t: "refused", id: e.id });
    if (l && Date.now() / 1e3 >= G && pe(), !m || !l) return a();
    if (N && e.t !== "pass") return p({ t: "refused", id: e.id, words: Gt });
    if (e.t === "vrOff")
      return W && (W = !1, ie.reset(), await m.vrOff().catch(() => {
      }), H()), p(_(e.id));
    if (e.t === "allow") {
      const f = j && R && !M ? j : null, v = f ? [] : X.filter((ae) => !I.includes(ae));
      if (!be() || (f ? pt(f) || !xe(o, f) : !v.length) || !Ge.take(Date.now())) return a();
      const L = $?.name || K || (M ? "Guest" : ""), Re = ht(l);
      ve && fe.forget(ve), ve = fe.issue({ site: o, more: v, ...f ? { app: f } : {} });
      const Te = f ? mt(f, o) : null;
      return p({
        t: "confirm",
        id: e.id,
        confirm: ve,
        what: "allow",
        site: o,
        lines: Te ? [...Te.ordinary.map((ae) => ({ group: jt, words: ae })), ...Te.sensitive.map((ae) => ({ group: Qt, words: ae, sensitive: !0 }))] : v.map((ae) => ({ group: zt[ae], words: Kt[ae], ...ae === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: L || `${Re.slice(0, 12)}…`, short: `${Re.slice(0, 12)}…`, ...$?.picture ? { picture: $.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && fe.has(e.confirm)) {
      const f = e.yes && e.answer === "allow" && e.account === 1, v = fe.answer(e.confirm, f);
      if (!v && fe.has(e.confirm)) return a();
      if (!v || !be() || v.site !== o) return p(_(e.id));
      if (v.app)
        return await m.vrAllowApp(v.app).catch(() => !1) && (await De(), H()), p(_(e.id));
      try {
        I = await m.vrAllowMore(v.more);
      } catch {
        return p(_(e.id));
      }
      return X = X.filter((L) => !I.includes(L)), H(), p(_(e.id));
    }
    if (Vt(e))
      return !W || b ? p({ t: "refused", id: e.id, words: qe }) : ie.handle(e);
    if (e.t === "have") {
      if (e.listings) return p({ t: "receipts", id: e.id, receipts: l ? yt(T, e.listings, l, O, Date.now() / 1e3) : [] });
      const f = e.listing ? Q(e.listing) : null;
      return p(f ? { t: "receipt", id: e.id, receipt: f.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const f = (Re, Te) => p({ t: "refused", id: e.id, ...Re ? { why: Re } : {}, ...Te ? { words: Te } : {} });
      if (!l) return f();
      if (M) return f("guest");
      if (W && !b) return f(void 0, gt.inVr);
      const v = vt(e.look, e.model);
      if ("why" in v) return f(v.why);
      if (!k.look.take(Date.now())) return f("slow");
      S();
      const L = e.id;
      return u = { id: L, ask: { what: "look", event: kt(v.parts, v.model, Date.now() / 1e3) }, timer: setTimeout(() => u?.id === L && S(), Ye) }, p({ t: "asking", id: L });
    }
    if (W && !b && Ut(e) && (e.t !== "guests" || Fe)) {
      const f = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, v = e.t === "propose" ? Je(e.event, o, Date.now() / 1e3) : null;
      return !l || e.t === "propose" && !v || !k[f].take(Date.now()) ? a() : ie.handle(v ? { t: "propose", id: e.id, event: v } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const f = b && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? b ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((L) => L ? { what: "sign", event: L } : null)(Je(e.event, o, Date.now() / 1e3));
      if (!f || !k[f.what].take(Date.now())) return a();
      S();
      const v = e.id;
      return u = { id: v, ask: f, timer: setTimeout(() => u?.id === v && S(), Ye) }, p({ t: "asking", id: v });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!b || e.t !== "encrypt" && !i.read.take(Date.now())) return a();
      try {
        const f = e.t === "read" ? await m.appDecryptEvent(e.event) : e.t === "encrypt" ? await m.appEncrypt(e.peer, e.text, e.scheme) : await m.appDecrypt(e.peer, e.text, e.scheme);
        return p({ t: "text", id: e.id, text: f });
      } catch {
        return a();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (b) return a();
      try {
        if (e.t === "find") return p({ t: "found", id: e.id, d: await m.worldFind(e.slot) });
        if (e.t === "open") return p({ t: "opened", id: e.id, ...await m.worldOpen(e.event) });
        const f = await m.worldSave(e.slot, e.data);
        return f.pubkey !== l ? a() : p({ t: "signed", id: e.id, event: f });
      } catch {
        return a();
      }
    }
    if (e.t === "follow") {
      if (b || !I.includes("follows")) return a();
      try {
        const f = await m.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return f.pubkey !== l ? a() : p({ t: "signed", id: e.id, event: f });
      } catch {
        return a();
      }
    }
    if (e.t === "bagAdd") {
      if (b || !(M || I.includes("items"))) return a();
      const f = (L) => p({ t: "refused", id: e.id, why: L }), v = bt(await xt(o)).find((L) => L.item === e.item);
      if (!v) return f("item");
      try {
        const L = await m.worldBagAdd(e.item, e.bag, v.relays);
        return "why" in L ? f(L.why) : L.event.pubkey !== l ? a() : p({ t: "bagAdded", id: e.id, event: L.event, ...L.had ? { had: !0 } : {} });
      } catch {
        return a();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (b) return a();
      try {
        const f = e.t === "score" ? await m.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await m.worldAchieve(e.world, e.achievement, e.title);
        return f.pubkey !== l ? a() : p({ t: "signed", id: e.id, event: f });
      } catch {
        return a();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (b || !I.includes("messages")) return a();
      try {
        if (e.t === "unwrap") return p({ t: "message", id: e.id, message: await m.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const v = await m.worldReach(e.relays);
          return v.pubkey !== l ? a() : p({ t: "signed", id: e.id, event: v });
        }
        const f = await m.worldSeal(e.to, e.text);
        return f.message.pubkey !== l || f.seals.some((v) => v.pubkey !== l) ? a() : p({ t: "sealed", id: e.id, message: f.message, seals: f.seals });
      } catch {
        return a();
      }
    }
    if (e.t === "pass") {
      if (!St(b) || e.session === l || !C.take(Date.now())) return a();
      try {
        const f = await m.roomPass(e.session);
        if (f.pubkey !== (N ? g : l)) return a();
        p({ t: "signed", id: e.id, event: f, ...N ? { device: N } : {} }), m.touchSignerGrant(o, de.times(), void 0, C.times()).catch(() => {
        });
      } catch {
        a();
      }
      return;
    }
    const D = Date.now(), A = b ? Tt(b, e.event, o, D / 1e3) : M ? At(e.event, o, D / 1e3) : Ot(e.event, o, D / 1e3);
    if (!A) return a();
    const J = b ? Rt(A.kind) : null;
    if (!(J ? i[J] : de).take(D)) return a();
    try {
      const f = await m.signEvent(A);
      if (f.pubkey !== l) return a();
      p({ t: "signed", id: e.id, event: f }), J ? J !== "quiet" && m.touchSignerGrant(o, i.public.times(), i.sensitive.times()).catch(() => {
      }) : m.touchSignerGrant(o, de.times()).catch(() => {
      });
    } catch {
      a();
    }
  }, Oe = async (s, t, e) => {
    if (t.app && t.app.site !== o || t.site && t.site !== o) throw new Error("for another site");
    if (t.family && t.family !== ye(o)) throw new Error("for another family");
    $ = t.profile ?? null, M = !1, N = t.deviceGrant ?? null, W = t.vr === !0, Ae = t.family ?? null, g = t.devicePubkey ?? null, b = t.app?.permissions ?? null, I = b || t.family ? [] : t.more ?? [], i = r(), l = t.pubkey, K = e ?? null, de = P(), C = P(ue), S(), ke();
    const a = Math.floor(Date.now() / 1e3);
    G = t.remember ? I.includes("messages") ? a + le.messagesSec : le.openUntil : a + le.visitSec, N && (G = Math.min(G, Number(N.tags.find((D) => D[0] === "expiration")?.[1]) || 0)), F = t.remember === !0 && await s.keepSignerGrant({ site: o, until: G, ...K ? { name: K } : {} }).catch(() => !1), H(), F || (G = Math.min(G, Math.floor(Date.now() / 1e3) + le.visitSec)), B();
  }, Ie = async (s) => {
    const t = Lt(s.data);
    if (!t || !s.source) return;
    const e = (a) => s.source.postMessage(Mt(a), U);
    if (t.t === "hello") {
      if (!o) return;
      await oe();
      try {
        if (!h || h.nonce !== t.nonce || h.from !== s.source) {
          const D = q().then((A) => A.beginHandoff());
          h = { nonce: t.nonce, from: s.source, recipient: D }, D.catch(() => {
            h?.recipient === D && (h = null);
          });
        }
        const a = await h.recipient;
        c = { nonce: t.nonce, from: s.source }, y = c, e({ t: "frame", nonce: t.nonce, world: o, recipient: a, ...M && l ? { guest: !0 } : {}, ...W && l ? { vr: !0 } : {}, ...j ? { wants: j } : {}, ...Le ? { turnedDown: !0 } : {}, ...!j && X.length ? { more: X } : {}, ...!j && l && !b && I.length ? { has: I } : {}, ...n && !X.length ? { family: !0 } : {}, ...l && u ? { ask: u.ask, pubkey: l } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!c || c.nonce !== t.nonce || c.from !== s.source || t.world !== o) return;
      const a = u;
      if (!a || !l) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(a.timer), u = null;
      let D = { t: "refused", id: a.id };
      if (a.ask.what === "wallet" && Ke(t.wallet) && (D = { t: "wallet", id: a.id, uri: Ke(t.wallet) }), a.ask.what === "pay" && t.paid?.invoice === a.ask.invoice && (D = { t: "paid", id: a.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), a.ask.what === "tip" && t.tipped?.sats === a.ask.sats && (D = { t: "paid", id: a.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), a.ask.what === "buy" && t.bought) {
        const A = We(t.bought.receipt, O);
        ze(A, { buyer: l, listing: a.ask.listing, now: Date.now() / 1e3 }) && (D = { t: "bought", id: a.id, receipt: A.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, T = Ne([A.event, ...T.filter((J) => J.id !== A.event.id)], l, O), B());
      }
      if (a.ask.what === "guests" && t.listed && Ze(t.listed, { pubkey: l, world: a.ask.world, change: a.ask.change, key: a.ask.key, list: a.ask.list, now: Date.now() / 1e3 }) && (D = { t: "signed", id: a.id, event: t.listed }), a.ask.what === "save" && t.saved && (D = { t: "file-saved", id: a.id, ...t.saved }), a.ask.what === "pick" && t.file && (D = { t: "file", id: a.id, ...t.file }), a.ask.what === "look" && t.event) {
        const A = t.event, J = a.ask.event;
        Ee(A) && A.pubkey === l && A.kind === J.kind && A.content === "" && JSON.stringify(A.tags) === JSON.stringify(J.tags) && Dt(A) && Math.abs(A.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: a.id, event: A });
      }
      if (a.ask.what === "sign" && t.event) {
        const A = t.event, J = a.ask.event;
        Ee(A) && A.pubkey === l && A.kind === J.kind && A.content === J.content && JSON.stringify(A.tags) === JSON.stringify(J.tags) && Math.abs(A.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: a.id, event: A });
      }
      return p(D), e({ t: "done", nonce: t.nonce, ok: D.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed });
    }
    if (t.t === "held") {
      if (!y || y.nonce !== t.nonce || y.from !== s.source || t.world !== o || !l) return;
      T = Ne(t.receipts, l, O), B();
      return;
    }
    if (t.t === "guestSeal") {
      if (!c || c.nonce !== t.nonce || c.from !== s.source || t.world !== o) return;
      const a = M && l && ne.take(Date.now()) ? await (await q()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: a });
    }
    if (t.t === "grant" && !(!c || c.nonce !== t.nonce || c.from !== s.source || t.world !== o)) {
      c = null;
      try {
        const a = await q();
        await Oe(a, await a.acceptHandoff(t.sealed), t.name), e({ t: "done", nonce: t.nonce, ok: !0 });
      } catch {
        pe(), e({ t: "done", nonce: t.nonce, ok: !1 });
      }
      p(_());
    }
  }, Pe = (s) => {
    if (s.source === window.parent) return void Se(s);
    s.origin === U && s.source !== window && Ie(s);
  };
  window.addEventListener("message", Pe);
  const d = setInterval(() => void se(), 36e5);
  return o && (window.parent.postMessage(Be({ t: "ready" }), o), oe().then(() => {
    l && p(_());
  })), {
    embedded: !0,
    stop() {
      clearInterval(d), window.removeEventListener("message", Pe), pe();
    }
  };
}
export {
  on as startEmbeddedSigner
};
