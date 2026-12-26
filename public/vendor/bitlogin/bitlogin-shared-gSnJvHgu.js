import { k as G, eB as K, H as q, v as J, eC as Y, E as B, V as z, A as W } from "./bitlogin-shared-B1eUgpPU.js";
import { s as U } from "./bitlogin-shared-pQBNQno_.js";
class V extends Error {
  constructor(a, l) {
    super("A part of this was paid, and the rest didn't go."), this.paidSats = a, this.cause_ = l, this.name = "PartPaidError";
  }
}
class u extends Error {
  constructor(a, l, r = "", g = 0) {
    super(l), this.code = a, this.serviceCode = r, this.sats = g, this.name = "PurchaseError";
  }
}
const A = /^[0-9a-f]{64}$/u, $ = /^order_[A-Za-z0-9_-]{12,80}$/u, X = async (i) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(i))), (a) => a.toString(16).padStart(2, "0")).join(""), _ = () => crypto.randomUUID().replaceAll("-", "");
function x(i, a) {
  const l = () => {
    throw new u("plan", "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
  }, r = i;
  if (!r || typeof r != "object" || r.productCoordinate !== a.listing || r.buyerPubkey !== a.buyer || r.currency !== "SAT" || r.completionRule !== "all" || typeof r.orderId != "string" || !$.test(r.orderId) || !Array.isArray(r.legs) || r.legs.length < 1 || r.legs.length > 16) return l();
  const g = r.totalSats;
  if (typeof g != "number" || !Number.isSafeInteger(g) || g < 1 || g > a.priceSats) return l();
  const m = /* @__PURE__ */ new Set(), w = [];
  for (const d of r.legs) {
    const b = d?.amountSats, P = d?.status;
    if (!d || typeof b != "number" || !Number.isSafeInteger(b) || b < 1 || typeof d.paymentHash != "string" || !A.test(d.paymentHash) || m.has(d.paymentHash) || P !== "pending" && P !== "settled" && P !== "expired") return l();
    const p = typeof d.paymentRequest == "string" ? d.paymentRequest.trim().toLowerCase() : "", y = d.rail === "sandbox" && d.adapter === "mock" && /^bitunlock-mock:1:[0-9a-f]{64}$/u.test(p);
    if (P !== "settled" && !(a.sandbox ? y : d.rail === "lightning" && J(p) === b)) return l();
    m.add(d.paymentHash);
    const n = d.role === "share" && typeof d.recipientPubkey == "string" && A.test(d.recipientPubkey) ? d.recipientPubkey : "", e = n ? Y(d.label) : "";
    if (d.role === "share" && (!n || !e)) return l();
    w.push({ role: d.role === "seller" ? "seller" : d.role === "bitunlock" ? "service" : n ? "share" : "other", sats: b, invoice: p, hash: d.paymentHash, status: P, ...n ? { to: n, label: e } : {} });
  }
  return w.reduce((d, b) => d + b.sats, 0) !== g ? l() : { order: r.orderId, totalSats: g, legs: w };
}
function ae(i, a, l = {}) {
  const r = () => {
    throw new u("plan", "The seller's service answered with a payment plan that isn't what the seller wrote. Nothing was spent.");
  }, g = i.legs.filter((n) => n.role === "seller"), m = i.legs.filter((n) => n.role === "service"), w = i.legs.filter((n) => n.role === "share");
  if (g.length !== 1 || m.length > 1 || i.legs.some((n) => n.role === "other")) return r();
  if (!a.shared) return w.length === 0 ? void 0 : r();
  if (!a.shares) return r();
  const d = m[0]?.sats ?? 0;
  if (l.fee && d !== Math.min(Math.max(Math.floor(a.priceSats * l.fee.bps / 1e4), l.fee.min), l.fee.max) || i.totalSats !== a.priceSats) return r();
  const b = new Set(a.shares.map((n) => n.to)), P = a.shares.some((n) => n.to === K) ? [...new Set(w.map((n) => n.to ?? "").filter((n) => n && !b.has(n) && n !== l.client))] : [];
  if (![l.client, void 0].flatMap(
    (n) => [...P, void 0].map((e) => q(a.priceSats, a.shares, a.seller, { ...n ? { client: n } : {}, ...e ? { place: e } : {}, ...l.buyer ? { buyer: l.buyer } : {}, charge: d }))
  ).some((n) => {
    if (!n.ok) return !1;
    const e = n.parts.filter((t) => !t.seller);
    return n.parts.find((t) => t.seller).sats === g[0].sats && e.length === w.length && e.every((t) => w.some((o) => o.to === t.to && o.sats === t.sats && o.label === t.label));
  })) return r();
}
const ie = () => _(), H = ["quoted", "partially_paid", "paid", "expired_pending_requote"], Z = ["fulfilled", "cancelled", "revoked"], F = /^[A-Za-z0-9_-]{16,128}$/u;
async function ce(i, a = (l, r) => fetch(l, r)) {
  const l = await a(`${i.endpoint}/sandbox/v1/sessions`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", "content-type": "application/json" }, body: JSON.stringify({ ttlSeconds: 3600 }) }), r = await l.json().catch(() => null);
  if (!l.ok || typeof r?.sessionId != "string" || typeof r.token != "string" || r.sessionId.length > 200 || r.token.length > 400) throw new u("service", "The test service gave no session.");
  return { sessionId: r.sessionId, token: r.token };
}
function le(i, a, l = {}) {
  const r = l.sandbox ?? null, g = l.fetch ?? ((e, t) => fetch(e, t)), m = () => {
    throw new u("service", "The seller's service didn't answer. Nothing was spent.");
  }, w = async (e, t, o, c = !0) => {
    const f = new URL(e, i.endpoint).toString(), s = o === void 0 ? void 0 : JSON.stringify(o), h = new AbortController(), v = setTimeout(() => h.abort(), 2e4);
    try {
      const T = c ? await a.auth({ url: f, method: t, ...t === "POST" ? { payload: await X(s ?? "") } : {} }) : "", I = await g(f, { method: t, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json", ...T ? { authorization: T } : {}, ...r && c ? { "x-bitunlock-sandbox-session": r.sessionId } : {}, ...s === void 0 ? {} : { "content-type": "application/json" } }, ...s === void 0 ? {} : { body: s }, signal: h.signal }), k = await I.text();
      if (k.length > 1e6) return m();
      const N = k ? JSON.parse(k) : null;
      if (!I.ok) {
        const C = N?.error?.code;
        throw new u("service", "The seller's service refused that. Nothing more was spent.", typeof C == "string" ? C.slice(0, 80) : "");
      }
      return N;
    } catch (T) {
      if (T instanceof u) throw T;
      return m();
    } finally {
      clearTimeout(v);
    }
  }, d = (e) => ({ listing: e.coordinate, buyer: a.pubkey, priceSats: e.priceSats, sandbox: !!r }), b = (e) => e instanceof u ? e.serviceCode : "", P = () => {
    throw new u("withdrawn", "This was withdrawn by its seller, and can't be finished.");
  }, p = (e) => {
    const t = W(e, [i]);
    return t && t.buyer === a.pubkey ? t : null;
  }, y = (e) => {
    throw e instanceof u && (e.code === "withdrawn" || e.code === "plan") ? e : new u("service", "Whether you've already paid for this, or part of it, couldn't be checked. Nothing was paid just now, and anything you paid before still counts. Try again in a minute.");
  }, n = {
    async policy() {
      const t = (await w("/.well-known/bitunlock.json", "GET", void 0, !1))?.event;
      if (!t || t.pubkey !== i.pubkey || t.kind !== 30078 || !z(t)) return m();
      let o;
      try {
        o = JSON.parse(t.content);
      } catch {
        return m();
      }
      if (o.endpoint !== i.endpoint || o.servicePubkey !== i.pubkey || o.status !== "active") return m();
      const c = Array.isArray(o.relays) ? o.relays.filter((h) => typeof h == "string" && h.length <= 200 && /^wss?:\/\//u.test(h)).slice(0, 6) : [], f = o.feePolicy, s = (h) => typeof h == "number" && Number.isSafeInteger(h) && h >= 0;
      return { relays: c, sandbox: Array.isArray(o.paymentAdapters) && o.paymentAdapters.includes("mock"), fee: f && s(f.feeBps) && s(f.minimumSats) && s(f.maximumSats) ? { bps: f.feeBps, min: f.minimumSats, max: f.maximumSats } : null };
    },
    async quote(e, t, o) {
      try {
        return x(await w("/v1/quotes", "POST", { productCoordinate: e.coordinate, buyerPubkey: a.pubkey, idempotencyKey: t && F.test(t) ? t : _(), ...o && A.test(o) ? { clientPubkey: o } : {} }), d(e));
      } catch (c) {
        throw /sold|inventory|reserved|revoked|inactive/u.test(b(c)) ? new u("sold", "This isn't for sale just now. Nothing was spent.") : b(c) === "shares_unavailable" ? new u("sold", "This can't be sold just now: someone its price is shared with can't be paid. Nothing was spent.") : c;
      }
    },
    async settle(e) {
      if (!r || !A.test(e)) throw new u("plan", "That is not a pretend payment a test service takes.");
      if (!(await g(`${i.endpoint}/sandbox/v1/payments/${e}/settle`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", authorization: `Bearer ${r.token}`, "x-bitunlock-sandbox-session": r.sessionId } }).catch(() => null))?.ok) throw new u("service", "The test service didn't settle that pretend payment.");
    },
    async resume(e, t, { paid: o, open: c } = { paid: [], open: [] }, f) {
      if (t && $.test(t)) {
        const k = await w(`/v1/orders/${encodeURIComponent(t)}`, "GET").catch((S) => b(S) === "order_not_found" ? null : y(S));
        if (!k) return null;
        if (k.orderId !== t || typeof k.state != "string") return y();
        if (Z.includes(k.state)) return null;
        if (!H.includes(k.state)) return y();
        if (c.length > 0) {
          const S = x(k.paymentPlan, d(e)), E = c.filter(({ part: O }) => !S.legs.some((R) => R.status === "settled" && U(R, O)));
          if (E.length > 0) {
            const O = E.reduce((j, { part: D }) => j + D.sats, 0), R = O.toLocaleString("en-US"), M = E.some(({ pending: j }) => j) ? `Your mint is still sending a payment of ${R} sats for this` : `Your mint couldn't say whether a payment of ${R} sats for this went through`;
            throw new u("uncounted", `${M}. Don't pay for it again: nothing was paid just now, and the purchase is kept under Purchases. Try again in a few minutes.`, "", O);
          }
        }
        let N;
        try {
          N = await n.refresh(e, t, o.map((S) => S.proof));
        } catch (S) {
          if (S instanceof u && S.code === "withdrawn") throw S;
          const E = x(k.paymentPlan, d(e));
          return E.legs.every((O) => O.status === "settled") ? E : y(S);
        }
        const C = N.legs.filter((S) => S.status !== "settled" && o.some((E) => U(S, E))).reduce((S, E) => S + E.sats, 0);
        if (C > 0) throw new u("uncounted", `You've already paid ${C.toLocaleString("en-US")} sats of this, and the seller's service hasn't counted it yet. Don't pay for it again: nothing was paid just now, and the purchase is kept under Purchases. Try again in a few minutes.`, "", C);
        return N;
      }
      const s = await w(`/v1/access-entitlements?${new URLSearchParams({ productCoordinate: e.coordinate })}`, "GET").catch(y);
      if (!s || s.openOrder === void 0) return y();
      if (s.openOrder === null) return null;
      const h = s.openOrder;
      if (typeof h.orderId != "string" || !$.test(h.orderId) || h.productCoordinate !== e.coordinate || typeof h.state != "string" || !H.includes(h.state)) return y();
      const v = h.paymentPlan?.legs, T = h.state === "partially_paid" || h.state === "paid" || Array.isArray(v) && v.some((k) => k?.status === "settled");
      if (!T)
        try {
          x(h.paymentPlan, d(e));
        } catch {
          return null;
        }
      const I = await n.refresh(e, h.orderId).catch(y);
      return T || I.order === f || I.legs.some((k) => k.status === "settled") ? I : null;
    },
    async refresh(e, t, o = []) {
      const c = o.filter((s) => A.test(s)), f = x(
        await w(`/v1/orders/${encodeURIComponent(t)}/refresh`, "POST", { idempotencyKey: _(), ...c.length ? { preimages: c } : {} }).catch((s) => b(s) === "product_revoked" ? P() : Promise.reject(s)),
        d(e)
      );
      if (f.order !== t) throw new u("plan", "The seller's service answered about a different order.");
      return f;
    },
    async paidUp(e, t, o = []) {
      if (!$.test(t)) return null;
      const c = await w(`/v1/orders/${encodeURIComponent(t)}`, "GET");
      if (!c || c.orderId !== t || c.productCoordinate !== e || c.buyerPubkey !== a.pubkey || typeof c.state != "string" || !H.includes(c.state)) return null;
      const f = { listing: e, buyer: a.pubkey, priceSats: Number.MAX_SAFE_INTEGER, sandbox: !!r };
      let s = x(c.paymentPlan, f);
      if (s.order !== t) return null;
      const h = s.legs.filter((v) => v.status !== "settled");
      return h.length > 0 && (!h.every((v) => o.some((T) => U(v, T))) || (s = x(await w(`/v1/orders/${encodeURIComponent(t)}/refresh`, "POST", { idempotencyKey: _(), preimages: o.map((v) => v.proof).filter((v) => A.test(v)) }), f), s.order !== t || s.legs.some((v) => v.status !== "settled"))) ? null : { sats: s.totalSats, mode: typeof c.deliveryMode == "string" ? c.deliveryMode.slice(0, 40) : "" };
    },
    async unlock(e, t) {
      const o = await w(`/v1/orders/${encodeURIComponent(t)}/unlock`, "POST", { idempotencyKey: _() });
      if (!o || o.orderId !== t || o.productCoordinate !== e.coordinate || o.buyerPubkey !== a.pubkey) throw new u("delivery", "The seller's service answered about a different order.");
      let c = p(o.fulfillmentEvent);
      if ((!c || c.order !== t) && (c = (await n.receipts().catch(() => [])).map((s) => s.receipt).find((s) => s.order === t) ?? null), !c || c.order !== t || !B(c, { buyer: a.pubkey, listing: e.coordinate, now: Date.now() / 1e3 }))
        throw new u("receipt", "It was paid, but the seller's service gave no receipt. Ask again from the site: you won't be charged twice.");
      let f = "";
      if (typeof o.buyerEnvelope == "string" && o.buyerEnvelope.length > 0 && o.buyerEnvelope.length <= 2e5)
        try {
          const s = JSON.parse(await a.open(i.pubkey, o.buyerEnvelope));
          if (s.orderId !== t || s.productCoordinate !== e.coordinate || s.buyerPubkey !== a.pubkey) throw new Error("another order's");
          f = typeof s.payload == "string" ? s.payload : JSON.stringify(s.payload ?? "");
        } catch {
          throw new u("delivery", "It was paid and the receipt is yours, but what it delivers couldn't be opened. Ask again from the site: you won't be charged twice.");
        }
      return { receipt: c, delivery: f.length <= 2e4 ? f : "" };
    },
    async receipts() {
      const e = await w("/v1/access-entitlements", "GET").catch(y);
      if (!Array.isArray(e?.entitlements)) return y();
      const t = [];
      for (const o of e.entitlements.slice(0, 500)) {
        const c = p(o?.event);
        c && t.push({ receipt: c, status: o.status === "revoked" ? "revoked" : o.status === "expired" ? "expired" : "active" });
      }
      return t;
    }
  };
  return n;
}
async function Q(i, a, l) {
  try {
    return await i.unlock({ coordinate: a }, l);
  } catch (r) {
    throw r instanceof u && (r.code === "receipt" || r.code === "delivery") ? r : new u("receipt", "It is paid in full, and the seller's service hasn't given your receipt yet. Nothing more is owed. Try again later: you won't be charged again.", r instanceof u ? r.serviceCode : "");
  }
}
const ee = ["no-wallet", "not-enough", "bad-input", "refused"], te = (i) => i?.name === "EcashError" && !ee.includes(String(i.code)), re = 9e4, se = (i, a) => new Promise((l, r) => {
  const g = setTimeout(() => r(L()), a);
  i.then(l, r).finally(() => clearTimeout(g));
}), L = () => new u("unclear", "Your mint didn't say whether this was paid. Don't pay for it again now. The purchase is kept under Purchases as not finished: look there in a few minutes, and anything that was paid is counted.");
async function de(i) {
  const { client: a, listing: l } = i, r = i.wait ?? ((p) => new Promise((y) => setTimeout(y, p))), g = G(l.coordinate);
  let m = i.plan;
  const w = (i.paid ?? []).map((p) => p.proof).filter(Boolean);
  let d = 0;
  const b = async (p, y) => {
    await i.notePaid?.({ hash: p.hash, role: p.role, to: p.to ?? "", sats: p.sats, proof: typeof y == "string" && A.test(y) ? y : "" }).catch(() => {
    });
  };
  try {
    return await P();
  } catch (p) {
    throw p instanceof u && (p.code === "receipt" || p.code === "delivery") ? p : d > 0 ? new V(d, p) : p;
  }
  async function P() {
    const p = (n) => n.role === "service" ? 0 : n.role === "seller" ? 2 : 1, y = [...m.legs].sort((n, e) => p(n) - p(e) || n.sats - e.sats || ((n.to ?? "") < (e.to ?? "") ? -1 : 1));
    for (const n of y) {
      let e = m.legs.find((s) => s.hash === n.hash);
      if (e.status === "settled") continue;
      if (e.status === "expired") throw new u("expired", "This offer ran out before it was paid. Ask again from the site for a new one.");
      i.progress?.({ paying: e });
      const t = e, o = i.pay(t).then(
        async (s) => (await b(t, s.preimage), s),
        async (s) => {
          throw s?.code === "unsaved" && await b(t, ""), s;
        }
      ), c = await se(o, i.payWaitMs ?? re).catch((s) => {
        throw te(s) ? L() : s;
      });
      d += e.sats, typeof c.preimage == "string" && A.test(c.preimage) && w.push(c.preimage);
      let f = !1;
      for (let s = 0; s < (i.tries ?? 15) && !f; s++) {
        s > 0 && await r(1e3), m = await a.refresh(l, m.order, w);
        const h = m.legs.find((v) => v.hash === n.hash);
        if (!h) throw new u("plan", "The seller's service changed the payment plan after a part of it was paid. Nothing more was spent.");
        e = h, f = e.status === "settled";
      }
      if (!f) throw new u("not-settled", "The payment was sent, but the seller's service hasn't seen it arrive yet. Ask again from the site in a minute: you won't be charged twice.");
    }
    if (!g || m.legs.some((n) => n.status !== "settled")) throw new u("not-settled", "Not every part of the payment arrived.");
    return i.progress?.({ unlocking: !0 }), Q(a, l.coordinate, m.order);
  }
}
export {
  ee as NEVER_ASKED,
  re as PAY_WAIT_MS,
  V as PartPaidError,
  u as PurchaseError,
  se as answersWithin,
  de as completePurchase,
  le as createUnlockClient,
  ae as holdToListing,
  ie as newOrderKey,
  ce as openSandboxSession,
  x as readPlan,
  Q as unlockPaid
};
