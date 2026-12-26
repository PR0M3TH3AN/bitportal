import { c as h } from "./bitlogin-shared-Cy2rOOxC.js";
import { B as F } from "./bitlogin-shared-Cy2rOOxC.js";
import { r as g, b as y, S as u, D as v } from "./bitlogin-shared-B1eUgpPU.js";
import { a as A, R as B, c as D, d as C, n as O, s as I } from "./bitlogin-shared-B1eUgpPU.js";
async function k(a, c, p) {
  const e = g(structuredClone(p));
  if (!y(c) || e?.op !== "export" || e.owner !== await a.getPublicKey()) throw new Error("Wrong account or site.");
  const n = [...(await a.drive.servers()).mine];
  if (!n.length) throw new Error("Choose a Blossom server in Files first.");
  if (n.every((r) => r === u) && e.bytes.length + 28 > 2e6)
    throw new Error("Split this export into files of at most 1,999,972 bytes for BitRelay.");
  let f = !1;
  return {
    servers: [...n],
    async save() {
      if (f) throw new Error("Review expired.");
      if (f = !0, e.owner !== await a.getPublicKey()) throw new Error("Account changed.");
      const r = h(a.drive), d = await r.open();
      if (d.offline || d.unsaved || JSON.stringify(r.servers()) !== JSON.stringify(n))
        throw new Error("Check your Drive and review the export again.");
      let w = "";
      const s = await r.put(
        // The folders are made in memory, and the index is saved together with the file only after a successful upload.
        (t) => {
          const o = t.worldFolder(c), l = t.children(o.id).find((m) => m.name === "Agents" && !m.world) ?? t.createFolder(o.id, "Agents");
          if (l.name !== "Agents" || l.files.length >= v.filesPerFolder) throw new Error("Check your Agents folder.");
          return w = l.id;
        },
        { name: e.name, type: e.name === "backlog.json" ? "application/json" : "text/markdown", bytes: e.bytes },
        { private: !0 }
      ), i = r.state();
      if (i.unsaved || i.offline || !s.key || !i.folders.some((t) => t.id === w && t.files.some((o) => o.id === s.id && o.key === s.key && o.sha256 === s.sha256)))
        throw new Error("Drive sync incomplete. Check Files before retrying.");
      return { saved: { name: s.name, size: e.bytes.length, private: !0 } };
    }
  };
}
export {
  F as BlossomError,
  v as DRIVE_LIMITS,
  A as DriveError,
  B as ROOT,
  u as SUGGESTED_SERVER,
  D as cleanFileName,
  C as cleanServer,
  h as createFiles,
  O as nameOfAddress,
  k as prepareBacklogExport,
  I as sizeWords
};
