import { v as Re } from "./bitlogin-shared-BZjgydjZ.js";
import { a4 as Ve, o as Je, y as Ue, a5 as Ke, a6 as Ye, a7 as je, P as ze, a8 as Qe, w as $e, a9 as R, aa as oe, ab as le, ac as ee, l as Xe, U as Be, ad as Oe, ae as Ze, z as Ge, J as et, Q as tt, af as nt, ag as it, ah as at, ai as st, A as rt, H as Fe, C as ot, aj as Ie, ak as lt, al as ct, am as dt, an as ut, ao as ft, ap as wt, aq as pt, ar as qe, k as De, p as We, as as ke, B as ht, at as yt, a as gt, au as mt } from "./bitlogin-shared-B1n10T5Y.js";
import { c as vt } from "./bitlogin-shared-g-PJYsdY.js";
import { d as bt, V as Se, k as kt, F as St } from "./bitlogin-shared-CDpn6MSA.js";
import { d as Ce, f as Te } from "./bitlogin-shared-AXJOEtzi.js";
import { c as Tt, r as At, a as Rt, V as Lt, b as Ne, d as Ot } from "./bitlogin-shared-QUDGmAuk.js";
const Me = "Do this on BitLogin's own page.", Dt = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), Nt = (f) => Dt.has(f.t), Mt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Et = (f) => Mt.has(f.t), pe = (f) => `${f.toLocaleString("en-US")} ${f === 1 ? "sat" : "sats"}`, Ae = (f) => {
  try {
    return new URL(f).host;
  } catch {
    return f;
  }
};
function _t(f) {
  const H = xe ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return H ? Le.readWorldFile(H, f) : Promise.resolve(null);
}
const Le = Tt(typeof location > "u" ? "" : location.origin);
let He = !1, xe = null;
function Pt() {
  He || typeof globalThis.fetch != "function" || (He = !0, xe = globalThis.fetch.bind(globalThis), globalThis.fetch = Le.wrap(globalThis.fetch.bind(globalThis)), At(globalThis));
}
function $t(f) {
  Pt();
  let H = null, w = null, y = [];
  const o = /* @__PURE__ */ new Map(), L = Rt(), m = (n, i = Me) => f.say({ t: "refused", id: n, words: i }), B = () => (f.services?.() ?? []).map((n) => n.endpoint), x = () => f.lists?.() ?? Ne, G = () => x() ? { site: f.site() } : {}, P = (n) => Le.set(n ? { vr: !0, signedIn: !!f.signer(), mints: H?.state().mints ?? [], servers: y, services: B(), ...G() } : null);
  let $ = null;
  const ce = async (n) => ($ && Date.now() - $.at < 6e4 || ($ = { sats: await n.pay.settings().then((i) => i.limitSats).catch(() => ze.default), at: Date.now() }), $.sats), de = (n, i) => i > 0 && setTimeout(() => void n.vrNotice(i).catch(() => {
  }), 0), q = async (n) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-B4vlqvUW.js"), a = await n.ecash.load();
    Le.set({ vr: !0, signedIn: !0, mints: a.mints, servers: y, services: B(), ...G() });
    const h = H ?? i(n.ecash);
    return await h.open({ check: !1 }), H = h, h;
  }, b = async (n) => {
    if (w) return w;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((h) => h.f);
    y = await n.drive.servers().then((h) => Array.isArray(h) ? h : h?.mine ?? []).catch(() => []), P(!0);
    const a = i(n.drive, { confirmPay: async () => !1 });
    return await a.open(), w = a, a;
  }, Q = (n) => {
    const i = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: i.mints.map((a) => ({ mint: a, sats: i.tokens.filter((h) => h.mint === a).reduce((h, v) => h + v.proofs.reduce((S, d) => S + d.amount, 0), 0) })) };
  }, ge = async (n, i, a) => {
    const v = await (await q(n)).quote(a), S = await ce(n);
    if (Je(v.amount, S)) return m(i, `That is over the ${pe(S)} a site may ask for at once. Do this on BitLogin's own page.`);
    const d = { what: "pay", id: i, quoted: v, sats: v.amount, fee: v.feeReserve };
    return f.say({ t: "confirm", id: i, confirm: L.issue(d), what: "pay", sats: v.amount, fee: v.feeReserve });
  }, W = async (n, i) => {
    await b(n);
    const a = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return f.say({ t: "confirm", id: i.id, confirm: L.issue(a), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, ue = async (n) => (await (await b(n)).open()).folders.flatMap((a) => (a.files ?? []).map((h) => ({ id: h.id, name: h.name, size: h.size, type: h.type, private: !!h.key, folder: a.name }))), fe = async (n, i, a) => {
    const h = f.pubkey?.() ?? null, v = f.services?.() ?? [];
    if (!h || v.length === 0) return m(i);
    const [{ bestReceipt: S, readListing: d, readReceipt: p, receiptGood: g, underFloor: E, LEAST_PRICE_SATS: O }, { createUnlockClient: D, holdToListing: _, newOrderKey: F }] = await Promise.all([import("./bitlogin-shared-B1n10T5Y.js").then((r) => r.cf), import("./bitlogin-shared-D5vSYzk2.js")]);
    P(!0);
    const ne = f.site(), J = { pubkey: h, auth: (r) => n.pay.auth(r), open: (r, u) => n.nip44Decrypt(r, u) }, V = v.map((r) => ({ service: r, client: D(r, J) })), U = Promise.all(V.map(({ client: r }) => r.policy().catch(() => null))), K = () => Date.now() / 1e3;
    let ie = !1;
    const Y = (r, u, k) => u === ne && f.tookReceipt?.(r, a) ? (f.say({ t: "bought", id: i, receipt: r }), !0) : (f.showsElsewhere?.() ?? Lt) && f.holds?.(a) && f.tookReceipt?.(r, a) ? (f.say({ t: "bought", id: i, receipt: r }), !0) : (ie = !0, !1), ae = (await n.pay.receipts()).receipts.map((r) => ({ receipt: p(r.event, v), via: r.via, title: r.title })).filter((r) => r.receipt?.buyer === h), X = S(ae.filter((r) => r.receipt.listing === a).map((r) => r.receipt), { buyer: h, listing: a, now: K() });
    if (X) {
      const r = ae.find((u) => u.receipt.event.id === X.event.id);
      if (Y(X.event, r?.via ?? "", r?.title ?? "")) return;
    }
    const N = await U, ve = typeof document < "u" && Ue(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((r) => r.trim()).filter(Boolean).slice(0, 3) : [], se = await n.pay.listing(a, [...ve, ...N.flatMap((r) => r?.relays ?? [])]), l = d(se.event, a, v);
    if (!l) return m(i, se.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : se.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (l.shared) return m(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (E(l)) return m(i, `This is listed at ${pe(l.priceSats)}, under the ${pe(O)} that is the least anything in a world is sold for. Nothing was spent.`);
    const ye = V.findIndex(({ service: r }) => r.pubkey === l.service.pubkey), we = N[ye];
    if (!we) return m(i, `${Ae(l.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (we.sandbox) return m(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const re = V[ye].client, Z = (await re.receipts().catch(() => [])).find((r) => r.status === "active" && g(r.receipt, { buyer: h, listing: l.coordinate, now: K() }));
    if (Z && (await n.pay.keep([{ event: Z.receipt.event, title: l.title, via: "" }]).catch(() => null), Y(Z.receipt.event, "", l.title)))
      return;
    const he = await q(n);
    let j = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((r) => r.listing === l.coordinate && r.service === l.service.endpoint) ?? null, z = null;
    try {
      z = j ? await re.resume(l, j.order) : null, j && !z && (await n.pay.dropOrder(j.order).catch(() => null), j = null);
    } catch (r) {
      if (r?.code !== "withdrawn") throw r;
      return j && await n.pay.dropOrder(j.order).catch(() => null), m(i, `${j?.title || l.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Ae(l.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const be = j?.key ?? F();
    try {
      z ??= await re.quote(l, be, "");
    } catch (r) {
      if (ie) return m(i, "This isn't for sale just now. Nothing was spent.");
      throw r;
    }
    if (_(z, l, { client: "", fee: we.fee }), he.state().mints.length === 0) return m(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const c = z.legs.filter((r) => r.status !== "settled"), t = /* @__PURE__ */ new Map();
    let e = 0;
    for (const r of c) {
      const u = await he.quote(r.invoice);
      if (u.amount !== r.sats) return m(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      t.set(r.hash, u), e += u.feeReserve;
    }
    const s = c.reduce((r, u) => r + u.sats, 0);
    if (he.balance() < s + e) return m(i, `This needs up to ${pe(s + e)}, and you hold ${pe(he.balance())}. Add sats, then ask again.`);
    const A = await n.pay.profile(l.seller).catch(() => ({ name: "" })), T = { what: "buy", id: i, listing: l, plan: z, client: re, key: be, quotes: t, ...ie ? { held: !0 } : {} };
    return f.say({
      t: "confirm",
      id: i,
      confirm: L.issue(T),
      what: "buy",
      title: l.title,
      seller: A.name,
      sellerKey: l.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: s,
      total: z.totalSats,
      fee: e,
      service: Ae(l.service.endpoint),
      mint: Ae([...t.values()][0]?.mint ?? ""),
      lasts: l.termSeconds ?? 0,
      lines: z.legs.map((r) => ({ role: r.role, sats: r.sats, paid: r.status === "settled", ...r.label ? { label: r.label } : {} }))
    });
  }, te = async (n, i, a) => {
    if (a.held) return m(i);
    const { completePurchase: h } = await import("./bitlogin-shared-D5vSYzk2.js"), { listing: v, plan: S, client: d } = a, p = f.site(), g = await q(n);
    try {
      await n.pay.keepOrder({ listing: v.coordinate, order: S.order, key: a.key, service: v.service.endpoint, title: v.title, via: p, client: "" });
    } catch {
      return m(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let E = 0;
    try {
      const O = await h({
        client: d,
        listing: v,
        plan: S,
        pay: async (D) => {
          const _ = a.quotes.get(D.hash) ?? await g.quote(D.invoice);
          if (_.amount !== D.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const F = await g.pay(_);
          return E += F.paid + F.fee, F;
        }
      });
      return await n.pay.keep([{ event: O.receipt.event, title: v.title, via: p }]).catch(() => null), await n.pay.dropOrder(S.order).catch(() => null), de(n, E), f.tookReceipt?.(O.receipt.event, v.coordinate) ? f.say({ t: "bought", id: i, receipt: O.receipt.event, ...O.delivery ? { delivery: O.delivery } : {} }) : m(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (O) {
      de(n, E);
      const D = O;
      return D?.name === "PartPaidError" && D.cause_?.code === "withdrawn" ? m(i, `${pe(D.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : D?.name === "PartPaidError" ? m(i, `${pe(D.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : D?.code === "receipt" || D?.code === "delivery" ? m(i, `${D.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (S.legs.every((_) => _.status !== "settled") && await n.pay.dropOrder(S.order).catch(() => null), m(i, String(D?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, me = async (n, i, a) => {
    let h = a;
    if (h.kind === 5) {
      const d = bt(h.tags);
      if (!d) return m(i, Se);
      const p = await n.vrDelete(d, h.content, !0), g = Ce(h);
      return f.say({ t: "confirm", id: i, confirm: L.issue({ what: "delete", id: i, ids: d, reason: h.content }), what: "sign", title: g.title, warning: g.warning, words: p.lines });
    }
    let v;
    if (h.kind === 0) {
      const d = await Promise.race([n.profileContent(), new Promise((g) => setTimeout(() => g(null), 5e3))]).catch(() => null);
      if (!d?.answered) return m(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${Se[0].toLowerCase()}${Se.slice(1)}`);
      v = d.content ?? "{}";
      const p = kt(h.content, v);
      if (p === null) return m(i, Se);
      h = { ...h, content: p };
    }
    await n.vrProposeCheck(h);
    const S = Ce(h, v);
    return f.say({ t: "confirm", id: i, confirm: L.issue({ what: "sign", id: i, event: h }), what: "sign", title: S.title, warning: S.warning, words: S.lines });
  }, C = async (n, i) => {
    const a = f.pubkey?.() ?? null, h = f.site(), v = (N) => m(i.id, N);
    if (!a || !x()) return m(i.id);
    P(!0);
    const { world: S, change: d, key: p } = i, g = i.list ?? null, E = Qe(d);
    let O = null;
    try {
      const N = await fetch(`${h}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      O = N.ok ? await N.json() : null;
    } catch {
      O = null;
    }
    const D = Ke(O, h, S);
    if (!D) return v("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!D.keepers.includes(a)) return v("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (p === a) return v("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const _ = g ? Ye(g, { root: [a] }) : null;
    if (g && (!_?.ok || _.subject !== S || _.scope !== E)) return v("The list this world handed over isn't your list for it. Nothing was changed.");
    const [F, ne] = await Promise.all([n.guests.find(S, E).catch(() => ({ event: null, answered: !1 })), n.pay.profile(p).catch(() => ({ name: "" }))]), J = g;
    if (F.event && (!J || F.event.id !== J.id) && (!J || F.event.created_at >= (J.created_at ?? 0))) return v("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const V = je(_?.ok ? _.entries : [], d, p);
    if (!V) return v("That changes nothing: they are already as asked. Nothing was changed.");
    const U = ne.name || "an account with no name", K = D.d, ie = E === "user-allow" ? "guest" : "block", Y = !g, ae = [
      `${U} (${p.slice(0, 8)}…${p.slice(-4)})`,
      `Your ${ie} list for ${K} will name ${V.length} ${V.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...Y ? [`No ${ie} list for ${K} was found${F.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${U}.`] : []
    ], X = { what: "list", id: i.id, world: S, scope: E, after: V, ...J?.created_at !== void 0 ? { replaces: J.created_at } : {}, ask: { world: S, change: d, key: p, list: g } };
    return f.say({
      t: "confirm",
      id: i.id,
      confirm: L.issue(X),
      what: "list",
      title: { allow: `Let ${U} into ${K}?`, unallow: `Take ${U} off the list for ${K}?`, block: `Block ${U} from ${K}?`, unblock: `Unblock ${U} in ${K}?` }[d],
      words: ae,
      ...Y ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      H = null, w = null, o.clear(), $ = null, P(!1);
    },
    async handle(n) {
      const i = f.signer();
      if (!i) return m(n.id);
      try {
        if (n.t === "walletState") return f.say({ ...Q(await q(i)), id: n.id });
        if (n.t === "walletReceive") {
          const d = await q(i), p = n.mint ?? d.state().mints[0];
          if (!p || !d.state().mints.includes(p)) return m(n.id, "Add a mint on BitLogin's own page first.");
          const g = await d.fund(p, n.sats);
          return o.set(g.quote, g), f.say({ t: "invoice", id: n.id, invoice: g.invoice, quote: g.quote, sats: g.amount });
        }
        if (n.t === "walletClaim") {
          const d = await q(i), p = o.get(n.quote);
          if (!p) return m(n.id);
          const g = await d.claim(p);
          return g && o.delete(n.quote), f.say({ ...Q(d), id: n.id, claimed: g });
        }
        if (n.t === "walletSend" || n.t === "pay") return await ge(i, n.id, n.invoice);
        if (n.t === "buy") return await fe(i, n.id, n.listing);
        if (n.t === "propose") return await me(i, n.id, n.event);
        if (n.t === "guests") return await C(i, n);
        if (n.t === "walletToken") return m(n.id);
        if (n.t === "walletTake") {
          const d = await q(i), { getTokenMetadata: p } = await import("./bitlogin-shared-BooorIKj.js"), g = p(n.token);
          if (!d.state().mints.includes(g.mint)) return m(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const E = { what: "take", id: n.id, token: n.token, sats: Number(g.amount), mint: g.mint };
          return f.say({ t: "confirm", id: n.id, confirm: L.issue(E), what: "take", sats: E.sats, mint: E.mint });
        }
        if (n.t === "filesList") return f.say({ t: "files", id: n.id, files: await ue(i) });
        if (n.t === "file-pick") {
          const d = await ue(i);
          return f.say({ t: "confirm", id: n.id, confirm: L.issue({ what: "pick", id: n.id, files: d.map((p) => p.id) }), what: "pick", files: d });
        }
        if (n.t === "fileOpen") {
          const p = await (await b(i)).get(n.file);
          return f.say({ t: "file", id: n.id, name: p.name, type: p.type, bytes: p.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await W(i, n);
        const a = L.answer(n.confirm, n.yes);
        if (!a) return m(n.id, "Nothing was done.");
        if (a.what === "pay") {
          const d = await (await q(i)).pay(a.quoted);
          return de(i, d.paid + d.fee), f.say({ t: "paid", id: n.id, ...d.preimage ? { preimage: d.preimage } : {} });
        }
        if (a.what === "buy") return await te(i, n.id, a);
        if (a.what === "delete") {
          const d = f.pubkey?.() ?? null, g = (await i.vrDelete(a.ids, a.reason)).event, E = g ? g.tags.filter((O) => O[0] === "e").map((O) => O[1]) : [];
          return !g || !Re(g) || g.pubkey !== d || g.kind !== 5 || JSON.stringify(E) !== JSON.stringify(a.ids) || g.tags.some((O) => O[0] === "a") ? m(n.id, "Nothing was done.") : f.say({ t: "signed", id: n.id, event: g });
        }
        if (a.what === "sign") {
          const d = f.pubkey?.() ?? null, p = await i.signEvent({ kind: a.event.kind, content: a.event.content, tags: a.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Re(p) && p.pubkey === d && p.kind === a.event.kind && p.content === a.event.content && JSON.stringify(p.tags) === JSON.stringify(a.event.tags) && Math.abs(p.created_at - Date.now() / 1e3) < 600 ? f.say({ t: "signed", id: n.id, event: p }) : m(n.id, "Nothing was done.");
        }
        if (a.what === "list") {
          const d = f.pubkey?.() ?? null, p = await i.guests.sign(a.world, a.scope, a.after, a.replaces);
          return !d || !Ve(p, { pubkey: d, ...a.ask, now: Date.now() / 1e3 }) ? m(n.id, "Nothing was done.") : f.say({ t: "signed", id: n.id, event: p });
        }
        if (a.what === "pick") {
          if (!n.file || !a.files.includes(n.file)) return m(n.id, "Nothing was done.");
          const d = await (await b(i)).get(n.file);
          return f.say({ t: "file", id: n.id, name: d.name, type: d.type, bytes: d.bytes });
        }
        if (a.what === "take") {
          const d = await q(i);
          return await d.receive(a.token), f.say({ ...Q(d), id: n.id });
        }
        const h = await b(i), v = await h.worldFolder(f.site()), S = await h.put(v.id, { name: a.name, type: a.type, bytes: a.bytes }, { private: a.private });
        return f.say({ t: "file-saved", id: n.id, name: S.name, size: S.size, private: !!S.key });
      } catch (a) {
        return m(n.id, String(a?.message || Me).slice(0, 200));
      }
    }
  };
}
const Bt = { burst: 10, perMs: 6e4, hourly: 60 }, Gt = 5 * 6e4;
function Vt(f = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const H = location.origin;
  let w = $e(location.ancestorOrigins?.[0] ?? ""), y = null, o = null, L = null, m = null, B = !1, x = null, G = null, P = 0, $ = !1, ce = R();
  const de = { burst: oe.passBurst, perMs: oe.perMs, hourly: oe.passHourly };
  let q = R(de), b = null, Q = null, ge = !1, W = [], ue = [], fe = !1, te = { quiet: R(le.quiet), public: R(le.public), sensitive: R(le.sensitive), read: R(le.read) };
  const me = (c = [], t = []) => ({
    quiet: R(le.quiet),
    public: R(le.public, c),
    sensitive: R(le.sensitive, t),
    read: R(le.read)
  });
  let C = null;
  const n = { look: R(ee), sign: R(ee), wallet: R(ee), pay: R(ee), tip: R(ee), buy: R(ee), guests: R(Bt), save: R(ee), pick: R(ee) }, i = () => {
    if (!C) return;
    clearTimeout(C.timer);
    const { id: c } = C;
    C = null, w && window.parent.postMessage(Oe({ t: "refused", id: c }), w);
  };
  let a = null, h = null, v = null;
  const S = Ue(H) ? Xe(document.documentElement.dataset.unlockService) : null, d = S ? [...Be, S] : Be;
  let p = [];
  const g = () => {
    $ && o && w && y?.holdReceipts(w, p).catch(() => {
    });
  }, E = async () => {
    p = [], !(!o || !w || !y) && (p = ke(await y.heldReceipts(w).catch(() => []), o, d));
  }, O = () => {
    p = [];
  }, D = (c) => o ? gt(p.map((t) => De(t, d)).filter((t) => !!t), { buyer: o, listing: c, now: Date.now() / 1e3 }) : null, _ = async () => {
    if (y) return y;
    const c = await vt(f);
    return y ? (c.destroy(), y) : (c.onSignedOut(() => {
      y === c && (V(Gt), l(I()));
    }), c.onTakenBack(() => {
      y === c && (V(), l(I()));
    }), y = c);
  };
  let F = null;
  const ne = () => {
    const c = F;
    F = null, c && c.watchTakenBack(!1).catch(() => {
    });
  }, J = () => {
    if (document.visibilityState !== "visible" || !y || !o || !$ || N || !w || L) return ne();
    F !== y && (F = y, y.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? J() : ne());
  const V = (c) => {
    i(), ne();
    const t = y;
    y = null, o = null, x = null, G = null, P = 0, $ = !1, b = null, p = [], L = null, m = null, B = !1, c && t ? setTimeout(() => t.destroy(), c) : t?.destroy();
  }, U = async (c = !1) => {
    const t = y;
    if (!t || !o || !$ || !w) return;
    const e = await t.checkTakenBack(w, c).catch(() => "ok");
    if (!(e === "ok" || y !== t)) {
      if (e === "vr-off")
        return B = !1, Z.reset(), l(I());
      V(), l(I());
    }
  };
  let K = null;
  const ie = R(ee), Y = () => {
    i(), ne();
    const c = y, t = w, e = Te(w) || void 0;
    return y = null, o = null, x = null, G = null, P = 0, $ = !1, b = null, W = [], N = !1, L = null, m = null, B = !1, O(), c ? (t ? c.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (c.destroy(), re())) : Promise.resolve();
  };
  let ae = null, X = !1, N = !1;
  const ve = async (c = !1) => {
    if (!w) return;
    const t = await (await _()).restoreSignerGrant(w, Te(w) || void 0, c, X);
    t && (N = t.guest === !0, L = t.deviceGrant ?? null, B = t.vr === !0, m = t.devicePubkey ?? null, o = t.pubkey, x = t.name ?? null, G = t.profile ?? null, P = t.until, $ = !N, b = t.permissions ?? null, W = b ? [] : t.more ?? [], b ? te = me(t.signed, t.signedSensitive) : ce = R(oe, t.signed), t.check === "overdue" ? await U() : t.check === "due" && U(), q = R(de, t.signedPass), await E(), J());
  }, se = () => ae ??= (async () => {
    try {
      await ve();
    } catch {
    }
  })(), l = (c) => {
    w && window.parent.postMessage(Oe(c), w);
  }, ye = async () => {
    Z.reset(), V(), N = !1, W = [], ae = null, await se();
  }, we = typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1"), re = () => {
    w && we?.postMessage({ site: w });
  };
  we && (we.onmessage = (c) => {
    !w || c.data?.site !== w || !ae || ye().then(() => l(I()));
  });
  const I = (c) => (o && Date.now() / 1e3 >= P && Y(), {
    t: "state",
    ...c ? { id: c } : {},
    unlocked: !!o,
    ...o ? { pubkey: o, until: P, remembered: $ } : {},
    ...o && N ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...o && (G?.name || x) ? { name: G?.name || x } : {},
    ...o && G?.picture ? { picture: G.picture } : {},
    ...o && G?.about ? { about: G.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...o && !N && G?.banner ? { banner: G.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...o && b ? { permissions: b } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...o && !b && W.length ? { more: W } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...b ? {} : { offers: [...yt] },
    ...o && L ? { device: !0 } : {},
    ...o && B ? { vr: Ot.filter((t) => (t !== "buy" || Ge(H)) && (t !== "lists" || Ne)) } : {}
  }), Z = $t({
    signer: () => y,
    site: () => w,
    say: l,
    pubkey: () => o,
    services: () => d,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (c) => D(c) !== null,
    tookReceipt: (c, t) => {
      const e = De(c, d);
      return !o || !e || !We(e, { buyer: o, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (p = ke([e.event, ...p.filter((s) => s.id !== e.event.id)], o, d), g(), !0);
    }
  }), he = async (c) => {
    const t = $e(c.origin);
    if (!t || (w ||= t, t !== w)) return;
    const e = Ze(c.data);
    if (!e || e.t === "buy" && !Ge(H)) return;
    if (await se(), e.t === "state") return l(I(e.id));
    if (e.t === "lock")
      return await Y(), l(I(e.id));
    if (e.t === "wantFamily")
      return fe = !!e.family && e.family === Te(w) && et(e.family), e.guest && fe && !o && await ve(!0).catch(() => {
      }), l({ ...I(e.id), familyTaken: fe, ...e.guest ? { guestTaken: fe && N && !!o } : {} });
    if (e.t === "wantMore")
      return ue = e.more, l(I(e.id));
    if (e.t === "want") {
      const u = tt(w, e.permissions);
      return Q = u ? e.permissions : null, ge = !u, u && !X && (X = !0, b || await ye()), l({ ...I(e.id), taken: u });
    }
    if (e.t === "pairCancel")
      return K?.id, e.id, l(I(e.id));
    if (e.t === "pair")
      return l({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const u = (k) => l({ t: "refused", id: e.id, ...k ? { why: k } : {} });
      if (!w || !(e.t === "carrySeal" ? nt : it).includes(w)) return u("address");
      try {
        const k = await _();
        if (e.t === "carryReady") return l({ t: "carryTo", id: e.id, to: await k.carryReady(w) });
        if (e.t === "carrySeal") return l({ t: "carrySealed", id: e.id, sealed: await k.carrySeal(w, e.to) });
        const M = await k.carryOpen(w, e.sealed);
        return l({ t: "carried", id: e.id, pubkey: M });
      } catch (k) {
        const M = k.code;
        return u(typeof M == "string" && M.startsWith("carry-") ? M.slice(6) : void 0);
      }
    }
    const s = () => l({ t: "refused", id: e.id });
    if (o && Date.now() / 1e3 >= P && Y(), !y || !o) return s();
    if (L && e.t !== "pass") return l({ t: "refused", id: e.id, words: St });
    if (e.t === "vrOff")
      return B && (B = !1, Z.reset(), await y.vrOff().catch(() => {
      }), re()), l(I(e.id));
    if (Nt(e))
      return !B || b ? l({ t: "refused", id: e.id, words: Me }) : Z.handle(e);
    if (e.t === "have") {
      if (e.listings) return l({ t: "receipts", id: e.id, receipts: o ? at(p, e.listings, o, d, Date.now() / 1e3) : [] });
      const u = e.listing ? D(e.listing) : null;
      return l(u ? { t: "receipt", id: e.id, receipt: u.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const u = (_e, Pe) => l({ t: "refused", id: e.id, ..._e ? { why: _e } : {}, ...Pe ? { words: Pe } : {} });
      if (!o) return u();
      if (N) return u("guest");
      if (B && !b) return u(void 0, st.inVr);
      const k = rt(e.look, e.model);
      if ("why" in k) return u(k.why);
      if (!n.look.take(Date.now())) return u("slow");
      i();
      const M = e.id;
      return C = { id: M, ask: { what: "look", event: ot(k.parts, k.model, Date.now() / 1e3) }, timer: setTimeout(() => C?.id === M && i(), Fe) }, l({ t: "asking", id: M });
    }
    if (B && !b && Et(e) && (e.t !== "guests" || Ne)) {
      const u = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, k = e.t === "propose" ? Ie(e.event, w, Date.now() / 1e3) : null;
      return !o || e.t === "propose" && !k || !n[u].take(Date.now()) ? s() : Z.handle(k ? { t: "propose", id: e.id, event: k } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const u = b && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? b ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((M) => M ? { what: "sign", event: M } : null)(Ie(e.event, w, Date.now() / 1e3));
      if (!u || !n[u.what].take(Date.now())) return s();
      i();
      const k = e.id;
      return C = { id: k, ask: u, timer: setTimeout(() => C?.id === k && i(), Fe) }, l({ t: "asking", id: k });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!b || e.t !== "encrypt" && !te.read.take(Date.now())) return s();
      try {
        const u = e.t === "read" ? await y.appDecryptEvent(e.event) : e.t === "encrypt" ? await y.appEncrypt(e.peer, e.text, e.scheme) : await y.appDecrypt(e.peer, e.text, e.scheme);
        return l({ t: "text", id: e.id, text: u });
      } catch {
        return s();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (b) return s();
      try {
        if (e.t === "find") return l({ t: "found", id: e.id, d: await y.worldFind(e.slot) });
        if (e.t === "open") return l({ t: "opened", id: e.id, ...await y.worldOpen(e.event) });
        const u = await y.worldSave(e.slot, e.data);
        return u.pubkey !== o ? s() : l({ t: "signed", id: e.id, event: u });
      } catch {
        return s();
      }
    }
    if (e.t === "follow") {
      if (b || !W.includes("follows")) return s();
      try {
        const u = await y.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return u.pubkey !== o ? s() : l({ t: "signed", id: e.id, event: u });
      } catch {
        return s();
      }
    }
    if (e.t === "bagAdd") {
      if (b || !(N || W.includes("items"))) return s();
      const u = (M) => l({ t: "refused", id: e.id, why: M }), k = lt(await _t(w)).find((M) => M.item === e.item);
      if (!k) return u("item");
      try {
        const M = await y.worldBagAdd(e.item, e.bag, k.relays);
        return "why" in M ? u(M.why) : M.event.pubkey !== o ? s() : l({ t: "bagAdded", id: e.id, event: M.event, ...M.had ? { had: !0 } : {} });
      } catch {
        return s();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (b) return s();
      try {
        const u = e.t === "score" ? await y.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await y.worldAchieve(e.world, e.achievement, e.title);
        return u.pubkey !== o ? s() : l({ t: "signed", id: e.id, event: u });
      } catch {
        return s();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (b || !W.includes("messages")) return s();
      try {
        if (e.t === "unwrap") return l({ t: "message", id: e.id, message: await y.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const k = await y.worldReach(e.relays);
          return k.pubkey !== o ? s() : l({ t: "signed", id: e.id, event: k });
        }
        const u = await y.worldSeal(e.to, e.text);
        return u.message.pubkey !== o || u.seals.some((k) => k.pubkey !== o) ? s() : l({ t: "sealed", id: e.id, message: u.message, seals: u.seals });
      } catch {
        return s();
      }
    }
    if (e.t === "pass") {
      if (!ct(b) || e.session === o || !q.take(Date.now())) return s();
      try {
        const u = await y.roomPass(e.session);
        if (u.pubkey !== (L ? m : o)) return s();
        l({ t: "signed", id: e.id, event: u, ...L ? { device: L } : {} }), y.touchSignerGrant(w, ce.times(), void 0, q.times()).catch(() => {
        });
      } catch {
        s();
      }
      return;
    }
    const A = Date.now(), T = b ? dt(b, e.event, w, A / 1e3) : N ? ut(e.event, w, A / 1e3) : ft(e.event, w, A / 1e3);
    if (!T) return s();
    const r = b ? wt(T.kind) : null;
    if (!(r ? te[r] : ce).take(A)) return s();
    try {
      const u = await y.signEvent(T);
      if (u.pubkey !== o) return s();
      l({ t: "signed", id: e.id, event: u }), r ? r !== "quiet" && y.touchSignerGrant(w, te.public.times(), te.sensitive.times()).catch(() => {
      }) : y.touchSignerGrant(w, ce.times()).catch(() => {
      });
    } catch {
      s();
    }
  }, Ee = async (c, t, e) => {
    if (t.app && t.app.site !== w || t.site && t.site !== w) throw new Error("for another site");
    if (t.family && t.family !== Te(w)) throw new Error("for another family");
    G = t.profile ?? null, N = !1, L = t.deviceGrant ?? null, B = t.vr === !0, m = t.devicePubkey ?? null, b = t.app?.permissions ?? null, W = b || t.family ? [] : t.more ?? [], te = me(), o = t.pubkey, x = e ?? null, ce = R(), q = R(de), i(), O();
    const s = Math.floor(Date.now() / 1e3);
    P = t.remember ? W.includes("messages") ? s + oe.messagesSec : oe.openUntil : s + oe.visitSec, L && (P = Math.min(P, Number(L.tags.find((A) => A[0] === "expiration")?.[1]) || 0)), $ = t.remember === !0 && await c.keepSignerGrant({ site: w, until: P, ...x ? { name: x } : {} }).catch(() => !1), re(), $ || (P = Math.min(P, Math.floor(Date.now() / 1e3) + oe.visitSec)), g();
  }, j = async (c) => {
    const t = pt(c.data);
    if (!t || !c.source) return;
    const e = (s) => c.source.postMessage(mt(s), H);
    if (t.t === "hello") {
      if (!w) return;
      await se();
      try {
        if (!h || h.nonce !== t.nonce || h.from !== c.source) {
          const A = _().then((T) => T.beginHandoff());
          h = { nonce: t.nonce, from: c.source, recipient: A }, A.catch(() => {
            h?.recipient === A && (h = null);
          });
        }
        const s = await h.recipient;
        a = { nonce: t.nonce, from: c.source }, v = a, e({ t: "frame", nonce: t.nonce, world: w, recipient: s, ...N && o ? { guest: !0 } : {}, ...B && o ? { vr: !0 } : {}, ...Q ? { wants: Q } : {}, ...ge ? { turnedDown: !0 } : {}, ...!Q && ue.length ? { more: ue } : {}, ...!Q && o && !b && W.length ? { has: W } : {}, ...fe && !ue.length ? { family: !0 } : {}, ...o && C ? { ask: C.ask, pubkey: o } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!a || a.nonce !== t.nonce || a.from !== c.source || t.world !== w) return;
      const s = C;
      if (!s || !o) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(s.timer), C = null;
      let A = { t: "refused", id: s.id };
      if (s.ask.what === "wallet" && qe(t.wallet) && (A = { t: "wallet", id: s.id, uri: qe(t.wallet) }), s.ask.what === "pay" && t.paid?.invoice === s.ask.invoice && (A = { t: "paid", id: s.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), s.ask.what === "tip" && t.tipped?.sats === s.ask.sats && (A = { t: "paid", id: s.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), s.ask.what === "buy" && t.bought) {
        const T = De(t.bought.receipt, d);
        We(T, { buyer: o, listing: s.ask.listing, now: Date.now() / 1e3 }) && (A = { t: "bought", id: s.id, receipt: T.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, p = ke([T.event, ...p.filter((r) => r.id !== T.event.id)], o, d), g());
      }
      if (s.ask.what === "guests" && t.listed && Ve(t.listed, { pubkey: o, world: s.ask.world, change: s.ask.change, key: s.ask.key, list: s.ask.list, now: Date.now() / 1e3 }) && (A = { t: "signed", id: s.id, event: t.listed }), s.ask.what === "save" && t.saved && (A = { t: "file-saved", id: s.id, ...t.saved }), s.ask.what === "pick" && t.file && (A = { t: "file", id: s.id, ...t.file }), s.ask.what === "look" && t.event) {
        const T = t.event, r = s.ask.event;
        Re(T) && T.pubkey === o && T.kind === r.kind && T.content === "" && JSON.stringify(T.tags) === JSON.stringify(r.tags) && ht(T) && Math.abs(T.created_at - Date.now() / 1e3) < 600 && (A = { t: "signed", id: s.id, event: T });
      }
      if (s.ask.what === "sign" && t.event) {
        const T = t.event, r = s.ask.event;
        Re(T) && T.pubkey === o && T.kind === r.kind && T.content === r.content && JSON.stringify(T.tags) === JSON.stringify(r.tags) && Math.abs(T.created_at - Date.now() / 1e3) < 600 && (A = { t: "signed", id: s.id, event: T });
      }
      return l(A), e({ t: "done", nonce: t.nonce, ok: A.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed });
    }
    if (t.t === "held") {
      if (!v || v.nonce !== t.nonce || v.from !== c.source || t.world !== w || !o) return;
      p = ke(t.receipts, o, d), g();
      return;
    }
    if (t.t === "guestSeal") {
      if (!a || a.nonce !== t.nonce || a.from !== c.source || t.world !== w) return;
      const s = N && o && ie.take(Date.now()) ? await (await _()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: s });
    }
    if (t.t === "grant" && !(!a || a.nonce !== t.nonce || a.from !== c.source || t.world !== w)) {
      a = null;
      try {
        const s = await _();
        await Ee(s, await s.acceptHandoff(t.sealed), t.name), e({ t: "done", nonce: t.nonce, ok: !0 });
      } catch {
        Y(), e({ t: "done", nonce: t.nonce, ok: !1 });
      }
      l(I());
    }
  }, z = (c) => {
    if (c.source === window.parent) return void he(c);
    c.origin === H && c.source !== window && j(c);
  };
  window.addEventListener("message", z);
  const be = setInterval(() => void U(), 36e5);
  return w && (window.parent.postMessage(Oe({ t: "ready" }), w), se().then(() => {
    o && l(I());
  })), {
    embedded: !0,
    stop() {
      clearInterval(be), window.removeEventListener("message", z), Y();
    }
  };
}
export {
  Vt as startEmbeddedSigner
};
