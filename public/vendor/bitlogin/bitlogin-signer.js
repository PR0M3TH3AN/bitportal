import { v as Le } from "./bitlogin-shared-DlPbKeeD.js";
import { _ as We, o as xe, y as He, $ as Ke, a0 as Ye, a1 as je, P as ze, a2 as Je, w as Oe, a3 as E, a4 as ae, a5 as se, a6 as re, l as Qe, U as $e, a7 as Ee, a8 as Xe, z as Pe, G as Ze, a9 as et, aa as Ge, E as tt, ab as nt, ac as it, ad as at, ae as st, af as rt, ag as ot, ah as lt, ai as Be, k as De, p as Ie, aj as ve, ak as ct, a as dt, al as ut } from "./bitlogin-shared-BekQ06yv.js";
import { c as ft } from "./bitlogin-shared-PJ8EyiF_.js";
import { d as wt, V as be, k as pt, F as ht } from "./bitlogin-shared-BNX_6GBd.js";
import { d as Fe, f as ke } from "./bitlogin-shared-B0t31h-w.js";
import { c as mt, r as yt, a as gt, V as vt, b as bt, d as Ne, e as kt } from "./bitlogin-shared-LsVhQZpq.js";
const Re = "Do this on BitLogin's own page.", St = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), Tt = (o) => St.has(o.t), At = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Et = (o) => At.has(o.t), oe = (o) => `${o.toLocaleString("en-US")} ${o === 1 ? "sat" : "sats"}`, Se = (o) => {
  try {
    return new URL(o).host;
  } catch {
    return o;
  }
};
function Dt(o) {
  const W = Ce ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return W ? Te.readWorldFile(W, o) : Promise.resolve(null);
}
const Te = mt(typeof location > "u" ? "" : location.origin);
let qe = !1, Ce = null;
function Lt() {
  qe || typeof globalThis.fetch != "function" || (qe = !0, Ce = globalThis.fetch.bind(globalThis), globalThis.fetch = Te.wrap(globalThis.fetch.bind(globalThis)), yt(globalThis));
}
function Nt(o) {
  Lt();
  let W = null, u = null, g = [];
  const r = /* @__PURE__ */ new Map(), D = gt();
  let Q = { day: 0, count: 0 };
  const w = (t, i = Re) => o.say({ t: "refused", id: t, words: i }), Y = () => (o.services?.() ?? []).map((t) => t.endpoint), P = () => o.lists?.() ?? Ne, G = () => P() ? { site: o.site() } : {}, H = (t) => Te.set(t ? { vr: !0, signedIn: !!o.signer(), mints: W?.state().mints ?? [], servers: g, services: Y(), ...G() } : null);
  let C = null;
  const ue = async (t) => (C && Date.now() - C.at < 6e4 || (C = { sats: await t.pay.settings().then((i) => i.limitSats).catch(() => ze.default), at: Date.now() }), C.sats), ee = (t, i) => i > 0 && setTimeout(() => void t.vrNotice(i).catch(() => {
  }), 0), k = async (t) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-DwlOaCmX.js"), s = await t.ecash.load();
    Te.set({ vr: !0, signedIn: !0, mints: s.mints, servers: g, services: Y(), ...G() });
    const f = W ?? i(t.ecash);
    return await f.open({ check: !1 }), W = f, f;
  }, j = async (t) => {
    if (u) return u;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((f) => f.f);
    g = await t.drive.servers().then((f) => Array.isArray(f) ? f : f?.mine ?? []).catch(() => []), H(!0);
    const s = i(t.drive, { confirmPay: async () => !1 });
    return await s.open(), u = s, s;
  }, le = (t) => {
    const i = t.state();
    return { t: "wallet-state", balance: t.balance(), mints: i.mints.map((s) => ({ mint: s, sats: i.tokens.filter((f) => f.mint === s).reduce((f, m) => f + m.proofs.reduce((b, d) => b + d.amount, 0), 0) })) };
  }, B = async (t, i, s) => {
    const m = await (await k(t)).quote(s), b = await ue(t);
    if (xe(m.amount, b)) return w(i, `That is over the ${oe(b)} a site may ask for at once. Do this on BitLogin's own page.`);
    const d = { what: "pay", id: i, quoted: m, sats: m.amount, fee: m.feeReserve };
    return o.say({ t: "confirm", id: i, confirm: D.issue(d), what: "pay", sats: m.amount, fee: m.feeReserve });
  }, ce = async (t, i) => {
    await j(t);
    const s = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return o.say({ t: "confirm", id: i.id, confirm: D.issue(s), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, te = async (t) => (await (await j(t)).open()).folders.flatMap((s) => (s.files ?? []).map((f) => ({ id: f.id, name: f.name, size: f.size, type: f.type, private: !!f.key, folder: s.name }))), ne = async (t, i, s) => {
    const f = o.pubkey?.() ?? null, m = o.services?.() ?? [];
    if (!f || m.length === 0) return w(i);
    const [{ bestReceipt: b, readListing: d, readReceipt: p, receiptGood: y, underFloor: M, LEAST_PRICE_SATS: T }, { createUnlockClient: A, holdToListing: $, newOrderKey: U }] = await Promise.all([import("./bitlogin-shared-BekQ06yv.js").then((l) => l.b_), import("./bitlogin-shared-DNUfCTqV.js")]);
    H(!0);
    const fe = o.site(), I = { pubkey: f, auth: (l) => t.pay.auth(l), open: (l, J) => t.nip44Decrypt(l, J) }, x = m.map((l) => ({ service: l, client: A(l, I) })), K = Promise.all(x.map(({ client: l }) => l.policy().catch(() => null))), L = () => Date.now() / 1e3;
    let Z = !1;
    const X = (l, J, Ue) => {
      if (J === fe && o.tookReceipt?.(l, s))
        return o.say({ t: "bought", id: i, receipt: l }), !0;
      if (!(o.showsElsewhere?.() ?? vt))
        return Z = !0, !1;
      const _e = Math.floor(Date.now() / 864e5);
      if (Q.day !== _e && (Q = { day: _e, count: 0 }), Q.count >= bt)
        return w(i), !0;
      Q.count += 1;
      const Me = Ue || s.slice(71);
      return o.say({ t: "confirm", id: i, confirm: D.issue({ what: "have", id: i, receipt: l, title: Me }), what: "have", title: Me }), !0;
    }, v = (await t.pay.receipts()).receipts.map((l) => ({ receipt: p(l.event, m), via: l.via, title: l.title })).filter((l) => l.receipt?.buyer === f), ie = b(v.filter((l) => l.receipt.listing === s).map((l) => l.receipt), { buyer: f, listing: s, now: L() });
    if (ie) {
      const l = v.find((J) => J.receipt.event.id === ie.event.id);
      if (X(ie.event, l?.via ?? "", l?.title ?? "")) return;
    }
    const z = await K, we = typeof document < "u" && He(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((l) => l.trim()).filter(Boolean).slice(0, 3) : [], O = await t.pay.listing(s, [...we, ...z.flatMap((l) => l?.relays ?? [])]), S = d(O.event, s, m);
    if (!S) return w(i, O.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : O.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (S.shared) return w(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (M(S)) return w(i, `This is listed at ${oe(S.priceSats)}, under the ${oe(T)} that is the least anything in a world is sold for. Nothing was spent.`);
    const ge = x.findIndex(({ service: l }) => l.pubkey === S.service.pubkey), pe = z[ge];
    if (!pe) return w(i, `${Se(S.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (pe.sandbox) return w(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const de = x[ge].client, he = (await de.receipts().catch(() => [])).find((l) => l.status === "active" && y(l.receipt, { buyer: f, listing: S.coordinate, now: L() }));
    if (he && (await t.pay.keep([{ event: he.receipt.event, title: S.title, via: "" }]).catch(() => null), X(he.receipt.event, "", S.title)))
      return;
    const c = await k(t);
    let e = (await t.pay.settings().catch(() => ({ orders: [] }))).orders.find((l) => l.listing === S.coordinate && l.service === S.service.endpoint) ?? null, a = null;
    try {
      a = e ? await de.resume(S, e.order) : null, e && !a && (await t.pay.dropOrder(e.order).catch(() => null), e = null);
    } catch (l) {
      if (l?.code !== "withdrawn") throw l;
      return e && await t.pay.dropOrder(e.order).catch(() => null), w(i, `${e?.title || S.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Se(S.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const N = e?.key ?? U();
    try {
      a ??= await de.quote(S, N, "");
    } catch (l) {
      if (Z) return w(i, "This isn't for sale just now. Nothing was spent.");
      throw l;
    }
    if ($(a, S, { client: "", fee: pe.fee }), c.state().mints.length === 0) return w(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const R = a.legs.filter((l) => l.status !== "settled"), F = /* @__PURE__ */ new Map();
    let h = 0;
    for (const l of R) {
      const J = await c.quote(l.invoice);
      if (J.amount !== l.sats) return w(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      F.set(l.hash, J), h += J.feeReserve;
    }
    const _ = R.reduce((l, J) => l + J.sats, 0);
    if (c.balance() < _ + h) return w(i, `This needs up to ${oe(_ + h)}, and you hold ${oe(c.balance())}. Add sats, then ask again.`);
    const q = await t.pay.profile(S.seller).catch(() => ({ name: "" })), Ve = { what: "buy", id: i, listing: S, plan: a, client: de, key: N, quotes: F, ...Z ? { held: !0 } : {} };
    return o.say({
      t: "confirm",
      id: i,
      confirm: D.issue(Ve),
      what: "buy",
      title: S.title,
      seller: q.name,
      sellerKey: S.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: _,
      total: a.totalSats,
      fee: h,
      service: Se(S.service.endpoint),
      mint: Se([...F.values()][0]?.mint ?? ""),
      lasts: S.termSeconds ?? 0,
      lines: a.legs.map((l) => ({ role: l.role, sats: l.sats, paid: l.status === "settled", ...l.label ? { label: l.label } : {} }))
    });
  }, me = async (t, i, s) => {
    if (s.held) return w(i);
    const { completePurchase: f } = await import("./bitlogin-shared-DNUfCTqV.js"), { listing: m, plan: b, client: d } = s, p = o.site(), y = await k(t);
    try {
      await t.pay.keepOrder({ listing: m.coordinate, order: b.order, key: s.key, service: m.service.endpoint, title: m.title, via: p, client: "" });
    } catch {
      return w(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let M = 0;
    try {
      const T = await f({
        client: d,
        listing: m,
        plan: b,
        pay: async (A) => {
          const $ = s.quotes.get(A.hash) ?? await y.quote(A.invoice);
          if ($.amount !== A.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const U = await y.pay($);
          return M += U.paid + U.fee, U;
        }
      });
      return await t.pay.keep([{ event: T.receipt.event, title: m.title, via: p }]).catch(() => null), await t.pay.dropOrder(b.order).catch(() => null), ee(t, M), o.tookReceipt?.(T.receipt.event, m.coordinate) ? o.say({ t: "bought", id: i, receipt: T.receipt.event, ...T.delivery ? { delivery: T.delivery } : {} }) : w(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (T) {
      ee(t, M);
      const A = T;
      return A?.name === "PartPaidError" && A.cause_?.code === "withdrawn" ? w(i, `${oe(A.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : A?.name === "PartPaidError" ? w(i, `${oe(A.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : A?.code === "receipt" || A?.code === "delivery" ? w(i, `${A.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (b.legs.every(($) => $.status !== "settled") && await t.pay.dropOrder(b.order).catch(() => null), w(i, String(A?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, V = async (t, i, s) => {
    let f = s;
    if (f.kind === 5) {
      const d = wt(f.tags);
      if (!d) return w(i, be);
      const p = await t.vrDelete(d, f.content, !0), y = Fe(f);
      return o.say({ t: "confirm", id: i, confirm: D.issue({ what: "delete", id: i, ids: d, reason: f.content }), what: "sign", title: y.title, warning: y.warning, words: p.lines });
    }
    let m;
    if (f.kind === 0) {
      const d = await Promise.race([t.profileContent(), new Promise((y) => setTimeout(() => y(null), 5e3))]).catch(() => null);
      if (!d?.answered) return w(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${be[0].toLowerCase()}${be.slice(1)}`);
      m = d.content ?? "{}";
      const p = pt(f.content, m);
      if (p === null) return w(i, be);
      f = { ...f, content: p };
    }
    await t.vrProposeCheck(f);
    const b = Fe(f, m);
    return o.say({ t: "confirm", id: i, confirm: D.issue({ what: "sign", id: i, event: f }), what: "sign", title: b.title, warning: b.warning, words: b.lines });
  }, ye = async (t, i) => {
    const s = o.pubkey?.() ?? null, f = o.site(), m = (z) => w(i.id, z);
    if (!s || !P()) return w(i.id);
    H(!0);
    const { world: b, change: d, key: p } = i, y = i.list ?? null, M = Je(d);
    let T = null;
    try {
      const z = await fetch(`${f}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      T = z.ok ? await z.json() : null;
    } catch {
      T = null;
    }
    const A = Ke(T, f, b);
    if (!A) return m("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!A.keepers.includes(s)) return m("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (p === s) return m("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const $ = y ? Ye(y, { root: [s] }) : null;
    if (y && (!$?.ok || $.subject !== b || $.scope !== M)) return m("The list this world handed over isn't your list for it. Nothing was changed.");
    const [U, fe] = await Promise.all([t.guests.find(b, M).catch(() => ({ event: null, answered: !1 })), t.pay.profile(p).catch(() => ({ name: "" }))]), I = y;
    if (U.event && (!I || U.event.id !== I.id) && (!I || U.event.created_at >= (I.created_at ?? 0))) return m("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const x = je($?.ok ? $.entries : [], d, p);
    if (!x) return m("That changes nothing: they are already as asked. Nothing was changed.");
    const K = fe.name || "an account with no name", L = A.d, Z = M === "user-allow" ? "guest" : "block", X = !y, v = [
      `${K} (${p.slice(0, 8)}…${p.slice(-4)})`,
      `Your ${Z} list for ${L} will name ${x.length} ${x.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...X ? [`No ${Z} list for ${L} was found${U.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${K}.`] : []
    ], ie = { what: "list", id: i.id, world: b, scope: M, after: x, ...I?.created_at !== void 0 ? { replaces: I.created_at } : {}, ask: { world: b, change: d, key: p, list: y } };
    return o.say({
      t: "confirm",
      id: i.id,
      confirm: D.issue(ie),
      what: "list",
      title: { allow: `Let ${K} into ${L}?`, unallow: `Take ${K} off the list for ${L}?`, block: `Block ${K} from ${L}?`, unblock: `Unblock ${K} in ${L}?` }[d],
      words: v,
      ...X ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      W = null, u = null, r.clear(), C = null, H(!1);
    },
    async handle(t) {
      const i = o.signer();
      if (!i) return w(t.id);
      try {
        if (t.t === "walletState") return o.say({ ...le(await k(i)), id: t.id });
        if (t.t === "walletReceive") {
          const d = await k(i), p = t.mint ?? d.state().mints[0];
          if (!p || !d.state().mints.includes(p)) return w(t.id, "Add a mint on BitLogin's own page first.");
          const y = await d.fund(p, t.sats);
          return r.set(y.quote, y), o.say({ t: "invoice", id: t.id, invoice: y.invoice, quote: y.quote, sats: y.amount });
        }
        if (t.t === "walletClaim") {
          const d = await k(i), p = r.get(t.quote);
          if (!p) return w(t.id);
          const y = await d.claim(p);
          return y && r.delete(t.quote), o.say({ ...le(d), id: t.id, claimed: y });
        }
        if (t.t === "walletSend" || t.t === "pay") return await B(i, t.id, t.invoice);
        if (t.t === "buy") return await ne(i, t.id, t.listing);
        if (t.t === "propose") return await V(i, t.id, t.event);
        if (t.t === "guests") return await ye(i, t);
        if (t.t === "walletToken") return w(t.id);
        if (t.t === "walletTake") {
          const d = await k(i), { getTokenMetadata: p } = await import("./bitlogin-shared-BooorIKj.js"), y = p(t.token);
          if (!d.state().mints.includes(y.mint)) return w(t.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const M = { what: "take", id: t.id, token: t.token, sats: Number(y.amount), mint: y.mint };
          return o.say({ t: "confirm", id: t.id, confirm: D.issue(M), what: "take", sats: M.sats, mint: M.mint });
        }
        if (t.t === "filesList") return o.say({ t: "files", id: t.id, files: await te(i) });
        if (t.t === "file-pick") {
          const d = await te(i);
          return o.say({ t: "confirm", id: t.id, confirm: D.issue({ what: "pick", id: t.id, files: d.map((p) => p.id) }), what: "pick", files: d });
        }
        if (t.t === "fileOpen") {
          const p = await (await j(i)).get(t.file);
          return o.say({ t: "file", id: t.id, name: p.name, type: p.type, bytes: p.bytes });
        }
        if (t.t === "fileSave" || t.t === "file-save") return await ce(i, t);
        const s = D.answer(t.confirm, t.yes);
        if (!s) return w(t.id, "Nothing was done.");
        if (s.what === "pay") {
          const d = await (await k(i)).pay(s.quoted);
          return ee(i, d.paid + d.fee), o.say({ t: "paid", id: t.id, ...d.preimage ? { preimage: d.preimage } : {} });
        }
        if (s.what === "buy") return await me(i, t.id, s);
        if (s.what === "have")
          return o.tookReceipt?.(s.receipt, "") ? (setTimeout(() => void i.vrNoticeShown(s.title).catch(() => {
          }), 0), o.say({ t: "bought", id: t.id, receipt: s.receipt })) : w(t.id, "Nothing was done.");
        if (s.what === "delete") {
          const d = o.pubkey?.() ?? null, y = (await i.vrDelete(s.ids, s.reason)).event, M = y ? y.tags.filter((T) => T[0] === "e").map((T) => T[1]) : [];
          return !y || !Le(y) || y.pubkey !== d || y.kind !== 5 || JSON.stringify(M) !== JSON.stringify(s.ids) || y.tags.some((T) => T[0] === "a") ? w(t.id, "Nothing was done.") : o.say({ t: "signed", id: t.id, event: y });
        }
        if (s.what === "sign") {
          const d = o.pubkey?.() ?? null, p = await i.signEvent({ kind: s.event.kind, content: s.event.content, tags: s.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Le(p) && p.pubkey === d && p.kind === s.event.kind && p.content === s.event.content && JSON.stringify(p.tags) === JSON.stringify(s.event.tags) && Math.abs(p.created_at - Date.now() / 1e3) < 600 ? o.say({ t: "signed", id: t.id, event: p }) : w(t.id, "Nothing was done.");
        }
        if (s.what === "list") {
          const d = o.pubkey?.() ?? null, p = await i.guests.sign(s.world, s.scope, s.after, s.replaces);
          return !d || !We(p, { pubkey: d, ...s.ask, now: Date.now() / 1e3 }) ? w(t.id, "Nothing was done.") : o.say({ t: "signed", id: t.id, event: p });
        }
        if (s.what === "pick") {
          if (!t.file || !s.files.includes(t.file)) return w(t.id, "Nothing was done.");
          const d = await (await j(i)).get(t.file);
          return o.say({ t: "file", id: t.id, name: d.name, type: d.type, bytes: d.bytes });
        }
        if (s.what === "take") {
          const d = await k(i);
          return await d.receive(s.token), o.say({ ...le(d), id: t.id });
        }
        const f = await j(i), m = await f.worldFolder(o.site()), b = await f.put(m.id, { name: s.name, type: s.type, bytes: s.bytes }, { private: s.private });
        return o.say({ t: "file-saved", id: t.id, name: b.name, size: b.size, private: !!b.key });
      } catch (s) {
        return w(t.id, String(s?.message || Re).slice(0, 200));
      }
    }
  };
}
const Rt = { burst: 10, perMs: 6e4, hourly: 60 }, _t = 5 * 6e4;
function It(o = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const W = location.origin;
  let u = Oe(location.ancestorOrigins?.[0] ?? ""), g = null, r = null, D = null, Q = null, w = !1, Y = null, P = null, G = 0, H = !1, C = E();
  const ue = { burst: ae.passBurst, perMs: ae.perMs, hourly: ae.passHourly };
  let ee = E(ue), k = null, j = null, le = !1, B = [], ce = [], te = !1, ne = { quiet: E(se.quiet), public: E(se.public), sensitive: E(se.sensitive), read: E(se.read) };
  const me = (c = [], n = []) => ({
    quiet: E(se.quiet),
    public: E(se.public, c),
    sensitive: E(se.sensitive, n),
    read: E(se.read)
  });
  let V = null;
  const ye = { sign: E(re), wallet: E(re), pay: E(re), tip: E(re), buy: E(re), guests: E(Rt), save: E(re), pick: E(re) }, t = () => {
    if (!V) return;
    clearTimeout(V.timer);
    const { id: c } = V;
    V = null, u && window.parent.postMessage(Ee({ t: "refused", id: c }), u);
  };
  let i = null, s = null;
  const f = He(W) ? Qe(document.documentElement.dataset.unlockService) : null, m = f ? [...$e, f] : $e;
  let b = [];
  const d = () => {
    H && r && u && g?.holdReceipts(u, b).catch(() => {
    });
  }, p = async () => {
    b = [], !(!r || !u || !g) && (b = ve(await g.heldReceipts(u).catch(() => []), r, m));
  }, y = () => {
    b = [];
  }, M = (c) => r ? dt(b.map((n) => De(n, m)).filter((n) => !!n), { buyer: r, listing: c, now: Date.now() / 1e3 }) : null, T = async () => {
    if (g) return g;
    const c = await ft(o);
    return g ? (c.destroy(), g) : (c.onSignedOut(() => {
      g === c && (A(_t), v(O()));
    }), g = c);
  }, A = (c) => {
    t();
    const n = g;
    g = null, r = null, Y = null, P = null, G = 0, H = !1, k = null, b = [], D = null, Q = null, w = !1, c && n ? setTimeout(() => n.destroy(), c) : n?.destroy();
  }, $ = async () => {
    const c = g;
    if (!c || !r || !H || !u) return;
    const n = await c.checkTakenBack(u).catch(() => "ok");
    if (!(n === "ok" || g !== c)) {
      if (n === "vr-off")
        return w = !1, S.reset(), v(O());
      A(), v(O());
    }
  };
  let U = null;
  const fe = E(re), I = () => {
    t();
    const c = g, n = u, e = ke(u) || void 0;
    g = null, r = null, Y = null, P = null, G = 0, H = !1, k = null, B = [], L = !1, D = null, Q = null, w = !1, y(), c && (n ? c.forgetSignerGrant(n, e) : Promise.resolve()).catch(() => {
    }).finally(() => (c.destroy(), we()));
  };
  let x = null, K = !1, L = !1;
  const Z = async (c = !1) => {
    if (!u) return;
    const n = await (await T()).restoreSignerGrant(u, ke(u) || void 0, c, K);
    n && (L = n.guest === !0, D = n.deviceGrant ?? null, w = n.vr === !0, Q = n.devicePubkey ?? null, r = n.pubkey, Y = n.name ?? null, P = n.profile ?? null, G = n.until, H = !L, k = n.permissions ?? null, B = k ? [] : n.more ?? [], k ? ne = me(n.signed, n.signedSensitive) : C = E(ae, n.signed), n.check === "overdue" ? await $() : n.check === "due" && $(), ee = E(ue, n.signedPass), await p());
  }, X = () => x ??= (async () => {
    try {
      await Z();
    } catch {
    }
  })(), v = (c) => {
    u && window.parent.postMessage(Ee(c), u);
  }, ie = async () => {
    S.reset(), A(), L = !1, B = [], x = null, await X();
  }, z = typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1"), we = () => {
    u && z?.postMessage({ site: u });
  };
  z && (z.onmessage = (c) => {
    !u || c.data?.site !== u || !x || ie().then(() => v(O()));
  });
  const O = (c) => (r && Date.now() / 1e3 >= G && I(), {
    t: "state",
    ...c ? { id: c } : {},
    unlocked: !!r,
    ...r ? { pubkey: r, until: G, remembered: H } : {},
    ...r && L ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...r && (P?.name || Y) ? { name: P?.name || Y } : {},
    ...r && P?.picture ? { picture: P.picture } : {},
    ...r && P?.about ? { about: P.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...r && !L && P?.banner ? { banner: P.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...r && k ? { permissions: k } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...r && !k && B.length ? { more: B } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...k ? {} : { offers: [...ct] },
    ...r && D ? { device: !0 } : {},
    ...r && w ? { vr: kt.filter((n) => (n !== "buy" || Pe(W)) && (n !== "lists" || Ne)) } : {}
  }), S = Nt({
    signer: () => g,
    site: () => u,
    say: v,
    pubkey: () => r,
    services: () => m,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    tookReceipt: (c, n) => {
      const e = De(c, m);
      return !r || !e || !Ie(e, { buyer: r, listing: n || e.listing, now: Date.now() / 1e3 }) ? !1 : (b = ve([e.event, ...b.filter((a) => a.id !== e.event.id)], r, m), d(), !0);
    }
  }), ge = async (c) => {
    const n = Oe(c.origin);
    if (!n || (u ||= n, n !== u)) return;
    const e = Xe(c.data);
    if (!e || e.t === "buy" && !Pe(W)) return;
    if (await X(), e.t === "state") return v(O(e.id));
    if (e.t === "lock")
      return I(), v(O(e.id));
    if (e.t === "wantFamily")
      return te = !!e.family && e.family === ke(u) && Ze(e.family), e.guest && te && !r && await Z(!0).catch(() => {
      }), v({ ...O(e.id), familyTaken: te, ...e.guest ? { guestTaken: te && L && !!r } : {} });
    if (e.t === "wantMore")
      return ce = e.more, v(O(e.id));
    if (e.t === "want") {
      const h = et(u, e.permissions);
      return j = h ? e.permissions : null, le = !h, h && !K && (K = !0, k || await ie()), v({ ...O(e.id), taken: h });
    }
    if (e.t === "pairCancel")
      return U?.id, e.id, v(O(e.id));
    if (e.t === "pair")
      return v({ t: "pairing-expired", id: e.id, why: "paused" });
    const a = () => v({ t: "refused", id: e.id });
    if (r && Date.now() / 1e3 >= G && I(), !g || !r) return a();
    if (D && e.t !== "pass") return v({ t: "refused", id: e.id, words: ht });
    if (e.t === "vrOff")
      return w && (w = !1, S.reset(), await g.vrOff().catch(() => {
      }), we()), v(O(e.id));
    if (Tt(e))
      return !w || k ? v({ t: "refused", id: e.id, words: Re }) : S.handle(e);
    if (e.t === "have") {
      const h = M(e.listing);
      return v(h ? { t: "receipt", id: e.id, receipt: h.event } : { t: "none", id: e.id });
    }
    if (w && !k && Et(e) && (e.t !== "guests" || Ne)) {
      const h = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, _ = e.t === "propose" ? Ge(e.event, u, Date.now() / 1e3) : null;
      return !r || e.t === "propose" && !_ || !ye[h].take(Date.now()) ? a() : S.handle(_ ? { t: "propose", id: e.id, event: _ } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const h = k && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? k ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((q) => q ? { what: "sign", event: q } : null)(Ge(e.event, u, Date.now() / 1e3));
      if (!h || !ye[h.what].take(Date.now())) return a();
      t();
      const _ = e.id;
      return V = { id: _, ask: h, timer: setTimeout(() => V?.id === _ && t(), tt) }, v({ t: "asking", id: _ });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!k || e.t !== "encrypt" && !ne.read.take(Date.now())) return a();
      try {
        const h = e.t === "read" ? await g.appDecryptEvent(e.event) : e.t === "encrypt" ? await g.appEncrypt(e.peer, e.text, e.scheme) : await g.appDecrypt(e.peer, e.text, e.scheme);
        return v({ t: "text", id: e.id, text: h });
      } catch {
        return a();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (k) return a();
      try {
        if (e.t === "find") return v({ t: "found", id: e.id, d: await g.worldFind(e.slot) });
        if (e.t === "open") return v({ t: "opened", id: e.id, ...await g.worldOpen(e.event) });
        const h = await g.worldSave(e.slot, e.data);
        return h.pubkey !== r ? a() : v({ t: "signed", id: e.id, event: h });
      } catch {
        return a();
      }
    }
    if (e.t === "follow") {
      if (k || !B.includes("follows")) return a();
      try {
        const h = await g.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return h.pubkey !== r ? a() : v({ t: "signed", id: e.id, event: h });
      } catch {
        return a();
      }
    }
    if (e.t === "bagAdd") {
      if (k || !(L || B.includes("items"))) return a();
      const h = (q) => v({ t: "refused", id: e.id, why: q }), _ = nt(await Dt(u)).find((q) => q.item === e.item);
      if (!_) return h("item");
      try {
        const q = await g.worldBagAdd(e.item, e.bag, _.relays);
        return "why" in q ? h(q.why) : q.event.pubkey !== r ? a() : v({ t: "bagAdded", id: e.id, event: q.event, ...q.had ? { had: !0 } : {} });
      } catch {
        return a();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (k) return a();
      try {
        const h = e.t === "score" ? await g.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await g.worldAchieve(e.world, e.achievement, e.title);
        return h.pubkey !== r ? a() : v({ t: "signed", id: e.id, event: h });
      } catch {
        return a();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (k || !B.includes("messages")) return a();
      try {
        if (e.t === "unwrap") return v({ t: "message", id: e.id, message: await g.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const _ = await g.worldReach(e.relays);
          return _.pubkey !== r ? a() : v({ t: "signed", id: e.id, event: _ });
        }
        const h = await g.worldSeal(e.to, e.text);
        return h.message.pubkey !== r || h.seals.some((_) => _.pubkey !== r) ? a() : v({ t: "sealed", id: e.id, message: h.message, seals: h.seals });
      } catch {
        return a();
      }
    }
    if (e.t === "pass") {
      if (!it(k) || e.session === r || !ee.take(Date.now())) return a();
      try {
        const h = await g.roomPass(e.session);
        if (h.pubkey !== (D ? Q : r)) return a();
        v({ t: "signed", id: e.id, event: h, ...D ? { device: D } : {} }), g.touchSignerGrant(u, C.times(), void 0, ee.times()).catch(() => {
        });
      } catch {
        a();
      }
      return;
    }
    const N = Date.now(), R = k ? at(k, e.event, u, N / 1e3) : L ? st(e.event, u, N / 1e3) : rt(e.event, u, N / 1e3);
    if (!R) return a();
    const F = k ? ot(R.kind) : null;
    if (!(F ? ne[F] : C).take(N)) return a();
    try {
      const h = await g.signEvent(R);
      if (h.pubkey !== r) return a();
      v({ t: "signed", id: e.id, event: h }), F ? F !== "quiet" && g.touchSignerGrant(u, ne.public.times(), ne.sensitive.times()).catch(() => {
      }) : g.touchSignerGrant(u, C.times()).catch(() => {
      });
    } catch {
      a();
    }
  }, pe = async (c, n, e) => {
    if (n.app && n.app.site !== u || n.site && n.site !== u) throw new Error("for another site");
    if (n.family && n.family !== ke(u)) throw new Error("for another family");
    P = n.profile ?? null, L = !1, D = n.deviceGrant ?? null, w = n.vr === !0, Q = n.devicePubkey ?? null, k = n.app?.permissions ?? null, B = k || n.family ? [] : n.more ?? [], ne = me(), r = n.pubkey, Y = e ?? null, C = E(), ee = E(ue), t(), y();
    const a = Math.floor(Date.now() / 1e3);
    G = n.remember ? B.includes("messages") ? a + ae.messagesSec : ae.openUntil : a + ae.visitSec, D && (G = Math.min(G, Number(D.tags.find((N) => N[0] === "expiration")?.[1]) || 0)), H = n.remember === !0 && await c.keepSignerGrant({ site: u, until: G, ...Y ? { name: Y } : {} }).catch(() => !1), we(), H || (G = Math.min(G, Math.floor(Date.now() / 1e3) + ae.visitSec)), d();
  }, de = async (c) => {
    const n = lt(c.data);
    if (!n || !c.source) return;
    const e = (a) => c.source.postMessage(ut(a), W);
    if (n.t === "hello") {
      if (!u) return;
      await X();
      try {
        const a = await (await T()).beginHandoff();
        i = { nonce: n.nonce, from: c.source }, s = i, e({ t: "frame", nonce: n.nonce, world: u, recipient: a, ...L && r ? { guest: !0 } : {}, ...w && r ? { vr: !0 } : {}, ...j ? { wants: j } : {}, ...le ? { turnedDown: !0 } : {}, ...!j && ce.length ? { more: ce } : {}, ...!j && r && !k && B.length ? { has: B } : {}, ...te && !ce.length ? { family: !0 } : {}, ...r && V ? { ask: V.ask, pubkey: r } : {} });
      } catch {
      }
      return;
    }
    if (n.t === "answer") {
      if (!i || i.nonce !== n.nonce || i.from !== c.source || n.world !== u) return;
      const a = V;
      if (!a || !r) return e({ t: "done", nonce: n.nonce, ok: !1 });
      clearTimeout(a.timer), V = null;
      let N = { t: "refused", id: a.id };
      if (a.ask.what === "wallet" && Be(n.wallet) && (N = { t: "wallet", id: a.id, uri: Be(n.wallet) }), a.ask.what === "pay" && n.paid?.invoice === a.ask.invoice && (N = { t: "paid", id: a.id, ...n.paid.preimage ? { preimage: n.paid.preimage } : {} }), a.ask.what === "tip" && n.tipped?.sats === a.ask.sats && (N = { t: "paid", id: a.id, ...n.tipped.preimage ? { preimage: n.tipped.preimage } : {} }), a.ask.what === "buy" && n.bought) {
        const R = De(n.bought.receipt, m);
        Ie(R, { buyer: r, listing: a.ask.listing, now: Date.now() / 1e3 }) && (N = { t: "bought", id: a.id, receipt: R.event, ...n.bought.delivery ? { delivery: n.bought.delivery } : {} }, b = ve([R.event, ...b.filter((F) => F.id !== R.event.id)], r, m), d());
      }
      if (a.ask.what === "guests" && n.listed && We(n.listed, { pubkey: r, world: a.ask.world, change: a.ask.change, key: a.ask.key, list: a.ask.list, now: Date.now() / 1e3 }) && (N = { t: "signed", id: a.id, event: n.listed }), a.ask.what === "save" && n.saved && (N = { t: "file-saved", id: a.id, ...n.saved }), a.ask.what === "pick" && n.file && (N = { t: "file", id: a.id, ...n.file }), a.ask.what === "sign" && n.event) {
        const R = n.event, F = a.ask.event;
        Le(R) && R.pubkey === r && R.kind === F.kind && R.content === F.content && JSON.stringify(R.tags) === JSON.stringify(F.tags) && Math.abs(R.created_at - Date.now() / 1e3) < 600 && (N = { t: "signed", id: a.id, event: R });
      }
      return v(N), e({ t: "done", nonce: n.nonce, ok: N.t !== "refused" || !n.event && !n.wallet && !n.paid && !n.saved && !n.file && !n.tipped && !n.bought && !n.listed });
    }
    if (n.t === "held") {
      if (!s || s.nonce !== n.nonce || s.from !== c.source || n.world !== u || !r) return;
      b = ve(n.receipts, r, m), d();
      return;
    }
    if (n.t === "guestSeal") {
      if (!i || i.nonce !== n.nonce || i.from !== c.source || n.world !== u) return;
      const a = L && r && fe.take(Date.now()) ? await (await T()).sealGuest(n.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: n.nonce, sealed: a });
    }
    if (n.t === "grant" && !(!i || i.nonce !== n.nonce || i.from !== c.source || n.world !== u)) {
      i = null;
      try {
        const a = await T();
        await pe(a, await a.acceptHandoff(n.sealed), n.name), e({ t: "done", nonce: n.nonce, ok: !0 });
      } catch {
        I(), e({ t: "done", nonce: n.nonce, ok: !1 });
      }
      v(O());
    }
  }, Ae = (c) => {
    if (c.source === window.parent) return void ge(c);
    c.origin === W && c.source !== window && de(c);
  };
  window.addEventListener("message", Ae);
  const he = setInterval(() => void $(), 36e5);
  return u && (window.parent.postMessage(Ee({ t: "ready" }), u), X().then(() => {
    r && v(O());
  })), {
    embedded: !0,
    stop() {
      clearInterval(he), window.removeEventListener("message", Ae), I();
    }
  };
}
export {
  It as startEmbeddedSigner
};
