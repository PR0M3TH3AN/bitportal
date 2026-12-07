import { v as C } from "./bitlogin-shared-DlPbKeeD.js";
import { c as j, t as I, j as R, a0 as _, p as $, k as U } from "./bitlogin-shared-DFnA1kCu.js";
class H extends Error {
  constructor(a, i) {
    super("A part of this was paid, and the rest didn't go."), this.paidSats = a, this.cause_ = i, this.name = "PartPaidError";
  }
}
class p extends Error {
  constructor(a, i, r = "") {
    super(i), this.code = a, this.serviceCode = r, this.name = "PurchaseError";
  }
}
const v = /^[0-9a-f]{64}$/u, N = /^order_[A-Za-z0-9_-]{12,80}$/u, q = async (d) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(d))), (a) => a.toString(16).padStart(2, "0")).join(""), P = () => crypto.randomUUID().replaceAll("-", "");
function k(d, a) {
  const i = () => {
    throw new p("plan", "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
  }, r = d;
  if (!r || typeof r != "object" || r.productCoordinate !== a.listing || r.buyerPubkey !== a.buyer || r.currency !== "SAT" || r.completionRule !== "all" || typeof r.orderId != "string" || !N.test(r.orderId) || !Array.isArray(r.legs) || r.legs.length < 1 || r.legs.length > 16) return i();
  const m = r.totalSats;
  if (typeof m != "number" || !Number.isSafeInteger(m) || m < 1 || m > a.priceSats) return i();
  const w = /* @__PURE__ */ new Set(), y = [];
  for (const o of r.legs) {
    const b = o?.amountSats, f = o?.status;
    if (!o || typeof b != "number" || !Number.isSafeInteger(b) || b < 1 || typeof o.paymentHash != "string" || !v.test(o.paymentHash) || w.has(o.paymentHash) || f !== "pending" && f !== "settled" && f !== "expired") return i();
    const u = typeof o.paymentRequest == "string" ? o.paymentRequest.trim().toLowerCase() : "", h = o.rail === "sandbox" && o.adapter === "mock" && /^bitunlock-mock:1:[0-9a-f]{64}$/u.test(u);
    if (f !== "settled" && !(a.sandbox ? h : o.rail === "lightning" && R(u) === b)) return i();
    w.add(o.paymentHash);
    const e = o.role === "share" && typeof o.recipientPubkey == "string" && v.test(o.recipientPubkey) ? o.recipientPubkey : "", t = e ? _(o.label) : "";
    if (o.role === "share" && (!e || !t)) return i();
    y.push({ role: o.role === "seller" ? "seller" : o.role === "bitunlock" ? "service" : e ? "share" : "other", sats: b, invoice: u, hash: o.paymentHash, status: f, ...e ? { to: e, label: t } : {} });
  }
  return y.reduce((o, b) => o + b.sats, 0) !== m ? i() : { order: r.orderId, totalSats: m, legs: y };
}
function z(d, a, i = {}) {
  const r = () => {
    throw new p("plan", "The seller's service answered with a payment plan that isn't what the seller wrote. Nothing was spent.");
  }, m = d.legs.filter((u) => u.role === "seller"), w = d.legs.filter((u) => u.role === "service"), y = d.legs.filter((u) => u.role === "share");
  if (m.length !== 1 || w.length > 1 || d.legs.some((u) => u.role === "other")) return r();
  if (!a.shared) return y.length === 0 ? void 0 : r();
  if (!a.shares) return r();
  const o = w[0]?.sats ?? 0;
  if (i.fee && o !== Math.min(Math.max(Math.floor(a.priceSats * i.fee.bps / 1e4), i.fee.min), i.fee.max) || d.totalSats !== a.priceSats || ![I(a.priceSats, a.shares, a.seller, { ...i.client ? { client: i.client } : {}, charge: o }), I(a.priceSats, a.shares, a.seller, { charge: o })].some((u) => {
    if (!u.ok) return !1;
    const h = u.parts.filter((e) => !e.seller);
    return u.parts.find((e) => e.seller).sats === m[0].sats && h.length === y.length && h.every((e) => y.some((t) => t.to === e.to && t.sats === e.sats && t.label === e.label));
  })) return r();
}
const D = () => P(), L = /^[A-Za-z0-9_-]{16,128}$/u;
async function K(d, a = (i, r) => fetch(i, r)) {
  const i = await a(`${d.endpoint}/sandbox/v1/sessions`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", "content-type": "application/json" }, body: JSON.stringify({ ttlSeconds: 3600 }) }), r = await i.json().catch(() => null);
  if (!i.ok || typeof r?.sessionId != "string" || typeof r.token != "string" || r.sessionId.length > 200 || r.token.length > 400) throw new p("service", "The test service gave no session.");
  return { sessionId: r.sessionId, token: r.token };
}
function B(d, a, i = {}) {
  const r = i.sandbox ?? null, m = i.fetch ?? ((e, t) => fetch(e, t)), w = () => {
    throw new p("service", "The seller's service didn't answer. Nothing was spent.");
  }, y = async (e, t, s, c = !0) => {
    const l = new URL(e, d.endpoint).toString(), n = s === void 0 ? void 0 : JSON.stringify(s), g = new AbortController(), O = setTimeout(() => g.abort(), 2e4);
    try {
      const S = c ? await a.auth({ url: l, method: t, ...t === "POST" ? { payload: await q(n ?? "") } : {} }) : "", x = await m(l, { method: t, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json", ...S ? { authorization: S } : {}, ...r && c ? { "x-bitunlock-sandbox-session": r.sessionId } : {}, ...n === void 0 ? {} : { "content-type": "application/json" } }, ...n === void 0 ? {} : { body: n }, signal: g.signal }), T = await x.text();
      if (T.length > 1e6) return w();
      const A = T ? JSON.parse(T) : null;
      if (!x.ok) {
        const E = A?.error?.code;
        throw new p("service", "The seller's service refused that. Nothing more was spent.", typeof E == "string" ? E.slice(0, 80) : "");
      }
      return A;
    } catch (S) {
      if (S instanceof p) throw S;
      return w();
    } finally {
      clearTimeout(O);
    }
  }, o = (e) => ({ listing: e.coordinate, buyer: a.pubkey, priceSats: e.priceSats, sandbox: !!r }), b = (e) => e instanceof p ? e.serviceCode : "", f = () => {
    throw new p("withdrawn", "This was withdrawn by its seller, and can't be finished.");
  }, u = (e) => {
    const t = U(e, [d]);
    return t && t.buyer === a.pubkey ? t : null;
  }, h = {
    async policy() {
      const t = (await y("/.well-known/bitunlock.json", "GET", void 0, !1))?.event;
      if (!t || t.pubkey !== d.pubkey || t.kind !== 30078 || !C(t)) return w();
      let s;
      try {
        s = JSON.parse(t.content);
      } catch {
        return w();
      }
      if (s.endpoint !== d.endpoint || s.servicePubkey !== d.pubkey || s.status !== "active") return w();
      const c = Array.isArray(s.relays) ? s.relays.filter((g) => typeof g == "string" && g.length <= 200 && /^wss?:\/\//u.test(g)).slice(0, 6) : [], l = s.feePolicy, n = (g) => typeof g == "number" && Number.isSafeInteger(g) && g >= 0;
      return { relays: c, sandbox: Array.isArray(s.paymentAdapters) && s.paymentAdapters.includes("mock"), fee: l && n(l.feeBps) && n(l.minimumSats) && n(l.maximumSats) ? { bps: l.feeBps, min: l.minimumSats, max: l.maximumSats } : null };
    },
    async quote(e, t, s) {
      try {
        return k(await y("/v1/quotes", "POST", { productCoordinate: e.coordinate, buyerPubkey: a.pubkey, idempotencyKey: t && L.test(t) ? t : P(), ...s && v.test(s) ? { clientPubkey: s } : {} }), o(e));
      } catch (c) {
        throw /sold|inventory|reserved|revoked|inactive/u.test(b(c)) ? new p("sold", "This isn't for sale just now. Nothing was spent.") : b(c) === "shares_unavailable" ? new p("sold", "This can't be sold just now: someone its price is shared with can't be paid. Nothing was spent.") : c;
      }
    },
    async settle(e) {
      if (!r || !v.test(e)) throw new p("plan", "That is not a pretend payment a test service takes.");
      if (!(await m(`${d.endpoint}/sandbox/v1/payments/${e}/settle`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", authorization: `Bearer ${r.token}`, "x-bitunlock-sandbox-session": r.sessionId } }).catch(() => null))?.ok) throw new p("service", "The test service didn't settle that pretend payment.");
    },
    async resume(e, t) {
      const s = ["quoted", "partially_paid", "paid", "expired_pending_requote"];
      if (t && N.test(t)) {
        const l = await y(`/v1/orders/${encodeURIComponent(t)}`, "GET").catch(() => null);
        if (!l || l.orderId !== t || !s.includes(String(l.state))) return null;
        try {
          return await h.refresh(e, t);
        } catch (n) {
          if (n instanceof p && n.code === "withdrawn") throw n;
          return k(l.paymentPlan, o(e));
        }
      }
      const c = await y(`/v1/orders?${new URLSearchParams({ productCoordinate: e.coordinate })}`, "GET").catch(() => null);
      for (const l of Array.isArray(c?.orders) ? c.orders.slice(0, 20) : [])
        if (!(l?.state !== "partially_paid" && l?.state !== "paid" && l?.state !== "expired_pending_requote"))
          try {
            const n = k(l.paymentPlan, o(e));
            return await h.refresh(e, n.order).catch((g) => {
              if (g instanceof p && g.code === "withdrawn") throw g;
              return n;
            });
          } catch (n) {
            if (n instanceof p && n.code === "withdrawn") throw n;
            continue;
          }
      return null;
    },
    async refresh(e, t, s = []) {
      const c = s.filter((n) => v.test(n)), l = k(
        await y(`/v1/orders/${encodeURIComponent(t)}/refresh`, "POST", { idempotencyKey: P(), ...c.length ? { preimages: c } : {} }).catch((n) => b(n) === "product_revoked" ? f() : Promise.reject(n)),
        o(e)
      );
      if (l.order !== t) throw new p("plan", "The seller's service answered about a different order.");
      return l;
    },
    async unlock(e, t) {
      const s = await y(`/v1/orders/${encodeURIComponent(t)}/unlock`, "POST", { idempotencyKey: P() });
      if (!s || s.orderId !== t || s.productCoordinate !== e.coordinate || s.buyerPubkey !== a.pubkey) throw new p("delivery", "The seller's service answered about a different order.");
      let c = u(s.fulfillmentEvent);
      if ((!c || c.order !== t) && (c = (await h.receipts()).map((n) => n.receipt).find((n) => n.order === t) ?? null), !c || c.order !== t || !$(c, { buyer: a.pubkey, listing: e.coordinate, now: Date.now() / 1e3 }))
        throw new p("receipt", "It was paid, but the seller's service gave no receipt. Ask again from the site: you won't be charged twice.");
      let l = "";
      if (typeof s.buyerEnvelope == "string" && s.buyerEnvelope.length > 0 && s.buyerEnvelope.length <= 2e5)
        try {
          const n = JSON.parse(await a.open(d.pubkey, s.buyerEnvelope));
          if (n.orderId !== t || n.productCoordinate !== e.coordinate || n.buyerPubkey !== a.pubkey) throw new Error("another order's");
          l = typeof n.payload == "string" ? n.payload : JSON.stringify(n.payload ?? "");
        } catch {
          throw new p("delivery", "It was paid and the receipt is yours, but what it delivers couldn't be opened. Ask again from the site: you won't be charged twice.");
        }
      return { receipt: c, delivery: l.length <= 2e4 ? l : "" };
    },
    async receipts() {
      const e = await y("/v1/access-entitlements", "GET"), t = [];
      for (const s of Array.isArray(e?.entitlements) ? e.entitlements.slice(0, 500) : []) {
        const c = u(s?.event);
        c && t.push({ receipt: c, status: s.status === "revoked" ? "revoked" : s.status === "expired" ? "expired" : "active" });
      }
      return t;
    }
  };
  return h;
}
async function M(d) {
  const { client: a, listing: i } = d, r = d.wait ?? ((f) => new Promise((u) => setTimeout(u, f))), m = j(i.coordinate);
  let w = d.plan;
  const y = [];
  let o = 0;
  try {
    return await b();
  } catch (f) {
    throw f instanceof p && (f.code === "receipt" || f.code === "delivery") ? f : o > 0 ? new H(o, f) : f;
  }
  async function b() {
    const f = (h) => h.role === "service" ? 0 : h.role === "seller" ? 2 : 1, u = [...w.legs].sort((h, e) => f(h) - f(e) || h.sats - e.sats || ((h.to ?? "") < (e.to ?? "") ? -1 : 1));
    for (const h of u) {
      let e = w.legs.find((c) => c.hash === h.hash);
      if (e.status === "settled") continue;
      if (e.status === "expired") throw new p("expired", "This offer ran out before it was paid. Ask again from the site for a new one.");
      d.progress?.({ paying: e });
      const t = await d.pay(e);
      o += e.sats, typeof t.preimage == "string" && v.test(t.preimage) && y.push(t.preimage);
      let s = !1;
      for (let c = 0; c < (d.tries ?? 15) && !s; c++) {
        c > 0 && await r(1e3), w = await a.refresh(i, w.order, y);
        const l = w.legs.find((n) => n.hash === h.hash);
        if (!l) throw new p("plan", "The seller's service changed the payment plan after a part of it was paid. Nothing more was spent.");
        e = l, s = e.status === "settled";
      }
      if (!s) throw new p("not-settled", "The payment was sent, but the seller's service hasn't seen it arrive yet. Ask again from the site in a minute: you won't be charged twice.");
    }
    if (!m || w.legs.some((h) => h.status !== "settled")) throw new p("not-settled", "Not every part of the payment arrived.");
    d.progress?.({ unlocking: !0 });
    try {
      return await a.unlock(i, w.order);
    } catch (h) {
      throw h instanceof p && (h.code === "receipt" || h.code === "delivery") ? h : new p("receipt", "It is paid in full, and the seller's service hasn't given your receipt yet. Nothing more is owed. Try again later: you won't be charged again.", h instanceof p ? h.serviceCode : "");
    }
  }
}
export {
  H as PartPaidError,
  p as PurchaseError,
  M as completePurchase,
  B as createUnlockClient,
  z as holdToListing,
  D as newOrderKey,
  K as openSandboxSession,
  k as readPlan
};
