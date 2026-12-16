import { z as y } from "./bitlogin-shared-B-t_eccn.js";
const k = 0, B = 5, O = 10002, T = 10050, I = 22242, D = 24133, C = 30078, M = "bitlogin:password:v1", P = "bitlogin:recovery:v1", V = "bitlogin:bootstrap-relays:v1", x = "bitlogin.credential.v1", $ = "bitlogin.recovery.v1", w = "bitlogin.recovery-export.v3";
class u extends Error {
  constructor(e) {
    super(e), this.name = "LoginNameError";
  }
}
const f = 3, d = 32, p = /^[\x00-\x7F]*$/u, v = /^[a-z0-9._-]+$/u, _ = /[._-]{2,}/u, g = /[a-z0-9]/u;
function b(n) {
  const e = n.trim().toLowerCase();
  if (!p.test(e))
    throw new u("Login name must contain ASCII characters only.");
  if (e.length < f || e.length > d)
    throw new u(`Login name must be between ${f} and ${d} characters.`);
  if (!v.test(e))
    throw new u("Login name may only contain a-z, 0-9, '.', '_', and '-'.");
  const t = e[0], i = e[e.length - 1];
  if (!g.test(t) || !g.test(i))
    throw new u("Login name must not begin or end with punctuation.");
  if (_.test(e))
    throw new u("Login name must not contain consecutive punctuation.");
  return e;
}
function U(n) {
  try {
    return b(n), !0;
  } catch {
    return !1;
  }
}
function K(n) {
  return {
    schema: w,
    recovery_public_key: n.recoveryPublicKeyHex,
    vault_relays: n.vaultRelayUrls,
    recovery_capsule_events: n.recoveryCapsuleEvents,
    relay_list_events: n.relayListEvents,
    created_at: n.now ?? Math.floor(Date.now() / 1e3)
  };
}
class l extends Error {
  constructor(e) {
    super(e), this.name = "RecoveryExportParseError";
  }
}
function Y(n) {
  if (typeof n != "object" || n === null)
    throw new l("Recovery export must be a JSON object.");
  const e = n;
  if (e.schema !== w)
    throw new l(`Unsupported recovery export schema: ${String(e.schema)}`);
  if (typeof e.recovery_public_key != "string" || !/^[0-9a-f]{64}$/u.test(e.recovery_public_key))
    throw new l("recovery_public_key must be lowercase 64-char hex.");
  if (!Array.isArray(e.vault_relays))
    throw new l("vault_relays must be an array.");
  if (!Array.isArray(e.recovery_capsule_events) || e.recovery_capsule_events.length === 0)
    throw new l("recovery_capsule_events must be a non-empty array.");
  for (const t of e.recovery_capsule_events)
    if (!y(t))
      throw new l("An embedded recovery_capsule_event has an invalid id or signature.");
  if (!Array.isArray(e.relay_list_events))
    throw new l("relay_list_events must be an array.");
  for (const t of e.relay_list_events)
    if (!y(t))
      throw new l("An embedded relay_list_event has an invalid id or signature.");
  if (typeof e.created_at != "number")
    throw new l("created_at must be a number.");
  return e;
}
const E = "https://relay.bitblocks.network", a = { usage: "/v1/me/usage", challenge: "/v1/enrollment/challenge", claim: "/v1/enrollment/claim" }, N = Object.values(a);
function z(n, e, t, i, s) {
  if (typeof n != "string" || !N.includes(n)) throw new Error("Not a BitRelay call BitLogin makes.");
  const r = n !== a.usage, o = r ? "POST" : "GET";
  if (e !== o) throw new Error("Not a BitRelay call BitLogin makes.");
  if (r !== (t !== null) || t !== null && !/^[0-9a-f]{64}$/u.test(t)) throw new Error("Not a BitRelay call BitLogin makes.");
  if (!/^[0-9a-f]{32}$/u.test(i)) throw new Error("Not a BitRelay call BitLogin makes.");
  return {
    kind: 27235,
    created_at: Math.floor(s),
    content: "",
    tags: [["u", `${E}${n}`], ["method", o], ...t !== null ? [["payload", t]] : [], ["nonce", i]]
  };
}
function F(n, e) {
  if (n === a.challenge) return e === "{}";
  if (n !== a.claim) return !1;
  try {
    const t = JSON.parse(e);
    return Object.keys(t).length === 2 && typeof t.challenge == "string" && t.challenge.length > 0 && t.challenge.length <= 200 && (t.setup === "new" || t.setup === "imported") && e === JSON.stringify({ challenge: t.challenge, setup: t.setup });
  } catch {
    return !1;
  }
}
const A = (n) => `${Math.round(n.liveBytes / 1e6)} MB of saved records and ${n.dailyEvents} new records a day on BitRelay`, m = (n) => {
  const e = n;
  return e && typeof e.label == "string" && Number.isFinite(e.liveBytes) && Number.isFinite(e.dailyEvents) && e.liveBytes > 0 && e.dailyEvents > 0 ? { label: e.label.slice(0, 80), liveBytes: e.liveBytes, dailyEvents: e.dailyEvents } : null;
}, L = (n) => Math.max(60, Math.ceil((Math.floor(n / 864e5 + 1) * 864e5 - n) / 1e3));
function R(n, e, t, i, s = Date.now()) {
  const r = t && typeof t == "object" ? t : {}, o = r.error?.code;
  if (e === 401 && o === "auth-stale") return { t: "stale-clock" };
  if (e === 401 && o === "auth-replayed") return { t: "replayed" };
  if (e === 409 && o === "challenge-invalid") return { t: "challenge-invalid" };
  if (e === 429) {
    const c = Number(i);
    return { t: "busy", retryAfter: i !== null && Number.isFinite(c) && c > 0 ? Math.min(c, 86400) : L(s) };
  }
  const h = r.account;
  if (n === a.usage && e === 200) return h?.enrolled === !0 ? { t: "enrolled" } : h?.enrolled === !1 ? { t: "not-enrolled" } : { t: "unavailable" };
  if (n === a.challenge) {
    if (e === 200 && r.alreadyEnrolled === !0) return { t: "enrolled" };
    const c = m(r.plan);
    if (e === 201 && typeof r.challenge == "string" && r.challenge && typeof r.disclosure == "string" && r.disclosure && c)
      return { t: "challenge", challenge: r.challenge.slice(0, 200), disclosure: r.disclosure.slice(0, 4e3), policyVersion: String(r.policyVersion ?? ""), plan: c };
  }
  return n === a.claim && (e === 200 || e === 201) && (h?.enrolled === !0 || r.alreadyEnrolled === !0) ? { t: "claimed", plan: m(h?.plan) } : { t: "unavailable" };
}
function G(n) {
  try {
    const e = JSON.parse(n ?? "{}");
    if (e.enrolled === !0) return { enrolled: !0 };
    const t = e.pending && typeof e.pending.policyVersion == "string" && Number.isFinite(e.pending.after) ? { pending: { policyVersion: e.pending.policyVersion.slice(0, 100), after: e.pending.after } } : {};
    return { ...e.offered === !0 ? { offered: !0 } : {}, ...t };
  } catch {
    return {};
  }
}
const J = (n) => `bitrelay-enroll:${n}`;
class j {
  constructor(e, t) {
    this.pubkey = e, this.deps = t;
  }
  view = { t: "hidden" };
  challenge = null;
  setup = null;
  busy = !1;
  show(e) {
    this.view = e, this.deps.changed();
  }
  async memory() {
    return this.deps.memory().catch(() => ({}));
  }
  async remember(e) {
    await this.deps.memory(e).catch(() => {
    });
  }
  /** One call, with a fresh proof; a replayed proof is signed again once. Anything that isn't an answer is "unavailable". */
  async call(e, t, i = !0) {
    let s;
    try {
      const r = await this.deps.call({ path: e, ...t !== void 0 ? { body: t } : {} });
      this.setup = r.setup, s = R(e, r.status, r.body, r.retryAfter, this.deps.now());
    } catch {
      s = { t: "unavailable" };
    }
    return s.t === "replayed" && i ? this.call(e, t, !1) : s;
  }
  /** The account page was shown: is there anything to offer? */
  async check() {
    if (!(this.busy || this.view.t !== "hidden")) {
      this.busy = !0;
      try {
        const e = await this.memory();
        if (e.enrolled) return;
        const t = await this.call(a.usage);
        if (t.t === "enrolled") return await this.remember({ enrolled: !0 });
        if (t.t !== "not-enrolled") return;
        if (e.pending && this.deps.now() >= e.pending.after) return await this.resume(e.pending.policyVersion);
        this.show({ t: "offer", once: !e.offered });
      } finally {
        this.busy = !1;
      }
    }
  }
  /** "Not now" on the one-time offer: the lasting row stays. */
  async notNow() {
    this.show({ t: "offer", once: !1 }), await this.remember({ ...await this.memory(), offered: !0 });
  }
  /** Pressed: what the claim means, in BitRelay's own words. */
  async begin() {
    if (!this.busy) {
      this.busy = !0, this.show({ t: "working" }), await this.remember({ ...await this.memory(), offered: !0 });
      try {
        await this.ask();
      } finally {
        this.busy = !1;
      }
    }
  }
  async ask() {
    const e = await this.call(a.challenge, "{}");
    if (e.t === "enrolled") return this.finish(null);
    if (e.t === "challenge")
      return this.challenge = { challenge: e.challenge, policyVersion: e.policyVersion, plan: e.plan }, this.show({ t: "confirm", disclosure: e.disclosure, plan: e.plan, keySaved: this.setup === "imported" });
    this.fallBack(e);
  }
  /** Confirmed. For an imported key, only with its private key saved somewhere separate. */
  async claim(e) {
    if (this.busy || !this.challenge || this.view.t !== "confirm" || this.view.keySaved && !e) return;
    this.busy = !0;
    const { policyVersion: t } = this.challenge;
    this.show({ t: "working" });
    try {
      await this.send(t, !0);
    } finally {
      this.busy = !1;
    }
  }
  async send(e, t) {
    const i = this.challenge, s = await this.call(a.claim, JSON.stringify({ challenge: i.challenge, setup: this.setup ?? "new" }));
    if (s.t === "claimed") return this.finish(s.plan ?? i.plan);
    if (s.t === "busy")
      return await this.remember({ ...await this.memory(), offered: !0, pending: { policyVersion: e, after: this.deps.now() + s.retryAfter * 1e3 } }), this.show({ t: "later" });
    if (s.t === "challenge-invalid" && t) return this.resume(e);
    if (s.t === "unavailable" && t) return this.send(e, !1);
    this.fallBack(s);
  }
  /** A yes already given, under this policy: a new challenge, and the claim, with the disclosure shown again only if it changed. */
  async resume(e) {
    const t = await this.call(a.challenge, "{}");
    if (t.t === "enrolled") return this.finish(null);
    if (t.t === "challenge")
      return this.challenge = { challenge: t.challenge, policyVersion: t.policyVersion, plan: t.plan }, t.policyVersion === e ? this.send(e, !1) : this.show({ t: "confirm", disclosure: t.disclosure, plan: t.plan, keySaved: this.setup === "imported" });
    this.fallBack(t);
  }
  async finish(e) {
    await this.remember({ enrolled: !0 }), this.challenge = null, this.show({ t: "done", words: e ? A(e) : "the BitLogin allowance on BitRelay" });
  }
  fallBack(e) {
    if (e.t === "busy") return this.show({ t: "later" });
    if (e.t === "stale-clock") return this.show({ t: "clock" });
    this.show({ t: "unavailable" });
  }
  /** Closed: the row, as before. */
  close() {
    this.challenge = null, this.show(this.view.t === "done" ? { t: "hidden" } : { t: "offer", once: !1 });
  }
}
export {
  j as B,
  V as D,
  B as K,
  l as R,
  $ as S,
  I as a,
  C as b,
  D as c,
  k as d,
  O as e,
  T as f,
  x as g,
  M as h,
  U as i,
  P as j,
  E as k,
  G as l,
  J as m,
  b as n,
  F as o,
  Y as p,
  a as q,
  z as r,
  K as s
};
