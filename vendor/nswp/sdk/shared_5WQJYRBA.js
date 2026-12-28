// packages/sdk/src/view-covers.ts
var sources = /* @__PURE__ */ new Map();
function addViewCover(source, kind = "page") {
  sources.set(source, kind);
  return () => void sources.delete(source);
}
function barsAtFoot() {
  if (typeof innerHeight !== "number") return 0;
  return Math.max(0, ...viewCovers(["bar"]).filter((c) => c.y + c.h >= innerHeight - 24 && c.y > innerHeight / 2).map((c) => Math.ceil(innerHeight - c.y)));
}
function keepAboveBars(apply) {
  let last = -1;
  const look = () => {
    const foot = barsAtFoot();
    if (foot !== last) apply(last = foot);
  };
  look();
  const every = typeof setInterval === "function" ? setInterval(look, 250) : null;
  return () => void (every && clearInterval(every));
}
function viewCovers(kinds) {
  const out = [];
  for (const [source, kind] of sources) {
    if (kinds ? !kinds.includes(kind) : kind === "card") continue;
    let boxes = [];
    try {
      boxes = source();
    } catch {
      boxes = [];
    }
    for (const b of boxes) if ([b.x, b.y, b.width, b.height].every(Number.isFinite) && b.width > 0 && b.height > 0) out.push({ x: b.x, y: b.y, w: b.width, h: b.height });
  }
  return out;
}

export {
  addViewCover,
  keepAboveBars,
  viewCovers
};
