const f = /^[0-9a-f]{64}$/u;
function h(s) {
  const t = s;
  return !t || typeof t != "object" || typeof t.hash != "string" || !f.test(t.hash) || t.role !== "seller" && t.role !== "service" && t.role !== "share" && t.role !== "other" || typeof t.sats != "number" || !Number.isSafeInteger(t.sats) || t.sats <= 0 ? null : { hash: t.hash, role: t.role, to: typeof t.to == "string" && f.test(t.to) ? t.to : "", sats: t.sats, proof: typeof t.proof == "string" && f.test(t.proof) ? t.proof : "" };
}
function l(s) {
  const t = h(s), { mint: e, quote: r, at: n } = s ?? {};
  return !t || typeof e != "string" || e.length > 300 || !/^https?:\/\/[^\s"'<>\\]+$/u.test(e) || typeof r != "string" || !/^[A-Za-z0-9_-]{1,128}$/u.test(r) ? null : { hash: t.hash, role: t.role, to: t.to, sats: t.sats, mint: e, quote: r, ...typeof n == "number" && Number.isSafeInteger(n) && n > 0 ? { at: n } : {} };
}
function P(s) {
  const t = /* @__PURE__ */ new Map();
  for (const e of (Array.isArray(s) ? s : []).map(l)) e && t.set(`${e.mint} ${e.quote}`, e);
  return [...t.values()].slice(-20);
}
function w(s) {
  const t = /* @__PURE__ */ new Map();
  for (const e of (Array.isArray(s) ? s : []).map(h))
    e && t.set(e.hash, { ...e, proof: e.proof || t.get(e.hash)?.proof || "" });
  return [...t.values()].slice(-20);
}
const S = (s, t) => s.role === t.role && (s.to ?? "") === t.to && s.sats === t.sats;
async function _(s, t) {
  const e = [...s?.paid ?? []], r = [], n = (s?.tried ?? []).filter((o) => !e.some((a) => a.hash === o.hash)), u = await Promise.all(n.map((o) => t.ask(o.mint, o.quote).catch(() => ({ state: "unknown" }))));
  for (const [o, a] of n.entries()) {
    const i = u[o];
    if (i.state === "paid") {
      const { mint: m, quote: d, at: y, ...p } = a, c = { ...p, proof: i.proof };
      e.push(c), await t.notePaid(c).catch(() => {
      });
    } else (i.state !== "unpaid" || a.at !== void 0 && Math.abs((t.now ?? Date.now() / 1e3) - a.at) < 60) && r.push({ part: a, pending: i.state === "pending" });
  }
  return { paid: e, open: r.filter(({ part: o }) => !e.some((a) => a.hash === o.hash)) };
}
const b = (s, t) => ({
  hash: s.hash,
  role: s.role,
  to: s.to ?? "",
  sats: s.sats,
  mint: t.mint,
  quote: String(t.quote?.quote ?? ""),
  at: Math.floor(Date.now() / 1e3)
});
export {
  P as a,
  h as b,
  w as c,
  l as d,
  S as s,
  b as t,
  _ as w
};
