function h() {
  try {
    return typeof window < "u" && window.top !== window;
  } catch {
    return !0;
  }
}
function i() {
  return typeof document > "u" || !h() ? !1 : typeof document.requestStorageAccess == "function" && typeof navigator.userAgentData == "object" && navigator.userAgentData !== null;
}
function w(e) {
  const t = e;
  return t && typeof t.SharedWorker == "function" ? t : null;
}
async function y() {
  const e = document;
  try {
    if (await e.hasStorageAccess?.()) return !0;
  } catch {
  }
  try {
    return (await navigator.permissions?.query({ name: "storage-access" }))?.state === "granted";
  } catch {
    return !1;
  }
}
let v = null;
function g() {
  return v ??= (async () => {
    if (!i() || !await y()) return null;
    try {
      return w(await document.requestStorageAccess({ all: !0 }));
    } catch {
      return null;
    }
  })();
}
async function p() {
  return await A() !== null;
}
async function A() {
  if (!i()) return null;
  try {
    return w(await document.requestStorageAccess({ all: !0 }));
  } catch {
    return null;
  }
}
async function q() {
  return i() ? await g() ? "granted" : await y() ? "none" : "ask" : "none";
}
const s = "bitlogin:payment:v1", S = 9e4, k = 1e4;
async function o() {
  return (await g().catch(() => null))?.locks ?? (typeof navigator > "u" ? null : navigator.locks ?? null);
}
async function T() {
  const e = await o();
  return e ? new Promise((t) => {
    e.request(s, { mode: "shared", ifAvailable: !0 }, (n) => n ? new Promise((r) => t(() => r())) : void t(null)).catch(() => t(() => {
    }));
  }) : () => {
  };
}
async function b() {
  return !!(await (await o())?.query?.().catch(() => null))?.pending?.some((n) => n.name === s && n.mode === "exclusive");
}
async function P() {
  return !!(await (await o())?.query?.().catch(() => null))?.held?.some((n) => n.name === s && n.mode === "shared");
}
async function _(e, t = {}) {
  const n = await o();
  if (!n) return e();
  let r = !1;
  const c = () => (r = !0, e());
  try {
    const a = await n.request(s, { mode: "exclusive", ifAvailable: !0 }, async (u) => u ? { done: await c() } : null);
    if (a) return a.done;
  } catch (a) {
    if (r) throw a;
    return c();
  }
  t.waiting?.();
  const l = async () => {
    let a;
    const u = new Promise((m) => a = setTimeout(m, t.saveMs ?? k));
    await Promise.race([Promise.resolve(t.save?.()).catch(() => {
    }), u]), clearTimeout(a);
  }, f = new AbortController(), d = setTimeout(() => f.abort(), t.waitMs ?? S);
  try {
    return await n.request(s, { mode: "exclusive", signal: f.signal }, async () => (clearTimeout(d), await l(), c()));
  } catch (a) {
    if (r) throw a;
    return await l(), c();
  } finally {
    clearTimeout(d);
  }
}
export {
  S,
  k as a,
  p as b,
  A as c,
  _ as d,
  P as e,
  i as f,
  g,
  b as l,
  T as p,
  q as s
};
