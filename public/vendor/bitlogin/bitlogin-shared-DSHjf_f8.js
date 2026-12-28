import { k as W, eH as B, H as z, v as V, eI as X, E as Z, V as F, A as Q } from "./bitlogin-shared-B-6eWxDF.js";
import { s as D } from "./bitlogin-shared-BKZCwIQe.js";
class ee extends Error {
  constructor(i, o) {
    super("A part of this was paid, and the rest didn't go."), this.paidSats = i, this.cause_ = o, this.name = "PartPaidError";
  }
}
class h extends Error {
  constructor(i, o, a = "", v = 0, m = "") {
    super(o), this.code = i, this.serviceCode = a, this.sats = v, this.order = m, this.name = "PurchaseError";
  }
}
const C = /^[0-9a-f]{64}$/u, U = /^order_[A-Za-z0-9_-]{12,80}$/u, te = async (r) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(r))), (i) => i.toString(16).padStart(2, "0")).join(""), H = () => crypto.randomUUID().replaceAll("-", ""), G = (r) => {
  const i = Array.isArray(r) ? r.filter((o) => o?.status === "settled").length : 0;
  return i === 0 ? "none" : i === r.length ? "all" : "some";
}, Y = (r, i) => new h("plan", G(r) === "none" ? i : "Whether you've already paid for this, or part of it, couldn't be checked. Nothing was paid just now, and anything you paid before still counts. Look under Purchases.");
function O(r, i) {
  const o = r, a = () => {
    throw Y(o?.legs, "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
  };
  if (!o || typeof o != "object" || o.productCoordinate !== i.listing || o.buyerPubkey !== i.buyer || o.currency !== "SAT" || o.completionRule !== "all" || typeof o.orderId != "string" || !U.test(o.orderId) || !Array.isArray(o.legs) || o.legs.length < 1 || o.legs.length > 16) return a();
  const v = o.totalSats;
  if (typeof v != "number" || !Number.isSafeInteger(v) || v < 1 || v > i.priceSats && G(o.legs) !== "all") return a();
  const m = /* @__PURE__ */ new Set(), g = [];
  for (const l of o.legs) {
    const b = l?.amountSats, T = l?.status;
    if (!l || typeof b != "number" || !Number.isSafeInteger(b) || b < 1 || typeof l.paymentHash != "string" || !C.test(l.paymentHash) || m.has(l.paymentHash) || T !== "pending" && T !== "settled" && T !== "expired") return a();
    const _ = typeof l.paymentRequest == "string" ? l.paymentRequest.trim().toLowerCase() : "", p = l.rail === "sandbox" && l.adapter === "mock" && /^bitunlock-mock:1:[0-9a-f]{64}$/u.test(_);
    if (T !== "settled" && !(i.sandbox ? p : l.rail === "lightning" && V(_) === b)) return a();
    m.add(l.paymentHash);
    const c = l.role === "share" && typeof l.recipientPubkey == "string" && C.test(l.recipientPubkey) ? l.recipientPubkey : "", f = c ? X(l.label) : "";
    if (l.role === "share" && (!c || !f)) return a();
    g.push({ role: l.role === "seller" ? "seller" : l.role === "bitunlock" ? "service" : c ? "share" : "other", sats: b, invoice: _, hash: l.paymentHash, status: T, ...c ? { to: c, label: f } : {} });
  }
  return g.reduce((l, b) => l + b.sats, 0) !== v ? a() : { order: o.orderId, totalSats: v, legs: g };
}
function he(r, i, o = {}) {
  if (G(r.legs) === "all") return;
  const a = () => {
    throw Y(r.legs, "The seller's service answered with a payment plan that isn't what the seller wrote. Nothing was spent.");
  }, v = r.legs.filter((c) => c.role === "seller"), m = r.legs.filter((c) => c.role === "service"), g = r.legs.filter((c) => c.role === "share");
  if (v.length !== 1 || m.length > 1 || r.legs.some((c) => c.role === "other")) return a();
  if (!i.shared) return g.length === 0 ? void 0 : a();
  if (!i.shares) return a();
  const l = m[0]?.sats ?? 0;
  if (o.fee && l !== Math.min(Math.max(Math.floor(i.priceSats * o.fee.bps / 1e4), o.fee.min), o.fee.max) || r.totalSats !== i.priceSats) return a();
  const b = new Set(i.shares.map((c) => c.to)), T = i.shares.some((c) => c.to === B) ? [...new Set(g.map((c) => c.to ?? "").filter((c) => c && !b.has(c) && c !== o.client))] : [];
  if (![o.client, void 0].flatMap(
    (c) => [...T, void 0].map((f) => z(i.priceSats, i.shares, i.seller, { ...c ? { client: c } : {}, ...f ? { place: f } : {}, ...o.buyer ? { buyer: o.buyer } : {}, charge: l }))
  ).some((c) => {
    if (!c.ok) return !1;
    const f = c.parts.filter((d) => !d.seller);
    return c.parts.find((d) => d.seller).sats === v[0].sats && f.length === g.length && f.every((d) => g.some((A) => A.to === d.to && A.sats === d.sats && A.label === d.label));
  })) return a();
}
const pe = () => H(), M = ["quoted", "partially_paid", "paid", "expired_pending_requote"], ne = ["fulfilled", "cancelled", "revoked"], se = /^[A-Za-z0-9_-]{16,128}$/u;
async function fe(r, i = (o, a) => fetch(o, a)) {
  const o = await i(`${r.endpoint}/sandbox/v1/sessions`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", "content-type": "application/json" }, body: JSON.stringify({ ttlSeconds: 3600 }) }), a = await o.json().catch(() => null);
  if (!o.ok || typeof a?.sessionId != "string" || typeof a.token != "string" || a.sessionId.length > 200 || a.token.length > 400) throw new h("service", "The test service gave no session.");
  return { sessionId: a.sessionId, token: a.token };
}
const re = ["order_not_found", "order_not_refreshable", "sales_paused"];
function ye(r, i, o = {}) {
  const a = o.sandbox ?? null, v = o.fetch ?? ((n, t) => fetch(n, t)), m = () => {
    throw new h("service", "The seller's service didn't answer. Nothing was spent.");
  }, g = async (n, t, s, e = !0) => {
    const w = new URL(n, r.endpoint).toString(), u = s === void 0 ? void 0 : JSON.stringify(s), y = new AbortController(), P = setTimeout(() => y.abort(), 2e4);
    try {
      const E = e ? await i.auth({ url: w, method: t, ...t === "POST" ? { payload: await te(u ?? "") } : {} }) : "", R = await v(w, { method: t, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json", ...E ? { authorization: E } : {}, ...a && e ? { "x-bitunlock-sandbox-session": a.sessionId } : {}, ...u === void 0 ? {} : { "content-type": "application/json" } }, ...u === void 0 ? {} : { body: u }, signal: y.signal }), k = await R.text();
      if (k.length > 1e6) return m();
      const N = k ? JSON.parse(k) : null;
      if (!R.ok) {
        const x = N?.error?.code;
        throw new h("service", "The seller's service refused that. Nothing more was spent.", typeof x == "string" ? x.slice(0, 80) : "");
      }
      return N;
    } catch (E) {
      if (E instanceof h) throw E;
      return m();
    } finally {
      clearTimeout(P);
    }
  }, l = (n) => ({ listing: n.coordinate, buyer: i.pubkey, priceSats: n.priceSats, sandbox: !!a }), b = (n) => n instanceof h ? n.serviceCode : "", T = () => {
    throw new h("withdrawn", "This was withdrawn by its seller, and can't be finished.");
  }, _ = (n) => {
    throw new h("amount", `A payment for this came in, but not with the amount that was asked for, so BitUnlock can't finish the order. The shop has been told. Don't pay again. Your order number: ${n}`, "payment_amount_differs", 0, n);
  }, p = (n, t = []) => g(`/v1/orders/${encodeURIComponent(n)}/refresh`, "POST", { idempotencyKey: H(), ...t.length ? { preimages: t } : {} }).catch((s) => {
    const e = b(s);
    return e === "payment_amount_differs" ? _(n) : e === "product_revoked" ? T() : Promise.reject(s);
  }), c = (n, t) => {
    const s = n;
    return s?.orderId === t && Array.isArray(s.legs) && s.legs.length > 0 && !s.legs.some((e) => e?.status === "settled");
  }, f = (n) => {
    const t = Q(n, [r]);
    return t && t.buyer === i.pubkey ? t : null;
  }, d = (n) => {
    throw n instanceof h && (n.code === "withdrawn" || n.code === "plan" || n.code === "amount") ? n : new h("service", "Whether you've already paid for this, or part of it, couldn't be checked. Nothing was paid just now, and anything you paid before still counts. Try again in a minute.");
  }, A = {
    async policy() {
      const t = (await g("/.well-known/bitunlock.json", "GET", void 0, !1))?.event;
      if (!t || t.pubkey !== r.pubkey || t.kind !== 30078 || !F(t)) return m();
      let s;
      try {
        s = JSON.parse(t.content);
      } catch {
        return m();
      }
      if (s.endpoint !== r.endpoint || s.servicePubkey !== r.pubkey || s.status !== "active") return m();
      const e = Array.isArray(s.relays) ? s.relays.filter((y) => typeof y == "string" && y.length <= 200 && /^wss?:\/\//u.test(y)).slice(0, 6) : [], w = s.feePolicy, u = (y) => typeof y == "number" && Number.isSafeInteger(y) && y >= 0;
      return { relays: e, sandbox: Array.isArray(s.paymentAdapters) && s.paymentAdapters.includes("mock"), fee: w && u(w.feeBps) && u(w.minimumSats) && u(w.maximumSats) ? { bps: w.feeBps, min: w.minimumSats, max: w.maximumSats } : null };
    },
    async quote(n, t, s) {
      try {
        return O(await g("/v1/quotes", "POST", { productCoordinate: n.coordinate, buyerPubkey: i.pubkey, idempotencyKey: t && se.test(t) ? t : H(), ...s && C.test(s) ? { clientPubkey: s } : {} }), l(n));
      } catch (e) {
        throw /sold|inventory|reserved|revoked|inactive/u.test(b(e)) ? new h("sold", "This isn't for sale just now. Nothing was spent.") : b(e) === "shares_unavailable" ? new h("sold", "This can't be sold just now: someone its price is shared with can't be paid. Nothing was spent.") : e;
      }
    },
    async settle(n) {
      if (!a || !C.test(n)) throw new h("plan", "That is not a pretend payment a test service takes.");
      if (!(await v(`${r.endpoint}/sandbox/v1/payments/${n}/settle`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", authorization: `Bearer ${a.token}`, "x-bitunlock-sandbox-session": a.sessionId } }).catch(() => null))?.ok) throw new h("service", "The test service didn't settle that pretend payment.");
    },
    async resume(n, t, { paid: s, open: e } = { paid: [], open: [] }, w) {
      if (t && U.test(t)) {
        const k = await g(`/v1/orders/${encodeURIComponent(t)}`, "GET").catch((S) => b(S) === "order_not_found" ? null : d(S));
        if (!k) return null;
        if (k.orderId !== t || typeof k.state != "string") return d();
        if (ne.includes(k.state)) return null;
        if (!M.includes(k.state)) return d();
        if (e.length > 0) {
          const S = O(k.paymentPlan, l(n)), I = e.filter(({ part: $ }) => !S.legs.some((j) => j.status === "settled" && D(j, $)));
          if (I.length > 0) {
            const $ = I.reduce((L, { part: K }) => L + K.sats, 0), j = $.toLocaleString("en-US"), J = I.some(({ pending: L }) => L) ? `Your mint is still sending a payment of ${j} sats for this` : `Your mint couldn't say whether a payment of ${j} sats for this went through`;
            throw new h("uncounted", `${J}. Don't pay for it again: nothing was paid just now, and the purchase is kept under Purchases. Try again in a few minutes.`, "", $);
          }
        }
        let N;
        try {
          N = await A.refresh(n, t, s.map((S) => S.proof));
        } catch (S) {
          if (S instanceof h && (S.code === "withdrawn" || S.code === "amount")) throw S;
          const I = O(k.paymentPlan, l(n));
          return I.legs.every(($) => $.status === "settled") ? I : d(S);
        }
        const x = N.legs.filter((S) => S.status !== "settled" && s.some((I) => D(S, I))).reduce((S, I) => S + I.sats, 0);
        if (x > 0) throw new h("uncounted", `You've already paid ${x.toLocaleString("en-US")} sats of this, and the seller's service hasn't counted it yet. Don't pay for it again: nothing was paid just now, and the purchase is kept under Purchases. Try again in a few minutes.`, "", x);
        return N;
      }
      const u = await g(`/v1/access-entitlements?${new URLSearchParams({ productCoordinate: n.coordinate })}`, "GET").catch(d);
      if (!u || u.openOrder === void 0) return d();
      if (u.openOrder === null) return null;
      const y = u.openOrder;
      if (typeof y.orderId != "string" || !U.test(y.orderId) || y.productCoordinate !== n.coordinate || typeof y.state != "string" || !M.includes(y.state)) return d();
      const P = y.paymentPlan?.legs, E = y.state === "partially_paid" || y.state === "paid" || Array.isArray(P) && P.some((k) => k?.status === "settled");
      if (!E)
        try {
          O(y.paymentPlan, l(n));
        } catch {
          let k = !1;
          const N = await p(y.orderId).catch((x) => b(x) === "sales_paused" ? void (k = !0) : d(x));
          return k || c(N, y.orderId) ? null : d();
        }
      const R = await A.refresh(n, y.orderId).catch(d);
      return E || R.order === w || R.legs.some((k) => k.status === "settled") ? R : null;
    },
    async refresh(n, t, s = []) {
      const e = s.filter((u) => C.test(u)), w = O(await p(t, e), l(n));
      if (w.order !== t) throw new h("plan", "The seller's service answered about a different order.");
      return w;
    },
    async goOn(n, t) {
      let s;
      try {
        s = await p(t);
      } catch (e) {
        return re.includes(b(e)) || e instanceof h && e.code === "withdrawn" ? null : d(e);
      }
      try {
        const e = O(s, l(n));
        if (e.order === t) return e;
      } catch {
      }
      return c(s, t) ? null : d();
    },
    async paidUp(n, t, s = []) {
      if (!U.test(t)) return null;
      const e = await g(`/v1/orders/${encodeURIComponent(t)}`, "GET");
      if (!e || e.orderId !== t || e.productCoordinate !== n || e.buyerPubkey !== i.pubkey || typeof e.state != "string" || !M.includes(e.state)) return null;
      const w = { listing: n, buyer: i.pubkey, priceSats: Number.MAX_SAFE_INTEGER, sandbox: !!a };
      let u = O(e.paymentPlan, w);
      if (u.order !== t) return null;
      const y = u.legs.filter((P) => P.status !== "settled");
      return y.length > 0 && (!y.every((P) => s.some((E) => D(P, E))) || (u = O(await p(t, s.map((P) => P.proof).filter((P) => C.test(P))), w), u.order !== t || u.legs.some((P) => P.status !== "settled"))) ? null : { sats: u.totalSats, mode: typeof e.deliveryMode == "string" ? e.deliveryMode.slice(0, 40) : "" };
    },
    async unlock(n, t) {
      const s = await g(`/v1/orders/${encodeURIComponent(t)}/unlock`, "POST", { idempotencyKey: H() });
      if (!s || s.orderId !== t || s.productCoordinate !== n.coordinate || s.buyerPubkey !== i.pubkey) throw new h("delivery", "The seller's service answered about a different order.");
      let e = f(s.fulfillmentEvent);
      if ((!e || e.order !== t) && (e = (await A.receipts().catch(() => [])).map((u) => u.receipt).find((u) => u.order === t) ?? null), !e || e.order !== t || !Z(e, { buyer: i.pubkey, listing: n.coordinate, now: Date.now() / 1e3 }))
        throw new h("receipt", "It was paid, but the seller's service gave no receipt. Ask again from the site: you won't be charged twice.");
      let w = "";
      if (typeof s.buyerEnvelope == "string" && s.buyerEnvelope.length > 0 && s.buyerEnvelope.length <= 2e5)
        try {
          const u = JSON.parse(await i.open(r.pubkey, s.buyerEnvelope));
          if (u.orderId !== t || u.productCoordinate !== n.coordinate || u.buyerPubkey !== i.pubkey) throw new Error("another order's");
          w = typeof u.payload == "string" ? u.payload : JSON.stringify(u.payload ?? "");
        } catch {
          throw new h("delivery", "It was paid and the receipt is yours, but what it delivers couldn't be opened. Ask again from the site: you won't be charged twice.");
        }
      return { receipt: e, delivery: w.length <= 2e4 ? w : "" };
    },
    async receipts() {
      const n = await g("/v1/access-entitlements", "GET").catch(d);
      if (!Array.isArray(n?.entitlements)) return d();
      const t = [];
      for (const s of n.entitlements.slice(0, 500)) {
        const e = f(s?.event);
        e && t.push({ receipt: e, status: s.status === "revoked" ? "revoked" : s.status === "expired" ? "expired" : "active" });
      }
      return t;
    }
  };
  return A;
}
async function oe(r, i, o) {
  try {
    return await r.unlock({ coordinate: i }, o);
  } catch (a) {
    throw a instanceof h && (a.code === "receipt" || a.code === "delivery") ? a : new h("receipt", "It is paid in full, and the seller's service hasn't given your receipt yet. Nothing more is owed. Try again later: you won't be charged again.", a instanceof h ? a.serviceCode : "");
  }
}
const ae = ["no-wallet", "not-enough", "bad-input", "refused"], ie = (r) => r?.name === "EcashError" && !ae.includes(String(r.code)), ce = 9e4, le = (r, i) => new Promise((o, a) => {
  const v = setTimeout(() => a(q()), i);
  r.then(o, a).finally(() => clearTimeout(v));
}), q = () => new h("unclear", "Your mint didn't say whether this was paid. Don't pay for it again now. The purchase is kept under Purchases as not finished: look there in a few minutes, and anything that was paid is counted.");
async function we(r) {
  const { client: i, listing: o } = r, a = r.wait ?? ((p) => new Promise((c) => setTimeout(c, p))), v = W(o.coordinate);
  let m = r.plan;
  const g = (r.paid ?? []).map((p) => p.proof).filter(Boolean);
  let l = 0;
  const b = /* @__PURE__ */ new Set(), T = async (p, c) => {
    await r.notePaid?.({ hash: p.hash, role: p.role, to: p.to ?? "", sats: p.sats, proof: typeof c == "string" && C.test(c) ? c : "" }).catch(() => {
    });
  };
  try {
    return await _();
  } catch (p) {
    if (p instanceof h && (p.code === "receipt" || p.code === "delivery")) throw p;
    const c = p instanceof h ? p.code : "";
    throw l > 0 && c !== "amount" && c !== "withdrawn" && m.legs.every((f) => f.status === "settled" || b.has(f.hash)) ? new h("unclear", "This was paid, but the seller's service hasn't counted it yet. Don't pay for it again now. The purchase is kept under Purchases as not finished: look there in a few minutes. What was paid is never charged twice.") : l > 0 ? new ee(l, p) : p;
  }
  async function _() {
    const p = (f) => f.role === "service" ? 0 : f.role === "seller" ? 2 : 1, c = [...m.legs].sort((f, d) => p(f) - p(d) || f.sats - d.sats || ((f.to ?? "") < (d.to ?? "") ? -1 : 1));
    for (const f of c) {
      let d = m.legs.find((e) => e.hash === f.hash);
      if (d.status === "settled") continue;
      if (d.status === "expired") throw new h("expired", "This offer ran out before it was paid. Ask again from the site for a new one.");
      r.progress?.({ paying: d });
      const A = d, n = r.pay(A).then(
        async (e) => (await T(A, e.preimage), e),
        async (e) => {
          throw e?.code === "unsaved" && await T(A, ""), e;
        }
      ), t = await le(n, r.payWaitMs ?? ce).catch((e) => {
        throw ie(e) ? q() : e;
      });
      l += d.sats, b.add(d.hash), typeof t.preimage == "string" && C.test(t.preimage) && g.push(t.preimage);
      let s = !1;
      for (let e = 0; e < (r.tries ?? 15) && !s; e++) {
        e > 0 && await a(1e3), m = await i.refresh(o, m.order, g);
        const w = m.legs.find((u) => u.hash === f.hash);
        if (!w) throw new h("plan", "The seller's service changed the payment plan after a part of it was paid. Nothing more was spent.");
        d = w, s = d.status === "settled";
      }
      if (!s) throw new h("not-settled", "The payment was sent, but the seller's service hasn't seen it arrive yet. Ask again from the site in a minute: you won't be charged twice.");
    }
    if (!v || m.legs.some((f) => f.status !== "settled")) throw new h("not-settled", "Not every part of the payment arrived.");
    return r.progress?.({ unlocking: !0 }), oe(i, o.coordinate, m.order);
  }
}
export {
  ae as NEVER_ASKED,
  ce as PAY_WAIT_MS,
  ee as PartPaidError,
  h as PurchaseError,
  le as answersWithin,
  we as completePurchase,
  ye as createUnlockClient,
  he as holdToListing,
  pe as newOrderKey,
  fe as openSandboxSession,
  O as readPlan,
  oe as unlockPaid
};
