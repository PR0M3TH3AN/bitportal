// What a visitor is shown when their browser can't do its part, in a real Chrome:
//   - 3D refused (Chrome started with --disable-3d-apis, so WebGL really is refused): Cyberspace and the room say so, at
//     a desk and on a phone, with the doors as a list and a way to try again; the list opens as the whole tab;
//   - the front page's film can't be decoded (its file is not a film): the still picture is what's there.
// BitLogin and the relays are stood in; nothing reaches the network. It can't make a browser fail while the film plays.
//
//   npm run build && npm run trial -- trials/failures-in-words.mjs      (SHOTS=<folder> keeps pictures)
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};
setTimeout(() => {
  console.error("failures-in-words: over two minutes, stopped");
  process.exit(2);
}, 2 * 60 * 1000).unref();

const DESK = { viewport: { width: 1280, height: 800 } };
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const no3d = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--disable-3d-apis"] });
const open = async (how, path, film) => {
  const ctx = await no3d.newContext({ ignoreHTTPSErrors: true, ...how });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { try { const said = JSON.parse(String(m)); if (said[0] === "REQ") ws.send(JSON.stringify(["EOSE", said[1]])); } catch { /* not ours */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (film && u.pathname === "/landing/cyberspace.mp4") return route.fulfill({ status: 200, contentType: "video/mp4", body: Buffer.alloc(4096, 7) });
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${PORTAL}${path}`, { timeout: 60000 });
  return { ctx, page, errors };
};
const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await new Promise((r) => setTimeout(r, 150)); } };
const shot = (page, name) => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `failure-${name}.png`) }) : null);

const refused = async (name, how, path, place) => {
  const { ctx, page, errors } = await open(how, path);
  const room = () => page.frames().find((f) => f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"));
  const card = await until(() => room().locator(".no-graphics").innerText());
  check(`${name}: says 3D couldn't start, and where`, !!card && card.includes("This browser couldn't start 3D") && card.includes(`${place} is a place`), card);
  check(`${name}: nothing covers it`, await until(() => page.evaluate(() => document.querySelector(".shell-cover")?.hidden === true), 5000));
  const link = room()?.locator(".no-graphics a.button");
  const box = await link?.boundingBox();
  check(`${name}: the list's button is on the screen`, !!box && box.x >= 0 && box.x + box.width <= how.viewport.width && box.y + box.height <= how.viewport.height, box);
  // Past the 15 seconds the shell gives a place: it came up, so the tab stays.
  await page.waitForTimeout(16000);
  check(`${name}: and it stays`, new URL(page.url()).pathname === "/shell/" && !!room(), page.url());
  await shot(page, name);
  // The notice a first visit gets, where it is up, is put away as a visitor would.
  const notice = room().locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  await (how.hasTouch ? link.tap() : link.click());
  check(`${name}: pressed, the doors as a list, as the whole tab`, await until(() => new URL(page.url()).pathname === "/doors/", 15000), page.url());
  check(`${name}: no page errors`, errors.length === 0, errors);
  await ctx.close();
};
const film = async () => {
  const { ctx, page, errors } = await open(DESK, "/", true);
  await page.waitForTimeout(4000);
  const seen = await page.evaluate(() => ({ film: !!document.querySelector(".hero-loop"), still: [...document.querySelectorAll(".hero-shot, .hero-shot img")].some((i) => i instanceof HTMLImageElement && i.complete && i.naturalWidth > 0) }));
  check("film: one that can't be decoded is taken away, and the still is there", !seen.film && seen.still, seen);
  check("film: no page errors", errors.length === 0, errors);
  await shot(page, "film");
  await ctx.close();
};
try {
  const jobs = { "desk-cyberspace": () => refused("desk-cyberspace", DESK, "/walk/cyberspace/", "Cyberspace"), "phone-cyberspace": () => refused("phone-cyberspace", PHONE, "/walk/cyberspace/", "Cyberspace"), "desk-room": () => refused("desk-room", DESK, "/walk/", "Your room"), film };
  await Promise.all(Object.entries(jobs).map(([name, run]) => run().catch((e) => check(`${name}: ran to its end`, false, String(e).slice(0, 300)))));
} finally {
  await no3d.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
