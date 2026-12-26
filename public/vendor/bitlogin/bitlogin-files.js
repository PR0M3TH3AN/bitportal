import { c as h } from "./bitlogin-shared-5NQMUnQl.js";
import { B as F } from "./bitlogin-shared-5NQMUnQl.js";
import { r as m, b as y, S as g, D as u } from "./bitlogin-shared-PoPVOL8o.js";
import { a as B, R as D, c as A, d as C, s as O } from "./bitlogin-shared-PoPVOL8o.js";
async function k(s, d, v) {
  const e = m(structuredClone(v));
  if (!y(d) || e?.op !== "export" || e.owner !== await s.getPublicKey()) throw new Error("Wrong account or site.");
  const i = [...(await s.drive.servers()).mine];
  if (!i.length) throw new Error("Choose a Blossom server in Files first.");
  if (i.every((r) => r === g) && e.bytes.length + 28 > 2e6)
    throw new Error("Split this export into files of at most 1,999,972 bytes for BitRelay.");
  let f = !1;
  return {
    servers: [...i],
    async save() {
      if (f) throw new Error("Review expired.");
      if (f = !0, e.owner !== await s.getPublicKey()) throw new Error("Account changed.");
      const r = h(s.drive), w = await r.open();
      if (w.offline || w.unsaved || JSON.stringify(r.servers()) !== JSON.stringify(i))
        throw new Error("Check your Drive and review the export again.");
      const n = r.drive(), p = n.worldFolder(d), a = n.children(p.id).find((o) => o.name === "Agents" && !o.world) ?? n.createFolder(p.id, "Agents");
      if (a.name !== "Agents" || a.files.length >= u.filesPerFolder) throw new Error("Check your Agents folder.");
      const t = await r.put(
        a.id,
        { name: e.name, type: e.name === "backlog.json" ? "application/json" : "text/markdown", bytes: e.bytes },
        { private: !0 }
      ), l = r.state();
      if (l.unsaved || l.offline || !t.key || !l.folders.some((o) => o.id === a.id && o.files.some((c) => c.id === t.id && c.key === t.key && c.sha256 === t.sha256)))
        throw new Error("Drive sync incomplete. Check Files before retrying.");
      return { saved: { name: t.name, size: e.bytes.length, private: !0 } };
    }
  };
}
export {
  F as BlossomError,
  u as DRIVE_LIMITS,
  B as DriveError,
  D as ROOT,
  g as SUGGESTED_SERVER,
  A as cleanFileName,
  C as cleanServer,
  h as createFiles,
  k as prepareBacklogExport,
  O as sizeWords
};
