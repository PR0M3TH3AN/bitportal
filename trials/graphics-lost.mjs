// The browser takes the picture away once the place is up (src/walk/no-graphics.ts), in a real Chrome, by the browser's own
// way of trying it (WEBGL_lose_context). At once, each its own tab:
//   - back: it returns within a second: nothing is said, and the place is drawn again;
//   - gone, at a desk and on a phone: said after four seconds, over the view, with Try again, which loads the place;
//   - late: it returns after the card is up: the card goes and the place is drawn again.
// BitLogin and the relays are stood in; nothing reaches the network. Not a real driver failing, and not in a headset.
//
//   npm run build && npm run trial -- trials/graphics-lost.mjs      (SHOTS=<folder> keeps pictures)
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
  console.error("graphics-lost: over three minutes, stopped");
  process.exit(2);
}, 3 * 60 * 1000).unref();

const DESK = { viewport: { width: 1000, height: 700 } };
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 };
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const open = async (how, path) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...how });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { try { const said = JSON.parse(String(m)); if (said[0] === "REQ") ws.send(JSON.stringify(["EOSE", said[1]])); } catch { /* not ours */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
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
const shot = (page, name) => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `lost-${name}.png`) }) : null);

const up = async (name, how, path = "/walk/") => {
  const { ctx, page, errors } = await open(how, `/shell/#to=${encodeURIComponent(path)}`);
  const room = () => page.frames().find((f) => f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"));
  if (!(await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 90000))) throw new Error("the place didn't come up");
  // Cyberspace is up some time after the room it is drawn from is ready.
  if (path.includes("cyberspace") && !(await until(() => room().evaluate(() => window.__bitportalTest.state.place === "cyberspace"), 60000))) throw new Error("Cyberspace didn't come up");
  const card = () => room().evaluate(() => document.querySelector(".no-graphics")?.innerText ?? null);
  /** Whether a frame drawn now has the place in it: read back from the canvas, inside the frame that drew it. */
  const drawn = () => room().evaluate(() => new Promise((done) => {
    const canvas = document.querySelector("#stage canvas");
    let tries = 0;
    const look = () => requestAnimationFrame(() => {
      const small = Object.assign(document.createElement("canvas"), { width: 64, height: 64 });
      const pen = small.getContext("2d");
      pen.drawImage(canvas, 0, 0, 64, 64);
      const d = pen.getImageData(0, 0, 64, 64).data;
      const seen = new Set();
      for (let i = 0; i < d.length; i += 4) seen.add(`${d[i] >> 3},${d[i + 1] >> 3},${d[i + 2] >> 3}`);
      if (seen.size > 8) done(true);
      else if (++tries > 40) done(false);
      else look();
    });
    look();
  }));
  const lose = () => room().evaluate(() => { const gl = document.querySelector("#stage canvas").getContext("webgl2"); window.__lose = gl.getExtension("WEBGL_lose_context"); window.__lose.loseContext(); return new Promise((r) => setTimeout(() => r(gl.isContextLost()), 50)); });
  const restore = () => room().evaluate(() => window.__lose.restoreContext());
  check(`${name}: drawn to begin with`, await drawn());
  check(`${name}: the picture is really gone`, await lose());
  return { ctx, page, errors, room, card, drawn, restore, t0: Date.now() };
};
const over = async (name, v) => {
  check(`${name}: no page errors`, v.errors.length === 0, v.errors);
  await v.ctx.close();
};
const gone = async (name, how, path, words) => {
  const v = await up(name, how, path);
  const said = await until(v.card, 15000);
  const ms = Date.now() - v.t0;
  check(`${name}: said, after a few seconds, and of which place`, said?.includes("The picture stopped") && said.includes(`stopped drawing ${words}`) && ms > 3500, { said, ms });
  await shot(v.page, name);
  const again = v.room().locator(".no-graphics button");
  const box = await again.boundingBox();
  check(`${name}: Try again is on the screen`, !!box && box.x >= 0 && box.x + box.width <= how.viewport.width && box.y + box.height <= how.viewport.height, box);
  const notice = v.room().locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  await (how.hasTouch ? again.tap({ timeout: 10000 }) : again.click({ timeout: 10000 }));
  check(`${name}: pressed, the place is up and drawn again`, (await until(async () => (await v.room().evaluate(() => window.__bitportalTest?.state?.ready === true)) && (await v.card()) === null, 60000)) === true && (await v.drawn()));
  await over(name, v);
};
const jobs = {
  back: async (name) => {
    const v = await up(name, DESK);
    await v.page.waitForTimeout(800);
    await v.restore();
    check(`${name}: the place is drawn again`, await v.drawn());
    await v.page.waitForTimeout(5000);
    check(`${name}: and nothing was said`, (await v.card()) === null, await v.card());
    await shot(v.page, name);
    await over(name, v);
  },
  late: async (name) => {
    const v = await up(name, DESK);
    check(`${name}: said`, !!(await until(v.card, 15000)));
    await v.restore();
    check(`${name}: the card goes when the picture comes back, and the place is drawn`, (await until(async () => (await v.card()) === null, 5000)) === true && (await v.drawn()));
    await over(name, v);
  },
  "gone-desk": (name) => gone(name, DESK, "/walk/cyberspace/", "Cyberspace"),
  "gone-phone": (name) => gone(name, PHONE, "/walk/", "your room"),
};
try {
  await Promise.all(Object.entries(jobs).map(([name, run]) => run(name).catch((e) => check(`${name}: ran to its end`, false, String(e).slice(0, 300)))));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
