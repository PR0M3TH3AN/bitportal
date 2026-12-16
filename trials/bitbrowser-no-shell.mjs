// In BitBrowser there is no page that keeps the screen (the owner: "moving between worlds still forces flat screen
// mode"). BitBrowser carries a headset only through a door that moves the whole tab, and under /shell/ every door moved
// only the shell's frame, so every door left the headset. BitBrowser puts `window.nswp` (with `navigate`) in every secure
// page's top-level frame before the page's scripts run, and draws its own sign-in panel: BitPortal goes without the
// shell there (`inBitBrowser()`, src/shared/shell-way.ts).
//
// At a desk, a guest, three tabs:
//   - BitBrowser (a stand-in bridge in the top frame only, as BitBrowser puts it): the front page's Enter Cyberspace,
//     pressed for real, leads to /walk/cyberspace/ as the whole tab and it stays the top document, Cyberspace arrived
//     there and no /shell/ anywhere; a door of the Feed walked into by real keys moves the whole tab to the Airlock,
//     which stays the top document too;
//   - the control, the same without the bridge: Enter Cyberspace leads into /shell/, as it does today everywhere;
//   - BitBrowser told ?plain=0: the shell, to try it.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, every press and key.
// Made up: the relays (nothing to say), BitLogin (blank pages: a guest) and BitBrowser's bridge. Nothing reaches the
// network.
//
//   npm run build && npm run trial -- trials/bitbrowser-no-shell.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.BB_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("bitbrowser-no-shell: over five minutes, stopped: something waited with no end");
  process.exit(2);
}, 5 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const path = (u) => { try { return new URL(u).pathname; } catch { return u; } };
const tab = async ({ bridge, search = "" }) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  // BitBrowser's bridge, as BitBrowser puts it: in the top-level frame only, before the page's own scripts.
  if (bridge)
    await ctx.addInitScript(() => {
      if (window.top !== window) return;
      window.nswp = { can: (n) => n === "navigate" || n === "airlock", navigate: (d) => void (window.__nswpAsked = d), home: () => {} };
    });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch {} }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.fulfill({ status: 404, contentType: "text/plain", headers: { "access-control-allow-origin": "*" }, body: "" });
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 30000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  // The front page, and its Enter Cyberspace pressed for real.
  await page.goto(`${PORTAL}/${search}`, { timeout: 120000 });
  const enter = page.locator("#walk-in");
  await enter.waitFor({ timeout: 30000 });
  const href = await enter.getAttribute("href");
  await enter.click();
  // Where Cyberspace came up: the frame whose page is the room, and the top document's own address.
  const room = () => page.frames().find((f) => path(f.url()).startsWith("/walk/"));
  const inside = await until(async () => { const f = room(); return f && (await f.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true)) ? f : null; }, 120000);
  return { ctx, page, errors, until, href, room, inside };
};

try {
  // ---- BitBrowser.
  {
    const t = await tab({ bridge: true });
    const top = path(t.page.url());
    check("BitBrowser: Enter Cyberspace is written as Cyberspace's own address", t.href === "/walk/cyberspace/", t.href);
    check("BitBrowser: Cyberspace arrived as the whole tab, the top document at /walk/cyberspace/, and no /shell/ anywhere", !!t.inside && t.inside === t.page.mainFrame() && top === "/walk/cyberspace/" && !t.page.frames().some((f) => path(f.url()).startsWith("/shell/")), { top, frames: t.page.frames().map((f) => path(f.url())) });
    // A door of the Feed, walked into by real keys: the whole tab goes on, to the Airlock.
    const f = t.inside;
    const door = f ? await t.until(() => f.evaluate(() => (window.__bitportalTest.cyberspace().doorsAt ?? []).find((d) => d.arm === "feed") ?? null), 30000) : null;
    let reached = null;
    if (door) {
      await f.evaluate(([x, z, fx, fz]) => { const h = window.__bitportalTest; h.teleport(x + fx * 1.5, z + fz * 1.5); h.face((Math.atan2(fx, fz) * 180) / Math.PI); }, [door.x, door.z, door.fx, door.fz]);
      await t.page.keyboard.down("w");
      // Until the whole tab has gone on: by where it is, never by a time.
      reached = await t.until(() => (path(t.page.url()).startsWith("/go/") ? path(t.page.url()) : null), 60000);
      await t.page.keyboard.up("w").catch(() => {});
    }
    await t.page.waitForLoadState("domcontentloaded").catch(() => {});
    const stays = await t.until(async () => (path(t.page.url()).startsWith("/go/") && (await t.page.mainFrame().evaluate(() => document.readyState === "complete")) ? true : null), 30000);
    await t.page.waitForTimeout(1500);
    const after = path(t.page.url());
    check("BitBrowser: a door walked into moves the whole tab to the Airlock, which stays the top document (no /shell/)", !!door && !!reached && !!stays && after.startsWith("/go/") && !t.page.frames().some((x) => path(x.url()).startsWith("/shell/")), { door: door?.title ?? null, reached, after, frames: t.page.frames().map((x) => path(x.url())) });
    check("BitBrowser: no page errors", t.errors.length === 0, t.errors);
    await t.ctx.close();
  }
  // ---- The control: no bridge, the shell as today.
  {
    const t = await tab({ bridge: false });
    check("(control) without the bridge, Enter Cyberspace leads into the shell", t.href?.startsWith("/shell/#to=") && path(t.page.url()) === "/shell/" && !!t.inside && t.inside !== t.page.mainFrame(), { href: t.href, top: path(t.page.url()) });
    await t.ctx.close();
  }
  // ---- BitBrowser told ?plain=0: the shell, to try it.
  {
    const t = await tab({ bridge: true, search: "?plain=0" });
    check("BitBrowser with ?plain=0: the shell, to try it", t.href?.startsWith("/shell/#to=") && path(t.page.url()) === "/shell/" && !!t.inside && t.inside !== t.page.mainFrame(), { href: t.href, top: path(t.page.url()) });
    await t.ctx.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
