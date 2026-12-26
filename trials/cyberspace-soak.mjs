// A long stay in Cyberspace (the owner, 2026-12-02: "the cyberspace world get stuttering after a while"; "It was desktop
// and like 2 min"): find out by number what grows and what stops the main thread, not by reading. Run before each
// release, and keep what it prints.
//
// The visitor stays SOAK_MINUTES (15 unless set) walking the halls the whole while: down the search arm and back, then
// along the Feed and back, a step at a time, over and over. Each minute it records, from the room's own frame:
//   - frame times from requestAnimationFrame: median, 95th and 99th percentile, and the longest frame;
//   - the renderer's counts (`renderInfo()`: draw calls, triangles, geometries, textures);
//   - the JS heap after a forced collection (`performance.memory.usedJSHeapSize`, Chrome with --expose-gc);
//   - relay sockets open, subscriptions live (REQs not yet CLOSEd) and REQs sent that minute, counted at the relays'
//     end (Playwright's routeWebSocket puts its own WebSocket in the page);
//   - timers pending and intervals running, listeners added and not removed, blob URLs not revoked, canvases made that
//     minute and where;
//   - texture uploads: how many, at what size, from what (a canvas, an image), and how long each stopped the thread;
//   - each hall's doors, doorways standing and pictures shown; how often halls, the search and the walls were made.
// Over the first five minutes, every 15 seconds: long tasks, and long animation frames with their scripts where the
// browser reports them. Over the second minute: a CPU profile of the main thread by function, and who made the costly
// calls (texture uploads, hashing, drawing text).
// It does so at a desk, a phone held upright and a made-up headset (SOAK_DEVICES, "desk,phone,headset" unless set), and
// prints minute 1 against the last minute for each. It checks that nothing that should stay level keeps growing, and
// that no texture upload stops the main thread for longer than a frame, nor a picture is uploaded again as the visitor
// walks back and forth (both the kit's createDoorHall, as of kit 0.115.0: they fail until it is fixed).
//
// Standing still (the owner, 2026-12-03: "waiting more than a couple of min in cyberspace makes the entire computer
// hitch and stutter"): SOAK_STILL=1 stands the visitor at the spot they arrive on for the whole stay, walking nowhere.
// Each minute then also records, counted inside the browser (Chrome's own record of the page's sockets, which sees the
// live relays as well as stand-ins): sockets opened and closed that minute and REQs sent by what they asked for; and
// the memory of the page's renderer and of the graphics process, from the machine's own process table: the whole
// computer, not the tab. SOAK_RELAYS=live asks the real relays instead of stand-ins (read only: the visitor is a
// guest with no key, so nothing is signed or published). SOAK_REFUSE=<relay,...> makes those stand-in relays refuse
// every connection at once, as nos.lol refused the owner's page that day.
//   SOAK_STILL=1 SOAK_MINUTES=10 SOAK_DEVICES=desk npm run trial -- trials/cyberspace-soak.mjs
//   SOAK_STILL=1 SOAK_MINUTES=10 SOAK_DEVICES=desk SOAK_REFUSE=wss://nos.lol npm run trial -- trials/cyberspace-soak.mjs
//   SOAK_STILL=1 SOAK_MINUTES=10 SOAK_DEVICES=desk SOAK_RELAYS=live npm run trial -- trials/cyberspace-soak.mjs
//   SOAK_STILL=1 SOAK_MINUTES=10 SOAK_DEVICES=desk SOAK_SITE=live SOAK_RELAYS=live SOAK_REFUSE=wss://nos.lol npm run trial -- trials/cyberspace-soak.mjs
//     (the live portal as it is now, read only, with nos.lol refused: what a visitor whose nos.lol fails meets)
//
// Made up: the relays (this script: SOAK_WORLDS strangers' worlds, 600 unless set, by 200 keys, every one with a
// picture; a third of their sites vouch; answering over SOAK_RELAYS_SLOW seconds, 90 unless set, in batches, as real
// relays trickle in), each stranger's site, and BitLogin (blank pages: a guest). Nothing reaches the network. Real: the
// build under its built rules, and the kit in it. The browser draws WebGL in software here, so a frame's time is mostly
// drawing: compare minute with minute and build with build, not with a desktop's.
//
//   npm run build && npm run trial -- trials/cyberspace-soak.mjs
//   SOAK_MINUTES=3 SOAK_DEVICES=desk npm run trial -- trials/cyberspace-soak.mjs           # a quick look
//   BITPORTAL_MINIFY=0 npm run build                                                         # names in the profile
//   SOAK_DIST=<another checkout>/dist SOAK_PATH=/walk/ npm run trial -- trials/cyberspace-soak.mjs   # another build,
//     e.g. the live commit's; "/walk/" where it has no Cyberspace address of its own (in by the room's doorway)
//
// A kit's fix, measured (the builder's createDoorHall, say): commit it on a branch of an NSWP checkout, take that kit
// into a scratch copy of BitPortal, build, and point the trial at the build. NSWP= is where the trial finds Playwright
// and the core it signs the made-up worlds with; the kit under test is the one vendored into SOAK_DIST's build.
//   git worktree add /tmp/bp-kit HEAD && cd /tmp/bp-kit && ln -s <this checkout>/node_modules node_modules
//   NSWP_CHECKOUT=<NSWP checkout, at the fix> npm run vendor -- --only nswp && BITPORTAL_MINIFY=0 npm run build
//   cd <this checkout> && SOAK_DIST=/tmp/bp-kit/dist NSWP=<NSWP checkout> npm run trial -- trials/cyberspace-soak.mjs
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
// SOAK_DIST: another build to run against, e.g. the live commit's, to compare.
const DIST = process.env.SOAK_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
// SOAK_SITE=live: the live portal itself, read only (its pages, the relays it asks with SOAK_RELAYS=live): nothing of
// this checkout's build. BitLogin stays a blank stand-in, so the visitor is a guest with no key and nothing is signed.
const LIVE_SITE = process.env.SOAK_SITE === "live";
if (!LIVE_SITE && !existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = LIVE_SITE ? null : servedFrom(DIST);
const MINUTES = Math.max(2, Number(process.env.SOAK_MINUTES) || 15);
const DEVICES = (process.env.SOAK_DEVICES ?? "desk,phone,headset").split(",").map((s) => s.trim()).filter(Boolean);
const WORLDS = Math.max(50, Number(process.env.SOAK_WORLDS) || 600);
// SOAK_RELAYS_SLOW: answer as real relays do, over this many seconds (90 unless set; 0 answers at once): each question
// waits a while, and what it finds comes in batches, the last of them up to that long after it was asked.
const SLOW = Math.max(0, Number(process.env.SOAK_RELAYS_SLOW ?? 90)) * 1000;
const STILL = process.env.SOAK_STILL === "1";
const LIVE = process.env.SOAK_RELAYS === "live";
const REFUSE = new Set((process.env.SOAK_REFUSE ?? "").split(",").map((r) => r.trim().replace(/\/$/, "")).filter(Boolean));
// The operators' block lists, the real ones (trials/fixtures/blocked-world.json, where this checkout has it): strangers'
// worlds wait until both are read, so the stand-in relays give them.
const LISTS_AT = join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json");
const LISTS = existsSync(LISTS_AT) ? JSON.parse(readFileSync(LISTS_AT, "utf8")).lists : [];
const listsFor = (f) => LISTS.filter((e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])));
/** The machine's own record of a process's resident memory, in MB, or null. */
const rssOf = (pid) => {
  try {
    return Math.round(Number(execFileSync("ps", ["-o", "rss=", "-p", String(pid)], { encoding: "utf8" }).trim()) / 1024);
  } catch {
    return null;
  }
};

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};

