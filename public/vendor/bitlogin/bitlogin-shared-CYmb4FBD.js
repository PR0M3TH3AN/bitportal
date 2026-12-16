import { a } from "./bitlogin-shared-PTIqjWaJ.js";
import { aH as w, aI as x, aJ as I, aK as v, aL as u, y as A, aM as R } from "./bitlogin-shared-CjnXlfWT.js";
import { M as N, a as D } from "./bitlogin-shared-BG6OTsrK.js";
function se(e) {
  return /\b(?:BitBrowser|Wolvic|OculusBrowser|PicoBrowser)\//u.test(e) || /\bQuest\b/u.test(e);
}
const L = w("bitlogin:passkey-credential:v1"), F = w("bitlogin:passkey-derive:v1"), M = "bitlogin passkey login-name v1", U = "bitlogin passkey password v1";
function p(e) {
  return Uint8Array.from(e);
}
function ae(e) {
  if (e.length !== 32)
    throw new Error(`Passkey PRF output must be 32 bytes, got ${e.length}.`);
  const t = x(F, e), n = `pk-${I(v(t, M, 6))}`, r = u(v(t, U, 32));
  return { loginName: n, password: r };
}
function V(e = window) {
  return typeof e.PublicKeyCredential == "function";
}
async function oe(e = window) {
  if (!V(e)) return !1;
  const t = e.PublicKeyCredential;
  try {
    if (typeof t.getClientCapabilities == "function") {
      const n = await t.getClientCapabilities();
      return n.passkeyPlatformAuthenticator === !0 || n.hybridTransport === !0;
    }
    if (typeof t.isUserVerifyingPlatformAuthenticatorAvailable == "function")
      return await t.isUserVerifyingPlatformAuthenticatorAvailable() === !0;
  } catch {
    return !1;
  }
  return !1;
}
const W = "bitlogin.network", $ = ["https://bitlogin.network", "https://login.bitportal.network"];
function j(e) {
  return typeof e == "string" && $.includes(e) ? W : void 0;
}
const o = () => typeof location > "u" ? void 0 : j(location.origin);
function E(e, t) {
  return {
    publicKey: {
      // The challenge protects sign-count/liveness in server-verified
      // WebAuthn; here the PRF OUTPUT is the secret and the "verification"
      // is whether the derived credential opens the capsule. Random anyway.
      challenge: p(a(32)),
      ...e ? { rpId: e } : {},
      ...t ? { allowCredentials: [{ type: "public-key", id: t }] } : {},
      userVerification: "required",
      extensions: { prf: { eval: { first: L } } }
    }
  };
}
function q(e, t) {
  const n = `${e} (${I(a(2))})`;
  return {
    publicKey: {
      challenge: p(a(32)),
      rp: { name: e, ...t ? { id: t } : {} },
      user: {
        // Opaque handle; the account identity is DERIVED from the PRF, not
        // from this. Random so re-creates don't silently overwrite.
        id: p(a(16)),
        name: n,
        displayName: n
      },
      pubKeyCredParams: [
        { type: "public-key", alg: -7 },
        // ES256
        { type: "public-key", alg: -257 }
        // RS256
      ],
      authenticatorSelection: {
        residentKey: "required",
        userVerification: "required"
      },
      extensions: { prf: { eval: { first: L } } }
    }
  };
}
function d(e) {
  const n = e.getClientExtensionResults().prf?.results?.first;
  if (!n) return null;
  const r = n instanceof Uint8Array ? n : new Uint8Array(n);
  return r.length === 32 ? r : null;
}
async function ce(e) {
  const t = e === "get" ? await navigator.credentials.get(E(o())) : await navigator.credentials.create(q("BitLogin", o()));
  if (!t) throw new Error("The passkey ceremony returned nothing.");
  const n = d(t);
  if (n || e !== "create") return n;
  const r = await navigator.credentials.get(E(o(), t.rawId));
  return r ? d(r) : null;
}
function le(e) {
  return !/Linux/u.test(e) || /Android/u.test(e) ? "" : "On Linux, a passkey kept by the Bitwarden browser extension, or a security key such as a YubiKey, works here. KeePassXC's passkeys can't be used yet.";
}
const K = "bitlogin-passkey", ue = ["sign-in", "sign-up", "lock-open", "lock-add"], H = /^[A-Za-z0-9_-]{43}$/u, S = /^[A-Za-z0-9_-]{16,1400}$/u;
function Y(e, t) {
  if (e === N) return D;
  if (t && A(e) && A(t) && t !== e)
    try {
      return new URL(t).origin;
    } catch {
      return "";
    }
  return "";
}
function G(e) {
  return !!e && typeof e == "object" && e.relatedOrigins === !0;
}
const X = () => typeof location > "u" ? "" : location.origin, g = () => typeof document > "u" ? void 0 : document.documentElement?.dataset?.passkeyWindow || void 0, k = () => Y(X(), g());
let y = null;
async function z() {
  try {
    const e = globalThis.PublicKeyCredential?.getClientCapabilities;
    y = typeof e == "function" ? G(await e.call(globalThis.PublicKeyCredential)) : !1;
  } catch {
    y = !1;
  }
}
k() && !g() && z();
function C() {
  return k() ? g() ? !0 : y !== !0 : !1;
}
function Z(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.prf != "string" || !H.test(t.prf) || t.credentialId !== void 0 && (typeof t.credentialId != "string" || !S.test(t.credentialId)) ? null : { prf: t.prf, ...typeof t.credentialId == "string" ? { credentialId: t.credentialId } : {} };
}
function O(e, t) {
  const n = k();
  if (t !== void 0 && !S.test(t)) return Promise.reject(new Error("That isn't a passkey this lock knows."));
  const r = n ? window.open(`${n}/connect/#passkey`, "bitlogin-passkey", "popup,width=460,height=560") : null;
  return r ? new Promise((b, h) => {
    let P = !1;
    const f = () => {
      removeEventListener("message", m), clearInterval(B);
    }, m = (i) => {
      if (i.source !== r || i.origin !== n || !i.data || typeof i.data != "object" || i.data.bitlogin !== K) return;
      const s = i.data;
      if (s.t === "ready") {
        if (P) return;
        P = !0, r.postMessage({ bitlogin: K, t: "ask", ask: e, ...t ? { id: t } : {} }, n);
        return;
      }
      if (s.t === "done") {
        const c = Z(i.data);
        f(), c ? b(c) : h(new Error("BitLogin's window answered with something that isn't a passkey's."));
        return;
      }
      if (s.t === "failed") {
        f();
        const c = new Error(typeof s.why == "string" && s.why ? s.why.slice(0, 200) : "The passkey didn't work.");
        s.name === "NotAllowedError" && (c.name = "NotAllowedError"), h(c);
      }
    }, B = setInterval(() => {
      r.closed && (f(), b(null));
    }, 300);
    addEventListener("message", m);
  }) : Promise.reject(new Error("BitLogin's passkey window didn't open. Allow pop-ups for this page, or use your password or PIN."));
}
const J = w("bitlogin:lock:v1"), l = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, _ = { prf: { eval: { first: l(J) } } };
function Q(e) {
  return {
    publicKey: {
      challenge: l(a(32)),
      ...o() ? { rpId: o() } : {},
      // Exactly the passkey the lock was made with, and no other.
      allowCredentials: [{ type: "public-key", id: l(R(e)) }],
      userVerification: "required",
      extensions: _
    }
  };
}
function ee() {
  const e = "BitLogin lock (this device)";
  return {
    publicKey: {
      challenge: l(a(32)),
      rp: { name: "BitLogin", ...o() ? { id: o() } : {} },
      user: { id: l(a(16)), name: e, displayName: e },
      pubKeyCredParams: [
        { type: "public-key", alg: -7 },
        { type: "public-key", alg: -257 }
      ],
      // Not offered in the browser's list of accounts: it signs nobody in.
      authenticatorSelection: { residentKey: "discouraged", userVerification: "required" },
      extensions: _
    }
  };
}
async function T(e) {
  const t = await navigator.credentials.get(Q(e)), n = t ? d(t) : null;
  return n ? u(n) : null;
}
async function te() {
  const e = await navigator.credentials.create(ee());
  if (!e) return null;
  const t = u(new Uint8Array(e.rawId)), n = d(e), r = n ? u(n) : await T(t);
  return r ? { credentialId: t, prfOutput: r } : null;
}
async function de(e) {
  try {
    return C() ? (await O("lock-open", e))?.prf ?? null : await T(e);
  } catch {
    return null;
  }
}
async function fe() {
  try {
    if (C()) {
      const e = await O("lock-add");
      return e?.credentialId ? { credentialId: e.credentialId, prfOutput: e.prf } : null;
    }
    return await te();
  } catch {
    return null;
  }
}
export {
  S as C,
  K as P,
  ce as a,
  te as b,
  ue as c,
  de as d,
  O as e,
  ae as f,
  fe as g,
  oe as h,
  se as i,
  V as j,
  T as l,
  le as p,
  C as u
};
