import { p as ce } from "./bitlogin-shared-Be1PCoJj.js";
import { Amount as Et, CheckStateEnum as Qt } from "./bitlogin-shared-CVUo5bXN.js";
import { eB as le, cl as Pt, eC as ue, eD as de, eE as we, cr as fe, cs as Ct, ct as he, eF as B, l as me, o as xt, eG as Dt, N as pe } from "./bitlogin-shared-r4iUVL75.js";
const ut = (o) => ({
  keys: Object.fromEntries(Object.entries(o.keys).map(([h, s]) => [String(h), s])),
  unit: o.unit,
  ...o.fee ? { input_fee_ppk: o.fee } : {},
  ...o.expiry ? { final_expiry: o.expiry } : {}
}), Wt = (o, h) => o.map((s, P) => {
  const M = h[P], w = M.dleq && typeof M.dleq.e == "string" && typeof M.dleq.s == "string" ? { e: M.dleq.e, s: M.dleq.s } : void 0;
  return { counter: s.counter, amount: Number(M.amount), C_: M.C_, ...w ? { dleq: w } : {} };
}), ye = (o) => {
  const h = [];
  for (let s = 1; o > 0; s *= 2, o = Math.floor(o / 2)) o % 2 && h.push(s);
  return h;
};
async function yt(o, h) {
  const { outputs: s } = await o.mint.restore({ outputs: h.map((w) => ({ amount: Et.from(1), id: w.id, B_: w.B_ })) }), P = new Set(s.map((w) => w.B_)), M = h.filter((w) => P.has(w.B_)).map((w) => w.counter);
  return M.length ? Math.max(...M) : null;
}
function ge(o) {
  const h = () => o.wallet.keysetId;
  async function s(P) {
    const M = await o.seed.lane(P);
    if (M) return M;
    const w = new Set(o.used ?? []), N = await le(async (F) => w.has(F) || await yt(o.wallet, await o.seed.blinded(P, Pt(F), ue)) !== null, o.random);
    return N === null ? null : o.seed.draw(P, N);
  }
  return {
    lane: () => s(h()),
    /** Claim a paid funding quote's sats as seeded proofs. */
    async add(P, M) {
      const w = h(), N = ye(P);
      if (!await s(w)) throw Object.assign(new Error("Every lane of this mint is in use: the wallet stays unseeded here."), { code: "no-lane" });
      for (let F = 0; F < 6; F++) {
        const q = await o.seed.reserve(w, N, ut(o.wallet.keyChain.getKeyset(w)));
        if (o.checkFirst !== !1) {
          const C = await yt(o.wallet, q.outputs);
          if (C !== null) {
            await o.seed.forward(w, C + 1);
            continue;
          }
        }
        let U;
        try {
          ({ signatures: U } = await o.wallet.mint.mintBolt11({ quote: typeof M == "string" ? M : M.quote, outputs: q.outputs.map((C) => ({ amount: C.amount, id: C.id, B_: C.B_ })) }));
        } catch (C) {
          if (await yt(o.wallet, q.outputs).catch(() => null) === null) throw C;
          await o.seed.forward(w, Math.max(...q.outputs.map((X) => X.counter)) + 1);
          continue;
        }
        try {
          return await o.seed.unblind(w, ut(o.wallet.keyChain.getKeyset(w)), Wt(q.outputs, U));
        } catch (C) {
          throw C?.code === "no-dleq" ? Object.assign(new Error("The mint signed these sats but didn't prove it, so BitLogin hasn't finished them. They are at the mint: restoring from your key finds them once it proves them."), { code: "no-dleq" }) : C;
        }
      }
      throw new Error("The mint kept refusing these counters: nothing was spent, and the invoice can be claimed again.");
    }
  };
}
const Rt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  NO_SEED_HERE: pe,
  createSeededMint: ge,
  keysetGiven: ut,
  signedAmong: yt,
  signedFor: Wt
}, Symbol.toStringTag, { value: "Module" })), gt = 100, Ht = 300, Gt = 100, Yt = "This mint doesn't prove what it signs, so restoring from it from your key isn't offered. Its sats are kept on relays.", Ft = 500;
async function ke(o) {
  const { wallet: h } = o;
  if ((await h.mint.getInfo()).nuts?.["12"]?.supported !== !0) throw Object.assign(new Error(Yt), { code: "no-dleq" });
  const P = h.keyChain.getKeysets().filter((O) => O.unit === "sat" && O.hasHexId), M = [], w = {};
  let N = 0, F = 0;
  const q = [];
  for (const O of P) {
    if (!((!o.only || o.only.has(O.id)) && await o.seed.blinded(O.id, 1, 1).then(() => !0, (I) => de(I) ? !1 : Promise.reject(I)))) {
      q.push(O.id);
      continue;
    }
    const H = await h.keyChain.ensureKeysetKeys(O.id), D = H.id, K = [], nt = async (I, z, G) => {
      let Q = I, W = null;
      for (; ; ) {
        const dt = Math.min(G(W), z + 1);
        if (Q >= dt) break;
        const it = Math.min(Gt, dt - Q), rt = await o.seed.blinded(D, Q, it);
        if (N += rt.length, rt.length) {
          const { outputs: Z, signatures: wt } = await h.mint.restore({ outputs: rt.map((J) => ({ amount: Et.from(1), id: J.id, B_: J.B_ })) }), lt = new Map(Z.map((J, x) => [J.B_, wt[x]]));
          for (const J of rt) {
            const x = lt.get(J.B_);
            if (!x) continue;
            const tt = x.dleq;
            if (typeof tt?.e != "string" || typeof tt?.s != "string") {
              F++, W = Math.max(W ?? 0, J.counter);
              continue;
            }
            K.push({ counter: J.counter, amount: Number(x.amount), C_: x.C_, dleq: { e: tt.e, s: tt.s } }), W = Math.max(W ?? 0, J.counter);
          }
        }
        Q += it;
      }
      return W;
    }, $ = o.highest?.(D) ?? {};
    for (let I = 0; I < we; I++) {
      const z = Pt(I), G = $[I] ?? 0, Q = await nt(z, fe(I), (W) => Math.max(W === null ? z + gt : W + 1 + Ht, G + 1));
      Q !== null && ((w[D] ??= {})[I] = Q + 1);
    }
    if (await nt(Ct, he, (I) => I === null ? Ct + gt : I + 1 + gt), K.length) {
      const I = ut(H);
      for (let z = 0; z < K.length; z += Ft) M.push(...await o.seed.unblind(D, I, K.slice(z, z + Ft)));
    }
  }
  const U = () => h.checkProofsStates(M), C = M.length ? await U().catch((O) => It(O) ? U() : Promise.reject(O)) : [];
  return { proofs: M.filter((O, X) => C[X]?.state !== Qt.SPENT), next: w, asked: N, keysets: P.map((O) => O.id).filter((O) => !q.includes(O)), skipped: F, left: q };
}
function It(o) {
  const h = o;
  return !h || typeof h != "object" || typeof h.status == "number" ? !1 : h.name === "NetworkError" || h.name === "TypeError" || h.cause instanceof Error && h.cause.name === "TypeError";
}
const zt = 300;
async function Se(o) {
  const { wallet: h, seed: s } = o, P = [];
  for (const M of h.keyChain.getKeysets().filter((w) => w.unit === "sat" && w.hasHexId)) {
    if (o.own && !o.own(M.id)) continue;
    const w = await s.lane(M.id);
    if (!w) continue;
    const N = await h.keyChain.ensureKeysetKeys(M.id), F = Math.max(Pt(w.lane), w.next - zt);
    for (let q = w.next; q > F; ) {
      const U = Math.max(F, q - Gt), C = await s.blinded(N.id, U, q - U);
      if (q = U, C.length === 0) continue;
      const { outputs: O, signatures: X } = await h.mint.restore({ outputs: C.map(($) => ({ amount: Et.from(1), id: $.id, B_: $.B_ })) }), H = new Map(C.map(($) => [$.B_, $.counter])), D = O.flatMap(($, I) => {
        const [z, G] = [H.get($.B_), X[I]], Q = G?.dleq;
        return z === void 0 || !G || typeof Q?.e != "string" || typeof Q.s != "string" ? [] : [{ counter: z, amount: Number(G.amount), C_: G.C_, dleq: { e: Q.e, s: Q.s } }];
      });
      if (D.length === 0) continue;
      const K = (await s.unblind(N.id, ut(N), D)).filter(($) => !o.held($.secret));
      if (K.length === 0) continue;
      const nt = await h.checkProofsStates(K);
      if (nt.length !== K.length) throw new Error("the mint answered for other proofs");
      if (P.push(...K.filter(($, I) => nt[I].state === Qt.UNSPENT)), P.reduce(($, I) => $ + Number(I.amount), 0) >= o.amount) return P;
    }
  }
  return P;
}
const Ut = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EMPTY_LANE: gt,
  LATELY: zt,
  NO_DLEQ: Yt,
  PAST_LAST: Ht,
  isNetworkError: It,
  lastFromSeed: Se,
  restoreFromMint: ke
}, Symbol.toStringTag, { value: "Module" }));
let be = null;
const vt = "Another account is signed in here now, so nothing was added. This invoice is paid, and its sats are waiting at the mint. Keep this page open and sign in again as the account that asked for it.", et = () => be ??= import("./bitlogin-shared-CVUo5bXN.js");
class g extends Error {
  constructor(h, s) {
    super(s), this.code = h, this.name = "EcashError";
  }
}
const Y = (o) => o.map((h) => ({ id: h.id, amount: typeof h.amount == "number" ? h.amount : h.amount.toNumber(), secret: h.secret, C: h.C })), mt = 100, Te = 600, Me = 300, _e = 60, pt = 30 * 86400, ve = 86400, Kt = 2e4, Ee = 1500, Pe = 1500, $t = 6, Jt = (o, h, s) => s > 0 && h >= o ? `This needs up to ${o.toLocaleString("en")} sats. You hold ${h.toLocaleString("en")} at that mint, but ${s.toLocaleString("en")} of them wait on an earlier payment. They come free, or count as spent, once the mint knows how it ended.` : `This needs up to ${o.toLocaleString("en")} sats, and you hold ${h.toLocaleString("en")} at that mint.${s > 0 ? ` ${s.toLocaleString("en")} of them wait on an earlier payment.` : ""}`;
function Ie(o, h, s) {
  try {
    const P = o.sendOffline(h, s, { includeFees: !0, exactMatch: !0 }), M = Y(P.send).reduce((w, N) => w + N.amount, 0);
    return P.send.some((w) => w.secret.trimStart().startsWith("[")) ? null : M === h + o.getFeesForProofs(P.send).toNumber() ? P : null;
  } catch {
    return null;
  }
}
const Ae = 20, Ne = 32, jt = 1e4;
function qe(o, h = {}) {
  let s = { mints: [], tokens: [], offline: !1, unsaved: !1 }, P = 0;
  const M = /* @__PURE__ */ new Map(), w = (t) => {
    let e = M.get(t);
    return e || (e = et().then(async ({ Wallet: n }) => {
      const a = new n(t, { unit: "sat" });
      return await a.loadMint(), a;
    }), e.catch(() => M.delete(t)), M.set(t, e)), e;
  }, N = /* @__PURE__ */ new Set(), F = (t) => s.tokens.filter((e) => e.mint === t), q = (t) => F(t).flatMap((e) => e.proofs), U = (t) => B(q(t)), C = /* @__PURE__ */ new Map(), O = (t, e) => C.get(t)?.has(e.secret) === !0, X = (t) => q(t).filter((e) => O(t, e)), H = (t) => q(t).filter((e) => !O(t, e)), D = (t) => t instanceof g ? t : new g("mint", `The mint did not do that: ${t?.message ?? "no answer"}`), K = (t = s.of) => t && o.seed?.as ? o.seed.as(t) : o.seed ?? null, nt = () => h.locks ?? typeof globalThis.navigator?.locks?.request == "function", $ = /* @__PURE__ */ new Set(), I = (t, e) => (s.trials ?? []).some((n) => n.mint === t && n.keysetId === e && n.outcome === "passed");
  async function z(t, e, n = s.of) {
    const a = K(n);
    if (!a || !I(t, e.keysetId) || !nt() || (await W())(t, e.keysetId) !== "own") return null;
    const { createSeededMint: i } = await Promise.resolve().then(() => Rt), l = [...new Set((s.counters ?? []).filter((d) => d.keysetId === e.keysetId).map((d) => d.lane))];
    return i({ wallet: e, seed: a, used: l });
  }
  const G = async (t) => (await w(t)).keyChain.getKeysets().filter((e) => e.unit === "sat").map((e) => e.id);
  async function Q(t) {
    if (!o.noteLists) return;
    const { of: e } = s, n = [];
    for (const i of t) {
      const l = await G(i).catch(() => null);
      if (!l) continue;
      const d = s.lists?.find((m) => m.mint === i);
      (!d || l.some((m) => !d.ids.includes(m))) && n.push({ mint: i, ids: l });
    }
    if (n.length === 0) return;
    const a = await o.noteLists(n);
    a.of === e && s.of === e && (s = { ...s, ...a.lists ? { lists: a.lists } : {} });
  }
  const W = async (t = []) => (await import("./bitlogin-shared-r4iUVL75.js").then((e) => e.eJ)).whoseKeysets({
    lists: s.mints.map((e) => ({ mint: e, ids: [...s.lists ?? [], ...t].filter((n) => n.mint === e).flatMap((n) => n.ids) })),
    trials: s.trials ?? [],
    counted: (s.counters ?? []).map((e) => e.keysetId)
  }), dt = (t) => {
    const e = U(t);
    if (e > 0) throw new g("bad-input", `${new URL(t).host} still holds ${e.toLocaleString("en-US")} ${e === 1 ? "sat" : "sats"} of yours. Pay an invoice with them first, then remove it.`);
  }, it = (t) => (s.lists?.find((e) => e.mint === t)?.ids.length ?? Dt) >= Dt;
  async function rt(t) {
    const e = { silent: [], now: [] };
    if (!o.noteLists) return e;
    for (const n of s.mints.filter((a) => a !== t && it(a))) await G(n).then((a) => e.now.push({ mint: n, ids: a }), () => e.silent.push(n));
    return await Q(e.now.map((n) => n.mint)).catch(() => {
    }), e;
  }
  const Z = h.now ?? (() => Date.now() / 1e3), wt = (t) => `bitlogin:ecash-begun:${t}`, lt = () => typeof navigator > "u" ? null : navigator.locks ?? null, J = /* @__PURE__ */ new Set(), x = (t) => t ? { of: t } : {};
  async function tt(t, e, n, a = {}) {
    const i = x(a.of ?? s.of);
    if (e.length === 0 || !o.begun) return n(i, async () => !0, !1);
    const { OutputData: l } = await et(), d = crypto.randomUUID(), m = async () => {
      J.add(d);
      try {
        const S = await o.begun({ ...i, add: { id: d, mint: t, at: Z(), outputs: e.map((y) => l.serialize(y)), ...a.quote ? { quote: a.quote } : {}, ...a.sent ? { sent: a.sent } : {} } }).then(
          () => !0,
          () => !1
        );
        if (!S && !await a.evenSo?.().catch(() => !1)) throw new g("mint", a.unwritten ?? "This payment couldn't be written down first, so nothing was paid.");
        const f = await n(i, async () => !S || At(Nt(d, i)), S);
        return S && await At(o.begun({ ...i, done: [d] }).then(() => !0, () => !1)), f;
      } finally {
        J.delete(d);
      }
    }, r = lt();
    return r ? r.request(wt(d), m) : m();
  }
  const At = (t) => {
    let e;
    return Promise.race([t, new Promise((n) => e = setTimeout(() => n(!1), Pe))]).finally(() => clearTimeout(e));
  }, Nt = (t, e) => o.begun({ ...e, told: [t] }).then(
    () => !0,
    () => !1
  );
  let qt = 0, kt = null;
  const St = () => kt ??= Vt().catch(() => {
  }).finally(() => kt = null);
  async function Vt() {
    const e = (await o.begun?.({}) ?? []).filter((n) => !J.has(n.id));
    await Promise.all([...new Set(e.map((n) => n.mint))].map((n) => Zt(n, e.filter((a) => a.mint === n)).catch(() => {
    })));
  }
  const Xt = async (t) => {
    const e = lt();
    return e ? new Promise((n) => {
      e.request(wt(t.id), { ifAvailable: !0 }, (a) => a ? new Promise((i) => n(() => i())) : n(null)).catch(() => n(null));
    }) : Z() - t.at >= Te ? () => {
    } : null;
  };
  async function Zt(t, e) {
    const n = [];
    let a = !1, i;
    try {
      const l = [];
      for (const f of e) {
        const y = await Xt(f);
        y && (n.push(y), l.push(f));
      }
      if (l.length === 0) return;
      const d = new Set((await o.begun({})).map((f) => f.id)), m = l.filter((f) => d.has(f.id)), r = x(e[0].of);
      if (m.length === 0) return;
      const S = await Promise.race([te(t, m).catch(() => null), new Promise((f) => i = setTimeout(() => (a = !0, f(null)), h.mendWaitMs ?? Kt))]);
      if (a || !S) {
        const f = m.filter((y) => y.asked !== void 0 && Z() - y.asked >= pt).map((y) => y.id);
        await o.begun({ ...r, done: f, looked: m.map(({ id: y }) => ({ id: y, empty: !1 })) });
        return;
      }
      if (S.proofs.length) {
        const f = await o.load(), y = new Set(f.tokens.filter((p) => p.mint === t).flatMap((p) => p.proofs.map((b) => b.secret))), v = S.proofs.filter((p) => !y.has(p.secret));
        v.length && (s = await o.roll({ ...r, destroy: [], keep: [{ mint: t, proofs: v }] }));
      }
      for (const { id: f, sats: y } of S.went)
        y <= 0 || m.find((v) => v.id === f)?.told || !await Nt(f, r) || (qt += y, await o.roll({ ...r, destroy: [], keep: [], history: { direction: "out", amount: y } }).then(
          (v) => void (s = v),
          () => {
          }
        ));
      await o.begun({ ...r, done: S.done, looked: S.looked });
    } finally {
      clearTimeout(i);
      for (const l of n) l();
    }
  }
  async function te(t, e) {
    const { CheckStateEnum: n, MeltQuoteState: a, OutputData: i } = await et(), l = await w(t), d = { proofs: [], done: [], looked: [], went: [] }, m = (c) => c.asked !== void 0 && Z() - c.asked >= pt, r = /* @__PURE__ */ new Map(), S = e.filter((c) => c.quote);
    for (let c = 0; c < S.length; c += $t)
      await Promise.all(
        S.slice(c, c + $t).map(async (_) => {
          const E = await l.checkMeltQuoteBolt11(_.quote).catch(() => null);
          r.set(_.id, E && { state: E.state, ranOut: E.expiry > 0 && Z() > E.expiry + 60 });
        })
      );
    const f = (c) => r.get(c.id)?.state === a.UNPAID && r.get(c.id).ranOut;
    d.done.push(...e.filter(f).map((c) => c.id));
    const y = e.filter((c) => !f(c));
    if (y.length === 0) return d;
    const v = await l.mint.getInfo(), p = !!v.nuts?.["9"] && v.nuts[9].supported !== !1 && v.nuts[9].disabled !== !0, b = /* @__PURE__ */ new Map();
    for (const c of y)
      try {
        b.set(c.id, c.outputs.map((_) => i.deserialize(_)));
      } catch {
      }
    const L = /* @__PURE__ */ new Map();
    if (p) {
      const c = [...b.values()].flat().map((_) => _.blindedMessage);
      for (let _ = 0; _ < c.length; _ += mt) {
        const E = await l.mint.restore({ outputs: c.slice(_, _ + mt) });
        E.outputs.forEach((R, u) => L.set(R.B_, E.signatures[u]));
      }
    }
    for (const c of y) {
      const _ = b.get(c.id);
      if (!p || !_) {
        m(c) ? d.done.push(c.id) : d.looked.push({ id: c.id, empty: !1 });
        continue;
      }
      const E = _.flatMap((k) => {
        const A = L.get(k.blindedMessage.B_);
        return A && Y([{ id: A.id, amount: A.amount, secret: "", C: "" }])[0].amount > 0 ? [{ output: k, signature: A }] : [];
      });
      if (E.length > 0) {
        try {
          await l.ensureOperableKeysets([...new Set(E.map(({ signature: j }) => j.id))]);
          const k = E.map(({ output: j, signature: at }) => j.toProof(at, l.getKeyset(at.id))), A = await l.checkProofsStates(k);
          if (A.length === k.length && !A.some((j) => j.state === n.PENDING)) {
            d.proofs.push(...Y(k.filter((at, st) => A[st].state === n.UNSPENT))), d.done.push(c.id);
            const j = Y(k);
            c.quote && c.sent && d.went.push({ id: c.id, sats: c.sent - B(j) });
            continue;
          }
        } catch {
        }
        d.looked.push({ id: c.id, empty: !1 });
        continue;
      }
      const R = Z() - c.at, u = r.get(c.id);
      (c.quote ? u?.state === a.PAID : R >= Me) ? (d.done.push(c.id), c.quote && c.sent && d.went.push({ id: c.id, sats: c.sent })) : c.quote && !u && m(c) ? d.done.push(c.id) : d.looked.push({ id: c.id, empty: !!c.quote && u?.state === a.UNPAID && R >= _e });
    }
    return d;
  }
  const ft = /* @__PURE__ */ new Set();
  async function bt(t, e, n) {
    const a = x(s.of), i = async () => {
      if (ft.has(t.quote)) return "busy";
      ft.add(t.quote);
      try {
        const d = await ee(t, e, n);
        return (d === "added" || d === "taken") && await o.funding?.({ ...a, done: [t.quote] }).catch(() => {
        }), d;
      } finally {
        ft.delete(t.quote);
      }
    }, l = lt();
    return l ? l.request(`bitlogin:ecash-funding:${t.quote}`, { ifAvailable: !0 }, (d) => d ? i() : "busy") : i();
  }
  async function ee(t, e, n) {
    const a = x(s.of);
    let i;
    try {
      const { MintQuoteState: l } = await et(), d = await w(t.mint), m = await d.checkMintQuoteBolt11(t.quote);
      if (m.state === l.ISSUED) {
        const p = (await o.funding?.({}) ?? []).find((c) => c.quote === t.quote);
        await St();
        const b = await o.load();
        if (a.of && b.of && b.of !== a.of) throw new g("signed-out", vt);
        s = b;
        const L = K();
        if (p && L) {
          const c = new Set(s.tokens.flatMap((u) => u.proofs.map((k) => k.secret))), _ = await W(), { lastFromSeed: E } = await Promise.resolve().then(() => Ut), R = Y(await E({ wallet: d, seed: L, amount: t.amount, held: (u) => c.has(u), own: (u) => _(t.mint, u) === "own" }));
          if (R.length)
            return s = await o.roll({ ...x(p.of), destroy: [], keep: [{ mint: t.mint, proofs: R }], history: { direction: "in", amount: B(R) } }), "added";
        }
        return "taken";
      }
      if (m.state !== l.PAID) return "unpaid";
      const r = o.canKeep ? await o.canKeep(a.of) : !0;
      if (r === "other") throw new g("signed-out", vt);
      if (!r) throw new g("signed-out", "This browser's BitLogin data was cleared, so you're signed out here. Your invoice is paid and its sats are waiting at the mint: sign in again and open your wallet to add them.");
      i = await n?.();
      const S = r === "cleared" ? null : await z(t.mint, d, a.of);
      let f = null;
      if (S)
        try {
          f = await S.add(t.amount, m);
        } catch (p) {
          const b = p?.code;
          if (b === "pin-mismatch" && $.add(t.mint), b !== "no-lane" && b !== "no-seed-here" && b !== "pin-mismatch" && b !== "part-taken" && b !== "parts-unread") throw p;
        }
      const y = async (p, b, L) => {
        const c = Y(p), _ = () => {
          s = { ...s, tokens: [...s.tokens, { event: "local:sealed", mint: t.mint, proofs: c }], unsaved: !0 }, e?.();
        };
        return s = await o.roll({ ...b, destroy: [], keep: [{ mint: t.mint, proofs: c }], history: { direction: "in", amount: B(c) } }, _).catch((E) => {
          throw L ? new g("mint", "Your mint gave these sats, but they couldn't be written into your wallet just now. Open your wallet again in a minute to add them.") : E;
        }), "added";
      };
      if (f) return await y(f, a, !0);
      const v = await d.prepareMint("bolt11", t.amount, m);
      return await tt(t.mint, v.outputData, async (p, b, L) => y(await d.completeMint(v), p, L), {
        ...a,
        unwritten: "Your sats are paid for and waiting at the mint. They couldn't be written down here first, so they weren't taken yet. Open your wallet again in a minute to add them.",
        evenSo: async () => await o.canKeep?.(a.of) === "cleared"
      });
    } catch (l) {
      throw l?.code === "other-account" ? new g("signed-out", vt) : l?.code === "no-dleq" ? new g("mint", l.message) : D(l);
    } finally {
      i?.();
    }
  }
  let Tt = 0, Mt = null;
  const Ot = () => Mt ??= ne().catch(() => {
  }).finally(() => Mt = null);
  async function ne() {
    const e = (await o.funding?.({}) ?? []).filter((n) => !ft.has(n.quote));
    await Promise.all([...new Set(e.map((n) => n.mint))].map((n) => oe(e.filter((a) => a.mint === n)).catch(() => {
    })));
  }
  const se = async () => {
    const t = await ce();
    if (!t) throw new g("mint", "Signing out: this invoice is asked about again at the next opening.");
    return t;
  };
  async function oe(t) {
    const e = x(t[0].of), n = Date.now() + (h.mendWaitMs ?? Kt);
    for (const a of t) {
      if (s.of !== a.of) return;
      let i;
      const l = new Promise((r) => i = setTimeout(() => r(null), Math.max(0, n - Date.now()))), d = bt(a, void 0, se).then((r) => (r === "added" && (Tt += a.amount), r)), m = await Promise.race([d.catch(() => null), l]);
      if (clearTimeout(i), m === "unpaid") {
        const r = Z() > (a.expiresAt ?? a.at + pt) + ve;
        await o.funding({ ...e, ...r ? { done: [a.quote] } : { asked: [{ quote: a.quote, answered: !0 }] } });
      } else if (m === null) {
        const r = a.silent !== void 0 && Z() - a.silent >= pt;
        await o.funding({ ...e, ...r ? { done: [a.quote] } : { asked: [{ quote: a.quote, answered: !1 }] } });
      }
    }
  }
  async function ct() {
    const t = s.of, { CheckStateEnum: e } = await et(), n = [...new Set(s.tokens.map((i) => i.mint))];
    for (const i of [...N]) n.includes(i) || N.delete(i);
    const a = await Promise.all(
      n.map(async (i) => {
        const l = F(i);
        try {
          const d = await w(i), m = l.flatMap((f) => f.proofs), r = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set();
          for (let f = 0; f < m.length; f += mt) {
            const y = m.slice(f, f + mt), v = await d.checkProofsStates(y);
            if (v.length !== y.length) throw new Error("the mint answered for other proofs");
            y.forEach((p, b) => v[b]?.state === e.SPENT && r.add(p.secret)), y.forEach((p, b) => v[b]?.state === e.PENDING && S.add(p.secret));
          }
          return C.set(i, S), { mint: i, tokens: l, spent: r };
        } catch {
          return N.add(i), null;
        }
      })
    );
    for (const i of a) {
      if (!i) continue;
      if (i.spent.size === 0) {
        N.delete(i.mint);
        continue;
      }
      const l = i.tokens.filter((r) => r.proofs.some((S) => i.spent.has(S.secret))), d = new Set(s.tokens.map((r) => r.event));
      if (l.some((r) => !d.has(r.event))) {
        N.add(i.mint);
        continue;
      }
      const m = l.flatMap((r) => r.proofs.filter((S) => !i.spent.has(S.secret)));
      try {
        s = await o.roll({ ...x(t), destroy: l.map((r) => r.event), keep: [{ mint: i.mint, proofs: m }] }), N.delete(i.mint);
      } catch {
        N.add(i.mint);
      }
    }
  }
  async function ae(t, e, n) {
    const { MeltQuoteState: a, MintOperationError: i } = await et();
    if (!n || !o.begun || !(t instanceof i) || !(t.code === 11002 || /pending/iu.test(t.message))) return !1;
    const l = async () => {
      if ((await (await w(e.mint)).checkMeltQuoteBolt11(n)).state !== a.UNPAID) return !1;
      const d = (await o.begun(x(s.of))).filter((r) => r.quote && r.quote !== n);
      return !(await Promise.all(d.map(async (r) => (await w(r.mint)).checkMeltQuoteBolt11(r.quote)))).some((r) => r.request.toLowerCase() === e.invoice.toLowerCase());
    };
    return Promise.race([l(), new Promise((d) => setTimeout(() => d(!1), jt))]).catch(() => !1);
  }
  return {
    /**
     * Open the wallet: read it from relays, then (unless `check` is false) put right anything a mint says is spent.
     * The mints can be asked afterwards, with `check()`, so the balance is on screen first.
     */
    async open(t = {}) {
      if (P++, s = await o.load(), !s.offline && t.check !== !1 && await ct(), !s.offline) {
        let e;
        await Promise.race([Promise.all([St(), Ot()]), new Promise((n) => e = setTimeout(n, t.check === !1 ? 0 : Ee))]), clearTimeout(e);
      }
      return s;
    },
    /** What the browser holds, shown at once while `open` reads relays. Nothing is spent or written from it. */
    async peek() {
      if (!o.peek) return null;
      const [t, e] = [s, P], n = await o.peek();
      return s !== t || P !== e ? null : (s = n, s);
    },
    /** Ask every mint whether what this wallet holds is still unspent, and put right what isn't. */
    async check() {
      return s.offline || (await ct(), await St()), s;
    },
    /** Once every mint asked about a payment left half done has answered, or was waited for long enough. */
    mended: async () => void await Promise.all([kt, Mt]),
    state: () => s,
    /** The mints whose balance the last check with them couldn't confirm. Their sats may include some spent elsewhere. */
    unconfirmed: () => [...N],
    balance: (t) => t ? U(t) : B(s.tokens.flatMap((e) => e.proofs)),
    /** Of the balance, the sats a mint holds for a payment whose end isn't known: no other payment can use them. */
    waiting: (t) => (t ? [t] : [...C.keys()]).reduce((e, n) => e + B(X(n)), 0),
    /** What one mint holds that a payment can use now: its balance, without what waits on an earlier payment. */
    free: (t) => B(H(t)),
    /**
     * The most a mint takes for itself when these sums are paid from it one after another: for the split before each,
     * and for what each spends. 0 at a mint that charges nothing for that. `adding`: sats are to be added first, so
     * there will be more proofs than now. Asks the mint for its keys at most, and spends nothing.
     */
    async mintFees(t, e, n = !1) {
      const a = await w(t).catch((m) => {
        throw D(m);
      }), i = (m) => Number(a.getFeesForKeyset(m, a.keysetId)), l = H(t), d = (l.length ? a.getFeesForProofs(l).toNumber() : 0) + (n ? i(Ae) : 0);
      return e.reduce((m, r, S) => m + (S === 0 ? d : i(Ne)) + i(Math.floor(Math.log2(Math.max(1, r))) + 2), 0);
    },
    /** Sats of payments nobody knew the end of, found paid since this wallet was made: they have left it. */
    settled: () => qt,
    balances: () => [.../* @__PURE__ */ new Set([...s.mints, ...s.tokens.map((t) => t.mint)])].map((t) => ({ mint: t, sats: U(t) })),
    /** Add a mint to the wallet, once it has answered as one. Making the wallet, where there is none. */
    async addMint(t) {
      const e = xt(t);
      if (!e) throw new g("bad-input", "That is not a mint's address. It starts with https://.");
      try {
        await w(e);
      } catch (n) {
        throw D(n);
      }
      if (!s.mints.includes(e)) {
        const n = await G(e).catch(() => []);
        for (const a of s.mints)
          if ([...s.lists?.find((l) => l.mint === a)?.ids ?? [], ...it(a) ? await G(a).catch(() => []) : []].some((l) => n.includes(l))) throw new g("same-keys", `This mint uses the same keys as ${new URL(a).host}, which is in your wallet already. BitLogin can't tell them apart, so it wasn't added.`);
      }
      return s = await o.setMints([.../* @__PURE__ */ new Set([...s.mints, e])]), await Q([e]).catch(() => {
      }), s;
    },
    async removeMint(t) {
      dt(t);
      const e = s.mints.filter((n) => n !== t);
      if (e.length === 0) throw new g("bad-input", "A wallet needs one mint.");
      return s = await o.setMints(e), s;
    },
    /** An invoice to pay, to add sats at a mint. Nothing is added until it is paid and `claim` is called. */
    async fund(t, e) {
      if (!s.mints.includes(t)) throw new g("no-wallet", "That mint is not in this wallet.");
      if (!Number.isSafeInteger(e) || e <= 0 || e > 1e6) throw new g("bad-input", "Choose a whole number of sats, up to a million.");
      try {
        const n = await (await w(t)).createMintQuoteBolt11(e), a = typeof n.expiry == "number" && n.expiry > 0 ? n.expiry : void 0, i = { mint: t, amount: e, invoice: n.request, quote: n.quote, ...a ? { expiresAt: a } : {} };
        return await o.funding?.({ ...x(s.of), add: { ...i, at: Z() } }).catch(() => {
          throw new g("mint", "This invoice couldn't be written down in this browser first, so it isn't shown. Nothing was paid. Try again.");
        }), i;
      } catch (n) {
        throw D(n);
      }
    },
    /**
     * Take the sats of a funding invoice, once it is paid. Resolves false while it is not. `added` is called once the
     * mint has issued them and they are sealed in this browser, before relays have them: from then on they are kept.
     * `begins` is called once it is paid, before the mint is asked for them, and what it answers when that is over.
     */
    async claim(t, e, n) {
      return ["added", "taken"].includes(await bt(t, e, n));
    },
    /** `claim`, saying which: "busy" is another tab, or `collect` here, at it now. Only "unpaid" is the mint's own no. */
    claimed(t, e, n) {
      return bt(t, e, n);
    },
    /**
     * Ask about every invoice left open here, as at an opening: for a page that comes back to the front. Resolves when
     * each mint has answered or was waited for long enough.
     */
    collect: () => Ot(),
    /** What has arrived for invoices left open, in sats, since this was last asked. */
    arrived() {
      const t = Tt;
      return Tt = 0, t;
    },
    /** Whether a claim here found the mint's keys aren't the ones pinned for its keyset. */
    keysChanged(t) {
      return $.has(t);
    },
    /**
     * The owner's press (the fourth review's 2): pin the keys this mint gives now for its keyset, in place of the pin.
     * The worker takes them only where they make the keyset's id. Every device takes up the newer pin.
     */
    async repinMint(t) {
      const e = K();
      if (!e) throw new g("no-wallet", "This wallet can't use a seed here.");
      if (!s.mints.includes(t)) throw new g("no-wallet", "That mint is not in this wallet.");
      const { keysetGiven: n } = await Promise.resolve().then(() => Rt);
      try {
        const a = await w(t);
        await e.repin(a.keysetId, n(a.keyChain.getKeyset(a.keysetId)));
      } catch (a) {
        throw D(a);
      }
      $.delete(t);
    },
    /**
     * Whether this wallet can use the seed at all, here: "yes"; "no-seed" where the store has none (nothing is ever
     * added by the seed, and every mint stays relay-kept); "no-locks" where this browser can't keep two tabs apart
     * (rule 3a). Says nothing about any one mint: that is `seededMint`.
     */
    seedHere() {
      return K() ? nt() ? "yes" : "no-locks" : "no-seed";
    },
    /**
     * Restore from the mints, at the person's press (rule 3): each of the wallet's mints is asked, in every keyset it
     * lists, every lane and the trial counters, for what it signed for this seed and still owes. Each lane is followed at
     * least as far as the wallet record says it went. What comes back that this wallet doesn't hold is kept with it,
     * and this browser's lane moves forward past what was found in it, by the worker, under its lock. Nothing is spent.
     * A mint that can't be reached, or can't restore, is named and left as it is.
     */
    async restore(t = {}) {
      const e = K();
      if (!e) throw new g("no-wallet", "This wallet can't use a seed here.");
      const n = x(s.of), { restoreFromMint: a } = await Promise.resolve().then(() => Ut), { isPartTaken: i, PARTS_UNREAD: l, RESTORE_UNREAD: d, RESTORE_WAITS: m } = await import("./bitlogin-shared-r4iUVL75.js").then((u) => u.eJ), r = [];
      s = await o.load();
      const S = s.mints, f = () => {
        if (s.mints.some((u) => !S.includes(u))) throw new g("mint", "A mint was just added to this wallet on another device, so no mint was asked yet. Press Restore again.");
      };
      await Q(s.mints).catch(() => {
      });
      const y = /* @__PURE__ */ new Map(), p = (await Promise.all(s.mints.map(async (u) => ({ mint: u, ids: await G(u).catch((k) => (y.set(u, k?.message || "no answer"), [])) })))).filter((u) => !y.has(u.mint));
      if (p.some((u) => u.ids.length)) {
        const u = await o.load();
        if (u.offline) throw new g("mint", m);
        s = u, f();
      }
      const b = await W(p), L = t.without ? [] : [...y.keys()].filter((u) => s.mints.includes(u) && it(u)), c = (u, k) => (s.trials ?? []).some((A) => A.mint === u && A.keysetId === k), _ = (u, k) => L.length > 0 && b(u, k) === "own" && !c(u, k), E = p.flatMap(({ mint: u, ids: k }) => k.filter((A) => b(u, A) === "own" && !_(u, A)));
      if (p.some((u) => u.ids.length)) {
        try {
          for (const u of E.filter((k) => /^0[01][0-9a-f]+$/u.test(k))) await e.blinded(u, 1, 1).catch((k) => i(k) ? [] : Promise.reject(k));
        } catch (u) {
          throw u?.code === l ? new g("mint", d) : u;
        }
        s = await o.load(), f();
      }
      const R = p.some(({ mint: u, ids: k }) => k.some((A) => _(u, A)));
      for (const u of S.filter((k) => s.mints.includes(k))) {
        if (y.has(u)) {
          r.push({ mint: u, sats: 0, trouble: y.get(u) });
          continue;
        }
        try {
          const k = await w(u), A = /* @__PURE__ */ new Map();
          for (const T of s.counters ?? []) {
            const V = A.get(T.keysetId) ?? {};
            V[T.lane] = Math.max(V[T.lane] ?? 0, T.next - 1), A.set(T.keysetId, V);
          }
          for (const T of k.keyChain.getKeysets()) {
            const V = await e.lane(T.id).catch(() => null);
            if (!V) continue;
            const ot = A.get(T.id) ?? {};
            ot[V.lane] = Math.max(ot[V.lane] ?? 0, V.next - 1), A.set(T.id, ot);
          }
          const j = p.find((T) => T.mint === u)?.ids ?? [], at = new Set(j.filter((T) => b(u, T) === "own" && !_(u, T))), st = await a({ wallet: k, seed: e, only: at, highest: (T) => A.get(T) ?? {} }), Lt = new Set(s.tokens.flatMap((T) => T.proofs.map((V) => V.secret))), ht = Y(st.proofs).filter((T) => !Lt.has(T.secret)), ie = new Set(q(u).map((T) => T.secret)), re = st.proofs.some((T) => Lt.has(T.secret) && !ie.has(T.secret)), Bt = st.left.filter((T) => j.includes(T) && !_(u, T));
          ht.length && (s = await o.roll({ ...n, destroy: [], keep: [{ mint: u, proofs: ht }], history: { direction: "in", amount: B(ht) } }));
          for (const [T, V] of Object.entries(st.next)) {
            const ot = await e.lane(T).catch(() => null), _t = ot ? V[ot.lane] : void 0;
            ot && _t !== void 0 && _t > ot.next && await e.forward(T, _t);
          }
          r.push({ mint: u, sats: B(ht), ...st.skipped ? { skipped: st.skipped } : {}, ...Bt.length || re ? { shares: Bt.some((T) => b(u, T) === "neither") ? "neither" : "other" } : {} });
        } catch (k) {
          r.push({ mint: u, sats: 0, trouble: k?.message || "no answer" });
        }
      }
      return { found: r.reduce((u, k) => u + k.sats, 0), mints: r, ...R ? { waitsFor: L } : {} };
    },
    /** Write down what this wallet's mints list, once they answer: behind the balance, and only where it is new. */
    noteMints: () => Q(s.mints),
    /**
     * Whether a mint says it restores what it signed and proves it (NUT-09, NUT-12; NUT-13 is the wallet's own): only such a mint can be
     * tried, or restored from. Asks the mint's info, nothing else.
     */
    async mintCanSeed(t) {
      try {
        const e = await (await w(t)).mint.getInfo();
        return [9, 12].every((n) => !!e.nuts?.[String(n)] && e.nuts[String(n)].supported !== !1 && e.nuts[String(n)].disabled !== !0);
      } catch {
        return !1;
      }
    },
    /** Whether the seed is kept from a mint's current keyset (`whoseKeysets`): named before sats are added. */
    async seedSharedAt(t) {
      const e = K();
      if (!e) return !1;
      try {
        const { keysetId: n } = await w(t);
        return await e.shared(n) || (await W())(t, n) !== "own";
      } catch {
        return !1;
      }
    },
    /** Whether a mint's current keyset is one the seed is used for (rule 4), as the screen names it. */
    async seededMint(t) {
      const e = K();
      if (!e) return !1;
      try {
        const { keysetId: n } = await w(t);
        return I(t, n) && !await e.shared(n) && (await W())(t, n) === "own";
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
      const e = K();
      if (!e || !o.keepTrial) return { outcome: "not-tried", why: "This wallet can't use a seed here.", cost: 0 };
      if (!s.mints.includes(t)) throw new g("no-wallet", "That mint is not in this wallet.");
      if (U(t) < 1) throw new g("not-enough", "The trial needs 1 sat at this mint. Add some first.");
      const { of: n } = s, a = await o.load();
      if (a.of !== n) throw new g("signed-out", "Another account is signed in now.");
      if (s = a, !s.mints.includes(t)) throw new g("no-wallet", "That mint is not in this wallet.");
      const { tryMint: i } = await import("./bitlogin-shared-B0QzmPuV.js");
      let l;
      try {
        l = await w(t);
        const f = await l.mint.getInfo();
        if ([9, 12].some((p) => !f.nuts?.[String(p)] || f.nuts[String(p)].supported === !1 || f.nuts[String(p)].disabled === !0)) return { outcome: "not-tried", why: "This mint doesn't say it can restore what it signed and prove it, so it can't be restored from.", cost: 0 };
        const v = await rt(t);
        if (v.silent.length) return { outcome: "not-tried", why: `${new URL(v.silent[0]).host} isn't answering, so BitLogin can't check this mint against it. Try again once it answers.`, cost: 0 };
        if (await e.shared(l.keysetId) || (await W([...v.now, { mint: t, ids: [l.keysetId] }]))(t, l.keysetId) !== "own") return { outcome: "not-tried", why: (await import("./bitlogin-shared-r4iUVL75.js").then((p) => p.eJ)).SHARES_PART, cost: 0 };
        if (Number(l.getFeesForKeyset(1, l.keysetId)) > 0) return { outcome: "not-tried", why: "This mint charges for each swap, so it can't be tried for one sat.", cost: 0 };
        if (!H(t).some((p) => p.amount === 1)) {
          const p = F(t), b = X(t), L = await l.prepareSwapToSend(1, H(t), { includeFees: !0 });
          await tt(
            t,
            [...L.keepOutputs ?? [], ...L.sendOutputs ?? []],
            async (c) => {
              const _ = await l.completeSwap(L);
              s = await o.roll({ ...c, destroy: p.map((E) => E.event), keep: [{ mint: t, proofs: [...Y(_.keep), ...Y(_.send), ...b] }] });
            },
            { of: n, unwritten: "This test couldn't be written down first, so nothing was spent." }
          );
        }
      } catch (f) {
        throw D(f);
      }
      const d = H(t).find((f) => f.amount === 1);
      let m = null, r;
      try {
        r = await i({
          wallet: l,
          seed: e,
          proof: d,
          // The proof the first swap made, kept in place of the one it took before the second swap is asked: where
          // the second fails for any reason, the sat is still held (the review's finding 4).
          keep: async (f) => {
            m = Y([f])[0];
            const y = F(t), v = q(t).filter((p) => p.secret !== d.secret);
            s = await o.roll({ ...x(n), destroy: y.map((p) => p.event), keep: [{ mint: t, proofs: [...v, m] }] });
          }
        });
      } catch (f) {
        if (f?.code === "part-taken") return { outcome: "not-tried", why: (await import("./bitlogin-shared-r4iUVL75.js").then((c) => c.eJ)).SHARES_PART, cost: 0 };
        if (await ct(), f instanceof g) throw f;
        const y = m ?? d, { CheckStateEnum: v } = await et(), [p] = await l.checkProofsStates([y]).catch(() => []), b = String(f?.message || "no answer").slice(0, 160), L = p?.state === v.UNSPENT ? "Your sat is still in your wallet." : p?.state !== v.SPENT ? "It hasn't said what became of the sat it was tested with." : m ? "The sat it was tested with was spent." : "Its answer about the sat was lost: restoring from your mints can find it.";
        throw new g("mint", It(f) ? `The mint didn't answer. ${L}` : `The test didn't finish: the mint said "${b}". ${L}`);
      }
      if (r.outcome === "not-tried") return { outcome: "not-tried", why: r.why, cost: 0 };
      const S = m;
      if (r.outcome === "failed" && S && r.cost > 0) {
        const f = q(t).filter((y) => y.secret !== S.secret);
        s = await o.roll({ ...x(n), destroy: F(t).map((y) => y.event), keep: [{ mint: t, proofs: f }], ...r.cost ? { history: { direction: "out", amount: r.cost } } : {} });
      }
      return s = await o.keepTrial({ mint: t, keysetId: r.keysetId, outcome: r.outcome }), { outcome: r.outcome, cost: r.cost, ...r.outcome === "failed" && r.why ? { why: r.why } : {} };
    },
    /** Take in a Cashu token someone gave: it is swapped at its mint for proofs only this wallet knows. */
    async receive(t) {
      const { getTokenMetadata: e } = await et();
      let n;
      try {
        n = e(t.trim());
      } catch {
        throw new g("bad-input", "That is not a Cashu token.");
      }
      const a = xt(n.mint);
      if (!a || n.unit !== "sat") throw new g("bad-input", "That token is not in sats, or names no usable mint.");
      if (!s.mints.includes(a)) throw new g("no-wallet", `That token is from ${a}, which is not one of your mints. Add the mint first if you trust it.`);
      try {
        const i = await w(a), l = await i.prepareSwapToReceive(t.trim());
        return await tt(
          a,
          [...l.keepOutputs ?? [], ...l.sendOutputs ?? []],
          async (d) => {
            const m = Y((await i.completeSwap(l)).keep);
            return s = await o.roll({ ...d, destroy: [], keep: [{ mint: a, proofs: m }], history: { direction: "in", amount: B(m) } }), { mint: a, sats: B(m) };
          },
          { unwritten: "This token couldn't be written down first, so nothing was taken from it. Try again." }
        );
      } catch (i) {
        throw i instanceof g ? i : D(i);
      }
    },
    /** What paying an invoice would cost, from the mint that can best afford it. Spends nothing. */
    async quote(t, e) {
      const n = me(t);
      if (!n) throw new g("bad-input", "That is not a Lightning invoice.");
      const a = e ?? [...s.mints].sort((i, l) => B(H(l)) - B(H(i)) || U(l) - U(i))[0];
      if (!a) throw new g("no-wallet", "There is no ecash wallet for this account yet.");
      try {
        const i = await (await w(a)).createMeltQuoteBolt11(n);
        return { mint: a, invoice: n, amount: i.amount.toNumber(), feeReserve: i.fee_reserve.toNumber(), quote: i };
      } catch (i) {
        throw D(i);
      }
    },
    /**
     * What became of a payment, asked of the mint by its own id for it: this wallet needs to hold nothing there. It is
     * `unknown` where the mint can't be reached, or doesn't say in time: never "not paid".
     */
    async ended(t, e) {
      const { MeltQuoteState: n } = await et(), a = await Promise.race([w(t).then((i) => i.checkMeltQuoteBolt11(e)), new Promise((i) => setTimeout(() => i(null), jt))]).catch(() => null);
      return a?.state === n.PAID ? { state: "paid", proof: a.payment_preimage ?? "" } : a?.state === n.PENDING ? { state: "pending" } : { state: a?.state === n.UNPAID ? "unpaid" : "unknown" };
    },
    /**
     * Pay it. The proofs to spend are chosen (and split at the mint if need be), what was not chosen is kept at
     * once, and then the mint is asked to pay. What the mint did not use for routing comes back as change.
     */
    async pay(t) {
      const { mint: e } = t, n = t.amount + t.feeReserve;
      if (U(e) < n) throw new g("not-enough", `This needs up to ${n} sats, and the wallet holds ${U(e)} at that mint.`);
      if (B(H(e)) < n && await ct(), B(H(e)) < n) throw new g("not-enough", Jt(n, U(e), B(X(e))));
      const a = F(e), i = H(e), l = X(e), { of: d } = s, m = B(i);
      let r, S = 0;
      try {
        const c = await w(e), _ = Ie(c, n, i), E = async (R) => {
          const u = Y(R.send);
          return S = m - B(Y(R.keep)) - B(u), s = await o.roll({ ...x(d), destroy: a.map((k) => k.event), keep: [{ mint: e, proofs: [...Y(R.keep), ...u, ...l] }] }), u;
        };
        if (_) r = await E(_);
        else {
          const R = await c.prepareSwapToSend(n, i, { includeFees: !0 });
          r = await tt(e, [...R.keepOutputs ?? [], ...R.sendOutputs ?? []], async () => E(await c.completeSwap(R)), { of: d });
        }
      } catch (c) {
        throw c instanceof g ? c : /insufficient|not enough|balance/iu.test(c?.message ?? "") ? new g("not-enough", "The wallet does not hold enough at that mint to cover this and the mint's fees.") : D(c);
      }
      const f = F(e), y = new Set(r.map((c) => c.secret)), v = q(e).filter((c) => !y.has(c.secret)), p = await w(e).catch((c) => {
        throw D(c);
      }), b = await p.prepareMelt("bolt11", t.quote, r).catch((c) => {
        throw D(c);
      }), L = String(t.quote?.quote ?? "");
      return tt(e, b.outputData, async (c, _) => {
        let E;
        try {
          E = await p.completeMelt(b);
        } catch (j) {
          throw await ct().catch(() => {
          }), await ae(j, t, L) ? new g("refused", `The mint didn't take this payment, so nothing was paid. Some of your sats there are waiting on an earlier payment. ${r.some((at) => O(e, at)) ? "Try again: the wallet leaves those out now." : "Try again in a few minutes."}`) : D(j);
        }
        const { MeltQuoteState: R } = await et();
        if (E.quote.state !== R.PAID)
          throw await ct().catch(() => {
          }), new g("not-paid", "The mint has not paid it yet. If it does, the sats are spent; if not, they stay yours. Open the wallet again in a minute to see.");
        const u = Y(E.change), k = S + B(r) - B(u), A = await _() ? { history: { direction: "out", amount: k } } : {};
        return s = await o.roll({ ...x(d), destroy: f.map((j) => j.event), keep: [{ mint: e, proofs: [...v, ...u] }], ...A }).catch((j) => {
          throw j instanceof g ? j : new g("unsaved", "It was paid, but your wallet couldn't be saved just now. Open the wallet again in a minute.");
        }), { paid: t.amount, fee: k - t.amount, preimage: E.quote.payment_preimage ?? null };
      }, { quote: L, sent: S + B(r), of: d });
    }
  };
}
const Ce = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EcashError: g,
  createEcashWallet: qe,
  shortWords: Jt
}, Symbol.toStringTag, { value: "Module" }));
export {
  g as E,
  Wt as a,
  qe as c,
  ut as k,
  Jt as s,
  Ce as w
};
