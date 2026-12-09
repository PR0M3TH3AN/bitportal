import { z as s } from "./bitlogin-shared-B8YGawD_.js";
const A = 0, h = 5, f = 10002, m = 10050, p = 22242, b = 24133, N = 30078, d = "bitlogin:password:v1", L = "bitlogin:recovery:v1", g = "bitlogin:bootstrap-relays:v1", R = "bitlogin.credential.v1", I = "bitlogin.recovery.v1", _ = "bitlogin.recovery-export.v3";
class o extends Error {
  constructor(e) {
    super(e), this.name = "LoginNameError";
  }
}
const a = 3, c = 32, u = /^[\x00-\x7F]*$/u, y = /^[a-z0-9._-]+$/u, v = /[._-]{2,}/u, i = /[a-z0-9]/u;
function E(t) {
  const e = t.trim().toLowerCase();
  if (!u.test(e))
    throw new o("Login name must contain ASCII characters only.");
  if (e.length < a || e.length > c)
    throw new o(`Login name must be between ${a} and ${c} characters.`);
  if (!y.test(e))
    throw new o("Login name may only contain a-z, 0-9, '.', '_', and '-'.");
  const n = e[0], l = e[e.length - 1];
  if (!i.test(n) || !i.test(l))
    throw new o("Login name must not begin or end with punctuation.");
  if (v.test(e))
    throw new o("Login name must not contain consecutive punctuation.");
  return e;
}
function S(t) {
  try {
    return E(t), !0;
  } catch {
    return !1;
  }
}
function C(t) {
  return {
    schema: _,
    recovery_public_key: t.recoveryPublicKeyHex,
    vault_relays: t.vaultRelayUrls,
    recovery_capsule_events: t.recoveryCapsuleEvents,
    relay_list_events: t.relayListEvents,
    created_at: t.now ?? Math.floor(Date.now() / 1e3)
  };
}
class r extends Error {
  constructor(e) {
    super(e), this.name = "RecoveryExportParseError";
  }
}
function D(t) {
  if (typeof t != "object" || t === null)
    throw new r("Recovery export must be a JSON object.");
  const e = t;
  if (e.schema !== _)
    throw new r(`Unsupported recovery export schema: ${String(e.schema)}`);
  if (typeof e.recovery_public_key != "string" || !/^[0-9a-f]{64}$/u.test(e.recovery_public_key))
    throw new r("recovery_public_key must be lowercase 64-char hex.");
  if (!Array.isArray(e.vault_relays))
    throw new r("vault_relays must be an array.");
  if (!Array.isArray(e.recovery_capsule_events) || e.recovery_capsule_events.length === 0)
    throw new r("recovery_capsule_events must be a non-empty array.");
  for (const n of e.recovery_capsule_events)
    if (!s(n))
      throw new r("An embedded recovery_capsule_event has an invalid id or signature.");
  if (!Array.isArray(e.relay_list_events))
    throw new r("relay_list_events must be an array.");
  for (const n of e.relay_list_events)
    if (!s(n))
      throw new r("An embedded relay_list_event has an invalid id or signature.");
  if (typeof e.created_at != "number")
    throw new r("created_at must be a number.");
  return e;
}
export {
  g as D,
  h as K,
  r as R,
  I as S,
  p as a,
  N as b,
  b as c,
  A as d,
  f as e,
  m as f,
  R as g,
  d as h,
  S as i,
  L as j,
  C as k,
  E as n,
  D as p
};
