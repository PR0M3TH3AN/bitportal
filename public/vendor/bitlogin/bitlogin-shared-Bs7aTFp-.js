import { CheckStateEnum as c } from "./bitlogin-shared-CVUo5bXN.js";
import { k as h, a as T } from "./bitlogin-shared-5wQdFgds.js";
import { co as v, cp as B } from "./bitlogin-shared-B1eUgpPU.js";
const f = (e, s) => {
  const t = e.nuts?.[String(s)];
  return !!t && t.supported !== !1 && t.disabled !== !0;
}, k = (e) => /already (?:been )?signed|duplicate outputs?/iu.test(String(e?.message ?? "")) || [10002, 11003, 11008].includes(e?.code ?? 0), l = (e) => e?.code === 11004 || /outputs? (?:are|is) pending/iu.test(String(e?.message ?? "")), S = 3e3;
async function _(e) {
  const { wallet: s } = e, t = s.keysetId, u = await s.mint.getInfo();
  if (!f(u, 9)) return { keysetId: t, outcome: "not-tried", why: "This mint doesn't say it can restore what it signed.", cost: 0 };
  if (!f(u, 12)) return { keysetId: t, outcome: "not-tried", why: "This mint doesn't prove what it signs, so it can't be restored from.", cost: 0 };
  const d = s.keyChain.getKeyset(t);
  if (Number(s.getFeesForKeyset(1, t)) > 0) return { keysetId: t, outcome: "not-tried", why: "This mint charges for each swap, so it can't be tried for one sat.", cost: 0 };
  if (Number(e.proof.amount) !== 1) return { keysetId: t, outcome: "not-tried", why: "The trial is made with a 1-sat proof, and none was given.", cost: 0 };
  let a = null;
  for (let o = 0; o < 8 && !a; o++) {
    const i = await e.seed.trialOutput(t, h(d)), { outputs: r } = await s.mint.restore({ outputs: [{ amount: i.amount, id: i.id, B_: i.B_ }] });
    r.length === 0 && (a = i);
  }
  if (!a) return { keysetId: t, outcome: "not-tried", why: "No unused trial counter was found.", cost: 0 };
  const m = { amount: a.amount, id: a.id, B_: a.B_ }, p = await s.mint.swap({ inputs: [e.proof], outputs: [m] });
  let n;
  try {
    [n] = await e.seed.unblind(t, h(d), T([a], p.signatures));
  } catch (o) {
    if (o?.code === "no-dleq") return { keysetId: t, outcome: "failed", cost: 1, why: "This mint signed the trial's sat but didn't prove it, so the sat couldn't be kept." };
    throw o;
  }
  if (!n) throw new Error("The mint's answer could not be finished into a proof.");
  await e.keep(n);
  const w = () => s.mint.swap({ inputs: [n], outputs: [m] }), y = e.wait ?? ((o) => new Promise((i) => setTimeout(i, o)));
  try {
    await w().catch(async (o) => {
      if (!l(o)) throw o;
      return await y(S), w();
    });
  } catch (o) {
    if (l(o)) {
      const [r] = await s.checkProofsStates([n]);
      if (r?.state === c.UNSPENT) return { keysetId: t, outcome: "not-tried", why: "The mint was still busy with the test. Try again later.", cost: 0 };
      throw o;
    }
    if (!k(o)) throw o;
    const [i] = await s.checkProofsStates([n]);
    return i?.state === c.UNSPENT ? { keysetId: t, outcome: "passed", cost: 0, kept: n } : { keysetId: t, outcome: "failed", cost: 1 };
  }
  const [g] = await s.checkProofsStates([n]);
  return { keysetId: t, outcome: "failed", cost: g?.state === c.SPENT ? 1 : 0 };
}
export {
  v as TRIAL_FROM,
  B as TRIAL_TO,
  _ as tryMint
};
