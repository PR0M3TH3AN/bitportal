const s = "bitlogin";
const u = "bitlogin:session-public:v1";
function d(e) {
  if (!e) return null;
  try {
    const n = JSON.parse(e);
    return typeof n.pubkey != "string" || typeof n.npub != "string" || n.wordsUnsaved === !0 ? null : {
      pubkey: n.pubkey,
      npub: n.npub,
      ...typeof n.name == "string" && n.name ? { name: n.name } : {}
    };
  } catch {
    return null;
  }
}
function a(e, n) {
  return new Promise((t) => {
    let i;
    try {
      i = n.open(s);
    } catch {
      t(void 0);
      return;
    }
    i.onerror = () => t(void 0), i.onblocked = () => t(void 0), i.onsuccess = () => {
      const o = i.result;
      if (!o.objectStoreNames.contains("kv")) {
        o.close(), t(void 0);
        return;
      }
      try {
        const r = o.transaction("kv", "readonly"), c = r.objectStore("kv").get(e);
        c.onsuccess = () => t(c.result), c.onerror = () => t(void 0), r.oncomplete = () => o.close(), r.onerror = () => {
          t(void 0), o.close();
        };
      } catch {
        o.close(), t(void 0);
      }
    };
  });
}
async function f(e = {}) {
  const n = e.indexedDB ?? (typeof indexedDB > "u" ? void 0 : indexedDB);
  return n ? d(await a(u, n)) : null;
}
if (typeof window < "u") {
  const e = window;
  e.bitlogin ??= {}, typeof e.bitlogin.readCachedSession != "function" && (e.bitlogin.readCachedSession = f);
}
export {
  f as readCachedSession
};
