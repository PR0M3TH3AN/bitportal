import { v as D } from "./bitlogin-shared-PoPVOL8o.js";
import { c as G, cT as K, v as q, l as J, cU as Y, s as z, n as B } from "./bitlogin-shared-BFCcnf05.js";
import { s as j } from "./bitlogin-shared-fs9gNCGC.js";
class W extends Error {
  constructor(a, l) {
    super("A part of this was paid, and the rest didn't go."), this.paidSats = a, this.cause_ = l, this.name = "PartPaidError";
  }
}
class u extends Error {
  constructor(a, l, s = "", b = 0) {
    super(l), this.code = a, this.serviceCode = s, this.sats = b, this.name = "PurchaseError";
  }
}
const A = /^[0-9a-f]{64}$/u, _ = /^order_[A-Za-z0-9_-]{12,80}$/u, V = async (i) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(i))), (a) => a.toString(16).padStart(2, "0")).join(""), R = () => crypto.randomUUID().replaceAll("-", "");
function I(i, a) {
  const l = () => {
    throw new u("plan", "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
  }, s = i;
  if (!s || typeof s != "object" || s.productCoordinate !== a.listing || s.buyerPubkey !== a.buyer || s.currency !== "SAT" || s.completionRule !== "all" || typeof s.orderId != "string" || !_.test(s.orderId) || !Array.isArray(s.legs) || s.legs.length < 1 || s.legs.length > 16) return l();
  const b = s.totalSats;
  if (typeof b != "number" || !Number.isSafeInteger(b) || b < 1 || b > a.priceSats) return l();
  const w = /* @__PURE__ */ new Set(), y = [];
  for (const d of s.legs) {
    const v = d?.amountSats, P = d?.status;
    if (!d || typeof v != "number" || !Number.isSafeInteger(v) || v < 1 || typeof d.paymentHash != "string" || !A.test(d.paymentHash) || w.has(d.paymentHash) || P !== "pending" && P !== "settled" && P !== "expired") return l();
    const p = typeof d.paymentRequest == "string" ? d.paymentRequest.trim().toLowerCase() : "", f = d.rail === "sandbox" && d.adapter === "mock" && /^bitunlock-mock:1:[0-9a-f]{64}$/u.test(p);
    if (P !== "settled" && !(a.sandbox ? f : d.rail === "lightning" && J(p) === v)) return l();
    w.add(d.paymentHash);
    const n = d.role === "share" && typeof d.recipientPubkey == "string" && A.test(d.recipientPubkey) ? d.recipientPubkey : "", e = n ? Y(d.label) : "";
    if (d.role === "share" && (!n || !e)) return l();
    y.push({ role: d.role === "seller" ? "seller" : d.role === "bitunlock" ? "service" : n ? "share" : "other", sats: v, invoice: p, hash: d.paymentHash, status: P, ...n ? { to: n, label: e } : {} });
  }
  return y.reduce((d, v) => d + v.sats, 0) !== b ? l() : { order: s.orderId, totalSats: b, legs: y };
}
function ae(i, a, l = {}) {
  const s = () => {
    throw new u("plan", "The seller's service answered with a payment plan that isn't what the seller wrote. Nothing was spent.");
  }, b = i.legs.filter((n) => n.role === "seller"), w = i.legs.filter((n) => n.role === "service"), y = i.legs.filter((n) => n.role === "share");
  if (b.length !== 1 || w.length > 1 || i.legs.some((n) => n.role === "other")) return s();
  if (!a.shared) return y.length === 0 ? void 0 : s();
  if (!a.shares) return s();
  const d = w[0]?.sats ?? 0;
  if (l.fee && d !== Math.min(Math.max(Math.floor(a.priceSats * l.fee.bps / 1e4), l.fee.min), l.fee.max) || i.totalSats !== a.priceSats) return s();
  const v = new Set(a.shares.map((n) => n.to)), P = a.shares.some((n) => n.to === K) ? [...new Set(y.map((n) => n.to ?? "").filter((n) => n && !v.has(n) && n !== l.client))] : [];
  if (![l.client, void 0].flatMap(
    (n) => [...P, void 0].map((e) => q(a.priceSats, a.shares, a.seller, { ...n ? { client: n } : {}, ...e ? { place: e } : {}, ...l.buyer ? { buyer: l.buyer } : {}, charge: d }))
  ).some((n) => {
    if (!n.ok) return !1;
    const e = n.parts.filter((t) => !t.seller);
    return n.parts.find((t) => t.seller).sats === b[0].sats && e.length === y.length && e.every((t) => y.some((o) => o.to === t.to && o.sats === t.sats && o.label === t.label));
  })) return s();
}
const ie = () => R(), U = ["quoted", "partially_paid", "paid", "expired_pending_requote"], X = ["fulfilled", "cancelled", "revoked"], Z = /^[A-Za-z0-9_-]{16,128}$/u;
async function ce(i, a = (l, s) => fetch(l, s)) {
  const l = await a(`${i.endpoint}/sandbox/v1/sessions`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", "content-type": "application/json" }, body: JSON.stringify({ ttlSeconds: 3600 }) }), s = await l.json().catch(() => null);
  if (!l.ok || typeof s?.sessionId != "string" || typeof s.token != "string" || s.sessionId.length > 200 || s.token.length > 400) throw new u("service", "The test service gave no session.");
  return { sessionId: s.sessionId, token: s.token };
}
function le(i, a, l = {}) {
  const s = l.sandbox ?? null, b = l.fetch ?? ((e, t) => fetch(e, t)), w = () => {
    throw new u("service", "The seller's service didn't answer. Nothing was spent.");
  }, y = async (e, t, o, c = !0) => {
    const h = new URL(e, i.endpoint).toString(), r = o === void 0 ? void 0 : JSON.stringify(o), m = new AbortController(), S = setTimeout(() => m.abort(), 2e4);
    try {
      const T = c ? await a.auth({ url: h, method: t, ...t === "POST" ? { payload: await V(r ?? "") } : {} }) : "", k = await b(h, { method: t, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json", ...T ? { authorization: T } : {}, ...s && c ? { "x-bitunlock-sandbox-session": s.sessionId } : {}, ...r === void 0 ? {} : { "content-type": "application/json" } }, ...r === void 0 ? {} : { body: r }, signal: m.signal }), x = await k.text();
      if (x.length > 1e6) return w();
      const N = x ? JSON.parse(x) : null;
      if (!k.ok) {
        const g = N?.error?.code;
        throw new u("service", "The seller's service refused that. Nothing more was spent.", typeof g == "string" ? g.slice(0, 80) : "");
      }
      return N;
    } catch (T) {
      if (T instanceof u) throw T;
      return w();
    } finally {
      clearTimeout(S);
    }
  }, d = (e) => ({ listing: e.coordinate, buyer: a.pubkey, priceSats: e.priceSats, sandbox: !!s }), v = (e) => e instanceof u ? e.serviceCode : "", P = () => {
    throw new u("withdrawn", "This was withdrawn by its seller, and can't be finished.");
  }, p = (e) => {
    const t = B(e, [i]);
    return t && t.buyer === a.pubkey ? t : null;
  }, f = (e) => {
    throw e instanceof u && (e.code === "withdrawn" || e.code === "plan") ? e : new u("service", "Whether you've already paid for this, or part of it, couldn't be checked. Nothing was paid just now, and anything you paid before still counts. Try again in a minute.");
  }, n = {
    async policy() {
      const t = (await y("/.well-known/bitunlock.json", "GET", void 0, !1))?.event;
      if (!t || t.pubkey !== i.pubkey || t.kind !== 30078 || !D(t)) return w();
      let o;
      try {
        o = JSON.parse(t.content);
      } catch {
        return w();
      }
      if (o.endpoint !== i.endpoint || o.servicePubkey !== i.pubkey || o.status !== "active") return w();
      const c = Array.isArray(o.relays) ? o.relays.filter((m) => typeof m == "string" && m.length <= 200 && /^wss?:\/\//u.test(m)).slice(0, 6) : [], h = o.feePolicy, r = (m) => typeof m == "number" && Number.isSafeInteger(m) && m >= 0;
      return { relays: c, sandbox: Array.isArray(o.paymentAdapters) && o.paymentAdapters.includes("mock"), fee: h && r(h.feeBps) && r(h.minimumSats) && r(h.maximumSats) ? { bps: h.feeBps, min: h.minimumSats, max: h.maximumSats } : null };
    },
    async quote(e, t, o) {
      try {
        return I(await y("/v1/quotes", "POST", { productCoordinate: e.coordinate, buyerPubkey: a.pubkey, idempotencyKey: t && Z.test(t) ? t : R(), ...o && A.test(o) ? { clientPubkey: o } : {} }), d(e));
      } catch (c) {
        throw /sold|inventory|reserved|revoked|inactive/u.test(v(c)) ? new u("sold", "This isn't for sale just now. Nothing was spent.") : v(c) === "shares_unavailable" ? new u("sold", "This can't be sold just now: someone its price is shared with can't be paid. Nothing was spent.") : c;
      }
    },
    async settle(e) {
      if (!s || !A.test(e)) throw new u("plan", "That is not a pretend payment a test service takes.");
      if (!(await b(`${i.endpoint}/sandbox/v1/payments/${e}/settle`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", authorization: `Bearer ${s.token}`, "x-bitunlock-sandbox-session": s.sessionId } }).catch(() => null))?.ok) throw new u("service", "The test service didn't settle that pretend payment.");
    },
    async resume(e, t, { paid: o, open: c } = { paid: [], open: [] }) {
      if (t && _.test(t)) {
        const k = await y(`/v1/orders/${encodeURIComponent(t)}`, "GET").catch((g) => v(g) === "order_not_found" ? null : f(g));
        if (!k) return null;
        if (k.orderId !== t || typeof k.state != "string") return f();
        if (X.includes(k.state)) return null;
        if (!U.includes(k.state)) return f();
        if (c.length > 0) {
          const g = I(k.paymentPlan, d(e)), E = c.filter(({ part: O }) => !g.legs.some((C) => C.status === "settled" && j(C, O)));
          if (E.length > 0) {
            const O = E.reduce(($, { part: M }) => $ + M.sats, 0), C = O.toLocaleString("en-US"), H = E.some(({ pending: $ }) => $) ? `Your mint is still sending a payment of ${C} sats for this` : `Your mint couldn't say whether a payment of ${C} sats for this went through`;
            throw new u("uncounted", `${H}. Don't pay for it again: nothing was paid just now, and the purchase is kept under Purchases. Try again in a few minutes.`, "", O);
          }
        }
        let x;
        try {
          x = await n.refresh(e, t, o.map((g) => g.proof));
        } catch (g) {
          if (g instanceof u && g.code === "withdrawn") throw g;
          const E = I(k.paymentPlan, d(e));
          return E.legs.every((O) => O.status === "settled") ? E : f(g);
        }
        const N = x.legs.filter((g) => g.status !== "settled" && o.some((E) => j(g, E))).reduce((g, E) => g + E.sats, 0);
        if (N > 0) throw new u("uncounted", `You've already paid ${N.toLocaleString("en-US")} sats of this, and the seller's service hasn't counted it yet. Don't pay for it again: nothing was paid just now, and the purchase is kept under Purchases. Try again in a few minutes.`, "", N);
        return x;
      }
      const h = await y(`/v1/access-entitlements?${new URLSearchParams({ productCoordinate: e.coordinate })}`, "GET").catch(f);
      if (!h || h.openOrder === void 0) return f();
      if (h.openOrder === null) return null;
      const r = h.openOrder;
      if (typeof r.orderId != "string" || !_.test(r.orderId) || r.productCoordinate !== e.coordinate || typeof r.state != "string" || !U.includes(r.state)) return f();
      const m = r.paymentPlan?.legs, S = r.state === "partially_paid" || r.state === "paid" || Array.isArray(m) && m.some((k) => k?.status === "settled");
      if (!S)
        try {
          I(r.paymentPlan, d(e));
        } catch {
          return null;
        }
      const T = await n.refresh(e, r.orderId).catch(f);
      return S || T.legs.some((k) => k.status === "settled") ? T : null;
    },
    async refresh(e, t, o = []) {
      const c = o.filter((r) => A.test(r)), h = I(
        await y(`/v1/orders/${encodeURIComponent(t)}/refresh`, "POST", { idempotencyKey: R(), ...c.length ? { preimages: c } : {} }).catch((r) => v(r) === "product_revoked" ? P() : Promise.reject(r)),
        d(e)
      );
      if (h.order !== t) throw new u("plan", "The seller's service answered about a different order.");
      return h;
    },
    async paidUp(e, t, o = []) {
      if (!_.test(t)) return null;
      const c = await y(`/v1/orders/${encodeURIComponent(t)}`, "GET");
      if (!c || c.orderId !== t || c.productCoordinate !== e || c.buyerPubkey !== a.pubkey || typeof c.state != "string" || !U.includes(c.state)) return null;
      const h = { listing: e, buyer: a.pubkey, priceSats: Number.MAX_SAFE_INTEGER, sandbox: !!s };
      let r = I(c.paymentPlan, h);
      if (r.order !== t) return null;
      const m = r.legs.filter((S) => S.status !== "settled");
      return m.length > 0 && (!m.every((S) => o.some((T) => j(S, T))) || (r = I(await y(`/v1/orders/${encodeURIComponent(t)}/refresh`, "POST", { idempotencyKey: R(), preimages: o.map((S) => S.proof).filter((S) => A.test(S)) }), h), r.order !== t || r.legs.some((S) => S.status !== "settled"))) ? null : { sats: r.totalSats, mode: typeof c.deliveryMode == "string" ? c.deliveryMode.slice(0, 40) : "" };
    },
    async unlock(e, t) {
      const o = await y(`/v1/orders/${encodeURIComponent(t)}/unlock`, "POST", { idempotencyKey: R() });
      if (!o || o.orderId !== t || o.productCoordinate !== e.coordinate || o.buyerPubkey !== a.pubkey) throw new u("delivery", "The seller's service answered about a different order.");
      let c = p(o.fulfillmentEvent);
      if ((!c || c.order !== t) && (c = (await n.receipts().catch(() => [])).map((r) => r.receipt).find((r) => r.order === t) ?? null), !c || c.order !== t || !z(c, { buyer: a.pubkey, listing: e.coordinate, now: Date.now() / 1e3 }))
        throw new u("receipt", "It was paid, but the seller's service gave no receipt. Ask again from the site: you won't be charged twice.");
      let h = "";
      if (typeof o.buyerEnvelope == "string" && o.buyerEnvelope.length > 0 && o.buyerEnvelope.length <= 2e5)
        try {
          const r = JSON.parse(await a.open(i.pubkey, o.buyerEnvelope));
          if (r.orderId !== t || r.productCoordinate !== e.coordinate || r.buyerPubkey !== a.pubkey) throw new Error("another order's");
          h = typeof r.payload == "string" ? r.payload : JSON.stringify(r.payload ?? "");
        } catch {
          throw new u("delivery", "It was paid and the receipt is yours, but what it delivers couldn't be opened. Ask again from the site: you won't be charged twice.");
        }
      return { receipt: c, delivery: h.length <= 2e4 ? h : "" };
    },
    async receipts() {
      const e = await y("/v1/access-entitlements", "GET").catch(f);
      if (!Array.isArray(e?.entitlements)) return f();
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
async function F(i, a, l) {
  try {
    return await i.unlock({ coordinate: a }, l);
  } catch (s) {
    throw s instanceof u && (s.code === "receipt" || s.code === "delivery") ? s : new u("receipt", "It is paid in full, and the seller's service hasn't given your receipt yet. Nothing more is owed. Try again later: you won't be charged again.", s instanceof u ? s.serviceCode : "");
  }
}
const Q = ["no-wallet", "not-enough", "bad-input"], ee = (i) => i?.name === "EcashError" && !Q.includes(String(i.code)), te = 9e4, re = (i, a) => new Promise((l, s) => {
  const b = setTimeout(() => s(L()), a);
  i.then(l, s).finally(() => clearTimeout(b));
}), L = () => new u("unclear", "Your mint didn't say whether this was paid. Don't pay for it again now. The purchase is kept under Purchases as not finished: look there in a few minutes, and anything that was paid is counted.");
async function de(i) {
  const { client: a, listing: l } = i, s = i.wait ?? ((p) => new Promise((f) => setTimeout(f, p))), b = G(l.coordinate);
  let w = i.plan;
  const y = (i.paid ?? []).map((p) => p.proof).filter(Boolean);
  let d = 0;
  const v = async (p, f) => {
    await i.notePaid?.({ hash: p.hash, role: p.role, to: p.to ?? "", sats: p.sats, proof: typeof f == "string" && A.test(f) ? f : "" }).catch(() => {
    });
  };
  try {
    return await P();
  } catch (p) {
    throw p instanceof u && (p.code === "receipt" || p.code === "delivery") ? p : d > 0 ? new W(d, p) : p;
  }
  async function P() {
    const p = (n) => n.role === "service" ? 0 : n.role === "seller" ? 2 : 1, f = [...w.legs].sort((n, e) => p(n) - p(e) || n.sats - e.sats || ((n.to ?? "") < (e.to ?? "") ? -1 : 1));
    for (const n of f) {
      let e = w.legs.find((r) => r.hash === n.hash);
      if (e.status === "settled") continue;
      if (e.status === "expired") throw new u("expired", "This offer ran out before it was paid. Ask again from the site for a new one.");
      i.progress?.({ paying: e });
      const t = e, o = i.pay(t).then(
        async (r) => (await v(t, r.preimage), r),
        async (r) => {
          throw r?.code === "unsaved" && await v(t, ""), r;
        }
      ), c = await re(o, i.payWaitMs ?? te).catch((r) => {
        throw ee(r) ? L() : r;
      });
      d += e.sats, typeof c.preimage == "string" && A.test(c.preimage) && y.push(c.preimage);
      let h = !1;
      for (let r = 0; r < (i.tries ?? 15) && !h; r++) {
        r > 0 && await s(1e3), w = await a.refresh(l, w.order, y);
        const m = w.legs.find((S) => S.hash === n.hash);
        if (!m) throw new u("plan", "The seller's service changed the payment plan after a part of it was paid. Nothing more was spent.");
        e = m, h = e.status === "settled";
      }
      if (!h) throw new u("not-settled", "The payment was sent, but the seller's service hasn't seen it arrive yet. Ask again from the site in a minute: you won't be charged twice.");
    }
    if (!b || w.legs.some((n) => n.status !== "settled")) throw new u("not-settled", "Not every part of the payment arrived.");
    return i.progress?.({ unlocking: !0 }), F(a, l.coordinate, w.order);
  }
}
export {
  Q as NEVER_ASKED,
  te as PAY_WAIT_MS,
  W as PartPaidError,
  u as PurchaseError,
  re as answersWithin,
  de as completePurchase,
  le as createUnlockClient,
  ae as holdToListing,
  ie as newOrderKey,
  ce as openSandboxSession,
  I as readPlan,
  F as unlockPaid
};
