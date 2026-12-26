import {
  reloadedFromAround
} from "./shared-QJXX5VPY.js";

// packages/sdk/src/stay.ts
var finite = (n) => typeof n === "number" && Number.isFinite(n);
function cleanStood(input, now, maxAgeSec = 12 * 3600) {
  if (!input || typeof input !== "object") return null;
  const s = input;
  if (!finite(s.x) || !finite(s.z) || !finite(s.yaw) || !finite(s.at)) return null;
  if (Math.abs(s.x) > 1e4 || Math.abs(s.z) > 1e4) return null;
  if (s.at > now + 60 || now - s.at > maxAgeSec) return null;
  const y = finite(s.y) && Math.abs(s.y) <= 1e3 ? { y: s.y } : {};
  return { x: s.x, ...y, z: s.z, yaw: (s.yaw % 360 + 360) % 360, headset: s.headset === true, at: s.at };
}
var STAY_BACK_SEC = 30 * 60;
var pathNow = () => typeof location === "undefined" ? "" : location.pathname;
var sessionOrNull = () => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};
function markComingBack(o = {}) {
  const storage = o.storage === void 0 ? sessionOrNull() : o.storage;
  try {
    storage?.setItem(`nswp:stood-back:${o.name ?? pathNow()}`, String((o.now ?? (() => Math.floor(Date.now() / 1e3)))()));
  } catch {
  }
}
var JUST_MARKED_SEC = 20;
function goingToComeBack(o = {}) {
  const storage = o.storage === void 0 ? sessionOrNull() : o.storage;
  try {
    const marked = Number(storage?.getItem(`nswp:stood-back:${o.name ?? pathNow()}`) ?? NaN);
    return Math.abs((o.now ?? (() => Math.floor(Date.now() / 1e3)))() - marked) <= JUST_MARKED_SEC;
  } catch {
    return false;
  }
}
function stayedAfterAll(why) {
  if (why === "unanswered") return;
  try {
    sessionOrNull()?.removeItem(`nswp:stood-back:${pathNow()}`);
  } catch {
  }
}
function wasRefreshed() {
  if (reloadedFromAround) return true;
  try {
    const nav = performance.getEntriesByType("navigation")[0];
    return nav?.type === "reload";
  } catch {
    return false;
  }
}
function createStay(o = {}) {
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  let storage = null;
  try {
    storage = o.storage === void 0 ? sessionStorage : o.storage;
  } catch {
  }
  const key = `nswp:stood:${o.name ?? pathNow()}`;
  const backKey = `nswp:stood-back:${o.name ?? pathNow()}`;
  let cameBack = false;
  try {
    const marked = Number(storage?.getItem(backKey));
    if (storage?.getItem(backKey) != null) storage.removeItem(backKey);
    cameBack = Number.isFinite(marked) && marked > 0 && marked <= now() + 60 && now() - marked <= STAY_BACK_SEC;
  } catch {
  }
  let before = null;
  if (cameBack || (o.refreshed ?? wasRefreshed())) {
    try {
      before = cleanStood(JSON.parse(storage?.getItem(key) ?? "null"), now());
    } catch {
    }
  }
  if (!before) cameBack = false;
  return {
    before,
    cameBack,
    keep(s) {
      const stood = cleanStood({ ...s, at: now() }, now());
      if (!stood) return;
      try {
        storage?.setItem(key, JSON.stringify(stood));
      } catch {
      }
    },
    clear() {
      try {
        storage?.removeItem(key);
      } catch {
      }
    }
  };
}

export {
  STAY_BACK_SEC,
  markComingBack,
  goingToComeBack,
  stayedAfterAll,
  wasRefreshed,
  createStay
};
