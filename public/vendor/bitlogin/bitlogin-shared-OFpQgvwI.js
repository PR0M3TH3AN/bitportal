import { a as o } from "./bitlogin-shared-PTIqjWaJ.js";
import { aF as g, aG as R, aH as K, aI as v, aJ as u, y as A, aK as N } from "./bitlogin-shared-CsT30SkX.js";
import { M as B, a as D } from "./bitlogin-shared-C5A1keQZ.js";
const S = g("bitlogin:passkey-credential:v1"), F = g("bitlogin:passkey-derive:v1"), M = "bitlogin passkey login-name v1", W = "bitlogin passkey password v1";
function p(e) {
  return Uint8Array.from(e);
}
function ie(e) {
  if (e.length !== 32)
    throw new Error(`Passkey PRF output must be 32 bytes, got ${e.length}.`);
  const t = R(F, e), n = `pk-${K(v(t, M, 6))}`, r = u(v(t, W, 32));
  return { loginName: n, password: r };
}
function se(e = window) {
  return typeof e.PublicKeyCredential == "function";
}
const $ = "bitlogin.network", U = ["https://bitlogin.network", "https://login.bitportal.network"];
function V(e) {
  return typeof e == "string" && U.includes(e) ? $ : void 0;
}
const a = () => typeof location > "u" ? void 0 : V(location.origin);
function E(e, t) {
  return {
    publicKey: {
      // The challenge protects sign-count/liveness in server-verified
      // WebAuthn; here the PRF OUTPUT is the secret and the "verification"
      // is whether the derived credential opens the capsule. Random anyway.
      challenge: p(o(32)),
      ...e ? { rpId: e } : {},
      ...t ? { allowCredentials: [{ type: "public-key", id: t }] } : {},
      userVerification: "required",
      extensions: { prf: { eval: { first: S } } }
    }
  };
}
function q(e, t) {
  const n = `${e} (${K(o(2))})`;
  return {
    publicKey: {
      challenge: p(o(32)),
      rp: { name: e, ...t ? { id: t } : {} },
      user: {
        // Opaque handle; the account identity is DERIVED from the PRF, not
        // from this. Random so re-creates don't silently overwrite.
        id: p(o(16)),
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
  const t = e === "get" ? await navigator.credentials.get(E(a())) : await navigator.credentials.create(q("BitLogin", a()));
  if (!t) throw new Error("The passkey ceremony returned nothing.");
  const n = d(t);
  if (n || e !== "create") return n;
  const r = await navigator.credentials.get(E(a(), t.rawId));
  return r ? d(r) : null;
}
function ae(e) {
  return !/Linux/u.test(e) || /Android/u.test(e) ? "" : "On Linux, a passkey kept by the Bitwarden browser extension, or a security key such as a YubiKey, works here. KeePassXC's passkeys can't be used yet.";
}
const I = "bitlogin-passkey", ce = ["sign-in", "sign-up", "lock-open", "lock-add"], G = /^[A-Za-z0-9_-]{43}$/u, L = /^[A-Za-z0-9_-]{16,1400}$/u;
function Y(e, t) {
  if (e === B) return D;
  if (t && A(e) && A(t) && t !== e)
    try {
      return new URL(t).origin;
    } catch {
      return "";
    }
  return "";
}
function j(e) {
  return !!e && typeof e == "object" && e.relatedOrigins === !0;
}
const H = () => typeof location > "u" ? "" : location.origin, w = () => typeof document > "u" ? void 0 : document.documentElement?.dataset?.passkeyWindow || void 0, k = () => Y(H(), w());
let y = null;
async function X() {
  try {
    const e = globalThis.PublicKeyCredential?.getClientCapabilities;
    y = typeof e == "function" ? j(await e.call(globalThis.PublicKeyCredential)) : !1;
  } catch {
    y = !1;
  }
}
k() && !w() && X();
function _() {
  return k() ? w() ? !0 : y !== !0 : !1;
}
function z(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.prf != "string" || !G.test(t.prf) || t.credentialId !== void 0 && (typeof t.credentialId != "string" || !L.test(t.credentialId)) ? null : { prf: t.prf, ...typeof t.credentialId == "string" ? { credentialId: t.credentialId } : {} };
}
function O(e, t) {
  const n = k();
  if (t !== void 0 && !L.test(t)) return Promise.reject(new Error("That isn't a passkey this lock knows."));
  const r = n ? window.open(`${n}/connect/#passkey`, "bitlogin-passkey", "popup,width=460,height=560") : null;
  return r ? new Promise((b, h) => {
    let P = !1;
    const f = () => {
      removeEventListener("message", m), clearInterval(x);
    }, m = (i) => {
      if (i.source !== r || i.origin !== n || !i.data || typeof i.data != "object" || i.data.bitlogin !== I) return;
      const s = i.data;
      if (s.t === "ready") {
        if (P) return;
        P = !0, r.postMessage({ bitlogin: I, t: "ask", ask: e, ...t ? { id: t } : {} }, n);
        return;
      }
      if (s.t === "done") {
        const c = z(i.data);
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
const Z = g("bitlogin:lock:v1"), l = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, T = { prf: { eval: { first: l(Z) } } };
function J(e) {
  return {
    publicKey: {
      challenge: l(o(32)),
      ...a() ? { rpId: a() } : {},
      // Exactly the passkey the lock was made with, and no other.
      allowCredentials: [{ type: "public-key", id: l(N(e)) }],
      userVerification: "required",
      extensions: T
    }
  };
}
function Q() {
  const e = "BitLogin lock (this device)";
  return {
    publicKey: {
      challenge: l(o(32)),
      rp: { name: "BitLogin", ...a() ? { id: a() } : {} },
      user: { id: l(o(16)), name: e, displayName: e },
      pubKeyCredParams: [
        { type: "public-key", alg: -7 },
        { type: "public-key", alg: -257 }
      ],
      // Not offered in the browser's list of accounts: it signs nobody in.
      authenticatorSelection: { residentKey: "discouraged", userVerification: "required" },
      extensions: T
    }
  };
}
async function C(e) {
  const t = await navigator.credentials.get(J(e)), n = t ? d(t) : null;
  return n ? u(n) : null;
}
async function ee() {
  const e = await navigator.credentials.create(Q());
  if (!e) return null;
  const t = u(new Uint8Array(e.rawId)), n = d(e), r = n ? u(n) : await C(t);
  return r ? { credentialId: t, prfOutput: r } : null;
}
async function le(e) {
  try {
    return _() ? (await O("lock-open", e))?.prf ?? null : await C(e);
  } catch {
    return null;
  }
}
async function ue() {
  try {
    if (_()) {
      const e = await O("lock-add");
      return e?.credentialId ? { credentialId: e.credentialId, prfOutput: e.prf } : null;
    }
    return await ee();
  } catch {
    return null;
  }
}
export {
  L as C,
  I as P,
  oe as a,
  ee as b,
  ce as c,
  le as d,
  O as e,
  ie as f,
  ue as g,
  se as h,
  C as l,
  ae as p,
  _ as u
};
