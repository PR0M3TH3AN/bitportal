const f = /^[0-9a-f]{64}$/u;
function c(s) {
  const t = s;
  return !t || typeof t != "object" || typeof t.hash != "string" || !f.test(t.hash) || t.role !== "seller" && t.role !== "service" && t.role !== "share" && t.role !== "other" || typeof t.sats != "number" || !Number.isSafeInteger(t.sats) || t.sats <= 0 ? null : { hash: t.hash, role: t.role, to: typeof t.to == "string" && f.test(t.to) ? t.to : "", sats: t.sats, proof: typeof t.proof == "string" && f.test(t.proof) ? t.proof : "" };
}
function p(s) {
  const t = c(s), { mint: e, quote: a, at: o } = s ?? {};
  return !t || typeof e != "string" || e.length > 300 || !/^https?:\/\/[^\s"'<>\\]+$/u.test(e) || typeof a != "string" || !/^[A-Za-z0-9_-]{1,128}$/u.test(a) ? null : { hash: t.hash, role: t.role, to: t.to, sats: t.sats, mint: e, quote: a, ...typeof o == "number" && Number.isSafeInteger(o) && o > 0 ? { at: o } : {} };
}
function g(s) {
  const t = /* @__PURE__ */ new Map();
  for (const e of (Array.isArray(s) ? s : []).map(p)) e && t.set(`${e.mint} ${e.quote}`, e);
  return [...t.values()].slice(-20);
}
function w(s) {
  const t = /* @__PURE__ */ new Map();
  for (const e of (Array.isArray(s) ? s : []).map(c))
    e && t.set(e.hash, { ...e, proof: e.proof || t.get(e.hash)?.proof || "" });
  return [...t.values()].slice(-20);
}
const m = (s) => (s.paid?.length ?? 0) > 0 || (s.tried?.length ?? 0) > 0;
function S(s, t, e) {
  const a = s.filter((o) => o.listing === t && (e === void 0 || o.service === e));
  return a.find(m) ?? a[0] ?? null;
}
const b = (s, t) => s.role === t.role && (s.to ?? "") === t.to && s.sats === t.sats;
async function _(s, t) {
  const e = [...s?.paid ?? []], a = [], o = (s?.tried ?? []).filter((n) => !e.some((r) => r.hash === n.hash)), u = await Promise.all(o.map((n) => t.ask(n.mint, n.quote).catch(() => ({ state: "unknown" }))));
  for (const [n, r] of o.entries()) {
    const i = u[n];
    if (i.state === "paid") {
      const { mint: d, quote: y, at: P, ...l } = r, h = { ...l, proof: i.proof };
      e.push(h), await t.notePaid(h).catch(() => {
      });
    } else (i.state !== "unpaid" || r.at !== void 0 && Math.abs((t.now ?? Date.now() / 1e3) - r.at) < 60) && a.push({ part: r, pending: i.state === "pending" });
  }
  return { paid: e, open: a.filter(({ part: n }) => !e.some((r) => r.hash === n.hash)) };
}
const q = (s, t) => ({
  hash: s.hash,
  role: s.role,
  to: s.to ?? "",
  sats: s.sats,
  mint: t.mint,
  quote: String(t.quote?.quote ?? ""),
  at: Math.floor(Date.now() / 1e3)
});
export {
  g as a,
  S as b,
  w as c,
  c as d,
  p as e,
  m as h,
  b as s,
  q as t,
  _ as w
};
