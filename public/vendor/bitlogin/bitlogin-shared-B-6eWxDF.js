import { a as Go, g as oc } from "./bitlogin-shared-CKVnG0r2.js";
const Vo = "application/vnd.bitlogin.own", At = {
  /** Earlier files one version may need. */
  uses: 40,
  /** Versions nobody named that stay listed, for one world: the newest ones, and the last of each of so many earlier days. */
  newest: 10,
  days: 10,
  /** Before any bytes go to make room, the server itself says that it has this many of the newest. */
  sure: 5,
  /** Nothing goes that was needed within this long: a device may still be saving on it. */
  graceSec: 86400,
  /** Past this many files for one world, those that made room first go without waiting: a folder is one record, and relays take one of 128 KB. */
  entries: 80
}, ic = /^[0-9a-f]{64}$/u, In = /^[0-9a-f]{24}$/u, vt = /^[0-9a-f]{16}$/u, ac = /^[a-z0-9!#$&^_.+-]{1,60}\/[a-z0-9!#$&^_.+-]{1,60}$/u, Vs = (e) => typeof e == "number" && Number.isSafeInteger(e) && e > 0;
function cc(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.site != "string" || typeof t.key != "string" || !In.test(t.key) || typeof t.sha256 != "string" || !ic.test(t.sha256)) return null;
  try {
    if (new URL(t.site).origin !== t.site) return null;
  } catch {
    return null;
  }
  return typeof t.size != "number" || !Number.isSafeInteger(t.size) || t.size < 0 || typeof t.type != "string" || !ac.test(t.type) || !Array.isArray(t.uses) || t.uses.length > At.uses || !t.uses.every((n) => typeof n == "string" && vt.test(n)) || t.base !== void 0 && (typeof t.base != "string" || !vt.test(t.base)) || t.from !== void 0 && (typeof t.from != "string" || !vt.test(t.from)) || t.checkpoint !== void 0 && (typeof t.checkpoint != "string" || !t.checkpoint || t.checkpoint.length > 240) || t.kept !== void 0 && t.kept !== !0 || t.gone !== void 0 && !Vs(t.gone) || t.removed !== void 0 && !Vs(t.removed) ? null : {
    site: t.site,
    key: t.key,
    sha256: t.sha256,
    size: t.size,
    type: t.type,
    uses: [...new Set(t.uses)],
    ...t.base ? { base: t.base } : {},
    ...t.from ? { from: t.from } : {},
    ...t.checkpoint ? { checkpoint: t.checkpoint } : {},
    ...t.gone ? { gone: t.gone } : {},
    ...t.removed ? { removed: t.removed } : {},
    ...t.kept ? { kept: !0 } : {}
  };
}
function lc(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.site != "string" || t.site.length > 300 || typeof t.key != "string" || !In.test(t.key) || typeof t.name != "string" || t.name.length > 240 || t.part !== void 0 && t.part !== "checkpoints" ? null : { site: t.site, key: t.key, name: t.name, ...t.part ? { part: "checkpoints" } : {} };
}
const Ot = (e, t) => t.at - e.at || (e.id < t.id ? 1 : -1), Yo = (e, t) => e.flatMap((n) => n.files.filter((r) => r.own?.site === t)), ss = (e) => !e.own.gone && !e.own.removed, uc = (e, t) => {
  const n = e.filter((s) => s.own.key === t && ss(s)).sort(Ot), r = os(e, t);
  return r ? [r, ...n.filter((s) => s !== r)] : n;
};
function qo(e, t, n) {
  const r = /* @__PURE__ */ new Set();
  for (let s = t; s && !r.has(s); s = ((o) => o?.own.from ?? o?.own.base)(e.get(s))) {
    if (s === n) return !0;
    r.add(s);
  }
  return !1;
}
function os(e, t) {
  const n = e.filter((i) => i.own.key === t), r = new Map(n.map((i) => [i.id, i])), s = n.filter(ss);
  return [...s.filter((i) => !s.some((a) => a !== i && qo(r, a.id, i.id)))].sort(Ot)[0] ?? null;
}
function mh(e, t) {
  const n = e.filter((l) => l.own.key === t.key && ss(l)), r = os(e, t.key);
  if (r?.own.sha256 === t.sha256) return { already: r };
  const s = n.filter((l) => l.own.sha256 === t.sha256 && l.own.base === t.base).sort(Ot)[0];
  if (s) return { already: s };
  const o = new Map(e.filter((l) => l.own.key === t.key).map((l) => [l.id, l]));
  if (r && !(t.base && qo(o, t.base, r.id))) return { why: "newer", files: [r.id] };
  const i = new Set(e.map((l) => l.id)), a = t.uses.filter((l) => !i.has(l));
  return a.length ? { why: "missing", files: a } : { take: !0 };
}
const fc = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`;
}, dc = (e, t) => uc(e, t).filter((n) => !n.own.checkpoint && !n.own.kept);
function wh(e, t, n = [], r = fc) {
  const s = dc(e, t), o = new Set(s.slice(0, At.newest)), i = new Set([...o].map((c) => r(c.at)));
  let a = 0;
  for (const c of s.slice(At.newest).sort(Ot)) {
    if (a >= At.days) break;
    i.has(r(c.at)) || (i.add(r(c.at)), o.add(c), a++);
  }
  const l = os(e, t);
  return s.filter((c) => !o.has(c) && c !== l && !n.includes(c.id)).map((c) => c.id);
}
const Zo = (e) => e.some((t) => t.files.some((n) => n.type === Vo && !n.own));
function bh(e, t, n = []) {
  if (Zo(e)) return null;
  const r = Yo(e, t), s = (o) => r.some((i) => i !== o && !(i.own.gone && !i.own.removed) && i.own.uses.includes(o.id));
  return r.filter((o) => o.own.gone && !o.own.removed && !n.includes(o.id)).sort((o, i) => Ot(i, o)).find((o) => !s(o)) ?? null;
}
function Ah(e, t, n, r) {
  if (Zo(e)) return [];
  const s = Yo(e, t), o = /* @__PURE__ */ new Set();
  for (const a of new Set(s.map((l) => l.own.key))) {
    const l = s.filter((u) => u.own.key === a), c = l.filter((u) => u.own.gone && !u.own.removed).sort((u, h) => u.own.gone - h.own.gone || Ot(h, u));
    for (const u of c.slice(0, Math.max(0, l.length - At.entries))) o.add(u);
  }
  const i = (a) => !!a.own.gone && !a.own.removed && (a.own.gone <= n - At.graceSec || o.has(a));
  return s.filter((a) => i(a) && s.every((l) => l === a || !l.own.uses.includes(a.id) || i(l)));
}
const te = "root", Ve = { filesPerFolder: 200, folders: 300, nameChars: 120, servers: 5, fileBytes: 50 * 1024 * 1024 }, Ys = /^[0-9a-f]{64}$/u, wr = /^[0-9a-f]{16}$/u, or = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("");
function ye(e) {
  if (typeof e != "string") return "";
  const t = (s) => s < 32 || s >= 127 && s <= 159 || s >= 8203 && s <= 8207 || s >= 8232 && s <= 8238 || s >= 8288 && s <= 8297 || s === 65279, r = [...Array.from(e, (s) => t(s.codePointAt(0) ?? 0) || s === "/" || s === "\\" ? " " : s).join("").split(" ").filter(Boolean).join(" ")].slice(0, Ve.nameChars).join("");
  return r === "." || r === ".." ? "" : r;
}
const vh = "https://blossom.bitblocks.network";
function Jo(e) {
  if (typeof e != "string" || e.length > 200) return "";
  try {
    const t = new URL(e.trim()), n = t.hostname === "localhost" || t.hostname === "127.0.0.1";
    return t.protocol !== "https:" && !(t.protocol === "http:" && n) || t.username || t.password ? "" : t.origin;
  } catch {
    return "";
  }
}
const Xo = (e) => typeof e == "string" && /^[a-z0-9!#$&^_.+-]{1,60}\/[a-z0-9!#$&^_.+-]{1,60}$/iu.test(e) ? e.toLowerCase() : "application/octet-stream";
function Qo(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = ye(t.name), r = [...new Set((Array.isArray(t.servers) ? t.servers : []).map(Jo).filter(Boolean))].slice(0, Ve.servers);
  if (typeof t.id != "string" || !wr.test(t.id) || !n || typeof t.sha256 != "string" || !Ys.test(t.sha256) || typeof t.size != "number" || !Number.isSafeInteger(t.size) || t.size < 0 || r.length === 0 || t.key !== void 0 && (typeof t.key != "string" || !Ys.test(t.key))) return null;
  const s = t.own === void 0 ? null : cc(t.own);
  return { ...s ? { own: s } : {}, id: t.id, name: n, sha256: t.sha256, size: t.size, type: Xo(t.type), servers: r, ...t.key ? { key: t.key } : {}, at: typeof t.at == "number" && Number.isFinite(t.at) ? Math.floor(t.at) : 0 };
}
function kh(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = t.id === te;
  if (typeof t.id != "string" || !n && !wr.test(t.id)) return null;
  const r = n ? "Files" : ye(t.name), s = n ? "" : typeof t.parent == "string" && (t.parent === te || wr.test(t.parent)) ? t.parent : "";
  if (!r || !n && !s || !Array.isArray(t.files) || t.files.length > Ve.filesPerFolder) return null;
  const o = [];
  for (const l of t.files) {
    const c = Qo(l);
    if (!c) return null;
    o.push(c);
  }
  let i = "";
  if (typeof t.world == "string")
    try {
      const l = new URL(t.world);
      (l.protocol === "https:" || l.protocol === "http:") && l.origin === t.world && (i = l.origin);
    } catch {
      i = "";
    }
  const a = lc(t.own);
  return { id: t.id, name: r, parent: s, ...i ? { world: i } : {}, ...a ? { own: a } : {}, files: o, at: typeof t.at == "number" && Number.isFinite(t.at) ? Math.floor(t.at) : 0 };
}
class oe extends Error {
  constructor(t) {
    super(t), this.name = "DriveError";
  }
}
function Eh(e, t = () => Math.floor(Date.now() / 1e3)) {
  const n = /* @__PURE__ */ new Map();
  for (const g of e) n.set(g.id, { ...g, files: g.files.map((y) => ({ ...y })) });
  n.has(te) || n.set(te, { id: te, name: "Files", parent: "", files: [], at: 0 });
  for (const g of n.values()) g.id !== te && !n.has(g.parent) && (g.parent = te);
  const r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), o = (g) => {
    g.at = Math.max(t(), g.at + 1), r.add(g.id);
  }, i = (g) => {
    const y = n.get(g);
    if (!y) throw new oe("That folder is no longer there.");
    return y;
  }, a = (g) => [...n.values()].filter((y) => y.parent === g).sort((y, f) => y.name.localeCompare(f.name)), l = (g) => {
    for (const y of n.values()) {
      const f = y.files.find((w) => w.id === g);
      if (f) return { in: y, file: f };
    }
    throw new oe("That file is no longer there.");
  }, c = (g, y) => {
    if (!y.includes(g)) return g;
    const f = g.lastIndexOf("."), [w, A] = f > 0 ? [g.slice(0, f), g.slice(f)] : [g, ""];
    for (let N = 2; N < 1e3; N++) if (!y.includes(`${w} (${N})${A}`)) return `${w} (${N})${A}`;
    throw new oe("There are too many things with that name here.");
  }, u = (g) => [...a(g).map((y) => y.name), ...i(g).files.map((y) => y.name)], h = (g) => {
    if (g.files.length >= Ve.filesPerFolder) throw new oe(`A folder holds ${Ve.filesPerFolder} files at most. Make another folder for more.`);
  }, d = (g, y) => {
    for (let f = g, w = 0; f && w < 400; f = n.get(f)?.parent ?? "", w++) if (f === y) return !0;
    return !1;
  }, p = (g, y) => g.own && [...y].find((f) => f.files.some((w) => w !== g && w.own?.site === g.own.site && !(w.own.gone && !w.own.removed) && w.own.uses.includes(g.id))), m = (g) => [...n.values()].some((y) => y.files.some((f) => f.sha256 === g)), b = (g) => [...new Map(g.map((y) => [y.sha256, y.size])).values()].reduce((y, f) => y + f, 0), k = (g) => JSON.stringify([g.own.site, g.own.key]);
  return {
    folder: i,
    children: a,
    /** The folders from the top down to this one, for the path a person sees. */
    path(g) {
      const y = [];
      for (let f = g, w = 0; f && w < 400; f = n.get(f)?.parent ?? "", w++) y.unshift(i(f));
      return y;
    },
    folders: () => [...n.values()],
    find: l,
    /** The files of a folder a person sees: not the versions of a world that are off its list, and kept for others. */
    shown: (g) => i(g).files.filter((y) => !y.own?.gone && !y.own?.removed),
    /**
     * What a folder and all in it takes, where a site's versions are in it; null for any other folder. The versions
     * kept off every list for others count here, where they lie. What was removed doesn't: it stands by itself, below.
     */
    ownSize(g) {
      const y = [...n.values()].filter((f) => d(f.id, g)).flatMap((f) => f.files);
      return y.some((f) => f.own) ? b(y.filter((f) => !f.own?.removed)) : null;
    },
    /** What the versions kept off every list in this one folder take: other versions need them, or did within the day. */
    hiddenSize: (g) => b(i(g).files.filter((y) => y.own?.gone && !y.own.removed)),
    /** What sites took off their own lists, by world: still kept, and the person's to bring back or delete. */
    removedWorlds() {
      const g = /* @__PURE__ */ new Map();
      for (const y of n.values()) for (const f of y.files) f.own?.removed && (g.get(k(f)) ?? g.set(k(f), []).get(k(f))).push(f);
      return [...g.values()].map((y) => {
        const { site: f, key: w } = y[0].own, A = [...n.values()].find((N) => N.own?.site === f && N.own.key === w && !N.own.part);
        return { site: f, key: w, name: A?.name ?? y[0].name, versions: y.length, bytes: b(y) };
      }).sort((y, f) => f.bytes - y.bytes || y.name.localeCompare(f.name));
    },
    /** Back on the site's list, all of a world that it took off. */
    restoreWorld(g, y) {
      for (const f of n.values())
        for (const w of f.files)
          !w.own?.removed || k(w) !== k({ own: { site: g, key: y } }) || (delete w.own.removed, o(f));
    },
    /**
     * Delete what a site took off its list of one world, and the parts kept only for that. What a version still listed
     * needs stays, off every list. Returns the blobs to delete from servers.
     */
    deleteRemovedWorld(g, y) {
      if ([...n.values()].some((_) => _.files.some((I) => I.type === Vo && !I.own))) throw new oe("Some versions can't be read right now, so nothing was deleted.");
      const f = (_) => [...n.values()].flatMap((I) => I.files.filter(($) => $.own?.site === g && $.own.key === y && _($.own))), w = [], A = (_) => {
        const I = this.deleteFile(_.id);
        I && w.push(I);
      }, N = (_) => {
        for (let I; I = f(_).find(($) => !p($, n.values())); ) A(I);
      };
      N((_) => !!_.removed);
      for (const _ of f((I) => !!I.removed)) A(_);
      return f((_) => !_.gone && !_.removed).length === 0 && N((_) => !!_.gone), w;
    },
    createFolder(g, y, f) {
      const w = ye(y);
      if (!w) throw new oe("Give the folder a name.");
      if (n.size >= Ve.folders) throw new oe("There are too many folders. Remove one you don't need.");
      i(g);
      const A = { id: or(), name: c(w, u(g)), parent: g, ...f ? { world: f } : {}, files: [], at: 0 };
      return n.set(A.id, A), s.delete(A.id), o(A), A;
    },
    /**
     * The folder BitLogin keeps for one site: made the first time that site saves anything, under "Worlds", and
     * named by its address. Found by the address it was made for, never by its name, which a person may change.
     */
    worldFolder(g) {
      const y = [...n.values()].find((A) => A.world === g);
      if (y) return y;
      const f = a(te).find((A) => A.name === "Worlds" && !A.world) ?? this.createFolder(te, "Worlds");
      let w = g;
      try {
        w = new URL(g).host;
      } catch {
      }
      return this.createFolder(f.id, w, g);
    },
    renameFolder(g, y) {
      const f = i(g), w = ye(y);
      if (g === te || !w) throw new oe("Give the folder a name.");
      f.name = c(w, u(f.parent).filter((A) => A !== f.name)), o(f);
    },
    moveFolder(g, y) {
      const f = i(g);
      if (i(y), g === te || d(y, g)) throw new oe("A folder can't be moved into itself.");
      f.parent !== y && (f.name = c(f.name, u(y)), f.parent = y, o(f));
    },
    /** Remove a folder and everything in it. Returns the blobs that nothing names any more: theirs to delete from servers. */
    deleteFolder(g) {
      if (g === te) throw new oe("The top folder can't be removed.");
      i(g);
      const y = [...n.values()].filter((I) => d(I.id, g)), f = [...n.values()].filter((I) => !y.includes(I)), w = y.flatMap((I) => I.files.flatMap(($) => /* @__PURE__ */ ((P) => P ? [{ file: $, to: P }] : [])(p($, f))));
      for (const I of new Set(w.map(($) => $.to))) if (I.files.length + w.filter(($) => $.to === I).length > Ve.filesPerFolder) throw new oe("Files elsewhere still need parts of this folder. Remove those first.");
      for (const { file: I, to: $ } of w)
        I.own = { ...I.own, gone: I.own.gone ?? t() }, delete I.own.removed, $.files.push(I), o($);
      const A = new Set(w.map((I) => I.file)), N = y.flatMap((I) => I.files).filter((I) => !A.has(I));
      for (const I of y)
        n.delete(I.id), r.delete(I.id), s.add(I.id);
      const _ = /* @__PURE__ */ new Set();
      return N.filter((I) => !m(I.sha256) && !_.has(I.sha256) && !!_.add(I.sha256));
    },
    /** The folder of one world of a site's own, found by its key, never by its name. Made where there is none. */
    ownFolder(g, y, f) {
      const w = [...n.values()];
      let A = w.find((_) => _.own?.site === g && _.own.key === y && !_.own.part);
      A ??= w.find((_) => !_.own && _.id !== te && _.name !== "Checkpoints" && _.files.some((I) => I.own?.site === g && I.own.key === y && !I.own.kept));
      const N = ye(f) || "World";
      if (!A) {
        const _ = a(te).find((I) => I.name === "Worlds" && !I.world) ?? this.createFolder(te, "Worlds");
        A = this.createFolder(_.id, N);
      }
      return A.own && A.own.name !== N && (A.name === A.own.name || A.name.startsWith(`${A.own.name} (`)) && (A.name = c(N, u(A.parent).filter((_) => _ !== A.name))), A.own?.name !== N && (A.own = { site: g, key: y, name: N }, o(A)), A;
    },
    /** The folder in it for the versions that were given a name. */
    checkpoints(g) {
      const y = a(g.id).find((w) => w.own?.part === "checkpoints") ?? a(g.id).find((w) => w.name === "Checkpoints");
      if (y) return y;
      const f = this.createFolder(g.id, "Checkpoints");
      return f.own = { ...g.own, part: "checkpoints" }, f;
    },
    /** Change a version's mark, and where BitLogin itself keeps it: unlike the person's own rename or move. */
    markOwn(g, y, f) {
      const { in: w, file: A } = l(g);
      if (!A.own) throw new oe("That file is no version of a world.");
      A.own = { ...A.own, ...y };
      for (const N of Object.keys(y)) y[N] === void 0 && delete A.own[N];
      if (f) {
        const N = i(f.folder);
        N !== w && (h(N), w.files = w.files.filter((_) => _ !== A), N.files.push(A), o(N)), A.name = c(ye(f.name) || "file", u(N.id).filter((_) => _ !== A.name));
      }
      o(w);
    },
    /** Whether any file here names these bytes. */
    names: (g) => m(g),
    addFile(g, y) {
      const f = i(g);
      h(f);
      const w = Qo({ ...y, id: or(), name: c(ye(y.name) || "file", u(g)), at: t() });
      if (!w) throw new oe("That is not a file this drive can keep.");
      return f.files.push(w), o(f), w;
    },
    renameFile(g, y) {
      const { in: f, file: w } = l(g), A = ye(y);
      if (!A) throw new oe("Give the file a name.");
      w.name = c(A, u(f.id).filter((N) => N !== w.name)), w.own && (w.own = { ...w.own, kept: !0 }), o(f);
    },
    moveFile(g, y) {
      const { in: f, file: w } = l(g), A = i(y);
      f.id !== y && (h(A), w.name = c(w.name, u(y)), w.own && (w.own = { ...w.own, kept: !0 }), f.files = f.files.filter((N) => N.id !== g), A.files.push(w), o(f), o(A));
    },
    /** A second name for the same bytes: nothing is uploaded again. A private copy opens with the same key. */
    copyFile(g, y) {
      const { file: f } = l(g), w = i(y);
      h(w);
      const { own: A, ...N } = f, _ = { ...N, ...A ? { type: Xo(A.type) } : {}, servers: [...f.servers], id: or(), name: c(f.name, u(y)), at: t() };
      return w.files.push(_), o(w), _;
    },
    /** Remove a file. Returns it if no other file names its bytes: then they can be deleted from its servers too. */
    deleteFile(g) {
      const { in: y, file: f } = l(g);
      if (p(f, n.values()))
        return f.own = { ...f.own, gone: t() }, delete f.own.removed, o(y), null;
      if (f.own) {
        const w = f.own.from ?? f.own.base;
        for (const A of n.values())
          for (const N of A.files)
            !w || !N.own || N.own.site !== f.own.site || (N.own.from ?? N.own.base) !== g || (N.own = { ...N.own, from: w }, o(A));
      }
      return y.files = y.files.filter((w) => w.id !== g), o(y), m(f.sha256) ? null : f;
    },
    /** What each server holds for this drive: every blob counted once, however many names it has. */
    usage() {
      const g = /* @__PURE__ */ new Map();
      for (const y of n.values()) for (const f of y.files) for (const w of f.servers) (g.get(w) ?? g.set(w, /* @__PURE__ */ new Map()).get(w)).set(f.sha256, f.size);
      return [...g].map(([y, f]) => ({ server: y, bytes: [...f.values()].reduce((w, A) => w + A, 0), files: f.size })).sort((y, f) => f.bytes - y.bytes);
    },
    /** What has changed since this was last asked: the folders to save, and the ones to remove. Asking clears it. */
    takeChanges() {
      const g = { save: [...r].flatMap((y) => n.has(y) ? [n.get(y)] : []), remove: [...s] };
      return r.clear(), s.clear(), g;
    }
  };
}
function Sh(e) {
  if (e < 1e3) return `${e} B`;
  const t = ["kB", "MB", "GB", "TB"];
  let n = e, r = -1;
  do
    n /= 1e3, r++;
  while (n >= 1e3 && r < t.length - 1);
  return `${n >= 100 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
function sn(e) {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}
function kt(e) {
  if (e.length % 2 !== 0)
    throw new Error("Invalid hex string length.");
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++)
    t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
  return t;
}
const pe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function xh(e) {
  let t = "", n = 0;
  for (; n + 2 < e.length; n += 3) {
    const s = e[n], o = e[n + 1], i = e[n + 2];
    t += pe[s >> 2], t += pe[(s & 3) << 4 | o >> 4], t += pe[(o & 15) << 2 | i >> 6], t += pe[i & 63];
  }
  const r = e.length - n;
  if (r === 1) {
    const s = e[n];
    t += pe[s >> 2], t += pe[(s & 3) << 4];
  } else if (r === 2) {
    const s = e[n], o = e[n + 1];
    t += pe[s >> 2], t += pe[(s & 3) << 4 | o >> 4], t += pe[(o & 15) << 2];
  }
  return t;
}
const hc = (() => {
  const e = {};
  for (let t = 0; t < pe.length; t++)
    e[pe[t]] = t;
  return e;
})();
function Ih(e) {
  const t = e.replace(/=+$/u, ""), n = [];
  let r = 0, s = 0;
  for (const o of t) {
    const i = hc[o];
    if (i === void 0)
      throw new Error("Invalid base64url character.");
    r = r << 6 | i, s += 6, s >= 8 && (s -= 8, n.push(r >> s & 255));
  }
  return new Uint8Array(n);
}
function He(e) {
  return new TextEncoder().encode(e);
}
function pc(e) {
  return new TextDecoder("utf-8", { fatal: !0 }).decode(e);
}
function Yn(...e) {
  const t = e.reduce((s, o) => s + o.length, 0), n = new Uint8Array(t);
  let r = 0;
  for (const s of e)
    n.set(s, r), r += s.length;
  return n;
}
function yc(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
const ft = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function qn(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function _n(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error("positive integer expected, got " + e);
}
function Ke(e, ...t) {
  if (!qn(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Zn(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  _n(e.outputLen), _n(e.blockLen);
}
function Nn(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function gc(e, t) {
  Ke(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function st(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function ir(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function we(e, t) {
  return e << 32 - t | e >>> t;
}
const ei = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", mc = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Et(e) {
  if (Ke(e), ei)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += mc[e[n]];
  return t;
}
const Se = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function qs(e) {
  if (e >= Se._0 && e <= Se._9)
    return e - Se._0;
  if (e >= Se.A && e <= Se.F)
    return e - (Se.A - 10);
  if (e >= Se.a && e <= Se.f)
    return e - (Se.a - 10);
}
function $n(e) {
  if (typeof e != "string")
    throw new Error("hex string expected, got " + typeof e);
  if (ei)
    return Uint8Array.fromHex(e);
  const t = e.length, n = t / 2;
  if (t % 2)
    throw new Error("hex string expected, got unpadded hex of length " + t);
  const r = new Uint8Array(n);
  for (let s = 0, o = 0; s < n; s++, o += 2) {
    const i = qs(e.charCodeAt(o)), a = qs(e.charCodeAt(o + 1));
    if (i === void 0 || a === void 0) {
      const l = e[o] + e[o + 1];
      throw new Error('hex string expected, got non-hex character "' + l + '" at index ' + o);
    }
    r[s] = i * 16 + a;
  }
  return r;
}
const wc = async () => {
};
async function _h(e, t, n) {
  let r = Date.now();
  for (let s = 0; s < e; s++) {
    n(s);
    const o = Date.now() - r;
    o >= 0 && o < t || (await wc(), r += o);
  }
}
function is(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function Zt(e) {
  return typeof e == "string" && (e = is(e)), Ke(e), e;
}
function Nh(e) {
  return typeof e == "string" && (e = is(e)), Ke(e), e;
}
function be(...e) {
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    Ke(s), t += s.length;
  }
  const n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function $h(e, t) {
  if (t !== void 0 && {}.toString.call(t) !== "[object Object]")
    throw new Error("options should be object or undefined");
  return Object.assign(e, t);
}
class ti {
}
function ni(e) {
  const t = (r) => e().update(Zt(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function Jn(e = 32) {
  if (ft && typeof ft.getRandomValues == "function")
    return ft.getRandomValues(new Uint8Array(e));
  if (ft && typeof ft.randomBytes == "function")
    return Uint8Array.from(ft.randomBytes(e));
  throw new Error("crypto.getRandomValues must be defined");
}
function bc(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), l = r ? 4 : 0, c = r ? 0 : 4;
  e.setUint32(t + l, i, r), e.setUint32(t + c, a, r);
}
function Ac(e, t, n) {
  return e & t ^ ~e & n;
}
function vc(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class ri extends ti {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = ir(this.buffer);
  }
  update(t) {
    Nn(this), t = Zt(t), Ke(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const l = ir(t);
        for (; s <= o - i; i += s)
          this.process(l, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Nn(this), gc(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, st(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let h = i; h < s; h++)
      n[h] = 0;
    bc(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = ir(t), l = this.outputLen;
    if (l % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const c = l / 4, u = this.get();
    if (c > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let h = 0; h < c; h++)
      a.setUint32(4 * h, u[h], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = a, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const Te = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), ee = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]), pn = /* @__PURE__ */ BigInt(2 ** 32 - 1), Zs = /* @__PURE__ */ BigInt(32);
function kc(e, t = !1) {
  return t ? { h: Number(e & pn), l: Number(e >> Zs & pn) } : { h: Number(e >> Zs & pn) | 0, l: Number(e & pn) | 0 };
}
function Ec(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = kc(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const Js = (e, t, n) => e >>> n, Xs = (e, t, n) => e << 32 - n | t >>> n, dt = (e, t, n) => e >>> n | t << 32 - n, ht = (e, t, n) => e << 32 - n | t >>> n, yn = (e, t, n) => e << 64 - n | t >>> n - 32, gn = (e, t, n) => e >>> n - 32 | t << 64 - n;
function xe(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Sc = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), xc = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, Ic = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), _c = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Nc = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), $c = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Oc = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), Le = /* @__PURE__ */ new Uint32Array(64);
class Bc extends ri {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Te[0] | 0, this.B = Te[1] | 0, this.C = Te[2] | 0, this.D = Te[3] | 0, this.E = Te[4] | 0, this.F = Te[5] | 0, this.G = Te[6] | 0, this.H = Te[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: l } = this;
    return [t, n, r, s, o, i, a, l];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, l) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = l | 0;
  }
  process(t, n) {
    for (let h = 0; h < 16; h++, n += 4)
      Le[h] = t.getUint32(n, !1);
    for (let h = 16; h < 64; h++) {
      const d = Le[h - 15], p = Le[h - 2], m = we(d, 7) ^ we(d, 18) ^ d >>> 3, b = we(p, 17) ^ we(p, 19) ^ p >>> 10;
      Le[h] = b + Le[h - 7] + m + Le[h - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: l, G: c, H: u } = this;
    for (let h = 0; h < 64; h++) {
      const d = we(a, 6) ^ we(a, 11) ^ we(a, 25), p = u + d + Ac(a, l, c) + Oc[h] + Le[h] | 0, b = (we(r, 2) ^ we(r, 13) ^ we(r, 22)) + vc(r, s, o) | 0;
      u = c, c = l, l = a, a = i + p | 0, i = o, o = s, s = r, r = p + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, l = l + this.F | 0, c = c + this.G | 0, u = u + this.H | 0, this.set(r, s, o, i, a, l, c, u);
  }
  roundClean() {
    st(Le);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), st(this.buffer);
  }
}
const si = Ec([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Tc = si[0], Lc = si[1], Me = /* @__PURE__ */ new Uint32Array(80), Re = /* @__PURE__ */ new Uint32Array(80);
class Mc extends ri {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = ee[0] | 0, this.Al = ee[1] | 0, this.Bh = ee[2] | 0, this.Bl = ee[3] | 0, this.Ch = ee[4] | 0, this.Cl = ee[5] | 0, this.Dh = ee[6] | 0, this.Dl = ee[7] | 0, this.Eh = ee[8] | 0, this.El = ee[9] | 0, this.Fh = ee[10] | 0, this.Fl = ee[11] | 0, this.Gh = ee[12] | 0, this.Gl = ee[13] | 0, this.Hh = ee[14] | 0, this.Hl = ee[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: l, Eh: c, El: u, Fh: h, Fl: d, Gh: p, Gl: m, Hh: b, Hl: k } = this;
    return [t, n, r, s, o, i, a, l, c, u, h, d, p, m, b, k];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, l, c, u, h, d, p, m, b, k) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = l | 0, this.Eh = c | 0, this.El = u | 0, this.Fh = h | 0, this.Fl = d | 0, this.Gh = p | 0, this.Gl = m | 0, this.Hh = b | 0, this.Hl = k | 0;
  }
  process(t, n) {
    for (let f = 0; f < 16; f++, n += 4)
      Me[f] = t.getUint32(n), Re[f] = t.getUint32(n += 4);
    for (let f = 16; f < 80; f++) {
      const w = Me[f - 15] | 0, A = Re[f - 15] | 0, N = dt(w, A, 1) ^ dt(w, A, 8) ^ Js(w, A, 7), _ = ht(w, A, 1) ^ ht(w, A, 8) ^ Xs(w, A, 7), I = Me[f - 2] | 0, $ = Re[f - 2] | 0, P = dt(I, $, 19) ^ yn(I, $, 61) ^ Js(I, $, 6), H = ht(I, $, 19) ^ gn(I, $, 61) ^ Xs(I, $, 6), C = Ic(_, H, Re[f - 7], Re[f - 16]), S = _c(C, N, P, Me[f - 7], Me[f - 16]);
      Me[f] = S | 0, Re[f] = C | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: l, Dh: c, Dl: u, Eh: h, El: d, Fh: p, Fl: m, Gh: b, Gl: k, Hh: g, Hl: y } = this;
    for (let f = 0; f < 80; f++) {
      const w = dt(h, d, 14) ^ dt(h, d, 18) ^ yn(h, d, 41), A = ht(h, d, 14) ^ ht(h, d, 18) ^ gn(h, d, 41), N = h & p ^ ~h & b, _ = d & m ^ ~d & k, I = Nc(y, A, _, Lc[f], Re[f]), $ = $c(I, g, w, N, Tc[f], Me[f]), P = I | 0, H = dt(r, s, 28) ^ yn(r, s, 34) ^ yn(r, s, 39), C = ht(r, s, 28) ^ gn(r, s, 34) ^ gn(r, s, 39), S = r & o ^ r & a ^ o & a, E = s & i ^ s & l ^ i & l;
      g = b | 0, y = k | 0, b = p | 0, k = m | 0, p = h | 0, m = d | 0, { h, l: d } = xe(c | 0, u | 0, $ | 0, P | 0), c = a | 0, u = l | 0, a = o | 0, l = i | 0, o = r | 0, i = s | 0;
      const v = Sc(P, C, E);
      r = xc(v, $, H, S), s = v | 0;
    }
    ({ h: r, l: s } = xe(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = xe(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l } = xe(this.Ch | 0, this.Cl | 0, a | 0, l | 0), { h: c, l: u } = xe(this.Dh | 0, this.Dl | 0, c | 0, u | 0), { h, l: d } = xe(this.Eh | 0, this.El | 0, h | 0, d | 0), { h: p, l: m } = xe(this.Fh | 0, this.Fl | 0, p | 0, m | 0), { h: b, l: k } = xe(this.Gh | 0, this.Gl | 0, b | 0, k | 0), { h: g, l: y } = xe(this.Hh | 0, this.Hl | 0, g | 0, y | 0), this.set(r, s, o, i, a, l, c, u, h, d, p, m, b, k, g, y);
  }
  roundClean() {
    st(Me, Re);
  }
  destroy() {
    st(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
const $e = /* @__PURE__ */ ni(() => new Bc()), Oh = /* @__PURE__ */ ni(() => new Mc());
class oi extends ti {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Zn(t);
    const r = Zt(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), st(o);
  }
  update(t) {
    return Nn(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Nn(this), Ke(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const Bt = (e, t, n) => new oi(e, t).update(n).digest();
Bt.create = (e, t) => new oi(e, t);
function Rc(e, t, n) {
  return Zn(e), n === void 0 && (n = new Uint8Array(e.outputLen)), Bt(e, Zt(n), Zt(t));
}
const ar = /* @__PURE__ */ Uint8Array.from([0]), Qs = /* @__PURE__ */ Uint8Array.of();
function Cc(e, t, n, r = 32) {
  Zn(e), _n(r);
  const s = e.outputLen;
  if (r > 255 * s)
    throw new Error("Length should be <= 255*HashLen");
  const o = Math.ceil(r / s);
  n === void 0 && (n = Qs);
  const i = new Uint8Array(o * s), a = Bt.create(e, t), l = a._cloneInto(), c = new Uint8Array(a.outputLen);
  for (let u = 0; u < o; u++)
    ar[0] = u + 1, l.update(u === 0 ? Qs : c).update(n).update(ar).digestInto(c), i.set(c, s * u), a._cloneInto(l);
  return a.destroy(), l.destroy(), st(c, ar), i.slice(0, r);
}
function Dc(e, t) {
  return Rc($e, t, e);
}
function ii(e, t, n) {
  const r = typeof t == "string" ? He(t) : t;
  return Cc($e, e, r, n);
}
function Bh(e) {
  return $e(He(e));
}
function Uc(e, t) {
  return Bt($e, e, t);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const as = /* @__PURE__ */ BigInt(0), br = /* @__PURE__ */ BigInt(1);
function On(e, t = "") {
  if (typeof e != "boolean") {
    const n = t && `"${t}"`;
    throw new Error(n + "expected boolean, got type=" + typeof e);
  }
  return e;
}
function Ye(e, t, n = "") {
  const r = qn(e), s = e?.length, o = t !== void 0;
  if (!r || o && s !== t) {
    const i = n && `"${n}" `, a = o ? ` of length ${t}` : "", l = r ? `length=${s}` : `type=${typeof e}`;
    throw new Error(i + "expected Uint8Array" + a + ", got " + l);
  }
  return e;
}
function mn(e) {
  const t = e.toString(16);
  return t.length & 1 ? "0" + t : t;
}
function ai(e) {
  if (typeof e != "string")
    throw new Error("hex string expected, got " + typeof e);
  return e === "" ? as : BigInt("0x" + e);
}
function Tt(e) {
  return ai(Et(e));
}
function ci(e) {
  return Ke(e), ai(Et(Uint8Array.from(e).reverse()));
}
function Xn(e, t) {
  return $n(e.toString(16).padStart(t * 2, "0"));
}
function li(e, t) {
  return Xn(e, t).reverse();
}
function Z(e, t, n) {
  let r;
  if (typeof t == "string")
    try {
      r = $n(t);
    } catch (o) {
      throw new Error(e + " must be hex string or Uint8Array, cause: " + o);
    }
  else if (qn(t))
    r = Uint8Array.from(t);
  else
    throw new Error(e + " must be hex string or Uint8Array");
  const s = r.length;
  if (typeof n == "number" && s !== n)
    throw new Error(e + " of length " + n + " expected, got " + s);
  return r;
}
const cr = (e) => typeof e == "bigint" && as <= e;
function Ar(e, t, n) {
  return cr(e) && cr(t) && cr(n) && t <= e && e < n;
}
function jc(e, t, n, r) {
  if (!Ar(t, n, r))
    throw new Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function ui(e) {
  let t;
  for (t = 0; e > as; e >>= br, t += 1)
    ;
  return t;
}
const on = (e) => (br << BigInt(e)) - br;
function zc(e, t, n) {
  if (typeof e != "number" || e < 2)
    throw new Error("hashLen must be a number");
  if (typeof t != "number" || t < 2)
    throw new Error("qByteLen must be a number");
  if (typeof n != "function")
    throw new Error("hmacFn must be a function");
  const r = (p) => new Uint8Array(p), s = (p) => Uint8Array.of(p);
  let o = r(e), i = r(e), a = 0;
  const l = () => {
    o.fill(1), i.fill(0), a = 0;
  }, c = (...p) => n(i, o, ...p), u = (p = r(0)) => {
    i = c(s(0), p), o = c(), p.length !== 0 && (i = c(s(1), p), o = c());
  }, h = () => {
    if (a++ >= 1e3)
      throw new Error("drbg: tried 1000 values");
    let p = 0;
    const m = [];
    for (; p < t; ) {
      o = c();
      const b = o.slice();
      m.push(b), p += o.length;
    }
    return be(...m);
  };
  return (p, m) => {
    l(), u(p);
    let b;
    for (; !(b = m(h())); )
      u();
    return l(), b;
  };
}
function cs(e, t, n = {}) {
  if (!e || typeof e != "object")
    throw new Error("expected valid options object");
  function r(s, o, i) {
    const a = e[s];
    if (i && a === void 0)
      return;
    const l = typeof a;
    if (l !== o || a === null)
      throw new Error(`param "${s}" is invalid: expected ${o}, got ${l}`);
  }
  Object.entries(t).forEach(([s, o]) => r(s, o, !1)), Object.entries(n).forEach(([s, o]) => r(s, o, !0));
}
function eo(e) {
  const t = /* @__PURE__ */ new WeakMap();
  return (n, ...r) => {
    const s = t.get(n);
    if (s !== void 0)
      return s;
    const o = e(n, ...r);
    return t.set(n, o), o;
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ie = BigInt(0), re = BigInt(1), qe = /* @__PURE__ */ BigInt(2), fi = /* @__PURE__ */ BigInt(3), di = /* @__PURE__ */ BigInt(4), hi = /* @__PURE__ */ BigInt(5), Pc = /* @__PURE__ */ BigInt(7), pi = /* @__PURE__ */ BigInt(8), Fc = /* @__PURE__ */ BigInt(9), yi = /* @__PURE__ */ BigInt(16);
function le(e, t) {
  const n = e % t;
  return n >= ie ? n : t + n;
}
function ce(e, t, n) {
  let r = e;
  for (; t-- > ie; )
    r *= r, r %= n;
  return r;
}
function to(e, t) {
  if (e === ie)
    throw new Error("invert: expected non-zero number");
  if (t <= ie)
    throw new Error("invert: expected positive modulus, got " + t);
  let n = le(e, t), r = t, s = ie, o = re;
  for (; n !== ie; ) {
    const a = r / n, l = r % n, c = s - o * a;
    r = n, n = l, s = o, o = c;
  }
  if (r !== re)
    throw new Error("invert: does not exist");
  return le(s, t);
}
function ls(e, t, n) {
  if (!e.eql(e.sqr(t), n))
    throw new Error("Cannot find square root");
}
function gi(e, t) {
  const n = (e.ORDER + re) / di, r = e.pow(t, n);
  return ls(e, r, t), r;
}
function Hc(e, t) {
  const n = (e.ORDER - hi) / pi, r = e.mul(t, qe), s = e.pow(r, n), o = e.mul(t, s), i = e.mul(e.mul(o, qe), s), a = e.mul(o, e.sub(i, e.ONE));
  return ls(e, a, t), a;
}
function Kc(e) {
  const t = an(e), n = mi(e), r = n(t, t.neg(t.ONE)), s = n(t, r), o = n(t, t.neg(r)), i = (e + Pc) / yi;
  return (a, l) => {
    let c = a.pow(l, i), u = a.mul(c, r);
    const h = a.mul(c, s), d = a.mul(c, o), p = a.eql(a.sqr(u), l), m = a.eql(a.sqr(h), l);
    c = a.cmov(c, u, p), u = a.cmov(d, h, m);
    const b = a.eql(a.sqr(u), l), k = a.cmov(c, u, b);
    return ls(a, k, l), k;
  };
}
function mi(e) {
  if (e < fi)
    throw new Error("sqrt is not defined for small field");
  let t = e - re, n = 0;
  for (; t % qe === ie; )
    t /= qe, n++;
  let r = qe;
  const s = an(e);
  for (; no(s, r) === 1; )
    if (r++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1)
    return gi;
  let o = s.pow(r, t);
  const i = (t + re) / qe;
  return function(l, c) {
    if (l.is0(c))
      return c;
    if (no(l, c) !== 1)
      throw new Error("Cannot find square root");
    let u = n, h = l.mul(l.ONE, o), d = l.pow(c, t), p = l.pow(c, i);
    for (; !l.eql(d, l.ONE); ) {
      if (l.is0(d))
        return l.ZERO;
      let m = 1, b = l.sqr(d);
      for (; !l.eql(b, l.ONE); )
        if (m++, b = l.sqr(b), m === u)
          throw new Error("Cannot find square root");
      const k = re << BigInt(u - m - 1), g = l.pow(h, k);
      u = m, h = l.sqr(g), d = l.mul(d, h), p = l.mul(p, g);
    }
    return p;
  };
}
function Wc(e) {
  return e % di === fi ? gi : e % pi === hi ? Hc : e % yi === Fc ? Kc(e) : mi(e);
}
const Gc = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function Vc(e) {
  const t = {
    ORDER: "bigint",
    MASK: "bigint",
    BYTES: "number",
    BITS: "number"
  }, n = Gc.reduce((r, s) => (r[s] = "function", r), t);
  return cs(e, n), e;
}
function Yc(e, t, n) {
  if (n < ie)
    throw new Error("invalid exponent, negatives unsupported");
  if (n === ie)
    return e.ONE;
  if (n === re)
    return t;
  let r = e.ONE, s = t;
  for (; n > ie; )
    n & re && (r = e.mul(r, s)), s = e.sqr(s), n >>= re;
  return r;
}
function wi(e, t, n = !1) {
  const r = new Array(t.length).fill(n ? e.ZERO : void 0), s = t.reduce((i, a, l) => e.is0(a) ? i : (r[l] = i, e.mul(i, a)), e.ONE), o = e.inv(s);
  return t.reduceRight((i, a, l) => e.is0(a) ? i : (r[l] = e.mul(i, r[l]), e.mul(i, a)), o), r;
}
function no(e, t) {
  const n = (e.ORDER - re) / qe, r = e.pow(t, n), s = e.eql(r, e.ONE), o = e.eql(r, e.ZERO), i = e.eql(r, e.neg(e.ONE));
  if (!s && !o && !i)
    throw new Error("invalid Legendre symbol result");
  return s ? 1 : o ? 0 : -1;
}
function bi(e, t) {
  t !== void 0 && _n(t);
  const n = t !== void 0 ? t : e.toString(2).length, r = Math.ceil(n / 8);
  return { nBitLength: n, nByteLength: r };
}
function an(e, t, n = !1, r = {}) {
  if (e <= ie)
    throw new Error("invalid field: expected ORDER > 0, got " + e);
  let s, o, i = !1, a;
  if (typeof t == "object" && t != null) {
    if (r.sqrt || n)
      throw new Error("cannot specify opts in two arguments");
    const d = t;
    d.BITS && (s = d.BITS), d.sqrt && (o = d.sqrt), typeof d.isLE == "boolean" && (n = d.isLE), typeof d.modFromBytes == "boolean" && (i = d.modFromBytes), a = d.allowedLengths;
  } else
    typeof t == "number" && (s = t), r.sqrt && (o = r.sqrt);
  const { nBitLength: l, nByteLength: c } = bi(e, s);
  if (c > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let u;
  const h = Object.freeze({
    ORDER: e,
    isLE: n,
    BITS: l,
    BYTES: c,
    MASK: on(l),
    ZERO: ie,
    ONE: re,
    allowedLengths: a,
    create: (d) => le(d, e),
    isValid: (d) => {
      if (typeof d != "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof d);
      return ie <= d && d < e;
    },
    is0: (d) => d === ie,
    // is valid and invertible
    isValidNot0: (d) => !h.is0(d) && h.isValid(d),
    isOdd: (d) => (d & re) === re,
    neg: (d) => le(-d, e),
    eql: (d, p) => d === p,
    sqr: (d) => le(d * d, e),
    add: (d, p) => le(d + p, e),
    sub: (d, p) => le(d - p, e),
    mul: (d, p) => le(d * p, e),
    pow: (d, p) => Yc(h, d, p),
    div: (d, p) => le(d * to(p, e), e),
    // Same as above, but doesn't normalize
    sqrN: (d) => d * d,
    addN: (d, p) => d + p,
    subN: (d, p) => d - p,
    mulN: (d, p) => d * p,
    inv: (d) => to(d, e),
    sqrt: o || ((d) => (u || (u = Wc(e)), u(h, d))),
    toBytes: (d) => n ? li(d, c) : Xn(d, c),
    fromBytes: (d, p = !0) => {
      if (a) {
        if (!a.includes(d.length) || d.length > c)
          throw new Error("Field.fromBytes: expected " + a + " bytes, got " + d.length);
        const b = new Uint8Array(c);
        b.set(d, n ? 0 : b.length - d.length), d = b;
      }
      if (d.length !== c)
        throw new Error("Field.fromBytes: expected " + c + " bytes, got " + d.length);
      let m = n ? ci(d) : Tt(d);
      if (i && (m = le(m, e)), !p && !h.isValid(m))
        throw new Error("invalid field element: outside of range 0..ORDER");
      return m;
    },
    // TODO: we don't need it here, move out to separate fn
    invertBatch: (d) => wi(h, d),
    // We can't move this out because Fp6, Fp12 implement it
    // and it's unclear what to return in there.
    cmov: (d, p, m) => m ? p : d
  });
  return Object.freeze(h);
}
function Ai(e) {
  if (typeof e != "bigint")
    throw new Error("field order must be bigint");
  const t = e.toString(2).length;
  return Math.ceil(t / 8);
}
function vi(e) {
  const t = Ai(e);
  return t + Math.ceil(t / 2);
}
function ki(e, t, n = !1) {
  const r = e.length, s = Ai(t), o = vi(t);
  if (r < 16 || r < o || r > 1024)
    throw new Error("expected " + o + "-1024 bytes of input, got " + r);
  const i = n ? ci(e) : Tt(e), a = le(i, t - re) + re;
  return n ? li(a, s) : Xn(a, s);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const _t = BigInt(0), Ze = BigInt(1);
function Bn(e, t) {
  const n = t.negate();
  return e ? n : t;
}
function lr(e, t) {
  const n = wi(e.Fp, t.map((r) => r.Z));
  return t.map((r, s) => e.fromAffine(r.toAffine(n[s])));
}
function Ei(e, t) {
  if (!Number.isSafeInteger(e) || e <= 0 || e > t)
    throw new Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function ur(e, t) {
  Ei(e, t);
  const n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), s = 2 ** e, o = on(e), i = BigInt(e);
  return { windows: n, windowSize: r, mask: o, maxNumber: s, shiftBy: i };
}
function ro(e, t, n) {
  const { windowSize: r, mask: s, maxNumber: o, shiftBy: i } = n;
  let a = Number(e & s), l = e >> i;
  a > r && (a -= o, l += Ze);
  const c = t * r, u = c + Math.abs(a) - 1, h = a === 0, d = a < 0, p = t % 2 !== 0;
  return { nextN: l, offset: u, isZero: h, isNeg: d, isNegF: p, offsetF: c };
}
function qc(e, t) {
  if (!Array.isArray(e))
    throw new Error("array expected");
  e.forEach((n, r) => {
    if (!(n instanceof t))
      throw new Error("invalid point at index " + r);
  });
}
function Zc(e, t) {
  if (!Array.isArray(e))
    throw new Error("array of scalars expected");
  e.forEach((n, r) => {
    if (!t.isValid(n))
      throw new Error("invalid scalar at index " + r);
  });
}
const fr = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap();
function dr(e) {
  return Si.get(e) || 1;
}
function so(e) {
  if (e !== _t)
    throw new Error("invalid wNAF");
}
class Jc {
  // Parametrized with a given Point class (not individual point)
  constructor(t, n) {
    this.BASE = t.BASE, this.ZERO = t.ZERO, this.Fn = t.Fn, this.bits = n;
  }
  // non-const time multiplication ladder
  _unsafeLadder(t, n, r = this.ZERO) {
    let s = t;
    for (; n > _t; )
      n & Ze && (r = r.add(s)), s = s.double(), n >>= Ze;
    return r;
  }
  /**
   * Creates a wNAF precomputation window. Used for caching.
   * Default window size is set by `utils.precompute()` and is equal to 8.
   * Number of precomputed points depends on the curve size:
   * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
   * - 𝑊 is the window size
   * - 𝑛 is the bitlength of the curve order.
   * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
   * @param point Point instance
   * @param W window size
   * @returns precomputed point tables flattened to a single array
   */
  precomputeWindow(t, n) {
    const { windows: r, windowSize: s } = ur(n, this.bits), o = [];
    let i = t, a = i;
    for (let l = 0; l < r; l++) {
      a = i, o.push(a);
      for (let c = 1; c < s; c++)
        a = a.add(i), o.push(a);
      i = a.double();
    }
    return o;
  }
  /**
   * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
   * More compact implementation:
   * https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
   * @returns real and fake (for const-time) points
   */
  wNAF(t, n, r) {
    if (!this.Fn.isValid(r))
      throw new Error("invalid scalar");
    let s = this.ZERO, o = this.BASE;
    const i = ur(t, this.bits);
    for (let a = 0; a < i.windows; a++) {
      const { nextN: l, offset: c, isZero: u, isNeg: h, isNegF: d, offsetF: p } = ro(r, a, i);
      r = l, u ? o = o.add(Bn(d, n[p])) : s = s.add(Bn(h, n[c]));
    }
    return so(r), { p: s, f: o };
  }
  /**
   * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
   * @param acc accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(t, n, r, s = this.ZERO) {
    const o = ur(t, this.bits);
    for (let i = 0; i < o.windows && r !== _t; i++) {
      const { nextN: a, offset: l, isZero: c, isNeg: u } = ro(r, i, o);
      if (r = a, !c) {
        const h = n[l];
        s = s.add(u ? h.negate() : h);
      }
    }
    return so(r), s;
  }
  getPrecomputes(t, n, r) {
    let s = fr.get(n);
    return s || (s = this.precomputeWindow(n, t), t !== 1 && (typeof r == "function" && (s = r(s)), fr.set(n, s))), s;
  }
  cached(t, n, r) {
    const s = dr(t);
    return this.wNAF(s, this.getPrecomputes(s, t, r), n);
  }
  unsafe(t, n, r, s) {
    const o = dr(t);
    return o === 1 ? this._unsafeLadder(t, n, s) : this.wNAFUnsafe(o, this.getPrecomputes(o, t, r), n, s);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(t, n) {
    Ei(n, this.bits), Si.set(t, n), fr.delete(t);
  }
  hasCache(t) {
    return dr(t) !== 1;
  }
}
function Xc(e, t, n, r) {
  let s = t, o = e.ZERO, i = e.ZERO;
  for (; n > _t || r > _t; )
    n & Ze && (o = o.add(s)), r & Ze && (i = i.add(s)), s = s.double(), n >>= Ze, r >>= Ze;
  return { p1: o, p2: i };
}
function Qc(e, t, n, r) {
  qc(n, e), Zc(r, t);
  const s = n.length, o = r.length;
  if (s !== o)
    throw new Error("arrays of points and scalars must have equal length");
  const i = e.ZERO, a = ui(BigInt(s));
  let l = 1;
  a > 12 ? l = a - 3 : a > 4 ? l = a - 2 : a > 0 && (l = 2);
  const c = on(l), u = new Array(Number(c) + 1).fill(i), h = Math.floor((t.BITS - 1) / l) * l;
  let d = i;
  for (let p = h; p >= 0; p -= l) {
    u.fill(i);
    for (let b = 0; b < o; b++) {
      const k = r[b], g = Number(k >> BigInt(p) & c);
      u[g] = u[g].add(n[b]);
    }
    let m = i;
    for (let b = u.length - 1, k = i; b > 0; b--)
      k = k.add(u[b]), m = m.add(k);
    if (d = d.add(m), p !== 0)
      for (let b = 0; b < l; b++)
        d = d.double();
  }
  return d;
}
function oo(e, t, n) {
  if (t) {
    if (t.ORDER !== e)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return Vc(t), t;
  } else
    return an(e, { isLE: n });
}
function el(e, t, n = {}, r) {
  if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object")
    throw new Error(`expected valid ${e} CURVE object`);
  for (const l of ["p", "n", "h"]) {
    const c = t[l];
    if (!(typeof c == "bigint" && c > _t))
      throw new Error(`CURVE.${l} must be positive bigint`);
  }
  const s = oo(t.p, n.Fp, r), o = oo(t.n, n.Fn, r), a = ["Gx", "Gy", "a", "b"];
  for (const l of a)
    if (!s.isValid(t[l]))
      throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);
  return t = Object.freeze(Object.assign({}, t)), { CURVE: t, Fp: s, Fn: o };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const io = (e, t) => (e + (e >= 0 ? t : -t) / xi) / t;
function tl(e, t, n) {
  const [[r, s], [o, i]] = t, a = io(i * e, n), l = io(-s * e, n);
  let c = e - a * r - l * o, u = -a * s - l * i;
  const h = c < _e, d = u < _e;
  h && (c = -c), d && (u = -u);
  const p = on(Math.ceil(ui(n) / 2)) + St;
  if (c < _e || c >= p || u < _e || u >= p)
    throw new Error("splitScalar (endomorphism): failed, k=" + e);
  return { k1neg: h, k1: c, k2neg: d, k2: u };
}
function vr(e) {
  if (!["compact", "recovered", "der"].includes(e))
    throw new Error('Signature format must be "compact", "recovered", or "der"');
  return e;
}
function hr(e, t) {
  const n = {};
  for (let r of Object.keys(t))
    n[r] = e[r] === void 0 ? t[r] : e[r];
  return On(n.lowS, "lowS"), On(n.prehash, "prehash"), n.format !== void 0 && vr(n.format), n;
}
class nl extends Error {
  constructor(t = "") {
    super(t);
  }
}
const Ie = {
  // asn.1 DER encoding utils
  Err: nl,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (e, t) => {
      const { Err: n } = Ie;
      if (e < 0 || e > 256)
        throw new n("tlv.encode: wrong tag");
      if (t.length & 1)
        throw new n("tlv.encode: unpadded data");
      const r = t.length / 2, s = mn(r);
      if (s.length / 2 & 128)
        throw new n("tlv.encode: long form length too big");
      const o = r > 127 ? mn(s.length / 2 | 128) : "";
      return mn(e) + o + s + t;
    },
    // v - value, l - left bytes (unparsed)
    decode(e, t) {
      const { Err: n } = Ie;
      let r = 0;
      if (e < 0 || e > 256)
        throw new n("tlv.encode: wrong tag");
      if (t.length < 2 || t[r++] !== e)
        throw new n("tlv.decode: wrong tlv");
      const s = t[r++], o = !!(s & 128);
      let i = 0;
      if (!o)
        i = s;
      else {
        const l = s & 127;
        if (!l)
          throw new n("tlv.decode(long): indefinite length not supported");
        if (l > 4)
          throw new n("tlv.decode(long): byte length is too big");
        const c = t.subarray(r, r + l);
        if (c.length !== l)
          throw new n("tlv.decode: length bytes not complete");
        if (c[0] === 0)
          throw new n("tlv.decode(long): zero leftmost byte");
        for (const u of c)
          i = i << 8 | u;
        if (r += l, i < 128)
          throw new n("tlv.decode(long): not minimal encoding");
      }
      const a = t.subarray(r, r + i);
      if (a.length !== i)
        throw new n("tlv.decode: wrong value length");
      return { v: a, l: t.subarray(r + i) };
    }
  },
  // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
  // since we always use positive integers here. It must always be empty:
  // - add zero byte if exists
  // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
  _int: {
    encode(e) {
      const { Err: t } = Ie;
      if (e < _e)
        throw new t("integer: negative integers are not allowed");
      let n = mn(e);
      if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1)
        throw new t("unexpected DER parsing assertion: unpadded hex");
      return n;
    },
    decode(e) {
      const { Err: t } = Ie;
      if (e[0] & 128)
        throw new t("invalid signature integer: negative");
      if (e[0] === 0 && !(e[1] & 128))
        throw new t("invalid signature integer: unnecessary leading zero");
      return Tt(e);
    }
  },
  toSig(e) {
    const { Err: t, _int: n, _tlv: r } = Ie, s = Z("signature", e), { v: o, l: i } = r.decode(48, s);
    if (i.length)
      throw new t("invalid signature: left bytes after parsing");
    const { v: a, l } = r.decode(2, o), { v: c, l: u } = r.decode(2, l);
    if (u.length)
      throw new t("invalid signature: left bytes after parsing");
    return { r: n.decode(a), s: n.decode(c) };
  },
  hexFromSig(e) {
    const { _tlv: t, _int: n } = Ie, r = t.encode(2, n.encode(e.r)), s = t.encode(2, n.encode(e.s)), o = r + s;
    return t.encode(48, o);
  }
}, _e = BigInt(0), St = BigInt(1), xi = BigInt(2), wn = BigInt(3), rl = BigInt(4);
function Je(e, t) {
  const { BYTES: n } = e;
  let r;
  if (typeof t == "bigint")
    r = t;
  else {
    let s = Z("private key", t);
    try {
      r = e.fromBytes(s);
    } catch {
      throw new Error(`invalid private key: expected ui8a of size ${n}, got ${typeof t}`);
    }
  }
  if (!e.isValidNot0(r))
    throw new Error("invalid private key: out of range [1..N-1]");
  return r;
}
function sl(e, t = {}) {
  const n = el("weierstrass", e, t), { Fp: r, Fn: s } = n;
  let o = n.CURVE;
  const { h: i, n: a } = o;
  cs(t, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    wrapPrivateKey: "boolean"
  });
  const { endo: l } = t;
  if (l && (!r.is0(o.a) || typeof l.beta != "bigint" || !Array.isArray(l.basises)))
    throw new Error('invalid endo: expected "beta": bigint and "basises": array');
  const c = _i(r, s);
  function u() {
    if (!r.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function h(C, S, E) {
    const { x: v, y: x } = S.toAffine(), O = r.toBytes(v);
    if (On(E, "isCompressed"), E) {
      u();
      const L = !r.isOdd(x);
      return be(Ii(L), O);
    } else
      return be(Uint8Array.of(4), O, r.toBytes(x));
  }
  function d(C) {
    Ye(C, void 0, "Point");
    const { publicKey: S, publicKeyUncompressed: E } = c, v = C.length, x = C[0], O = C.subarray(1);
    if (v === S && (x === 2 || x === 3)) {
      const L = r.fromBytes(O);
      if (!r.isValid(L))
        throw new Error("bad point: is not on curve, wrong x");
      const T = b(L);
      let B;
      try {
        B = r.sqrt(T);
      } catch (W) {
        const K = W instanceof Error ? ": " + W.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + K);
      }
      u();
      const M = r.isOdd(B);
      return (x & 1) === 1 !== M && (B = r.neg(B)), { x: L, y: B };
    } else if (v === E && x === 4) {
      const L = r.BYTES, T = r.fromBytes(O.subarray(0, L)), B = r.fromBytes(O.subarray(L, L * 2));
      if (!k(T, B))
        throw new Error("bad point: is not on curve");
      return { x: T, y: B };
    } else
      throw new Error(`bad point: got length ${v}, expected compressed=${S} or uncompressed=${E}`);
  }
  const p = t.toBytes || h, m = t.fromBytes || d;
  function b(C) {
    const S = r.sqr(C), E = r.mul(S, C);
    return r.add(r.add(E, r.mul(C, o.a)), o.b);
  }
  function k(C, S) {
    const E = r.sqr(S), v = b(C);
    return r.eql(E, v);
  }
  if (!k(o.Gx, o.Gy))
    throw new Error("bad curve params: generator point");
  const g = r.mul(r.pow(o.a, wn), rl), y = r.mul(r.sqr(o.b), BigInt(27));
  if (r.is0(r.add(g, y)))
    throw new Error("bad curve params: a or b");
  function f(C, S, E = !1) {
    if (!r.isValid(S) || E && r.is0(S))
      throw new Error(`bad point coordinate ${C}`);
    return S;
  }
  function w(C) {
    if (!(C instanceof $))
      throw new Error("ProjectivePoint expected");
  }
  function A(C) {
    if (!l || !l.basises)
      throw new Error("no endo");
    return tl(C, l.basises, s.ORDER);
  }
  const N = eo((C, S) => {
    const { X: E, Y: v, Z: x } = C;
    if (r.eql(x, r.ONE))
      return { x: E, y: v };
    const O = C.is0();
    S == null && (S = O ? r.ONE : r.inv(x));
    const L = r.mul(E, S), T = r.mul(v, S), B = r.mul(x, S);
    if (O)
      return { x: r.ZERO, y: r.ZERO };
    if (!r.eql(B, r.ONE))
      throw new Error("invZ was invalid");
    return { x: L, y: T };
  }), _ = eo((C) => {
    if (C.is0()) {
      if (t.allowInfinityPoint && !r.is0(C.Y))
        return;
      throw new Error("bad point: ZERO");
    }
    const { x: S, y: E } = C.toAffine();
    if (!r.isValid(S) || !r.isValid(E))
      throw new Error("bad point: x or y not field elements");
    if (!k(S, E))
      throw new Error("bad point: equation left != right");
    if (!C.isTorsionFree())
      throw new Error("bad point: not in prime-order subgroup");
    return !0;
  });
  function I(C, S, E, v, x) {
    return E = new $(r.mul(E.X, C), E.Y, E.Z), S = Bn(v, S), E = Bn(x, E), S.add(E);
  }
  class $ {
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(S, E, v) {
      this.X = f("x", S), this.Y = f("y", E, !0), this.Z = f("z", v), Object.freeze(this);
    }
    static CURVE() {
      return o;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(S) {
      const { x: E, y: v } = S || {};
      if (!S || !r.isValid(E) || !r.isValid(v))
        throw new Error("invalid affine point");
      if (S instanceof $)
        throw new Error("projective point not allowed");
      return r.is0(E) && r.is0(v) ? $.ZERO : new $(E, v, r.ONE);
    }
    static fromBytes(S) {
      const E = $.fromAffine(m(Ye(S, void 0, "point")));
      return E.assertValidity(), E;
    }
    static fromHex(S) {
      return $.fromBytes(Z("pointHex", S));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     *
     * @param windowSize
     * @param isLazy true will defer table computation until the first multiplication
     * @returns
     */
    precompute(S = 8, E = !0) {
      return H.createCache(this, S), E || this.multiply(wn), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      _(this);
    }
    hasEvenY() {
      const { y: S } = this.toAffine();
      if (!r.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !r.isOdd(S);
    }
    /** Compare one point to another. */
    equals(S) {
      w(S);
      const { X: E, Y: v, Z: x } = this, { X: O, Y: L, Z: T } = S, B = r.eql(r.mul(E, T), r.mul(O, x)), M = r.eql(r.mul(v, T), r.mul(L, x));
      return B && M;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new $(this.X, r.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: S, b: E } = o, v = r.mul(E, wn), { X: x, Y: O, Z: L } = this;
      let T = r.ZERO, B = r.ZERO, M = r.ZERO, R = r.mul(x, x), W = r.mul(O, O), K = r.mul(L, L), U = r.mul(x, O);
      return U = r.add(U, U), M = r.mul(x, L), M = r.add(M, M), T = r.mul(S, M), B = r.mul(v, K), B = r.add(T, B), T = r.sub(W, B), B = r.add(W, B), B = r.mul(T, B), T = r.mul(U, T), M = r.mul(v, M), K = r.mul(S, K), U = r.sub(R, K), U = r.mul(S, U), U = r.add(U, M), M = r.add(R, R), R = r.add(M, R), R = r.add(R, K), R = r.mul(R, U), B = r.add(B, R), K = r.mul(O, L), K = r.add(K, K), R = r.mul(K, U), T = r.sub(T, R), M = r.mul(K, W), M = r.add(M, M), M = r.add(M, M), new $(T, B, M);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(S) {
      w(S);
      const { X: E, Y: v, Z: x } = this, { X: O, Y: L, Z: T } = S;
      let B = r.ZERO, M = r.ZERO, R = r.ZERO;
      const W = o.a, K = r.mul(o.b, wn);
      let U = r.mul(E, O), G = r.mul(v, L), q = r.mul(x, T), se = r.add(E, v), V = r.add(O, L);
      se = r.mul(se, V), V = r.add(U, G), se = r.sub(se, V), V = r.add(E, x);
      let Q = r.add(O, T);
      return V = r.mul(V, Q), Q = r.add(U, q), V = r.sub(V, Q), Q = r.add(v, x), B = r.add(L, T), Q = r.mul(Q, B), B = r.add(G, q), Q = r.sub(Q, B), R = r.mul(W, V), B = r.mul(K, q), R = r.add(B, R), B = r.sub(G, R), R = r.add(G, R), M = r.mul(B, R), G = r.add(U, U), G = r.add(G, U), q = r.mul(W, q), V = r.mul(K, V), G = r.add(G, q), q = r.sub(U, q), q = r.mul(W, q), V = r.add(V, q), U = r.mul(G, V), M = r.add(M, U), U = r.mul(Q, V), B = r.mul(se, B), B = r.sub(B, U), U = r.mul(se, G), R = r.mul(Q, R), R = r.add(R, U), new $(B, M, R);
    }
    subtract(S) {
      return this.add(S.negate());
    }
    is0() {
      return this.equals($.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses wNAF method. Windowed method may be 10% faster,
     * but takes 2x longer to generate and consumes 2x memory.
     * Uses precomputes when available.
     * Uses endomorphism for Koblitz curves.
     * @param scalar by which the point would be multiplied
     * @returns New point
     */
    multiply(S) {
      const { endo: E } = t;
      if (!s.isValidNot0(S))
        throw new Error("invalid scalar: out of range");
      let v, x;
      const O = (L) => H.cached(this, L, (T) => lr($, T));
      if (E) {
        const { k1neg: L, k1: T, k2neg: B, k2: M } = A(S), { p: R, f: W } = O(T), { p: K, f: U } = O(M);
        x = W.add(U), v = I(E.beta, R, K, L, B);
      } else {
        const { p: L, f: T } = O(S);
        v = L, x = T;
      }
      return lr($, [v, x])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(S) {
      const { endo: E } = t, v = this;
      if (!s.isValid(S))
        throw new Error("invalid scalar: out of range");
      if (S === _e || v.is0())
        return $.ZERO;
      if (S === St)
        return v;
      if (H.hasCache(this))
        return this.multiply(S);
      if (E) {
        const { k1neg: x, k1: O, k2neg: L, k2: T } = A(S), { p1: B, p2: M } = Xc($, v, O, T);
        return I(E.beta, B, M, x, L);
      } else
        return H.unsafe(v, S);
    }
    multiplyAndAddUnsafe(S, E, v) {
      const x = this.multiplyUnsafe(E).add(S.multiplyUnsafe(v));
      return x.is0() ? void 0 : x;
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(S) {
      return N(this, S);
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: S } = t;
      return i === St ? !0 : S ? S($, this) : H.unsafe(this, a).is0();
    }
    clearCofactor() {
      const { clearCofactor: S } = t;
      return i === St ? this : S ? S($, this) : this.multiplyUnsafe(i);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(i).is0();
    }
    toBytes(S = !0) {
      return On(S, "isCompressed"), this.assertValidity(), p($, this, S);
    }
    toHex(S = !0) {
      return Et(this.toBytes(S));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
    // TODO: remove
    get px() {
      return this.X;
    }
    get py() {
      return this.X;
    }
    get pz() {
      return this.Z;
    }
    toRawBytes(S = !0) {
      return this.toBytes(S);
    }
    _setWindowSize(S) {
      this.precompute(S);
    }
    static normalizeZ(S) {
      return lr($, S);
    }
    static msm(S, E) {
      return Qc($, s, S, E);
    }
    static fromPrivateKey(S) {
      return $.BASE.multiply(Je(s, S));
    }
  }
  $.BASE = new $(o.Gx, o.Gy, r.ONE), $.ZERO = new $(r.ZERO, r.ONE, r.ZERO), $.Fp = r, $.Fn = s;
  const P = s.BITS, H = new Jc($, t.endo ? Math.ceil(P / 2) : P);
  return $.BASE.precompute(8), $;
}
function Ii(e) {
  return Uint8Array.of(e ? 2 : 3);
}
function _i(e, t) {
  return {
    secretKey: t.BYTES,
    publicKey: 1 + e.BYTES,
    publicKeyUncompressed: 1 + 2 * e.BYTES,
    publicKeyHasPrefix: !0,
    signature: 2 * t.BYTES
  };
}
function ol(e, t = {}) {
  const { Fn: n } = e, r = t.randomBytes || Jn, s = Object.assign(_i(e.Fp, n), { seed: vi(n.ORDER) });
  function o(p) {
    try {
      return !!Je(n, p);
    } catch {
      return !1;
    }
  }
  function i(p, m) {
    const { publicKey: b, publicKeyUncompressed: k } = s;
    try {
      const g = p.length;
      return m === !0 && g !== b || m === !1 && g !== k ? !1 : !!e.fromBytes(p);
    } catch {
      return !1;
    }
  }
  function a(p = r(s.seed)) {
    return ki(Ye(p, s.seed, "seed"), n.ORDER);
  }
  function l(p, m = !0) {
    return e.BASE.multiply(Je(n, p)).toBytes(m);
  }
  function c(p) {
    const m = a(p);
    return { secretKey: m, publicKey: l(m) };
  }
  function u(p) {
    if (typeof p == "bigint")
      return !1;
    if (p instanceof e)
      return !0;
    const { secretKey: m, publicKey: b, publicKeyUncompressed: k } = s;
    if (n.allowedLengths || m === b)
      return;
    const g = Z("key", p).length;
    return g === b || g === k;
  }
  function h(p, m, b = !0) {
    if (u(p) === !0)
      throw new Error("first arg must be private key");
    if (u(m) === !1)
      throw new Error("second arg must be public key");
    const k = Je(n, p);
    return e.fromHex(m).multiply(k).toBytes(b);
  }
  return Object.freeze({ getPublicKey: l, getSharedSecret: h, keygen: c, Point: e, utils: {
    isValidSecretKey: o,
    isValidPublicKey: i,
    randomSecretKey: a,
    // TODO: remove
    isValidPrivateKey: o,
    randomPrivateKey: a,
    normPrivateKeyToScalar: (p) => Je(n, p),
    precompute(p = 8, m = e.BASE) {
      return m.precompute(p, !1);
    }
  }, lengths: s });
}
function il(e, t, n = {}) {
  Zn(t), cs(n, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const r = n.randomBytes || Jn, s = n.hmac || ((E, ...v) => Bt(t, E, be(...v))), { Fp: o, Fn: i } = e, { ORDER: a, BITS: l } = i, { keygen: c, getPublicKey: u, getSharedSecret: h, utils: d, lengths: p } = ol(e, n), m = {
    prehash: !1,
    lowS: typeof n.lowS == "boolean" ? n.lowS : !1,
    format: void 0,
    //'compact' as ECDSASigFormat,
    extraEntropy: !1
  }, b = "compact";
  function k(E) {
    const v = a >> St;
    return E > v;
  }
  function g(E, v) {
    if (!i.isValidNot0(v))
      throw new Error(`invalid signature ${E}: out of range 1..Point.Fn.ORDER`);
    return v;
  }
  function y(E, v) {
    vr(v);
    const x = p.signature, O = v === "compact" ? x : v === "recovered" ? x + 1 : void 0;
    return Ye(E, O, `${v} signature`);
  }
  class f {
    constructor(v, x, O) {
      this.r = g("r", v), this.s = g("s", x), O != null && (this.recovery = O), Object.freeze(this);
    }
    static fromBytes(v, x = b) {
      y(v, x);
      let O;
      if (x === "der") {
        const { r: M, s: R } = Ie.toSig(Ye(v));
        return new f(M, R);
      }
      x === "recovered" && (O = v[0], x = "compact", v = v.subarray(1));
      const L = i.BYTES, T = v.subarray(0, L), B = v.subarray(L, L * 2);
      return new f(i.fromBytes(T), i.fromBytes(B), O);
    }
    static fromHex(v, x) {
      return this.fromBytes($n(v), x);
    }
    addRecoveryBit(v) {
      return new f(this.r, this.s, v);
    }
    recoverPublicKey(v) {
      const x = o.ORDER, { r: O, s: L, recovery: T } = this;
      if (T == null || ![0, 1, 2, 3].includes(T))
        throw new Error("recovery id invalid");
      if (a * xi < x && T > 1)
        throw new Error("recovery id is ambiguous for h>1 curve");
      const M = T === 2 || T === 3 ? O + a : O;
      if (!o.isValid(M))
        throw new Error("recovery id 2 or 3 invalid");
      const R = o.toBytes(M), W = e.fromBytes(be(Ii((T & 1) === 0), R)), K = i.inv(M), U = A(Z("msgHash", v)), G = i.create(-U * K), q = i.create(L * K), se = e.BASE.multiplyUnsafe(G).add(W.multiplyUnsafe(q));
      if (se.is0())
        throw new Error("point at infinify");
      return se.assertValidity(), se;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return k(this.s);
    }
    toBytes(v = b) {
      if (vr(v), v === "der")
        return $n(Ie.hexFromSig(this));
      const x = i.toBytes(this.r), O = i.toBytes(this.s);
      if (v === "recovered") {
        if (this.recovery == null)
          throw new Error("recovery bit must be present");
        return be(Uint8Array.of(this.recovery), x, O);
      }
      return be(x, O);
    }
    toHex(v) {
      return Et(this.toBytes(v));
    }
    // TODO: remove
    assertValidity() {
    }
    static fromCompact(v) {
      return f.fromBytes(Z("sig", v), "compact");
    }
    static fromDER(v) {
      return f.fromBytes(Z("sig", v), "der");
    }
    normalizeS() {
      return this.hasHighS() ? new f(this.r, i.neg(this.s), this.recovery) : this;
    }
    toDERRawBytes() {
      return this.toBytes("der");
    }
    toDERHex() {
      return Et(this.toBytes("der"));
    }
    toCompactRawBytes() {
      return this.toBytes("compact");
    }
    toCompactHex() {
      return Et(this.toBytes("compact"));
    }
  }
  const w = n.bits2int || function(v) {
    if (v.length > 8192)
      throw new Error("input is too large");
    const x = Tt(v), O = v.length * 8 - l;
    return O > 0 ? x >> BigInt(O) : x;
  }, A = n.bits2int_modN || function(v) {
    return i.create(w(v));
  }, N = on(l);
  function _(E) {
    return jc("num < 2^" + l, E, _e, N), i.toBytes(E);
  }
  function I(E, v) {
    return Ye(E, void 0, "message"), v ? Ye(t(E), void 0, "prehashed message") : E;
  }
  function $(E, v, x) {
    if (["recovered", "canonical"].some((G) => G in x))
      throw new Error("sign() legacy options not supported");
    const { lowS: O, prehash: L, extraEntropy: T } = hr(x, m);
    E = I(E, L);
    const B = A(E), M = Je(i, v), R = [_(M), _(B)];
    if (T != null && T !== !1) {
      const G = T === !0 ? r(p.secretKey) : T;
      R.push(Z("extraEntropy", G));
    }
    const W = be(...R), K = B;
    function U(G) {
      const q = w(G);
      if (!i.isValidNot0(q))
        return;
      const se = i.inv(q), V = e.BASE.multiply(q).toAffine(), Q = i.create(V.x);
      if (Q === _e)
        return;
      const hn = i.create(se * i.create(K + Q * M));
      if (hn === _e)
        return;
      let Ws = (V.x === Q ? 0 : 2) | Number(V.y & St), Gs = hn;
      return O && k(hn) && (Gs = i.neg(hn), Ws ^= 1), new f(Q, Gs, Ws);
    }
    return { seed: W, k2sig: U };
  }
  function P(E, v, x = {}) {
    E = Z("message", E);
    const { seed: O, k2sig: L } = $(E, v, x);
    return zc(t.outputLen, i.BYTES, s)(O, L);
  }
  function H(E) {
    let v;
    const x = typeof E == "string" || qn(E), O = !x && E !== null && typeof E == "object" && typeof E.r == "bigint" && typeof E.s == "bigint";
    if (!x && !O)
      throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    if (O)
      v = new f(E.r, E.s);
    else if (x) {
      try {
        v = f.fromBytes(Z("sig", E), "der");
      } catch (L) {
        if (!(L instanceof Ie.Err))
          throw L;
      }
      if (!v)
        try {
          v = f.fromBytes(Z("sig", E), "compact");
        } catch {
          return !1;
        }
    }
    return v || !1;
  }
  function C(E, v, x, O = {}) {
    const { lowS: L, prehash: T, format: B } = hr(O, m);
    if (x = Z("publicKey", x), v = I(Z("message", v), T), "strict" in O)
      throw new Error("options.strict was renamed to lowS");
    const M = B === void 0 ? H(E) : f.fromBytes(Z("sig", E), B);
    if (M === !1)
      return !1;
    try {
      const R = e.fromBytes(x);
      if (L && M.hasHighS())
        return !1;
      const { r: W, s: K } = M, U = A(v), G = i.inv(K), q = i.create(U * G), se = i.create(W * G), V = e.BASE.multiplyUnsafe(q).add(R.multiplyUnsafe(se));
      return V.is0() ? !1 : i.create(V.x) === W;
    } catch {
      return !1;
    }
  }
  function S(E, v, x = {}) {
    const { prehash: O } = hr(x, m);
    return v = I(v, O), f.fromBytes(E, "recovered").recoverPublicKey(v).toBytes();
  }
  return Object.freeze({
    keygen: c,
    getPublicKey: u,
    getSharedSecret: h,
    utils: d,
    lengths: p,
    Point: e,
    sign: P,
    verify: C,
    recoverPublicKey: S,
    Signature: f,
    hash: t
  });
}
function al(e) {
  const t = {
    a: e.a,
    b: e.b,
    p: e.Fp.ORDER,
    n: e.n,
    h: e.h,
    Gx: e.Gx,
    Gy: e.Gy
  }, n = e.Fp;
  let r = e.allowedPrivateKeyLengths ? Array.from(new Set(e.allowedPrivateKeyLengths.map((i) => Math.ceil(i / 2)))) : void 0;
  const s = an(t.n, {
    BITS: e.nBitLength,
    allowedLengths: r,
    modFromBytes: e.wrapPrivateKey
  }), o = {
    Fp: n,
    Fn: s,
    allowInfinityPoint: e.allowInfinityPoint,
    endo: e.endo,
    isTorsionFree: e.isTorsionFree,
    clearCofactor: e.clearCofactor,
    fromBytes: e.fromBytes,
    toBytes: e.toBytes
  };
  return { CURVE: t, curveOpts: o };
}
function cl(e) {
  const { CURVE: t, curveOpts: n } = al(e), r = {
    hmac: e.hmac,
    randomBytes: e.randomBytes,
    lowS: e.lowS,
    bits2int: e.bits2int,
    bits2int_modN: e.bits2int_modN
  };
  return { CURVE: t, curveOpts: n, hash: e.hash, ecdsaOpts: r };
}
function ll(e, t) {
  const n = t.Point;
  return Object.assign({}, t, {
    ProjectivePoint: n,
    CURVE: Object.assign({}, e, bi(n.Fn.ORDER, n.Fn.BITS))
  });
}
function ul(e) {
  const { CURVE: t, curveOpts: n, hash: r, ecdsaOpts: s } = cl(e), o = sl(t, n), i = il(o, r, s);
  return ll(e, i);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function fl(e, t) {
  const n = (r) => ul({ ...e, hash: r });
  return { ...n(t), create: n };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Nt = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, dl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, hl = /* @__PURE__ */ BigInt(0), ao = /* @__PURE__ */ BigInt(1), kr = /* @__PURE__ */ BigInt(2);
function pl(e) {
  const t = Nt.p, n = BigInt(3), r = BigInt(6), s = BigInt(11), o = BigInt(22), i = BigInt(23), a = BigInt(44), l = BigInt(88), c = e * e * e % t, u = c * c * e % t, h = ce(u, n, t) * u % t, d = ce(h, n, t) * u % t, p = ce(d, kr, t) * c % t, m = ce(p, s, t) * p % t, b = ce(m, o, t) * m % t, k = ce(b, a, t) * b % t, g = ce(k, l, t) * k % t, y = ce(g, a, t) * b % t, f = ce(y, n, t) * u % t, w = ce(f, i, t) * m % t, A = ce(w, r, t) * c % t, N = ce(A, kr, t);
  if (!Tn.eql(Tn.sqr(N), e))
    throw new Error("Cannot find square root");
  return N;
}
const Tn = an(Nt.p, { sqrt: pl }), cn = fl({ ...Nt, Fp: Tn, lowS: !0, endo: dl }, $e), co = {};
function Ln(e, ...t) {
  let n = co[e];
  if (n === void 0) {
    const r = $e(is(e));
    n = be(r, r), co[e] = n;
  }
  return $e(be(n, ...t));
}
const us = (e) => e.toBytes(!0).slice(1), Lt = cn.Point, fs = (e) => e % kr === hl;
function Er(e) {
  const { Fn: t, BASE: n } = Lt, r = Je(t, e), s = n.multiply(r);
  return { scalar: fs(s.y) ? r : t.neg(r), bytes: us(s) };
}
function Ni(e) {
  const t = Tn;
  if (!t.isValidNot0(e))
    throw new Error("invalid x: Fail if x ≥ p");
  const n = t.create(e * e), r = t.create(n * e + BigInt(7));
  let s = t.sqrt(r);
  fs(s) || (s = t.neg(s));
  const o = Lt.fromAffine({ x: e, y: s });
  return o.assertValidity(), o;
}
const Wt = Tt;
function $i(...e) {
  return Lt.Fn.create(Wt(Ln("BIP0340/challenge", ...e)));
}
function lo(e) {
  return Er(e).bytes;
}
function yl(e, t, n = Jn(32)) {
  const { Fn: r } = Lt, s = Z("message", e), { bytes: o, scalar: i } = Er(t), a = Z("auxRand", n, 32), l = r.toBytes(i ^ Wt(Ln("BIP0340/aux", a))), c = Ln("BIP0340/nonce", l, o, s), { bytes: u, scalar: h } = Er(c), d = $i(u, o, s), p = new Uint8Array(64);
  if (p.set(u, 0), p.set(r.toBytes(r.create(h + d * i)), 32), !Oi(p, s, o))
    throw new Error("sign: Invalid signature produced");
  return p;
}
function Oi(e, t, n) {
  const { Fn: r, BASE: s } = Lt, o = Z("signature", e, 64), i = Z("message", t), a = Z("publicKey", n, 32);
  try {
    const l = Ni(Wt(a)), c = Wt(o.subarray(0, 32));
    if (!Ar(c, ao, Nt.p))
      return !1;
    const u = Wt(o.subarray(32, 64));
    if (!Ar(u, ao, Nt.n))
      return !1;
    const h = $i(r.toBytes(c), us(l), i), d = s.multiplyUnsafe(u).add(l.multiplyUnsafe(r.neg(h))), { x: p, y: m } = d.toAffine();
    return !(d.is0() || !fs(m) || p !== c);
  } catch {
    return !1;
  }
}
const Qn = /* @__PURE__ */ (() => {
  const n = (s = Jn(48)) => ki(s, Nt.n);
  cn.utils.randomSecretKey;
  function r(s) {
    const o = n(s);
    return { secretKey: o, publicKey: lo(o) };
  }
  return {
    keygen: r,
    getPublicKey: lo,
    sign: yl,
    verify: Oi,
    Point: Lt,
    utils: {
      randomSecretKey: n,
      randomPrivateKey: n,
      taggedHash: Ln,
      // TODO: remove
      lift_x: Ni,
      pointToBytes: us,
      numberToBytesBE: Xn,
      bytesToNumberBE: Tt,
      mod: le
    },
    lengths: {
      secretKey: 32,
      publicKey: 32,
      publicKeyHasPrefix: !1,
      signature: 64,
      seed: 48
    }
  };
})(), gl = cn.CURVE.n;
function ml(e) {
  let t = 0n;
  for (const n of e)
    t = t << 8n | BigInt(n);
  return t;
}
function wl(e) {
  const t = new Uint8Array(32);
  let n = e;
  for (let r = 31; r >= 0; r--)
    t[r] = Number(n & 0xffn), n >>= 8n;
  return t;
}
function Th(e, t) {
  const n = He(t);
  for (let r = 0; r <= 255; r++) {
    const s = Yn(n, new Uint8Array([0, r])), o = ii(e, s, 32), i = ml(o);
    if (i >= 1n && i < gl)
      return { scalar: wl(i), counter: r };
  }
  throw new Error("ScalarExpand: exhausted 256 counters without a valid scalar (should not happen in practice).");
}
const bl = cn.CURVE.n;
function Al(e) {
  if (e.length !== 32)
    return !1;
  let t = 0n;
  for (const n of e)
    t = t << 8n | BigInt(n);
  return t >= 1n && t < bl;
}
function Lh() {
  for (; ; ) {
    const e = Go(32);
    if (Al(e))
      return e;
  }
}
function vl(e) {
  return Qn.getPublicKey(e);
}
function Mh(e) {
  return sn(vl(e));
}
function kl(e, t) {
  return Qn.sign(e, t);
}
function El(e, t, n) {
  try {
    return Qn.verify(e, t, n);
  } catch {
    return !1;
  }
}
function Bi(e) {
  if (typeof e != "string" || !/^[0-9a-f]{64}$/u.test(e))
    return !1;
  try {
    return Qn.utils.lift_x(BigInt("0x" + e)), !0;
  } catch {
    return !1;
  }
}
/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function $t(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Sl(e, ...t) {
  if (!$t(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Ti(e, t) {
  return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((n) => typeof n == "string") : t.every((n) => Number.isSafeInteger(n)) : !1;
}
function Li(e) {
  if (typeof e != "function")
    throw new Error("function expected");
  return !0;
}
function ot(e, t) {
  if (typeof t != "string")
    throw new Error(`${e}: string expected`);
  return !0;
}
function Mt(e) {
  if (!Number.isSafeInteger(e))
    throw new Error(`invalid integer: ${e}`);
}
function Mn(e) {
  if (!Array.isArray(e))
    throw new Error("array expected");
}
function Rn(e, t) {
  if (!Ti(!0, t))
    throw new Error(`${e}: array of strings expected`);
}
function ds(e, t) {
  if (!Ti(!1, t))
    throw new Error(`${e}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function hs(...e) {
  const t = (o) => o, n = (o, i) => (a) => o(i(a)), r = e.map((o) => o.encode).reduceRight(n, t), s = e.map((o) => o.decode).reduce(n, t);
  return { encode: r, decode: s };
}
// @__NO_SIDE_EFFECTS__
function ps(e) {
  const t = typeof e == "string" ? e.split("") : e, n = t.length;
  Rn("alphabet", t);
  const r = new Map(t.map((s, o) => [s, o]));
  return {
    encode: (s) => (Mn(s), s.map((o) => {
      if (!Number.isSafeInteger(o) || o < 0 || o >= n)
        throw new Error(`alphabet.encode: digit index outside alphabet "${o}". Allowed: ${e}`);
      return t[o];
    })),
    decode: (s) => (Mn(s), s.map((o) => {
      ot("alphabet.decode", o);
      const i = r.get(o);
      if (i === void 0)
        throw new Error(`Unknown letter: "${o}". Allowed: ${e}`);
      return i;
    }))
  };
}
// @__NO_SIDE_EFFECTS__
function ys(e = "") {
  return ot("join", e), {
    encode: (t) => (Rn("join.decode", t), t.join(e)),
    decode: (t) => (ot("join.decode", t), t.split(e))
  };
}
// @__NO_SIDE_EFFECTS__
function Mi(e, t = "=") {
  return Mt(e), ot("padding", t), {
    encode(n) {
      for (Rn("padding.encode", n); n.length * e % 8; )
        n.push(t);
      return n;
    },
    decode(n) {
      Rn("padding.decode", n);
      let r = n.length;
      if (r * e % 8)
        throw new Error("padding: invalid, string should have whole number of bytes");
      for (; r > 0 && n[r - 1] === t; r--)
        if ((r - 1) * e % 8 === 0)
          throw new Error("padding: invalid, string has too much padding");
      return n.slice(0, r);
    }
  };
}
function Sr(e, t, n) {
  if (t < 2)
    throw new Error(`convertRadix: invalid from=${t}, base cannot be less than 2`);
  if (n < 2)
    throw new Error(`convertRadix: invalid to=${n}, base cannot be less than 2`);
  if (Mn(e), !e.length)
    return [];
  let r = 0;
  const s = [], o = Array.from(e, (a) => {
    if (Mt(a), a < 0 || a >= t)
      throw new Error(`invalid integer: ${a}`);
    return a;
  }), i = o.length;
  for (; ; ) {
    let a = 0, l = !0;
    for (let c = r; c < i; c++) {
      const u = o[c], h = t * a, d = h + u;
      if (!Number.isSafeInteger(d) || h / t !== a || d - u !== h)
        throw new Error("convertRadix: carry overflow");
      const p = d / n;
      a = d % n;
      const m = Math.floor(p);
      if (o[c] = m, !Number.isSafeInteger(m) || m * n + a !== d)
        throw new Error("convertRadix: carry overflow");
      if (l)
        m ? l = !1 : r = c;
      else continue;
    }
    if (s.push(a), l)
      break;
  }
  for (let a = 0; a < e.length - 1 && e[a] === 0; a++)
    s.push(0);
  return s.reverse();
}
const Ri = (e, t) => t === 0 ? e : Ri(t, e % t), Cn = /* @__NO_SIDE_EFFECTS__ */ (e, t) => e + (t - Ri(e, t)), Sn = /* @__PURE__ */ (() => {
  let e = [];
  for (let t = 0; t < 40; t++)
    e.push(2 ** t);
  return e;
})();
function Dn(e, t, n, r) {
  if (Mn(e), t <= 0 || t > 32)
    throw new Error(`convertRadix2: wrong from=${t}`);
  if (n <= 0 || n > 32)
    throw new Error(`convertRadix2: wrong to=${n}`);
  if (/* @__PURE__ */ Cn(t, n) > 32)
    throw new Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${/* @__PURE__ */ Cn(t, n)}`);
  let s = 0, o = 0;
  const i = Sn[t], a = Sn[n] - 1, l = [];
  for (const c of e) {
    if (Mt(c), c >= i)
      throw new Error(`convertRadix2: invalid data word=${c} from=${t}`);
    if (s = s << t | c, o + t > 32)
      throw new Error(`convertRadix2: carry overflow pos=${o} from=${t}`);
    for (o += t; o >= n; o -= n)
      l.push((s >> o - n & a) >>> 0);
    const u = Sn[o];
    if (u === void 0)
      throw new Error("invalid carry");
    s &= u - 1;
  }
  if (s = s << n - o & a, !r && o >= t)
    throw new Error("Excess padding");
  if (!r && s > 0)
    throw new Error(`Non-zero padding: ${s}`);
  return r && o > 0 && l.push(s >>> 0), l;
}
// @__NO_SIDE_EFFECTS__
function xl(e) {
  Mt(e);
  const t = 2 ** 8;
  return {
    encode: (n) => {
      if (!$t(n))
        throw new Error("radix.encode input should be Uint8Array");
      return Sr(Array.from(n), t, e);
    },
    decode: (n) => (ds("radix.decode", n), Uint8Array.from(Sr(n, e, t)))
  };
}
// @__NO_SIDE_EFFECTS__
function gs(e, t = !1) {
  if (Mt(e), e <= 0 || e > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ Cn(8, e) > 32 || /* @__PURE__ */ Cn(e, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (n) => {
      if (!$t(n))
        throw new Error("radix2.encode input should be Uint8Array");
      return Dn(Array.from(n), 8, e, !t);
    },
    decode: (n) => (ds("radix2.decode", n), Uint8Array.from(Dn(n, e, 8, t)))
  };
}
function uo(e) {
  return Li(e), function(...t) {
    try {
      return e.apply(null, t);
    } catch {
    }
  };
}
function Il(e, t) {
  return Mt(e), Li(t), {
    encode(n) {
      if (!$t(n))
        throw new Error("checksum.encode: input should be Uint8Array");
      const r = t(n).slice(0, e), s = new Uint8Array(n.length + e);
      return s.set(n), s.set(r, n.length), s;
    },
    decode(n) {
      if (!$t(n))
        throw new Error("checksum.decode: input should be Uint8Array");
      const r = n.slice(0, -e), s = n.slice(-e), o = t(r).slice(0, e);
      for (let i = 0; i < e; i++)
        if (o[i] !== s[i])
          throw new Error("Invalid checksum");
      return r;
    }
  };
}
const Rh = {
  alphabet: ps,
  chain: hs,
  checksum: Il,
  convertRadix: Sr,
  convertRadix2: Dn,
  radix: xl,
  radix2: gs,
  join: ys,
  padding: Mi
}, _l = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", Nl = (e, t) => {
  ot("base64", e);
  const n = /^[A-Za-z0-9=+/]+$/, r = "base64";
  if (e.length > 0 && !n.test(e))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(e, { alphabet: r, lastChunkHandling: "strict" });
}, Ci = _l ? {
  encode(e) {
    return Sl(e), e.toBase64();
  },
  decode(e) {
    return Nl(e);
  }
} : /* @__PURE__ */ hs(/* @__PURE__ */ gs(6), /* @__PURE__ */ ps("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ Mi(6), /* @__PURE__ */ ys("")), xr = /* @__PURE__ */ hs(/* @__PURE__ */ ps("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), /* @__PURE__ */ ys("")), fo = [996825010, 642813549, 513874426, 1027748829, 705979059];
function Dt(e) {
  const t = e >> 25;
  let n = (e & 33554431) << 5;
  for (let r = 0; r < fo.length; r++)
    (t >> r & 1) === 1 && (n ^= fo[r]);
  return n;
}
function ho(e, t, n = 1) {
  const r = e.length;
  let s = 1;
  for (let o = 0; o < r; o++) {
    const i = e.charCodeAt(o);
    if (i < 33 || i > 126)
      throw new Error(`Invalid prefix (${e})`);
    s = Dt(s) ^ i >> 5;
  }
  s = Dt(s);
  for (let o = 0; o < r; o++)
    s = Dt(s) ^ e.charCodeAt(o) & 31;
  for (let o of t)
    s = Dt(s) ^ o;
  for (let o = 0; o < 6; o++)
    s = Dt(s);
  return s ^= n, xr.encode(Dn([s % Sn[30]], 30, 5, !1));
}
// @__NO_SIDE_EFFECTS__
function $l(e) {
  const t = e === "bech32" ? 1 : 734539939, n = /* @__PURE__ */ gs(5), r = n.decode, s = n.encode, o = uo(r);
  function i(h, d, p = 90) {
    ot("bech32.encode prefix", h), $t(d) && (d = Array.from(d)), ds("bech32.encode", d);
    const m = h.length;
    if (m === 0)
      throw new TypeError(`Invalid prefix length ${m}`);
    const b = m + 7 + d.length;
    if (p !== !1 && b > p)
      throw new TypeError(`Length ${b} exceeds limit ${p}`);
    const k = h.toLowerCase(), g = ho(k, d, t);
    return `${k}1${xr.encode(d)}${g}`;
  }
  function a(h, d = 90) {
    ot("bech32.decode input", h);
    const p = h.length;
    if (p < 8 || d !== !1 && p > d)
      throw new TypeError(`invalid string length: ${p} (${h}). Expected (8..${d})`);
    const m = h.toLowerCase();
    if (h !== m && h !== h.toUpperCase())
      throw new Error("String must be lowercase or uppercase");
    const b = m.lastIndexOf("1");
    if (b === 0 || b === -1)
      throw new Error('Letter "1" must be present between prefix and data only');
    const k = m.slice(0, b), g = m.slice(b + 1);
    if (g.length < 6)
      throw new Error("Data must be at least 6 characters long");
    const y = xr.decode(g).slice(0, -6), f = ho(k, y, t);
    if (!g.endsWith(f))
      throw new Error(`Invalid checksum in ${h}: expected "${f}"`);
    return { prefix: k, words: y };
  }
  const l = uo(a);
  function c(h) {
    const { prefix: d, words: p } = a(h, !1);
    return { prefix: d, words: p, bytes: r(p) };
  }
  function u(h, d) {
    return i(h, s(d));
  }
  return {
    encode: i,
    decode: a,
    encodeFromBytes: u,
    decodeToBytes: c,
    decodeUnsafe: l,
    fromWords: r,
    fromWordsUnsafe: o,
    toWords: s
  };
}
const Jt = /* @__PURE__ */ $l("bech32");
var pr, po;
function Ol() {
  return po || (po = 1, pr = function e(t) {
    if (typeof t == "number" && isNaN(t))
      throw new Error("NaN is not allowed");
    if (typeof t == "number" && !isFinite(t))
      throw new Error("Infinity is not allowed");
    return t === null || typeof t != "object" ? JSON.stringify(t) : t.toJSON instanceof Function ? e(t.toJSON()) : Array.isArray(t) ? `[${t.reduce((s, o, i) => `${s}${i === 0 ? "" : ","}${e(o === void 0 || typeof o == "symbol" ? null : o)}`, "")}]` : `{${Object.keys(t).sort().reduce((r, s) => {
      if (t[s] === void 0 || typeof t[s] == "symbol")
        return r;
      const o = r.length === 0 ? "" : ",";
      return `${r}${o}${e(s)}:${e(t[s])}`;
    }, "")}}`;
  }), pr;
}
var Bl = Ol();
const Ch = /* @__PURE__ */ oc(Bl);
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function Tl(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function yo(e) {
  if (typeof e != "boolean")
    throw new TypeError(`boolean expected, not ${e}`);
}
function yr(e) {
  if (typeof e != "number")
    throw new TypeError("number expected, got " + typeof e);
  if (!Number.isSafeInteger(e) || e < 0)
    throw new RangeError("positive integer expected, got " + e);
}
function fe(e, t, n = "") {
  const r = Tl(e), s = e?.length, o = t !== void 0;
  if (!r || o && s !== t) {
    const i = n && `"${n}" `, a = o ? ` of length ${t}` : "", l = r ? `length=${s}` : `type=${typeof e}`, c = i + "expected Uint8Array" + a + ", got " + l;
    throw r ? new RangeError(c) : new TypeError(c);
  }
  return e;
}
function Ne(e) {
  return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function go(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
const xt = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, Ll = (e) => e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255, Ml = (e) => {
  for (let t = 0; t < e.length; t++)
    e[t] = Ll(e[t]);
  return e;
}, Xe = xt ? (e) => e : Ml;
function Rl(e, t) {
  return !e.byteLength || !t.byteLength ? !1 : e.buffer === t.buffer && // best we can do, may fail with an obscure Proxy
  e.byteOffset < t.byteOffset + t.byteLength && // a starts before b end
  t.byteOffset < e.byteOffset + e.byteLength;
}
function Dh(e, t) {
  if (Rl(e, t) && e.byteOffset < t.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
function Cl(e, t) {
  if (t == null || typeof t != "object")
    throw new Error("options must be defined");
  return Object.assign(e, t);
}
const Uh = /* @__NO_SIDE_EFFECTS__ */ (e, t) => {
  function n(r, ...s) {
    if (fe(r, void 0, "key"), e.nonceLength !== void 0) {
      const u = s[0];
      fe(u, e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
    }
    const o = e.tagLength;
    o && s[1] !== void 0 && fe(s[1], void 0, "AAD");
    const i = t(r, ...s), a = (u, h) => {
      if (h !== void 0) {
        if (u !== 2)
          throw new Error("cipher output not supported");
        fe(h, void 0, "output");
      }
    };
    let l = !1;
    return {
      encrypt(u, h) {
        if (l)
          throw new Error("cannot encrypt() twice with same key + nonce");
        return l = !0, fe(u), a(i.encrypt.length, h), i.encrypt(u, h);
      },
      decrypt(u, h) {
        if (fe(u), o && u.length < o)
          throw new Error('"ciphertext" expected length bigger than tagLength=' + o);
        return a(i.decrypt.length, h), i.decrypt(u, h);
      }
    };
  }
  return Object.assign(n, e), n;
};
function Dl(e, t, n = !0) {
  if (t === void 0)
    return new Uint8Array(e);
  if (fe(t, void 0, "output"), t.length !== e)
    throw new Error('"output" expected Uint8Array of length ' + e + ", got: " + t.length);
  if (n && !Un(t))
    throw new Error("invalid output, must be aligned");
  return t;
}
function Un(e) {
  return e.byteOffset % 4 === 0;
}
function mo(e) {
  return Uint8Array.from(fe(e));
}
const Di = (e) => Uint8Array.from(e.split(""), (t) => t.charCodeAt(0)), Ul = Xe(Ne(Di("expand 16-byte k"))), jl = Xe(Ne(Di("expand 32-byte k")));
function j(e, t) {
  return e << t | e >>> 32 - t;
}
const Ut = 64, zl = 16, Ir = 2 ** 32 - 1, wo = /* @__PURE__ */ Uint32Array.of();
function Pl(e, t, n, r, s, o, i, a) {
  const l = s.length, c = new Uint8Array(Ut), u = Ne(c), h = xt && Un(s) && Un(o), d = h ? Ne(s) : wo, p = h ? Ne(o) : wo;
  if (!xt) {
    for (let m = 0; m < l; i++) {
      if (e(t, n, r, u, i, a), Xe(u), i >= Ir)
        throw new Error("arx: counter overflow");
      const b = Math.min(Ut, l - m);
      for (let k = 0, g; k < b; k++)
        g = m + k, o[g] = s[g] ^ c[k];
      m += b;
    }
    return;
  }
  for (let m = 0; m < l; i++) {
    if (e(t, n, r, u, i, a), i >= Ir)
      throw new Error("arx: counter overflow");
    const b = Math.min(Ut, l - m);
    if (h && b === Ut) {
      const k = m / 4;
      if (m % 4 !== 0)
        throw new Error("arx: invalid block position");
      for (let g = 0, y; g < zl; g++)
        y = k + g, p[y] = d[y] ^ u[g];
      m += Ut;
      continue;
    }
    for (let k = 0, g; k < b; k++)
      g = m + k, o[g] = s[g] ^ c[k];
    m += b;
  }
}
function Fl(e, t) {
  const { allowShortKeys: n, extendNonceFn: r, counterLength: s, counterRight: o, rounds: i } = Cl({ allowShortKeys: !1, counterLength: 8, counterRight: !1, rounds: 20 }, t);
  if (typeof e != "function")
    throw new Error("core must be a function");
  return yr(s), yr(i), yo(o), yo(n), (a, l, c, u, h = 0) => {
    fe(a, void 0, "key"), fe(l, void 0, "nonce"), fe(c, void 0, "data");
    const d = c.length;
    if (u = Dl(d, u, !1), yr(h), h < 0 || h >= Ir)
      throw new Error("arx: counter overflow");
    const p = [];
    let m = a.length, b, k;
    if (m === 32)
      p.push(b = mo(a)), k = jl;
    else if (m === 16 && n)
      b = new Uint8Array(32), b.set(a), b.set(a, 16), k = Ul, p.push(b);
    else
      throw fe(a, 32, "arx key"), new Error("invalid key size");
    (!xt || !Un(l)) && p.push(l = mo(l));
    let g = Ne(b);
    if (r) {
      if (l.length !== 24)
        throw new Error("arx: extended nonce must be 24 bytes");
      const w = l.subarray(0, 16);
      if (xt)
        r(k, g, Ne(w), g);
      else {
        const A = Xe(Uint32Array.from(k));
        r(A, g, Ne(w), g), go(A), Xe(g);
      }
      l = l.subarray(16);
    } else xt || Xe(g);
    const y = 16 - s;
    if (y !== l.length)
      throw new Error(`arx: nonce must be ${y} or 16 bytes`);
    if (y !== 12) {
      const w = new Uint8Array(12);
      w.set(l, o ? 0 : 12 - l.length), l = w, p.push(l);
    }
    const f = Xe(Ne(l));
    try {
      return Pl(e, k, g, f, c, u, h, i), u;
    } finally {
      go(...p);
    }
  };
}
function Hl(e, t, n, r, s, o = 20) {
  let i = e[0], a = e[1], l = e[2], c = e[3], u = t[0], h = t[1], d = t[2], p = t[3], m = t[4], b = t[5], k = t[6], g = t[7], y = s, f = n[0], w = n[1], A = n[2], N = i, _ = a, I = l, $ = c, P = u, H = h, C = d, S = p, E = m, v = b, x = k, O = g, L = y, T = f, B = w, M = A;
  for (let W = 0; W < o; W += 2)
    N = N + P | 0, L = j(L ^ N, 16), E = E + L | 0, P = j(P ^ E, 12), N = N + P | 0, L = j(L ^ N, 8), E = E + L | 0, P = j(P ^ E, 7), _ = _ + H | 0, T = j(T ^ _, 16), v = v + T | 0, H = j(H ^ v, 12), _ = _ + H | 0, T = j(T ^ _, 8), v = v + T | 0, H = j(H ^ v, 7), I = I + C | 0, B = j(B ^ I, 16), x = x + B | 0, C = j(C ^ x, 12), I = I + C | 0, B = j(B ^ I, 8), x = x + B | 0, C = j(C ^ x, 7), $ = $ + S | 0, M = j(M ^ $, 16), O = O + M | 0, S = j(S ^ O, 12), $ = $ + S | 0, M = j(M ^ $, 8), O = O + M | 0, S = j(S ^ O, 7), N = N + H | 0, M = j(M ^ N, 16), x = x + M | 0, H = j(H ^ x, 12), N = N + H | 0, M = j(M ^ N, 8), x = x + M | 0, H = j(H ^ x, 7), _ = _ + C | 0, L = j(L ^ _, 16), O = O + L | 0, C = j(C ^ O, 12), _ = _ + C | 0, L = j(L ^ _, 8), O = O + L | 0, C = j(C ^ O, 7), I = I + S | 0, T = j(T ^ I, 16), E = E + T | 0, S = j(S ^ E, 12), I = I + S | 0, T = j(T ^ I, 8), E = E + T | 0, S = j(S ^ E, 7), $ = $ + P | 0, B = j(B ^ $, 16), v = v + B | 0, P = j(P ^ v, 12), $ = $ + P | 0, B = j(B ^ $, 8), v = v + B | 0, P = j(P ^ v, 7);
  let R = 0;
  r[R++] = i + N | 0, r[R++] = a + _ | 0, r[R++] = l + I | 0, r[R++] = c + $ | 0, r[R++] = u + P | 0, r[R++] = h + H | 0, r[R++] = d + C | 0, r[R++] = p + S | 0, r[R++] = m + E | 0, r[R++] = b + v | 0, r[R++] = k + x | 0, r[R++] = g + O | 0, r[R++] = y + L | 0, r[R++] = f + T | 0, r[R++] = w + B | 0, r[R++] = A + M | 0;
}
const Ui = /* @__PURE__ */ Fl(Hl, {
  counterRight: !1,
  counterLength: 4,
  allowShortKeys: !1
}), ji = 2, _r = 1, zi = 65536, Kl = 4294967295, Wl = 132, Gl = 99, Nr = 1024 * 1024;
function jh(e, t) {
  const n = Yn(new Uint8Array([2]), kt(t)), s = cn.getSharedSecret(e, n, !0).slice(1, 33);
  return Dc(He("nip44-v2"), s);
}
function Pi(e, t) {
  if (e.length !== 32)
    throw new Error("NIP-44 conversation key must be exactly 32 bytes.");
  if (t.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const n = ii(e, t, 76);
  return {
    chachaKey: n.slice(0, 32),
    chachaNonce: n.slice(32, 44),
    hmacKey: n.slice(44, 76)
  };
}
function ms(e) {
  if (e <= 32)
    return 32;
  const t = 2 ** Math.floor(Math.log2(e - 1) + 1), n = t <= 256 ? 32 : t / 8;
  return n * (Math.floor((e - 1) / n) + 1);
}
const Fi = 39 + ms(Nr) + 32, Vl = Math.ceil(Fi / 3) * 4;
function Yl(e) {
  if (e < zi) {
    const n = new Uint8Array(2);
    return new DataView(n.buffer).setUint16(0, e, !1), n;
  }
  const t = new Uint8Array(6);
  return new DataView(t.buffer).setUint32(2, e, !1), t;
}
function ql(e) {
  const t = e.length;
  if (t < _r || t > Nr)
    throw new Error(`NIP-44 plaintext length must be between ${_r} and ${Nr} bytes on this platform.`);
  const n = Yl(t), r = ms(t), s = new Uint8Array(n.length + r);
  return s.set(n, 0), s.set(e, n.length), s;
}
function Zl(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0, !1);
  let r, s;
  if (n === 0) {
    if (r = t.getUint32(2, !1), s = 6, r < zi)
      throw new Error("NIP-44 payload has inconsistent padding.");
  } else
    r = n, s = 2;
  if (r < _r || r > Kl || e.length !== s + ms(r))
    throw new Error("NIP-44 payload has inconsistent padding.");
  return e.slice(s, s + r);
}
function Hi(e, t, n) {
  return Bt($e, e, Yn(t, n));
}
function Jl(e, t) {
  return Xl(e, t, Go(32));
}
function Xl(e, t, n) {
  if (n.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const { chachaKey: r, chachaNonce: s, hmacKey: o } = Pi(e, n), i = ql(He(t)), a = Ui(r, s, i), l = Hi(o, n, a);
  return Ci.encode(Yn(new Uint8Array([ji]), n, a, l));
}
function Ql(e, t) {
  if (t.startsWith("#"))
    throw new Error("Unsupported NIP-44 non-base64 encoding.");
  if (t.length < Wl || t.length > Vl)
    throw new Error("NIP-44 payload size is outside this platform's supported range.");
  const n = Ci.decode(t);
  if (n.length < Gl || n.length > Fi)
    throw new Error("NIP-44 decoded payload size is outside this platform's supported range.");
  if (n[0] !== ji)
    throw new Error(`Unsupported NIP-44 version: ${n[0]}`);
  const r = n.slice(1, 33);
  if (r.length !== 32)
    throw new Error("NIP-44 nonce must be exactly 32 bytes.");
  const s = n.slice(n.length - 32), o = n.slice(33, n.length - 32), { chachaKey: i, chachaNonce: a, hmacKey: l } = Pi(e, r), c = Hi(l, r, o);
  if (!yc(s, c))
    throw new Error("NIP-44 MAC verification failed: payload is corrupted, tampered, or uses the wrong key.");
  const u = Ui(i, a, o);
  return pc(Zl(u));
}
function eu(e) {
  return JSON.stringify([0, e.pubkey, e.created_at, e.kind, e.tags, e.content]);
}
function Rt(e) {
  return sn($e(He(eu(e))));
}
function zh(e, t) {
  const n = Rt(e), r = sn(kl(kt(n), t));
  return { ...e, id: n, sig: r };
}
function J(e) {
  return Ki(e) && Wi(e);
}
function Ki(e) {
  if (typeof e != "object" || e === null || Array.isArray(e))
    return !1;
  const t = e;
  if (typeof t.id != "string" || typeof t.pubkey != "string" || typeof t.sig != "string" || typeof t.content != "string" || !Number.isSafeInteger(t.created_at) || t.created_at < 0 || !Number.isSafeInteger(t.kind) || t.kind < 0 || t.kind > 65535 || !Array.isArray(t.tags) || !t.tags.every((r) => Array.isArray(r) && r.every((s) => typeof s == "string")) || !/^[0-9a-f]{64}$/u.test(t.id) || !/^[0-9a-f]{64}$/u.test(t.pubkey) || !/^[0-9a-f]{128}$/u.test(t.sig))
    return !1;
  const n = t;
  return Rt(n) === n.id;
}
function Wi(e) {
  try {
    return El(kt(e.sig), kt(e.id), kt(e.pubkey));
  } catch {
    return !1;
  }
}
function Ph(e, t) {
  return e.created_at !== t.created_at ? e.created_at > t.created_at ? 1 : -1 : e.id === t.id ? 0 : e.id < t.id ? 1 : -1;
}
function Fh(e, t) {
  return e.tags.find((n) => n[0] === t)?.[1];
}
const tu = 5e3;
function nu(e = {}) {
  const t = e.kept ?? tu, n = e.signatureValid ?? Wi, r = /* @__PURE__ */ new Map();
  return {
    check(s) {
      if (!Ki(s))
        return null;
      const o = r.get(s.id);
      if (o)
        return o.sig === s.sig ? o : null;
      if (!n(s))
        return null;
      const i = Object.freeze({ ...s, tags: Object.freeze(s.tags.map((a) => Object.freeze([...a]))) });
      for (r.set(s.id, i); r.size > t; )
        r.delete(r.keys().next().value);
      return i;
    },
    size: () => r.size
  };
}
const Hh = nu();
function ru(e) {
  const t = e.split(".");
  if (t.length !== 4 || t.some((r) => !/^\d{1,3}$/u.test(r)))
    return !1;
  const n = t.map(Number);
  return n.every((r) => r >= 0 && r <= 255) && n[0] === 127;
}
function su(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.username || t.password || t.hash ? !1 : t.protocol === "wss:" ? !0 : t.protocol !== "ws:" ? !1 : t.hostname === "localhost" || t.hostname === "[::1]" || ru(t.hostname);
}
function Kh(e) {
  return Jt.encodeFromBytes("npub", kt(e));
}
function Wh(e) {
  return Jt.encodeFromBytes("nsec", e);
}
function Gh(e) {
  const { prefix: t, bytes: n } = Jt.decodeToBytes(e);
  if (t !== "nsec" || n.length !== 32)
    throw new Error("Not a valid nsec.");
  return n;
}
const bo = 2e3;
function ou(e) {
  if (typeof e != "string" || e.length > bo || !e.startsWith("naddr1"))
    return null;
  let t;
  try {
    const a = Jt.decode(e, bo);
    if (a.prefix !== "naddr")
      return null;
    t = Jt.fromWords(a.words);
  } catch {
    return null;
  }
  const n = new TextDecoder("utf-8", { fatal: !0 });
  let r, s, o;
  const i = [];
  try {
    for (let a = 0; a < t.length; ) {
      const l = t[a], c = t[a + 1];
      if (c === void 0 || a + 2 + c > t.length)
        return null;
      const u = t.slice(a + 2, a + 2 + c);
      l === 0 ? r = n.decode(u) : l === 1 ? i.push(n.decode(u)) : l === 2 && c === 32 ? s = sn(u) : l === 3 && c === 4 && (o = (u[0] << 24 | u[1] << 16 | u[2] << 8 | u[3]) >>> 0), a += 2 + c;
    }
  } catch {
    return null;
  }
  return r !== void 0 && s !== void 0 && o !== void 0 ? { kind: o, pubkey: s, identifier: r, relays: i } : null;
}
const iu = ["stored", "duplicate", "superseded", "rejected", "not-tried", "unknown"], Gt = "bitblocks.backlog", $r = "wss://relay.bitblocks.network", it = (e) => !!e && typeof e == "object" && !Array.isArray(e), ue = (e, t) => Object.keys(e).every((n) => t.includes(n)), Xt = (e, t) => JSON.stringify(e) === JSON.stringify(t), Vt = (e, t) => typeof e == "string" && e.length > 0 && e.length <= t && e === e.trim().replace(/\s+/gu, " ") && !/[\p{Cc}\p{Cf}\p{Cs}]/u.test(e), Qt = (e, t) => Array.isArray(e) && e.length <= t && e.length === Object.keys(e).length, Vh = (e) => e === "https://bitlogin.network" || e === "https://login.bitportal.network" || /^http:\/\/localhost:\d+$/u.test(e);
function au(e) {
  return ["https://bitportal.network", "https://www.bitportal.network", "https://portal.bitblocks.network"].includes(e);
}
function Ao(e, t) {
  if (!it(e) || e.kind !== 30441 || e.content !== "" || !Number.isSafeInteger(e.created_at) || !Array.isArray(e.tags) || !Qt(e.tags, 79))
    return !1;
  const n = e.tags;
  for (const a of n) {
    if (!Array.isArray(a) || !Qt(a, 4) || !a.length) return !1;
    for (const l of a) if (typeof l != "string" || l.length > 300) return !1;
  }
  if (!Xt(n.slice(0, 3), [
    ["d", Gt + ".roster"],
    ["L", Gt],
    ["l", "roster", Gt]
  ]))
    return !1;
  const r = /* @__PURE__ */ new Set([t]);
  let s = 3, o = 0;
  for (; n[s]?.[0] === "p"; ) {
    const a = n[s++];
    if (!Bi(a[1]) || r.has(a[1])) return !1;
    if (a[2] === "runner" && a.length === 3 && r.size === o + 1) o++;
    else if (a[2] !== "agent" || a.length !== 4 || !Vt(a[3], 40)) return !1;
    r.add(a[1]);
  }
  if (!o || r.size > 64) return !1;
  const i = /* @__PURE__ */ new Set();
  for (; n[s]?.[0] === "relay"; ) {
    const a = n[s++];
    try {
      const l = new URL(a[1]);
      if (a.length !== 2 || l.protocol !== "wss:" || l.username || l.password || /[?#]/u.test(a[1]) || l.href.replace(/\/$/u, "") !== a[1] || i.has(a[1]))
        return !1;
      i.add(a[1]);
    } catch {
      return !1;
    }
  }
  if (!i.size || i.size > 9 || !Xt(n[s++], ["decider", i.has($r) ? $r : [...i][0]])) return !1;
  for (const [a, l, c] of [
    ["lease", 5, 240],
    ["settle", 1, 120],
    ["claims", 1, 5]
  ]) {
    const u = n[s++];
    if (!u || u.length !== 2 || u[0] !== a || !/^[1-9]\d{0,2}$/u.test(u[1]) || +u[1] < l || +u[1] > c) return !1;
  }
  return s === n.length;
}
function cu(e) {
  if (!it(e) || !ue(e, ["title", "area", "priority", "body", "checks"]) || !Vt(e.title, 160) || e.area !== void 0 && (!Vt(e.area, 40) || !/^[A-Za-z0-9][\w .+-]*$/u.test(e.area)) || e.priority !== void 0 && ![0, 1, 2, 3].some((t) => t === e.priority) || e.body !== void 0 && (typeof e.body != "string" || e.body.length > 4e3 || /[\p{Cc}\p{Cf}\p{Cs}]/u.test(e.body.replace(/[\n\r\t]/gu, ""))))
    return !1;
  if (e.checks !== void 0) {
    if (!Array.isArray(e.checks) || !Qt(e.checks, 12)) return !1;
    for (const t of e.checks) if (!Vt(t, 300)) return !1;
  }
  return !0;
}
function Gi(e) {
  if (!it(e) || !Bi(e.owner)) return null;
  const t = e.owner;
  if (e.op === "export" && ue(e, ["op", "owner", "name", "bytes"]) && (e.name === "backlog.json" || e.name === "BACKLOG.md") && e.bytes instanceof Uint8Array && e.bytes.buffer instanceof ArrayBuffer && e.bytes.length && e.bytes.length <= 25 * 1024 * 1024)
    return { op: e.op, owner: t, name: e.name, bytes: e.bytes };
  if (e.op === "roster" && ue(e, ["op", "owner", "event"]) && Ao(e.event, t) && ue(e.event, ["kind", "created_at", "tags", "content"]))
    return { op: e.op, owner: t, event: e.event };
  if (e.op !== "propose" && e.op !== "import" || !Ao(e.roster, t) || !ue(e.roster, ["kind", "created_at", "tags", "content", "sig", "id", "pubkey"]) || !J(e.roster) || e.roster.pubkey !== t || e.roster.created_at > Date.now() / 1e3 + 60)
    return null;
  if (e.op === "import") {
    if (!ue(e, ["op", "owner", "roster", "events"]) || !Array.isArray(e.events) || !Qt(e.events, 100) || !e.events.length || !e.roster.tags.some((s) => s[0] === "decider" && s[1] === $r))
      return null;
    const r = /* @__PURE__ */ new Set();
    for (const s of e.events)
      if (!it(s) || !ue(s, ["kind", "created_at", "tags", "content", "sig", "id", "pubkey"]) || typeof s.content != "string" || s.content.length > 1e5 || !Array.isArray(s.tags) || s.tags.length > 67 || !J(s) || s.pubkey !== t || s.created_at < e.roster.created_at || s.created_at > Date.now() / 1e3 + 60 || !Vi(e.roster, s, r))
        return null;
    return { op: e.op, owner: t, roster: e.roster, events: e.events };
  }
  if (!ue(e, ["op", "owner", "roster", "items"]) || !Array.isArray(e.items) || !Qt(e.items, 100) || !e.items.length) return null;
  const n = /* @__PURE__ */ new Set();
  for (const r of e.items) {
    if (!cu(r)) return null;
    const s = (r.area ?? "general") + `
` + r.title.toLowerCase();
    if (n.has(s)) return null;
    n.add(s);
  }
  return { op: e.op, owner: t, roster: e.roster, items: e.items };
}
const lu = (e) => [e.pubkey, ...e.tags.filter((t) => t[0] === "p").map((t) => t[1])], uu = (e, t) => [
  ["d", e],
  ["L", Gt],
  ...t.map((n) => ["p", n]),
  ["l", "item", Gt]
];
function Vi(e, t, n) {
  const r = t.tags[0]?.[1], s = lu(e);
  if (t.kind !== 30442 || !r || !/^[0-9a-f]{12}$/u.test(r) || n.has(r) || !Xt(t.tags, uu(r, s))) return !1;
  n.add(r);
  try {
    const o = JSON.parse(t.content);
    return o.v === 1 && typeof o.body == "string" && !!o.body && it(o.keys) && Xt(Object.keys(o.keys), s) && s.every((i) => typeof o.keys[i] == "string" && o.keys[i]) && JSON.stringify({ v: 1, keys: o.keys, body: o.body }) === t.content;
  } catch {
    return !1;
  }
}
function fu(e, t, n = !1) {
  if (!Array.isArray(t) || t.length !== e.length) return null;
  const r = [];
  for (const [s, o] of e.entries()) {
    const i = t[s];
    if (!i || i.id !== o.id || !iu.includes(i.status) || n && i.status === "unknown") return null;
    r.push({ id: o.id, status: i.status });
  }
  return r;
}
function Yh(e, t) {
  if (!it(t)) return null;
  if (e.op === "import") {
    const s = ue(t, ["results"]) && fu(e.events, t.results);
    return s ? { results: s } : null;
  }
  if (e.op === "export") {
    const s = t.saved;
    return ue(t, ["saved"]) && it(s) && ue(s, ["name", "size", "private"]) && s.private === !0 && s.size === e.bytes.length && Vt(s.name, 120) ? { saved: { name: s.name, size: e.bytes.length, private: !0 } } : null;
  }
  const n = t.events;
  if (!ue(t, ["events"]) || !Array.isArray(n) || n.length !== (e.op === "roster" ? 1 : e.items.length)) return null;
  const r = /* @__PURE__ */ new Set();
  for (const s of n) {
    if (!J(s) || s.pubkey !== e.owner || Math.abs(s.created_at - Date.now() / 1e3) > 600) return null;
    if (e.op === "roster") {
      if (s.kind !== 30441 || s.content !== "" || !Xt(s.tags, e.event.tags)) return null;
    } else if (!Vi(e.roster, s, r)) return null;
  }
  return { events: n };
}
const du = 37303, Yi = (e) => typeof e == "string" && /^[0-9a-f]{64}$/.test(e), hu = [
  [0, 31],
  [127, 159],
  [8203, 8204],
  // 0x200d joins the parts of one emoji, and stays.
  [8206, 8207],
  [8232, 8239],
  [8288, 8303],
  [65279, 65279],
  [65529, 65531]
], pu = (e) => hu.some(([t, n]) => e >= t && e <= n);
function Ce(e, t) {
  if (typeof e != "string") return "";
  let n = "";
  for (const r of e.slice(0, t * 8).normalize("NFC")) n += pu(r.codePointAt(0)) ? " " : r;
  return n = n.replace(/\s+/g, " ").trim(), [...n].slice(0, t).join("").trim();
}
function yu(e, t, n) {
  const r = Math.abs(e), s = Math.abs(t), o = Math.abs(n), i = r !== r, a = s !== s, l = o !== o;
  let c = 0;
  if (!i && r > c && (c = r), !a && s > c && (c = s), !l && o > c && (c = o), c === 1 / 0) return 1 / 0;
  if (i || a || l) return NaN;
  if (c === 0) return 0;
  let u = 0, h = 0, d = r / c, p = d * d - h, m = u + p;
  return h = m - u - p, u = m, d = s / c, p = d * d - h, m = u + p, h = m - u - p, u = m, d = o / c, p = d * d - h, m = u + p, u = m, Math.sqrt(u) * c;
}
const D = {
  title: 60,
  summary: 280,
  /** No side of an item is longer than this, in metres. A file that is larger is scaled down to fit. */
  metres: 4,
  /** How many shapes its hit box may be made of, and how many moments may have an animation. */
  colliders: 8,
  /** The longest an address may be. */
  url: 300,
  /** How many sounds of its own it may name, and how many things it may send out. */
  sounds: 12,
  sends: 4,
  /** The most letters on one of its buttons. */
  label: 16,
  /** How many of its colours a holder may choose. */
  tints: 4,
  /** The longest a trail behind a thing sent out may be, in seconds of its flight. */
  trail: 0.6,
  /**
   * How it is held (`grip`, `carry`, `muzzle`; protocol/17-items.md, "Where it is held from"): at most two grips, a
   * point at most this far outside its box, and a grip's palm and fingers at least this many degrees apart.
   */
  grips: 2,
  gripReach: 0.1,
  gripApart: 30
}, qi = /^#[0-9a-f]{6}$/, de = /^[a-z][a-z0-9-]{0,23}$/, Or = ["wrap", "pinch", "flat"], Br = ["side", "level", "front", "aimed", "shoulder"], ws = ["holdable", "sittable", "touchable", "readable", "wearable"], bs = ["place", "head", "back", "hand-left", "hand-right", "side"], Yt = ["idle", "touch", "held", "move", "use", "reload", "reloaded", "empty", "away", "rounds"], De = { count: 99, reload: [0.1, 10], every: [0.05, 5] }, Qe = { speed: 40, stick: 10, spread: 0.1, lift: 0.5 }, Zi = (e, t) => typeof t == "number" && Number.isFinite(t) && (e === "speed" ? t > 0 && t <= Qe.speed : e === "lift" ? Math.abs(t) <= Qe.lift : t >= 0 && t <= Qe[e]), Tr = ["speed", "stick", "spread", "lift"], vo = (e, [t, n]) => typeof e == "number" && Number.isFinite(e) && e >= t && e <= n, Ji = (e) => Number.isInteger(e.count) && e.count >= 1 && e.count <= De.count && (e.reload === void 0 || vo(e.reload, De.reload)) && (e.every === void 0 || vo(e.every, De.every)), Xi = /^[a-z0-9][a-z0-9-]{0,63}$/, gu = /^[\w .-]{1,64}$/, mu = /^[\w .-]{0,63}#[\w .-]{0,63}$/, Qi = (e, t) => e === "rounds" ? mu.test(t) && t.length <= 64 : gu.test(t);
function jt(e, t) {
  if (typeof e != "string" || e.length > D.url || !Yi(t)) return null;
  try {
    const n = new URL(e);
    return n.protocol !== "https:" || n.username || n.password ? null : { url: n.href, sha256: t };
  } catch {
    return null;
  }
}
const Ae = (e) => e > 0 && e <= D.metres, Y = (e) => e.map((t) => String(Math.round(t * 1e3) / 1e3)).join(" ");
function wu(e) {
  return e.centre.every((t) => Number.isFinite(t) && Math.abs(t) <= D.metres) ? e.shape === "box" ? e.size.every(Ae) ? ["collider", "box", Y(e.centre), Y(e.size)] : null : e.shape === "sphere" ? Ae(e.radius) ? ["collider", "sphere", Y(e.centre), Y([e.radius])] : null : Ae(e.radius) && Ae(e.height) ? ["collider", "capsule", Y(e.centre), Y([e.radius]), Y([e.height])] : null : null;
}
function ea(e) {
  const t = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (const r of e.colliders) {
    const s = r.shape === "box" ? [r.size[0] / 2, r.size[1] / 2, r.size[2] / 2] : r.shape === "sphere" ? [r.radius, r.radius, r.radius] : [r.radius, r.height / 2, r.radius];
    for (let o = 0; o < 3; o++)
      t[o] = Math.min(t[o], r.centre[o] - s[o]), n[o] = Math.max(n[o], r.centre[o] + s[o]);
  }
  if (!Number.isFinite(t[0])) {
    const [r, s, o] = e.size;
    return { min: [-r / 2, 0, -o / 2], max: [r / 2, s, o / 2] };
  }
  return { min: t, max: n };
}
const mt = (e) => Array.isArray(e) && e.length === 3 && e.every((t) => typeof t == "number" && Number.isFinite(t) && Math.abs(t) <= D.metres), jn = (e, t) => e.every((n, r) => n >= t.min[r] - D.gripReach - 1e-9 && n <= t.max[r] + D.gripReach + 1e-9), ko = (e) => yu(e[0], e[1], e[2]), bu = (e, t) => {
  const n = ko(e), r = ko(t);
  if (n < 1e-6 || r < 1e-6) return !1;
  const s = (e[0] * t[0] + e[1] * t[1] + e[2] * t[2]) / (n * r);
  return Math.abs(s) <= Math.cos(D.gripApart * Math.PI / 180) + 1e-9;
};
function ta(e, t) {
  return mt(e.at) && mt(e.palm) && mt(e.fingers) && jn(e.at, t) && bu(e.palm, e.fingers) && (e.closed === void 0 || typeof e.closed == "number" && e.closed >= 0 && e.closed <= 1) && (e.trigger === void 0 || mt(e.trigger) && jn(e.trigger, t));
}
function Au(e) {
  return ["grip", Y(e.at), Y(e.palm), Y(e.fingers), e.close, ...e.closed === void 0 ? [] : [`closed=${Y([e.closed])}`], ...e.trigger === void 0 ? [] : [`trigger=${Y(e.trigger)}`]];
}
const na = ["lands", "drops", "strikes", "tells"];
function zt(e) {
  if (!e || typeof e != "object") return "must be { url, sha256 }: where the file is, and its SHA-256";
  const { url: t, sha256: n } = e;
  if (typeof t != "string" || !t) return "has no url";
  if (t.length > D.url) return `has a url longer than ${D.url} characters`;
  let r;
  try {
    r = new URL(t);
  } catch {
    return `has a url that isn't an address (${JSON.stringify(t.slice(0, 60))})`;
  }
  return r.protocol !== "https:" ? "must be at an https address, so that any world can fetch it" : r.username || r.password ? "has a name or password in its url" : Yi(n) ? null : "needs its sha256: 64 lower-case hex characters, the hash of the file's bytes";
}
const gr = (e) => mt(e), mr = (e) => Array.isArray(e) && e.length === 3 && e.every((t) => typeof t == "number" && Ae(t)), he = (e) => !!e && typeof e == "object" && !Array.isArray(e), Eo = `three numbers, width, height and depth in metres, each more than 0 and at most ${D.metres}`;
function vu(e) {
  const t = [], n = [], r = (f, w, A) => void t.push({ code: w, path: f, message: `${f} ${A}` }), s = (f, w, A) => void n.push({ code: w, path: f, message: `${f} ${A}` });
  if (!he(e)) return r("item", "not-an-item", "must be an object: { d, title, model, size, … }"), { errors: t, warnings: n };
  const o = e, i = (f, w, A) => {
    typeof w == "string" && Ce(w, A) !== w.replace(/\s+/g, " ").trim() && s(f, "cut", `is cut to ${A} characters, one line, nothing unseen`);
  }, a = (f, w, A) => w === void 0 ? [] : Array.isArray(w) ? (w.length > A && s(f, "too-many", `has ${w.length}, and only the first ${A} are read`), w.slice(0, A)) : (r(f, "not-a-list", "must be a list"), []), l = (f, w) => w === void 0 ? {} : he(w) ? w : (r(f, "not-an-object", "must be an object"), {});
  (typeof o.d != "string" || !Xi.test(o.d)) && r("d", "name", "is its name among its maker's items: lower-case letters, digits and hyphens, at most 64, starting with a letter or digit"), Ce(o.title, D.title) ? i("title", o.title, D.title) : r("title", "title", "is what it is called, and it has none"), o.summary !== void 0 && typeof o.summary != "string" ? s("summary", "not-words", "isn't words, and is left out") : i("summary", o.summary, D.summary);
  const c = zt(o.model);
  if (c && r("model", "file", c), o.thumb !== void 0) {
    const f = zt(o.thumb);
    f && r("thumb", "file", f);
  }
  const u = mr(o.size);
  u || r("size", "size", `is its box: ${Eo}`), a("colliders", o.colliders, D.colliders).forEach((f, w) => {
    const A = `colliders[${w}]`;
    he(f) && gr(f.centre) && (f.shape === "box" ? mr(f.size) : f.shape === "sphere" ? typeof f.radius == "number" && Ae(f.radius) : f.shape === "capsule" && typeof f.radius == "number" && Ae(f.radius) && typeof f.height == "number" && Ae(f.height)) || r(A, "collider", `must be a box (centre, size), a sphere (centre, radius) or a capsule (centre, radius, height), every number in metres within ${D.metres}`);
  });
  const h = l("clips", o.clips);
  for (const [f, w] of Object.entries(h))
    Yt.includes(f) ? (typeof w != "string" || !Qi(f, w)) && r(`clips.${f}`, "clip", f === "rounds" ? "names an animation with one # for how many are left, at most 64 characters" : "names an animation in its model: letters, digits, spaces, dots, hyphens and _, at most 64") : s(`clips.${f}`, "unknown", `isn't a moment (${Yt.join(", ")}), and is left out`);
  for (const [f, w, A] of [
    ["behaviors", o.behaviors, ws],
    ["fits", o.fits, bs]
  ])
    a(f, w, 1 / 0).forEach((N, _) => {
      A.includes(N) || s(`${f}[${_}]`, "unknown", `${JSON.stringify(N)} isn't one a reader knows (${A.join(", ")}), and is left out`);
    });
  if (o.use !== void 0 && o.use !== "anyone" && o.use !== "granted" && s("use", "unknown", "is anyone or granted; anything else is read as anyone"), o.guests !== void 0 && typeof o.guests != "boolean" && s("guests", "unknown", "is false, or left out; anything else is read as left out"), o.script !== void 0) {
    const f = zt(o.script);
    f && r("script", "file", f);
  }
  const d = l("sounds", o.sounds), p = Object.keys(d);
  p.length > D.sounds && s("sounds", "too-many", `has ${p.length}, and only the first ${D.sounds} are read`);
  for (const f of p.slice(0, D.sounds)) {
    de.test(f) || r(`sounds.${f}`, "plain-name", "is named by a short plain word: a lower-case letter, then letters, digits and hyphens, at most 24");
    const w = zt(d[f]);
    w && r(`sounds.${f}`, "file", w);
  }
  const m = a("sends", o.sends, D.sends);
  m.forEach((f, w) => {
    const A = `sends[${w}]`;
    if (!he(f)) return r(A, "send", "must be { name, model, size, … }");
    (typeof f.name != "string" || !de.test(f.name)) && r(`${A}.name`, "plain-name", "is a short plain word: a lower-case letter, then letters, digits and hyphens, at most 24");
    const N = zt(f.model);
    N && r(`${A}.model`, "file", N), mr(f.size) || r(`${A}.size`, "size", `is its box: ${Eo}`);
    for (const _ of na) f[_] !== void 0 && (typeof f[_] != "string" || !de.test(f[_])) && r(`${A}.${_}`, "plain-name", "names one of its own sounds by its plain word");
    f.trail !== void 0 && !(typeof f.trail == "number" && f.trail > 0 && f.trail <= D.trail) && r(`${A}.trail`, "range", `is seconds of its flight, more than 0 and at most ${D.trail}`);
    for (const _ of Tr) f[_] !== void 0 && !Zi(_, f[_]) && r(`${A}.${_}`, "range", _ === "speed" ? `is metres a second, more than 0 and at most ${Qe.speed}` : _ === "lift" ? `is radians, from -${Qe.lift} to ${Qe.lift}` : `is from 0 to ${Qe[_]}`);
  });
  const b = new Set(Array.isArray(o.sends) ? o.sends.map((f) => he(f) ? f.name : void 0) : []), k = /* @__PURE__ */ new Set();
  a("rounds", o.rounds, 1 / 0).forEach((f, w) => {
    const A = `rounds[${w}]`;
    if (!he(f)) return r(A, "rounds", "must be { of, count, reload?, every? }");
    b.has(f.of) ? k.has(f.of) && r(`${A}.of`, "rounds-twice", "says rounds for a thing it already has rounds for: one each at most") : r(`${A}.of`, "rounds-of", "names one of the things it sends (sends[].name)"), k.add(f.of), Ji(f) || r(A, "range", `holds 1 to ${De.count}, with a reload of ${De.reload[0]} to ${De.reload[1]} s and at least ${De.every[0]} to ${De.every[1]} s between two`);
  });
  const g = l("plays", o.plays);
  for (const [f, w] of Object.entries(g)) {
    if (f === "rounds" || !Yt.includes(f)) {
      s(`plays.${f}`, "unknown", "isn't a moment a sound goes with, and is left out");
      continue;
    }
    (typeof w != "string" || !de.test(w) || !he(d) || d[w] === void 0) && r(`plays.${f}`, "sound", "names one of its own sounds (sounds) by its plain word");
  }
  a("effects", o.effects, D.sends).forEach((f, w) => {
    (!he(f) || typeof f.of != "string" || !de.test(f.of) || f.state !== "health" || !Number.isInteger(f.take) || f.take < 1 || f.take > 5) && r(`effects[${w}]`, "effect", 'is { of: a thing it sends, state: "health", take: 1 to 5 }');
  });
  const y = l("does", o.does);
  for (const f of ["use", "second"]) i(`does.${f}`, y[f], D.label);
  if (o.aim !== void 0) {
    const f = o.aim;
    (!he(f) || !gr(f.at) || typeof f.zoom != "number" || !(f.zoom > 0 && f.zoom <= 1)) && r("aim", "aim", `is { at: a point within ${D.metres} m, zoom: more than 0 and at most 1 }`);
  }
  if (a("tints", o.tints, D.tints).forEach((f, w) => {
    (!he(f) || typeof f.slot != "string" || !de.test(f.slot) || !Ce(f.label, D.label) || typeof f.color != "string" || !qi.test(f.color)) && r(`tints[${w}]`, "tint", 'is { slot: a plain word, label: a few words, color: "#rrggbb" }');
  }), o.grips !== void 0 || o.carry !== void 0 || o.muzzle !== void 0) {
    const f = Array.isArray(o.colliders) ? o.colliders : [], w = u && !t.some((A) => A.path.startsWith("colliders")) ? ea({ size: o.size, colliders: f.slice(0, D.colliders) }) : null;
    o.grips !== void 0 && (!Array.isArray(o.grips) || o.grips.length < 1 || o.grips.length > D.grips ? r("grips", "grips", "is one grip, or two") : o.grips.forEach((A, N) => {
      (!he(A) || !Or.includes(A.close) || !w || !ta(A, w)) && r(`grips[${N}]`, "grip", `is { at, palm, fingers, close: ${Or.join(" | ")} }, at most ${D.gripReach} m outside its box, its palm and fingers at least ${D.gripApart}° apart`);
    })), o.carry !== void 0 && !Br.includes(o.carry) && r("carry", "carry", `is one of ${Br.join(", ")}`), o.muzzle !== void 0 && !(gr(o.muzzle) && w && jn(o.muzzle, w) && m.length > 0) && r("muzzle", "muzzle", `is a point at most ${D.gripReach} m outside its box, on an item that sends something`);
  }
  return i("license", o.license, 40), o.sale !== void 0 && r("sale", "not-a-sale", "is not signed by BitLogin yet: a sale is put to the person on a page of its own"), { errors: t, warnings: n };
}
function ku(e) {
  if (vu(e).errors.length) return null;
  const t = Ce(e.title, D.title), n = jt(e.model?.url, e.model?.sha256);
  if (typeof e.d != "string" || !Xi.test(e.d) || !t || !n || !Array.isArray(e.size) || e.size.length !== 3 || !e.size.every(Ae)) return null;
  const r = [
    ["d", e.d],
    ["title", t]
  ], s = Ce(e.summary ?? "", D.summary);
  if (s && r.push(["summary", s]), r.push(["model", n.url, "glb", n.sha256]), e.thumb) {
    const c = jt(e.thumb.url, e.thumb.sha256);
    if (!c) return null;
    r.push(["thumb", c.url, c.sha256]);
  }
  r.push(["size", Y(e.size)]);
  for (const c of (e.colliders ?? []).slice(0, D.colliders)) {
    const u = wu(c);
    if (!u) return null;
    r.push(u);
  }
  for (const c of Yt) {
    const u = e.clips?.[c];
    if (u !== void 0) {
      if (!Qi(c, u)) return null;
      r.push(["clip", c, u]);
    }
  }
  for (const c of ws) e.behaviors?.includes(c) && r.push(["behavior", c]);
  const o = bs.filter((c) => e.fits?.includes(c));
  if (o.length && r.push(["fits", ...o]), e.use === "granted" && r.push(["use", "granted"]), e.guests === !1 && r.push(["guests", "no"]), e.script) {
    const c = jt(e.script.url, e.script.sha256);
    if (!c) return null;
    r.push(["script", c.url, c.sha256]);
  }
  for (const [c, u] of Object.entries(e.sounds ?? {}).slice(0, D.sounds)) {
    const h = jt(u?.url, u?.sha256);
    if (!de.test(c) || !h) return null;
    r.push(["sound", c, h.url, h.sha256]);
  }
  for (const c of (e.sends ?? []).slice(0, D.sends)) {
    const u = jt(c?.model?.url, c?.model?.sha256);
    if (!c || !de.test(c.name) || !u || !Array.isArray(c.size) || c.size.length !== 3 || !c.size.every(Ae)) return null;
    const h = na.filter((d) => c[d] !== void 0);
    if (h.some((d) => !de.test(c[d])) || c.trail !== void 0 && !(typeof c.trail == "number" && c.trail > 0 && c.trail <= D.trail) || Tr.some((d) => c[d] !== void 0 && !Zi(d, c[d]))) return null;
    r.push(["sends", c.name, u.url, "glb", u.sha256, Y(c.size), ...h.map((d) => `${d}=${c[d]}`), ...c.trail === void 0 ? [] : [`trail=${Y([c.trail])}`], ...Tr.filter((d) => c[d] !== void 0).map((d) => `${d}=${Y([c[d]])}`)]);
  }
  const i = new Set((e.sends ?? []).map((c) => c.name)), a = /* @__PURE__ */ new Set();
  for (const c of e.rounds ?? []) {
    if (!c || !i.has(c.of) || a.has(c.of) || !Ji(c)) return null;
    a.add(c.of), r.push(["rounds", c.of, String(c.count), ...c.reload === void 0 ? [] : [`reload=${Y([c.reload])}`], ...c.every === void 0 ? [] : [`every=${Y([c.every])}`]]);
  }
  for (const c of Yt) {
    if (c === "rounds") continue;
    const u = e.plays?.[c];
    if (u !== void 0) {
      if (!de.test(u) || !e.sounds?.[u]) return null;
      r.push(["plays", c, u]);
    }
  }
  for (const c of (e.effects ?? []).slice(0, D.sends)) {
    if (!c || !de.test(c.of) || c.state !== "health" || !Number.isInteger(c.take) || c.take < 1 || c.take > 5) return null;
    r.push(["effect", c.of, c.state, String(-c.take)]);
  }
  for (const c of ["use", "second"]) {
    const u = Ce(e.does?.[c] ?? "", D.label);
    u && r.push(["does", c, u]);
  }
  if (e.aim) {
    if (!(Array.isArray(e.aim.at) && e.aim.at.length === 3 && e.aim.at.every((u) => Number.isFinite(u) && Math.abs(u) <= D.metres) && typeof e.aim.zoom == "number" && e.aim.zoom > 0 && e.aim.zoom <= 1)) return null;
    r.push(["aim", Y(e.aim.at), Y([e.aim.zoom])]);
  }
  for (const c of (e.tints ?? []).slice(0, D.tints)) {
    const u = Ce(c?.label ?? "", D.label);
    if (!c || !de.test(c.slot) || !u || !qi.test(c.color)) return null;
    r.push(["tint", c.slot, u, c.color]);
  }
  if (e.grips !== void 0 || e.carry !== void 0 || e.muzzle !== void 0) {
    const c = ea({ size: e.size, colliders: e.colliders ?? [] });
    if (e.grips !== void 0 && (!Array.isArray(e.grips) || e.grips.length < 1 || e.grips.length > D.grips || !e.grips.every((u) => u && Or.includes(u.close) && ta(u, c))) || e.carry !== void 0 && !Br.includes(e.carry) || e.muzzle !== void 0 && !(mt(e.muzzle) && jn(e.muzzle, c) && (e.sends?.length ?? 0) > 0)) return null;
    for (const u of e.grips ?? []) r.push(Au(u));
    e.carry && r.push(["carry", e.carry]), e.muzzle && r.push(["muzzle", Y(e.muzzle)]);
  }
  const l = Ce(e.license ?? "", 40);
  return l && r.push(["license", l]), e.sale !== void 0 ? null : (r.push(["alt", `Item: ${t}`]), { kind: du, created_at: Math.floor(e.now), tags: r, content: "" });
}
const As = 37301, ra = "default", Eu = "Avatar preference", er = ["color", "accent", "light", "build", "head", "face", "accessory", "body", "shoulders", "pattern", "finish", "eye", "chest"], Su = {
  build: ["medium", "slight", "broad"],
  head: ["round", "square", "tall", "wedge", "flat", "faceted"],
  face: ["band", "split", "dots", "tee", "slit", "wide"],
  accessory: ["none", "antenna", "halo", "hat", "crest", "fins"],
  body: ["cloak", "coat", "plate", "robe"],
  shoulders: ["none", "pads", "mantle", "collar"],
  pattern: ["plain", "halves", "stripe", "bands", "yoke"],
  finish: ["matte", "gloss", "sheen"],
  eye: ["picture", "mark"],
  chest: ["banner", "picture", "mark"]
}, xu = /^#[0-9a-f]{6}$/u, So = /^[0-9a-f]{64}$/u;
function sa(e) {
  if (typeof e != "string" || e.length === 0 || new TextEncoder().encode(e).length > 32) return !1;
  const t = "\\p{Extended_Pictographic}(?:\\uFE0F|\\p{Emoji_Modifier})?";
  return new RegExp(
    `^(?:\\p{Regional_Indicator}{2}|[0-9#*]\\uFE0F?\\u20E3|\\u{1F3F4}[\\u{E0020}-\\u{E007E}]+\\u{E007F}|${t}(?:\\u200D${t})*)$`,
    "u"
  ).test(e);
}
function oa(e, t) {
  return typeof t != "string" ? !1 : e === "color" || e === "accent" || e === "light" ? xu.test(t) : (e === "eye" || e === "chest") && sa(t) ? !0 : Su[e].includes(t);
}
const xo = { least: 0.85, most: 2.55 };
function Io(e) {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    if (t.protocol !== "https:" || t.username || t.password || t.port) return "";
    const n = t.hostname;
    return !n.includes(".") || /^[\d.]+$/u.test(n) || n.includes(":") || /(^|\.)(localhost|local|internal|lan|home|test|invalid|example)$/u.test(n) ? "" : t.href;
  } catch {
    return "";
  }
}
function ia(e, t = !1) {
  if (!e || typeof e != "object") return null;
  const n = e, r = t ? _o(n.url) : Io(n.url);
  if (!r || n.format !== "vrm" && n.format !== "glb" || typeof n.sha256 != "string" || !So.test(n.sha256)) return null;
  let s;
  if (n.height !== void 0) {
    if (typeof n.height != "number" || !Number.isFinite(n.height) || n.height < xo.least || n.height > xo.most || Math.round(n.height * 100) !== n.height * 100) return null;
    s = n.height;
  }
  let o;
  if (n.thumb !== void 0) {
    const i = n.thumb, a = i && (t ? _o(i.url) : Io(i.url));
    if (!i || !a || typeof i.sha256 != "string" || !So.test(i.sha256)) return null;
    o = { url: a, sha256: i.sha256 };
  }
  return { url: r, format: n.format, sha256: n.sha256, ...s !== void 0 ? { height: s } : {}, ...o ? { thumb: o } : {} };
}
const _o = (e) => {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return t.protocol === "https:" && !t.username && !t.password ? t.href : "";
  } catch {
    return "";
  }
};
function Iu(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) return { why: "parts" };
  const n = {};
  for (const s of er) {
    const o = e[s];
    if (o !== void 0) {
      if (!oa(s, o)) return { why: "parts" };
      n[s] = o;
    }
  }
  let r;
  if (t !== void 0) {
    const s = ia(t);
    if (!s) return { why: "model" };
    r = s;
  }
  return Object.keys(n).length === 0 && !r ? { why: "parts" } : { parts: n, ...r ? { model: r } : {} };
}
function aa(e, t, n) {
  const r = [["d", ra]];
  for (const s of er) e[s] !== void 0 && r.push(["simple", s, e[s]]);
  return t && (r.push(["model", t.url, t.format, t.sha256]), t.height !== void 0 && r.push(["height", t.height.toFixed(2)]), t.thumb && r.push(["thumb", t.thumb.url, t.thumb.sha256])), r.push(["alt", Eu]), { kind: As, created_at: Math.floor(n), tags: r, content: "" };
}
function _u(e) {
  const t = e;
  if (!t || t.kind !== As || !Array.isArray(t.tags)) return null;
  const n = t.tags;
  if (!n.some((a) => Array.isArray(a) && a[0] === "d" && a[1] === ra)) return null;
  const r = {};
  let s = {};
  for (const a of n)
    !Array.isArray(a) || typeof a[0] != "string" || (a[0] === "simple" && er.includes(a[1]) && oa(a[1], a[2]) && (r[a[1]] = a[2]), a[0] === "model" && (s = { ...s, url: a[1], format: a[2], sha256: a[3] }), a[0] === "height" && typeof a[1] == "string" && (s.heightText = a[1]), a[0] === "thumb" && (s.thumb = { url: a[1], sha256: a[2] }));
  const o = s.heightText !== void 0 ? Number(s.heightText) : void 0, i = s.url !== void 0 ? ia({ url: s.url, format: s.format, sha256: s.sha256, ...o !== void 0 ? { height: o } : {}, ...s.thumb ? { thumb: s.thumb } : {} }) : null;
  return { parts: r, ...i ? { model: i } : {} };
}
function Nu(e) {
  if (e.kind !== As || e.content !== "") return !1;
  const t = _u(e);
  return t ? JSON.stringify(aa(t.parts, t.model, e.created_at).tags) === JSON.stringify(e.tags) : !1;
}
const No = {
  color: "Colour",
  accent: "Trim",
  light: "Light",
  build: "Build",
  head: "Head",
  face: "Face",
  accessory: "On the head",
  body: "Body",
  shoulders: "Shoulders",
  pattern: "Pattern",
  finish: "Finish",
  eye: "Eye",
  chest: "Chest"
};
function qh(e, t) {
  const n = [];
  e === null && n.push("Your look as it is now couldn't be read, so the whole new look is shown.");
  let r = 0;
  for (const o of er) {
    const i = t.parts[o];
    if (i === void 0) continue;
    const a = e?.parts[o];
    if (a === i) {
      r += 1;
      continue;
    }
    const l = (c) => sa(c) ? `${c} (${[...c].map((u) => `U+${u.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join(" ")})` : c;
    n.push(a !== void 0 ? `${No[o]}: ${l(a)} → ${l(i)}` : `${No[o]}: ${l(i)}`);
  }
  if (r && n.push(`${r} ${r === 1 ? "part stays" : "parts stay"} as ${r === 1 ? "it is" : "they are"}.`), t.model) {
    const o = t.model;
    n.push(`Wear a 3D model (${o.format.toUpperCase()}) in worlds that draw them, kept at ${new URL(o.url).hostname}${o.height !== void 0 ? `, ${o.height.toFixed(2)} m tall` : ""}.`), n.push("Each person who sees you fetches it only from file hosts on their own list. This page fetches nothing of it.");
  }
  const s = e !== null && Object.keys(e.parts).length === 0 && !e.model;
  return { lines: n, first: s };
}
const Zh = {
  title: "Change how you look in every world?",
  yes: "Use this look everywhere",
  no: "Not now",
  first: "Your look will be the same in every world that draws people, so anyone there can tell it's you. You can still go plain for any trip.",
  inVr: "Change your look on BitLogin's page."
}, me = "https://upload.bitlogin.network/", $u = new URL(me).hostname, Ou = /^[0-9a-f]{64}$/u, Bu = (e) => [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join(""), Tu = async (e) => Bu(await crypto.subtle.digest("SHA-256", e)), Lu = (e) => e.length >= 12 && e[0] === 103 && e[1] === 108 && e[2] === 84 && e[3] === 70 && e[4] === 2 && e[5] === 0 && e[6] === 0 && e[7] === 0, Mu = (e) => e.length >= 8 && e[0] === 137 && e[1] === 80 && e[2] === 78 && e[3] === 71, Ru = (e) => e.length >= 12 && String.fromCharCode(...e.slice(0, 4)) === "RIFF" && String.fromCharCode(...e.slice(8, 12)) === "WEBP", Cu = (e) => {
  if (e.length < 12) return !1;
  const t = String.fromCharCode(...e.slice(0, 4));
  return t === "OggS" || t === "ID3" || t === "ID3" || e[0] === 255 && (e[1] & 224) === 224 || t === "RIFF" && String.fromCharCode(...e.slice(8, 12)) === "WAVE" || e[0] === 26 && e[1] === 69 && e[2] === 223 && e[3] === 163;
}, Du = (e) => e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : null, qt = (e) => !!e && typeof e == "object" && !Array.isArray(e), Uu = 64e3, ju = (e) => {
  if (e.includes(0)) return !1;
  try {
    return new TextDecoder("utf-8", { fatal: !0 }).decode(e).length <= Uu;
  } catch {
    return !1;
  }
};
async function We(e, t, n) {
  if (!qt(e)) return null;
  if (e.bytes === void 0)
    return typeof e.url == "string" && !e.url.startsWith(me) && typeof e.sha256 == "string" && Ou.test(e.sha256) ? { url: e.url, sha256: e.sha256 } : null;
  const r = Du(e.bytes);
  if (!r || r.length === 0 || r.length > qa) return null;
  let s;
  if (t.kind === "glb") {
    if (!Lu(r)) return null;
    s = "model/gltf-binary";
  } else if (t.kind === "picture") {
    if (s = Mu(r) ? "image/png" : Ru(r) ? "image/webp" : "", !s) return null;
  } else if (t.kind === "script") {
    if (!ju(r)) return null;
    s = "text/javascript";
  } else {
    if (!Cu(r)) return null;
    s = typeof e.type == "string" && /^audio\/[a-z0-9.+-]{1,40}$/u.test(e.type) ? e.type : "application/octet-stream";
  }
  const o = await Tu(r);
  return n.push({ slot: t.slot, name: t.name, type: s, bytes: r, sha256: o }), { url: `${me}${o}`, sha256: o };
}
async function Jh(e, t, n, r) {
  if (!qt(e)) return { why: "item" };
  if (e.sale !== void 0 || e.model !== void 0 || e.thumb !== void 0) return { why: "item" };
  const s = (h, d) => h === void 0 || Array.isArray(h) && h.every((p) => d.includes(p));
  if (!s(e.behaviors, ws) || !s(e.fits, bs)) return { why: "item" };
  const o = [], i = typeof e.d == "string" ? e.d : "item", a = { ...e }, l = await We(t, { kind: "glb", slot: "model", name: `${i}.glb` }, o);
  if (!l) return { why: "files" };
  if (a.model = l, n !== void 0) {
    const h = await We(n, { kind: "picture", slot: "thumb", name: `${i}-picture` }, o);
    if (!h) return { why: "files" };
    a.thumb = h;
  }
  if (e.script !== void 0) {
    const h = await We(e.script, { kind: "script", slot: "script", name: `${i}.js` }, o);
    if (!h) return { why: "files" };
    a.script = h;
  }
  if (e.sounds !== void 0) {
    if (!qt(e.sounds) || Object.keys(e.sounds).length > D.sounds) return { why: "item" };
    const h = {};
    for (const [d, p] of Object.entries(e.sounds)) {
      const m = await We(p, { kind: "sound", slot: `sound ${d}`, name: `${i}-${d}` }, o);
      if (!m) return { why: "files" };
      h[d] = m;
    }
    a.sounds = h;
  }
  if (e.sends !== void 0) {
    if (!Array.isArray(e.sends) || e.sends.length > D.sends) return { why: "item" };
    const h = [];
    for (const d of e.sends) {
      if (!qt(d)) return { why: "item" };
      const p = typeof d.name == "string" ? d.name : "send", m = await We(d.model, { kind: "glb", slot: `send ${p}`, name: `${i}-${p}.glb` }, o);
      if (!m) return { why: "files" };
      h.push({ ...d, model: m });
    }
    a.sends = h;
  }
  const c = o.filter((h, d) => o.findIndex((p) => p.sha256 === h.sha256) === d), u = ku({ ...a, now: r });
  return u ? { event: u, files: c } : { why: "item" };
}
async function Xh(e, t, n) {
  if (!qt(t) || t.bytes === void 0) return { why: "model" };
  const r = [], s = t.format === "vrm" || t.format === "glb" ? t.format : null;
  if (!s) return { why: "model" };
  const o = await We(t, { kind: "glb", slot: "model", name: `look.${s}` }, r);
  if (!o) return { why: "files" };
  let i;
  if (t.thumb !== void 0) {
    const l = await We(t.thumb, { kind: "picture", slot: "thumb", name: "look-picture" }, r);
    if (!l) return { why: "files" };
    i = l;
  }
  const a = Iu(e ?? {}, { url: o.url, format: s, sha256: o.sha256, ...t.height !== void 0 ? { height: t.height } : {}, ...i ? { thumb: i } : {} });
  return "why" in a ? a : { event: aa(a.parts, a.model, n), files: r };
}
function ca(e, t) {
  if (typeof e != "string" || e.length > 300) return !1;
  try {
    const n = new URL(e);
    if (!Jo(n.origin) || n.username || n.password || n.search || n.hash || n.hostname === $u) return !1;
    const r = n.pathname.split("/").pop() ?? "";
    return r === t || r.startsWith(`${t}.`);
  } catch {
    return !1;
  }
}
function Qh(e, t) {
  return !Array.isArray(t) || t.length !== e.length ? !1 : e.every((n, r) => {
    const s = t[r];
    return !Array.isArray(s) || s.length !== n.length ? !1 : n.every((o, i) => o.startsWith(me) ? ca(s[i], o.slice(me.length)) : s[i] === o);
  });
}
function ep(e, t, n) {
  const r = {};
  for (const s of e)
    t.forEach(
      (o, i) => o.forEach((a, l) => {
        const c = n[i]?.[l];
        a === `${me}${s.sha256}` && typeof c == "string" && (r[s.slot] = { url: c, sha256: s.sha256 });
      })
    );
  return r;
}
function tp(e, t) {
  const n = [];
  for (const r of e) {
    const s = [];
    for (const o of r) {
      if (!o.startsWith(me)) {
        s.push(o);
        continue;
      }
      const i = t[o.slice(me.length)];
      if (!i || !ca(i, o.slice(me.length))) return null;
      s.push(i);
    }
    n.push(s);
  }
  return n;
}
function np(e, t) {
  const n = (y) => e.filter((f) => f[0] === y), r = (y) => n(y)[0], s = r("title")?.[1] ?? "An item", o = (y) => y >= 1024 * 1024 ? `${(y / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(y / 1024))} KB`, i = [], a = r("summary")?.[1];
  a && i.push(`"${a}"`);
  const l = r("size")?.[1];
  l && i.push(`Size: ${l.split(" ").join(" × ")} metres.`);
  const c = n("behavior").map((y) => y[1]);
  c.length && i.push(`It can be: ${c.join(", ")}.`);
  const u = r("fits")?.slice(1) ?? [], h = { place: "placed in a room", head: "on the head", back: "on the back", "hand-left": "in the left hand", "hand-right": "in the right hand", side: "at the side" };
  u.length && i.push(`It goes: ${u.map((y) => h[y] ?? y).join(", ")}.`), r("use")?.[1] === "granted" && i.push("Only someone you grant it to may use it.");
  const d = n("sends").map((y) => y[1]);
  d.length && i.push(`It sends out: ${d.join(", ")}.`);
  for (const y of n("effect")) i.push(`Its ${y[1]} takes ${String(-Number(y[3]))} from a person's ${y[2]} where the world allows it.`);
  const p = n("rounds");
  for (const y of p) i.push(`It holds ${y[2]} ${y[1]}.`);
  const m = n("does").map((y) => `"${y[2]}"`);
  m.length && i.push(`Its buttons say: ${m.join(" and ")}.`), r("aim") && i.push("It has a sight to aim by.");
  const b = n("tint").map((y) => y[2]);
  b.length && i.push(`Colours its holder may choose: ${b.join(", ")}.`);
  const k = n("sound").map((y) => y[1]);
  if (k.length && i.push(`Its sounds: ${k.join(", ")}.`), r("script")) {
    const y = t.find((f) => f.slot === "script");
    i.push(`It has its own script${y ? ` (${o(y.bytes.length)})` : ""}. It runs only for whoever carries it, shut away: no network, no storage, nothing of yours or the world's. Each world chooses whether scripted items run there, and each person is asked the first time they use it.`);
  }
  const g = r("license")?.[1];
  return g && i.push(`Licence: ${g}.`), t.length && i.push(`Saved to your file servers, in public: ${t.map((y) => `${y.slot} (${o(y.bytes.length)})`).join(", ")}.`), { title: s, lines: i };
}
const la = 37304, Lr = {
  /** The most a save may hold, in bytes of UTF-8. It has to fit in one note that any relay will take. */
  dataBytes: 32768,
  /** No more saves than this for one world in `perMs`, and in an hour. Counted apart from notes and passes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** A save handed over to be opened is not read past this many characters of content. */
  contentChars: 7e4
}, zu = /^[a-z0-9][a-z0-9-]{0,31}$/u, Pu = /^[0-9a-f]{64}$/u, Fu = "Something a world keeps for its visitor. Only they can read it.";
function et(e) {
  return typeof e == "string" && zu.test(e) ? e : "";
}
function vs(e) {
  return typeof e == "string" && e.length <= Lr.dataBytes && He(e).length <= Lr.dataBytes;
}
function ua(e, t, n) {
  const r = z(t), s = et(n);
  return !r || !s ? "" : sn(Uc(e, He(`nswp-save
${r}
${s}`)));
}
function rp(e) {
  const t = z(e.world), n = et(e.slot), r = ua(e.conversationKey, t, n);
  if (!r || !vs(e.data)) return null;
  const s = JSON.stringify({ v: 1, world: t, slot: n, data: e.data });
  return {
    kind: la,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", r],
      ["alt", Fu]
    ],
    content: Jl(e.conversationKey, s)
  };
}
function sp(e, t) {
  const n = z(t.world);
  if (!n || !e || typeof e != "object" || !Pu.test(t.pubkey)) return null;
  const r = e;
  if (r.kind !== la || r.pubkey !== t.pubkey || typeof r.content != "string" || r.content.length > Lr.contentChars || !Array.isArray(r.tags)) return null;
  let s;
  try {
    s = JSON.parse(Ql(t.conversationKey, r.content));
  } catch {
    return null;
  }
  if (!s || typeof s != "object" || s.v !== 1 || s.world !== n) return null;
  const o = et(s.slot);
  if (!o || !vs(s.data)) return null;
  const i = r.tags.find((a) => Array.isArray(a) && a[0] === "d");
  return !i || i[1] !== ua(t.conversationKey, n, o) ? null : { slot: o, data: s.data, at: typeof r.created_at == "number" && Number.isInteger(r.created_at) ? r.created_at : 0 };
}
const ks = 32, tr = 2 ** 26, Hu = 100, fa = (e) => /^00[0-9a-f]+$/u.test(e) ? String(BigInt(`0x${e}`) % (2n ** 31n - 1n)) : null, bn = (e) => fa(e.toLowerCase()) ?? e.toLowerCase();
function Ku(e) {
  const t = e.lists.map((a) => ({ mint: a.mint, ids: new Set(a.ids.map((l) => l.toLowerCase())) })), n = new Set(t.map((a) => a.mint)), r = e.trials.map((a) => ({ mint: a.mint, id: a.keysetId.toLowerCase() })), s = /* @__PURE__ */ new Set([...r.map((a) => a.id), ...e.counted.map((a) => a.toLowerCase())]), o = /* @__PURE__ */ new Map(), i = (a, l) => {
    const c = o.get(bn(l)) ?? [];
    c.some((u) => u.mint === a && u.id === l) || o.set(bn(l), [...c, { mint: a, id: l }]);
  };
  for (const a of t) for (const l of a.ids) i(a.mint, l);
  for (const a of r) n.has(a.mint) && i(a.mint, a.id);
  for (const a of s) t.some((l) => l.ids.has(a)) || (o.get(bn(a)) ?? []).some((l) => l.id === a) || i("", a);
  return (a, l) => {
    const c = l.toLowerCase(), u = [...o.get(bn(c)) ?? []];
    if (u.some((p) => p.mint === a && p.id === c) || u.push({ mint: a, id: c }), u.length === 1) return "own";
    const h = u.filter((p) => r.some((m) => m.mint === p.mint && m.id === p.id)), d = h.length ? h : u.filter((p) => s.has(p.id));
    return d.length !== 1 ? "neither" : d[0].mint === a && d[0].id === c ? "own" : "other";
  };
}
const da = "part-taken", Wu = "parts-unread", Gu = (e) => e?.code === da, Es = (e) => e === 0 ? 1 : e * tr, ln = (e) => (e + 1) * tr - 1, Vu = (e) => Math.floor(e / tr);
function Ss(e) {
  return Number.isSafeInteger(e) && e >= 0 && e < ks;
}
function Yu(e) {
  const t = e;
  return !t || !Ss(t.lane) || !Number.isSafeInteger(t.next) || t.next < Es(t.lane) || t.next > ln(t.lane) ? null : { lane: t.lane, next: t.next };
}
function qu(e, t) {
  if (!Number.isSafeInteger(t) || t < 1) throw new Error("Reserve at least one counter.");
  if (e.next + t > ln(e.lane)) throw new Error("This lane is used up.");
  return { from: e.next, state: { lane: e.lane, next: e.next + t } };
}
function Zu(e, t) {
  return !Number.isSafeInteger(t) || t <= e.next ? e : { lane: e.lane, next: Math.min(t, ln(e.lane)) };
}
async function Ju(e, t = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  const n = Array.from({ length: ks }, (r, s) => s);
  for (; n.length; ) {
    const r = n.splice(Math.min(n.length - 1, Math.floor(t() * n.length)), 1)[0];
    if (!await e(r)) return r;
  }
  return null;
}
const Xu = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it. Your sats are kept on relays as before.", Qu = "Sats at this mint can't be brought back with your key alone.", ef = "Your relays didn't answer, so BitLogin can't check which mints your key was used with. No mint was asked. Try again once your relays answer.", tf = "BitLogin couldn't read which mints your key was used with, so no mint was asked. Try again, or restore in another browser.", nf = "If a crash left a long gap in a lane and BitLogin's record of the counter is gone from every relay too, restore can miss what came after the gap. Those sats are still at the mint, but this wallet can't find them.", rf = 2 ** 31 - 1 - 4096, sf = 2 ** 31 - 2, op = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LANES: ks,
  LANE_PROBE: Hu,
  LANE_SIZE: tr,
  NO_SEED_HERE: Xu,
  PARTS_UNREAD: Wu,
  PART_TAKEN: da,
  RESTORE_GAP: nf,
  RESTORE_UNREAD: tf,
  RESTORE_WAITS: ef,
  SHARES_PART: Qu,
  TRIAL_FROM: rf,
  TRIAL_TO: sf,
  advance: Zu,
  cleanState: Yu,
  drawLane: Ju,
  isPartTaken: Gu,
  laneEnd: ln,
  laneOf: Vu,
  laneStart: Es,
  reserve: qu,
  seedPart: fa,
  validLane: Ss,
  whoseKeysets: Ku
}, Symbol.toStringTag, { value: "Module" })), ip = 17375, ap = 7375, cp = 7376, xs = "sat", Is = {
  mints: 5,
  proofsPerToken: 500,
  tokens: 500,
  /**
   * How many proofs this wallet writes into one token record. Kept small so that a record is well under the
   * 64 KB an ordinary NIP-44 message may hold, and under what relays take: another NIP-60 wallet can read it.
   */
  proofsWritten: 100
}, $o = /^[0-9a-f]+$/u, ha = /^[0-9a-f]{64}$/u;
function Ge(e) {
  if (typeof e != "string" || e.length > 200) return "";
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return "";
  }
  const n = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol !== "https:" && !(t.protocol === "http:" && n) || t.username || t.password || t.search || t.hash ? "" : `${t.origin}${t.pathname.replace(/\/+$/u, "")}`;
}
function of(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.id != "string" || t.id.length < 2 || t.id.length > 66 || !$o.test(t.id) || typeof t.amount != "number" || !Number.isSafeInteger(t.amount) || t.amount <= 0 || typeof t.secret != "string" || t.secret.length === 0 || t.secret.length > 2048 || typeof t.C != "string" || t.C.length !== 66 || !$o.test(t.C) ? null : { id: t.id, amount: t.amount, secret: t.secret, C: t.C };
}
function af(e, t = Is.proofsPerToken) {
  if (!Array.isArray(e) || e.length > t) return null;
  const n = [], r = /* @__PURE__ */ new Set();
  for (const s of e) {
    const o = of(s);
    if (!o || r.has(o.secret)) return null;
    r.add(o.secret), n.push(o);
  }
  return n;
}
const lp = (e) => e.reduce((t, n) => t + n.amount, 0), pa = "bitlogin-trial", ya = "bitlogin-counter", ga = "bitlogin-keys", ma = "bitlogin-asked", wa = "bitlogin-lists", cf = 40;
function lf(e, ...t) {
  const n = t.flatMap((r) => r ?? []);
  return e.filter((r) => n.some((s) => s.mint === r)).map((r) => ({ mint: r, ids: [...new Set(n.filter((s) => s.mint === r).flatMap((s) => s.ids))].slice(0, cf) }));
}
function uf(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) (!t.has(n.keysetId) || (n.at ?? 0) > (t.get(n.keysetId).at ?? 0)) && t.set(n.keysetId, { keysetId: n.keysetId, hash: n.hash, ...n.at ? { at: n.at } : {} });
  return [...t.values()].slice(0, 200);
}
function ff(...e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = `${n.keysetId}:${n.lane}`;
    (t.get(r)?.next ?? 0) < n.next && t.set(r, { keysetId: n.keysetId, lane: n.lane, next: n.next });
  }
  return [...t.values()].slice(-200);
}
function up(...e) {
  let t = [];
  for (const n of e.flatMap((r) => r ?? [])) {
    const r = t.find((s) => s.mint === n.mint && s.keysetId === n.keysetId);
    (!r || r.at < n.at) && (t = ba(t, n));
  }
  return t;
}
const Ft = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, df = (...e) => [...new Set(e.flatMap((t) => t ?? []))].slice(0, 200);
function fp(e) {
  return JSON.stringify([
    ["privkey", e.privkey],
    ...e.mints.map((t) => ["mint", t]),
    ...(e.trials ?? []).map((t) => [pa, t.mint, t.keysetId, t.outcome, String(t.at)]),
    ...(e.counters ?? []).map((t) => [ya, t.keysetId, String(t.lane), String(t.next)]),
    ...(e.pins ?? []).map((t) => [ga, t.keysetId, t.hash, ...t.at ? [String(t.at)] : []]),
    ...(e.parts ?? []).map((t) => [ma, t]),
    ...(e.lists ?? []).map((t) => [wa, t.mint, ...t.ids])
  ]);
}
function hf(e) {
  const [, t, n, r, s] = e, o = Ge(t), i = Number(s);
  return !o || typeof n != "string" || !Ft.test(n) || r !== "passed" && r !== "failed" || !Number.isSafeInteger(i) || i <= 0 ? null : { mint: o, keysetId: n, outcome: r, at: i };
}
function ba(e, t) {
  return [...(e ?? []).filter((r) => !(r.mint === t.mint && r.keysetId === t.keysetId)), t].slice(-50);
}
function dp(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!Array.isArray(t)) return null;
  let n = "";
  const r = [];
  let s = [], o = [], i = [], a = [];
  const l = [];
  for (const c of t)
    if (c[0] === ga && typeof c[1] == "string" && Ft.test(c[1]) && typeof c[2] == "string" && /^[0-9a-f]{64}$/u.test(c[2]) && (i = uf(i, [{ keysetId: c[1], hash: c[2], ...Number.isSafeInteger(Number(c[3])) && Number(c[3]) > 0 ? { at: Number(c[3]) } : {} }])), !(!Array.isArray(c) || typeof c[0] != "string")) {
      if (c[0] === wa && Ge(c[1]) && l.push({ mint: Ge(c[1]), ids: c.slice(2).filter((u) => typeof u == "string" && Ft.test(u)) }), c[0] === ma && typeof c[1] == "string" && Ft.test(c[1]) && (a = df(a, [c[1]])), c[0] === "privkey" && typeof c[1] == "string" && ha.test(c[1]) && (n ||= c[1]), c[0] === "mint" && Ge(c[1]) && !r.includes(Ge(c[1])) && r.length < Is.mints && r.push(Ge(c[1])), c[0] === ya) {
        const [, u, h, d] = c, p = { keysetId: u, lane: Number(h), next: Number(d) };
        typeof u == "string" && Ft.test(u) && Ss(p.lane) && Number.isSafeInteger(p.next) && p.next >= Es(p.lane) && p.next <= ln(p.lane) + 1 && (o = ff(o, [p]));
      }
      if (c[0] === pa) {
        const u = hf(c);
        if (u) {
          const h = s.find((d) => d.mint === u.mint && d.keysetId === u.keysetId);
          (!h || h.at < u.at) && (s = ba(s, u));
        }
      }
    }
  return n ? { privkey: n, mints: r, ...s.length ? { trials: s } : {}, ...o.length ? { counters: o } : {}, ...i.length ? { pins: i } : {}, ...a.length ? { parts: a } : {}, ...l.length ? { lists: lf(r, l) } : {} } : null;
}
function hp(e) {
  return JSON.stringify({ mint: e.mint, unit: xs, proofs: e.proofs.map(({ id: t, amount: n, secret: r, C: s }) => ({ id: t, amount: n, secret: r, C: s })), ...e.del?.length ? { del: [...e.del] } : {} });
}
function pp(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const n = t, r = Ge(n.mint), s = af(n.proofs);
  if (!r || !s || n.unit !== void 0 && n.unit !== xs) return null;
  const o = Array.isArray(n.del) ? n.del.filter((i) => typeof i == "string" && ha.test(i)).slice(0, 200) : [];
  return { mint: r, proofs: s, del: o };
}
function yp(e, t) {
  const n = new Set(e.flatMap((o) => o.del)), r = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...e].sort((i, a) => a.created_at - i.created_at || i.event.localeCompare(a.event))) {
    if (n.has(o.event) || t.has(o.event)) continue;
    const i = o.proofs.filter((a) => !r.has(a.secret));
    for (const a of i) r.add(a.secret);
    i.length && s.length < Is.tokens && s.push({ event: o.event, mint: o.mint, proofs: i });
  }
  return s;
}
function gp(e) {
  const t = typeof e.vr == "string" ? Aa(e.vr) : "";
  return JSON.stringify([
    ["direction", e.direction],
    ["amount", String(e.amount)],
    ["unit", xs],
    ...t ? [["nswp:vr", t]] : [],
    ...(e.created ?? []).map((n) => ["e", n, "", "created"]),
    ...(e.destroyed ?? []).map((n) => ["e", n, "", "destroyed"])
  ]);
}
const Ue = (e) => {
  if (typeof e != "string") return "";
  const t = e.trim().toLowerCase().replace(/^lightning:/u, "");
  return t.length <= 2e3 && /^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(t) ? t : "";
};
function Aa(e) {
  try {
    const t = new URL(e);
    return t.protocol === "https:" && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
function mp(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!Array.isArray(t)) return null;
  const n = (i) => t.find((a) => Array.isArray(a) && a[0] === i && typeof a[1] == "string")?.[1], r = n("direction"), s = Number(n("amount"));
  if (r !== "in" && r !== "out" || !Number.isSafeInteger(s) || s <= 0) return null;
  const o = Aa(n("nswp:vr") ?? "");
  return { direction: r, amount: s, ...o ? { vr: o } : {} };
}
class pt extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "TipError";
  }
}
const Oo = { min: 1, max: 1e6 }, ge = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= Oo.min && e <= Oo.max ? e : 0, Bo = { default: 1e3, steps: [1e3, 1e4, 1e5, 0] }, wp = (e) => Bo.steps.includes(e) ? e : Bo.default, bp = (e, t) => e !== 0 && (t === 0 || t > e), Ap = (e, t) => t !== 0 && e > t;
function pf(e) {
  if (typeof e != "string") return null;
  const t = e.trim().toLowerCase(), n = t.lastIndexOf("1");
  if (n < 4) return null;
  const r = /^ln(?:bcrt|tbs|bc|tb)([1-9][0-9]{0,11})([munp]?)$/u.exec(t.slice(0, n));
  if (!r) return null;
  const s = { "": 100000000000n, m: 100000000n, u: 100000n, n: 100n }, o = r[2] === "p" ? BigInt(r[1]) % 10n === 0n ? BigInt(r[1]) / 10n : -1n : BigInt(r[1]) * s[r[2]];
  if (o <= 0n || o % 1000n !== 0n) return null;
  const i = o / 1000n;
  return i <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(i) : null;
}
const _s = /^(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/u, yf = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/u;
function Ns(e, t = {}) {
  if (typeof e != "string" || e.length > 200) return "";
  const n = e.trim().toLowerCase(), r = n.lastIndexOf("@");
  if (r < 1) return "";
  const s = n.slice(0, r), o = n.slice(r + 1);
  return /^[a-z0-9._+-]{1,64}$/u.test(s) && (yf.test(o) || t.local && _s.test(o)) ? n : "";
}
function vp(e, t = {}) {
  try {
    const n = typeof e == "string" ? JSON.parse(e) : null;
    return n && typeof n == "object" ? Ns(n.lud16, t) : "";
  } catch {
    return "";
  }
}
const gf = 8e3;
async function Mr(e, t) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), gf);
  try {
    const s = await e(t, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", headers: { accept: "application/json" }, signal: n.signal });
    if (!s.ok) return null;
    const o = await s.text();
    if (o.length > 1e5) return null;
    const i = JSON.parse(o);
    return i && typeof i == "object" && !Array.isArray(i) ? i : null;
  } catch {
    return null;
  } finally {
    clearTimeout(r);
  }
}
const va = (e, t) => {
  try {
    const n = new URL(String(e));
    return typeof e != "string" || e.length > 2e3 || n.username || n.password ? null : n.protocol === "https:" || t && n.protocol === "http:" && _s.test(n.host) ? n : null;
  } catch {
    return null;
  }
};
async function kp(e, t = {}) {
  const n = va(e, t.local === !0);
  if (!n || n.origin !== e) return { tip: "", publishers: [], share: "" };
  const r = await Mr(t.fetch ?? ((o, i) => fetch(o, i)), `${n.origin}/.well-known/nswp.json`), s = r?.publishers && typeof r.publishers == "object" && !Array.isArray(r.publishers) ? Object.keys(r.publishers) : [];
  return { tip: Ns(r?.tip, t), publishers: s.filter((o) => /^[0-9a-f]{64}$/u.test(o)).slice(0, 16), share: typeof r?.share == "string" && /^[0-9a-f]{64}$/u.test(r.share) ? r.share : "" };
}
async function Ep(e, t, n = {}) {
  const r = n.local === !0, s = Ns(e, { local: r }), o = ge(t);
  if (!s || !o) throw new pt("no-address", "That is not a lightning address and an amount.");
  const i = n.fetch ?? ((f, w) => fetch(f, w)), [a, l] = [s.slice(0, s.lastIndexOf("@")), s.slice(s.lastIndexOf("@") + 1)], c = r && _s.test(l) ? "http" : "https", u = await Mr(i, `${c}://${l}/.well-known/lnurlp/${encodeURIComponent(a)}`);
  if (!u) throw new pt("unreachable", "That lightning address didn't answer. Nothing was spent.");
  const h = va(u.callback, r);
  if (u.tag !== "payRequest" || !h) throw new pt("unreachable", "That lightning address didn't answer as one. Nothing was spent.");
  const d = o * 1e3, [p, m] = [Number(u.minSendable), Number(u.maxSendable)];
  if (!(Number.isFinite(p) && Number.isFinite(m) && p <= d && d <= m))
    throw new pt("refused-amount", "That lightning address doesn't take a payment of this size. Nothing was spent.");
  h.searchParams.set("amount", String(d));
  const b = typeof u.commentAllowed == "number" && Number.isSafeInteger(u.commentAllowed) ? Math.min(u.commentAllowed, 280) : 0, k = b >= 8 ? Rr(n.note).slice(0, b) : "";
  k && h.searchParams.set("comment", k);
  const g = await Mr(i, h.href), y = typeof g?.pr == "string" ? g.pr.trim().toLowerCase() : "";
  if (!y || y.length > 2e3 || !/^ln(bc|tb|tbs|bcrt)[0-9a-z]+$/u.test(y)) throw new pt("unreachable", "That lightning address gave no invoice. Nothing was spent.");
  if (pf(y) !== o) throw new pt("wrong-invoice", "That lightning address answered with an invoice for a different amount. Nothing was spent.");
  return { invoice: y, note: k };
}
function Rr(e) {
  return typeof e == "string" ? Array.from(e.normalize("NFC")).filter((t) => {
    const n = t.codePointAt(0);
    return n >= 32 && n !== 127 && !(n >= 8203 && n <= 8207) && !(n >= 8234 && n <= 8238) && !(n >= 8294 && n <= 8297);
  }).join("").trim().slice(0, 280) : "";
}
function Sp(e, t) {
  let n = "";
  try {
    n = new URL(t).host;
  } catch {
    n = "";
  }
  const r = Rr(e).slice(0, 60);
  return Rr(`${r ? `A tip from ${r}` : "A tip"}${n ? `, in ${n}` : ""}`);
}
const $s = 30078, ka = "nswp", at = { read: 2e3, write: 500, ahead: 600, root: 4 }, mf = /^[0-9a-f]{64}$/u, wf = /^[0-9a-f]{128}$/u, bf = /^[a-z0-9][a-z0-9._-]{0,63}$/u, Af = /^([^:]*):governance:([^:]*):v([^:]*):([\s\S]*)$/u, ct = (e) => typeof e == "string" && mf.test(e);
function un(e) {
  if (typeof e != "string") return !1;
  const t = /^(0|[1-9][0-9]{0,4}):([0-9a-f]{64}):([\s\S]*)$/u.exec(e);
  if (!t || Number(t[1]) > 65535) return !1;
  const n = t[3];
  if (!n || new TextEncoder().encode(n).length > 512) return !1;
  for (const r of n) {
    const s = r.codePointAt(0);
    if (s <= 31 || s === 127) return !1;
  }
  return !0;
}
const vf = (e, t) => `${ka}:governance:${e}:v1:${t}`, Ea = (e) => {
  const t = e;
  return !!t && typeof t == "object" && ct(t.id) && ct(t.pubkey) && typeof t.sig == "string" && wf.test(t.sig) && Number.isInteger(t.kind) && Number.isInteger(t.created_at) && typeof t.content == "string" && Array.isArray(t.tags) && t.tags.every((n) => Array.isArray(n) && n.every((r) => typeof r == "string"));
}, Sa = (e) => {
  const t = Array.isArray(e) ? e : [e];
  return t.length >= 1 && t.length <= at.root && t.every(ct) ? [...new Set(t)] : null;
}, xa = (e) => {
  try {
    return J({ ...e, tags: e.tags.map((t) => [...t]) });
  } catch {
    return !1;
  }
};
function Cr(e, t = {}) {
  const n = (b) => ({ ok: !1, reason: b }), r = t.now ?? Math.floor(Date.now() / 1e3);
  if (!Ea(e)) return n("not_an_event");
  const s = e;
  if (s.kind !== $s) return n("wrong_kind");
  const o = s.tags.filter((b) => b[0] === "d"), i = o.length === 1 ? Af.exec(o[0][1] ?? "") : null;
  if (!i || !bf.test(i[1]) || !/^[0-9]+$/u.test(i[3])) return n("bad_d");
  const [, , a, l, c] = i;
  if (l !== "1") return n("unsupported_version");
  if (a !== "user-allow" && a !== "user-deny") return n("unsupported_scope");
  if (!un(c)) return n("bad_subject");
  const u = (b, k) => {
    const g = s.tags.filter((y) => y[0] === b);
    return g.length === 1 && g[0][1] === k;
  };
  if (!u("v", l) || !u("scope", a) || !u("subject", c)) return n("tag_mismatch");
  const h = t.root === void 0 ? [c.slice(c.indexOf(":") + 1, c.indexOf(":") + 65)] : Sa(t.root);
  if (!h || !h.includes(s.pubkey)) return n("wrong_signer");
  if (s.content !== "") return n("content_not_empty");
  const d = s.tags.filter((b) => b[0] === "p");
  if (d.length > at.read) return n("too_many_entries");
  if (s.created_at > r + at.ahead) return n("from_the_future");
  if (!xa(s)) return n("bad_signature");
  const p = [];
  let m = 0;
  for (const b of d)
    ct(b[1]) ? p.includes(b[1]) || p.push(b[1]) : m++;
  return p.sort(), { ok: !0, scope: a, subject: c, signer: s.pubkey, entries: p, skipped: m };
}
function xp(e, t) {
  const n = t.now ?? Math.floor(Date.now() / 1e3), r = `${t.namespace ?? ka}:governance:${t.scope}:v1:${t.subject}`, s = t.root === void 0 ? un(t.subject) ? [t.subject.split(":")[1]] : null : Sa(t.root);
  if (!s) return { ok: !1, reason: "wrong_signer", futureDated: [] };
  const o = [], i = [], a = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (!Ea(l) || l.kind !== $s || !s.includes(l.pubkey) || a.has(l.id)) continue;
    const c = l.tags.filter((u) => u[0] === "d");
    c.length !== 1 || c[0][1] !== r || !xa(l) || (a.add(l.id), l.created_at > n + at.ahead ? i.push(l.id) : o.push(l));
  }
  return o.length ? (o.sort((l, c) => c.created_at - l.created_at || (l.id < c.id ? -1 : 1)), { ...Cr(o[0], { root: s, now: n }), futureDated: i }) : { ok: !1, reason: "not_found", futureDated: i };
}
function Ip(e) {
  const t = [...new Set(e.people)].sort();
  if (!un(e.subject) || t.length > at.write || !t.every(ct) || !Number.isSafeInteger(e.createdAt)) return null;
  const n = Number.isSafeInteger(e.notBefore) && e.notBefore + 1 > e.createdAt ? e.notBefore + 1 : e.createdAt;
  return { kind: $s, created_at: n, content: "", tags: [["d", vf(e.scope, e.subject)], ["v", "1"], ["scope", e.scope], ["subject", e.subject], ...t.map((r) => ["p", r])] };
}
const Ia = ["allow", "unallow", "block", "unblock"], To = (e) => e === "allow" || e === "unallow" ? "user-allow" : "user-deny";
function kf(e, t, n) {
  const r = e.includes(n);
  return t === "allow" || t === "block" ? r ? null : [...e, n].sort() : r ? e.filter((s) => s !== n) : null;
}
function _p(e, t, n) {
  const r = /^37300:([0-9a-f]{64}):([\s\S]{1,128})$/u.exec(n), s = e;
  if (!r || !s || typeof s != "object" || !s.publishers || !s.worlds || typeof s.publishers != "object" || typeof s.worlds != "object") return null;
  const [, o, i] = r, a = (d) => {
    const p = s.publishers[d]?.worlds;
    return Array.isArray(p) && p.includes(i);
  };
  if (!Object.prototype.hasOwnProperty.call(s.worlds, i) || !a(o)) return null;
  const l = s.worlds[i];
  let c = "";
  try {
    c = new URL(String(l.entry?.url)).origin;
  } catch {
    return null;
  }
  if (c !== t) return null;
  const u = Array.isArray(l.keepers) ? [...new Set(l.keepers.filter(ct))] : [], h = u.length ? u.slice(0, at.root) : Object.keys(s.publishers).filter((d) => ct(d) && a(d)).slice(0, at.root);
  return h.length ? { coordinate: n, keepers: h, d: i } : null;
}
function Np(e, t) {
  const n = Cr(e, { root: [t.pubkey], now: t.now });
  if (!n.ok || n.subject !== t.world || n.scope !== To(t.change) || n.skipped !== 0) return !1;
  const r = t.list === null ? [] : ((o) => o.ok && o.subject === t.world && o.scope === To(t.change) ? o.entries : null)(Cr(t.list, { root: [t.pubkey], now: t.now }));
  if (!r) return !1;
  const s = kf(r, t.change, t.key);
  return !!s && JSON.stringify(s) === JSON.stringify(n.entries) && Math.abs(e.created_at - t.now) < 600;
}
const Ef = /^[0-9a-f]{64}$/u;
function wt(e) {
  return typeof e == "string" && Ef.test(e);
}
const Sf = "nswp:share", Dr = "client", Ur = "place", tt = { most: 4, whole: 1e4, least: 10, label: 32 };
function xf(e) {
  if (typeof e != "string") return "";
  const t = e.trim();
  return !t || t.length > tt.label || /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/.test(t) ? "" : t;
}
function If(e, t) {
  const n = (o) => ({ ok: !1, why: o });
  if (!Array.isArray(e)) return n("not-a-share");
  const r = e.filter((o) => Array.isArray(o) && o[0] === Sf);
  if (r.length === 0) return { ok: !0, shares: [] };
  if (!wt(t)) return n("no-seller");
  if (r.length > tt.most) return n("too-many");
  const s = [];
  for (const o of r) {
    const [, i, a, l] = o;
    if (o.length < 3 || o.length > 4 || i !== Dr && i !== Ur && !wt(i) || typeof a != "string" || !/^[1-9][0-9]{0,4}$/.test(a) || Number(a) > tt.whole) return n("not-a-share");
    const c = l === void 0 ? i === Dr ? "client" : i === Ur ? "place" : i === t ? "seller" : "share" : xf(l);
    if (!c) return n("not-a-share");
    if (s.some((u) => u.to === i)) return n("twice");
    s.push({ to: i, parts: Number(a), label: c });
  }
  return s.some((o) => o.to === t) ? s.reduce((o, i) => o + i.parts, 0) !== tt.whole ? n("not-whole") : { ok: !0, shares: s } : n("no-seller");
}
function $p(e, t, n, r = {}) {
  const s = (b) => ({ ok: !1, why: b }), o = r.charge ?? 0;
  if (typeof e != "number" || !Number.isSafeInteger(e) || e < 1 || !Number.isSafeInteger(e * tt.whole) || !Number.isSafeInteger(o) || o < 0) return s("not-a-price");
  if (!wt(n) || t.length > 0 && !t.some((b) => b.to === n)) return s("no-seller");
  if (r.author !== void 0 && !wt(r.author)) return s("no-author");
  const i = r.author ?? n;
  if (i !== n && !t.some((b) => b.to === i)) return s("no-author");
  const a = wt(r.client) && r.client !== n && r.client !== i ? r.client : null, l = wt(r.place) && r.place !== n && r.place !== i && r.place !== r.buyer ? r.place : null, c = /* @__PURE__ */ new Map();
  for (const b of t) {
    if (b.to === i) continue;
    const k = b.to === Dr ? a : b.to === Ur ? l : b.to;
    if (!k) continue;
    const g = Math.floor(e * b.parts / tt.whole), y = c.get(k);
    c.set(k, y ? { sats: y.sats + g, label: y.label } : { sats: g, label: b.label });
  }
  const u = [...c.values()].reduce((b, k) => b + k.sats, 0), h = e - u - (i === n ? o : 0), d = t.find((b) => b.to === i)?.label ?? "seller";
  if (i !== n) {
    const b = c.get(n) ?? { sats: 0, label: "seller" };
    c.set(n, { sats: b.sats - o, label: b.label }), c.set(i, { sats: h, label: d });
  }
  const p = [...c].filter(([b]) => b !== n).map(([b, k]) => ({ to: b, sats: k.sats, label: k.label, seller: !1 }));
  p.sort((b, k) => b.sats - k.sats || (b.to < k.to ? -1 : 1));
  const m = i === n ? { sats: h, label: d } : c.get(n);
  return p.push({ to: n, sats: m.sats, label: m.label, seller: !0 }), p.some((b) => b.sats < tt.least) ? s("too-small") : { ok: !0, parts: p };
}
const jr = /^[0-9a-f]{64}$/u, nr = 30078, _a = 30078, _f = "bitunlock:entitlement:v1:", Na = "seller-unlock-service-v1", Os = [{ endpoint: "https://api.bitunlock.network", pubkey: "66be61cf5b8d286391f7b1a72ffa7c799ec2dc49eff0830c40df1cc964e6787d" }], Nf = /^(?:localhost|127(?:\.[0-9]{1,3}){3}|10(?:\.[0-9]{1,3}){3}|192\.168(?:\.[0-9]{1,3}){2}|172\.(?:1[6-9]|2[0-9]|3[01])(?:\.[0-9]{1,3}){2})$/u;
function $f(e) {
  if (typeof e != "string" || e.length > 300) return null;
  const [t, n] = e.split("|");
  try {
    const r = new URL(t ?? "");
    return r.protocol !== "http:" && r.protocol !== "https:" || !Nf.test(r.hostname) || r.origin !== t ? null : n && jr.test(n) ? { endpoint: r.origin, pubkey: n } : null;
  } catch {
    return null;
  }
}
function ve(e) {
  return typeof e == "string" && /^30078:[0-9a-f]{64}:[^:\r\n][^\r\n]{0,255}$/u.test(e) ? e : "";
}
const Ct = (e) => e.slice(6, 70), $a = 500, Of = (e) => e.nswp && e.priceSats < $a, ne = (e, t) => {
  const n = e.tags.find((r) => r[0] === t);
  return typeof n?.[1] == "string" ? n[1] : "";
}, zr = (e, t) => {
  if (typeof e != "string") return "";
  const n = Array.from(
    Array.from(e.normalize("NFC")).filter((r) => {
      const s = r.codePointAt(0);
      return s >= 32 && s !== 127 && !(s >= 8203 && s <= 8207) && !(s >= 8234 && s <= 8238) && !(s >= 8294 && s <= 8297);
    }).join("").trim()
  );
  return n.length > t ? `${n.slice(0, t - 1).join("").trimEnd()}…` : n.join("");
};
function Bf(e, t, n = Os) {
  const r = ve(t), s = e;
  if (!r || !s || typeof s != "object" || !Array.isArray(s.tags) || !J(s) || s.kind !== nr || s.pubkey !== Ct(r) || `30078:${s.pubkey}:${ne(s, "d")}` !== r || ne(s, "status") !== "active" || ne(s, "br:delivery") !== Na) return null;
  const o = s.tags.find((u) => u[0] === "price"), i = o && o[2] === "SAT" && /^[1-9][0-9]{0,11}$/u.test(o[1] ?? "") ? Number(o[1]) : 0, a = n.find((u) => u.endpoint === ne(s, "br:unlock-service") && u.pubkey === ne(s, "br:unlock-service-pubkey"));
  if (!i || !a) return null;
  let l = {};
  try {
    const u = JSON.parse(s.content || "{}");
    u && typeof u == "object" && (l = u);
  } catch {
    l = {};
  }
  const c = ne(s, "nswp:term");
  return {
    coordinate: r,
    seller: s.pubkey,
    title: zr(ne(s, "title") || l.title || l.name, 80) || zr(ne(s, "d"), 80),
    priceSats: i,
    service: { ...a },
    for: /^3730[0-9]:[0-9a-f]{64}:[^\s]{1,200}$/u.test(ne(s, "nswp:for")) ? ne(s, "nswp:for") : "",
    termSeconds: /^[1-9][0-9]{0,9}$/u.test(c) ? Number(c) : 0,
    nswp: s.tags.some((u) => typeof u[0] == "string" && u[0].startsWith("nswp:")),
    shared: s.tags.some((u) => u[0] === "nswp:share"),
    shares: ((u) => u.ok ? u.shares : null)(If(s.tags, s.pubkey))
  };
}
function Tf(e, t) {
  const n = ve(t), r = e;
  if (!n || !r || typeof r != "object" || !Array.isArray(r.tags) || !J(r) || r.kind !== nr || r.pubkey !== Ct(n) || `30078:${r.pubkey}:${ne(r, "d")}` !== n) return "";
  let s = {};
  try {
    const o = JSON.parse(r.content || "{}");
    o && typeof o == "object" && (s = o);
  } catch {
    s = {};
  }
  return zr(ne(r, "title") || s.title || s.name, 80);
}
function Lf(e, t) {
  const n = ve(t), r = e;
  return !n || !r || typeof r != "object" || !Array.isArray(r.tags) || !J(r) || r.kind !== nr || r.pubkey !== Ct(n) || `30078:${r.pubkey}:${ne(r, "d")}` !== n ? "" : ne(r, "br:delivery-mode").slice(0, 40);
}
function Bs(e, t = Os) {
  const n = e;
  if (!n || typeof n != "object" || !Array.isArray(n.tags) || typeof n.content != "string" || n.content.length > 8e3 || n.kind !== _a || !t.some((d) => d.pubkey === n.pubkey) || !J(n)) return null;
  let r;
  try {
    r = JSON.parse(n.content);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.schemaVersion !== 1 || r.protocolVersion !== Na || r.status !== "active") return null;
  const s = (d) => typeof d == "string" && d.length > 0 && d.length <= 200 ? d : "", o = ve(r.productCoordinate), [i, a, l, c] = [s(r.buyerPubkey), s(r.sellerPubkey), s(r.orderId), s(r.fulfillmentId)], u = typeof r.issuedAt == "number" && Number.isSafeInteger(r.issuedAt) && r.issuedAt > 0 ? r.issuedAt : 0;
  if (!o || !jr.test(i) || !jr.test(a) || a !== Ct(o) || !l || !c || !u || ne(n, "d") !== _f + c) return null;
  let h = 0;
  if (r.accessPolicy !== "perpetual-v1") {
    const d = r.accessPolicy;
    if (!d || typeof d != "object" || d.kind !== "term-v1" || typeof d.expiresAt != "number" || !Number.isSafeInteger(d.expiresAt) || d.expiresAt <= u) return null;
    h = d.expiresAt;
  }
  return { event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((d) => [...d]), content: n.content, sig: n.sig }, listing: o, seller: a, buyer: i, order: l, fulfillment: c, issuedAt: u, expiresAt: h, service: n.pubkey };
}
function Oa(e, t) {
  return !!e && e.buyer === t.buyer && e.listing === t.listing && (e.expiresAt === 0 || t.now < e.expiresAt);
}
function Ba(e, t) {
  const n = e.filter((r) => Oa(r, t));
  return n.sort((r, s) => r.expiresAt === 0 ? -1 : s.expiresAt === 0 ? 1 : s.expiresAt - r.expiresAt), n[0] ?? null;
}
function Mf(e, t, n) {
  return t.publishers.includes(Ct(e)) || !!n && n === t.site;
}
const Op = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LEAST_PRICE_SATS: $a,
  LISTING_KIND: nr,
  RECEIPT_KIND: _a,
  UNLOCK_SERVICES: Os,
  belongsTo: Mf,
  bestReceipt: Ba,
  cleanCoordinate: ve,
  deliveryModeOf: Lf,
  localService: $f,
  nameOfListing: Tf,
  readListing: Bf,
  readReceipt: Bs,
  receiptGood: Oa,
  sellerOf: Ct,
  underFloor: Of
}, Symbol.toStringTag, { value: "Module" })), Bp = ["https://portal.bitblocks.network"], Tp = ["https://bitportal.network", "https://www.bitportal.network"], Lp = "https://*.bitblocks.network", Mp = "https://*.bitportal.network";
function Lo(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 4e3 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const Pr = 3, Rp = { burst: 6, perMs: 6e4, hourly: 60 }, An = {
  /** A list handed over to be changed is not read past this many tags, or this much content. */
  tags: 2e4,
  contentChars: 1e5,
  tagItems: 16,
  tagChars: 1e3
}, Rf = ["follows", "messages", "items"];
function Ht(e) {
  return Array.isArray(e) ? Rf.filter((t) => e.includes(t)) : [];
}
const Cf = ["nswp:world", "bitlogin:site"], Df = /^[0-9a-f]{64}$/u;
function Mo(e, t) {
  if (e && (e.kind !== Pr || !Array.isArray(e.tags)) || !e && !t.fromNothing) return null;
  const n = typeof t.add == "string" ? t.add.toLowerCase() : "", r = typeof t.remove == "string" ? t.remove.toLowerCase() : "";
  if (n === "" == (r === "")) return null;
  const s = n || r;
  if (!Df.test(s) || n && (e?.pubkey ?? t.pubkey) === n) return null;
  const o = e ? e.tags.filter((u) => Array.isArray(u) && u.every((h) => typeof h == "string") && !Cf.includes(u[0] ?? "")) : [], i = (u) => u[0] === "p" && typeof u[1] == "string" && u[1].toLowerCase() === s, a = o.some(i);
  if (n ? a : !a) return null;
  const l = n ? [...o.map((u) => [...u]), ["p", n]] : o.filter((u) => !i(u)).map((u) => [...u]), c = Math.max(Math.floor(t.nowSeconds), e ? e.created_at + 1 : 0);
  return { kind: Pr, created_at: c, tags: l, content: typeof e?.content == "string" ? e.content : "" };
}
function Uf(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== Pr || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > An.tags || typeof n.content != "string" || n.content.length > An.contentChars) return null;
  for (const r of n.tags)
    if (!Array.isArray(r) || r.length > An.tagItems || !r.every((s) => typeof s == "string" && s.length <= An.tagChars)) return null;
  return J(e) ? e : null;
}
function Cp(e) {
  const t = { add: e.add, remove: e.remove, nowSeconds: e.nowSeconds, pubkey: e.pubkey };
  if (e.list === null || e.list === void 0) return e.seen ? null : Mo(null, { ...t, fromNothing: !0 });
  const n = Uf(e.list, e.pubkey);
  return !n || e.seen && n.created_at < e.seen ? null : Mo(n, t);
}
function Dp(e, t) {
  return e === null ? t.answered > 0 && t.newestAt === 0 : e.created_at >= t.newestAt;
}
const Fr = 14, Ta = 13, jf = 1059, zf = 10050, zn = {
  /** The most characters in one message. */
  chars: 2e3,
  /** No more than this many relays are put in a list of where messages reach someone. */
  relays: 4,
  /** A wrap handed over to be opened is not read past this many characters of content. */
  wrapChars: 6e4
}, Up = { burst: 10, perMs: 6e4, hourly: 200 }, jp = { burst: 600, perMs: 6e4, hourly: 12e3 }, zp = { burst: 3, perMs: 6e4, hourly: 12 }, Pn = /^[0-9a-f]{64}$/u, Pf = [
  [0, 9],
  [11, 31],
  [127, 159],
  [8203, 8204],
  [8206, 8207],
  [8232, 8239],
  [8288, 8303],
  [65279, 65279],
  [65529, 65531]
];
function en(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, zn.chars * 8).normalize("NFC")) {
    const r = n.codePointAt(0);
    t += Pf.some(([s, o]) => r >= s && r <= o) ? " " : n;
  }
  return t = t.replace(/[^\S\n]+/gu, " ").replace(/ ?\n ?/gu, `
`).replace(/\n{3,}/gu, `

`).trim(), [...t].slice(0, zn.chars).join("").trim();
}
function Ff(e) {
  const t = en(e.text);
  if (!Pn.test(e.from) || typeof e.to != "string" || !Pn.test(e.to) || e.from === e.to || !t) return null;
  const n = { kind: Fr, pubkey: e.from, created_at: Math.floor(e.nowSeconds), tags: [["p", e.to]], content: t };
  return { ...n, id: Rt(n) };
}
function Pp(e, t) {
  const n = e.getPublicKey(), r = Ff({ from: n, to: t.to, text: t.text, nowSeconds: t.nowSeconds });
  if (!r) return null;
  const s = JSON.stringify(r), o = (i) => e.signEvent({ kind: Ta, created_at: Math.floor(t.nowSeconds), tags: [], content: e.nip44Encrypt(i, s) });
  return { message: r, seals: [o(r.tags[0][1]), o(n)] };
}
function Hf(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  return !J(t) || t.kind !== Ta || t.tags.length !== 0 ? null : t;
}
function Kf(e, t, n) {
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return null;
  }
  if (!r || typeof r != "object" || r.kind !== Fr || r.pubkey !== t || typeof r.pubkey != "string" || !Pn.test(r.pubkey) || typeof r.content != "string" || typeof r.created_at != "number" || !Number.isInteger(r.created_at) || !Array.isArray(r.tags) || !r.tags.every((a) => Array.isArray(a) && a.every((l) => typeof l == "string"))) return null;
  const s = [...new Set(r.tags.filter((a) => a[0] === "p" && typeof a[1] == "string" && Pn.test(a[1])).map((a) => a[1]))], o = en(r.content);
  return s.length === 0 || !o || r.pubkey !== n && !s.includes(n) ? null : { id: Rt({ kind: Fr, pubkey: r.pubkey, created_at: r.created_at, tags: r.tags, content: r.content }), from: r.pubkey, to: s, text: o, at: r.created_at };
}
function Fp(e, t) {
  const n = e.getPublicKey();
  if (!t || typeof t != "object") return null;
  const r = t;
  if (r.kind !== jf || typeof r.content != "string" || r.content.length > zn.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20 || !J(t) || !t.tags.some((s) => s[0] === "p" && s[1] === n)) return null;
  try {
    const s = Hf(e.nip44Decrypt(t.pubkey, t.content));
    return s ? Kf(e.nip44Decrypt(s.pubkey, s.content), s.pubkey, n) : null;
  } catch {
    return null;
  }
}
function rr(e) {
  if (typeof e != "string" || e.length > 200) return "";
  try {
    const t = new URL(e.trim()), n = t.hostname;
    return t.protocol !== "wss:" || t.username || t.password || !n.includes(".") || n.startsWith("[") || /^[0-9.]+$/u.test(n) || /\.(local|localhost|internal|lan|home)$/iu.test(n) ? "" : (t.hash = "", t.href.replace(/\/$/u, ""));
  } catch {
    return "";
  }
}
const Wf = 22242, Hp = { burst: 10, perMs: 6e4, hourly: 60 };
function Kp(e, t) {
  if (typeof e.relay != "string" || rr(e.relay) !== e.relay) return null;
  const n = e.challenge;
  return typeof n != "string" || n.length < 1 || n.length > 256 || !/^[\x21-\x7e]+$/u.test(n) ? null : { kind: Wf, created_at: Math.floor(t), tags: [["relay", e.relay], ["challenge", n]], content: "" };
}
function Wp(e, t) {
  if (!Array.isArray(e) || e.length > 8) return null;
  const n = [...new Set(e.map(rr).filter(Boolean))].slice(0, zn.relays);
  return n.length === 0 ? null : { kind: zf, created_at: Math.floor(t), tags: n.map((r) => ["relay", r]), content: "" };
}
const nt = {
  /** The most characters of the words. */
  text: 500,
  /** The most characters of a name: the world's, or the thing's. */
  name: 100,
  /** The most characters of an id, an address or a revision. */
  token: 300,
  marks: 12,
  /** The most points in one mark. */
  points: 384,
  /** No coordinate is further from zero than this, in millimetres. */
  mm: 1e9,
  /** The most characters of a comment written out. A full one is under it. */
  chars: 24e4,
  /** The most private messages one comment goes in. */
  parts: 4,
  /** The most characters of packed data in one of them. */
  partChars: 1880,
  /** How many days a relay is asked to keep one. */
  keptDays: 7
}, Gf = ["surface", "tip", "plane"], Vf = /^[0-9a-f]{24}$/, Yf = /^[a-z0-9][a-z0-9-]{0,39}$/, qf = /^[\x21-\x7e]+$/, Zf = 1e11, It = (e) => typeof e == "object" && e !== null && !Array.isArray(e), F = (e, t) => Object.hasOwn(e, t) ? e[t] : void 0, La = (e, t) => {
  if (e.length > t * 8) return null;
  const n = e.replace(/([\p{Extended_Pictographic}\p{Emoji_Modifier}0-9#*]\uFE0F?(?:\u200D(?=\p{Extended_Pictographic}))?)|[\p{Default_Ignorable_Code_Point}\p{Surrogate}]/gu, (s, o) => o ?? ""), r = en(n);
  return [...r].length <= t ? r : null;
}, Hr = (e) => typeof e == "string" && La(e, nt.name)?.replace(/\n+/g, " ") || null, Jf = (e) => typeof e == "string" && e.length <= nt.token && qf.test(e) ? e : null, Ma = (e) => {
  if (typeof e != "string" || e.length > 260 || !e.startsWith("https://")) return null;
  try {
    return new URL(e).origin === e ? e : null;
  } catch {
    return null;
  }
}, Ts = (e) => {
  if (!Array.isArray(e) || e.length !== 3) return null;
  const t = [e[0], e[1], e[2]];
  return t.every((n) => Number.isInteger(n) && Math.abs(n) <= nt.mm) ? [t[0] + 0, t[1] + 0, t[2] + 0] : null;
}, Ro = (e, t, n) => {
  if (!Array.isArray(e) || e.length !== t) return null;
  const r = [];
  for (let s = 0; s < t; s++) {
    const o = e[s];
    if (typeof o != "number" || !Number.isFinite(o) || Math.abs(o) > n) return null;
    r.push(o + 0);
  }
  return r;
}, Kr = (e, t) => {
  const n = {};
  for (const r of t) {
    const s = F(e, r);
    if (s === void 0) continue;
    const o = Jf(s);
    if (!o) return null;
    n[r] = o;
  }
  return n;
}, Xf = (e) => {
  if (!It(e)) return null;
  const t = F(e, "mode"), n = F(e, "pointsMm");
  if (!Gf.includes(t) || !Array.isArray(n) || n.length < 1 || n.length > nt.points) return null;
  const r = [];
  for (let s = 0; s < n.length; s++) {
    const o = Ts(n[s]);
    if (!o) return null;
    r.push(o);
  }
  return { mode: t, pointsMm: r };
}, Qf = (e) => {
  if (!It(e)) return null;
  const t = Ts(F(e, "positionMm")), n = Ro(F(e, "xyzw"), 4, 1.001), r = Ro(F(e, "projection"), 16, 1e9), s = F(e, "scale"), o = F(e, "xr");
  return !t || !n || !r || typeof o != "boolean" || typeof s != "number" || !(s >= 1e-6 && s <= 1e6) || Math.abs(Math.sqrt(n.reduce((i, a) => i + a * a, 0)) - 1) > 1e-4 ? null : { positionMm: t, xyzw: n, projection: r, scale: s, xr: o };
};
function ed(e) {
  if (!It(e)) return null;
  const t = Ma(F(e, "site")), n = Hr(F(e, "name")), r = Kr(e, ["id", "address"]);
  return t && n && r ? { site: t, name: n, ...r } : null;
}
function td(e) {
  try {
    if (typeof e == "string") {
      if (e.length > nt.chars) return null;
      e = JSON.parse(e);
    }
    if (!It(e) || F(e, "type") !== "spatial-comment" || F(e, "version") !== 1) return null;
    const t = F(e, "id"), n = F(e, "created"), r = Ma(F(e, "site")), s = F(e, "frame"), o = F(e, "color"), i = F(e, "weight"), a = F(e, "text");
    if (typeof t != "string" || !Vf.test(t) || !r || typeof n != "number" || !Number.isInteger(n) || n <= 0 || n > Zf || typeof s != "string" || !Yf.test(s) || typeof o != "string" || !/^#[0-9a-f]{6}$/i.test(o) || i !== 1 && i !== 2) return null;
    const l = F(e, "world");
    if (!It(l)) return null;
    const c = Hr(F(l, "name")), u = Kr(l, ["id", "address", "revision"]);
    if (!c || !u) return null;
    const h = Qf(F(e, "view")), d = F(e, "marks");
    if (!h || !Array.isArray(d) || d.length < 1 || d.length > nt.marks) return null;
    const p = [];
    for (let y = 0; y < d.length; y++) {
      const f = Xf(d[y]);
      if (!f) return null;
      p.push(f);
    }
    const m = Ts(F(e, "anchorMm"));
    if (!m || !m.every((y, f) => y === p[0].pointsMm[0][f])) return null;
    const b = typeof a == "string" ? La(a, nt.text) : null;
    if (b === null || !b && !p.some((y) => y.pointsMm.length > 1)) return null;
    const k = F(e, "object");
    let g;
    if (k !== void 0) {
      if (!It(k)) return null;
      const y = Hr(F(k, "name")), f = Kr(k, ["id"]);
      if (!y || !f) return null;
      g = { name: y, ...f };
    }
    return {
      type: "spatial-comment",
      version: 1,
      id: t,
      created: n,
      site: r,
      world: { name: c, ...u },
      frame: s,
      anchorMm: m,
      view: h,
      marks: p,
      color: o.toLowerCase(),
      weight: i,
      text: b,
      ...g ? { object: g } : {}
    };
  } catch {
    return null;
  }
}
const Wr = 24140, Ra = 13, Ca = 1059, Gr = "bitblocks.agents", Gp = 30078, Vp = "bitportal/agents-computers", nd = ["https://forge.bitblocks.network"], rd = (e) => nd.includes(e), sd = ["https://forge.bitblocks.network"], Yp = (e) => sd.includes(e), od = ["https://forge.bitblocks.network"], qp = (e) => od.includes(e), Co = "It sees the names of your computers and sessions, but not your chats. An agent can act on what you send, and can build in your world when you let it.", Zp = {
  line: "Send your comments to your agents",
  small: `${Co} It can also start a new chat with an agent, which uses your allowance.`,
  /** For a yes given to the line as it was first: that one, and what it doesn't cover. */
  first: Co,
  notYet: "Not allowed yet: starting a new chat with an agent, which uses your allowance.",
  /** Which line this is. A yes is kept with the number of the one the person read, and goes on for what that one named: starting a new chat needs this one. */
  version: 2
}, Oe = {
  computers: 12,
  relays: 8,
  sessions: 60,
  /** Bytes, as they go: the comment, all of the content with it, and the finished envelope. */
  commentBytes: 22e3,
  contentBytes: 24e3,
  wrapBytes: 64e3,
  /** A comment waits this long for a computer that is off. Anything else is good for minutes only. */
  commentSec: 7 * 86400,
  /** One that starts a new chat doesn't: nothing begins long after the press. */
  startSec: 600,
  askSec: 300,
  /** An envelope is dated back by up to this much, so that its date says nothing. */
  backdateSec: 2 * 86400,
  /** An answer is not read past this many characters. */
  answerChars: 12e4,
  asked: 20
}, vn = { chars: 1e3, relays: 3, worldChars: 80, aheadSec: 3660, answeredSec: 60 }, Jp = { burst: 6, perMs: 6e4, hourly: 60 }, Xp = { burst: 2, perMs: 6e4, hourly: 10 }, Qp = { burst: 20, perMs: 6e4, hourly: 240 }, Fn = /^[0-9a-f]{64}$/u, Da = /^[0-9a-f]{32}$/u, Ls = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/u, Ms = /^[0-9a-f]{24}$/u, id = /^[0-9a-f]{32}$/u, Rs = (e) => new TextEncoder().encode(e).length, ke = (e) => typeof e == "object" && e !== null && !Array.isArray(e), rt = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
function Vr(e, t) {
  if (typeof e != "string") return "";
  const n = [...e.slice(0, 4e3).replace(/[\p{Cc}\p{Cf}\p{Cs}\u2028\u2029]/gu, " ").replace(/\s+/gu, " ").trim()];
  return n.length > t ? `${n.slice(0, t - 1).join("").trimEnd()}…` : n.join("");
}
function ey(e, t = rr) {
  if (!ke(e) || e.v !== 1 || !Array.isArray(e.computers)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const s of Array.isArray(e.forgotten) ? e.forgotten.slice(0, 100) : []) ke(s) && typeof s.pubkey == "string" && n.set(s.pubkey, Math.max(rt(s.at), n.get(s.pubkey) ?? 0));
  const r = [];
  for (const s of e.computers) {
    if (r.length >= Oe.computers) break;
    if (!ke(s) || typeof s.pubkey != "string" || !Fn.test(s.pubkey) || r.some((i) => i.pubkey === s.pubkey) || (n.get(s.pubkey) ?? 0) > Math.max(rt(s.addedAt), rt(s.changedAt))) continue;
    const o = [...new Set((Array.isArray(s.relays) ? s.relays : []).slice(0, 32).map(t).filter(Boolean))].slice(0, Oe.relays);
    o.length && r.push({ pubkey: s.pubkey, name: Vr(s.name, 40), relays: o });
  }
  return r;
}
function ty(e) {
  if (!ke(e) || !Array.isArray(e.sessions) || e.history === !0) return null;
  const t = [];
  for (const n of e.sessions.slice(0, Oe.sessions)) {
    if (!ke(n) || typeof n.id != "string" || !Ls.test(n.id) || n.kind !== "claude" && n.kind !== "codex" || t.some((o) => o.id === n.id) || n.unavailable === !0 || !Array.isArray(n.can) || !n.can.includes("send")) continue;
    const r = n.state === "working" ? "working" : n.state === "asks" ? "waiting" : n.state === "idle" || n.state === "stopped" ? "idle" : null;
    if (!r || r === "waiting" && n.kind === "codex") continue;
    const s = ed(n.buildsIn);
    t.push({ id: n.id, name: Vr(n.title, 40), kind: n.kind, state: r, lastUsed: rt(n.sent) || rt(n.updated), ...n.builds === "yes" || n.builds === "no" ? { builds: n.builds } : {}, ...s ? { buildsIn: s } : {} });
  }
  return { name: Vr(e.host, 40), at: rt(e.at), starts: Array.isArray(e.starts) && e.starts.includes("claude") ? ["claude"] : [], sessions: t };
}
const ad = ["waiting", "given", "unsure", "gone", "late", "limited", "field"], cd = ["building", "many", "seat"], ny = ["unreached", "old", "gone", "late", "limited", "field"], Do = (e, t) => Object.keys(e).every((n) => t.includes(n));
function ry(e, t) {
  if (!ke(e) || !Do(e, ["v", "page", "relays", "seat", "place", "world", "until", "of"]) || e.v !== 1) return null;
  const { page: n, relays: r, seat: s, place: o, world: i, until: a, of: l } = e;
  if (typeof n != "string" || !Fn.test(n) || typeof s != "string" || !Da.test(s) || !Array.isArray(r) || r.length < 1 || r.length > vn.relays || !r.every((u) => typeof u == "string" && u.startsWith("wss://") && !!rr(u)) || !ke(o) || !Do(o, ["x", "z"]) || !Number.isFinite(o.x) || !Number.isFinite(o.z) || typeof i != "string" || i.length > vn.worldChars || /[\p{Cc}\u2028\u2029]/u.test(i) || typeof a != "number" || !Number.isSafeInteger(a) || a <= t || a > t + vn.aheadSec || l !== void 0 && (typeof l != "string" || !Ms.test(l))) return null;
  const c = { v: 1, page: n, relays: [...r], seat: s, place: { x: o.x, z: o.z }, world: i, until: a, ...l !== void 0 ? { of: l } : {} };
  return JSON.stringify(c).length <= vn.chars ? c : null;
}
function sy(e) {
  if (!ke(e)) return null;
  if (e.ok === !1 && typeof e.why == "string" && e.why.startsWith("unknown verb")) return { old: !0 };
  if (typeof e.comment != "string" || !Ms.test(e.comment)) return null;
  const t = ad.find((r) => r === e.step), n = t === "limited" ? cd.find((r) => r === e.why) : void 0;
  return t ? { comment: e.comment, step: t, ...n ? { why: n } : {}, ...e.again === !0 ? { again: !0 } : {}, ...typeof e.build == "boolean" ? { build: e.build } : {}, ...typeof e.session == "string" && Ls.test(e.session) ? { session: e.session } : {} } : null;
}
function Ua(e) {
  if (!Fn.test(e.from) || !Fn.test(e.to) || e.from === e.to || !Da.test(e.nonce)) return null;
  const t = [["p", e.to], ["v", "1"], ["verb", e.verb], ["nonce", e.nonce], ...e.tags ?? []], n = { kind: Wr, pubkey: e.from, created_at: Math.floor(e.nowSeconds), tags: t, content: e.content };
  return { ...n, id: Rt(n) };
}
const oy = (e) => Ua({ ...e, verb: "list", content: "{}" });
function iy(e, t) {
  const n = td(t);
  return n && n.site === e && Rs(JSON.stringify(n)) <= Oe.commentBytes ? n : null;
}
const ld = (e) => typeof e == "number" && Number.isInteger(e) && e > 0 && e <= 12 * 384 ? e : null;
function ay(e) {
  if (typeof e.session == "string" && !Ls.test(e.session) || e.comment.site !== e.site) return null;
  const t = e.points === void 0 ? null : ld(e.points);
  if (e.points !== void 0 && t === null) return null;
  const n = JSON.stringify({ ...typeof e.session == "string" ? { session: e.session } : { session: "new", kind: e.session.start }, comment: e.comment, ...t !== null ? { points: t } : {}, ...e.build ? { build: e.build } : {} });
  return Rs(n) > Oe.contentBytes ? null : Ua({ from: e.from, to: e.to, verb: "comment", content: n, nonce: e.nonce, tags: [["site", e.site], ["by", "bitlogin"]], nowSeconds: e.nowSeconds });
}
function cy(e, t, n, r) {
  const s = n.tags[0][1], o = Math.floor(r.nowSeconds), i = e.signEvent({ kind: Ra, created_at: o, tags: [], content: e.nip44Encrypt(s, JSON.stringify(n)) }), a = t.signEvent({
    kind: Ca,
    created_at: o - Math.min(Math.max(0, Math.floor(r.back)), Oe.backdateSec),
    tags: [["p", s], ["expiration", String(Math.floor(r.untilSeconds))], ["L", Gr], ["l", r.words ? "message" : "status", Gr]],
    content: t.nip44Encrypt(s, JSON.stringify(i))
  });
  return Rs(JSON.stringify(a)) <= Oe.wrapBytes ? a : null;
}
const ud = (e, t) => e.kind === Ca && e.content.length <= Oe.answerChars && e.tags.some((n) => n[0] === "p" && n[1] === t) && e.tags.some((n) => n[0] === "L" && n[1] === Gr);
function ly(e, t, n) {
  const r = e.getPublicKey();
  if (!J(n) || !ud(n, r)) return null;
  try {
    const s = JSON.parse(e.nip44Decrypt(n.pubkey, n.content));
    if (!J(s) || s.kind !== Ra || s.tags.length !== 0 || !t.includes(s.pubkey)) return null;
    const o = JSON.parse(e.nip44Decrypt(s.pubkey, s.content));
    if (!ke(o) || o.kind !== Wr || o.pubkey !== s.pubkey || typeof o.content != "string" || !rt(o.created_at) || !Array.isArray(o.tags) || !o.tags.every((h) => Array.isArray(h) && h.every((d) => typeof d == "string"))) return null;
    const i = o.tags, a = (h) => i.find((d) => d[0] === h)?.[1] ?? "", l = Rt({ kind: Wr, pubkey: s.pubkey, created_at: o.created_at, tags: i, content: o.content }), c = a("verb");
    if (l !== o.id || !i.some((h) => h[0] === "p" && h[1] === r) || c !== "state" && c !== "result") return null;
    const u = JSON.parse(o.content);
    return ke(u) ? { id: l, from: s.pubkey, verb: c, content: u, answers: a("e"), at: o.created_at } : null;
  } catch {
    return null;
  }
}
const fd = (e) => `new:${e}`, dd = "A computer";
function uy(e, t, n, r, s = "", o = "") {
  const i = e.map((a) => {
    const l = t.get(a.pubkey), c = (l?.sessions ?? []).map(({ id: h, builds: d, buildsIn: p, ...m }) => ({ id: n(a.pubkey, h), ...m, ...s && d ? { builds: d } : {}, ...s && p?.site === s ? { buildsIn: p } : {} })).sort((h, d) => d.lastUsed - h.lastUsed), u = o ? (l?.starts ?? []).map((h) => ({ id: n(a.pubkey, fd(h)), kind: h, ...o === "ask" ? { ask: !0 } : {} })) : [];
    return { name: (a.name === dd ? "" : a.name) || l?.name || a.name || "Computer", heard: Math.min(l?.at ?? 0, Math.floor(r)), ...u.length ? { starts: u } : {}, sessions: c };
  });
  return { asOf: Math.floor(r), count: i.reduce((a, l) => a + l.sessions.length, 0), computers: i };
}
const hd = ["https://forge.bitblocks.network"], ja = (e) => typeof e == "string" && hd.includes(e), fy = {
  line: "Save your worlds in your files, in a folder of their own",
  small: "For this it sees only the files it made. It can save by itself while its page is open. It can't make them public or pay for storage."
}, dy = "Your files are kept on BitRelay. You can choose another place under Files.", hy = "Your list of servers couldn't be read. Try again, or choose a place yourself under Files.", pd = "own-files", yd = 2e4, gd = 3e3, md = 50 * 1024 * 1024;
function wd(e, t) {
  const n = typeof e.file == "string" && vt.test(e.file) ? e.file : "";
  if (e.t === "own-list") return e.key === void 0 ? { t: "own-list", id: t } : typeof e.key == "string" && In.test(e.key) ? { t: "own-list", id: t, key: e.key } : null;
  if (e.t === "own-get" && n) return { t: "own-get", id: t, file: n };
  if (e.t === "own-remove" && n) return { t: "own-remove", id: t, file: n };
  if (e.t === "own-name" && n && typeof e.name == "string" && e.name.length <= 1e3) return { t: "own-name", id: t, file: n, name: e.name };
  if (e.t !== "own-put") return null;
  const r = e.bytes instanceof Uint8Array ? e.bytes : e.bytes instanceof ArrayBuffer ? new Uint8Array(e.bytes) : null, s = (a) => a === void 0 ? [] : Array.isArray(a) && a.length <= 100 && a.every((l) => typeof l == "string" && vt.test(l)) ? a : null, o = s(e.uses), i = s(typeof e.open == "string" ? [e.open] : e.open);
  return typeof e.key != "string" || !In.test(e.key) || typeof e.name != "string" || !r?.length || r.length > md || !o || !i || e.base !== void 0 && !(typeof e.base == "string" && vt.test(e.base)) || e.checkpoint !== void 0 && typeof e.checkpoint != "string" ? null : { t: "own-put", id: t, ask: { key: e.key, name: e.name, bytes: r, type: typeof e.type == "string" ? e.type : "", uses: o, open: i, ...e.base ? { base: e.base } : {}, ...e.checkpoint ? { checkpoint: e.checkpoint } : {} } };
}
function py(e) {
  let t = null, n = null;
  const r = () => t !== null && t.on && t.of === e.who(), s = (i) => {
    const a = e.who(), l = e.worker();
    if (!a || !l) return Promise.resolve(!1);
    if (n && !i) return n;
    const c = r(), u = l.ownAllowed(i).catch(() => null).then((h) => e.who() !== a ? !1 : (t = { of: a, on: h ?? c, readAt: Date.now() }, t.on !== c && e.tell(), t.on));
    return n = u, u.finally(() => n === u && (n = null)), u;
  }, o = (i, a) => {
    const { refused: l, said: c, ...u } = a;
    l === "not-allowed" && t?.on && (t = { ...t, on: !1, readAt: Date.now() }, e.tell()), e.say({ t: "refused", id: i, ...l ? { why: l } : {}, ...u });
  };
  return {
    on: r,
    /** The site was told, or asks, how things stand: the yes may have been given on the phone, or taken back. */
    look() {
      e.who() && !n && (t?.of !== e.who() || Date.now() - t.readAt > gd) && s(!1);
    },
    /** Taken back on BitLogin's page in this browser: shut now, then read from the relays. */
    shut() {
      t && (t = { ...t, on: !1, readAt: Date.now() }), e.tell(), s(!0);
    },
    /** Whether a file request may go out now: a person here, whose yes stands. */
    open: async () => e.who() ? r() || await s(!1) : !1,
    /** After BitLogin's page answered: read from the relays, never taken from the page's word. */
    again: () => s(!0),
    async asked(i) {
      const { id: a } = i, l = e.worker(), c = e.who();
      if (!c || !l) return o(a, { refused: "not-allowed" });
      const u = (d) => e.who() === c ? e.say(d) : e.say({ t: "refused", id: a, why: "signed-out" });
      let h;
      try {
        if (i.t === "own-put") {
          let p = "sending";
          const m = () => void (e.who() === c && e.say({ t: "own-saving", id: a, step: p }));
          m(), h = setInterval(m, yd);
          const b = await l.ownPut(i.ask, (k) => {
            k !== p && (p = k, m());
          });
          return "refused" in b ? o(a, b) : u({ t: "own-saved", id: a, ...b });
        }
        if (i.t === "own-list" && i.key === void 0) {
          const p = await l.ownWorlds();
          return "refused" in p ? o(a, p) : u({ t: "own-worlds", id: a, worlds: p.worlds });
        }
        if (i.t === "own-list") {
          const p = await l.ownVersions(i.key);
          return "refused" in p ? o(a, p) : u({ t: "own-versions", id: a, key: i.key, ...p });
        }
        if (i.t === "own-get") {
          const p = await l.ownGet(i.file);
          return "refused" in p ? o(a, p) : u({ t: "file", id: a, ...p });
        }
        const d = await (i.t === "own-name" ? l.ownName(i.file, i.name) : l.ownRemove(i.file));
        return "refused" in d ? o(a, d) : u({ t: "own-done", id: a, file: i.file });
      } catch {
        e.say({ t: "refused", id: a, why: e.who() !== c ? "signed-out" : i.t === "own-put" || i.t === "own-name" || i.t === "own-remove" ? "unclear" : "unread" });
      } finally {
        clearInterval(h);
      }
    }
  };
}
const za = 37308, Pa = "bag", Yr = 37303, bd = "A bag: the items this person has", ze = {
  /** No more than this many items are in a bag (NSWP reads 200). A full bag is refused: nothing is dropped to make room. */
  items: 200,
  /** A world's own file is not read past this many offered items. */
  offered: 60,
  /** No more than this many relay hints are taken for one offered item (an `naddr`'s), each this long at most. */
  hints: 3,
  hintChars: 200,
  /** A bag is not read past this many tags, or tags this wide. */
  tags: 2e3,
  tagItems: 16,
  tagChars: 1e3
}, yy = { burst: 3, perMs: 6e4, hourly: 20 }, Uo = 20, gy = { burst: 6, perMs: 6e4, hourly: 60 }, Ad = ["nswp:world", "bitlogin:site"], vd = /^[0-9a-f]{64}$/u, kd = /^[a-z0-9][a-z0-9-]{0,63}$/u;
function Pe(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const [t, n, ...r] = e.split(":"), s = r.join(":");
  return t === String(Yr) && vd.test(n ?? "") && kd.test(s) ? `${Yr}:${n}:${s}` : "";
}
function Ed(e) {
  if (!e || !Array.isArray(e.tags)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e.tags) {
    if (!Array.isArray(n) || n[0] !== "a") continue;
    const r = Pe(n[1]);
    r && t.size < ze.items && t.add(r);
  }
  return [...t];
}
function Sd(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== za || n.pubkey !== t || !Array.isArray(n.tags) || n.tags.length > ze.tags) return null;
  for (const s of n.tags)
    if (!Array.isArray(s) || s.length > ze.tagItems || !s.every((o) => typeof o == "string" && o.length <= ze.tagChars)) return null;
  const r = n.tags.filter((s) => s[0] === "d");
  return r.length !== 1 || r[0][1] !== Pa ? null : J(e) ? e : null;
}
function my(e, t) {
  let n = null;
  for (const r of e) {
    const s = Sd(r, t);
    s && (!n || s.created_at > n.created_at || s.created_at === n.created_at && s.id < n.id) && (n = s);
  }
  return n;
}
function wy(e, t) {
  const n = e.filter((o) => o.responded);
  if (n.length < Math.min(2, e.length) || n.length === 0) return !1;
  const r = new Set(t);
  return e.filter((o) => r.has(o.relayUrl)).length === 0 || n.some((o) => r.has(o.relayUrl));
}
function by(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e.items_offered : null;
  if (!Array.isArray(t)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const r of t.slice(0, ze.offered)) {
    const s = ou(r), o = Pe(s ? `${s.kind}:${s.pubkey}:${s.identifier}` : r);
    !o || n.has(o) || n.set(o, { item: o, relays: (s?.relays ?? []).filter((i) => i.length <= ze.hintChars).slice(0, ze.hints) });
  }
  return [...n.values()];
}
function xd(e, t) {
  const n = Pe(t);
  if (!n || !J(e)) return null;
  const [, r, s] = n.split(":");
  if (e.kind !== Yr || e.pubkey !== r) return null;
  const o = e.tags.filter((i) => i[0] === "d");
  return o.length === 1 && o[0][1] === s ? e : null;
}
function Ay(e, t) {
  let n = null;
  for (const r of e) {
    const s = xd(r, t);
    s && (!n || s.created_at > n.created_at) && (n = s);
  }
  return n;
}
function vy(e) {
  return e.tags.some((t) => t[0] === "guests" && t[1] === "no");
}
function ky(e, t, n) {
  const r = Pe(t);
  if (!r) return null;
  const s = e ? e.tags.filter((o) => !Ad.includes(o[0] ?? "") && o[0] !== "d" && o[0] !== "alt").map((o) => [...o]) : [];
  return s.some((o) => o[0] === "a" && Pe(o[1]) === r) ? { had: !0 } : Ed({ tags: s }).length >= ze.items ? { full: !0 } : {
    next: {
      kind: za,
      created_at: Math.max(Math.floor(n), e ? e.created_at + 1 : 0),
      tags: [["d", Pa], ...s, ["a", r], ["alt", bd]],
      content: ""
    }
  };
}
function Ey(e, t) {
  const n = (Array.isArray(e) ? e : []).filter((r) => typeof r == "number" && Number.isFinite(r) && r > t - 864e5 && r <= t).slice(-Uo);
  return { times: n, ok: n.length < Uo };
}
const Hn = (e) => typeof e == "string" && e.includes("*") ? Fe(e) : z(e), Cs = 30078, Fa = "bitlogin:taken-back:v1", Id = 10002, ae = {
  /** No more sites than this are listed. */
  sites: 200,
  /**
   * A headset's entry older than the longest its own grant can live (Way 2: thirty days) ends nothing left, and may be
   * dropped. In seconds. A site's entry is never dropped by age: a remembered site has no end (2026-12-04), so its
   * entry stays until "everything before" covers it or the list is full.
   */
  entrySec: 744 * 3600,
  /**
   * A grant is checked when its last check is older than this, in seconds: so on every page load, and hourly while
   * one stays open (2026-12-04, the owner: the take-back check on every load, not once a day). It is also how long one
   * round of asking the relays is shared (takeBackRoundKey). Ten seconds covers frames that load together, such as
   * the worlds under one shell, and no more: a load past it asks afresh, so someone who takes a site back and
   * reloads it sees it stop (2026-12-04, the orchestrator: a minute was too long).
   */
  checkEverySec: 10,
  /** A grant that has gone this long without a check that succeeded is locked until one does. In seconds. */
  staleSec: 72 * 3600,
  /** How many of the user's own write relays are carried to a signer. */
  relays: 4,
  /** How far ahead of this clock a record may be dated and still be believed. In seconds. */
  skewSec: 600
}, Sy = { allBefore: 0, sites: [] }, Ha = /^[0-9a-f]{32}$/u, je = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
function _d(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.v !== 1 || !Array.isArray(t.sites)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const o of t.sites.slice(0, ae.sites * 2)) {
    if (!o || typeof o != "object") continue;
    const i = o, a = Hn(i.site), l = je(i.before);
    !a || a !== i.site || !l || n.set(a, Math.max(n.get(a) ?? 0, l));
  }
  const r = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.devices) ? t.devices.slice(0, ae.sites * 2) : []) {
    const i = o ?? {}, a = je(i.before);
    typeof i.device != "string" || !Ha.test(i.device) || !a || r.set(i.device, Math.max(r.get(i.device) ?? 0, a));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of Array.isArray(t.vr) ? t.vr.slice(0, ae.sites * 2) : []) {
    const i = o ?? {}, a = Hn(i.site), l = je(i.before);
    !a || a !== i.site || !l || s.set(a, Math.max(s.get(a) ?? 0, l));
  }
  return { allBefore: je(t.all_before), sites: [...n].map(([o, i]) => ({ site: o, before: i })), ...r.size ? { devices: [...r].map(([o, i]) => ({ device: o, before: i })) } : {}, ...s.size ? { vr: [...s].map(([o, i]) => ({ site: o, before: i })) } : {} };
}
const xy = (e) => JSON.stringify({ v: 1, all_before: e.allBefore, sites: e.sites, ...e.devices?.length ? { devices: e.devices } : {}, ...e.vr?.length ? { vr: e.vr } : {} });
function kn(e, t, n) {
  const r = Math.max(e.allBefore, t.allBefore), s = (m, b) => {
    const k = /* @__PURE__ */ new Map();
    for (const g of b) k.set(g[m], Math.max(k.get(g[m]) ?? 0, g.before));
    return [...k].map(([g, y]) => ({ [m]: g, before: y })).sort((g, y) => y.before - g.before);
  }, o = s("site", [...e.sites, ...t.sites]).filter((m) => m.before > r), i = s("device", [...e.devices ?? [], ...t.devices ?? []]).filter((m) => m.before > r && m.before + ae.entrySec > n), a = s("site", [...e.vr ?? [], ...t.vr ?? []]).filter((m) => m.before > r), l = ae.sites, c = [...o.slice(l), ...i.slice(l), ...a.slice(l)].map((m) => m.before), u = Math.max(r, ...c), h = o.slice(0, l).filter((m) => m.before > u), d = i.slice(0, l).filter((m) => m.before > u), p = a.slice(0, l).filter((m) => m.before > u);
  return { allBefore: u, sites: h, ...d.length ? { devices: d } : {}, ...p.length ? { vr: p } : {} };
}
function Iy(e, t, n) {
  const r = Math.floor(n);
  if ("site" in t && t.vr === !0) {
    const o = Hn(t.site);
    return o ? kn(e, { allBefore: 0, sites: [], vr: [{ site: o, before: r }] }, r) : e;
  }
  if ("all" in t) return kn(e, { allBefore: r, sites: [] }, r);
  if ("device" in t) return Ha.test(t.device) ? kn(e, { allBefore: 0, sites: [], devices: [{ device: t.device, before: r }] }, r) : e;
  const s = Hn(t.site);
  return s ? kn(e, { allBefore: 0, sites: [{ site: s, before: r }] }, r) : e;
}
function _y(e, t, n) {
  const r = Fe(t);
  return (e.vr ?? []).some((s) => s.before >= n && (s.site === t || (r ? tn(s.site, r) : !!Fe(s.site) && tn(t, s.site))));
}
function qr(e, t, n, r) {
  if (e.allBefore >= n || r && (e.devices ?? []).some((o) => o.device === r && o.before >= n)) return !0;
  const s = Fe(t);
  return e.sites.some(
    (o) => o.before >= n && (o.site === t || (s ? tn(o.site, s) : !!Fe(o.site) && tn(t, o.site)))
  );
}
function Ny(e, t, n) {
  let r = null;
  for (const s of e)
    !J(s) || s.kind !== Cs || s.pubkey !== t || s.tags.some((o) => o[0] === "d" && o[1] === Fa) && (s.created_at > n + ae.skewSec || (!r || s.created_at > r.created_at) && (r = s));
  return r;
}
function Ds(e) {
  const t = e.toLowerCase().replace(/\.$/u, "");
  if (!t.includes(".") || t.startsWith("[") || t.includes(":") || /^[0-9.]+$/u.test(t) || /^0x/u.test(t)) return !1;
  const n = t.split(".");
  return !n.every((r) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/u.test(r)) || /^[0-9]+$/u.test(n[n.length - 1]) ? !1 : !["localhost", "local", "internal", "lan", "home", "intranet", "private", "corp", "test", "invalid", "onion"].includes(n[n.length - 1]);
}
function Nd(e, t = ae.relays) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const r of e) {
    if (typeof r != "string" || r.length > 200 || !su(r)) continue;
    let s;
    try {
      s = new URL(r);
    } catch {
      continue;
    }
    if (s.protocol !== "wss:" || s.search || !Ds(s.hostname)) continue;
    const o = `${s.protocol}//${s.host}${s.pathname === "/" ? "" : s.pathname}`;
    if (n.includes(o) || n.push(o), n.length >= t) break;
  }
  return n;
}
function $y(e, t, n = ae.relays) {
  let r = null;
  for (const s of e)
    !J(s) || s.kind !== Id || s.pubkey !== t || (!r || s.created_at > r.created_at) && (r = s);
  return r ? Nd(
    r.tags.filter((s) => s[0] === "r" && (s[2] === void 0 || s[2] === "write")).map((s) => s[1]),
    n
  ) : [];
}
function Ka(e) {
  return e.answered < Math.min(2, e.asked) || e.answered === 0 ? !1 : e.newestAt === null ? e.seenAt === 0 : e.readable && e.newestAt >= e.seenAt;
}
function Oy(e, t) {
  return Ka({ asked: t.asked, answered: t.answered, seenAt: t.seen ? 1 : 0, newestAt: t.newestAt, readable: t.record !== null }) ? [t.record, t.seen, t.here].every((n) => !n || !qr(n, e.site, e.at) && !(e.family && qr(n, e.family, e.at))) : !1;
}
const By = (e) => `bitlogin:take-back-round:v1:${e}`;
function Ty(e, t) {
  if (typeof e != "string" || e.length > 2e5) return null;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return null;
  }
  return !n || typeof n.at != "number" || !Number.isFinite(n.at) || n.at > t + 5 || t - n.at >= ae.checkEverySec ? null : n.pending === !0 ? { at: n.at, pending: !0, asked: 0, answered: 0, records: [], lists: [] } : typeof n.asked != "number" || typeof n.answered != "number" || !Array.isArray(n.records) || !Array.isArray(n.lists) ? null : { at: n.at, asked: n.asked, answered: n.answered, records: n.records.slice(0, 24), lists: n.lists.slice(0, 24) };
}
function $d(e, t, n) {
  const r = Math.max(n, 0);
  return r && e - r < ae.checkEverySec ? "fresh" : e - Math.max(r, t) >= ae.staleSec ? "overdue" : "due";
}
function Ly(e, t) {
  return { kinds: [Cs], authors: [e], "#d": [Fa], since: Math.floor(t) };
}
const My = (e) => `bitlogin:widget-take-back:v1:${e}`, Ry = 1;
function Cy(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!t || typeof t != "object") return null;
  const n = t, r = je(n.at);
  return r ? { at: r, checkedAt: je(n.checkedAt), seenAt: je(n.seenAt) } : null;
}
const Dy = (e) => JSON.stringify(e), Uy = (e) => `bitlogin:take-back-seen:v1:${e}`;
function jy(e) {
  if (typeof e != "string") return null;
  try {
    return _d(JSON.parse(e));
  } catch {
    return null;
  }
}
function zy(e, t) {
  return t.checkedAt > e + ae.skewSec || t.at > e + ae.skewSec ? "due" : $d(e, t.at, t.checkedAt);
}
function Py(e) {
  return e.known && qr(e.known, e.site, e.check.at) ? { state: "ended" } : Ka({ asked: e.round.asked, answered: e.round.answered, seenAt: e.check.seenAt, newestAt: e.newestAt, readable: e.readable }) ? { state: "ok", check: { ...e.check, checkedAt: e.round.at, seenAt: Math.max(e.check.seenAt, e.readable && e.newestAt !== null ? e.newestAt : 0) } } : e.due === "overdue" ? { state: "stale" } : { state: "ok" };
}
function Fy(e) {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t) return { refused: "Type the address of the app, as your browser shows it." };
  if (t.length > 300 || /\s/u.test(t)) return { refused: "That isn't an address. Type it as your browser shows it, such as app.example.com." };
  const n = /^[a-z][a-z0-9+.-]*:\/\//iu.test(t);
  if (n && !/^https?:\/\//iu.test(t)) return { refused: "Only a web address can be taken back: one that starts https:// or http://." };
  const r = /^(localhost|127\.\d{1,3}\.\d{1,3}\.\d{1,3}|\[::1\])(:\d+)?(\/|$)/iu.test(t), s = n ? t : `${r ? "http" : "https"}://${t}`;
  if (/^https:\/\/\*\./iu.test(s)) {
    const a = Fe(s.toLowerCase().replace(/\/+$/u, ""));
    return a ? { site: a } : { refused: "That isn't an address BitLogin can take back. A whole domain is written *.example.com." };
  }
  const o = z(s);
  if (!o) return { refused: "That isn't an address. Type it as your browser shows it, such as app.example.com." };
  const i = new URL(o).hostname;
  return !i.includes(".") && i !== "localhost" && !i.startsWith("[") ? { refused: "That isn't a full address. Type it as your browser shows it, such as app.example.com." } : { site: o };
}
const Hy = "bitlogin:signed-in-at:v1", Wa = 200, Ky = { apps: [] };
function Wy(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.v !== 1 || !Array.isArray(t.apps)) return null;
  const n = /* @__PURE__ */ new Map();
  for (const r of t.apps.slice(0, Wa * 2)) {
    const s = r ?? {}, o = z(s.site), i = je(s.at);
    !o || o !== s.site || !i || n.set(o, Math.min(n.get(o) ?? i, i));
  }
  return { apps: [...n].map(([r, s]) => ({ site: r, at: s })) };
}
const Gy = (e) => JSON.stringify({ v: 1, apps: e.apps });
function Vy(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const { site: s, at: o } of [...e.apps, ...t.apps]) n.set(s, Math.min(n.get(s) ?? o, o));
  return { apps: [...n].map(([s, o]) => ({ site: s, at: o })).sort((s, o) => o.at - s.at || (s.site < o.site ? -1 : 1)).slice(0, Wa) };
}
const Yy = (e, t) => !!z(t) && !e.apps.some((n) => n.site === t);
function qy(e, t, n, r) {
  let s = null;
  for (const o of e)
    !J(o) || o.kind !== Cs || o.pubkey !== t || o.tags.some((i) => i[0] === "d" && i[1] === n) && (o.created_at > r + ae.skewSec || (!s || o.created_at > s.created_at) && (s = o));
  return s;
}
const Kn = "https://*.", Od = [
  "bitblocks.network",
  // BitPortal's worlds' new home (the owner, 2026-12-04/05): <world>.bitportal.network, run by the same owner.
  "bitportal.network"
];
function Fe(e) {
  if (typeof e != "string" || e.length > 260 || !e.startsWith(Kn)) return "";
  const t = e.slice(Kn.length);
  return t !== t.toLowerCase() || t.endsWith(".") || !Ds(t) ? "" : e;
}
const Us = (e) => Fe(e) ? e.slice(Kn.length) : "";
function tn(e, t) {
  const n = Us(t);
  if (!n || typeof e != "string") return !1;
  try {
    const r = new URL(e);
    return r.protocol !== "https:" || r.port || r.origin !== e || !Ds(r.hostname) ? !1 : r.hostname === n || r.hostname.endsWith(`.${n}`);
  } catch {
    return !1;
  }
}
const Zy = (e) => Od.includes(Us(e)), Bd = ["bitblocks.network", "bitportal.network"], Td = ["bitblocks.network"], Jy = (e) => Td.some((t) => tn(e, `${Kn}${t}`)), Xy = (e) => typeof e == "string" && Bd.includes(Us(e)), Ld = 37306, jo = 37300, Zr = {
  /** No more scores than this for one world in `perMs`, and in an hour. Counted apart from notes. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The most a score may be. */
  most: 9007199254740991,
  /** The longest a board's title may be, in characters. */
  title: 60
}, Md = /^[a-z0-9][a-z0-9-]{0,31}$/u, Rd = /^(\d+):([0-9a-f]{64}):(.*)$/su;
function bt(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const t = Rd.exec(e);
  return t && Number(t[1]) === jo && t[3] !== "" ? `${jo}:${t[2]}:${t[3]}` : "";
}
function Jr(e) {
  return typeof e == "string" && Md.test(e) ? e : "";
}
function Xr(e) {
  const t = typeof e == "string" && /^\d{1,16}$/u.test(e) ? Number(e) : e;
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= Zr.most ? t : null;
}
function Qr(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, Zr.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, Zr.title).join("").trim();
}
function Cd(e, t) {
  if (e !== "time") return String(t).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
  const n = Math.round(t / 100), r = Math.floor(n / 600), s = n % 600 / 10;
  return r ? `${r} min ${s.toFixed(1)} s` : `${s.toFixed(1)} s`;
}
function Qy(e) {
  const t = z(e.origin), n = bt(e.world), r = Jr(e.board), s = Xr(e.score);
  if (!t || !n || !r || s === null) return null;
  const o = Qr(e.title), i = e.format === "time" ? "time" : "number";
  return {
    kind: Ld,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["board", r, ...o ? [o] : []],
      ["score", String(s), ...i === "time" ? ["time"] : []],
      ["alt", `A score in a world: ${o ? `${o}: ` : ""}${Cd(i, s)}`],
      [Wn, t]
    ],
    content: ""
  };
}
const Dd = 37307, zo = {
  /** No more than this many for one world in `perMs`, and in an hour. Counted apart from notes and scores. */
  burst: 6,
  perMs: 6e4,
  hourly: 60,
  /** The longest a title may be, in characters. */
  title: 60
}, Ud = /^[a-z0-9][a-z0-9-]{0,31}$/u;
function es(e) {
  return typeof e == "string" && Ud.test(e) ? e : "";
}
function ts(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const n of e.slice(0, zo.title * 8).normalize("NFC")) {
    const r = n.codePointAt(0), s = r <= 31 || r >= 127 && r <= 159 || r >= 8203 && r <= 8207 || r >= 8232 && r <= 8239 || r >= 8288 && r <= 8303 || r === 65279;
    t += s ? " " : n;
  }
  return [...t.replace(/\s+/gu, " ").trim()].slice(0, zo.title).join("").trim();
}
function e0(e) {
  const t = z(e.origin), n = bt(e.world), r = es(e.id), s = ts(e.title);
  return !t || !n || !r || !s ? null : {
    kind: Dd,
    created_at: Math.floor(e.nowSeconds),
    tags: [
      ["d", `${n}/${r}`],
      ["a", n],
      ["achievement", r],
      ["title", s],
      ["alt", `An achievement in a world: ${s}`],
      [Wn, t]
    ],
    content: ""
  };
}
const Ga = "nswp-signer", Va = "nswp-handoff", sr = 1, Kt = {
  /** The longest a note's content may be, in characters. */
  contentChars: 8e3,
  tags: 60,
  tagItems: 8,
  tagChars: 400,
  /**
   * A remembered site has no end (2026-12-04, the owner, from NSWP's list of what BitLogin narrowed for privacy): it
   * stays allowed until the user takes it back on Sites you allowed, or signs out of it there. Held as a date far
   * ahead (9999-12-31, in seconds), so everything that reads an end still can.
   */
  openUntil: 253402300799,
  /** A site let read private messages is asked again after seven days, however well BitLogin knows it (the owner, 2026-11-20). */
  messagesSec: 168 * 3600,
  /** A headset signed in with its own key (Way 2) is held to its grant's own end: thirty days for a site BitLogin knows. */
  grantSec: 720 * 3600,
  /** The same for a site BitLogin does not know: seven days. */
  unknownGrantSec: 168 * 3600,
  /** How long a site that is not remembered stays allowed while its page stays open, in seconds (§SW11). */
  visitSec: 12 * 3600,
  /** No more than this many signatures for one site in `perMs`. The same numbers as NSWP's own (kit 0.28.0). */
  burst: 3,
  perMs: 6e4,
  /** And no more than this many in an hour. */
  hourly: 20,
  /** Room passes are counted apart from notes (§SW16), so signing in does not use up a post: this many in `perMs`. */
  passBurst: 10,
  /**
   * And this many in an hour. As for the visitor's below (the owner, 2026-12-22; it was two and ten): somebody signed in
   * who goes through doors or loads a room again needs a pass each time, and met the old number.
   */
  passHourly: 120,
  /**
   * The same for the account signed in to BitLogin itself, and a family's guest, with nothing allowed for the site
   * (2026-12-22): more than anyone meets by walking between worlds under one address, as a guest there gets a new pass
   * at each load. A pass is good for four hours, so another gives a site little that the first didn't.
   */
  visitorPassBurst: 10,
  visitorPassHourly: 120
}, jd = [1, 7], zd = [4, 13, 14, 15, 1059, 1060, 13194, 22242, 23194, 23195, 24133, 27235, 27300, 27301, 30078], Pd = [0, 5, 10002], t0 = { burst: 2, perMs: 6e4, hourly: 10 }, n0 = 5 * 6e4;
function js(e) {
  return typeof e != "number" || !Number.isInteger(e) || e < 0 || e > 65535 || zd.includes(e) ? "never" : jd.includes(e) ? "ordinary" : "careful";
}
const Wn = "nswp:world";
function z(e) {
  if (typeof e != "string" || e.length > 300) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin !== "null" ? t.origin : "";
  } catch {
    return "";
  }
}
function ns(e) {
  if (typeof e != "string") return "";
  let t = "";
  for (const r of e.slice(0, 400).normalize("NFC")) {
    const s = r.codePointAt(0), o = s <= 31 || s >= 127 && s <= 159 || s >= 8203 && s <= 8207 || s >= 8232 && s <= 8239 || s >= 8288 && s <= 8303 || s === 65279;
    t += o ? " " : r;
  }
  const n = [...t.replace(/\s+/gu, " ").trim()];
  return n.length > 48 ? `${n.slice(0, 47).join("").trimEnd()}…` : n.join("");
}
function Fd(e, t, n) {
  return zs(e, t, n, (r) => js(r) === "ordinary");
}
const Hd = 27300;
function r0(e) {
  return !e || e.sign.includes(Hd);
}
const Po = 37308, Kd = ["https://portal.bitblocks.network", "https://bitportal.network", "https://www.bitportal.network"];
function s0(e, t, n) {
  const r = e, s = Kd.includes(t) && r?.kind === Po && Array.isArray(r.tags) && r.tags.some((o) => Array.isArray(o) && o[0] === "d") && r.tags.filter((o) => Array.isArray(o) && o[0] === "d").every((o) => o[1] === "bag" && o.length === 2);
  return zs(e, t, n, (o) => js(o) === "ordinary" || o === Po && s);
}
function Wd(e, t, n) {
  return zs(e, t, n, (r) => js(r) === "careful" && Pd.includes(r));
}
function zs(e, t, n, r) {
  const s = z(t);
  if (!s || !e || typeof e != "object") return null;
  const o = e;
  if (!r(o.kind) || typeof o.content != "string" || [...o.content].length > Kt.contentChars || !Array.isArray(o.tags) || o.tags.length > Kt.tags) return null;
  const i = [];
  for (const a of o.tags) {
    if (!Array.isArray(a) || a.length === 0 || a.length > Kt.tagItems || !a.every((l) => typeof l == "string" && l.length <= Kt.tagChars)) return null;
    a[0] !== Wn && i.push([...a]);
  }
  return i.push([Wn, s]), { kind: o.kind, created_at: Math.floor(n), tags: i, content: o.content };
}
function o0(e = Kt, t = []) {
  let n = t.filter((r) => typeof r == "number" && Number.isFinite(r));
  return {
    times: () => [...n],
    wait(r) {
      const s = (o, i) => (n.filter((a) => r - a < i).sort((a, l) => l - a)[o - 1] ?? -1 / 0) + i - r;
      return Math.max(0, s(e.hourly, 36e5), s(e.burst, e.perMs));
    },
    take(r) {
      return n = n.filter((s) => r - s < 36e5), n.length >= e.hourly || n.filter((s) => r - s < e.perMs).length >= e.burst ? !1 : (n.push(r), !0);
    }
  };
}
const i0 = { "https://relay.bitblocks.network": "https://blossom.bitblocks.network" }, a0 = 5e3, Gd = /^order_[A-Za-z0-9_-]{12,80}$/u, Gn = /^[0-9a-z-]{1,40}$/iu, X = /^[0-9a-f]{64}$/u, c0 = (e) => ({ nswp: Ga, v: sr, ...e });
function l0(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== Ga || t.v !== sr || typeof t.id != "string" || !Gn.test(t.id)) return null;
  if (t.t === "backlog") {
    const n = Gi(t.request);
    return n ? { t: "backlog", id: t.id, request: n } : null;
  }
  if (t.t === "state") return { t: "state", id: t.id };
  if (t.t === "standing") return { t: "standing", id: t.id };
  if (t.t === "notNow") return { t: "notNow", id: t.id };
  if (t.t === "carryReady") return { t: "carryReady", id: t.id };
  if (t.t === "carrySeal" && typeof t.to == "string" && /^[0-9a-f]{64}$/u.test(t.to)) return { t: "carrySeal", id: t.id, to: t.to };
  if (t.t === "carryOpen" && Lo(t.sealed)) return { t: "carryOpen", id: t.id, sealed: Lo(t.sealed) };
  if (t.t === "pair") return { t: "pair", id: t.id };
  if (t.t === "walletState" || t.t === "filesList" || t.t === "vrOff") return { t: t.t, id: t.id };
  if (t.t === "walletReceive" && ge(t.sats)) return { t: "walletReceive", id: t.id, sats: ge(t.sats), ...typeof t.mint == "string" && t.mint.length <= 300 ? { mint: t.mint } : {} };
  if (t.t === "walletClaim" && typeof t.quote == "string" && t.quote.length > 0 && t.quote.length <= 200) return { t: "walletClaim", id: t.id, quote: t.quote };
  if (t.t === "walletSend" && Ue(t.invoice)) return { t: "walletSend", id: t.id, invoice: Ue(t.invoice) };
  if (t.t === "walletToken" && ge(t.sats)) return { t: "walletToken", id: t.id, sats: ge(t.sats) };
  if (t.t === "walletTake" && typeof t.token == "string" && /^cashu[AB][A-Za-z0-9_\-=+/]{10,20000}$/u.test(t.token.trim())) return { t: "walletTake", id: t.id, token: t.token.trim() };
  if (t.t === "fileOpen" && typeof t.file == "string" && /^[A-Za-z0-9_-]{1,80}$/u.test(t.file)) return { t: "fileOpen", id: t.id, file: t.file };
  if (t.t === "fileSave") {
    const n = nn(t);
    return n ? { t: "fileSave", id: t.id, ...n, private: t.private !== !1 } : null;
  }
  if (t.t === "confirmed" && typeof t.confirm == "string" && /^[0-9a-f]{24}$/u.test(t.confirm))
    return {
      t: "confirmed",
      id: t.id,
      confirm: t.confirm,
      yes: t.yes === !0,
      ...typeof t.file == "string" && t.file.length > 0 && t.file.length <= 200 ? { file: t.file } : {},
      // An Allow's press: only a choice among what was offered, by its number. No text.
      ...t.answer === "allow" || t.answer === "no" ? { answer: t.answer } : {},
      ...Number.isInteger(t.account) && t.account >= 1 && t.account <= 99 ? { account: t.account } : {}
    };
  if (t.t === "allow") return { t: "allow", id: t.id };
  if (t.t === "pairCancel") return { t: "pairCancel", id: t.id };
  if (t.t === "lock") return { t: "lock", id: t.id };
  if (t.t === "sign" && t.event && typeof t.event == "object") return { t: "sign", id: t.id, event: t.event };
  if (t.t === "propose" && t.event && typeof t.event == "object") return { t: "propose", id: t.id, event: t.event };
  if (t.t === "look" && t.look && typeof t.look == "object") {
    let n = 0;
    try {
      n = JSON.stringify({ look: t.look, model: t.model }, (r, s) => r === "bytes" ? 0 : s).length;
    } catch {
      return null;
    }
    return n <= 4096 ? { t: "look", id: t.id, look: t.look, ...t.model !== void 0 ? { model: t.model } : {} } : null;
  }
  if (t.t === "item" && t.item && typeof t.item == "object" && !Array.isArray(t.item)) {
    let n = 0;
    try {
      n = JSON.stringify({ item: t.item, model: t.model, thumb: t.thumb }, (r, s) => r === "bytes" ? 0 : s).length;
    } catch {
      return null;
    }
    return n <= 65536 ? { t: "item", id: t.id, item: t.item, model: t.model, ...t.thumb !== void 0 ? { thumb: t.thumb } : {} } : null;
  }
  if (t.t === "wallet") return { t: "wallet", id: t.id };
  if (t.t === "pay" && Ue(t.invoice)) return { t: "pay", id: t.id, invoice: Ue(t.invoice) };
  if (t.t === "tip" && ge(t.sats) && (t.to === void 0 || typeof t.to == "string" && X.test(t.to))) return { t: "tip", id: t.id, sats: ge(t.sats), ...typeof t.to == "string" ? { to: t.to } : {} };
  if (t.t === "guests" && typeof t.world == "string" && t.world.startsWith("37300:") && un(t.world) && Ia.includes(t.change) && typeof t.key == "string" && X.test(t.key) && (t.list === null || t.list && typeof t.list == "object"))
    return { t: "guests", id: t.id, world: t.world, list: t.list, change: t.change, key: t.key, none: t.none === !0 };
  if (t.t === "have" && Array.isArray(t.listings)) {
    const n = t.listings.map(ve);
    return n.length === 0 || n.length > qd || n.some((r) => !r) ? null : { t: "have", id: t.id, listings: [...new Set(n)] };
  }
  if ((t.t === "buy" || t.t === "have") && ve(t.listing)) return { t: t.t, id: t.id, listing: ve(t.listing) };
  if (t.t === "driveHashes") return { t: "driveHashes", id: t.id };
  if (t.t === "file-pick") return { t: "file-pick", id: t.id };
  if (t.t === "file-save") {
    const n = nn(t);
    return n ? { t: "file-save", id: t.id, ...n, private: t.private !== !1 } : null;
  }
  if (t.t === "pass" && typeof t.session == "string" && X.test(t.session)) return { t: "pass", id: t.id, session: t.session };
  if (t.t === "save" && et(t.slot) && vs(t.data)) return { t: "save", id: t.id, slot: et(t.slot), data: t.data };
  if (t.t === "find" && et(t.slot)) return { t: "find", id: t.id, slot: et(t.slot) };
  if ((t.t === "open" || t.t === "relayPublish") && t.event && typeof t.event == "object") return { t: t.t, id: t.id, event: t.event };
  if (t.t === "want" && t.permissions === void 0 && Array.isArray(t.more)) return { t: "wantMore", id: t.id, more: Ht(t.more), ...t.more.includes(pd) ? { own: !0 } : {} };
  if (t.t === "want" && t.permissions === void 0 && t.more === void 0 && t.family !== void 0) return { t: "wantFamily", id: t.id, family: Fe(t.family), ...t.guest === !0 ? { guest: !0 } : {} };
  if (t.t === "bagAdd") return Pe(t.item) ? { t: "bagAdd", id: t.id, item: Pe(t.item), ...t.bag && typeof t.bag == "object" ? { bag: t.bag } : {} } : null;
  if (t.t === "follow" && (t.list === null || t.list && typeof t.list == "object")) {
    const n = typeof t.add == "string" && X.test(t.add), r = typeof t.remove == "string" && X.test(t.remove);
    return n === r ? null : { t: "follow", id: t.id, list: t.list, ...n ? { add: t.add } : { remove: t.remove } };
  }
  if (t.t === "score" && bt(t.world) && Jr(t.board) && Xr(t.score) !== null) return { t: "score", id: t.id, world: bt(t.world), board: Jr(t.board), score: Xr(t.score), ...Qr(t.title) ? { title: Qr(t.title) } : {}, ...t.format === "time" ? { format: "time" } : {} };
  if (t.t === "achieve" && bt(t.world) && es(t.achievement) && ts(t.title))
    return { t: "achieve", id: t.id, world: bt(t.world), achievement: es(t.achievement), title: ts(t.title) };
  if (t.t === "seal" && typeof t.to == "string" && X.test(t.to) && en(t.text)) return { t: "seal", id: t.id, to: t.to, text: en(t.text) };
  if (t.t === "unwrap" && t.event && typeof t.event == "object") return { t: "unwrap", id: t.id, event: t.event };
  if (t.t === "messagesAuth" && typeof t.relay == "string" && t.relay.length <= 200 && typeof t.challenge == "string" && t.challenge.length >= 1 && t.challenge.length <= 256)
    return { t: "messagesAuth", id: t.id, relay: t.relay, challenge: t.challenge };
  if (typeof t.t == "string" && t.t.startsWith("own-")) return wd(t, t.id);
  if (t.t === "agents") return { t: t.t, id: t.id };
  if (t.t === "agentsAllow") return { t: t.t, id: t.id, ...t.start === !0 ? { start: !0 } : {} };
  if (t.t === "agentsSend" && typeof t.to == "string" && id.test(t.to) && t.comment && typeof t.comment == "object" && (t.points === void 0 || typeof t.points == "number" && Number.isInteger(t.points) && t.points > 0))
    return { t: "agentsSend", id: t.id, to: t.to, comment: t.comment, ...typeof t.points == "number" ? { points: t.points } : {}, ...t.build !== void 0 ? { build: t.build } : {} };
  if (t.t === "agentsComments" && Array.isArray(t.ids) && t.ids.length >= 1 && t.ids.length <= Oe.asked && t.ids.every((n) => typeof n == "string" && Ms.test(n))) return { t: "agentsComments", id: t.id, ids: t.ids };
  if (t.t === "sessionsAuth" && typeof t.relay == "string" && t.relay.length <= 300 && typeof t.challenge == "string" && t.challenge.length >= 1 && t.challenge.length <= 256)
    return { t: "sessionsAuth", id: t.id, relay: t.relay, challenge: t.challenge };
  if (t.t === "sessionsSeal" && typeof t.to == "string" && X.test(t.to) && typeof t.text == "string" && t.text.trim() !== "" && t.text.length <= 64e3 && (t.replyTo === void 0 || typeof t.replyTo == "string" && X.test(t.replyTo)))
    return { t: "sessionsSeal", id: t.id, to: t.to, text: t.text, ...typeof t.replyTo == "string" ? { replyTo: t.replyTo } : {} };
  if (t.t === "sessionsOpen" && t.event && typeof t.event == "object") return { t: "sessionsOpen", id: t.id, event: t.event };
  if (t.t === "reach" && Array.isArray(t.relays) && t.relays.length <= 8 && t.relays.every((n) => typeof n == "string" && n.length <= 200)) return { t: "reach", id: t.id, relays: t.relays };
  if (t.t === "want") {
    const n = rc(t.permissions);
    return n ? { t: "want", id: t.id, permissions: n, ...t.asks === !0 ? { asks: !0 } : {} } : null;
  }
  return (t.t === "encrypt" || t.t === "decrypt") && typeof t.peer == "string" && X.test(t.peer) && typeof t.text == "string" && t.text.length <= 2e5 ? { t: t.t, id: t.id, peer: t.peer, text: t.text, scheme: t.scheme === "nip04" ? "nip04" : "nip44" } : t.t === "read" && t.event && typeof t.event == "object" ? { t: "read", id: t.id, event: t.event } : null;
}
const Vd = [7374, 7375, 7376, 17375], Yd = 2e4, Ya = 200, qd = 100;
function Zd(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = nn(e);
  return !n || typeof t.slot != "string" || !/^[a-z][a-z0-9 -]{0,40}$/u.test(t.slot) || typeof t.sha256 != "string" || !X.test(t.sha256) ? null : { slot: t.slot, name: n.name, type: n.type, bytes: n.bytes, sha256: t.sha256 };
}
function Fo(e, t) {
  if (!Array.isArray(t) || t.length > 32 || !Array.isArray(e)) return null;
  const n = t.map(Zd);
  if (n.some((o) => !o)) return null;
  const r = new Set(e.flat().filter((o) => typeof o == "string" && o.startsWith(me)).map((o) => o.slice(me.length))), s = new Set(n.map((o) => o.sha256));
  return r.size === s.size && [...r].every((o) => s.has(o)) ? n : null;
}
const qa = 25 * 1024 * 1024;
function nn(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = ye(t.name), r = t.bytes instanceof Uint8Array ? t.bytes : t.bytes instanceof ArrayBuffer ? new Uint8Array(t.bytes) : null;
  return !n || !r || r.length === 0 || r.length > qa ? null : { name: n, type: typeof t.type == "string" && /^[\x21-\x7e]{3,120}$/u.test(t.type) && t.type.includes("/") ? t.type.toLowerCase() : "application/octet-stream", bytes: r };
}
const En = (e) => {
  try {
    const t = new URL(String(e));
    return typeof e == "string" && e.length <= 400 && (t.protocol === "https:" || t.protocol === "http:") ? t.href : "";
  } catch {
    return "";
  }
}, Jd = (e) => typeof e == "string" && e.length <= 2e3 && /^nostr\+walletconnect:\/\/[0-9a-f]{64}\?[\x21-\x7e]+$/u.test(e) ? e : "";
function Xd(e, t) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.what === "backlog") {
    const { request: s, review: o } = n, i = au(t) && Gi(s);
    return i && typeof o == "string" && Gn.test(o) ? { what: "backlog", request: i, review: o } : null;
  }
  if (n.what === "wallet") return { what: "wallet" };
  if (n.what === "pick") return { what: "pick" };
  if (n.what === "save") {
    const s = nn(n);
    return s ? { what: "save", ...s, private: n.private !== !1 } : null;
  }
  if (n.what === "tip") {
    const s = n;
    return !ge(s.sats) || s.to !== void 0 && !(typeof s.to == "string" && X.test(s.to)) ? null : { what: "tip", sats: ge(s.sats), ...typeof s.to == "string" ? { to: s.to } : {} };
  }
  if (n.what === "guests") {
    const s = n;
    return typeof s.world != "string" || !s.world.startsWith("37300:") || !un(s.world) || !Ia.includes(s.change) || typeof s.key != "string" || !X.test(s.key) || s.list !== null && !(s.list && typeof s.list == "object") ? null : { what: "guests", world: s.world, list: s.list ?? null, change: s.change, key: s.key, none: s.none === !0 };
  }
  if (n.what === "buy") return ve(n.listing) ? { what: "buy", listing: ve(n.listing) } : null;
  if (n.what === "pay") return Ue(n.invoice) ? { what: "pay", invoice: Ue(n.invoice) } : null;
  if (n.what === "look") {
    const s = n.event;
    if (!(s && typeof s == "object" && Array.isArray(s.tags) && typeof s.created_at == "number" && Nu(s))) return null;
    const o = n.files, i = Fo(s.tags, o ?? []);
    return i ? { what: "look", event: s, ...i.length ? { files: i } : {} } : null;
  }
  if (n.what === "item") {
    const s = n.event;
    if (!s || typeof s != "object" || s.kind !== 37303 || s.content !== "" || typeof s.created_at != "number" || !Array.isArray(s.tags) || !s.tags.every((a) => Array.isArray(a) && a.every((l) => typeof l == "string"))) return null;
    const o = s.tags.find((a) => a[0] === "d")?.[1];
    if (!o || !/^[a-z0-9][a-z0-9-]{0,63}$/u.test(o)) return null;
    const i = Fo(s.tags, n.files);
    return i ? { what: "item", event: s, files: i } : null;
  }
  if (n.what === "files") return ja(t) ? { what: "files" } : null;
  if (n.what === "agents") return rd(t) ? { what: "agents" } : null;
  if (n.what === "follow") {
    const s = n, o = typeof s.add == "string" && X.test(s.add) ? s.add : null, i = typeof s.remove == "string" && X.test(s.remove) ? s.remove : null;
    return (o ? !i && s.remove === void 0 : i && s.add === void 0) ? { what: "follow", ...o ? { add: o } : { remove: i } } : null;
  }
  if (n.what === "unseal") {
    const s = n;
    return typeof s.kind == "number" && Vd.includes(s.kind) && typeof s.created == "number" && Number.isInteger(s.created) && s.created >= 0 ? { what: "unseal", kind: s.kind, created: s.created } : null;
  }
  if (n.what === "post") {
    const s = Fd(n.event, t, n.event?.created_at ?? 0);
    return s && s.kind === 1 && JSON.stringify(s.tags) === JSON.stringify(n.event.tags) ? { what: "post", event: s } : null;
  }
  if (n.what !== "sign") return null;
  const r = Wd(n.event, t, n.event?.created_at ?? 0);
  return r && JSON.stringify(r.tags) === JSON.stringify(n.event.tags) ? { what: "sign", event: r } : null;
}
const u0 = (e) => ({ nswp: Va, v: sr, ...e });
function f0(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.nswp !== Va || t.v !== sr || typeof t.nonce != "string" || !Gn.test(t.nonce)) return null;
  const n = (r) => typeof r == "string" && X.test(r);
  if (t.t === "hello") return { t: "hello", nonce: t.nonce };
  if (t.t === "frame" && z(t.world) && n(t.recipient)) {
    const r = t.wants === void 0 ? void 0 : rc(t.wants);
    if (r === null) return null;
    const s = Xd(t.ask, z(t.world));
    return t.ask?.what === "backlog" && (s?.what !== "backlog" || s.request.owner !== t.pubkey || !r || t.guest === !0) ? null : { t: "frame", nonce: t.nonce, world: z(t.world), recipient: t.recipient, ...t.begins === !0 ? { begins: !0 } : {}, ...t.visit === !0 ? { visit: !0 } : {}, ...t.guest === !0 ? { guest: !0 } : {}, ...t.full === !0 ? { full: !0 } : {}, ...t.vr === !0 ? { vr: !0 } : {}, ...r ? { wants: r } : {}, ...t.turnedDown === !0 ? { turnedDown: !0 } : {}, ...!r && Ht(t.more).length ? { more: Ht(t.more) } : {}, ...!r && Ht(t.has).length ? { has: Ht(t.has) } : {}, ...t.family === !0 ? { family: !0 } : {}, ...t.own === !0 && ja(z(t.world)) ? { own: !0 } : {}, ...s && n(t.pubkey) && !(r && s.what === "wallet") ? { ask: s, pubkey: t.pubkey, ...typeof t.payBy == "number" && Number.isSafeInteger(t.payBy) && t.payBy > 0 ? { payBy: t.payBy } : {} } : {} };
  }
  if (t.t === "answer" && z(t.world)) {
    const r = t.wallet === void 0 ? "" : Jd(t.wallet);
    if (t.wallet !== void 0 && !r) return null;
    const s = t.event && typeof t.event == "object" ? t.event : void 0, o = t.paid && typeof t.paid == "object" ? t.paid : null, i = o && Ue(o.invoice) ? { invoice: Ue(o.invoice), ...typeof o.preimage == "string" && X.test(o.preimage) ? { preimage: o.preimage } : {} } : null;
    if (t.paid !== void 0 && !i) return null;
    const a = t.saved && typeof t.saved == "object" ? t.saved : null, l = a && ye(a.name) && typeof a.size == "number" && Number.isSafeInteger(a.size) && a.size >= 0 ? { name: ye(a.name), size: a.size, private: a.private !== !1, ...a.private === !1 && En(a.url) ? { url: En(a.url) } : {} } : null;
    if (t.saved !== void 0 && !l) return null;
    const c = t.file === void 0 ? null : nn(t.file);
    if (t.file !== void 0 && !c) return null;
    const u = c ? { ...c, ...En(t.file.url) ? { url: En(t.file.url) } : {} } : null, h = t.tipped && typeof t.tipped == "object" ? t.tipped : null, d = h && ge(h.sats) ? { sats: ge(h.sats), ...typeof h.preimage == "string" && X.test(h.preimage) ? { preimage: h.preimage } : {} } : null;
    if (t.tipped !== void 0 && !d) return null;
    const p = t.bought && typeof t.bought == "object" ? t.bought : null, m = p && p.receipt && typeof p.receipt == "object" ? { receipt: p.receipt, ...typeof p.delivery == "string" && p.delivery.length > 0 && p.delivery.length <= Yd ? { delivery: p.delivery } : {} } : null;
    if (t.bought !== void 0 && !m) return null;
    const b = t.unconfirmed && typeof t.unconfirmed == "object" ? t.unconfirmed : null, k = b && typeof b.order == "string" && Gd.test(b.order) && typeof b.paidSats == "number" && Number.isSafeInteger(b.paidSats) && b.paidSats > 0 ? { order: b.order, paidSats: b.paidSats } : null;
    if (t.unconfirmed !== void 0 && !k) return null;
    const g = t.listed && typeof t.listed == "object" ? t.listed : void 0;
    if (t.listed !== void 0 && !g || t.failed !== void 0 && t.failed !== "host") return null;
    const y = t.review;
    if (y !== void 0 && (typeof y != "string" || !Gn.test(y))) return null;
    const f = t.backlog;
    return f !== void 0 && (!y || !f || typeof f != "object" || t.noAsk !== void 0) || [f, s, r, i, l, u, d, m, k, g, t.confirmed === !0, t.failed === "host", t.declined === !0].filter(Boolean).length > 1 ? null : { t: "answer", nonce: t.nonce, world: z(t.world), ...t.declined === !0 ? { declined: !0 } : t.ended === "failed" || t.ended === "unsure" ? { ended: t.ended } : {}, ...y ? { review: y } : {}, ...f ? { backlog: f } : {}, ...t.failed === "host" ? { failed: "host" } : {}, ...t.confirmed === !0 ? { confirmed: !0 } : {}, ...t.noAsk === !0 ? { noAsk: !0 } : {}, ...s ? { event: s } : {}, ...g ? { listed: g } : {}, ...r ? { wallet: r } : {}, ...i ? { paid: i } : {}, ...l ? { saved: l } : {}, ...u ? { file: u } : {}, ...d ? { tipped: d } : {}, ...m ? { bought: m } : {}, ...k ? { unconfirmed: k } : {} };
  }
  if (t.t === "held" && z(t.world) && Array.isArray(t.receipts) && t.receipts.length <= Ya && t.receipts.every((r) => r && typeof r == "object"))
    return { t: "held", nonce: t.nonce, world: z(t.world), receipts: t.receipts };
  if (t.t === "grant" && z(t.world) && t.sealed && typeof t.sealed == "object") {
    const r = t.sealed;
    if (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 12e3) return null;
    const s = ns(t.name);
    return { t: "grant", nonce: t.nonce, world: z(t.world), sealed: { senderPublicKey: r.senderPublicKey, payload: r.payload }, ...s ? { name: s } : {} };
  }
  if (t.t === "guestSeal" && z(t.world) && n(t.to)) return { t: "guestSeal", nonce: t.nonce, world: z(t.world), to: t.to };
  if (t.t === "guestSealed") {
    const r = t.sealed && typeof t.sealed == "object" ? t.sealed : null;
    return r && (!n(r.senderPublicKey) || typeof r.payload != "string" || r.payload.length > 4e3) ? null : { t: "guestSealed", nonce: t.nonce, sealed: r ? { senderPublicKey: r.senderPublicKey, payload: r.payload } : null };
  }
  return t.t === "begin" && z(t.world) ? { t: "begin", nonce: t.nonce, world: z(t.world) } : t.t === "there" ? { t: "there", nonce: t.nonce, ...t.how === "shown" || t.how === "paying" || t.how === "gone" ? { how: t.how } : {}, ...t.away === !0 ? { away: !0 } : {} } : t.t === "begun" && typeof t.ok == "boolean" ? { t: "begun", nonce: t.nonce, ok: t.ok } : t.t === "done" && typeof t.ok == "boolean" ? { t: "done", nonce: t.nonce, ok: t.ok, ...t.ok && t.forVisit === !0 ? { forVisit: !0 } : {} } : null;
}
function d0(e, t, n) {
  const r = [];
  for (const s of e.slice(0, Ya)) {
    const o = Bs(s, n);
    o && o.buyer === t && r.push(o.event);
  }
  return r;
}
function h0(e, t, n, r, s) {
  const o = e.map((a) => Bs(a, r)).filter((a) => !!a), i = [];
  for (const a of new Set(t)) {
    const l = Ba(o, { buyer: n, listing: a, now: s });
    l && i.push(l.event);
  }
  return i;
}
const yt = { kinds: 64, prefixes: 8, origins: 8, peers: 8, prefixChars: 64 }, lt = 30078, ut = 27235, Za = 24242, Ps = 22242, Ja = 13, Qd = 37304, Xa = ["bitlogin", "nswp:governance:"];
function Qa(e) {
  return Xa.some((t) => e.startsWith(t));
}
const eh = { leastChars: 8 };
function th(e) {
  const t = typeof e == "string" ? /^30078:[0-9a-f]{64}:(.*)$/su.exec(e) : null;
  return !!t && Qa(t[1]);
}
function ec(e) {
  return e.length < eh.leastChars || !(e.endsWith("/") || e.endsWith(":")) ? !1 : !Xa.some((t) => e.startsWith(t) || t.startsWith(e));
}
const Fs = [4442, 30441, 30442, 13194, 23194, 23195, 24133, 27301, 37304], xn = [24140], Ee = {
  "https://bitvid.network": { name: "Bitvid" },
  "https://beta.bitvid.network": { name: "Bitvid (beta)" },
  "https://unstable.bitvid.network": { name: "Bitvid (unstable)" },
  "https://bitunlock.network": { name: "BitUnlock" },
  // `bitportal/settings` is a visitor's BitPortal settings, sealed to their own key: BitPortal's to write, no one else's.
  "https://portal.bitblocks.network": { name: "BitPortal", reserved: [27300, 27302, 27303], inside: xn, names: ["bitportal/"] },
  // BitPortal's new address, the main one going forward (the owner, 2026-12-04/05: "bitportal.network is the main one
  // going forward"; BitPortal docs/plans/move-to-bitportal-network.md). The same app at both while it moves.
  "https://bitportal.network": { name: "BitPortal", reserved: [27300, 27302, 27303], inside: xn, names: ["bitportal/"] },
  "https://www.bitportal.network": { name: "BitPortal", reserved: [27300, 27302, 27303], inside: xn, names: ["bitportal/"] },
  "https://imsatisfied.app": { name: "Satisfied" },
  "https://adzaps.net": { name: "AdZap" },
  "https://www.adzaps.net": { name: "AdZap" },
  "https://tessera.bitblocks.network": { name: "Tessera" },
  "https://bitroad.network": { name: "BitRoad" },
  "https://www.bitroad.network": { name: "BitRoad" }
}, nh = [1573, 7374, 7375, 7376, 9321, 9734, 9735, 10019, 13194, 17375, 23194, 23195, 37375], p0 = (e) => [...e.sign, ...e.read].some((t) => nh.includes(t)), fn = [27300, 27302, 27303], rh = 27303;
function sh(e) {
  return Object.hasOwn(Ee, e) ? Ee[e].name : null;
}
const Ho = {
  "https://pulse.bitblocks.network": "BitPulse",
  "https://relay.bitblocks.network": "BitRelay",
  "https://forge.bitblocks.network": "Forge",
  "https://gallery.bitblocks.network": "The Gallery",
  "https://grove.bitblocks.network": "The Grove",
  "https://library.bitblocks.network": "The Library",
  "https://workshop.bitblocks.network": "The Workshop",
  "https://cathedral.bitblocks.network": "The Cathedral",
  "https://arcade.bitblocks.network": "The Arcade",
  "https://foundry.bitblocks.network": "The Foundry",
  "https://observatory.bitblocks.network": "The Observatory",
  "https://tour.bitblocks.network": "The Tour",
  "https://starter.bitblocks.network": "The Starter Home",
  "https://www.combatrig.net": "COMBATRIG"
};
function y0(e) {
  return sh(e) ?? (Object.hasOwn(Ho, e) ? Ho[e] : null);
}
function Be(e) {
  if (typeof e != "string" || e.length > 300) return !1;
  let t;
  try {
    const o = new URL(e);
    if (o.protocol !== "https:" && o.protocol !== "http:") return !1;
    t = o.hostname.toLowerCase();
  } catch {
    return !1;
  }
  if (t === "localhost" || t.endsWith(".localhost") || t === "[::1]") return !0;
  const n = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(t)?.slice(1).map(Number);
  if (!n || n.some((o) => o > 255)) return !1;
  const [r, s] = n;
  return r === 127 || r === 10 || r === 192 && s === 168 || r === 172 && s >= 16 && s <= 31;
}
const oh = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app", "https://login.bitportal.network"], g0 = (e) => typeof e == "string" && (oh.includes(e) || Be(e)), ih = ["https://bitlogin.network", "https://bitlogin-beta.vercel.app", "https://login.bitportal.network"], m0 = (e) => typeof e == "string" && (ih.includes(e) || Be(e)), ah = [], w0 = (e) => typeof e == "string" && (ah.includes(e) || Be(e));
function ch(e, t) {
  return Object.hasOwn(Ee, e) ? Ee[e].reserved ?? [] : Be(t) && Be(e) ? fn : [];
}
const Hs = () => {
  try {
    return globalThis.location?.origin ?? "";
  } catch {
    return "";
  }
}, Ks = (e) => ch(e, Hs()), b0 = (e) => !Object.hasOwn(Ee, e) && Ks(e).length > 0;
function A0(e, t) {
  const n = Ks(e);
  if (![...t.sign, ...t.read].every((s) => !fn.includes(s) || n.includes(s))) return !1;
  const r = tc(e);
  return t.appData.every((s) => !r.some((o) => s.startsWith(o) || o.startsWith(s)));
}
function tc(e) {
  if (Be(Hs()) && Be(e)) return [];
  const t = Object.prototype.hasOwnProperty.call(Ee, e) ? Ee[e].name : null;
  return Object.entries(Ee).filter(([n, r]) => n !== e && r.name !== t).flatMap(([, n]) => n.names ?? []);
}
const nc = [0, 3, 5, 1e4, 10002, 10050, Ps], lh = [...nc, Za, ...fn], uh = [4, Ja, 1059], fh = [ut, Za, Ps], rn = /^[0-9a-f]{64}$/u, Vn = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 65535, Pt = (e) => [...new Set(e)];
function rc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, n = (u) => u === void 0 ? [] : Array.isArray(u) ? u : null, r = n(t.sign), s = n(t.appData), o = n(t.proofs), i = n(t.read), a = n(t.peers);
  if (!r || !s || !o || !i || !a || r.length > yt.kinds || i.length > yt.kinds || s.length > yt.prefixes || o.length > yt.origins || a.length > yt.peers || !r.every(Vn) || !i.every(Vn) || r.some((u) => Fs.includes(u)) || i.includes(Qd) || r.length === 0 && i.length === 0 && a.length === 0) return null;
  for (const u of s)
    if (typeof u != "string" || u.length === 0 || u.length > yt.prefixChars || !ec(u) || ns(u) !== u) return null;
  if ((r.includes(lt) || i.includes(lt)) !== s.length > 0) return null;
  const l = [];
  for (const u of o) {
    const h = z(u);
    if (!h || h !== u || !h.startsWith("https://")) return null;
    l.push(h);
  }
  if (l.length > 0 && !r.includes(ut) || !a.every((u) => typeof u == "string" && rn.test(u))) return null;
  const c = ns(t.name);
  return {
    ...c ? { name: c } : {},
    sign: Pt(r).sort((u, h) => u - h),
    appData: Pt(s),
    proofs: Pt(l),
    read: Pt(i).sort((u, h) => u - h),
    peers: Pt(a)
  };
}
const v0 = {
  /** Proofs, and the application's own data: what applications sign on timers. */
  quiet: { burst: 300, perMs: 6e4, hourly: 6e3 },
  public: { burst: 60, perMs: 6e4, hourly: 1200 },
  sensitive: { burst: 30, perMs: 6e4, hourly: 300 },
  read: { burst: 600, perMs: 6e4, hourly: 12e3 }
}, gt = {
  contentChars: 1e5,
  tags: 2500,
  /** Who someone follows (kind 3) is one note with a tag for each person: more are let through. */
  followTags: 2e4,
  tagItems: 16,
  tagChars: 1e3,
  clockSlackSec: 600
}, rs = (e) => e >= 3e4 && e < 4e4;
function k0(e) {
  return nc.includes(e) && e !== Ps || fn.includes(e) ? "sensitive" : fh.includes(e) || rs(e) ? "quiet" : "public";
}
const Ko = "bitlogin:site", dn = (e, t) => e.filter((n) => n[0] === t && typeof n[1] == "string").map((n) => n[1]);
function sc(e, t) {
  const n = dn(t, "d");
  return n[0] === void 0 || n.some(Qa) ? !1 : e.appData.some((s) => ec(s) && n.every((o) => o.startsWith(s)));
}
function dh(e, t, n) {
  const r = dn(n, "u");
  return r.length === 0 ? !1 : r.every((s) => {
    const o = z(s);
    return o !== "" && (o === t || e.proofs.includes(o));
  });
}
function E0(e, t, n) {
  const r = t && typeof t == "object" ? t : {}, s = typeof r.kind == "number" ? r.kind : NaN;
  if (!Number.isInteger(s)) return "It asked to sign something that isn't a Nostr event.";
  if (Fs.includes(s)) return `It asked to sign kind ${s}, which BitLogin never signs for a site.`;
  if (!e.sign.includes(s)) return `It didn't ask, when you allowed it, to sign kind ${s}${s === ut ? " (a proof for a web request)" : ""}.`;
  if (s === ut) {
    const o = Array.isArray(r.tags) ? r.tags.filter((a) => Array.isArray(a) && a.every((l) => typeof l == "string")) : [], i = dn(o, "u").map((a) => z(a)).find((a) => a !== "" && a !== n && !e.proofs.includes(a));
    if (i) return `It didn't ask, when you allowed it, to sign requests for ${new URL(i).host}.`;
  }
  return "What it asked to sign doesn't fit what you allowed it.";
}
function S0(e, t, n, r) {
  const s = z(n);
  if (!s || !t || typeof t != "object") return null;
  const o = t;
  if (!Vn(o.kind) || Fs.includes(o.kind) || !e.sign.includes(o.kind) || fn.includes(o.kind) && !Ks(s).includes(o.kind) || typeof o.content != "string" || o.content.length > gt.contentChars || !Array.isArray(o.tags) || o.tags.length > (o.kind === 3 ? gt.followTags : gt.tags)) return null;
  const i = [];
  for (const u of o.tags) {
    if (!Array.isArray(u) || u.length === 0 || u.length > gt.tagItems || !u.every((h) => typeof h == "string" && h.length <= gt.tagChars)) return null;
    if (u[0] !== Ko) {
      if (u[0] === "nswp:world") {
        if (o.kind !== rh) continue;
        if (u.length !== 2 || z(u[1]) !== u[1] || i.some((h) => h[0] === "nswp:world")) return null;
      }
      i.push([...u]);
    }
  }
  if (o.kind === lt && !sc(e, i) || o.kind === lt && dn(i, "d").some((u) => tc(s).some((h) => u.startsWith(h))) || o.kind === 5 && i.some((u) => u[0] === "a" && th(u[1])) || o.kind === ut && !dh(e, s, i)) return null;
  if (o.kind === Ja) {
    if (i.length > 0) return null;
  } else
    i.push([Ko, s]);
  const a = Math.floor(r), l = typeof o.created_at == "number" && Number.isInteger(o.created_at) ? o.created_at : a, c = Math.abs(l - a) <= gt.clockSlackSec ? l : a;
  return { kind: o.kind, created_at: c, tags: i, content: o.content };
}
function x0(e, t, n) {
  return typeof n == "string" && rn.test(n) && (n === t || e.peers.includes(n));
}
function I0(e, t) {
  let n;
  try {
    n = JSON.parse(new TextDecoder().decode(new TextEncoder().encode(t)));
  } catch {
    return !0;
  }
  const r = n && typeof n == "object" ? n.kind : void 0;
  return typeof r != "number" || !xn.includes(r) ? !0 : Object.hasOwn(Ee, e) ? Ee[e].inside?.includes(r) ?? !1 : Be(Hs()) && Be(e);
}
function _0(e, t, n) {
  return typeof n == "string" && rn.test(n) && n !== t && e.peers.includes(n);
}
function hh(e, t, n) {
  if (!Vn(n.kind) || !e.read.includes(n.kind) || typeof n.pubkey != "string" || !rn.test(n.pubkey) || !Array.isArray(n.tags)) return null;
  const r = n.tags.filter((o) => Array.isArray(o) && o.every((i) => typeof i == "string"));
  if (n.kind === lt && !sc(e, r)) return null;
  if (n.pubkey !== t) return n.pubkey;
  const s = dn(r, "p")[0];
  return s !== void 0 && rn.test(s) ? s : t;
}
function N0(e, t, n) {
  const r = hh(e, t, n);
  return r ? n.pubkey === t && r !== t ? [r, t] : [r] : [];
}
const ph = {
  0: "change your profile",
  1: "post notes",
  3: "change who you follow",
  4: "send private messages (older kind)",
  5: "delete what you have posted, which can include records BitLogin keeps for you on relays",
  6: "repost notes",
  7: "post reactions",
  13: "send private messages",
  15: "send files in private messages",
  16: "repost other things",
  21: "post videos",
  22: "post short videos",
  1063: "post file details",
  1111: "post comments",
  1573: "place orders",
  1984: "report content",
  7376: "record what your Cashu wallet spent",
  9734: "ask for zaps",
  1e4: "change who you have muted",
  10002: "change which relays you use",
  10050: "change where private messages reach you",
  20001: "send read receipts",
  20002: "show when you are typing",
  22242: "sign in to relays as you",
  24242: "upload, list and delete your files at file hosts",
  27300: "give worlds a pass that says who you are",
  27302: "let a world open a terminal on a computer of yours",
  27303: "give a world access you have granted it",
  3e4: "change your lists",
  30004: "change your lists of worlds",
  30015: "change your interests",
  34235: "post videos",
  34236: "post short videos",
  37300: "announce a world as yours",
  37305: "rate worlds, from one to five stars",
  37306: "post your scores on worlds' boards",
  37307: "show which achievements you hold in worlds",
  37308: "change what is in your bag: the items you carry between worlds"
}, yh = {
  4: "read your private messages (older kind)",
  13: "read your private messages",
  1059: "read your private messages",
  1573: "read orders sent to you",
  7374: "read the invoices you add sats with, and collect those sats",
  7375: "read the money in your Cashu wallet",
  7376: "read what your Cashu wallet spent",
  1e4: "read who you have muted",
  3e4: "read your private lists"
}, Wo = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
};
function $0(e, t) {
  const n = [], r = [], s = [], o = (i, a) => {
    i.includes(a) || i.push(a);
  };
  e.sign.includes(ut) && o(n, `prove who you are to ${[Wo(t), ...e.proofs.map(Wo)].join(", ")}`);
  for (const i of e.sign) {
    if (i === ut) continue;
    if (i === lt) {
      o(n, `save its own data (${e.appData.join(", ")})`);
      continue;
    }
    const a = ph[i];
    if (!a) {
      rs(i) ? o(n, `save its own kind of data (kind ${i})`) : s.push(i);
      continue;
    }
    o(lh.includes(i) ? r : n, a);
  }
  s.length > 0 && o(n, `sign kinds BitLogin has no words for: ${s.join(", ")}`);
  for (const i of e.read) {
    if (i === lt) {
      o(n, `read its own saved data (${e.appData.join(", ")})`);
      continue;
    }
    const a = yh[i];
    a ? o(uh.includes(i) || i === 7374 || i === 7375 ? r : n, a) : o(n, rs(i) ? `read its own kind of data (kind ${i})` : `read what is encrypted in kind ${i}`);
  }
  return e.peers.length > 0 && o(n, `exchange encrypted messages with ${e.peers.length === 1 ? "one service" : `${e.peers.length} services`} it names (${e.peers.map((i) => `${i.slice(0, 8)}…`).join(", ")})`), { ordinary: n, sensitive: r };
}
export {
  Pd as $,
  Bs as A,
  If as B,
  kp as C,
  Ve as D,
  Oa as E,
  Ct as F,
  w0 as G,
  $p as H,
  Sp as I,
  Of as J,
  z as K,
  $a as L,
  Be as M,
  Xu as N,
  rc as O,
  Bo as P,
  Vd as Q,
  te as R,
  vh as S,
  pt as T,
  Os as U,
  J as V,
  m0 as W,
  Gd as X,
  Iu as Y,
  Nu as Z,
  aa as _,
  oe as a,
  dy as a$,
  Yh as a0,
  Ga as a1,
  sr as a2,
  Wn as a3,
  n0 as a4,
  Np as a5,
  _p as a6,
  Cr as a7,
  kf as a8,
  To as a9,
  k0 as aA,
  f0 as aB,
  Jd as aC,
  d0 as aD,
  Qh as aE,
  ep as aF,
  py as aG,
  Rf as aH,
  pd as aI,
  ja as aJ,
  Xy as aK,
  t0 as aL,
  g0 as aM,
  rd as aN,
  u0 as aO,
  Kt as aP,
  Fe as aQ,
  Us as aR,
  tn as aS,
  ns as aT,
  xh as aU,
  Ih as aV,
  b0 as aW,
  fn as aX,
  sh as aY,
  Zp as aZ,
  nd as a_,
  o0 as aa,
  c0 as ab,
  v0 as ac,
  l0 as ad,
  Zy as ae,
  A0 as af,
  Bp as ag,
  Tp as ah,
  i0 as ai,
  a0 as aj,
  p0 as ak,
  $0 as al,
  h0 as am,
  Vh as an,
  Zh as ao,
  Xh as ap,
  Jh as aq,
  Wd as ar,
  by as as,
  la as at,
  qp as au,
  r0 as av,
  S0 as aw,
  s0 as ax,
  Fd as ay,
  E0 as az,
  au as b,
  Rt as b$,
  hy as b0,
  fy as b1,
  er as b2,
  np as b3,
  tp as b4,
  qh as b5,
  _u as b6,
  Fy as b7,
  xp as b8,
  oh as b9,
  go as bA,
  fe as bB,
  Ci as bC,
  pc as bD,
  Yn as bE,
  kt as bF,
  cn as bG,
  jh as bH,
  Xl as bI,
  Ql as bJ,
  Bh as bK,
  Uc as bL,
  yc as bM,
  Mh as bN,
  zh as bO,
  su as bP,
  Hh as bQ,
  Fh as bR,
  Jl as bS,
  Th as bT,
  Al as bU,
  Gh as bV,
  Ph as bW,
  lu as bX,
  uu as bY,
  Ht as bZ,
  Nd as b_,
  He as ba,
  Dc as bb,
  sn as bc,
  ii as bd,
  fu as be,
  ir as bf,
  _h as bg,
  Zn as bh,
  $h as bi,
  _n as bj,
  Nh as bk,
  Bt as bl,
  st as bm,
  Oh as bn,
  Ke as bo,
  Rh as bp,
  $e as bq,
  Ch as br,
  Uh as bs,
  xt as bt,
  Un as bu,
  mo as bv,
  Ne as bw,
  Xe as bx,
  Dl as by,
  Dh as bz,
  ye as c,
  Id as c$,
  Lh as c0,
  Oe as c1,
  Gr as c2,
  Ca as c3,
  ud as c4,
  ly as c5,
  ty as c6,
  sy as c7,
  ny as c8,
  Ms as c9,
  yp as cA,
  af as cB,
  cp as cC,
  gp as cD,
  up as cE,
  ff as cF,
  uf as cG,
  df as cH,
  lf as cI,
  fp as cJ,
  hp as cK,
  ba as cL,
  Yo as cM,
  ss as cN,
  os as cO,
  uc as cP,
  Eh as cQ,
  In as cR,
  At as cS,
  vt as cT,
  mh as cU,
  Vo as cV,
  wh as cW,
  Ah as cX,
  bh as cY,
  fc as cZ,
  kh as c_,
  cy as ca,
  oy as cb,
  uy as cc,
  Yp as cd,
  iy as ce,
  ry as cf,
  ay as cg,
  vn as ch,
  fd as ci,
  Cs as cj,
  qy as ck,
  Es as cl,
  fa as cm,
  Ss as cn,
  Yu as co,
  Wu as cp,
  da as cq,
  ln as cr,
  rf as cs,
  sf as ct,
  bp as cu,
  ip as cv,
  Is as cw,
  ap as cx,
  dp as cy,
  pp as cz,
  Jo as d,
  Vp as d$,
  $y as d0,
  Pr as d1,
  me as d2,
  ra as d3,
  As as d4,
  un as d5,
  Ip as d6,
  vp as d7,
  Wh as d8,
  N0 as d9,
  Cp as dA,
  sp as dB,
  ua as dC,
  rp as dD,
  Lr as dE,
  Cy as dF,
  My as dG,
  Ry as dH,
  ae as dI,
  Dy as dJ,
  zy as dK,
  Ny as dL,
  Py as dM,
  mp as dN,
  Hy as dO,
  Fa as dP,
  Wy as dQ,
  kn as dR,
  Lo as dS,
  Mp as dT,
  Ya as dU,
  Jy as dV,
  $d as dW,
  jy as dX,
  Uy as dY,
  Oy as dZ,
  vf as d_,
  _0 as da,
  uh as db,
  x0 as dc,
  I0 as dd,
  Xo as de,
  id as df,
  Kp as dg,
  Wp as dh,
  Fp as di,
  Pp as dj,
  e0 as dk,
  Qy as dl,
  Pe as dm,
  ze as dn,
  Pa as dp,
  za as dq,
  Yr as dr,
  wy as ds,
  my as dt,
  Ay as du,
  Sd as dv,
  ky as dw,
  Ey as dx,
  Uf as dy,
  Dp as dz,
  Lf as e,
  Gp as e0,
  ey as e1,
  _d as e2,
  xy as e3,
  Ly as e4,
  Iy as e5,
  Sy as e6,
  zf as e7,
  rr as e8,
  Lp as e9,
  Kn as eA,
  Ju as eB,
  Hu as eC,
  Gu as eD,
  ks as eE,
  lp as eF,
  cf as eG,
  Ur as eH,
  xf as eI,
  op as eJ,
  Op as eK,
  Ky as ea,
  Yy as eb,
  Vy as ec,
  Gy as ed,
  qr as ee,
  Xp as ef,
  Ty as eg,
  By as eh,
  js as ei,
  hd as ej,
  Jp as ek,
  Qp as el,
  Hp as em,
  zp as en,
  jp as eo,
  Up as ep,
  zo as eq,
  Zr as er,
  gy as es,
  vy as et,
  yy as eu,
  Rp as ev,
  _y as ew,
  Ka as ex,
  Ee as ey,
  Ds as ez,
  nf as f,
  Qu as g,
  tt as h,
  Mf as i,
  Ba as j,
  ve as k,
  Ue as l,
  Ns as m,
  y0 as n,
  Ge as o,
  wp as p,
  ge as q,
  Gi as r,
  Sh as s,
  Kh as t,
  Ep as u,
  pf as v,
  $f as w,
  Tf as x,
  Ap as y,
  Bf as z
};
