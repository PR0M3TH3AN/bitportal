// Somebody has the room open in the page that keeps the screen (/shell/), and a newer BitPortal goes out. The kit in the
// room says so and offers Refresh. Pressed, for real: which build is the room from afterwards, and which the page around
// it? Then the tab is loaded again, as a browser's own reload does it: is the page around new, and where do they stand?
//
// Written before the mend (2026-12-23), when two lines were red: "the page around it is the new one too", and standing
// where they stood after the tab's own reload. Since then also: one reload at the press and not two, the room still
// joined, the filled screen back at their first press, an old mark and a door taken after a reload restoring nothing, and
// coming back to the tab, which renews the room alone and has the page around say so.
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
setTimeout(() => { console.error("outer-page-refresh: over twelve minutes, stopped"); process.exit(2); }, 12 * 60_000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  let newer = false;
  const newVisit = async () => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => { if (location.origin === "https://portal.bitblocks.network") localStorage.setItem("bitpulse.usage.v1", "off"); });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1].id, true, ""])); } catch { /* not a word */ } }));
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
  return ctx;
  };
  const errors = [];
  const newPage = async (ctx) => { const p = await ctx.newPage(); p.on("pageerror", (e) => errors.push(String(e).slice(0, 200))); return p; };
  const ctx = await newVisit();
  const page = await newPage(ctx);
  const until = async (ask, ms) => { for (const end = Date.now() + ms; Date.now() < end; await new Promise((r) => setTimeout(r, 200))) { const got = await Promise.resolve().then(ask).catch(() => null); if (got) return got; } return null; };
  const room = () => page.frames().find((f) => { try { return f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const markOf = (frame) => frame.evaluate(() => document.querySelector('meta[name="nswp-build"]')?.content ?? "");
  const ready = (mark) => until(async () => (await room()?.evaluate(() => window.__bitportalTest?.state?.ready === true)) && (!mark || (await markOf(room())) === mark), 90_000);
  const where = () => room().evaluate(() => window.__bitportalTest.where());
  const near = (a, b) => !!a && !!b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.5;
  const loadedAs = () => room().evaluate(() => performance.getEntriesByType("navigation")[0]?.type ?? "");
  const shot = async (name) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `outer-page-${name}.png`) }); };

  /** A second visitor, in the room with everything put away. */
  const begin = async () => {
    const p = await newPage(await newVisit());
    await p.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60_000 });
    await until(() => p.frames().find((f) => f !== p.mainFrame() && f.url().includes("/walk/"))?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90_000);
    await p.waitForTimeout(3000);
    if (await p.locator(".shell-menu").getByRole("button", { name: "Close", exact: true }).first().isVisible().catch(() => false)) await p.keyboard.press("Escape");
    return p;
  };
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
  // The screen filled, as somebody might have it: at a press, by the menu's own button.
  const full = page.locator(".shell-menu").getByRole("button", { name: /full screen/i }).filter({ visible: true }).first();
  const pressOn = async (l) => { const b = await l.boundingBox().catch(() => null); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(1200); return !!b; };
  const filled = () => page.evaluate(() => !!document.fullscreenElement);
  await pressOn(full);
  const wasFilled = await filled();
  const joined = () => page.evaluate(() => window.__bitportalShell?.below?.world?.state?.room?.joined === true);
  const wasJoined = !!(await until(joined, 15_000));
  // Which page loads there are from here: the page around's own, and the room's.
  const loads = { around: 0, room: 0 };
  const counting = (r) => { if (!r.isNavigationRequest()) return; const p = new URL(r.url()).pathname; if (p.startsWith("/shell/")) loads.around++; else if (p.startsWith("/walk/")) loads.room++; };
  page.on("request", counting);
  // Pressed, and pressed again: the first asks "Refresh now?".
  for (let i = 0; i < 2; i++) await pressOn(refresh());
  const renewed = !!(await ready(NEW));
  check("pressed: the room is the new one", renewed, { room: await markOf(room()).catch(() => null) });
  check("and they stand where they stood", near(await until(where, 10_000), stood), { stood, now: await where().catch(() => null) });
  await page.waitForTimeout(4000);
  const outer = await markOf(page.mainFrame());
  check("the page around it is the new one too", outer === NEW, { around: outer === OLD ? "still the old one" : outer, sameLoad: await page.evaluate(() => window.__sameLoad === true) });
  check("one reload, not two: each page was loaded once", loads.around === 1 && loads.room === 1, loads);
  check("they were in the room, and are in it again", wasJoined && !!(await until(joined, 15_000)), { wasJoined });
  check("the microphone is still off: nobody turned it on", await page.evaluate(() => window.__bitportalShell.below.world.state.room.mic !== true));
  await page.mouse.click(900, 330);
  check("the screen was filled, and their first press fills it again", wasFilled && !!(await until(filled, 5000)), { wasFilled, now: await filled() });
  await shot("refreshed");
  await page.evaluate(() => document.exitFullscreen().catch(() => {}));

  // The browser's own reload.
  const before = await where().catch(() => null);
  await page.reload({ timeout: 60_000 });
  check("the tab loaded again: the page around is new, and the room is in it", !!(await ready(NEW)) && (await markOf(page.mainFrame())) === NEW, page.url());
  const after = await until(where, 10_000);
  console.log(`     the room in the reloaded tab was loaded as "${await loadedAs().catch(() => "?")}"`);
  check("the tab loaded again: they stand where they stood", near(after, before), { before, after, spawn });
  check("the mark is used up", (await room().evaluate(() => sessionStorage.getItem("nswp:reloaded"))) === null);

  // Another door after that reload: its entrance, nothing restored. The way the menu's own row takes, to Cyberspace and back.
  const go = async (path) => { await page.evaluate((p) => { document.getElementById("view").contentWindow.location.href = p; }, path); await page.waitForTimeout(1500); return until(async () => new URL(room().url()).pathname === path && (await room().evaluate(() => window.__bitportalTest?.state?.ready === true)), 90_000); };
  await go("/walk/cyberspace/");
  check("a door taken after the reload: the room they come to starts at its entrance", !!(await go("/walk/")) && near(await until(where, 10_000), spawn), { now: await where().catch(() => null), spawn });
  // A mark that has grown old restores nothing, and is gone.
  await room().evaluate(([x, z]) => window.__bitportalTest.teleport(x, z), [spawn[0] + 1.5, spawn[1] - 1.5]);
  await page.waitForTimeout(2500);
  await page.evaluate(() => sessionStorage.setItem("nswp:reloaded", JSON.stringify({ at: Math.floor(Date.now() / 1000) - 600, path: "/walk/" })));
  check("an old mark: the entrance, and the mark is gone", !!(await go("/walk/")) && near(await until(where, 10_000), spawn) && (await room().evaluate(() => sessionStorage.getItem("nswp:reloaded"))) === null, { now: await where().catch(() => null) });
  await ctx.close();

  // Coming back to the tab after an update, with nothing in hand: the room renews itself alone, as before, and then the page
  // around says that it is the old one. (A trial's browser never hides a tab: the pages are told so.)
  newer = false;
  const again = await begin();
  await again.waitForTimeout(36_000);
  const frames = async (on) => { for (const f of again.frames()) await f.evaluate((o) => { Object.defineProperty(document, "hidden", { configurable: true, get: () => o }); Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (o ? "hidden" : "visible") }); document.dispatchEvent(new Event("visibilitychange")); }, on).catch(() => {}); };
  await frames(true);
  newer = true;
  await again.waitForTimeout(2000);
  await frames(false);
  const inRoom = () => again.frames().find((f) => f !== again.mainFrame() && f.url().includes("/walk/"));
  const alone = await until(async () => (await markOf(inRoom())) === NEW, 60_000);
  check("coming back to the tab: the room renews itself, and the page around stays", !!alone && (await markOf(again.mainFrame())) === OLD, { room: await markOf(inRoom()).catch(() => null) });
  check("and the page around says once that a newer version is ready", !!(await until(() => again.getByText(/A newer version of BitPortal is ready/).filter({ visible: true }).first().isVisible(), 90_000)));
  // This visitor never asked for the whole screen. (The first did: that is a choice the kit keeps, in every world, until
  // they turn it off in the menu, so their first press fills it after any load, as it always has.)
  await again.reload({ timeout: 60_000 });
  const upAgain = await until(() => inRoom()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90_000);
  await again.waitForTimeout(3000);
  await again.mouse.click(900, 330);
  await again.waitForTimeout(1500);
  check("the tab loaded again by somebody who never filled the screen: their press doesn't fill it", !!upAgain && !(await again.evaluate(() => !!document.fullscreenElement)), { upAgain });
  // Refresh, pressed, and then "Cancel" where the browser asks about leaving: something of the page around asks (made up
  // here, a listener of the trial's own), the question itself is Chrome's. Nothing is loaded again, nothing is said of it,
  // and Refresh is there to be pressed as before.
  newer = false;
  const staying = await begin();
  const their = () => staying.frames().find((f) => f !== staying.mainFrame() && f.url().includes("/walk/"));
  // No press into the view first: it would take the mouse for looking round, and the presses on the bar would go there.
  await staying.evaluate(() => { window.__sameLoad = true; addEventListener("beforeunload", (e) => { e.preventDefault(); e.returnValue = ""; }); });
  await their().evaluate(() => { window.__sameLoad = true; });
  newer = true;
  let questions = 0, leave = false;
  staying.on("dialog", (d) => { questions++; void (leave ? d.accept() : d.dismiss()).catch(() => {}); });
  const theirKey = staying.locator(".shell-menu").getByRole("button", { name: /refresh/i }).filter({ visible: true }).first();
  const pressTheirs = async () => { const b = await theirKey.boundingBox().catch(() => null); if (b) await staying.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await staying.waitForTimeout(1200); };
  const stands = async (words) => { for (const f of staying.frames()) if (await f.getByText(words).filter({ visible: true }).first().isVisible().catch(() => false)) return true; return false; };
  const lit = !!(await until(() => theirKey.isVisible(), 100_000));
  await pressTheirs();
  await pressTheirs();
  // Longer than the page around waits before it says that it is still here.
  let told = false;
  for (const end = Date.now() + 15_000; Date.now() < end; await staying.waitForTimeout(200)) told ||= await stands(/World kept open/);
  const both = async () => (await staying.evaluate(() => window.__sameLoad === true)) && (await their().evaluate(() => window.__sameLoad === true));
  check("their presses reach the bar: the mouse isn't held by the view", await their().evaluate(() => !document.pointerLockElement));
  check("they chose to stay: neither page is loaded again, and nothing is said of it", lit && questions === 1 && !told && !!(await both()), { lit, questions, told, same: await both().catch(() => null) });
  await pressTheirs();
  const asksAgain = await stands(/Refresh now\?/);
  check("and Refresh isn't stuck: pressed again, it asks again", asksAgain && !(await stands(/Checking world/)), { asksAgain });
  if (process.env.SHOTS) await staying.screenshot({ path: join(process.env.SHOTS, "outer-page-stayed.png") });
  leave = true;
  await pressTheirs();
  check("this time they leave: both pages are the new ones", !!(await until(async () => (await markOf(staying.mainFrame())) === NEW && (await markOf(their())) === NEW, 60_000)), { questions });
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 400));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
