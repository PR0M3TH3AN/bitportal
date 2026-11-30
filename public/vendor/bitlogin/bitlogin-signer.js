import { v as Ae } from "./bitlogin-shared-DRleEHG1.js";
import { Y as Fe, o as xe, y as Ve, Z as Ye, _ as ze, $ as Je, P as Ke, a0 as je, w as Me, a1 as N, a2 as ne, a3 as ie, a4 as ae, l as Ze, U as Oe, a5 as Se, a6 as Qe, z as _e, G as Pe, a7 as Xe, a8 as Ge, E as et, a9 as tt, aa as nt, ab as it, ac as at, ad as st, ae as rt, af as Ie, k as Te, p as qe, ag as me, ah as ot, a as lt, ai as ct, H as dt } from "./bitlogin-shared-CaT7YDVQ.js";
import { c as ut } from "./bitlogin-shared-bONjZGpV.js";
import { d as ft, V as ye, k as wt, F as pt } from "./bitlogin-shared-W5bltji7.js";
import { d as Be, f as Ne } from "./bitlogin-shared-DKoDCV3F.js";
import { c as ht, r as mt, a as yt, V as gt, b as vt, d as De, e as bt } from "./bitlogin-shared-DeYp86vo.js";
const Le = "Do this on BitLogin's own page.", kt = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), St = (l) => kt.has(l.t), Tt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Nt = (l) => Tt.has(l.t), se = (l) => `${l.toLocaleString("en-US")} ${l === 1 ? "sat" : "sats"}`, ge = (l) => {
  try {
    return new URL(l).host;
  } catch {
    return l;
  }
}, Re = ht(typeof location > "u" ? "" : location.origin);
let He = !1;
function At() {
  He || typeof globalThis.fetch != "function" || (He = !0, globalThis.fetch = Re.wrap(globalThis.fetch.bind(globalThis)), mt(globalThis));
}
function Dt(l) {
  At();
  let z = null, w = null, k = [];
  const r = /* @__PURE__ */ new Map(), A = yt();
  let J = { day: 0, count: 0 };
  const u = (t, i = Le) => l.say({ t: "refused", id: t, words: i }), U = () => (l.services?.() ?? []).map((t) => t.endpoint), q = () => l.lists?.() ?? De, P = () => q() ? { site: l.site() } : {}, B = (t) => Re.set(t ? { vr: !0, signedIn: !!l.signer(), mints: z?.state().mints ?? [], servers: k, services: U(), ...P() } : null);
  let H = null;
  const le = async (t) => (H && Date.now() - H.at < 6e4 || (H = { sats: await t.pay.settings().then((i) => i.limitSats).catch(() => Ke.default), at: Date.now() }), H.sats), X = (t, i) => i > 0 && setTimeout(() => void t.vrNotice(i).catch(() => {
  }), 0), b = async (t) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-9PmEG3n0.js"), a = await t.ecash.load();
    Re.set({ vr: !0, signedIn: !0, mints: a.mints, servers: k, services: U(), ...P() });
    const d = z ?? i(t.ecash);
    return await d.open({ check: !1 }), z = d, d;
  }, x = async (t) => {
    if (w) return w;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((d) => d.f);
    k = await t.drive.servers().then((d) => Array.isArray(d) ? d : d?.mine ?? []).catch(() => []), B(!0);
    const a = i(t.drive, { confirmPay: async () => !1 });
    return await a.open(), w = a, a;
  }, re = (t) => {
    const i = t.state();
    return { t: "wallet-state", balance: t.balance(), mints: i.mints.map((a) => ({ mint: a, sats: i.tokens.filter((d) => d.mint === a).reduce((d, m) => d + m.proofs.reduce((g, c) => g + c.amount, 0), 0) })) };
  }, F = async (t, i, a) => {
    const m = await (await b(t)).quote(a), g = await le(t);
    if (xe(m.amount, g)) return u(i, `That is over the ${se(g)} a site may ask for at once. Do this on BitLogin's own page.`);
    const c = { what: "pay", id: i, quoted: m, sats: m.amount, fee: m.feeReserve };
    return l.say({ t: "confirm", id: i, confirm: A.issue(c), what: "pay", sats: m.amount, fee: m.feeReserve });
  }, oe = async (t, i) => {
    await x(t);
    const a = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return l.say({ t: "confirm", id: i.id, confirm: A.issue(a), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, ee = async (t) => (await (await x(t)).open()).folders.flatMap((a) => (a.files ?? []).map((d) => ({ id: d.id, name: d.name, size: d.size, type: d.type, private: !!d.key, folder: a.name }))), te = async (t, i, a) => {
    const d = l.pubkey?.() ?? null, m = l.services?.() ?? [];
    if (!d || m.length === 0) return u(i);
    const [{ bestReceipt: g, readListing: c, readReceipt: p, receiptGood: y, underFloor: $, LEAST_PRICE_SATS: T }, { createUnlockClient: L, holdToListing: O, newOrderKey: W }] = await Promise.all([import("./bitlogin-shared-CaT7YDVQ.js").then((o) => o.bI), import("./bitlogin-shared-C3PnynvX.js")]);
    B(!0);
    const ce = l.site(), I = { pubkey: d, auth: (o) => t.pay.auth(o), open: (o, Y) => t.nip44Decrypt(o, Y) }, K = m.map((o) => ({ service: o, client: L(o, I) })), M = Promise.all(K.map(({ client: o }) => o.policy().catch(() => null))), C = () => Date.now() / 1e3;
    let j = !1;
    const v = (o, Y, Ue) => {
      if (Y === ce && l.tookReceipt?.(o, a))
        return l.say({ t: "bought", id: i, receipt: o }), !0;
      if (!(l.showsElsewhere?.() ?? gt))
        return j = !0, !1;
      const Ee = Math.floor(Date.now() / 864e5);
      if (J.day !== Ee && (J = { day: Ee, count: 0 }), J.count >= vt)
        return u(i), !0;
      J.count += 1;
      const $e = Ue || a.slice(71);
      return l.say({ t: "confirm", id: i, confirm: A.issue({ what: "have", id: i, receipt: o, title: $e }), what: "have", title: $e }), !0;
    }, _ = (await t.pay.receipts()).receipts.map((o) => ({ receipt: p(o.event, m), via: o.via, title: o.title })).filter((o) => o.receipt?.buyer === d), Z = g(_.filter((o) => o.receipt.listing === a).map((o) => o.receipt), { buyer: d, listing: a, now: C() });
    if (Z) {
      const o = _.find((Y) => Y.receipt.event.id === Z.event.id);
      if (v(Z.event, o?.via ?? "", o?.title ?? "")) return;
    }
    const Q = await M, ve = typeof document < "u" && Ve(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((o) => o.trim()).filter(Boolean).slice(0, 3) : [], de = await t.pay.listing(a, [...ve, ...Q.flatMap((o) => o?.relays ?? [])]), S = c(de.event, a, m);
    if (!S) return u(i, de.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : de.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (S.shared) return u(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if ($(S)) return u(i, `This is listed at ${se(S.priceSats)}, under the ${se(T)} that is the least anything in a world is sold for. Nothing was spent.`);
    const pe = K.findIndex(({ service: o }) => o.pubkey === S.service.pubkey), f = Q[pe];
    if (!f) return u(i, `${ge(S.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (f.sandbox) return u(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const n = K[pe].client, s = (await n.receipts().catch(() => [])).find((o) => o.status === "active" && y(o.receipt, { buyer: d, listing: S.coordinate, now: C() }));
    if (s && (await t.pay.keep([{ event: s.receipt.event, title: S.title, via: "" }]).catch(() => null), v(s.receipt.event, "", S.title)))
      return;
    const D = await b(t);
    let R = (await t.pay.settings().catch(() => ({ orders: [] }))).orders.find((o) => o.listing === S.coordinate && o.service === S.service.endpoint) ?? null, h = null;
    try {
      h = R ? await n.resume(S, R.order) : null, R && !h && (await t.pay.dropOrder(R.order).catch(() => null), R = null);
    } catch (o) {
      if (o?.code !== "withdrawn") throw o;
      return R && await t.pay.dropOrder(R.order).catch(() => null), u(i, `${R?.title || S.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${ge(S.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const G = R?.key ?? W();
    try {
      h ??= await n.quote(S, G, "");
    } catch (o) {
      if (j) return u(i, "This isn't for sale just now. Nothing was spent.");
      throw o;
    }
    if (O(h, S, { client: "", fee: f.fee }), D.state().mints.length === 0) return u(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const ue = h.legs.filter((o) => o.status !== "settled"), be = /* @__PURE__ */ new Map();
    let he = 0;
    for (const o of ue) {
      const Y = await D.quote(o.invoice);
      if (Y.amount !== o.sats) return u(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      be.set(o.hash, Y), he += Y.feeReserve;
    }
    const ke = ue.reduce((o, Y) => o + Y.sats, 0);
    if (D.balance() < ke + he) return u(i, `This needs up to ${se(ke + he)}, and you hold ${se(D.balance())}. Add sats, then ask again.`);
    const We = await t.pay.profile(S.seller).catch(() => ({ name: "" })), Ce = { what: "buy", id: i, listing: S, plan: h, client: n, key: G, quotes: be, ...j ? { held: !0 } : {} };
    return l.say({
      t: "confirm",
      id: i,
      confirm: A.issue(Ce),
      what: "buy",
      title: S.title,
      seller: We.name,
      sellerKey: S.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: ke,
      total: h.totalSats,
      fee: he,
      service: ge(S.service.endpoint),
      mint: ge([...be.values()][0]?.mint ?? ""),
      lasts: S.termSeconds ?? 0,
      lines: h.legs.map((o) => ({ role: o.role, sats: o.sats, paid: o.status === "settled", ...o.label ? { label: o.label } : {} }))
    });
  }, fe = async (t, i, a) => {
    if (a.held) return u(i);
    const { completePurchase: d } = await import("./bitlogin-shared-C3PnynvX.js"), { listing: m, plan: g, client: c } = a, p = l.site(), y = await b(t);
    try {
      await t.pay.keepOrder({ listing: m.coordinate, order: g.order, key: a.key, service: m.service.endpoint, title: m.title, via: p, client: "" });
    } catch {
      return u(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let $ = 0;
    try {
      const T = await d({
        client: c,
        listing: m,
        plan: g,
        pay: async (L) => {
          const O = a.quotes.get(L.hash) ?? await y.quote(L.invoice);
          if (O.amount !== L.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const W = await y.pay(O);
          return $ += W.paid + W.fee, W;
        }
      });
      return await t.pay.keep([{ event: T.receipt.event, title: m.title, via: p }]).catch(() => null), await t.pay.dropOrder(g.order).catch(() => null), X(t, $), l.tookReceipt?.(T.receipt.event, m.coordinate) ? l.say({ t: "bought", id: i, receipt: T.receipt.event, ...T.delivery ? { delivery: T.delivery } : {} }) : u(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (T) {
      X(t, $);
      const L = T;
      return L?.name === "PartPaidError" && L.cause_?.code === "withdrawn" ? u(i, `${se(L.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : L?.name === "PartPaidError" ? u(i, `${se(L.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : L?.code === "receipt" || L?.code === "delivery" ? u(i, `${L.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (g.legs.every((O) => O.status !== "settled") && await t.pay.dropOrder(g.order).catch(() => null), u(i, String(L?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, V = async (t, i, a) => {
    let d = a;
    if (d.kind === 5) {
      const c = ft(d.tags);
      if (!c) return u(i, ye);
      const p = await t.vrDelete(c, d.content, !0), y = Be(d);
      return l.say({ t: "confirm", id: i, confirm: A.issue({ what: "delete", id: i, ids: c, reason: d.content }), what: "sign", title: y.title, warning: y.warning, words: p.lines });
    }
    let m;
    if (d.kind === 0) {
      const c = await Promise.race([t.profileContent(), new Promise((y) => setTimeout(() => y(null), 5e3))]).catch(() => null);
      if (!c?.answered) return u(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${ye[0].toLowerCase()}${ye.slice(1)}`);
      m = c.content ?? "{}";
      const p = wt(d.content, m);
      if (p === null) return u(i, ye);
      d = { ...d, content: p };
    }
    await t.vrProposeCheck(d);
    const g = Be(d, m);
    return l.say({ t: "confirm", id: i, confirm: A.issue({ what: "sign", id: i, event: d }), what: "sign", title: g.title, warning: g.warning, words: g.lines });
  }, we = async (t, i) => {
    const a = l.pubkey?.() ?? null, d = l.site(), m = (Q) => u(i.id, Q);
    if (!a || !q()) return u(i.id);
    B(!0);
    const { world: g, change: c, key: p } = i, y = i.list ?? null, $ = je(c);
    let T = null;
    try {
      const Q = await fetch(`${d}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      T = Q.ok ? await Q.json() : null;
    } catch {
      T = null;
    }
    const L = Ye(T, d, g);
    if (!L) return m("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!L.keepers.includes(a)) return m("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (p === a) return m("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const O = y ? ze(y, { root: [a] }) : null;
    if (y && (!O?.ok || O.subject !== g || O.scope !== $)) return m("The list this world handed over isn't your list for it. Nothing was changed.");
    const [W, ce] = await Promise.all([t.guests.find(g, $).catch(() => ({ event: null, answered: !1 })), t.pay.profile(p).catch(() => ({ name: "" }))]), I = y;
    if (W.event && (!I || W.event.id !== I.id) && (!I || W.event.created_at >= (I.created_at ?? 0))) return m("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const K = Je(O?.ok ? O.entries : [], c, p);
    if (!K) return m("That changes nothing: they are already as asked. Nothing was changed.");
    const M = ce.name || "an account with no name", C = L.d, j = $ === "user-allow" ? "guest" : "block", v = !y, _ = [
      `${M} (${p.slice(0, 8)}…${p.slice(-4)})`,
      `Your ${j} list for ${C} will name ${K.length} ${K.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...v ? [`No ${j} list for ${C} was found${W.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${M}.`] : []
    ], Z = { what: "list", id: i.id, world: g, scope: $, after: K, ...I?.created_at !== void 0 ? { replaces: I.created_at } : {}, ask: { world: g, change: c, key: p, list: y } };
    return l.say({
      t: "confirm",
      id: i.id,
      confirm: A.issue(Z),
      what: "list",
      title: { allow: `Let ${M} into ${C}?`, unallow: `Take ${M} off the list for ${C}?`, block: `Block ${M} from ${C}?`, unblock: `Unblock ${M} in ${C}?` }[c],
      words: _,
      ...v ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      z = null, w = null, r.clear(), H = null, B(!1);
    },
    async handle(t) {
      const i = l.signer();
      if (!i) return u(t.id);
      try {
        if (t.t === "walletState") return l.say({ ...re(await b(i)), id: t.id });
        if (t.t === "walletReceive") {
          const c = await b(i), p = t.mint ?? c.state().mints[0];
          if (!p || !c.state().mints.includes(p)) return u(t.id, "Add a mint on BitLogin's own page first.");
          const y = await c.fund(p, t.sats);
          return r.set(y.quote, y), l.say({ t: "invoice", id: t.id, invoice: y.invoice, quote: y.quote, sats: y.amount });
        }
        if (t.t === "walletClaim") {
          const c = await b(i), p = r.get(t.quote);
          if (!p) return u(t.id);
          const y = await c.claim(p);
          return y && r.delete(t.quote), l.say({ ...re(c), id: t.id, claimed: y });
        }
        if (t.t === "walletSend" || t.t === "pay") return await F(i, t.id, t.invoice);
        if (t.t === "buy") return await te(i, t.id, t.listing);
        if (t.t === "propose") return await V(i, t.id, t.event);
        if (t.t === "guests") return await we(i, t);
        if (t.t === "walletToken") return u(t.id);
        if (t.t === "walletTake") {
          const c = await b(i), { getTokenMetadata: p } = await import("./bitlogin-shared-BooorIKj.js"), y = p(t.token);
          if (!c.state().mints.includes(y.mint)) return u(t.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const $ = { what: "take", id: t.id, token: t.token, sats: Number(y.amount), mint: y.mint };
          return l.say({ t: "confirm", id: t.id, confirm: A.issue($), what: "take", sats: $.sats, mint: $.mint });
        }
        if (t.t === "filesList") return l.say({ t: "files", id: t.id, files: await ee(i) });
        if (t.t === "file-pick") {
          const c = await ee(i);
          return l.say({ t: "confirm", id: t.id, confirm: A.issue({ what: "pick", id: t.id, files: c.map((p) => p.id) }), what: "pick", files: c });
        }
        if (t.t === "fileOpen") {
          const p = await (await x(i)).get(t.file);
          return l.say({ t: "file", id: t.id, name: p.name, type: p.type, bytes: p.bytes });
        }
        if (t.t === "fileSave" || t.t === "file-save") return await oe(i, t);
        const a = A.answer(t.confirm, t.yes);
        if (!a) return u(t.id, "Nothing was done.");
        if (a.what === "pay") {
          const c = await (await b(i)).pay(a.quoted);
          return X(i, c.paid + c.fee), l.say({ t: "paid", id: t.id, ...c.preimage ? { preimage: c.preimage } : {} });
        }
        if (a.what === "buy") return await fe(i, t.id, a);
        if (a.what === "have")
          return l.tookReceipt?.(a.receipt, "") ? (setTimeout(() => void i.vrNoticeShown(a.title).catch(() => {
          }), 0), l.say({ t: "bought", id: t.id, receipt: a.receipt })) : u(t.id, "Nothing was done.");
        if (a.what === "delete") {
          const c = l.pubkey?.() ?? null, y = (await i.vrDelete(a.ids, a.reason)).event, $ = y ? y.tags.filter((T) => T[0] === "e").map((T) => T[1]) : [];
          return !y || !Ae(y) || y.pubkey !== c || y.kind !== 5 || JSON.stringify($) !== JSON.stringify(a.ids) || y.tags.some((T) => T[0] === "a") ? u(t.id, "Nothing was done.") : l.say({ t: "signed", id: t.id, event: y });
        }
        if (a.what === "sign") {
          const c = l.pubkey?.() ?? null, p = await i.signEvent({ kind: a.event.kind, content: a.event.content, tags: a.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Ae(p) && p.pubkey === c && p.kind === a.event.kind && p.content === a.event.content && JSON.stringify(p.tags) === JSON.stringify(a.event.tags) && Math.abs(p.created_at - Date.now() / 1e3) < 600 ? l.say({ t: "signed", id: t.id, event: p }) : u(t.id, "Nothing was done.");
        }
        if (a.what === "list") {
          const c = l.pubkey?.() ?? null, p = await i.guests.sign(a.world, a.scope, a.after, a.replaces);
          return !c || !Fe(p, { pubkey: c, ...a.ask, now: Date.now() / 1e3 }) ? u(t.id, "Nothing was done.") : l.say({ t: "signed", id: t.id, event: p });
        }
        if (a.what === "pick") {
          if (!t.file || !a.files.includes(t.file)) return u(t.id, "Nothing was done.");
          const c = await (await x(i)).get(t.file);
          return l.say({ t: "file", id: t.id, name: c.name, type: c.type, bytes: c.bytes });
        }
        if (a.what === "take") {
          const c = await b(i);
          return await c.receive(a.token), l.say({ ...re(c), id: t.id });
        }
        const d = await x(i), m = await d.worldFolder(l.site()), g = await d.put(m.id, { name: a.name, type: a.type, bytes: a.bytes }, { private: a.private });
        return l.say({ t: "file-saved", id: t.id, name: g.name, size: g.size, private: !!g.key });
      } catch (a) {
        return u(t.id, String(a?.message || Le).slice(0, 200));
      }
    }
  };
}
const Lt = { burst: 10, perMs: 6e4, hourly: 60 };
function Pt(l = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const z = location.origin;
  let w = Me(location.ancestorOrigins?.[0] ?? ""), k = null, r = null, A = null, J = null, u = !1, U = null, q = null, P = 0, B = !1, H = N();
  const le = { burst: ne.passBurst, perMs: ne.perMs, hourly: ne.passHourly };
  let X = N(le), b = null, x = null, re = !1, F = [], oe = [], ee = !1, te = { quiet: N(ie.quiet), public: N(ie.public), sensitive: N(ie.sensitive), read: N(ie.read) };
  const fe = (f = [], n = []) => ({
    quiet: N(ie.quiet),
    public: N(ie.public, f),
    sensitive: N(ie.sensitive, n),
    read: N(ie.read)
  });
  let V = null;
  const we = { sign: N(ae), wallet: N(ae), pay: N(ae), tip: N(ae), buy: N(ae), guests: N(Lt), save: N(ae), pick: N(ae) }, t = () => {
    if (!V) return;
    clearTimeout(V.timer);
    const { id: f } = V;
    V = null, w && window.parent.postMessage(Se({ t: "refused", id: f }), w);
  };
  let i = null, a = null;
  const d = Ve(z) ? Ze(document.documentElement.dataset.unlockService) : null, m = d ? [...Oe, d] : Oe;
  let g = [];
  const c = () => {
    B && r && w && k?.holdReceipts(w, g).catch(() => {
    });
  }, p = async () => {
    g = [], !(!r || !w || !k) && (g = me(await k.heldReceipts(w).catch(() => []), r, m));
  }, y = () => {
    g = [];
  }, $ = (f) => r ? lt(g.map((n) => Te(n, m)).filter((n) => !!n), { buyer: r, listing: f, now: Date.now() / 1e3 }) : null, T = async () => k ??= await ut(l), L = () => {
    t();
    const f = k;
    k = null, r = null, U = null, q = null, P = 0, B = !1, b = null, g = [], A = null, J = null, u = !1, f?.destroy();
  }, O = async () => {
    const f = k;
    if (!f || !r || !B || !w) return;
    const n = await f.checkTakenBack(w).catch(() => "ok");
    if (!(n === "ok" || k !== f)) {
      if (n === "vr-off")
        return u = !1, Z.reset(), v(_());
      L(), v(_());
    }
  };
  let W = null;
  const ce = N(ae), I = () => {
    t();
    const f = k, n = w;
    k = null, r = null, U = null, q = null, P = 0, B = !1, b = null, F = [], M = !1, A = null, J = null, u = !1, y(), f && (n ? f.forgetSignerGrant(n) : Promise.resolve()).catch(() => {
    }).finally(() => f.destroy());
  };
  let K = null, M = !1;
  const C = async (f = !1) => {
    if (!w) return;
    const n = await (await T()).restoreSignerGrant(w, Ne(w) || void 0, f);
    n && (M = n.guest === !0, A = n.deviceGrant ?? null, u = n.vr === !0, J = n.devicePubkey ?? null, r = n.pubkey, U = n.name ?? null, q = n.profile ?? null, P = n.until, B = !M, b = n.permissions ?? null, F = b ? [] : n.more ?? [], b ? te = fe(n.signed, n.signedSensitive) : H = N(ne, n.signed), n.check === "overdue" ? await O() : n.check === "due" && O(), X = N(le, n.signedPass), await p());
  }, j = () => K ??= (async () => {
    try {
      await C();
    } catch {
    }
  })(), v = (f) => {
    w && window.parent.postMessage(Se(f), w);
  }, _ = (f) => (r && Date.now() / 1e3 >= P && I(), {
    t: "state",
    ...f ? { id: f } : {},
    unlocked: !!r,
    ...r ? { pubkey: r, until: P, remembered: B } : {},
    ...r && M ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...r && (q?.name || U) ? { name: q?.name || U } : {},
    ...r && q?.picture ? { picture: q.picture } : {},
    ...r && q?.about ? { about: q.about } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...r && b ? { permissions: b } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...r && !b && F.length ? { more: F } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...b ? {} : { offers: [...ot] },
    ...r && A ? { device: !0 } : {},
    ...r && u ? { vr: bt.filter((n) => (n !== "buy" || _e(z)) && (n !== "lists" || De)) } : {}
  }), Z = Dt({
    signer: () => k,
    site: () => w,
    say: v,
    pubkey: () => r,
    services: () => m,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    tookReceipt: (f, n) => {
      const e = Te(f, m);
      return !r || !e || !qe(e, { buyer: r, listing: n || e.listing, now: Date.now() / 1e3 }) ? !1 : (g = me([e.event, ...g.filter((s) => s.id !== e.event.id)], r, m), c(), !0);
    }
  }), Q = async (f) => {
    const n = Me(f.origin);
    if (!n || (w ||= n, n !== w)) return;
    const e = Qe(f.data);
    if (!e || e.t === "buy" && !_e(z)) return;
    if (await j(), e.t === "state") return v(_(e.id));
    if (e.t === "lock")
      return I(), v(_(e.id));
    if (e.t === "wantFamily")
      return ee = !!e.family && e.family === Ne(w) && Pe(e.family), e.guest && ee && !r && await C(!0).catch(() => {
      }), v({ ..._(e.id), familyTaken: ee, ...e.guest ? { guestTaken: ee && M && !!r } : {} });
    if (e.t === "wantMore")
      return oe = e.more, v(_(e.id));
    if (e.t === "want") {
      const h = Xe(w, e.permissions);
      return x = h ? e.permissions : null, re = !h, v({ ..._(e.id), taken: h });
    }
    if (e.t === "pairCancel")
      return W?.id, e.id, v(_(e.id));
    if (e.t === "pair")
      return v({ t: "pairing-expired", id: e.id, why: "paused" });
    const s = () => v({ t: "refused", id: e.id });
    if (r && Date.now() / 1e3 >= P && I(), !k || !r) return s();
    if (A && e.t !== "pass") return v({ t: "refused", id: e.id, words: pt });
    if (e.t === "vrOff")
      return u && (u = !1, Z.reset(), await k.vrOff().catch(() => {
      })), v(_(e.id));
    if (St(e))
      return !u || b ? v({ t: "refused", id: e.id, words: Le }) : Z.handle(e);
    if (e.t === "have") {
      const h = $(e.listing);
      return v(h ? { t: "receipt", id: e.id, receipt: h.event } : { t: "none", id: e.id });
    }
    if (u && !b && Nt(e) && (e.t !== "guests" || De)) {
      const h = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, G = e.t === "propose" ? Ge(e.event, w, Date.now() / 1e3) : null;
      return !r || e.t === "propose" && !G || !we[h].take(Date.now()) ? s() : Z.handle(G ? { t: "propose", id: e.id, event: G } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const h = b && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? b ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((ue) => ue ? { what: "sign", event: ue } : null)(Ge(e.event, w, Date.now() / 1e3));
      if (!h || !we[h.what].take(Date.now())) return s();
      t();
      const G = e.id;
      return V = { id: G, ask: h, timer: setTimeout(() => V?.id === G && t(), et) }, v({ t: "asking", id: G });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!b || e.t !== "encrypt" && !te.read.take(Date.now())) return s();
      try {
        const h = e.t === "read" ? await k.appDecryptEvent(e.event) : e.t === "encrypt" ? await k.appEncrypt(e.peer, e.text, e.scheme) : await k.appDecrypt(e.peer, e.text, e.scheme);
        return v({ t: "text", id: e.id, text: h });
      } catch {
        return s();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (b) return s();
      try {
        if (e.t === "find") return v({ t: "found", id: e.id, d: await k.worldFind(e.slot) });
        if (e.t === "open") return v({ t: "opened", id: e.id, ...await k.worldOpen(e.event) });
        const h = await k.worldSave(e.slot, e.data);
        return h.pubkey !== r ? s() : v({ t: "signed", id: e.id, event: h });
      } catch {
        return s();
      }
    }
    if (e.t === "follow") {
      if (b || !F.includes("follows")) return s();
      try {
        const h = await k.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return h.pubkey !== r ? s() : v({ t: "signed", id: e.id, event: h });
      } catch {
        return s();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (b) return s();
      try {
        const h = e.t === "score" ? await k.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await k.worldAchieve(e.world, e.achievement, e.title);
        return h.pubkey !== r ? s() : v({ t: "signed", id: e.id, event: h });
      } catch {
        return s();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (b || !F.includes("messages")) return s();
      try {
        if (e.t === "unwrap") return v({ t: "message", id: e.id, message: await k.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const G = await k.worldReach(e.relays);
          return G.pubkey !== r ? s() : v({ t: "signed", id: e.id, event: G });
        }
        const h = await k.worldSeal(e.to, e.text);
        return h.message.pubkey !== r || h.seals.some((G) => G.pubkey !== r) ? s() : v({ t: "sealed", id: e.id, message: h.message, seals: h.seals });
      } catch {
        return s();
      }
    }
    if (e.t === "pass") {
      if (!tt(b) || e.session === r || !X.take(Date.now())) return s();
      try {
        const h = await k.roomPass(e.session);
        if (h.pubkey !== (A ? J : r)) return s();
        v({ t: "signed", id: e.id, event: h, ...A ? { device: A } : {} }), k.touchSignerGrant(w, H.times(), void 0, X.times()).catch(() => {
        });
      } catch {
        s();
      }
      return;
    }
    const D = Date.now(), E = b ? nt(b, e.event, w, D / 1e3) : M ? it(e.event, w, D / 1e3) : at(e.event, w, D / 1e3);
    if (!E) return s();
    const R = b ? st(E.kind) : null;
    if (!(R ? te[R] : H).take(D)) return s();
    try {
      const h = await k.signEvent(E);
      if (h.pubkey !== r) return s();
      v({ t: "signed", id: e.id, event: h }), R ? R !== "quiet" && k.touchSignerGrant(w, te.public.times(), te.sensitive.times()).catch(() => {
      }) : k.touchSignerGrant(w, H.times()).catch(() => {
      });
    } catch {
      s();
    }
  }, ve = async (f, n, e) => {
    if (n.app && n.app.site !== w || n.site && n.site !== w) throw new Error("for another site");
    if (n.family && n.family !== Ne(w)) throw new Error("for another family");
    q = n.profile ?? null, M = !1, A = n.deviceGrant ?? null, u = n.vr === !0, J = n.devicePubkey ?? null, b = n.app?.permissions ?? null, F = b || n.family ? [] : n.more ?? [], te = fe(), r = n.pubkey, U = e ?? null, H = N(), X = N(le), t(), y();
    const D = (n.family && !n.app ? Pe(n.family) : dt(w) !== null) && !F.includes("messages") ? ne.grantSec : ne.unknownGrantSec;
    P = Math.floor(Date.now() / 1e3) + (n.remember ? D : ne.visitSec), A && (P = Math.min(P, Number(A.tags.find((E) => E[0] === "expiration")?.[1]) || 0)), B = n.remember === !0 && await f.keepSignerGrant({ site: w, until: P, ...U ? { name: U } : {} }).catch(() => !1), B || (P = Math.min(P, Math.floor(Date.now() / 1e3) + ne.visitSec)), c();
  }, de = async (f) => {
    const n = rt(f.data);
    if (!n || !f.source) return;
    const e = (s) => f.source.postMessage(ct(s), z);
    if (n.t === "hello") {
      if (!w) return;
      await j();
      try {
        const s = await (await T()).beginHandoff();
        i = { nonce: n.nonce, from: f.source }, a = i, e({ t: "frame", nonce: n.nonce, world: w, recipient: s, ...M && r ? { guest: !0 } : {}, ...x ? { wants: x } : {}, ...re ? { turnedDown: !0 } : {}, ...!x && oe.length ? { more: oe } : {}, ...!x && r && !b && F.length ? { has: F } : {}, ...ee && !oe.length ? { family: !0 } : {}, ...r && V ? { ask: V.ask, pubkey: r } : {} });
      } catch {
      }
      return;
    }
    if (n.t === "answer") {
      if (!i || i.nonce !== n.nonce || i.from !== f.source || n.world !== w) return;
      const s = V;
      if (!s || !r) return e({ t: "done", nonce: n.nonce, ok: !1 });
      clearTimeout(s.timer), V = null;
      let D = { t: "refused", id: s.id };
      if (s.ask.what === "wallet" && Ie(n.wallet) && (D = { t: "wallet", id: s.id, uri: Ie(n.wallet) }), s.ask.what === "pay" && n.paid?.invoice === s.ask.invoice && (D = { t: "paid", id: s.id, ...n.paid.preimage ? { preimage: n.paid.preimage } : {} }), s.ask.what === "tip" && n.tipped?.sats === s.ask.sats && (D = { t: "paid", id: s.id, ...n.tipped.preimage ? { preimage: n.tipped.preimage } : {} }), s.ask.what === "buy" && n.bought) {
        const E = Te(n.bought.receipt, m);
        qe(E, { buyer: r, listing: s.ask.listing, now: Date.now() / 1e3 }) && (D = { t: "bought", id: s.id, receipt: E.event, ...n.bought.delivery ? { delivery: n.bought.delivery } : {} }, g = me([E.event, ...g.filter((R) => R.id !== E.event.id)], r, m), c());
      }
      if (s.ask.what === "guests" && n.listed && Fe(n.listed, { pubkey: r, world: s.ask.world, change: s.ask.change, key: s.ask.key, list: s.ask.list, now: Date.now() / 1e3 }) && (D = { t: "signed", id: s.id, event: n.listed }), s.ask.what === "save" && n.saved && (D = { t: "file-saved", id: s.id, ...n.saved }), s.ask.what === "pick" && n.file && (D = { t: "file", id: s.id, ...n.file }), s.ask.what === "sign" && n.event) {
        const E = n.event, R = s.ask.event;
        Ae(E) && E.pubkey === r && E.kind === R.kind && E.content === R.content && JSON.stringify(E.tags) === JSON.stringify(R.tags) && Math.abs(E.created_at - Date.now() / 1e3) < 600 && (D = { t: "signed", id: s.id, event: E });
      }
      return v(D), e({ t: "done", nonce: n.nonce, ok: D.t !== "refused" || !n.event && !n.wallet && !n.paid && !n.saved && !n.file && !n.tipped && !n.bought && !n.listed });
    }
    if (n.t === "held") {
      if (!a || a.nonce !== n.nonce || a.from !== f.source || n.world !== w || !r) return;
      g = me(n.receipts, r, m), c();
      return;
    }
    if (n.t === "guestSeal") {
      if (!i || i.nonce !== n.nonce || i.from !== f.source || n.world !== w) return;
      const s = M && r && ce.take(Date.now()) ? await (await T()).sealGuest(n.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: n.nonce, sealed: s });
    }
    if (n.t === "grant" && !(!i || i.nonce !== n.nonce || i.from !== f.source || n.world !== w)) {
      i = null;
      try {
        const s = await T();
        await ve(s, await s.acceptHandoff(n.sealed), n.name), e({ t: "done", nonce: n.nonce, ok: !0 });
      } catch {
        I(), e({ t: "done", nonce: n.nonce, ok: !1 });
      }
      v(_());
    }
  }, S = (f) => {
    if (f.source === window.parent) return void Q(f);
    f.origin === z && f.source !== window && de(f);
  };
  window.addEventListener("message", S);
  const pe = setInterval(() => void O(), 36e5);
  return w && (window.parent.postMessage(Se({ t: "ready" }), w), j().then(() => {
    r && v(_());
  })), {
    embedded: !0,
    stop() {
      clearInterval(pe), window.removeEventListener("message", S), I();
    }
  };
}
export {
  Pt as startEmbeddedSigner
};
