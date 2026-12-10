function a() {
  try {
    return typeof window < "u" && window.top !== window;
  } catch {
    return !0;
  }
}
function n() {
  return typeof document > "u" || !a() ? !1 : typeof document.requestStorageAccess == "function" && typeof navigator.userAgentData == "object" && navigator.userAgentData !== null;
}
function r(t) {
  const e = t;
  return e && typeof e.SharedWorker == "function" ? e : null;
}
async function u() {
  const t = document;
  try {
    if (await t.hasStorageAccess?.()) return !0;
  } catch {
  }
  try {
    return (await navigator.permissions?.query({ name: "storage-access" }))?.state === "granted";
  } catch {
    return !1;
  }
}
let c = null;
function s() {
  return c ??= (async () => {
    if (!n() || !await u()) return null;
    try {
      return r(await document.requestStorageAccess({ all: !0 }));
    } catch {
      return null;
    }
  })();
}
async function i() {
  return await o() !== null;
}
async function o() {
  if (!n()) return null;
  try {
    return r(await document.requestStorageAccess({ all: !0 }));
  } catch {
    return null;
  }
}
async function f() {
  return n() ? await s() ? "granted" : "ask" : "none";
}
export {
  i as a,
  o as b,
  f as c,
  s as g,
  n as s
};
