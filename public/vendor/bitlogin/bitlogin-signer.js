import { z as Ee, a6 as Ze, o as it, y as et, a7 as at, a8 as st, a9 as rt, P as ot, aa as lt, w as Ve, ab as P, ac as le, l as ct, U as He, ad as Be, ae as dt, A as Ue, O as ut, W as xe, af as ft, ag as wt, ah as pt, ai as ht, aj as yt, ak as gt, al as mt, B as vt, I as Ye, D as kt, am as Je, an as bt, ao as St, ap as Tt, aq as At, ar as Ot, as as Rt, at as Lt, au as Ke, k as We, p as ze, av as Ne, C as Dt, aw as Pt, ax as Nt, ay as ee, a as Mt, az as ce, aA as _t } from "./bitlogin-shared-DnuFy-hy.js";
import { c as je } from "./bitlogin-shared-CZhvFBKR.js";
import { d as Et, V as Me, k as $t, F as Gt } from "./bitlogin-shared-BXzo4s1E.js";
import { d as Qe, f as ge } from "./bitlogin-shared-D9zwio-7.js";
import { c as It, r as Bt, a as tt, V as Wt, b as Fe, d as Ft } from "./bitlogin-shared-BjsZK6bc.js";
import { g as qt } from "./bitlogin-shared-B4PX-w19.js";
const qe = "Do this on BitLogin's own page.", Ct = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), Vt = (w) => Ct.has(w.t), Ht = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Ut = (w) => Ht.has(w.t), me = (w) => `${w.toLocaleString("en-US")} ${w === 1 ? "sat" : "sats"}`, _e = (w) => {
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
  let U = null, l = null, y = [];
  const r = /* @__PURE__ */ new Map(), N = tt(), v = (n, i = qe) => w.say({ t: "refused", id: n, words: i }), W = () => (w.services?.() ?? []).map((n) => n.endpoint), K = () => w.lists?.() ?? Fe, $ = () => K() ? { site: w.site() } : {}, G = (n) => $e.set(n ? { vr: !0, signedIn: !!w.signer(), mints: U?.state().mints ?? [], servers: y, services: W(), ...$() } : null);
  let F = null;
  const de = async (n) => (F && Date.now() - F.at < 6e4 || (F = { sats: await n.pay.settings().then((i) => i.limitSats).catch(() => ot.default), at: Date.now() }), F.sats), ue = (n, i) => i > 0 && setTimeout(() => void n.vrNotice(i).catch(() => {
  }), 0), C = async (n) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-CNciCXI_.js"), o = await n.ecash.load();
    $e.set({ vr: !0, signedIn: !0, mints: o.mints, servers: y, services: W(), ...$() });
    const f = U ?? i(n.ecash);
    return await f.open({ check: !1 }), U = f, f;
  }, b = async (n) => {
    if (l) return l;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((f) => f.f);
    y = await n.drive.servers().then((f) => Array.isArray(f) ? f : f?.mine ?? []).catch(() => []), G(!0);
    const o = i(n.drive, { confirmPay: async () => !1 });
    return await o.open(), l = o, o;
  }, j = (n) => {
    const i = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: i.mints.map((o) => ({ mint: o, sats: i.tokens.filter((f) => f.mint === o).reduce((f, k) => f + k.proofs.reduce((S, c) => S + c.amount, 0), 0) })) };
  }, Le = async (n, i, o) => {
    const k = await (await C(n)).quote(o), S = await de(n);
    if (it(k.amount, S)) return v(i, `That is over the ${me(S)} a site may ask for at once. Do this on BitLogin's own page.`);
    const c = { what: "pay", id: i, quoted: k, sats: k.amount, fee: k.feeReserve };
    return w.say({ t: "confirm", id: i, confirm: N.issue(c), what: "pay", sats: k.amount, fee: k.feeReserve });
  }, I = async (n, i) => {
    await b(n);
    const o = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return w.say({ t: "confirm", id: i.id, confirm: N.issue(o), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, X = async (n) => (await (await b(n)).open()).folders.flatMap((o) => (o.files ?? []).map((f) => ({ id: f.id, name: f.name, size: f.size, type: f.type, private: !!f.key, folder: o.name }))), Ae = async (n, i, o) => {
    const f = w.pubkey?.() ?? null, k = w.services?.() ?? [];
    if (!f || k.length === 0) return v(i);
    const [{ bestReceipt: S, readListing: c, readReceipt: h, receiptGood: m, underFloor: E, LEAST_PRICE_SATS: O }, { createUnlockClient: T, holdToListing: B, newOrderKey: z }] = await Promise.all([import("./bitlogin-shared-DnuFy-hy.js").then((u) => u.d8), import("./bitlogin-shared-CZHGP-e7.js")]);
    G(!0);
    const ke = w.site(), Q = { pubkey: f, auth: (u) => n.pay.auth(u), open: (u, s) => n.nip44Decrypt(u, s) }, q = k.map((u) => ({ service: u, client: T(u, Q) })), x = Promise.all(q.map(({ client: u }) => u.policy().catch(() => null))), V = () => Date.now() / 1e3;
    let te = !1;
    const Z = (u, s, t) => s === ke && w.tookReceipt?.(u, o) ? (w.say({ t: "bought", id: i, receipt: u }), !0) : (w.showsElsewhere?.() ?? Wt) && w.holds?.(o) && w.tookReceipt?.(u, o) ? (w.say({ t: "bought", id: i, receipt: u }), !0) : (te = !0, !1), se = (await n.pay.receipts()).receipts.map((u) => ({ receipt: h(u.event, k), via: u.via, title: u.title })).filter((u) => u.receipt?.buyer === f), we = S(se.filter((u) => u.receipt.listing === o).map((u) => u.receipt), { buyer: f, listing: o, now: V() });
    if (we) {
      const u = se.find((s) => s.receipt.event.id === we.event.id);
      if (Z(we.event, u?.via ?? "", u?.title ?? "")) return;
    }
    const ne = await x, pe = typeof document < "u" && et(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((u) => u.trim()).filter(Boolean).slice(0, 3) : [], he = await n.pay.listing(o, [...pe, ...ne.flatMap((u) => u?.relays ?? [])]), L = c(he.event, o, k);
    if (!L) return v(i, he.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : he.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (L.shared) return v(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (E(L)) return v(i, `This is listed at ${me(L.priceSats)}, under the ${me(O)} that is the least anything in a world is sold for. Nothing was spent.`);
    const _ = q.findIndex(({ service: u }) => u.pubkey === L.service.pubkey), re = ne[_];
    if (!re) return v(i, `${_e(L.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (re.sandbox) return v(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const ye = q[_].client, oe = (await ye.receipts().catch(() => [])).find((u) => u.status === "active" && m(u.receipt, { buyer: f, listing: L.coordinate, now: V() }));
    if (oe && (await n.pay.keep([{ event: oe.receipt.event, title: L.title, via: "" }]).catch(() => null), Z(oe.receipt.event, "", L.title)))
      return;
    const p = await C(n);
    let Y = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((u) => u.listing === L.coordinate && u.service === L.service.endpoint) ?? null, H = null;
    try {
      H = Y ? await ye.resume(L, Y.order) : null, Y && !H && (await n.pay.dropOrder(Y.order).catch(() => null), Y = null);
    } catch (u) {
      if (u?.code !== "withdrawn") throw u;
      return Y && await n.pay.dropOrder(Y.order).catch(() => null), v(i, `${Y?.title || L.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${_e(L.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const be = Y?.key ?? z();
    try {
      H ??= await ye.quote(L, be, "");
    } catch (u) {
      if (te) return v(i, "This isn't for sale just now. Nothing was spent.");
      throw u;
    }
    if (B(H, L, { client: "", fee: re.fee }), p.state().mints.length === 0) return v(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const M = H.legs.filter((u) => u.status !== "settled"), ie = /* @__PURE__ */ new Map();
    let Se = 0;
    for (const u of M) {
      const s = await p.quote(u.invoice);
      if (s.amount !== u.sats) return v(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      ie.set(u.hash, s), Se += s.feeReserve;
    }
    const Oe = M.reduce((u, s) => u + s.sats, 0);
    if (p.balance() < Oe + Se) return v(i, `This needs up to ${me(Oe + Se)}, and you hold ${me(p.balance())}. Add sats, then ask again.`);
    const Ie = await n.pay.profile(L.seller).catch(() => ({ name: "" })), Pe = { what: "buy", id: i, listing: L, plan: H, client: ye, key: be, quotes: ie, ...te ? { held: !0 } : {} };
    return w.say({
      t: "confirm",
      id: i,
      confirm: N.issue(Pe),
      what: "buy",
      title: L.title,
      seller: Ie.name,
      sellerKey: L.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: Oe,
      total: H.totalSats,
      fee: Se,
      service: _e(L.service.endpoint),
      mint: _e([...ie.values()][0]?.mint ?? ""),
      lasts: L.termSeconds ?? 0,
      lines: H.legs.map((u) => ({ role: u.role, sats: u.sats, paid: u.status === "settled", ...u.label ? { label: u.label } : {} }))
    });
  }, fe = async (n, i, o) => {
    if (o.held) return v(i);
    const { completePurchase: f } = await import("./bitlogin-shared-CZHGP-e7.js"), { listing: k, plan: S, client: c } = o, h = w.site(), m = await C(n);
    try {
      await n.pay.keepOrder({ listing: k.coordinate, order: S.order, key: o.key, service: k.service.endpoint, title: k.title, via: h, client: "" });
    } catch {
      return v(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let E = 0;
    try {
      const O = await f({
        client: c,
        listing: k,
        plan: S,
        pay: async (T) => {
          const B = o.quotes.get(T.hash) ?? await m.quote(T.invoice);
          if (B.amount !== T.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const z = await m.pay(B);
          return E += z.paid + z.fee, z;
        }
      });
      return await n.pay.keep([{ event: O.receipt.event, title: k.title, via: h }]).catch(() => null), await n.pay.dropOrder(S.order).catch(() => null), ue(n, E), w.tookReceipt?.(O.receipt.event, k.coordinate) ? w.say({ t: "bought", id: i, receipt: O.receipt.event, ...O.delivery ? { delivery: O.delivery } : {} }) : v(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (O) {
      ue(n, E);
      const T = O;
      return T?.name === "PartPaidError" && T.cause_?.code === "withdrawn" ? v(i, `${me(T.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : T?.name === "PartPaidError" ? v(i, `${me(T.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : T?.code === "receipt" || T?.code === "delivery" ? v(i, `${T.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (S.legs.every((B) => B.status !== "settled") && await n.pay.dropOrder(S.order).catch(() => null), v(i, String(T?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, ve = async (n, i, o) => {
    let f = o;
    if (f.kind === 5) {
      const c = Et(f.tags);
      if (!c) return v(i, Me);
      const h = await n.vrDelete(c, f.content, !0), m = Qe(f);
      return w.say({ t: "confirm", id: i, confirm: N.issue({ what: "delete", id: i, ids: c, reason: f.content }), what: "sign", title: m.title, warning: m.warning, words: h.lines });
    }
    let k;
    if (f.kind === 0) {
      const c = await Promise.race([n.profileContent(), new Promise((m) => setTimeout(() => m(null), 5e3))]).catch(() => null);
      if (!c?.answered) return v(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${Me[0].toLowerCase()}${Me.slice(1)}`);
      k = c.content ?? "{}";
      const h = $t(f.content, k);
      if (h === null) return v(i, Me);
      f = { ...f, content: h };
    }
    await n.vrProposeCheck(f);
    const S = Qe(f, k);
    return w.say({ t: "confirm", id: i, confirm: N.issue({ what: "sign", id: i, event: f }), what: "sign", title: S.title, warning: S.warning, words: S.lines });
  }, Ge = async (n, i) => {
    const o = w.pubkey?.() ?? null, f = w.site(), k = (ne) => v(i.id, ne);
    if (!o || !K()) return v(i.id);
    G(!0);
    const { world: S, change: c, key: h } = i, m = i.list ?? null, E = lt(c);
    let O = null;
    try {
      const ne = await fetch(`${f}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      O = ne.ok ? await ne.json() : null;
    } catch {
      O = null;
    }
    const T = at(O, f, S);
    if (!T) return k("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!T.keepers.includes(o)) return k("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (h === o) return k("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const B = m ? st(m, { root: [o] }) : null;
    if (m && (!B?.ok || B.subject !== S || B.scope !== E)) return k("The list this world handed over isn't your list for it. Nothing was changed.");
    const [z, ke] = await Promise.all([n.guests.find(S, E).catch(() => ({ event: null, answered: !1 })), n.pay.profile(h).catch(() => ({ name: "" }))]), Q = m;
    if (z.event && (!Q || z.event.id !== Q.id) && (!Q || z.event.created_at >= (Q.created_at ?? 0))) return k("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const q = rt(B?.ok ? B.entries : [], c, h);
    if (!q) return k("That changes nothing: they are already as asked. Nothing was changed.");
    const x = ke.name || "an account with no name", V = T.d, te = E === "user-allow" ? "guest" : "block", Z = !m, se = [
      `${x} (${h.slice(0, 8)}…${h.slice(-4)})`,
      `Your ${te} list for ${V} will name ${q.length} ${q.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...Z ? [`No ${te} list for ${V} was found${z.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${x}.`] : []
    ], we = { what: "list", id: i.id, world: S, scope: E, after: q, ...Q?.created_at !== void 0 ? { replaces: Q.created_at } : {}, ask: { world: S, change: c, key: h, list: m } };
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
      U = null, l = null, r.clear(), F = null, G(!1);
    },
    async handle(n) {
      const i = w.signer();
      if (!i) return v(n.id);
      try {
        if (n.t === "walletState") return w.say({ ...j(await C(i)), id: n.id });
        if (n.t === "walletReceive") {
          const c = await C(i), h = n.mint ?? c.state().mints[0];
          if (!h || !c.state().mints.includes(h)) return v(n.id, "Add a mint on BitLogin's own page first.");
          const m = await c.fund(h, n.sats);
          return r.set(m.quote, m), w.say({ t: "invoice", id: n.id, invoice: m.invoice, quote: m.quote, sats: m.amount });
        }
        if (n.t === "walletClaim") {
          const c = await C(i), h = r.get(n.quote);
          if (!h) return v(n.id);
          const m = await c.claim(h);
          return m && r.delete(n.quote), w.say({ ...j(c), id: n.id, claimed: m });
        }
        if (n.t === "walletSend" || n.t === "pay") return await Le(i, n.id, n.invoice);
        if (n.t === "buy") return await Ae(i, n.id, n.listing);
        if (n.t === "propose") return await ve(i, n.id, n.event);
        if (n.t === "guests") return await Ge(i, n);
        if (n.t === "walletToken") return v(n.id);
        if (n.t === "walletTake") {
          const c = await C(i), { getTokenMetadata: h } = await import("./bitlogin-shared-BooorIKj.js"), m = h(n.token);
          if (!c.state().mints.includes(m.mint)) return v(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const E = { what: "take", id: n.id, token: n.token, sats: Number(m.amount), mint: m.mint };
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
        const o = N.answer(n.confirm, n.yes);
        if (!o) return v(n.id, "Nothing was done.");
        if (o.what === "pay") {
          const c = await (await C(i)).pay(o.quoted);
          return ue(i, c.paid + c.fee), w.say({ t: "paid", id: n.id, ...c.preimage ? { preimage: c.preimage } : {} });
        }
        if (o.what === "buy") return await fe(i, n.id, o);
        if (o.what === "delete") {
          const c = w.pubkey?.() ?? null, m = (await i.vrDelete(o.ids, o.reason)).event, E = m ? m.tags.filter((O) => O[0] === "e").map((O) => O[1]) : [];
          return !m || !Ee(m) || m.pubkey !== c || m.kind !== 5 || JSON.stringify(E) !== JSON.stringify(o.ids) || m.tags.some((O) => O[0] === "a") ? v(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: m });
        }
        if (o.what === "sign") {
          const c = w.pubkey?.() ?? null, h = await i.signEvent({ kind: o.event.kind, content: o.event.content, tags: o.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Ee(h) && h.pubkey === c && h.kind === o.event.kind && h.content === o.event.content && JSON.stringify(h.tags) === JSON.stringify(o.event.tags) && Math.abs(h.created_at - Date.now() / 1e3) < 600 ? w.say({ t: "signed", id: n.id, event: h }) : v(n.id, "Nothing was done.");
        }
        if (o.what === "list") {
          const c = w.pubkey?.() ?? null, h = await i.guests.sign(o.world, o.scope, o.after, o.replaces);
          return !c || !Ze(h, { pubkey: c, ...o.ask, now: Date.now() / 1e3 }) ? v(n.id, "Nothing was done.") : w.say({ t: "signed", id: n.id, event: h });
        }
        if (o.what === "pick") {
          if (!n.file || !o.files.includes(n.file)) return v(n.id, "Nothing was done.");
          const c = await (await b(i)).get(n.file);
          return w.say({ t: "file", id: n.id, name: c.name, type: c.type, bytes: c.bytes });
        }
        if (o.what === "take") {
          const c = await C(i);
          return await c.receive(o.token), w.say({ ...j(c), id: n.id });
        }
        const f = await b(i), k = await f.worldFolder(w.site()), S = await f.put(k.id, { name: o.name, type: o.type, bytes: o.bytes }, { private: o.private });
        return w.say({ t: "file-saved", id: n.id, name: S.name, size: S.size, private: !!S.key });
      } catch (o) {
        return v(n.id, String(o?.message || qe).slice(0, 200));
      }
    }
  };
}
const Kt = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, zt = { follows: "People", messages: "Messages", items: "Your bag" }, jt = "It may", Qt = "Worth a second look", Xt = { burst: 10, perMs: 6e4, hourly: 60 }, Zt = 5 * 6e4;
function on(w = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const U = location.origin;
  let l = Ve(location.ancestorOrigins?.[0] ?? ""), y = null, r = null, N = null, v = null, W = !1, K = null, $ = null, G = 0, F = !1, de = P();
  const ue = { burst: le.passBurst, perMs: le.perMs, hourly: le.passHourly };
  let C = P(ue), b = null, j = null, Le = !1, I = [], X = [], Ae = null;
  const fe = tt();
  let ve = null;
  const Ge = P(ee);
  let n = !1, i = { quiet: P(ce.quiet), public: P(ce.public), sensitive: P(ce.sensitive), read: P(ce.read) };
  const o = (s = [], t = []) => ({
    quiet: P(ce.quiet),
    public: P(ce.public, s),
    sensitive: P(ce.sensitive, t),
    read: P(ce.read)
  });
  let f = null;
  const k = { look: P(ee), sign: P(ee), wallet: P(ee), pay: P(ee), tip: P(ee), buy: P(ee), guests: P(Xt), save: P(ee), pick: P(ee) }, S = () => {
    if (!f) return;
    clearTimeout(f.timer);
    const { id: s } = f;
    f = null, l && window.parent.postMessage(Be({ t: "refused", id: s }), l);
  };
  let c = null, h = null, m = null;
  const E = et(U) ? ct(document.documentElement.dataset.unlockService) : null, O = E ? [...He, E] : He;
  let T = [];
  const B = () => {
    F && r && l && y?.holdReceipts(l, T).catch(() => {
    });
  }, z = async () => {
    T = [], !(!r || !l || !y) && (T = Ne(await y.heldReceipts(l).catch(() => []), r, O));
  }, ke = () => {
    T = [];
  }, Q = (s) => r ? Mt(T.map((t) => We(t, O)).filter((t) => !!t), { buyer: r, listing: s, now: Date.now() / 1e3 }) : null, q = async () => {
    if (y) return y;
    const s = await je(w);
    return y ? (s.destroy(), y) : (s.onSignedOut(() => {
      y === s && (Z(Zt), p(M()));
    }), s.onTakenBack(() => {
      y === s && (Z(), p(M()));
    }), y = s);
  };
  let x = null;
  const V = () => {
    const s = x;
    x = null, s && s.watchTakenBack(!1).catch(() => {
    });
  }, te = () => {
    if (document.visibilityState !== "visible" || !y || !r || !F || _ || !l || N) return V();
    x !== y && (x = y, y.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? te() : V());
  const Z = (s) => {
    S(), V();
    const t = y;
    y = null, r = null, K = null, $ = null, G = 0, F = !1, b = null, T = [], N = null, v = null, W = !1, s && t ? setTimeout(() => t.destroy(), s) : t?.destroy();
  }, se = async (s = !1) => {
    const t = y;
    if (!t || !r || !F || !l) return;
    const e = await t.checkTakenBack(l, s).catch(() => "ok");
    if (!(e === "ok" || y !== t)) {
      if (e === "vr-off")
        return W = !1, ie.reset(), p(M());
      Z(), p(M());
    }
  };
  let we = null;
  const ne = P(ee), pe = () => {
    S(), V();
    const s = y, t = l, e = ge(l) || void 0;
    return y = null, r = null, K = null, $ = null, G = 0, F = !1, b = null, I = [], _ = !1, N = null, v = null, W = !1, ke(), s ? (t ? s.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (s.destroy(), H())) : Promise.resolve();
  };
  let he = null, L = !1, _ = !1, re = null;
  const ye = async (s = !1) => {
    if (!l) return;
    const t = await (await q()).restoreSignerGrant(l, ge(l) || void 0, s, L);
    t && (_ = t.guest === !0, N = t.deviceGrant ?? null, W = t.vr === !0, Ae = t.family ?? t.memberOf ?? null, v = t.devicePubkey ?? null, r = t.pubkey, K = t.name ?? null, $ = t.profile ?? null, G = t.until, F = !_, b = t.permissions ?? null, I = b ? [] : t.more ?? [], b ? i = o(t.signed, t.signedSensitive) : de = P(le, t.signed), t.check === "overdue" ? await se() : t.check === "due" && se(), C = P(ue, t.signedPass), await z(), te());
  }, Ce = async () => {
    if (!l) return;
    const s = await q();
    if (!await s.onOwnStorage()) return;
    const t = ge(l) || void 0;
    let e = null;
    try {
      const a = await s.liftReady(l, t);
      if (!a.to) return;
      e = await je({ ...w, ownStorage: !1 });
      const D = await e.liftSeal({ site: l, ...t ? { family: t } : {}, to: a.to, grant: a.grant, familyGrant: a.familyGrant, guest: a.guest });
      if (!D) return;
      const A = await s.liftOpen({ site: l, ...t ? { family: t } : {}, sealed: D });
      await e.liftDone({ site: l, ...t ? { family: t } : {}, kept: A.kept, guest: A.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, oe = () => he ??= (async () => {
    try {
      await Ce().catch(() => {
      }), await ye(), re = r ? null : await (await q()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), p = (s) => {
    l && window.parent.postMessage(Be(s), l);
  }, De = async () => {
    ie.reset(), Z(), _ = !1, I = [], he = null, await oe();
  };
  let Y = null;
  const H = () => {
    l && Y?.postMessage({ site: l });
  };
  qt().catch(() => null).then((s) => {
    const t = s?.BroadcastChannel ? s.BroadcastChannel("bitlogin-signer:v1") : typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1");
    t && (Y = t, Y.onmessage = (e) => {
      !l || e.data?.site !== l || !he || De().then(() => p(M()));
    });
  });
  const be = () => !!r && !N && !b && !!l && Nt(ge(l)) && (_ || W && Ae === ge(l)), M = (s) => (r && Date.now() / 1e3 >= G && pe(), {
    t: "state",
    ...s ? { id: s } : {},
    unlocked: !!r,
    ...r ? { pubkey: r, until: G, remembered: F } : {},
    ...r && _ ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...r && ($?.name || K) ? { name: $?.name || K } : {},
    ...r && $?.picture ? { picture: $.picture } : {},
    ...r && $?.about ? { about: $.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...r && !_ && $?.banner ? { banner: $.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...r && b ? { permissions: b } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...r && !b && I.length ? { more: I } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...b ? {} : { offers: [...Pt] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!r && re ? { known: re } : {},
    ...r && N ? { device: !0 } : {},
    ...r && W ? { vr: Ft.filter((t) => (t !== "buy" || Ue(U)) && (t !== "lists" || Fe)) } : {},
    ...be() ? { allowInVr: !0 } : {}
  }), ie = Jt({
    signer: () => y,
    site: () => l,
    say: p,
    pubkey: () => r,
    services: () => O,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (s) => Q(s) !== null,
    tookReceipt: (s, t) => {
      const e = We(s, O);
      return !r || !e || !ze(e, { buyer: r, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (T = Ne([e.event, ...T.filter((a) => a.id !== e.event.id)], r, O), B(), !0);
    }
  }), Se = async (s) => {
    const t = Ve(s.origin);
    if (!t || (l ||= t, t !== l)) return;
    const e = dt(s.data);
    if (!e || e.t === "buy" && !Ue(U)) return;
    if (await oe(), e.t === "state") return p(M(e.id));
    if (e.t === "lock")
      return await pe(), p(M(e.id));
    if (e.t === "wantFamily")
      return n = !!e.family && e.family === ge(l) && ut(e.family), e.guest && n && !r && !re && await ye(!0).catch(() => {
      }), p({ ...M(e.id), familyTaken: n, ...e.guest ? { guestTaken: n && _ && !!r } : {} });
    if (e.t === "wantMore")
      return X = e.more, p(M(e.id));
    if (e.t === "want") {
      const d = xe(l, e.permissions);
      return j = d ? e.permissions : null, Le = !d, d && !L && (L = !0, b || await De()), p({ ...M(e.id), taken: d });
    }
    if (e.t === "pairCancel")
      return we?.id, e.id, p(M(e.id));
    if (e.t === "pair")
      return p({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const d = (g) => p({ t: "refused", id: e.id, ...g ? { why: g } : {} });
      if (!l || !(e.t === "carrySeal" ? ft : wt).includes(l)) return d("address");
      try {
        const g = await q();
        if (e.t === "carryReady") return p({ t: "carryTo", id: e.id, to: await g.carryReady(l) });
        if (e.t === "carrySeal") return p({ t: "carrySealed", id: e.id, sealed: await g.carrySeal(l, e.to) });
        const R = await g.carryOpen(l, e.sealed);
        return p({ t: "carried", id: e.id, pubkey: R });
      } catch (g) {
        const R = g.code;
        return d(typeof R == "string" && R.startsWith("carry-") ? R.slice(6) : void 0);
      }
    }
    const a = () => p({ t: "refused", id: e.id });
    if (r && Date.now() / 1e3 >= G && pe(), !y || !r) return a();
    if (N && e.t !== "pass") return p({ t: "refused", id: e.id, words: Gt });
    if (e.t === "vrOff")
      return W && (W = !1, ie.reset(), await y.vrOff().catch(() => {
      }), H()), p(M(e.id));
    if (e.t === "allow") {
      const d = j && L && !_ ? j : null, g = d ? [] : X.filter((ae) => !I.includes(ae));
      if (!be() || (d ? pt(d) || !xe(l, d) : !g.length) || !Ge.take(Date.now())) return a();
      const R = $?.name || K || (_ ? "Guest" : ""), Re = ht(r);
      ve && fe.forget(ve), ve = fe.issue({ site: l, more: g, ...d ? { app: d } : {} });
      const Te = d ? yt(d, l) : null;
      return p({
        t: "confirm",
        id: e.id,
        confirm: ve,
        what: "allow",
        site: l,
        lines: Te ? [...Te.ordinary.map((ae) => ({ group: jt, words: ae })), ...Te.sensitive.map((ae) => ({ group: Qt, words: ae, sensitive: !0 }))] : g.map((ae) => ({ group: zt[ae], words: Kt[ae], ...ae === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: R || `${Re.slice(0, 12)}…`, short: `${Re.slice(0, 12)}…`, ...$?.picture ? { picture: $.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && fe.has(e.confirm)) {
      const d = e.yes && e.answer === "allow" && e.account === 1, g = fe.answer(e.confirm, d);
      if (!g && fe.has(e.confirm)) return a();
      if (!g || !be() || g.site !== l) return p(M(e.id));
      if (g.app)
        return await y.vrAllowApp(g.app).catch(() => !1) && (await De(), H()), p(M(e.id));
      try {
        I = await y.vrAllowMore(g.more);
      } catch {
        return p(M(e.id));
      }
      return X = X.filter((R) => !I.includes(R)), H(), p(M(e.id));
    }
    if (Vt(e))
      return !W || b ? p({ t: "refused", id: e.id, words: qe }) : ie.handle(e);
    if (e.t === "have") {
      if (e.listings) return p({ t: "receipts", id: e.id, receipts: r ? gt(T, e.listings, r, O, Date.now() / 1e3) : [] });
      const d = e.listing ? Q(e.listing) : null;
      return p(d ? { t: "receipt", id: e.id, receipt: d.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const d = (Re, Te) => p({ t: "refused", id: e.id, ...Re ? { why: Re } : {}, ...Te ? { words: Te } : {} });
      if (!r) return d();
      if (_) return d("guest");
      if (W && !b) return d(void 0, mt.inVr);
      const g = vt(e.look, e.model);
      if ("why" in g) return d(g.why);
      if (!k.look.take(Date.now())) return d("slow");
      S();
      const R = e.id;
      return f = { id: R, ask: { what: "look", event: kt(g.parts, g.model, Date.now() / 1e3) }, timer: setTimeout(() => f?.id === R && S(), Ye) }, p({ t: "asking", id: R });
    }
    if (W && !b && Ut(e) && (e.t !== "guests" || Fe)) {
      const d = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, g = e.t === "propose" ? Je(e.event, l, Date.now() / 1e3) : null;
      return !r || e.t === "propose" && !g || !k[d].take(Date.now()) ? a() : ie.handle(g ? { t: "propose", id: e.id, event: g } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const d = b && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? b ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((R) => R ? { what: "sign", event: R } : null)(Je(e.event, l, Date.now() / 1e3));
      if (!d || !k[d.what].take(Date.now())) return a();
      S();
      const g = e.id;
      return f = { id: g, ask: d, timer: setTimeout(() => f?.id === g && S(), Ye) }, p({ t: "asking", id: g });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!b || e.t !== "encrypt" && !i.read.take(Date.now())) return a();
      try {
        const d = e.t === "read" ? await y.appDecryptEvent(e.event) : e.t === "encrypt" ? await y.appEncrypt(e.peer, e.text, e.scheme) : await y.appDecrypt(e.peer, e.text, e.scheme);
        return p({ t: "text", id: e.id, text: d });
      } catch {
        return a();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (b) return a();
      try {
        if (e.t === "find") return p({ t: "found", id: e.id, d: await y.worldFind(e.slot) });
        if (e.t === "open") return p({ t: "opened", id: e.id, ...await y.worldOpen(e.event) });
        const d = await y.worldSave(e.slot, e.data);
        return d.pubkey !== r ? a() : p({ t: "signed", id: e.id, event: d });
      } catch {
        return a();
      }
    }
    if (e.t === "follow") {
      if (b || !I.includes("follows")) return a();
      try {
        const d = await y.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return d.pubkey !== r ? a() : p({ t: "signed", id: e.id, event: d });
      } catch {
        return a();
      }
    }
    if (e.t === "bagAdd") {
      if (b || !(_ || I.includes("items"))) return a();
      const d = (R) => p({ t: "refused", id: e.id, why: R }), g = bt(await xt(l)).find((R) => R.item === e.item);
      if (!g) return d("item");
      try {
        const R = await y.worldBagAdd(e.item, e.bag, g.relays);
        return "why" in R ? d(R.why) : R.event.pubkey !== r ? a() : p({ t: "bagAdded", id: e.id, event: R.event, ...R.had ? { had: !0 } : {} });
      } catch {
        return a();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (b) return a();
      try {
        const d = e.t === "score" ? await y.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await y.worldAchieve(e.world, e.achievement, e.title);
        return d.pubkey !== r ? a() : p({ t: "signed", id: e.id, event: d });
      } catch {
        return a();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (b || !I.includes("messages")) return a();
      try {
        if (e.t === "unwrap") return p({ t: "message", id: e.id, message: await y.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const g = await y.worldReach(e.relays);
          return g.pubkey !== r ? a() : p({ t: "signed", id: e.id, event: g });
        }
        const d = await y.worldSeal(e.to, e.text);
        return d.message.pubkey !== r || d.seals.some((g) => g.pubkey !== r) ? a() : p({ t: "sealed", id: e.id, message: d.message, seals: d.seals });
      } catch {
        return a();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (b) return a();
      try {
        if (e.t === "sessionsAuth") {
          const g = await y.sessionsAuth(e.relay, e.challenge);
          return g.pubkey !== r || g.kind !== 22242 ? a() : p({ t: "signed", id: e.id, event: g });
        }
        if (e.t === "sessionsSeal") {
          const g = await y.sessionsSeal(e.to, e.text, e.replyTo);
          return g.message.pubkey !== r || g.seals.some((R) => R.pubkey !== r) ? a() : p({ t: "sessionsSealed", id: e.id, message: g.message, seals: g.seals });
        }
        const d = await y.sessionsOpen(e.event);
        return "refused" in d ? p({ t: "refused", id: e.id, ...d.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : p({ t: "sessionsMessage", id: e.id, message: d.message });
      } catch {
        return a();
      }
    }
    if (e.t === "pass") {
      if (!St(b) || e.session === r || !C.take(Date.now())) return a();
      try {
        const d = await y.roomPass(e.session);
        if (d.pubkey !== (N ? v : r)) return a();
        p({ t: "signed", id: e.id, event: d, ...N ? { device: N } : {} }), y.touchSignerGrant(l, de.times(), void 0, C.times()).catch(() => {
        });
      } catch {
        a();
      }
      return;
    }
    const D = Date.now(), A = b ? Tt(b, e.event, l, D / 1e3) : _ ? At(e.event, l, D / 1e3) : Ot(e.event, l, D / 1e3);
    if (!A) return a();
    const J = b ? Rt(A.kind) : null;
    if (!(J ? i[J] : de).take(D)) return a();
    try {
      const d = await y.signEvent(A);
      if (d.pubkey !== r) return a();
      p({ t: "signed", id: e.id, event: d }), J ? J !== "quiet" && y.touchSignerGrant(l, i.public.times(), i.sensitive.times()).catch(() => {
      }) : y.touchSignerGrant(l, de.times()).catch(() => {
      });
    } catch {
      a();
    }
  }, Oe = async (s, t, e) => {
    if (t.app && t.app.site !== l || t.site && t.site !== l) throw new Error("for another site");
    if (t.family && t.family !== ge(l)) throw new Error("for another family");
    $ = t.profile ?? null, _ = !1, N = t.deviceGrant ?? null, W = t.vr === !0, Ae = t.family ?? null, v = t.devicePubkey ?? null, b = t.app?.permissions ?? null, I = b || t.family ? [] : t.more ?? [], i = o(), r = t.pubkey, K = e ?? null, de = P(), C = P(ue), S(), ke();
    const a = Math.floor(Date.now() / 1e3);
    G = t.remember ? I.includes("messages") ? a + le.messagesSec : le.openUntil : a + le.visitSec, N && (G = Math.min(G, Number(N.tags.find((D) => D[0] === "expiration")?.[1]) || 0)), F = t.remember === !0 && await s.keepSignerGrant({ site: l, until: G, ...K ? { name: K } : {} }).catch(() => !1), H(), F || (G = Math.min(G, Math.floor(Date.now() / 1e3) + le.visitSec)), B();
  }, Ie = async (s) => {
    const t = Lt(s.data);
    if (!t || !s.source) return;
    const e = (a) => s.source.postMessage(_t(a), U);
    if (t.t === "hello") {
      if (!l) return;
      await oe();
      try {
        if (!h || h.nonce !== t.nonce || h.from !== s.source) {
          const D = q().then((A) => A.beginHandoff());
          h = { nonce: t.nonce, from: s.source, recipient: D }, D.catch(() => {
            h?.recipient === D && (h = null);
          });
        }
        const a = await h.recipient;
        c = { nonce: t.nonce, from: s.source }, m = c, e({ t: "frame", nonce: t.nonce, world: l, recipient: a, ..._ && r ? { guest: !0 } : {}, ...W && r ? { vr: !0 } : {}, ...j ? { wants: j } : {}, ...Le ? { turnedDown: !0 } : {}, ...!j && X.length ? { more: X } : {}, ...!j && r && !b && I.length ? { has: I } : {}, ...n && !X.length ? { family: !0 } : {}, ...r && f ? { ask: f.ask, pubkey: r } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!c || c.nonce !== t.nonce || c.from !== s.source || t.world !== l) return;
      const a = f;
      if (!a || !r) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(a.timer), f = null;
      let D = { t: "refused", id: a.id };
      if (a.ask.what === "wallet" && Ke(t.wallet) && (D = { t: "wallet", id: a.id, uri: Ke(t.wallet) }), a.ask.what === "pay" && t.paid?.invoice === a.ask.invoice && (D = { t: "paid", id: a.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), a.ask.what === "tip" && t.tipped?.sats === a.ask.sats && (D = { t: "paid", id: a.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), a.ask.what === "buy" && t.bought) {
        const A = We(t.bought.receipt, O);
        ze(A, { buyer: r, listing: a.ask.listing, now: Date.now() / 1e3 }) && (D = { t: "bought", id: a.id, receipt: A.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, T = Ne([A.event, ...T.filter((J) => J.id !== A.event.id)], r, O), B());
      }
      if (a.ask.what === "guests" && t.listed && Ze(t.listed, { pubkey: r, world: a.ask.world, change: a.ask.change, key: a.ask.key, list: a.ask.list, now: Date.now() / 1e3 }) && (D = { t: "signed", id: a.id, event: t.listed }), a.ask.what === "save" && t.saved && (D = { t: "file-saved", id: a.id, ...t.saved }), a.ask.what === "pick" && t.file && (D = { t: "file", id: a.id, ...t.file }), a.ask.what === "look" && t.event) {
        const A = t.event, J = a.ask.event;
        Ee(A) && A.pubkey === r && A.kind === J.kind && A.content === "" && JSON.stringify(A.tags) === JSON.stringify(J.tags) && Dt(A) && Math.abs(A.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: a.id, event: A });
      }
      if (a.ask.what === "sign" && t.event) {
        const A = t.event, J = a.ask.event;
        Ee(A) && A.pubkey === r && A.kind === J.kind && A.content === J.content && JSON.stringify(A.tags) === JSON.stringify(J.tags) && Math.abs(A.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: a.id, event: A });
      }
      return p(D), e({ t: "done", nonce: t.nonce, ok: D.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed });
    }
    if (t.t === "held") {
      if (!m || m.nonce !== t.nonce || m.from !== s.source || t.world !== l || !r) return;
      T = Ne(t.receipts, r, O), B();
      return;
    }
    if (t.t === "guestSeal") {
      if (!c || c.nonce !== t.nonce || c.from !== s.source || t.world !== l) return;
      const a = _ && r && ne.take(Date.now()) ? await (await q()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: a });
    }
    if (t.t === "grant" && !(!c || c.nonce !== t.nonce || c.from !== s.source || t.world !== l)) {
      c = null;
      try {
        const a = await q();
        await Oe(a, await a.acceptHandoff(t.sealed), t.name), e({ t: "done", nonce: t.nonce, ok: !0 });
      } catch {
        pe(), e({ t: "done", nonce: t.nonce, ok: !1 });
      }
      p(M());
    }
  }, Pe = (s) => {
    if (s.source === window.parent) return void Se(s);
    s.origin === U && s.source !== window && Ie(s);
  };
  window.addEventListener("message", Pe);
  const u = setInterval(() => void se(), 36e5);
  return l && (window.parent.postMessage(Be({ t: "ready" }), l), oe().then(() => {
    r && p(M());
  })), {
    embedded: !0,
    stop() {
      clearInterval(u), window.removeEventListener("message", Pe), pe();
    }
  };
}
export {
  on as startEmbeddedSigner
};
