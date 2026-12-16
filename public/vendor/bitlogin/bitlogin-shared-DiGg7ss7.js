import { ai as x, aE as N, aJ as k, aM as R, aU as S, aL as v, aK as f, y as A, aN as D } from "./bitlogin-shared-BnB8zwHL.js";
import { c as F } from "./bitlogin-shared-xWUT4WD0.js";
import { a as o } from "./bitlogin-shared-PTIqjWaJ.js";
import { a as M, M as U } from "./bitlogin-shared-CqWguTdZ.js";
function de(e) {
  return /\b(?:BitBrowser|Wolvic|OculusBrowser|PicoBrowser)\//u.test(e) || /\bQuest\b/u.test(e);
}
const V = 64;
function W() {
  try {
    if (typeof window > "u" || window.top !== window || !N(location.origin)) return null;
    const e = window.nswp;
    return typeof e?.signedIn == "function" ? e.signedIn.bind(e) : null;
  } catch {
    return null;
  }
}
function fe(e, t = {}) {
  const n = W();
  if (!n) return;
  let r = null;
  if (e !== null) {
    if (!/^[0-9a-f]{64}$/u.test(e)) return;
    const c = (t.name ?? "").trim().slice(0, V), l = F(t.picture);
    r = { npub: x(e), ...c ? { name: c } : {}, ...l ? { picture: l } : {} };
  }
  try {
    Promise.resolve(n(r)).catch(() => {
    });
  } catch {
  }
}
const C = k("bitlogin:passkey-credential:v1"), $ = k("bitlogin:passkey-derive:v1"), j = "bitlogin passkey login-name v1", q = "bitlogin passkey password v1";
function w(e) {
  return Uint8Array.from(e);
}
function pe(e) {
  if (e.length !== 32)
    throw new Error(`Passkey PRF output must be 32 bytes, got ${e.length}.`);
  const t = R($, e), n = `pk-${S(v(t, j, 6))}`, r = f(v(t, q, 32));
  return { loginName: n, password: r };
}
function Y(e = window) {
  return typeof e.PublicKeyCredential == "function";
}
async function ye(e = window) {
  if (!Y(e)) return !1;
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
const G = "bitlogin.network", H = ["https://bitlogin.network", "https://login.bitportal.network"];
function X(e) {
  return typeof e == "string" && H.includes(e) ? G : void 0;
}
const a = () => typeof location > "u" ? void 0 : X(location.origin);
function E(e, t) {
  return {
    publicKey: {
      // The challenge protects sign-count/liveness in server-verified
      // WebAuthn; here the PRF OUTPUT is the secret and the "verification"
      // is whether the derived credential opens the capsule. Random anyway.
      challenge: w(o(32)),
      ...e ? { rpId: e } : {},
      ...t ? { allowCredentials: [{ type: "public-key", id: t }] } : {},
      userVerification: "required",
      extensions: { prf: { eval: { first: C } } }
    }
  };
}
function z(e, t) {
  const n = `${e} (${S(o(2))})`;
  return {
    publicKey: {
      challenge: w(o(32)),
      rp: { name: e, ...t ? { id: t } : {} },
      user: {
        // Opaque handle; the account identity is DERIVED from the PRF, not
        // from this. Random so re-creates don't silently overwrite.
        id: w(o(16)),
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
      extensions: { prf: { eval: { first: C } } }
    }
  };
}
function p(e) {
  const n = e.getClientExtensionResults().prf?.results?.first;
  if (!n) return null;
  const r = n instanceof Uint8Array ? n : new Uint8Array(n);
  return r.length === 32 ? r : null;
}
async function we(e) {
  const t = e === "get" ? await navigator.credentials.get(E(a())) : await navigator.credentials.create(z("BitLogin", a()));
  if (!t) throw new Error("The passkey ceremony returned nothing.");
  const n = p(t);
  if (n || e !== "create") return n;
  const r = await navigator.credentials.get(E(a(), t.rawId));
  return r ? p(r) : null;
}
function ge(e) {
  return !/Linux/u.test(e) || /Android/u.test(e) ? "" : "On Linux, a passkey kept by the Bitwarden browser extension, or a security key such as a YubiKey, works here. KeePassXC's passkeys can't be used yet.";
}
const I = "bitlogin-passkey", ke = ["sign-in", "sign-up", "lock-open", "lock-add"], Z = /^[A-Za-z0-9_-]{43}$/u, L = /^[A-Za-z0-9_-]{16,1400}$/u;
function J(e, t) {
  if (e === M) return U;
  if (t && A(e) && A(t) && t !== e)
    try {
      return new URL(t).origin;
    } catch {
      return "";
    }
  return "";
}
function Q(e) {
  return !!e && typeof e == "object" && e.relatedOrigins === !0;
}
const ee = () => typeof location > "u" ? "" : location.origin, b = () => typeof document > "u" ? void 0 : document.documentElement?.dataset?.passkeyWindow || void 0, h = () => J(ee(), b());
let g = null;
async function te() {
  try {
    const e = globalThis.PublicKeyCredential?.getClientCapabilities;
    g = typeof e == "function" ? Q(await e.call(globalThis.PublicKeyCredential)) : !1;
  } catch {
    g = !1;
  }
}
h() && !b() && te();
function O() {
  return h() ? b() ? !0 : g !== !0 : !1;
}
function ne(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.prf != "string" || !Z.test(t.prf) || t.credentialId !== void 0 && (typeof t.credentialId != "string" || !L.test(t.credentialId)) ? null : { prf: t.prf, ...typeof t.credentialId == "string" ? { credentialId: t.credentialId } : {} };
}
function _(e, t) {
  const n = h();
  if (t !== void 0 && !L.test(t)) return Promise.reject(new Error("That isn't a passkey this lock knows."));
  const r = n ? window.open(`${n}/connect/#passkey`, "bitlogin-passkey", "popup,width=460,height=560") : null;
  return r ? new Promise((c, l) => {
    let m = !1;
    const y = () => {
      removeEventListener("message", P), clearInterval(B);
    }, P = (i) => {
      if (i.source !== r || i.origin !== n || !i.data || typeof i.data != "object" || i.data.bitlogin !== I) return;
      const s = i.data;
      if (s.t === "ready") {
        if (m) return;
        m = !0, r.postMessage({ bitlogin: I, t: "ask", ask: e, ...t ? { id: t } : {} }, n);
        return;
      }
      if (s.t === "done") {
        const u = ne(i.data);
        y(), u ? c(u) : l(new Error("BitLogin's window answered with something that isn't a passkey's."));
        return;
      }
      if (s.t === "failed") {
        y();
        const u = new Error(typeof s.why == "string" && s.why ? s.why.slice(0, 200) : "The passkey didn't work.");
        s.name === "NotAllowedError" && (u.name = "NotAllowedError"), l(u);
      }
    }, B = setInterval(() => {
      r.closed && (y(), c(null));
    }, 300);
    addEventListener("message", P);
  }) : Promise.reject(new Error("BitLogin's passkey window didn't open. Allow pop-ups for this page, or use your password or PIN."));
}
const re = k("bitlogin:lock:v1"), d = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, K = { prf: { eval: { first: d(re) } } };
function ie(e) {
  return {
    publicKey: {
      challenge: d(o(32)),
      ...a() ? { rpId: a() } : {},
      // Exactly the passkey the lock was made with, and no other.
      allowCredentials: [{ type: "public-key", id: d(D(e)) }],
      userVerification: "required",
      extensions: K
    }
  };
}
function se() {
  const e = "BitLogin lock (this device)";
  return {
    publicKey: {
      challenge: d(o(32)),
      rp: { name: "BitLogin", ...a() ? { id: a() } : {} },
      user: { id: d(o(16)), name: e, displayName: e },
      pubKeyCredParams: [
        { type: "public-key", alg: -7 },
        { type: "public-key", alg: -257 }
      ],
      // Not offered in the browser's list of accounts: it signs nobody in.
      authenticatorSelection: { residentKey: "discouraged", userVerification: "required" },
      extensions: K
    }
  };
}
async function T(e) {
  const t = await navigator.credentials.get(ie(e)), n = t ? p(t) : null;
  return n ? f(n) : null;
}
async function oe() {
  const e = await navigator.credentials.create(se());
  if (!e) return null;
  const t = f(new Uint8Array(e.rawId)), n = p(e), r = n ? f(n) : await T(t);
  return r ? { credentialId: t, prfOutput: r } : null;
}
async function be(e) {
  try {
    return O() ? (await _("lock-open", e))?.prf ?? null : await T(e);
  } catch {
    return null;
  }
}
async function he() {
  try {
    if (O()) {
      const e = await _("lock-add");
      return e?.credentialId ? { credentialId: e.credentialId, prfOutput: e.prf } : null;
    }
    return await oe();
  } catch {
    return null;
  }
}
export {
  L as C,
  I as P,
  we as a,
  oe as b,
  ke as c,
  be as d,
  _ as e,
  pe as f,
  he as g,
  ye as h,
  de as i,
  Y as j,
  T as l,
  ge as p,
  fe as t,
  O as u
};
