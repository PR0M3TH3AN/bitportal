// What finding out what the hands point at costs a frame in a headset: the page's own work a frame, without the drawing.
// It judges nothing; it measures a build, to be set beside another build measured the same way right after it:
//
//   npm run trial -- trials/hand-frames.mjs                       # this checkout's dist
//   HAND_FRAMES_DIST=/path/to/other/dist npm run trial -- trials/hand-frames.mjs
//
// The room, in a made-up headset (iwer), with the menu open and both hands pointed beside it, and with the menu closed.
// Taken with Chrome's own profiler, a look each 0.1 ms. "work" is all script but the drawing (three.js's `render`), idle
// time and garbage collection; "aiming" is the rays alone (three.js's `raycast` and what calls it). A share of a frame here
// says nothing of a Quest: the drawing is done in software. The difference between two builds, in ms, is what counts.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.HAND_FRAMES_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SECONDS = Number(process.env.SECONDS ?? 15);
const ROUNDS = Number(process.env.ROUNDS ?? 3);
setTimeout(() => { console.error("hand-frames: over ten minutes, stopped"); process.exit(2); }, 10 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 640, height: 400 }, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) return portal(route, url.pathname);
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const frame = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  const at = (fn, a) => frame().evaluate(fn, a);
  await page.goto(`${PORTAL}/walk/?xr=emulate`, { timeout: 120000 });
  if (!(await until(() => at(() => window.__bitportalTest?.state?.ready === true), 120000))) throw new Error("waited 120 s for the room, and it wasn't ready");
  await until(async () => {
    for (const f of page.frames()) for (const b of [f.locator("#nswp-enter-vr"), f.getByRole("button", { name: /Enter VR/ }).first()])
      if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
    return false;
  }, 30000);
  if (!(await until(() => at(() => window.__bitportalTest.state.xr === "presenting"), 30000))) throw new Error("the made-up headset didn't start");

  // Both hands to the side and down, well clear of the menu in front: at the floor.
  const aside = () => at(() => {
    const { left, right } = window.__bitportalTest.device.controllers;
    const turn = (c, yaw, pitch) => {
      const [a, b] = [yaw / 2, pitch / 2];
      c.quaternion.x = Math.cos(a) * Math.sin(b); c.quaternion.y = Math.sin(a) * Math.cos(b); c.quaternion.z = -Math.sin(a) * Math.sin(b); c.quaternion.w = Math.cos(a) * Math.cos(b);
    };
    turn(left, Math.PI / 3, -Math.PI / 6);
    turn(right, -Math.PI / 3, -Math.PI / 6);
  });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Profiler.enable");
  await cdp.send("Profiler.setSamplingInterval", { interval: 100 });
  /** Script's own time a frame, by what it was for. */
  const measure = async () => {
    await at(() => { window.__frames = 0; window.__counting = true; const next = () => { if (!window.__counting) return; window.__frames++; requestAnimationFrame(next); }; requestAnimationFrame(next); });
    await cdp.send("Profiler.start");
    await wait(SECONDS * 1000);
    const { profile } = await cdp.send("Profiler.stop");
    const frames = await at(() => { window.__counting = false; return window.__frames; });
    const byId = new Map(profile.nodes.map((n) => [n.id, { ...n, own: 0, kind: "work" }]));
    profile.samples.forEach((id, i) => { byId.get(id).own += (profile.timeDeltas[i] ?? 0) / 1000; });
    const sums = { work: 0, drawing: 0, aiming: 0, rest: 0 };
    const walk = (n, kind) => {
      const name = n.callFrame.functionName;
      const mine = /^\((program|idle|garbage collector)\)$/.test(name) ? "rest" : kind === "work" && /(^|\.)render$/.test(name) ? "drawing" : kind === "work" && /(^|\.)(raycast|intersectObjects?)$/.test(name) ? "aiming" : kind;
      sums[mine] += n.own;
      for (const c of n.children ?? []) walk(byId.get(c), mine);
    };
    walk(byId.get(profile.nodes[0].id), "work");
    const each = (n) => Math.round((n / Math.max(1, frames)) * 1000) / 1000;
    return { frames, work: each(sums.work + sums.aiming), aiming: each(sums.aiming), drawing: each(sums.drawing), rest: each(sums.rest) };
  };
  for (const open of [true, false]) {
    await at((open) => window.__bitportalTest.console.setOpen(open), open);
    await aside();
    await wait(4000);
    for (let n = 1; n <= ROUNDS; n++) {
      const got = await measure();
      const stands = await at(() => ({ open: window.__bitportalTest.console.open, xr: window.__bitportalTest.state.xr }));
      if (stands.open !== open || stands.xr !== "presenting") throw new Error(`the menu or the headset changed while measured: ${JSON.stringify(stands)}`);
      if (got.frames < 30) throw new Error(`only ${got.frames} frames in ${SECONDS} s: too few to measure`);
      if (!got.drawing) throw new Error("no drawing was told from the rest: the names in the build changed, so \"work\" means nothing");
      console.log(`menu ${open ? "open, both hands beside it" : "closed, both hands at the floor"}, round ${n}: ms a frame ${JSON.stringify(got)}`);
    }
  }
} finally {
  await browser.close();
}
