import { z as Le, a6 as Je, o as je, y as Ke, a7 as ze, a8 as Qe, a9 as Xe, P as Ze, aa as et, w as Ge, ab as R, ac as se, l as tt, U as Fe, ad as Me, ae as nt, A as Ie, O as it, W as at, af as st, ag as rt, ah as ot, ai as lt, B as ct, I as qe, D as dt, aj as We, ak as ut, al as ft, am as wt, an as pt, ao as ht, ap as yt, aq as gt, ar as Ce, k as Ee, p as He, as as Re, C as mt, at as vt, a as kt, au as ee, av as re, aw as bt } from "./bitlogin-shared-B8YGawD_.js";
import { c as Ve } from "./bitlogin-shared-D7A-ge1q.js";
import { d as St, V as Oe, k as Tt, F as At } from "./bitlogin-shared-By7RenvC.js";
import { d as Ue, f as ke } from "./bitlogin-shared-DyvQZiqY.js";
import { c as Rt, r as Ot, a as Dt, V as Lt, b as _e, d as Nt } from "./bitlogin-shared-lzEZNit_.js";
import { g as Mt } from "./bitlogin-shared-D5XTqJvL.js";
const Pe = "Do this on BitLogin's own page.", Et = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), _t = (u) => Et.has(u.t), Pt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), $t = (u) => Pt.has(u.t), pe = (u) => `${u.toLocaleString("en-US")} ${u === 1 ? "sat" : "sats"}`, De = (u) => {
  try {
    return new URL(u).host;
  } catch {
    return u;
  }
};
function Bt(u) {
  const V = Ye ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return V ? Ne.readWorldFile(V, u) : Promise.resolve(null);
}
const Ne = Rt(typeof location > "u" ? "" : location.origin);
let xe = !1, Ye = null;
function Gt() {
  xe || typeof globalThis.fetch != "function" || (xe = !0, Ye = globalThis.fetch.bind(globalThis), globalThis.fetch = Ne.wrap(globalThis.fetch.bind(globalThis)), Ot(globalThis));
}
function Ft(u) {
  Gt();
  let V = null, c = null, y = [];
  const l = /* @__PURE__ */ new Map(), O = Dt(), v = (n, i = Pe) => u.say({ t: "refused", id: n, words: i }), G = () => (u.services?.() ?? []).map((n) => n.endpoint), J = () => u.lists?.() ?? _e, F = () => J() ? { site: u.site() } : {}, $ = (n) => Ne.set(n ? { vr: !0, signedIn: !!u.signer(), mints: V?.state().mints ?? [], servers: y, services: G(), ...F() } : null);
  let B = null;
  const oe = async (n) => (B && Date.now() - B.at < 6e4 || (B = { sats: await n.pay.settings().then((i) => i.limitSats).catch(() => Ze.default), at: Date.now() }), B.sats), le = (n, i) => i > 0 && setTimeout(() => void n.vrNotice(i).catch(() => {
  }), 0), q = async (n) => {
    const { createEcashWallet: i } = await import("./bitlogin-shared-Db2aHGOy.js"), s = await n.ecash.load();
    Ne.set({ vr: !0, signedIn: !0, mints: s.mints, servers: y, services: G(), ...F() });
    const w = V ?? i(n.ecash);
    return await w.open({ check: !1 }), V = w, w;
  }, b = async (n) => {
    if (c) return c;
    const { createFiles: i } = await import("./bitlogin-shared-DA074vEC.js").then((w) => w.f);
    y = await n.drive.servers().then((w) => Array.isArray(w) ? w : w?.mine ?? []).catch(() => []), $(!0);
    const s = i(n.drive, { confirmPay: async () => !1 });
    return await s.open(), c = s, s;
  }, X = (n) => {
    const i = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: i.mints.map((s) => ({ mint: s, sats: i.tokens.filter((w) => w.mint === s).reduce((w, k) => w + k.proofs.reduce((S, d) => S + d.amount, 0), 0) })) };
  }, be = async (n, i, s) => {
    const k = await (await q(n)).quote(s), S = await oe(n);
    if (je(k.amount, S)) return v(i, `That is over the ${pe(S)} a site may ask for at once. Do this on BitLogin's own page.`);
    const d = { what: "pay", id: i, quoted: k, sats: k.amount, fee: k.feeReserve };
    return u.say({ t: "confirm", id: i, confirm: O.issue(d), what: "pay", sats: k.amount, fee: k.feeReserve });
  }, W = async (n, i) => {
    await b(n);
    const s = { what: "save", id: i.id, name: i.name, type: i.type, bytes: i.bytes, private: i.private };
    return u.say({ t: "confirm", id: i.id, confirm: O.issue(s), what: "save", name: i.name, size: i.bytes.length, private: i.private });
  }, ce = async (n) => (await (await b(n)).open()).folders.flatMap((s) => (s.files ?? []).map((w) => ({ id: w.id, name: w.name, size: w.size, type: w.type, private: !!w.key, folder: s.name }))), de = async (n, i, s) => {
    const w = u.pubkey?.() ?? null, k = u.services?.() ?? [];
    if (!w || k.length === 0) return v(i);
    const [{ bestReceipt: S, readListing: d, readReceipt: f, receiptGood: g, underFloor: P, LEAST_PRICE_SATS: D }, { createUnlockClient: L, holdToListing: E, newOrderKey: I }] = await Promise.all([import("./bitlogin-shared-B8YGawD_.js").then((a) => a.d6), import("./bitlogin-shared-DS6rAttV.js")]);
    $(!0);
    const ne = u.site(), K = { pubkey: w, auth: (a) => n.pay.auth(a), open: (a, m) => n.nip44Decrypt(a, m) }, U = k.map((a) => ({ service: a, client: L(a, K) })), x = Promise.all(U.map(({ client: a }) => a.policy().catch(() => null))), Y = () => Date.now() / 1e3;
    let ie = !1;
    const j = (a, m, H) => m === ne && u.tookReceipt?.(a, s) ? (u.say({ t: "bought", id: i, receipt: a }), !0) : (u.showsElsewhere?.() ?? Lt) && u.holds?.(s) && u.tookReceipt?.(a, s) ? (u.say({ t: "bought", id: i, receipt: a }), !0) : (ie = !0, !1), ae = (await n.pay.receipts()).receipts.map((a) => ({ receipt: f(a.event, k), via: a.via, title: a.title })).filter((a) => a.receipt?.buyer === w), Z = S(ae.filter((a) => a.receipt.listing === s).map((a) => a.receipt), { buyer: w, listing: s, now: Y() });
    if (Z) {
      const a = ae.find((m) => m.receipt.event.id === Z.event.id);
      if (j(Z.event, a?.via ?? "", a?.title ?? "")) return;
    }
    const N = await x, he = typeof document < "u" && Ke(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((a) => a.trim()).filter(Boolean).slice(0, 3) : [], ye = await n.pay.listing(s, [...he, ...N.flatMap((a) => a?.relays ?? [])]), A = d(ye.event, s, k);
    if (!A) return v(i, ye.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : ye.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (A.shared) return v(i, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (P(A)) return v(i, `This is listed at ${pe(A.priceSats)}, under the ${pe(D)} that is the least anything in a world is sold for. Nothing was spent.`);
    const ue = U.findIndex(({ service: a }) => a.pubkey === A.service.pubkey), h = N[ue];
    if (!h) return v(i, `${De(A.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (h.sandbox) return v(i, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const fe = U[ue].client, we = (await fe.receipts().catch(() => [])).find((a) => a.status === "active" && g(a.receipt, { buyer: w, listing: A.coordinate, now: Y() }));
    if (we && (await n.pay.keep([{ event: we.receipt.event, title: A.title, via: "" }]).catch(() => null), j(we.receipt.event, "", A.title)))
      return;
    const _ = await q(n);
    let z = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((a) => a.listing === A.coordinate && a.service === A.service.endpoint) ?? null, Q = null;
    try {
      Q = z ? await fe.resume(A, z.order) : null, z && !Q && (await n.pay.dropOrder(z.order).catch(() => null), z = null);
    } catch (a) {
      if (a?.code !== "withdrawn") throw a;
      return z && await n.pay.dropOrder(z.order).catch(() => null), v(i, `${z?.title || A.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${De(A.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const Ae = z?.key ?? I();
    try {
      Q ??= await fe.quote(A, Ae, "");
    } catch (a) {
      if (ie) return v(i, "This isn't for sale just now. Nothing was spent.");
      throw a;
    }
    if (E(Q, A, { client: "", fee: h.fee }), _.state().mints.length === 0) return v(i, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const me = Q.legs.filter((a) => a.status !== "settled"), ve = /* @__PURE__ */ new Map();
    let o = 0;
    for (const a of me) {
      const m = await _.quote(a.invoice);
      if (m.amount !== a.sats) return v(i, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      ve.set(a.hash, m), o += m.feeReserve;
    }
    const t = me.reduce((a, m) => a + m.sats, 0);
    if (_.balance() < t + o) return v(i, `This needs up to ${pe(t + o)}, and you hold ${pe(_.balance())}. Add sats, then ask again.`);
    const e = await n.pay.profile(A.seller).catch(() => ({ name: "" })), r = { what: "buy", id: i, listing: A, plan: Q, client: fe, key: Ae, quotes: ve, ...ie ? { held: !0 } : {} };
    return u.say({
      t: "confirm",
      id: i,
      confirm: O.issue(r),
      what: "buy",
      title: A.title,
      seller: e.name,
      sellerKey: A.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: t,
      total: Q.totalSats,
      fee: o,
      service: De(A.service.endpoint),
      mint: De([...ve.values()][0]?.mint ?? ""),
      lasts: A.termSeconds ?? 0,
      lines: Q.legs.map((a) => ({ role: a.role, sats: a.sats, paid: a.status === "settled", ...a.label ? { label: a.label } : {} }))
    });
  }, te = async (n, i, s) => {
    if (s.held) return v(i);
    const { completePurchase: w } = await import("./bitlogin-shared-DS6rAttV.js"), { listing: k, plan: S, client: d } = s, f = u.site(), g = await q(n);
    try {
      await n.pay.keepOrder({ listing: k.coordinate, order: S.order, key: s.key, service: k.service.endpoint, title: k.title, via: f, client: "" });
    } catch {
      return v(i, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let P = 0;
    try {
      const D = await w({
        client: d,
        listing: k,
        plan: S,
        pay: async (L) => {
          const E = s.quotes.get(L.hash) ?? await g.quote(L.invoice);
          if (E.amount !== L.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const I = await g.pay(E);
          return P += I.paid + I.fee, I;
        }
      });
      return await n.pay.keep([{ event: D.receipt.event, title: k.title, via: f }]).catch(() => null), await n.pay.dropOrder(S.order).catch(() => null), le(n, P), u.tookReceipt?.(D.receipt.event, k.coordinate) ? u.say({ t: "bought", id: i, receipt: D.receipt.event, ...D.delivery ? { delivery: D.delivery } : {} }) : v(i, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (D) {
      le(n, P);
      const L = D;
      return L?.name === "PartPaidError" && L.cause_?.code === "withdrawn" ? v(i, `${pe(L.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : L?.name === "PartPaidError" ? v(i, `${pe(L.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : L?.code === "receipt" || L?.code === "delivery" ? v(i, `${L.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (S.legs.every((E) => E.status !== "settled") && await n.pay.dropOrder(S.order).catch(() => null), v(i, String(L?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, Se = async (n, i, s) => {
    let w = s;
    if (w.kind === 5) {
      const d = St(w.tags);
      if (!d) return v(i, Oe);
      const f = await n.vrDelete(d, w.content, !0), g = Ue(w);
      return u.say({ t: "confirm", id: i, confirm: O.issue({ what: "delete", id: i, ids: d, reason: w.content }), what: "sign", title: g.title, warning: g.warning, words: f.lines });
    }
    let k;
    if (w.kind === 0) {
      const d = await Promise.race([n.profileContent(), new Promise((g) => setTimeout(() => g(null), 5e3))]).catch(() => null);
      if (!d?.answered) return v(i, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${Oe[0].toLowerCase()}${Oe.slice(1)}`);
      k = d.content ?? "{}";
      const f = Tt(w.content, k);
      if (f === null) return v(i, Oe);
      w = { ...w, content: f };
    }
    await n.vrProposeCheck(w);
    const S = Ue(w, k);
    return u.say({ t: "confirm", id: i, confirm: O.issue({ what: "sign", id: i, event: w }), what: "sign", title: S.title, warning: S.warning, words: S.lines });
  }, C = async (n, i) => {
    const s = u.pubkey?.() ?? null, w = u.site(), k = (N) => v(i.id, N);
    if (!s || !J()) return v(i.id);
    $(!0);
    const { world: S, change: d, key: f } = i, g = i.list ?? null, P = et(d);
    let D = null;
    try {
      const N = await fetch(`${w}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      D = N.ok ? await N.json() : null;
    } catch {
      D = null;
    }
    const L = ze(D, w, S);
    if (!L) return k("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!L.keepers.includes(s)) return k("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (f === s) return k("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const E = g ? Qe(g, { root: [s] }) : null;
    if (g && (!E?.ok || E.subject !== S || E.scope !== P)) return k("The list this world handed over isn't your list for it. Nothing was changed.");
    const [I, ne] = await Promise.all([n.guests.find(S, P).catch(() => ({ event: null, answered: !1 })), n.pay.profile(f).catch(() => ({ name: "" }))]), K = g;
    if (I.event && (!K || I.event.id !== K.id) && (!K || I.event.created_at >= (K.created_at ?? 0))) return k("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const U = Xe(E?.ok ? E.entries : [], d, f);
    if (!U) return k("That changes nothing: they are already as asked. Nothing was changed.");
    const x = ne.name || "an account with no name", Y = L.d, ie = P === "user-allow" ? "guest" : "block", j = !g, ae = [
      `${x} (${f.slice(0, 8)}…${f.slice(-4)})`,
      `Your ${ie} list for ${Y} will name ${U.length} ${U.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...j ? [`No ${ie} list for ${Y} was found${I.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${x}.`] : []
    ], Z = { what: "list", id: i.id, world: S, scope: P, after: U, ...K?.created_at !== void 0 ? { replaces: K.created_at } : {}, ask: { world: S, change: d, key: f, list: g } };
    return u.say({
      t: "confirm",
      id: i.id,
      confirm: O.issue(Z),
      what: "list",
      title: { allow: `Let ${x} into ${Y}?`, unallow: `Take ${x} off the list for ${Y}?`, block: `Block ${x} from ${Y}?`, unblock: `Unblock ${x} in ${Y}?` }[d],
      words: ae,
      ...j ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      V = null, c = null, l.clear(), B = null, $(!1);
    },
    async handle(n) {
      const i = u.signer();
      if (!i) return v(n.id);
      try {
        if (n.t === "walletState") return u.say({ ...X(await q(i)), id: n.id });
        if (n.t === "walletReceive") {
          const d = await q(i), f = n.mint ?? d.state().mints[0];
          if (!f || !d.state().mints.includes(f)) return v(n.id, "Add a mint on BitLogin's own page first.");
          const g = await d.fund(f, n.sats);
          return l.set(g.quote, g), u.say({ t: "invoice", id: n.id, invoice: g.invoice, quote: g.quote, sats: g.amount });
        }
        if (n.t === "walletClaim") {
          const d = await q(i), f = l.get(n.quote);
          if (!f) return v(n.id);
          const g = await d.claim(f);
          return g && l.delete(n.quote), u.say({ ...X(d), id: n.id, claimed: g });
        }
        if (n.t === "walletSend" || n.t === "pay") return await be(i, n.id, n.invoice);
        if (n.t === "buy") return await de(i, n.id, n.listing);
        if (n.t === "propose") return await Se(i, n.id, n.event);
        if (n.t === "guests") return await C(i, n);
        if (n.t === "walletToken") return v(n.id);
        if (n.t === "walletTake") {
          const d = await q(i), { getTokenMetadata: f } = await import("./bitlogin-shared-BooorIKj.js"), g = f(n.token);
          if (!d.state().mints.includes(g.mint)) return v(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const P = { what: "take", id: n.id, token: n.token, sats: Number(g.amount), mint: g.mint };
          return u.say({ t: "confirm", id: n.id, confirm: O.issue(P), what: "take", sats: P.sats, mint: P.mint });
        }
        if (n.t === "filesList") return u.say({ t: "files", id: n.id, files: await ce(i) });
        if (n.t === "file-pick") {
          const d = await ce(i);
          return u.say({ t: "confirm", id: n.id, confirm: O.issue({ what: "pick", id: n.id, files: d.map((f) => f.id) }), what: "pick", files: d });
        }
        if (n.t === "fileOpen") {
          const f = await (await b(i)).get(n.file);
          return u.say({ t: "file", id: n.id, name: f.name, type: f.type, bytes: f.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await W(i, n);
        const s = O.answer(n.confirm, n.yes);
        if (!s) return v(n.id, "Nothing was done.");
        if (s.what === "pay") {
          const d = await (await q(i)).pay(s.quoted);
          return le(i, d.paid + d.fee), u.say({ t: "paid", id: n.id, ...d.preimage ? { preimage: d.preimage } : {} });
        }
        if (s.what === "buy") return await te(i, n.id, s);
        if (s.what === "delete") {
          const d = u.pubkey?.() ?? null, g = (await i.vrDelete(s.ids, s.reason)).event, P = g ? g.tags.filter((D) => D[0] === "e").map((D) => D[1]) : [];
          return !g || !Le(g) || g.pubkey !== d || g.kind !== 5 || JSON.stringify(P) !== JSON.stringify(s.ids) || g.tags.some((D) => D[0] === "a") ? v(n.id, "Nothing was done.") : u.say({ t: "signed", id: n.id, event: g });
        }
        if (s.what === "sign") {
          const d = u.pubkey?.() ?? null, f = await i.signEvent({ kind: s.event.kind, content: s.event.content, tags: s.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Le(f) && f.pubkey === d && f.kind === s.event.kind && f.content === s.event.content && JSON.stringify(f.tags) === JSON.stringify(s.event.tags) && Math.abs(f.created_at - Date.now() / 1e3) < 600 ? u.say({ t: "signed", id: n.id, event: f }) : v(n.id, "Nothing was done.");
        }
        if (s.what === "list") {
          const d = u.pubkey?.() ?? null, f = await i.guests.sign(s.world, s.scope, s.after, s.replaces);
          return !d || !Je(f, { pubkey: d, ...s.ask, now: Date.now() / 1e3 }) ? v(n.id, "Nothing was done.") : u.say({ t: "signed", id: n.id, event: f });
        }
        if (s.what === "pick") {
          if (!n.file || !s.files.includes(n.file)) return v(n.id, "Nothing was done.");
          const d = await (await b(i)).get(n.file);
          return u.say({ t: "file", id: n.id, name: d.name, type: d.type, bytes: d.bytes });
        }
        if (s.what === "take") {
          const d = await q(i);
          return await d.receive(s.token), u.say({ ...X(d), id: n.id });
        }
        const w = await b(i), k = await w.worldFolder(u.site()), S = await w.put(k.id, { name: s.name, type: s.type, bytes: s.bytes }, { private: s.private });
        return u.say({ t: "file-saved", id: n.id, name: S.name, size: S.size, private: !!S.key });
      } catch (s) {
        return v(n.id, String(s?.message || Pe).slice(0, 200));
      }
    }
  };
}
const It = { burst: 10, perMs: 6e4, hourly: 60 }, qt = 5 * 6e4;
function Jt(u = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const V = location.origin;
  let c = Ge(location.ancestorOrigins?.[0] ?? ""), y = null, l = null, O = null, v = null, G = !1, J = null, F = null, $ = 0, B = !1, oe = R();
  const le = { burst: se.passBurst, perMs: se.perMs, hourly: se.passHourly };
  let q = R(le), b = null, X = null, be = !1, W = [], ce = [], de = !1, te = { quiet: R(re.quiet), public: R(re.public), sensitive: R(re.sensitive), read: R(re.read) };
  const Se = (o = [], t = []) => ({
    quiet: R(re.quiet),
    public: R(re.public, o),
    sensitive: R(re.sensitive, t),
    read: R(re.read)
  });
  let C = null;
  const n = { look: R(ee), sign: R(ee), wallet: R(ee), pay: R(ee), tip: R(ee), buy: R(ee), guests: R(It), save: R(ee), pick: R(ee) }, i = () => {
    if (!C) return;
    clearTimeout(C.timer);
    const { id: o } = C;
    C = null, c && window.parent.postMessage(Me({ t: "refused", id: o }), c);
  };
  let s = null, w = null, k = null;
  const S = Ke(V) ? tt(document.documentElement.dataset.unlockService) : null, d = S ? [...Fe, S] : Fe;
  let f = [];
  const g = () => {
    B && l && c && y?.holdReceipts(c, f).catch(() => {
    });
  }, P = async () => {
    f = [], !(!l || !c || !y) && (f = Re(await y.heldReceipts(c).catch(() => []), l, d));
  }, D = () => {
    f = [];
  }, L = (o) => l ? kt(f.map((t) => Ee(t, d)).filter((t) => !!t), { buyer: l, listing: o, now: Date.now() / 1e3 }) : null, E = async () => {
    if (y) return y;
    const o = await Ve(u);
    return y ? (o.destroy(), y) : (o.onSignedOut(() => {
      y === o && (U(qt), h(_()));
    }), o.onTakenBack(() => {
      y === o && (U(), h(_()));
    }), y = o);
  };
  let I = null;
  const ne = () => {
    const o = I;
    I = null, o && o.watchTakenBack(!1).catch(() => {
    });
  }, K = () => {
    if (document.visibilityState !== "visible" || !y || !l || !B || N || !c || O) return ne();
    I !== y && (I = y, y.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? K() : ne());
  const U = (o) => {
    i(), ne();
    const t = y;
    y = null, l = null, J = null, F = null, $ = 0, B = !1, b = null, f = [], O = null, v = null, G = !1, o && t ? setTimeout(() => t.destroy(), o) : t?.destroy();
  }, x = async (o = !1) => {
    const t = y;
    if (!t || !l || !B || !c) return;
    const e = await t.checkTakenBack(c, o).catch(() => "ok");
    if (!(e === "ok" || y !== t)) {
      if (e === "vr-off")
        return G = !1, ge.reset(), h(_());
      U(), h(_());
    }
  };
  let Y = null;
  const ie = R(ee), j = () => {
    i(), ne();
    const o = y, t = c, e = ke(c) || void 0;
    return y = null, l = null, J = null, F = null, $ = 0, B = !1, b = null, W = [], N = !1, O = null, v = null, G = !1, D(), o ? (t ? o.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (o.destroy(), we())) : Promise.resolve();
  };
  let ae = null, Z = !1, N = !1, he = null;
  const ye = async (o = !1) => {
    if (!c) return;
    const t = await (await E()).restoreSignerGrant(c, ke(c) || void 0, o, Z);
    t && (N = t.guest === !0, O = t.deviceGrant ?? null, G = t.vr === !0, v = t.devicePubkey ?? null, l = t.pubkey, J = t.name ?? null, F = t.profile ?? null, $ = t.until, B = !N, b = t.permissions ?? null, W = b ? [] : t.more ?? [], b ? te = Se(t.signed, t.signedSensitive) : oe = R(se, t.signed), t.check === "overdue" ? await x() : t.check === "due" && x(), q = R(le, t.signedPass), await P(), K());
  }, A = async () => {
    if (!c) return;
    const o = await E();
    if (!await o.onOwnStorage()) return;
    const t = ke(c) || void 0;
    let e = null;
    try {
      const r = await o.liftReady(c, t);
      if (!r.to) return;
      e = await Ve({ ...u, ownStorage: !1 });
      const a = await e.liftSeal({ site: c, ...t ? { family: t } : {}, to: r.to, grant: r.grant, familyGrant: r.familyGrant, guest: r.guest });
      if (!a) return;
      const m = await o.liftOpen({ site: c, ...t ? { family: t } : {}, sealed: a });
      await e.liftDone({ site: c, ...t ? { family: t } : {}, kept: m.kept, guest: m.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, ue = () => ae ??= (async () => {
    try {
      await A().catch(() => {
      }), await ye(), he = l ? null : await (await E()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), h = (o) => {
    c && window.parent.postMessage(Me(o), c);
  }, fe = async () => {
    ge.reset(), U(), N = !1, W = [], ae = null, await ue();
  };
  let Te = null;
  const we = () => {
    c && Te?.postMessage({ site: c });
  };
  Mt().catch(() => null).then((o) => {
    const t = o?.BroadcastChannel ? o.BroadcastChannel("bitlogin-signer:v1") : typeof BroadcastChannel > "u" ? null : new BroadcastChannel("bitlogin-signer:v1");
    t && (Te = t, Te.onmessage = (e) => {
      !c || e.data?.site !== c || !ae || fe().then(() => h(_()));
    });
  });
  const _ = (o) => (l && Date.now() / 1e3 >= $ && j(), {
    t: "state",
    ...o ? { id: o } : {},
    unlocked: !!l,
    ...l ? { pubkey: l, until: $, remembered: B } : {},
    ...l && N ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...l && (F?.name || J) ? { name: F?.name || J } : {},
    ...l && F?.picture ? { picture: F.picture } : {},
    ...l && F?.about ? { about: F.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...l && !N && F?.banner ? { banner: F.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...l && b ? { permissions: b } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...l && !b && W.length ? { more: W } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...b ? {} : { offers: [...vt] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!l && he ? { known: he } : {},
    ...l && O ? { device: !0 } : {},
    ...l && G ? { vr: Nt.filter((t) => (t !== "buy" || Ie(V)) && (t !== "lists" || _e)) } : {}
  }), ge = Ft({
    signer: () => y,
    site: () => c,
    say: h,
    pubkey: () => l,
    services: () => d,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (o) => L(o) !== null,
    tookReceipt: (o, t) => {
      const e = Ee(o, d);
      return !l || !e || !He(e, { buyer: l, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (f = Re([e.event, ...f.filter((r) => r.id !== e.event.id)], l, d), g(), !0);
    }
  }), z = async (o) => {
    const t = Ge(o.origin);
    if (!t || (c ||= t, t !== c)) return;
    const e = nt(o.data);
    if (!e || e.t === "buy" && !Ie(V)) return;
    if (await ue(), e.t === "state") return h(_(e.id));
    if (e.t === "lock")
      return await j(), h(_(e.id));
    if (e.t === "wantFamily")
      return de = !!e.family && e.family === ke(c) && it(e.family), e.guest && de && !l && !he && await ye(!0).catch(() => {
      }), h({ ..._(e.id), familyTaken: de, ...e.guest ? { guestTaken: de && N && !!l } : {} });
    if (e.t === "wantMore")
      return ce = e.more, h(_(e.id));
    if (e.t === "want") {
      const p = at(c, e.permissions);
      return X = p ? e.permissions : null, be = !p, p && !Z && (Z = !0, b || await fe()), h({ ..._(e.id), taken: p });
    }
    if (e.t === "pairCancel")
      return Y?.id, e.id, h(_(e.id));
    if (e.t === "pair")
      return h({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const p = (T) => h({ t: "refused", id: e.id, ...T ? { why: T } : {} });
      if (!c || !(e.t === "carrySeal" ? st : rt).includes(c)) return p("address");
      try {
        const T = await E();
        if (e.t === "carryReady") return h({ t: "carryTo", id: e.id, to: await T.carryReady(c) });
        if (e.t === "carrySeal") return h({ t: "carrySealed", id: e.id, sealed: await T.carrySeal(c, e.to) });
        const M = await T.carryOpen(c, e.sealed);
        return h({ t: "carried", id: e.id, pubkey: M });
      } catch (T) {
        const M = T.code;
        return p(typeof M == "string" && M.startsWith("carry-") ? M.slice(6) : void 0);
      }
    }
    const r = () => h({ t: "refused", id: e.id });
    if (l && Date.now() / 1e3 >= $ && j(), !y || !l) return r();
    if (O && e.t !== "pass") return h({ t: "refused", id: e.id, words: At });
    if (e.t === "vrOff")
      return G && (G = !1, ge.reset(), await y.vrOff().catch(() => {
      }), we()), h(_(e.id));
    if (_t(e))
      return !G || b ? h({ t: "refused", id: e.id, words: Pe }) : ge.handle(e);
    if (e.t === "have") {
      if (e.listings) return h({ t: "receipts", id: e.id, receipts: l ? ot(f, e.listings, l, d, Date.now() / 1e3) : [] });
      const p = e.listing ? L(e.listing) : null;
      return h(p ? { t: "receipt", id: e.id, receipt: p.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const p = ($e, Be) => h({ t: "refused", id: e.id, ...$e ? { why: $e } : {}, ...Be ? { words: Be } : {} });
      if (!l) return p();
      if (N) return p("guest");
      if (G && !b) return p(void 0, lt.inVr);
      const T = ct(e.look, e.model);
      if ("why" in T) return p(T.why);
      if (!n.look.take(Date.now())) return p("slow");
      i();
      const M = e.id;
      return C = { id: M, ask: { what: "look", event: dt(T.parts, T.model, Date.now() / 1e3) }, timer: setTimeout(() => C?.id === M && i(), qe) }, h({ t: "asking", id: M });
    }
    if (G && !b && $t(e) && (e.t !== "guests" || _e)) {
      const p = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, T = e.t === "propose" ? We(e.event, c, Date.now() / 1e3) : null;
      return !l || e.t === "propose" && !T || !n[p].take(Date.now()) ? r() : ge.handle(T ? { t: "propose", id: e.id, event: T } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const p = b && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? b ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((M) => M ? { what: "sign", event: M } : null)(We(e.event, c, Date.now() / 1e3));
      if (!p || !n[p.what].take(Date.now())) return r();
      i();
      const T = e.id;
      return C = { id: T, ask: p, timer: setTimeout(() => C?.id === T && i(), qe) }, h({ t: "asking", id: T });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!b || e.t !== "encrypt" && !te.read.take(Date.now())) return r();
      try {
        const p = e.t === "read" ? await y.appDecryptEvent(e.event) : e.t === "encrypt" ? await y.appEncrypt(e.peer, e.text, e.scheme) : await y.appDecrypt(e.peer, e.text, e.scheme);
        return h({ t: "text", id: e.id, text: p });
      } catch {
        return r();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (b) return r();
      try {
        if (e.t === "find") return h({ t: "found", id: e.id, d: await y.worldFind(e.slot) });
        if (e.t === "open") return h({ t: "opened", id: e.id, ...await y.worldOpen(e.event) });
        const p = await y.worldSave(e.slot, e.data);
        return p.pubkey !== l ? r() : h({ t: "signed", id: e.id, event: p });
      } catch {
        return r();
      }
    }
    if (e.t === "follow") {
      if (b || !W.includes("follows")) return r();
      try {
        const p = await y.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return p.pubkey !== l ? r() : h({ t: "signed", id: e.id, event: p });
      } catch {
        return r();
      }
    }
    if (e.t === "bagAdd") {
      if (b || !(N || W.includes("items"))) return r();
      const p = (M) => h({ t: "refused", id: e.id, why: M }), T = ut(await Bt(c)).find((M) => M.item === e.item);
      if (!T) return p("item");
      try {
        const M = await y.worldBagAdd(e.item, e.bag, T.relays);
        return "why" in M ? p(M.why) : M.event.pubkey !== l ? r() : h({ t: "bagAdded", id: e.id, event: M.event, ...M.had ? { had: !0 } : {} });
      } catch {
        return r();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (b) return r();
      try {
        const p = e.t === "score" ? await y.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await y.worldAchieve(e.world, e.achievement, e.title);
        return p.pubkey !== l ? r() : h({ t: "signed", id: e.id, event: p });
      } catch {
        return r();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach") {
      if (b || !W.includes("messages")) return r();
      try {
        if (e.t === "unwrap") return h({ t: "message", id: e.id, message: await y.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const T = await y.worldReach(e.relays);
          return T.pubkey !== l ? r() : h({ t: "signed", id: e.id, event: T });
        }
        const p = await y.worldSeal(e.to, e.text);
        return p.message.pubkey !== l || p.seals.some((T) => T.pubkey !== l) ? r() : h({ t: "sealed", id: e.id, message: p.message, seals: p.seals });
      } catch {
        return r();
      }
    }
    if (e.t === "pass") {
      if (!ft(b) || e.session === l || !q.take(Date.now())) return r();
      try {
        const p = await y.roomPass(e.session);
        if (p.pubkey !== (O ? v : l)) return r();
        h({ t: "signed", id: e.id, event: p, ...O ? { device: O } : {} }), y.touchSignerGrant(c, oe.times(), void 0, q.times()).catch(() => {
        });
      } catch {
        r();
      }
      return;
    }
    const a = Date.now(), m = b ? wt(b, e.event, c, a / 1e3) : N ? pt(e.event, c, a / 1e3) : ht(e.event, c, a / 1e3);
    if (!m) return r();
    const H = b ? yt(m.kind) : null;
    if (!(H ? te[H] : oe).take(a)) return r();
    try {
      const p = await y.signEvent(m);
      if (p.pubkey !== l) return r();
      h({ t: "signed", id: e.id, event: p }), H ? H !== "quiet" && y.touchSignerGrant(c, te.public.times(), te.sensitive.times()).catch(() => {
      }) : y.touchSignerGrant(c, oe.times()).catch(() => {
      });
    } catch {
      r();
    }
  }, Q = async (o, t, e) => {
    if (t.app && t.app.site !== c || t.site && t.site !== c) throw new Error("for another site");
    if (t.family && t.family !== ke(c)) throw new Error("for another family");
    F = t.profile ?? null, N = !1, O = t.deviceGrant ?? null, G = t.vr === !0, v = t.devicePubkey ?? null, b = t.app?.permissions ?? null, W = b || t.family ? [] : t.more ?? [], te = Se(), l = t.pubkey, J = e ?? null, oe = R(), q = R(le), i(), D();
    const r = Math.floor(Date.now() / 1e3);
    $ = t.remember ? W.includes("messages") ? r + se.messagesSec : se.openUntil : r + se.visitSec, O && ($ = Math.min($, Number(O.tags.find((a) => a[0] === "expiration")?.[1]) || 0)), B = t.remember === !0 && await o.keepSignerGrant({ site: c, until: $, ...J ? { name: J } : {} }).catch(() => !1), we(), B || ($ = Math.min($, Math.floor(Date.now() / 1e3) + se.visitSec)), g();
  }, Ae = async (o) => {
    const t = gt(o.data);
    if (!t || !o.source) return;
    const e = (r) => o.source.postMessage(bt(r), V);
    if (t.t === "hello") {
      if (!c) return;
      await ue();
      try {
        if (!w || w.nonce !== t.nonce || w.from !== o.source) {
          const a = E().then((m) => m.beginHandoff());
          w = { nonce: t.nonce, from: o.source, recipient: a }, a.catch(() => {
            w?.recipient === a && (w = null);
          });
        }
        const r = await w.recipient;
        s = { nonce: t.nonce, from: o.source }, k = s, e({ t: "frame", nonce: t.nonce, world: c, recipient: r, ...N && l ? { guest: !0 } : {}, ...G && l ? { vr: !0 } : {}, ...X ? { wants: X } : {}, ...be ? { turnedDown: !0 } : {}, ...!X && ce.length ? { more: ce } : {}, ...!X && l && !b && W.length ? { has: W } : {}, ...de && !ce.length ? { family: !0 } : {}, ...l && C ? { ask: C.ask, pubkey: l } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!s || s.nonce !== t.nonce || s.from !== o.source || t.world !== c) return;
      const r = C;
      if (!r || !l) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(r.timer), C = null;
      let a = { t: "refused", id: r.id };
      if (r.ask.what === "wallet" && Ce(t.wallet) && (a = { t: "wallet", id: r.id, uri: Ce(t.wallet) }), r.ask.what === "pay" && t.paid?.invoice === r.ask.invoice && (a = { t: "paid", id: r.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), r.ask.what === "tip" && t.tipped?.sats === r.ask.sats && (a = { t: "paid", id: r.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), r.ask.what === "buy" && t.bought) {
        const m = Ee(t.bought.receipt, d);
        He(m, { buyer: l, listing: r.ask.listing, now: Date.now() / 1e3 }) && (a = { t: "bought", id: r.id, receipt: m.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, f = Re([m.event, ...f.filter((H) => H.id !== m.event.id)], l, d), g());
      }
      if (r.ask.what === "guests" && t.listed && Je(t.listed, { pubkey: l, world: r.ask.world, change: r.ask.change, key: r.ask.key, list: r.ask.list, now: Date.now() / 1e3 }) && (a = { t: "signed", id: r.id, event: t.listed }), r.ask.what === "save" && t.saved && (a = { t: "file-saved", id: r.id, ...t.saved }), r.ask.what === "pick" && t.file && (a = { t: "file", id: r.id, ...t.file }), r.ask.what === "look" && t.event) {
        const m = t.event, H = r.ask.event;
        Le(m) && m.pubkey === l && m.kind === H.kind && m.content === "" && JSON.stringify(m.tags) === JSON.stringify(H.tags) && mt(m) && Math.abs(m.created_at - Date.now() / 1e3) < 600 && (a = { t: "signed", id: r.id, event: m });
      }
      if (r.ask.what === "sign" && t.event) {
        const m = t.event, H = r.ask.event;
        Le(m) && m.pubkey === l && m.kind === H.kind && m.content === H.content && JSON.stringify(m.tags) === JSON.stringify(H.tags) && Math.abs(m.created_at - Date.now() / 1e3) < 600 && (a = { t: "signed", id: r.id, event: m });
      }
      return h(a), e({ t: "done", nonce: t.nonce, ok: a.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed });
    }
    if (t.t === "held") {
      if (!k || k.nonce !== t.nonce || k.from !== o.source || t.world !== c || !l) return;
      f = Re(t.receipts, l, d), g();
      return;
    }
    if (t.t === "guestSeal") {
      if (!s || s.nonce !== t.nonce || s.from !== o.source || t.world !== c) return;
      const r = N && l && ie.take(Date.now()) ? await (await E()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: r });
    }
    if (t.t === "grant" && !(!s || s.nonce !== t.nonce || s.from !== o.source || t.world !== c)) {
      s = null;
      try {
        const r = await E();
        await Q(r, await r.acceptHandoff(t.sealed), t.name), e({ t: "done", nonce: t.nonce, ok: !0 });
      } catch {
        j(), e({ t: "done", nonce: t.nonce, ok: !1 });
      }
      h(_());
    }
  }, me = (o) => {
    if (o.source === window.parent) return void z(o);
    o.origin === V && o.source !== window && Ae(o);
  };
  window.addEventListener("message", me);
  const ve = setInterval(() => void x(), 36e5);
  return c && (window.parent.postMessage(Me({ t: "ready" }), c), ue().then(() => {
    l && h(_());
  })), {
    embedded: !0,
    stop() {
      clearInterval(ve), window.removeEventListener("message", me), j();
    }
  };
}
export {
  Jt as startEmbeddedSigner
};
