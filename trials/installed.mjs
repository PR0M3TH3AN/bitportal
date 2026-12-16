// BitPortal added to a home screen (public/manifest.webmanifest; the orchestrator, 2026-12-09: "Add BitPortal to the
// home screen ... it opens full screen on a phone, with no browser bar over the world"). The one way it could be worse
// than a tab: something that leaves the app's scope ("/" at the portal) or opens a window of its own lands in an
// outside browser tab. So, in a real Chrome at a desk, a guest, every press real, as the installed app opens:
//   - the manifest: Chrome reads it with no errors, names it BitPortal, and finds nothing that stops an install but
//     what a test browser can't be (incognito, no service worker);
//   - opened at its start ("/"), into Cyberspace by the front page's own "Enter Cyberspace", and Home to the room
//     (Chrome in a test can't be shown as an installed app is: the app's window is a tab here, the same pages);
//   - the sign-in panel opens from the menu's You and closes;
//   - a door to a world (The Grove's address, a stand-in page) loads in the frame of the page that keeps the screen;
//   - Home comes back to the room;
//   - Enter VR (the made-up headset) presents.
// All along: no new window or tab opens, and the tab itself never leaves the portal.
// Then on a phone (a phone's screen and touch, every press a tap): from the front page's "Sign in", the menu's Sign in
// row opens BitLogin's panel over the app, on the screen, and no window; a tap beside it closes it.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit. Made up: the relays,
// BitLogin (a blank page), the world's page, the headset (iwer). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/installed.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.INSTALLED_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("installed: over six minutes, stopped: something waited with no end");
  process.exit(2);
}, 6 * 60 * 1000).unref();

