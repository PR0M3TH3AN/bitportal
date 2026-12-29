// Where a phone's time goes between opening BitPortal and being able to walk, stage by stage: the page that keeps the
// screen, the place's code, starting it, building the room, its programs, and Cyberspace. Beside it the figure the daily
// totals count for the same visit (`arrive-time`, src/shared/tell-outcome.ts), which starts with the place's own page.
//
// Cyberspace by a link to it (which loads the place's code, then opens the page that keeps the screen, then the place in
// it) and by the press on the front page, and the room by its link; a first visit and a second. RELAYS=silent opens the relays and never
// lets them answer: a wait for a relay shows as a difference. It prints times and checks only that the visitor gets there.
//
// Real: the build under its built rules, a phone's size and touch, the page. Made up: the line (a wait for each file and
// one shared speed, by gzipped size), a slower processor (SLOW, the page's own thread only: not its workers or the
// graphics card), the relays, BitLogin (blank: nobody signed in). Files come from this trial, so the browser may not keep
// compiled code for a second visit as it can for a real visitor. Nothing reaches the network. No real phone is measured.
//
//   npm run build && SLOW=4 GPU=vulkan ROUNDS=3 npm run trial -- trials/phone-arrival-time.mjs
//   SHOTS=<folder> also keeps what the screen shows each second, in one more visit whose times aren't used.
//
// To compare two builds (never merged; for PR 866), one run for each, in the order A B B A:
//   LINE="slow 4G"  only this line ("fast" is there too)   HEADSET=1  a desk-sized page with the kit's made-up headset, links only
//   OUT=<file.json>  every visit's figures, for trials/arrival-compare.mjs
//
// Two trials of a mend, made by this trial's own serving, with the build as it is:
//   EARLY=1    a small script first in the room's and Cyberspace's page sends a link into the page that keeps the screen before
//              the place's code is asked for (the choices of `shellWanted`, but for ?plain=0 and the move's switch).
//   LETTERS=free  the letters' files cost the line nothing: the most that not waiting for them could give.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const drawing = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
/** Milliseconds before a file starts, and megabits a second for all of them together. */
const LINES = { "4G": { wait: 100, mbps: 9 }, "slow 4G": { wait: 150, mbps: 1.6 }, fast: { wait: 20, mbps: 60 } };
const ONLY = process.env.LINE ? [process.env.LINE] : ["4G", "slow 4G"];
if (!ONLY.every((line) => LINES[line])) throw new Error(`LINE is one of: ${Object.keys(LINES).join(", ")}`);
const HEADSET = process.env.HEADSET === "1";
const SLOW = Number(process.env.SLOW ?? 4);
const ROUNDS = Number(process.env.ROUNDS ?? 1);
const SILENT = process.env.RELAYS === "silent";
const EARLY = process.env.EARLY === "1";
const FREE_LETTERS = process.env.LETTERS === "free";
const DECIDES = `(() => { try {
  if (window.top !== window || typeof (window.nswp || {}).navigate === "function") return;
  if (new URLSearchParams(location.search).get("plain") === "1" || sessionStorage.getItem("bitportal:plain") === "1") return;
  location.replace("/shell/#to=" + encodeURIComponent(location.pathname + location.search + location.hash));
} catch {} })();`;
const PHONE = HEADSET ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
setTimeout(() => { console.log("FAIL not over in twenty minutes"); process.exit(1); }, 1_200_000).unref();

const sizes = new Map();
const sizeOf = (path) => {
  if (!sizes.has(path)) { const on = join(DIST, path.endsWith("/") ? `${path}index.html` : path); sizes.set(path, existsSync(on) ? gzipSync(readFileSync(on)).length : 300); }
  return sizes.get(path);
};
const cacheRules = (JSON.parse(readFileSync(join(DIST, "vercel.json"), "utf8")).headers ?? []).flatMap((rule) => rule.headers.filter((h) => /^cache-control$/i.test(h.key)).map((h) => ({ fits: new RegExp(`^${rule.source}$`), forGood: /immutable/.test(h.value) })));
const keptForGood = (path) => cacheRules.filter((rule) => rule.fits.test(path)).at(-1)?.forGood ?? false;

