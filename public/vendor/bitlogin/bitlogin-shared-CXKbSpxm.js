import { S as ee, cQ as F, R as _, a as B, D as Y, d as x } from "./bitlogin-shared-r4iUVL75.js";
const X = (e) => e === ee ? "BitRelay" : new URL(e).host, le = 25e6, ce = 1e5;
function V(e) {
  const [a, s] = e >= 1e9 ? [1e9, "GB"] : e >= 1e6 ? [1e6, "MB"] : e >= 1e3 ? [1e3, "KB"] : [1, "bytes"], n = e / a;
  return `${n >= 10 ? Math.round(n) : Math.round(n * 10) / 10} ${s}`;
}
function N(e) {
  if (e === void 0) return "Try again tomorrow.";
  const a = Math.max(1, Math.ceil(e / 60));
  if (a < 60) return `Try again in ${a} ${a === 1 ? "minute" : "minutes"}.`;
  const s = Math.ceil(e / 3600);
  return `Try again in ${s} ${s === 1 ? "hour" : "hours"}.`;
}
function ue(e, a, s) {
  const n = X(e);
  switch (a.code) {
    case "room-full":
      return e === ee && a.room && a.room.of < le ? { words: `Your ${n} storage is full. Get more for free in My account, or delete something.`, more: !0 } : { words: `Your ${n} storage is full. Delete something, then try again.` };
    case "file-size": {
      if (!a.limit) return { words: `This file is too large for ${n}.` };
      const [o, i] = [V(s), V(a.limit)];
      return { words: `This file is ${o === i ? "just over " : ""}${o}. ${n} takes files up to ${i}.` };
    }
    case "daily-key":
      return { words: s > ce ? `${n} takes no more large files from you today. ${N(a.after)} Files under 100 KB may still go.` : `${n} takes no more files from you today. ${N(a.after)}` };
    case "daily-network":
      return { words: `Too many files were saved from the network you're on today. ${N(a.after)}` };
    case "daily-all":
      return { words: `${n} takes no more files from anyone today. ${N(a.after)}` };
    case "pool-full":
      return { words: `${n} has no space for new files right now. Try again later.` };
    case "busy":
      return { words: `${n} is still busy with this file. Try again in a minute.` };
    default:
      return null;
  }
}
const Q = (e) => e && /^\d{1,15}$/u.test(e) ? Number(e) : void 0, J = (e) => {
  const a = /^used=(\d{1,15});of=(\d{1,15})$/u.exec(e ?? "");
  return a ? { used: Number(a[1]), of: Number(a[2]) } : void 0;
};
function te(e) {
  const a = e.get("X-Reason-Code"), s = { room: J(e.get("X-Room")), today: J(e.get("X-Uploads-Today")), limit: Q(e.get("X-File-Limit")), after: Q(e.get("Retry-After")), ...a && /^[a-z-]{1,40}$/u.test(a) ? { code: a } : {} };
  return Object.fromEntries(Object.entries(s).filter(([, n]) => n !== void 0));
}
class u extends Error {
  constructor(a, s, n = "", o = {}, i = !1, v = !1, l = !1) {
    super(s), this.code = a, this.reason = n, this.says = o, this.failed = i, this.told = v, this.more = l, this.name = "BlossomError";
  }
}
const ae = (e) => Array.from(e, (a) => a.toString(16).padStart(2, "0")).join(""), fe = (e) => Uint8Array.from(e.match(/.{2}/gu) ?? [], (a) => Number.parseInt(a, 16)), $ = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function G(e) {
  return ae(new Uint8Array(await crypto.subtle.digest("SHA-256", $(e))));
}
async function de(e) {
  const a = crypto.getRandomValues(new Uint8Array(32)), s = crypto.getRandomValues(new Uint8Array(12)), n = await crypto.subtle.importKey("raw", $(a), "AES-GCM", !1, ["encrypt"]), o = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: $(s) }, n, $(e))), i = new Uint8Array(12 + o.length);
  return i.set(s, 0), i.set(o, 12), { sealed: i, key: ae(a) };
}
async function he(e, a) {
  if (e.length < 28 || !/^[0-9a-f]{64}$/u.test(a)) throw new u("mismatch", "That file can't be opened: it is not what was saved.");
  const s = await crypto.subtle.importKey("raw", $(fe(a)), "AES-GCM", !1, ["decrypt"]);
  try {
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: $(e.slice(0, 12)) }, s, $(e.slice(12))));
  } catch {
    throw new u("mismatch", "That file can't be opened: what the server holds is not what was saved.");
  }
}
const y = (e) => (e.headers.get("X-Reason") ?? "").slice(0, 200), C = (e) => ({ Authorization: `Nostr ${e}` });
let H = null;
function $e(e) {
  H = e;
}
async function T(e, a) {
  try {
    return H ? await H(e, a) : await fetch(e, { ...a, cache: "no-store", credentials: "omit", redirect: "follow", referrerPolicy: "no-referrer" });
  } catch {
    throw new u("network", "The file server couldn't be reached.");
  }
}
async function we(e, a, s) {
  let n;
  try {
    n = await T(`${e}/upload`, {
      method: "HEAD",
      headers: { "X-SHA-256": a.sha256, "X-Content-Length": String(a.size), "X-Content-Type": a.type, ...C(await s("upload", e, a.sha256)) }
    });
  } catch {
    return { state: "unreachable", reason: "" };
  }
  const o = y(n), i = te(n.headers);
  return n.ok ? { state: "free", reason: o, says: i } : n.status === 402 ? { state: "paid", reason: o, says: i, ...I(n) ? { invoice: I(n) } : {} } : n.status === 413 ? { state: "too-large", reason: o, says: i } : n.status === 415 ? { state: "media-only", reason: o, says: i } : n.status === 401 || n.status === 403 ? { state: "closed", reason: o, says: i } : { state: "unknown", reason: o, says: i };
}
function I(e) {
  const a = (e.headers.get("X-Lightning") ?? "").trim().toLowerCase();
  return a.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(a) ? a : "";
}
async function ye(e, a, s, n, o, i) {
  const v = async (m) => T(`${e}/upload`, {
    method: "PUT",
    headers: { "Content-Type": s, "X-SHA-256": n, ...C(await o("upload", e, n)), ...m ? { "X-Lightning": m } : {} },
    body: $(a)
  });
  let l = await v();
  if (l.status === 402) {
    const m = I(l);
    if (!m) throw new u("payment", "That server wants paying in a way BitLogin can't read here. Choose another server.", y(l));
    const L = i ? await i(m) : null;
    if (!L) throw new u("payment", "That server wants paying first, and it wasn't paid. Nothing was uploaded.", y(l));
    l = await v(L);
  }
  const f = te(l.headers), A = l.ok ? null : ue(e, f, a.length);
  if (A) {
    const m = f.code === "room-full" || f.code === "pool-full" ? "full" : f.code === "file-size" ? "too-large" : f.code === "busy" ? "refused" : "quota";
    throw new u(m, A.words, y(l), f, l.status >= 500, !0, !!A.more);
  }
  if (l.status === 413) throw new u("too-large", "That file is larger than the server takes.", y(l), f);
  if (l.status === 415) throw new u("kind", "That server takes only some kinds of file, often pictures and video. A private file is sealed, so a server can't see what kind it is: it needs a server that takes any file.", y(l));
  if (l.status === 429) throw new u("quota", "That server won't take more from you just now: a limit was reached.", y(l), f);
  if (l.status === 402) throw new u("payment", "The server did not accept the payment.", y(l));
  if (!l.ok) throw new u("refused", "The server would not take the file.", y(l), f, l.status >= 500);
  let k;
  try {
    k = await l.json();
  } catch {
    throw new u("mismatch", "The server's answer could not be read.");
  }
  if (k.sha256 !== n) throw new u("mismatch", "The server stored something other than what was sent.");
  return { url: typeof k.url == "string" && k.url.startsWith(`${e}/`) ? k.url : `${e}/${n}`, says: f };
}
async function me(e, a, s) {
  let n = await T(`${e}/${a}`, { method: "GET" });
  if ((n.status === 401 || n.status === 403) && s && (n = await T(`${e}/${a}`, { method: "GET", headers: C(await s("get", e, a)) })), n.status === 404) throw new u("not-found", "That server no longer has the file.");
  if (n.status === 402) throw new u("payment", "That server wants paying to hand the file back.", y(n));
  if (!n.ok) throw new u("refused", "The server would not hand the file over.", y(n), {}, n.status >= 500);
  const o = new Uint8Array(await n.arrayBuffer());
  if (await G(o) !== a) throw new u("mismatch", "The server handed back something other than the file.");
  return o;
}
async function pe(e, a) {
  try {
    return (await T(`${e}/${a}`, { method: "HEAD" })).status === 404;
  } catch {
    return !1;
  }
}
async function Te(e, a, s) {
  try {
    let n = await T(`${e}/${a}`, { method: "HEAD" });
    return (n.status === 401 || n.status === 403) && (n = await T(`${e}/${a}`, { method: "HEAD", headers: C(await s("get", e, a)) })), n.ok;
  } catch {
    return !1;
  }
}
async function Z(e, a, s) {
  try {
    const n = await T(`${e}/${a}`, { method: "DELETE", headers: C(await s("delete", e, a)) });
    return n.ok || n.status === 404;
  } catch {
    return !1;
  }
}
const ge = 45e3, ve = 8e3, ne = "Your files are being changed in another tab, so nothing was changed here. Try again in a moment.";
async function re(e, a) {
  const s = typeof navigator > "u" ? void 0 : navigator.locks;
  if (!s || !e) return a();
  let n = !1;
  return s.request(`bitlogin:drive:${e}`, { signal: AbortSignal.timeout(ge) }, () => (n = !0, a())).catch((i) => {
    throw n ? i : new B(ne);
  });
}
function ke(e, a = {}) {
  let s = { folders: [], settings: { autoPaySats: 0 }, offline: !1, unsaved: !1 }, n = 0, o = F([]), i = [], v = !1, l = [], f = !1, A = 0;
  const k = "Your folders couldn't be read from your relays, so nothing was changed. Try again when they answer.", m = async () => {
    const t = o.folders().filter((c) => c.at > 0), r = await e.load();
    if (r.offline && t.some((c) => !r.folders.some((p) => p.id === c.id))) throw new B(k);
    n++, s = r, f ||= !s.offline, s.offline || A++, o = F(s.folders);
  }, L = async () => {
    const t = o.takeChanges();
    t.save.length === 0 && t.remove.length === 0 || (s = await e.save({ save: t.save, remove: t.remove }));
  };
  let j = Promise.resolve();
  const O = (t) => {
    const r = j.then(async () => re(await e.pubkey?.(), t));
    return j = r.catch(() => {
    }), r;
  }, z = () => {
    if (!f && !s.folders.some((t) => t.id === _) && o.folder(_).at > 0) throw new B(k);
  }, q = async (t, r) => {
    await m();
    try {
      const c = t();
      return z(), r?.(), await L(), c;
    } catch (c) {
      throw o = F(s.folders), c;
    }
  }, b = (t) => O(() => q(t)), M = /* @__PURE__ */ new Map(), se = async (t, r, c, p) => {
    await O(async () => {
      await m();
      try {
        p([i[0]]), z();
      } finally {
        o = F(s.folders);
      }
    }), M.set(t, (M.get(t) ?? 0) + 1);
    const d = r ? i : (await Promise.all(i.map(async (h) => await pe(h, t) ? h : ""))).filter(Boolean), U = A;
    let S = [], P = !1;
    const R = async () => {
      if (P || !(r || A > U) || M.get(t) > 1 || o.names(t)) return;
      const h = Promise.all(S.filter((w) => d.includes(w)).map((w) => Z(w, t, e.auth)));
      await Promise.race([h, new Promise((w) => setTimeout(w, ve))]);
    };
    try {
      S = await c();
      let h = !1;
      return await O(async () => {
        h = !0;
        try {
          return await q(() => p(S), () => void (P = !0));
        } catch (w) {
          throw await R(), w;
        }
      }).catch(async (w) => {
        throw h || await R(), w;
      });
    } finally {
      const h = M.get(t) - 1;
      h ? M.set(t, h) : M.delete(t);
    }
  }, oe = (t) => async (r) => {
    const c = await a.payer?.quote(r).catch(() => null);
    return !c || !(c.sats <= s.settings.autoPaySats) && !await a.confirmPay?.(c.sats, t) ? null : c.pay();
  }, W = async (t) => {
    await Promise.all(t.flatMap((r) => r.servers.map((c) => Z(c, r.sha256, e.auth))));
  };
  return {
    /**
     * Read the folders. The account's own server list is read by `loadServers`, which a page may ask for behind them;
     * the servers people use by `rank`, where one is chosen.
     */
    async open(t = {}) {
      return n++, s = await e.load(), f ||= !s.offline, o = F(s.folders), t.servers !== !1 && await this.loadServers(), s;
    },
    /** The account's own server list. Until it is read, nothing is uploaded. */
    async loadServers() {
      try {
        i = (await e.servers()).mine, v = !0;
      } catch {
      }
      return i;
    },
    /** The account's own server list was read, so it may be changed. */
    serversRead: () => v,
    /** What the browser holds, shown at once while `open` reads relays. Nothing is written from it. */
    async peek() {
      if (!e.peek) return null;
      const [t, r] = [s, n], c = await e.peek();
      return s !== t || n !== r ? null : (s = c, o = F(s.folders), s);
    },
    /** The servers people use, for the screen where a server is chosen. */
    async rank() {
      return l = (await e.servers(!0).catch(() => ({ mine: i, ranked: [] }))).ranked, l.filter((r) => !i.includes(r.server));
    },
    state: () => s,
    drive: () => o,
    servers: () => [...i],
    ranked: () => l.filter((t) => !i.includes(t.server)),
    /** Whether a server would take a file from this account, and whether it wants paying: asked with a small pretend file. */
    async check(t) {
      const r = x(t);
      return r ? we(r, { sha256: await G(new TextEncoder().encode(`bitlogin-check:${r}`)), size: 1024, type: "application/octet-stream" }, e.auth) : { state: "unreachable", reason: "" };
    },
    /** Use these servers, most trusted first: published as the account's server list (BUD-03). */
    async setServers(t) {
      const r = [...new Set(t.map(x).filter(Boolean))].slice(0, Y.servers);
      if (r.length === 0) throw new B("Choose at least one file server.");
      if (!v) throw new B("Your server list couldn't be read from your relays, so it can't be changed now. Try again when they answer.");
      return i = await e.setServers(r), i;
    },
    async setAutoPay(t) {
      s = await e.save({ settings: { autoPaySats: t } });
    },
    /**
     * Save a file into a folder: sealed first if private, uploaded to the first server, and to a second where there is
     * one. The folder by its id, or found (or made) in the Drive as it is when the file is added: asked before the
     * upload too, so that one that can't be used is refused first.
     */
    async put(t, r, c) {
      if (i.length === 0) throw new B("Choose a file server first.");
      if (r.bytes.length > Y.fileBytes) throw new B("That file is larger than 50 MB, which is the most this can save.");
      const p = () => typeof t == "string" ? t : t(o);
      o.folder(p());
      const d = c.private ? await de(r.bytes) : null, U = d ? d.sealed : r.bytes, S = await G(U), P = d ? "application/octet-stream" : r.type || "application/octet-stream", R = [], w = await se(S, !!d, async () => {
        const E = [];
        let g = null, K = "";
        for (const D of i) {
          if (E.length >= 2) break;
          try {
            await ye(D, U, P, S, e.auth, oe(D)), E.push(D);
          } catch (ie) {
            if (g instanceof u && g.told) continue;
            g = ie, K = D;
          }
        }
        if (E.length === 0) throw g instanceof Error ? g : new u("refused", "No server would take the file.");
        return g instanceof u && g.told && R.push({ held: E.map(X), server: X(K), why: g.message, ...g.more ? { more: !0 } : {} }), E;
      }, (E) => o.addFile(p(), { name: r.name, sha256: S, size: U.length, type: r.type || "application/octet-stream", servers: E, ...d ? { key: d.key } : {} }));
      return R[0] && c.missed?.(R[0]), w;
    },
    /** A file's bytes, as its owner saved them: fetched from whichever of its servers still has it, checked, and opened. */
    async get(t) {
      const { file: r } = o.find(t);
      let c = null;
      for (const p of r.servers)
        try {
          const d = await me(p, r.sha256, e.auth);
          return { name: r.name, type: r.type, bytes: r.key ? await he(d, r.key) : d };
        } catch (d) {
          c = d;
        }
      throw c instanceof Error ? c : new u("not-found", "No server has that file any more.");
    },
    /** Where anyone can fetch a public file. Null for a private one: its bytes mean nothing without its key. */
    link(t) {
      const { file: r } = o.find(t);
      return r.key ? null : `${r.servers[0]}/${r.sha256}`;
    },
    async newFolder(t, r) {
      return b(() => o.createFolder(t, r));
    },
    async worldFolder(t) {
      return b(() => o.worldFolder(t));
    },
    async rename(t, r) {
      await b(() => "file" in t ? o.renameFile(t.file, r) : o.renameFolder(t.folder, r));
    },
    async move(t, r) {
      await b(() => "file" in t ? o.moveFile(t.file, r) : o.moveFolder(t.folder, r));
    },
    async copy(t, r) {
      return b(() => o.copyFile(t, r));
    },
    /** Remove a file or a folder. The index first, so it is gone for the person; then the bytes, from their servers. */
    async remove(t) {
      const r = await b(() => "file" in t ? [o.deleteFile(t.file)].filter((c) => !!c) : o.deleteFolder(t.folder));
      await W(r);
    },
    /** What a site took off its list of one of its worlds: back on it, or gone for good. */
    async restoreWorld(t) {
      await b(() => o.restoreWorld(t.site, t.key));
    },
    async deleteRemovedWorld(t) {
      await W(await b(() => o.deleteRemovedWorld(t.site, t.key)));
    },
    usage: () => o.usage(),
    ROOT: _
  };
}
const Ae = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BUSY: ne,
  createFiles: ke,
  inTurn: re
}, Symbol.toStringTag, { value: "Module" }));
export {
  u as B,
  ne as a,
  de as b,
  ke as c,
  me as d,
  X as e,
  we as f,
  Z as g,
  Te as h,
  re as i,
  $e as j,
  Ae as k,
  he as o,
  G as s,
  ye as u
};
