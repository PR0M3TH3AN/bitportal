import { E as y, c as P } from "./bitlogin-shared-VkIBh5Au.js";
import { d as t } from "./bitlogin-shared-BFCcnf05.js";
import { L as g, N as x, P as I, R as L, S as _, T as A, U as R, b as v, a as O, c as N, e as b, f as C, g as M, h as W, i as k, j as U, k as G, l as K, m as D, o as F, r as H, n as j, p as q, q as B, s as Q, t as V, u as Y, v as $, w as z, x as J } from "./bitlogin-shared-BFCcnf05.js";
import { renderQrSvg as Z } from "./bitlogin-qr.js";
import { unlockPaid as i } from "./bitlogin-shared-CMR6Ge62.js";
import { PartPaidError as ae, PurchaseError as re, completePurchase as ne, createUnlockClient as te, holdToListing as ie, newOrderKey as se, openSandboxSession as oe, readPlan as ce } from "./bitlogin-shared-CMR6Ge62.js";
import { t as ue, w as de } from "./bitlogin-shared-fs9gNCGC.js";
import "./bitlogin-shared-PoPVOL8o.js";
function s(e, a) {
  return e === a ? e === "static" || e === "execution" ? e : "unknown" : e === "execution" && !a || a === "execution" && !e ? "execution" : "unknown";
}
async function o(e, a, r) {
  const n = await e.paidUp(a.listing, a.order, a.paid ?? []);
  return n ? { sats: n.sats, finishing: s(n.mode, t(r, a.listing)) } : null;
}
const c = 2500;
async function m(e, a = c) {
  let r;
  try {
    return await Promise.race([e.catch(() => null), new Promise((n) => r = setTimeout(() => n(null), a))]);
  } finally {
    clearTimeout(r);
  }
}
async function p(e, a, r, n = () => !0) {
  try {
    return (await o(e, a, await r().catch(() => null)))?.finishing !== "static" || !n() ? null : await i(e, a.listing, a.order);
  } catch {
    return null;
  }
}
const l = 7 * 86400;
function S(e, a, r = Date.now() / 1e3) {
  return e === "static" ? "It is paid in full. Nothing more is charged." : e === "unknown" ? "This finishes your purchase. If the seller makes something for you, that starts now." : `This starts the work you paid for.${r - a > l ? " The result may take a while, and it may be out of date if you ordered long ago." : ""}`;
}
export {
  y as EcashError,
  g as LEAST_PRICE_SATS,
  x as NO_SEED_HERE,
  I as PAY_LIMIT,
  ae as PartPaidError,
  re as PurchaseError,
  L as RESTORE_GAP,
  _ as SHARE_LIMITS,
  A as TipError,
  R as UNLOCK_SERVICES,
  v as belongsTo,
  O as bestReceipt,
  N as cleanCoordinate,
  b as cleanInvoice,
  C as cleanLightningAddress,
  M as cleanMint,
  W as cleanPayLimit,
  k as cleanSats,
  p as collectAlone,
  ne as completePurchase,
  P as createEcashWallet,
  te as createUnlockClient,
  t as deliveryModeOf,
  U as encodeNpub,
  S as finishWords,
  s as finishing,
  ie as holdToListing,
  G as invoiceFromAddress,
  K as invoiceSats,
  D as localService,
  se as newOrderKey,
  oe as openSandboxSession,
  F as overPayLimit,
  o as paidOrder,
  H as readListing,
  ce as readPlan,
  j as readReceipt,
  q as readShares,
  B as readWorld,
  Q as receiptGood,
  Z as renderQrSvg,
  m as seenSoon,
  V as sellerOf,
  Y as sharesOpenAt,
  $ as splitPrice,
  z as tipNote,
  ue as triedPart,
  J as underFloor,
  i as unlockPaid,
  de as whatBecame
};
