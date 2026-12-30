// packages/sdk/src/ui/bar-wheel.ts
function barWheel() {
  let amount = 0, last = -Infinity;
  return (e) => {
    if (e.defaultPrevented || e.buttons || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || !Number.isFinite(e.deltaY)) return 0;
    if (e.timeStamp - last > 180 || amount * e.deltaY < 0) amount = 0;
    last = e.timeStamp;
    amount += e.deltaMode === 0 ? e.deltaY : Math.sign(e.deltaY) * 48;
    if (Math.abs(amount) < 40) return 0;
    amount = 0;
    return e.deltaY < 0 ? -1 : 1;
  };
}
var overWorld = (e) => {
  const el = e.composedPath()[0];
  return el?.tagName === "CANVAS" || el?.tagName === "BODY";
};

// packages/sdk/src/ui/menu-key.ts
function menuKeySaid(view, now) {
  if (!now.mouse || now.open) return { menu: "", quiet: "" };
  const quiet = "~";
  if (view.keys.menu) return { menu: view.keys.menu.toUpperCase(), quiet };
  return { menu: !view.world?.toggle ? "Esc" : now.up ? "" : "~", quiet };
}
var pageHoldsMouse = () => typeof document !== "undefined" && !!document.pointerLockElement;

// packages/sdk/src/ui/bar-cover.ts
function edgesCovered(mark, bar, high) {
  const laidOut = (b) => b.width > 0 && b.height > 0;
  return { top: laidOut(mark) ? Math.max(0, Math.round(mark.bottom)) : 0, bottom: laidOut(bar) ? Math.max(0, Math.round(high - bar.top)) : 0, left: 0, right: 0 };
}
var coverHearers = /* @__PURE__ */ new WeakMap();
function onCoverChange(menu, fn) {
  if (!menu) return () => {
  };
  const fns = coverHearers.get(menu) ?? /* @__PURE__ */ new Set();
  coverHearers.set(menu, fns.add(fn));
  return () => void fns.delete(fn);
}
function coverMayHaveChanged(menu) {
  for (const fn of [...menu && coverHearers.get(menu) || []]) fn();
}
function watchCover(menu, parts) {
  const watch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => coverMayHaveChanged(menu));
  for (const part of parts) watch?.observe(part);
  return {
    unsized(part) {
      watch?.unobserve(part);
      watch?.observe(part);
    },
    stop: () => watch?.disconnect()
  };
}

export {
  barWheel,
  overWorld,
  menuKeySaid,
  pageHoldsMouse,
  edgesCovered,
  onCoverChange,
  coverMayHaveChanged,
  watchCover
};
