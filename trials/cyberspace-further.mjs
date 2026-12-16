// Cyberspace's search, further back than the pool holds (the orchestrator, 2026-12-04: "fires only when the pool comes
// back full; our usual relays, until the oldest held, a few pages; searched on the device; 'found further back'"). In a
// real Chrome, a desk, a guest, real presses:
//   - stand-in relays hold 700 worlds, so the pool (the newest 500) comes back full;
//   - on the way in, and with nothing typed, nothing further back is asked;
//   - "lighthouse" typed: the one world that has it, older than the pool, is found further back and stands in the
//     search hall saying so; the older pages asked are the pool's own question with `until`, and nothing else (no
//     word, no tag, no person), a few at most, and they stop when the relays have nothing older;
//   - on a fresh device whose relays hold only 100 worlds (the pool not full), the same search asks nothing further back.
//
// What is real: this checkout's build under its built rules, the kit in it, every press. Made up: the relays (this
// script: the announcements, made here, answered newest first with `until` and `limit` honoured), each stranger's site
// (only the lighthouse's vouches), the operators' lists (trials/fixtures/blocked-world.json, the real ones), and BitLogin
// (blank pages: a guest). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/cyberspace-further.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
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

// 700 strangers' worlds, a key each, a minute apart, newest first. 650 is the lighthouse: older than the newest 500.
const T = Math.floor(Date.now() / 1000) - 3600;
const LIGHTHOUSE = 650;
const keyOf = (i) => Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 1 + (i % 250) : j === 1 ? 1 + Math.floor(i / 250) : j === 31 ? 7 : 3));
const WORLDS = Array.from({ length: 700 }, (_, i) =>
  core.finalizeEvent(
    core.buildWorldEvent({ d: `w${i}`, title: i === LIGHTHOUSE ? "The Old Lighthouse" : `Stranger's world ${i}`, summary: "Somewhere to walk about in.", url: `https://w${i}.example/`, topics: ["walk"], createdAt: T - i * 60 }),
    keyOf(i),
  ),
);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;
const listsFor = (f) => LISTS.filter((e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])));
const manifestFor = (i) => ({ schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLDS[i].pubkey]: { worlds: [`w${i}`] } }, worlds: { [`w${i}`]: { entry: { url: `https://w${i}.example/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] });
const broad = (f) => f.kinds?.includes(37300) && !f.authors && !f.ids && !f["#d"];

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** A visit to Cyberspace whose relays hold the first `held` worlds: searches for `word` and walks the search hall. */
async function visit(name, held) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const asked = [];
  const relayHolds = WORLDS.slice(0, held);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        for (const e of listsFor(f)) ws.send(JSON.stringify(["EVENT", m[1], e]));
        if (!broad(f)) continue;
        asked.push({ ...f, at: Date.now() });
        // As a relay answers: newest first, no newer than `until`, at most `limit`.
        for (const e of relayHolds.filter((e) => f.until === undefined || e.created_at <= f.until).slice(0, f.limit ?? relayHolds.length)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (/^w\d+\.example$/.test(url.hostname)) {
      const i = Number(url.hostname.slice(1, url.hostname.indexOf(".")));
      const cors = { "access-control-allow-origin": "*" };
      if (url.pathname === "/.well-known/nswp.json" && i === LIGHTHOUSE) return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifestFor(i)) });
      return route.fulfill({ status: 404, contentType: "text/plain", headers: cors, body: "" });
    }
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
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
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const cyber = () => ev(() => window.__bitportalTest.cyberspace?.() ?? null);
  await until(async () => ((await cyber())?.inside ? true : null), 30000);
  const press = async (thing) => {
    for (let i = 0; i < 10; i++) {
      await ev((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, thing);
      await page.waitForTimeout(500);
      const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, thing);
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
  // The pool, asked on the way in; then a while with nothing typed.
  await until(async () => ((await cyber())?.pool > 50 ? true : null), 30000);
  await page.waitForTimeout(2500);
  const beforeTyping = asked.filter((f) => f.until !== undefined).length;
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.type("lighthouse");
  await page.keyboard.press("Enter");
  await until(async () => ((await cyber())?.query === "lighthouse" ? true : null), 8000);
  // Older pages come and are searched; then the hall is walked to what was found.
  await until(async () => ((await cyber())?.foundFurther > 0 ? true : null), held > 500 ? 30000 : 6000);
  await page.waitForTimeout(1500);
  for (let m = 2; m <= 30; m += 1) {
    await ev((z) => window.__bitportalTest.teleport(0, z), 600 - m);
    await page.waitForTimeout(120);
    const c = await cyber();
    if (c?.halls?.search?.state === "done") break;
  }
  await page.waitForTimeout(1000);
  const c = await cyber();
  const further = asked.filter((f) => f.until !== undefined);
  const got = {
    pool: c?.pool,
    found: c?.found,
    foundFurther: c?.foundFurther,
    shown: c?.shown,
    searchWhy: c?.searchWhy,
    strangersShown: c?.strangersShown,
    beforeTyping,
    further: further.map(({ at, ...f }) => f),
    errors,
  };
  seen[name] = got;
  await ctx.close();
  return got;
}

try {
  const full = await visit("relays holding 700", 700);
  check("on the way in and with nothing typed, nothing further back is asked", full.beforeTyping === 0, full);
  check("a search finds the world older than the pool holds", full.foundFurther === 1 && (full.strangersShown ?? []).includes("The Old Lighthouse"), full);
  check("its door says it was found further back", (full.searchWhy ?? []).some((w) => /found further back/.test(w)), full.searchWhy);
  check(
    "what is asked further back is the pool's own question with `until`, and nothing else: no word, no tag, no person",
    full.further.length >= 1 && full.further.every((f) => JSON.stringify(Object.keys(f).sort()) === JSON.stringify(["kinds", "limit", "until"]) && f.limit === 500),
    full.further,
  );
  // Each relay is asked: so the count is pages × relays. The stand-ins hold 200 older than the pool: one page, then stop.
  const untils = [...new Set(full.further.map((f) => f.until))];
  check("one page further back is enough here, and the pages stop when the relays have nothing older", untils.length === 1 && untils[0] === WORLDS[499].created_at, { untils, oldestHeld: WORLDS[499].created_at });

  const small = await visit("relays holding 100", 100);
  check("where the pool isn't full, the same search asks nothing further back", small.further.length === 0 && !small.foundFurther, small);
  check("no page errors", full.errors.length === 0 && small.errors.length === 0, { full: full.errors, small: small.errors });
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 4000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
