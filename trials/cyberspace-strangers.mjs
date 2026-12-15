// Strangers' worlds in Cyberspace (design B, approved by the orchestrator, 2026-12-02; always on since the owner's word of
// the same day, "black list based"): a stranger's site is
// asked when the hall asks for that stranger's page, as the visitor walks near; only a stranger whose site vouches is
// handed to the hall; and the checks are bounded. In a real Chrome, a desk, a guest, real presses:
//   - on the way in (strangers' worlds are part of what is shown, the owner's word of 2026-12-02): the pool's one broad
//     question is asked, and no stranger's site is asked anything while the visitor stands at the panel;
//   - walking the search hall: the stranger whose site vouches (Garden Maze) stands, its picture shown as the visitor
//     walks (asked for from where its announcement says); the one whose site doesn't (Neon Gardens) is never handed;
//     the world for adults is never even asked about; strangers' sites are asked for their manifests only, with no
//     query string; every stranger there is to show is checked (the pool's sixty unlisted; the one for adults is never among them),
//     under the visit's cap, and the hall ends in the kit's own words, "That's all for now";
//   - the Room, afterwards: no stranger's door stands there (its frames are Cyberspace's and the visitor's own), and it
//     asks no site;
//   - the lobby, on a fresh device with an old "Show worlds no list names" kept on: every stranger's site is asked as
//     the page comes up, with no press (the owner, 2026-12-04, "Take your picks"); the one that vouches is shown, the
//     rest aren't; the old switch is gone, and its kept value does nothing.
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
//   npm run trial -- trials/cyberspace-strangers.mjs --arrival  (search before relay results)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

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
// Four more, for what a stranger's announcement may make visitors' browsers fetch unasked (the kit's publicAddressProblem):
// 10 vouches, its picture redirects elsewhere; 11 is at a bare private address; 12 vouches, its picture is at a bare
// private address; 13's manifest redirects elsewhere.
const ODD = { 10: "Redirect Garden", 11: "Private Garden", 12: "Picture Garden", 13: "Moved Garden" };
const titleOf = (i) => (i === 7 ? "Garden Maze" : i === 8 ? "Neon Gardens of the Deep" : i === 9 ? ADULT : ODD[i] ?? (i >= 100 && i < 160 ? `Quiet garden ${i}` : `Stranger's world ${i}`));
const isGarden = (i) => (i >= 7 && i <= 13) || (i >= 100 && i < 160);
const urlOf = (i) => (i === 11 ? "https://192.168.1.20/" : `https://w${i}.example/`);
const pictureOf = (i) => (i === 7 ? "https://w7.example/pano.webp" : i === 10 ? "https://w10.example/pano.webp" : i === 12 ? "https://192.168.1.21/pano.webp" : null);
const POOL = Array.from({ length: 500 }, (_, i) =>
  core.finalizeEvent(
    core.buildWorldEvent({
      d: `w${i}`,
      title: titleOf(i),
      summary: "Somewhere to walk about in.",
      url: urlOf(i),
      topics: ["walk", ...(isGarden(i) ? ["garden"] : [])],
      // A picture of its own: shown as the visitor walks, from where the announcement says.
      ...(pictureOf(i) ? { previews: [{ url: pictureOf(i), type: "pano", sha256: i.toString(16).padStart(2, "0").repeat(32) }] } : {}),
      ...(i === 9 ? { audience: "adult" } : {}),
      // The gardens are the newest: a copy reads at most sixty strangers' worlds, newest first.
      createdAt: T - (isGarden(i) ? i : 1000 + i) * 60,
    }),
    keys[i % keys.length],
  ),
);
const VOUCHES = new Set([7, 9, 10, 12]);
/** For the full hall: from then on every stranger's site vouches in the room (not 8's, nor the adult world's), so the hall is as long as it can be. */
let allVouch = false;
/** Requests that reached a private address, or followed a redirect elsewhere: there must be none. */
const leaked = [];
/** 10's picture and 13's manifest redirect elsewhere. */
const oddAnswer = (url, cors) =>
  (url.hostname === "w10.example" && url.pathname === "/pano.webp") || (url.hostname === "w13.example" && url.pathname === "/.well-known/nswp.json")
    ? { status: 302, headers: { ...cors, location: `https://elsewhere.example${url.pathname}` }, body: "" }
    : null;
