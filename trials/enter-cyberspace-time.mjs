// How long "Enter Cyberspace" takes, from the real press on the front page to standing in the hall, and what the time
// goes to. A first visit (nothing kept) and a second one (the files the build's own rules keep for good aren't asked for,
// the rest are asked about again), each on a home line and on a phone's. It prints times and checks only that the visitor gets there.
//
// Then the room by its own address, the same way: from opening it until they can move.
//
// What is real: the build under its built rules (trials/served.mjs), the press, the room, the kit. Made up: the line (a
// wait per file and a shared speed, by each file's gzipped size, a little more than the site sends), the relays (empty),
// BitLogin (blank: a guest). Nothing reaches the network. The times are this machine's: with software drawing (the
// default) the drawing steps are far slower than on a graphics card. GPU=1 draws with this machine's own, GPU=vulkan with it
// through Vulkan, and the run stops if the page draws in software after all.
//
//   npm run build && npm run trial -- trials/enter-cyberspace-time.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.ENTER_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const drawing = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
/** Milliseconds before a file starts, and megabits a second for all of them together. */
const LINES = { home: { wait: 30, mbps: 50 }, phone: { wait: 80, mbps: 10 } };
/** The page's own work slowed so many times, as a phone's or a headset's is; its workers and the graphics card aren't. */
const SLOW = Number(process.env.SLOW ?? 1);
const ROUNDS = Number(process.env.ROUNDS ?? 1);
setTimeout(() => { console.log("FAIL not over in nine minutes"); process.exit(1); }, 540000).unref();

const sizes = new Map();
const sizeOf = (path) => {
  if (!sizes.has(path)) { const on = join(DIST, path.endsWith("/") ? `${path}index.html` : path); sizes.set(path, existsSync(on) ? gzipSync(readFileSync(on)).length : 300); }
  return sizes.get(path);
};
/** Whether the build's rules let a browser keep a file for good. */
const cacheRules = (JSON.parse(readFileSync(join(DIST, "vercel.json"), "utf8")).headers ?? []).flatMap((rule) => rule.headers.filter((h) => /^cache-control$/i.test(h.key)).map((h) => ({ fits: new RegExp(`^${rule.source}$`), forGood: /immutable/.test(h.value) })));
const keptForGood = (path) => cacheRules.filter((rule) => rule.fits.test(path)).at(-1)?.forGood ?? false;
/** In the room's frame: when the room is ready, when Cyberspace begins to show through the stars, and when they are gone. */
const watch = () => {
  const seen = (globalThis.__enterTimes = { busy: [], sorts: [] });
  // The sorting of worlds for the room's doors (`orderEntries` in src/walk/main.ts) has a worker of its own: from when it
  // is made to when it is put away, its script fetched and all.
  const Real = globalThis.Worker;
  if (Real) globalThis.Worker = class extends Real {
    constructor(url, o) {
      super(url, o);
      if (!String(url).includes("feed-worker")) return;
      this.sort = { from: performance.timeOrigin + performance.now(), to: null };
      seen.sorts.push(this.sort);
    }
    terminate() {
      if (this.sort) this.sort.to ??= performance.timeOrigin + performance.now();
      super.terminate();
    }
  };
  // When the page was too busy to do anything else (over 50 ms at a time): work, as against waiting.
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) seen.busy.push([performance.timeOrigin + e.startTime, e.duration]); }).observe({ type: "longtask", buffered: true }); } catch { /* not told */ }
  const look = () => {
    const s = globalThis.__bitportalTest?.state;
    const now = performance.timeOrigin + performance.now();
    if (s?.ready && !seen.ready) seen.ready = now;
    // The room by its own address: ready, and its arrival no longer holding them (the same rule as Cyberspace's, below).
    if (seen.ready && !seen.place && !seen.room && ["opening", "none"].includes(globalThis.__bitportalTest.crossing?.())) seen.room = now;
    if (s?.place === "cyberspace" && !seen.place) seen.place = now;
    if (seen.place) {
      const flight = globalThis.__bitportalTest.crossing?.();
      if ((flight === "opening" || flight === "none") && !seen.shows) seen.shows = now;
      if (flight === "none") { seen.there = now; return; }
    }
    requestAnimationFrame(look);
  };
  if (location.pathname.startsWith("/walk/")) requestAnimationFrame(look);
};

