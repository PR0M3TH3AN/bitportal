// packages/sdk/src/reloaded.ts
var RELOADED_KEY = "nswp:reloaded";
var RELOADED_SEC = 60;
var secondsNow = () => Math.floor(Date.now() / 1e3);
function markReloaded(path, o = {}) {
  try {
    const storage = o.storage === void 0 ? sessionStorage : o.storage;
    storage?.setItem(RELOADED_KEY, JSON.stringify({ at: (o.now ?? secondsNow)(), path }));
    return !!storage;
  } catch {
    return false;
  }
}
function takeReloaded(path, o = {}) {
  try {
    const storage = o.storage === void 0 ? sessionStorage : o.storage;
    const kept = storage?.getItem(RELOADED_KEY);
    if (kept == null) return false;
    storage.removeItem(RELOADED_KEY);
    const mark = JSON.parse(kept);
    return mark?.path === path && typeof mark.at === "number" && Math.abs((o.now ?? secondsNow)() - mark.at) <= RELOADED_SEC;
  } catch {
    return false;
  }
}
var reloadedFromAround = typeof window !== "undefined" && typeof location !== "undefined" && window.parent !== window && takeReloaded(location.pathname);

export {
  markReloaded,
  reloadedFromAround
};
