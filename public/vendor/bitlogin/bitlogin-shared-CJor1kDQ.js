import { t as D, aL as L, b9 as h, ba as F, bb as O, bc as E, aT as p, M as I, aU as M } from "./bitlogin-shared-B1eUgpPU.js";
import { c as U } from "./bitlogin-shared-BeNahBMs.js";
import { a as o } from "./bitlogin-shared-CKVnG0r2.js";
import { a as V, M as $ } from "./bitlogin-shared-DaZb8Opv.js";
const W = 64;
function j() {
  try {
    if (typeof window > "u" || window.top !== window || !L(location.origin)) return null;
    const e = window.nswp;
    return typeof e?.signedIn == "function" ? e.signedIn.bind(e) : null;
  } catch {
    return null;
  }
}
function pe(e, t = {}) {
  const n = j();
  if (!n) return;
  let r = null;
  if (e !== null) {
    if (!/^[0-9a-f]{64}$/u.test(e)) return;
    const c = (t.name ?? "").trim().slice(0, W), l = U(t.picture);
    r = { npub: D(e), ...c ? { name: c } : {}, ...l ? { picture: l } : {} };
  }
  try {
    Promise.resolve(n(r)).catch(() => {
    });
  } catch {
  }
}
const g = "Code for your phone · BitLogin";
let f = null;
function ye(e) {
  try {
    if (window.top !== window || !L(location.origin)) return;
    if (e) {
      if (document.title === g) return;
      f = document.title, document.title = g;
    } else f !== null && (document.title === g && (document.title = f), f = null);
  } catch {
  }
}
const T = h("bitlogin:passkey-credential:v1"), q = h("bitlogin:passkey-derive:v1"), Y = "bitlogin passkey login-name v1", G = "bitlogin passkey password v1";
function k(e) {
  return Uint8Array.from(e);
}
function we(e) {
  if (e.length !== 32)
    throw new Error(`Passkey PRF output must be 32 bytes, got ${e.length}.`);
  const t = F(q, e), n = `pk-${O(E(t, Y, 6))}`, r = p(E(t, G, 32));
  return { loginName: n, password: r };
}
function H(e = window) {
  return typeof e.PublicKeyCredential == "function";
}
async function ge(e = window) {
  if (!H(e)) return !1;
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
const X = "bitlogin.network", z = ["https://bitlogin.network", "https://login.bitportal.network"];
function Z(e) {
  return typeof e == "string" && z.includes(e) ? X : void 0;
}
const a = () => typeof location > "u" ? void 0 : Z(location.origin);
function S(e, t) {
  return {
    publicKey: {
      // The challenge protects sign-count/liveness in server-verified
      // WebAuthn; here the PRF OUTPUT is the secret and the "verification"
      // is whether the derived credential opens the capsule. Random anyway.
      challenge: k(o(32)),
      ...e ? { rpId: e } : {},
      ...t ? { allowCredentials: [{ type: "public-key", id: t }] } : {},
      userVerification: "required",
      extensions: { prf: { eval: { first: T } } }
    }
  };
}
function J(e, t) {
  const n = `${e} (${O(o(2))})`;
  return {
    publicKey: {
      challenge: k(o(32)),
      rp: { name: e, ...t ? { id: t } : {} },
      user: {
        // Opaque handle; the account identity is DERIVED from the PRF, not
        // from this. Random so re-creates don't silently overwrite.
        id: k(o(16)),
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
      extensions: { prf: { eval: { first: T } } }
    }
  };
}
function y(e) {
  const n = e.getClientExtensionResults().prf?.results?.first;
  if (!n) return null;
  const r = n instanceof Uint8Array ? n : new Uint8Array(n);
  return r.length === 32 ? r : null;
}
async function ke(e) {
  const t = e === "get" ? await navigator.credentials.get(S(a())) : await navigator.credentials.create(J("BitLogin", a()));
  if (!t) throw new Error("The passkey ceremony returned nothing.");
  const n = y(t);
  if (n || e !== "create") return n;
  const r = await navigator.credentials.get(S(a(), t.rawId));
  return r ? y(r) : null;
}
function be(e) {
  return !/Linux/u.test(e) || /Android/u.test(e) ? "" : "On Linux, a passkey kept by the Bitwarden browser extension, or a security key such as a YubiKey, works here. KeePassXC's passkeys can't be used yet.";
}
const C = "bitlogin-passkey", he = ["sign-in", "sign-up", "lock-open", "lock-add"], Q = /^[A-Za-z0-9_-]{43}$/u, _ = /^[A-Za-z0-9_-]{16,1400}$/u;
function ee(e, t) {
  if (e === V) return $;
  if (t && I(e) && I(t) && t !== e)
    try {
      return new URL(t).origin;
    } catch {
      return "";
    }
  return "";
}
function te(e) {
  return !!e && typeof e == "object" && e.relatedOrigins === !0;
}
const ne = () => typeof location > "u" ? "" : location.origin, m = () => typeof document > "u" ? void 0 : document.documentElement?.dataset?.passkeyWindow || void 0, P = () => ee(ne(), m());
let b = null;
async function re() {
  try {
    const e = globalThis.PublicKeyCredential?.getClientCapabilities;
    b = typeof e == "function" ? te(await e.call(globalThis.PublicKeyCredential)) : !1;
  } catch {
    b = !1;
  }
}
P() && !m() && re();
function K() {
  return P() ? m() ? !0 : b !== !0 : !1;
}
function ie(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.prf != "string" || !Q.test(t.prf) || t.credentialId !== void 0 && (typeof t.credentialId != "string" || !_.test(t.credentialId)) ? null : { prf: t.prf, ...typeof t.credentialId == "string" ? { credentialId: t.credentialId } : {} };
}
function x(e, t) {
  const n = P();
  if (t !== void 0 && !_.test(t)) return Promise.reject(new Error("That isn't a passkey this lock knows."));
  const r = n ? window.open(`${n}/connect/#passkey`, "bitlogin-passkey", "popup,width=460,height=560") : null;
  return r ? new Promise((c, l) => {
    let v = !1;
    const w = () => {
      removeEventListener("message", A), clearInterval(R);
    }, A = (i) => {
      if (i.source !== r || i.origin !== n || !i.data || typeof i.data != "object" || i.data.bitlogin !== C) return;
      const s = i.data;
      if (s.t === "ready") {
        if (v) return;
        v = !0, r.postMessage({ bitlogin: C, t: "ask", ask: e, ...t ? { id: t } : {} }, n);
        return;
      }
      if (s.t === "done") {
        const u = ie(i.data);
        w(), u ? c(u) : l(new Error("BitLogin's window answered with something that isn't a passkey's."));
        return;
      }
      if (s.t === "failed") {
        w();
        const u = new Error(typeof s.why == "string" && s.why ? s.why.slice(0, 200) : "The passkey didn't work.");
        s.name === "NotAllowedError" && (u.name = "NotAllowedError"), l(u);
      }
    }, R = setInterval(() => {
      r.closed && (w(), c(null));
    }, 300);
    addEventListener("message", A);
  }) : Promise.reject(new Error("BitLogin's passkey window didn't open. Allow pop-ups for this page, or use your password or PIN."));
}
const se = h("bitlogin:lock:v1"), d = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, B = { prf: { eval: { first: d(se) } } };
function oe(e) {
  return {
    publicKey: {
      challenge: d(o(32)),
      ...a() ? { rpId: a() } : {},
      // Exactly the passkey the lock was made with, and no other.
      allowCredentials: [{ type: "public-key", id: d(M(e)) }],
      userVerification: "required",
      extensions: B
    }
  };
}
function ae() {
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
      extensions: B
    }
  };
}
async function N(e) {
  const t = await navigator.credentials.get(oe(e)), n = t ? y(t) : null;
  return n ? p(n) : null;
}
async function ce() {
  const e = await navigator.credentials.create(ae());
  if (!e) return null;
  const t = p(new Uint8Array(e.rawId)), n = y(e), r = n ? p(n) : await N(t);
  return r ? { credentialId: t, prfOutput: r } : null;
}
async function me(e) {
  try {
    return K() ? (await x("lock-open", e))?.prf ?? null : await N(e);
  } catch {
    return null;
  }
}
async function Pe() {
  try {
    if (K()) {
      const e = await x("lock-add");
      return e?.credentialId ? { credentialId: e.credentialId, prfOutput: e.prf } : null;
    }
    return await ce();
  } catch {
    return null;
  }
}
export {
  _ as C,
  C as P,
  ke as a,
  ce as b,
  he as c,
  x as d,
  we as e,
  me as f,
  ye as g,
  H as h,
  Pe as i,
  ge as j,
  N as l,
  be as p,
  pe as t,
  K as u
};
