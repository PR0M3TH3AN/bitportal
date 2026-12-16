import { z as Pe, a4 as it, o as ct, y as at, a5 as dt, a6 as ut, a7 as ft, P as wt, a8 as pt, w as Je, a9 as O, aa as ye, l as ht, U as Ke, ab as We, ac as yt, A as Ye, O as mt, ad as ze, ae as gt, af as vt, ag as kt, ah as bt, ai as St, aj as At, ak as Tt, B as Ot, I as $e, D as Nt, al as je, am as Rt, an as Dt, ao as Lt, ap as _t, aq as Pt, ar as Et, as as Mt, at as Qe, k as Ce, p as Xe, au as Ge, C as $t, av as Gt, aw as It, ax as Bt, ay as X, a as Vt, az as me, aA as Ft } from "./bitlogin-shared-BbUOttxC.js";
import { c as Ze } from "./bitlogin-shared-B0iny9iS.js";
import { d as Wt, V as Ie, k as Ct, S as et, F as qt } from "./bitlogin-shared-DJvYI0CN.js";
import { d as tt, f as Ae } from "./bitlogin-shared-BlybaYHt.js";
import { c as Ht, r as Ut, a as st, V as xt, b as qe, d as Jt } from "./bitlogin-shared-Da2ck5dr.js";
import { g as Kt } from "./bitlogin-shared-B4PX-w19.js";
const He = "Do this on BitLogin's own page.", Yt = /* @__PURE__ */ new Set(["walletState", "walletReceive", "walletClaim", "walletSend", "walletToken", "walletTake", "filesList", "fileOpen", "fileSave", "confirmed"]), zt = (u) => Yt.has(u.t), jt = /* @__PURE__ */ new Set(["buy", "pay", "file-save", "file-pick", "propose", "guests"]), Qt = (u) => jt.has(u.t), Te = (u) => `${u.toLocaleString("en-US")} ${u === 1 ? "sat" : "sats"}`, Be = (u) => {
  try {
    return new URL(u).host;
  } catch {
    return u;
  }
};
function Xt(u) {
  const _ = rt ?? (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null);
  return _ ? Ve.readWorldFile(_, u) : Promise.resolve(null);
}
const Ve = Ht(typeof location > "u" ? "" : location.origin);
let nt = !1, rt = null;
function Zt() {
  nt || typeof globalThis.fetch != "function" || (nt = !0, rt = globalThis.fetch.bind(globalThis), globalThis.fetch = Ve.wrap(globalThis.fetch.bind(globalThis)), Ut(globalThis));
}
function en(u) {
  Zt();
  let _ = null, o = null, p = [];
  const s = /* @__PURE__ */ new Map(), N = st(), b = (n, a = He) => u.say({ t: "refused", id: n, words: a }), C = () => (u.services?.() ?? []).map((n) => n.endpoint), j = () => u.lists?.() ?? qe, G = () => j() ? { site: u.site() } : {}, B = (n) => Ve.set(n ? { vr: !0, signedIn: !!u.signer(), mints: _?.state().mints ?? [], servers: p, services: C(), ...G() } : null);
  let V = null;
  const ae = async (n) => (V && Date.now() - V.at < 6e4 || (V = { sats: await n.pay.settings().then((a) => a.limitSats).catch(() => wt.default), at: Date.now() }), V.sats), se = (n, a) => a > 0 && setTimeout(() => void n.vrNotice(a).catch(() => {
  }), 0), q = async (n) => {
    const { createEcashWallet: a } = await import("./bitlogin-shared-DuNgoTZO.js"), r = await n.ecash.load();
    Ve.set({ vr: !0, signedIn: !0, mints: r.mints, servers: p, services: C(), ...G() });
    const y = _ ?? a(n.ecash);
    return await y.open({ check: !1 }), _ = y, y;
  }, re = async (n) => {
    if (o) return o;
    const { createFiles: a } = await import("./bitlogin-shared-DA074vEC.js").then((y) => y.f);
    p = await n.drive.servers().then((y) => Array.isArray(y) ? y : y?.mine ?? []).catch(() => []), B(!0);
    const r = a(n.drive, { confirmPay: async () => !1 });
    return await r.open(), o = r, r;
  }, pe = (n) => {
    const a = n.state();
    return { t: "wallet-state", balance: n.balance(), mints: a.mints.map((r) => ({ mint: r, sats: a.tokens.filter((y) => y.mint === r).reduce((y, S) => y + S.proofs.reduce((k, h) => k + h.amount, 0), 0) })) };
  }, A = async (n, a, r) => {
    const S = await (await q(n)).quote(r), k = await ae(n);
    if (ct(S.amount, k)) return b(a, `That is over the ${Te(k)} a site may ask for at once. Do this on BitLogin's own page.`);
    const h = { what: "pay", id: a, quoted: S, sats: S.amount, fee: S.feeReserve };
    return u.say({ t: "confirm", id: a, confirm: N.issue(h), what: "pay", sats: S.amount, fee: S.feeReserve });
  }, oe = async (n, a) => {
    await re(n);
    const r = { what: "save", id: a.id, name: a.name, type: a.type, bytes: a.bytes, private: a.private };
    return u.say({ t: "confirm", id: a.id, confirm: N.issue(r), what: "save", name: a.name, size: a.bytes.length, private: a.private });
  }, Re = async (n) => (await (await re(n)).open()).folders.flatMap((r) => (r.files ?? []).map((y) => ({ id: y.id, name: y.name, size: y.size, type: y.type, private: !!y.key, folder: r.name }))), F = async (n, a, r) => {
    const y = u.pubkey?.() ?? null, S = u.services?.() ?? [];
    if (!y || S.length === 0) return b(a);
    const [{ bestReceipt: k, readListing: h, readReceipt: m, receiptGood: v, underFloor: $, LEAST_PRICE_SATS: R }, { createUnlockClient: P, holdToListing: W, newOrderKey: U }] = await Promise.all([import("./bitlogin-shared-BbUOttxC.js").then((d) => d.dc), import("./bitlogin-shared-B2vecU54.js")]);
    B(!0);
    const x = u.site(), M = { pubkey: y, auth: (d) => n.pay.auth(d), open: (d, z) => n.nip44Decrypt(d, z) }, J = S.map((d) => ({ service: d, client: P(d, M) })), ee = Promise.all(J.map(({ client: d }) => d.policy().catch(() => null))), Q = () => Date.now() / 1e3;
    let ce = !1;
    const K = (d, z, Ue) => z === x && u.tookReceipt?.(d, r) ? (u.say({ t: "bought", id: a, receipt: d }), !0) : (u.showsElsewhere?.() ?? xt) && u.holds?.(r) && u.tookReceipt?.(d, r) ? (u.say({ t: "bought", id: a, receipt: d }), !0) : (ce = !0, !1), de = (await n.pay.receipts()).receipts.map((d) => ({ receipt: m(d.event, S), via: d.via, title: d.title })).filter((d) => d.receipt?.buyer === y), te = k(de.filter((d) => d.receipt.listing === r).map((d) => d.receipt), { buyer: y, listing: r, now: Q() });
    if (te) {
      const d = de.find((z) => z.receipt.event.id === te.event.id);
      if (K(te.event, d?.via ?? "", d?.title ?? "")) return;
    }
    const ne = await ee, Oe = typeof document < "u" && at(location.origin) ? (document.documentElement.dataset.listingRelays ?? "").split(",").map((d) => d.trim()).filter(Boolean).slice(0, 3) : [], ve = await n.pay.listing(r, [...Oe, ...ne.flatMap((d) => d?.relays ?? [])]), D = h(ve.event, r, S);
    if (!D) return b(a, ve.event ? "This world asked to sell something BitLogin can't check: its listing isn't signed by its seller, or names a service BitLogin doesn't buy from. Nothing was spent." : ve.answered ? "This world asked to sell something no relay knows of. Nothing was spent." : "No relay answered just now, so this couldn't be looked up. Nothing was spent.");
    if (D.shared) return b(a, "This is sold with its price shared between several people. Do this on BitLogin's own page.");
    if ($(D)) return b(a, `This is listed at ${Te(D.priceSats)}, under the ${Te(R)} that is the least anything in a world is sold for. Nothing was spent.`);
    const Ee = J.findIndex(({ service: d }) => d.pubkey === D.service.pubkey), ue = ne[Ee];
    if (!ue) return b(a, `${Be(D.service.endpoint)}, which sells this, didn't answer. Nothing was spent.`);
    if (ue.sandbox) return b(a, "This names a test service, which is tried only on BitLogin's own page. Nothing was spent.");
    const he = J[Ee].client, L = (await he.receipts().catch(() => [])).find((d) => d.status === "active" && v(d.receipt, { buyer: y, listing: D.coordinate, now: Q() }));
    if (L && (await n.pay.keep([{ event: L.receipt.event, title: D.title, via: "" }]).catch(() => null), K(L.receipt.event, "", D.title)))
      return;
    const fe = await q(n);
    let Z = (await n.pay.settings().catch(() => ({ orders: [] }))).orders.find((d) => d.listing === D.coordinate && d.service === D.service.endpoint) ?? null, Y = null;
    try {
      Y = Z ? await he.resume(D, Z.order) : null, Z && !Y && (await n.pay.dropOrder(Z.order).catch(() => null), Z = null);
    } catch (d) {
      if (d?.code !== "withdrawn") throw d;
      return Z && await n.pay.dropOrder(Z.order).catch(() => null), b(a, `${Z?.title || D.title} was withdrawn by its seller, and can't be finished. Anything you paid toward it went to the seller or to ${Be(D.service.endpoint)}, and can't be taken back from here: ask the seller.`);
    }
    const w = Z?.key ?? U();
    try {
      Y ??= await he.quote(D, w, "");
    } catch (d) {
      if (ce) return b(a, "This isn't for sale just now. Nothing was spent.");
      throw d;
    }
    if (W(Y, D, { client: "", ...y ? { buyer: y } : {}, fee: ue.fee }), fe.state().mints.length === 0) return b(a, "You have no ecash wallet yet. Add a mint on BitLogin's own page first.");
    const ke = Y.legs.filter((d) => d.status !== "settled"), be = /* @__PURE__ */ new Map();
    let ie = 0;
    for (const d of ke) {
      const z = await fe.quote(d.invoice);
      if (z.amount !== d.sats) return b(a, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
      be.set(d.hash, z), ie += z.feeReserve;
    }
    const Se = ke.reduce((d, z) => d + z.sats, 0);
    if (fe.balance() < Se + ie) return b(a, `This needs up to ${Te(Se + ie)}, and you hold ${Te(fe.balance())}. Add sats, then ask again.`);
    const Me = await n.pay.profile(D.seller).catch(() => ({ name: "" })), E = { what: "buy", id: a, listing: D, plan: Y, client: he, key: w, quotes: be, ...ce ? { held: !0 } : {} };
    return u.say({
      t: "confirm",
      id: a,
      confirm: N.issue(E),
      what: "buy",
      title: D.title,
      seller: Me.name,
      sellerKey: D.seller,
      // What is still to pay, the whole price, and the most the mint may keep for routing.
      sats: Se,
      total: Y.totalSats,
      fee: ie,
      service: Be(D.service.endpoint),
      mint: Be([...be.values()][0]?.mint ?? ""),
      lasts: D.termSeconds ?? 0,
      lines: Y.legs.map((d) => ({ role: d.role, sats: d.sats, paid: d.status === "settled", ...d.label ? { label: d.label } : {} }))
    });
  }, le = async (n, a, r) => {
    if (r.held) return b(a);
    const { completePurchase: y } = await import("./bitlogin-shared-B2vecU54.js"), { listing: S, plan: k, client: h } = r, m = u.site(), v = await q(n);
    try {
      await n.pay.keepOrder({ listing: S.coordinate, order: k.order, key: r.key, service: S.service.endpoint, title: S.title, via: m, client: "" });
    } catch {
      return b(a, "This purchase couldn't be written down first, so nothing was paid. Ask again.");
    }
    let $ = 0;
    try {
      const R = await y({
        client: h,
        listing: S,
        plan: k,
        pay: async (P) => {
          const W = r.quotes.get(P.hash) ?? await v.quote(P.invoice);
          if (W.amount !== P.sats) throw new Error("A part of the payment plan changed. Nothing more was spent.");
          const U = await v.pay(W);
          return $ += U.paid + U.fee, U;
        }
      });
      return await n.pay.keep([{ event: R.receipt.event, title: S.title, via: m }]).catch(() => null), await n.pay.dropOrder(k.order).catch(() => null), se(n, $), u.tookReceipt?.(R.receipt.event, S.coordinate) ? u.say({ t: "bought", id: a, receipt: R.receipt.event, ...R.delivery ? { delivery: R.delivery } : {} }) : b(a, "It is paid, and its receipt is kept with your account. Ask again from the world.");
    } catch (R) {
      se(n, $);
      const P = R;
      return P?.name === "PartPaidError" && P.cause_?.code === "withdrawn" ? b(a, `${Te(P.paidSats ?? 0)} of this was paid, and then its seller withdrew it, so it can't be finished. What was paid can't be taken back from here: ask the seller.`) : P?.name === "PartPaidError" ? b(a, `${Te(P.paidSats ?? 0)} of this was paid, and the rest didn't go. You have no receipt yet, and what was paid can't be taken back from here. It is kept under Purchases on BitLogin's own page as not finished: finish it there, or ask again. What was paid is counted, and never charged twice.`) : P?.code === "receipt" || P?.code === "delivery" ? b(a, `${P.message} It is kept under Purchases on BitLogin's own page as not finished.`) : (k.legs.every((W) => W.status !== "settled") && await n.pay.dropOrder(k.order).catch(() => null), b(a, String(P?.message || "That didn't work, and nothing was paid.").slice(0, 300)));
    }
  }, De = async (n, a, r) => {
    let y = r;
    if (y.kind === 5) {
      const h = Wt(y.tags);
      if (!h) return b(a, Ie);
      const m = await n.vrDelete(h, y.content, !0), v = tt(y);
      return u.say({ t: "confirm", id: a, confirm: N.issue({ what: "delete", id: a, ids: h, reason: y.content }), what: "sign", title: v.title, warning: v.warning, words: m.lines });
    }
    let S;
    if (y.kind === 0) {
      const h = await Promise.race([n.profileContent(), new Promise((v) => setTimeout(() => v(null), 5e3))]).catch(() => null);
      if (!h?.answered) return b(a, `Your profile as it is now couldn't be read, so it can't be changed from here. Try again, or ${Ie[0].toLowerCase()}${Ie.slice(1)}`);
      S = h.content ?? "{}";
      const m = Ct(y.content, S);
      if (m === null) return b(a, Ie);
      y = { ...y, content: m };
    }
    await n.vrProposeCheck(y);
    const k = tt(y, S);
    return u.say({ t: "confirm", id: a, confirm: N.issue({ what: "sign", id: a, event: y }), what: "sign", title: k.title, warning: k.warning, words: k.lines });
  }, ge = async (n, a) => {
    const r = u.pubkey?.() ?? null, y = u.site(), S = (ne) => b(a.id, ne);
    if (!r || !j()) return b(a.id);
    B(!0);
    const { world: k, change: h, key: m } = a, v = a.list ?? null, $ = pt(h);
    let R = null;
    try {
      const ne = await fetch(`${y}/.well-known/nswp.json`, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      R = ne.ok ? await ne.json() : null;
    } catch {
      R = null;
    }
    const P = dt(R, y, k);
    if (!P) return S("This site's own file doesn't say it is that world, so its list can't be changed from here. Nothing was changed.");
    if (!P.keepers.includes(r)) return S("This account doesn't keep that world's lists, by the world's own file. Nothing was changed.");
    if (m === r) return S("You keep this world: you can't be put on or taken off its lists. Nothing was changed.");
    const W = v ? ut(v, { root: [r] }) : null;
    if (v && (!W?.ok || W.subject !== k || W.scope !== $)) return S("The list this world handed over isn't your list for it. Nothing was changed.");
    const [U, x] = await Promise.all([n.guests.find(k, $).catch(() => ({ event: null, answered: !1 })), n.pay.profile(m).catch(() => ({ name: "" }))]), M = v;
    if (U.event && (!M || U.event.id !== M.id) && (!M || U.event.created_at >= (M.created_at ?? 0))) return S("There is a newer list for this world than the one it handed over. Ask again from the world. Nothing was changed.");
    const J = ft(W?.ok ? W.entries : [], h, m);
    if (!J) return S("That changes nothing: they are already as asked. Nothing was changed.");
    const ee = x.name || "an account with no name", Q = P.d, ce = $ === "user-allow" ? "guest" : "block", K = !v, de = [
      `${ee} (${m.slice(0, 8)}…${m.slice(-4)})`,
      `Your ${ce} list for ${Q} will name ${J.length} ${J.length === 1 ? "person" : "people"}.`,
      // No list was handed over: starting one is said, so a relay that was down can't wipe a list unseen.
      ...K ? [`No ${ce} list for ${Q} was found${U.answered ? "" : ", and no relay answered"}. This starts a new one, naming only ${ee}.`] : []
    ], te = { what: "list", id: a.id, world: k, scope: $, after: J, ...M?.created_at !== void 0 ? { replaces: M.created_at } : {}, ask: { world: k, change: h, key: m, list: v } };
    return u.say({
      t: "confirm",
      id: a.id,
      confirm: N.issue(te),
      what: "list",
      title: { allow: `Let ${ee} into ${Q}?`, unallow: `Take ${ee} off the list for ${Q}?`, block: `Block ${ee} from ${Q}?`, unblock: `Unblock ${ee} in ${Q}?` }[h],
      words: de,
      ...K ? { starting: !0 } : {}
    });
  };
  return {
    /** Forget what this frame held for VR way: the person turned it off, or the grant went. */
    reset() {
      _ = null, o = null, s.clear(), V = null, B(!1);
    },
    async handle(n) {
      const a = u.signer();
      if (!a) return b(n.id);
      try {
        if (n.t === "walletState") return u.say({ ...pe(await q(a)), id: n.id });
        if (n.t === "walletReceive") {
          const h = await q(a), m = n.mint ?? h.state().mints[0];
          if (!m || !h.state().mints.includes(m)) return b(n.id, "Add a mint on BitLogin's own page first.");
          const v = await h.fund(m, n.sats);
          return s.set(v.quote, v), u.say({ t: "invoice", id: n.id, invoice: v.invoice, quote: v.quote, sats: v.amount });
        }
        if (n.t === "walletClaim") {
          const h = await q(a), m = s.get(n.quote);
          if (!m) return b(n.id);
          const v = await h.claim(m);
          return v && s.delete(n.quote), u.say({ ...pe(h), id: n.id, claimed: v });
        }
        if (n.t === "walletSend" || n.t === "pay") return await A(a, n.id, n.invoice);
        if (n.t === "buy") return await F(a, n.id, n.listing);
        if (n.t === "propose") return await De(a, n.id, n.event);
        if (n.t === "guests") return await ge(a, n);
        if (n.t === "walletToken") return b(n.id);
        if (n.t === "walletTake") {
          const h = await q(a), { getTokenMetadata: m } = await import("./bitlogin-shared-BooorIKj.js"), v = m(n.token);
          if (!h.state().mints.includes(v.mint)) return b(n.id, "That token is from a mint you haven't added. Add it on BitLogin's own page first.");
          const $ = { what: "take", id: n.id, token: n.token, sats: Number(v.amount), mint: v.mint };
          return u.say({ t: "confirm", id: n.id, confirm: N.issue($), what: "take", sats: $.sats, mint: $.mint });
        }
        if (n.t === "filesList") return u.say({ t: "files", id: n.id, files: await Re(a) });
        if (n.t === "file-pick") {
          const h = await Re(a);
          return u.say({ t: "confirm", id: n.id, confirm: N.issue({ what: "pick", id: n.id, files: h.map((m) => m.id) }), what: "pick", files: h });
        }
        if (n.t === "fileOpen") {
          const m = await (await re(a)).get(n.file);
          return u.say({ t: "file", id: n.id, name: m.name, type: m.type, bytes: m.bytes });
        }
        if (n.t === "fileSave" || n.t === "file-save") return await oe(a, n);
        const r = N.answer(n.confirm, n.yes);
        if (!r) return b(n.id, "Nothing was done.");
        if (r.what === "pay") {
          const h = await (await q(a)).pay(r.quoted);
          return se(a, h.paid + h.fee), u.say({ t: "paid", id: n.id, ...h.preimage ? { preimage: h.preimage } : {} });
        }
        if (r.what === "buy") return await le(a, n.id, r);
        if (r.what === "delete") {
          const h = u.pubkey?.() ?? null, v = (await a.vrDelete(r.ids, r.reason)).event, $ = v ? v.tags.filter((R) => R[0] === "e").map((R) => R[1]) : [];
          return !v || !Pe(v) || v.pubkey !== h || v.kind !== 5 || JSON.stringify($) !== JSON.stringify(r.ids) || v.tags.some((R) => R[0] === "a") ? b(n.id, "Nothing was done.") : u.say({ t: "signed", id: n.id, event: v });
        }
        if (r.what === "sign") {
          const h = u.pubkey?.() ?? null, m = await a.signEvent({ kind: r.event.kind, content: r.event.content, tags: r.event.tags, created_at: Math.floor(Date.now() / 1e3) });
          return Pe(m) && m.pubkey === h && m.kind === r.event.kind && m.content === r.event.content && JSON.stringify(m.tags) === JSON.stringify(r.event.tags) && Math.abs(m.created_at - Date.now() / 1e3) < 600 ? u.say({ t: "signed", id: n.id, event: m }) : b(n.id, "Nothing was done.");
        }
        if (r.what === "list") {
          const h = u.pubkey?.() ?? null, m = await a.guests.sign(r.world, r.scope, r.after, r.replaces);
          return !h || !it(m, { pubkey: h, ...r.ask, now: Date.now() / 1e3 }) ? b(n.id, "Nothing was done.") : u.say({ t: "signed", id: n.id, event: m });
        }
        if (r.what === "pick") {
          if (!n.file || !r.files.includes(n.file)) return b(n.id, "Nothing was done.");
          const h = await (await re(a)).get(n.file);
          return u.say({ t: "file", id: n.id, name: h.name, type: h.type, bytes: h.bytes });
        }
        if (r.what === "take") {
          const h = await q(a);
          return await h.receive(r.token), u.say({ ...pe(h), id: n.id });
        }
        const y = await re(a), S = await y.worldFolder(u.site()), k = await y.put(S.id, { name: r.name, type: r.type, bytes: r.bytes }, { private: r.private });
        return u.say({ t: "file-saved", id: n.id, name: k.name, size: k.size, private: !!k.key });
      } catch (r) {
        return b(n.id, String(r?.message || He).slice(0, 200));
      }
    }
  };
}
function tn(u) {
  let _ = null;
  return {
    for(o, p) {
      if (!_ || _.nonce !== o || _.from !== p) {
        const s = u(), N = { nonce: o, from: p, key: s };
        _ = N, s.catch(() => {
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
const nn = { follows: "Change who you follow", messages: "Send and read your private messages", items: "Put things it offers in your bag" }, an = { follows: "People", messages: "Messages", items: "Your bag" }, sn = "It may", rn = "Worth a second look", on = { burst: 10, perMs: 6e4, hourly: 60 }, ln = 5 * 6e4;
function hn(u = {}) {
  if (typeof window > "u" || window.parent === window) return { embedded: !1, stop() {
  } };
  const _ = location.origin;
  let o = Je(location.ancestorOrigins?.[0] ?? ""), p = null, s = null, N = null, b = null, C = !1, j = null, G = null, B = 0, V = !1, ae = !1, se = !1, q = O();
  const re = { burst: ye.passBurst, perMs: ye.perMs, hourly: ye.passHourly };
  let pe = O(re), A = null, oe = null, Re = !1, F = [], le = [], De = null;
  const ge = st();
  let n = null;
  const a = O(X);
  let r = !1, y = { quiet: O(me.quiet), public: O(me.public), sensitive: O(me.sensitive), read: O(me.read) };
  const S = (l = [], t = []) => ({
    quiet: O(me.quiet),
    public: O(me.public, l),
    sensitive: O(me.sensitive, t),
    read: O(me.read)
  });
  let k = null;
  const h = { look: O(X), sign: O(X), wallet: O(X), pay: O(X), tip: O(X), buy: O(X), guests: O(on), save: O(X), pick: O(X), post: O(X), follow: O(X) }, m = () => {
    if (!k) return;
    clearTimeout(k.timer);
    const { id: l } = k;
    k = null, o && window.parent.postMessage(We({ t: "refused", id: l }), o);
  };
  let v = null;
  const $ = tn(() => K().then((l) => l.beginHandoff()));
  let R = null, P = !1, W = null;
  const U = at(_) ? ht(document.documentElement.dataset.unlockService) : null, x = U ? [...Ke, U] : Ke;
  let M = [];
  const J = () => {
    V && s && o && p?.holdReceipts(o, M).catch(() => {
    });
  }, ee = async () => {
    M = [], !(!s || !o || !p) && (M = Ge(await p.heldReceipts(o).catch(() => []), s, x));
  }, Q = () => {
    M = [];
  }, ce = (l) => s ? Vt(M.map((t) => Ce(t, x)).filter((t) => !!t), { buyer: s, listing: l, now: Date.now() / 1e3 }) : null, K = async () => {
    if (p) return p;
    const l = await Ze(u);
    return p ? (l.destroy(), p) : (l.onSignedOut(() => {
      p === l && (Oe(ln), w(E()));
    }), l.onTakenBack(() => {
      p === l && (Oe(), w(E()));
    }), p = l);
  };
  let de = null;
  const te = () => {
    const l = de;
    de = null, l && l.watchTakenBack(!1).catch(() => {
    });
  }, ne = () => {
    if (document.visibilityState !== "visible" || !p || !s || !V || L || !o || N) return te();
    de !== p && (de = p, p.watchTakenBack(!0).catch(() => {
    }));
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" ? ne() : te());
  const Oe = (l) => {
    m(), te();
    const t = p;
    p = null, $.forget(), s = null, j = null, G = null, B = 0, V = !1, A = null, M = [], N = null, b = null, C = !1, l && t ? setTimeout(() => t.destroy(), l) : t?.destroy();
  }, ve = async (l = !1) => {
    const t = p;
    if (!t || !s || !V || !o) return;
    const e = await t.checkTakenBack(o, l).catch(() => "ok");
    if (!(e === "ok" || p !== t)) {
      if (e === "vr-off")
        return C = !1, d.reset(), w(E());
      Oe(), w(E());
    }
  };
  let D = null;
  const Ee = O(X), ue = () => {
    m(), te();
    const l = p, t = o, e = Ae(o) || void 0;
    return p = null, s = null, j = null, G = null, B = 0, V = !1, A = null, F = [], L = !1, N = null, b = null, C = !1, Q(), l ? (t ? l.forgetSignerGrant(t, e) : Promise.resolve()).catch(() => {
    }).finally(() => (l.destroy(), ie())) : Promise.resolve();
  };
  let he = null, Le = !1, L = !1, fe = null;
  const Fe = async (l = !1) => {
    if (!o) return;
    const t = await (await K()).restoreSignerGrant(o, Ae(o) || void 0, l, Le, Gt);
    t && (ae = t.visitor === !0, se = ae && t.noAsk === !0, L = t.guest === !0, N = t.deviceGrant ?? null, C = t.vr === !0, De = t.family ?? t.memberOf ?? null, b = t.devicePubkey ?? null, s = t.pubkey, j = t.name ?? null, G = t.profile ?? null, B = t.until, V = !L && !ae, A = t.permissions ?? null, F = A ? [] : t.more ?? [], A ? y = S(t.signed, t.signedSensitive) : q = O(ye, t.signed), t.check === "overdue" ? await ve() : t.check === "due" && ve(), pe = O(re, t.signedPass), await ee(), ne());
  }, Z = async () => {
    if (!o) return;
    const l = await K();
    if (!await l.onOwnStorage()) return;
    const t = Ae(o) || void 0;
    let e = null;
    try {
      const g = await l.liftReady(o, t);
      if (!g.to) return;
      e = await Ze({ ...u, ownStorage: !1 });
      const H = await e.liftSeal({ site: o, ...t ? { family: t } : {}, to: g.to, grant: g.grant, familyGrant: g.familyGrant, guest: g.guest });
      if (!H) return;
      const f = await l.liftOpen({ site: o, ...t ? { family: t } : {}, sealed: H });
      await e.liftDone({ site: o, ...t ? { family: t } : {}, kept: f.kept, guest: f.guest !== null });
    } catch {
    } finally {
      e?.destroy();
    }
  }, Y = () => he ??= (async () => {
    try {
      await Z().catch(() => {
      }), await Fe(), fe = s ? null : await (await K()).knownVisitor().catch(() => null);
    } catch {
    }
  })(), w = (l) => {
    o && window.parent.postMessage(We(l), o);
  }, ke = async () => {
    d.reset(), Oe(), L = !1, ae = !1, se = !1, F = [], he = null, await Y();
  };
  let be = null;
  const ie = () => {
    o && be?.postMessage({ site: o });
  };
  Kt().catch(() => null).then((l) => {
    const t = l?.BroadcastChannel ? l.BroadcastChannel(et) : typeof BroadcastChannel > "u" ? null : new BroadcastChannel(et);
    t && (be = t, be.onmessage = (e) => {
      if (!o || !he) return;
      const g = e.data;
      if (g?.account === !0) return void ke().then(() => w(E()));
      g?.site === o && ke().then(() => w(E()));
    });
  });
  const Se = () => !!s && !N && !A && !!o && Bt(Ae(o)) && (L || C && De === Ae(o)), Me = async () => {
    ae && (se = !0, await p?.noAskSet().catch(() => !1));
  }, E = (l) => (s && Date.now() / 1e3 >= B && ue(), {
    t: "state",
    ...l ? { id: l } : {},
    unlocked: !!s,
    ...s ? { pubkey: s, until: B, remembered: V } : {},
    ...s && L ? { guest: !0 } : {},
    // The name in their own signed profile, where they have one; else the name the sign-in address knew them by.
    ...s && (G?.name || j) ? { name: G?.name || j } : {},
    ...s && G?.picture ? { picture: G.picture } : {},
    ...s && G?.about ? { about: G.about } : {},
    // The banner, with the look (2026-12-04, the owner): so a world can draw it before any pass. Never a guest's.
    ...s && !L && G?.banner ? { banner: G.banner } : {},
    // An application is told what it was approved for, so it can tell that from what it now wants.
    ...s && A ? { permissions: A } : {},
    // A world is told what more it was let do, so it asks for nothing that isn't there.
    ...s && !A && F.length ? { more: F } : {},
    // What can be asked for here at all, said locked or unlocked. Not to an application: it is held to its set.
    ...A ? {} : { offers: [...It] },
    // Who the visitor is, where nothing is allowed here yet and they let BitLogin's frame keep its own storage.
    ...!s && fe ? { known: fe } : {},
    ...s && N ? { device: !0 } : {},
    ...s && C ? { vr: Jt.filter((t) => (t !== "buy" || Ye(_)) && (t !== "lists" || qe)) } : {},
    ...Se() ? { allowInVr: !0 } : {}
  }), d = en({
    signer: () => p,
    site: () => o,
    say: w,
    pubkey: () => s,
    services: () => x,
    // As a receipt from BitLogin's page is taken: only one a known service signed, for this account, not run out,
    // and for the listing asked about where one was. Then it is among what `have` answers from.
    holds: (l) => ce(l) !== null,
    tookReceipt: (l, t) => {
      const e = Ce(l, x);
      return !s || !e || !Xe(e, { buyer: s, listing: t || e.listing, now: Date.now() / 1e3 }) ? !1 : (M = Ge([e.event, ...M.filter((g) => g.id !== e.event.id)], s, x), J(), !0);
    }
  }), z = async (l) => {
    const t = Je(l.origin);
    if (!t || (o ||= t, t !== o)) return;
    const e = yt(l.data);
    if (!e || e.t === "buy" && !Ye(_)) return;
    if (await Y(), e.t === "state") return w(E(e.id));
    if (e.t === "lock")
      return await ue(), w(E(e.id));
    if (e.t === "wantFamily")
      return r = !!e.family && e.family === Ae(o) && mt(e.family), e.guest && r && !s && !fe && await Fe(!0).catch(() => {
      }), w({ ...E(e.id), familyTaken: r, ...e.guest ? { guestTaken: r && L && !!s } : {} });
    if (e.t === "wantMore")
      return le = e.more, w(E(e.id));
    if (e.t === "want") {
      const i = ze(o, e.permissions);
      return oe = i ? e.permissions : null, Re = !i, i && !Le && (Le = !0, A || await ke()), w({ ...E(e.id), taken: i });
    }
    if (e.t === "pairCancel")
      return D?.id, e.id, w(E(e.id));
    if (e.t === "pair")
      return w({ t: "pairing-expired", id: e.id, why: "paused" });
    if (e.t === "carryReady" || e.t === "carrySeal" || e.t === "carryOpen") {
      const i = (c) => w({ t: "refused", id: e.id, ...c ? { why: c } : {} });
      if (!o || !(e.t === "carrySeal" ? gt : vt).includes(o)) return i("address");
      try {
        const c = await K();
        if (e.t === "carryReady") return w({ t: "carryTo", id: e.id, to: await c.carryReady(o) });
        if (e.t === "carrySeal") return w({ t: "carrySealed", id: e.id, sealed: await c.carrySeal(o, e.to) });
        const T = await c.carryOpen(o, e.sealed);
        return w({ t: "carried", id: e.id, pubkey: T });
      } catch (c) {
        const T = c.code;
        return i(typeof T == "string" && T.startsWith("carry-") ? T.slice(6) : void 0);
      }
    }
    const g = () => w({ t: "refused", id: e.id });
    if (s && Date.now() / 1e3 >= B && ue(), !p || !s) return g();
    if (N && e.t !== "pass") return w({ t: "refused", id: e.id, words: qt });
    if (e.t === "vrOff")
      return C && (C = !1, d.reset(), await p.vrOff().catch(() => {
      }), ie()), w(E(e.id));
    if (e.t === "allow") {
      const i = oe && Le && !L ? oe : null, c = i ? [] : le.filter((we) => !F.includes(we));
      if (!Se() || (i ? kt(i) || !ze(o, i) : !c.length) || !a.take(Date.now())) return g();
      const T = G?.name || j || (L ? "Guest" : ""), _e = bt(s);
      n && ge.forget(n), n = ge.issue({ site: o, more: c, ...i ? { app: i } : {} });
      const Ne = i ? St(i, o) : null;
      return w({
        t: "confirm",
        id: e.id,
        confirm: n,
        what: "allow",
        site: o,
        lines: Ne ? [...Ne.ordinary.map((we) => ({ group: sn, words: we })), ...Ne.sensitive.map((we) => ({ group: rn, words: we, sensitive: !0 }))] : c.map((we) => ({ group: an[we], words: nn[we], ...we === "messages" ? { sensitive: !0 } : {} })),
        accounts: [{ n: 1, name: T || `${_e.slice(0, 12)}…`, short: `${_e.slice(0, 12)}…`, ...G?.picture ? { picture: G.picture } : {} }],
        chosen: 1
      });
    }
    if (e.t === "confirmed" && ge.has(e.confirm)) {
      const i = e.yes && e.answer === "allow" && e.account === 1, c = ge.answer(e.confirm, i);
      if (!c && ge.has(e.confirm)) return g();
      if (!c || !Se() || c.site !== o) return w(E(e.id));
      if (c.app)
        return await p.vrAllowApp(c.app).catch(() => !1) && (await ke(), ie()), w(E(e.id));
      try {
        F = await p.vrAllowMore(c.more);
      } catch {
        return w(E(e.id));
      }
      return le = le.filter((T) => !F.includes(T)), ie(), w(E(e.id));
    }
    if (zt(e))
      return !C || A ? w({ t: "refused", id: e.id, words: He }) : d.handle(e);
    if (e.t === "have") {
      if (e.listings) return w({ t: "receipts", id: e.id, receipts: s ? At(M, e.listings, s, x, Date.now() / 1e3) : [] });
      const i = e.listing ? ce(e.listing) : null;
      return w(i ? { t: "receipt", id: e.id, receipt: i.event } : { t: "none", id: e.id });
    }
    if (e.t === "look") {
      const i = (_e, Ne) => w({ t: "refused", id: e.id, ..._e ? { why: _e } : {}, ...Ne ? { words: Ne } : {} });
      if (!s) return i();
      if (L) return i("guest");
      if (C && !A) return i(void 0, Tt.inVr);
      const c = Ot(e.look, e.model);
      if ("why" in c) return i(c.why);
      if (!h.look.take(Date.now())) return i("slow");
      m();
      const T = e.id;
      return k = { id: T, ask: { what: "look", event: Nt(c.parts, c.model, Date.now() / 1e3) }, timer: setTimeout(() => k?.id === T && m(), $e) }, w({ t: "asking", id: T });
    }
    if (C && !A && Qt(e) && (e.t !== "guests" || qe)) {
      const i = e.t === "file-save" ? "save" : e.t === "file-pick" ? "pick" : e.t === "propose" ? "sign" : e.t, c = e.t === "propose" ? je(e.event, o, Date.now() / 1e3) : null;
      return !s || e.t === "propose" && !c || !h[i].take(Date.now()) ? g() : d.handle(c ? { t: "propose", id: e.id, event: c } : e);
    }
    if (e.t === "propose" || e.t === "wallet" || e.t === "pay" || e.t === "tip" || e.t === "buy" || e.t === "guests" || e.t === "file-save" || e.t === "file-pick") {
      const i = A && e.t === "wallet" ? null : e.t === "wallet" ? { what: "wallet" } : e.t === "pay" ? { what: "pay", invoice: e.invoice } : e.t === "tip" ? { what: "tip", sats: e.sats, ...e.to ? { to: e.to } : {} } : e.t === "buy" ? { what: "buy", listing: e.listing } : e.t === "guests" ? A ? null : { what: "guests", world: e.world, list: e.list ?? null, change: e.change, key: e.key, none: e.none } : e.t === "file-pick" ? { what: "pick" } : e.t === "file-save" ? { what: "save", name: e.name, type: e.type, bytes: e.bytes, private: e.private } : /* @__PURE__ */ ((T) => T ? { what: "sign", event: T } : null)(je(e.event, o, Date.now() / 1e3));
      if (!i || !h[i.what].take(Date.now())) return g();
      m();
      const c = e.id;
      return k = { id: c, ask: i, timer: setTimeout(() => k?.id === c && m(), $e) }, w({ t: "asking", id: c });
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
        return i.pubkey !== s ? g() : w({ t: "signed", id: e.id, event: i });
      } catch {
        return g();
      }
    }
    if (e.t === "follow") {
      if (A || !F.includes("follows")) return g();
      if (ae && !se) {
        if (!h.follow.take(Date.now())) return g();
        m();
        const i = e.id;
        return k = { id: i, ask: { what: "follow", ...e.add ? { add: e.add } : { remove: e.remove } }, list: e.list, timer: setTimeout(() => k?.id === i && m(), $e) }, w({ t: "asking", id: i });
      }
      try {
        const i = await p.worldFollow(e.list, e.add ? { add: e.add } : { remove: e.remove });
        return i.pubkey !== s ? g() : w({ t: "signed", id: e.id, event: i });
      } catch {
        return g();
      }
    }
    if (e.t === "bagAdd") {
      if (A || !(L || F.includes("items"))) return g();
      const i = (T) => w({ t: "refused", id: e.id, why: T }), c = Rt(await Xt(o)).find((T) => T.item === e.item);
      if (!c) return i("item");
      try {
        const T = await p.worldBagAdd(e.item, e.bag, c.relays);
        return "why" in T ? i(T.why) : T.event.pubkey !== s ? g() : w({ t: "bagAdded", id: e.id, event: T.event, ...T.had ? { had: !0 } : {} });
      } catch {
        return g();
      }
    }
    if (e.t === "score" || e.t === "achieve") {
      if (A) return g();
      try {
        const i = e.t === "score" ? await p.worldScore(e.world, e.board, e.score, { ...e.title ? { title: e.title } : {}, ...e.format ? { format: e.format } : {} }) : await p.worldAchieve(e.world, e.achievement, e.title);
        return i.pubkey !== s ? g() : w({ t: "signed", id: e.id, event: i });
      } catch {
        return g();
      }
    }
    if (e.t === "seal" || e.t === "unwrap" || e.t === "reach" || e.t === "messagesAuth") {
      if (A || !F.includes("messages")) return g();
      try {
        if (e.t === "messagesAuth") {
          if (L) return g();
          const c = await p.messagesAuth(e.relay, e.challenge);
          return c.pubkey !== s || c.kind !== 22242 ? g() : w({ t: "signed", id: e.id, event: c });
        }
        if (e.t === "unwrap") return w({ t: "message", id: e.id, message: await p.worldUnwrap(e.event) });
        if (e.t === "reach") {
          const c = await p.worldReach(e.relays);
          return c.pubkey !== s ? g() : w({ t: "signed", id: e.id, event: c });
        }
        const i = await p.worldSeal(e.to, e.text);
        return i.message.pubkey !== s || i.seals.some((c) => c.pubkey !== s) ? g() : w({ t: "sealed", id: e.id, message: i.message, seals: i.seals });
      } catch {
        return g();
      }
    }
    if (e.t === "sessionsAuth" || e.t === "sessionsSeal" || e.t === "sessionsOpen") {
      if (A) return g();
      try {
        if (e.t === "sessionsAuth") {
          const c = await p.sessionsAuth(e.relay, e.challenge);
          return c.pubkey !== s || c.kind !== 22242 ? g() : w({ t: "signed", id: e.id, event: c });
        }
        if (e.t === "sessionsSeal") {
          const c = await p.sessionsSeal(e.to, e.text, e.replyTo);
          return c.message.pubkey !== s || c.seals.some((T) => T.pubkey !== s) ? g() : w({ t: "sessionsSealed", id: e.id, message: c.message, seals: c.seals });
        }
        const i = await p.sessionsOpen(e.event);
        return "refused" in i ? w({ t: "refused", id: e.id, ...i.refused === "not-sessions" ? { why: "not-sessions" } : {} }) : w({ t: "sessionsMessage", id: e.id, message: i.message });
      } catch {
        return g();
      }
    }
    if (e.t === "pass") {
      if (!Dt(A) || e.session === s || !pe.take(Date.now())) return g();
      try {
        const i = await p.roomPass(e.session);
        if (i.pubkey !== (N ? b : s)) return g();
        w({ t: "signed", id: e.id, event: i, ...N ? { device: N } : {} }), p.touchSignerGrant(o, q.times(), void 0, pe.times()).catch(() => {
        });
      } catch {
        g();
      }
      return;
    }
    const H = Date.now(), f = A ? Lt(A, e.event, o, H / 1e3) : L ? _t(e.event, o, H / 1e3) : Pt(e.event, o, H / 1e3);
    if (!f) return g();
    if (ae && !se && !A && !L && f.kind === 1) {
      if (!h.post.take(H)) return g();
      m();
      const i = e.id;
      return k = { id: i, ask: { what: "post", event: f }, timer: setTimeout(() => k?.id === i && m(), $e) }, w({ t: "asking", id: i });
    }
    const I = A ? Et(f.kind) : null;
    if (!(I ? y[I] : q).take(H)) return g();
    try {
      const i = await p.signEvent(f);
      if (i.pubkey !== s) return g();
      w({ t: "signed", id: e.id, event: i }), I ? I !== "quiet" && p.touchSignerGrant(o, y.public.times(), y.sensitive.times()).catch(() => {
      }) : p.touchSignerGrant(o, q.times()).catch(() => {
      });
    } catch {
      g();
    }
  }, Ue = async (l, t, e) => {
    if (t.app && t.app.site !== o || t.site && t.site !== o) throw new Error("for another site");
    if (t.family && t.family !== Ae(o)) throw new Error("for another family");
    G = t.profile ?? null, L = !1, N = t.deviceGrant ?? null, C = t.vr === !0, De = t.family ?? null, b = t.devicePubkey ?? null, A = t.app?.permissions ?? null, F = A || t.family ? [] : t.more ?? [], y = S(), s = t.pubkey, j = e ?? null, q = O(), pe = O(re), m(), Q();
    const g = Math.floor(Date.now() / 1e3);
    B = t.remember ? F.includes("messages") ? g + ye.messagesSec : ye.openUntil : g + ye.visitSec, N && (B = Math.min(B, Number(N.tags.find((H) => H[0] === "expiration")?.[1]) || 0)), V = t.remember === !0 && await l.keepSignerGrant({ site: o, until: B, ...j ? { name: j } : {} }).catch(() => !1), P = t.remember === !0 && !V, ie(), V || (B = Math.min(B, Math.floor(Date.now() / 1e3) + ye.visitSec)), J();
  }, ot = async (l) => {
    const t = Mt(l.data);
    if (!t || !l.source) return;
    const e = (f) => l.source.postMessage(Ft(f), _);
    if (t.t === "hello") {
      if (!o) return;
      await Y();
      try {
        const f = await $.for(t.nonce, l.source);
        v = { nonce: t.nonce, from: l.source }, W = v, e({ t: "frame", nonce: t.nonce, world: o, recipient: f, ...L && s ? { guest: !0 } : {}, ...C && s ? { vr: !0 } : {}, ...oe ? { wants: oe } : {}, ...Re ? { turnedDown: !0 } : {}, ...!oe && le.length ? { more: le } : {}, ...!oe && s && !A && F.length ? { has: F } : {}, ...r && !le.length ? { family: !0 } : {}, ...s && k ? { ask: k.ask, pubkey: s } : {} });
      } catch {
      }
      return;
    }
    if (t.t === "answer") {
      if (!v || v.nonce !== t.nonce || v.from !== l.source || t.world !== o) return;
      const f = k;
      if (!f || !s) return e({ t: "done", nonce: t.nonce, ok: !1 });
      clearTimeout(f.timer), k = null;
      let I = { t: "refused", id: f.id };
      if (f.ask.what === "wallet" && Qe(t.wallet) && (I = { t: "wallet", id: f.id, uri: Qe(t.wallet) }), f.ask.what === "pay" && t.paid?.invoice === f.ask.invoice && (I = { t: "paid", id: f.id, ...t.paid.preimage ? { preimage: t.paid.preimage } : {} }), f.ask.what === "tip" && t.tipped?.sats === f.ask.sats && (I = { t: "paid", id: f.id, ...t.tipped.preimage ? { preimage: t.tipped.preimage } : {} }), f.ask.what === "buy" && t.bought) {
        const i = Ce(t.bought.receipt, x);
        Xe(i, { buyer: s, listing: f.ask.listing, now: Date.now() / 1e3 }) && (I = { t: "bought", id: f.id, receipt: i.event, ...t.bought.delivery ? { delivery: t.bought.delivery } : {} }, M = Ge([i.event, ...M.filter((c) => c.id !== i.event.id)], s, x), J());
      }
      if (f.ask.what === "guests" && t.listed && it(t.listed, { pubkey: s, world: f.ask.world, change: f.ask.change, key: f.ask.key, list: f.ask.list, now: Date.now() / 1e3 }) && (I = { t: "signed", id: f.id, event: t.listed }), f.ask.what === "save" && t.saved && (I = { t: "file-saved", id: f.id, ...t.saved }), f.ask.what === "pick" && t.file && (I = { t: "file", id: f.id, ...t.file }), f.ask.what === "look" && t.event) {
        const i = t.event, c = f.ask.event;
        Pe(i) && i.pubkey === s && i.kind === c.kind && i.content === "" && JSON.stringify(i.tags) === JSON.stringify(c.tags) && $t(i) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && (I = { t: "signed", id: f.id, event: i });
      }
      if (f.ask.what === "post" && t.event) {
        const i = t.event, c = f.ask.event;
        Pe(i) && i.pubkey === s && i.kind === c.kind && i.content === c.content && JSON.stringify(i.tags) === JSON.stringify(c.tags) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && (I = { t: "signed", id: f.id, event: i }, t.noAsk && await Me());
      }
      if (f.ask.what === "follow" && t.confirmed && p)
        try {
          const i = await p.worldFollow(f.list, f.ask.add ? { add: f.ask.add } : { remove: f.ask.remove });
          i.pubkey === s && (I = { t: "signed", id: f.id, event: i }, t.noAsk && await Me());
        } catch {
        }
      if (f.ask.what === "sign" && t.event) {
        const i = t.event, c = f.ask.event;
        Pe(i) && i.pubkey === s && i.kind === c.kind && i.content === c.content && JSON.stringify(i.tags) === JSON.stringify(c.tags) && Math.abs(i.created_at - Date.now() / 1e3) < 600 && (I = { t: "signed", id: f.id, event: i });
      }
      return w(I), e({ t: "done", nonce: t.nonce, ok: I.t !== "refused" || !t.event && !t.wallet && !t.paid && !t.saved && !t.file && !t.tipped && !t.bought && !t.listed && !t.confirmed });
    }
    if (t.t === "held") {
      if (!W || W.nonce !== t.nonce || W.from !== l.source || t.world !== o || !s) return;
      M = Ge(t.receipts, s, x), J();
      return;
    }
    if (t.t === "guestSeal") {
      if (!v || v.nonce !== t.nonce || v.from !== l.source || t.world !== o) return;
      const f = L && s && Ee.take(Date.now()) ? await (await K()).sealGuest(t.to).catch(() => null) : null;
      return e({ t: "guestSealed", nonce: t.nonce, sealed: f });
    }
    if (t.t !== "grant") return;
    if (R && R.from === l.source && R.nonce === t.nonce && R.payload === t.sealed.payload) {
      const f = await R.ok;
      return e({ t: "done", nonce: t.nonce, ok: f.ok, ...f.ok && f.forVisit ? { forVisit: !0 } : {} });
    }
    if (!v || v.nonce !== t.nonce || v.from !== l.source || t.world !== o) return;
    v = null;
    const g = (async () => {
      try {
        const f = await K();
        return await Ue(f, await f.acceptHandoff(t.sealed), t.name), { ok: !0, forVisit: P };
      } catch {
        return ue(), { ok: !1, forVisit: !1 };
      }
    })();
    R = { from: l.source, nonce: t.nonce, payload: t.sealed.payload, ok: g };
    const H = await g;
    e({ t: "done", nonce: t.nonce, ok: H.ok, ...H.ok && H.forVisit ? { forVisit: !0 } : {} }), w(E());
  }, xe = (l) => {
    if (l.source === window.parent) return void z(l);
    l.origin === _ && l.source !== window && ot(l);
  };
  window.addEventListener("message", xe);
  const lt = setInterval(() => void ve(), 36e5);
  return o && (window.parent.postMessage(We({ t: "ready" }), o), Y().then(() => {
    s && w(E());
  })), {
    embedded: !0,
    stop() {
      clearInterval(lt), window.removeEventListener("message", xe), ue();
    }
  };
}
export {
  hn as startEmbeddedSigner
};
