// How long the page is held up in the ten seconds after a visitor can move in Cyberspace, and whether what the relays send is
// why: the same visit with relays that send worlds, relays that have nothing, and relays that never answer. Every task over
// 50 ms is counted (the browser's own `longtask`), in the frame the place runs in. Nothing is recorded or profiled meanwhile.
//
//   npm run build && SLOW=6 GPU=vulkan ROUNDS=3 npm run trial -- trials/cyberspace-after-arrival.mjs
//
// WORLDS=<how many> made-up worlds are sent, 200 by default, each signed with a key made here and thrown away. At a desk,
// not in a headset: the ratio between the three says more than the seconds.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildWorldEvent, finalizeEvent } from "../vendor/nswp/nswp-core.js";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.ENTER_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const drawing = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const SLOW = Number(process.env.SLOW ?? 1);
const ROUNDS = Number(process.env.ROUNDS ?? 1);
const WORLDS = Number(process.env.WORLDS ?? 200);
const AFTER = 10000;
setTimeout(() => { console.log("FAIL not over in nine minutes"); process.exit(1); }, 540000).unref();

const now = Math.floor(Date.now() / 1000);
const worlds = Array.from({ length: WORLDS }, (_, i) =>
  finalizeEvent(buildWorldEvent({ d: `trial-${i}`, title: `Trial world ${i}`, summary: "Made up for a trial.", url: `https://world${i}.example/`, topics: [["walk", "art", "music", "game"][i % 4]], createdAt: now - i * 60 }), crypto.getRandomValues(new Uint8Array(32))));

/** What a relay does with a question: the worlds a while after it is asked, each relay in its own time; nothing; or no answer. */
const RELAYS = {
  silent: () => {},
  empty: (ws, id) => ws.send(JSON.stringify(["EOSE", id])),
  worlds: (ws, id, filters) => {
    const wait = 200 + ([...ws.url()].reduce((n, c) => n + c.charCodeAt(0), 0) % 10) * 150;
    setTimeout(() => {
      const some = filters.some((f) => f?.kinds?.includes(37300) && !f.authors && !f["#d"]);
      if (some) for (const e of worlds) ws.send(JSON.stringify(["EVENT", id, e]));
      ws.send(JSON.stringify(["EOSE", id]));
    }, wait);
  },
};

/** In every page of the visit: its long tasks, and the moment they can move in Cyberspace. */
const watch = () => {
  if (!location.pathname.startsWith("/walk/")) return;
  const seen = (globalThis.__after = { moves: 0, tasks: [] });
  new PerformanceObserver((list) => { for (const e of list.getEntries()) seen.tasks.push([e.startTime, e.duration]); }).observe({ type: "longtask", buffered: true });
  const look = () => {
    const t = globalThis.__bitportalTest;
    if (t?.state?.place === "cyberspace" && ["opening", "none"].includes(t.crossing?.())) return void (seen.moves = performance.now());
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
};

const middle = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
let failed = 0;
const found = Object.fromEntries(Object.keys(RELAYS).map((k) => [k, []]));
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), ...drawing] });
try {
  const about = await browser.newPage();
  const card = await about.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : "none"; });
  await about.close();
  const software = /swiftshader|llvmpipe|softpipe|software|^none$/i.test(card);
  console.log(`the page's work slowed ${SLOW} times; ${WORLDS} worlds; drawn by: ${card}`);
  if (process.env.GPU && software) throw new Error("GPU was asked for, but the page draws in software: nothing measured");
  for (let n = 1; n <= ROUNDS; n++) {
    for (const kind of Object.keys(RELAYS)) {
      const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
      await ctx.addInitScript(watch);
      let sent = 0;
      await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (m[0] !== "REQ") return;
        RELAYS[kind]({ url: () => ws.url(), send: (x) => { if (x.startsWith('["EVENT"')) sent++; ws.send(x); } }, m[1], m.slice(2));
      }));
      await ctx.route("**/*", (route) => {
        const url = new URL(route.request().url());
        if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
        if (url.origin === ICE_FROM) return iceStandIn(route);
        if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
        if (url.origin !== PORTAL) return route.abort();
        return portal(route, url.pathname);
      });
      const page = await ctx.newPage();
      if (SLOW > 1) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: SLOW });
      await page.goto(`${PORTAL}/`, { timeout: 60000, waitUntil: "load" });
      await page.waitForTimeout(1500);
      const box = await page.locator("#walk-in").boundingBox();
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      const there = () => Promise.any(page.frames().map((f) => f.evaluate(() => (globalThis.__after?.moves ? globalThis.__after : Promise.reject(new Error("not yet")))))).catch(() => null);
      let got = null;
      for (const end = Date.now() + 60000; !got && Date.now() < end; await page.waitForTimeout(200)) got = await there();
      if (!got) { failed++; console.log(`FAIL ${kind}, round ${n}: not there within a minute`); await ctx.close(); continue; }
      await page.waitForTimeout(AFTER + 500);
      const { moves, tasks } = await there();
      const during = tasks.filter(([at]) => at >= moves && at < moves + AFTER).map(([, d]) => d);
      const sum = Math.round(during.reduce((a, d) => a + d, 0));
      found[kind].push(sum);
      console.log(`ok   ${kind}, round ${n}: ${during.length} tasks over 50 ms in the ten seconds after moving, ${sum} ms together, the longest ${Math.round(Math.max(0, ...during))} ms (${sent} worlds sent)`);
      if (kind === "worlds" && !sent) { failed++; console.log("FAIL no world was asked for: this round says nothing about relays that send"); }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}
if (Object.values(found).every((x) => x.length)) {
  const [w, e, s] = ["worlds", "empty", "silent"].map((k) => middle(found[k]));
  console.log(`\nmiddle of ${ROUNDS}: worlds sent ${w} ms, relays empty ${e} ms, relays silent ${s} ms; sent against silent ${s ? (w / s).toFixed(1) : "no long task when silent"}${s ? " times" : ""}`);
}
process.exit(failed ? 1 : 0);
