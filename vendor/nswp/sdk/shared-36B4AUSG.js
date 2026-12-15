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

export {
  barWheel,
  overWorld
};
