// A newer version is said once, in one line, to somebody already here, and nothing loads itself again. Three visits
// side by side in a real Chrome, each over a minute (the page looks once a minute, src/shared/newer-said.ts):
//   - the page that keeps the screen, with the room in it: that page says it, the room doesn't;
//   - the room as a page of its own, as in BitBrowser: the room says it;
//   - the site serving the same version still: nothing is said.
//
// Real: this checkout's build under its built rules, with its own mark. Made up: the mark the site answers later, the
// relays (empty), BitLogin (blank).
//
//   npm run build && npm run trial -- trials/newer-said.mjs        SHOTS=<folder> for the pictures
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
const OURS = JSON.parse(readFileSync(join(DIST, "nswp-build.json"), "utf8"));
const LINE = /A newer version is ready/;

const fail = [];
let total = 0;
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`); };
setTimeout(() => { console.error("newer-said: over six minutes, stopped"); process.exit(2); }, 6 * 60_000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (kind) => {
  const n = (t) => `${kind}: ${t}`;
  const alone = kind === "the room by itself";
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript((alone) => {
    if (alone) window.nswp = { can: (x) => x === "navigate" || x === "airlock", navigate: () => {}, home: () => {} };
    if (location.origin === "https://portal.bitblocks.network") localStorage.setItem("bitpulse.usage.v1", "off");
  }, alone);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a word */ } }));
  let asked = 0;
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL && u.pathname === "/nswp-build.json") {
      asked++;
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(kind === "the same version" ? OURS : { ...OURS, build: "0123456789abcdef".repeat(2) }) });
    }
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
  });
  const page = await ctx.newPage();
  const errors = [];
  let loads = 0;
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("framenavigated", (f) => { if (/^\/(walk|shell)\//.test(new URL(f.url()).pathname)) loads++; });
  const until = async (ask, ms) => { for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(100)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got) return got; } return null; };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await page.goto(alone ? `${PORTAL}/walk/` : `${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  check(n("the room comes up"), !!(await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000)) && (room() === page.mainFrame()) === alone, page.url());
  await page.waitForTimeout(3000);
  // A first visit's notice, and the menu, which opens on You for somebody new: put away, as a visitor would.
  const notice = (room() ?? page).locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  for (const name of ["Not now", "Close"]) for (const f of page.frames()) { const b = f.getByRole("button", { name, exact: true }).first(); if (await b.isVisible().catch(() => false)) await b.click().catch(() => {}); }
  const before = loads;
  /** In which page the line stands now: the one that keeps the screen, or the room. */
  const saidIn = async () => { const out = []; for (const f of page.frames()) if (await f.getByText(LINE).filter({ visible: true }).first().isVisible().catch(() => false)) out.push(new URL(f.url()).pathname.split("/")[1]); return out; };
  let times = 0;
  let where = [];
  let up = false;
  const watch = async (ms) => { for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(150)) { const at = await saidIn(); if (at.length && !up) { times++; where = at; if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `newer-${kind.replaceAll(" ", "-")}.png`) }); } up = at.length > 0; } };
  await watch(150_000);
  check(n("the site was asked for its version, once"), asked === 1, asked);
  if (kind === "the same version") check(n("nothing is said"), times === 0, { times, where });
  else check(n(`one line, once, in ${alone ? "the room" : "the page that keeps the screen"}`), times === 1 && where.join() === (alone ? "walk" : "shell"), { times, where });
  check(n("and nothing loaded itself again"), loads === before, { before, loads });
  check(n("no page errors"), errors.length === 0, errors);
  await ctx.close();
};
try {
  await Promise.all(["the page around", "the room by itself", "the same version"].map((k) => visit(k).catch((e) => check(`${k}: ran to its end`, false, String(e).slice(0, 300)))));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
