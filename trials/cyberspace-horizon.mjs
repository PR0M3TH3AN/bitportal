// The city on Cyberspace's horizon (src/walk/cyber-city.ts; the owner, 2026-12-21): what it looks like, and what it costs.
// Sealed: this checkout's build, no relay answers, nobody signed in.
//   - pictures at a desk and on a phone: as they arrive, turned round, and looking back from the far side of the crossing;
//   - in the made-up Quest 3: draws, triangles and frame times, facing the way they arrive and turned round to the city.
// The same trial measures a build without it, for before and after: BUILD=<that checkout's dist>. The browser draws in
// software, so a frame's time says how two builds compare on one machine, never what a Quest would do.
// Run: npm run build && SHOTS=<folder> npm run trial -- trials/cyberspace-horizon.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.BUILD ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const before = !!process.env.BUILD;
setTimeout(() => { console.log("FAIL the trial took more than five minutes"); process.exit(1); }, 300_000).unref();

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 400)}`}`);
};
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const DEVICES = {
  desk: { viewport: { width: 1280, height: 800 } },
  phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 },
  headset: { viewport: { width: 1100, height: 700 } },
};
async function visit(device) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...DEVICES[device] });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    return url.origin === PORTAL ? portal(route, url.pathname) : route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 30000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const ev = (fn, a) => page.evaluate(fn, a);
  await page.goto(`${PORTAL}/walk/cyberspace/?plain=1${device === "headset" ? "&xr=emulate" : ""}`, { timeout: 90000 });
  check(`${device}: Cyberspace is up`, !!(await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.cyberspace?.()?.inside === true), 90000)));
  const notice = page.locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  await page.waitForTimeout(4000);
  const shot = async (what) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `horizon-${before ? "before-" : ""}${device}-${what}.png`) }); };
  const face = async (d) => { await ev((d) => window.__bitportalTest.face(d), d); await page.waitForTimeout(900); };
  if (device !== "headset") {
    await shot("arriving");
    await face(180);
    await shot("behind");
    // The far side: on past the crossing's middle and its panel, a little way down the search hall, looking back.
    await ev(() => window.__bitportalTest.teleport(0, 594));
    await page.waitForTimeout(900);
    console.log(`     ${device}: looking back from ${JSON.stringify(await ev(() => window.__bitportalTest.where()))}`);
    await shot("from-far-side");
  } else {
    await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    await until(async () => {
      for (const b of [page.getByRole("button", { name: /Enter VR/ }).first(), page.locator("#nswp-enter-vr")]) {
        const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
        if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
      }
      return false;
    });
    check("headset: a real press on Enter VR starts a session", !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"))));
    await page.waitForTimeout(3000);
    const cost = async () => ev(async () => {
      const times = [];
      let last = 0;
      await new Promise((done) => { const next = (t) => { if (last) times.push(t - last); last = t; if (times.length < 90) requestAnimationFrame(next); else done(); }; requestAnimationFrame(next); });
      times.sort((a, b) => a - b);
      const info = window.__bitportalTest.renderInfo();
      return { calls: info.calls, triangles: info.triangles, geometries: info.geometries, medianMs: Math.round(times[45] * 10) / 10, slowTenthMs: Math.round(times[81] * 10) / 10 };
    });
    // Each way twice, turn about, so a machine that grows busier doesn't count against one of them.
    for (const round of [1, 2]) for (const [d, name] of [[0, "as they arrive"], [180, "turned to the horizon"]]) {
      await face(d);
      console.log(`     cost ${before ? "before" : "after"}, ${name}, round ${round}: ${JSON.stringify(await cost())}`);
    }
    await shot("vr-horizon");
  }
  check(`${device}: no page errors`, errors.length === 0, errors);
  await ctx.close();
}
try {
  // The two flat ones together; the headset alone, since it is timed.
  await Promise.all([visit("desk"), visit("phone")]);
  await visit("headset");
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${count} checks failed: ${fail.join("; ")}` : `\nall ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
