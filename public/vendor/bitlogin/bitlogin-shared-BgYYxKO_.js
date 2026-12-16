import { c as C, a3 as O, t as R, j as _, a4 as j, p as $, z as H, k as U } from "./bitlogin-shared-B-t_eccn.js";
class L extends Error {
  constructor(i, c) {
    super("A part of this was paid, and the rest didn't go."), this.paidSats = i, this.cause_ = c, this.name = "PartPaidError";
  }
}
class h extends Error {
  constructor(i, c, s = "") {
    super(c), this.code = i, this.serviceCode = s, this.name = "PurchaseError";
  }
}
const v = /^[0-9a-f]{64}$/u, I = /^order_[A-Za-z0-9_-]{12,80}$/u, q = async (d) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(d))), (i) => i.toString(16).padStart(2, "0")).join(""), P = () => crypto.randomUUID().replaceAll("-", "");
function k(d, i) {
  const c = () => {
    throw new h("plan", "The seller's service answered with a payment plan that doesn't match what was asked. Nothing was spent.");
  }, s = d;
  if (!s || typeof s != "object" || s.productCoordinate !== i.listing || s.buyerPubkey !== i.buyer || s.currency !== "SAT" || s.completionRule !== "all" || typeof s.orderId != "string" || !I.test(s.orderId) || !Array.isArray(s.legs) || s.legs.length < 1 || s.legs.length > 16) return c();
  const m = s.totalSats;
  if (typeof m != "number" || !Number.isSafeInteger(m) || m < 1 || m > i.priceSats) return c();
  const f = /* @__PURE__ */ new Set(), w = [];
  for (const o of s.legs) {
    const y = o?.amountSats, u = o?.status;
    if (!o || typeof y != "number" || !Number.isSafeInteger(y) || y < 1 || typeof o.paymentHash != "string" || !v.test(o.paymentHash) || f.has(o.paymentHash) || u !== "pending" && u !== "settled" && u !== "expired") return c();
    const g = typeof o.paymentRequest == "string" ? o.paymentRequest.trim().toLowerCase() : "", p = o.rail === "sandbox" && o.adapter === "mock" && /^bitunlock-mock:1:[0-9a-f]{64}$/u.test(g);
    if (u !== "settled" && !(i.sandbox ? p : o.rail === "lightning" && _(g) === y)) return c();
    f.add(o.paymentHash);
    const e = o.role === "share" && typeof o.recipientPubkey == "string" && v.test(o.recipientPubkey) ? o.recipientPubkey : "", t = e ? j(o.label) : "";
    if (o.role === "share" && (!e || !t)) return c();
    w.push({ role: o.role === "seller" ? "seller" : o.role === "bitunlock" ? "service" : e ? "share" : "other", sats: y, invoice: g, hash: o.paymentHash, status: u, ...e ? { to: e, label: t } : {} });
  }
  return w.reduce((o, y) => o + y.sats, 0) !== m ? c() : { order: s.orderId, totalSats: m, legs: w };
}
function G(d, i, c = {}) {
  const s = () => {
    throw new h("plan", "The seller's service answered with a payment plan that isn't what the seller wrote. Nothing was spent.");
  }, m = d.legs.filter((e) => e.role === "seller"), f = d.legs.filter((e) => e.role === "service"), w = d.legs.filter((e) => e.role === "share");
  if (m.length !== 1 || f.length > 1 || d.legs.some((e) => e.role === "other")) return s();
  if (!i.shared) return w.length === 0 ? void 0 : s();
  if (!i.shares) return s();
  const o = f[0]?.sats ?? 0;
  if (c.fee && o !== Math.min(Math.max(Math.floor(i.priceSats * c.fee.bps / 1e4), c.fee.min), c.fee.max) || d.totalSats !== i.priceSats) return s();
  const y = new Set(i.shares.map((e) => e.to)), u = i.shares.some((e) => e.to === O) ? [...new Set(w.map((e) => e.to ?? "").filter((e) => e && !y.has(e) && e !== c.client))] : [];
  if (![c.client, void 0].flatMap(
    (e) => [...u, void 0].map((t) => R(i.priceSats, i.shares, i.seller, { ...e ? { client: e } : {}, ...t ? { place: t } : {}, ...c.buyer ? { buyer: c.buyer } : {}, charge: o }))
  ).some((e) => {
    if (!e.ok) return !1;
    const t = e.parts.filter((r) => !r.seller);
    return e.parts.find((r) => r.seller).sats === m[0].sats && t.length === w.length && t.every((r) => w.some((a) => a.to === r.to && a.sats === r.sats && a.label === r.label));
  })) return s();
}
const D = () => P(), J = /^[A-Za-z0-9_-]{16,128}$/u;
async function K(d, i = (c, s) => fetch(c, s)) {
  const c = await i(`${d.endpoint}/sandbox/v1/sessions`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", "content-type": "application/json" }, body: JSON.stringify({ ttlSeconds: 3600 }) }), s = await c.json().catch(() => null);
  if (!c.ok || typeof s?.sessionId != "string" || typeof s.token != "string" || s.sessionId.length > 200 || s.token.length > 400) throw new h("service", "The test service gave no session.");
  return { sessionId: s.sessionId, token: s.token };
}
function M(d, i, c = {}) {
  const s = c.sandbox ?? null, m = c.fetch ?? ((e, t) => fetch(e, t)), f = () => {
    throw new h("service", "The seller's service didn't answer. Nothing was spent.");
  }, w = async (e, t, r, a = !0) => {
    const l = new URL(e, d.endpoint).toString(), n = r === void 0 ? void 0 : JSON.stringify(r), b = new AbortController(), N = setTimeout(() => b.abort(), 2e4);
    try {
      const S = a ? await i.auth({ url: l, method: t, ...t === "POST" ? { payload: await q(n ?? "") } : {} }) : "", x = await m(l, { method: t, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json", ...S ? { authorization: S } : {}, ...s && a ? { "x-bitunlock-sandbox-session": s.sessionId } : {}, ...n === void 0 ? {} : { "content-type": "application/json" } }, ...n === void 0 ? {} : { body: n }, signal: b.signal }), T = await x.text();
      if (T.length > 1e6) return f();
      const A = T ? JSON.parse(T) : null;
      if (!x.ok) {
        const E = A?.error?.code;
        throw new h("service", "The seller's service refused that. Nothing more was spent.", typeof E == "string" ? E.slice(0, 80) : "");
      }
      return A;
    } catch (S) {
      if (S instanceof h) throw S;
      return f();
    } finally {
      clearTimeout(N);
    }
  }, o = (e) => ({ listing: e.coordinate, buyer: i.pubkey, priceSats: e.priceSats, sandbox: !!s }), y = (e) => e instanceof h ? e.serviceCode : "", u = () => {
    throw new h("withdrawn", "This was withdrawn by its seller, and can't be finished.");
  }, g = (e) => {
    const t = U(e, [d]);
    return t && t.buyer === i.pubkey ? t : null;
  }, p = {
    async policy() {
      const t = (await w("/.well-known/bitunlock.json", "GET", void 0, !1))?.event;
      if (!t || t.pubkey !== d.pubkey || t.kind !== 30078 || !H(t)) return f();
      let r;
      try {
        r = JSON.parse(t.content);
      } catch {
        return f();
      }
      if (r.endpoint !== d.endpoint || r.servicePubkey !== d.pubkey || r.status !== "active") return f();
      const a = Array.isArray(r.relays) ? r.relays.filter((b) => typeof b == "string" && b.length <= 200 && /^wss?:\/\//u.test(b)).slice(0, 6) : [], l = r.feePolicy, n = (b) => typeof b == "number" && Number.isSafeInteger(b) && b >= 0;
      return { relays: a, sandbox: Array.isArray(r.paymentAdapters) && r.paymentAdapters.includes("mock"), fee: l && n(l.feeBps) && n(l.minimumSats) && n(l.maximumSats) ? { bps: l.feeBps, min: l.minimumSats, max: l.maximumSats } : null };
    },
    async quote(e, t, r) {
      try {
        return k(await w("/v1/quotes", "POST", { productCoordinate: e.coordinate, buyerPubkey: i.pubkey, idempotencyKey: t && J.test(t) ? t : P(), ...r && v.test(r) ? { clientPubkey: r } : {} }), o(e));
      } catch (a) {
        throw /sold|inventory|reserved|revoked|inactive/u.test(y(a)) ? new h("sold", "This isn't for sale just now. Nothing was spent.") : y(a) === "shares_unavailable" ? new h("sold", "This can't be sold just now: someone its price is shared with can't be paid. Nothing was spent.") : a;
      }
    },
    async settle(e) {
      if (!s || !v.test(e)) throw new h("plan", "That is not a pretend payment a test service takes.");
      if (!(await m(`${d.endpoint}/sandbox/v1/payments/${e}/settle`, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { accept: "application/json", authorization: `Bearer ${s.token}`, "x-bitunlock-sandbox-session": s.sessionId } }).catch(() => null))?.ok) throw new h("service", "The test service didn't settle that pretend payment.");
    },
    async resume(e, t) {
      const r = ["quoted", "partially_paid", "paid", "expired_pending_requote"];
      if (t && I.test(t)) {
        const l = await w(`/v1/orders/${encodeURIComponent(t)}`, "GET").catch(() => null);
        if (!l || l.orderId !== t || !r.includes(String(l.state))) return null;
        try {
          return await p.refresh(e, t);
        } catch (n) {
          if (n instanceof h && n.code === "withdrawn") throw n;
          return k(l.paymentPlan, o(e));
        }
      }
      const a = await w(`/v1/orders?${new URLSearchParams({ productCoordinate: e.coordinate })}`, "GET").catch(() => null);
      for (const l of Array.isArray(a?.orders) ? a.orders.slice(0, 20) : [])
        if (!(l?.state !== "partially_paid" && l?.state !== "paid" && l?.state !== "expired_pending_requote"))
          try {
            const n = k(l.paymentPlan, o(e));
            return await p.refresh(e, n.order).catch((b) => {
              if (b instanceof h && b.code === "withdrawn") throw b;
              return n;
            });
          } catch (n) {
            if (n instanceof h && n.code === "withdrawn") throw n;
            continue;
          }
      return null;
    },
    async refresh(e, t, r = []) {
      const a = r.filter((n) => v.test(n)), l = k(
        await w(`/v1/orders/${encodeURIComponent(t)}/refresh`, "POST", { idempotencyKey: P(), ...a.length ? { preimages: a } : {} }).catch((n) => y(n) === "product_revoked" ? u() : Promise.reject(n)),
        o(e)
      );
      if (l.order !== t) throw new h("plan", "The seller's service answered about a different order.");
      return l;
    },
    async unlock(e, t) {
      const r = await w(`/v1/orders/${encodeURIComponent(t)}/unlock`, "POST", { idempotencyKey: P() });
      if (!r || r.orderId !== t || r.productCoordinate !== e.coordinate || r.buyerPubkey !== i.pubkey) throw new h("delivery", "The seller's service answered about a different order.");
      let a = g(r.fulfillmentEvent);
      if ((!a || a.order !== t) && (a = (await p.receipts()).map((n) => n.receipt).find((n) => n.order === t) ?? null), !a || a.order !== t || !$(a, { buyer: i.pubkey, listing: e.coordinate, now: Date.now() / 1e3 }))
        throw new h("receipt", "It was paid, but the seller's service gave no receipt. Ask again from the site: you won't be charged twice.");
      let l = "";
      if (typeof r.buyerEnvelope == "string" && r.buyerEnvelope.length > 0 && r.buyerEnvelope.length <= 2e5)
        try {
          const n = JSON.parse(await i.open(d.pubkey, r.buyerEnvelope));
          if (n.orderId !== t || n.productCoordinate !== e.coordinate || n.buyerPubkey !== i.pubkey) throw new Error("another order's");
          l = typeof n.payload == "string" ? n.payload : JSON.stringify(n.payload ?? "");
        } catch {
          throw new h("delivery", "It was paid and the receipt is yours, but what it delivers couldn't be opened. Ask again from the site: you won't be charged twice.");
        }
      return { receipt: a, delivery: l.length <= 2e4 ? l : "" };
    },
    async receipts() {
      const e = await w("/v1/access-entitlements", "GET"), t = [];
      for (const r of Array.isArray(e?.entitlements) ? e.entitlements.slice(0, 500) : []) {
        const a = g(r?.event);
        a && t.push({ receipt: a, status: r.status === "revoked" ? "revoked" : r.status === "expired" ? "expired" : "active" });
      }
      return t;
    }
  };
  return p;
}
async function B(d) {
  const { client: i, listing: c } = d, s = d.wait ?? ((u) => new Promise((g) => setTimeout(g, u))), m = C(c.coordinate);
  let f = d.plan;
  const w = [];
  let o = 0;
  try {
    return await y();
  } catch (u) {
    throw u instanceof h && (u.code === "receipt" || u.code === "delivery") ? u : o > 0 ? new L(o, u) : u;
  }
  async function y() {
    const u = (p) => p.role === "service" ? 0 : p.role === "seller" ? 2 : 1, g = [...f.legs].sort((p, e) => u(p) - u(e) || p.sats - e.sats || ((p.to ?? "") < (e.to ?? "") ? -1 : 1));
    for (const p of g) {
      let e = f.legs.find((a) => a.hash === p.hash);
      if (e.status === "settled") continue;
      if (e.status === "expired") throw new h("expired", "This offer ran out before it was paid. Ask again from the site for a new one.");
      d.progress?.({ paying: e });
      const t = await d.pay(e);
      o += e.sats, typeof t.preimage == "string" && v.test(t.preimage) && w.push(t.preimage);
      let r = !1;
      for (let a = 0; a < (d.tries ?? 15) && !r; a++) {
        a > 0 && await s(1e3), f = await i.refresh(c, f.order, w);
        const l = f.legs.find((n) => n.hash === p.hash);
        if (!l) throw new h("plan", "The seller's service changed the payment plan after a part of it was paid. Nothing more was spent.");
        e = l, r = e.status === "settled";
      }
      if (!r) throw new h("not-settled", "The payment was sent, but the seller's service hasn't seen it arrive yet. Ask again from the site in a minute: you won't be charged twice.");
    }
    if (!m || f.legs.some((p) => p.status !== "settled")) throw new h("not-settled", "Not every part of the payment arrived.");
    d.progress?.({ unlocking: !0 });
    try {
      return await i.unlock(c, f.order);
    } catch (p) {
      throw p instanceof h && (p.code === "receipt" || p.code === "delivery") ? p : new h("receipt", "It is paid in full, and the seller's service hasn't given your receipt yet. Nothing more is owed. Try again later: you won't be charged again.", p instanceof h ? p.serviceCode : "");
    }
  }
}
export {
  L as PartPaidError,
  h as PurchaseError,
  B as completePurchase,
  M as createUnlockClient,
  G as holdToListing,
  D as newOrderKey,
  K as openSandboxSession,
  k as readPlan
};