const T = Math.floor(Date.now() / 1000) - 600;
const GROVE = "https://grove.bitblocks.network";
const key = Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 70 : j === 31 ? 5 : 9));
const WORLD = core.finalizeEvent(core.buildWorldEvent({ d: "grove", title: "Grove stand-in", summary: "Somewhere to walk about in.", url: `${GROVE}/`, topics: ["walk"], createdAt: T }), key);
const MANIFEST = { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLD.pubkey]: { worlds: ["grove"] } }, worlds: { grove: { entry: { url: `${GROVE}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] };
const airlock = core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLD.pubkey, identifier: "grove", relays: ["wss://nos.lol"] }), url: `${GROVE}/` });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
const worldPage = `<!doctype html><meta charset="utf-8"><title>Grove stand-in</title><h1>Grove stand-in</h1><script>parent.postMessage({ nswp: "here", at: "/", menu: ${core.MENU_VERSION} }, "*");</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  /** Everything a context reaches answered here: the relays, the world, BitLogin, and the portal from this build. */
  const sealed = async (ctx) => {
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of [...LISTS, WORLD]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === GROVE && url.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(MANIFEST) });
    if (url.origin === GROVE) return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL}` }, body: worldPage });
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  return ctx;
  };
  const ctx = await sealed(await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" }));
  const page = await ctx.newPage();
  // Anything that opens a window or tab of its own (after the app's own), and every place the tab itself goes.
  const opened = [];
  ctx.on("page", (p) => opened.push(p));
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const went = [];
  page.on("framenavigated", (f) => { if (f === page.mainFrame()) went.push(f.url()); });
  const cdp = await ctx.newCDPSession(page);
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const hud = page.locator(".shell-menu nswp-hud");
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const frameAt = (origin) => page.frames().find((f) => { try { return new URL(f.url()).origin === origin; } catch { return false; } });
  /** A real press at the middle of a thing, once it stands still there. */
  const press = async (locator) => {
    let was = "";
    let box = null;
    for (let n = 0; n < 24; n++) {
      box = await locator.boundingBox().catch(() => null);
      const at = box ? `${Math.round(box.x)},${Math.round(box.y)}` : "";
      if (box && at === was) break;
      was = at;
      await wait(200);
    }
    if (!box) throw new Error(`${locator} isn't there to press`);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await wait(350);
  };

  // ---- Opened at its start.
  await page.goto(`${PORTAL}/`, { timeout: 120000 });
  const manifest = await cdp.send("Page.getAppManifest").catch((e) => ({ failed: String(e) }));
  const parsed = (() => { try { return JSON.parse(manifest.data ?? "null"); } catch { return null; } })();
  check("Chrome reads the manifest the page links to, with no errors, named BitPortal, full screen from /", new URL(manifest.url || "https://x/").pathname === "/manifest.webmanifest" && (manifest.errors ?? []).length === 0 && parsed?.name === "BitPortal" && parsed?.short_name === "BitPortal" && parsed?.start_url === "/" && parsed?.scope === "/" && parsed?.display === "fullscreen", { url: manifest.url, errors: manifest.errors, parsed });
  const installable = await cdp.send("Page.getInstallabilityErrors").catch((e) => ({ failed: String(e) }));
  // What only a test browser says: a fresh profile is incognito to Chrome, and a page answered by the trial itself (not
  // over a connection Chrome made and checked) isn't counted a secure origin. The live portal is served over https.
  const stops = (installable.installabilityErrors ?? []).map((e) => e.errorId).filter((id) => !["in-incognito", "not-from-secure-origin"].includes(id));
  check("Chrome finds nothing in the manifest or its icons that stops an install", !installable.failed && stops.length === 0, installable);
  // Its headers: the type and the content rules as served, and its cache as the build writes it (trials/served.mjs
  // leaves caching out of what it serves).
  const types = await page.evaluate(async () => { const r = await fetch("/manifest.webmanifest"); return { type: r.headers.get("content-type"), csp: !!r.headers.get("content-security-policy") }; });
  const caches = (JSON.parse(readFileSync(join(DIST, "vercel.json"), "utf8")).headers ?? []).filter((r) => new RegExp(`^${r.source}$`).test("/manifest.webmanifest")).flatMap((r) => r.headers.filter((h) => /^cache-control$/i.test(h.key)).map((h) => h.value));
  check("the manifest is served as application/manifest+json, under the site's content rules, asked for each time (no-cache)", /^application\/manifest\+json/.test(types.type ?? "") && types.csp && caches.length === 1 && caches[0] === "no-cache", { ...types, caches });

  // ---- Into Cyberspace by the front page's own way in, and Home to the room.
  await press(page.locator("#walk-in"));
  check("Enter Cyberspace: Cyberspace, in the page that keeps the screen", !!(await until(() => room()?.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true), 90000)), page.frames().map((f) => f.url()));
  const home = hud.getByRole("button", { name: /^Home/ }).first();
  await until(() => home.isVisible(), 20000);
  await press(home);
  check("Home: the room", !!(await until(() => room()?.evaluate(() => location.pathname === "/walk/" && window.__bitportalTest?.state?.ready === true && window.__bitportalTest?.cyberspace?.()?.inside !== true), 30000)), room()?.url());

  // ---- The sign-in panel, from the menu's You: it opens, and closes.
  const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
  await press(hud.locator("button:visible").filter({ hasText: /^Menu/ }).first());
  await until(sheetOpen, 12000);
  const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  if ((await chosen()) !== "You") {
    await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let n = 0; n < 24 && (await chosen()) !== "You"; n++) { const was = await chosen(); await page.keyboard.press("ArrowRight"); await until(async () => (await chosen()) !== was, 6000); }
  }
  const signInRow = hud.getByRole("button", { name: /^Sign in/ }).first();
  const rowThere = await until(() => signInRow.isVisible(), 10000);
  if (rowThere) await press(signInRow);
  const panel = await until(async () => (await page.locator(".shell-panel:not([data-kept])").count()) === 1, 15000);
  check("You's Sign in opens the sign-in panel over the app, not a window", !!rowThere && !!panel && opened.length === 0, { rowThere, panel, opened: opened.map((p) => p.url()) });
  await page.keyboard.press("Escape");
  if (!(await until(async () => (await page.locator(".shell-panel:not([data-kept])").count()) === 0, 4000))) await page.mouse.click(40, 400);
  check("and it closes", !!(await until(async () => (await page.locator(".shell-panel:not([data-kept])").count()) === 0 && (await page.locator(".shell-scrim").count()) === 0, 10000)), null);
  if (await sheetOpen()) await page.keyboard.press("Escape");

  // ---- A door to a world: its address (the Airlock's, as a door goes), Continue pressed, the world in the frame.
  await page.goto(airlock, { timeout: 120000 });
  for (let i = 0; i < 40 && !frameAt(GROVE); i++) {
    for (const f of page.frames()) {
      const go = f.locator("#continue");
      if (await go.isVisible().catch(() => false)) { const b = await go.boundingBox(); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
    }
    await wait(700);
  }
  check("a door to a world: it loads in the frame of the page that keeps the screen", !!frameAt(GROVE) && new URL(page.url()).origin === PORTAL, { tab: page.url(), frames: page.frames().map((f) => f.url()) });

  // ---- Home comes back.
  await until(() => home.isVisible(), 20000);
  await press(home);
  check("Home, from the world: back in the room, in the app", !!(await until(() => room()?.evaluate(() => location.pathname === "/walk/" && window.__bitportalTest?.state?.ready === true), 30000)) && new URL(page.url()).origin === PORTAL, { tab: page.url(), room: room()?.url() });

  // ---- Enter VR, in the made-up headset: the room at its own address with ?xr=emulate, the bar's Enter VR pressed.
  await page.goto(`${PORTAL}/walk/?xr=emulate`, { timeout: 120000 });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
  const vrKey = () => {
    for (const h of [hud, room()?.locator("nswp-hud")]) if (h) return h.getByRole("button", { name: /^Enter VR/ }).first();
    return null;
  };
  const key = vrKey();
  const keyThere = key ? await until(() => key.isVisible(), 20000) : false;
  if (keyThere) await press(key);
  const presenting = await until(() => room()?.evaluate(() => window.__bitportalTest.state.xr === "presenting"), 30000);
  check("Enter VR, pressed on the bar: presenting, in the app", !!keyThere && !!presenting && new URL(page.url()).origin === PORTAL, { keyThere, presenting, tab: page.url() });

  // ---- All along.
  check("no window or tab opened of its own, all along", opened.length === 0, opened.map((p) => p.url()));
  const outside = went.filter((u) => { try { return new URL(u).origin !== PORTAL; } catch { return true; } });
  check("the app's own tab never left the portal (its scope, /)", outside.length === 0, { outside, went });
  check("no page errors", errors.length === 0, errors);
  await ctx.close();

  // ---- On a phone (BitLogin's touch layout is drawn in this panel): a phone's screen and touch, every press a tap.
  // From the front page's own "Sign in" (the room, with the menu up at You), its Sign in row: BitLogin's panel over
  // the app, never a window; a tap beside it closes it.
  const phone = await sealed(await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: "reduce" }));
  const tab = await phone.newPage();
  const phoneOpened = [];
  phone.on("page", (p) => phoneOpened.push(p));
  const phoneErrors = [];
  tab.on("pageerror", (e) => phoneErrors.push(String(e).slice(0, 200)));
  const phoneHud = tab.locator(".shell-menu nswp-hud");
  const tap = async (locator) => {
    let was = "";
    let box = null;
    for (let n = 0; n < 24; n++) {
      box = await locator.boundingBox().catch(() => null);
      const at = box ? `${Math.round(box.x)},${Math.round(box.y)}` : "";
      if (box && at === was) break;
      was = at;
      await tab.waitForTimeout(200);
    }
    if (!box) throw new Error(`${locator} isn't there to tap`);
    await tab.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await tab.waitForTimeout(350);
  };
  const phoneUntil = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await tab.waitForTimeout(150); } };
  await tab.goto(`${PORTAL}/`, { timeout: 120000 });
  await tap(tab.locator("#account-link"));
  const phoneRow = phoneHud.getByRole("button", { name: /^Sign in/ }).first();
  const phoneRowThere = await phoneUntil(() => phoneRow.isVisible(), 90000);
  if (phoneRowThere) await tap(phoneRow);
  const phonePanel = tab.locator(".shell-panel:not([data-kept])");
  const phoneUp = await phoneUntil(async () => (await phonePanel.count()) === 1 && (await phonePanel.isVisible()), 15000);
  const fits = phoneUp ? await phonePanel.boundingBox() : null;
  check("on a phone: the menu's Sign in opens BitLogin's panel over the app, on the screen, not a window", !!phoneRowThere && !!phoneUp && phoneOpened.length === 0 && !!fits && fits.x >= -1 && fits.x + fits.width <= 391, { phoneRowThere, phoneUp, fits, opened: phoneOpened.map((p) => p.url()) });
  // A tap beside the panel, on the scrim behind it (looked at first: a tap on anything else would be another press).
  const beside = fits && fits.y > 40 ? [195, Math.round(fits.y / 2)] : [195, 832];
  const onTop = await tab.evaluate(([x, y]) => document.elementFromPoint(x, y)?.className ?? "", beside);
  if (String(onTop).includes("shell-scrim")) await tab.touchscreen.tap(beside[0], beside[1]);
  check("on a phone: a tap beside it closes it", String(onTop).includes("shell-scrim") && !!(await phoneUntil(async () => (await phonePanel.count()) === 0 && (await tab.locator(".shell-scrim").count()) === 0, 10000)), { beside, onTop });
  check("on a phone: no window or tab opened, the tab still at the portal, no page errors", phoneOpened.length === 0 && new URL(tab.url()).origin === PORTAL && phoneErrors.length === 0, { opened: phoneOpened.map((p) => p.url()), tab: tab.url(), phoneErrors });
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
