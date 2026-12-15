// Sealed guest search against the actual signed Forge release. Build both sites first.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);

const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const base = join(NSWP, "sites/forge");
const read = (path) => JSON.parse(readFileSync(join(base, "door", path), "utf8"));
const levels = read("catalog.json");
const POOL = [read("forge.event.json"), ...levels.map((row) => read(row.slug + ".event.json"))];
const forge = servedFrom(join(base, "dist"));
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
const listsFor = (f) =>
  LISTS.filter(
    (e) =>
      (!f.kinds || f.kinds.includes(e.kind)) &&
      (!f.authors || f.authors.includes(e.pubkey)) &&
      (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])),
  );
const browser = await pw.chromium.launch({
  channel: "chrome",
  headless: true,
  args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const arrival = true;
  let releasePool;
  const poolReady = new Promise((resolve) => {
    releasePool = resolve;
  });

  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage(async (raw) => {
      let m;
      try {
        m = JSON.parse(String(raw));
      } catch {
        return;
      }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        for (const e of listsFor(f)) ws.send(JSON.stringify(["EVENT", m[1], e]));
        if (f.kinds && !f.kinds.includes(37300)) continue;
        if (arrival && !f.authors && !f.ids && !f["#d"]) await poolReady;
        const matches = POOL.filter(
          (e) =>
            (!f.authors || f.authors.includes(e.pubkey)) &&
            (!f.ids || f.ids.includes(e.id)) &&
            Object.keys(f)
              .filter((k) => k.startsWith("#"))
              .every((k) => e.tags.some((t) => t[0] === k.slice(1) && f[k].includes(t[1]))),
        );
        for (const e of matches.slice(0, f.limit ?? POOL.length)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();

    if (url.origin === "https://forge.bitblocks.network") return forge(route, url.pathname);
    if (url.origin === "https://login.bitportal.network")
      return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => {
    const end = Date.now() + ms;
    for (;;) {
      const got = await Promise.resolve()
        .then(ask)
        .catch(() => null);
      if (got || Date.now() > end) return got;
      await page.waitForTimeout(150);
    }
  };
  await page.goto(`${PORTAL}/walk/cyberspace/${arrival ? "#q=%23forge" : ""}`, { timeout: 120000 });
  const room = () =>
    page.frames().find((f) => {
      try {
        return new URL(f.url()).pathname.startsWith("/walk/");
      } catch {
        return false;
      }
    });
  await until(
    () => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing?.() === "none"),
    120000,
  );
  // Read in the room's frame, once it is there (it can be between loads for a moment).
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const cyber = () => ev(() => window.__bitportalTest.cyberspace?.() ?? null);
  await until(async () => ((await cyber())?.inside ? true : null), 30000);

  await page.waitForTimeout(350);
  releasePool();
  await until(async () => (await cyber())?.found >= levels.length, 8000);
  // ---- Walking the search hall (stand-in moves to where the keys would take them, a metre at a time).
  for (let m = 2; m <= 22; m += 1) {
    await ev((z) => window.__bitportalTest.teleport(0, z), 600 - m);
    await page.waitForTimeout(120);
    const c = await cyber();
    if (c?.halls?.search?.state === "done" && c.halls.search.says === "That's all for now") break;
  }
  await page.waitForTimeout(1500);
  const c = await cyber();

  console.log({ query: c.query, found: c.found, shown: c.strangersShown, asked: c.strangersAsked, pool: c.pool, errors });
  if (errors.length || !levels.length || !levels.every((d) => c.strangersShown.includes(d.name))) throw Error("Missing Forge door");
  // Direct entry under the shell uses the parent kit, rather than the standalone HUD.
  const world = "https://forge.bitblocks.network/";
  // Simulate the Airlock remembering consent for this origin in this tab.
  await page.evaluate(() => {
    localStorage.setItem("nswp:full", "1");
    sessionStorage.setItem("bitportal:shell-shown", JSON.stringify(["https://forge.bitblocks.network"]));
  });
  await page.goto("about:blank");
  await page.goto(PORTAL + "/shell/#to=" + encodeURIComponent(world));
  const frame = await until(() => page.frames().find((f) => f.url().startsWith(world)));
  if (!frame)
    console.log(
      page.frames().map((f) => f.url()),
      errors,
    );
  if (!frame) throw Error("No Forge frame in shell: " + page.url());
  await frame.getByLabel("Forge workspace").waitFor({ timeout: 25000 });
  const shortcut = page.locator(".shell-menu nswp-hud .full");
  if (!(await shortcut.count()) || (await shortcut.isVisible())) throw Error("Shell shortcut conflict");
  const flat = await frame.evaluate(() => window.__forge.recipe());
  if (flat.edits.length || flat.studio || flat.terrain.heightMm) throw Error("Expected a blank editor");
  await frame.getByRole("button", { name: "Worlds", exact: true }).click({ timeout: 6000 });
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: /Official worlds/ }).click({ timeout: 6000 });
  await page
    .getByRole("button", { name: /Woodland · Orchard/ })
    .first()
    .click({ timeout: 6000 });
  await page.getByRole("button", { name: /Edit a copy/ }).waitFor({ timeout: 6000 });
  if (!(await page.getByRole("button", { name: /Travel here/ }).isVisible()) || errors.length)
    throw Error("Expected travel option " + errors);
  console.log("Shell guest has a blank editor, clear toolbar, Edit and Travel here.");
  await page.getByRole("button", { name: /Travel here/ }).click({ timeout: 6000 });
  const airlock = await until(() => page.frames().find((f) => f.url().startsWith(PORTAL + "/go/")));
  if (!airlock) throw Error("No Airlock after Travel here. Frames " + page.frames().map((f) => f.url().split("#")[0]));
  const go = airlock.getByRole("button", { name: /^Continue to forge\.bitblocks\.network/ });
  await go.click({ timeout: 18000 });
  const here = await until(() => page.frames().find((f) => f.url().startsWith(world + "woodland")), 18000);
  if (!here) throw Error("Did not travel to Woodland");
  const state = await until(() => here.evaluate(() => window.__nswpTest?.state?.forge?.ready && window.__nswpTest.state.forge), 25000);
  if (!state?.exploring || state.root !== levels.find((d) => d.slug === "woodland").root || errors.length)
    throw Error("Wrong visitor state " + JSON.stringify({ state, errors }).slice(0, 650));
  console.log("Travel here crossed the Airlock and opened the signed Woodland revision in Explore.");
} finally {
  await browser.close();
}
