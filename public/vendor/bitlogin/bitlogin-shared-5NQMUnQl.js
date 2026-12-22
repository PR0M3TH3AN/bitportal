import { Y as E, R as H, a as T, D as U, d as P } from "./bitlogin-shared-PoPVOL8o.js";
class h extends Error {
  constructor(n, o, r = "") {
    super(o), this.code = n, this.reason = r, this.name = "BlossomError";
  }
}
const L = (e) => Array.from(e, (n) => n.toString(16).padStart(2, "0")).join(""), O = (e) => Uint8Array.from(e.match(/.{2}/gu) ?? [], (n) => Number.parseInt(n, 16)), y = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function $(e) {
  return L(new Uint8Array(await crypto.subtle.digest("SHA-256", y(e))));
}
async function X(e) {
  const n = crypto.getRandomValues(new Uint8Array(32)), o = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.importKey("raw", y(n), "AES-GCM", !1, ["encrypt"]), s = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: y(o) }, r, y(e))), l = new Uint8Array(12 + s.length);
  return l.set(o, 0), l.set(s, 12), { sealed: l, key: L(n) };
}
async function z(e, n) {
  if (e.length < 28 || !/^[0-9a-f]{64}$/u.test(n)) throw new h("mismatch", "That file can't be opened: it is not what was saved.");
  const o = await crypto.subtle.importKey("raw", y(O(n)), "AES-GCM", !1, ["decrypt"]);
  try {
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: y(e.slice(0, 12)) }, o, y(e.slice(12))));
  } catch {
    throw new h("mismatch", "That file can't be opened: what the server holds is not what was saved.");
  }
}
const w = (e) => (e.headers.get("X-Reason") ?? "").slice(0, 200), S = (e) => ({ Authorization: `Nostr ${e}` });
async function g(e, n) {
  try {
    return await fetch(e, { ...n, cache: "no-store", credentials: "omit", redirect: "follow", referrerPolicy: "no-referrer" });
  } catch {
    throw new h("network", "The file server couldn't be reached.");
  }
}
async function D(e, n, o) {
  let r;
  try {
    r = await g(`${e}/upload`, {
      method: "HEAD",
      headers: { "X-SHA-256": n.sha256, "X-Content-Length": String(n.size), "X-Content-Type": n.type, ...S(await o("upload", e, n.sha256)) }
    });
  } catch {
    return { state: "unreachable", reason: "" };
  }
  const s = w(r);
  return r.ok ? { state: "free", reason: s } : r.status === 402 ? { state: "paid", reason: s, ...F(r) ? { invoice: F(r) } : {} } : r.status === 413 ? { state: "too-large", reason: s } : r.status === 415 ? { state: "media-only", reason: s } : r.status === 401 || r.status === 403 ? { state: "closed", reason: s } : { state: "unknown", reason: s };
}
function F(e) {
  const n = (e.headers.get("X-Lightning") ?? "").trim().toLowerCase();
  return n.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(n) ? n : "";
}
async function G(e, n, o, r, s, l) {
  const m = async (p) => g(`${e}/upload`, {
    method: "PUT",
    headers: { "Content-Type": o, "X-SHA-256": r, ...S(await s("upload", e, r)), ...p ? { "X-Lightning": p } : {} },
    body: y(n)
  });
  let i = await m();
  if (i.status === 402) {
    const p = F(i);
    if (!p) throw new h("payment", "That server wants paying in a way BitLogin can't read here. Choose another server.", w(i));
    const k = l ? await l(p) : null;
    if (!k) throw new h("payment", "That server wants paying first, and it wasn't paid. Nothing was uploaded.", w(i));
    i = await m(k);
  }
  if (i.status === 413) throw new h("too-large", "That file is larger than the server takes.", w(i));
  if (i.status === 415) throw new h("kind", "That server takes only some kinds of file, often pictures and video. A private file is sealed, so a server can't see what kind it is: it needs a server that takes any file.", w(i));
  if (i.status === 429) throw new h("quota", "That server won't take more from you just now: a limit was reached.", w(i));
  if (i.status === 402) throw new h("payment", "The server did not accept the payment.", w(i));
  if (!i.ok) throw new h("refused", "The server would not take the file.", w(i));
  let u;
  try {
    u = await i.json();
  } catch {
    throw new h("mismatch", "The server's answer could not be read.");
  }
  if (u.sha256 !== r) throw new h("mismatch", "The server stored something other than what was sent.");
  return { url: typeof u.url == "string" && u.url.startsWith(`${e}/`) ? u.url : `${e}/${r}` };
}
async function j(e, n, o) {
  let r = await g(`${e}/${n}`, { method: "GET" });
  if ((r.status === 401 || r.status === 403) && o && (r = await g(`${e}/${n}`, { method: "GET", headers: S(await o("get", e, n)) })), r.status === 404) throw new h("not-found", "That server no longer has the file.");
  if (r.status === 402) throw new h("payment", "That server wants paying to hand the file back.", w(r));
  if (!r.ok) throw new h("refused", "The server would not hand the file over.", w(r));
  const s = new Uint8Array(await r.arrayBuffer());
  if (await $(s) !== n) throw new h("mismatch", "The server handed back something other than the file.");
  return s;
}
async function x(e, n, o) {
  try {
    const r = await g(`${e}/${n}`, { method: "DELETE", headers: S(await o("delete", e, n)) });
    return r.ok || r.status === 404;
  } catch {
    return !1;
  }
}
function N(e, n = {}) {
  let o = { folders: [], settings: { autoPaySats: 0 }, offline: !1, unsaved: !1 }, r = 0, s = E([]), l = [], m = !1, i = [];
  const u = async () => {
    const a = s.takeChanges();
    a.save.length === 0 && a.remove.length === 0 || (o = await e.save({ save: a.save, remove: a.remove }));
  }, p = (a) => async (t) => {
    const c = await n.payer?.quote(t).catch(() => null);
    return !c || !(c.sats <= o.settings.autoPaySats) && !await n.confirmPay?.(c.sats, a) ? null : c.pay();
  }, k = async (a) => {
    await Promise.all(a.flatMap((t) => t.servers.map((c) => x(c, t.sha256, e.auth))));
  };
  return {
    /**
     * Read the folders. The account's own server list is read by `loadServers`, which a page may ask for behind them;
     * the servers people use by `rank`, where one is chosen.
     */
    async open(a = {}) {
      return r++, o = await e.load(), s = E(o.folders), a.servers !== !1 && await this.loadServers(), o;
    },
    /** The account's own server list. Until it is read, nothing is uploaded. */
    async loadServers() {
      try {
        l = (await e.servers()).mine, m = !0;
      } catch {
      }
      return l;
    },
    /** The account's own server list was read, so it may be changed. */
    serversRead: () => m,
    /** What the browser holds, shown at once while `open` reads relays. Nothing is written from it. */
    async peek() {
      if (!e.peek) return null;
      const [a, t] = [o, r], c = await e.peek();
      return o !== a || r !== t ? null : (o = c, s = E(o.folders), o);
    },
    /** The servers people use, for the screen where a server is chosen. */
    async rank() {
      return i = (await e.servers(!0).catch(() => ({ mine: l, ranked: [] }))).ranked, i.filter((t) => !l.includes(t.server));
    },
    state: () => o,
    drive: () => s,
    servers: () => [...l],
    ranked: () => i.filter((a) => !l.includes(a.server)),
    /** Whether a server would take a file from this account, and whether it wants paying: asked with a small pretend file. */
    async check(a) {
      const t = P(a);
      return t ? D(t, { sha256: await $(new TextEncoder().encode(`bitlogin-check:${t}`)), size: 1024, type: "application/octet-stream" }, e.auth) : { state: "unreachable", reason: "" };
    },
    /** Use these servers, most trusted first: published as the account's server list (BUD-03). */
    async setServers(a) {
      const t = [...new Set(a.map(P).filter(Boolean))].slice(0, U.servers);
      if (t.length === 0) throw new T("Choose at least one file server.");
      if (!m) throw new T("Your server list couldn't be read from your relays, so it can't be changed now. Try again when they answer.");
      return l = await e.setServers(t), l;
    },
    async setAutoPay(a) {
      o = await e.save({ settings: { autoPaySats: a } });
    },
    /** Save a file into a folder: sealed first if private, uploaded to the first server, and to a second where there is one. */
    async put(a, t, c) {
      if (l.length === 0) throw new T("Choose a file server first.");
      if (t.bytes.length > U.fileBytes) throw new T("That file is larger than 50 MB, which is the most this can save.");
      s.folder(a);
      const f = c.private ? await X(t.bytes) : null, d = f ? f.sealed : t.bytes, C = await $(d), M = f ? "application/octet-stream" : t.type || "application/octet-stream", v = [];
      let A = null;
      for (const b of l) {
        if (v.length >= 2) break;
        try {
          await G(b, d, M, C, e.auth, p(b)), v.push(b);
        } catch (B) {
          if (A = B, v.length === 0 && b === l[l.length - 1]) throw B;
        }
      }
      if (v.length === 0) throw A instanceof Error ? A : new h("refused", "No server would take the file.");
      const R = s.addFile(a, { name: t.name, sha256: C, size: d.length, type: t.type || "application/octet-stream", servers: v, ...f ? { key: f.key } : {} });
      return await u(), R;
    },
    /** A file's bytes, as its owner saved them: fetched from whichever of its servers still has it, checked, and opened. */
    async get(a) {
      const { file: t } = s.find(a);
      let c = null;
      for (const f of t.servers)
        try {
          const d = await j(f, t.sha256, e.auth);
          return { name: t.name, type: t.type, bytes: t.key ? await z(d, t.key) : d };
        } catch (d) {
          c = d;
        }
      throw c instanceof Error ? c : new h("not-found", "No server has that file any more.");
    },
    /** Where anyone can fetch a public file. Null for a private one: its bytes mean nothing without its key. */
    link(a) {
      const { file: t } = s.find(a);
      return t.key ? null : `${t.servers[0]}/${t.sha256}`;
    },
    async newFolder(a, t) {
      const c = s.createFolder(a, t);
      return await u(), c;
    },
    async worldFolder(a) {
      const t = s.worldFolder(a);
      return await u(), t;
    },
    async rename(a, t) {
      "file" in a ? s.renameFile(a.file, t) : s.renameFolder(a.folder, t), await u();
    },
    async move(a, t) {
      "file" in a ? s.moveFile(a.file, t) : s.moveFolder(a.folder, t), await u();
    },
    async copy(a, t) {
      const c = s.copyFile(a, t);
      return await u(), c;
    },
    /** Remove a file or a folder. The index first, so it is gone for the person; then the bytes, from their servers. */
    async remove(a) {
      const t = "file" in a ? [s.deleteFile(a.file)].filter((c) => !!c) : s.deleteFolder(a.folder);
      await u(), await k(t);
    },
    usage: () => s.usage(),
    ROOT: H
  };
}
const q = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createFiles: N
}, Symbol.toStringTag, { value: "Module" }));
export {
  h as B,
  N as c,
  q as f
};
