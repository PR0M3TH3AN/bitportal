// Strangers' worlds in Cyberspace (design B, approved by the orchestrator, 2026-12-02; always on since the owner's word of
// the same day, "black list based"): a stranger's site is
// asked when the hall asks for that stranger's page, as the visitor walks near; only a stranger whose site vouches is
// handed to the hall, its picture held; and the checks are bounded. In a real Chrome, a desk, a guest, real presses:
//   - on the way in (strangers' worlds are part of what is shown, the owner's word of 2026-12-02): the pool's one broad
//     question is asked, and no stranger's site is asked anything while the visitor stands at the panel;
//   - walking the search hall: the stranger whose site vouches (Garden Maze) stands, its picture held (nothing fetched of
//     it); the one whose site doesn't (Neon Gardens) is never handed; the world for adults is never even asked about;
//     only manifests are asked for, with no query string; the checks stop at the visit's cap, and the hall ends in the
//     kit's own words, "That's all for now";
//   - the room's suggested wall, afterwards: the stranger known to vouch stands there, and the room asks no site;
//   - the lobby, on a fresh device with an old "Show worlds no list names" kept on: no site asked on load, and no
//     stranger shown; a plain line counts them, "not checked yet"; each press of "Check their sites" asks 12 at most,
//     manifests only; the one that vouches is shown, the rest aren't; the fourth press reaches the visit's 48 and the
//     button gives way to a line saying so. The old switch is gone, and its kept value does nothing.
//
// A world on the operators' block list is trials/blocked-world.mjs's, with the real lists; here the stand-in relays give
// those lists too, since strangers' worlds wait until they are read. The world for adults is left out by the same kind
// of enforced stage, before the feeder, and that is shown here.
//
// What is real: this checkout's build under its built rules, the kit in it, every press. Made up: the relays (this
// script: 500 strangers' announcements made here), each stranger's site (this script: Garden Maze's and the grown-ups'
// manifests vouch, every other has none), and BitLogin (blank pages: a guest). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/cyberspace-strangers.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

