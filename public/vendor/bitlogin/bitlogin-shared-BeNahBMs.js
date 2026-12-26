import { V as u, aS as i, K as l } from "./bitlogin-shared-B1eUgpPU.js";
const p = 27300, o = {
  /** The longest address a picture, or a banner, may have. */
  pictureChars: 300,
  /** The most that is said about someone, in their own words. */
  aboutChars: 280,
  /** How long a pass made here lasts, in seconds. NSWP's verifier allows twelve hours; this gives four. */
  passSec: 4 * 3600,
  /** A profile's content is not read past this many characters. */
  contentChars: 2e4
};
function c(e) {
  if (typeof e != "string" || e.length > o.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= o.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const b = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function h(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const r of e.slice(0, o.aboutChars * 8).normalize("NFC")) t += b(r.codePointAt(0)) ? " " : r;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, o.aboutChars).join("").trim();
}
function f(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, r = i(t.name), n = c(t.picture), s = c(t.banner), a = h(t.about);
  return !r && !n && !s && !a ? null : { ...r ? { name: r } : {}, ...n ? { picture: n } : {}, ...s ? { banner: s } : {}, ...a ? { about: a } : {} };
}
function m(e, t) {
  if (!u(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > o.contentChars) return null;
  let r;
  try {
    r = JSON.parse(e.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || Array.isArray(r)) return null;
  const n = r;
  return f({ name: i(n.display_name) || i(n.displayName) || n.name, picture: n.picture, banner: n.banner, about: n.about });
}
function g(e, t) {
  let r = null;
  for (const n of e)
    !u(n) || n.kind !== 0 || n.pubkey !== t || r && n.created_at <= r.at || (r = { at: n.created_at, profile: m(n, t) });
  return r?.profile ?? null;
}
const d = /^[0-9a-f]{64}$/u;
function C(e) {
  const t = l(e.site);
  if (!t || typeof e.session != "string" || !d.test(e.session) || e.session === e.identity) return null;
  const r = Math.floor(e.nowSeconds), n = f(e.profile) ?? {}, s = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(r + o.passSec)]
  ];
  return n.name && s.push(["name", n.name]), n.picture && s.push(["picture", n.picture]), n.banner && !e.guest && s.push(["banner", n.banner]), n.about && s.push(["about", n.about]), { kind: p, created_at: r, tags: s, content: "" };
}
export {
  o as P,
  h as a,
  C as b,
  c,
  g as n,
  m as p,
  f as r
};
