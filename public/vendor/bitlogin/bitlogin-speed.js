import "./bitlogin-shared-CsT30SkX.js";
import { d as i, a as c } from "./bitlogin-shared-CXbqrlGD.js";
import { P as f } from "./bitlogin-shared-CZB8sVaI.js";
const s = (o) => crypto.getRandomValues(new Uint8Array(o)), t = {
  signIn: () => c(s(32), s(16)),
  pairing: () => i(s(5), s(32), f)
};
self.addEventListener("message", async (o) => {
  const r = o.data;
  if (!r || r.t !== "run") return;
  const a = typeof r.rounds == "number" && Number.isInteger(r.rounds) && r.rounds >= 1 && r.rounds <= 5 ? r.rounds : 3;
  try {
    for (let e = 0; e < a; e++)
      for (const n of Object.keys(t)) {
        const d = performance.now();
        await t[n](), self.postMessage({ t: "result", which: n, ms: Math.round(performance.now() - d) });
      }
    self.postMessage({ t: "done" });
  } catch (e) {
    self.postMessage({ t: "failed", why: e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error" });
  }
});
