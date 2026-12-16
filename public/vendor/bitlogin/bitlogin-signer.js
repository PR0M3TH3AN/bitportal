import { z as _e, a4 as it, o as dt, y as at, a5 as ut, a6 as ft, a7 as wt, P as pt, a8 as ht, w as Je, a9 as O, aa as me, l as yt, U as Ke, ab as We, ac as mt, A as Ye, O as gt, ad as ze, ae as vt, af as kt, ag as bt, ah as St, ai as At, aj as Tt, ak as Ot, B as Nt, I as Ge, D as Rt, al as je, am as Dt, an as Lt, ao as _t, ap as Pt, aq as Et, ar as Mt, as as $t, at as Qe, k as Ce, p as Xe, au as Ie, C as Gt, av as It, aw as Bt, ax as Vt, ay as Q, a as Ft, az as ge, aA as Wt } from "./bitlogin-shared-BbUOttxC.js";
import { c as Ze } from "./bitlogin-shared-B0iny9iS.js";
import { d as Ct, V as Be, k as qt, S as et, F as Ht } from "./bitlogin-shared-DJvYI0CN.js";
import { d as tt, f as be } from "./bitlogin-shared-BlybaYHt.js";
import { c as Ut, r as xt, a as st, V as Jt, b as qe, d as Kt } from "./bitlogin-shared-Da2ck5dr.js";
import { g as Yt } from "./bitlogin-shared-B4PX-w19.js";
const He = "Do this on BitLogin's own page.", zt = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), jt = (u) => zt.has(u.t), Qt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Xt = (u) => Qt.has(u.t), Se = (u) => `${u.toLocaleString("en-US")} ${u === 1 ? "sat" : "sats"}`, Ve = (u) => {
  try {
    return new URL(u).host;
  } catch {
    return u;
  }
};
function Zt(u) {
  const _ = rt ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return _ ? Fe.readWorldFile(_, u) : Promise.resolve(null);
}
const Fe = Ut(typeof location > "u" ? "" : location.origin);
let nt = !1, rt = null;
function en() {
  nt || typeof globalThis.fetch != "function" || (nt = !0, rt = globalThis.fetch.bind(globalThis), globalThis.fetch = Fe.wrap(globalThis.fetch.bind(globalThis)), xt(globalThis));
}
function tn(u) {
  en();
  let _ = null, l = null, p = [];
  const r = /* @__PURE__ */ new Map(), N = st(), b = (n, a = He) => u.say({ t: "refused", id: n, words: a }), C = () => (u.services?.() ?? []).map((n) => n.endpoint), Y = () => u.lists?.() ?? qe, $ = () => Y() ? { site: u.site() } : {}, I = (n) => Fe.set(n ? { vr: !0, signedIn: !!u.signer(), mints: _?.state().mints ?? [], servers: p, services: C(), ...$() } : null);
  let B = null;
  const ie = async (n) => (B && Date.now() - B.at < 6e4 || (B = { sats: await n.pay.settings().then((a) => a.limitSats).catch(() => pt.default), at: Date.now() }), B.sats), ae = (n, a) => a > 0 && setTimeout(() => void n.vrNotice(a).catch(() => {
  }), 0), q = async (n) => {
    const { createEcashWallet: a } = await import("./bitlogin-shared-DuNgoTZO.js"), o = await n.ecash.load();
    Fe.set({ vr: !0, signedIn: !0, mints: o.mints, servers: p, services: C(), ...$() });
    const y = _ ?? a(n.ecash);
    return await y.open({ check: !1 }), _ = y, y;
  }, se = async (n) => {
    if (l) return l;
    const { createFiles: a } = await import("./bitlogin-shared-DA074vEC.js").then((y) => y.f);
    p = await n.drive.servers().then((y) => Array.isArray(y) ? y : y?.mine ?? []).catch(() => []), I(!0);
    const o = a(n.drive, { confirmPay: async () => !1 });
    return await o.open(), l = o, o;
  }, fe = (n) => {
    const a = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: a.mints.map((o) => ({ mint: o, sats: a.tokens.filter((y) => y.mint === o).reduce((y, S) => y + S.proofs.reduce((k, h) => k + h.amount, 0), 0) })) };
  }, A = async (n, a, o) => {
    const S = await (await q(n)).quote(o), k = await ie(n);
    if (dt(S.amount, k)) return b(a, `That is over the ${Se(k)} a site may ask for at once. Do this on BitLogin's own page.`);
    const h = { what: "pay", id: a, quoted: S, sats: S.amount, fee: S.feeReserve };
    return u.say({ t: "confirm", id: a, confirm: N.issue(h), what: "pay", sats: S.amount, fee: S.feeReserve });
  }, re = async (n, a) => {
    await se(n);
    const o = { what: "save", id: a.id, name: a.name, type: a.type, bytes: a.bytes, private: a.private };
    return u.say({ t: "confirm", id: a.id, confirm: N.issue(o), what: "save", name: a.name, size: a.bytes.length, private: a.private });
  }, Te = async (n) => (await (await se(n)).open()).folders.flatMap((o) => (o.files ?? []).map((y) => ({ id: y.id, name: y.name, size: y.size, type: y.type, private: !!y.key, folder: o.name }))), V = async (n, a, o) => {
    const y = u.pubkey?.() ?? null, S = u.services?.() ?? [];
    if (!y || S.length === 0) return b(a);
    const [{ bestReceipt: k, readListing: h, readReceipt: m, receiptGood: v, underFloor: M, LEAST_PRICE_SATS: R }, { createUnlockClient: P, holdToListing: F, newOrderKey: U }] = await Promise.all([import("./bitlogin-shared-BbUOttxC.js").then((s) => s.dc), import("./bitlogin-shared-B2vecU54.js")]);
    I(!0);
    const x = u.site(), E = { pubkey: y, auth: (s) => n.pay.auth(s), open: (s, W) => n.nip44Decrypt(s, W) }, J = S.map((s) => ({ service: s, client: P(s, E) })), X = Promise.all(J.map(({ client: s }) => s.policy().catch(() => null))), z = () => Date.now() / 1e3;
    let le = !1;
    const K = (s, W, Ue) => W === x && u.tookReceipt?.(s, o) ? (u.say({ t: "bought", id: a, receipt: s }), !0) : (u.showsElsewhere?.() ?? Jt) && u.holds?.(o) && u.tookReceipt?.(s, o) ? (u.say({ t: "bought", id: a, receipt: s }), !0) : (le = !0, !1), ce = (await n.pay.receipts()).receipts.map((s) => ({ receipt: m(s.event, S), via: s.via, title: s.title })).filter((s) => s.receipt?.buyer === y), Z = k(ce.filter((s) => s.receipt.listing === o).map((s) => s.receipt), { buyer: y, listing: o, now: z() });
    if (Z) {
      const s = ce.find((W) => W.receipt.event.id === Z.event.id);
      if (K(Z.event, s?.via ?? "", s?.title ?? "")) return;
    }
    const ee = await X, Pe = typeof document < "u" && at(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3) : [], we = await n.pay.listing(o, [...Pe, ...ee.flatMap((s) => s?.relays ?? [])]), D = h(we.event, o, S);
    if (!D) return b(a, we.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : we.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (D.shared) return b(a, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if (M(D)) return b(a, `This is listed at ${Se(D.priceSats)}, under the ${Se(R)} that is the least anything in a world is sold for. Nothing was spent.`);
    const Ee = J.findIndex(({ service: s }) => s.pubkey === D.service.pubkey), Ne = ee[Ee];
    if (!Ne) return b(a, `${Ve(D.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (Ne.sandbox) return b(a, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const te = J[Ee].client, pe = (await te.receipts().catch(() => [])).find((s) => s.status === "active" && v(s.receipt, { buyer: y, listing: D.coordinate, now: z() }));
    if (pe && (await n.pay.keep([{ event: pe.receipt.event, title: D.title, via: "" }]).catch(() => null), K(pe.receipt.event, "", D.title)))
      return;
    const L = await q(n);
    let j = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((s) => s.listing === D.coordinate && s.service === D.service.endpoint) ?? null, ne = null;
    try {
      ne = j ? await te.resume(D, j.order) : null, j && !ne && (await n.pay.dropOrder(j.order).catch(() => null), j = null);
    } catch (s) {
      if (s?.code !== "withdrawn") throw s;
      return j && await n.pay.dropOrder(j.order).catch(() => null), b(a, `${j?.title || D.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Ve(D.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const ke = j?.key ?? U();
    try {
      ne ??= await te.quote(D, ke, "");
    } catch (s) {
      if (le) return b(a, "This isn't for sale just now. Nothing was spent.");
      throw s;
    }
    if (F(ne, D, { client: "", ...y ? { buyer: y } : {}, fee: Ne.fee }), L.state().mints.length === 0) return b(a, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const w = ne.legs.filter((s) => s.status !== "settled"), he = /* @__PURE__ */ new Map();
    let ye = 0;
    for (const s of w) {
      const W = await L.quote(s.invoice);
      if (W.amount !== s.sats) return b(a, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      he.set(s.hash, W), ye += W.feeReserve;
    }
    const de = w.reduce((s, W) => s + W.sats, 0);
    if (L.balance() < de + ye) return b(a, `This needs up to ${Se(de + ye)}, and you hold ${Se(L.balance())}. Add sats, then ask again.`);
    const De = await n.pay.profile(D.seller).catch(() => ({ name: "" })), $e = { what: "buy", id: a, listing: D, plan: ne, client: te, key: ke, quotes: he, ...le ? { held: !0 } : {} };
    return u.say({
      t: "confirm",
      id: a,
      confirm: N.issue($e),
      what: "buy",
      title: D.title,
      seller: De.name,
      sellerKey: D.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: de,
      total: ne.totalSats,
      fee: ye,
      service: Ve(D.service.endpoint),
      mint: Ve([...he.values()][0]?.mint ?? ""),
      lasts: D.termSeconds ?? 0,
      lines: ne.legs.map((s) => ({ role: s.role, sats: s.sats, paid: s.status === "settled", ...s.label ? { label: s.label } : {} }))
    });
  }, oe = async (n, a, o) => {
    if (o.held) return b(a);
    const { completePurchase: y } = await import("./bitlogin-shared-B2vecU54.js"), { listing: S, plan: k, client: h } = o, m = u.site(), v = await q(n);
    try {
      await n.pay.keepOrder({ listing: S.coordinate, order: k.order, key: o.key, service: S.service.endpoint, title: S.title, via: m, client: "" });
    } catch {
      return b(a, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let M = 0;
    try {
      const R = await y({
        client: h,
        listing: S,
        plan: k,
        pay: async (P) => {
          const F = o.quotes.get(P.hash) ?? await v.quote(P.invoice);
          if (F.amount !== P.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const U = await v.pay(F);
          return M += U.paid + U.fee, U;
        }
      });
      return await n.pay.keep([{ event: R.receipt.event, title: S.title, via: m }]).catch(() => null), await n.pay.dropOrder(k.order).catch(() => null), ae(n, M), u.tookReceipt?.(R.receipt.event, S.coordinate) ? u.say({ t: "bought", id: a, receipt: R.receipt.event, ...R.delivery ? { delivery: R.delivery } : {} }) : b(a, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (R) {
      ae(n, M);
      const P = R;
      return P?.name === "PartPaidError" && P.cause_?.code === "withdrawn" ? b(a, `${Se(P.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : P?.name === "PartPaidError" ? b(a, `${Se(P.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : P?.code === "receipt" || P?.code === "delivery" ? b(a, `${P.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (k.legs.every((F) => F.status !== "settled") && await n.pay.dropOrder(k.order).catch(() => null), b(a, String(P?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, Oe = async (n, a, o) => {
    let y = o;
    if (y.kind === 5) {
      const h = Ct(y.tags);
      if (!h) return b(a, Be);
      const m = await n.vrDelete(h, y.content, !0), v = tt(y);
      return u.say({ t: "confirm", id: a, confirm: N.issue({ what: "delete", id: a, ids: h, reason: y.content }), what: "sign", title: v.title, warning: v.warning, words: m.lines });
    }
    let S;
    if (y.kind === 0) {
      const h = await Promise.race([n.profileContent(), new Promise((v) => setTimeout(() => v(null), 5e3))]).catch(() => null);
      if (!h?.answered) return b(a, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${Be[0].toLowerCase()}${Be.slice(1)}`);
      S = h.content ?? "{}";
      const m = qt(y.content, S);
      if (m === null) return b(a, Be);
      y = { ...y, content: m };
    }
    await n.vrProposeCheck(y);
    const k = tt(y, S);
    return u.say({ t: "confirm", id: a, confirm: N.issue({ what: "sign", id: a, event: y }), what: "sign", title: k.title, warning: k.warning, words: k.lines });
  }, ve = async (n, a) => {
    const o = u.pubkey?.() ?? null, y = u.site(), S = (ee) => b(a.id, ee);
    if (!o || !Y()) return b(a.id);
    I(!0);
    const { world: k, change: h, key: m } = a, v = a.list ?? null, M = ht(h);
    let R = null;
    try {
      const ee = await fetch(`${y}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      R = ee.ok ? await ee.json() : null;
    } catch {
      R = null;
    }
    const P = ut(R, y, k);
    if (!P) return S("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!P.keepers.includes(o)) return S("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (m === o) return S("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const F = v ? ft(v, { root: [o] }) : null;
    if (v && (!F?.ok || F.subject !== k || F.scope !== M)) return S("The list this world handed over isn't your list for it. Nothing was changed.");
    const [U, x] = await Promise.all([n.guests.find(k, M).catch(() => ({ event: null, answered: !1 })), n.pay.profile(m).catch(() => ({ name: "" }))]), E = v;
    if (U.event && (!E || U.event.id !== E.id) && (!E || U.event.created_at >= (E.created_at ?? 0))) return S("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const J = wt(F?.ok ? F.entries : [], h, m);
    if (!J) return S("That changes nothing: they are already as asked. Nothing was changed.");
    const X = x.name || "an account with no name", z = P.d, le = M === "user-allow" ? "guest" : "block", K = !v, ce = [
      `${X} (${m.slice(0, 8)}…${m.slice(-4)})`,
      `Your ${le} list for ${z} will name ${J.length} ${J.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...K ? [`No ${le} list for ${z} was found${U.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${X}.`] : []
    ], Z = { what: "list", id: a.id, world: k, scope: M, after: J, ...E?.created_at !== void 0 ? { replaces: E.created_at } : {}, ask: { world: k, change: h, key: m, list: v } };
    return u.say({
      t: "confirm",
      id: a.id,
      confirm: N.issue(Z),
      what: "list",
      title: { allow: `Let ${X} into ${z}?`, unallow: `Take ${X} off the list for ${z}?`, block: `Block ${X} from ${z}?`, unblock: `Unblock ${X} in ${z}?` }[h],
      words: ce,
      ...K ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      _ = null, l = null, r.clear(), B = null, I(!1);
    },
    async handle(n) {
      const a = u.signer();
      if (!a) return b(n.id);
      try {
        if (n.t === "walletState") return u.say({ ...fe(await q(a)), id: n.id });
        if (n.t === "walletReceive") {
          const h = await q(a), m = n.mint ?? h.state().mints[0];
          if (!m || !h.state().mints.includes(m)) return b(n.id, "Add a mint on BitLogin's own page first.");
          const v = await h.fund(m, n.sats);
          return r.set(v.quote, v), u.say({ t: "invoice", id: n.id, invoice: v.invoice, quote: v.quote, sats: v.amount });
        }
        if (n.t === "walletClaim") {
          const h = await q(a), m = r.get(n.quote);
          if (!m) return b(n.id);
          const v = await h.claim(m);
          return v && r.delete(n.quote), u.say({ ...fe(h), id: n.id, claimed: v });
        }
        if (n.t === "walletSend" || n.t === "pay") return await A(a, n.id, n.invoice);
        if (n.t === "buy") return await V(a, n.id, n.listing);
        if (n.t === "propose") return await Oe(a, n.id, n.event);
        if (n.t === "guests") return await ve(a, n);
        if (n.t === "walletToken") return b(n.id);
        if (n.t === "walletTake") {
          const h = await q(a), { getTokenMetadata: m } = await import("./bitlogin-shared-BooorIKj.js"), v = m(n.token);
          if (!h.state().mints.includes(v.mint)) return b(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const M = { what: "take", id: n.id, token: n.token, sats: Number(v.amount), mint: v.mint };
          return u.say({ t: "confirm", id: n.id, confirm: N.issue(M), what: "take", sats: M.sats, mint: M.mint });
        }
        if (n.t === "filesList") return u.say({ t: "files", id: n.id, files: await Te(a) });
        if (n.t === "file-pick") {
          const h = await Te(a);
          return u.say({ t: "confirm", id: n.id, confirm: N.issue({ what: "pick", id: n.id, files: h.map((m) => m.id) }), what: "pick", files: h });
        }
        if (n.t === "fileOpen") {
          const m = await (await se(a)).get(n.file);
          return u.say({ t: "file", id: n.id, name: m.name, type: m.type, bytes: m.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await re(a, n);
        const o = N.answer(n.confirm, n.yes);
        if (!o) return b(n.id, "Nothing was done.");
        if (o.what === "pay") {
          const h = await (await q(a)).pay(o.quoted);
          return ae(a, h.paid + h.fee), u.say({ t: "paid", id: n.id, ...h.preimage ? { preimage: h.preimage } : {} });
        }
        if (o.what === "buy") return await oe(a, n.id, o);
        if (o.what === "delete") {
          const h = u.pubkey?.() ?? null, v = (await a.vrDelete(o.ids, o.reason)).event, M = v ? v.tags.filter((R) => R[0] === "e").map((R) => R[1]) : [];
          return !v || !_e(v) || v.pubkey !== h || v.kind !== 5 || JSON.stringify(M) !== JSON.stringify(o.ids) || v.tags.some((R) => R[0] === "a") ? b(n.id, "Nothing was done.") : u.say({ t: "signed", id: n.id, event: v });
        }
        if (o.what === "sign") {
          const h = u.pubkey?.() ?? null, m = await a.signEvent({ kind: o.event.kind, content: o.event.content, tags: o.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return _e(m) && m.pubkey === h && m.kind === o.event.kind && m.content === o.event.content && JSON.stringify(m.tags) === JSON.stringify(o.event.tags) && Math.abs(m.created_at - Date.now() / 1e3) < 600 ? u.say({ t: "signed", id: n.id, event: m }) : b(n.id, "Nothing was done.");
        }
        if (o.what === "list") {
          const h = u.pubkey?.() ?? null, m = await a.guests.sign(o.world, o.scope, o.after, o.replaces);
          return !h || !it(m, { pubkey: h, ...o.ask, now: Date.now() / 1e3 }) ? b(n.id, "Nothing was done.") : u.say({ t: "signed", id: n.id, event: m });
        }
        if (o.what === "pick") {
          if (!n.file || !o.files.includes(n.file)) return b(n.id, "Nothing was done.");
          const h = await (await se(a)).get(n.file);
          return u.say({ t: "file", id: n.id, name: h.name, type: h.type, bytes: h.bytes });
        }
        if (o.what === "take") {
          const h = await q(a);
          return await h.receive(o.token), u.say({ ...fe(h), id: n.id });
        }
        const y = await se(a), S = await y.worldFolder(u.site()), k = await y.put(S.id, { name: o.name, type: o.type, bytes: o.bytes }, { private: o.private });
        return u.say({ t: "file-saved", id: n.id, name: k.name, size: k.size, private: !!k.key });
      } catch (o) {
        return b(n.id, String(o?.message || He).slice(0, 200));
      }
    }
  };
}
function nn(u) {
  let _ = null;
  return {
    for(l, p) {
      if (!_ || _.nonce !== l || _.from !== p) {
        const r = u(), N = { nonce: l, from: p, key: r };
        _ = N, r.catch(() => {
          _ === N && (_ = null);
        });
      }
      return _.key;
    },
    forget() {
      _ = null;
    }
  };
}
const an = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, sn = { follows: "People", messages: "Messages", items: "Your bag" }, rn = "It may", on = "Worth a second look", ln = { burst: 10, perMs: 6e4, hourly: 60 }, cn = 5 * 6e4;
function yn(u = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const _ = location.origin;
  let l = Je(location.ancestorOrigins?.[0] ?? ""), p = null, r = null, N = null, b = null, C = !1, Y = null, $ = null, I = 0, B = !1, ie = !1, ae = !1, q = O();
  const se = { burst: me.passBurst, perMs: me.perMs, hourly: me.passHourly };
  let fe = O(se), A = null, re = null, Te = !1, V = [], oe = [], Oe = null;
  const ve = st();
  let n = null;
  const a = O(Q);
  let o = !1, y = { quiet: O(ge.quiet), public: O(ge.public), sensitive: O(ge.sensitive), read: O(ge.read) };
  const S = (c = [], t = []) => ({
    quiet: O(ge.quiet),
    public: O(ge.public, c),
    sensitive: O(ge.sensitive, t),
    read: O(ge.read)
  });
  let k = null;
  const h = { look: O(Q), sign: O(Q), wallet: O(Q), pay: O(Q), tip: O(Q), buy: O(Q), guests: O(ln), save: O(Q), pick: O(Q), post: O(Q), follow: O(Q) }, m = () => {
    if (!k) return;
    clearTimeout(k.timer);
    const { id: c } = k;
    k = null, l && window.parent.postMessage(We({ t: "refused", id: c }), l);
  };
  let v = null;
  const M = nn(() => K().then((c) => c.beginHandoff()));
  let R = null, P = !1, F = null;
  const U = at(_) ? yt(document.documentElement.dataset.unlockService) : null, x = U ? [...Ke, U] : Ke;
  let E = [];
  const J = () => {
    B && r && l && p?.holdReceipts(l, E).catch(() => {
    });
  }, X = async () => {
    E = [], !(!r || !l || !p) && (E = Ie(await p.heldReceipts(l).catch(() => []), r, x));
  }, z = () => {
    E = [];
  }, le = (c) => r ? Ft(E.map((t) => Ce(t, x)).filter((t) => !!t), { buyer: r, listing: c, now: Date.now() / 1e3 }) : null, K = async () => {
    if (p) return p;
    const c = await Ze(u);
    return p ? (c.destroy(), p) : (c.onSignedOut(() => {
      p === c && (we(cn), w(s()));
    }), c.onTakenBack(() => {
      p === c && (we(), w(s()));
    }), p = c);
  };
  let ce = null;
  const Z = () => {
    const c = ce;
    ce = null, c && c.watchTakenBack(!1).catch(() => {
    });
  }, ee = () => {
    if (document.visibilityState !== "visible" || !p || !r || !B || L || !l || N) return Z();
    ce !== p && (ce = p, p.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? ee() : Z());
  const Pe = () => {
    m(), Z(), r = null, Y = null, $ = null, I = 0, B = !1, A = null, E = [], N = null, b = null, C = !1;
  }, we = (c) => {
    Pe();
    const t = p;
    p = null, M.forget(), c && t ? setTimeout(() => t.destroy(), c) : t?.destroy();
  }, D = async (c = !1) => {
    const t = p;
    if (!t || !r || !B || !l) return;
    const e = await t.checkTakenBack(l, c).catch(() => "ok");
    if (!(e === "ok" || p !== t)) {
      if (e === "vr-off")
        return C = !1, W.reset(), w(s());
      we(), w(s());
    }
  };
  let Ee = null;
  const Ne = O(Q), te = () => {
    m(), Z();
    const c = p, t = l, e = be(l) || void 0;
    return p = null, r = null, Y = null, $ = null, I = 0, B = !1, A = null, V = [], L = !1, N = null, b = null, C = !1, z(), c ? (t ? c.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (c.destroy(), de())) : Promise.resolve();
  };
  let Me = null, pe = !1, L = !1, Re = null;
  const j = async (c = !1) => {
    if (!l) return;
    const t = await (await K()).restoreSignerGrant(l, be(l) || void 0, c, pe, It);
    t && (ie = t.visitor === !0, ae = ie && t.noAsk === !0, L = t.guest === !0, N = t.deviceGrant ?? null, C = t.vr === !0, Oe = t.family ?? t.memberOf ?? null, b = t.devicePubkey ?? null, r = t.pubkey, Y = t.name ?? null, $ = t.profile ?? null, I = t.until, B = !L && !ie, A = t.permissions ?? null, V = A ? [] : t.more ?? [], A ? y = S(t.signed, t.signedSensitive) : q = O(me, t.signed), t.check === "overdue" ? await D() : t.check === "due" && D(), fe = O(se, t.signedPass), await X(), ee());
  }, ne = async () => {
    if (!l) return;
    const c = await K();
    if (!await c.onOwnStorage()) return;
    const t = be(l) || void 0;
    let e = null;
    try {
      const g = await c.liftReady(l, t);
      if (!g.to) return;
      e = await Ze({ ...u, ownStorage: !1 });
      const H = await e.liftSeal({ site: l, ...t ? { family: t } : {}, to: g.to, grant: g.grant, familyGrant: g.familyGrant, guest: g.guest });
      if (!H) return;
      const f = await c.liftOpen({ site: l, ...t ? { family: t } : {}, sealed: H });
      await e.liftDone({ site: l, ...t ? { family: t } : {}, kept: f.kept, guest: f.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, ke = () => Me ??= (async () => {
    try {
      await ne().catch(() => {
      }), await j(), Re = r ? null : await (await K()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), w = (c) => {
    l && window.parent.postMessage(We(c), l);
  }, he = async (c = !1) => {
    W.reset(), c ? Pe() : we(), L = !1, ie = !1, ae = !1, V = [], Me = null, await ke();
  };
  let ye = null;
  const de = () => {
    l && ye?.postMessage({ site: l });
  };
  Yt().catch(() => null).then((c) => {
    const t = c?.BroadcastChannel ? c.BroadcastChannel(et) : typeof BroadcastChannel > "u" ? null : new BroadcastChannel(et);
    t && (ye = t, ye.onmessage = (e) => {
      if (!l || !Me) return;
      const g = e.data;
      if (g?.account === !0) return void he(!0).then(() => w(s()));
      g?.site === l && he().then(() => w(s()));
    });
  });
  const De = () => !!r && !N && !A && !!l && Vt(be(l)) && (L || C && Oe === be(l)), $e = async () => {
    ie && (ae = !0, await p?.noAskSet().catch(() => !1));
  }, s = (c) => (r && Date.now() / 1e3 >= I && te(), {
    t: "state",
    ...c ? { id: c } : {},
    unlocked: !!r,
    ...r ? { pubkey: r, until: I, remembered: B } : {},
    ...r && L ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...r && ($?.name || Y) ? { name: $?.name || Y } : {},
    ...r && $?.picture ? { picture: $.picture } : {},
    ...r && $?.about ? { about: $.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...r && !L && $?.banner ? { banner: $.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...r && A ? { permissions: A } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...r && !A && V.length ? { more: V } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...A ? {} : { offers: [...Bt] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!r && Re ? { known: Re } : {},
    ...r && N ? { device: !0 } : {},
    ...r && C ? { vr: Kt.filter((t) => (t !== "buy" || Ye(_)) && (t !== "lists" || qe)) } : {},
    ...De() ? { allowInVr: !0 } : {}
  }), W = tn({
    signer: () => p,
    site: () => l,
    say: w,
    pubkey: () => r,
    services: () => x,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (c) => le(c) !== null,
    tookReceipt: (c, t) => {
      const e = Ce(c, x);
      return !r || !e || !Xe(e, { buyer: r, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (E = Ie([e.event, ...E.filter((g) => g.id !== e.event.id)], r, x), J(), !0);
    }
  }), Ue = async (c) => {
    const t = Je(c.origin);
    if (!t || (l ||= t, t !== l)) return;
    const e = mt(c.data);
    if (!e || e.t === "buy" && !Ye(_)) return;
    if (await ke(), e.t === "state") return w(s(e.id));
    if (e.t === "lock")
      return await te(), w(s(e.id));
    if (e.t === "wantFamily")
      return o = !!e.family && e.family === be(l) && gt(e.family), e.guest && o && !r && !Re && await j(!0).catch(() => {
      }), w({ ...s(e.id), familyTaken: o, ...e.guest ? { guestTaken: o && L && !!r } : {} });
    if (e.t === "wantMore")
      return oe = e.more, w(s(e.id));
    if (e.t === "want") {
      const i = ze(l, e.permissions);
      return re = i ? e.permissions : null, Te = !i, i && !pe && (pe = !0, A || await he()), w({ ...s(e.id), taken: i });
    }
    if (e.t === "pairCancel")
      return Ee?.id, e.id, w(s(e.id));
    if (e.t === "pair")
      return w({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const i = (d) => w({ t: "refused", id: e.id, ...d ? { why: d } : {} });
      if (!l || !(e.t === "carrySeal" ? vt : kt).includes(l)) return i("address");
      try {
        const d = await K();
        if (e.t === "carryReady") return w({ t: "carryTo", id: e.id, to: await d.carryReady(l) });
        if (e.t === "carrySeal") return w({ t: "carrySealed", id: e.id, sealed: await d.carrySeal(l, e.to) });
        const T = await d.carryOpen(l, e.sealed);
        return w({ t: "carried", id: e.id, pubkey: T });
      } catch (d) {
        const T = d.code;
        return i(typeof T == "string" && T.startsWith("carry-") ? T.slice(6) : void 0);
      }
    }
    const g = () => w({ t: "refused", id: e.id });
    if (r && Date.now() / 1e3 >= I && te(), !p || !r) return g();
    if (N && e.t !== "pass") return w({ t: "refused", id: e.id, words: Ht });
    if (e.t === "vrOff")
      return C && (C = !1, W.reset(), await p.vrOff().catch(() => {
      }), de()), w(s(e.id));
    if (e.t === "allow") {
      const i = re && pe && !L ? re : null, d = i ? [] : oe.filter((ue) => !V.includes(ue));
      if (!De() || (i ? bt(i) || !ze(l, i) : !d.length) || !a.take(Date.now())) return g();
      const T = $?.name || Y || (L ? "Guest" : ""), Le = St(r);
      n && ve.forget(n), n = ve.issue({ site: l, more: d, ...i ? { app: i } : {} });
      const Ae = i ? At(i, l) : null;
      return w({
        t: "confirm",
        id: e.id,
        confirm: n,
        what: "allow",
        site: l,
        lines: Ae ? [...Ae.ordinary.map((ue) => ({ group: rn, words: ue })), ...Ae.sensitive.map((ue) => ({ group: on, words: ue, sensitive: !0 }))] : d.map((ue) => ({ group: sn[ue], words: an[ue], ...ue === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: T || `${Le.slice(0, 12)}…`, short: `${Le.slice(0, 12)}…`, ...$?.picture ? { picture: $.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && ve.has(e.confirm)) {
      const i = e.yes && e.answer === "allow" && e.account === 1, d = ve.answer(e.confirm, i);
      if (!d && ve.has(e.confirm)) return g();
      if (!d || !De() || d.site !== l) return w(s(e.id));
      if (d.app)
        return await p.vrAllowApp(d.app).catch(() => !1) && (await he(), de()), w(s(e.id));
      try {
        V = await p.vrAllowMore(d.more);
      } catch {
        return w(s(e.id));
      }
      return oe = oe.filter((T) => !V.includes(T)), de(), w(s(e.id));
    }
    if (jt(e))
      return !C || A ? w({ t: "refused", id: e.id, words: He }) : W.handle(e);
    if (e.t === "have") {
      if (e.listings) return w({ t: "receipts", id: e.id, receipts: r ? Tt(E, e.listings, r, x, Date.now() / 1e3) : [] });
      const i = e.listing ? le(e.listing) : null;
      return w(i ? { t: "receipt", id: e.id, receipt: i.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const i = (Le, Ae) => w({ t: "refused", id: e.id, ...Le ? { why: Le } : {}, ...Ae ? { words: Ae } : {} });
      if (!r) return i();
      if (L) return i("guest");
      if (C && !A) return i(void 0, Ot.inVr);
      const d = Nt(e.look, e.model);
      if ("why" in d) return i(d.why);
      if (!h.look.take(Date.now())) return i("slow");
      m();
      const T = e.id;
      return k = { id: T, ask: { what: "look", event: Rt(d.parts, d.model, Date.now() / 1e3) }, timer: setTimeout(() => k?.id === T && m(), Ge) }, w({ t: "asking", id: T });
    }
    if (C && !A && Xt(e) && (e.t !== "guests" || qe)) {
      const i = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, d = e.t === "propose" ? je(e.event, l, Date.now() / 1e3) : null;
      return !r || e.t === "propose" && !d || !h[i].take(Date.now()) ? g() : W.handle(d ? { t: "propose", id: e.id, event: d } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const i = A && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? A ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((T) => T ? { what: "sign", event: T } : null)(je(e.event, l, Date.now() / 1e3));
      if (!i || !h[i.what].take(Date.now())) return g();
      m();
      const d = e.id;
      return k = { id: d, ask: i, timer: setTimeout(() => k?.id === d && m(), Ge) }, w({ t: "asking", id: d });
    }
    if (e.t === "encrypt" || e.t === "decrypt" || e.t === "read") {
      if (!A || e.t !== "encrypt" && !y.read.take(Date.now())) return g();
      try {
        const i = e.t === "read" ? await p.appDecryptEvent(e.event) : e.t === "encrypt" ? await p.appEncrypt(e.peer, e.text, e.scheme) : await p.appDecrypt(e.peer, e.text, e.scheme);
        return w({ t: "text", id: e.id, text: i });
      } catch {
        return g();
      }
    }
    if (e.t === "save" || e.t === "find" || e.t === "open") {
      if (A) return g();
      try {
        if (e.t === "find") return w({ t: "found", id: e.id, d: await p.worldFind(e.slot) });
        if (e.t === "open") return w({ t: "opened", id: e.id, ...await p.worldOpen(e.event) });
        const i = await p.worldSave(e.slot, e.data);
        return i.pubkey !== r ? g() : w({ t: "signed", id: e.id, event: i });
      } catch {
        return g();
      }
    }
    if (e.t === "follow") {
      if (A || !V.includes("follows")) return g();
      if (ie && !ae) {
        if (!h.follow.take(Date.now())) return g();
        m();
        const i = e.id;
        return k = { id: i, ask: { what: "follow", ...e.add ? { add: e.add } : { remove: e.remove } }, list: e.list, timer: setTimeout(() => k?.id === i && m(), Ge) }, w({ t: "asking", id: i });
      }
      try {
        const i = await p.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return i.pubkey !== r ? g() : w({ t: "signed", id: e.id, event: i });
      } catch {
        return g();
      }
    }
    if (e.t === "bagAdd") {
      if (A || !(L || V.includes("items"))) return g();
      const i = (T) => w({ t: "refused", id: e.id, why: T }), d = Dt(await Zt(l)).find((T) => T.item === e.item);
      if (!d) return i("item");
      try {
        const T = await p.worldBagAdd(e.item, e.bag, d.relays);
        return "why" in T ? i(T.why) : T.event.pubkey !== r ? g() : w({ t: "bagAdded", id: e.id, event: T.event, ...T.had ? { had: !0 } : {} });
      } catch {
        return g();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (A) return g();
      try {
        const i = e.t === "score" ? await p.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await p.worldAchieve(e.world, e.achievement, e.title);
        return i.pubkey !== r ? g() : w({ t: "signed", id: e.id, event: i });
      } catch {
        return g();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (A || !V.includes("messages")) return g();
      try {
        if (e.t === "messagesAuth") {
          if (L) return g();
          const d = await p.messagesAuth(e.relay, e.challenge);
          return d.pubkey !== r || d.kind !== 22242 ? g() : w({ t: "signed", id: e.id, event: d });
        }
        if (e.t === "unwrap") return w({ t: "message", id: e.id, message: await p.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const d = await p.worldReach(e.relays);
          return d.pubkey !== r ? g() : w({ t: "signed", id: e.id, event: d });
        }
        const i = await p.worldSeal(e.to, e.text);
        return i.message.pubkey !== r || i.seals.some((d) => d.pubkey !== r) ? g() : w({ t: "sealed", id: e.id, message: i.message, seals: i.seals });
      } catch {
        return g();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (A) return g();
      try {
        if (e.t === "sessionsAuth") {
          const d = await p.sessionsAuth(e.relay, e.challenge);
          return d.pubkey !== r || d.kind !== 22242 ? g() : w({ t: "signed", id: e.id, event: d });
        }
        if (e.t === "sessionsSeal") {
          const d = await p.sessionsSeal(e.to, e.text, e.replyTo);
          return d.message.pubkey !== r || d.seals.some((T) => T.pubkey !== r) ? g() : w({ t: "sessionsSealed", id: e.id, message: d.message, seals: d.seals });
        }
        const i = await p.sessionsOpen(e.event);
        return "refused" in i ? w({ t: "refused", id: e.id, ...i.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : w({ t: "sessionsMessage", id: e.id, message: i.message });
      } catch {
        return g();
      }
    }
    if (e.t === "pass") {
      if (!Lt(A) || e.session === r || !fe.take(Date.now())) return g();
      try {
        const i = await p.roomPass(e.session);
        if (i.pubkey !== (N ? b : r)) return g();
        w({ t: "signed", id: e.id, event: i, ...N ? { device: N } : {} }), p.touchSignerGrant(l, q.times(), void 0, fe.times()).catch(() => {
        });
      } catch {
        g();
      }
      return;
    }
    const H = Date.now(), f = A ? _t(A, e.event, l, H / 1e3) : L ? Pt(e.event, l, H / 1e3) : Et(e.event, l, H / 1e3);
    if (!f) return g();
    if (ie && !ae && !A && !L && f.kind === 1) {
      if (!h.post.take(H)) return g();
      m();
      const i = e.id;
      return k = { id: i, ask: { what: "post", event: f }, timer: setTimeout(() => k?.id === i && m(), Ge) }, w({ t: "asking", id: i });
    }
    const G = A ? Mt(f.kind) : null;
    if (!(G ? y[G] : q).take(H)) return g();
    try {
      const i = await p.signEvent(f);
      if (i.pubkey !== r) return g();
      w({ t: "signed", id: e.id, event: i }), G ? G !== "quiet" && p.touchSignerGrant(l, y.public.times(), y.sensitive.times()).catch(() => {
      }) : p.touchSignerGrant(l, q.times()).catch(() => {
      });
    } catch {
      g();
    }
  }, ot = async (c, t, e) => {
    if (t.app && t.app.site !== l || t.site && t.site !== l) throw new Error("for another site");
    if (t.family && t.family !== be(l)) throw new Error("for another family");
    $ = t.profile ?? null, L = !1, N = t.deviceGrant ?? null, C = t.vr === !0, Oe = t.family ?? null, b = t.devicePubkey ?? null, A = t.app?.permissions ?? null, V = A || t.family ? [] : t.more ?? [], y = S(), r = t.pubkey, Y = e ?? null, q = O(), fe = O(se), m(), z();
    const g = Math.floor(Date.now() / 1e3);
    I = t.remember ? V.includes("messages") ? g + me.messagesSec : me.openUntil : g + me.visitSec, N && (I = Math.min(I, Number(N.tags.find((H) => H[0] === "expiration")?.[1]) || 0)), B = t.remember === !0 && await c.keepSignerGrant({ site: l, until: I, ...Y ? { name: Y } : {} }).catch(() => !1), P = t.remember === !0 && !B, de(), B || (I = Math.min(I, Math.floor(Date.now() / 1e3) + me.visitSec)), J();
  }, lt = async (c) => {
    const t = $t(c.data);
    if (!t || !c.source) return;
    const e = (f) => c.source.postMessage(Wt(f), _);
    if (t.t === "hello") {
      if (!l) return;
      await ke();
      try {
        const f = await M.for(t.nonce, c.source);
        v = { nonce: t.nonce, from: c.source }, F = v, e({ t: "frame", nonce: t.nonce, world: l, recipient: f, ...L && r ? { guest: !0 } : {}, ...C && r ? { vr: !0 } : {}, ...re ? { wants: re } : {}, ...Te ? { turnedDown: !0 } : {}, ...!re && oe.length ? { more: oe } : {}, ...!re && r && !A && V.length ? { has: V } : {}, ...o && !oe.length ? { family: !0 } : {}, ...r && k ? { ask: k.ask, pubkey: r } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!v || v.nonce !== t.nonce || v.from !== c.source || t.world !== l) return;
      const f = k;
      if (!f || !r) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(f.timer), k = null;
      let G = { t: "refused", id: f.id };
      if (f.ask.what === "wallet" && Qe(t.wallet) && (G = { t: "wallet", id: f.id, uri: Qe(t.wallet) }), f.ask.what === "pay" && t.paid?.invoice === f.ask.invoice && (G = { t: "paid", id: f.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), f.ask.what === "tip" && t.tipped?.sats === f.ask.sats && (G = { t: "paid", id: f.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), f.ask.what === "buy" && t.bought) {
        const i = Ce(t.bought.receipt, x);
        Xe(i, { buyer: r, listing: f.ask.listing, now: Date.now() / 1e3 }) && (G = { t: "bought", id: f.id, receipt: i.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, E = Ie([i.event, ...E.filter((d) => d.id !== i.event.id)], r, x), J());
      }
      if (f.ask.what === "guests" && t.listed && it(t.listed, { pubkey: r, world: f.ask.world, change: f.ask.change, key: f.ask.key, list: f.ask.list, now: Date.now() / 1e3 }) && (G = { t: "signed", id: f.id, event: t.listed }), f.ask.what === "save" && t.saved && (G = { t: "file-saved", id: f.id, ...t.saved }), f.ask.what === "pick" && t.file && (G = { t: "file", id: f.id, ...t.file }), f.ask.what === "look" && t.event) {
        const i = t.event, d = f.ask.event;
        _e(i) && i.pubkey === r && i.kind === d.kind && i.content === "" && JSON.stringify(i.tags) === JSON.stringify(d.tags) && Gt(i) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && (G = { t: "signed", id: f.id, event: i });
      }
      if (f.ask.what === "post" && t.event) {
        const i = t.event, d = f.ask.event;
        _e(i) && i.pubkey === r && i.kind === d.kind && i.content === d.content && JSON.stringify(i.tags) === JSON.stringify(d.tags) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && (G = { t: "signed", id: f.id, event: i }, t.noAsk && await $e());
      }
      if (f.ask.what === "follow" && t.confirmed && p)
        try {
          const i = await p.worldFollow(f.list, f.ask.add ? { add: f.ask.add } : { remove: f.ask.remove });
          i.pubkey === r && (G = { t: "signed", id: f.id, event: i }, t.noAsk && await $e());
        } catch {
        }
      if (f.ask.what === "sign" && t.event) {
        const i = t.event, d = f.ask.event;
        _e(i) && i.pubkey === r && i.kind === d.kind && i.content === d.content && JSON.stringify(i.tags) === JSON.stringify(d.tags) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && (G = { t: "signed", id: f.id, event: i });
      }
      return w(G), e({ t: "done", nonce: t.nonce, ok: G.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed && !t.confirmed });
    }
    if (t.t === "held") {
      if (!F || F.nonce !== t.nonce || F.from !== c.source || t.world !== l || !r) return;
      E = Ie(t.receipts, r, x), J();
      return;
    }
    if (t.t === "guestSeal") {
      if (!v || v.nonce !== t.nonce || v.from !== c.source || t.world !== l) return;
      const f = L && r && Ne.take(Date.now()) ? await (await K()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: f });
    }
    if (t.t !== "grant") return;
    if (R && R.from === c.source && R.nonce === t.nonce && R.payload === t.sealed.payload) {
      const f = await R.ok;
      return e({ t: "done", nonce: t.nonce, ok: f.ok, ...f.ok && f.forVisit ? { forVisit: !0 } : {} });
    }
    if (!v || v.nonce !== t.nonce || v.from !== c.source || t.world !== l) return;
    v = null;
    const g = (async () => {
      try {
        const f = await K();
        return await ot(f, await f.acceptHandoff(t.sealed), t.name), { ok: !0, forVisit: P };
      } catch {
        return te(), { ok: !1, forVisit: !1 };
      }
    })();
    R = { from: c.source, nonce: t.nonce, payload: t.sealed.payload, ok: g };
    const H = await g;
    e({ t: "done", nonce: t.nonce, ok: H.ok, ...H.ok && H.forVisit ? { forVisit: !0 } : {} }), w(s());
  }, xe = (c) => {
    if (c.source === window.parent) return void Ue(c);
    c.origin === _ && c.source !== window && lt(c);
  };
  window.addEventListener("message", xe);
  const ct = setInterval(() => void D(), 36e5);
  return l && (window.parent.postMessage(We({ t: "ready" }), l), ke().then(() => {
    r && w(s());
  })), {
    embedded: !0,
    stop() {
      clearInterval(ct), window.removeEventListener("message", xe), te();
    }
  };
}
export {
  yn as startEmbeddedSigner
};
