import { a } from "./bitlogin-shared-PTIqjWaJ.js";
import { aF as g, aG as R, aH as I, aI as v, aJ as u, y as A, aK as N } from "./bitlogin-shared-DnuFy-hy.js";
import { a as B, M as D } from "./bitlogin-shared-Bz8A88VM.js";
const S = g("bitlogin:passkey-credential:v1"), F = g("bitlogin:passkey-derive:v1"), U = "bitlogin passkey login-name v1", V = "bitlogin passkey password v1";
function p(e) {
  return Uint8Array.from(e);
}
function se(e) {
  if (e.length !== 32)
    throw new Error(`Passkey PRF output must be 32 bytes, got ${e.length}.`);
  const t = R(F, e), n = `pk-${I(v(t, U, 6))}`, r = u(v(t, V, 32));
  return { loginName: n, password: r };
}
function M(e = window) {
  return typeof e.PublicKeyCredential == "function";
}
async function ae(e = window) {
  if (!M(e)) return !1;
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
function q(e) {
  return typeof e == "string" && $.includes(e) ? W : void 0;
}
const o = () => typeof location > "u" ? void 0 : q(location.origin);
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
      extensions: { prf: { eval: { first: S } } }
    }
  };
}
function G(e, t) {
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
      extensions: { prf: { eval: { first: S } } }
    }
  };
}
function d(e) {
  const n = e.getClientExtensionResults().prf?.results?.first;
  if (!n) return null;
  const r = n instanceof Uint8Array ? n : new Uint8Array(n);
  return r.length === 32 ? r : null;
}
async function oe(e) {
  const t = e === "get" ? await navigator.credentials.get(E(o())) : await navigator.credentials.create(G("BitLogin", o()));
  if (!t) throw new Error("The passkey ceremony returned nothing.");
  const n = d(t);
  if (n || e !== "create") return n;
  const r = await navigator.credentials.get(E(o(), t.rawId));
  return r ? d(r) : null;
}
function ce(e) {
  return !/Linux/u.test(e) || /Android/u.test(e) ? "" : "On Linux, a passkey kept by the Bitwarden browser extension, or a security key such as a YubiKey, works here. KeePassXC's passkeys can't be used yet.";
}
const K = "bitlogin-passkey", le = ["sign-in", "sign-up", "lock-open", "lock-add"], Y = /^[A-Za-z0-9_-]{43}$/u, C = /^[A-Za-z0-9_-]{16,1400}$/u;
function j(e, t) {
  if (e === B) return D;
  if (t && A(e) && A(t) && t !== e)
    try {
      return new URL(t).origin;
    } catch {
      return "";
    }
  return "";
}
function H(e) {
  return !!e && typeof e == "object" && e.relatedOrigins === !0;
}
const X = () => typeof location > "u" ? "" : location.origin, w = () => typeof document > "u" ? void 0 : document.documentElement?.dataset?.passkeyWindow || void 0, k = () => j(X(), w());
let y = null;
async function z() {
  try {
    const e = globalThis.PublicKeyCredential?.getClientCapabilities;
    y = typeof e == "function" ? H(await e.call(globalThis.PublicKeyCredential)) : !1;
  } catch {
    y = !1;
  }
}
k() && !w() && z();
function L() {
  return k() ? w() ? !0 : y !== !0 : !1;
}
function Z(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.prf != "string" || !Y.test(t.prf) || t.credentialId !== void 0 && (typeof t.credentialId != "string" || !C.test(t.credentialId)) ? null : { prf: t.prf, ...typeof t.credentialId == "string" ? { credentialId: t.credentialId } : {} };
}
function _(e, t) {
  const n = k();
  if (t !== void 0 && !C.test(t)) return Promise.reject(new Error("That isn't a passkey this lock knows."));
  const r = n ? window.open(`${n}/connect/#passkey`, "bitlogin-passkey", "popup,width=460,height=560") : null;
  return r ? new Promise((b, h) => {
    let P = !1;
    const f = () => {
      removeEventListener("message", m), clearInterval(x);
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
    }, x = setInterval(() => {
      r.closed && (f(), b(null));
    }, 300);
    addEventListener("message", m);
  }) : Promise.reject(new Error("BitLogin's passkey window didn't open. Allow pop-ups for this page, or use your password or PIN."));
}
const J = g("bitlogin:lock:v1"), l = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, O = { prf: { eval: { first: l(J) } } };
function Q(e) {
  return {
    publicKey: {
      challenge: l(a(32)),
      ...o() ? { rpId: o() } : {},
      // Exactly the passkey the lock was made with, and no other.
      allowCredentials: [{ type: "public-key", id: l(N(e)) }],
      userVerification: "required",
      extensions: O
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
      extensions: O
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
async function ue(e) {
  try {
    return L() ? (await _("lock-open", e))?.prf ?? null : await T(e);
  } catch {
    return null;
  }
}
async function de() {
  try {
    if (L()) {
      const e = await _("lock-add");
      return e?.credentialId ? { credentialId: e.credentialId, prfOutput: e.prf } : null;
    }
    return await te();
  } catch {
    return null;
  }
}
export {
  C,
  K as P,
  oe as a,
  te as b,
  le as c,
  ue as d,
  _ as e,
  se as f,
  de as g,
  ae as h,
  M as i,
  T as l,
  ce as p,
  L as u
};