// The pool: 500 strangers' worlds by 200 keys (no more than three a key are read). Garden Maze (7) vouched by its site,
// Neon Gardens (8) not, the grown-ups' garden (9) for adults, and sixty more gardens whose sites don't vouch.
const T = Math.floor(Date.now() / 1000) - 3600;
const keys = Array.from({ length: 200 }, (_, i) => Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 1 + (i % 250) : j === 1 ? 1 + Math.floor(i / 250) : j === 31 ? 9 : 5)));
const ADULT = "Garden of Grown-ups";
const titleOf = (i) => (i === 7 ? "Garden Maze" : i === 8 ? "Neon Gardens of the Deep" : i === 9 ? ADULT : i >= 100 && i < 160 ? `Quiet garden ${i}` : `Stranger's world ${i}`);
const POOL = Array.from({ length: 500 }, (_, i) =>
  core.finalizeEvent(
    core.buildWorldEvent({
      d: `w${i}`,
      title: titleOf(i),
      summary: "Somewhere to walk about in.",
      url: `https://w${i}.example/`,
      topics: ["walk", ...(i === 7 || i === 8 || i === 9 || (i >= 100 && i < 160) ? ["garden"] : [])],
      // Garden Maze has a picture of its own: held until the visitor asks to see where it leads.
      ...(i === 7 ? { previews: [{ url: "https://w7.example/pano.webp", type: "pano", sha256: "ab".repeat(32) }] } : {}),
      ...(i === 9 ? { audience: "adult" } : {}),
      // The gardens are the newest: a copy reads at most sixty strangers' worlds, newest first.
      createdAt: T - (i === 7 || i === 8 || i === 9 || (i >= 100 && i < 160) ? i : 1000 + i) * 60,
    }),
    keys[i % keys.length],
  ),
);
const VOUCHES = new Set([7, 9]);
// The operators' block lists, the real ones (read from public relays, trials/fixtures/blocked-world.json): strangers'
// worlds are held until both are read (src/shared/access-lists.ts, `denyRead`), so the stand-in relays give them.
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
const listsFor = (f) => LISTS.filter((e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])));
const manifestFor = (i) => ({ schema: "nswp/manifest/0.3", listing: "allow", publishers: { [POOL[i].pubkey]: { worlds: [`w${i}`] } }, worlds: { [`w${i}`]: { entry: { url: `https://w${i}.example/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] });

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const asked = [];
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        asked.push(f);
        for (const e of listsFor(f)) ws.send(JSON.stringify(["EVENT", m[1], e]));
        if (!f.kinds?.includes(37300) || f.authors || f.ids || f["#d"]) continue;
        for (const e of POOL.slice(0, f.limit ?? POOL.length)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  // Each stranger's site, stood in: what it is asked is kept, with the headers it was asked with.
  const sites = [];
  await ctx.route(/^https:\/\/w\d+\.example\//, (route) => {
    const req = route.request();
    const url = new URL(req.url());
    sites.push({ href: url.href, referer: req.headers().referer ?? null, cookie: req.headers().cookie ?? null });
    const i = Number(url.hostname.slice(1, url.hostname.indexOf(".")));
    const cors = { "access-control-allow-origin": "*" };
    if (url.pathname === "/.well-known/nswp.json" && VOUCHES.has(i)) return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifestFor(i)) });
    return route.fulfill({ status: 404, contentType: "text/plain", headers: cors, body: "" });
  });
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (/^w\d+\.example$/.test(url.hostname)) return route.fallback();
    if (url.origin === "https://bitlogin.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing?.() === "none"), 120000);
  // Read in the room's frame, once it is there (it can be between loads for a moment).
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const cyber = () => ev(() => window.__bitportalTest.cyberspace?.() ?? null);
  await until(async () => ((await cyber())?.inside ? true : null), 30000);
  const press = async (name) => {
    for (let i = 0; i < 10; i++) {
      await ev((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, name);
      await page.waitForTimeout(500);
      const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
      if (at && at[0] > 0 && at[0] < 1280 && at[1] > 0 && at[1] < 800) {
        await page.mouse.move(at[0], at[1], { steps: 3 });
        await until(() => ev(() => !!window.__bitportalTest.state.pointed), 5000);
        await page.mouse.down();
        await page.mouse.up();
        return true;
      }
    }
    return false;
  };
  const pools = () => asked.filter((f) => !f.authors && !f.ids && !f["#d"] && f.kinds?.length === 1 && f.kinds[0] === 37300 && f.limit === 500);

  // ---- On the way in: strangers' worlds are part of what is shown (the owner, 2026-12-02), so the pool's one broad
  // question is asked; and no stranger's site is asked anything while the visitor stands at the panel.
  const on = await until(async () => { const c = await cyber(); return c?.strangers && c.pool > 13 ? c : null; }, 20000);
  await page.waitForTimeout(1500);
  check("on the way in, the pool's one broad question is asked, and nothing else of it", !!on && pools().length >= 1 && pools().every((f) => JSON.stringify(Object.keys(f).sort()) === JSON.stringify(["kinds", "limit"])), { on: !!on, pools: pools().slice(0, 2) });
  check("no stranger's site is asked anything while the visitor stands at the panel, with nothing searched", sites.length === 0, sites.slice(0, 3));
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.type("garden");
  await page.keyboard.press("Enter");
  await until(async () => ((await cyber())?.query === "garden" ? true : null), 8000);

  // ---- Walking the search hall (stand-in moves to where the keys would take them, a metre at a time).
  for (let m = 2; m <= 80; m += 1) {
    await ev((z) => window.__bitportalTest.teleport(0, z), 600 - m);
    await page.waitForTimeout(120);
    const c = await cyber();
    if (c?.capReached && c.halls?.search?.state === "done" && c.halls.search.says === "That's all for now") break;
  }
  await page.waitForTimeout(1500);
  const c = await cyber();
  const doors = c?.doorsAt?.filter((d) => d.arm === "search") ?? [];
  const maze = doors.find((d) => d.title === "Garden Maze");
  seen["strangers"] = { asked: c?.strangersAsked, shown: c?.strangersShown, leftOut: c?.strangersLeftOut, capReached: c?.capReached, hall: c?.halls?.search, sitesAsked: sites.length };
  check("the stranger whose site vouches stands in the hall, its picture held", !!c?.strangersShown?.includes("Garden Maze") && (!maze || maze.held === true), { shown: c?.strangersShown, maze });
  check("nothing of its picture was fetched: held until the visitor asks", !sites.some((s) => s.href === "https://w7.example/pano.webp"), sites.filter((s) => s.href.includes("w7.")));
  check("the stranger whose site doesn't vouch is never handed to the hall", !c?.strangersShown?.includes("Neon Gardens of the Deep") && !doors.some((d) => d.title === "Neon Gardens of the Deep") && sites.some((s) => s.href.startsWith("https://w8.example/")), { shown: c?.strangersShown, asked8: sites.some((s) => s.href.startsWith("https://w8.example/")) });
  check("the world for adults is never handed, and its site never asked at all", !c?.strangersShown?.includes(ADULT) && !sites.some((s) => s.href.startsWith("https://w9.example/")), sites.filter((s) => s.href.startsWith("https://w9.example/")));
  check("only manifests are asked for: no query string, no referrer, no cookie", sites.length > 0 && sites.every((s) => new URL(s.href).pathname === "/.well-known/nswp.json" && new URL(s.href).search === "" && !s.referer && !s.cookie), sites.slice(0, 3));
  check("the checks stop at the visit's cap of 48, and the hall ends: That's all for now", c?.capReached === true && c.strangersAsked === 48 && sites.length === 48 && c.halls?.search?.state === "done" && c.halls.search.says === "That's all for now", seen["strangers"]);

  // ---- The room's suggested wall: Garden Maze is known to vouch now (kept a day), so it stands there; nothing is asked.
  const before = sites.length;
  await page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  // After the listed worlds: on the wall where there is room, past its "more" sign where there isn't.
  const wall = await until(async () => { const t = await ev(() => window.__bitportalTest.state.strangersOnWall); return Array.isArray(t) && t.length ? t : null; }, 15000);
  await page.waitForTimeout(1500);
  check("the room's suggested wall shows the stranger known to vouch, and no other stranger", JSON.stringify(wall) === JSON.stringify(["Garden Maze"]), wall);
  check("the room asks no stranger's site", sites.length === before, sites.slice(before, before + 3));
  check("no page errors", errors.length === 0, errors);

  // ---- The lobby, on a fresh device whose kept settings still have the old switch on.
  const ctx2 = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 900 } });
  await ctx2.addInitScript(() => { try { if (location.pathname === "/doors/" && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ showUnlisted: true, ranking: false })); } catch {} });
  await ctx2.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of listsFor(f)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      for (const f of m.slice(2)) if (f.kinds?.includes(37300) && !f.authors && !f.ids && !f["#d"]) for (const e of POOL.slice(0, f.limit ?? POOL.length)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const lobbySites = [];
  await ctx2.route("**/*", (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (/^w\d+\.example$/.test(url.hostname)) {
      lobbySites.push({ href: url.href, referer: req.headers().referer ?? null, cookie: req.headers().cookie ?? null });
      const i = Number(url.hostname.slice(1, url.hostname.indexOf(".")));
      const cors = { "access-control-allow-origin": "*" };
      if (url.pathname === "/.well-known/nswp.json" && VOUCHES.has(i)) return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifestFor(i)) });
      return route.fulfill({ status: 404, contentType: "text/plain", headers: cors, body: "" });
    }
    if (url.origin === "https://bitlogin.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const lobby = await ctx2.newPage();
  const lobbyErrors = [];
  lobby.on("pageerror", (e) => lobbyErrors.push(String(e).slice(0, 200)));
  await lobby.goto(`${PORTAL}/doors/`, { timeout: 120000 });
  const lineText = () => lobby.locator("#strangers-unchecked").textContent({ timeout: 1000 }).catch(() => null);
  const first = await until(async () => { const t = await lineText(); return t && /60 new worlds/.test(t) ? t : null; }, 30000);
  await lobby.waitForTimeout(1500);
  const shelfTitles = () => lobby.$$eval("section .doors li, section .doors a", (xs) => xs.map((x) => x.textContent ?? "")).then((xs) => xs.join(" | "));
  check("the lobby counts strangers in a plain line, not checked yet, and asks no site on load", !!first && /from people you don't follow, not checked yet/.test(first) && lobbySites.length === 0, { first, asked: lobbySites.length, page: first ? null : ((await lobby.locator("#shelves").textContent().catch(() => "")) ?? "").slice(0, 500) });
  check("no stranger is shown before their site is checked", !/Garden Maze|Neon Gardens|Quiet garden/.test(await shelfTitles()), (await shelfTitles()).slice(0, 300));
  check("the old switch is gone, and its kept value shows nothing", (await lobby.$("#set-unlisted")) === null && (await lobby.$("#show-unlisted")) === null, null);
  const pressCheck = async () => {
    const b = await until(() => lobby.$("#check-strangers:not([disabled])"), 15000);
    if (!b) return false;
    await b.scrollIntoViewIfNeeded();
    const box = await b.boundingBox();
    await lobby.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 3 });
    await lobby.mouse.down();
    await lobby.mouse.up();
    return true;
  };
  await pressCheck();
  await until(async () => ((await lobby.$("#strangers-checked")) ? true : null), 15000);
  await lobby.waitForTimeout(500);
  const afterOne = lobbySites.length;
  const shown = await shelfTitles();
  check("one press asks 12 sites at most", afterOne === 12, afterOne);
  check("the stranger whose site vouches is shown; the one whose site doesn't isn't", /Garden Maze/.test(shown) && !/Neon Gardens/.test(shown), shown.slice(0, 300));
  check("the line says what the check found", /Checked 12 sites: 1 vouches for its world and is shown/.test((await lobby.locator("#strangers-checked").textContent()) ?? ""), await lobby.locator("#strangers-checked").textContent());
  for (let i = 0; i < 3; i++) {
    const had = lobbySites.length;
    await pressCheck();
    await until(() => (lobbySites.length >= had + 12 ? true : null), 15000);
    await lobby.waitForTimeout(500);
  }
  await lobby.waitForTimeout(1000);
  const capped = await lineText();
  check("the lobby stops at the visit's 48, and says so in place of the button", lobbySites.length === 48 && (await lobby.$("#check-strangers")) === null && /as many sites as are asked in one visit \(48\)/.test(capped ?? ""), { asked: lobbySites.length, capped });
  check("the lobby asks manifests only: no query string, no referrer, no cookie", lobbySites.length > 0 && lobbySites.every((x) => new URL(x.href).pathname === "/.well-known/nswp.json" && new URL(x.href).search === "" && !x.referer && !x.cookie), lobbySites.slice(0, 3));
  check("the lobby never asks the site of the world for adults", !lobbySites.some((x) => x.href.startsWith("https://w9.example/")), null);
  check("no page errors in the lobby", lobbyErrors.length === 0, lobbyErrors);
  await ctx2.close();
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
