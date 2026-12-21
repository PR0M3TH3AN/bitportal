// Pictures only, no checks (a throwaway branch): how a phone could arrive in the room, and what could stand on the
// horizon behind the arrival in Cyberspace. Sealed, software drawing. Pictures land in the folder it is run from.
import { start, S } from "./lib.mjs";
setTimeout(() => { console.error("over six minutes, stopped"); process.exit(2); }, 360_000).unref();
const test = (p, f, a) => p.evaluate(f, a);
const up = async (p, place) => { for (let i = 0; i < 300; i++) { if (await test(p, (w) => { const s = window.__bitportalTest?.state; return !!s?.ready && (!w || s.place === w); }, place).catch(() => false)) return; await p.waitForTimeout(200); } console.log("not up:", place ?? "room"); };
const phone = async () => {
  for (const wide of [false, true]) {
    const w = await start("phone"); const { p } = w;
    await p.goto(`${S}/walk/?plain=1${wide ? "&wide=1" : ""}`); await up(p); await p.waitForTimeout(6000);
    const tag = wide ? "wide" : "same";
    const doors = await test(p, () => window.__bitportalTest.doors());
    if (!wide) console.log("doors", JSON.stringify(doors).slice(0, 4000));
    await p.screenshot({ path: `phone-${tag}-now.png` });
    // Every 15 degrees round, small, to choose the turn from; then the chosen ones are named in the message with them.
    for (let d = -90; d <= 90; d += 15) { await test(p, (x) => window.__bitportalTest.face(x), d); await p.waitForTimeout(700); await p.screenshot({ path: `phone-${tag}-turn${d < 0 ? "m" : "p"}${Math.abs(d)}.png` }); }
    await w.b.close();
  }
};
const far = async (which) => {
  const w = await start("desk"); const { p } = w;
  await p.goto(`${S}/walk/cyberspace/?plain=1${which ? `&far=${which}` : ""}`); await up(p, "cyberspace"); await p.waitForTimeout(5000);
  const name = `far-${which || "now"}`;
  await test(p, () => window.__bitportalTest.face(180)); await p.waitForTimeout(1200); await p.screenshot({ path: `${name}-behind.png` });
  await test(p, () => window.__bitportalTest.face(120)); await p.waitForTimeout(1200); await p.screenshot({ path: `${name}-side.png` });
  await w.b.close();
};
await Promise.all([phone(), (async () => { for (const f of ["", "city", "planet", "sun"]) await far(f); })()]);
console.log("done"); process.exit(0);
