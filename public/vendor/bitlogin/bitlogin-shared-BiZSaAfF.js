function h() {
  try {
    return typeof window < "u" && window.top !== window;
  } catch {
    return !0;
  }
}
function l() {
  return typeof document > "u" || !h() ? !1 : typeof document.requestStorageAccess == "function" && typeof navigator.userAgentData == "object" && navigator.userAgentData !== null;
}
function y(n) {
  const e = n;
  return e && typeof e.SharedWorker == "function" ? e : null;
}
async function g() {
  const n = document;
  try {
    if (await n.hasStorageAccess?.()) return !0;
  } catch {
  }
  try {
    return (await navigator.permissions?.query({ name: "storage-access" }))?.state === "granted";
  } catch {
    return !1;
  }
}
let v = null;
function f() {
  return v ??= (async () => {
    if (!l() || !await g()) return null;
    try {
      return y(await document.requestStorageAccess({ all: !0 }));
    } catch {
      return null;
    }
  })();
}
async function b() {
  return await S() !== null;
}
async function S() {
  if (!l()) return null;
  try {
    return y(await document.requestStorageAccess({ all: !0 }));
  } catch {
    return null;
  }
}
async function T() {
  return l() ? await f() ? "granted" : await g() ? "none" : "ask" : "none";
}
const p = 1e3;
async function q(n = globalThis.indexedDB) {
  return await f().catch(() => null) ? !0 : new Promise((e) => {
    setTimeout(() => e(!0), p);
    try {
      if (!n) return e(!1);
      const t = n.open("bitlogin-kept-check", 1);
      t.onupgradeneeded = () => t.result.createObjectStore("s"), t.onerror = () => e(!1), t.onsuccess = () => {
        const s = t.result, c = (a) => (s.close(), e(a));
        try {
          const a = s.transaction("s", "readwrite");
          a.objectStore("s").put(1, "k"), a.oncomplete = () => c(!0), a.onerror = a.onabort = () => c(!1);
        } catch {
          c(!1);
        }
      };
    } catch {
      e(!1);
    }
  });
}
const o = "bitlogin:payment:v1", k = 9e4, A = 1e4;
async function u() {
  return (await f().catch(() => null))?.locks ?? (typeof navigator > "u" ? null : navigator.locks ?? null);
}
async function P() {
  const n = await u();
  return n ? new Promise((e) => {
    n.request(o, { mode: "shared", ifAvailable: !0 }, (t) => t ? new Promise((s) => e(() => s())) : void e(null)).catch(() => e(() => {
    }));
  }) : () => {
  };
}
async function _() {
  return !!(await (await u())?.query?.().catch(() => null))?.pending?.some((t) => t.name === o && t.mode === "exclusive");
}
async function x() {
  return !!(await (await u())?.query?.().catch(() => null))?.held?.some((t) => t.name === o && t.mode === "shared");
}
async function M(n, e = {}) {
  const t = await u();
  if (!t) return n();
  let s = !1;
  const c = () => (s = !0, n());
  try {
    const r = await t.request(o, { mode: "exclusive", ifAvailable: !0 }, async (i) => i ? { done: await c() } : null);
    if (r) return r.done;
  } catch (r) {
    if (s) throw r;
    return c();
  }
  e.waiting?.();
  const a = async () => {
    let r;
    const i = new Promise((m) => r = setTimeout(m, e.saveMs ?? A));
    await Promise.race([Promise.resolve(e.save?.()).catch(() => {
    }), i]), clearTimeout(r);
  }, d = new AbortController(), w = setTimeout(() => d.abort(), e.waitMs ?? k);
  try {
    return await t.request(o, { mode: "exclusive", signal: d.signal }, async () => (clearTimeout(w), await a(), c()));
  } catch (r) {
    if (s) throw r;
    return await a(), c();
  } finally {
    clearTimeout(w);
  }
}
export {
  k as S,
  A as a,
  b,
  q as c,
  S as d,
  M as e,
  x as f,
  f as g,
  l as h,
  _ as l,
  P as p,
  T as s
};
