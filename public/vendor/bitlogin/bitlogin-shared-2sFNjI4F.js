import { v as u } from "./bitlogin-shared-PoPVOL8o.js";
import { az as i, y as l } from "./bitlogin-shared-BFCcnf05.js";
const p = 27300, s = {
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
  if (typeof e != "string" || e.length > s.pictureChars) return "";
  try {
    const t = new URL(e);
    return t.protocol !== "https:" || t.username || t.password || !t.hostname.includes(".") ? "" : t.href.length <= s.pictureChars ? t.href : "";
  } catch {
    return "";
  }
}
const b = (e) => e <= 31 || e >= 127 && e <= 159 || e >= 8203 && e <= 8207 || e >= 8232 && e <= 8239 || e >= 8288 && e <= 8303 || e === 65279;
function h(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const r of e.slice(0, s.aboutChars * 8).normalize("NFC")) t += b(r.codePointAt(0)) ? " " : r;
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, s.aboutChars).join("").trim();
}
function f(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, r = i(t.name), n = c(t.picture), o = c(t.banner), a = h(t.about);
  return !r && !n && !o && !a ? null : { ...r ? { name: r } : {}, ...n ? { picture: n } : {}, ...o ? { banner: o } : {}, ...a ? { about: a } : {} };
}
function m(e, t) {
  if (!u(e) || e.kind !== 0 || e.pubkey !== t || e.content.length > s.contentChars) return null;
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
function C(e, t) {
  let r = null;
  for (const n of e)
    !u(n) || n.kind !== 0 || n.pubkey !== t || r && n.created_at <= r.at || (r = { at: n.created_at, profile: m(n, t) });
  return r?.profile ?? null;
}
const d = /^[0-9a-f]{64}$/u;
function P(e) {
  const t = l(e.site);
  if (!t || typeof e.session != "string" || !d.test(e.session) || e.session === e.identity) return null;
  const r = Math.floor(e.nowSeconds), n = f(e.profile) ?? {}, o = [
    ["nswp:session", e.session],
    ["nswp:origin", t],
    ...e.guest ? [["nswp:guest", "1"]] : [],
    ["expiration", String(r + s.passSec)]
  ];
  return n.name && o.push(["name", n.name]), n.picture && o.push(["picture", n.picture]), n.banner && !e.guest && o.push(["banner", n.banner]), n.about && o.push(["about", n.about]), { kind: p, created_at: r, tags: o, content: "" };
}
export {
  s as P,
  h as a,
  P as b,
  c,
  C as n,
  m as p,
  f as r
};
