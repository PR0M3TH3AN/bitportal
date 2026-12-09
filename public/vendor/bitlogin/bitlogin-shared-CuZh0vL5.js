const i = "bitlogin:close-worker", n = typeof globalThis.SharedWorkerGlobalScope == "function" && self instanceof globalThis.SharedWorkerGlobalScope;
let s = null;
const r = [], l = [];
let f = null;
n && self.addEventListener("connect", (e) => {
  const t = e.ports[0];
  if (t) {
    if (s) {
      t.close();
      return;
    }
    s = t, s.addEventListener("message", (o) => {
      if (o.data === i) {
        f?.(), s?.close(), self.close();
        return;
      }
      for (const a of r) a(o);
    }), s.start();
    for (const o of l.splice(0)) s.postMessage(o);
  }
});
function c(e) {
  if (!n) return self.postMessage(e);
  s ? s.postMessage(e) : l.push(e);
}
function u(e) {
  if (!n) return self.addEventListener("message", e);
  r.push(e);
}
function p(e) {
  f = e;
}
export {
  i as C,
  p as b,
  u as f,
  n as s,
  c as t
};