let failed = 0;
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), ...drawing] });
try {
  const about = await browser.newPage();
  const card = await about.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : "none"; });
  await about.close();
  const software = /swiftshader|llvmpipe|softpipe|software|^none$/i.test(card);
  console.log(`the page's work slowed ${SLOW} times; drawn by: ${card}${software ? " (SOFTWARE: the drawing steps are slower than a visitor's)" : ""}`);
  if (process.env.GPU && software) throw new Error("GPU=1 was asked for, but the page draws in software: nothing measured");
  // "room": the room by its own address, from opening it until they can move. "hall": the press on the front page.
  for (let n = 0; n < ROUNDS; n++) for (const ways of ["hall", "room"]) for (const [line, { wait, mbps }] of Object.entries(LINES)) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
    await ctx.addInitScript(watch);
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    const kept = new Set();
    let free = 0;
    let asked = [];
    await ctx.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (url.origin === ICE_FROM) return iceStandIn(route);
      if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.abort();
      if (kept.has(url.pathname) && keptForGood(url.pathname)) return portal(route, url.pathname).catch(() => {});
      const bytes = kept.has(url.pathname) ? 0 : sizeOf(url.pathname);
      kept.add(url.pathname);
      const from = Date.now() + wait;
      free = Math.max(free, from) + (bytes * 8) / (mbps * 1000);
      const at = bytes ? free : from;
      asked.push({ path: url.pathname, bytes, at });
      await new Promise((done) => setTimeout(done, at - Date.now()));
      return portal(route, url.pathname).catch(() => {});
    });
    for (const visit of ways === "room" ? ["the room, first visit", "the room, second visit"] : ["first visit", "second visit"]) {
      const page = await ctx.newPage();
      if (SLOW > 1) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: SLOW });
      let pressed;
      if (ways === "room") {
        asked = [];
        pressed = Date.now();
        await page.goto(`${PORTAL}/walk/`, { timeout: 60000, waitUntil: "commit" });
      } else {
        await page.goto(`${PORTAL}/`, { timeout: 60000, waitUntil: "load" });
        await page.waitForTimeout(1500);
        asked = [];
        const box = await page.locator("#walk-in").boundingBox();
        pressed = Date.now();
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      }
      const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
      let t = null;
      while (Date.now() - pressed < 60000) {
        t = await Promise.resolve().then(() => room()?.evaluate(() => ({ ...globalThis.__enterTimes, start: performance.timeOrigin }))).catch(() => null);
        if (ways === "room" ? t?.room : t?.there) break;
        await page.waitForTimeout(250);
      }
      const name = `${line}, ${visit}`;
      if (!(ways === "room" ? t?.room : t?.there)) { failed++; console.log(`FAIL ${name}: not there within a minute ${JSON.stringify(t)}`); await page.close(); continue; }
      const s = (ms) => (ms / 1000).toFixed(2);
      const kb = (l) => Math.round(l.reduce((k, a) => k + a.bytes, 0) / 1024);
      const before = asked.filter((a) => a.at <= t.ready);
      const code = Math.max(...before.filter((a) => a.path.endsWith(".js")).map((a) => a.at));
      if (ways === "room") {
        const work = (from, to) => s(t.busy.reduce((k, [at, ms]) => k + Math.max(0, Math.min(to, at + ms) - Math.max(from, at)), 0));
        console.log(`ok   ${name}: ${s(t.room - pressed)} s from opening the address until they can move in the room`);
        console.log(`       page begun ${s(t.start - pressed)} | last code file before ready ${s(code - pressed)} (${before.length} files, ${kb(before)} KB) | room ready ${s(t.ready - pressed)} | busy: to the last code file ${work(t.start, code)}, from there to ready ${work(code, t.ready)} of ${s(t.ready - code)}`);
        await page.close();
        continue;
      }
      const after = asked.filter((a) => a.at > t.ready && a.at <= t.there);
      console.log(`ok   ${name}: ${s(t.shows - pressed)} s from the press until they can move in Cyberspace (the stars gone at ${s(t.there - pressed)})`);
      console.log(`       page in the frame begun ${s(t.start - pressed)} | last code file before ready ${s(code - pressed)} (${before.length} files, ${kb(before)} KB) | room ready ${s(t.ready - pressed)} | Cyberspace is the place ${s(t.place - pressed)} (${after.length} more files, ${kb(after)} KB) | begins to show, and walking is let (travelHeld in src/walk/main.ts) ${s(t.shows - pressed)}`);
      const busy = (from, to) => s(t.busy.reduce((k, [at, ms]) => k + Math.max(0, Math.min(to, at + ms) - Math.max(from, at)), 0));
      console.log(`       busy: to the last code file ${busy(t.start, code)} | from there to ready ${busy(code, t.ready)} of ${s(t.ready - code)} | from ready to moving ${busy(t.ready, t.shows)} of ${s(t.shows - t.ready)}`);
      console.log(`       the sorting for the room's doors: ${t.sorts.map((w) => `${s(w.from - pressed)} to ${w.to ? s(w.to - pressed) : "not over"} = ${w.to ? s(w.to - w.from) : "?"} s`).join("; ") || "none"}`);
      console.log(`       asked for after the code: ${asked.filter((a) => a.at > code - 1 && a.at <= t.there).map((a) => `${a.path} ${s(a.at - pressed)}`).join(", ").slice(0, 900) || "nothing"}`);
      await page.close();
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(failed ? `${failed} never got there` : "every visit got there");
process.exit(failed ? 1 : 0);