/** Times of the place's own page, all on the clock the trial's own is on. */
const watch = () => {
  const now = () => performance.timeOrigin + performance.now();
  if (window.top === window) addEventListener("message", (e) => {
    if (e.data?.nswp === "outcome" && e.data.name === "arrive") globalThis.__counted = e.data;
  }, true);
  // When the page itself first shows anything (its words or a picture; the 3D canvas is told apart, as "drawn").
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === "first-contentful-paint") {
    globalThis.__firstSeen = performance.timeOrigin + e.startTime;
    // The first words of the whole trip: a link's first page may show them before the page that keeps the screen does.
    if (window.top === window && location.pathname !== "/") sessionStorage.setItem("trial:first-words", String(Math.min(Number(sessionStorage.getItem("trial:first-words") ?? Infinity), globalThis.__firstSeen)));
  } }).observe({ type: "paint", buffered: true }); } catch { /* not told */ }
  if (!location.pathname.startsWith("/walk/")) return;
  const seen = (globalThis.__phoneTimes = { busy: [] });
  const once = (name) => { seen[name] ??= now(); };
  // The 3D canvas is asked for once the code runs and the letters are in.
  const context = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...a) { if (/^webgl/.test(kind)) once("canvas"); return context.call(this, kind, ...a); };
  // The room's doors are put in order by a worker: from when it is made to when it is put away.
  const Real = globalThis.Worker;
  if (Real) globalThis.Worker = class extends Real {
    constructor(url, o) { super(url, o); if (String(url).includes("feed-worker")) { this.sorts = true; once("sortFrom"); } }
    terminate() { if (this.sorts) once("sortTo"); super.terminate(); }
  };
  for (const [name, mark] of [["linkProgram", "program"], ["drawElements", "drawn"], ["drawArrays", "drawn"], ["drawElementsInstanced", "drawn"], ["drawArraysInstanced", "drawn"]]) {
    const real = WebGL2RenderingContext.prototype[name];
    WebGL2RenderingContext.prototype[name] = function (...a) { WebGL2RenderingContext.prototype[name] = real; once(mark); return real.apply(this, a); };
  }
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) seen.busy.push([performance.timeOrigin + e.startTime, e.duration]); }).observe({ type: "longtask", buffered: true }); } catch { /* not told */ }
  const toCyberspace = location.pathname.startsWith("/walk/cyberspace");
  const look = () => {
    const t = globalThis.__bitportalTest;
    if (t?.state?.ready) once("ready");
    if (t?.state?.place === "cyberspace") once("place");
    // The rule walking goes by (`travelHeld` in src/walk/main.ts).
    if ((toCyberspace ? seen.place : seen.ready) && ["opening", "none"].includes(t.crossing?.())) return once("walks");
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
};

