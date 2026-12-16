import { z as Me, a5 as it, o as ut, y as at, a6 as ft, a7 as wt, a8 as pt, P as ht, a9 as mt, w as Je, aa as D, ab as fe, l as yt, U as Ye, ac as Ce, ad as gt, A as je, Q as vt, ae as ze, af as kt, ag as bt, ah as St, ai as At, aj as Tt, ak as Ot, al as Nt, B as Dt, I as Re, D as Rt, am as qe, an as _t, ao as Lt, ap as Et, aq as Pt, ar as Mt, as as It, at as $t, au as Qe, k as He, p as Xe, av as Be, C as Gt, aw as Bt, ax as Vt, ay as Ft, az as Y, a as Wt, aA as we, aB as Ct, M as qt } from "./bitlogin-shared-BnB8zwHL.js";
import { c as Ze } from "./bitlogin-shared-B7IoGzrq.js";
import { d as Ht, V as Ve, k as Ut, S as et, F as xt } from "./bitlogin-shared-zHUiA2Op.js";
import { d as tt, f as ge } from "./bitlogin-shared-DbQULmqq.js";
import { c as Kt, r as Jt, a as st, V as Yt, b as Ue, d as jt } from "./bitlogin-shared-CMztWiYS.js";
import { g as zt } from "./bitlogin-shared-B4PX-w19.js";
const xe = "Do this on BitLogin's own page.", Qt = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), Xt = (p) => Qt.has(p.t), Zt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), en = (p) => Zt.has(p.t), ve = (p) => `${p.toLocaleString("en-US")} ${p === 1 ? "sat" : "sats"}`, Fe = (p) => {
  try {
    return new URL(p).host;
  } catch {
    return p;
  }
};
function tn(p) {
  const E = rt ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return E ? We.readWorldFile(E, p) : Promise.resolve(null);
}
const We = Kt(typeof location > "u" ? "" : location.origin);
let nt = !1, rt = null;
function nn() {
  nt || typeof globalThis.fetch != "function" || (nt = !0, rt = globalThis.fetch.bind(globalThis), globalThis.fetch = We.wrap(globalThis.fetch.bind(globalThis)), Jt(globalThis));
}
function an(p) {
  nn();
  let E = null, o = null, h = [];
  const s = /* @__PURE__ */ new Map(), _ = st(), k = (n, a = xe) => p.say({ t: "refused", id: n, words: a }), C = () => (p.services?.() ?? []).map((n) => n.endpoint), j = () => p.lists?.() ?? Ue, G = () => j() ? { site: p.site() } : {}, V = (n) => We.set(n ? { vr: !0, signedIn: !!p.signer(), mints: E?.state().mints ?? [], servers: h, services: C(), ...G() } : null);
  let F = null;
  const X = async (n) => (F && Date.now() - F.at < 6e4 || (F = { sats: await n.pay.settings().then((a) => a.limitSats).catch(() => ht.default), at: Date.now() }), F.sats), ae = (n, a) => a > 0 && setTimeout(() => void n.vrNotice(a).catch(() => {
  }), 0), H = async (n) => {
    const { createEcashWallet: a } = await import("./bitlogin-shared-CVRwcJjU.js"), c = await n.ecash.load();
    We.set({ vr: !0, signedIn: !0, mints: c.mints, servers: h, services: C(), ...G() });
    const y = E ?? a(n.ecash);
    return await y.open({ check: !1 }), E = y, y;
  }, se = async (n) => {
    if (o) return o;
    const { createFiles: a } = await import("./bitlogin-shared-DA074vEC.js").then((y) => y.f);
    h = await n.drive.servers().then((y) => Array.isArray(y) ? y : y?.mine ?? []).catch(() => []), V(!0);
    const c = a(n.drive, { confirmPay: async () => !1 });
    return await c.open(), o = c, c;
  }, de = (n) => {
    const a = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: a.mints.map((c) => ({ mint: c, sats: a.tokens.filter((y) => y.mint === c).reduce((y, b) => y + b.proofs.reduce((O, l) => O + l.amount, 0), 0) })) };
  }, S = async (n, a, c) => {
    const b = await (await H(n)).quote(c), O = await X(n);
    if (ut(b.amount, O)) return k(a, `That is over the ${ve(O)} a site may ask for at once. Do this on BitLogin's own page.`);
    const l = { what: "pay", id: a, quoted: b, sats: b.amount, fee: b.feeReserve };
    return p.say({ t: "confirm", id: a, confirm: _.issue(l), what: "pay", sats: b.amount, fee: b.feeReserve });
  }, Z = async (n, a) => {
    await se(n);
    const c = { what: "save", id: a.id, name: a.name, type: a.type, bytes: a.bytes, private: a.private };
    return p.say({ t: "confirm", id: a.id, confirm: _.issue(c), what: "save", name: a.name, size: a.bytes.length, private: a.private });
  }, ke = async (n) => (await (await se(n)).open()).folders.flatMap((c) => (c.files ?? []).map((y) => ({ id: y.id, name: y.name, size: y.size, type: y.type, private: !!y.key, folder: c.name }))), Ie = async (n, a, c) => {
    const y = p.pubkey?.() ?? null, b = p.services?.() ?? [];
    if (!y || b.length === 0) return k(a);
    const [{ bestReceipt: O, readListing: l, readReceipt: v, receiptGood: g, underFloor: N, LEAST_PRICE_SATS: P }, { createUnlockClient: L, holdToListing: U, newOrderKey: x }] = await Promise.all([import("./bitlogin-shared-BnB8zwHL.js").then((w) => w.de), import("./bitlogin-shared-lrsA8V3V.js")]);
    V(!0);
    const be = p.site(), B = { pubkey: y, auth: (w) => n.pay.auth(w), open: (w, T) => n.nip44Decrypt(w, T) }, M = b.map((w) => ({ service: w, client: L(w, B) })), J = Promise.all(M.map(({ client: w }) => w.policy().catch(() => null))), ee = () => Date.now() / 1e3;
    let oe = !1;
    const ue = (w, T, Ne) => T === be && p.tookReceipt?.(w, c) ? (p.say({ t: "bought", id: a, receipt: w }), !0) : (p.showsElsewhere?.() ?? Yt) && p.holds?.(c) && p.tookReceipt?.(w, c) ? (p.say({ t: "bought", id: a, receipt: w }), !0) : (oe = !0, !1), z = (await n.pay.receipts()).receipts.map((w) => ({ receipt: v(w.event, b), via: w.via, title: w.title })).filter((w) => w.receipt?.buyer === y), ne = O(z.filter((w) => w.receipt.listing === c).map((w) => w.receipt), { buyer: y, listing: c, now: ee() });
    if (ne) {
      const w = z.find((T) => T.receipt.event.id === ne.event.id);
      if (ue(ne.event, w?.via ?? "", w?.title ?? "")) return;
    }
    const Q = await J, $e = typeof document < "u" && at(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((w) => w.trim()).filter(Boolean).slice(0, 3) : [], Se = await n.pay.listing(c, [...$e, ...Q.flatMap((w) => w?.relays ?? [])]), R = l(Se.event, c, b);
    if (!R) return k(a, Se.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : Se.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (R.shared) return k(a, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (N(R)) return k(a, `This is listed at ${ve(R.priceSats)}, under the ${ve(P)} that is the least anything in a world is sold for. Nothing was spent.`);
    const Ae = M.findIndex(({ service: w }) => w.pubkey === R.service.pubkey), Le = Q[Ae];
    if (!Le) return k(a, `${Fe(R.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (Le.sandbox) return k(a, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const Te = M[Ae].client, pe = (await Te.receipts().catch(() => [])).find((w) => w.status === "active" && g(w.receipt, { buyer: y, listing: R.coordinate, now: ee() }));
    if (pe && (await n.pay.keep([{ event: pe.receipt.event, title: R.title, via: "" }]).catch(() => null), ue(pe.receipt.event, "", R.title)))
      return;
    const ie = await H(n);
    let K = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((w) => w.listing === R.coordinate && w.service === R.service.endpoint) ?? null, te = null;
    try {
      te = K ? await Te.resume(R, K.order) : null, K && !te && (await n.pay.dropOrder(K.order).catch(() => null), K = null);
    } catch (w) {
      if (w?.code !== "withdrawn") throw w;
      return K && await n.pay.dropOrder(K.order).catch(() => null), k(a, `${K?.title || R.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Fe(R.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const Ge = K?.key ?? x();
    try {
      te ??= await Te.quote(R, Ge, "");
    } catch (w) {
      if (oe) return k(a, "This isn't for sale just now. Nothing was spent.");
      throw w;
    }
    if (U(te, R, { client: "", ...y ? { buyer: y } : {}, fee: Le.fee }), ie.state().mints.length === 0) return k(a, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const he = te.legs.filter((w) => w.status !== "settled"), f = /* @__PURE__ */ new Map();
    let le = 0;
    for (const w of he) {
      const T = await ie.quote(w.invoice);
      if (T.amount !== w.sats) return k(a, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      f.set(w.hash, T), le += T.feeReserve;
    }
    const me = he.reduce((w, T) => w + T.sats, 0);
    if (ie.balance() < me + le) return k(a, `This needs up to ${ve(me + le)}, and you hold ${ve(ie.balance())}. Add sats, then ask again.`);
    const ye = await n.pay.profile(R.seller).catch(() => ({ name: "" })), Ee = { what: "buy", id: a, listing: R, plan: te, client: Te, key: Ge, quotes: f, ...oe ? { held: !0 } : {} };
    return p.say({
      t: "confirm",
      id: a,
      confirm: _.issue(Ee),
      what: "buy",
      title: R.title,
      seller: ye.name,
      sellerKey: R.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: me,
      total: te.totalSats,
      fee: le,
      service: Fe(R.service.endpoint),
      mint: Fe([...f.values()][0]?.mint ?? ""),
      lasts: R.termSeconds ?? 0,
      lines: te.legs.map((w) => ({ role: w.role, sats: w.sats, paid: w.status === "settled", ...w.label ? { label: w.label } : {} }))
    });
  }, W = async (n, a, c) => {
    if (c.held) return k(a);
    const { completePurchase: y } = await import("./bitlogin-shared-lrsA8V3V.js"), { listing: b, plan: O, client: l } = c, v = p.site(), g = await H(n);
    try {
      await n.pay.keepOrder({ listing: b.coordinate, order: O.order, key: c.key, service: b.service.endpoint, title: b.title, via: v, client: "" });
    } catch {
      return k(a, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let N = 0;
    try {
      const P = await y({
        client: l,
        listing: b,
        plan: O,
        pay: async (L) => {
          const U = c.quotes.get(L.hash) ?? await g.quote(L.invoice);
          if (U.amount !== L.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const x = await g.pay(U);
          return N += x.paid + x.fee, x;
        }
      });
      return await n.pay.keep([{ event: P.receipt.event, title: b.title, via: v }]).catch(() => null), await n.pay.dropOrder(O.order).catch(() => null), ae(n, N), p.tookReceipt?.(P.receipt.event, b.coordinate) ? p.say({ t: "bought", id: a, receipt: P.receipt.event, ...P.delivery ? { delivery: P.delivery } : {} }) : k(a, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (P) {
      ae(n, N);
      const L = P;
      return L?.name === "PartPaidError" && L.cause_?.code === "withdrawn" ? k(a, `${ve(L.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : L?.name === "PartPaidError" ? k(a, `${ve(L.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : L?.code === "receipt" || L?.code === "delivery" ? k(a, `${L.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (O.legs.every((U) => U.status !== "settled") && await n.pay.dropOrder(O.order).catch(() => null), k(a, String(L?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, re = async (n, a, c) => {
    let y = c;
    if (y.kind === 5) {
      const l = Ht(y.tags);
      if (!l) return k(a, Ve);
      const v = await n.vrDelete(l, y.content, !0), g = tt(y);
      return p.say({ t: "confirm", id: a, confirm: _.issue({ what: "delete", id: a, ids: l, reason: y.content }), what: "sign", title: g.title, warning: g.warning, words: v.lines });
    }
    let b;
    if (y.kind === 0) {
      const l = await Promise.race([n.profileContent(), new Promise((g) => setTimeout(() => g(null), 5e3))]).catch(() => null);
      if (!l?.answered) return k(a, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${Ve[0].toLowerCase()}${Ve.slice(1)}`);
      b = l.content ?? "{}";
      const v = Ut(y.content, b);
      if (v === null) return k(a, Ve);
      y = { ...y, content: v };
    }
    await n.vrProposeCheck(y);
    const O = tt(y, b);
    return p.say({ t: "confirm", id: a, confirm: _.issue({ what: "sign", id: a, event: y }), what: "sign", title: O.title, warning: O.warning, words: O.lines });
  }, _e = async (n, a) => {
    const c = p.pubkey?.() ?? null, y = p.site(), b = (Q) => k(a.id, Q);
    if (!c || !j()) return k(a.id);
    V(!0);
    const { world: O, change: l, key: v } = a, g = a.list ?? null, N = mt(l);
    let P = null;
    try {
      const Q = await fetch(`${y}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      P = Q.ok ? await Q.json() : null;
    } catch {
      P = null;
    }
    const L = ft(P, y, O);
    if (!L) return b("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!L.keepers.includes(c)) return b("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (v === c) return b("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const U = g ? wt(g, { root: [c] }) : null;
    if (g && (!U?.ok || U.subject !== O || U.scope !== N)) return b("The list this world handed over isn't your list for it. Nothing was changed.");
    const [x, be] = await Promise.all([n.guests.find(O, N).catch(() => ({ event: null, answered: !1 })), n.pay.profile(v).catch(() => ({ name: "" }))]), B = g;
    if (x.event && (!B || x.event.id !== B.id) && (!B || x.event.created_at >= (B.created_at ?? 0))) return b("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const M = pt(U?.ok ? U.entries : [], l, v);
    if (!M) return b("That changes nothing: they are already as asked. Nothing was changed.");
    const J = be.name || "an account with no name", ee = L.d, oe = N === "user-allow" ? "guest" : "block", ue = !g, z = [
      `${J} (${v.slice(0, 8)}…${v.slice(-4)})`,
      `Your ${oe} list for ${ee} will name ${M.length} ${M.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...ue ? [`No ${oe} list for ${ee} was found${x.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${J}.`] : []
    ], ne = { what: "list", id: a.id, world: O, scope: N, after: M, ...B?.created_at !== void 0 ? { replaces: B.created_at } : {}, ask: { world: O, change: l, key: v, list: g } };
    return p.say({
      t: "confirm",
      id: a.id,
      confirm: _.issue(ne),
      what: "list",
      title: { allow: `Let ${J} into ${ee}?`, unallow: `Take ${J} off the list for ${ee}?`, block: `Block ${J} from ${ee}?`, unblock: `Unblock ${J} in ${ee}?` }[l],
      words: z,
      ...ue ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      E = null, o = null, s.clear(), F = null, V(!1);
    },
    async handle(n) {
      const a = p.signer();
      if (!a) return k(n.id);
      try {
        if (n.t === "walletState") return p.say({ ...de(await H(a)), id: n.id });
        if (n.t === "walletReceive") {
          const l = await H(a), v = n.mint ?? l.state().mints[0];
          if (!v || !l.state().mints.includes(v)) return k(n.id, "Add a mint on BitLogin's own page first.");
          const g = await l.fund(v, n.sats);
          return s.set(g.quote, g), p.say({ t: "invoice", id: n.id, invoice: g.invoice, quote: g.quote, sats: g.amount });
        }
        if (n.t === "walletClaim") {
          const l = await H(a), v = s.get(n.quote);
          if (!v) return k(n.id);
          const g = await l.claim(v);
          return g && s.delete(n.quote), p.say({ ...de(l), id: n.id, claimed: g });
        }
        if (n.t === "walletSend" || n.t === "pay") return await S(a, n.id, n.invoice);
        if (n.t === "buy") return await Ie(a, n.id, n.listing);
        if (n.t === "propose") return await re(a, n.id, n.event);
        if (n.t === "guests") return await _e(a, n);
        if (n.t === "walletToken") return k(n.id);
        if (n.t === "walletTake") {
          const l = await H(a), { getTokenMetadata: v } = await import("./bitlogin-shared-BooorIKj.js"), g = v(n.token);
          if (!l.state().mints.includes(g.mint)) return k(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const N = { what: "take", id: n.id, token: n.token, sats: Number(g.amount), mint: g.mint };
          return p.say({ t: "confirm", id: n.id, confirm: _.issue(N), what: "take", sats: N.sats, mint: N.mint });
        }
        if (n.t === "filesList") return p.say({ t: "files", id: n.id, files: await ke(a) });
        if (n.t === "file-pick") {
          const l = await ke(a);
          return p.say({ t: "confirm", id: n.id, confirm: _.issue({ what: "pick", id: n.id, files: l.map((v) => v.id) }), what: "pick", files: l });
        }
        if (n.t === "fileOpen") {
          const v = await (await se(a)).get(n.file);
          return p.say({ t: "file", id: n.id, name: v.name, type: v.type, bytes: v.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await Z(a, n);
        const c = _.answer(n.confirm, n.yes);
        if (!c) return k(n.id, "Nothing was done.");
        if (c.what === "pay") {
          const l = await (await H(a)).pay(c.quoted);
          return ae(a, l.paid + l.fee), p.say({ t: "paid", id: n.id, ...l.preimage ? { preimage: l.preimage } : {} });
        }
        if (c.what === "buy") return await W(a, n.id, c);
        if (c.what === "delete") {
          const l = p.pubkey?.() ?? null, g = (await a.vrDelete(c.ids, c.reason)).event, N = g ? g.tags.filter((P) => P[0] === "e").map((P) => P[1]) : [];
          return !g || !Me(g) || g.pubkey !== l || g.kind !== 5 || JSON.stringify(N) !== JSON.stringify(c.ids) || g.tags.some((P) => P[0] === "a") ? k(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: g });
        }
        if (c.what === "sign") {
          const l = p.pubkey?.() ?? null, v = await a.signEvent({ kind: c.event.kind, content: c.event.content, tags: c.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Me(v) && v.pubkey === l && v.kind === c.event.kind && v.content === c.event.content && JSON.stringify(v.tags) === JSON.stringify(c.event.tags) && Math.abs(v.created_at - Date.now() / 1e3) < 600 ? p.say({ t: "signed", id: n.id, event: v }) : k(n.id, "Nothing was done.");
        }
        if (c.what === "list") {
          const l = p.pubkey?.() ?? null, v = await a.guests.sign(c.world, c.scope, c.after, c.replaces);
          return !l || !it(v, { pubkey: l, ...c.ask, now: Date.now() / 1e3 }) ? k(n.id, "Nothing was done.") : p.say({ t: "signed", id: n.id, event: v });
        }
        if (c.what === "pick") {
          if (!n.file || !c.files.includes(n.file)) return k(n.id, "Nothing was done.");
          const l = await (await se(a)).get(n.file);
          return p.say({ t: "file", id: n.id, name: l.name, type: l.type, bytes: l.bytes });
        }
        if (c.what === "take") {
          const l = await H(a);
          return await l.receive(c.token), p.say({ ...de(l), id: n.id });
        }
        const y = await se(a), b = await y.worldFolder(p.site()), O = await y.put(b.id, { name: c.name, type: c.type, bytes: c.bytes }, { private: c.private });
        return p.say({ t: "file-saved", id: n.id, name: O.name, size: O.size, private: !!O.key });
      } catch (c) {
        return k(n.id, String(c?.message || xe).slice(0, 200));
      }
    }
  };
}
function sn(p) {
  let E = null;
  return {
    for(o, h) {
      if (!E || E.nonce !== o || E.from !== h) {
        const s = p(), _ = { nonce: o, from: h, key: s };
        E = _, s.catch(() => {
          E === _ && (E = null);
        });
      }
      return E.key;
    },
    forget() {
      E = null;
    }
  };
}
const rn = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, on = { follows: "People", messages: "Messages", items: "Your bag" }, ln = "It may", cn = "Worth a second look", dn = { burst: 10, perMs: 6e4, hourly: 60 }, un = 5 * 6e4;
function gn(p = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const E = location.origin;
  let o = Je(location.ancestorOrigins?.[0] ?? ""), h = null, s = null, _ = null, k = null, C = !1, j = null, G = null, V = 0, F = !1, X = !1, ae = !1, H = D();
  const se = { burst: fe.passBurst, perMs: fe.perMs, hourly: fe.passHourly };
  let de = D(se), S = null, Z = null, ke = !1, Ie = !1, W = [], re = [], _e = null;
  const n = st();
  let a = null;
  const c = D(Y);
  let y = !1, b = { quiet: D(we.quiet), public: D(we.public), sensitive: D(we.sensitive), read: D(we.read) };
  const O = (d = [], t = []) => ({
    quiet: D(we.quiet),
    public: D(we.public, d),
    sensitive: D(we.sensitive, t),
    read: D(we.read)
  });
  let l = null;
  const v = { look: D(Y), sign: D(Y), wallet: D(Y), pay: D(Y), tip: D(Y), buy: D(Y), guests: D(dn), save: D(Y), pick: D(Y), post: D(Y), follow: D(Y), unseal: D(Y) }, g = () => {
    if (!l) return;
    clearTimeout(l.timer);
    const { id: d } = l;
    l = null, o && window.parent.postMessage(Ce({ t: "refused", id: d }), o);
  };
  let N = null;
  const P = sn(() => z().then((d) => d.beginHandoff()));
  let L = null, U = !1, x = null;
  const be = at(E) ? yt(document.documentElement.dataset.unlockService) : null, B = be ? [...Ye, be] : Ye;
  let M = [];
  const J = () => {
    F && s && o && h?.holdReceipts(o, M).catch(() => {
    });
  }, ee = async () => {
    M = [], !(!s || !o || !h) && (M = Be(await h.heldReceipts(o).catch(() => []), s, B));
  }, oe = () => {
    M = [];
  }, ue = (d) => s ? Wt(M.map((t) => He(t, B)).filter((t) => !!t), { buyer: s, listing: d, now: Date.now() / 1e3 }) : null, z = async () => {
    if (h) return h;
    const d = await Ze(p);
    return h ? (d.destroy(), h) : (d.onSignedOut(() => {
      h === d && (R(un), f(T()));
    }), d.onTakenBack(() => {
      h === d && (R(), f(T()));
    }), h = d);
  };
  let ne = null;
  const Q = () => {
    const d = ne;
    ne = null, d && d.watchTakenBack(!1).catch(() => {
    });
  }, $e = () => {
    if (document.visibilityState !== "visible" || !h || !s || !F || I || !o || _) return Q();
    ne !== h && (ne = h, h.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? $e() : Q());
  const Se = () => {
    g(), Q(), s = null, j = null, G = null, V = 0, F = !1, S = null, M = [], _ = null, k = null, C = !1;
  }, R = (d) => {
    Se();
    const t = h;
    h = null, P.forget(), d && t ? setTimeout(() => t.destroy(), d) : t?.destroy();
  }, Ae = async (d = !1) => {
    const t = h;
    if (!t || !s || !F || !o) return;
    const e = await t.checkTakenBack(o, d).catch(() => "ok");
    if (!(e === "ok" || h !== t)) {
      if (e === "vr-off")
        return C = !1, Ne.reset(), f(T());
      R(), f(T());
    }
  };
  let Le = null;
  const Te = D(Y), Oe = () => {
    g(), Q();
    const d = h, t = o, e = ge(o) || void 0;
    return h = null, s = null, j = null, G = null, V = 0, F = !1, S = null, W = [], I = !1, _ = null, k = null, C = !1, oe(), d ? (t ? d.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (d.destroy(), ye())) : Promise.resolve();
  };
  let pe = null, ie = !1, I = !1, K = null;
  const te = async (d = !1) => {
    if (!o) return;
    const t = await (await z()).restoreSignerGrant(o, ge(o) || void 0, d, ie, Bt, ie && Z ? Z : void 0);
    t && (X = t.visitor === !0, ae = X && t.noAsk === !0, I = t.guest === !0, _ = t.deviceGrant ?? null, C = t.vr === !0, _e = t.family ?? t.memberOf ?? null, k = t.devicePubkey ?? null, s = t.pubkey, j = t.name ?? null, G = t.profile ?? null, V = t.until, F = !I && !X, S = t.permissions ?? null, W = S ? [] : t.more ?? [], S ? b = O(t.signed, t.signedSensitive) : H = D(fe, t.signed), t.check === "overdue" ? await Ae() : t.check === "due" && Ae(), de = D(se, t.signedPass), await ee(), $e());
  }, Ge = async () => {
    if (!o) return;
    const d = await z();
    if (!await d.onOwnStorage()) return;
    const t = ge(o) || void 0;
    let e = null;
    try {
      const m = await d.liftReady(o, t);
      if (!m.to) return;
      e = await Ze({ ...p, ownStorage: !1 });
      const q = await e.liftSeal({ site: o, ...t ? { family: t } : {}, to: m.to, grant: m.grant, familyGrant: m.familyGrant, guest: m.guest });
      if (!q) return;
      const u = await d.liftOpen({ site: o, ...t ? { family: t } : {}, sealed: q });
      await e.liftDone({ site: o, ...t ? { family: t } : {}, kept: u.kept, guest: u.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, he = () => pe ??= (async () => {
    try {
      await Ge().catch(() => {
      }), await te(), K = s ? null : await (await z()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), f = (d) => {
    o && window.parent.postMessage(Ce(d), o);
  }, le = async (d = !1) => {
    Ne.reset(), d ? Se() : R(), I = !1, X = !1, ae = !1, W = [], pe = null, await he();
  };
  let me = null;
  const ye = () => {
    o && me?.postMessage({ site: o });
  };
  zt().catch(() => null).then((d) => {
    const t = d?.BroadcastChannel ? d.BroadcastChannel(et) : typeof BroadcastChannel > "u" ? null : new BroadcastChannel(et);
    t && (me = t, me.onmessage = (e) => {
      if (!o || !pe) return;
      const m = e.data;
      if (m?.account === !0) return void le(!0).then(() => f(T()));
      m?.site === o && le().then(() => f(T()));
    });
  });
  const Ee = () => !!s && !_ && !S && !!o && Ft(ge(o)) && (I || C && _e === ge(o)), w = async () => {
    X && (ae = !0, await h?.noAskSet().catch(() => !1));
  }, T = (d) => (s && Date.now() / 1e3 >= V && Oe(), {
    t: "state",
    ...d ? { id: d } : {},
    unlocked: !!s,
    ...s ? { pubkey: s, until: V, remembered: F } : {},
    ...s && I ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...s && (G?.name || j) ? { name: G?.name || j } : {},
    ...s && G?.picture ? { picture: G.picture } : {},
    ...s && G?.about ? { about: G.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...s && !I && G?.banner ? { banner: G.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...s && S ? { permissions: S } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...s && !S && W.length ? { more: W } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...S ? {} : { offers: [...Vt] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!s && K ? { known: K } : {},
    ...s && _ ? { device: !0 } : {},
    ...s && C ? { vr: jt.filter((t) => (t !== "buy" || je(E)) && (t !== "lists" || Ue)) } : {},
    ...Ee() ? { allowInVr: !0 } : {}
  }), Ne = an({
    signer: () => h,
    site: () => o,
    say: f,
    pubkey: () => s,
    services: () => B,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (d) => ue(d) !== null,
    tookReceipt: (d, t) => {
      const e = He(d, B);
      return !s || !e || !Xe(e, { buyer: s, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (M = Be([e.event, ...M.filter((m) => m.id !== e.event.id)], s, B), J(), !0);
    }
  }), ot = async (d) => {
    const t = Je(d.origin);
    if (!t || (o ||= t, t !== o)) return;
    const e = gt(d.data);
    if (!e || e.t === "buy" && !je(E)) return;
    if (await he(), e.t === "state") return f(T(e.id));
    if (e.t === "lock")
      return await Oe(), f(T(e.id));
    if (e.t === "wantFamily")
      return y = !!e.family && e.family === ge(o) && vt(e.family), e.guest && y && !s && !K && await te(!0).catch(() => {
      }), f({ ...T(e.id), familyTaken: y, ...e.guest ? { guestTaken: y && I && !!s } : {} });
    if (e.t === "wantMore")
      return re = e.more, f(T(e.id));
    if (e.t === "want") {
      const i = ze(o, e.permissions);
      return Z = i ? e.permissions : null, ke = e.asks === !0, Ie = !i, i && !ie && (ie = !0, S || await le()), f({ ...T(e.id), taken: i });
    }
    if (e.t === "pairCancel")
      return Le?.id, e.id, f(T(e.id));
    if (e.t === "pair")
      return f({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const i = (r) => f({ t: "refused", id: e.id, ...r ? { why: r } : {} });
      if (!o || !(e.t === "carrySeal" ? kt : bt).includes(o)) return i("address");
      try {
        const r = await z();
        if (e.t === "carryReady") return f({ t: "carryTo", id: e.id, to: await r.carryReady(o) });
        if (e.t === "carrySeal") return f({ t: "carrySealed", id: e.id, sealed: await r.carrySeal(o, e.to) });
        const A = await r.carryOpen(o, e.sealed);
        return f({ t: "carried", id: e.id, pubkey: A });
      } catch (r) {
        const A = r.code;
        return i(typeof A == "string" && A.startsWith("carry-") ? A.slice(6) : void 0);
      }
    }
    const m = () => f({ t: "refused", id: e.id });
    if (s && Date.now() / 1e3 >= V && Oe(), !h || !s) return m();
    if (_ && e.t !== "pass") return f({ t: "refused", id: e.id, words: xt });
    if (e.t === "vrOff")
      return C && (C = !1, Ne.reset(), await h.vrOff().catch(() => {
      }), ye()), f(T(e.id));
    if (e.t === "allow") {
      const i = Z && ie && !I ? Z : null, r = i ? [] : re.filter((ce) => !W.includes(ce));
      if (!Ee() || (i ? St(i) || !ze(o, i) : !r.length) || !c.take(Date.now())) return m();
      const A = G?.name || j || (I ? "Guest" : ""), Pe = At(s);
      a && n.forget(a), a = n.issue({ site: o, more: r, ...i ? { app: i } : {} });
      const De = i ? Tt(i, o) : null;
      return f({
        t: "confirm",
        id: e.id,
        confirm: a,
        what: "allow",
        site: o,
        lines: De ? [...De.ordinary.map((ce) => ({ group: ln, words: ce })), ...De.sensitive.map((ce) => ({ group: cn, words: ce, sensitive: !0 }))] : r.map((ce) => ({ group: on[ce], words: rn[ce], ...ce === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: A || `${Pe.slice(0, 12)}…`, short: `${Pe.slice(0, 12)}…`, ...G?.picture ? { picture: G.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && n.has(e.confirm)) {
      const i = e.yes && e.answer === "allow" && e.account === 1, r = n.answer(e.confirm, i);
      if (!r && n.has(e.confirm)) return m();
      if (!r || !Ee() || r.site !== o) return f(T(e.id));
      if (r.app)
        return await h.vrAllowApp(r.app).catch(() => !1) && (await le(), ye()), f(T(e.id));
      try {
        W = await h.vrAllowMore(r.more);
      } catch {
        return f(T(e.id));
      }
      return re = re.filter((A) => !W.includes(A)), ye(), f(T(e.id));
    }
    if (Xt(e))
      return !C || S ? f({ t: "refused", id: e.id, words: xe }) : Ne.handle(e);
    if (e.t === "have") {
      if (e.listings) return f({ t: "receipts", id: e.id, receipts: s ? Ot(M, e.listings, s, B, Date.now() / 1e3) : [] });
      const i = e.listing ? ue(e.listing) : null;
      return f(i ? { t: "receipt", id: e.id, receipt: i.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const i = (Pe, De) => f({ t: "refused", id: e.id, ...Pe ? { why: Pe } : {}, ...De ? { words: De } : {} });
      if (!s) return i();
      if (I) return i("guest");
      if (C && !S) return i(void 0, Nt.inVr);
      const r = Dt(e.look, e.model);
      if ("why" in r) return i(r.why);
      if (!v.look.take(Date.now())) return i("slow");
      g();
      const A = e.id;
      return l = { id: A, ask: { what: "look", event: Rt(r.parts, r.model, Date.now() / 1e3) }, timer: setTimeout(() => l?.id === A && g(), Re) }, f({ t: "asking", id: A });
    }
    if (C && !S && en(e) && (e.t !== "guests" || Ue)) {
      const i = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, r = e.t === "propose" ? qe(e.event, o, Date.now() / 1e3) : null;
      return !s || e.t === "propose" && !r || !v[i].take(Date.now()) ? m() : Ne.handle(r ? { t: "propose", id: e.id, event: r } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const i = S && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? S ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((A) => A ? { what: "sign", event: A } : null)(qe(e.event, o, Date.now() / 1e3));
      if (!i || !v[i.what].take(Date.now())) return m();
      g();
      const r = e.id;
      return l = { id: r, ask: i, timer: setTimeout(() => l?.id === r && g(), Re) }, f({ t: "asking", id: r });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!S || e.t !== "encrypt" && !b.read.take(Date.now())) return m();
      const i = e.t === "read" && typeof e.event == "object" && e.event ? e.event : null;
      if (X && i && typeof i.kind == "number" && qt.includes(i.kind)) {
        if (!ke || !s || !v.unseal.take(Date.now())) return m();
        g();
        const r = e.id, A = typeof i.created_at == "number" && Number.isInteger(i.created_at) && i.created_at >= 0 ? i.created_at : 0;
        return l = { id: r, ask: { what: "unseal", kind: i.kind, created: A }, sealed: i, timer: setTimeout(() => l?.id === r && g(), Re) }, f({ t: "asking", id: r });
      }
      try {
        const r = e.t === "read" ? await h.appDecryptEvent(e.event) : e.t === "encrypt" ? await h.appEncrypt(e.peer, e.text, e.scheme) : await h.appDecrypt(e.peer, e.text, e.scheme);
        return f({ t: "text", id: e.id, text: r });
      } catch {
        return m();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (S) return m();
      try {
        if (e.t === "find") return f({ t: "found", id: e.id, d: await h.worldFind(e.slot) });
        if (e.t === "open") return f({ t: "opened", id: e.id, ...await h.worldOpen(e.event) });
        const i = await h.worldSave(e.slot, e.data);
        return i.pubkey !== s ? m() : f({ t: "signed", id: e.id, event: i });
      } catch {
        return m();
      }
    }
    if (e.t === "follow") {
      if (S || !W.includes("follows")) return m();
      if (X && !ae) {
        if (!v.follow.take(Date.now())) return m();
        g();
        const i = e.id;
        return l = { id: i, ask: { what: "follow", ...e.add ? { add: e.add } : { remove: e.remove } }, list: e.list, timer: setTimeout(() => l?.id === i && g(), Re) }, f({ t: "asking", id: i });
      }
      try {
        const i = await h.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return i.pubkey !== s ? m() : f({ t: "signed", id: e.id, event: i });
      } catch {
        return m();
      }
    }
    if (e.t === "bagAdd") {
      if (S || !(I || W.includes("items"))) return m();
      const i = (A) => f({ t: "refused", id: e.id, why: A }), r = _t(await tn(o)).find((A) => A.item === e.item);
      if (!r) return i("item");
      try {
        const A = await h.worldBagAdd(e.item, e.bag, r.relays);
        return "why" in A ? i(A.why) : A.event.pubkey !== s ? m() : f({ t: "bagAdded", id: e.id, event: A.event, ...A.had ? { had: !0 } : {} });
      } catch {
        return m();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (S) return m();
      try {
        const i = e.t === "score" ? await h.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await h.worldAchieve(e.world, e.achievement, e.title);
        return i.pubkey !== s ? m() : f({ t: "signed", id: e.id, event: i });
      } catch {
        return m();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (S || !W.includes("messages")) return m();
      try {
        if (e.t === "messagesAuth") {
          if (I) return m();
          const r = await h.messagesAuth(e.relay, e.challenge);
          return r.pubkey !== s || r.kind !== 22242 ? m() : f({ t: "signed", id: e.id, event: r });
        }
        if (e.t === "unwrap") return f({ t: "message", id: e.id, message: await h.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const r = await h.worldReach(e.relays);
          return r.pubkey !== s ? m() : f({ t: "signed", id: e.id, event: r });
        }
        const i = await h.worldSeal(e.to, e.text);
        return i.message.pubkey !== s || i.seals.some((r) => r.pubkey !== s) ? m() : f({ t: "sealed", id: e.id, message: i.message, seals: i.seals });
      } catch {
        return m();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (S) return m();
      try {
        if (e.t === "sessionsAuth") {
          const r = await h.sessionsAuth(e.relay, e.challenge);
          return r.pubkey !== s || r.kind !== 22242 ? m() : f({ t: "signed", id: e.id, event: r });
        }
        if (e.t === "sessionsSeal") {
          const r = await h.sessionsSeal(e.to, e.text, e.replyTo);
          return r.message.pubkey !== s || r.seals.some((A) => A.pubkey !== s) ? m() : f({ t: "sessionsSealed", id: e.id, message: r.message, seals: r.seals });
        }
        const i = await h.sessionsOpen(e.event);
        return "refused" in i ? f({ t: "refused", id: e.id, ...i.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : f({ t: "sessionsMessage", id: e.id, message: i.message });
      } catch {
        return m();
      }
    }
    if (e.t === "pass") {
      if (!Lt(S) || e.session === s || !de.take(Date.now())) return m();
      try {
        const i = await h.roomPass(e.session);
        if (i.pubkey !== (_ ? k : s)) return m();
        f({ t: "signed", id: e.id, event: i, ..._ ? { device: _ } : {} }), h.touchSignerGrant(o, H.times(), void 0, de.times()).catch(() => {
        });
      } catch {
        m();
      }
      return;
    }
    const q = Date.now(), u = S ? Et(S, e.event, o, q / 1e3) : I ? Pt(e.event, o, q / 1e3) : Mt(e.event, o, q / 1e3);
    if (!u) return m();
    if (X && S && u.kind === 5) {
      const i = qe(e.event, o, q / 1e3);
      if (!ke || !i || !v.sign.take(q)) return m();
      g();
      const r = e.id;
      return l = { id: r, ask: { what: "sign", event: i }, timer: setTimeout(() => l?.id === r && g(), Re) }, f({ t: "asking", id: r });
    }
    if (X && !ae && !S && !I && u.kind === 1) {
      if (!v.post.take(q)) return m();
      g();
      const i = e.id;
      return l = { id: i, ask: { what: "post", event: u }, timer: setTimeout(() => l?.id === i && g(), Re) }, f({ t: "asking", id: i });
    }
    const $ = S ? It(u.kind) : null;
    if (!($ ? b[$] : H).take(q)) return m();
    try {
      const i = await h.signEvent(u);
      if (i.pubkey !== s) return m();
      f({ t: "signed", id: e.id, event: i }), $ ? $ !== "quiet" && h.touchSignerGrant(o, b.public.times(), b.sensitive.times()).catch(() => {
      }) : h.touchSignerGrant(o, H.times()).catch(() => {
      });
    } catch {
      m();
    }
  }, lt = async (d, t, e) => {
    if (t.app && t.app.site !== o || t.site && t.site !== o) throw new Error("for another site");
    if (t.family && t.family !== ge(o)) throw new Error("for another family");
    G = t.profile ?? null, I = !1, _ = t.deviceGrant ?? null, C = t.vr === !0, _e = t.family ?? null, k = t.devicePubkey ?? null, S = t.app?.permissions ?? null, W = S || t.family ? [] : t.more ?? [], b = O(), s = t.pubkey, j = e ?? null, H = D(), de = D(se), g(), oe();
    const m = Math.floor(Date.now() / 1e3);
    V = t.remember ? W.includes("messages") ? m + fe.messagesSec : fe.openUntil : m + fe.visitSec, _ && (V = Math.min(V, Number(_.tags.find((q) => q[0] === "expiration")?.[1]) || 0)), F = t.remember === !0 && await d.keepSignerGrant({ site: o, until: V, ...j ? { name: j } : {} }).catch(() => !1), U = t.remember === !0 && !F, ye(), F || (V = Math.min(V, Math.floor(Date.now() / 1e3) + fe.visitSec)), J();
  }, ct = async (d) => {
    const t = $t(d.data);
    if (!t || !d.source) return;
    const e = (u) => d.source.postMessage(Ct(u), E);
    if (t.t === "hello") {
      if (!o) return;
      await he();
      try {
        const u = await P.for(t.nonce, d.source);
        N = { nonce: t.nonce, from: d.source }, x = N, e({ t: "frame", nonce: t.nonce, world: o, recipient: u, ...I && s ? { guest: !0 } : {}, ...C && s ? { vr: !0 } : {}, ...Z ? { wants: Z } : {}, ...Ie ? { turnedDown: !0 } : {}, ...!Z && re.length ? { more: re } : {}, ...!Z && s && !S && W.length ? { has: W } : {}, ...y && !re.length ? { family: !0 } : {}, ...s && l ? { ask: l.ask, pubkey: s } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!N || N.nonce !== t.nonce || N.from !== d.source || t.world !== o) return;
      const u = l;
      if (!u || !s) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(u.timer), l = null;
      let $ = { t: "refused", id: u.id };
      if (u.ask.what === "wallet" && Qe(t.wallet) && ($ = { t: "wallet", id: u.id, uri: Qe(t.wallet) }), u.ask.what === "pay" && t.paid?.invoice === u.ask.invoice && ($ = { t: "paid", id: u.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), u.ask.what === "tip" && t.tipped?.sats === u.ask.sats && ($ = { t: "paid", id: u.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), u.ask.what === "buy" && t.bought) {
        const i = He(t.bought.receipt, B);
        Xe(i, { buyer: s, listing: u.ask.listing, now: Date.now() / 1e3 }) && ($ = { t: "bought", id: u.id, receipt: i.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, M = Be([i.event, ...M.filter((r) => r.id !== i.event.id)], s, B), J());
      }
      if (u.ask.what === "guests" && t.listed && it(t.listed, { pubkey: s, world: u.ask.world, change: u.ask.change, key: u.ask.key, list: u.ask.list, now: Date.now() / 1e3 }) && ($ = { t: "signed", id: u.id, event: t.listed }), u.ask.what === "save" && t.saved && ($ = { t: "file-saved", id: u.id, ...t.saved }), u.ask.what === "pick" && t.file && ($ = { t: "file", id: u.id, ...t.file }), u.ask.what === "look" && t.event) {
        const i = t.event, r = u.ask.event;
        Me(i) && i.pubkey === s && i.kind === r.kind && i.content === "" && JSON.stringify(i.tags) === JSON.stringify(r.tags) && Gt(i) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && ($ = { t: "signed", id: u.id, event: i });
      }
      if (u.ask.what === "post" && t.event) {
        const i = t.event, r = u.ask.event;
        Me(i) && i.pubkey === s && i.kind === r.kind && i.content === r.content && JSON.stringify(i.tags) === JSON.stringify(r.tags) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && ($ = { t: "signed", id: u.id, event: i }, t.noAsk && await w());
      }
      if (u.ask.what === "unseal" && t.confirmed && h)
        try {
          $ = { t: "text", id: u.id, text: await h.appDecryptEvent(u.sealed) };
        } catch {
        }
      if (u.ask.what === "follow" && t.confirmed && h)
        try {
          const i = await h.worldFollow(u.list, u.ask.add ? { add: u.ask.add } : { remove: u.ask.remove });
          i.pubkey === s && ($ = { t: "signed", id: u.id, event: i }, t.noAsk && await w());
        } catch {
        }
      if (u.ask.what === "sign" && t.event) {
        const i = t.event, r = u.ask.event;
        Me(i) && i.pubkey === s && i.kind === r.kind && i.content === r.content && JSON.stringify(i.tags) === JSON.stringify(r.tags) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && ($ = { t: "signed", id: u.id, event: i });
      }
      return f($), e({ t: "done", nonce: t.nonce, ok: $.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed && !t.confirmed });
    }
    if (t.t === "held") {
      if (!x || x.nonce !== t.nonce || x.from !== d.source || t.world !== o || !s) return;
      M = Be(t.receipts, s, B), J();
      return;
    }
    if (t.t === "guestSeal") {
      if (!N || N.nonce !== t.nonce || N.from !== d.source || t.world !== o) return;
      const u = I && s && Te.take(Date.now()) ? await (await z()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: u });
    }
    if (t.t !== "grant") return;
    if (L && L.from === d.source && L.nonce === t.nonce && L.payload === t.sealed.payload) {
      const u = await L.ok;
      return e({ t: "done", nonce: t.nonce, ok: u.ok, ...u.ok && u.forVisit ? { forVisit: !0 } : {} });
    }
    if (!N || N.nonce !== t.nonce || N.from !== d.source || t.world !== o) return;
    N = null;
    const m = (async () => {
      try {
        const u = await z();
        return await lt(u, await u.acceptHandoff(t.sealed), t.name), { ok: !0, forVisit: U };
      } catch {
        return Oe(), { ok: !1, forVisit: !1 };
      }
    })();
    L = { from: d.source, nonce: t.nonce, payload: t.sealed.payload, ok: m };
    const q = await m;
    e({ t: "done", nonce: t.nonce, ok: q.ok, ...q.ok && q.forVisit ? { forVisit: !0 } : {} }), f(T());
  }, Ke = (d) => {
    if (d.source === window.parent) return void ot(d);
    d.origin === E && d.source !== window && ct(d);
  };
  window.addEventListener("message", Ke);
  const dt = setInterval(() => void Ae(), 36e5);
  return o && (window.parent.postMessage(Ce({ t: "ready" }), o), he().then(() => {
    s && f(T());
  })), {
    embedded: !0,
    stop() {
      clearInterval(dt), window.removeEventListener("message", Ke), Oe();
    }
  };
}
export {
  gn as startEmbeddedSigner
};
