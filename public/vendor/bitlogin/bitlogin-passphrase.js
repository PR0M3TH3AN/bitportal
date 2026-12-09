import { r as i } from "./bitlogin-shared-PTIqjWaJ.js";
import { e as a, E as p } from "./bitlogin-shared-zfPpCngK.js";
const c = 6, n = 64;
function h(s = c) {
  const r = a(), e = [];
  for (let t = 0; t < s; t++)
    e.push(r[i(r.length)]);
  const o = s * p;
  if (o < n)
    throw new Error(`Passphrase of ${s} words provides only ~${o.toFixed(1)} bits; must exceed ${n}.`);
  return { kind: "passphrase", secret: e.join(" "), entropyBits: o };
}
export {
  h as generatePassphrase
};
