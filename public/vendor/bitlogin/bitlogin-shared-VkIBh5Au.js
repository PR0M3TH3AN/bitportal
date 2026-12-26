import { p as Ct } from "./bitlogin-shared-nnVoJ1vN.js";
import { Amount as wt, CheckStateEnum as Mt } from "./bitlogin-shared-BooorIKj.js";
import { cP as Bt, b6 as ht, cQ as Dt, cR as Lt, b7 as Ut, b8 as yt, b9 as Ft, cS as F, e as jt, g as gt, N as Kt } from "./bitlogin-shared-BFCcnf05.js";
const nt = (o) => ({
  keys: Object.fromEntries(Object.entries(o.keys).map(([w, s]) => [String(w), s])),
  unit: o.unit,
  ...o.fee ? { input_fee_ppk: o.fee } : {},
  ...o.expiry ? { final_expiry: o.expiry } : {}
}), _t = (o, w) => o.map((s, _) => {
  const S = w[_], d = S.dleq && typeof S.dleq.e == "string" && typeof S.dleq.s == "string" ? { e: S.dleq.e, s: S.dleq.s } : void 0;
  return { counter: s.counter, amount: Number(S.amount), C_: S.C_, ...d ? { dleq: d } : {} };
}), Rt = (o) => {
  const w = [];
  for (let s = 1; o > 0; s *= 2, o = Math.floor(o / 2)) o % 2 && w.push(s);
  return w;
};
async function it(o, w) {
  const { outputs: s } = await o.mint.restore({ outputs: w.map((d) => ({ amount: wt.from(1), id: d.id, B_: d.B_ })) }), _ = new Set(s.map((d) => d.B_)), S = w.filter((d) => _.has(d.B_)).map((d) => d.counter);
  return S.length ? Math.max(...S) : null;
}
function Qt(o) {
  const w = () => o.wallet.keysetId;
  async function s(_) {
    const S = await o.seed.lane(_);
    if (S) return S;
    const d = new Set(o.used ?? []), I = await Bt(async (A) => d.has(A) || await it(o.wallet, await o.seed.blinded(_, ht(A), Dt)) !== null, o.random);
    return I === null ? null : o.seed.draw(_, I);
  }
  return {
    lane: () => s(w()),
    /** Claim a paid funding quote's sats as seeded proofs. */
    async add(_, S) {
      const d = w(), I = Rt(_);
      if (!await s(d)) throw Object.assign(new Error("Every lane of this mint is in use: the wallet stays unseeded here."), { code: "no-lane" });
      for (let A = 0; A < 6; A++) {
        const q = await o.seed.reserve(d, I, nt(o.wallet.keyChain.getKeyset(d)));
        if (o.checkFirst !== !1) {
          const g = await it(o.wallet, q.outputs);
          if (g !== null) {
            await o.seed.forward(d, g + 1);
            continue;
          }
        }
        let O;
        try {
          ({ signatures: O } = await o.wallet.mint.mintBolt11({ quote: typeof S == "string" ? S : S.quote, outputs: q.outputs.map((g) => ({ amount: g.amount, id: g.id, B_: g.B_ })) }));
        } catch (g) {
          if (await it(o.wallet, q.outputs).catch(() => null) === null) throw g;
          await o.seed.forward(d, Math.max(...q.outputs.map((j) => j.counter)) + 1);
          continue;
        }
        try {
          return await o.seed.unblind(d, nt(o.wallet.keyChain.getKeyset(d)), _t(q.outputs, O));
        } catch (g) {
          throw g?.code === "no-dleq" ? Object.assign(new Error("The mint signed these sats but didn't prove it, so BitLogin hasn't finished them. They are at the mint: restoring from your key finds them once it proves them."), { code: "no-dleq" }) : g;
        }
      }
      throw new Error("The mint kept refusing these counters: nothing was spent, and the invoice can be claimed again.");
    }
  };
}
const kt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  NO_SEED_HERE: Kt,
  createSeededMint: Qt,
  keysetGiven: nt,
  signedAmong: it,
  signedFor: _t
}, Symbol.toStringTag, { value: "Module" })), rt = 100, Et = 300, Pt = 100, qt = "This mint doesn't prove what it signs, so restoring from it from your key isn't offered. Its sats are kept on relays.", bt = 500;
async function Wt(o) {
  const { wallet: w } = o;
  if ((await w.mint.getInfo()).nuts?.["12"]?.supported !== !0) throw Object.assign(new Error(qt), { code: "no-dleq" });
  const _ = w.keyChain.getKeysets().filter((g) => g.unit === "sat" && g.hasHexId), S = [], d = {};
  let I = 0, A = 0;
  for (const g of _) {
    const x = await w.keyChain.ensureKeysetKeys(g.id), j = x.id, Q = [], $ = async (E, P, C) => {
      let B = E, M = null;
      for (; ; ) {
        const L = Math.min(C(M), P + 1);
        if (B >= L) break;
        const J = Math.min(Pt, L - B), G = await o.seed.blinded(j, B, J);
        if (I += G.length, G.length) {
          const { outputs: ct, signatures: lt } = await w.mint.restore({ outputs: G.map((K) => ({ amount: wt.from(1), id: K.id, B_: K.B_ })) }), ut = new Map(ct.map((K, R) => [K.B_, lt[R]]));
          for (const K of G) {
            const R = ut.get(K.B_);
            if (!R) continue;
            const z = R.dleq;
            if (typeof z?.e != "string" || typeof z?.s != "string") {
              A++, M = Math.max(M ?? 0, K.counter);
              continue;
            }
            Q.push({ counter: K.counter, amount: Number(R.amount), C_: R.C_, dleq: { e: z.e, s: z.s } }), M = Math.max(M ?? 0, K.counter);
          }
        }
        B += J;
      }
      return M;
    }, H = o.highest?.(j) ?? {};
    for (let E = 0; E < Lt; E++) {
      const P = ht(E), C = H[E] ?? 0, B = await $(P, Ut(E), (M) => Math.max(M === null ? P + rt : M + 1 + Et, C + 1));
      B !== null && ((d[j] ??= {})[E] = B + 1);
    }
    if (await $(yt, Ft, (E) => E === null ? yt + rt : E + 1 + rt), Q.length) {
      const E = nt(x);
      for (let P = 0; P < Q.length; P += bt) S.push(...await o.seed.unblind(j, E, Q.slice(P, P + bt)));
    }
  }
  const q = () => w.checkProofsStates(S), O = S.length ? await q().catch((g) => mt(g) ? q() : Promise.reject(g)) : [];
  return { proofs: S.filter((g, x) => O[x]?.state !== Mt.SPENT), next: d, asked: I, keysets: _.map((g) => g.id), skipped: A };
}
function mt(o) {
  const w = o;
  return !w || typeof w != "object" || typeof w.status == "number" ? !1 : w.name === "NetworkError" || w.name === "TypeError" || w.cause instanceof Error && w.cause.name === "TypeError";
}
const Nt = 300;
async function $t(o) {
  const { wallet: w, seed: s } = o, _ = [];
  for (const S of w.keyChain.getKeysets().filter((d) => d.unit === "sat" && d.hasHexId)) {
    const d = await s.lane(S.id);
    if (!d) continue;
    const I = await w.keyChain.ensureKeysetKeys(S.id), A = Math.max(ht(d.lane), d.next - Nt);
    for (let q = d.next; q > A; ) {
      const O = Math.max(A, q - Pt), g = await s.blinded(I.id, O, q - O);
      if (q = O, g.length === 0) continue;
      const { outputs: x, signatures: j } = await w.mint.restore({ outputs: g.map((P) => ({ amount: wt.from(1), id: P.id, B_: P.B_ })) }), Q = new Map(g.map((P) => [P.B_, P.counter])), $ = x.flatMap((P, C) => {
        const [B, M] = [Q.get(P.B_), j[C]], L = M?.dleq;
        return B === void 0 || !M || typeof L?.e != "string" || typeof L.s != "string" ? [] : [{ counter: B, amount: Number(M.amount), C_: M.C_, dleq: { e: L.e, s: L.s } }];
      });
      if ($.length === 0) continue;
      const H = (await s.unblind(I.id, nt(I), $)).filter((P) => !o.held(P.secret));
      if (H.length === 0) continue;
      const E = await w.checkProofsStates(H);
      if (E.length !== H.length) throw new Error("the mint answered for other proofs");
      if (_.push(...H.filter((P, C) => E[C].state === Mt.UNSPENT)), _.reduce((P, C) => P + Number(C.amount), 0) >= o.amount) return _;
    }
  }
  return _;
}
const St = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EMPTY_LANE: rt,
  LATELY: Nt,
  NO_DLEQ: qt,
  PAST_LAST: Et,
  isNetworkError: mt,
  lastFromSeed: $t,
  restoreFromMint: Wt
}, Symbol.toStringTag, { value: "Module" }));
let Ht = null;
const W = () => Ht ??= import("./bitlogin-shared-BooorIKj.js");
class b extends Error {
  constructor(w, s) {
    super(s), this.code = w, this.name = "EcashError";
  }
}
const D = (o) => o.map((w) => ({ id: w.id, amount: typeof w.amount == "number" ? w.amount : w.amount.toNumber(), secret: w.secret, C: w.C })), at = 100, Gt = 600, zt = 300, Yt = 60, st = 30 * 86400, Jt = 86400, Tt = 2e4, Vt = 1500, vt = 6;
function Xt(o, w, s) {
  try {
    const _ = o.sendOffline(w, s, { includeFees: !0, exactMatch: !0 }), S = D(_.send).reduce((d, I) => d + I.amount, 0);
    return _.send.some((d) => d.secret.trimStart().startsWith("[")) ? null : S === w + o.getFeesForProofs(_.send).toNumber() ? _ : null;
  } catch {
    return null;
  }
}
const Zt = 1e4;
function te(o, w = {}) {
  let s = { mints: [], tokens: [], offline: !1, unsaved: !1 }, _ = 0;
  const S = /* @__PURE__ */ new Map(), d = (t) => {
    let e = S.get(t);
    return e || (e = W().then(async ({ Wallet: n }) => {
      const i = new n(t, { unit: "sat" });
      return await i.loadMint(), i;
    }), e.catch(() => S.delete(t)), S.set(t, e)), e;
  }, I = /* @__PURE__ */ new Set(), A = (t) => s.tokens.filter((e) => e.mint === t), q = (t) => A(t).flatMap((e) => e.proofs), O = (t) => F(q(t)), g = (t) => t instanceof b ? t : new b("mint", `The mint did not do that: ${t?.message ?? "no answer"}`), x = () => o.seed ?? null, j = () => w.locks ?? typeof globalThis.navigator?.locks?.request == "function", Q = /* @__PURE__ */ new Set(), $ = (t, e) => (s.trials ?? []).some((n) => n.mint === t && n.keysetId === e && n.outcome === "passed");
  async function H(t, e) {
    const n = x();
    if (!n || !$(t, e.keysetId) || !j()) return null;
    const { createSeededMint: i } = await Promise.resolve().then(() => kt), a = [...new Set((s.counters ?? []).filter((r) => r.keysetId === e.keysetId).map((r) => r.lane))];
    return i({ wallet: e, seed: n, used: a });
  }
  const E = w.now ?? (() => Date.now() / 1e3), P = (t) => `bitlogin:ecash-begun:${t}`, C = () => typeof navigator > "u" ? null : navigator.locks ?? null, B = /* @__PURE__ */ new Set(), M = (t) => t ? { of: t } : {};
  async function L(t, e, n, i = {}) {
    const a = M(i.of ?? s.of);
    if (e.length === 0) return n(a);
    if (!o.begun) return n({});
    const { OutputData: r } = await W(), u = crypto.randomUUID(), c = async () => {
      B.add(u);
      try {
        const m = await o.begun({ ...a, add: { id: u, mint: t, at: E(), outputs: e.map((f) => r.serialize(f)), ...i.quote ? { quote: i.quote } : {} } }).then(
          () => !0,
          () => !1
        );
        if (!m && i.unwritten !== null) throw new b("mint", i.unwritten ?? "This payment couldn't be written down first, so nothing was paid.");
        const l = await n(m ? a : {});
        return m && await o.begun({ ...a, done: [u] }).catch(() => {
        }), l;
      } finally {
        B.delete(u);
      }
    }, k = C();
    return k ? k.request(P(u), c) : c();
  }
  let J = null;
  const G = () => J ??= ct().catch(() => {
  }).finally(() => J = null);
  async function ct() {
    const e = (await o.begun?.({}) ?? []).filter((n) => !B.has(n.id));
    await Promise.all([...new Set(e.map((n) => n.mint))].map((n) => ut(n, e.filter((i) => i.mint === n)).catch(() => {
    })));
  }
  const lt = async (t) => {
    const e = C();
    return e ? new Promise((n) => {
      e.request(P(t.id), { ifAvailable: !0 }, (i) => i ? new Promise((a) => n(() => a())) : n(null)).catch(() => n(null));
    }) : E() - t.at >= Gt ? () => {
    } : null;
  };
  async function ut(t, e) {
    const n = [];
    let i = !1, a;
    try {
      const r = [];
      for (const l of e) {
        const f = await lt(l);
        f && (n.push(f), r.push(l));
      }
      if (r.length === 0) return;
      const u = new Set((await o.begun({})).map((l) => l.id)), c = r.filter((l) => u.has(l.id)), k = M(e[0].of);
      if (c.length === 0) return;
      const m = await Promise.race([K(t, c).catch(() => null), new Promise((l) => a = setTimeout(() => (i = !0, l(null)), w.mendWaitMs ?? Tt))]);
      if (i || !m) {
        const l = c.filter((f) => f.asked !== void 0 && E() - f.asked >= st).map((f) => f.id);
        await o.begun({ ...k, done: l, looked: c.map(({ id: f }) => ({ id: f, empty: !1 })) });
        return;
      }
      if (m.proofs.length) {
        const l = await o.load(), f = new Set(l.tokens.filter((T) => T.mint === t).flatMap((T) => T.proofs.map((y) => y.secret))), p = m.proofs.filter((T) => !f.has(T.secret));
        p.length && (s = await o.roll({ ...k, destroy: [], keep: [{ mint: t, proofs: p }] }));
      }
      await o.begun({ ...k, done: m.done, looked: m.looked });
    } finally {
      clearTimeout(a);
      for (const r of n) r();
    }
  }
  async function K(t, e) {
    const { CheckStateEnum: n, MeltQuoteState: i, OutputData: a } = await W(), r = await d(t), u = { proofs: [], done: [], looked: [] }, c = (h) => h.asked !== void 0 && E() - h.asked >= st, k = /* @__PURE__ */ new Map(), m = e.filter((h) => h.quote);
    for (let h = 0; h < m.length; h += vt)
      await Promise.all(
        m.slice(h, h + vt).map(async (v) => {
          const N = await r.checkMeltQuoteBolt11(v.quote).catch(() => null);
          k.set(v.id, N && { state: N.state, ranOut: N.expiry > 0 && E() > N.expiry + 60 });
        })
      );
    const l = (h) => k.get(h.id)?.state === i.UNPAID && k.get(h.id).ranOut;
    u.done.push(...e.filter(l).map((h) => h.id));
    const f = e.filter((h) => !l(h));
    if (f.length === 0) return u;
    const p = await r.mint.getInfo(), T = !!p.nuts?.["9"] && p.nuts[9].supported !== !1 && p.nuts[9].disabled !== !0, y = /* @__PURE__ */ new Map();
    for (const h of f)
      try {
        y.set(h.id, h.outputs.map((v) => a.deserialize(v)));
      } catch {
      }
    const U = /* @__PURE__ */ new Map();
    if (T) {
      const h = [...y.values()].flat().map((v) => v.blindedMessage);
      for (let v = 0; v < h.length; v += at) {
        const N = await r.mint.restore({ outputs: h.slice(v, v + at) });
        N.outputs.forEach((V, et) => U.set(V.B_, N.signatures[et]));
      }
    }
    for (const h of f) {
      const v = y.get(h.id);
      if (!T || !v) {
        c(h) ? u.done.push(h.id) : u.looked.push({ id: h.id, empty: !1 });
        continue;
      }
      const N = v.flatMap((X) => {
        const Y = U.get(X.blindedMessage.B_);
        return Y && D([{ id: Y.id, amount: Y.amount, secret: "", C: "" }])[0].amount > 0 ? [{ output: X, signature: Y }] : [];
      });
      if (N.length > 0) {
        try {
          await r.ensureOperableKeysets([...new Set(N.map(({ signature: Z }) => Z.id))]);
          const X = N.map(({ output: Z, signature: ot }) => Z.toProof(ot, r.getKeyset(ot.id))), Y = await r.checkProofsStates(X);
          if (Y.length === X.length && !Y.some((Z) => Z.state === n.PENDING)) {
            u.proofs.push(...D(X.filter((Z, ot) => Y[ot].state === n.UNSPENT))), u.done.push(h.id);
            continue;
          }
        } catch {
        }
        u.looked.push({ id: h.id, empty: !1 });
        continue;
      }
      const V = E() - h.at, et = k.get(h.id);
      (h.quote ? et?.state === i.PAID : V >= zt) || h.quote && !et && c(h) ? u.done.push(h.id) : u.looked.push({ id: h.id, empty: !!h.quote && et?.state === i.UNPAID && V >= Yt });
    }
    return u;
  }
  const R = /* @__PURE__ */ new Set();
  async function z(t, e, n) {
    const i = M(s.of), a = async () => {
      if (R.has(t.quote)) return "busy";
      R.add(t.quote);
      try {
        const u = await It(t, e, n);
        return (u === "added" || u === "taken") && await o.funding?.({ ...i, done: [t.quote] }).catch(() => {
        }), u;
      } finally {
        R.delete(t.quote);
      }
    }, r = C();
    return r ? r.request(`bitlogin:ecash-funding:${t.quote}`, { ifAvailable: !0 }, (u) => u ? a() : "busy") : a();
  }
  async function It(t, e, n) {
    const i = M(s.of);
    let a;
    try {
      const { MintQuoteState: r } = await W(), u = await d(t.mint), c = await u.checkMintQuoteBolt11(t.quote);
      if (c.state === r.ISSUED) {
        const p = (await o.funding?.({}) ?? []).find((y) => y.quote === t.quote);
        await G(), s = await o.load();
        const T = x();
        if (p && T) {
          const y = new Set(q(t.mint).map((v) => v.secret)), { lastFromSeed: U } = await Promise.resolve().then(() => St), h = D(await U({ wallet: u, seed: T, amount: t.amount, held: (v) => y.has(v) }));
          if (h.length)
            return s = await o.roll({ ...M(p.of), destroy: [], keep: [{ mint: t.mint, proofs: h }], history: { direction: "in", amount: F(h) } }), "added";
        }
        return "taken";
      }
      if (c.state !== r.PAID) return "unpaid";
      if (o.canKeep && !await o.canKeep()) throw new b("signed-out", "This browser's BitLogin data was cleared, so you're signed out here. Your invoice is paid and its sats are waiting at the mint: sign in again and open your wallet to add them.");
      a = await n?.();
      const k = await H(t.mint, u);
      let m = null;
      if (k)
        try {
          m = await k.add(t.amount, c);
        } catch (p) {
          const T = p?.code;
          if (T === "pin-mismatch" && Q.add(t.mint), T !== "no-lane" && T !== "no-seed-here" && T !== "pin-mismatch") throw p;
        }
      const l = async (p, T) => {
        const y = D(p), U = () => {
          s = { ...s, tokens: [...s.tokens, { event: "local:sealed", mint: t.mint, proofs: y }], unsaved: !0 }, e?.();
        };
        return s = await o.roll({ ...T, destroy: [], keep: [{ mint: t.mint, proofs: y }], history: { direction: "in", amount: F(y) } }, U), "added";
      };
      if (m) return await l(m, i);
      const f = await u.prepareMint("bolt11", t.amount, c);
      return await L(t.mint, f.outputData, async (p) => l(await u.completeMint(f), p), { unwritten: null });
    } catch (r) {
      throw r?.code === "no-dleq" ? new b("mint", r.message) : g(r);
    } finally {
      a?.();
    }
  }
  let dt = 0, ft = null;
  const pt = () => ft ??= At().catch(() => {
  }).finally(() => ft = null);
  async function At() {
    const e = (await o.funding?.({}) ?? []).filter((n) => !R.has(n.quote));
    await Promise.all([...new Set(e.map((n) => n.mint))].map((n) => xt(e.filter((i) => i.mint === n)).catch(() => {
    })));
  }
  const Ot = async () => {
    const t = await Ct();
    if (!t) throw new b("mint", "Signing out: this invoice is asked about again at the next opening.");
    return t;
  };
  async function xt(t) {
    const e = M(t[0].of), n = Date.now() + (w.mendWaitMs ?? Tt);
    for (const i of t) {
      if (s.of !== i.of) return;
      let a;
      const r = new Promise((k) => a = setTimeout(() => k(null), Math.max(0, n - Date.now()))), u = z(i, void 0, Ot).then((k) => (k === "added" && (dt += i.amount), k)), c = await Promise.race([u.catch(() => null), r]);
      if (clearTimeout(a), c === "unpaid") {
        const k = E() > (i.expiresAt ?? i.at + st) + Jt;
        await o.funding({ ...e, ...k ? { done: [i.quote] } : { asked: [{ quote: i.quote, answered: !0 }] } });
      } else if (c === null) {
        const k = i.silent !== void 0 && E() - i.silent >= st;
        await o.funding({ ...e, ...k ? { done: [i.quote] } : { asked: [{ quote: i.quote, answered: !1 }] } });
      }
    }
  }
  async function tt() {
    const t = s.of, { CheckStateEnum: e } = await W(), n = [...new Set(s.tokens.map((a) => a.mint))];
    for (const a of [...I]) n.includes(a) || I.delete(a);
    const i = await Promise.all(
      n.map(async (a) => {
        const r = A(a);
        try {
          const u = await d(a), c = r.flatMap((m) => m.proofs), k = /* @__PURE__ */ new Set();
          for (let m = 0; m < c.length; m += at) {
            const l = c.slice(m, m + at), f = await u.checkProofsStates(l);
            if (f.length !== l.length) throw new Error("the mint answered for other proofs");
            l.forEach((p, T) => f[T]?.state === e.SPENT && k.add(p.secret));
          }
          return { mint: a, tokens: r, spent: k };
        } catch {
          return I.add(a), null;
        }
      })
    );
    for (const a of i) {
      if (!a) continue;
      if (a.spent.size === 0) {
        I.delete(a.mint);
        continue;
      }
      const r = a.tokens.filter((c) => c.proofs.some((k) => a.spent.has(k.secret))), u = r.flatMap((c) => c.proofs.filter((k) => !a.spent.has(k.secret)));
      try {
        s = await o.roll({ ...M(t), destroy: r.map((c) => c.event), keep: [{ mint: a.mint, proofs: u }] }), I.delete(a.mint);
      } catch {
        I.add(a.mint);
      }
    }
  }
  return {
    /**
     * Open the wallet: read it from relays, then (unless `check` is false) put right anything a mint says is spent.
     * The mints can be asked afterwards, with `check()`, so the balance is on screen first.
     */
    async open(t = {}) {
      if (_++, s = await o.load(), !s.offline && t.check !== !1 && await tt(), !s.offline) {
        let e;
        await Promise.race([Promise.all([G(), pt()]), new Promise((n) => e = setTimeout(n, t.check === !1 ? 0 : Vt))]), clearTimeout(e);
      }
      return s;
    },
    /** What the browser holds, shown at once while `open` reads relays. Nothing is spent or written from it. */
    async peek() {
      if (!o.peek) return null;
      const [t, e] = [s, _], n = await o.peek();
      return s !== t || _ !== e ? null : (s = n, s);
    },
    /** Ask every mint whether what this wallet holds is still unspent, and put right what isn't. */
    async check() {
      return s.offline || (await tt(), await G()), s;
    },
    /** Once every mint asked about a payment left half done has answered, or was waited for long enough. */
    mended: async () => void await Promise.all([J, ft]),
    state: () => s,
    /** The mints whose balance the last check with them couldn't confirm. Their sats may include some spent elsewhere. */
    unconfirmed: () => [...I],
    balance: (t) => t ? O(t) : F(s.tokens.flatMap((e) => e.proofs)),
    balances: () => [.../* @__PURE__ */ new Set([...s.mints, ...s.tokens.map((t) => t.mint)])].map((t) => ({ mint: t, sats: O(t) })),
    /** Add a mint to the wallet, once it has answered as one. Making the wallet, where there is none. */
    async addMint(t) {
      const e = gt(t);
      if (!e) throw new b("bad-input", "That is not a mint's address. It starts with https://.");
      try {
        await d(e);
      } catch (n) {
        throw g(n);
      }
      return s = await o.setMints([.../* @__PURE__ */ new Set([...s.mints, e])]), s;
    },
    async removeMint(t) {
      if (O(t) > 0) throw new b("bad-input", "That mint still holds sats of yours. Spend them first.");
      const e = s.mints.filter((n) => n !== t);
      if (e.length === 0) throw new b("bad-input", "A wallet needs one mint.");
      return s = await o.setMints(e), s;
    },
    /** An invoice to pay, to add sats at a mint. Nothing is added until it is paid and `claim` is called. */
    async fund(t, e) {
      if (!s.mints.includes(t)) throw new b("no-wallet", "That mint is not in this wallet.");
      if (!Number.isSafeInteger(e) || e <= 0 || e > 1e6) throw new b("bad-input", "Choose a whole number of sats, up to a million.");
      try {
        const n = await (await d(t)).createMintQuoteBolt11(e), i = typeof n.expiry == "number" && n.expiry > 0 ? n.expiry : void 0, a = { mint: t, amount: e, invoice: n.request, quote: n.quote, ...i ? { expiresAt: i } : {} };
        return await o.funding?.({ ...M(s.of), add: { ...a, at: E() } }).catch(() => {
          throw new b("mint", "This invoice couldn't be written down in this browser first, so it isn't shown. Nothing was paid. Try again.");
        }), a;
      } catch (n) {
        throw g(n);
      }
    },
    /**
     * Take the sats of a funding invoice, once it is paid. Resolves false while it is not. `added` is called once the
     * mint has issued them and they are sealed in this browser, before relays have them: from then on they are kept.
     * `begins` is called once it is paid, before the mint is asked for them, and what it answers when that is over.
     */
    async claim(t, e, n) {
      return ["added", "taken"].includes(await z(t, e, n));
    },
    /** `claim`, saying which: "busy" is another tab, or `collect` here, at it now. Only "unpaid" is the mint's own no. */
    claimed(t, e, n) {
      return z(t, e, n);
    },
    /**
     * Ask about every invoice left open here, as at an opening: for a page that comes back to the front. Resolves when
     * each mint has answered or was waited for long enough.
     */
    collect: () => pt(),
    /** What has arrived for invoices left open, in sats, since this was last asked. */
    arrived() {
      const t = dt;
      return dt = 0, t;
    },
    /** Whether a claim here found the mint's keys aren't the ones pinned for its keyset. */
    keysChanged(t) {
      return Q.has(t);
    },
    /**
     * The owner's press (the fourth review's 2): pin the keys this mint gives now for its keyset, in place of the pin.
     * The worker takes them only where they make the keyset's id. Every device takes up the newer pin.
     */
    async repinMint(t) {
      const e = x();
      if (!e) throw new b("no-wallet", "This wallet can't use a seed here.");
      if (!s.mints.includes(t)) throw new b("no-wallet", "That mint is not in this wallet.");
      const { keysetGiven: n } = await Promise.resolve().then(() => kt);
      try {
        const i = await d(t);
        await e.repin(i.keysetId, n(i.keyChain.getKeyset(i.keysetId)));
      } catch (i) {
        throw g(i);
      }
      Q.delete(t);
    },
    /**
     * Whether this wallet can use the seed at all, here: "yes"; "no-seed" where the store has none (nothing is ever
     * added by the seed, and every mint stays relay-kept); "no-locks" where this browser can't keep two tabs apart
     * (rule 3a). Says nothing about any one mint: that is `seededMint`.
     */
    seedHere() {
      return x() ? j() ? "yes" : "no-locks" : "no-seed";
    },
    /**
     * Restore from the mints, at the person's press (rule 3): each of the wallet's mints is asked, in every keyset it
     * lists, every lane and the trial counters, for what it signed for this seed and still owes. Each lane is followed at
     * least as far as the wallet record says it went. What comes back that this wallet doesn't hold is kept with it,
     * and this browser's lane moves forward past what was found in it, by the worker, under its lock. Nothing is spent.
     * A mint that can't be reached, or can't restore, is named and left as it is.
     */
    async restore() {
      const t = x();
      if (!t) throw new b("no-wallet", "This wallet can't use a seed here.");
      const e = M(s.of), { restoreFromMint: n } = await Promise.resolve().then(() => St), i = [];
      for (const a of s.mints)
        try {
          const r = await d(a), u = /* @__PURE__ */ new Map();
          for (const l of s.counters ?? []) {
            const f = u.get(l.keysetId) ?? {};
            f[l.lane] = Math.max(f[l.lane] ?? 0, l.next - 1), u.set(l.keysetId, f);
          }
          for (const l of r.keyChain.getKeysets()) {
            const f = await t.lane(l.id).catch(() => null);
            if (!f) continue;
            const p = u.get(l.id) ?? {};
            p[f.lane] = Math.max(p[f.lane] ?? 0, f.next - 1), u.set(l.id, p);
          }
          const c = await n({ wallet: r, seed: t, highest: (l) => u.get(l) ?? {} }), k = new Set(q(a).map((l) => l.secret)), m = D(c.proofs).filter((l) => !k.has(l.secret));
          m.length && (s = await o.roll({ ...e, destroy: [], keep: [{ mint: a, proofs: m }], history: { direction: "in", amount: F(m) } }));
          for (const [l, f] of Object.entries(c.next)) {
            const p = await t.lane(l).catch(() => null), T = p ? f[p.lane] : void 0;
            p && T !== void 0 && T > p.next && await t.forward(l, T);
          }
          i.push({ mint: a, sats: F(m), ...c.skipped ? { skipped: c.skipped } : {} });
        } catch (r) {
          i.push({ mint: a, sats: 0, trouble: r?.message || "no answer" });
        }
      return { found: i.reduce((a, r) => a + r.sats, 0), mints: i };
    },
    /**
     * Whether a mint says it restores what it signed and proves it (NUT-09, NUT-12; NUT-13 is the wallet's own): only such a mint can be
     * tried, or restored from. Asks the mint's info, nothing else.
     */
    async mintCanSeed(t) {
      try {
        const e = await (await d(t)).mint.getInfo();
        return [9, 12].every((n) => !!e.nuts?.[String(n)] && e.nuts[String(n)].supported !== !1 && e.nuts[String(n)].disabled !== !0);
      } catch {
        return !1;
      }
    },
    /** Whether a mint's current keyset is one the seed is used for (rule 4), as the screen names it. */
    async seededMint(t) {
      if (!x()) return !1;
      try {
        return $(t, (await d(t)).keysetId);
      } catch {
        return !1;
      }
    },
    /**
     * The trial of a mint, at the person's press only (rule 4): one sat of theirs swapped twice into the same output.
     * A mint that refuses the second passes, and the sat stays theirs; one that signs it again fails, and that sat is
     * gone. The outcome is kept with the wallet record, for every device. Never run when the wallet opens.
     */
    async tryMint(t) {
      const e = x();
      if (!e || !o.keepTrial) return { outcome: "not-tried", why: "This wallet can't use a seed here.", cost: 0 };
      if (!s.mints.includes(t)) throw new b("no-wallet", "That mint is not in this wallet.");
      if (O(t) < 1) throw new b("not-enough", "The trial needs 1 sat at this mint. Add some first.");
      const { of: n } = s, { tryMint: i } = await import("./bitlogin-shared-CwE0-9Cg.js");
      let a;
      try {
        a = await d(t);
        const m = await a.mint.getInfo();
        if ([9, 12].some((f) => !m.nuts?.[String(f)] || m.nuts[String(f)].supported === !1 || m.nuts[String(f)].disabled === !0)) return { outcome: "not-tried", why: "This mint doesn't say it can restore what it signed and prove it, so it can't be restored from.", cost: 0 };
        if (Number(a.getFeesForKeyset(1, a.keysetId)) > 0) return { outcome: "not-tried", why: "This mint charges for each swap, so it can't be tried for one sat.", cost: 0 };
        if (!q(t).some((f) => f.amount === 1)) {
          const f = A(t), p = await a.prepareSwapToSend(1, q(t), { includeFees: !0 });
          await L(
            t,
            [...p.keepOutputs ?? [], ...p.sendOutputs ?? []],
            async (T) => {
              const y = await a.completeSwap(p);
              s = await o.roll({ ...T, destroy: f.map((U) => U.event), keep: [{ mint: t, proofs: [...D(y.keep), ...D(y.send)] }] });
            },
            { of: n, unwritten: "This test couldn't be written down first, so nothing was spent." }
          );
        }
      } catch (m) {
        throw g(m);
      }
      const r = q(t).find((m) => m.amount === 1);
      let u = null, c;
      try {
        c = await i({
          wallet: a,
          seed: e,
          proof: r,
          // The proof the first swap made, kept in place of the one it took before the second swap is asked: where
          // the second fails for any reason, the sat is still held (the review's finding 4).
          keep: async (m) => {
            u = D([m])[0];
            const l = A(t), f = q(t).filter((p) => p.secret !== r.secret);
            s = await o.roll({ ...M(n), destroy: l.map((p) => p.event), keep: [{ mint: t, proofs: [...f, u] }] });
          }
        });
      } catch (m) {
        if (await tt(), m instanceof b) throw m;
        const l = u ?? r, { CheckStateEnum: f } = await W(), [p] = await a.checkProofsStates([l]).catch(() => []), T = String(m?.message || "no answer").slice(0, 160), y = p?.state === f.UNSPENT ? "Your sat is still in your wallet." : p?.state !== f.SPENT ? "It hasn't said what became of the sat it was tested with." : u ? "The sat it was tested with was spent." : "Its answer about the sat was lost: restoring from your mints can find it.";
        throw new b("mint", mt(m) ? `The mint didn't answer. ${y}` : `The test didn't finish: the mint said "${T}". ${y}`);
      }
      if (c.outcome === "not-tried") return { outcome: "not-tried", why: c.why, cost: 0 };
      const k = u;
      if (c.outcome === "failed" && k && c.cost > 0) {
        const m = q(t).filter((l) => l.secret !== k.secret);
        s = await o.roll({ ...M(n), destroy: A(t).map((l) => l.event), keep: [{ mint: t, proofs: m }], ...c.cost ? { history: { direction: "out", amount: c.cost } } : {} });
      }
      return s = await o.keepTrial({ mint: t, keysetId: c.keysetId, outcome: c.outcome }), { outcome: c.outcome, cost: c.cost, ...c.outcome === "failed" && c.why ? { why: c.why } : {} };
    },
    /** Take in a Cashu token someone gave: it is swapped at its mint for proofs only this wallet knows. */
    async receive(t) {
      const { getTokenMetadata: e } = await W();
      let n;
      try {
        n = e(t.trim());
      } catch {
        throw new b("bad-input", "That is not a Cashu token.");
      }
      const i = gt(n.mint);
      if (!i || n.unit !== "sat") throw new b("bad-input", "That token is not in sats, or names no usable mint.");
      if (!s.mints.includes(i)) throw new b("no-wallet", `That token is from ${i}, which is not one of your mints. Add the mint first if you trust it.`);
      try {
        const a = await d(i), r = await a.prepareSwapToReceive(t.trim());
        return await L(
          i,
          [...r.keepOutputs ?? [], ...r.sendOutputs ?? []],
          async (u) => {
            const c = D((await a.completeSwap(r)).keep);
            return s = await o.roll({ ...u, destroy: [], keep: [{ mint: i, proofs: c }], history: { direction: "in", amount: F(c) } }), { mint: i, sats: F(c) };
          },
          { unwritten: "This token couldn't be written down first, so nothing was taken from it. Try again." }
        );
      } catch (a) {
        throw a instanceof b ? a : g(a);
      }
    },
    /** What paying an invoice would cost, from the mint that can best afford it. Spends nothing. */
    async quote(t, e) {
      const n = jt(t);
      if (!n) throw new b("bad-input", "That is not a Lightning invoice.");
      const i = e ?? [...s.mints].sort((a, r) => O(r) - O(a))[0];
      if (!i) throw new b("no-wallet", "There is no ecash wallet for this account yet.");
      try {
        const a = await (await d(i)).createMeltQuoteBolt11(n);
        return { mint: i, invoice: n, amount: a.amount.toNumber(), feeReserve: a.fee_reserve.toNumber(), quote: a };
      } catch (a) {
        throw g(a);
      }
    },
    /**
     * What became of a payment, asked of the mint by its own id for it: this wallet needs to hold nothing there. It is
     * `unknown` where the mint can't be reached, or doesn't say in time: never "not paid".
     */
    async ended(t, e) {
      const { MeltQuoteState: n } = await W(), i = await Promise.race([d(t).then((a) => a.checkMeltQuoteBolt11(e)), new Promise((a) => setTimeout(() => a(null), Zt))]).catch(() => null);
      return i?.state === n.PAID ? { state: "paid", proof: i.payment_preimage ?? "" } : i?.state === n.PENDING ? { state: "pending" } : { state: i?.state === n.UNPAID ? "unpaid" : "unknown" };
    },
    /**
     * Pay it. The proofs to spend are chosen (and split at the mint if need be), what was not chosen is kept at
     * once, and then the mint is asked to pay. What the mint did not use for routing comes back as change.
     */
    async pay(t) {
      const { mint: e } = t, n = t.amount + t.feeReserve;
      if (O(e) < n) throw new b("not-enough", `This needs up to ${n} sats, and the wallet holds ${O(e)} at that mint.`);
      const i = A(e), a = q(e), { of: r } = s, u = O(e);
      let c, k = 0;
      try {
        const y = await d(e), U = Xt(y, n, a), h = async (v) => {
          const N = D(v.send);
          return k = u - F(D(v.keep)) - F(N), s = await o.roll({ ...M(r), destroy: i.map((V) => V.event), keep: [{ mint: e, proofs: [...D(v.keep), ...N] }] }), N;
        };
        if (U) c = await h(U);
        else {
          const v = await y.prepareSwapToSend(n, a, { includeFees: !0 });
          c = await L(e, [...v.keepOutputs ?? [], ...v.sendOutputs ?? []], async () => h(await y.completeSwap(v)), { of: r });
        }
      } catch (y) {
        throw y instanceof b ? y : /insufficient|not enough|balance/iu.test(y?.message ?? "") ? new b("not-enough", "The wallet does not hold enough at that mint to cover this and the mint's fees.") : g(y);
      }
      const m = A(e), l = new Set(c.map((y) => y.secret)), f = q(e).filter((y) => !l.has(y.secret)), p = await d(e).catch((y) => {
        throw g(y);
      }), T = await p.prepareMelt("bolt11", t.quote, c).catch((y) => {
        throw g(y);
      });
      return L(e, T.outputData, async () => {
        let y;
        try {
          y = await p.completeMelt(T);
        } catch (N) {
          throw await tt().catch(() => {
          }), g(N);
        }
        const { MeltQuoteState: U } = await W();
        if (y.quote.state !== U.PAID)
          throw await tt().catch(() => {
          }), new b("not-paid", "The mint has not paid it yet. If it does, the sats are spent; if not, they stay yours. Open the wallet again in a minute to see.");
        const h = D(y.change), v = k + F(c) - F(h);
        return s = await o.roll({ ...M(r), destroy: m.map((N) => N.event), keep: [{ mint: e, proofs: [...f, ...h] }], history: { direction: "out", amount: v } }).catch((N) => {
          throw N instanceof b ? N : new b("unsaved", "It was paid, but your wallet couldn't be saved just now. Open the wallet again in a minute.");
        }), { paid: t.amount, fee: v - t.amount, preimage: y.quote.payment_preimage ?? null };
      }, { quote: String(t.quote?.quote ?? ""), of: r });
    }
  };
}
const ae = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EcashError: b,
  createEcashWallet: te
}, Symbol.toStringTag, { value: "Module" }));
export {
  b as E,
  te as c,
  nt as k,
  _t as s,
  ae as w
};
