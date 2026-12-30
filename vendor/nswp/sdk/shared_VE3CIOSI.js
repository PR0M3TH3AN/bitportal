// packages/sdk/src/in-vr.ts
var vrNow = () => false;
var sayWhetherInVr = (fn) => void (vrNow = fn);
var pageInVr = () => vrNow();
function windowsShownInVr() {
  try {
    return globalThis.nswp?.can?.("windows") === true;
  } catch {
    return false;
  }
}

export {
  sayWhetherInVr,
  pageInVr,
  windowsShownInVr
};
