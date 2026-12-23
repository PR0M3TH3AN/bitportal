// Somebody has the room open in the page that keeps the screen (/shell/), and a newer BitPortal goes out. The kit in the
// room says so and offers Refresh. Pressed, for real: which build is the room from afterwards, and which the page around
// it? Then the tab is loaded again, as a browser's own reload does it: is the page around new, and where do they stand?
//
// Written before any mend (2026-12-23): "the page around it is the new one too" is red until there is one, and the two
// lines on the tab's own reload say what a mend that reloads the page around has to look after.
//
// Real: this checkout's build under its built rules, every press. Made up: the newer version (the same files with another
// build's mark on every page and in /nswp-build.json), the relays (empty), BitLogin (blank: a guest), and the step to
// where they stand (the room's own trial hook).
//
//   npm run build && npm run trial -- trials/outer-page-refresh.mjs        SHOTS=<folder> for the pictures
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "nswp-build.json"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const OLD = JSON.parse(readFileSync(join(DIST, "nswp-build.json"), "utf8")).build;
const NEW = "0123456789abcdef".repeat(2);

const fail = [];
let total = 0;
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`); };
setTimeout(() => { console.error("outer-page-refresh: over eight minutes, stopped"); process.exit(2); }, 8 * 60_000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => { if (location.origin === "https://portal.bitblocks.network") localStorage.setItem("bitpulse.usage.v1", "off"); });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a word */ } }));
  let newer = false;
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) {
      if (!newer) return portal(route, u.pathname);
      // The newer version: the same files, another build's mark wherever the build wrote its own.
      return portal({ fulfill: (o) => route.fulfill(/html|json/.test(o.contentType ?? "") ? { ...o, body: String(o.body).replaceAll(OLD, NEW) } : o) }, u.pathname);
    }
    if (u.origin === ICE_FROM) return iceStandIn(route);
    return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(200)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got) return got; } return null; };
  const room = () => page.frames().find((f) => { try { return f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const markOf = (frame) => frame.evaluate(() => document.querySelector('meta[name="nswp-build"]')?.content ?? "");
  const ready = (mark) => until(async () => (await room()?.evaluate(() => window.__bitportalTest?.state?.ready === true)) && (!mark || (await markOf(room())) === mark), 90_000);
  const where = () => room().evaluate(() => window.__bitportalTest.where());
  const near = (a, b) => !!a && !!b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.5;
  const loadedAs = () => room().evaluate(() => performance.getEntriesByType("navigation")[0]?.type ?? "");
  const shot = async (name) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `outer-page-${name}.png`) }); };

  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60_000 });
  check("the room comes up in the page that keeps the screen, both from the same build", !!(await ready(OLD)) && (await markOf(page.mainFrame())) === OLD, page.url());
  await page.waitForTimeout(3000);
  // Somebody new gets the menu on You: put away with its own key, as they would.
  if (await page.locator(".shell-menu").getByRole("button", { name: "Close", exact: true }).first().isVisible().catch(() => false)) await page.keyboard.press("Escape");
  const spawn = await where();
  await room().evaluate(([x, z]) => window.__bitportalTest.teleport(x, z), [spawn[0] + 1.5, spawn[1] - 1.5]);
  await page.waitForTimeout(2500);
  const stood = await where();
  check("they stand somewhere else than where they came in", !near(stood, spawn), { spawn, stood });

  newer = true;
  await page.evaluate(() => { window.__sameLoad = true; });
  await room().evaluate(() => { window.__sameLoad = true; });
  const refresh = () => page.locator(".shell-menu").getByRole("button", { name: /refresh/i }).filter({ visible: true }).first();
  check("the kit offers Refresh on the bar", !!(await until(() => refresh().isVisible(), 150_000)), await page.locator(".shell-menu button:visible").allInnerTexts());
  await shot("offered");
  // Pressed, and pressed again: the first asks "Refresh now?".
  for (let i = 0; i < 2; i++) { const b = await refresh().boundingBox(); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(1500); }
  const renewed = !!(await ready(NEW));
  check("pressed: the room is the new one", renewed, { room: await markOf(room()).catch(() => null) });
  check("and they stand where they stood", near(await where().catch(() => null), stood), { stood, now: await where().catch(() => null) });
  await page.waitForTimeout(2000);
  const outer = await markOf(page.mainFrame());
  check("the page around it is the new one too", outer === NEW, { around: outer === OLD ? "still the old one" : outer, sameLoad: await page.evaluate(() => window.__sameLoad === true) });
  await shot("refreshed");

  // The browser's own reload, which is what somebody would have to do today.
  const before = await where().catch(() => null);
  await page.reload({ timeout: 60_000 });
  check("the tab loaded again: the page around is new, and the room is in it", !!(await ready(NEW)) && (await markOf(page.mainFrame())) === NEW, page.url());
  const after = await until(where, 10_000);
  console.log(`     the room in the reloaded tab was loaded as "${await loadedAs().catch(() => "?")}"`);
  check("the tab loaded again: they stand where they stood", near(after, before), { before, after, spawn });
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 400));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
