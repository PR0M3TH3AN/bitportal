// The front page's picture and loop of Cyberspace (src/landing/index.html), made from this checkout's own build, as a
// visitor sees it: the search hall empty under "Search above", a search, the doors arriving as water with their soft
// pictures, and a slow walk between the glowing walls. Run on a maintainer's machine, never in a visitor's browser.
//
//   npm run build && node scripts/capture-landing.mjs
//
// Writes public/landing/cyberspace.webp (the still, shown first and alone under reduced motion or saving data) and
// public/landing/cyberspace.mp4 (the loop). The page's own words and controls are hidden for the picture: it is of the
// place. What is real: the build, the kit, the reference worlds' signed announcements and BitPortal's copies of their
// pictures, the keys typed. Made up: the relays (nothing but the starter set), BitLogin (a guest).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "../trials/served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(root, "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const OUT = join(root, "public", "landing");
const WORK = join(process.env.TMPDIR ?? "/tmp", `capture-landing-${process.pid}`);
mkdirSync(OUT, { recursive: true });
mkdirSync(WORK, { recursive: true });
const W = 1280;
const H = 720;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: W, height: H } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === "https://bitlogin.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
  const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  await until(async () => ((await ev(() => window.__bitportalTest.cyberspace?.()))?.inside ? true : null), 30000);
  await until(() => ev(() => window.__bitportalTest.cyberspace()?.halls?.feed?.settled), 30000);
  // The place alone: every word and control of the pages hidden, and kept hidden as more come. The canvas, whatever
  // holds it, the frame the room is in, and the search's own box (out of sight, but it takes the keys) stay.
  for (const f of page.frames())
    await f.evaluate(() => {
      const keep = (el) => el.tagName === "CANVAS" || el.tagName === "IFRAME" || el.tagName === "INPUT" || !!el.querySelector?.("canvas, iframe, input");
      const hide = (el) => { if (el instanceof HTMLElement && !keep(el)) el.style.setProperty("visibility", "hidden", "important"); };
      document.querySelectorAll("body *").forEach(hide);
      new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof HTMLElement) { hide(n); n.querySelectorAll("*").forEach(hide); } }))).observe(document.body, { childList: true, subtree: true });
    }).catch(() => {});
  // The loop's frames, as the browser draws them (its screencast): numbered, with the time each came.
  const cdp = await ctx.newCDPSession(page);
  const frames = [];
  let recording = false;
  cdp.on("Page.screencastFrame", (f) => {
    void cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    if (!recording) return;
    const file = join(WORK, `f${String(frames.length).padStart(5, "0")}.jpg`);
    writeFileSync(file, Buffer.from(f.data, "base64"));
    frames.push(f.metadata.timestamp);
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 90, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  const stand = (z) => ev((z) => { window.__bitportalTest.teleport(0, z); window.__bitportalTest.face(0); }, z);
  // At the box, looking down the empty search hall.
  await stand(603.4);
  await page.waitForTimeout(2500);
  recording = true;
  await page.waitForTimeout(1500);
  // The search: a press on the box, the keys, Enter.
  const box = await ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null);
  if (box) { await page.mouse.move(box[0], box[1]); await page.mouse.down(); await page.mouse.up(); }
  await page.waitForTimeout(300);
  await page.keyboard.type("the", { delay: 140 });
  await page.keyboard.press("Enter");
  // The doors arrive, then a slow walk in between the walls.
  await until(() => ev(() => window.__bitportalTest.cyberspace().halls.search?.settled), 20000);
  await page.waitForTimeout(800);
  for (let i = 0; i <= 60; i++) {
    await stand(603.4 - i * 0.12);
    await page.waitForTimeout(70);
    // The still: just past the box, the whole hall ahead.
    if (i === 30) { await page.waitForTimeout(600); await page.screenshot({ path: join(WORK, "searched.png") }); }
  }
  await page.waitForTimeout(600);
  recording = false;
  await cdp.send("Page.stopScreencast").catch(() => {});
  await page.close();
  await ctx.close();
  if (frames.length < 20) throw new Error(`too few frames: ${frames.length}`);
  // The pace the browser drew at, so the loop runs at the speed it was walked.
  const rate = Math.max(4, Math.min(30, (frames.length - 1) / (frames.at(-1) - frames[0])));
  console.log(`${frames.length} frames at ${rate.toFixed(1)} a second`);
  // The still: the hall found and walked into, its doors soft through water, the walls glowing.
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(WORK, "searched.png"), "-c:v", "libwebp", "-quality", "72", join(OUT, "cyberspace.webp")]);
  // The loop: from the empty hall to the walk, small and quiet (no sound track). The browser here draws a few frames a
  // second (its graphics are the processor's), so the frames between are made by following the motion, to 24 a second.
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", rate.toFixed(3), "-i", join(WORK, "f%05d.jpg"), "-an", "-vf", "scale=960:-2,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:vsbmc=1", "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p", "-crf", "30", "-preset", "slow", "-movflags", "+faststart", join(OUT, "cyberspace.mp4")]);
  for (const f of ["cyberspace.webp", "cyberspace.mp4"]) console.log(`${f}: ${Math.round(statSync(join(OUT, f)).size / 1024)} KB`);
} finally {
  await browser.close();
  rmSync(WORK, { recursive: true, force: true });
}