// ---- The pool: every world with a picture of its own; a third of their sites vouch.
const T = Math.floor(Date.now() / 1000) - 3600;
const keys = Array.from({ length: 200 }, (_, i) => Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 1 + (i % 250) : j === 31 ? 7 : 3)));
const POOL = Array.from({ length: WORLDS }, (_, i) =>
  core.finalizeEvent(
    core.buildWorldEvent({
      d: `s${i}`,
      title: `Soak world ${i}`,
      summary: "Somewhere to walk about in, for a long while.",
      url: `https://s${i}.example/`,
      topics: ["walk", i % 3 ? "garden" : "game"],
      previews: [{ url: `https://s${i}.example/pano.webp`, type: "pano", sha256: (i % 16).toString(16).repeat(64) }],
      createdAt: T - i * 30,
    }),
    keys[i % keys.length],
  ),
);
const vouches = (i) => i % 3 === 0;
const manifestFor = (i) => ({ schema: "nswp/manifest/0.3", listing: "allow", publishers: { [POOL[i].pubkey]: { worlds: [`s${i}`] } }, worlds: { [`s${i}`]: { entry: { url: `https://s${i}.example/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] });
// A small picture, for anything that asks for one.
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");

// ---- What is counted inside every page, from its first line.
const INSTRUMENT = () => {
  if (window.__soak) return;
  const s = (window.__soak = { frames: [], timers: null, intervals: new Set(), listeners: 0, blobs: new Set(), canvases: 0, canvasBy: {} });
  // Where a canvas is made: the two stack frames above the one that made it.
  const by = () => { const line = (new Error().stack ?? "").split("\n").slice(3, 5).map((l) => l.trim().replace(/^at /, "").replace(/https:\/\/[^/]+/, "").replace(/:\d+\)?$/, "")).join(" < "); s.canvasBy[line] = (s.canvasBy[line] ?? 0) + 1; };
  // Frame times: between one animation frame and the next. Nothing of the page's own is wrapped, so that a long frame
  // is put down to the page's own function (long-animation-frame's script attribution), not to this script.
  let last = 0;
  s.frames15 = [];
  const loop = (t) => { if (last && t > last) { s.frames.push(t - last); s.frames15.push(t - last); } last = t; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  // Long tasks, and long animation frames with what ran in them (Chromium).
  s.long = [];
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) s.long.push({ k: "task", t: e.startTime, d: e.duration }); }).observe({ type: "longtask", buffered: true }); } catch {}
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries())
        s.long.push({
          k: "frame", t: e.startTime, d: e.duration, block: e.blockingDuration ?? 0,
          // The part after the frame's scripts: rAF callbacks, style, layout and paint (the WebGL draw is in rAF).
          render: e.renderStart ? e.startTime + e.duration - e.renderStart : 0,
          scripts: (e.scripts ?? []).map((x) => ({ d: x.duration, inv: x.invokerType + ":" + String(x.invoker).slice(0, 60), src: String(x.sourceURL ?? "").replace(location.origin, ""), fn: x.sourceFunctionName ?? "", at: x.sourceCharPosition })),
        });
    }).observe({ type: "long-animation-frame", buffered: true });
  } catch {}
  // Timers pending (by when each is due, without wrapping what it calls), and intervals running.
  const st = window.setTimeout, ct = window.clearTimeout, si = window.setInterval, ci = window.clearInterval;
  s.timers = new Map();
  window.setTimeout = function (fn, ms, ...a) { const id = st.call(window, fn, ms, ...a); s.timers.set(id, performance.now() + (Number(ms) || 0)); return id; };
  window.clearTimeout = function (id) { s.timers.delete(id); return ct.call(window, id); };
  window.setInterval = function (fn, ms, ...a) { const id = si.call(window, fn, ms, ...a); s.intervals.add(id); return id; };
  window.clearInterval = function (id) { s.intervals.delete(id); return ci.call(window, id); };
  // Listeners added and not taken away (approximate: a second add of the same one counts twice).
  const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.addEventListener = function (...a) { s.listeners++; return add.apply(this, a); };
  EventTarget.prototype.removeEventListener = function (...a) { s.listeners--; return rem.apply(this, a); };
  // Blob URLs made and not revoked, and canvases made.
  const cu = URL.createObjectURL, ru = URL.revokeObjectURL;
  URL.createObjectURL = (o) => { const u = cu.call(URL, o); s.blobs.add(u); return u; };
  URL.revokeObjectURL = (u) => { s.blobs.delete(u); return ru.call(URL, u); };
  const ce = Document.prototype.createElement;
  Document.prototype.createElement = function (tag, ...a) { if (String(tag).toLowerCase() === "canvas") { s.canvases++; by(); } return ce.call(this, tag, ...a); };
  if (window.OffscreenCanvas) { const OC = window.OffscreenCanvas; window.OffscreenCanvas = class extends OC { constructor(...a) { super(...a); s.canvases++; by(); } }; }
  // Texture uploads: how many, how large, from what, and how long each call took on the main thread.
  s.uploads = {};
  for (const GL of [window.WebGLRenderingContext, window.WebGL2RenderingContext].filter(Boolean))
    for (const name of ["texImage2D", "texSubImage2D"]) {
      const real = GL.prototype[name];
      GL.prototype[name] = function (...a) {
        const t0 = performance.now();
        const out = real.apply(this, a);
        const ms = performance.now() - t0;
        const src = a.find((x) => x && typeof x === "object" && ("width" in x) && !(x instanceof ArrayBuffer) && !ArrayBuffer.isView(x));
        const w = src?.width ?? (typeof a[3] === "number" ? a[3] : 0), h = src?.height ?? (typeof a[4] === "number" ? a[4] : 0);
        const kind = src ? src.constructor.name : "data";
        const key = `${kind} ${w}x${h}`;
        const u = (s.uploads[key] ??= { n: 0, ms: 0, worst: 0 });
        u.n++;
        u.ms += ms;
        u.worst = Math.max(u.worst, ms);
        return out;
      };
    }
};

const pct = (xs, p) => { if (!xs.length) return null; const a = [...xs].sort((x, y) => x - y); return Math.round(a[Math.min(a.length - 1, Math.floor((p / 100) * a.length))] * 10) / 10; };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...(LIVE || LIVE_SITE ? [] : SEALED()), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-precise-memory-info", "--js-flags=--expose-gc"] });
try {
  for (const device of DEVICES) {
    const options = device === "phone" ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : { viewport: { width: 1280, height: 800 } };
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
    await ctx.addInitScript(INSTRUMENT);
    const relayAsked = [];
    // Counted at the relays' end (Playwright's routeWebSocket puts its own WebSocket in the page, over any count there):
    // sockets open, subscriptions live (a REQ not yet CLOSEd), and REQs sent.
    const relays = { open: 0, subs: new Set(), reqs: 0 };
    let sockN = 0;
    // Live relays with some refused: only those are caught, and closed at once; every other relay is the real one.
    if (LIVE && REFUSE.size) await ctx.routeWebSocket((url) => REFUSE.has(String(url).replace(/\/$/, "")), (ws) => void ws.close({ code: 1006, reason: "refused" }));
    if (!LIVE) await ctx.routeWebSocket(/^wss?:\/\//, (ws) => {
      if (REFUSE.has(ws.url().replace(/\/$/, ""))) return void ws.close({ code: 1006, reason: "refused" });
      const me = ++sockN;
      relays.open++;
      ws.onClose(() => { relays.open--; for (const k of [...relays.subs]) if (k.startsWith(`${me}|`)) relays.subs.delete(k); });
      ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
        if (m[0] === "CLOSE") return void relays.subs.delete(`${me}|${m[1]}`);
        if (m[0] !== "REQ") return;
        relays.reqs++;
        relays.subs.add(`${me}|${m[1]}`);
        const found = [];
        for (const f of m.slice(2)) {
          relayAsked.push(f);
          found.push(...listsFor(f));
          if (!f.kinds?.includes(37300) || f.authors || f.ids || f["#d"]) continue;
          found.push(...POOL.slice(0, f.limit ?? POOL.length));
        }
        const send = (x) => { try { ws.send(JSON.stringify(x)); } catch {} };
        if (!SLOW) {
          for (const e of found) send(["EVENT", m[1], e]);
          return send(["EOSE", m[1]]);
        }
        // Slow: a first batch soon, the rest spread out, and the end of stored events once all are sent.
        const batches = Math.max(1, Math.ceil(found.length / 60));
        const spread = SLOW * (0.3 + Math.random() * 0.7);
        for (let b = 0; b < batches; b++) setTimeout(() => { for (const e of found.slice(b * 60, b * 60 + 60)) send(["EVENT", m[1], e]); if (b === batches - 1) send(["EOSE", m[1]]); }, (spread * (b + 1)) / batches);
        if (!found.length) setTimeout(() => send(["EOSE", m[1]]), spread);
      });
    });
    const sites = [];
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      const site = /^s(\d+)\.example$/.exec(url.hostname);
      if (site) {
        sites.push(url.pathname);
        const i = Number(site[1]);
        const cors = { "access-control-allow-origin": "*" };
        if (url.pathname === "/.well-known/nswp.json" && vouches(i)) return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifestFor(i)) });
        if (url.pathname.endsWith(".webp")) return route.fulfill({ status: 200, contentType: "image/png", headers: cors, body: PNG });
        return route.fulfill({ status: 404, contentType: "text/plain", headers: cors, body: "" });
      }
      if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      // The live site: read as a visitor's browser reads it, and anything it asks for (only reading: nothing is sent).
      if (LIVE_SITE) return route.request().method() === "GET" || route.request().method() === "HEAD" ? route.continue() : route.abort();
      if (url.origin !== PORTAL) return route.abort();
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    // Sockets, as the browser itself records them (it sees live relays too): opened, closed, and the REQs sent on them.
    const net = { opened: 0, closed: 0, reqs: new Map(), failed: 0 };
    const netCdp = await ctx.newCDPSession(page).catch(() => null);
    if (netCdp) {
      await netCdp.send("Network.enable").catch(() => {});
      netCdp.on("Network.webSocketCreated", () => net.opened++);
      netCdp.on("Network.webSocketClosed", () => net.closed++);
      netCdp.on("Network.webSocketHandshakeResponseReceived", () => {});
      netCdp.on("Network.webSocketFrameError", () => net.failed++);
      netCdp.on("Network.webSocketFrameSent", (e) => {
        try {
          const m = JSON.parse(e.response.payloadData);
          if (m[0] !== "REQ") return;
          const what = m.slice(2).map((f) => `${(f.kinds ?? []).join("+") || "any"}${f.authors ? ":by" : ""}${f["#d"] ? ":d" : ""}`).join(",");
          net.reqs.set(what, (net.reqs.get(what) ?? 0) + 1);
        } catch {}
      });
    }
    let netBefore = { opened: 0, closed: 0, failed: 0 };
    // The page's renderer and the graphics process: their resident memory on this machine, each minute.
    const browserCdp = await browser.newBrowserCDPSession().catch(() => null);
    const processes = async () => {
      const info = await browserCdp?.send("SystemInfo.getProcessInfo").catch(() => null);
      const out = { gpuMB: 0, renderersMB: 0, browserMB: 0 };
      for (const p of info?.processInfo ?? []) {
        const mb = rssOf(p.id) ?? 0;
        if (p.type === "GPU" || p.type === "gpu") out.gpuMB += mb;
        else if (p.type === "renderer") out.renderersMB += mb;
        else if (p.type === "browser") out.browserMB += mb;
      }
      return out;
    };
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    // SOAK_PATH: where to arrive; "/walk/" for a build without Cyberspace's own address, which then goes in by the doorway.
    await page.goto(`${PORTAL}${process.env.SOAK_PATH ?? "/walk/cyberspace/"}${device === "headset" ? "?xr=emulate" : ""}`, { timeout: 120000 });
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    const cyber = () => ev(() => window.__bitportalTest.cyberspace?.() ?? null);
    let inside = await until(async () => ((await cyber())?.inside ? true : null), 20000);
    // A build without Cyberspace's own address (the live one before it): in by a real press on the room's doorway.
    for (let i = 0; i < 4 && !inside; i++) {
      for (let j = 0; j < 10; j++) {
        await ev((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; if (at && n.startsWith("cyberspace-doorway")) h.teleport(at[0] * 0.78, at[2] * 0.78); const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, "cyberspace-doorway-press");
        await page.waitForTimeout(500);
        const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, "cyberspace-doorway-press");
        const vw = options.viewport.width, vh = options.viewport.height;
        if (at && at[0] > 0 && at[0] < vw && at[1] > 0 && at[1] < vh) {
          if (device === "phone") await page.touchscreen.tap(at[0], at[1]);
          else {
            await page.mouse.move(at[0], at[1], { steps: 3 });
            await until(() => ev(() => !!window.__bitportalTest.state.pointed), 5000);
            await page.mouse.down();
            await page.mouse.up();
          }
          break;
        }
      }
      inside = await until(async () => ((await cyber())?.inside ? true : null), 10000);
    }
    if (device === "headset") {
      await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
      const pressEnter = async () => {
        for (const f of [page.mainFrame(), ...page.frames()]) {
          const b = f.getByRole("button", { name: /Enter VR/ }).first();
          if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
          const offer = f.locator("#nswp-enter-vr");
          if (await offer.isVisible().catch(() => false)) { const box = await offer.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
        }
        return false;
      };
      await until(() => pressEnter(), 10000);
      const presenting = await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
      check(`${device}: in Cyberspace, presenting in the made-up headset`, !!inside && !!presenting, { inside, presenting });
    } else check(`${device}: in Cyberspace`, !!inside, null);
    await page.waitForTimeout(5000);

    // ---- One minute's reading, in the room's frame.
    let reqsBefore = 0;
    let canvasesBefore = 0;
    const read = async () => {
      const r = await ev(() => {
        if (typeof window.gc === "function") window.gc();
        const s = window.__soak;
        // Who opens sockets, and to where: the page's WebSocket as it is now (after Playwright's own), wrapped once.
        if (!s.wsWrapped && window.WebSocket) {
          s.wsWrapped = true;
          s.wsBy = {};
          const WS = window.WebSocket;
          const wrapped = function (url, ...a) {
            const at = (new Error().stack ?? "").split("\n").slice(2, 16).map((l) => l.trim().replace(/^at /, "").replace(/https:\/\/[^/]+/, "").replace(/:\d+\)?$/, "")).join(" < ");
            const key = `${String(url)} <- ${at}`;
            s.wsBy[key] = (s.wsBy[key] ?? 0) + 1;
            return new WS(url, ...a);
          };
          wrapped.prototype = WS.prototype;
          Object.assign(wrapped, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
          window.WebSocket = wrapped;
        }
        const wsBy = Object.entries(s.wsBy ?? {}).sort((a, b) => b[1] - a[1]).slice(0, 6);
        s.wsBy = {};
        const frames = s.frames.splice(0);
        const h = window.__bitportalTest;
        const c = h.cyberspace?.();
        return {
          frames,
          render: h.renderInfo?.() ?? null,
          heapMB: performance.memory ? Math.round((performance.memory.usedJSHeapSize / 1048576) * 10) / 10 : null,
          timers: (() => { const now = performance.now(); for (const [id, due] of s.timers) if (due < now - 50) s.timers.delete(id); return s.timers.size; })(),
          intervals: s.intervals.size,
          listeners: s.listeners,
          blobs: s.blobs.size,
          canvases: s.canvases,
          uploads: (() => { const u = s.uploads; s.uploads = {}; return Object.entries(u).sort((a, b) => b[1].ms - a[1].ms).slice(0, 8).map(([k, v]) => [k, v.n, Math.round(v.ms), Math.round(v.worst * 10) / 10]); })(),
          wsBy,
          canvasBy: Object.entries(s.canvasBy).sort((a, b) => b[1] - a[1]).slice(0, 6),
          halls: c?.halls ?? null,
          strangersAsked: c?.strangersAsked ?? null,
          inside: !!c?.inside,
          hallsMade: c?.hallsMade ?? null,
          searched: c?.searched ?? null,
          wallsBuilt: h.state.wallsBuilt ?? null,
          xr: h.state.xr,
        };
      });
      const sum = (k) => ["search", "feed", "saved"].reduce((n, a) => n + (r.halls?.[a]?.[k] ?? 0), 0);
      const row = {
        p50: pct(r.frames, 50), p95: pct(r.frames, 95), p99: pct(r.frames, 99), longest: r.frames.length ? Math.round(Math.max(...r.frames)) : null, frames: r.frames.length,
        calls: r.render?.calls, triangles: r.render?.triangles, geometries: r.render?.geometries, textures: r.render?.textures,
        heapMB: r.heapMB, sockets: relays.open, subs: relays.subs.size, reqsThisMinute: relays.reqs - reqsBefore, timers: r.timers, intervals: r.intervals, listeners: r.listeners, blobs: r.blobs, canvasesThisMinute: r.canvases - canvasesBefore,
        uploads: r.uploads,
        wsBy: r.wsBy,
        canvasBy: r.canvasBy,
        doors: sum("doors"), gates: sum("gates"), pictures: sum("pictures"), strangersAsked: r.strangersAsked, inside: r.inside, hallsMade: r.hallsMade, searched: r.searched, wallsBuilt: r.wallsBuilt,
      };
      // What the stand-in relays were asked this minute, by kinds and shape.
      row.standInAsked = Object.fromEntries(Object.entries(relayAsked.splice(0).reduce((m, f) => { const k = `${(f.kinds ?? []).join("+") || "any"}${f.authors ? ":by" : ""}${f["#d"] ? ":d" : ""}`; m[k] = (m[k] ?? 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 8));
      row.wsOpened = net.opened - netBefore.opened;
      row.wsClosed = net.closed - netBefore.closed;
      row.wsFailed = net.failed - netBefore.failed;
      row.reqsByWhat = Object.fromEntries([...net.reqs.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8));
      net.reqs.clear();
      netBefore = { opened: net.opened, closed: net.closed, failed: net.failed };
      Object.assign(row, await processes());
      reqsBefore = relays.reqs;
      canvasesBefore = r.canvases;
      return row;
    };
    // ---- Long tasks and long frames, every 15 seconds: arriving, then the first five minutes of walking.
    // Standing still, the whole stay: what stops the thread may come late.
    const LONG_MINUTES = STILL ? MINUTES : Math.min(5, MINUTES);
    const buckets = [];
    const spent = new Map(); // function and file → ms of long frames' scripts, over those minutes
    const readLong = async (label) => {
      const got = await ev(() => { const s = window.__soak; return { long: s.long.splice(0), frames: s.frames15.splice(0) }; });
      const tasks = got.long.filter((e) => e.k === "task");
      const frames = got.long.filter((e) => e.k === "frame");
      let scriptMs = 0;
      for (const f of frames)
        for (const x of f.scripts) {
          scriptMs += x.d;
          const key = `${x.fn || "(anonymous)"} @ ${x.src.split("/").pop()}:${x.at} [${x.inv.split(":")[0]}]`;
          spent.set(key, (spent.get(key) ?? 0) + x.d);
        }
      const b = {
        at: label,
        longTasks: tasks.length, longTaskMs: Math.round(tasks.reduce((n, e) => n + e.d, 0)),
        longFrames: frames.length, longFrameMs: Math.round(frames.reduce((n, e) => n + e.d, 0)), blockingMs: Math.round(frames.reduce((n, e) => n + e.block, 0)),
        scriptMs: Math.round(scriptMs), renderMs: Math.round(frames.reduce((n, e) => n + e.render, 0)),
        worst: frames.length ? Math.round(Math.max(...frames.map((e) => e.d))) : 0,
        p95: pct(got.frames, 95),
      };
      const c = await cyber().catch(() => null);
      b.hallsMade = c?.hallsMade ?? null;
      b.searched = c?.searched ?? null;
      b.wallsBuilt = await ev(() => window.__bitportalTest.state.wallsBuilt ?? null).catch(() => null);
      buckets.push(b);
      console.log(`${device} long ${label}: ${JSON.stringify(b)}`);
    };
    seen[`${device}: entry types`] = await ev(() => PerformanceObserver.supportedEntryTypes);
    await readLong("arriving");
    // A CPU profile of the main thread over the second minute of walking (the owner: "desktop and like 2 min"), by
    // function, self time: what the page does between frames when nothing is a long task.
    const cdp = process.env.SOAK_PROFILE === "0" ? null : await ctx.newCDPSession(page).catch(() => null);
    let profiling = false;
    const profileFrom = Date.now() + 60000;
    const profileTo = profileFrom + 60000;
    await read(); // what arriving cost is not the first minute's

    // ---- Walk the halls the whole while: down the search arm and back, then the Feed and back, a step at a time.
    const O = 600;
    const legs = [
      (k) => [0, O - 2 - k], // the search arm runs on beyond the panel (−z)
      (k) => [2 + k, O], // the Feed, to its right (+x)
    ];
    const rows = [];
    const start = Date.now();
    let leg = 0;
    let k = 0;
    let dir = 1;
    const FAR = 70;
    let nextMinute = start + 60000;
    let nextQuarter = start + 15000;
    while (rows.length < MINUTES) {
      const [x, z] = legs[leg](k);
      if (!STILL) await ev(([x, z]) => window.__bitportalTest.teleport(x, z), [x, z]).catch(() => {});
      await page.waitForTimeout(200);
      k += dir;
      if (k >= FAR) dir = -1;
      if (k <= 0 && dir === -1) {
        dir = 1;
        leg = (leg + 1) % legs.length;
      }
      if (cdp && !profiling && Date.now() >= profileFrom && Date.now() < profileTo) {
        await cdp.send("Profiler.enable");
        await cdp.send("Profiler.setSamplingInterval", { interval: 1000 });
        await cdp.send("Profiler.start");
        profiling = true;
      }
      if (cdp && profiling && Date.now() >= profileTo) {
        profiling = false;
        const { profile } = await cdp.send("Profiler.stop");
        const byId = new Map(profile.nodes.map((n) => [n.id, n]));
        const self = new Map();
        const dt = (profile.endTime - profile.startTime) / 1000 / Math.max(1, profile.samples.length); // ms a sample
        for (const id of profile.samples) {
          const n = byId.get(id);
          const f = n.callFrame;
          const key = `${f.functionName || "(anonymous)"} @ ${String(f.url).split("/").pop() || "-"}:${f.lineNumber + 1}`;
          self.set(key, (self.get(key) ?? 0) + dt);
        }
        // For the costly calls, who made them: the stack above each sample, six frames up.
        const parent = new Map();
        for (const n of profile.nodes) for (const c of n.children ?? []) parent.set(c, n.id);
        const WATCH = /^(texSubImage2D|texImage2D|bufferData|digest|process|utf8ToBytes|encode|verifyEvent|schnorr.*|getImageData|drawImage|fillText|createImageBitmap|decode)$/;
        const callers = new Map();
        for (const id of profile.samples) {
          const n = byId.get(id);
          if (!WATCH.test(n.callFrame.functionName)) continue;
          const chain = [];
          for (let at = parent.get(id); at && chain.length < 6; at = parent.get(at)) {
            const f = byId.get(at).callFrame;
            if (f.functionName === "(root)") break;
            chain.push(`${f.functionName || "(anon)"}@${String(f.url).split("/").pop()}:${f.lineNumber + 1}`);
          }
          const key = `${n.callFrame.functionName} < ${chain.join(" < ")}`;
          callers.set(key, (callers.get(key) ?? 0) + dt);
        }
        const whoCalls = [...callers.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20).map(([what, ms]) => ({ ms: Math.round(ms), what }));
        console.log(`${device}: who makes the costly calls`);
        for (const w of whoCalls) console.log(`  ${w.ms} ms  ${w.what}`);
        seen[`${device}: costly calls, by caller`] = whoCalls;
        const total = (profile.endTime - profile.startTime) / 1000;
        const top = [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([what, ms]) => ({ ms: Math.round(ms), share: `${Math.round((ms / total) * 1000) / 10}%`, what }));
        console.log(`${device}: main thread over the second minute, by function (self time; ${Math.round(total)} ms in all)`);
        console.table(top);
        seen[`${device}: main thread, second minute`] = top;
      }
      if (Date.now() >= nextQuarter && nextQuarter <= start + LONG_MINUTES * 60000) {
        await readLong(`${(nextQuarter - start) / 1000}s`);
        nextQuarter += 15000;
      }
      if (Date.now() >= nextMinute) {
        nextMinute += 60000;
        const row = await read();
        rows.push(row);
        console.log(`${device} minute ${rows.length}: ${JSON.stringify(row)}`);
      }
    }
    const top = [...spent.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([what, ms]) => ({ ms: Math.round(ms), what }));
    console.log(`${device}: where long frames' scripts spent their time, over the first ${LONG_MINUTES} minutes`);
    console.table(top);
    seen[device] = { rows, buckets, longFramesSpent: top, sitesAsked: sites.length };

    // ---- Minute 1 against the last.
    const first = rows[0];
    const lastRow = rows[rows.length - 1];
    const table = Object.keys(first).filter((key) => key !== "canvasBy" && key !== "uploads" && (typeof first[key] === "number" || first[key] === null)).map((key) => ({ what: key, minute1: first[key], [`minute${rows.length}`]: lastRow[key] }));
    console.table(table);
    seen[`${device}: minute 1 against minute ${rows.length}`] = table;
    // What should stay level stays level: the renderer's memory, the heap, sockets and subscriptions, timers, intervals,
    // listeners and blob URLs. Allowance: a little over the higher of minutes 1 and 2, as the halls fill on the first walk.
    const base = (key) => Math.max(rows[0][key] ?? 0, rows[1]?.[key] ?? 0);
    const level = (key, slack) => (lastRow[key] ?? 0) <= base(key) + slack;
    check(`${device}: geometries and textures stay level`, level("geometries", 40) && level("textures", 16), { first: [base("geometries"), base("textures")], last: [lastRow.geometries, lastRow.textures] });
    check(`${device}: the heap stays level (within 25% of its first minutes, after a collection)`, lastRow.heapMB === null || lastRow.heapMB <= base("heapMB") * 1.25, { first: base("heapMB"), last: lastRow.heapMB });
    check(`${device}: relay sockets and subscriptions stay level`, level("sockets", 2) && level("subs", 4), { first: [base("sockets"), base("subs")], last: [lastRow.sockets, lastRow.subs] });
    check(`${device}: nothing keeps asking the relays: the last minute sends no more REQs than the first`, lastRow.reqsThisMinute <= Math.max(first.reqsThisMinute, 4), { first: first.reqsThisMinute, last: lastRow.reqsThisMinute });
    check(`${device}: timers, intervals, listeners and blob URLs stay level`, level("timers", 20) && level("intervals", 2) && level("listeners", 200) && level("blobs", 8), { first: [base("timers"), base("intervals"), base("listeners"), base("blobs")], last: [lastRow.timers, lastRow.intervals, lastRow.listeners, lastRow.blobs] });
    check(`${device}: frames don't slow as the stay goes on: the last minute's 95th percentile within 50% of the first's`, !first.p95 || !lastRow.p95 || lastRow.p95 <= Math.max(first.p95, rows[1]?.p95 ?? 0) * 1.5, { first: first.p95, last: lastRow.p95 });
    // A texture upload is a stop on the main thread: a picture decoded there, or uploaded again each time its door comes
    // back into the nearest few, is a hitch the visitor sees (the kit's createDoorHall, as of kit 0.115.0).
    const uploadsAfter = rows.slice(1).flatMap((r) => r.uploads);
    const worstUpload = Math.max(0, ...uploadsAfter.map((u) => u[3]));
    const picturesAgain = rows.slice(2).reduce((n, r) => n + r.uploads.filter((u) => u[0].startsWith("HTMLImageElement") || u[0].startsWith("ImageBitmap")).reduce((m, u) => m + u[1], 0), 0);
    check(`${device}: no texture upload stops the main thread for longer than a frame (16 ms) after the first minute`, worstUpload <= 16, { worstUpload, uploads: uploadsAfter.slice(0, 6) });
    check(`${device}: walking back and forth uploads no picture again: none after the second minute`, picturesAgain === 0, { picturesAgain });
    check(`${device}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
