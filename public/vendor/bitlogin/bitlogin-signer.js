import { v as De } from "./bitlogin-shared-DRleEHG1.js";
import { _ as Ve, o as xe, y as We, $ as Je, a0 as Ye, a1 as je, P as ze, a2 as Ke, w as Oe, a3 as N, a4 as ie, a5 as ae, a6 as se, l as Qe, U as _e, a7 as Ne, a8 as Xe, z as Pe, G as Ge, a9 as Ze, aa as Ie, E as et, ab as tt, ac as nt, ad as it, ae as at, af as st, ag as rt, ah as Be, k as Ae, p as qe, ai as ve, aj as ot, a as lt, ak as ct, H as dt } from "./bitlogin-shared-C1J4SFeT.js";
import { c as ut } from "./bitlogin-shared-zN8gGfQh.js";
import { d as ft, V as be, k as wt, F as pt } from "./bitlogin-shared-BBRo95DM.js";
import { d as Fe, f as ke } from "./bitlogin-shared-BsDO6GCX.js";
import { c as ht, r as mt, a as yt, V as gt, b as vt, d as Le, e as bt } from "./bitlogin-shared-DGXHWB3M.js";
const Re = "Do this on BitLogin's own page.", kt = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), St = (l) => kt.has(l.t), Tt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Nt = (l) => Tt.has(l.t), re = (l) => `${l.toLocaleString("en-US")} ${l === 1 ? "sat" : "sats"}`, Se = (l) => {
  try {
    return new URL(l).host;
  } catch {
    return l;
  }
}, Ee = ht(typeof location > "u" ? "" : location.origin);
let He = !1;
function At() {
  He || typeof globalThis.fetch != "function" || (He = !0, globalThis.fetch = Ee.wrap(globalThis.fetch.bind(globalThis)), mt(globalThis));
}
function Dt(l) {
  At();
  let z = null, u = null, k = [];
  const r = /* @__PURE__ */ new Map(), A = yt();
  let K = { day: 0, count: 0 };
  const w = (t, i = Re) => l.say({ t: "refused", id: t, words: i }), x = () => (l.services?.() ?? []).map((t) => t.endpoint), B = () => l.lists?.() ?? Le, P = () => B() ? { site: l.site() } : {}, q = (t) => Ee.set(t ? { vr: !0, signedIn: !!l.signer(), mints: z?.state().mints ?? [], servers: k, services: x(), ...P() } : null);
  let H = null;
  const de = async (t) => (H && Date.now() - H.at < 6e4 || (H = { sats: await t.pay.settings().then((i) => i.limitSats).catch(() => ze.default), at: Date.now() }), H.sats), Z = (t, i) => i > 0 && setTimeout(() => void t.vrNotice(i).catch(() => {
  }), 0), v = async (t) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-DZtevOPt.js"), a = await t.ecash.load();
    Ee.set({ vr: !0, signedIn: !0, mints: a.mints, servers: k, services: x(), ...P() });
    const f = z ?? i(t.ecash);
    return await f.open({ check: !1 }), z = f, f;
  }, J = async (t) => {
    if (u) return u;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((f) => f.f);
    k = await t.drive.servers().then((f) => Array.isArray(f) ? f : f?.mine ?? []).catch(() => []), q(!0);
    const a = i(t.drive, { confirmPay: async () => !1 });
    return await a.open(), u = a, a;
  }, oe = (t) => {
    const i = t.state();
    return { t: "wallet-state", balance: t.balance(), mints: i.mints.map((a) => ({ mint: a, sats: i.tokens.filter((f) => f.mint === a).reduce((f, h) => f + h.proofs.reduce((g, c) => g + c.amount, 0), 0) })) };
  }, F = async (t, i, a) => {
    const h = await (await v(t)).quote(a), g = await de(t);
    if (xe(h.amount, g)) return w(i, `That is over the ${re(g)} a site may ask for at once. Do this on BitLogin's own page.`);
    const c = { what: "pay", id: i, quoted: h, sats: h.amount, fee: h.feeReserve };
    return l.say({ t: "confirm", id: i, confirm: A.issue(c), what: "pay", sats: h.amount, fee: h.feeReserve });
  }, le = async (t, i) => {
    await J(t);
    const a = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return l.say({ t: "confirm", id: i.id, confirm: A.issue(a), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, ee = async (t) => (await (await J(t)).open()).folders.flatMap((a) => (a.files ?? []).map((f) => ({ id: f.id, name: f.name, size: f.size, type: f.type, private: !!f.key, folder: a.name }))), te = async (t, i, a) => {
    const f = l.pubkey?.() ?? null, h = l.services?.() ?? [];
    if (!f || h.length === 0) return w(i);
    const [{ bestReceipt: g, readListing: c, readReceipt: p, receiptGood: m, underFloor: M, LEAST_PRICE_SATS: T }, { createUnlockClient: D, holdToListing: $, newOrderKey: W }] = await Promise.all([import("./bitlogin-shared-C1J4SFeT.js").then((o) => o.bJ), import("./bitlogin-shared-AJiSa-h8.js")]);
    q(!0);
    const ue = l.site(), G = { pubkey: f, auth: (o) => t.pay.auth(o), open: (o, j) => t.nip44Decrypt(o, j) }, C = h.map((o) => ({ service: o, client: D(o, G) })), U = Promise.all(C.map(({ client: o }) => o.policy().catch(() => null))), R = () => Date.now() / 1e3;
    let X = !1;
    const Q = (o, j, Ue) => {
      if (j === ue && l.tookReceipt?.(o, a))
        return l.say({ t: "bought", id: i, receipt: o }), !0;
      if (!(l.showsElsewhere?.() ?? gt))
        return X = !0, !1;
      const Me = Math.floor(Date.now() / 864e5);
      if (K.day !== Me && (K = { day: Me, count: 0 }), K.count >= vt)
        return w(i), !0;
      K.count += 1;
      const $e = Ue || a.slice(71);
      return l.say({ t: "confirm", id: i, confirm: A.issue({ what: "have", id: i, receipt: o, title: $e }), what: "have", title: $e }), !0;
    }, b = (await t.pay.receipts()).receipts.map((o) => ({ receipt: p(o.event, h), via: o.via, title: o.title })).filter((o) => o.receipt?.buyer === f), ne = g(b.filter((o) => o.receipt.listing === a).map((o) => o.receipt), { buyer: f, listing: a, now: R() });
    if (ne) {
      const o = b.find((j) => j.receipt.event.id === ne.event.id);
      if (Q(ne.event, o?.via ?? "", o?.title ?? "")) return;
    }
    const Y = await U, fe = typeof document < "u" && We(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((o) => o.trim()).filter(Boolean).slice(0, 3) : [], O = await t.pay.listing(a, [...fe, ...Y.flatMap((o) => o?.relays ?? [])]), S = c(O.event, a, h);
    if (!S) return w(i, O.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : O.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (S.shared) return w(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (M(S)) return w(i, `This is listed at ${re(S.priceSats)}, under the ${re(T)} that is the least anything in a world is sold for. Nothing was spent.`);
    const ye = C.findIndex(({ service: o }) => o.pubkey === S.service.pubkey), we = Y[ye];
    if (!we) return w(i, `${Se(S.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (we.sandbox) return w(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const ce = C[ye].client, pe = (await ce.receipts().catch(() => [])).find((o) => o.status === "active" && m(o.receipt, { buyer: f, listing: S.coordinate, now: R() }));
    if (pe && (await t.pay.keep([{ event: pe.receipt.event, title: S.title, via: "" }]).catch(() => null), Q(pe.receipt.event, "", S.title)))
      return;
    const d = await v(t);
    let e = (await t.pay.settings().catch(() => ({ orders: [] }))).orders.find((o) => o.listing === S.coordinate && o.service === S.service.endpoint) ?? null, s = null;
    try {
      s = e ? await ce.resume(S, e.order) : null, e && !s && (await t.pay.dropOrder(e.order).catch(() => null), e = null);
    } catch (o) {
      if (o?.code !== "withdrawn") throw o;
      return e && await t.pay.dropOrder(e.order).catch(() => null), w(i, `${e?.title || S.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Se(S.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const E = e?.key ?? W();
    try {
      s ??= await ce.quote(S, E, "");
    } catch (o) {
      if (X) return w(i, "This isn't for sale just now. Nothing was spent.");
      throw o;
    }
    if ($(s, S, { client: "", fee: we.fee }), d.state().mints.length === 0) return w(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const L = s.legs.filter((o) => o.status !== "settled"), I = /* @__PURE__ */ new Map();
    let y = 0;
    for (const o of L) {
      const j = await d.quote(o.invoice);
      if (j.amount !== o.sats) return w(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      I.set(o.hash, j), y += j.feeReserve;
    }
    const _ = L.reduce((o, j) => o + j.sats, 0);
    if (d.balance() < _ + y) return w(i, `This needs up to ${re(_ + y)}, and you hold ${re(d.balance())}. Add sats, then ask again.`);
    const ge = await t.pay.profile(S.seller).catch(() => ({ name: "" })), Ce = { what: "buy", id: i, listing: S, plan: s, client: ce, key: E, quotes: I, ...X ? { held: !0 } : {} };
    return l.say({
      t: "confirm",
      id: i,
      confirm: A.issue(Ce),
      what: "buy",
      title: S.title,
      seller: ge.name,
      sellerKey: S.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: _,
      total: s.totalSats,
      fee: y,
      service: Se(S.service.endpoint),
      mint: Se([...I.values()][0]?.mint ?? ""),
      lasts: S.termSeconds ?? 0,
      lines: s.legs.map((o) => ({ role: o.role, sats: o.sats, paid: o.status === "settled", ...o.label ? { label: o.label } : {} }))
    });
  }, he = async (t, i, a) => {
    if (a.held) return w(i);
    const { completePurchase: f } = await import("./bitlogin-shared-AJiSa-h8.js"), { listing: h, plan: g, client: c } = a, p = l.site(), m = await v(t);
    try {
      await t.pay.keepOrder({ listing: h.coordinate, order: g.order, key: a.key, service: h.service.endpoint, title: h.title, via: p, client: "" });
    } catch {
      return w(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let M = 0;
    try {
      const T = await f({
        client: c,
        listing: h,
        plan: g,
        pay: async (D) => {
          const $ = a.quotes.get(D.hash) ?? await m.quote(D.invoice);
          if ($.amount !== D.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const W = await m.pay($);
          return M += W.paid + W.fee, W;
        }
      });
      return await t.pay.keep([{ event: T.receipt.event, title: h.title, via: p }]).catch(() => null), await t.pay.dropOrder(g.order).catch(() => null), Z(t, M), l.tookReceipt?.(T.receipt.event, h.coordinate) ? l.say({ t: "bought", id: i, receipt: T.receipt.event, ...T.delivery ? { delivery: T.delivery } : {} }) : w(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (T) {
      Z(t, M);
      const D = T;
      return D?.name === "PartPaidError" && D.cause_?.code === "withdrawn" ? w(i, `${re(D.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : D?.name === "PartPaidError" ? w(i, `${re(D.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : D?.code === "receipt" || D?.code === "delivery" ? w(i, `${D.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (g.legs.every(($) => $.status !== "settled") && await t.pay.dropOrder(g.order).catch(() => null), w(i, String(D?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, V = async (t, i, a) => {
    let f = a;
    if (f.kind === 5) {
      const c = ft(f.tags);
      if (!c) return w(i, be);
      const p = await t.vrDelete(c, f.content, !0), m = Fe(f);
      return l.say({ t: "confirm", id: i, confirm: A.issue({ what: "delete", id: i, ids: c, reason: f.content }), what: "sign", title: m.title, warning: m.warning, words: p.lines });
    }
    let h;
    if (f.kind === 0) {
      const c = await Promise.race([t.profileContent(), new Promise((m) => setTimeout(() => m(null), 5e3))]).catch(() => null);
      if (!c?.answered) return w(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${be[0].toLowerCase()}${be.slice(1)}`);
      h = c.content ?? "{}";
      const p = wt(f.content, h);
      if (p === null) return w(i, be);
      f = { ...f, content: p };
    }
    await t.vrProposeCheck(f);
    const g = Fe(f, h);
    return l.say({ t: "confirm", id: i, confirm: A.issue({ what: "sign", id: i, event: f }), what: "sign", title: g.title, warning: g.warning, words: g.lines });
  }, me = async (t, i) => {
    const a = l.pubkey?.() ?? null, f = l.site(), h = (Y) => w(i.id, Y);
    if (!a || !B()) return w(i.id);
    q(!0);
    const { world: g, change: c, key: p } = i, m = i.list ?? null, M = Ke(c);
    let T = null;
    try {
      const Y = await fetch(`${f}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      T = Y.ok ? await Y.json() : null;
    } catch {
      T = null;
    }
    const D = Je(T, f, g);
    if (!D) return h("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!D.keepers.includes(a)) return h("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (p === a) return h("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const $ = m ? Ye(m, { root: [a] }) : null;
    if (m && (!$?.ok || $.subject !== g || $.scope !== M)) return h("The list this world handed over isn't your list for it. Nothing was changed.");
    const [W, ue] = await Promise.all([t.guests.find(g, M).catch(() => ({ event: null, answered: !1 })), t.pay.profile(p).catch(() => ({ name: "" }))]), G = m;
    if (W.event && (!G || W.event.id !== G.id) && (!G || W.event.created_at >= (G.created_at ?? 0))) return h("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const C = je($?.ok ? $.entries : [], c, p);
    if (!C) return h("That changes nothing: they are already as asked. Nothing was changed.");
    const U = ue.name || "an account with no name", R = D.d, X = M === "user-allow" ? "guest" : "block", Q = !m, b = [
      `${U} (${p.slice(0, 8)}…${p.slice(-4)})`,
      `Your ${X} list for ${R} will name ${C.length} ${C.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...Q ? [`No ${X} list for ${R} was found${W.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${U}.`] : []
    ], ne = { what: "list", id: i.id, world: g, scope: M, after: C, ...G?.created_at !== void 0 ? { replaces: G.created_at } : {}, ask: { world: g, change: c, key: p, list: m } };
    return l.say({
      t: "confirm",
      id: i.id,
      confirm: A.issue(ne),
      what: "list",
      title: { allow: `Let ${U} into ${R}?`, unallow: `Take ${U} off the list for ${R}?`, block: `Block ${U} from ${R}?`, unblock: `Unblock ${U} in ${R}?` }[c],
      words: b,
      ...Q ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      z = null, u = null, r.clear(), H = null, q(!1);
    },
    async handle(t) {
      const i = l.signer();
      if (!i) return w(t.id);
      try {
        if (t.t === "walletState") return l.say({ ...oe(await v(i)), id: t.id });
        if (t.t === "walletReceive") {
          const c = await v(i), p = t.mint ?? c.state().mints[0];
          if (!p || !c.state().mints.includes(p)) return w(t.id, "Add a mint on BitLogin's own page first.");
          const m = await c.fund(p, t.sats);
          return r.set(m.quote, m), l.say({ t: "invoice", id: t.id, invoice: m.invoice, quote: m.quote, sats: m.amount });
        }
        if (t.t === "walletClaim") {
          const c = await v(i), p = r.get(t.quote);
          if (!p) return w(t.id);
          const m = await c.claim(p);
          return m && r.delete(t.quote), l.say({ ...oe(c), id: t.id, claimed: m });
        }
        if (t.t === "walletSend" || t.t === "pay") return await F(i, t.id, t.invoice);
        if (t.t === "buy") return await te(i, t.id, t.listing);
        if (t.t === "propose") return await V(i, t.id, t.event);
        if (t.t === "guests") return await me(i, t);
        if (t.t === "walletToken") return w(t.id);
        if (t.t === "walletTake") {
          const c = await v(i), { getTokenMetadata: p } = await import("./bitlogin-shared-BooorIKj.js"), m = p(t.token);
          if (!c.state().mints.includes(m.mint)) return w(t.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const M = { what: "take", id: t.id, token: t.token, sats: Number(m.amount), mint: m.mint };
          return l.say({ t: "confirm", id: t.id, confirm: A.issue(M), what: "take", sats: M.sats, mint: M.mint });
        }
        if (t.t === "filesList") return l.say({ t: "files", id: t.id, files: await ee(i) });
        if (t.t === "file-pick") {
          const c = await ee(i);
          return l.say({ t: "confirm", id: t.id, confirm: A.issue({ what: "pick", id: t.id, files: c.map((p) => p.id) }), what: "pick", files: c });
        }
        if (t.t === "fileOpen") {
          const p = await (await J(i)).get(t.file);
          return l.say({ t: "file", id: t.id, name: p.name, type: p.type, bytes: p.bytes });
        }
        if (t.t === "fileSave" || t.t === "file-save") return await le(i, t);
        const a = A.answer(t.confirm, t.yes);
        if (!a) return w(t.id, "Nothing was done.");
        if (a.what === "pay") {
          const c = await (await v(i)).pay(a.quoted);
          return Z(i, c.paid + c.fee), l.say({ t: "paid", id: t.id, ...c.preimage ? { preimage: c.preimage } : {} });
        }
        if (a.what === "buy") return await he(i, t.id, a);
        if (a.what === "have")
          return l.tookReceipt?.(a.receipt, "") ? (setTimeout(() => void i.vrNoticeShown(a.title).catch(() => {
          }), 0), l.say({ t: "bought", id: t.id, receipt: a.receipt })) : w(t.id, "Nothing was done.");
        if (a.what === "delete") {
          const c = l.pubkey?.() ?? null, m = (await i.vrDelete(a.ids, a.reason)).event, M = m ? m.tags.filter((T) => T[0] === "e").map((T) => T[1]) : [];
          return !m || !De(m) || m.pubkey !== c || m.kind !== 5 || JSON.stringify(M) !== JSON.stringify(a.ids) || m.tags.some((T) => T[0] === "a") ? w(t.id, "Nothing was done.") : l.say({ t: "signed", id: t.id, event: m });
        }
        if (a.what === "sign") {
          const c = l.pubkey?.() ?? null, p = await i.signEvent({ kind: a.event.kind, content: a.event.content, tags: a.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return De(p) && p.pubkey === c && p.kind === a.event.kind && p.content === a.event.content && JSON.stringify(p.tags) === JSON.stringify(a.event.tags) && Math.abs(p.created_at - Date.now() / 1e3) < 600 ? l.say({ t: "signed", id: t.id, event: p }) : w(t.id, "Nothing was done.");
        }
        if (a.what === "list") {
          const c = l.pubkey?.() ?? null, p = await i.guests.sign(a.world, a.scope, a.after, a.replaces);
          return !c || !Ve(p, { pubkey: c, ...a.ask, now: Date.now() / 1e3 }) ? w(t.id, "Nothing was done.") : l.say({ t: "signed", id: t.id, event: p });
        }
        if (a.what === "pick") {
          if (!t.file || !a.files.includes(t.file)) return w(t.id, "Nothing was done.");
          const c = await (await J(i)).get(t.file);
          return l.say({ t: "file", id: t.id, name: c.name, type: c.type, bytes: c.bytes });
        }
        if (a.what === "take") {
          const c = await v(i);
          return await c.receive(a.token), l.say({ ...oe(c), id: t.id });
        }
        const f = await J(i), h = await f.worldFolder(l.site()), g = await f.put(h.id, { name: a.name, type: a.type, bytes: a.bytes }, { private: a.private });
        return l.say({ t: "file-saved", id: t.id, name: g.name, size: g.size, private: !!g.key });
      } catch (a) {
        return w(t.id, String(a?.message || Re).slice(0, 200));
      }
    }
  };
}
const Lt = { burst: 10, perMs: 6e4, hourly: 60 };
function Pt(l = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const z = location.origin;
  let u = Oe(location.ancestorOrigins?.[0] ?? ""), k = null, r = null, A = null, K = null, w = !1, x = null, B = null, P = 0, q = !1, H = N();
  const de = { burst: ie.passBurst, perMs: ie.perMs, hourly: ie.passHourly };
  let Z = N(de), v = null, J = null, oe = !1, F = [], le = [], ee = !1, te = { quiet: N(ae.quiet), public: N(ae.public), sensitive: N(ae.sensitive), read: N(ae.read) };
  const he = (d = [], n = []) => ({
    quiet: N(ae.quiet),
    public: N(ae.public, d),
    sensitive: N(ae.sensitive, n),
    read: N(ae.read)
  });
  let V = null;
  const me = { sign: N(se), wallet: N(se), pay: N(se), tip: N(se), buy: N(se), guests: N(Lt), save: N(se), pick: N(se) }, t = () => {
    if (!V) return;
    clearTimeout(V.timer);
    const { id: d } = V;
    V = null, u && window.parent.postMessage(Ne({ t: "refused", id: d }), u);
  };
  let i = null, a = null;
  const f = We(z) ? Qe(document.documentElement.dataset.unlockService) : null, h = f ? [..._e, f] : _e;
  let g = [];
  const c = () => {
    q && r && u && k?.holdReceipts(u, g).catch(() => {
    });
  }, p = async () => {
    g = [], !(!r || !u || !k) && (g = ve(await k.heldReceipts(u).catch(() => []), r, h));
  }, m = () => {
    g = [];
  }, M = (d) => r ? lt(g.map((n) => Ae(n, h)).filter((n) => !!n), { buyer: r, listing: d, now: Date.now() / 1e3 }) : null, T = async () => k ??= await ut(l), D = () => {
    t();
    const d = k;
    k = null, r = null, x = null, B = null, P = 0, q = !1, v = null, g = [], A = null, K = null, w = !1, d?.destroy();
  }, $ = async () => {
    const d = k;
    if (!d || !r || !q || !u) return;
    const n = await d.checkTakenBack(u).catch(() => "ok");
    if (!(n === "ok" || k !== d)) {
      if (n === "vr-off")
        return w = !1, S.reset(), b(O());
      D(), b(O());
    }
  };
  let W = null;
  const ue = N(se), G = () => {
    t();
    const d = k, n = u, e = ke(u) || void 0;
    k = null, r = null, x = null, B = null, P = 0, q = !1, v = null, F = [], R = !1, A = null, K = null, w = !1, m(), d && (n ? d.forgetSignerGrant(n, e) : Promise.resolve()).catch(() => {
    }).finally(() => (d.destroy(), fe()));
  };
  let C = null, U = !1, R = !1;
  const X = async (d = !1) => {
    if (!u) return;
    const n = await (await T()).restoreSignerGrant(u, ke(u) || void 0, d, U);
    n && (R = n.guest === !0, A = n.deviceGrant ?? null, w = n.vr === !0, K = n.devicePubkey ?? null, r = n.pubkey, x = n.name ?? null, B = n.profile ?? null, P = n.until, q = !R, v = n.permissions ?? null, F = v ? [] : n.more ?? [], v ? te = he(n.signed, n.signedSensitive) : H = N(ie, n.signed), n.check === "overdue" ? await $() : n.check === "due" && $(), Z = N(de, n.signedPass), await p());
  }, Q = () => C ??= (async () => {
    try {
      await X();
    } catch {
    }
  })(), b = (d) => {
    u && window.parent.postMessage(Ne(d), u);
  }, ne = async () => {
    S.reset(), D(), R = !1, F = [], C = null, await Q();
  }, Y = typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1"), fe = () => {
    u && Y?.postMessage({ site: u });
  };
  Y && (Y.onmessage = (d) => {
    !u || d.data?.site !== u || !C || ne().then(() => b(O()));
  });
  const O = (d) => (r && Date.now() / 1e3 >= P && G(), {
    t: "state",
    ...d ? { id: d } : {},
    unlocked: !!r,
    ...r ? { pubkey: r, until: P, remembered: q } : {},
    ...r && R ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...r && (B?.name || x) ? { name: B?.name || x } : {},
    ...r && B?.picture ? { picture: B.picture } : {},
    ...r && B?.about ? { about: B.about } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...r && v ? { permissions: v } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...r && !v && F.length ? { more: F } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...v ? {} : { offers: [...ot] },
    ...r && A ? { device: !0 } : {},
    ...r && w ? { vr: bt.filter((n) => (n !== "buy" || Pe(z)) && (n !== "lists" || Le)) } : {}
  }), S = Dt({
    signer: () => k,
    site: () => u,
    say: b,
    pubkey: () => r,
    services: () => h,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    tookReceipt: (d, n) => {
      const e = Ae(d, h);
      return !r || !e || !qe(e, { buyer: r, listing: n || e.listing, now: Date.now() / 1e3 }) ? !1 : (g = ve([e.event, ...g.filter((s) => s.id !== e.event.id)], r, h), c(), !0);
    }
  }), ye = async (d) => {
    const n = Oe(d.origin);
    if (!n || (u ||= n, n !== u)) return;
    const e = Xe(d.data);
    if (!e || e.t === "buy" && !Pe(z)) return;
    if (await Q(), e.t === "state") return b(O(e.id));
    if (e.t === "lock")
      return G(), b(O(e.id));
    if (e.t === "wantFamily")
      return ee = !!e.family && e.family === ke(u) && Ge(e.family), e.guest && ee && !r && await X(!0).catch(() => {
      }), b({ ...O(e.id), familyTaken: ee, ...e.guest ? { guestTaken: ee && R && !!r } : {} });
    if (e.t === "wantMore")
      return le = e.more, b(O(e.id));
    if (e.t === "want") {
      const y = Ze(u, e.permissions);
      return J = y ? e.permissions : null, oe = !y, y && !U && (U = !0, v || await ne()), b({ ...O(e.id), taken: y });
    }
    if (e.t === "pairCancel")
      return W?.id, e.id, b(O(e.id));
    if (e.t === "pair")
      return b({ t: "pairing-expired", id: e.id, why: "paused" });
    const s = () => b({ t: "refused", id: e.id });
    if (r && Date.now() / 1e3 >= P && G(), !k || !r) return s();
    if (A && e.t !== "pass") return b({ t: "refused", id: e.id, words: pt });
    if (e.t === "vrOff")
      return w && (w = !1, S.reset(), await k.vrOff().catch(() => {
      }), fe()), b(O(e.id));
    if (St(e))
      return !w || v ? b({ t: "refused", id: e.id, words: Re }) : S.handle(e);
    if (e.t === "have") {
      const y = M(e.listing);
      return b(y ? { t: "receipt", id: e.id, receipt: y.event } : { t: "none", id: e.id });
    }
    if (w && !v && Nt(e) && (e.t !== "guests" || Le)) {
      const y = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, _ = e.t === "propose" ? Ie(e.event, u, Date.now() / 1e3) : null;
      return !r || e.t === "propose" && !_ || !me[y].take(Date.now()) ? s() : S.handle(_ ? { t: "propose", id: e.id, event: _ } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const y = v && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? v ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((ge) => ge ? { what: "sign", event: ge } : null)(Ie(e.event, u, Date.now() / 1e3));
      if (!y || !me[y.what].take(Date.now())) return s();
      t();
      const _ = e.id;
      return V = { id: _, ask: y, timer: setTimeout(() => V?.id === _ && t(), et) }, b({ t: "asking", id: _ });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!v || e.t !== "encrypt" && !te.read.take(Date.now())) return s();
      try {
        const y = e.t === "read" ? await k.appDecryptEvent(e.event) : e.t === "encrypt" ? await k.appEncrypt(e.peer, e.text, e.scheme) : await k.appDecrypt(e.peer, e.text, e.scheme);
        return b({ t: "text", id: e.id, text: y });
      } catch {
        return s();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (v) return s();
      try {
        if (e.t === "find") return b({ t: "found", id: e.id, d: await k.worldFind(e.slot) });
        if (e.t === "open") return b({ t: "opened", id: e.id, ...await k.worldOpen(e.event) });
        const y = await k.worldSave(e.slot, e.data);
        return y.pubkey !== r ? s() : b({ t: "signed", id: e.id, event: y });
      } catch {
        return s();
      }
    }
    if (e.t === "follow") {
      if (v || !F.includes("follows")) return s();
      try {
        const y = await k.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return y.pubkey !== r ? s() : b({ t: "signed", id: e.id, event: y });
      } catch {
        return s();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (v) return s();
      try {
        const y = e.t === "score" ? await k.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await k.worldAchieve(e.world, e.achievement, e.title);
        return y.pubkey !== r ? s() : b({ t: "signed", id: e.id, event: y });
      } catch {
        return s();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (v || !F.includes("messages")) return s();
      try {
        if (e.t === "unwrap") return b({ t: "message", id: e.id, message: await k.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const _ = await k.worldReach(e.relays);
          return _.pubkey !== r ? s() : b({ t: "signed", id: e.id, event: _ });
        }
        const y = await k.worldSeal(e.to, e.text);
        return y.message.pubkey !== r || y.seals.some((_) => _.pubkey !== r) ? s() : b({ t: "sealed", id: e.id, message: y.message, seals: y.seals });
      } catch {
        return s();
      }
    }
    if (e.t === "pass") {
      if (!tt(v) || e.session === r || !Z.take(Date.now())) return s();
      try {
        const y = await k.roomPass(e.session);
        if (y.pubkey !== (A ? K : r)) return s();
        b({ t: "signed", id: e.id, event: y, ...A ? { device: A } : {} }), k.touchSignerGrant(u, H.times(), void 0, Z.times()).catch(() => {
        });
      } catch {
        s();
      }
      return;
    }
    const E = Date.now(), L = v ? nt(v, e.event, u, E / 1e3) : R ? it(e.event, u, E / 1e3) : at(e.event, u, E / 1e3);
    if (!L) return s();
    const I = v ? st(L.kind) : null;
    if (!(I ? te[I] : H).take(E)) return s();
    try {
      const y = await k.signEvent(L);
      if (y.pubkey !== r) return s();
      b({ t: "signed", id: e.id, event: y }), I ? I !== "quiet" && k.touchSignerGrant(u, te.public.times(), te.sensitive.times()).catch(() => {
      }) : k.touchSignerGrant(u, H.times()).catch(() => {
      });
    } catch {
      s();
    }
  }, we = async (d, n, e) => {
    if (n.app && n.app.site !== u || n.site && n.site !== u) throw new Error("for another site");
    if (n.family && n.family !== ke(u)) throw new Error("for another family");
    B = n.profile ?? null, R = !1, A = n.deviceGrant ?? null, w = n.vr === !0, K = n.devicePubkey ?? null, v = n.app?.permissions ?? null, F = v || n.family ? [] : n.more ?? [], te = he(), r = n.pubkey, x = e ?? null, H = N(), Z = N(de), t(), m();
    const E = (n.family && !n.app ? Ge(n.family) : dt(u) !== null) && !F.includes("messages") ? ie.grantSec : ie.unknownGrantSec;
    P = Math.floor(Date.now() / 1e3) + (n.remember ? E : ie.visitSec), A && (P = Math.min(P, Number(A.tags.find((L) => L[0] === "expiration")?.[1]) || 0)), q = n.remember === !0 && await d.keepSignerGrant({ site: u, until: P, ...x ? { name: x } : {} }).catch(() => !1), fe(), q || (P = Math.min(P, Math.floor(Date.now() / 1e3) + ie.visitSec)), c();
  }, ce = async (d) => {
    const n = rt(d.data);
    if (!n || !d.source) return;
    const e = (s) => d.source.postMessage(ct(s), z);
    if (n.t === "hello") {
      if (!u) return;
      await Q();
      try {
        const s = await (await T()).beginHandoff();
        i = { nonce: n.nonce, from: d.source }, a = i, e({ t: "frame", nonce: n.nonce, world: u, recipient: s, ...R && r ? { guest: !0 } : {}, ...w && r ? { vr: !0 } : {}, ...J ? { wants: J } : {}, ...oe ? { turnedDown: !0 } : {}, ...!J && le.length ? { more: le } : {}, ...!J && r && !v && F.length ? { has: F } : {}, ...ee && !le.length ? { family: !0 } : {}, ...r && V ? { ask: V.ask, pubkey: r } : {} });
      } catch {
      }
      return;
    }
    if (n.t === "answer") {
      if (!i || i.nonce !== n.nonce || i.from !== d.source || n.world !== u) return;
      const s = V;
      if (!s || !r) return e({ t: "done", nonce: n.nonce, ok: !1 });
      clearTimeout(s.timer), V = null;
      let E = { t: "refused", id: s.id };
      if (s.ask.what === "wallet" && Be(n.wallet) && (E = { t: "wallet", id: s.id, uri: Be(n.wallet) }), s.ask.what === "pay" && n.paid?.invoice === s.ask.invoice && (E = { t: "paid", id: s.id, ...n.paid.preimage ? { preimage: n.paid.preimage } : {} }), s.ask.what === "tip" && n.tipped?.sats === s.ask.sats && (E = { t: "paid", id: s.id, ...n.tipped.preimage ? { preimage: n.tipped.preimage } : {} }), s.ask.what === "buy" && n.bought) {
        const L = Ae(n.bought.receipt, h);
        qe(L, { buyer: r, listing: s.ask.listing, now: Date.now() / 1e3 }) && (E = { t: "bought", id: s.id, receipt: L.event, ...n.bought.delivery ? { delivery: n.bought.delivery } : {} }, g = ve([L.event, ...g.filter((I) => I.id !== L.event.id)], r, h), c());
      }
      if (s.ask.what === "guests" && n.listed && Ve(n.listed, { pubkey: r, world: s.ask.world, change: s.ask.change, key: s.ask.key, list: s.ask.list, now: Date.now() / 1e3 }) && (E = { t: "signed", id: s.id, event: n.listed }), s.ask.what === "save" && n.saved && (E = { t: "file-saved", id: s.id, ...n.saved }), s.ask.what === "pick" && n.file && (E = { t: "file", id: s.id, ...n.file }), s.ask.what === "sign" && n.event) {
        const L = n.event, I = s.ask.event;
        De(L) && L.pubkey === r && L.kind === I.kind && L.content === I.content && JSON.stringify(L.tags) === JSON.stringify(I.tags) && Math.abs(L.created_at - Date.now() / 1e3) < 600 && (E = { t: "signed", id: s.id, event: L });
      }
      return b(E), e({ t: "done", nonce: n.nonce, ok: E.t !== "refused" || !n.event && !n.wallet && !n.paid && !n.saved && !n.file && !n.tipped && !n.bought && !n.listed });
    }
    if (n.t === "held") {
      if (!a || a.nonce !== n.nonce || a.from !== d.source || n.world !== u || !r) return;
      g = ve(n.receipts, r, h), c();
      return;
    }
    if (n.t === "guestSeal") {
      if (!i || i.nonce !== n.nonce || i.from !== d.source || n.world !== u) return;
      const s = R && r && ue.take(Date.now()) ? await (await T()).sealGuest(n.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: n.nonce, sealed: s });
    }
    if (n.t === "grant" && !(!i || i.nonce !== n.nonce || i.from !== d.source || n.world !== u)) {
      i = null;
      try {
        const s = await T();
        await we(s, await s.acceptHandoff(n.sealed), n.name), e({ t: "done", nonce: n.nonce, ok: !0 });
      } catch {
        G(), e({ t: "done", nonce: n.nonce, ok: !1 });
      }
      b(O());
    }
  }, Te = (d) => {
    if (d.source === window.parent) return void ye(d);
    d.origin === z && d.source !== window && ce(d);
  };
  window.addEventListener("message", Te);
  const pe = setInterval(() => void $(), 36e5);
  return u && (window.parent.postMessage(Ne({ t: "ready" }), u), Q().then(() => {
    r && b(O());
  })), {
    embedded: !0,
    stop() {
      clearInterval(pe), window.removeEventListener("message", Te), G();
    }
  };
}
export {
  Pt as startEmbeddedSigner
};
