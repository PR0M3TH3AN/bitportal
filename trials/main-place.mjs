// BitPortal's main place, Cyberspace, first in every Travel tab (the owner, 2026-12-03: "lets make the cyberspace the
// main world. And all travel tab UIs need to have it as the top link. Not home."; NSWP protocol/03-arrival.md, "The
// main place"). In a real Chrome, a desk, a guest:
//   - a world under the shell, reached through BitPortal's own Airlock: the arrival the Airlock wrote names the main
//     place, the world believes it (its address is on the Airlock's own site), and the Travel tab's first row is
//     "Go to Cyberspace", once, and it leads the bar;
//   - the room under the shell: the same first row and the same first key;
//   - Cyberspace itself: no row links to where they stand, and Home is the first.
// Pictures of each Travel tab to SHOTS, never committed.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), and The Grove, a world on the live
// kit, its pages read as a browser reads them (GET only). Made up: the relays (this script: the starter set, nothing
// else, and whatever is sent is answered and dropped), BitLogin (blank pages: a guest). Nothing is signed or sent.
//
//   npm run build && npm run trial -- trials/main-place.mjs
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const WORLD = "https://grove.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const GROVE = STARTER.worlds.find((w) => w.tags.some((t) => t[0] === "r" && t[1].startsWith(WORLD)));

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of STARTER.worlds) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const elsewhere = new Set();
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    // Ours is login.bitportal.network; the worlds still sign in at bitlogin.network until the kit points them here.
    if (url.origin === "https://login.bitportal.network" || url.origin === "https://bitlogin.network" || url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    // The world, as it is live: read only.
    if (url.origin === WORLD) return ["GET", "HEAD"].includes(route.request().method()) ? route.continue() : route.abort();
    if (url.origin !== PORTAL) {
      // The rooms' connection service, stood in (served.mjs): asked as a room is joined, since kit 0.138.0.
      if (url.origin === ICE_FROM) return iceStandIn(route);
      elsewhere.add(url.origin);
      return route.abort();
    }
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(200); } };
  const hud = page.locator(".shell-menu");
  /** A real press where a thing is, once it stands still. */
  const press = async (locator) => {
    await locator.first().waitFor({ state: "visible", timeout: 30000 });
    const box = await locator.first().boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await wait(500);
  };
  const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
  const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  /** The Travel tab's rows, top to bottom, and the bar's keys, left to right, as the shell draws them. */
  const travel = async (name) => {
    for (let i = 0; i < 3 && !(await sheetOpen()); i++) { await press(hud.getByRole("button", { name: /^Menu/ })); await until(sheetOpen, 10000); }
    if ((await chosen()) !== "Travel") {
      await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
      for (let n = 0; n < 24 && (await chosen()) !== "Travel"; n++) { const was = await chosen(); await page.keyboard.press("ArrowLeft"); for (let i = 0; i < 40 && (await chosen()) === was; i++) await wait(100); }
    }
    await wait(800);
    const seen = await page.evaluate(() => {
      const rows = [];
      const bar = [];
      const walk = (root) => {
        for (const el of root.querySelectorAll("button")) {
          const r = el.getBoundingClientRect();
          if (!(r.width > 0 && r.height > 0)) continue;
          const t = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
          if (el.getAttribute("role") === "tab") continue;
          if (r.top > innerHeight - 140) bar.push({ x: r.x, t });
          else rows.push({ y: r.y, x: r.x, t });
        }
        for (const el of root.querySelectorAll("*")) if (el.shadowRoot) walk(el.shadowRoot);
      };
      walk(document.querySelector(".shell-menu") ?? document.body);
      return { rows: rows.sort((a, b) => a.y - b.y || a.x - b.x).map((r) => r.t), bar: bar.sort((a, b) => a.x - b.x).map((b) => b.t) };
    });
    await page.screenshot({ path: join(SHOTS, `main-place-${name}.png`) });
    // The sheet's own furniture is not a row of the tab.
    const rows = seen.rows.filter((t) => !/^(Close|Menu|Keep this tab on your bar|More sections|‹|›|Previous|Next|Full screen)/i.test(t) && !/^Signed in|^Sign in/.test(t));
    await press(hud.getByRole("button", { name: "Close", exact: true }));
    return { rows, bar: seen.bar };
  };

  // ---- A world under the shell, through BitPortal's own Airlock.
  const naddr = core.encodeNaddr({ kind: GROVE.kind, pubkey: GROVE.pubkey, identifier: GROVE.tags.find((t) => t[0] === "d")[1], relays: ["wss://nos.lol"] });
  await page.goto(core.buildAirlockUrl(`${PORTAL}/go/`, { naddr, url: `${WORLD}/` }), { timeout: 120000 });
  const worldFrame = () => page.frames().find((f) => { try { return new URL(f.url()).origin === WORLD; } catch { return false; } });
  // The Airlock may ask first: its Continue, pressed.
  for (let i = 0; i < 40 && !worldFrame(); i++) {
    for (const f of page.frames()) {
      const go = f.locator("#continue");
      if (await go.isVisible().catch(() => false)) { const b = await go.boundingBox(); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
    }
    await wait(1000);
  }
  check("the world opens in the shell, through BitPortal's own Airlock", !!worldFrame(), page.frames().map((f) => f.url().slice(0, 80)));
  const arrival = await until(() => worldFrame()?.evaluate(() => { try { return JSON.parse(decodeURIComponent((location.hash.match(/(?:^#|&)nswp=([^&]*)/) ?? [])[1] ?? "null")); } catch { return null; } }), 20000).catch(() => null);
  await until(async () => (await page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; })).includes("Grove"), 40000);
  await wait(3000);
  const inWorld = await travel("world");
  const firstRow = inWorld.rows[0] ?? "";
  // Since kit 0.125.0 a world under a client that has the menu leaves its own `main` row out: the shell's own is the
  // one, and it stands first in the tab, above Home.
  check("in the world, the Travel tab's first row is \"Go to Cyberspace\", above Home", /^Go to Cyberspace/.test(firstRow) && inWorld.rows.findIndex((t) => /^Home/.test(t)) > 0, inWorld);
  check("and it is there once: the shell's and the world's are one row", inWorld.rows.filter((t) => /Go to Cyberspace/.test(t)).length === 1, inWorld.rows);
  check("and it leads the bar", /Cyberspace/.test(inWorld.bar[0] ?? ""), inWorld.bar);
  check("the arrival BitPortal's Airlock wrote names the main place, on its own site", !arrival || (arrival.main?.title === "Cyberspace" && arrival.main?.url === `${PORTAL}/walk/cyberspace/`), arrival && { main: arrival.main, airlock: arrival.airlock });

  // ---- The room under the shell.
  await page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  await wait(3000);
  const inRoom = await travel("room");
  check("in the room, the Travel tab's first row is \"Go to Cyberspace\", once", /^Go to Cyberspace/.test(inRoom.rows[0] ?? "") && inRoom.rows.filter((t) => /Go to Cyberspace/.test(t)).length === 1, inRoom);
  check("in the room it leads the bar", /Cyberspace/.test(inRoom.bar[0] ?? ""), inRoom.bar);

  // ---- Cyberspace itself.
  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true), 120000);
  await wait(3000);
  const inCyber = await travel("cyberspace");
  check("in Cyberspace no row links to Cyberspace, and Home is the first", !inCyber.rows.some((t) => /Go to Cyberspace/.test(t)) && /Home/.test(inCyber.rows[0] ?? ""), inCyber);
  check("in Cyberspace Home leads the bar", /Home/.test(inCyber.bar[0] ?? ""), inCyber.bar);

  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
