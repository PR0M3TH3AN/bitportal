import { cL as S, R as M, a as T, D as q, d as G } from "./bitlogin-shared-B1eUgpPU.js";
const W = (e) => e && /^\d{1,15}$/u.test(e) ? Number(e) : void 0, x = (e) => {
  const n = /^used=(\d{1,15});of=(\d{1,15})$/u.exec(e ?? "");
  return n ? { used: Number(n[1]), of: Number(n[2]) } : void 0;
};
function F(e) {
  const n = e.get("X-Reason-Code"), o = { room: x(e.get("X-Room")), today: x(e.get("X-Uploads-Today")), limit: W(e.get("X-File-Limit")), after: W(e.get("Retry-After")), ...n && /^[a-z-]{1,40}$/u.test(n) ? { code: n } : {} };
  return Object.fromEntries(Object.entries(o).filter(([, r]) => r !== void 0));
}
class d extends Error {
  constructor(n, o, r = "", s = {}, i = !1) {
    super(o), this.code = n, this.reason = r, this.says = s, this.failed = i, this.name = "BlossomError";
  }
}
const Y = (e) => Array.from(e, (n) => n.toString(16).padStart(2, "0")).join(""), te = (e) => Uint8Array.from(e.match(/.{2}/gu) ?? [], (n) => Number.parseInt(n, 16)), g = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function O(e) {
  return Y(new Uint8Array(await crypto.subtle.digest("SHA-256", g(e))));
}
async function ae(e) {
  const n = crypto.getRandomValues(new Uint8Array(32)), o = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.importKey("raw", g(n), "AES-GCM", !1, ["encrypt"]), s = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: g(o) }, r, g(e))), i = new Uint8Array(12 + s.length);
  return i.set(o, 0), i.set(s, 12), { sealed: i, key: Y(n) };
}
async function ne(e, n) {
  if (e.length < 28 || !/^[0-9a-f]{64}$/u.test(n)) throw new d("mismatch", "That file can't be opened: it is not what was saved.");
  const o = await crypto.subtle.importKey("raw", g(te(n)), "AES-GCM", !1, ["decrypt"]);
  try {
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: g(e.slice(0, 12)) }, o, g(e.slice(12))));
  } catch {
    throw new d("mismatch", "That file can't be opened: what the server holds is not what was saved.");
  }
}
const y = (e) => (e.headers.get("X-Reason") ?? "").slice(0, 200), R = (e) => ({ Authorization: `Nostr ${e}` });
let X = null;
function fe(e) {
  X = e;
}
async function b(e, n) {
  try {
    return X ? await X(e, n) : await fetch(e, { ...n, cache: "no-store", credentials: "omit", redirect: "follow", referrerPolicy: "no-referrer" });
  } catch {
    throw new d("network", "The file server couldn't be reached.");
  }
}
async function re(e, n, o) {
  let r;
  try {
    r = await b(`${e}/upload`, {
      method: "HEAD",
      headers: { "X-SHA-256": n.sha256, "X-Content-Length": String(n.size), "X-Content-Type": n.type, ...R(await o("upload", e, n.sha256)) }
    });
  } catch {
    return { state: "unreachable", reason: "" };
  }
  const s = y(r), i = F(r.headers);
  return r.ok ? { state: "free", reason: s, says: i } : r.status === 402 ? { state: "paid", reason: s, says: i, ...D(r) ? { invoice: D(r) } : {} } : r.status === 413 ? { state: "too-large", reason: s, says: i } : r.status === 415 ? { state: "media-only", reason: s, says: i } : r.status === 401 || r.status === 403 ? { state: "closed", reason: s, says: i } : { state: "unknown", reason: s, says: i };
}
function D(e) {
  const n = (e.headers.get("X-Lightning") ?? "").trim().toLowerCase();
  return n.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(n) ? n : "";
}
async function se(e, n, o, r, s, i) {
  const A = async (p) => b(`${e}/upload`, {
    method: "PUT",
    headers: { "Content-Type": o, "X-SHA-256": r, ...R(await s("upload", e, r)), ...p ? { "X-Lightning": p } : {} },
    body: g(n)
  });
  let l = await A();
  if (l.status === 402) {
    const p = D(l);
    if (!p) throw new d("payment", "That server wants paying in a way BitLogin can't read here. Choose another server.", y(l));
    const E = i ? await i(p) : null;
    if (!E) throw new d("payment", "That server wants paying first, and it wasn't paid. Nothing was uploaded.", y(l));
    l = await A(E);
  }
  if (l.status === 413) throw new d("too-large", "That file is larger than the server takes.", y(l), F(l.headers));
  if (l.status === 415) throw new d("kind", "That server takes only some kinds of file, often pictures and video. A private file is sealed, so a server can't see what kind it is: it needs a server that takes any file.", y(l));
  if (l.status === 429) throw new d("quota", "That server won't take more from you just now: a limit was reached.", y(l), F(l.headers));
  if (l.status === 402) throw new d("payment", "The server did not accept the payment.", y(l));
  if (!l.ok) throw new d("refused", "The server would not take the file.", y(l), F(l.headers), l.status >= 500);
  let m;
  try {
    m = await l.json();
  } catch {
    throw new d("mismatch", "The server's answer could not be read.");
  }
  if (m.sha256 !== r) throw new d("mismatch", "The server stored something other than what was sent.");
  return { url: typeof m.url == "string" && m.url.startsWith(`${e}/`) ? m.url : `${e}/${r}`, says: F(l.headers) };
}
async function oe(e, n, o) {
  let r = await b(`${e}/${n}`, { method: "GET" });
  if ((r.status === 401 || r.status === 403) && o && (r = await b(`${e}/${n}`, { method: "GET", headers: R(await o("get", e, n)) })), r.status === 404) throw new d("not-found", "That server no longer has the file.");
  if (r.status === 402) throw new d("payment", "That server wants paying to hand the file back.", y(r));
  if (!r.ok) throw new d("refused", "The server would not hand the file over.", y(r), {}, r.status >= 500);
  const s = new Uint8Array(await r.arrayBuffer());
  if (await O(s) !== n) throw new d("mismatch", "The server handed back something other than the file.");
  return s;
}
async function ie(e, n) {
  try {
    return (await b(`${e}/${n}`, { method: "HEAD" })).status === 404;
  } catch {
    return !1;
  }
}
async function he(e, n, o) {
  try {
    let r = await b(`${e}/${n}`, { method: "HEAD" });
    return (r.status === 401 || r.status === 403) && (r = await b(`${e}/${n}`, { method: "HEAD", headers: R(await o("get", e, n)) })), r.ok;
  } catch {
    return !1;
  }
}
async function K(e, n, o) {
  try {
    const r = await b(`${e}/${n}`, { method: "DELETE", headers: R(await o("delete", e, n)) });
    return r.ok || r.status === 404;
  } catch {
    return !1;
  }
}
const ce = 45e3, le = 8e3, V = "Your files are being changed in another tab, so nothing was changed here. Try again in a moment.";
async function J(e, n) {
  const o = typeof navigator > "u" ? void 0 : navigator.locks;
  if (!o || !e) return n();
  let r = !1;
  return o.request(`bitlogin:drive:${e}`, { signal: AbortSignal.timeout(ce) }, () => (r = !0, n())).catch((i) => {
    throw r ? i : new T(V);
  });
}
function ue(e, n = {}) {
  let o = { folders: [], settings: { autoPaySats: 0 }, offline: !1, unsaved: !1 }, r = 0, s = S([]), i = [], A = !1, l = [], m = !1, p = 0;
  const E = "Your folders couldn't be read from your relays, so nothing was changed. Try again when they answer.", H = async () => {
    const t = s.folders().filter((c) => c.at > 0), a = await e.load();
    if (a.offline && t.some((c) => !a.folders.some((w) => w.id === c.id))) throw new T(E);
    r++, o = a, m ||= !o.offline, o.offline || p++, s = S(o.folders);
  }, Q = async () => {
    const t = s.takeChanges();
    t.save.length === 0 && t.remove.length === 0 || (o = await e.save({ save: t.save, remove: t.remove }));
  };
  let L = Promise.resolve();
  const U = (t) => {
    const a = L.then(async () => J(await e.pubkey?.(), t));
    return L = a.catch(() => {
    }), a;
  }, _ = () => {
    if (!m && !o.folders.some((t) => t.id === M) && s.folder(M).at > 0) throw new T(E);
  }, j = async (t, a) => {
    await H();
    try {
      const c = t();
      return _(), a?.(), await Q(), c;
    } catch (c) {
      throw s = S(o.folders), c;
    }
  }, v = (t) => U(() => j(t)), $ = /* @__PURE__ */ new Map(), Z = async (t, a, c, w) => {
    await U(async () => {
      await H();
      try {
        w([i[0]]), _();
      } finally {
        s = S(o.folders);
      }
    }), $.set(t, ($.get(t) ?? 0) + 1);
    const f = a ? i : (await Promise.all(i.map(async (u) => await ie(u, t) ? u : ""))).filter(Boolean), B = p;
    let k = [], C = !1;
    const N = async () => {
      if (C || !(a || p > B) || $.get(t) > 1 || s.names(t)) return;
      const u = Promise.all(k.filter((h) => f.includes(h)).map((h) => K(h, t, e.auth)));
      await Promise.race([u, new Promise((h) => setTimeout(h, le))]);
    };
    try {
      k = await c();
      let u = !1;
      return await U(async () => {
        u = !0;
        try {
          return await j(() => w(k), () => void (C = !0));
        } catch (h) {
          throw await N(), h;
        }
      }).catch(async (h) => {
        throw u || await N(), h;
      });
    } finally {
      const u = $.get(t) - 1;
      u ? $.set(t, u) : $.delete(t);
    }
  }, ee = (t) => async (a) => {
    const c = await n.payer?.quote(a).catch(() => null);
    return !c || !(c.sats <= o.settings.autoPaySats) && !await n.confirmPay?.(c.sats, t) ? null : c.pay();
  }, I = async (t) => {
    await Promise.all(t.flatMap((a) => a.servers.map((c) => K(c, a.sha256, e.auth))));
  };
  return {
    /**
     * Read the folders. The account's own server list is read by `loadServers`, which a page may ask for behind them;
     * the servers people use by `rank`, where one is chosen.
     */
    async open(t = {}) {
      return r++, o = await e.load(), m ||= !o.offline, s = S(o.folders), t.servers !== !1 && await this.loadServers(), o;
    },
    /** The account's own server list. Until it is read, nothing is uploaded. */
    async loadServers() {
      try {
        i = (await e.servers()).mine, A = !0;
      } catch {
      }
      return i;
    },
    /** The account's own server list was read, so it may be changed. */
    serversRead: () => A,
    /** What the browser holds, shown at once while `open` reads relays. Nothing is written from it. */
    async peek() {
      if (!e.peek) return null;
      const [t, a] = [o, r], c = await e.peek();
      return o !== t || r !== a ? null : (o = c, s = S(o.folders), o);
    },
    /** The servers people use, for the screen where a server is chosen. */
    async rank() {
      return l = (await e.servers(!0).catch(() => ({ mine: i, ranked: [] }))).ranked, l.filter((a) => !i.includes(a.server));
    },
    state: () => o,
    drive: () => s,
    servers: () => [...i],
    ranked: () => l.filter((t) => !i.includes(t.server)),
    /** Whether a server would take a file from this account, and whether it wants paying: asked with a small pretend file. */
    async check(t) {
      const a = G(t);
      return a ? re(a, { sha256: await O(new TextEncoder().encode(`bitlogin-check:${a}`)), size: 1024, type: "application/octet-stream" }, e.auth) : { state: "unreachable", reason: "" };
    },
    /** Use these servers, most trusted first: published as the account's server list (BUD-03). */
    async setServers(t) {
      const a = [...new Set(t.map(G).filter(Boolean))].slice(0, q.servers);
      if (a.length === 0) throw new T("Choose at least one file server.");
      if (!A) throw new T("Your server list couldn't be read from your relays, so it can't be changed now. Try again when they answer.");
      return i = await e.setServers(a), i;
    },
    async setAutoPay(t) {
      o = await e.save({ settings: { autoPaySats: t } });
    },
    /**
     * Save a file into a folder: sealed first if private, uploaded to the first server, and to a second where there is
     * one. The folder by its id, or found (or made) in the Drive as it is when the file is added: asked before the
     * upload too, so that one that can't be used is refused first.
     */
    async put(t, a, c) {
      if (i.length === 0) throw new T("Choose a file server first.");
      if (a.bytes.length > q.fileBytes) throw new T("That file is larger than 50 MB, which is the most this can save.");
      const w = () => typeof t == "string" ? t : t(s);
      s.folder(w());
      const f = c.private ? await ae(a.bytes) : null, B = f ? f.sealed : a.bytes, k = await O(B), C = f ? "application/octet-stream" : a.type || "application/octet-stream";
      return Z(k, !!f, async () => {
        const u = [];
        let h = null;
        for (const P of i) {
          if (u.length >= 2) break;
          try {
            await se(P, B, C, k, e.auth, ee(P)), u.push(P);
          } catch (z) {
            if (h = z, u.length === 0 && P === i[i.length - 1]) throw z;
          }
        }
        if (u.length === 0) throw h instanceof Error ? h : new d("refused", "No server would take the file.");
        return u;
      }, (u) => s.addFile(w(), { name: a.name, sha256: k, size: B.length, type: a.type || "application/octet-stream", servers: u, ...f ? { key: f.key } : {} }));
    },
    /** A file's bytes, as its owner saved them: fetched from whichever of its servers still has it, checked, and opened. */
    async get(t) {
      const { file: a } = s.find(t);
      let c = null;
      for (const w of a.servers)
        try {
          const f = await oe(w, a.sha256, e.auth);
          return { name: a.name, type: a.type, bytes: a.key ? await ne(f, a.key) : f };
        } catch (f) {
          c = f;
        }
      throw c instanceof Error ? c : new d("not-found", "No server has that file any more.");
    },
    /** Where anyone can fetch a public file. Null for a private one: its bytes mean nothing without its key. */
    link(t) {
      const { file: a } = s.find(t);
      return a.key ? null : `${a.servers[0]}/${a.sha256}`;
    },
    async newFolder(t, a) {
      return v(() => s.createFolder(t, a));
    },
    async worldFolder(t) {
      return v(() => s.worldFolder(t));
    },
    async rename(t, a) {
      await v(() => "file" in t ? s.renameFile(t.file, a) : s.renameFolder(t.folder, a));
    },
    async move(t, a) {
      await v(() => "file" in t ? s.moveFile(t.file, a) : s.moveFolder(t.folder, a));
    },
    async copy(t, a) {
      return v(() => s.copyFile(t, a));
    },
    /** Remove a file or a folder. The index first, so it is gone for the person; then the bytes, from their servers. */
    async remove(t) {
      const a = await v(() => "file" in t ? [s.deleteFile(t.file)].filter((c) => !!c) : s.deleteFolder(t.folder));
      await I(a);
    },
    /** What a site took off its list of one of its worlds: back on it, or gone for good. */
    async restoreWorld(t) {
      await v(() => s.restoreWorld(t.site, t.key));
    },
    async deleteRemovedWorld(t) {
      await I(await v(() => s.deleteRemovedWorld(t.site, t.key)));
    },
    usage: () => s.usage(),
    ROOT: M
  };
}
const we = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BUSY: V,
  createFiles: ue,
  inTurn: J
}, Symbol.toStringTag, { value: "Module" }));
export {
  d as B,
  V as a,
  ae as b,
  ue as c,
  oe as d,
  re as e,
  K as f,
  fe as g,
  he as h,
  J as i,
  we as j,
  ne as o,
  O as s,
  se as u
};
