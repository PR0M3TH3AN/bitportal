import { a4 as b, aT as g } from "./bitlogin-shared-r4iUVL75.js";
const A = ["pay", "tip", "buy", "sign", "post"], w = b - 3e4, m = (e) => !!e.shownIn && e.shownIn.closed !== !0, T = 15e3, L = 700, P = (e) => e?.begun ? 4 : 1, B = async (e, s) => {
  let n, o = 0;
  do
    n = await s();
  while (n === null && ++o < e());
  return n;
}, I = "Finish what's open in BitLogin first.", N = "A payment is still on its way. Try again in a moment.", k = "This may have been paid. Check your wallet before you try again.", y = ["pay", "tip", "buy"], j = (e) => ({ why: "unclear", ...y.includes(e) ? { words: k } : {} }), F = (e, s) => {
  const n = Math.ceil(s / 6e4);
  return { why: "slow", ...[...y, "walletSend"].includes(e) ? { words: `This was asked too often just now. Nothing was paid. Try again in ${n > 1 ? `${n} minutes` : "a minute"}.` } : {} };
}, M = (e) => !!e && A.includes(e.what) && m(e), W = (e) => e && y.includes(e.what) ? e.at + w : null, D = (e, s, n) => !!e && e.shownIn === s && n - e.at <= w, J = (e) => !!e?.begun && m(e), U = (e) => e === "shown" ? I : e === "paying" ? N : null, l = (e, s = 200) => {
  if (typeof e != "string") return "";
  const n = (t) => t < 32 || t >= 127 && t <= 159 || t >= 8203 && t <= 8207 || t >= 8232 && t <= 8238 || t >= 8288 && t <= 8297 || t === 65279, o = Array.from(e, (t) => n(t.codePointAt(0) ?? 0) ? " " : t).join("").split(" ").filter(Boolean).join(" ");
  return [...o].length > s ? `${[...o].slice(0, s).join("")}…` : o;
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
], u = (e) => {
  try {
    const s = JSON.parse(e);
    if (s && typeof s == "object" && !Array.isArray(s)) return s;
  } catch {
  }
  return {};
}, f = new Map(c), p = (e, s) => e === "name" || e === "display_name" ? g(s) || l(s, 48) : typeof s == "string" ? l(s) : s == null ? "" : l(JSON.stringify(s), 120);
function O(e, s) {
  const n = (a) => f.get(a) ?? `"${l(a, 40)}"`, o = [...c.map(([a]) => a), ...[.../* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)])].filter((a) => !f.has(a)).sort()], t = [];
  let i = 0;
  for (const a of o) {
    const r = p(a, s[a]), h = p(a, e[a]);
    !r && !h || (r === h && JSON.stringify(s[a]) === JSON.stringify(e[a]) ? i += 1 : r ? h ? t.push(`${n(a)}: ${h}. It was: ${r}`) : t.push(`${n(a)}, removed. It was: ${r}`) : t.push(`${n(a)}, added: ${h}`));
  }
  return t.length === 0 && t.push("Nothing would change: it says what your profile says now."), i > 0 && t.push(`${i} other ${i === 1 ? "field stays" : "fields stay"} as ${i === 1 ? "it is" : "they are"}.`), {
    title: "Change your Nostr profile?",
    warning: "This is what would change, everywhere you use this account. A lightning address is where people send you money: if it is changing, check it.",
    lines: t
  };
}
function Y(e, s) {
  if (e.kind === 0 && typeof s == "string") return O(u(e.content), u(s));
  if (e.kind === 0) {
    const n = u(e.content), o = c.filter(([i]) => l(n[i])).map(([i, a]) => `${a}: ${i === "name" || i === "display_name" ? g(n[i]) || l(n[i], 48) : l(n[i])}`), t = Object.keys(n).filter((i) => !c.some(([a]) => a === i));
    return t.length && o.push(`And ${t.length} other ${t.length === 1 ? "field" : "fields"}: ${l(t.join(", "), 120)}`), o.length === 0 && o.push("An empty profile: no name, no picture, nothing about you."), s === null && o.push("Your profile as it is now couldn't be read, so this is the whole new one, not only what changes."), {
      title: "Replace your Nostr profile?",
      warning: "This replaces your whole profile, everywhere you use this account. Anything not listed here is removed from it. A lightning address is where people send you money: check it.",
      lines: o
    };
  }
  if (e.kind === 5) {
    const n = e.tags.filter((i) => i[0] === "e" && i[1]).map((i) => `Note ${l(i[1], 64)}`), o = e.tags.filter((i) => i[0] === "a" && i[1]).map((i) => `Item ${l(i[1], 120)}`), t = [...n, ...o].slice(0, 12);
    return n.length + o.length > 12 && t.push(`And ${n.length + o.length - 12} more.`), t.length === 0 && t.push("It names nothing to delete."), l(e.content) && t.push(`Reason given: ${l(e.content)}`), {
      title: `Ask relays to delete ${n.length + o.length === 1 ? "this" : `these ${n.length + o.length} things`}?`,
      warning: "A deletion can't be undone. Relays that honour it remove what is named, anywhere it was posted from, not only what you posted in this world. Some relays, and anyone who already has a copy, keep it.",
      lines: t
    };
  }
  if (e.kind === 10002) {
    const n = e.tags.filter((t) => t[0] === "r" && t[1]), o = n.slice(0, 20).map((t) => `${l(t[1], 120)}${t[2] === "read" ? " (read only)" : t[2] === "write" ? " (write only)" : ""}`);
    return n.length > 20 && o.push(`And ${n.length - 20} more.`), o.length === 0 && o.push("An empty list: no relays at all."), {
      title: "Replace the list of relays you use?",
      warning: "This replaces your whole relay list. Other apps look there to find your notes and to reach you, and BitLogin looks there when you take a site back. A list of relays you don't know could hide you, or what you do, from the people who follow you.",
      lines: o
    };
  }
  if (e.kind === 1) {
    const n = e.content.replace(/\s+/gu, " ").trim();
    return {
      title: "Post this note?",
      warning: "It's posted as you, in public: anyone who follows you can see it, wherever they read your notes.",
      lines: [n ? `"${n.length > 280 ? `${n.slice(0, 280)}…` : n}"` : "An empty note."]
    };
  }
  return { title: "Sign this?", warning: "BitLogin can't say what this does.", lines: [`Kind ${e.kind}`] };
}
function C(e, s) {
  return e.add ? { title: "Follow this account?", warning: "Your follow list is public, and every app you use reads it.", lines: [s(e.add)] } : { title: "Stop following this account?", warning: "Your follow list is public, and every app you use reads it.", lines: [s(e.remove ?? "")] };
}
const d = "bitlogin:refused", S = 20, R = 1440 * 60 * 1e3, _ = ["unlock", "sign-in", "site", "wait"];
function $(e, s) {
  try {
    const n = JSON.parse(e.getItem(d) ?? "[]");
    return Array.isArray(n) ? n.filter((o) => !!o && typeof o == "object" && typeof o.site == "string" && typeof o.why == "string" && o.why.length <= 300 && _.includes(o.fix) && typeof o.at == "number" && s - o.at < R && s - o.at >= 0 && (o.until === void 0 || typeof o.until == "number")).slice(0, S) : [];
  } catch {
    return [];
  }
}
function K(e = localStorage, s = Date.now()) {
  return $(e, s);
}
function G(e, s = localStorage, n = Date.now()) {
  try {
    const o = $(s, n).filter((t) => !(t.site === e.site && t.why === e.why));
    s.setItem(d, JSON.stringify([{ ...e, at: n }, ...o].slice(0, S)));
  } catch {
  }
}
function H(e = localStorage) {
  try {
    e.removeItem(d);
  } catch {
  }
}
export {
  T as B,
  L as T,
  F as a,
  U as b,
  P as c,
  Y as d,
  w as e,
  B as f,
  C as g,
  M as h,
  H as i,
  K as l,
  D as m,
  G as n,
  W as p,
  j as u,
  J as w
};