const s = (ms) => (ms / 1000).toFixed(2);
const middle = (l) => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)];
const all = new Map();
let failed = 0;
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), ...drawing] });
try {
  const about = await browser.newPage();
  const card = await about.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : "none"; });
  await about.close();
  const software = /swiftshader|llvmpipe|softpipe|software|^none$/i.test(card);
  console.log(`${EARLY ? "EARLY: a link goes on before the place's code; " : ""}${FREE_LETTERS ? "LETTERS free; " : ""}the page's work slowed ${SLOW} times; relays ${SILENT ? "silent" : "answer at once, with nothing"}; drawn by: ${card}${software ? " (SOFTWARE)" : ""}`);
  if (process.env.GPU && software) throw new Error("GPU was asked for, but the page draws in software: nothing measured");

  const visits = async (place, line, { shots = false } = {}) => {
    const { wait, mbps } = LINES[line];
    const [cyber, pressed] = [place.startsWith("Cyberspace"), place.endsWith("front page")];
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...PHONE });
    await ctx.addInitScript(watch);
    // The notices of a first visit are put away beforehand: they'd lie over the front page's button.
    await ctx.addInitScript(() => { try { for (const [k, v] of [["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"]]) localStorage.setItem(k, v); } catch { /* a frame that keeps nothing */ } });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { if (SILENT) return; let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    const kept = new Set();
    const given = new Set();
    ctx.on("requestfailed", (request) => given.add(request));
    let line1 = Promise.resolve();
    /** The build's file, or with EARLY the page with the small script in its head, right after the kit's early listener. */
    const answer = (route, path) => {
      if (EARLY && path === "/early-shell.js") return route.fulfill({ status: 200, contentType: "text/javascript", headers: { "cache-control": "no-cache" }, body: DECIDES });
      if (!EARLY || !["/walk/", "/walk/cyberspace/"].includes(path)) return portal(route, path);
      return portal({ fulfill: (o) => { const page = String(o.body), first = '<script src="/early.js"></script>'; if (page.split(first).length !== 2) throw new Error("the page's head isn't as this trial knows it"); return route.fulfill({ ...o, body: page.replace(first, `${first}\n<script src="/early-shell.js"></script>`) }); } }, path);
    };
    let asked = [];
    await ctx.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (url.origin === ICE_FROM) return iceStandIn(route);
      if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.abort();
      if (EARLY && url.pathname === "/early-shell.js" && !sizes.has(url.pathname)) sizes.set(url.pathname, gzipSync(DECIDES).length);
      if (kept.has(url.pathname) && keptForGood(url.pathname)) return answer(route, url.pathname).catch(() => {});
      const bytes = kept.has(url.pathname) || (FREE_LETTERS && url.pathname.startsWith("/fonts/")) ? 0 : sizeOf(url.pathname);
      const from = Date.now() + wait;
      const entry = { path: url.pathname, bytes, at: Infinity };
      asked.push(entry);
      const until = (at) => new Promise((done) => setTimeout(done, Math.max(0, at - Date.now())));
      if (!bytes) await until(from);
      else {
        // One line, a file after the other as they were asked for. One given up (the page has gone on) takes no
        // more of it and isn't kept.
        const turn = line1.then(async () => {
          await until(from);
          if (given.has(route.request())) return false;
          // Given up on the way: the line is free for the next from there on.
          for (const end = Date.now() + (bytes * 8) / (mbps * 1000); Date.now() < end; ) {
            await until(Math.min(end, Date.now() + 40));
            if (given.has(route.request())) return false;
          }
          return true;
        });
        line1 = turn.catch(() => {});
        if (!(await turn)) { entry.bytes = 0; entry.gone = true; return; }
        if (!given.has(route.request())) kept.add(url.pathname);
        else entry.gone = true;
      }
      entry.at = Date.now();
      return answer(route, url.pathname).catch(() => {});
    });
    for (const visit of shots ? ["first"] : ["first", "second"]) {
      const page = await ctx.newPage();
      if (SLOW > 1) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: SLOW });
      asked = [];
      let opened;
      if (pressed) {
        await page.goto(`${PORTAL}/`, { timeout: 60000, waitUntil: "load" });
        await page.waitForTimeout(1500);
        const box = await page.locator("#walk-in").boundingBox();
        asked = [];
        opened = Date.now();
        await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
      } else {
        opened = Date.now();
        await page.goto(`${PORTAL}${cyber ? "/walk/cyberspace/" : "/walk/"}${HEADSET ? "?xr=emulate" : ""}`, { timeout: 60000, waitUntil: "commit" });
      }
      const room = () => page.frames().find((f) => { try { return f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
      let t = null;
      for (let n = 0; Date.now() - opened < 60000; n++) {
        t = await Promise.resolve().then(() => room()?.evaluate(() => ({ ...globalThis.__phoneTimes, start: performance.timeOrigin }))).catch(() => null);
        if (t?.walks) break;
        if (shots) await page.screenshot({ path: join(process.env.SHOTS, `phone-time-${place.replace(/\W+/g, "-").toLowerCase()}-${line.replace(" ", "-")}-${String(n).padStart(2, "0")}-${s(Date.now() - opened)}s.png`) }).catch(() => {});
        await page.waitForTimeout(shots ? 700 : 250);
      }
      const name = `${place}, ${line}, ${visit} visit`;
      if (!t?.walks) { failed++; console.log(`FAIL ${name}: can't walk within a minute ${JSON.stringify(t).slice(0, 400)}`); await page.close(); continue; }
      if (shots) { await page.close(); continue; }
      await page.waitForTimeout(500);
      const counted = await page.evaluate(() => globalThis.__counted ?? null).catch(() => null);
      const [keeper, firstSeen, words] = await page.evaluate(() => [location.pathname.startsWith("/shell") ? performance.timeOrigin : null, globalThis.__firstSeen ?? null, Number(sessionStorage.getItem("trial:first-words")) || null]).catch(() => [null, null, null]);
      if (keeper === null) { failed++; console.log(`FAIL ${name}: not inside the page that keeps the screen (${page.url()})`); await page.close(); continue; }
      const code = Math.max(t.start, ...asked.filter((a) => a.path.endsWith(".js") && a.at <= t.canvas).map((a) => a.at));
      const end = t.place ?? t.ready;
      const marks = [["before the page that keeps the screen", opened, keeper], ["that page, to the place's own", keeper, t.start], ["place's code comes", t.start, code], ["code starts, letters", code, t.canvas], ["room built", t.canvas, t.program ?? t.ready], ["room's programs, to ready", t.program ?? t.ready, t.ready], ...(cyber ? [["Cyberspace built and shown", t.ready, end]] : []), ["then until they walk", end, t.walks]];
      const busy = (from, to) => t.busy.reduce((k, [at, ms]) => k + Math.max(0, Math.min(to, at + ms) - Math.max(from, at)), 0);
      const kb = Math.round(asked.filter((a) => a.at <= t.walks).reduce((k, a) => k + a.bytes, 0) / 1024);
      const row = { walks: t.walks - opened, counted: counted?.ms ?? null, firstSeen: firstSeen ? firstSeen - opened : null, words: words ? words - opened : null, kb, stages: marks.map(([words, a, b]) => [words, b - a, busy(a, b)]) };
      if (!all.has(name)) all.set(name, []);
      all.get(name).push(row);
      console.log(`ok   ${name}: walks at ${s(row.walks)} s; counted as ${row.counted === null ? "NOT HEARD" : s(row.counted)}; ${kb} KB; first drawn at ${t.drawn ? s(t.drawn - opened) : "?"}; the page that keeps the screen first shows something at ${firstSeen ? s(firstSeen - opened) : "?"}; first words at ${words ? s(words - opened) : "?"}; doors sorted in ${t.sortTo ? s(t.sortTo - t.sortFrom) : "?"}`);
      console.log(`       ${row.stages.map(([words, ms, work]) => `${words} ${s(ms)} (busy ${s(work)})`).join(" | ")}`);
      if (visit === "first") {
        const mine = asked.filter((a) => a.at <= t.walks && a.bytes);
        const kind = (a) => (a.path.startsWith("/fonts/") ? "letters" : a.path.endsWith(".js") ? "code" : /\.(png|jpe?g|webp|svg|ktx2|glb)$/.test(a.path) ? "pictures" : /\.(mp3|ogg|wav|m4a|webm)$/.test(a.path) ? "sounds" : "the rest");
        const sums = {};
        for (const a of mine) sums[kind(a)] = (sums[kind(a)] ?? 0) + a.bytes / 1024;
        console.log(`       KB: ${Object.entries(sums).map(([k, n]) => `${k} ${Math.round(n)}`).join(", ")}; largest: ${[...mine].sort((a, b) => b.bytes - a.bytes).slice(0, 8).map((a) => `${a.path} ${Math.round(a.bytes / 1024)}`).join(", ")}; asked for and given up: ${asked.filter((a) => a.gone).length}`);
      }
      await page.close();
    }
    await ctx.close();
  };
  for (let n = 0; n < ROUNDS; n++) for (const line of ONLY) for (const place of ["Cyberspace by a link", ...(HEADSET ? [] : ["Cyberspace from the front page"]), "the room by a link"]) await visits(place, line);
  if (process.env.SHOTS) for (const place of ["Cyberspace by a link", "Cyberspace from the front page"]) await visits(place, "4G", { shots: true });
} finally {
  await browser.close();
}
for (const [name, rows] of all) {
  const counted = rows.map((r) => r.counted).filter((x) => x !== null);
  console.log(`MEASURED ${name}, middle of ${rows.length}: walks ${s(middle(rows.map((r) => r.walks)))}, counted ${counted.length ? s(middle(counted)) : "?"}, first seen ${s(middle(rows.map((r) => r.firstSeen ?? 0)))} | ${rows[0].stages.map(([words], i) => `${words} ${s(middle(rows.map((r) => r.stages[i][1])))} (busy ${s(middle(rows.map((r) => r.stages[i][2])))})`).join(" | ")}`);
}
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify({ dist: DIST, headset: HEADSET, slow: SLOW, failed, visits: Object.fromEntries(all) }, null, 1));
console.log(failed ? `${failed} never got there` : "every visit got there");
process.exit(failed ? 1 : 0);
