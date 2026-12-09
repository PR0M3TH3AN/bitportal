import { a2 as M, d as L, f as F } from "./bitlogin-shared-B1n10T5Y.js";
let O = null;
const x = () => O ??= import("./bitlogin-shared-BooorIKj.js");
class u extends Error {
  constructor(y, s) {
    super(s), this.code = y, this.name = "EcashError";
  }
}
const T = (w) => w.map((y) => ({ id: y.id, amount: typeof y.amount == "number" ? y.amount : y.amount.toNumber(), secret: y.secret, C: y.C })), Q = 100;
function _(w, y = {}) {
  let s = { mints: [], tokens: [], offline: !1, unsaved: !1 };
  const A = /* @__PURE__ */ new Map(), m = (t) => {
    let n = A.get(t);
    return n || (n = x().then(async ({ Wallet: o }) => {
      const e = new o(t, { unit: "sat" });
      return await e.loadMint(), e;
    }), n.catch(() => A.delete(t)), A.set(t, n)), n;
  }, S = /* @__PURE__ */ new Set(), I = (t) => s.tokens.filter((n) => n.mint === t), b = (t) => I(t).flatMap((n) => n.proofs), v = (t) => M(b(t)), k = (t) => t instanceof u ? t : new u("mint", `The mint did not do that: ${t?.message ?? "no answer"}`), C = () => w.seed ?? null, N = () => y.locks ?? typeof globalThis.navigator?.locks?.request == "function", P = /* @__PURE__ */ new Set(), q = (t, n) => (s.trials ?? []).some((o) => o.mint === t && o.keysetId === n && o.outcome === "passed");
  async function $(t, n) {
    const o = C();
    if (!o || !q(t, n.keysetId) || !N()) return null;
    const { createSeededMint: e } = await import("./bitlogin-shared-BEn0TmA7.js"), a = [...new Set((s.counters ?? []).filter((h) => h.keysetId === n.keysetId).map((h) => h.lane))];
    return e({ wallet: n, seed: o, used: a });
  }
  async function E() {
    const { CheckStateEnum: t } = await x(), n = [...new Set(s.tokens.map((e) => e.mint))];
    for (const e of [...S]) n.includes(e) || S.delete(e);
    const o = await Promise.all(
      n.map(async (e) => {
        const a = I(e);
        try {
          const h = await m(e), i = a.flatMap((l) => l.proofs), f = /* @__PURE__ */ new Set();
          for (let l = 0; l < i.length; l += Q) {
            const r = i.slice(l, l + Q), c = await h.checkProofsStates(r);
            if (c.length !== r.length) throw new Error("the mint answered for other proofs");
            r.forEach((d, g) => c[g]?.state === t.SPENT && f.add(d.secret));
          }
          return { mint: e, tokens: a, spent: f };
        } catch {
          return S.add(e), null;
        }
      })
    );
    for (const e of o) {
      if (!e) continue;
      if (e.spent.size === 0) {
        S.delete(e.mint);
        continue;
      }
      const a = e.tokens.filter((i) => i.proofs.some((f) => e.spent.has(f.secret))), h = a.flatMap((i) => i.proofs.filter((f) => !e.spent.has(f.secret)));
      try {
        s = await w.roll({ destroy: a.map((i) => i.event), keep: [{ mint: e.mint, proofs: h }] }), S.delete(e.mint);
      } catch {
        S.add(e.mint);
      }
    }
  }
  return {
    /**
     * Open the wallet: read it from relays, then (unless `check` is false) put right anything a mint says is spent.
     * The mints can be asked afterwards, with `check()`, so the balance is on screen first.
     */
    async open(t = {}) {
      return s = await w.load(), !s.offline && t.check !== !1 && await E(), s;
    },
    /** What the browser holds, shown at once while `open` reads relays. Nothing is spent or written from it. */
    async peek() {
      return w.peek ? (s = await w.peek(), s) : null;
    },
    /** Ask every mint whether what this wallet holds is still unspent, and put right what isn't. */
    async check() {
      return s.offline || await E(), s;
    },
    state: () => s,
    /** The mints whose balance the last check with them couldn't confirm. Their sats may include some spent elsewhere. */
    unconfirmed: () => [...S],
    balance: (t) => t ? v(t) : M(s.tokens.flatMap((n) => n.proofs)),
    balances: () => [.../* @__PURE__ */ new Set([...s.mints, ...s.tokens.map((t) => t.mint)])].map((t) => ({ mint: t, sats: v(t) })),
    /** Add a mint to the wallet, once it has answered as one. Making the wallet, where there is none. */
    async addMint(t) {
      const n = F(t);
      if (!n) throw new u("bad-input", "That is not a mint's address. It starts with https://.");
      try {
        await m(n);
      } catch (o) {
        throw k(o);
      }
      return s = await w.setMints([.../* @__PURE__ */ new Set([...s.mints, n])]), s;
    },
    async removeMint(t) {
      if (v(t) > 0) throw new u("bad-input", "That mint still holds sats of yours. Spend them first.");
      const n = s.mints.filter((o) => o !== t);
      if (n.length === 0) throw new u("bad-input", "A wallet needs one mint.");
      return s = await w.setMints(n), s;
    },
    /** An invoice to pay, to add sats at a mint. Nothing is added until it is paid and `claim` is called. */
    async fund(t, n) {
      if (!s.mints.includes(t)) throw new u("no-wallet", "That mint is not in this wallet.");
      if (!Number.isSafeInteger(n) || n <= 0 || n > 1e6) throw new u("bad-input", "Choose a whole number of sats, up to a million.");
      try {
        const o = await (await m(t)).createMintQuoteBolt11(n), e = typeof o.expiry == "number" && o.expiry > 0 ? o.expiry : void 0;
        return { mint: t, amount: n, invoice: o.request, quote: o.quote, ...e ? { expiresAt: e } : {} };
      } catch (o) {
        throw k(o);
      }
    },
    /**
     * Take the sats of a funding invoice, once it is paid. Resolves false while it is not. `added` is called once the
     * mint has issued them and they are sealed in this browser, before relays have them: from then on they are kept.
     */
    async claim(t, n) {
      try {
        const { MintQuoteState: o } = await x(), e = await m(t.mint), a = await e.checkMintQuoteBolt11(t.quote);
        if (a.state !== o.PAID) return !1;
        if (w.canKeep && !await w.canKeep()) throw new u("signed-out", "This browser's BitLogin data was cleared, so you're signed out here. Your invoice is paid and its sats are waiting at the mint: sign in again and open your wallet to add them.");
        const h = await $(t.mint, e);
        let i = null;
        if (h)
          try {
            i = await h.add(t.amount, a);
          } catch (r) {
            const c = r?.code;
            if (c === "pin-mismatch" && P.add(t.mint), c !== "no-lane" && c !== "no-seed-here" && c !== "pin-mismatch") throw r;
          }
        const f = T(i ?? await e.mintProofsBolt11(t.amount, a)), l = () => {
          s = { ...s, tokens: [...s.tokens, { event: "local:sealed", mint: t.mint, proofs: f }], unsaved: !0 }, n?.();
        };
        return s = await w.roll({ destroy: [], keep: [{ mint: t.mint, proofs: f }], history: { direction: "in", amount: M(f) } }, l), !0;
      } catch (o) {
        throw o?.code === "no-dleq" ? new u("mint", o.message) : k(o);
      }
    },
    /** Whether a claim here found the mint's keys aren't the ones pinned for its keyset. */
    keysChanged(t) {
      return P.has(t);
    },
    /**
     * The owner's press (the fourth review's 2): pin the keys this mint gives now for its keyset, in place of the pin.
     * The worker takes them only where they make the keyset's id. Every device takes up the newer pin.
     */
    async repinMint(t) {
      const n = C();
      if (!n) throw new u("no-wallet", "This wallet can't use a seed here.");
      if (!s.mints.includes(t)) throw new u("no-wallet", "That mint is not in this wallet.");
      const { keysetGiven: o } = await import("./bitlogin-shared-BEn0TmA7.js");
      try {
        const e = await m(t);
        await n.repin(e.keysetId, o(e.keyChain.getKeyset(e.keysetId)));
      } catch (e) {
        throw k(e);
      }
      P.delete(t);
    },
    /**
     * Whether this wallet can use the seed at all, here: "yes"; "no-seed" where the store has none (nothing is ever
     * added by the seed, and every mint stays relay-kept); "no-locks" where this browser can't keep two tabs apart
     * (rule 3a). Says nothing about any one mint: that is `seededMint`.
     */
    seedHere() {
      return C() ? N() ? "yes" : "no-locks" : "no-seed";
    },
    /**
     * Restore from the mints, at the person's press (rule 3): each of the wallet's mints is asked, in every keyset it
     * lists, every lane and the trial counters, for what it signed for this seed and still owes. Each lane is followed at
     * least as far as the wallet record says it went. What comes back that this wallet doesn't hold is kept with it,
     * and this browser's lane moves forward past what was found in it, by the worker, under its lock. Nothing is spent.
     * A mint that can't be reached, or can't restore, is named and left as it is.
     */
    async restore() {
      const t = C();
      if (!t) throw new u("no-wallet", "This wallet can't use a seed here.");
      const { restoreFromMint: n } = await import("./bitlogin-shared-q9LOdbX0.js"), o = [];
      for (const e of s.mints)
        try {
          const a = await m(e), h = /* @__PURE__ */ new Map();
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
          const i = await n({ wallet: a, seed: t, highest: (r) => h.get(r) ?? {} }), f = new Set(b(e).map((r) => r.secret)), l = T(i.proofs).filter((r) => !f.has(r.secret));
          l.length && (s = await w.roll({ destroy: [], keep: [{ mint: e, proofs: l }], history: { direction: "in", amount: M(l) } }));
          for (const [r, c] of Object.entries(i.next)) {
            const d = await t.lane(r).catch(() => null), g = d ? c[d.lane] : void 0;
            d && g !== void 0 && g > d.next && await t.forward(r, g);
          }
          o.push({ mint: e, sats: M(l), ...i.skipped ? { skipped: i.skipped } : {} });
        } catch (a) {
          o.push({ mint: e, sats: 0, trouble: a?.message || "no answer" });
        }
      return { found: o.reduce((e, a) => e + a.sats, 0), mints: o };
    },
    /**
     * Whether a mint says it restores what it signed and proves it (NUT-09, NUT-12; NUT-13 is the wallet's own): only such a mint can be
     * tried, or restored from. Asks the mint's info, nothing else.
     */
    async mintCanSeed(t) {
      try {
        const n = await (await m(t)).mint.getInfo();
        return [9, 12].every((o) => !!n.nuts?.[String(o)] && n.nuts[String(o)].supported !== !1 && n.nuts[String(o)].disabled !== !0);
      } catch {
        return !1;
      }
    },
    /** Whether a mint's current keyset is one the seed is used for (rule 4), as the screen names it. */
    async seededMint(t) {
      if (!C()) return !1;
      try {
        return q(t, (await m(t)).keysetId);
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
      const n = C();
      if (!n || !w.keepTrial) return { outcome: "not-tried", why: "This wallet can't use a seed here.", cost: 0 };
      if (!s.mints.includes(t)) throw new u("no-wallet", "That mint is not in this wallet.");
      if (v(t) < 1) throw new u("not-enough", "The trial needs 1 sat at this mint. Add some first.");
      const { tryMint: o } = await import("./bitlogin-shared-B4p1XVdx.js");
      let e;
      try {
        e = await m(t);
        const l = await e.mint.getInfo();
        if ([9, 12].some((c) => !l.nuts?.[String(c)] || l.nuts[String(c)].supported === !1 || l.nuts[String(c)].disabled === !0)) return { outcome: "not-tried", why: "This mint doesn't say it can restore what it signed and prove it, so it can't be restored from.", cost: 0 };
        if (Number(e.getFeesForKeyset(1, e.keysetId)) > 0) return { outcome: "not-tried", why: "This mint charges for each swap, so it can't be tried for one sat.", cost: 0 };
        if (!b(t).some((c) => c.amount === 1)) {
          const c = I(t), d = await e.send(1, b(t), { includeFees: !0 });
          s = await w.roll({ destroy: c.map((g) => g.event), keep: [{ mint: t, proofs: [...T(d.keep), ...T(d.send)] }] });
        }
      } catch (l) {
        throw k(l);
      }
      const a = b(t).find((l) => l.amount === 1);
      let h = null, i;
      try {
        i = await o({
          wallet: e,
          seed: n,
          proof: a,
          // The proof the first swap made, kept in place of the one it took before the second swap is asked: where
          // the second fails for any reason, the sat is still held (the review's finding 4).
          keep: async (l) => {
            h = T([l])[0];
            const r = I(t), c = b(t).filter((d) => d.secret !== a.secret);
            s = await w.roll({ destroy: r.map((d) => d.event), keep: [{ mint: t, proofs: [...c, h] }] });
          }
        });
      } catch (l) {
        throw await E(), k(l);
      }
      if (i.outcome === "not-tried") return { outcome: "not-tried", why: i.why, cost: 0 };
      const f = h;
      if (i.outcome === "failed" && f && i.cost > 0) {
        const l = b(t).filter((r) => r.secret !== f.secret);
        s = await w.roll({ destroy: I(t).map((r) => r.event), keep: [{ mint: t, proofs: l }], ...i.cost ? { history: { direction: "out", amount: i.cost } } : {} });
      }
      return s = await w.keepTrial({ mint: t, keysetId: i.keysetId, outcome: i.outcome }), { outcome: i.outcome, cost: i.cost, ...i.outcome === "failed" && i.why ? { why: i.why } : {} };
    },
    /** Take in a Cashu token someone gave: it is swapped at its mint for proofs only this wallet knows. */
    async receive(t) {
      const { getTokenMetadata: n } = await x();
      let o;
      try {
        o = n(t.trim());
      } catch {
        throw new u("bad-input", "That is not a Cashu token.");
      }
      const e = F(o.mint);
      if (!e || o.unit !== "sat") throw new u("bad-input", "That token is not in sats, or names no usable mint.");
      if (!s.mints.includes(e)) throw new u("no-wallet", `That token is from ${e}, which is not one of your mints. Add the mint first if you trust it.`);
      try {
        const a = T(await (await m(e)).receive(t.trim()));
        return s = await w.roll({ destroy: [], keep: [{ mint: e, proofs: a }], history: { direction: "in", amount: M(a) } }), { mint: e, sats: M(a) };
      } catch (a) {
        throw k(a);
      }
    },
    /** What paying an invoice would cost, from the mint that can best afford it. Spends nothing. */
    async quote(t, n) {
      const o = L(t);
      if (!o) throw new u("bad-input", "That is not a Lightning invoice.");
      const e = n ?? [...s.mints].sort((a, h) => v(h) - v(a))[0];
      if (!e) throw new u("no-wallet", "There is no ecash wallet for this account yet.");
      try {
        const a = await (await m(e)).createMeltQuoteBolt11(o);
        return { mint: e, invoice: o, amount: a.amount.toNumber(), feeReserve: a.fee_reserve.toNumber(), quote: a };
      } catch (a) {
        throw k(a);
      }
    },
    /**
     * Pay it. The proofs to spend are chosen (and split at the mint if need be), what was not chosen is kept at
     * once, and then the mint is asked to pay. What the mint did not use for routing comes back as change.
     */
    async pay(t) {
      const { mint: n } = t, o = t.amount + t.feeReserve;
      if (v(n) < o) throw new u("not-enough", `This needs up to ${o} sats, and the wallet holds ${v(n)} at that mint.`);
      const e = I(n), a = b(n), h = v(n);
      let i;
      try {
        const K = await (await m(n)).send(o, a, { includeFees: !0 });
        i = T(K.send), s = await w.roll({ destroy: e.map((H) => H.event), keep: [{ mint: n, proofs: [...T(K.keep), ...i] }] });
      } catch (p) {
        throw /insufficient|not enough|balance/iu.test(p?.message ?? "") ? new u("not-enough", "The wallet does not hold enough at that mint to cover this and the mint's fees.") : k(p);
      }
      const f = I(n), l = new Set(i.map((p) => p.secret)), r = b(n).filter((p) => !l.has(p.secret));
      let c;
      try {
        c = await (await m(n)).meltProofsBolt11(t.quote, i);
      } catch (p) {
        throw await E(), k(p);
      }
      const { MeltQuoteState: d } = await x();
      if (c.quote.state !== d.PAID)
        throw await E(), new u("not-paid", "The mint has not paid it yet. If it does, the sats are spent; if not, they stay yours. Open the wallet again in a minute to see.");
      const g = T(c.change), B = h - M(r) - M(g);
      return s = await w.roll({ destroy: f.map((p) => p.event), keep: [{ mint: n, proofs: [...r, ...g] }], history: { direction: "out", amount: B } }), { paid: t.amount, fee: B - t.amount, preimage: c.quote.payment_preimage ?? null };
    }
  };
}
export {
  u as EcashError,
  _ as createEcashWallet
};
