import { a4 as A, aT as w } from "./bitlogin-shared-B-6eWxDF.js";
const $ = ["pay", "tip", "buy", "sign", "post"], g = A - 3e4, m = (e) => !!e.shownIn && e.shownIn.closed !== !0, L = 15e3, T = 700, P = (e) => e?.begun ? 4 : 1, j = async (e, n) => {
  let s, o = 0;
  do
    s = await n();
  while (s === null && ++o < e());
  return s;
}, O = "Finish what's open in BitLogin first.", I = "A payment is still on its way. Try again in a moment.", k = "This may have been paid. Check your wallet before you try again.", u = ["pay", "tip", "buy"], B = (e) => ({ why: "unclear", ...u.includes(e) ? { words: k } : {} }), F = (e, n) => !n || u.includes(e) ? {} : { why: n === "failed" ? "failed" : "unclear" }, W = (e, n) => {
  const s = Math.ceil(n / 6e4);
  return { why: "slow", ...[...u, "walletSend"].includes(e) ? { words: `This was asked too often just now. Nothing was paid. Try again in ${s > 1 ? `${s} minutes` : "a minute"}.` } : {} };
}, M = (e) => !!e && $.includes(e.what) && m(e), D = (e) => e && u.includes(e.what) ? e.at + g : null, C = (e, n, s) => !!e && e.shownIn === n && s - e.at <= g, J = (e) => !!e?.begun && m(e), K = 400, U = (e, n) => !e || e.begun || e.what === "files" || !e.ownWindow || !e.seenOpen || e.shownIn?.closed !== !0 ? null : n ? "no" : "look again", Y = (e, n) => e ? n === "paying" || e.begun ? { how: "paying", drop: null } : { how: "closed", drop: !e.shownIn || e.ownWindow && e.seenOpen && e.shownIn.closed === !0 ? "no" : "unclear" } : { how: "none", drop: null }, G = (e) => e === "shown" ? O : e === "paying" ? I : null, l = (e, n = 200) => {
  if (typeof e != "string") return "";
  const s = (t) => t < 32 || t >= 127 && t <= 159 || t >= 8203 && t <= 8207 || t >= 8232 && t <= 8238 || t >= 8288 && t <= 8297 || t === 65279, o = Array.from(e, (t) => s(t.codePointAt(0) ?? 0) ? " " : t).join("").split(" ").filter(Boolean).join(" ");
  return [...o].length > n ? `${[...o].slice(0, n).join("")}…` : o;
}, c = [
  ["name", "Name"],
  ["display_name", "Display name"],
  ["about", "About"],
  ["picture", "Picture"],
  ["banner", "Banner"],
  ["website", "Website"],
  ["nip05", "Verified name (NIP-05)"],
  ["lud16", "Lightning address"],
  ["lud06", "Lightning address (LNURL)"]
], d = (e) => {
  try {
    const n = JSON.parse(e);
    if (n && typeof n == "object" && !Array.isArray(n)) return n;
  } catch {
  }
  return {};
}, f = new Map(c), p = (e, n) => e === "name" || e === "display_name" ? w(n) || l(n, 48) : typeof n == "string" ? l(n) : n == null ? "" : l(JSON.stringify(n), 120);
function N(e, n) {
  const s = (a) => f.get(a) ?? `"${l(a, 40)}"`, o = [...c.map(([a]) => a), ...[.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(e)])].filter((a) => !f.has(a)).sort()], t = [];
  let i = 0;
  for (const a of o) {
    const r = p(a, n[a]), h = p(a, e[a]);
    !r && !h || (r === h && JSON.stringify(n[a]) === JSON.stringify(e[a]) ? i += 1 : r ? h ? t.push(`${s(a)}: ${h}. It was: ${r}`) : t.push(`${s(a)}, removed. It was: ${r}`) : t.push(`${s(a)}, added: ${h}`));
  }
  return t.length === 0 && t.push("Nothing would change: it says what your profile says now."), i > 0 && t.push(`${i} other ${i === 1 ? "field stays" : "fields stay"} as ${i === 1 ? "it is" : "they are"}.`), {
    title: "Change your Nostr profile?",
    warning: "This is what would change, everywhere you use this account. A lightning address is where people send you money: if it is changing, check it.",
    lines: t
  };
}
function H(e, n) {
  if (e.kind === 0 && typeof n == "string") return N(d(e.content), d(n));
  if (e.kind === 0) {
    const s = d(e.content), o = c.filter(([i]) => l(s[i])).map(([i, a]) => `${a}: ${i === "name" || i === "display_name" ? w(s[i]) || l(s[i], 48) : l(s[i])}`), t = Object.keys(s).filter((i) => !c.some(([a]) => a === i));
    return t.length && o.push(`And ${t.length} other ${t.length === 1 ? "field" : "fields"}: ${l(t.join(", "), 120)}`), o.length === 0 && o.push("An empty profile: no name, no picture, nothing about you."), n === null && o.push("Your profile as it is now couldn't be read, so this is the whole new one, not only what changes."), {
      title: "Replace your Nostr profile?",
      warning: "This replaces your whole profile, everywhere you use this account. Anything not listed here is removed from it. A lightning address is where people send you money: check it.",
      lines: o
    };
  }
  if (e.kind === 5) {
    const s = e.tags.filter((i) => i[0] === "e" && i[1]).map((i) => `Note ${l(i[1], 64)}`), o = e.tags.filter((i) => i[0] === "a" && i[1]).map((i) => `Item ${l(i[1], 120)}`), t = [...s, ...o].slice(0, 12);
    return s.length + o.length > 12 && t.push(`And ${s.length + o.length - 12} more.`), t.length === 0 && t.push("It names nothing to delete."), l(e.content) && t.push(`Reason given: ${l(e.content)}`), {
      title: `Ask relays to delete ${s.length + o.length === 1 ? "this" : `these ${s.length + o.length} things`}?`,
      warning: "A deletion can't be undone. Relays that honour it remove what is named, anywhere it was posted from, not only what you posted in this world. Some relays, and anyone who already has a copy, keep it.",
      lines: t
    };
  }
  if (e.kind === 10002) {
    const s = e.tags.filter((t) => t[0] === "r" && t[1]), o = s.slice(0, 20).map((t) => `${l(t[1], 120)}${t[2] === "read" ? " (read only)" : t[2] === "write" ? " (write only)" : ""}`);
    return s.length > 20 && o.push(`And ${s.length - 20} more.`), o.length === 0 && o.push("An empty list: no relays at all."), {
      title: "Replace the list of relays you use?",
      warning: "This replaces your whole relay list. Other apps look there to find your notes and to reach you, and BitLogin looks there when you take a site back. A list of relays you don't know could hide you, or what you do, from the people who follow you.",
      lines: o
    };
  }
  if (e.kind === 1) {
    const s = e.content.replace(/\s+/gu, " ").trim();
    return {
      title: "Post this note?",
      warning: "It's posted as you, in public: anyone who follows you can see it, wherever they read your notes.",
      lines: [s ? `"${s.length > 280 ? `${s.slice(0, 280)}…` : s}"` : "An empty note."]
    };
  }
  return { title: "Sign this?", warning: "BitLogin can't say what this does.", lines: [`Kind ${e.kind}`] };
}
function V(e, n) {
  return e.add ? { title: "Follow this account?", warning: "Your follow list is public, and every app you use reads it.", lines: [n(e.add)] } : { title: "Stop following this account?", warning: "Your follow list is public, and every app you use reads it.", lines: [n(e.remove ?? "")] };
}
const y = "bitlogin:refused", S = 20, _ = 1440 * 60 * 1e3, E = ["unlock", "sign-in", "site", "wait"];
function b(e, n) {
  try {
    const s = JSON.parse(e.getItem(y) ?? "[]");
    return Array.isArray(s) ? s.filter((o) => !!o && typeof o == "object" && typeof o.site == "string" && typeof o.why == "string" && o.why.length <= 300 && E.includes(o.fix) && typeof o.at == "number" && n - o.at < _ && n - o.at >= 0 && (o.until === void 0 || typeof o.until == "number")).slice(0, S) : [];
  } catch {
    return [];
  }
}
function X(e = localStorage, n = Date.now()) {
  return b(e, n);
}
function x(e, n = localStorage, s = Date.now()) {
  try {
    const o = b(n, s).filter((t) => !(t.site === e.site && t.why === e.why));
    n.setItem(y, JSON.stringify([{ ...e, at: s }, ...o].slice(0, S)));
  } catch {
  }
}
function z(e = localStorage) {
  try {
    e.removeItem(y);
  } catch {
  }
}
export {
  L as B,
  K as C,
  T,
  W as a,
  G as b,
  Y as c,
  H as d,
  F as e,
  j as f,
  U as g,
  M as h,
  P as i,
  g as j,
  V as k,
  z as l,
  C as m,
  x as n,
  X as o,
  D as p,
  B as u,
  J as w
};
