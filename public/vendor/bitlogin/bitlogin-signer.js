import { v as Ae } from "./bitlogin-shared-DlPbKeeD.js";
import { a1 as He, o as xe, y as Ve, a2 as Je, a3 as Ke, a4 as Ye, P as je, a5 as ze, w as Pe, a6 as R, a7 as ae, a8 as se, a9 as te, l as Qe, U as $e, aa as Le, ab as Xe, z as Be, J as Ze, ac as et, ad as tt, ae as nt, af as it, ag as at, A as st, H as Ge, C as rt, ah as Fe, ai as ot, aj as lt, ak as ct, al as dt, am as ut, an as ft, ao as wt, ap as Ie, k as Oe, p as qe, aq as be, B as pt, ar as ht, a as yt, as as gt } from "./bitlogin-shared-DFnA1kCu.js";
import { c as mt } from "./bitlogin-shared-BSfK8qod.js";
import { d as vt, V as ke, k as bt, F as kt } from "./bitlogin-shared-D6wBxuEH.js";
import { d as We, f as Se } from "./bitlogin-shared-CZo0FnQ2.js";
import { c as St, r as Tt, a as At, V as Rt, b as De, d as Lt } from "./bitlogin-shared-CsNw1JGs.js";
const Ne = "Do this on BitLogin's own page.", Ot = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), Dt = (d) => Ot.has(d.t), Nt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Mt = (d) => Nt.has(d.t), ue = (d) => `${d.toLocaleString("en-US")} ${d === 1 ? "sat" : "sats"}`, Te = (d) => {
  try {
    return new URL(d).host;
  } catch {
    return d;
  }
};
function Et(d) {
  const V = Ue ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return V ? Re.readWorldFile(V, d) : Promise.resolve(null);
}
const Re = St(typeof location > "u" ? "" : location.origin);
let Ce = !1, Ue = null;
function _t() {
  Ce || typeof globalThis.fetch != "function" || (Ce = !0, Ue = globalThis.fetch.bind(globalThis), globalThis.fetch = Re.wrap(globalThis.fetch.bind(globalThis)), Tt(globalThis));
}
function Pt(d) {
  _t();
  let V = null, u = null, h = [];
  const o = /* @__PURE__ */ new Map(), O = At(), y = (n, a = Ne) => d.say({ t: "refused", id: n, words: a }), G = () => (d.services?.() ?? []).map((n) => n.endpoint), Y = () => d.lists?.() ?? De, F = () => Y() ? { site: d.site() } : {}, P = (n) => Re.set(n ? { vr: !0, signedIn: !!d.signer(), mints: V?.state().mints ?? [], servers: h, services: G(), ...F() } : null);
  let B = null;
  const re = async (n) => (B && Date.now() - B.at < 6e4 || (B = { sats: await n.pay.settings().then((a) => a.limitSats).catch(() => je.default), at: Date.now() }), B.sats), oe = (n, a) => a > 0 && setTimeout(() => void n.vrNotice(a).catch(() => {
  }), 0), W = async (n) => {
    const { createEcashWallet: a } = await import("./bitlogin-shared-C3kzMvUz.js"), s = await n.ecash.load();
    Re.set({ vr: !0, signedIn: !0, mints: s.mints, servers: h, services: G(), ...F() });
    const f = V ?? a(n.ecash);
    return await f.open({ check: !1 }), V = f, f;
  }, k = async (n) => {
    if (u) return u;
    const { createFiles: a } = await import("./bitlogin-shared-DA074vEC.js").then((f) => f.f);
    h = await n.drive.servers().then((f) => Array.isArray(f) ? f : f?.mine ?? []).catch(() => []), P(!0);
    const s = a(n.drive, { confirmPay: async () => !1 });
    return await s.open(), u = s, s;
  }, Z = (n) => {
    const a = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: a.mints.map((s) => ({ mint: s, sats: a.tokens.filter((f) => f.mint === s).reduce((f, v) => f + v.proofs.reduce((b, l) => b + l.amount, 0), 0) })) };
  }, me = async (n, a, s) => {
    const v = await (await W(n)).quote(s), b = await re(n);
    if (xe(v.amount, b)) return y(a, `That is over the ${ue(b)} a site may ask for at once. Do this on BitLogin's own page.`);
    const l = { what: "pay", id: a, quoted: v, sats: v.amount, fee: v.feeReserve };
    return d.say({ t: "confirm", id: a, confirm: O.issue(l), what: "pay", sats: v.amount, fee: v.feeReserve });
  }, C = async (n, a) => {
    await k(n);
    const s = { what: "save", id: a.id, name: a.name, type: a.type, bytes: a.bytes, private: a.private };
    return d.say({ t: "confirm", id: a.id, confirm: O.issue(s), what: "save", name: a.name, size: a.bytes.length, private: a.private });
  }, le = async (n) => (await (await k(n)).open()).folders.flatMap((s) => (s.files ?? []).map((f) => ({ id: f.id, name: f.name, size: f.size, type: f.type, private: !!f.key, folder: s.name }))), ce = async (n, a, s) => {
    const f = d.pubkey?.() ?? null, v = d.services?.() ?? [];
    if (!f || v.length === 0) return y(a);
    const [{ bestReceipt: b, readListing: l, readReceipt: w, receiptGood: g, underFloor: E, LEAST_PRICE_SATS: D }, { createUnlockClient: T, holdToListing: $, newOrderKey: I }] = await Promise.all([import("./bitlogin-shared-DFnA1kCu.js").then((i) => i.cf), import("./bitlogin-shared-C6pUHeXm.js")]);
    P(!0);
    const fe = d.site(), U = { pubkey: f, auth: (i) => n.pay.auth(i), open: (i, m) => n.nip44Decrypt(i, m) }, x = v.map((i) => ({ service: i, client: T(i, U) })), z = Promise.all(x.map(({ client: i }) => i.policy().catch(() => null))), j = () => Date.now() / 1e3;
    let J = !1;
    const ee = (i, m, L) => m === fe && d.tookReceipt?.(i, s) ? (d.say({ t: "bought", id: a, receipt: i }), !0) : (d.showsElsewhere?.() ?? Rt) && d.holds?.(s) && d.tookReceipt?.(i, s) ? (d.say({ t: "bought", id: a, receipt: i }), !0) : (J = !0, !1), ie = (await n.pay.receipts()).receipts.map((i) => ({ receipt: w(i.event, v), via: i.via, title: i.title })).filter((i) => i.receipt?.buyer === f), M = b(ie.filter((i) => i.receipt.listing === s).map((i) => i.receipt), { buyer: f, listing: s, now: j() });
    if (M) {
      const i = ie.find((m) => m.receipt.event.id === M.event.id);
      if (ee(M.event, i?.via ?? "", i?.title ?? "")) return;
    }
    const Q = await z, we = typeof document < "u" && Ve(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((i) => i.trim()).filter(Boolean).slice(0, 3) : [], p = await n.pay.listing(s, [...we, ...Q.flatMap((i) => i?.relays ?? [])]), A = l(p.event, s, v);
    if (!A) return y(a, p.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : p.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (A.shared) return y(a, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (E(A)) return y(a, `This is listed at ${ue(A.priceSats)}, under the ${ue(D)} that is the least anything in a world is sold for. Nothing was spent.`);
    const pe = x.findIndex(({ service: i }) => i.pubkey === A.service.pubkey), de = Q[pe];
    if (!de) return y(a, `${Te(A.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (de.sandbox) return y(a, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const _ = x[pe].client, ge = (await _.receipts().catch(() => [])).find((i) => i.status === "active" && g(i.receipt, { buyer: f, listing: A.coordinate, now: j() }));
    if (ge && (await n.pay.keep([{ event: ge.receipt.event, title: A.title, via: "" }]).catch(() => null), ee(ge.receipt.event, "", A.title)))
      return;
    const ye = await W(n);
    let K = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((i) => i.listing === A.coordinate && i.service === A.service.endpoint) ?? null, X = null;
    try {
      X = K ? await _.resume(A, K.order) : null, K && !X && (await n.pay.dropOrder(K.order).catch(() => null), K = null);
    } catch (i) {
      if (i?.code !== "withdrawn") throw i;
      return K && await n.pay.dropOrder(K.order).catch(() => null), y(a, `${K?.title || A.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Te(A.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const c = K?.key ?? I();
    try {
      X ??= await _.quote(A, c, "");
    } catch (i) {
      if (J) return y(a, "This isn't for sale just now. Nothing was spent.");
      throw i;
    }
    if ($(X, A, { client: "", fee: de.fee }), ye.state().mints.length === 0) return y(a, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const t = X.legs.filter((i) => i.status !== "settled"), e = /* @__PURE__ */ new Map();
    let r = 0;
    for (const i of t) {
      const m = await ye.quote(i.invoice);
      if (m.amount !== i.sats) return y(a, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      e.set(i.hash, m), r += m.feeReserve;
    }
    const N = t.reduce((i, m) => i + m.sats, 0);
    if (ye.balance() < N + r) return y(a, `This needs up to ${ue(N + r)}, and you hold ${ue(ye.balance())}. Add sats, then ask again.`);
    const S = await n.pay.profile(A.seller).catch(() => ({ name: "" })), q = { what: "buy", id: a, listing: A, plan: X, client: _, key: c, quotes: e, ...J ? { held: !0 } : {} };
    return d.say({
      t: "confirm",
      id: a,
      confirm: O.issue(q),
      what: "buy",
      title: A.title,
      seller: S.name,
      sellerKey: A.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: N,
      total: X.totalSats,
      fee: r,
      service: Te(A.service.endpoint),
      mint: Te([...e.values()][0]?.mint ?? ""),
      lasts: A.termSeconds ?? 0,
      lines: X.legs.map((i) => ({ role: i.role, sats: i.sats, paid: i.status === "settled", ...i.label ? { label: i.label } : {} }))
    });
  }, ne = async (n, a, s) => {
    if (s.held) return y(a);
    const { completePurchase: f } = await import("./bitlogin-shared-C6pUHeXm.js"), { listing: v, plan: b, client: l } = s, w = d.site(), g = await W(n);
    try {
      await n.pay.keepOrder({ listing: v.coordinate, order: b.order, key: s.key, service: v.service.endpoint, title: v.title, via: w, client: "" });
    } catch {
      return y(a, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let E = 0;
    try {
      const D = await f({
        client: l,
        listing: v,
        plan: b,
        pay: async (T) => {
          const $ = s.quotes.get(T.hash) ?? await g.quote(T.invoice);
          if ($.amount !== T.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const I = await g.pay($);
          return E += I.paid + I.fee, I;
        }
      });
      return await n.pay.keep([{ event: D.receipt.event, title: v.title, via: w }]).catch(() => null), await n.pay.dropOrder(b.order).catch(() => null), oe(n, E), d.tookReceipt?.(D.receipt.event, v.coordinate) ? d.say({ t: "bought", id: a, receipt: D.receipt.event, ...D.delivery ? { delivery: D.delivery } : {} }) : y(a, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (D) {
      oe(n, E);
      const T = D;
      return T?.name === "PartPaidError" && T.cause_?.code === "withdrawn" ? y(a, `${ue(T.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : T?.name === "PartPaidError" ? y(a, `${ue(T.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : T?.code === "receipt" || T?.code === "delivery" ? y(a, `${T.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (b.legs.every(($) => $.status !== "settled") && await n.pay.dropOrder(b.order).catch(() => null), y(a, String(T?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, ve = async (n, a, s) => {
    let f = s;
    if (f.kind === 5) {
      const l = vt(f.tags);
      if (!l) return y(a, ke);
      const w = await n.vrDelete(l, f.content, !0), g = We(f);
      return d.say({ t: "confirm", id: a, confirm: O.issue({ what: "delete", id: a, ids: l, reason: f.content }), what: "sign", title: g.title, warning: g.warning, words: w.lines });
    }
    let v;
    if (f.kind === 0) {
      const l = await Promise.race([n.profileContent(), new Promise((g) => setTimeout(() => g(null), 5e3))]).catch(() => null);
      if (!l?.answered) return y(a, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${ke[0].toLowerCase()}${ke.slice(1)}`);
      v = l.content ?? "{}";
      const w = bt(f.content, v);
      if (w === null) return y(a, ke);
      f = { ...f, content: w };
    }
    await n.vrProposeCheck(f);
    const b = We(f, v);
    return d.say({ t: "confirm", id: a, confirm: O.issue({ what: "sign", id: a, event: f }), what: "sign", title: b.title, warning: b.warning, words: b.lines });
  }, H = async (n, a) => {
    const s = d.pubkey?.() ?? null, f = d.site(), v = (Q) => y(a.id, Q);
    if (!s || !Y()) return y(a.id);
    P(!0);
    const { world: b, change: l, key: w } = a, g = a.list ?? null, E = ze(l);
    let D = null;
    try {
      const Q = await fetch(`${f}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      D = Q.ok ? await Q.json() : null;
    } catch {
      D = null;
    }
    const T = Je(D, f, b);
    if (!T) return v("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!T.keepers.includes(s)) return v("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (w === s) return v("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const $ = g ? Ke(g, { root: [s] }) : null;
    if (g && (!$?.ok || $.subject !== b || $.scope !== E)) return v("The list this world handed over isn't your list for it. Nothing was changed.");
    const [I, fe] = await Promise.all([n.guests.find(b, E).catch(() => ({ event: null, answered: !1 })), n.pay.profile(w).catch(() => ({ name: "" }))]), U = g;
    if (I.event && (!U || I.event.id !== U.id) && (!U || I.event.created_at >= (U.created_at ?? 0))) return v("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const x = Ye($?.ok ? $.entries : [], l, w);
    if (!x) return v("That changes nothing: they are already as asked. Nothing was changed.");
    const z = fe.name || "an account with no name", j = T.d, J = E === "user-allow" ? "guest" : "block", ee = !g, ie = [
      `${z} (${w.slice(0, 8)}…${w.slice(-4)})`,
      `Your ${J} list for ${j} will name ${x.length} ${x.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...ee ? [`No ${J} list for ${j} was found${I.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${z}.`] : []
    ], M = { what: "list", id: a.id, world: b, scope: E, after: x, ...U?.created_at !== void 0 ? { replaces: U.created_at } : {}, ask: { world: b, change: l, key: w, list: g } };
    return d.say({
      t: "confirm",
      id: a.id,
      confirm: O.issue(M),
      what: "list",
      title: { allow: `Let ${z} into ${j}?`, unallow: `Take ${z} off the list for ${j}?`, block: `Block ${z} from ${j}?`, unblock: `Unblock ${z} in ${j}?` }[l],
      words: ie,
      ...ee ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      V = null, u = null, o.clear(), B = null, P(!1);
    },
    async handle(n) {
      const a = d.signer();
      if (!a) return y(n.id);
      try {
        if (n.t === "walletState") return d.say({ ...Z(await W(a)), id: n.id });
        if (n.t === "walletReceive") {
          const l = await W(a), w = n.mint ?? l.state().mints[0];
          if (!w || !l.state().mints.includes(w)) return y(n.id, "Add a mint on BitLogin's own page first.");
          const g = await l.fund(w, n.sats);
          return o.set(g.quote, g), d.say({ t: "invoice", id: n.id, invoice: g.invoice, quote: g.quote, sats: g.amount });
        }
        if (n.t === "walletClaim") {
          const l = await W(a), w = o.get(n.quote);
          if (!w) return y(n.id);
          const g = await l.claim(w);
          return g && o.delete(n.quote), d.say({ ...Z(l), id: n.id, claimed: g });
        }
        if (n.t === "walletSend" || n.t === "pay") return await me(a, n.id, n.invoice);
        if (n.t === "buy") return await ce(a, n.id, n.listing);
        if (n.t === "propose") return await ve(a, n.id, n.event);
        if (n.t === "guests") return await H(a, n);
        if (n.t === "walletToken") return y(n.id);
        if (n.t === "walletTake") {
          const l = await W(a), { getTokenMetadata: w } = await import("./bitlogin-shared-BooorIKj.js"), g = w(n.token);
          if (!l.state().mints.includes(g.mint)) return y(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const E = { what: "take", id: n.id, token: n.token, sats: Number(g.amount), mint: g.mint };
          return d.say({ t: "confirm", id: n.id, confirm: O.issue(E), what: "take", sats: E.sats, mint: E.mint });
        }
        if (n.t === "filesList") return d.say({ t: "files", id: n.id, files: await le(a) });
        if (n.t === "file-pick") {
          const l = await le(a);
          return d.say({ t: "confirm", id: n.id, confirm: O.issue({ what: "pick", id: n.id, files: l.map((w) => w.id) }), what: "pick", files: l });
        }
        if (n.t === "fileOpen") {
          const w = await (await k(a)).get(n.file);
          return d.say({ t: "file", id: n.id, name: w.name, type: w.type, bytes: w.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await C(a, n);
        const s = O.answer(n.confirm, n.yes);
        if (!s) return y(n.id, "Nothing was done.");
        if (s.what === "pay") {
          const l = await (await W(a)).pay(s.quoted);
          return oe(a, l.paid + l.fee), d.say({ t: "paid", id: n.id, ...l.preimage ? { preimage: l.preimage } : {} });
        }
        if (s.what === "buy") return await ne(a, n.id, s);
        if (s.what === "delete") {
          const l = d.pubkey?.() ?? null, g = (await a.vrDelete(s.ids, s.reason)).event, E = g ? g.tags.filter((D) => D[0] === "e").map((D) => D[1]) : [];
          return !g || !Ae(g) || g.pubkey !== l || g.kind !== 5 || JSON.stringify(E) !== JSON.stringify(s.ids) || g.tags.some((D) => D[0] === "a") ? y(n.id, "Nothing was done.") : d.say({ t: "signed", id: n.id, event: g });
        }
        if (s.what === "sign") {
          const l = d.pubkey?.() ?? null, w = await a.signEvent({ kind: s.event.kind, content: s.event.content, tags: s.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Ae(w) && w.pubkey === l && w.kind === s.event.kind && w.content === s.event.content && JSON.stringify(w.tags) === JSON.stringify(s.event.tags) && Math.abs(w.created_at - Date.now() / 1e3) < 600 ? d.say({ t: "signed", id: n.id, event: w }) : y(n.id, "Nothing was done.");
        }
        if (s.what === "list") {
          const l = d.pubkey?.() ?? null, w = await a.guests.sign(s.world, s.scope, s.after, s.replaces);
          return !l || !He(w, { pubkey: l, ...s.ask, now: Date.now() / 1e3 }) ? y(n.id, "Nothing was done.") : d.say({ t: "signed", id: n.id, event: w });
        }
        if (s.what === "pick") {
          if (!n.file || !s.files.includes(n.file)) return y(n.id, "Nothing was done.");
          const l = await (await k(a)).get(n.file);
          return d.say({ t: "file", id: n.id, name: l.name, type: l.type, bytes: l.bytes });
        }
        if (s.what === "take") {
          const l = await W(a);
          return await l.receive(s.token), d.say({ ...Z(l), id: n.id });
        }
        const f = await k(a), v = await f.worldFolder(d.site()), b = await f.put(v.id, { name: s.name, type: s.type, bytes: s.bytes }, { private: s.private });
        return d.say({ t: "file-saved", id: n.id, name: b.name, size: b.size, private: !!b.key });
      } catch (s) {
        return y(n.id, String(s?.message || Ne).slice(0, 200));
      }
    }
  };
}
const $t = { burst: 10, perMs: 6e4, hourly: 60 }, Bt = 5 * 6e4;
function Ht(d = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const V = location.origin;
  let u = Pe(location.ancestorOrigins?.[0] ?? ""), h = null, o = null, O = null, y = null, G = !1, Y = null, F = null, P = 0, B = !1, re = R();
  const oe = { burst: ae.passBurst, perMs: ae.perMs, hourly: ae.passHourly };
  let W = R(oe), k = null, Z = null, me = !1, C = [], le = [], ce = !1, ne = { quiet: R(se.quiet), public: R(se.public), sensitive: R(se.sensitive), read: R(se.read) };
  const ve = (c = [], t = []) => ({
    quiet: R(se.quiet),
    public: R(se.public, c),
    sensitive: R(se.sensitive, t),
    read: R(se.read)
  });
  let H = null;
  const n = { look: R(te), sign: R(te), wallet: R(te), pay: R(te), tip: R(te), buy: R(te), guests: R($t), save: R(te), pick: R(te) }, a = () => {
    if (!H) return;
    clearTimeout(H.timer);
    const { id: c } = H;
    H = null, u && window.parent.postMessage(Le({ t: "refused", id: c }), u);
  };
  let s = null, f = null;
  const v = Ve(V) ? Qe(document.documentElement.dataset.unlockService) : null, b = v ? [...$e, v] : $e;
  let l = [];
  const w = () => {
    B && o && u && h?.holdReceipts(u, l).catch(() => {
    });
  }, g = async () => {
    l = [], !(!o || !u || !h) && (l = be(await h.heldReceipts(u).catch(() => []), o, b));
  }, E = () => {
    l = [];
  }, D = (c) => o ? yt(l.map((t) => Oe(t, b)).filter((t) => !!t), { buyer: o, listing: c, now: Date.now() / 1e3 }) : null, T = async () => {
    if (h) return h;
    const c = await mt(d);
    return h ? (c.destroy(), h) : (c.onSignedOut(() => {
      h === c && (U(Bt), p(_()));
    }), c.onTakenBack(() => {
      h === c && (U(), p(_()));
    }), h = c);
  };
  let $ = null;
  const I = () => {
    const c = $;
    $ = null, c && c.watchTakenBack(!1).catch(() => {
    });
  }, fe = () => {
    if (document.visibilityState !== "visible" || !h || !o || !B || M || !u || O) return I();
    $ !== h && ($ = h, h.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? fe() : I());
  const U = (c) => {
    a(), I();
    const t = h;
    h = null, o = null, Y = null, F = null, P = 0, B = !1, k = null, l = [], O = null, y = null, G = !1, c && t ? setTimeout(() => t.destroy(), c) : t?.destroy();
  }, x = async (c = !1) => {
    const t = h;
    if (!t || !o || !B || !u) return;
    const e = await t.checkTakenBack(u, c).catch(() => "ok");
    if (!(e === "ok" || h !== t)) {
      if (e === "vr-off")
        return G = !1, he.reset(), p(_());
      U(), p(_());
    }
  };
  let z = null;
  const j = R(te), J = () => {
    a(), I();
    const c = h, t = u, e = Se(u) || void 0;
    return h = null, o = null, Y = null, F = null, P = 0, B = !1, k = null, C = [], M = !1, O = null, y = null, G = !1, E(), c ? (t ? c.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (c.destroy(), de())) : Promise.resolve();
  };
  let ee = null, ie = !1, M = !1;
  const Q = async (c = !1) => {
    if (!u) return;
    const t = await (await T()).restoreSignerGrant(u, Se(u) || void 0, c, ie);
    t && (M = t.guest === !0, O = t.deviceGrant ?? null, G = t.vr === !0, y = t.devicePubkey ?? null, o = t.pubkey, Y = t.name ?? null, F = t.profile ?? null, P = t.until, B = !M, k = t.permissions ?? null, C = k ? [] : t.more ?? [], k ? ne = ve(t.signed, t.signedSensitive) : re = R(ae, t.signed), t.check === "overdue" ? await x() : t.check === "due" && x(), W = R(oe, t.signedPass), await g(), fe());
  }, we = () => ee ??= (async () => {
    try {
      await Q();
    } catch {
    }
  })(), p = (c) => {
    u && window.parent.postMessage(Le(c), u);
  }, A = async () => {
    he.reset(), U(), M = !1, C = [], ee = null, await we();
  }, pe = typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1"), de = () => {
    u && pe?.postMessage({ site: u });
  };
  pe && (pe.onmessage = (c) => {
    !u || c.data?.site !== u || !ee || A().then(() => p(_()));
  });
  const _ = (c) => (o && Date.now() / 1e3 >= P && J(), {
    t: "state",
    ...c ? { id: c } : {},
    unlocked: !!o,
    ...o ? { pubkey: o, until: P, remembered: B } : {},
    ...o && M ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...o && (F?.name || Y) ? { name: F?.name || Y } : {},
    ...o && F?.picture ? { picture: F.picture } : {},
    ...o && F?.about ? { about: F.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...o && !M && F?.banner ? { banner: F.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...o && k ? { permissions: k } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...o && !k && C.length ? { more: C } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...k ? {} : { offers: [...ht] },
    ...o && O ? { device: !0 } : {},
    ...o && G ? { vr: Lt.filter((t) => (t !== "buy" || Be(V)) && (t !== "lists" || De)) } : {}
  }), he = Pt({
    signer: () => h,
    site: () => u,
    say: p,
    pubkey: () => o,
    services: () => b,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (c) => D(c) !== null,
    tookReceipt: (c, t) => {
      const e = Oe(c, b);
      return !o || !e || !qe(e, { buyer: o, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (l = be([e.event, ...l.filter((r) => r.id !== e.event.id)], o, b), w(), !0);
    }
  }), ge = async (c) => {
    const t = Pe(c.origin);
    if (!t || (u ||= t, t !== u)) return;
    const e = Xe(c.data);
    if (!e || e.t === "buy" && !Be(V)) return;
    if (await we(), e.t === "state") return p(_(e.id));
    if (e.t === "lock")
      return await J(), p(_(e.id));
    if (e.t === "wantFamily")
      return ce = !!e.family && e.family === Se(u) && Ze(e.family), e.guest && ce && !o && await Q(!0).catch(() => {
      }), p({ ..._(e.id), familyTaken: ce, ...e.guest ? { guestTaken: ce && M && !!o } : {} });
    if (e.t === "wantMore")
      return le = e.more, p(_(e.id));
    if (e.t === "want") {
      const i = et(u, e.permissions);
      return Z = i ? e.permissions : null, me = !i, i && !ie && (ie = !0, k || await A()), p({ ..._(e.id), taken: i });
    }
    if (e.t === "pairCancel")
      return z?.id, e.id, p(_(e.id));
    if (e.t === "pair")
      return p({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const i = (m) => p({ t: "refused", id: e.id, ...m ? { why: m } : {} });
      if (!u || !(e.t === "carrySeal" ? tt : nt).includes(u)) return i("address");
      try {
        const m = await T();
        if (e.t === "carryReady") return p({ t: "carryTo", id: e.id, to: await m.carryReady(u) });
        if (e.t === "carrySeal") return p({ t: "carrySealed", id: e.id, sealed: await m.carrySeal(u, e.to) });
        const L = await m.carryOpen(u, e.sealed);
        return p({ t: "carried", id: e.id, pubkey: L });
      } catch (m) {
        const L = m.code;
        return i(typeof L == "string" && L.startsWith("carry-") ? L.slice(6) : void 0);
      }
    }
    const r = () => p({ t: "refused", id: e.id });
    if (o && Date.now() / 1e3 >= P && J(), !h || !o) return r();
    if (O && e.t !== "pass") return p({ t: "refused", id: e.id, words: kt });
    if (e.t === "vrOff")
      return G && (G = !1, he.reset(), await h.vrOff().catch(() => {
      }), de()), p(_(e.id));
    if (Dt(e))
      return !G || k ? p({ t: "refused", id: e.id, words: Ne }) : he.handle(e);
    if (e.t === "have") {
      if (e.listings) return p({ t: "receipts", id: e.id, receipts: o ? it(l, e.listings, o, b, Date.now() / 1e3) : [] });
      const i = e.listing ? D(e.listing) : null;
      return p(i ? { t: "receipt", id: e.id, receipt: i.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const i = (Ee, _e) => p({ t: "refused", id: e.id, ...Ee ? { why: Ee } : {}, ..._e ? { words: _e } : {} });
      if (!o) return i();
      if (M) return i("guest");
      if (G && !k) return i(void 0, at.inVr);
      const m = st(e.look, e.model);
      if ("why" in m) return i(m.why);
      if (!n.look.take(Date.now())) return i("slow");
      a();
      const L = e.id;
      return H = { id: L, ask: { what: "look", event: rt(m.parts, m.model, Date.now() / 1e3) }, timer: setTimeout(() => H?.id === L && a(), Ge) }, p({ t: "asking", id: L });
    }
    if (G && !k && Mt(e) && (e.t !== "guests" || De)) {
      const i = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, m = e.t === "propose" ? Fe(e.event, u, Date.now() / 1e3) : null;
      return !o || e.t === "propose" && !m || !n[i].take(Date.now()) ? r() : he.handle(m ? { t: "propose", id: e.id, event: m } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const i = k && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? k ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((L) => L ? { what: "sign", event: L } : null)(Fe(e.event, u, Date.now() / 1e3));
      if (!i || !n[i.what].take(Date.now())) return r();
      a();
      const m = e.id;
      return H = { id: m, ask: i, timer: setTimeout(() => H?.id === m && a(), Ge) }, p({ t: "asking", id: m });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!k || e.t !== "encrypt" && !ne.read.take(Date.now())) return r();
      try {
        const i = e.t === "read" ? await h.appDecryptEvent(e.event) : e.t === "encrypt" ? await h.appEncrypt(e.peer, e.text, e.scheme) : await h.appDecrypt(e.peer, e.text, e.scheme);
        return p({ t: "text", id: e.id, text: i });
      } catch {
        return r();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (k) return r();
      try {
        if (e.t === "find") return p({ t: "found", id: e.id, d: await h.worldFind(e.slot) });
        if (e.t === "open") return p({ t: "opened", id: e.id, ...await h.worldOpen(e.event) });
        const i = await h.worldSave(e.slot, e.data);
        return i.pubkey !== o ? r() : p({ t: "signed", id: e.id, event: i });
      } catch {
        return r();
      }
    }
    if (e.t === "follow") {
      if (k || !C.includes("follows")) return r();
      try {
        const i = await h.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return i.pubkey !== o ? r() : p({ t: "signed", id: e.id, event: i });
      } catch {
        return r();
      }
    }
    if (e.t === "bagAdd") {
      if (k || !(M || C.includes("items"))) return r();
      const i = (L) => p({ t: "refused", id: e.id, why: L }), m = ot(await Et(u)).find((L) => L.item === e.item);
      if (!m) return i("item");
      try {
        const L = await h.worldBagAdd(e.item, e.bag, m.relays);
        return "why" in L ? i(L.why) : L.event.pubkey !== o ? r() : p({ t: "bagAdded", id: e.id, event: L.event, ...L.had ? { had: !0 } : {} });
      } catch {
        return r();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (k) return r();
      try {
        const i = e.t === "score" ? await h.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await h.worldAchieve(e.world, e.achievement, e.title);
        return i.pubkey !== o ? r() : p({ t: "signed", id: e.id, event: i });
      } catch {
        return r();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (k || !C.includes("messages")) return r();
      try {
        if (e.t === "unwrap") return p({ t: "message", id: e.id, message: await h.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const m = await h.worldReach(e.relays);
          return m.pubkey !== o ? r() : p({ t: "signed", id: e.id, event: m });
        }
        const i = await h.worldSeal(e.to, e.text);
        return i.message.pubkey !== o || i.seals.some((m) => m.pubkey !== o) ? r() : p({ t: "sealed", id: e.id, message: i.message, seals: i.seals });
      } catch {
        return r();
      }
    }
    if (e.t === "pass") {
      if (!lt(k) || e.session === o || !W.take(Date.now())) return r();
      try {
        const i = await h.roomPass(e.session);
        if (i.pubkey !== (O ? y : o)) return r();
        p({ t: "signed", id: e.id, event: i, ...O ? { device: O } : {} }), h.touchSignerGrant(u, re.times(), void 0, W.times()).catch(() => {
        });
      } catch {
        r();
      }
      return;
    }
    const N = Date.now(), S = k ? ct(k, e.event, u, N / 1e3) : M ? dt(e.event, u, N / 1e3) : ut(e.event, u, N / 1e3);
    if (!S) return r();
    const q = k ? ft(S.kind) : null;
    if (!(q ? ne[q] : re).take(N)) return r();
    try {
      const i = await h.signEvent(S);
      if (i.pubkey !== o) return r();
      p({ t: "signed", id: e.id, event: i }), q ? q !== "quiet" && h.touchSignerGrant(u, ne.public.times(), ne.sensitive.times()).catch(() => {
      }) : h.touchSignerGrant(u, re.times()).catch(() => {
      });
    } catch {
      r();
    }
  }, ye = async (c, t, e) => {
    if (t.app && t.app.site !== u || t.site && t.site !== u) throw new Error("for another site");
    if (t.family && t.family !== Se(u)) throw new Error("for another family");
    F = t.profile ?? null, M = !1, O = t.deviceGrant ?? null, G = t.vr === !0, y = t.devicePubkey ?? null, k = t.app?.permissions ?? null, C = k || t.family ? [] : t.more ?? [], ne = ve(), o = t.pubkey, Y = e ?? null, re = R(), W = R(oe), a(), E();
    const r = Math.floor(Date.now() / 1e3);
    P = t.remember ? C.includes("messages") ? r + ae.messagesSec : ae.openUntil : r + ae.visitSec, O && (P = Math.min(P, Number(O.tags.find((N) => N[0] === "expiration")?.[1]) || 0)), B = t.remember === !0 && await c.keepSignerGrant({ site: u, until: P, ...Y ? { name: Y } : {} }).catch(() => !1), de(), B || (P = Math.min(P, Math.floor(Date.now() / 1e3) + ae.visitSec)), w();
  }, Me = async (c) => {
    const t = wt(c.data);
    if (!t || !c.source) return;
    const e = (r) => c.source.postMessage(gt(r), V);
    if (t.t === "hello") {
      if (!u) return;
      await we();
      try {
        const r = await (await T()).beginHandoff();
        s = { nonce: t.nonce, from: c.source }, f = s, e({ t: "frame", nonce: t.nonce, world: u, recipient: r, ...M && o ? { guest: !0 } : {}, ...G && o ? { vr: !0 } : {}, ...Z ? { wants: Z } : {}, ...me ? { turnedDown: !0 } : {}, ...!Z && le.length ? { more: le } : {}, ...!Z && o && !k && C.length ? { has: C } : {}, ...ce && !le.length ? { family: !0 } : {}, ...o && H ? { ask: H.ask, pubkey: o } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!s || s.nonce !== t.nonce || s.from !== c.source || t.world !== u) return;
      const r = H;
      if (!r || !o) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(r.timer), H = null;
      let N = { t: "refused", id: r.id };
      if (r.ask.what === "wallet" && Ie(t.wallet) && (N = { t: "wallet", id: r.id, uri: Ie(t.wallet) }), r.ask.what === "pay" && t.paid?.invoice === r.ask.invoice && (N = { t: "paid", id: r.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), r.ask.what === "tip" && t.tipped?.sats === r.ask.sats && (N = { t: "paid", id: r.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), r.ask.what === "buy" && t.bought) {
        const S = Oe(t.bought.receipt, b);
        qe(S, { buyer: o, listing: r.ask.listing, now: Date.now() / 1e3 }) && (N = { t: "bought", id: r.id, receipt: S.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, l = be([S.event, ...l.filter((q) => q.id !== S.event.id)], o, b), w());
      }
      if (r.ask.what === "guests" && t.listed && He(t.listed, { pubkey: o, world: r.ask.world, change: r.ask.change, key: r.ask.key, list: r.ask.list, now: Date.now() / 1e3 }) && (N = { t: "signed", id: r.id, event: t.listed }), r.ask.what === "save" && t.saved && (N = { t: "file-saved", id: r.id, ...t.saved }), r.ask.what === "pick" && t.file && (N = { t: "file", id: r.id, ...t.file }), r.ask.what === "look" && t.event) {
        const S = t.event, q = r.ask.event;
        Ae(S) && S.pubkey === o && S.kind === q.kind && S.content === "" && JSON.stringify(S.tags) === JSON.stringify(q.tags) && pt(S) && Math.abs(S.created_at - Date.now() / 1e3) < 600 && (N = { t: "signed", id: r.id, event: S });
      }
      if (r.ask.what === "sign" && t.event) {
        const S = t.event, q = r.ask.event;
        Ae(S) && S.pubkey === o && S.kind === q.kind && S.content === q.content && JSON.stringify(S.tags) === JSON.stringify(q.tags) && Math.abs(S.created_at - Date.now() / 1e3) < 600 && (N = { t: "signed", id: r.id, event: S });
      }
      return p(N), e({ t: "done", nonce: t.nonce, ok: N.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed });
    }
    if (t.t === "held") {
      if (!f || f.nonce !== t.nonce || f.from !== c.source || t.world !== u || !o) return;
      l = be(t.receipts, o, b), w();
      return;
    }
    if (t.t === "guestSeal") {
      if (!s || s.nonce !== t.nonce || s.from !== c.source || t.world !== u) return;
      const r = M && o && j.take(Date.now()) ? await (await T()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: r });
    }
    if (t.t === "grant" && !(!s || s.nonce !== t.nonce || s.from !== c.source || t.world !== u)) {
      s = null;
      try {
        const r = await T();
        await ye(r, await r.acceptHandoff(t.sealed), t.name), e({ t: "done", nonce: t.nonce, ok: !0 });
      } catch {
        J(), e({ t: "done", nonce: t.nonce, ok: !1 });
      }
      p(_());
    }
  }, K = (c) => {
    if (c.source === window.parent) return void ge(c);
    c.origin === V && c.source !== window && Me(c);
  };
  window.addEventListener("message", K);
  const X = setInterval(() => void x(), 36e5);
  return u && (window.parent.postMessage(Le({ t: "ready" }), u), we().then(() => {
    o && p(_());
  })), {
    embedded: !0,
    stop() {
      clearInterval(X), window.removeEventListener("message", K), J();
    }
  };
}
export {
  Ht as startEmbeddedSigner
};
