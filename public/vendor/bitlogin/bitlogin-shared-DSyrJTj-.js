import { V as p, aP as U, K as S, aR as k, a3 as g, ec as R, d as L, D as M } from "./bitlogin-shared-B1eUgpPU.js";
const B = !1, b = 27305, v = 37312, T = "nswp-devices-out", A = 30 * 86400, J = "Do this from your phone.", P = 200, m = /^[0-9a-f]{64}$/u, f = (r, e) => {
  const t = r.filter((s) => Array.isArray(s) && s[0] === e);
  return t.length === 1 && typeof t[0][1] == "string" ? t[0][1] : null;
};
function W(r) {
  return {
    kind: b,
    created_at: Math.floor(Date.now() / 1e3),
    tags: [["nswp:device", r.device], ["nswp:origin", r.origin], ["expiration", String(Math.floor(r.expires))], ...r.label ? [["nswp:label", r.label.slice(0, 48)]] : []],
    content: ""
  };
}
function Y(r, e) {
  const t = r;
  if (!t || typeof t != "object" || t.kind !== b || !Array.isArray(t.tags)) return { ok: !1, why: "not a device grant" };
  if (!p(t)) return { ok: !1, why: "not signed" };
  if (e.identity && t.pubkey !== e.identity) return { ok: !1, why: "another account's" };
  const s = f(t.tags, "nswp:device"), n = f(t.tags, "nswp:origin"), a = Number(f(t.tags, "expiration"));
  if (!s || !m.test(s) || s !== e.device || s === t.pubkey) return { ok: !1, why: "another device's" };
  const i = n ? U(n) : "", o = S(e.site);
  return !n || !o || !(n === o || i && i === n && k(o, i)) ? { ok: !1, why: "another site's" } : !Number.isSafeInteger(a) || a <= e.now || a - t.created_at > A || t.created_at > e.now + 120 ? { ok: !1, why: "out of date" } : { ok: !0, identity: t.pubkey, origin: n, expires: a };
}
function q(r, e) {
  const t = r;
  return !t || t.kind !== v || t.pubkey !== e || !Array.isArray(t.tags) || f(t.tags, "d") !== T || !p(t) ? [] : t.tags.filter((s) => s[0] === "nswp:device" && typeof s[1] == "string" && m.test(s[1]) && Number.isSafeInteger(Number(s[2]))).map((s) => ({ device: s[1], before: Number(s[2]) }));
}
function z(r, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of [...r, ...e]) m.test(n.device) && Number.isSafeInteger(n.before) && t.set(n.device, Math.max(t.get(n.device) ?? 0, n.before));
  const s = [...t].sort((n, a) => a[1] - n[1]).slice(0, P);
  return { kind: v, created_at: Math.floor(Date.now() / 1e3), tags: [["d", T], ...s.map(([n, a]) => ["nswp:device", n, String(a)])], content: "" };
}
const X = (r, e, t) => r.some((s) => s.device === e && s.before >= t);
function Q(r, e, t, s) {
  const n = r;
  if (!n || n.kind !== b || !Array.isArray(n.tags) || !p(n)) return !1;
  const a = Number(f(n.tags, "expiration"));
  return f(n.tags, "nswp:device") === e && e !== n.pubkey && f(n.tags, "nswp:origin") === t && Number.isSafeInteger(a) && a > s && a - n.created_at <= A;
}
const Z = "Do this on BitLogin's own page.", V = 20, _ = ["lud16", "lud06", "nip05"], y = (r) => {
  try {
    const e = JSON.parse(r);
    return e && typeof e == "object" && !Array.isArray(e) ? e : null;
  } catch {
    return null;
  }
};
function ee(r, e) {
  const t = y(r), s = y(e);
  if (!t || !s) return null;
  for (const n of _)
    n in s ? t[n] = s[n] : delete t[n];
  return JSON.stringify(t);
}
function te(r, e) {
  const t = y(r), s = y(e);
  return !t || !s ? !1 : _.every((n) => JSON.stringify(t[n]) === JSON.stringify(s[n]));
}
const E = (r) => {
  if (typeof r != "string") return "";
  try {
    const e = new URL(r.trim());
    return e.protocol === "wss:" || e.protocol === "ws:" ? `${e.protocol}//${e.host.toLowerCase()}${e.pathname.replace(/\/+$/u, "")}` : "";
  } catch {
    return "";
  }
}, h = { added: 4, listed: 24 };
function ne(r, e) {
  const t = (o) => o.filter((c) => c[0] === "r").map((c) => `${E(c[1]) || String(c[1])} ${c[2] ?? ""}`), s = t(e), n = t(r);
  if (n.length < s.length || s.some((o, c) => n[c] !== o)) return !1;
  const a = n.slice(s.length);
  if (a.length === 0) return !0;
  const i = new Set(s.map((o) => o.split(" ")[0]));
  return a.length <= h.added && s.length < h.listed && n.length <= h.listed && a.every((o) => !!E(o.split(" ")[0]) && !i.has(o.split(" ")[0]));
}
function re(r) {
  const e = [];
  for (const t of r)
    if (!(t[0] === g || t[0] === "k")) {
      if (t[0] !== "e" || typeof t[1] != "string" || !/^[0-9a-f]{64}$/u.test(t[1])) return null;
      e.includes(t[1]) || e.push(t[1]);
    }
  return e.length > 0 && e.length <= V ? e : null;
}
function se(r, e) {
  return r.pubkey !== e.me || R(r.kind) !== "ordinary" || !p(r) ? !1 : r.tags.filter((s) => s[0] === g).map((s) => S(s[1])).some((s) => !!s && (s === e.site || !!e.family && k(s, e.family)));
}
function oe(r, e, t, s) {
  const n = [...new Set(r.map((i) => i.kind))].sort((i, o) => i - o), a = typeof e == "string" ? e.replace(/\s+/gu, " ").trim().slice(0, 200) : "";
  return { kind: 5, created_at: Math.floor(s), tags: [...r.map((i) => ["e", i.id]), ...n.map((i) => ["k", String(i)]), [g, t]], content: a };
}
function ae(r) {
  const e = r.content.replace(/\s+/gu, " ").trim(), t = [...e].length > 80 ? `${[...e].slice(0, 80).join("")}…` : e;
  return r.kind === 7 ? `A reaction: ${t || "+"}` : t ? `"${t}"` : `A note of kind ${r.kind}, with no words`;
}
const C = ["authorization", "content-type", "x-sha-256", "x-content-length", "x-content-type"], N = ["x-reason", "x-reason-code", "x-room", "x-uploads-today", "x-file-limit", "retry-after"], $ = 302, O = M.fileBytes + 1024, j = 64 * 1024, D = 1e4, I = (r) => r === "HEAD" || r === "DELETE";
function F(r, e) {
  const t = r;
  if (!t || typeof t != "object" || typeof t.url != "string" || !t.headers || typeof t.headers != "object") return null;
  const s = t.url.lastIndexOf("/"), [n, a] = [t.url.slice(0, s), t.url.slice(s + 1)];
  if (!n || L(n) !== n || !e && !n.startsWith("https://")) return null;
  const i = a === "upload";
  if (!i && !/^[0-9a-f]{64}$/u.test(a)) return null;
  const o = t.method;
  if (o !== "HEAD" && !(i ? o === "PUT" : o === "GET" || o === "DELETE")) return null;
  const c = {};
  for (const [d, l] of Object.entries(t.headers)) {
    if (!C.includes(d) || typeof l != "string" || l.length > 16384) return null;
    c[d] = l;
  }
  const u = o === "PUT";
  return u !== t.body instanceof Uint8Array || u && t.body.length > O ? null : { method: o, url: t.url, headers: c, ...u ? { body: t.body } : {} };
}
async function ie(r, e, t, s = D) {
  const n = F(r, t);
  if (!n) return null;
  const a = new AbortController(), i = I(n.method) ? setTimeout(() => a.abort(), s) : void 0;
  try {
    const o = await e(n.url, {
      method: n.method,
      headers: n.headers,
      ...n.body ? { body: n.body } : {},
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      // Never sent on to another address, a file that is fetched neither: the person chose this one.
      redirect: "manual",
      signal: a.signal
    });
    if (o.type === "opaqueredirect" || o.status >= 300 && o.status < 400) return { status: $, headers: {}, body: new Uint8Array(0) };
    const c = {};
    for (const d of N) {
      const l = o.headers.get(d);
      l !== null && (c[d] = l.slice(0, 1e3));
    }
    const u = await G(o, n.method === "GET" ? O : j);
    return u ? { status: o.status, headers: c, body: u } : null;
  } catch {
    return null;
  } finally {
    clearTimeout(i);
  }
}
async function G(r, e) {
  const t = r.body?.getReader();
  if (!t) return new Uint8Array(0);
  const s = [];
  let n = 0;
  for (; ; ) {
    const { done: o, value: c } = await t.read();
    if (o) break;
    if (n += c.length, n > e)
      return t.cancel().catch(() => {
      }), null;
    s.push(c);
  }
  const a = new Uint8Array(n);
  let i = 0;
  for (const o of s)
    a.set(o, i), i += o.length;
  return a;
}
function H(r) {
  const e = r;
  if (!e || typeof e != "object" || !Number.isInteger(e.status) || e.status < 200 || e.status > 599 || !(e.body instanceof Uint8Array) || !e.headers || typeof e.headers != "object") return null;
  const t = new Headers();
  for (const s of N) {
    const n = e.headers[s];
    typeof n == "string" && t.set(s, n);
  }
  return new Response([204, 205, 304].includes(e.status) ? null : e.body, { status: e.status, headers: t });
}
function ce(r, e, t, s = D) {
  const n = /* @__PURE__ */ new Map();
  return {
    heard(a, i) {
      typeof a == "string" && n.get(a)?.(H(i));
    },
    async fetch(a, i) {
      if (!await t(a.slice(0, a.lastIndexOf("/"))).catch(() => !1)) throw new TypeError("Not one of this person's file servers, or not allowed.");
      const o = crypto.randomUUID(), c = Object.fromEntries([...new Headers(i.headers)]), u = i.body instanceof ArrayBuffer ? new Uint8Array(i.body) : ArrayBuffer.isView(i.body) ? new Uint8Array(i.body.buffer, i.body.byteOffset, i.body.byteLength) : void 0;
      let d;
      try {
        const l = await new Promise((w) => {
          n.set(o, w), d = setTimeout(() => w(null), I(i.method) ? Math.min(s, e) : e), r(o, { method: i.method ?? "GET", url: a, headers: c, ...u ? { body: u } : {} });
        });
        if (!l) throw new TypeError("The file server couldn't be reached.");
        return l;
      } finally {
        clearTimeout(d), n.delete(o);
      }
    }
  };
}
const x = "bitlogin:session-public:v1";
function ue(r) {
  if (!r) return null;
  try {
    const e = JSON.parse(r);
    return typeof e.pubkey != "string" || typeof e.npub != "string" ? null : {
      pubkey: e.pubkey,
      npub: e.npub,
      ...typeof e.name == "string" && e.name ? { name: e.name } : {},
      ...e.wordsUnsaved === !0 ? { wordsUnsaved: !0 } : {}
    };
  } catch {
    return null;
  }
}
const le = "bitlogin-signer:v1";
async function de(r, e) {
  try {
    const t = {
      pubkey: e.pubkey,
      npub: e.npub,
      ...e.name ? { name: e.name } : {},
      ...e.wordsUnsaved ? { wordsUnsaved: !0 } : {}
    };
    await r.set(x, JSON.stringify(t));
  } catch {
  }
}
async function fe(r) {
  try {
    await r.delete(x);
  } catch {
  }
}
export {
  T as D,
  J as F,
  x as P,
  le as S,
  Z as V,
  Q as a,
  Y as b,
  ie as c,
  re as d,
  v as e,
  z as f,
  fe as g,
  V as h,
  X as i,
  se as j,
  ee as k,
  ae as l,
  oe as m,
  W as n,
  ce as o,
  ue as p,
  te as q,
  q as r,
  de as s,
  ne as t,
  B as u,
  A as v
};
