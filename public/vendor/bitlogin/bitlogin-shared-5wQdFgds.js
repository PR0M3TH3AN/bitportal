import { p as re } from "./bitlogin-shared-Be1PCoJj.js";
import { Amount as vt, CheckStateEnum as jt } from "./bitlogin-shared-CVUo5bXN.js";
import { ev as ce, ch as Et, ew as le, ex as ue, ey as de, cn as we, co as Dt, cp as fe, ez as L, l as he, o as Bt, eA as xt, N as me } from "./bitlogin-shared-B1eUgpPU.js";
const ut = (o) => ({
  keys: Object.fromEntries(Object.entries(o.keys).map(([h, s]) => [String(h), s])),
  unit: o.unit,
  ...o.fee ? { input_fee_ppk: o.fee } : {},
  ...o.expiry ? { final_expiry: o.expiry } : {}
}), Qt = (o, h) => o.map((s, P) => {
  const M = h[P], w = M.dleq && typeof M.dleq.e == "string" && typeof M.dleq.s == "string" ? { e: M.dleq.e, s: M.dleq.s } : void 0;
  return { counter: s.counter, amount: Number(M.amount), C_: M.C_, ...w ? { dleq: w } : {} };
}), pe = (o) => {
  const h = [];
  for (let s = 1; o > 0; s *= 2, o = Math.floor(o / 2)) o % 2 && h.push(s);
  return h;
};
async function yt(o, h) {
  const { outputs: s } = await o.mint.restore({ outputs: h.map((w) => ({ amount: vt.from(1), id: w.id, B_: w.B_ })) }), P = new Set(s.map((w) => w.B_)), M = h.filter((w) => P.has(w.B_)).map((w) => w.counter);
  return M.length ? Math.max(...M) : null;
}
function ye(o) {
  const h = () => o.wallet.keysetId;
  async function s(P) {
    const M = await o.seed.lane(P);
    if (M) return M;
    const w = new Set(o.used ?? []), N = await ce(async (C) => w.has(C) || await yt(o.wallet, await o.seed.blinded(P, Et(C), le)) !== null, o.random);
    return N === null ? null : o.seed.draw(P, N);
  }
  return {
    lane: () => s(h()),
    /** Claim a paid funding quote's sats as seeded proofs. */
    async add(P, M) {
      const w = h(), N = pe(P);
      if (!await s(w)) throw Object.assign(new Error("Every lane of this mint is in use: the wallet stays unseeded here."), { code: "no-lane" });
      for (let C = 0; C < 6; C++) {
        const q = await o.seed.reserve(w, N, ut(o.wallet.keyChain.getKeyset(w)));
        if (o.checkFirst !== !1) {
          const D = await yt(o.wallet, q.outputs);
          if (D !== null) {
            await o.seed.forward(w, D + 1);
            continue;
          }
        }
        let R;
        try {
          ({ signatures: R } = await o.wallet.mint.mintBolt11({ quote: typeof M == "string" ? M : M.quote, outputs: q.outputs.map((D) => ({ amount: D.amount, id: D.id, B_: D.B_ })) }));
        } catch (D) {
          if (await yt(o.wallet, q.outputs).catch(() => null) === null) throw D;
          await o.seed.forward(w, Math.max(...q.outputs.map((X) => X.counter)) + 1);
          continue;
        }
        try {
          return await o.seed.unblind(w, ut(o.wallet.keyChain.getKeyset(w)), Qt(q.outputs, R));
        } catch (D) {
          throw D?.code === "no-dleq" ? Object.assign(new Error("The mint signed these sats but didn't prove it, so BitLogin hasn't finished them. They are at the mint: restoring from your key finds them once it proves them."), { code: "no-dleq" }) : D;
        }
      }
      throw new Error("The mint kept refusing these counters: nothing was spent, and the invoice can be claimed again.");
    }
  };
}
const Ct = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  NO_SEED_HERE: me,
  createSeededMint: ye,
  keysetGiven: ut,
  signedAmong: yt,
  signedFor: Qt
}, Symbol.toStringTag, { value: "Module" })), gt = 100, Wt = 300, Ht = 100, Gt = "This mint doesn't prove what it signs, so restoring from it from your key isn't offered. Its sats are kept on relays.", Rt = 500;
async function ge(o) {
  const { wallet: h } = o;
  if ((await h.mint.getInfo()).nuts?.["12"]?.supported !== !0) throw Object.assign(new Error(Gt), { code: "no-dleq" });
  const P = h.keyChain.getKeysets().filter((O) => O.unit === "sat" && O.hasHexId), M = [], w = {};
  let N = 0, C = 0;
  const q = [];
  for (const O of P) {
    if (!((!o.only || o.only.has(O.id)) && await o.seed.blinded(O.id, 1, 1).then(() => !0, (I) => ue(I) ? !1 : Promise.reject(I)))) {
      q.push(O.id);
      continue;
    }
    const H = await h.keyChain.ensureKeysetKeys(O.id), x = H.id, U = [], nt = async (I, Y, G) => {
      let Q = I, W = null;
      for (; ; ) {
        const dt = Math.min(G(W), Y + 1);
        if (Q >= dt) break;
        const it = Math.min(Ht, dt - Q), rt = await o.seed.blinded(x, Q, it);
        if (N += rt.length, rt.length) {
          const { outputs: Z, signatures: wt } = await h.mint.restore({ outputs: rt.map((J) => ({ amount: vt.from(1), id: J.id, B_: J.B_ })) }), lt = new Map(Z.map((J, B) => [J.B_, wt[B]]));
          for (const J of rt) {
            const B = lt.get(J.B_);
            if (!B) continue;
            const tt = B.dleq;
            if (typeof tt?.e != "string" || typeof tt?.s != "string") {
              C++, W = Math.max(W ?? 0, J.counter);
              continue;
            }
            U.push({ counter: J.counter, amount: Number(B.amount), C_: B.C_, dleq: { e: tt.e, s: tt.s } }), W = Math.max(W ?? 0, J.counter);
          }
        }
        Q += it;
      }
      return W;
    }, $ = o.highest?.(x) ?? {};
    for (let I = 0; I < de; I++) {
      const Y = Et(I), G = $[I] ?? 0, Q = await nt(Y, we(I), (W) => Math.max(W === null ? Y + gt : W + 1 + Wt, G + 1));
      Q !== null && ((w[x] ??= {})[I] = Q + 1);
    }
    if (await nt(Dt, fe, (I) => I === null ? Dt + gt : I + 1 + gt), U.length) {
      const I = ut(H);
      for (let Y = 0; Y < U.length; Y += Rt) M.push(...await o.seed.unblind(x, I, U.slice(Y, Y + Rt)));
    }
  }
  const R = () => h.checkProofsStates(M), D = M.length ? await R().catch((O) => Pt(O) ? R() : Promise.reject(O)) : [];
  return { proofs: M.filter((O, X) => D[X]?.state !== jt.SPENT), next: w, asked: N, keysets: P.map((O) => O.id).filter((O) => !q.includes(O)), skipped: C, left: q };
}
function Pt(o) {
  const h = o;
  return !h || typeof h != "object" || typeof h.status == "number" ? !1 : h.name === "NetworkError" || h.name === "TypeError" || h.cause instanceof Error && h.cause.name === "TypeError";
}
const zt = 300;
async function ke(o) {
  const { wallet: h, seed: s } = o, P = [];
  for (const M of h.keyChain.getKeysets().filter((w) => w.unit === "sat" && w.hasHexId)) {
    if (o.own && !o.own(M.id)) continue;
    const w = await s.lane(M.id);
    if (!w) continue;
    const N = await h.keyChain.ensureKeysetKeys(M.id), C = Math.max(Et(w.lane), w.next - zt);
    for (let q = w.next; q > C; ) {
      const R = Math.max(C, q - Ht), D = await s.blinded(N.id, R, q - R);
      if (q = R, D.length === 0) continue;
      const { outputs: O, signatures: X } = await h.mint.restore({ outputs: D.map(($) => ({ amount: vt.from(1), id: $.id, B_: $.B_ })) }), H = new Map(D.map(($) => [$.B_, $.counter])), x = O.flatMap(($, I) => {
        const [Y, G] = [H.get($.B_), X[I]], Q = G?.dleq;
        return Y === void 0 || !G || typeof Q?.e != "string" || typeof Q.s != "string" ? [] : [{ counter: Y, amount: Number(G.amount), C_: G.C_, dleq: { e: Q.e, s: Q.s } }];
      });
      if (x.length === 0) continue;
      const U = (await s.unblind(N.id, ut(N), x)).filter(($) => !o.held($.secret));
      if (U.length === 0) continue;
      const nt = await h.checkProofsStates(U);
      if (nt.length !== U.length) throw new Error("the mint answered for other proofs");
      if (P.push(...U.filter(($, I) => nt[I].state === jt.UNSPENT)), P.reduce(($, I) => $ + Number(I.amount), 0) >= o.amount) return P;
    }
  }
  return P;
}
const Ft = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EMPTY_LANE: gt,
  LATELY: zt,
  NO_DLEQ: Gt,
  PAST_LAST: Wt,
  isNetworkError: Pt,
  lastFromSeed: ke,
  restoreFromMint: ge
}, Symbol.toStringTag, { value: "Module" }));
let Se = null;
const et = () => Se ??= import("./bitlogin-shared-CVUo5bXN.js");
class g extends Error {
  constructor(h, s) {
    super(s), this.code = h, this.name = "EcashError";
  }
}
const z = (o) => o.map((h) => ({ id: h.id, amount: typeof h.amount == "number" ? h.amount : h.amount.toNumber(), secret: h.secret, C: h.C })), mt = 100, be = 600, Te = 300, Me = 60, pt = 30 * 86400, _e = 86400, Ut = 2e4, ve = 1500, Ee = 1500, $t = 6, Yt = (o, h, s) => s > 0 && h >= o ? `This needs up to ${o.toLocaleString("en")} sats. You hold ${h.toLocaleString("en")} at that mint, but ${s.toLocaleString("en")} of them wait on an earlier payment. They come free, or count as spent, once the mint knows how it ended.` : `This needs up to ${o.toLocaleString("en")} sats, and you hold ${h.toLocaleString("en")} at that mint.${s > 0 ? ` ${s.toLocaleString("en")} of them wait on an earlier payment.` : ""}`;
function Pe(o, h, s) {
  try {
    const P = o.sendOffline(h, s, { includeFees: !0, exactMatch: !0 }), M = z(P.send).reduce((w, N) => w + N.amount, 0);
    return P.send.some((w) => w.secret.trimStart().startsWith("[")) ? null : M === h + o.getFeesForProofs(P.send).toNumber() ? P : null;
  } catch {
    return null;
  }
}
const Ie = 20, Ae = 32, Kt = 1e4;
function Ne(o, h = {}) {
  let s = { mints: [], tokens: [], offline: !1, unsaved: !1 }, P = 0;
  const M = /* @__PURE__ */ new Map(), w = (t) => {
    let e = M.get(t);
    return e || (e = et().then(async ({ Wallet: n }) => {
      const a = new n(t, { unit: "sat" });
      return await a.loadMint(), a;
    }), e.catch(() => M.delete(t)), M.set(t, e)), e;
  }, N = /* @__PURE__ */ new Set(), C = (t) => s.tokens.filter((e) => e.mint === t), q = (t) => C(t).flatMap((e) => e.proofs), R = (t) => L(q(t)), D = /* @__PURE__ */ new Map(), O = (t, e) => D.get(t)?.has(e.secret) === !0, X = (t) => q(t).filter((e) => O(t, e)), H = (t) => q(t).filter((e) => !O(t, e)), x = (t) => t instanceof g ? t : new g("mint", `The mint did not do that: ${t?.message ?? "no answer"}`), U = () => o.seed ?? null, nt = () => h.locks ?? typeof globalThis.navigator?.locks?.request == "function", $ = /* @__PURE__ */ new Set(), I = (t, e) => (s.trials ?? []).some((n) => n.mint === t && n.keysetId === e && n.outcome === "passed");
  async function Y(t, e) {
    const n = U();
    if (!n || !I(t, e.keysetId) || !nt() || (await W())(t, e.keysetId) !== "own") return null;
    const { createSeededMint: a } = await Promise.resolve().then(() => Ct), i = [...new Set((s.counters ?? []).filter((c) => c.keysetId === e.keysetId).map((c) => c.lane))];
    return a({ wallet: e, seed: n, used: i });
  }
  const G = async (t) => (await w(t)).keyChain.getKeysets().filter((e) => e.unit === "sat").map((e) => e.id);
  async function Q(t) {
    if (!o.noteLists) return;
    const { of: e } = s, n = [];
    for (const i of t) {
      const c = await G(i).catch(() => null);
      if (!c) continue;
      const d = s.lists?.find((p) => p.mint === i);
      (!d || c.some((p) => !d.ids.includes(p))) && n.push({ mint: i, ids: c });
    }
    if (n.length === 0) return;
    const a = await o.noteLists(n);
    a.of === e && s.of === e && (s = { ...s, ...a.lists ? { lists: a.lists } : {} });
  }
  const W = async (t = []) => (await import("./bitlogin-shared-B1eUgpPU.js").then((e) => e.eD)).whoseKeysets({
    lists: s.mints.map((e) => ({ mint: e, ids: [...s.lists ?? [], ...t].filter((n) => n.mint === e).flatMap((n) => n.ids) })),
    trials: s.trials ?? [],
    counted: (s.counters ?? []).map((e) => e.keysetId)
  }), dt = (t) => {
    const e = R(t);
    if (e > 0) throw new g("bad-input", `${new URL(t).host} still holds ${e.toLocaleString("en-US")} ${e === 1 ? "sat" : "sats"} of yours. Pay an invoice with them first, then remove it.`);
  }, it = (t) => (s.lists?.find((e) => e.mint === t)?.ids.length ?? xt) >= xt;
  async function rt(t) {
    const e = { silent: [], now: [] };
    if (!o.noteLists) return e;
    for (const n of s.mints.filter((a) => a !== t && it(a))) await G(n).then((a) => e.now.push({ mint: n, ids: a }), () => e.silent.push(n));
    return await Q(e.now.map((n) => n.mint)).catch(() => {
    }), e;
  }
  const Z = h.now ?? (() => Date.now() / 1e3), wt = (t) => `bitlogin:ecash-begun:${t}`, lt = () => typeof navigator > "u" ? null : navigator.locks ?? null, J = /* @__PURE__ */ new Set(), B = (t) => t ? { of: t } : {};
  async function tt(t, e, n, a = {}) {
    const i = B(a.of ?? s.of);
    if (e.length === 0) return n(i, async () => !0);
    if (!o.begun) return n({}, async () => !0);
    const { OutputData: c } = await et(), d = crypto.randomUUID(), p = async () => {
      J.add(d);
      try {
        const k = await o.begun({ ...i, add: { id: d, mint: t, at: Z(), outputs: e.map((y) => c.serialize(y)), ...a.quote ? { quote: a.quote } : {}, ...a.sent ? { sent: a.sent } : {} } }).then(
          () => !0,
          () => !1
        );
        if (!k && a.unwritten !== null) throw new g("mint", a.unwritten ?? "This payment couldn't be written down first, so nothing was paid.");
        const f = await n(k ? i : {}, async () => !k || It(At(d, i)));
        return k && await It(o.begun({ ...i, done: [d] }).then(() => !0, () => !1)), f;
      } finally {
        J.delete(d);
      }
    }, r = lt();
    return r ? r.request(wt(d), p) : p();
  }
  const It = (t) => {
    let e;
    return Promise.race([t, new Promise((n) => e = setTimeout(() => n(!1), Ee))]).finally(() => clearTimeout(e));
  }, At = (t, e) => o.begun({ ...e, told: [t] }).then(
    () => !0,
    () => !1
  );
  let Nt = 0, kt = null;
  const St = () => kt ??= Jt().catch(() => {
  }).finally(() => kt = null);
  async function Jt() {
    const e = (await o.begun?.({}) ?? []).filter((n) => !J.has(n.id));
    await Promise.all([...new Set(e.map((n) => n.mint))].map((n) => Xt(n, e.filter((a) => a.mint === n)).catch(() => {
    })));
  }
  const Vt = async (t) => {
    const e = lt();
    return e ? new Promise((n) => {
      e.request(wt(t.id), { ifAvailable: !0 }, (a) => a ? new Promise((i) => n(() => i())) : n(null)).catch(() => n(null));
    }) : Z() - t.at >= be ? () => {
    } : null;
  };
  async function Xt(t, e) {
    const n = [];
    let a = !1, i;
    try {
      const c = [];
      for (const f of e) {
        const y = await Vt(f);
        y && (n.push(y), c.push(f));
      }
      if (c.length === 0) return;
      const d = new Set((await o.begun({})).map((f) => f.id)), p = c.filter((f) => d.has(f.id)), r = B(e[0].of);
      if (p.length === 0) return;
      const k = await Promise.race([Zt(t, p).catch(() => null), new Promise((f) => i = setTimeout(() => (a = !0, f(null)), h.mendWaitMs ?? Ut))]);
      if (a || !k) {
        const f = p.filter((y) => y.asked !== void 0 && Z() - y.asked >= pt).map((y) => y.id);
        await o.begun({ ...r, done: f, looked: p.map(({ id: y }) => ({ id: y, empty: !1 })) });
        return;
      }
      if (k.proofs.length) {
        const f = await o.load(), y = new Set(f.tokens.filter((m) => m.mint === t).flatMap((m) => m.proofs.map((v) => v.secret))), b = k.proofs.filter((m) => !y.has(m.secret));
        b.length && (s = await o.roll({ ...r, destroy: [], keep: [{ mint: t, proofs: b }] }));
      }
      for (const { id: f, sats: y } of k.went)
        y <= 0 || p.find((b) => b.id === f)?.told || !await At(f, r) || (Nt += y, await o.roll({ ...r, destroy: [], keep: [], history: { direction: "out", amount: y } }).then(
          (b) => void (s = b),
          () => {
          }
        ));
      await o.begun({ ...r, done: k.done, looked: k.looked });
    } finally {
      clearTimeout(i);
      for (const c of n) c();
    }
  }
  async function Zt(t, e) {
    const { CheckStateEnum: n, MeltQuoteState: a, OutputData: i } = await et(), c = await w(t), d = { proofs: [], done: [], looked: [], went: [] }, p = (l) => l.asked !== void 0 && Z() - l.asked >= pt, r = /* @__PURE__ */ new Map(), k = e.filter((l) => l.quote);
    for (let l = 0; l < k.length; l += $t)
      await Promise.all(
        k.slice(l, l + $t).map(async (_) => {
          const E = await c.checkMeltQuoteBolt11(_.quote).catch(() => null);
          r.set(_.id, E && { state: E.state, ranOut: E.expiry > 0 && Z() > E.expiry + 60 });
        })
      );
    const f = (l) => r.get(l.id)?.state === a.UNPAID && r.get(l.id).ranOut;
    d.done.push(...e.filter(f).map((l) => l.id));
    const y = e.filter((l) => !f(l));
    if (y.length === 0) return d;
    const b = await c.mint.getInfo(), m = !!b.nuts?.["9"] && b.nuts[9].supported !== !1 && b.nuts[9].disabled !== !0, v = /* @__PURE__ */ new Map();
    for (const l of y)
      try {
        v.set(l.id, l.outputs.map((_) => i.deserialize(_)));
      } catch {
      }
    const F = /* @__PURE__ */ new Map();
    if (m) {
      const l = [...v.values()].flat().map((_) => _.blindedMessage);
      for (let _ = 0; _ < l.length; _ += mt) {
        const E = await c.mint.restore({ outputs: l.slice(_, _ + mt) });
        E.outputs.forEach((K, u) => F.set(K.B_, E.signatures[u]));
      }
    }
    for (const l of y) {
      const _ = v.get(l.id);
      if (!m || !_) {
        p(l) ? d.done.push(l.id) : d.looked.push({ id: l.id, empty: !1 });
        continue;
      }
      const E = _.flatMap((S) => {
        const A = F.get(S.blindedMessage.B_);
        return A && z([{ id: A.id, amount: A.amount, secret: "", C: "" }])[0].amount > 0 ? [{ output: S, signature: A }] : [];
      });
      if (E.length > 0) {
        try {
          await c.ensureOperableKeysets([...new Set(E.map(({ signature: j }) => j.id))]);
          const S = E.map(({ output: j, signature: at }) => j.toProof(at, c.getKeyset(at.id))), A = await c.checkProofsStates(S);
          if (A.length === S.length && !A.some((j) => j.state === n.PENDING)) {
            d.proofs.push(...z(S.filter((at, st) => A[st].state === n.UNSPENT))), d.done.push(l.id);
            const j = z(S);
            l.quote && l.sent && d.went.push({ id: l.id, sats: l.sent - L(j) });
            continue;
          }
        } catch {
        }
        d.looked.push({ id: l.id, empty: !1 });
        continue;
      }
      const K = Z() - l.at, u = r.get(l.id);
      (l.quote ? u?.state === a.PAID : K >= Te) ? (d.done.push(l.id), l.quote && l.sent && d.went.push({ id: l.id, sats: l.sent })) : l.quote && !u && p(l) ? d.done.push(l.id) : d.looked.push({ id: l.id, empty: !!l.quote && u?.state === a.UNPAID && K >= Me });
    }
    return d;
  }
  const ft = /* @__PURE__ */ new Set();
  async function bt(t, e, n) {
    const a = B(s.of), i = async () => {
      if (ft.has(t.quote)) return "busy";
      ft.add(t.quote);
      try {
        const d = await te(t, e, n);
        return (d === "added" || d === "taken") && await o.funding?.({ ...a, done: [t.quote] }).catch(() => {
        }), d;
      } finally {
        ft.delete(t.quote);
      }
    }, c = lt();
    return c ? c.request(`bitlogin:ecash-funding:${t.quote}`, { ifAvailable: !0 }, (d) => d ? i() : "busy") : i();
  }
  async function te(t, e, n) {
    const a = B(s.of);
    let i;
    try {
      const { MintQuoteState: c } = await et(), d = await w(t.mint), p = await d.checkMintQuoteBolt11(t.quote);
      if (p.state === c.ISSUED) {
        const b = (await o.funding?.({}) ?? []).find((v) => v.quote === t.quote);
        await St(), s = await o.load();
        const m = U();
        if (b && m) {
          const v = new Set(s.tokens.flatMap((E) => E.proofs.map((K) => K.secret))), F = await W(), { lastFromSeed: l } = await Promise.resolve().then(() => Ft), _ = z(await l({ wallet: d, seed: m, amount: t.amount, held: (E) => v.has(E), own: (E) => F(t.mint, E) === "own" }));
          if (_.length)
            return s = await o.roll({ ...B(b.of), destroy: [], keep: [{ mint: t.mint, proofs: _ }], history: { direction: "in", amount: L(_) } }), "added";
        }
        return "taken";
      }
      if (p.state !== c.PAID) return "unpaid";
      if (o.canKeep && !await o.canKeep()) throw new g("signed-out", "This browser's BitLogin data was cleared, so you're signed out here. Your invoice is paid and its sats are waiting at the mint: sign in again and open your wallet to add them.");
      i = await n?.();
      const r = await Y(t.mint, d);
      let k = null;
      if (r)
        try {
          k = await r.add(t.amount, p);
        } catch (b) {
          const m = b?.code;
          if (m === "pin-mismatch" && $.add(t.mint), m !== "no-lane" && m !== "no-seed-here" && m !== "pin-mismatch" && m !== "part-taken" && m !== "parts-unread") throw b;
        }
      const f = async (b, m) => {
        const v = z(b), F = () => {
          s = { ...s, tokens: [...s.tokens, { event: "local:sealed", mint: t.mint, proofs: v }], unsaved: !0 }, e?.();
        };
        return s = await o.roll({ ...m, destroy: [], keep: [{ mint: t.mint, proofs: v }], history: { direction: "in", amount: L(v) } }, F), "added";
      };
      if (k) return await f(k, a);
      const y = await d.prepareMint("bolt11", t.amount, p);
      return await tt(t.mint, y.outputData, async (b) => f(await d.completeMint(y), b), { unwritten: null });
    } catch (c) {
      throw c?.code === "no-dleq" ? new g("mint", c.message) : x(c);
    } finally {
      i?.();
    }
  }
  let Tt = 0, Mt = null;
  const qt = () => Mt ??= ee().catch(() => {
  }).finally(() => Mt = null);
  async function ee() {
    const e = (await o.funding?.({}) ?? []).filter((n) => !ft.has(n.quote));
    await Promise.all([...new Set(e.map((n) => n.mint))].map((n) => se(e.filter((a) => a.mint === n)).catch(() => {
    })));
  }
  const ne = async () => {
    const t = await re();
    if (!t) throw new g("mint", "Signing out: this invoice is asked about again at the next opening.");
    return t;
  };
  async function se(t) {
    const e = B(t[0].of), n = Date.now() + (h.mendWaitMs ?? Ut);
    for (const a of t) {
      if (s.of !== a.of) return;
      let i;
      const c = new Promise((r) => i = setTimeout(() => r(null), Math.max(0, n - Date.now()))), d = bt(a, void 0, ne).then((r) => (r === "added" && (Tt += a.amount), r)), p = await Promise.race([d.catch(() => null), c]);
      if (clearTimeout(i), p === "unpaid") {
        const r = Z() > (a.expiresAt ?? a.at + pt) + _e;
        await o.funding({ ...e, ...r ? { done: [a.quote] } : { asked: [{ quote: a.quote, answered: !0 }] } });
      } else if (p === null) {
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
        const c = C(i);
        try {
          const d = await w(i), p = c.flatMap((f) => f.proofs), r = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set();
          for (let f = 0; f < p.length; f += mt) {
            const y = p.slice(f, f + mt), b = await d.checkProofsStates(y);
            if (b.length !== y.length) throw new Error("the mint answered for other proofs");
            y.forEach((m, v) => b[v]?.state === e.SPENT && r.add(m.secret)), y.forEach((m, v) => b[v]?.state === e.PENDING && k.add(m.secret));
          }
          return D.set(i, k), { mint: i, tokens: c, spent: r };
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
      const c = i.tokens.filter((r) => r.proofs.some((k) => i.spent.has(k.secret))), d = new Set(s.tokens.map((r) => r.event));
      if (c.some((r) => !d.has(r.event))) {
        N.add(i.mint);
        continue;
      }
      const p = c.flatMap((r) => r.proofs.filter((k) => !i.spent.has(k.secret)));
      try {
        s = await o.roll({ ...B(t), destroy: c.map((r) => r.event), keep: [{ mint: i.mint, proofs: p }] }), N.delete(i.mint);
      } catch {
        N.add(i.mint);
      }
    }
  }
  async function oe(t, e, n) {
    const { MeltQuoteState: a, MintOperationError: i } = await et();
    if (!n || !o.begun || !(t instanceof i) || !(t.code === 11002 || /pending/iu.test(t.message))) return !1;
    const c = async () => {
      if ((await (await w(e.mint)).checkMeltQuoteBolt11(n)).state !== a.UNPAID) return !1;
      const d = (await o.begun(B(s.of))).filter((r) => r.quote && r.quote !== n);
      return !(await Promise.all(d.map(async (r) => (await w(r.mint)).checkMeltQuoteBolt11(r.quote)))).some((r) => r.request.toLowerCase() === e.invoice.toLowerCase());
    };
    return Promise.race([c(), new Promise((d) => setTimeout(() => d(!1), Kt))]).catch(() => !1);
  }
  return {
    /**
     * Open the wallet: read it from relays, then (unless `check` is false) put right anything a mint says is spent.
     * The mints can be asked afterwards, with `check()`, so the balance is on screen first.
     */
    async open(t = {}) {
      if (P++, s = await o.load(), !s.offline && t.check !== !1 && await ct(), !s.offline) {
        let e;
        await Promise.race([Promise.all([St(), qt()]), new Promise((n) => e = setTimeout(n, t.check === !1 ? 0 : ve))]), clearTimeout(e);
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
    balance: (t) => t ? R(t) : L(s.tokens.flatMap((e) => e.proofs)),
    /** Of the balance, the sats a mint holds for a payment whose end isn't known: no other payment can use them. */
    waiting: (t) => (t ? [t] : [...D.keys()]).reduce((e, n) => e + L(X(n)), 0),
    /** What one mint holds that a payment can use now: its balance, without what waits on an earlier payment. */
    free: (t) => L(H(t)),
    /**
     * The most a mint takes for itself when these sums are paid from it one after another: for the split before each,
     * and for what each spends. 0 at a mint that charges nothing for that. `adding`: sats are to be added first, so
     * there will be more proofs than now. Asks the mint for its keys at most, and spends nothing.
     */
    async mintFees(t, e, n = !1) {
      const a = await w(t).catch((p) => {
        throw x(p);
      }), i = (p) => Number(a.getFeesForKeyset(p, a.keysetId)), c = H(t), d = (c.length ? a.getFeesForProofs(c).toNumber() : 0) + (n ? i(Ie) : 0);
      return e.reduce((p, r, k) => p + (k === 0 ? d : i(Ae)) + i(Math.floor(Math.log2(Math.max(1, r))) + 2), 0);
    },
    /** Sats of payments nobody knew the end of, found paid since this wallet was made: they have left it. */
    settled: () => Nt,
    balances: () => [.../* @__PURE__ */ new Set([...s.mints, ...s.tokens.map((t) => t.mint)])].map((t) => ({ mint: t, sats: R(t) })),
    /** Add a mint to the wallet, once it has answered as one. Making the wallet, where there is none. */
    async addMint(t) {
      const e = Bt(t);
      if (!e) throw new g("bad-input", "That is not a mint's address. It starts with https://.");
      try {
        await w(e);
      } catch (n) {
        throw x(n);
      }
      if (!s.mints.includes(e)) {
        const n = await G(e).catch(() => []);
        for (const a of s.mints)
          if ([...s.lists?.find((c) => c.mint === a)?.ids ?? [], ...it(a) ? await G(a).catch(() => []) : []].some((c) => n.includes(c))) throw new g("same-keys", `This mint uses the same keys as ${new URL(a).host}, which is in your wallet already. BitLogin can't tell them apart, so it wasn't added.`);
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
        return await o.funding?.({ ...B(s.of), add: { ...i, at: Z() } }).catch(() => {
          throw new g("mint", "This invoice couldn't be written down in this browser first, so it isn't shown. Nothing was paid. Try again.");
        }), i;
      } catch (n) {
        throw x(n);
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
    collect: () => qt(),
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
      const e = U();
      if (!e) throw new g("no-wallet", "This wallet can't use a seed here.");
      if (!s.mints.includes(t)) throw new g("no-wallet", "That mint is not in this wallet.");
      const { keysetGiven: n } = await Promise.resolve().then(() => Ct);
      try {
        const a = await w(t);
        await e.repin(a.keysetId, n(a.keyChain.getKeyset(a.keysetId)));
      } catch (a) {
        throw x(a);
      }
      $.delete(t);
    },
    /**
     * Whether this wallet can use the seed at all, here: "yes"; "no-seed" where the store has none (nothing is ever
     * added by the seed, and every mint stays relay-kept); "no-locks" where this browser can't keep two tabs apart
     * (rule 3a). Says nothing about any one mint: that is `seededMint`.
     */
    seedHere() {
      return U() ? nt() ? "yes" : "no-locks" : "no-seed";
    },
    /**
     * Restore from the mints, at the person's press (rule 3): each of the wallet's mints is asked, in every keyset it
     * lists, every lane and the trial counters, for what it signed for this seed and still owes. Each lane is followed at
     * least as far as the wallet record says it went. What comes back that this wallet doesn't hold is kept with it,
     * and this browser's lane moves forward past what was found in it, by the worker, under its lock. Nothing is spent.
     * A mint that can't be reached, or can't restore, is named and left as it is.
     */
    async restore(t = {}) {
      const e = U();
      if (!e) throw new g("no-wallet", "This wallet can't use a seed here.");
      const n = B(s.of), { restoreFromMint: a } = await Promise.resolve().then(() => Ft), { isPartTaken: i, PARTS_UNREAD: c, RESTORE_UNREAD: d, RESTORE_WAITS: p } = await import("./bitlogin-shared-B1eUgpPU.js").then((u) => u.eD), r = [];
      s = await o.load();
      const k = s.mints, f = () => {
        if (s.mints.some((u) => !k.includes(u))) throw new g("mint", "A mint was just added to this wallet on another device, so no mint was asked yet. Press Restore again.");
      };
      await Q(s.mints).catch(() => {
      });
      const y = /* @__PURE__ */ new Map(), m = (await Promise.all(s.mints.map(async (u) => ({ mint: u, ids: await G(u).catch((S) => (y.set(u, S?.message || "no answer"), [])) })))).filter((u) => !y.has(u.mint));
      if (m.some((u) => u.ids.length)) {
        const u = await o.load();
        if (u.offline) throw new g("mint", p);
        s = u, f();
      }
      const v = await W(m), F = t.without ? [] : [...y.keys()].filter((u) => s.mints.includes(u) && it(u)), l = (u, S) => (s.trials ?? []).some((A) => A.mint === u && A.keysetId === S), _ = (u, S) => F.length > 0 && v(u, S) === "own" && !l(u, S), E = m.flatMap(({ mint: u, ids: S }) => S.filter((A) => v(u, A) === "own" && !_(u, A)));
      if (m.some((u) => u.ids.length)) {
        try {
          for (const u of E.filter((S) => /^0[01][0-9a-f]+$/u.test(S))) await e.blinded(u, 1, 1).catch((S) => i(S) ? [] : Promise.reject(S));
        } catch (u) {
          throw u?.code === c ? new g("mint", d) : u;
        }
        s = await o.load(), f();
      }
      const K = m.some(({ mint: u, ids: S }) => S.some((A) => _(u, A)));
      for (const u of k.filter((S) => s.mints.includes(S))) {
        if (y.has(u)) {
          r.push({ mint: u, sats: 0, trouble: y.get(u) });
          continue;
        }
        try {
          const S = await w(u), A = /* @__PURE__ */ new Map();
          for (const T of s.counters ?? []) {
            const V = A.get(T.keysetId) ?? {};
            V[T.lane] = Math.max(V[T.lane] ?? 0, T.next - 1), A.set(T.keysetId, V);
          }
          for (const T of S.keyChain.getKeysets()) {
            const V = await e.lane(T.id).catch(() => null);
            if (!V) continue;
            const ot = A.get(T.id) ?? {};
            ot[V.lane] = Math.max(ot[V.lane] ?? 0, V.next - 1), A.set(T.id, ot);
          }
          const j = m.find((T) => T.mint === u)?.ids ?? [], at = new Set(j.filter((T) => v(u, T) === "own" && !_(u, T))), st = await a({ wallet: S, seed: e, only: at, highest: (T) => A.get(T) ?? {} }), Ot = new Set(s.tokens.flatMap((T) => T.proofs.map((V) => V.secret))), ht = z(st.proofs).filter((T) => !Ot.has(T.secret)), ae = new Set(q(u).map((T) => T.secret)), ie = st.proofs.some((T) => Ot.has(T.secret) && !ae.has(T.secret)), Lt = st.left.filter((T) => j.includes(T) && !_(u, T));
          ht.length && (s = await o.roll({ ...n, destroy: [], keep: [{ mint: u, proofs: ht }], history: { direction: "in", amount: L(ht) } }));
          for (const [T, V] of Object.entries(st.next)) {
            const ot = await e.lane(T).catch(() => null), _t = ot ? V[ot.lane] : void 0;
            ot && _t !== void 0 && _t > ot.next && await e.forward(T, _t);
          }
          r.push({ mint: u, sats: L(ht), ...st.skipped ? { skipped: st.skipped } : {}, ...Lt.length || ie ? { shares: Lt.some((T) => v(u, T) === "neither") ? "neither" : "other" } : {} });
        } catch (S) {
          r.push({ mint: u, sats: 0, trouble: S?.message || "no answer" });
        }
      }
      return { found: r.reduce((u, S) => u + S.sats, 0), mints: r, ...K ? { waitsFor: F } : {} };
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
      const e = U();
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
      const e = U();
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
      const e = U();
      if (!e || !o.keepTrial) return { outcome: "not-tried", why: "This wallet can't use a seed here.", cost: 0 };
      if (!s.mints.includes(t)) throw new g("no-wallet", "That mint is not in this wallet.");
      if (R(t) < 1) throw new g("not-enough", "The trial needs 1 sat at this mint. Add some first.");
      const { of: n } = s, a = await o.load();
      if (a.of !== n) throw new g("signed-out", "Another account is signed in now.");
      if (s = a, !s.mints.includes(t)) throw new g("no-wallet", "That mint is not in this wallet.");
      const { tryMint: i } = await import("./bitlogin-shared-Bs7aTFp-.js");
      let c;
      try {
        c = await w(t);
        const f = await c.mint.getInfo();
        if ([9, 12].some((m) => !f.nuts?.[String(m)] || f.nuts[String(m)].supported === !1 || f.nuts[String(m)].disabled === !0)) return { outcome: "not-tried", why: "This mint doesn't say it can restore what it signed and prove it, so it can't be restored from.", cost: 0 };
        const b = await rt(t);
        if (b.silent.length) return { outcome: "not-tried", why: `${new URL(b.silent[0]).host} isn't answering, so BitLogin can't check this mint against it. Try again once it answers.`, cost: 0 };
        if (await e.shared(c.keysetId) || (await W([...b.now, { mint: t, ids: [c.keysetId] }]))(t, c.keysetId) !== "own") return { outcome: "not-tried", why: (await import("./bitlogin-shared-B1eUgpPU.js").then((m) => m.eD)).SHARES_PART, cost: 0 };
        if (Number(c.getFeesForKeyset(1, c.keysetId)) > 0) return { outcome: "not-tried", why: "This mint charges for each swap, so it can't be tried for one sat.", cost: 0 };
        if (!H(t).some((m) => m.amount === 1)) {
          const m = C(t), v = X(t), F = await c.prepareSwapToSend(1, H(t), { includeFees: !0 });
          await tt(
            t,
            [...F.keepOutputs ?? [], ...F.sendOutputs ?? []],
            async (l) => {
              const _ = await c.completeSwap(F);
              s = await o.roll({ ...l, destroy: m.map((E) => E.event), keep: [{ mint: t, proofs: [...z(_.keep), ...z(_.send), ...v] }] });
            },
            { of: n, unwritten: "This test couldn't be written down first, so nothing was spent." }
          );
        }
      } catch (f) {
        throw x(f);
      }
      const d = H(t).find((f) => f.amount === 1);
      let p = null, r;
      try {
        r = await i({
          wallet: c,
          seed: e,
          proof: d,
          // The proof the first swap made, kept in place of the one it took before the second swap is asked: where
          // the second fails for any reason, the sat is still held (the review's finding 4).
          keep: async (f) => {
            p = z([f])[0];
            const y = C(t), b = q(t).filter((m) => m.secret !== d.secret);
            s = await o.roll({ ...B(n), destroy: y.map((m) => m.event), keep: [{ mint: t, proofs: [...b, p] }] });
          }
        });
      } catch (f) {
        if (f?.code === "part-taken") return { outcome: "not-tried", why: (await import("./bitlogin-shared-B1eUgpPU.js").then((l) => l.eD)).SHARES_PART, cost: 0 };
        if (await ct(), f instanceof g) throw f;
        const y = p ?? d, { CheckStateEnum: b } = await et(), [m] = await c.checkProofsStates([y]).catch(() => []), v = String(f?.message || "no answer").slice(0, 160), F = m?.state === b.UNSPENT ? "Your sat is still in your wallet." : m?.state !== b.SPENT ? "It hasn't said what became of the sat it was tested with." : p ? "The sat it was tested with was spent." : "Its answer about the sat was lost: restoring from your mints can find it.";
        throw new g("mint", Pt(f) ? `The mint didn't answer. ${F}` : `The test didn't finish: the mint said "${v}". ${F}`);
      }
      if (r.outcome === "not-tried") return { outcome: "not-tried", why: r.why, cost: 0 };
      const k = p;
      if (r.outcome === "failed" && k && r.cost > 0) {
        const f = q(t).filter((y) => y.secret !== k.secret);
        s = await o.roll({ ...B(n), destroy: C(t).map((y) => y.event), keep: [{ mint: t, proofs: f }], ...r.cost ? { history: { direction: "out", amount: r.cost } } : {} });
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
      const a = Bt(n.mint);
      if (!a || n.unit !== "sat") throw new g("bad-input", "That token is not in sats, or names no usable mint.");
      if (!s.mints.includes(a)) throw new g("no-wallet", `That token is from ${a}, which is not one of your mints. Add the mint first if you trust it.`);
      try {
        const i = await w(a), c = await i.prepareSwapToReceive(t.trim());
        return await tt(
          a,
          [...c.keepOutputs ?? [], ...c.sendOutputs ?? []],
          async (d) => {
            const p = z((await i.completeSwap(c)).keep);
            return s = await o.roll({ ...d, destroy: [], keep: [{ mint: a, proofs: p }], history: { direction: "in", amount: L(p) } }), { mint: a, sats: L(p) };
          },
          { unwritten: "This token couldn't be written down first, so nothing was taken from it. Try again." }
        );
      } catch (i) {
        throw i instanceof g ? i : x(i);
      }
    },
    /** What paying an invoice would cost, from the mint that can best afford it. Spends nothing. */
    async quote(t, e) {
      const n = he(t);
      if (!n) throw new g("bad-input", "That is not a Lightning invoice.");
      const a = e ?? [...s.mints].sort((i, c) => L(H(c)) - L(H(i)) || R(c) - R(i))[0];
      if (!a) throw new g("no-wallet", "There is no ecash wallet for this account yet.");
      try {
        const i = await (await w(a)).createMeltQuoteBolt11(n);
        return { mint: a, invoice: n, amount: i.amount.toNumber(), feeReserve: i.fee_reserve.toNumber(), quote: i };
      } catch (i) {
        throw x(i);
      }
    },
    /**
     * What became of a payment, asked of the mint by its own id for it: this wallet needs to hold nothing there. It is
     * `unknown` where the mint can't be reached, or doesn't say in time: never "not paid".
     */
    async ended(t, e) {
      const { MeltQuoteState: n } = await et(), a = await Promise.race([w(t).then((i) => i.checkMeltQuoteBolt11(e)), new Promise((i) => setTimeout(() => i(null), Kt))]).catch(() => null);
      return a?.state === n.PAID ? { state: "paid", proof: a.payment_preimage ?? "" } : a?.state === n.PENDING ? { state: "pending" } : { state: a?.state === n.UNPAID ? "unpaid" : "unknown" };
    },
    /**
     * Pay it. The proofs to spend are chosen (and split at the mint if need be), what was not chosen is kept at
     * once, and then the mint is asked to pay. What the mint did not use for routing comes back as change.
     */
    async pay(t) {
      const { mint: e } = t, n = t.amount + t.feeReserve;
      if (R(e) < n) throw new g("not-enough", `This needs up to ${n} sats, and the wallet holds ${R(e)} at that mint.`);
      if (L(H(e)) < n && await ct(), L(H(e)) < n) throw new g("not-enough", Yt(n, R(e), L(X(e))));
      const a = C(e), i = H(e), c = X(e), { of: d } = s, p = L(i);
      let r, k = 0;
      try {
        const l = await w(e), _ = Pe(l, n, i), E = async (K) => {
          const u = z(K.send);
          return k = p - L(z(K.keep)) - L(u), s = await o.roll({ ...B(d), destroy: a.map((S) => S.event), keep: [{ mint: e, proofs: [...z(K.keep), ...u, ...c] }] }), u;
        };
        if (_) r = await E(_);
        else {
          const K = await l.prepareSwapToSend(n, i, { includeFees: !0 });
          r = await tt(e, [...K.keepOutputs ?? [], ...K.sendOutputs ?? []], async () => E(await l.completeSwap(K)), { of: d });
        }
      } catch (l) {
        throw l instanceof g ? l : /insufficient|not enough|balance/iu.test(l?.message ?? "") ? new g("not-enough", "The wallet does not hold enough at that mint to cover this and the mint's fees.") : x(l);
      }
      const f = C(e), y = new Set(r.map((l) => l.secret)), b = q(e).filter((l) => !y.has(l.secret)), m = await w(e).catch((l) => {
        throw x(l);
      }), v = await m.prepareMelt("bolt11", t.quote, r).catch((l) => {
        throw x(l);
      }), F = String(t.quote?.quote ?? "");
      return tt(e, v.outputData, async (l, _) => {
        let E;
        try {
          E = await m.completeMelt(v);
        } catch (j) {
          throw await ct().catch(() => {
          }), await oe(j, t, F) ? new g("refused", `The mint didn't take this payment, so nothing was paid. Some of your sats there are waiting on an earlier payment. ${r.some((at) => O(e, at)) ? "Try again: the wallet leaves those out now." : "Try again in a few minutes."}`) : x(j);
        }
        const { MeltQuoteState: K } = await et();
        if (E.quote.state !== K.PAID)
          throw await ct().catch(() => {
          }), new g("not-paid", "The mint has not paid it yet. If it does, the sats are spent; if not, they stay yours. Open the wallet again in a minute to see.");
        const u = z(E.change), S = k + L(r) - L(u), A = await _() ? { history: { direction: "out", amount: S } } : {};
        return s = await o.roll({ ...B(d), destroy: f.map((j) => j.event), keep: [{ mint: e, proofs: [...b, ...u] }], ...A }).catch((j) => {
          throw j instanceof g ? j : new g("unsaved", "It was paid, but your wallet couldn't be saved just now. Open the wallet again in a minute.");
        }), { paid: t.amount, fee: S - t.amount, preimage: E.quote.payment_preimage ?? null };
      }, { quote: F, sent: k + L(r), of: d });
    }
  };
}
const De = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EcashError: g,
  createEcashWallet: Ne,
  shortWords: Yt
}, Symbol.toStringTag, { value: "Module" }));
export {
  g as E,
  Qt as a,
  Ne as c,
  ut as k,
  Yt as s,
  De as w
};
