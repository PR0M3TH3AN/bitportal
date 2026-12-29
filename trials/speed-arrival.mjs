// node trials/speed-arrival.mjs <dist> <out> desk|headset
// Same machine and serving rules on both revisions. Routed responses have no HTTP cache.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { SEALED } from "./sealed.mjs";
import { ICE_FROM, iceStandIn, SIGN_IN_ORIGIN, servedFrom } from "./served.mjs";
import { PORTAL, room } from "./room-checks.mjs";

const [dist, out, mode] = process.argv.slice(2);
if (!dist || !out || !["desk", "headset"].includes(mode)) throw Error("Expected <dist> <out> desk|headset");
mkdirSync(out, { recursive: true });
// SPEED_MENDS=1 exercises the plain reset and the old hash link with an absent shell opening script.
const mends = process.env.SPEED_MENDS === "1";
const result = { mode, mends, visits: [], errors: [] };
const save = () => writeFileSync(join(out, "arrival-" + mode + ".json"), JSON.stringify(result, null, 2));
const timer = setTimeout(() => {
  result.errors.push("Trial exceeded 185 seconds");
  save();
  process.exit(1);
}, 185000);
const serve = servedFrom(resolve(dist));
let browser;
try {
  const sdk = process.env.NSWP ?? process.env.HOME + "/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-";
  const { chromium } = await import(sdk + "/node_modules/playwright-core/index.mjs");
  browser = await chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  for (const place of ["room", "cyberspace"]) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, ignoreHTTPSErrors: true });
    await ctx.routeWebSocket(/^wss?:/, ws => ws.onMessage(raw => {
      const msg = JSON.parse(raw);
      if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]]));
      if (msg[0] === "EVENT") ws.send(JSON.stringify(["OK", msg[1].id, true, ""]));
    }));
    let omitted = false;
    await ctx.route("**/*", route => {
      const url = new URL(route.request().url());
      if (["data:", "blob:"].includes(url.protocol)) return route.continue();
      if (url.origin === ICE_FROM) return iceStandIn(route);
      if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>Offline</title>" });
      if (mends && place === "cyberspace" && url.href === PORTAL + "/opening.js" && route.request().frame().url().startsWith(PORTAL + "/shell/")) {
        omitted = true;
        return route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
      }
      if (url.origin === PORTAL) return serve(route, url.pathname);
      return route.abort();
    });
    await ctx.addInitScript(origin => {
      if (location.origin !== origin) return;
      if (top === window && location.pathname.startsWith("/walk/")) sessionStorage.setItem("trial-start", String(performance.timeOrigin));
      performance.setResourceTimingBufferSize(1500);
    }, PORTAL);
    if (mends) await ctx.addInitScript(origin => {
      if (location.origin !== origin) return;
      if (window === top && location.pathname === "/walk/" && location.search.includes("plain=0")) sessionStorage.setItem("bitportal:plain", "1");
      new MutationObserver(changes => {
        for (const change of changes) {
          if (change.target.id !== "opening-aloud" || !change.target.textContent) continue;
          const writes = JSON.parse(sessionStorage.getItem("trial-status") ?? "[]");
          writes.push(change.target.textContent);
          sessionStorage.setItem("trial-status", JSON.stringify(writes));
        }
      }).observe(document, { childList: true, subtree: true });
    }, PORTAL);
    const page = await ctx.newPage();
    page.setDefaultTimeout(12000);
    const visit = { place, startedBeforeShell: 0, finishedBeforeShell: 0 };
    result.visits.push(visit);
    const shot = name => page.screenshot({ path: join(out, [mode, place, name].join("-") + ".png") });
    page.on("pageerror", e => result.errors.push(e.message));
    page.on("console", msg => { if (msg.type() === "error") result.errors.push(msg.text()); });
    const began = performance.now();
    page.on("request", req => {
      const path = new URL(req.url()).pathname;
      if (path === "/shell/" && req.isNavigationRequest()) visit.shellRequestMs ??= performance.now() - began;
      if (path === "/feed-worker.js") visit.firstRankingRequestMs ??= performance.now() - began;
      if (path.startsWith("/chunks/cyberspace-")) visit.cyberspaceRequestMs ??= performance.now() - began;
      if (visit.shellRequestMs == null && path.endsWith(".js")) visit.startedBeforeShell++;
    });
    page.on("requestfinished", req => {
      if (visit.shellRequestMs == null && new URL(req.url()).pathname.endsWith(".js")) visit.finishedBeforeShell++;
    });
    const path = place === "room" || mends ? "/walk/" : "/walk/cyberspace/";
    const entry = new URL(path, PORTAL);
    if (mode === "headset") entry.searchParams.set("xr", "emulate");
    if (mends && place === "room") entry.searchParams.set("plain", "0");
    if (mends && place === "cyberspace") entry.hash = "cyberspace&q=old+dog";
    await page.goto(entry.href, { waitUntil: "commit" });
    await page.waitForURL(PORTAL + "/shell/**", { waitUntil: "commit", timeout: 30000 });
    const frame = room(page) === page.mainFrame() ? await page.waitForEvent("framenavigated", {
      predicate: f => f.url().startsWith(PORTAL + path), timeout: 30000,
    }) : room(page);
    await frame.waitForFunction(cyber => {
      const h = window.__bitportalTest;
      return h?.state.ready && h.state.firstPicture?.picture != null && h.crossing() === "none" && !!h.cyberspace()?.inside === cyber;
    }, place === "cyberspace", { timeout: 50000 });
    Object.assign(visit, await frame.evaluate(() => {
      const h = window.__bitportalTest, { picture } = h.state.firstPicture;
      const scripts = performance.getEntriesByType("resource").filter(r => r.startTime <= picture && new URL(r.name).pathname.endsWith(".js"));
      return {
        navigationToPictureMs: performance.timeOrigin - Number(sessionStorage.getItem("trial-start")) + picture,
        frameToPictureMs: picture, pressables: h.pressables().length, scriptsStarted: scripts.length,
        decodedBytesByPicture: scripts.reduce((sum, r) => sum + (r.responseEnd <= picture ? r.decodedBodySize : 0), 0),
        requests: scripts.map(r => ({ path: new URL(r.name).pathname, start: r.startTime, end: r.responseEnd })),
      };
    }));
    if (mends) {
      await page.waitForTimeout(200);
      visit.status = await page.evaluate(() => JSON.parse(sessionStorage.getItem("trial-status") ?? "[]"));
      const expected = place === "room" ? "Opening your room" : "Opening Cyberspace";
      if (omitted !== (place === "cyberspace") || visit.status.length !== 1 || visit.status[0] !== expected) throw Error("Wrong opening announcement");
    }
    const cyber = visit.requests.find(r => r.path.startsWith("/chunks/cyberspace-"));
    if (!visit.pressables || !!cyber !== (place === "cyberspace")) throw Error("Unexpected first picture or module");
    const menu = page.locator(".shell-menu");
    const bar = menu.getByRole("button", { name: /^Menu/ }).first();
    await Promise.all([shot("arrival"), bar.waitFor().then(() => { visit.menuVisibleMs = performance.now() - began; })]);
    await bar.click();
    const tab = menu.getByRole("tab", { name: /^BitAgents/ }).first();
    await tab.waitFor();
    const asked = performance.now();
    await tab.click();
    await page.getByText(/Sign in to see the Claude Code and Codex sessions on your computers/).first().waitFor();
    visit.tabPressToContentMs = performance.now() - asked;
    await shot("agents");
    if (mode === "headset") {
      await page.keyboard.press("Escape");
      await frame.evaluate(() => window.__bitportalTest.hud.setOpen(true, "view"));
      const end = Date.now() + 12000;
      let pressed = false;
      while (!pressed && Date.now() < end) {
        for (const f of page.frames()) {
          const button = f.getByRole("button", { name: /Enter VR/ }).or(f.locator("#nswp-enter-vr")).first();
          if (!await button.isVisible()) continue;
          await button.click();
          pressed = true;
          break;
        }
        if (!pressed) await page.waitForTimeout(125);
      }
      if (!pressed) throw Error("Missing Enter VR control");
      await frame.waitForFunction(() => window.__bitportalTest.state.xr === "presenting", null, { timeout: 20000 });
      await shot("headset");
    }
    await ctx.close();
    save();
  }
  if (result.errors.length) throw Error("Console or page errors");
} catch (e) {
  result.errors.push(String(e));
  throw e;
} finally {
  save();
  await browser?.close();
  clearTimeout(timer);
}
