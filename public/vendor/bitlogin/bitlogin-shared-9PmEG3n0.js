import { W as v, d as K, f as F } from "./bitlogin-shared-CaT7YDVQ.js";
let _ = null;
const A = () => _ ??= import("./bitlogin-shared-BooorIKj.js");
class w extends Error {
  constructor(y, s) {
    super(s), this.code = y, this.name = "EcashError";
  }
}
const M = (u) => u.map((y) => ({ id: y.id, amount: typeof y.amount == "number" ? y.amount : y.amount.toNumber(), secret: y.secret, C: y.C }));
function H(u, y = {}) {
  let s = { mints: [], tokens: [], offline: !1, unsaved: !1 };
  const C = /* @__PURE__ */ new Map(), f = (t) => {
    let e = C.get(t);
    return e || (e = A().then(async ({ Wallet: n }) => {
      const o = new n(t, { unit: "sat" });
      return await o.loadMint(), o;
    }), e.catch(() => C.delete(t)), C.set(t, e)), e;
  }, S = (t) => s.tokens.filter((e) => e.mint === t), g = (t) => S(t).flatMap((e) => e.proofs), b = (t) => v(g(t)), k = (t) => t instanceof w ? t : new w("mint", `The mint did not do that: ${t?.message ?? "no answer"}`), I = () => u.seed ?? null, P = () => y.locks ?? typeof globalThis.navigator?.locks?.request == "function", E = /* @__PURE__ */ new Set(), q = (t, e) => (s.trials ?? []).some((n) => n.mint === t && n.keysetId === e && n.outcome === "passed");
  async function Q(t, e) {
    const n = I();
    if (!n || !q(t, e.keysetId) || !P()) return null;
    const { createSeededMint: o } = await import("./bitlogin-shared-Dyx79TVP.js"), a = [...new Set((s.counters ?? []).filter((h) => h.keysetId === e.keysetId).map((h) => h.lane))];
    return o({ wallet: e, seed: n, used: a });
  }
  async function x() {
    for (const t of [...new Set(s.tokens.map((e) => e.mint))]) {
      const e = S(t);
      try {
        const { CheckStateEnum: n } = await A(), o = await f(t), a = [], h = [];
        for (const i of e) {
          const m = await o.checkProofsStates(i.proofs), l = i.proofs.filter((r, c) => m[c]?.state !== n.SPENT);
          l.length !== i.proofs.length && (a.push(i), h.push(...l));
        }
        a.length && (s = await u.roll({ destroy: a.map((i) => i.event), keep: [{ mint: t, proofs: h }] }));
      } catch {
      }
    }
  }
  return {
    /**
     * Open the wallet: read it from relays, then (unless `check` is false) put right anything a mint says is spent.
     * The mints can be asked afterwards, with `check()`, so the balance is on screen first.
     */
    async open(t = {}) {
      return s = await u.load(), !s.offline && t.check !== !1 && await x(), s;
    },
    /** What the browser holds, shown at once while `open` reads relays. Nothing is spent or written from it. */
    async peek() {
      return u.peek ? (s = await u.peek(), s) : null;
    },
    /** Ask every mint whether what this wallet holds is still unspent, and put right what isn't. */
    async check() {
      return s.offline || await x(), s;
    },
    state: () => s,
    balance: (t) => t ? b(t) : v(s.tokens.flatMap((e) => e.proofs)),
    balances: () => [.../* @__PURE__ */ new Set([...s.mints, ...s.tokens.map((t) => t.mint)])].map((t) => ({ mint: t, sats: b(t) })),
    /** Add a mint to the wallet, once it has answered as one. Making the wallet, where there is none. */
    async addMint(t) {
      const e = F(t);
      if (!e) throw new w("bad-input", "That is not a mint's address. It starts with https://.");
      try {
        await f(e);
      } catch (n) {
        throw k(n);
      }
      return s = await u.setMints([.../* @__PURE__ */ new Set([...s.mints, e])]), s;
    },
    async removeMint(t) {
      if (b(t) > 0) throw new w("bad-input", "That mint still holds sats of yours. Spend them first.");
      const e = s.mints.filter((n) => n !== t);
      if (e.length === 0) throw new w("bad-input", "A wallet needs one mint.");
      return s = await u.setMints(e), s;
    },
    /** An invoice to pay, to add sats at a mint. Nothing is added until it is paid and `claim` is called. */
    async fund(t, e) {
      if (!s.mints.includes(t)) throw new w("no-wallet", "That mint is not in this wallet.");
      if (!Number.isSafeInteger(e) || e <= 0 || e > 1e6) throw new w("bad-input", "Choose a whole number of sats, up to a million.");
      try {
        const n = await (await f(t)).createMintQuoteBolt11(e), o = typeof n.expiry == "number" && n.expiry > 0 ? n.expiry : void 0;
        return { mint: t, amount: e, invoice: n.request, quote: n.quote, ...o ? { expiresAt: o } : {} };
      } catch (n) {
        throw k(n);
      }
    },
    /**
     * Take the sats of a funding invoice, once it is paid. Resolves false while it is not. `added` is called once the
     * mint has issued them and they are sealed in this browser, before relays have them: from then on they are kept.
     */
    async claim(t, e) {
      try {
        const { MintQuoteState: n } = await A(), o = await f(t.mint), a = await o.checkMintQuoteBolt11(t.quote);
        if (a.state !== n.PAID) return !1;
        const h = await Q(t.mint, o);
        let i = null;
        if (h)
          try {
            i = await h.add(t.amount, a);
          } catch (r) {
            const c = r?.code;
            if (c === "pin-mismatch" && E.add(t.mint), c !== "no-lane" && c !== "no-seed-here" && c !== "pin-mismatch") throw r;
          }
        const m = M(i ?? await o.mintProofsBolt11(t.amount, a)), l = () => {
          s = { ...s, tokens: [...s.tokens, { event: "local:sealed", mint: t.mint, proofs: m }], unsaved: !0 }, e?.();
        };
        return s = await u.roll({ destroy: [], keep: [{ mint: t.mint, proofs: m }], history: { direction: "in", amount: v(m) } }, l), !0;
      } catch (n) {
        throw n?.code === "no-dleq" ? new w("mint", n.message) : k(n);
      }
    },
    /** Whether a claim here found the mint's keys aren't the ones pinned for its keyset. */
    keysChanged(t) {
      return E.has(t);
    },
    /**
     * The owner's press (the fourth review's 2): pin the keys this mint gives now for its keyset, in place of the pin.
     * The worker takes them only where they make the keyset's id. Every device takes up the newer pin.
     */
    async repinMint(t) {
      const e = I();
      if (!e) throw new w("no-wallet", "This wallet can't use a seed here.");
      if (!s.mints.includes(t)) throw new w("no-wallet", "That mint is not in this wallet.");
      const { keysetGiven: n } = await import("./bitlogin-shared-Dyx79TVP.js");
      try {
        const o = await f(t);
        await e.repin(o.keysetId, n(o.keyChain.getKeyset(o.keysetId)));
      } catch (o) {
        throw k(o);
      }
      E.delete(t);
    },
    /**
     * Whether this wallet can use the seed at all, here: "yes"; "no-seed" where the store has none (nothing is ever
     * added by the seed, and every mint stays relay-kept); "no-locks" where this browser can't keep two tabs apart
     * (rule 3a). Says nothing about any one mint: that is `seededMint`.
     */
    seedHere() {
      return I() ? P() ? "yes" : "no-locks" : "no-seed";
    },
    /**
     * Restore from the mints, at the person's press (rule 3): each of the wallet's mints is asked, in every keyset it
     * lists, every lane and the trial counters, for what it signed for this seed and still owes. Each lane is followed at
     * least as far as the wallet record says it went. What comes back that this wallet doesn't hold is kept with it,
     * and this browser's lane moves forward past what was found in it, by the worker, under its lock. Nothing is spent.
     * A mint that can't be reached, or can't restore, is named and left as it is.
     */
    async restore() {
      const t = I();
      if (!t) throw new w("no-wallet", "This wallet can't use a seed here.");
      const { restoreFromMint: e } = await import("./bitlogin-shared-DsoCJ5BU.js"), n = [];
      for (const o of s.mints)
        try {
          const a = await f(o), h = /* @__PURE__ */ new Map();
          for (const r of s.counters ?? []) {
            const c = h.get(r.keysetId) ?? {};
            c[r.lane] = Math.max(c[r.lane] ?? 0, r.next - 1), h.set(r.keysetId, c);
          }
          for (const r of a.keyChain.getKeysets()) {
            const c = await t.lane(r.id).catch(() => null);
            if (!c) continue;
            const d = h.get(r.id) ?? {};
            d[c.lane] = Math.max(d[c.lane] ?? 0, c.next - 1), h.set(r.id, d);
          }
          const i = await e({ wallet: a, seed: t, highest: (r) => h.get(r) ?? {} }), m = new Set(g(o).map((r) => r.secret)), l = M(i.proofs).filter((r) => !m.has(r.secret));
          l.length && (s = await u.roll({ destroy: [], keep: [{ mint: o, proofs: l }], history: { direction: "in", amount: v(l) } }));
          for (const [r, c] of Object.entries(i.next)) {
            const d = await t.lane(r).catch(() => null), T = d ? c[d.lane] : void 0;
            d && T !== void 0 && T > d.next && await t.forward(r, T);
          }
          n.push({ mint: o, sats: v(l), ...i.skipped ? { skipped: i.skipped } : {} });
        } catch (a) {
          n.push({ mint: o, sats: 0, trouble: a?.message || "no answer" });
        }
      return { found: n.reduce((o, a) => o + a.sats, 0), mints: n };
    },
    /**
     * Whether a mint says it restores what it signed and proves it (NUT-09, NUT-12; NUT-13 is the wallet's own): only such a mint can be
     * tried, or restored from. Asks the mint's info, nothing else.
     */
    async mintCanSeed(t) {
      try {
        const e = await (await f(t)).mint.getInfo();
        return [9, 12].every((n) => !!e.nuts?.[String(n)] && e.nuts[String(n)].supported !== !1 && e.nuts[String(n)].disabled !== !0);
      } catch {
        return !1;
      }
    },
    /** Whether a mint's current keyset is one the seed is used for (rule 4), as the screen names it. */
    async seededMint(t) {
      if (!I()) return !1;
      try {
        return q(t, (await f(t)).keysetId);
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
      const e = I();
      if (!e || !u.keepTrial) return { outcome: "not-tried", why: "This wallet can't use a seed here.", cost: 0 };
      if (!s.mints.includes(t)) throw new w("no-wallet", "That mint is not in this wallet.");
      if (b(t) < 1) throw new w("not-enough", "The trial needs 1 sat at this mint. Add some first.");
      const { tryMint: n } = await import("./bitlogin-shared-D4_w48aX.js");
      let o;
      try {
        o = await f(t);
        const l = await o.mint.getInfo();
        if ([9, 12].some((c) => !l.nuts?.[String(c)] || l.nuts[String(c)].supported === !1 || l.nuts[String(c)].disabled === !0)) return { outcome: "not-tried", why: "This mint doesn't say it can restore what it signed and prove it, so it can't be restored from.", cost: 0 };
        if (Number(o.getFeesForKeyset(1, o.keysetId)) > 0) return { outcome: "not-tried", why: "This mint charges for each swap, so it can't be tried for one sat.", cost: 0 };
        if (!g(t).some((c) => c.amount === 1)) {
          const c = S(t), d = await o.send(1, g(t), { includeFees: !0 });
          s = await u.roll({ destroy: c.map((T) => T.event), keep: [{ mint: t, proofs: [...M(d.keep), ...M(d.send)] }] });
        }
      } catch (l) {
        throw k(l);
      }
      const a = g(t).find((l) => l.amount === 1);
      let h = null, i;
      try {
        i = await n({
          wallet: o,
          seed: e,
          proof: a,
          // The proof the first swap made, kept in place of the one it took before the second swap is asked: where
          // the second fails for any reason, the sat is still held (the review's finding 4).
          keep: async (l) => {
            h = M([l])[0];
            const r = S(t), c = g(t).filter((d) => d.secret !== a.secret);
            s = await u.roll({ destroy: r.map((d) => d.event), keep: [{ mint: t, proofs: [...c, h] }] });
          }
        });
      } catch (l) {
        throw await x(), k(l);
      }
      if (i.outcome === "not-tried") return { outcome: "not-tried", why: i.why, cost: 0 };
      const m = h;
      if (i.outcome === "failed" && m && i.cost > 0) {
        const l = g(t).filter((r) => r.secret !== m.secret);
        s = await u.roll({ destroy: S(t).map((r) => r.event), keep: [{ mint: t, proofs: l }], ...i.cost ? { history: { direction: "out", amount: i.cost } } : {} });
      }
      return s = await u.keepTrial({ mint: t, keysetId: i.keysetId, outcome: i.outcome }), { outcome: i.outcome, cost: i.cost, ...i.outcome === "failed" && i.why ? { why: i.why } : {} };
    },
    /** Take in a Cashu token someone gave: it is swapped at its mint for proofs only this wallet knows. */
    async receive(t) {
      const { getTokenMetadata: e } = await A();
      let n;
      try {
        n = e(t.trim());
      } catch {
        throw new w("bad-input", "That is not a Cashu token.");
      }
      const o = F(n.mint);
      if (!o || n.unit !== "sat") throw new w("bad-input", "That token is not in sats, or names no usable mint.");
      if (!s.mints.includes(o)) throw new w("no-wallet", `That token is from ${o}, which is not one of your mints. Add the mint first if you trust it.`);
      try {
        const a = M(await (await f(o)).receive(t.trim()));
        return s = await u.roll({ destroy: [], keep: [{ mint: o, proofs: a }], history: { direction: "in", amount: v(a) } }), { mint: o, sats: v(a) };
      } catch (a) {
        throw k(a);
      }
    },
    /** What paying an invoice would cost, from the mint that can best afford it. Spends nothing. */
    async quote(t, e) {
      const n = K(t);
      if (!n) throw new w("bad-input", "That is not a Lightning invoice.");
      const o = e ?? [...s.mints].sort((a, h) => b(h) - b(a))[0];
      if (!o) throw new w("no-wallet", "There is no ecash wallet for this account yet.");
      try {
        const a = await (await f(o)).createMeltQuoteBolt11(n);
        return { mint: o, invoice: n, amount: a.amount.toNumber(), feeReserve: a.fee_reserve.toNumber(), quote: a };
      } catch (a) {
        throw k(a);
      }
    },
    /**
     * Pay it. The proofs to spend are chosen (and split at the mint if need be), what was not chosen is kept at
     * once, and then the mint is asked to pay. What the mint did not use for routing comes back as change.
     */
    async pay(t) {
      const { mint: e } = t, n = t.amount + t.feeReserve;
      if (b(e) < n) throw new w("not-enough", `This needs up to ${n} sats, and the wallet holds ${b(e)} at that mint.`);
      const o = S(e), a = g(e), h = b(e);
      let i;
      try {
        const N = await (await f(e)).send(n, a, { includeFees: !0 });
        i = M(N.send), s = await u.roll({ destroy: o.map(($) => $.event), keep: [{ mint: e, proofs: [...M(N.keep), ...i] }] });
      } catch (p) {
        throw /insufficient|not enough|balance/iu.test(p?.message ?? "") ? new w("not-enough", "The wallet does not hold enough at that mint to cover this and the mint's fees.") : k(p);
      }
      const m = S(e), l = new Set(i.map((p) => p.secret)), r = g(e).filter((p) => !l.has(p.secret));
      let c;
      try {
        c = await (await f(e)).meltProofsBolt11(t.quote, i);
      } catch (p) {
        throw await x(), k(p);
      }
      const { MeltQuoteState: d } = await A();
      if (c.quote.state !== d.PAID)
        throw await x(), new w("not-paid", "The mint has not paid it yet. If it does, the sats are spent; if not, they stay yours. Open the wallet again in a minute to see.");
      const T = M(c.change), B = h - v(r) - v(T);
      return s = await u.roll({ destroy: m.map((p) => p.event), keep: [{ mint: e, proofs: [...r, ...T] }], history: { direction: "out", amount: B } }), { paid: t.amount, fee: B - t.amount, preimage: c.quote.payment_preimage ?? null };
    }
  };
}
export {
  w as EcashError,
  H as createEcashWallet
};
