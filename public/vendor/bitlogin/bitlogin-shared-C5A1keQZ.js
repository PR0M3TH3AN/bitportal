import { y as n } from "./bitlogin-shared-CsT30SkX.js";
const v = "https://login.bitportal.network", i = "https://bitlogin.network", s = "bitportal.network", u = "bitlogin:moved-in:v1", d = (e) => e === v || n(e), b = (e, t) => typeof t == "string" && (e === i && t === v || n(e) && n(t) && e !== t), r = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), c = (e) => typeof e == "string" && /^[0-9a-f]{64}$/u.test(e) ? Uint8Array.from(e.match(/.{2}/gu), (t) => Number.parseInt(t, 16)) : null, a = (e) => !!e && typeof e == "object" && typeof e.id == "string";
function E(e) {
  return {
    key: r(e.everydayPrivateKey),
    accountId: e.accountId,
    recoveryPublicKey: e.recoveryPublicKey,
    activeCredentialEvent: e.activeCredentialEvent,
    activeRecoveryEvent: e.activeRecoveryEvent,
    ...e.connectionVaultRoot ? { vaultRoot: r(e.connectionVaultRoot) } : {},
    ...typeof e.vaultEnabled == "boolean" ? { vaultEnabled: e.vaultEnabled } : {},
    ...typeof e.everydayKeyDerived == "boolean" ? { everydayKeyDerived: e.everydayKeyDerived } : {}
  };
}
function f(e) {
  if (!e || typeof e != "object") return null;
  const t = e, o = c(t.key);
  if (!o) return null;
  if (typeof t.accountId != "string" || typeof t.recoveryPublicKey != "string" || !a(t.activeCredentialEvent) || !a(t.activeRecoveryEvent))
    return o.fill(0), null;
  const y = c(t.vaultRoot);
  return {
    everydayPrivateKey: o,
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...y ? { connectionVaultRoot: y } : {},
    ...typeof t.vaultEnabled == "boolean" ? { vaultEnabled: t.vaultEnabled } : {},
    ...typeof t.everydayKeyDerived == "boolean" ? { everydayKeyDerived: t.everydayKeyDerived } : {}
  };
}
const p = r, K = c;
export {
  v as M,
  i as a,
  u as b,
  s as c,
  E as d,
  p as e,
  K as l,
  b as m,
  f as s,
  d as t
};
