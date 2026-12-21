// A world that is slow to come up, from the room, in the page that keeps the screen (src/shell/main.ts). What the
// visitor is shown while they wait, and that Back works. Before this, a page whose scripts were slow left a blank view
// for 15 seconds with no words (seen on the live site, 2026-12-21). Four at once, each its own tab:
//   - scripts slow (its page comes, its script never does): covered by 3 s, naming the world, with Back; Back pressed
//     brings the room up again, and the tab is never sent to the slow world after;
//   - server slow (nothing comes): the room stays in sight, with a line over it that names the world, and Back;
//   - someone else's server, slow: after 15 s the whole tab goes there, and it isn't noted as refusing to be framed;
//   - quick (it says it came up at once): never covered.
// The world's name is given by the room's own word to the shell, as a door gives it; the crossing before it isn't here.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), a real Chrome, the presses on Back.
// Made up: the worlds, the relays, BitLogin (blank pages). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/slow-world.mjs      (SHOTS=<folder> keeps pictures)
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const NAMED = "https://forge.bitblocks.network";
const STRANGER = "https://slow-world.example";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("slow-world: over three minutes, stopped");
  process.exit(2);
}, 3 * 60 * 1000).unref();

const html = (body) => ({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>a world</title><body style="margin:0;background:#fff">${body}` });
const never = () => new Promise(() => {});
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const visit = async (name, world, answer) => {
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 700 }, ignoreHTTPSErrors: true, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { try { const said = JSON.parse(String(m)); if (said[0] === "REQ") ws.send(JSON.stringify(["EOSE", said[1]])); } catch { /* not ours */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill(html(""));
    if (u.origin === world) return route.request().resourceType() === "document" ? answer(route) : never();
    return route.abort();
  });
  // Someone else's world is shown in the frame once the Airlock has let them through to it, in this tab.
  await ctx.addInitScript((o) => { try { sessionStorage.setItem("bitportal:shell-shown", JSON.stringify([o])); } catch { /* a page with no storage */ } }, world);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await new Promise((r) => setTimeout(r, 100)); } };
  const room = () => page.frames().find((f) => f !== page.mainFrame() && f.url().startsWith(`${PORTAL}/walk/`));
  const roomReady = (ms = 60000) => until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), ms);
  const cover = () => page.evaluate(() => { const c = document.querySelector(".shell-cover"); return c && !c.hidden ? { words: c.querySelector("p").textContent, line: c.classList.contains("line"), back: !c.querySelector("button").hidden } : null; });
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  if (!(await roomReady())) throw new Error(`${name}: the room didn't come up`);
  await until(async () => (await cover()) === null, 5000);
  await room().evaluate((to) => parent.postMessage({ nswp: "send", to, real: to }, location.origin), `${world}/`);
  const t0 = Date.now();
  const shot = () => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `slow-${name}.png`) }) : null);
  return { ctx, page, errors, until, room, roomReady, cover, shot, t0 };
};
const cases = {
  "scripts-slow": async (name) => {
    const v = await visit(name, NAMED, (r) => r.fulfill(html('<script src="/never.js"></script>')));
    const got = await v.until(v.cover, 6000);
    const ms = Date.now() - v.t0;
    check(`${name}: the world is named over the whole view, with Back`, got?.words === "Still opening forge.bitblocks.network…" && got.line === false && got.back, got);
    check(`${name}: about two seconds after they left`, ms > 1500 && ms < 4500, ms);
    await v.shot();
    await v.page.locator(".shell-cover button").click();
    check(`${name}: Back brings the room up, uncovered`, (await v.roomReady()) && (await v.until(async () => (await v.cover()) === null, 5000)), v.page.url());
    await v.page.waitForTimeout(Math.max(0, 17000 - (Date.now() - v.t0)));
    check(`${name}: and the tab isn't sent to the slow world after`, new URL(v.page.url()).origin === PORTAL && !!v.room(), v.page.url());
    return v;
  },
  "server-slow": async (name) => {
    const v = await visit(name, NAMED, never);
    const got = await v.until(v.cover, 6000);
    check(`${name}: a line names the world, with Back`, got?.words === "Still opening forge.bitblocks.network…" && got.line === true && got.back, got);
    const box = await v.page.locator(".shell-cover").boundingBox();
    check(`${name}: and the room behind it stays in sight`, !!v.room() && !!box && box.height < 120, box);
    await v.shot();
    await v.page.locator(".shell-cover button").click();
    check(`${name}: Back is the room again`, (await v.roomReady()) && (await v.until(async () => (await v.cover()) === null, 5000)), v.page.url());
    return v;
  },
  "strangers-slow": async (name) => {
    const v = await visit(name, STRANGER, never);
    const gone = await new Promise((done) => { v.page.on("console", (m) => /the whole tab goes to/.test(m.text()) && done(Date.now() - v.t0)); setTimeout(() => done(null), 25000); });
    check(`${name}: after 15 s the whole tab goes there, as before`, gone !== null && gone > 14000 && gone < 20000, gone);
    const refuses = await (await v.ctx.storageState()).origins.find((o) => o.origin === PORTAL)?.localStorage.find((i) => i.name === "bitportal:shell-refuses")?.value;
    check(`${name}: and it isn't noted as refusing to be framed`, !refuses?.includes(STRANGER), refuses);
    return v;
  },
  quick: async (name) => {
    const v = await visit(name, NAMED, (r) => r.fulfill(html('<script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>')));
    const covered = await v.until(v.cover, 6000);
    check(`${name}: never covered`, covered === null && v.page.frames().some((f) => f.url().startsWith(NAMED)), { covered, frames: v.page.frames().map((f) => f.url()) });
    return v;
  },
};
try {
  await Promise.all(Object.entries(cases).map(async ([name, run]) => {
    const v = await run(name).catch((e) => void check(`${name}: ran to its end`, false, String(e).slice(0, 300)));
    if (v) check(`${name}: no page errors`, v.errors.length === 0, v.errors);
  }));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
