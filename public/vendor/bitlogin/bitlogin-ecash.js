import { E as M, c as O, s as R } from "./bitlogin-shared-BR7umLgX.js";
import { e as h } from "./bitlogin-shared-B-6eWxDF.js";
import { L as W, N as b, P as $, f as C, g as N, h as B, T as G, U, i as Y, j as F, k as H, l as q, m as K, o as j, p as D, q as z, t as J, u as Q, v as V, w as X, x as Z, y as ee, z as te, A as se, B as ae, C as re, E as ne, F as ie, G as oe, H as ce, I as ue, J as le } from "./bitlogin-shared-B-6eWxDF.js";
import { renderQrSvg as de } from "./bitlogin-qr.js";
import { unlockPaid as d } from "./bitlogin-shared-DSHjf_f8.js";
import { PartPaidError as pe, PurchaseError as me, completePurchase as ge, createUnlockClient as we, holdToListing as ye, newOrderKey as Se, openSandboxSession as Te, readPlan as Ee } from "./bitlogin-shared-DSHjf_f8.js";
import { b as xe, t as Ie, w as Ae } from "./bitlogin-shared-BKZCwIQe.js";
function f(e, t) {
  return e === t ? e === "static" || e === "execution" ? e : "unknown" : e === "execution" && !t || t === "execution" && !e ? "execution" : "unknown";
}
async function p(e, t, s) {
  const a = await e.paidUp(t.listing, t.order, t.paid ?? []);
  return a ? { sats: a.sats, finishing: f(a.mode, h(s, t.listing)) } : null;
}
const m = 2500;
async function T(e, t = m) {
  let s;
  try {
    return await Promise.race([e.catch(() => null), new Promise((a) => s = setTimeout(() => a(null), t))]);
  } finally {
    clearTimeout(s);
  }
}
async function E(e, t, s, a = () => !0) {
  try {
    return (await p(e, t, await s().catch(() => null)))?.finishing !== "static" || !a() ? null : await d(e, t.listing, t.order);
  } catch {
    return null;
  }
}
const g = 7 * 86400;
function P(e, t, s = Date.now() / 1e3) {
  return e === "static" ? "It is paid in full. Nothing more is charged." : e === "unknown" ? "This finishes your purchase. If the seller makes something for you, that starts now." : `This starts the work you paid for.${s - t > g ? " The result may take a while, and it may be out of date if you ordered long ago." : ""}`;
}
const w = (e) => e.reduce((t, s) => t + Math.max(5, Math.ceil(s.sats / 50)), 0) + (e.length ? 10 : 0);
async function x(e, t, s) {
  const a = t.reduce((i, n) => i + n.sats, 0);
  let r = s || "";
  try {
    if (e.state().mints.length > 0) {
      let i = 0;
      for (const n of t) {
        const o = await e.quote(n.invoice, r || void 0);
        if (o.amount !== n.sats) throw new Error("The amounts differ.");
        r = o.mint, i += o.feeReserve;
      }
      if (r) {
        i += await e.mintFees(r, t.map((o) => o.sats), !0);
        const n = e.free(r);
        return { mint: r, price: a, costs: i, free: n, sats: Math.max(0, a + i - n), sure: !0 };
      }
    }
  } catch {
  }
  const c = r ? e.free(r) : 0, u = w(t), l = Math.max(0, a + u - c);
  return { mint: r, price: a, costs: u, free: c, sats: Math.ceil(l / 10) * 10, sure: !1 };
}
const I = (e, t) => e && e.asked === t ? e : null;
function A(e, t) {
  const s = (a) => `${a.toLocaleString("en-US")} ${a === 1 ? "sat" : "sats"}`;
  return e ? e.price !== t.price ? `The price changed while you were away: it was ${s(e.price)}, and is ${s(t.price)} now.` : e.most !== null && t.most !== null && t.most > e.most ? `The fees changed while you were away: with them it was up to ${s(e.most)}, and is up to ${s(t.most)} now.` : "" : "";
}
function L(e, t = { before: 0, left: 0 }) {
  return t.before > 0 && t.left === 0 ? "You've already paid for this. The site has stopped waiting, so go back to it and press Buy again. You won't pay twice." : t.before > 0 ? `${e ? "Your sats are here, and the site has stopped waiting." : "The site has stopped waiting."} What you paid before still counts: go back to it and press Buy to pay the rest.` : e ? "Your sats are here. The site has stopped waiting, so go back to it and press Buy again." : "The site has stopped waiting, so nothing was paid just now. Go back to it and press Buy again.";
}
export {
  M as EcashError,
  W as LEAST_PRICE_SATS,
  b as NO_SEED_HERE,
  $ as PAY_LIMIT,
  pe as PartPaidError,
  me as PurchaseError,
  C as RESTORE_GAP,
  N as SHARES_PART,
  B as SHARE_LIMITS,
  G as TipError,
  U as UNLOCK_SERVICES,
  xe as begunOf,
  Y as belongsTo,
  F as bestReceipt,
  A as changedWords,
  H as cleanCoordinate,
  q as cleanInvoice,
  K as cleanLightningAddress,
  j as cleanMint,
  D as cleanPayLimit,
  z as cleanSats,
  E as collectAlone,
  ge as completePurchase,
  O as createEcashWallet,
  we as createUnlockClient,
  h as deliveryModeOf,
  J as encodeNpub,
  P as finishWords,
  f as finishing,
  I as goesOn,
  ye as holdToListing,
  Q as invoiceFromAddress,
  V as invoiceSats,
  L as lateWords,
  X as localService,
  Z as nameOfListing,
  Se as newOrderKey,
  Te as openSandboxSession,
  ee as overPayLimit,
  p as paidOrder,
  te as readListing,
  Ee as readPlan,
  se as readReceipt,
  ae as readShares,
  re as readWorld,
  ne as receiptGood,
  de as renderQrSvg,
  T as seenSoon,
  ie as sellerOf,
  oe as sharesOpenAt,
  R as shortWords,
  ce as splitPrice,
  ue as tipNote,
  Ie as triedPart,
  le as underFloor,
  d as unlockPaid,
  Ae as whatBecame,
  x as whatIsMissing
};
