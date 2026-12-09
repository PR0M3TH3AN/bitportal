function f() {
  const n = globalThis.crypto;
  if (!n || typeof n.getRandomValues != "function")
    throw new Error("No cryptographically secure random source available in this environment.");
  return n;
}
function o(n) {
  const t = new Uint8Array(n);
  return f().getRandomValues(t), t;
}
function s() {
  return o(16);
}
function i() {
  return o(12);
}
function d() {
  return o(16);
}
function l(n) {
  if (!Number.isInteger(n) || n <= 0 || n > 4294967296)
    throw new Error("randomUniformInt: maxExclusive must be an integer in (0, 2^32].");
  const t = n <= 256 ? 1 : n <= 65536 ? 2 : 4, e = 256 ** t, a = e - e % n;
  for (; ; ) {
    const u = o(t);
    let r = 0;
    for (const c of u)
      r = r * 256 + c;
    if (r < a)
      return r % n;
  }
}
function m(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
export {
  o as a,
  i as b,
  s as c,
  d,
  m as g,
  l as r
};
