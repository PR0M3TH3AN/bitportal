// The debug log, read as a visitor would (src/shell/debug-sheet.ts), in a real Chrome: from the front, through the Airlock
// to a made-up world, and then the menu's Help:
//   - the row opens a sheet that says how the menu, each place and the last door went, in listed words;
//   - it names no world, no address and nobody;
//   - Copy, by the keyboard, copies exactly what is shown; Clear empties it, and Close gives the world its keys;
//   - nothing was asked of any address the crossing didn't need: the log sends nothing.
// Made up: the world, the relays, BitLogin (a blank page). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/debug-log.mjs      (SHOTS=<folder> keeps a picture)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const NAMED = "https://forge.bitblocks.network";
const STRANGER = "https://slow-world.example";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
// Someone's announced world, its own site vouching for it, for the crossing.
const MOSS = "https://moss-world.example";
const WORLD = core.finalizeEvent(core.buildWorldEvent({ d: "moss", title: "Moss Hollow", summary: "Somewhere to walk about in.", url: `${MOSS}/`, topics: ["walk"], createdAt: Math.floor(Date.now() / 1000) - 600 }), Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 40 : j === 31 ? 3 : 7)));
const MANIFEST = { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLD.pubkey]: { worlds: ["moss"] } }, worlds: { moss: { entry: { url: `${MOSS}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] };
const AIRLOCK = core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLD.pubkey, identifier: "moss", relays: ["wss://nos.lol"] }), url: `${MOSS}/` });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("debug-log: over three minutes, stopped");
  process.exit(2);
}, 3 * 60 * 1000).unref();

const html = (body) => ({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>a world</title><body style="margin:0;background:#fff">${body}` });
const never = () => new Promise(() => {});
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-site-isolation-trials"] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: 1100, height: 760 } };
/** A tab in the room (or at `start`), with `world` stood in by `answer` (its page) and `script` (its scripts). */
const visit = async (name, world, { answer, script = never, how = DESK, start = "/walk/" }) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, reducedMotion: "reduce", ...how });
  const v = { ctx, slowRoom: 0 };
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of [...LISTS, WORLD]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) {
      if (v.slowRoom && u.pathname === "/walk/") await sleep(v.slowRoom);
      return portal(route, u.pathname);
    }
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill(html(""));
    if (u.origin === MOSS && u.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(MANIFEST) });
    if (u.origin === world) return (route.request().resourceType() === "document" ? answer : script)(route);
    return route.abort();
  });
  // Someone else's world is shown in the frame once the Airlock has let them through to it, in this tab.
  await ctx.addInitScript((o) => { try { if (!sessionStorage.getItem("bitportal:shell-shown")) sessionStorage.setItem("bitportal:shell-shown", JSON.stringify([o])); } catch { /* a page with no storage */ } }, world);
  // When the page that keeps the screen was told they were leaving, and when it first said so, by its own clock.
  await ctx.addInitScript(() => {
    if (window !== window.top) return;
    addEventListener("message", (e) => { if (e.data?.nswp === "send") { window.__leftAt ??= performance.now(); look(); } });
    const look = () => { const c = document.querySelector(".shell-cover"); if (c && !c.hidden) window.__saidAt ??= performance.now(); else setTimeout(look, 20); };
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(80); } };
  const room = () => page.frames().find((f) => f !== page.mainFrame() && f.url().startsWith(`${PORTAL}/walk/`));
  const ready = () => room().evaluate(() => window.__bitportalTest?.state?.ready === true);
  const cover = () => page.evaluate(() => {
    const c = document.querySelector(".shell-cover");
    if (!c || c.hidden) return null;
    const b = c.querySelector("button");
    const r = c.getBoundingClientRect();
    return { words: c.querySelector("p").textContent, address: c.querySelector(".shell-cover-address").textContent, line: c.classList.contains("line"), back: !b.hidden, keys: document.activeElement === b, top: r.top, bottom: r.bottom, left: r.left, right: r.right };
  });
  /** The name at the head of the menu, as the shell draws it now. */
  const head = () => page.evaluate(() => { const h = window.__bitportalShell ? document.querySelector(".shell-menu nswp-hud, .shell-menu > *") : null; return (h?.shadowRoot ?? h)?.textContent ?? ""; });
  /** In the room's call, by its own menu: Leave is there where Join was. */
  const inCall = () => room().evaluate(() => window.__bitportalTest.controls.view().sections.flatMap((s) => s.items).some((i) => /^Leave\b/.test(i.label)));
  const shot = (what = "") => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `slow-${name}${what}.png`) }) : null);
  Object.assign(v, { page, errors, until, room, ready, cover, head, inCall, shot });
  v.wentWhole = new Promise((done) => page.on("console", (m) => /shell: the whole tab goes to/.test(m.text()) && done(Date.now())));
  await page.goto(start.startsWith("http") ? start : `${PORTAL}/shell/#to=${encodeURIComponent(start)}`, { timeout: 60000 });
  return v;
};
try {
  const v = await visit("debug", MOSS, { start: AIRLOCK, how: DESK, answer: (r) => r.fulfill({ ...html(`<h1>Moss Hollow</h1><script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>`), headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL}` } }) });
  const { page, until } = v;
  await v.ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: PORTAL });
  const asked = [];
  const up = await until(async () => {
    for (const f of page.frames()) { const go = f.locator("#continue"); if (await go.isVisible().catch(() => false)) await go.click({ timeout: 2000 }).catch(() => {}); }
    return page.frames().some((f) => f.url().startsWith(MOSS)) && (await v.cover()) === null;
  }, 60000);
  check("the world is up", up === true, page.frames().map((f) => f.url().slice(0, 80)));
  // Home, where the menu is this page's over a page that speaks its words.
  await page.goto("about:blank");
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`);
  check("the room is up", (await until(v.ready, 90000)) === true);
  const notice = page.frameLocator("#view").locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  page.on("request", (r) => asked.push(new URL(r.url()).origin));
  const hud = page.locator(".shell-menu");
  await hud.getByRole("button", { name: /^Menu/ }).click();
  const tab = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText().then((x) => x.trim());
  await hud.locator('[role="tab"][aria-selected="true"]:visible').first().click();
  for (let n = 0; n < 24 && (await tab()) !== "Help"; n++) { await page.keyboard.press("ArrowRight"); await sleep(400); }
  await hud.getByRole("button", { name: /^Debug log/ }).click();
  const sheet = page.locator("dialog.debug-log[open]");
  check("the row opens the log", await until(() => sheet.isVisible(), 8000));
  const text = await sheet.locator("pre").innerText();
  console.log(text.replace(/^/gm, "     "));
  check("it says how the menu and the room came up", /menu · result ready · ms \d+/.test(text) && /place · what room · result came-up · ms \d+/.test(text), text);
  check("and the page before it: the door page, and the world", /The page before this one[\s\S]*place · what (listed-world|other) · result came-up/.test(text), text);
  check("and the last door's steps", /The last door[\s\S]*asked · from screen · for world[\s\S]*check · by nostr · result ready[\s\S]*door · way page · result went/.test(text), text);
  const mark = await page.evaluate(() => document.querySelector('meta[name="nswp-build"]')?.content.slice(0, 8) ?? null);
  check("it names the build every page is marked with, and counts no seconds", !!mark && text.split(`· build ${mark} ·`).length === 4 && !/build \?|seconds smooth/.test(text), { mark, text });
  check("it names no world, address or person", !/moss|hollow|example|https?:|wss?:|npub|naddr|[0-9a-f]{16}/i.test(text), text);
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "debug-log.png") });
  await page.keyboard.press("Enter");
  check("Enter on Copy copies what is shown", (await until(() => page.evaluate(() => navigator.clipboard.readText()).then((c) => c.trim() === text.trim()), 5000)) === true, await sheet.locator("[role=status]").innerText());
  // At a desk the room moves with the mouse: it mustn't take the mouse back while the sheet is up.
  const holds = await until(() => Promise.all(page.frames().map((f) => f.evaluate(() => !!document.pointerLockElement).catch(() => false))).then((all) => all.some(Boolean)), 1500);
  check("the room under it doesn't hold the mouse", !holds, holds);
  await sheet.getByRole("button", { name: "Clear" }).click();
  const cleared = await sheet.locator("pre").innerText();
  check("Clear empties it, the door's too", !/place ·|door ·|menu ·/.test(cleared) && (await page.evaluate(() => localStorage.getItem("bitpulse.debug.bitportal-door"))) === null, cleared);
  await sheet.getByRole("button", { name: "Close" }).click();
  check("Close gives the room the keys", (await until(() => page.evaluate(() => !document.querySelector("dialog.debug-log") && document.activeElement?.id === "view"), 5000)) === true);
  // The kit's own switch, in the same Help, is this log's too: off, it is emptied and its row goes; on again, it is back.
  const row = hud.getByRole("button", { name: /^Debug log/ });
  const keepIt = hud.getByRole("button", { name: /^Keep a fault log/ });
  const heldNow = () => page.evaluate(() => ({ switch: localStorage.getItem("nswp:debug-log"), door: localStorage.getItem("bitpulse.debug.bitportal-door") }));
  // At a desk the room takes the mouse back as the sheet closes, so a click on Menu would be a press in the room: by its
  // key, as a visitor would.
  const locked = () => Promise.all(page.frames().map((f) => f.evaluate(() => !!document.pointerLockElement).catch(() => false))).then((all) => all.some(Boolean));
  console.log(`     the room holds the mouse again after Close: ${!!(await until(locked, 3000))}`);
  const openTab = hud.locator('[role="tab"][aria-selected="true"]:visible').first();
  await page.keyboard.press("m");
  check("M brings the menu back after it", (await until(() => openTab.isVisible(), 8000)) === true, await page.evaluate(() => document.activeElement?.id ?? null));
  for (let n = 0; n < 24 && (await tab()) !== "Help"; n++) {
    if (n === 0) await openTab.click();
    await page.keyboard.press("ArrowRight");
    await sleep(400);
  }
  // Something for the switch to take away: the last door's, as the door page leaves it.
  await page.evaluate(() => localStorage.setItem("bitpulse.debug.bitportal-door", "{}"));
  await keepIt.click();
  check("Keep a fault log, turned off, takes this log's row and what was kept with it", (await until(async () => !(await row.isVisible()) && (await heldNow()).switch === "0" && (await heldNow()).door === null, 5000)) === true, await heldNow());
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "debug-log-off.png") });
  await keepIt.click();
  check("and turned on again, the row is back, with nothing from before", (await until(() => row.isVisible(), 5000)) === true, await heldNow());
  await row.click();
  await until(() => sheet.isVisible(), 8000);
  check("in it, nothing from before", !/place ·|door ·|menu ·/.test(await sheet.locator("pre").innerText()), await sheet.locator("pre").innerText());
  check("nothing was asked of anywhere for it", asked.every((o) => o === PORTAL || o === "null" || o === SIGN_IN_ORIGIN || o === ICE_FROM), [...new Set(asked)]);
  check("no page errors", v.errors.length === 0, v.errors);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 400));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
