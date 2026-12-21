// Arriving in Cyberspace with something to search for (the owner, 2026-12-04, and again 2026-12-07 after trying it in a
// headset; NSWP docs/backlog/search-cyberspace-from-the-browser.md): BitBrowser's home page opens
// /walk/cyberspace/#q=<text>, and so may any page's link. Before this, the visitor landed with nothing searched.
//
// At a desk and on an upright phone (both through the page that keeps the screen, as a browser arrives), and in BitBrowser
// (a stand-in for its bridge in the top frame: no shell, the room is the whole tab), arriving at
// /walk/cyberspace/#q=grove:
//   - with no press, the box reads "grove" and the search hall stands with what it found, The Grove among it;
//   - the fragment is gone from the address (the tab's and the room's);
//   - the visitor changes it as anyone does: a real press on the box, the keys, Enter; "library" stands instead;
//   - loading the page again searches nothing: the box is empty and the search hall is bare;
//   - what was searched for went nowhere: no request to any site and no relay question carries it.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit, every press and key. Made up:
// the relays (nothing but the starter set), BitLogin (blank pages: a guest), BitBrowser's bridge. Nothing reaches the
// network.
//
//   npm run build && npm run trial -- trials/search-on-arrival.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.Q_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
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
  console.error("search-on-arrival: over eight minutes, stopped: something waited with no end");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const hashOf = (u) => { try { return new URL(u).hash; } catch { return ""; } };
try {
  for (const [device, options, bridge] of [
    ["desk", { viewport: { width: 1280, height: 800 } }, false],
    ["upright phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, false],
    ["BitBrowser", { viewport: { width: 1280, height: 800 } }, true],
  ]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
    // A mouse click at a screen coordinate uses Casual. Intense targets the reticle.
    if (!options.hasTouch) await ctx.addInitScript((site) => {
      if (location.origin === site) localStorage.setItem("bitportal:fps", "0");
    }, PORTAL);
    if (bridge)
      await ctx.addInitScript(() => {
        if (window.top !== window) return;
        window.nswp = { can: (n) => n === "navigate" || n === "airlock", navigate: () => {}, home: () => {} };
      });
    // Everything said to a relay and every address asked for: the search must not be in any of it.
    const said = [];
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { said.push(String(raw)); let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    const asked = [];
    await ctx.route("**/*", (route) => {
      const req = route.request();
      const url = new URL(req.url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      // As text it could be sent as: the address's query and the body. (A door's own address and pictures name its world
      // whatever is searched for: that's the door, not the search.)
      asked.push(`${url.search} ${req.postData() ?? ""}`);
      if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.fulfill({ status: 404, contentType: "text/plain", headers: { "access-control-allow-origin": "*" }, body: "" });
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 30000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    const cyber = () => ev(() => window.__bitportalTest?.cyberspace?.() ?? null).catch(() => null);
    const arrived = () => until(async () => ((await cyber())?.inside ? true : null), 120000);
    const pressBox = async () => {
      // While the cover opens, screenOf can still project from the spawn
      // camera. Wait for a rendered view from the new position before tapping.
      if (!(await until(() => ev(() => window.__bitportalTest.crossing() === "none")))) return false;
      await ev(() => {
        window.__bitportalTest.teleport(0, 602.4);
        window.__bitportalTest.face(0);
        return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true))));
      });
      // Where the box is on the screen once the view has drawn there: the same place twice running.
      let last = null;
      const box = await until(async () => { const at = await ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null); const steady = at && last && Math.abs(at[0] - last[0]) < 1 && Math.abs(at[1] - last[1]) < 1; last = at; return steady ? at : null; }, 8000);
      const el = room() && room() !== page.mainFrame() ? await room().frameElement() : null;
      const f = el ? await el.boundingBox() : { x: 0, y: 0 };
      if (!box || !f) return false;
      const [x, y] = [f.x + box[0], f.y + box[1]];
      if (options.hasTouch) await page.touchscreen.tap(x, y);
      else await page.mouse.click(x, y);
      const focused = await until(() => ev(() => document.activeElement?.className === "cyberspace-input"), 5000);
      for (let i = 0; i < 20; i++) await page.keyboard.press("Backspace");
      return !!focused;
    };
    const hallShows = (title) => until(async () => { const c = await cyber(); return c && c.halls?.search?.doors > 0 && (c.shown ?? []).some((s) => title.test(s)) ? c : null; }, 30000);

    // ---- Arrived with something to search for.
    await page.goto(`${PORTAL}/walk/cyberspace/#q=grove`, { timeout: 120000 });
    check(`${device}: arrived in Cyberspace`, !!(await arrived()));
    const lined = await hallShows(/Grove/);
    const c1 = await cyber();
    check(`${device}: with no press, the box reads "grove" and the search hall stands with what it found, The Grove among it`, !!lined && lined.query === "grove", { query: c1?.query, found: c1?.found, shown: (c1?.shown ?? []).slice(0, 6), doors: c1?.halls?.search?.doors ?? null });
    const where = { tab: page.url(), room: room()?.url() ?? null };
    check(`${device}: the fragment is gone from the address`, !/[#&]q=/.test(hashOf(where.tab)) && !/[#&]q=/.test(hashOf(where.room ?? "")) && !decodeURIComponent(where.tab).includes("q=grove"), where);
    check(`${device}: ${bridge ? "no page that keeps the screen: the room is the whole tab" : "through the page that keeps the screen, as a browser arrives"}`, bridge ? room() === page.mainFrame() : room() !== page.mainFrame(), { tab: new URL(page.url()).pathname });

    // ---- Changed, as anyone changes it.
    const pressed = await pressBox();
    await page.keyboard.type("library", { delay: 60 });
    await page.keyboard.press("Enter");
    const changed = await hallShows(/Library/);
    check(`${device}: changed by a real press on the box, the keys and Enter: "library" stands instead`, pressed && !!changed && changed.query === "library", { pressed, query: (await cyber())?.query, shown: ((await cyber())?.shown ?? []).slice(0, 6) });

    // ---- Loaded again: nothing searched.
    await page.reload({ timeout: 120000 });
    check(`${device}: loaded again, arrived in Cyberspace`, !!(await arrived()));
    // Its first search has run (the empty one, every arrival's) and the Feed stands: what would have come has come.
    const settled = await until(async () => { const c = await cyber(); return c && c.searched >= 1 && (c.doorsAt ?? []).some((d) => d.arm === "feed") ? c : null; }, 60000);
    check(`${device}: loaded again, nothing is searched: the box is empty and the search hall bare`, !!settled && settled.query === "" && !(settled.halls?.search?.doors > 0), { query: settled?.query, searchDoors: settled?.halls?.search?.doors ?? null, tab: page.url() });

    // ---- What was searched for went nowhere.
    // A relay is asked a search only in a filter's `search` (NIP-50); a site, in a query or a body.
    const searchedOf = said.flatMap((raw) => { try { const m = JSON.parse(raw); return m[0] === "REQ" ? m.slice(2).filter((f) => "search" in f).map((f) => JSON.stringify(f)) : []; } catch { return []; } });
    const carried = [...searchedOf, ...asked.filter((x) => /grove|library/i.test(x))];
    check(`${device}: what was searched for went to no site and no relay`, carried.length === 0, carried.slice(0, 4).map((x) => x.slice(0, 200)));
    check(`${device}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