// The operators' block lists, the real ones (read from public relays, trials/fixtures/blocked-world.json): strangers'
// worlds are held until both are read (src/shared/access-lists.ts, `denyRead`), so the stand-in relays give them.
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
const listsFor = (f) => LISTS.filter((e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])));
const manifestFor = (i) => ({ schema: "nswp/manifest/0.3", listing: "allow", publishers: { [POOL[i].pubkey]: { worlds: [`w${i}`] } }, worlds: { [`w${i}`]: { entry: { url: `https://w${i}.example/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] });

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const arrival = process.argv.includes("--arrival");
  let releasePool;
  const poolReady = new Promise((resolve) => { releasePool = resolve; });
  const asked = [];
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage(async (raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        asked.push(f);
        for (const e of listsFor(f)) ws.send(JSON.stringify(["EVENT", m[1], e]));
        if (!f.kinds?.includes(37300) || f.authors || f.ids || f["#d"]) continue;
        if (arrival) await poolReady;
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
    const away = oddAnswer(url, cors);
    if (away) return route.fulfill(away);
    if (url.pathname === "/.well-known/nswp.json" && (VOUCHES.has(i) || (allVouch && i !== 8 && i !== 9))) return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifestFor(i)) });
    return route.fulfill({ status: 404, contentType: "text/plain", headers: cors, body: "" });
  });
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (/^w\d+\.example$/.test(url.hostname)) return route.fallback();
    // Anything that would reach a private address, or where a redirect pointed: kept, and refused.
    if (/^192\.168\./.test(url.hostname) || url.hostname === "elsewhere.example") return leaked.push(url.href), route.abort();
    if (url.origin === "https://login.bitportal.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/walk/cyberspace/${arrival ? "#q=garden" : ""}`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing?.() === "none"), 120000);
  // Read in the room's frame, once it is there (it can be between loads for a moment).
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const cyber = () => ev(() => window.__bitportalTest.cyberspace?.() ?? null);
  await until(async () => ((await cyber())?.inside ? true : null), 30000);
  if (arrival) {
    const empty = await until(async () => {
      const c = await cyber();
      return c?.query === "garden" && c.found === 0 && c.halls?.search?.state === "done";
    }, 4000);
    releasePool();
    check("the arrival search ended empty before the relays answered", !!empty);
  }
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
  if (arrival) {
    check("the same search gained matches without typing again", !!await until(async () => (await cyber())?.found > 0));
    check("late matches stay private until walking into the hall", sites.length === 0, sites.slice(0, 3));
  } else {
    check("no stranger's site is asked anything while the visitor stands at the panel, with nothing searched", sites.length === 0, sites.slice(0, 3));
    await press("cyberspace-box");
    await page.waitForTimeout(300);
    await page.keyboard.type("garden");
    await page.keyboard.press("Enter");
    await until(async () => ((await cyber())?.query === "garden" ? true : null), 8000);
  }

  // ---- Walking the search hall (stand-in moves to where the keys would take them, a metre at a time).
  for (let m = 2; m <= 80; m += 1) {
    await ev((z) => window.__bitportalTest.teleport(0, z), 600 - m);
    await page.waitForTimeout(120);
    const c = await cyber();
    if (c?.halls?.search?.state === "done" && c.halls.search.says === "That's all for now") break;
  }
  await page.waitForTimeout(1500);
  const c = await cyber();
  const doors = c?.doorsAt?.filter((d) => d.arm === "search") ?? [];
  const maze = doors.find((d) => d.title === "Garden Maze");
  seen["strangers"] = { asked: c?.strangersAsked, shown: c?.strangersShown, leftOut: c?.strangersLeftOut, capReached: c?.capReached, hall: c?.halls?.search, sitesAsked: sites.length };
  // Since the owner's word of 2026-12-04 ("Take your picks"): a stranger's world that is shown shows its picture as the
  // visitor walks, fetched from where its announcement says (here its own site).
  check("the stranger whose site vouches stands in the hall, its picture shown as they walk, not held", !!c?.strangersShown?.includes("Garden Maze") && (!maze || maze.held === false), { shown: c?.strangersShown, maze });
  check("its picture was asked for, from where its announcement says", sites.some((s) => s.href === "https://w7.example/pano.webp"), sites.filter((s) => s.href.includes("w7.")));
  check("the stranger whose site doesn't vouch is never handed to the hall", !c?.strangersShown?.includes("Neon Gardens of the Deep") && !doors.some((d) => d.title === "Neon Gardens of the Deep") && sites.some((s) => s.href.startsWith("https://w8.example/")), { shown: c?.strangersShown, asked8: sites.some((s) => s.href.startsWith("https://w8.example/")) });
  check("the world for adults is never handed, and its site never asked at all", !c?.strangersShown?.includes(ADULT) && !sites.some((s) => s.href.startsWith("https://w9.example/")), sites.filter((s) => s.href.startsWith("https://w9.example/")));
  const manifests = sites.filter((s) => new URL(s.href).pathname === "/.well-known/nswp.json");
  check("what is asked of strangers' sites is their manifests, and the pictures of those shown: no query string, no referrer, no cookie", sites.length > 0 && sites.every((s) => (new URL(s.href).pathname === "/.well-known/nswp.json" || s.href === "https://w7.example/pano.webp" || s.href === "https://w10.example/pano.webp") && new URL(s.href).search === "" && !s.referer && !s.cookie), sites.slice(0, 3));
  // Every stranger the search found is checked: the 66 gardens that may be shown (the one for adults is left out before
  // they are counted), less the one at a private address, which is never asked; far under
  // the visit's cap (300, up from 48 on the owner's word), and the hall ends in the kit's own words.
  check("every stranger's site in the hall is checked, under the visit's cap, and the hall ends: That's all for now", c?.capReached !== true && c?.strangersAsked >= 65 && manifests.length === 65 && c.halls?.search?.state === "done" && c.halls.search.says === "That's all for now", seen["strangers"]);

  // What a stranger's announcement may make every visitor's browser fetch, unasked (the kit's publicAddressProblem).
  // The hall's pictures are fetched by the kit's own hall, for the nearest doors; the lobby's, by BitPortal's (below).
  check("a stranger whose picture is behind a redirect stands in the hall, and nothing is followed", !!c?.strangersShown?.includes("Redirect Garden") && !leaked.some((h) => h.includes("elsewhere.example/pano")), { shown: c?.strangersShown, leaked });
  check("a world at a bare private address: its site is never asked, and it isn't shown", !c?.strangersShown?.includes("Private Garden") && !leaked.some((h) => h.includes("192.168.1.20")), leaked);
  check("a picture at a bare private address: never asked, the door stands without it", !!c?.strangersShown?.includes("Picture Garden") && !leaked.some((h) => h.includes("192.168.1.21")), { shown: c?.strangersShown, leaked });
  check("a manifest behind a redirect: not followed, and the world isn't shown", !c?.strangersShown?.includes("Moved Garden") && sites.some((s) => s.href === "https://w13.example/.well-known/nswp.json") && !leaked.some((h) => h.includes("elsewhere.example/.well-known")), { shown: c?.strangersShown, leaked });

  // ---- A full hall: "walk" typed, which every world here says, so the search arm is every world there is to show, the pool's 300 strangers among them
  // (three a key, 300 in all: the owner's "Yes, 300", 2026-12-04). Walked to its end: how many doors, how many pages of
  // twelve, what the last one says, and how many sites a visit asks (at most 300). Every site asked from here vouches, so
  // the hall holds every stranger asked that isn't refused: those the garden walk found not vouching stay out.
  allVouch = true;
  await ev(() => window.__bitportalTest.teleport(0, 602.4));
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Backspace");
  // Nothing typed leaves the hall empty (the owner, 2026-12-04): "walk", which every world here says, finds them all.
  await page.keyboard.type("walk");
  await page.keyboard.press("Enter");
  await until(async () => ((await cyber())?.query === "walk" ? true : null), 8000);
  const fullFrom = sites.length;
  const fullAt = Date.now();
  let full = null;
  for (let m = 2; m <= 900; m += 2) {
    await ev((z) => window.__bitportalTest.teleport(0, z), 600 - m);
    await page.waitForTimeout(60);
    const h = (await cyber())?.halls?.search;
    if (h?.state === "done") {
      full = { ...h, walked: m };
      break;
    }
  }
  const afterFull = await cyber();
  seen["a full hall"] = { hall: full, pages: full ? Math.ceil(full.doors / 12) : null, asked: afterFull?.strangersAsked, sitesThisWalk: sites.length - fullFrom, seconds: Math.round((Date.now() - fullAt) / 1000), capReached: afterFull?.capReached };
  check("a full hall of every world there is to show pages twelve at a time to its end, and says \"That's all for now\"", !!full && full.doors > 200 && full.says === "That's all for now" && (afterFull?.strangersAsked ?? 0) <= 300, seen["a full hall"]);

  // ---- The Room (the Room is home, docs/plans/the-room-is-home.md): its frames are Cyberspace's and the visitor's own,
  // so no stranger's door stands there, even one known to vouch; strangers' worlds are Cyberspace's. Nothing is asked.
  const before = sites.length;
  await page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  const frames = await until(() => ev(() => window.__bitportalTest.state.frames ?? null), 15000);
  await page.waitForTimeout(1500);
  const roomDoors = await ev(() => window.__bitportalTest.doors?.().map((d) => d.title) ?? []);
  check("the Room stands no stranger's door, only its frames: Cyberspace and the visitor's own", !!frames && frames.saved.length === 0 && roomDoors.length === 0, { frames, roomDoors });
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
      const away = oddAnswer(url, cors);
      if (away) return route.fulfill(away);
      if (url.pathname === "/.well-known/nswp.json" && VOUCHES.has(i)) return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifestFor(i)) });
      return route.fulfill({ status: 404, contentType: "text/plain", headers: cors, body: "" });
    }
    if (/^192\.168\./.test(url.hostname) || url.hostname === "elsewhere.example") return leaked.push(url.href), route.abort();
    if (url.origin === "https://login.bitportal.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const lobby = await ctx2.newPage();
  const lobbyErrors = [];
  lobby.on("pageerror", (e) => lobbyErrors.push(String(e).slice(0, 200)));
  await lobby.goto(`${PORTAL}/doors/`, { timeout: 120000 });
  const lobbyManifests = () => lobbySites.filter((x) => new URL(x.href).pathname === "/.well-known/nswp.json");
  const shelfTitles = () => lobby.$$eval("section .doors li, section .doors a", (xs) => xs.map((x) => x.textContent ?? "")).then((xs) => xs.join(" | "));
  // No press (the owner, 2026-12-04): the strangers' sites are asked as the page comes up, twelve at a time.
  const lobbyAt = Date.now();
  const allAsked = await until(() => (lobbyManifests().length >= 299 ? true : null), 180000);
  seen["the lobby, a full pool"] = { manifests: lobbyManifests().length, seconds: Math.round((Date.now() - lobbyAt) / 1000) };
  await lobby.waitForTimeout(1500);
  const shown = await shelfTitles();
  check("the lobby asks every stranger's site as it comes up, with no press: the pool's 300, less the one at a private address, which is never asked", !!allAsked && lobbyManifests().length === 299 && (await lobby.$("#check-strangers")) === null, { asked: lobbyManifests().length });
  check("the stranger whose site vouches is shown; the one whose site doesn't isn't", /Garden Maze/.test(shown) && !/Neon Gardens/.test(shown), shown.slice(0, 300));
  check("the old switch is gone, and its kept value does nothing", (await lobby.$("#set-unlisted")) === null && (await lobby.$("#show-unlisted")) === null, null);
  check("the lobby asks manifests, and the pictures of strangers it shows: no query string, no referrer, no cookie", lobbySites.length > 0 && lobbySites.every((x) => (new URL(x.href).pathname === "/.well-known/nswp.json" || x.href === "https://w7.example/pano.webp" || x.href === "https://w10.example/pano.webp") && new URL(x.href).search === "" && !x.referer && !x.cookie), lobbySites.slice(0, 3));
  check("the lobby never asks the site of the world for adults", !lobbySites.some((x) => x.href.startsWith("https://w9.example/")), null);
  check("the lobby asks for the picture behind a redirect and follows nothing: the door shows its placeholder", lobbySites.some((x) => x.href === "https://w10.example/pano.webp") && !leaked.some((h) => h.includes("elsewhere.example")), { asked: lobbySites.filter((x) => x.href.includes("w10.")).map((x) => x.href), leaked });
  check("the lobby sends nothing to a private address, and follows no redirect", leaked.length === 0, leaked);
  check("no page errors in the lobby", lobbyErrors.length === 0, lobbyErrors);
  await ctx2.close();
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
